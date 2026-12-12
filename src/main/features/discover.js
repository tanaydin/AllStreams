// TMDB discover screen (in the library) and "For you" recommendations from the watch history.
// Needs the user's TMDB key; without one the page shows how to add it.
const { ipcMain, shell } = require('electron');
const { settings } = require('../settings');
const analytics = require('../analytics');
const filmTitle = require('../services/film-title');
const { seriesName, parseEpisode } = require('../services/episodes');
const { titleKey } = require('../../renderer/scripts/shared');
const { searchTmdb, tmdbList, tmdbRecommendations, tmdbGenreLists, tmdbProviders } = require('../services/tmdb');
const { pickSeeds, bestMatch, mergeRecommendations } = require('../services/recommendations');

const LISTS = ['trending', 'popular', 'new', 'top'];
const RECS_TTL = 60 * 60000;

function registerDiscover({ ui, historyStore, seriesStore, search }) {
  const key = () => settings.tmdbKey;
  const lang = () => settings.language;
  const matchCache = new Map(); // titleKey -> TMDB item (or null) while the app runs
  let recs = null;              // { at, lang, items }

  // Watched titles, newest first: series by name, films by their cleaned page title
  function watchedEntries() {
    const out = [];
    for (const s of seriesStore.list()) out.push({ name: s.name, type: 'tv', at: s.updatedAt || 0 });
    for (const h of historyStore.list()) {
      if (parseEpisode(h.url, h.title)) continue; // episodes are covered by the series list
      const { name, year } = filmTitle.splitYear(filmTitle.cleanTitle(h.title, h.site));
      if (name) out.push({ name, year, at: h.watchedAt || 0 });
    }
    return out.sort((a, b) => b.at - a.at);
  }

  async function lookup(seed) {
    const k = titleKey(seed.name) + '|' + (seed.year || '');
    if (matchCache.has(k)) return matchCache.get(k);
    const hit = bestMatch(seed, await searchTmdb(seed.name, key(), lang()).catch(() => []));
    matchCache.set(k, hit);
    return hit;
  }

  async function forYou(fresh) {
    if (!fresh && recs && recs.lang === lang() && Date.now() - recs.at < RECS_TTL) return recs.items;
    const entries = watchedEntries();
    const watched = new Set(entries.map((e) => titleKey(e.name)));
    const seeds = pickSeeds(entries);
    const found = (await Promise.all(seeds.map(lookup))).filter(Boolean);
    found.forEach((f) => { watched.add(titleKey(f.title)); watched.add(titleKey(f.original)); });
    const lists = await Promise.all(found.map((f) => tmdbRecommendations(f.type, f.id, key(), lang()).catch(() => [])));
    const items = mergeRecommendations(lists, watched);
    recs = { at: Date.now(), lang: lang(), items, seeds: found.map((f) => f.title) };
    return items;
  }

  ipcMain.handle('discover-list', async (_e, { kind, list, genre } = {}) => {
    if (!key()) return { needKey: true, items: [] };
    try {
      if (list === 'forYou') {
        const items = await forYou(false);
        return { items, seeds: recs ? recs.seeds : [] };
      }
      if (!LISTS.includes(list)) list = 'trending';
      return { items: await tmdbList(kind, list, key(), lang(), { genre: Number(genre) || undefined }) };
    } catch (e) { return { error: e.message, items: [] }; }
  });
  ipcMain.handle('discover-genres', async () => {
    if (!key()) return { movie: {}, tv: {} };
    return tmdbGenreLists(key(), lang()).catch(() => ({ movie: {}, tv: {} }));
  });
  // Official services in the user's country for the "where to watch" view. The country comes
  // from the system's region setting; US when the system gives none.
  const providerCache = new Map();
  ipcMain.handle('tmdb-providers', async (_e, kind, id) => {
    if (!key() || !Number(id) || settings.legalProviders === false) return null;
    const country = analytics.getCountry() || 'US';
    const k = `${kind}:${id}:${country}`;
    if (providerCache.has(k)) return providerCache.get(k);
    // Only answers are kept: after a failure (offline, timeout, wrong key) the next open retries
    try {
      const p = await tmdbProviders(kind, id, country, key());
      const out = p && { ...p, country };
      providerCache.set(k, out);
      return out;
    } catch { return null; }
  });
  // "More on TMDB": the only outside address this view opens, in the system browser
  ipcMain.on('open-tmdb-link', (_e, url) => {
    if (/^https:\/\/www\.themoviedb\.org\/[^\s]*$/.test(String(url))) { analytics.track('legal_providers_open'); shell.openExternal(url); }
  });

  // A discover card: search every site for it and show "where to watch"
  ipcMain.on('discover-open', (_e, item) => {
    if (!item || !item.title) return;
    analytics.track('discover_open', { type: item.type === 'tv' ? 'tv' : 'movie' });
    search.openFilm({
      id: Number(item.id) || 0,
      title: String(item.title).slice(0, 100), original: String(item.original || '').slice(0, 100),
      year: String(item.year || '').slice(0, 4), type: item.type === 'tv' ? 'tv' : 'movie',
      rating: Number(item.rating) || null, overview: String(item.overview || '').slice(0, 1000),
      poster: /^https:\/\/image\.tmdb\.org\//.test(item.poster || '') ? item.poster : '', genres: (item.genres || []).map(Number).slice(0, 10),
    });
  });
}

module.exports = { registerDiscover };
