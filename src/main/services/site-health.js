// Site health check: is each site reachable, and does it still live on its own domains?
// Results are kept in site-health.json: { checkedAt, sites: { <name>: { s, host?, code? } } }
//   s: 'ok' | 'down' (no answer / error page) | 'moved' (redirects to a foreign domain)
// electron is loaded only when a check runs, so unit tests can run without the Electron binary
const { readGlobal: readJson, writeGlobal: writeJson } = require('../store');

const TIMEOUT_MS = 15000;
const CONCURRENCY = 12;

let data = null;
const load = () => data || (data = readJson('site-health.json', { checkedAt: 0, sites: {} }));
const status = (name) => (load().sites[name] || {});

let ses = null;
const getSession = () => {
  if (!ses) {
    const { session } = require('electron');
    // Separate session: no ad blocker, no cookies shared with browsing
    ses = session.fromPartition('health-check');
    ses.setUserAgent(session.defaultSession.getUserAgent().replace(/ (Electron|allstreams)\/\S+/gi, ''));
  }
  return ses;
};

const MAX_REDIRECTS = 6;
const onSite = (site, host) => site.domains.some((d) => host === d || host.endsWith('.' + d));

// Follow redirects by hand (Electron's fetch does not report the final URL)
async function probe(site) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    let url = site.url;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const r = await getSession().fetch(url, { signal: ctrl.signal, redirect: 'manual' });
      try { if (r.body) r.body.cancel(); } catch { /* ignore */ }
      const host = new URL(url).hostname;
      if (!onSite(site, host)) return { s: 'moved', host };
      const loc = r.status >= 300 && r.status < 400 && r.headers.get('location');
      if (loc) { url = new URL(loc, url).toString(); continue; }
      // Cloudflare challenge pages (403/503 with cf-ray) mean the site is up
      const behindCf = !!r.headers.get('cf-ray');
      if (r.status === 404 || r.status === 410 || (r.status >= 500 && !behindCf)) return { s: 'down', code: r.status };
      return { s: 'ok' };
    }
    return { s: 'down', code: 'redirects' };
  } catch {
    return { s: 'down' };
  } finally { clearTimeout(timer); }
}

let running = null; // { done, total }

// Check every site; onProgress({ done, total }) after each one
async function checkAll(sites, onProgress) {
  if (running) return;
  running = { done: 0, total: sites.length };
  const results = {};
  let next = 0;
  const worker = async () => {
    while (next < sites.length) {
      const site = sites[next++];
      results[site.name] = await probe(site);
      running.done++;
      onProgress({ ...running });
    }
  };
  try {
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    data = { checkedAt: Date.now(), sites: results };
    writeJson('site-health.json', data);
  } finally { running = null; }
}

// Mark one site after a manual fix
function setStatus(name, st) {
  load().sites[name] = st;
  writeJson('site-health.json', data);
}

const info = () => ({ checkedAt: load().checkedAt, running });

module.exports = { status, setStatus, checkAll, info };
