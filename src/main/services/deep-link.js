// allstreams:// links. Pure functions (unit tested).
//
//   allstreams://open?url=<page address>          open a page of a site in the list
//   allstreams://search?q=<text>                  search every site
//   allstreams://film?title=Dune&year=2021&type=movie&id=438631
//                                                 "where to watch" for a film or series (id: TMDB)
//
// Links come from outside the app (a browser, a chat): everything is checked and capped here,
// and the page address must still belong to a site in the list before anything opens.
const SCHEME = 'allstreams';

const text = (v, max) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

// -> { action: 'open', url } | { action: 'search', q } | { action: 'film', title, year, type, id } | null
function parseDeepLink(link) {
  let u;
  try { u = new URL(String(link || '').trim()); } catch { return null; }
  if (u.protocol !== SCHEME + ':') return null;
  // allstreams://open?… has "open" as its host; allstreams:open?… as its path
  const action = (u.hostname || u.pathname.replace(/^\/+|\/+$/g, '')).toLowerCase();
  const p = u.searchParams;
  if (action === 'open') {
    const url = text(p.get('url'), 2000);
    try { if (!/^https?:$/.test(new URL(url).protocol)) return null; } catch { return null; }
    return { action, url };
  }
  if (action === 'search') {
    const q = text(p.get('q'), 100);
    return q ? { action, q } : null;
  }
  if (action === 'film') {
    const title = text(p.get('title'), 100);
    if (!title) return null;
    const year = /^\d{4}$/.test(p.get('year') || '') ? p.get('year') : '';
    const id = /^\d{1,9}$/.test(p.get('id') || '') ? Number(p.get('id')) : 0;
    return { action, title, year, type: p.get('type') === 'tv' ? 'tv' : 'movie', id };
  }
  return null;
}

// Link to a page, to share or to keep outside the app
const pageLink = (url) => `${SCHEME}://open?url=${encodeURIComponent(url)}`;

// The link among command line arguments (Windows and Linux pass it as one)
const linkInArgv = (argv) => (argv || []).find((a) => typeof a === 'string' && a.toLowerCase().startsWith(SCHEME + ':')) || null;

module.exports = { SCHEME, parseDeepLink, pageLink, linkInArgv };
