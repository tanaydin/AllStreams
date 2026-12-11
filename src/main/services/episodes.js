// Season / episode detection for series pages, the series name, and a guess of the next
// episode's address. Pure functions (unit tested).

const ok = (s, e) => s >= 0 && s <= 60 && e >= 1 && e <= 2000;

// URL patterns, most specific first. Each returns { season, episode, at: [start, end] } where
// "at" is the position of the episode number in the URL (used to build the next address).
const URL_PATTERNS = [
  // ?season=1&episode=5, ?s=1&e=5
  { re: /[?&](?:season|s)=(\d{1,2})&(?:episode|ep|e)=(\d{1,4})\b/i, s: 1, e: 2 },
  // s01e05, s1-e5, s01_ep05
  { re: /\bs(\d{1,2})[-_.]?e(?:p)?(\d{1,4})\b/i, s: 1, e: 2 },
  // season-1-episode-5, season/1/episode/5
  { re: /season[-_/]?(\d{1,2})[-_/]+(?:episode|ep|e)[-_/]?(\d{1,4})\b/i, s: 1, e: 2 },
  // 1x05
  { re: /[-_/](\d{1,2})x(\d{1,4})\b/i, s: 1, e: 2 },
  // /tv/12345/1/5, /series/name/1/5 (two small numbers at the end)
  { re: /\/(?:tv|series|show|shows|watch|dizi|serie)\/[^?#]*?\/(\d{1,2})\/(\d{1,4})\/?(?:[?#]|$)/i, s: 1, e: 2 },
  // episode-5, ep-5 (anime: no season, counted as season 1)
  { re: /(?:episode|ep)[-_/]?(\d{1,4})\b/i, s: 0, e: 1 },
];

function fromUrl(url) {
  const u = String(url || '');
  for (const p of URL_PATTERNS) {
    const m = p.re.exec(u);
    if (!m) continue;
    const season = p.s ? Number(m[p.s]) : 1, episode = Number(m[p.e]);
    if (!ok(season, episode)) continue;
    // Position of the episode digits inside the match
    const rel = m[0].lastIndexOf(m[p.e]);
    return { season, episode, at: [m.index + rel, m.index + rel + m[p.e].length] };
  }
  return null;
}

function fromTitle(title) {
  const t = String(title || '');
  let m = t.match(/\bS(\d{1,2})\s*[ ._-]?\s*E(\d{1,4})\b/i)
    || t.match(/\b(\d{1,2})x(\d{1,4})\b/);
  if (m && ok(+m[1], +m[2])) return { season: +m[1], episode: +m[2] };
  m = t.match(/(?:season|sezon|staffel|saison|temporada|stagione)\s*(\d{1,2})\D{1,20}?(?:episode|bölüm|folge|épisode|episodio|ep\.?)\s*(\d{1,4})/i);
  if (m && ok(+m[1], +m[2])) return { season: +m[1], episode: +m[2] };
  m = t.match(/(\d{1,2})\.\s*sezon\s*(\d{1,4})\.\s*bölüm/i);
  if (m && ok(+m[1], +m[2])) return { season: +m[1], episode: +m[2] };
  m = t.match(/(?:episode|bölüm|folge|épisode|episodio|ep\.?)\s*(\d{1,4})\b/i);
  if (m && ok(1, +m[1])) return { season: 1, episode: +m[1] };
  return null;
}

// Episode of a page: the URL is more reliable than the title
function parseEpisode(url, title) {
  const u = fromUrl(url);
  if (u) return { season: u.season, episode: u.episode };
  return fromTitle(title);
}

// Series name: page title without the site name, filler and the episode part
function seriesName(title, siteName) {
  const parts = String(title || '').split(/\s+[|–—•]\s+|\s+-\s+/).map((x) => x.trim()).filter(Boolean)
    .filter((x) => x.toLowerCase() !== String(siteName || '').toLowerCase());
  let s = parts[0] || '';
  s = s.replace(/^\s*watch\s+/i, '')
    .replace(/\s*\bS\d{1,2}\s*[ ._-]?\s*E\d{1,4}\b.*$/i, '')
    .replace(/\s*\b\d{1,2}x\d{1,4}\b.*$/i, '')
    .replace(/\s*\d{1,2}\.\s*sezon.*$/i, '') // Turkish "5. Sezon"
    .replace(/\s*[,:(-]?\s*(?:season|sezon|staffel|saison|temporada|stagione)\s*\d{1,2}.*$/i, '')
    .replace(/\s*[,:(-]?\s*(?:episode|bölüm|folge|épisode|episodio|ep\.?)\s*\d{1,4}.*$/i, '')
    .replace(/\s+(online|free|hd|full)(\s+(online|free|hd))*\s*$/i, '')
    .replace(/[\s:,-]+$/, '').trim();
  return s.slice(0, 120);
}

// Next episode's address: the episode number in the URL plus one (same zero padding)
function nextEpisodeUrl(url) {
  const u = fromUrl(url);
  if (!u) return null;
  const digits = String(url).slice(u.at[0], u.at[1]);
  const next = String(Number(digits) + 1).padStart(digits.length, '0');
  return String(url).slice(0, u.at[0]) + next + String(url).slice(u.at[1]);
}

module.exports = { parseEpisode, seriesName, nextEpisodeUrl, fromUrl, fromTitle };
