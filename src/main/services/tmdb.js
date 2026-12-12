// The Movie Database (TMDB) search. Needs the user's own API key (v3 key or v4 read token).
// electron is loaded only when a request is made, so unit tests can run without the Electron binary
const net = { fetch: (...args) => require('electron').net.fetch(...args) };

const IMG = 'https://image.tmdb.org/t/p/w185';

const isV3 = (key) => /^[a-f0-9]{32}$/i.test(key);
const headers = (key) => (isV3(key) ? { accept: 'application/json' } : { accept: 'application/json', Authorization: 'Bearer ' + key });

// One TMDB result in the shape the pages use
const mapItem = (x, kind) => ({
  id: x.id,
  type: x.media_type || kind,
  title: x.title || x.name || '',
  original: x.original_title || x.original_name || '',
  year: (x.release_date || x.first_air_date || '').slice(0, 4),
  rating: x.vote_count ? Math.round(x.vote_average * 10) / 10 : null,
  overview: x.overview || '',
  poster: x.poster_path ? IMG + x.poster_path : '',
  genres: x.genre_ids || [],
  popularity: x.popularity || 0,
});

async function tmdbGet(path, params, key, language) {
  const u = new URL('https://api.themoviedb.org/3' + path);
  u.searchParams.set('language', language || 'en');
  for (const [k, v] of Object.entries(params || {})) if (v !== undefined && v !== '') u.searchParams.set(k, String(v));
  if (isV3(key)) u.searchParams.set('api_key', key);
  const r = await net.fetch(u.toString(), { headers: headers(key) });
  if (!r.ok) throw new Error('TMDB ' + r.status);
  return r.json();
}

// Discover lists. kind: 'movie' | 'tv'; list: 'trending' | 'popular' | 'new' | 'top' | 'genre'
const LIST_PATHS = {
  trending: (k) => `/trending/${k}/week`,
  popular: (k) => `/${k}/popular`,
  new: (k) => (k === 'movie' ? '/movie/now_playing' : '/tv/on_the_air'),
  top: (k) => `/${k}/top_rated`,
};
async function tmdbList(kind, list, key, language, { genre, page } = {}) {
  kind = kind === 'tv' ? 'tv' : 'movie';
  const params = discoverParams(kind, list, genre);
  const j = params
    ? await tmdbGet(`/discover/${kind}`, { ...params, page: page || 1 }, key, language)
    : await tmdbGet((LIST_PATHS[list] || LIST_PATHS.trending)(kind), { page: page || 1 }, key, language);
  return (j.results || []).filter((x) => !x.adult).map((x) => mapItem(x, kind));
}

// /discover parameters for a list, or null when the plain list endpoint is right.
// "new" and "top" always go through /discover: the plain endpoints return long-running
// talk shows as "on the air" and barely voted titles as "top rated".
function discoverParams(kind, list, genre, today = new Date()) {
  const day = (d) => d.toISOString().slice(0, 10);
  const dateKey = kind === 'movie' ? 'primary_release_date' : 'first_air_date';
  const base = { include_adult: 'false', with_genres: genre || undefined };
  if (list === 'top') return { ...base, sort_by: 'vote_average.desc', 'vote_count.gte': kind === 'movie' ? 1000 : 300 };
  if (list === 'new') {
    const from = new Date(today); from.setDate(from.getDate() - (kind === 'movie' ? 180 : 365));
    return { ...base, sort_by: 'popularity.desc', 'vote_count.gte': 10, [dateKey + '.gte']: day(from), [dateKey + '.lte']: day(today) };
  }
  if (genre) return { ...base, sort_by: 'popularity.desc', 'vote_count.gte': 50 };
  return null; // trending / popular without a genre
}

async function tmdbRecommendations(kind, id, key, language) {
  const j = await tmdbGet(`/${kind === 'tv' ? 'tv' : 'movie'}/${Number(id)}/recommendations`, {}, key, language);
  return (j.results || []).filter((x) => !x.adult).map((x) => mapItem(x, kind));
}

