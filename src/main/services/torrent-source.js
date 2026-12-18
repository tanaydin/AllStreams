// Helpers for watching torrents: what counts as a torrent source, which files of a torrent
// can be played, and HTTP Range parsing for the local stream server. No Electron here, so the
// unit tests can load it.
const path = require('path');

const MAX_TORRENT_FILE = 10 * 1024 * 1024; // a .torrent file is metadata only: a few hundred KB at most

const VIDEO_EXT = ['mp4', 'm4v', 'webm', 'mkv', 'mov', 'ogv', 'avi', 'ts', 'm2ts', 'wmv', 'flv', 'mpg', 'mpeg'];
const AUDIO_EXT = ['mp3', 'm4a', 'aac', 'flac', 'ogg', 'opus', 'wav'];
// Formats Chromium plays itself; the others are offered too, but may fail to play
const PLAYABLE_EXT = ['mp4', 'm4v', 'webm', 'mkv', 'mov', 'ogv', 'mp3', 'm4a', 'aac', 'flac', 'ogg', 'opus', 'wav'];

const ext = (name) => path.extname(String(name || '')).slice(1).toLowerCase();

const isMagnet = (s) => typeof s === 'string' && /^magnet:\?/i.test(s.trim()) && /xt=urn:bt[im]h:/i.test(s) && s.length < 8192;

// A 40 hex or 32 base32 character info hash, pasted alone
const isInfoHash = (s) => typeof s === 'string' && /^([a-f0-9]{40}|[a-z2-7]{32})$/i.test(s.trim());

const isTorrentPath = (p) => typeof p === 'string' && /\.torrent$/i.test(p);

// Quick check of .torrent file contents (a bencoded dictionary with an "info" key), so a wrong
// file is refused at once instead of waiting for peers that never come
const looksLikeTorrent = (buf) => !!buf && buf.length > 10 && buf[0] === 0x64 /* d */ && buf.includes('4:info');

// file:// address (e.g. of a file dropped on a page) -> local path, or null
function pathFromFileUrl(url) {
  if (typeof url !== 'string' || !/^file:\/\//i.test(url)) return null;
  try { return require('url').fileURLToPath(url); } catch { return null; }
}

// What the user gave (pasted text, dropped address or file path) ->
// { kind: 'magnet', value } | { kind: 'file', value: path } | null
function classify(input) {
  if (typeof input !== 'string') return null;
  const s = input.trim();
  if (isMagnet(s)) return { kind: 'magnet', value: s };
  if (isInfoHash(s)) return { kind: 'magnet', value: 'magnet:?xt=urn:btih:' + s };
  const fromUrl = pathFromFileUrl(s);
  const p = fromUrl || s;
  if (isTorrentPath(p) && path.isAbsolute(p)) return { kind: 'file', value: p };
  return null;
}

const kindOf = (name) => (VIDEO_EXT.includes(ext(name)) ? 'video' : AUDIO_EXT.includes(ext(name)) ? 'audio' : null);

// Media files of a torrent, biggest first (the film before samples and extras).
// files: [{ name, path, length }] -> [{ index, name, length, kind, playable }]
function mediaFiles(files) {
  return (files || [])
    .map((f, index) => ({ index, name: String(f.path || f.name || ''), length: Number(f.length) || 0, kind: kindOf(f.name || f.path) }))
    .filter((f) => f.kind && !/(^|[\\/._ -])sample([\\/._ -]|$)/i.test(f.name))
    .map((f) => ({ ...f, playable: PLAYABLE_EXT.includes(ext(f.name)) }))
    .sort((a, b) => (b.kind === 'video') - (a.kind === 'video') || b.length - a.length);
}

// Content type for the stream server (Chromium also sniffs, so this only needs to be close)
function mimeOf(name) {
  return {
    mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/mp4', webm: 'video/webm', mkv: 'video/webm', ogv: 'video/ogg',
    mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac', ogg: 'audio/ogg', opus: 'audio/ogg', wav: 'audio/wav',
  }[ext(name)] || 'application/octet-stream';
}

// "bytes=a-b" for a file of `size` bytes -> { start, end } (inclusive), null when there is no
// usable Range header (send the whole file), or false when it cannot be satisfied (416)
function parseRange(header, size) {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(header).trim());
  if (!m || (m[1] === '' && m[2] === '')) return null;
  let start, end;
  if (m[1] === '') { // last N bytes
    const n = Number(m[2]);
    if (!n) return false;
    start = Math.max(0, size - n); end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) return false;
  return { start, end };
}

module.exports = { MAX_TORRENT_FILE, looksLikeTorrent, isMagnet, isInfoHash, isTorrentPath, pathFromFileUrl, classify, mediaFiles, mimeOf, parseRange, ext };
