// Watchlists exported by other services, as CSV: Letterboxd (watchlist.csv: Date, Name, Year,
// Letterboxd URI), IMDb (Const, …, Title, Title Type, …, Year, …) and Trakt / generic files
// with a title and a year column. Returns [{ title, year, type }]; type 'movie' | 'tv' | ''.
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_ITEMS = 5000;

// RFC 4180: quoted fields, "" inside quotes, CRLF or LF line ends
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"' && field === '') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((x) => x !== '')) rows.push(row);
  return rows;
}

const TV_TYPES = /^(tv ?series|tv ?mini ?series|tv|show|series|episode|tvseries|tvminiseries)$/i;
const MOVIE_TYPES = /^(movie|film|feature|tv ?movie|short|video|tvmovie)$/i;

function parseWatchlist(text) {
  if (typeof text !== 'string' || text.length > MAX_BYTES) throw new Error('invalid');
  const rows = parseCsv(text.replace(/^﻿/, ''));
  if (rows.length < 2) throw new Error('invalid');
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const col = (...names) => head.findIndex((h) => names.includes(h));
  const ti = col('name', 'title', 'original title', 'movie', 'film');
  if (ti < 0) throw new Error('invalid');
  const yi = col('year', 'release year');
  const di = col('release date', 'released');
  const ki = col('title type', 'type', 'media type');
  const out = [], seen = new Set();
  for (const r of rows.slice(1)) {
    const title = String(r[ti] || '').replace(/\s+/g, ' ').trim().slice(0, 200);
    if (!title) continue;
    let year = String((yi >= 0 && r[yi]) || '').trim();
    if (!/^\d{4}$/.test(year)) year = ((di >= 0 && String(r[di] || '').match(/\b(\d{4})\b/)) || [])[1] || '';
    const kind = String((ki >= 0 && r[ki]) || '').trim();
    const type = TV_TYPES.test(kind) ? 'tv' : MOVIE_TYPES.test(kind) ? 'movie' : '';
    const key = title.toLowerCase() + '|' + year;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ title, year, type });
    if (out.length >= MAX_ITEMS) break;
  }
  if (!out.length) throw new Error('invalid');
  return out;
}

module.exports = { parseCsv, parseWatchlist };
