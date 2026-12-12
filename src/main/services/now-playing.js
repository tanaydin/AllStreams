// What is playing on the site page: title, year, season / episode and, when the address holds
// one, the TMDB id. Used to fill in the subtitle search.
//   page title / og:title / release-date meta and JSON-LD  ->  name, year
//   TMDB id in the address (+ the user's TMDB key)        ->  exact title and year
//   TMDB search by name (+ key)                          ->  year, when still missing
const filmTitle = require('./film-title');
const { parseEpisode, seriesName } = require('./episodes');

// TMDB id in a streaming site's address: /tmdb-movie-123-name, /movie/123, /tv/123/1/2,
// /watch/tv/123, ?tmdb=123 (with ?type=tv). -> { kind: 'movie' | 'tv', id } or null
function tmdbFromUrl(url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  const path = decodeURIComponent(u.pathname).toLowerCase();
  let m = path.match(/tmdb[-_]?(movie|tv|show|series)[-_/](\d{1,8})(?!\d)/);
  if (m) return { kind: m[1] === 'movie' ? 'movie' : 'tv', id: Number(m[2]) };
  m = path.match(/\/(movie|movies|film|tv|show|shows|series)\/(\d{1,8})(?=\/|$|-)/);
  if (m) return { kind: /^(movie|movies|film)$/.test(m[1]) ? 'movie' : 'tv', id: Number(m[2]) };
  const q = u.searchParams.get('tmdb') || u.searchParams.get('tmdb_id') || u.searchParams.get('tmdbId');
  if (q && /^\d{1,8}$/.test(q)) {
    const type = (u.searchParams.get('type') || u.searchParams.get('media_type') || '').toLowerCase();
    return { kind: /^(tv|show|series)$/.test(type) ? 'tv' : 'movie', id: Number(q) };
  }
  return null;
}

/**
 * @param {object} p
 * @param {string} p.url      page address
 * @param {string} p.title    page title
 * @param {object} [p.info]   result of filmTitle.pageInfoScript (og:title, dates)
 * @param {string} [p.siteName]
 * @param {Function} [p.tmdbDetails] (kind, id) -> { title, year } (needs the user's key)
 * @param {Function} [p.tmdbSearch]  (name) -> [{ title, original, year, type, id }]
 * @returns {Promise<{ query, year, season, episode, tmdb: { kind, id } | null, source }>}
 */
async function nowPlaying({ url, title, info, siteName, tmdbDetails, tmdbSearch }) {
  const ep = parseEpisode(url, title);
  const raw = (info && info.og) || title;
  const { name, year: titleYear } = filmTitle.splitYear(filmTitle.cleanTitle(raw, siteName));
  let query = (ep && (seriesName(raw, siteName) || seriesName(title, siteName))) || name || '';
  // A site's home page is not a film; nor is a page title that is only an address
  // ("vumeto.live" while the page loads or after it failed)
  if (siteName && query.toLowerCase() === String(siteName).toLowerCase()) query = '';
  if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(query.trim())) query = '';
  let year = titleYear || filmTitle.yearFromMeta(info || {});
  let source = 'page';
  let tmdb = tmdbFromUrl(url);
  if (tmdb && ep) tmdb.kind = 'tv';

  // Exact details from the id in the address
  if (tmdb && tmdbDetails) {
    const d = await tmdbDetails(tmdb.kind, tmdb.id).catch(() => null);
    if (d && d.title) { query = d.title; year = d.year || year; source = 'tmdb'; } else tmdb = null;
  }
  // Year still missing: best TMDB match by name
  if (!tmdb && query && !year && tmdbSearch) {
    const hits = await tmdbSearch(query).catch(() => []);
    const low = query.toLowerCase();
    const want = ep ? 'tv' : null;
    const pool = want ? hits.filter((h) => h.type === want) : hits;
    const hit = pool.find((h) => [h.title, h.original].some((x) => String(x).toLowerCase() === low));
    if (hit) {
      year = filmTitle.validYear(hit.year) || '';
      tmdb = { kind: hit.type === 'tv' ? 'tv' : 'movie', id: hit.id };
      source = 'tmdb-search';
    }
  }
  return {
    query: query.slice(0, 200),
    // An episode is found by season and episode; the year would be the series' first year
    year: ep ? '' : year || '',
    season: ep ? ep.season : null,
    episode: ep ? ep.episode : null,
    tmdb,
    source,
  };
}

// Is this a page worth offering in an empty search box? A site's home page ("/", no query) or a
// non-web page is not a film.
function offerableUrl(href) {
  let url;
  try { url = new URL(href); } catch { return false; }
  return /^https?:$/.test(url.protocol) && (url.pathname.replace(/\/+$/, '') !== '' || !!url.search);
}

module.exports = { tmdbFromUrl, nowPlaying, offerableUrl };
