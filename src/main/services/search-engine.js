// Multi-site search engine.
// Each site is searched in a hidden, muted, hardened browser window: we open the site,
// find its search box, type the query, submit it and scrape result links from the page.
// Results are reported per site as soon as they arrive, so the UI can update live.

const fs = require('fs');
const { BrowserWindow } = require('electron');
const { createPool } = require('./worker-pool');

const DEFAULT_CONCURRENCY = 6; // sites searched in parallel (per search, changeable while it runs)
const MAX_CONCURRENCY = 24;   // each one is a hidden browser window; 0 means every site at once
const SITE_TIMEOUT = 25000;   // hard limit per site (ms)
const LOAD_TIMEOUT = 12000;   // page load limit (ms)
const MAX_RESULTS = 12;       // results kept per site

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// The losing promise may still reject later (e.g. after stop); keep that from becoming unhandled
const withTimeout = (p, ms) => { p.catch(() => {}); return Promise.race([p, sleep(ms).then(() => { throw new Error('timeout'); })]); };

// Runs inside a site page: find a visible search box, type the query and submit it.
// Resolves to true if a search box was found.
const submitSearchScript = (q) => `(async () => {
  const q = ${JSON.stringify(q)};
  const SEL = 'input[type=search], input[name=q], input[name=s], input[name*=search i], input[name*=keyword i],'
    + ' input[name*=query i], input[placeholder*=search i], input[aria-label*=search i], input[id*=search i]';
  const visible = (el) => el && el.getClientRects().length > 0 && !el.disabled;
  const find = () => [...document.querySelectorAll(SEL)].find(visible);
  let input = find();
  if (!input) {
    // Many sites hide the box behind a search icon
    const toggle = [...document.querySelectorAll(
      '[aria-label*=search i], button[class*=search i], [class*=search-icon i], [class*=searchIcon i]'
    )].find(visible);
    if (toggle) { toggle.click(); await new Promise((r) => setTimeout(r, 800)); input = find(); }
  }
  if (!input) return false;
  input.focus();
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, q); // works with React/Vue controlled inputs
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  const key = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true };
  ['keydown', 'keypress', 'keyup'].forEach((t) => input.dispatchEvent(new KeyboardEvent(t, key)));
  if (input.form) { try { input.form.requestSubmit(); } catch { try { input.form.submit(); } catch {} } }
  return true;
})()`;

// Runs inside a site page: collect links whose text / title / image alt matches every query word.
const extractScript = (q) => `(() => {
  const words = ${JSON.stringify(q.toLowerCase().split(/\s+/).filter(Boolean))};
  const out = [], seen = new Set();
  const clean = (s) => (s || '').replace(/\\s+/g, ' ').trim();
  for (const a of document.querySelectorAll('a[href]')) {
    const img = a.querySelector('img');
    const text = clean(a.getAttribute('title')) || clean(img && img.alt) || clean(a.innerText);
    const low = text.toLowerCase();
    if (!text || text.length > 160 || !words.every((w) => low.includes(w))) continue;
    const href = a.href;
    if (!/^https?:/.test(href) || seen.has(href) || href.split('#')[0] === location.href.split('#')[0]) continue;
    if (/\\/search\\b|[?&](q|s|query|keyword)=/i.test(href)) continue; // links back to search pages
    seen.add(href);
    let src = img ? (img.currentSrc || img.src || img.dataset.src || img.dataset.lazySrc || '') : '';
    if (!/^https?:/.test(src)) src = '';
    out.push({ title: text.slice(0, 120), url: href, img: src });
    if (out.length >= ${MAX_RESULTS}) break;
  }
  return out;
})()`;

/**
 * @param {object} opts
 * @param {Array}    opts.sites        site list
 * @param {Set}      opts.ownWindows   app-owned windows (so they are not auto-destroyed)
 * @param {Function} opts.siteAllows   (site, url) => boolean
 * @param {string}   opts.antiPopupScript
 * @param {string}   opts.cacheFile    where learned search URL templates are stored
 */
