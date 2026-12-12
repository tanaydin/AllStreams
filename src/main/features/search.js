// Multi-site search: starts the search engine and streams results to the search panel.
// Searches are remembered: repeating a query with the same scope shows the earlier results at
// once, and the search screen lists recent searches. With settings.saveSearches (Privacy) the
// finished ones are also kept in the profile's searches.json, so they survive a restart; turning
// the setting off or "Clear" deletes the file.
const { ipcMain } = require('electron');
const { settings } = require('../settings');
const fs = require('fs');
const { globalFile, dataFile, readJson, writeJson } = require('../store');
const { sites, siteAllows, isUsable, favorites } = require('../catalog');
const { ownWindows, antiPopupScript } = require('../security');
const { createSearchEngine } = require('../services/search-engine');
const { searchTmdb, tmdbGenres, tmdbDetails } = require('../services/tmdb');
const filmTitle = require('../services/film-title');
const { nowPlaying, offerableUrl } = require('../services/now-playing');
const { createSiteScores } = require('../services/site-scores');

const analytics = require('../analytics');
const bus = require('../bus');

const MAX_RECENT = 30;
const MAX_SAVED = 20; // searches kept on disk

function registerSearch({ ui, nav }) {
  const engine = createSearchEngine({
    sites, ownWindows, siteAllows, antiPopupScript,
    cacheFile: globalFile('search-templates.json'),
  });
  const toSearch = (ch, payload) => ui.toPanel('search', ch, payload);
  // What each site did in earlier searches on this computer: reliable sites are searched and
  // listed first
  const scores = createSiteScores(globalFile('site-scores.json'));
  // Destroy the hidden search windows when the app quits
  require('electron').app.on('before-quit', () => { engine.stop(); scores.flush(); });

  // ---------- Session memory ----------
  // { key, begin, results[], tmdb, done, stopped, at } newest first
  const recent = [];
  let live = null; // entry of the search that is running now
  const keyOf = (q, order) => q.toLowerCase() + '|' + order.join(',');
  const summary = () => recent.map((e) => ({
    key: e.key, q: e.begin.q, at: e.at, done: e.done, stopped: e.stopped,
    total: e.begin.total, found: e.results.filter((r) => r.items.length).length,
  }));
  // ---------- Saved searches (settings.saveSearches) ----------
  const SAVE_FILE = 'searches.json';
  let saveTimer = null;
  const saveNow = () => {
    clearTimeout(saveTimer);
    if (settings.saveSearches === false) return;
    const done = recent.filter((e) => e.done && e.begin).slice(0, MAX_SAVED)
      .map(({ key, begin, results, tmdb, stopped, at }) => ({ key, begin, results, tmdb, stopped, at }));
    writeJson(SAVE_FILE, { version: 1, searches: done });
  };
  const saveSoon = () => { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 2000); };
  const deleteSaved = () => { clearTimeout(saveTimer); try { fs.unlinkSync(dataFile(SAVE_FILE)); } catch { /* none */ } };
  // Earlier runs' engine ids would clash with this run's: saved searches get negative ids
  let savedId = 0;
  const loadSaved = () => {
    if (settings.saveSearches === false) return;
    const data = readJson(SAVE_FILE, null);
    const list = data && Array.isArray(data.searches) ? data.searches : [];
    for (const e of list) {
      if (!e || !e.begin || typeof e.begin.q !== 'string' || !Array.isArray(e.results) || recent.length >= MAX_RECENT) continue;
      // Sites are referred to by their place in the list: drop results for places that no longer exist
      const id = --savedId;
      const results = e.results.filter((r) => r && sites[r.site] && Array.isArray(r.items)).map((r) => ({ ...r, id }));
      recent.push({ key: String(e.key), begin: { ...e.begin, id }, results, tmdb: e.tmdb ? { ...e.tmdb, id } : null,
        done: true, stopped: !!e.stopped, at: Number(e.at) || 0 });
    }
  };
  loadSaved();
  bus.on('setting', (key) => {
    if (key !== 'saveSearches') return;
    if (settings.saveSearches === false) deleteSaved(); else saveNow();
  });
  require('electron').app.on('before-quit', () => { if (saveTimer) saveNow(); });

  const broadcastRecent = () => {
    saveSoon();
    const list = summary();
    toSearch('search-recent', list);
    ui.toToolbar('search-recent', list);
  };
  const remember = (entry) => {
    const i = recent.findIndex((e) => e.key === entry.key);
    if (i >= 0) recent.splice(i, 1);
    recent.unshift(entry);
    recent.length = Math.min(recent.length, MAX_RECENT);
  };

  // Show a remembered search without running it again
  function replay(entry) {
    if (live && live !== entry) { engine.stop(); live.done = true; live.stopped = true; live = null; }
    const begin = { ...entry.begin, cached: entry.done, at: entry.at };
    toSearch('search-begin', begin);
    for (const r of entry.results) toSearch('search-result', r);
    if (entry.tmdb) toSearch('tmdb-results', entry.tmdb);
    if (entry.done) toSearch('search-done', { id: entry.begin.id, stopped: entry.stopped });
    ui.toToolbar('search-begin', entry.begin);
    ui.showPanel('search');
    remember(entry);
    broadcastRecent();
  }

  function runSearch(q, fresh) {
    q = String(q || '').trim().slice(0, 100);
    if (!q) return;
    // Only the groups chosen on the search screen (empty = every group)
    const inScope = (i) => !settings.searchGroups.length || settings.searchGroups.includes(sites[i].group);
    // Favorites first (in favorite order), then every other enabled site, the ones that work
    // best on this computer first
    const favIdx = favorites.indexes().filter((i) => inScope(i) && isUsable(sites[i]));
    const rest = sites.map((_s, i) => i).filter((i) => !favIdx.includes(i) && isUsable(sites[i]) && inScope(i));
    const order = [...favIdx, ...rest.sort((a, b) => scores.score(sites[b].name) - scores.score(sites[a].name))];
    if (!order.length) return;

    const key = keyOf(q, order);
    const known = recent.find((e) => e.key === key);
    if (known && !fresh && (known.done || known === live)) { analytics.track('search', { sites: order.length, cached: 1 }); return replay(known); }
    analytics.track('search', { sites: order.length, cached: 0, tmdb: settings.tmdbKey ? 1 : 0 });

    if (live) { live.done = true; live.stopped = true; }
    const entry = { key, begin: null, results: [], tmdb: null, done: false, stopped: false, at: Date.now() };
    live = entry;
    const id = engine.start(q, order,
      (r) => {
        if (r.status !== 'stopped') scores.record(sites[r.site].name, { ok: r.status === 'ok', found: r.items.length > 0, ms: r.ms });
        entry.results.push(r); toSearch('search-result', r);
      },
      (d) => { entry.done = true; if (live === entry) live = null; toSearch('search-done', d); broadcastRecent(); },
      settings.searchConcurrency);
    const reliability = {};
    for (const i of order) { const x = scores.info(sites[i].name); if (x) reliability[i] = x; }
    entry.begin = { id, q, total: order.length, favorites: favIdx, reliability };
    remember(entry);
    toSearch('search-begin', entry.begin);
    ui.toToolbar('search-begin', entry.begin); // keeps the toolbar box in sync
    ui.showPanel('search');
    broadcastRecent();
    if (settings.tmdbKey) {
      Promise.all([
        searchTmdb(q, settings.tmdbKey, settings.language),
        tmdbGenres(settings.tmdbKey, settings.language).catch(() => ({})),
      ])
        .then(([items, genres]) => ({ id, items, genres }))
        .catch((e) => ({ id, items: [], error: e.message }))
        .then((p) => { entry.tmdb = p; toSearch('tmdb-results', p); });
    }
  }

  ipcMain.on('search-start', (_e, q, opts) => runSearch(q, !!(opts && opts.fresh)));
  ipcMain.on('search-stop', () => {
    engine.stop();
    if (live) { live.done = true; live.stopped = true; live = null; }
    toSearch('search-done', { stopped: true });
    broadcastRecent();
  });
  ipcMain.handle('search-recent', () => summary());
  bus.on('search-concurrency', (n) => engine.setConcurrency(n));
  // Name of the film / series on the site page, offered in an empty search box so the same
  // title can be looked up on the other sites. A site's home page offers nothing.
  ipcMain.handle('now-playing-query', async () => {
    const wc = ui.wc;
    const url = wc.getURL();
    if (!offerableUrl(url)) return '';
    const key = settings.tmdbKey;
    const info = await wc.executeJavaScript(filmTitle.pageInfoScript, true).catch(() => null);
    const np = await nowPlaying({
      url, title: wc.getTitle(), info, siteName: nav.current && nav.current.name,
      tmdbDetails: key ? (kind, id) => tmdbDetails(kind, id, key) : null,
    }).catch(() => null);
    return (np && np.query) || '';
  });
  ipcMain.on('search-restore', (_e, key) => { const e = recent.find((x) => x.key === key); if (e) replay(e); });
  ipcMain.on('search-forget', (_e, key) => {
    if (key) { const i = recent.findIndex((x) => x.key === key && x !== live); if (i >= 0) recent.splice(i, 1); }
    else { recent.splice(0, recent.length, ...(live ? [live] : [])); deleteSaved(); }
    broadcastRecent();
  });
  ipcMain.on('open-result', (_e, i, url, opts) => nav.openSite(i, url, false, { newTab: !!(opts && opts.newTab), fromSearch: true }));

  // Search every site for one film and show its "where to watch" view (discover screen)
  function openFilm(film) {
    toSearch('where-film', film); // arrives before search-begin, so the view opens for it
    runSearch(film.title, false);
    ui.showPanel('search');
  }

  bus.on('open-film', openFilm);

  // The running search, else the most recent one: { q, done, total, results: [{ site, items, status }] }
  const latest = () => {
    const e = live || recent[0];
    return e && e.begin ? { q: e.begin.q, done: e.done, stopped: e.stopped, total: e.begin.total, results: e.results } : null;
  };

  return { run: (q) => runSearch(q, false), openFilm, latest };
}

module.exports = { registerSearch };
