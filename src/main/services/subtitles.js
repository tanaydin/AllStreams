// Subtitles: parsing SRT / WebVTT into cues, decoding legacy encodings, the OpenSubtitles API,
// and the script that shows cues on the page's main <video> (as a TextTrack, so no file URL
// is needed and site CSP cannot block it).

const MAX_CUES = 10000;

// "00:01:02,345" / "01:02.345" -> seconds
function parseTime(s) {
  const m = /^(?:(\d+):)?(\d{1,2}):(\d{1,2})[.,](\d{1,3})$/.exec(String(s).trim());
  if (!m) return NaN;
  return (Number(m[1] || 0) * 3600) + Number(m[2]) * 60 + Number(m[3]) + Number(m[4].padEnd(3, '0')) / 1000;
}

// Keep the few tags VTTCue understands; drop the rest (e.g. <font>, {\an8})
const cleanText = (t) => t
  .replace(/\{\\[^}]*\}/g, '')
  .replace(/<(\/?)(i|b|u)>/gi, '\u0001$1$2\u0002')
  .replace(/<[^>]*>/g, '')
  .replace(/\u0001/g, '<').replace(/\u0002/g, '>')
  .trim();

// SRT or WebVTT text -> [{ start, end, text }] sorted by start
function parseSubtitles(text) {
  const src = String(text || '').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const cues = [];
  for (const block of src.split(/\n{2,}/)) {
    const lines = block.split('\n');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue;
    const [a, b] = lines[i].split('-->');
    const start = parseTime(a), end = parseTime(String(b).trim().split(/\s+/)[0]);
    const body = cleanText(lines.slice(i + 1).join('\n'));
    if (!isFinite(start) || !isFinite(end) || end <= start || !body) continue;
    cues.push({ start, end, text: body });
    if (cues.length >= MAX_CUES) break;
  }
  return cues.sort((x, y) => x.start - y.start);
}

// Legacy code page per language, for files that are not UTF-8
const LEGACY = { tr: 'windows-1254', ru: 'windows-1251', uk: 'windows-1251', el: 'windows-1253', ar: 'windows-1256', fa: 'windows-1256',
  cs: 'windows-1250', pl: 'windows-1250', hu: 'windows-1250', ro: 'windows-1250', th: 'windows-874', vi: 'windows-1258',
  'zh-CN': 'gbk', 'zh-TW': 'big5', ja: 'shift_jis', ko: 'euc-kr' };
function decodeSubtitle(buf, lang) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes);
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { /* legacy code page */ }
  if (LEGACY[lang]) return new TextDecoder(LEGACY[lang]).decode(bytes);
  // Language unknown: guess from what Western decoding produces
  const west = new TextDecoder('windows-1252').decode(bytes);
  const letters = west.match(/\p{L}/gu) || [];
  const high = letters.filter((c) => c >= '\u00c0' && c <= '\u00ff').length;
  if (letters.length && high / letters.length > 0.4) return new TextDecoder('windows-1251').decode(bytes); // Cyrillic
  if (/[ÞþÝýÐð]/.test(west)) return new TextDecoder('windows-1254').decode(bytes); // Turkish ş ı İ ğ
  return west;
}

// App language -> OpenSubtitles language code
const osLang = (l) => ({ pt: 'pt-BR', 'zh-CN': 'zh-CN', 'zh-TW': 'zh-TW' }[l] || String(l || 'en').split('-')[0]);

// ---------- OpenSubtitles (user's own API key) ----------
const API = 'https://api.opensubtitles.com/api/v1';
const headers = (key) => ({ 'Api-Key': key, 'User-Agent': 'AllStreams v1.0', 'Content-Type': 'application/json', Accept: 'application/json' });

// One row per subtitle file, most downloaded first
function mapResults(json) {
  const out = [];
  for (const r of (json && json.data) || []) {
    const a = r.attributes || {};
    const f = (a.files || [])[0];
    if (!f || !f.file_id) continue;
    const fd = a.feature_details || {};
    out.push({
      fileId: f.file_id,
      release: String(a.release || f.file_name || fd.title || '').slice(0, 200),
      title: String(fd.title || fd.movie_name || ''),
      year: fd.year || null,
      season: fd.season_number || null,
      episode: fd.episode_number || null,
      lang: String(a.language || ''),
      downloads: Number(a.download_count) || 0,
      hi: !!a.hearing_impaired,
    });
  }
  return out.sort((x, y) => y.downloads - x.downloads);
}

// tmdb: { kind, id } of the title when known: a film is found by its id, an episode by its
// series' id (parent_tmdb_id) with season and episode; far more precise than the name
async function searchSubtitles({ query, year, season, episode, lang, key, tmdb, fetchFn = fetch }) {
  const p = new URLSearchParams({ languages: lang });
  if (tmdb && tmdb.id) p.set(tmdb.kind === 'tv' ? 'parent_tmdb_id' : 'tmdb_id', String(Number(tmdb.id)));
  else p.set('query', String(query).slice(0, 200));
  if (year && !(tmdb && tmdb.id)) p.set('year', year);
  if (season) p.set('season_number', season);
  if (episode) p.set('episode_number', episode);
  p.sort(); // the API asks for sorted parameters (otherwise it answers with a redirect)
  const r = await fetchFn(API + '/subtitles?' + p, { headers: headers(key) });
  if (r.status === 401 || r.status === 403) throw new Error('key');
  if (!r.ok) throw new Error('http ' + r.status);
  return mapResults(await r.json());
}

// Returns the subtitle file's bytes
async function downloadSubtitle({ fileId, key, fetchFn = fetch }) {
  const r = await fetchFn(API + '/download', { method: 'POST', headers: headers(key), body: JSON.stringify({ file_id: Number(fileId) }) });
  if (r.status === 401 || r.status === 403) throw new Error('key');
  if (r.status === 406 || r.status === 429) throw new Error('quota');
  if (!r.ok) throw new Error('http ' + r.status);
  const j = await r.json();
  if (!j.link || !/^https:\/\//.test(j.link)) throw new Error('http');
  const f = await fetchFn(j.link);
  if (!f.ok) throw new Error('http ' + f.status);
  return new Uint8Array(await f.arrayBuffer());
}

// Runs in the frame of the main video: show cues (shifted by offset seconds), or remove ours
// when cues is null. Returns true when a video was found.
const showCuesScript = (cues, offset, lang) => `(() => {
    let v = null;
    for (const x of document.querySelectorAll('video')) {
      if (isFinite(x.duration) && x.duration > 60 && (!v || x.duration > v.duration)) v = x;
    }
    if (!v) return false;
    const cues = ${JSON.stringify(cues)};
    let tr = v.__allstreamsTrack;
    if (tr) { while (tr.cues && tr.cues.length) tr.removeCue(tr.cues[0]); tr.mode = 'disabled'; }
    if (!cues) return true;
    if (!tr) tr = v.__allstreamsTrack = v.addTextTrack('subtitles', 'AllStreams', ${JSON.stringify(String(lang || ''))});
    // Hide the site's own subtitles while ours are on
    for (const t of v.textTracks) if (t !== tr && t.mode === 'showing') t.mode = 'hidden';
    const off = ${Number(offset) || 0};
    for (const [s, e, text] of cues) {
      if (e + off <= 0) continue;
      try { tr.addCue(new VTTCue(Math.max(0, s + off), e + off, text)); } catch {}
    }
    tr.mode = 'showing';
    return true;
  })()`;

module.exports = { parseTime, parseSubtitles, decodeSubtitle, osLang, mapResults, searchSubtitles, downloadSubtitle, showCuesScript };