function createSearchEngine({ sites, ownWindows, siteAllows, antiPopupScript, cacheFile }) {
  let templates = {};
  try { templates = JSON.parse(fs.readFileSync(cacheFile, 'utf8')); } catch { templates = {}; }
  const saveTemplates = () => {
    try { fs.writeFileSync(cacheFile, JSON.stringify(templates, null, 2)); } catch {}
  };

  let currentId = 0;
  let workers = [];

  function makeWorker() {
    const w = new BrowserWindow({
      show: false, width: 1280, height: 800,
      // disableDialogs: a site's alert / confirm box would stall its search
      webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false, disableDialogs: true },
    });
    ownWindows.add(w);
    const wc = w.webContents;
    wc.setAudioMuted(true);
    wc.setWindowOpenHandler(() => ({ action: 'deny' }));
    // Only let the page navigate within the site being searched
    const guard = (e, url) => { if (!w.site || !siteAllows(w.site, url)) e.preventDefault(); };
    wc.on('will-navigate', guard);
    wc.on('will-redirect', (e, url, _inPlace, isMainFrame) => { if (isMainFrame) guard(e, url); });
    wc.on('dom-ready', () => { try { wc.executeJavaScript(antiPopupScript).catch(() => {}); } catch { /* gone */ } });
    w.on('closed', () => ownWindows.delete(w));
    return w;
  }

  const load = (w, url) => withTimeout(w.webContents.loadURL(url).catch(() => {}), LOAD_TIMEOUT).catch(() => {});
  // async: a destroyed window throws synchronously; turn that into a rejection
  const run = async (w, code) => w.webContents.executeJavaScript(code, true);

  // Learn a reusable search URL like "https://site/search?q={q}" from where the search landed
  function learnTemplate(site, url, q) {
    if (!url || url.replace(/\/$/, '') === site.url.replace(/\/$/, '')) return;
    const forms = [encodeURIComponent(q), q.replace(/ /g, '+'), q.replace(/ /g, '%20'), q.replace(/ /g, '-'), q];
    const hit = forms.find((f) => url.includes(f));
    if (!hit) return;
    templates[site.name] = url.replace(hit, '{q}');
    saveTemplates();
  }

  async function searchSite(w, site, q, alive) {
    w.site = site;
    const tpl = templates[site.name];
    if (tpl) {
      await load(w, tpl.replace('{q}', encodeURIComponent(q)));
    } else {
      await load(w, site.url);
      await sleep(1500); // let SPAs render their header
      if (!alive()) return [];
      let found = await run(w, submitSearchScript(q)).catch(() => null);
      if (found === null) { await sleep(1500); found = await run(w, submitSearchScript(q)).catch(() => false); }
      if (!found) {
        // Last resort: the most common search URL pattern
        await load(w, new URL('/search?q=' + encodeURIComponent(q), site.url).href);
      }
    }
    // Poll until the result count stops growing
    let best = [];
    for (let i = 0; i < 8 && alive(); i++) {
      await sleep(1000);
      const r = await run(w, extractScript(q)).catch(() => []);
      if (r.length > best.length) best = r;
      else if (best.length && r.length === best.length) break;
    }
    if (best.length && !tpl) learnTemplate(site, w.webContents.getURL(), q);
    // Keep only links that stay on the site's own domains
    return best.filter((it) => siteAllows(site, it.url));
  }

  const clampConcurrency = (n) => (n === 0 ? Infinity : Math.max(1, Math.min(MAX_CONCURRENCY, Math.round(n) || DEFAULT_CONCURRENCY)));
  let pool = null;

  function destroyWorkers() {
    for (const w of workers) if (!w.isDestroyed()) w.destroy();
    workers = [];
  }

  /**
   * Start a search. Previous searches are cancelled.
   * @param {string} q
   * @param {number[]} order   site indexes, in search order (favorites first)
   * @param {Function} onResult  ({ id, site, items, status, ms }) – ms: how long that site took
   * @param {Function} onDone    ({ id })
   * @param {number}   [concurrency]
   */
  function start(q, order, onResult, onDone, concurrency = DEFAULT_CONCURRENCY) {
    stop();
    const id = ++currentId;
    const alive = () => id === currentId;
    pool = createPool({
      items: order,
      size: clampConcurrency(concurrency),
      make: () => { const w = makeWorker(); workers.push(w); return w; },
      drop: (w) => { workers = workers.filter((x) => x !== w); if (!w.isDestroyed()) w.destroy(); },
      isAlive: alive,
      task: async (w, idx) => {
        let items = [], status = 'ok';
        const t0 = Date.now();
        try { items = await withTimeout(searchSite(w, sites[idx], q, alive), SITE_TIMEOUT); }
        catch { status = 'error'; }
        if (alive()) onResult({ id, site: idx, items, status, ms: Date.now() - t0 });
      },
      onDone: () => { pool = null; onDone({ id }); },
    });
    return id;
  }

  // The "sites searched at the same time" setting changed: the running search follows it
  function setConcurrency(n) {
    if (pool) pool.setSize(clampConcurrency(n));
  }

  function stop() {
    currentId++;
    pool = null;
    destroyWorkers();
  }

  return { start, stop, setConcurrency };
}

module.exports = { createSearchEngine };
