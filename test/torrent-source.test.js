const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { pathToFileURL } = require('url');
const src = require('../src/main/services/torrent-source');

const HASH = 'c9e15763f722f23e98a29decdfae341b98d53056';

test('classify: magnet links, info hashes and .torrent paths', () => {
  assert.deepEqual(src.classify(` magnet:?xt=urn:btih:${HASH}&dn=x `), { kind: 'magnet', value: `magnet:?xt=urn:btih:${HASH}&dn=x` });
  assert.deepEqual(src.classify(HASH), { kind: 'magnet', value: 'magnet:?xt=urn:btih:' + HASH });
  // Absolute paths of this platform (C:\\… on Windows)
  const film = path.resolve('/home/a/My Film.torrent'), other = path.resolve('/home/a/b.TORRENT');
  assert.deepEqual(src.classify(pathToFileURL(film).href), { kind: 'file', value: film });
  assert.deepEqual(src.classify(other), { kind: 'file', value: other });
  for (const bad of ['', 'magnet:?dn=x', 'https://x.org/a.torrent', 'relative.torrent', pathToFileURL(path.resolve('/a/film.mp4')).href, null]) {
    assert.equal(src.classify(bad), null, String(bad));
  }
});

test('mediaFiles: videos first, biggest first, samples and other files left out', () => {
  const list = src.mediaFiles([
    { path: 'F/readme.txt', length: 10 },
    { path: 'F/Sample/sample.mkv', length: 50 },
    { path: 'F/extra.mp4', length: 100 },
    { path: 'F/film.mkv', length: 1000 },
    { path: 'F/theme.mp3', length: 5000 },
    { path: 'F/film.avi', length: 10 },
  ]);
  assert.deepEqual(list.map((f) => [f.index, f.kind, f.playable]), [[3, 'video', true], [2, 'video', true], [5, 'video', false], [4, 'audio', true]]);
});

test('parseRange', () => {
  assert.equal(src.parseRange(undefined, 100), null);
  assert.deepEqual(src.parseRange('bytes=0-', 100), { start: 0, end: 99 });
  assert.deepEqual(src.parseRange('bytes=10-20', 100), { start: 10, end: 20 });
  assert.deepEqual(src.parseRange('bytes=90-500', 100), { start: 90, end: 99 });
  assert.deepEqual(src.parseRange('bytes=-10', 100), { start: 90, end: 99 });
  assert.equal(src.parseRange('bytes=100-', 100), false);
  assert.equal(src.parseRange('bytes=5-1', 100), false);
  assert.equal(src.parseRange('items=1-2', 100), null);
});

test('looksLikeTorrent', () => {
  assert.equal(src.looksLikeTorrent(Buffer.from('d8:announce3:abc4:infod4:name1:aee')), true);
  assert.equal(src.looksLikeTorrent(Buffer.from('not really a torrent')), false);
  assert.equal(src.looksLikeTorrent(null), false);
});

test('mimeOf', () => {
  assert.equal(src.mimeOf('a.MP4'), 'video/mp4');
  assert.equal(src.mimeOf('a.xyz'), 'application/octet-stream');
});