// Official services that carry a title in one country (data by JustWatch, through TMDB):
// { link, flatrate: [{ name, logo }], free, ads, rent, buy } or null when none is known
const LOGO = 'https://image.tmdb.org/t/p/w92';
function mapProviders(results, country) {
  const r = results && results[country];
  if (!r) return null;
  const list = (a) => (Array.isArray(a) ? a : [])
    .sort((x, y) => (x.display_priority || 0) - (y.display_priority || 0))
    .slice(0, 8)
    .map((p) => ({ name: String(p.provider_name || ''), logo: p.logo_path ? LOGO + p.logo_path : '' }));
  const out = { link: /^https:\/\/www\.themoviedb\.org\//.test(r.link || '') ? r.link : '',
    flatrate: list(r.flatrate), free: list(r.free), ads: list(r.ads), rent: list(r.rent), buy: list(r.buy) };
  return out.flatrate.length || out.free.length || out.ads.length || out.rent.length || out.buy.length ? out : null;
}
async function tmdbProviders(kind, id, country, key) {
  const j = await tmdbGet(`/${kind === 'tv' ? 'tv' : 'movie'}/${Number(id)}/watch/providers`, {}, key);
  return mapProviders(j.results, country);
}

// One TMDB episode as { season, episode, air, name }, or null
function mapEpisode(ep) {
  if (!ep) return null;
  return { season: ep.season_number, episode: ep.episode_number, air: String(ep.air_date || ''), name: String(ep.name || '') };
}

// The TV show for a series name with its newest aired and next scheduled episode:
// { id, latest: episode | null, next: episode | null } or null when TMDB has no such show
async function tmdbLatestEpisode(name, key, knownId) {
  let id = Number(knownId) || 0;
  if (!id) {
    const j = await tmdbGet('/search/tv', { query: name, include_adult: 'false' }, key);
    const best = (j.results || []).find((x) => !x.adult);
    if (!best) return null;
    id = best.id;
  }
  const show = await tmdbGet(`/tv/${id}`, {}, key);
  return { id, latest: mapEpisode(show.last_episode_to_air), next: mapEpisode(show.next_episode_to_air) };
}

// Title and year of one film / show (original language title as a fallback)
async function tmdbDetails(kind, id, key) {
  const j = await tmdbGet(`/${kind === 'tv' ? 'tv' : 'movie'}/${Number(id)}`, {}, key, 'en');
  const title = j.title || j.name || j.original_title || j.original_name || '';
  return { title, year: (j.release_date || j.first_air_date || '').slice(0, 4) };
}

async function searchTmdb(query, key, language) {
  const v3 = isV3(key);
  const u = new URL('https://api.themoviedb.org/3/search/multi');
  u.searchParams.set('query', query);
  u.searchParams.set('language', language || 'en');
  u.searchParams.set('include_adult', 'false');
  if (v3) u.searchParams.set('api_key', key);
  const r = await net.fetch(u.toString(), {
    headers: v3 ? { accept: 'application/json' } : { accept: 'application/json', Authorization: 'Bearer ' + key },
  });
  if (!r.ok) throw new Error('TMDB ' + r.status);
  const j = await r.json();
  return (j.results || [])
    .filter((x) => x.media_type === 'movie' || x.media_type === 'tv')
    .slice(0, 12)
    .map((x) => mapItem(x));
}

// Genre names (movie + TV) for one language: { id: name }. Cached while the app runs.
const genreCache = new Map();
async function tmdbGenres(key, language) {
  const lang = language || 'en';
  if (genreCache.has(lang)) return genreCache.get(lang);
  const out = {};
  for (const kind of ['movie', 'tv']) {
    const u = new URL(`https://api.themoviedb.org/3/genre/${kind}/list`);
    u.searchParams.set('language', lang);
    if (isV3(key)) u.searchParams.set('api_key', key);
    const r = await net.fetch(u.toString(), { headers: headers(key) });
    if (!r.ok) throw new Error('TMDB ' + r.status);
    for (const g of (await r.json()).genres || []) out[g.id] = g.name;
  }
  genreCache.set(lang, out);
  return out;
}

// Genre names per kind for one language: { movie: { id: name }, tv: { id: name } }
const genreListCache = new Map();
async function tmdbGenreLists(key, language) {
  const lang = language || 'en';
  if (genreListCache.has(lang)) return genreListCache.get(lang);
  const out = { movie: {}, tv: {} };
  for (const kind of ['movie', 'tv']) {
    const j = await tmdbGet(`/genre/${kind}/list`, {}, key, lang);
    for (const g of j.genres || []) out[kind][g.id] = g.name;
  }
  genreListCache.set(lang, out);
  return out;
}

module.exports = { searchTmdb, tmdbGenres, tmdbList, discoverParams, tmdbRecommendations, tmdbGenreLists, mapItem, mapProviders, tmdbProviders, tmdbLatestEpisode, mapEpisode, tmdbDetails };
