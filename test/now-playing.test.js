// What is playing: TMDB id from the address, title / year / episode for the subtitle search.
const test = require('node:test');
const assert = require('node:assert/strict');
const { tmdbFromUrl, nowPlaying, offerableUrl } = require('../src/main/services/now-playing');
const { searchSubtitles } = require('../src/main/services/subtitles');

test('TMDB id in common streaming addresses', () => {
  assert.deepEqual(tmdbFromUrl('https://catflix.mov/media/tmdb-movie-1368337-odyssey'), { kind: 'movie', id: 1368337 });
  assert.deepEqual(tmdbFromUrl('https://x.example/movie/550'), { kind: 'movie', id: 550 });
  assert.deepEqual(tmdbFromUrl('https://x.example/tv/1399/1/2'), { kind: 'tv', id: 1399 });
  assert.deepEqual(tmdbFromUrl('https://x.example/watch/tv/1399-game-of-thrones'), { kind: 'tv', id: 1399 });
  assert.deepEqual(tmdbFromUrl('https://x.example/play?tmdb=603&type=movie'), { kind: 'movie', id: 603 });
  assert.equal(tmdbFromUrl('https://x.example/movie/the-matrix-1999'), null);
  assert.equal(tmdbFromUrl('https://x.example/'), null);
  assert.equal(tmdbFromUrl('not a url'), null);
});

test('film: exact title and year from the TMDB id', async () => {
  const r = await nowPlaying({
    url: 'https://catflix.mov/media/tmdb-movie-1368337-odyssey', title: 'Catflix', siteName: 'Catflix',
    tmdbDetails: async (kind, id) => (kind === 'movie' && id === 1368337 ? { title: 'The Odyssey', year: '2026' } : null),
  });
  assert.deepEqual(r, { query: 'The Odyssey', year: '2026', season: null, episode: null, tmdb: { kind: 'movie', id: 1368337 }, source: 'tmdb' });
});

test('film without a key: name from og:title, year from the page metadata', async () => {
  const r = await nowPlaying({
    url: 'https://x.example/watch/heat', title: 'Watch Heat Online Free | XSite', siteName: 'XSite',
    info: { og: 'Heat', dates: ['1995-12-15'], ldDates: [] },
  });
  assert.equal(r.query, 'Heat');
  assert.equal(r.year, '1995');
  assert.equal(r.tmdb, null);
});

test('episode: series name, season and episode; year and TMDB id from a name search', async () => {
  const r = await nowPlaying({
    url: 'https://x.example/series/dark/s02e05', title: 'Dark S02E05 - XSite', siteName: 'XSite',
    tmdbSearch: async () => [{ id: 1, title: 'Dark', original: 'Dark', year: '2017', type: 'movie' }, { id: 70523, title: 'Dark', original: 'Dark', year: '2017', type: 'tv' }],
  });
  assert.equal(r.query, 'Dark');
  assert.equal(r.season, 2);
  assert.equal(r.episode, 5);
  assert.equal(r.year, ''); // an episode is found by season and episode
  assert.deepEqual(r.tmdb, { kind: 'tv', id: 70523 });
});

test('a site home page is not a film; a failed TMDB lookup falls back to the page', async () => {
  assert.equal((await nowPlaying({ url: 'https://catflix.mov/', title: 'Catflix', siteName: 'Catflix' })).query, '');
  assert.equal((await nowPlaying({ url: 'https://vumeto.live/', title: 'vumeto.live', siteName: 'Vumeto' })).query, '');
  const r = await nowPlaying({ url: 'https://x.example/movie/550', title: 'Fight Club (1999) - XSite', siteName: 'XSite', tmdbDetails: async () => { throw new Error('offline'); } });
  assert.deepEqual([r.query, r.year, r.tmdb], ['Fight Club', '1999', null]);
});

test('OpenSubtitles: searched by TMDB id when known, by name otherwise', async () => {
  const urls = [];
  const fetchFn = async (u) => { urls.push(String(u)); return { ok: true, status: 200, json: async () => ({ data: [] }) }; };
  await searchSubtitles({ query: 'Dark', season: 2, episode: 5, lang: 'en', key: 'k', tmdb: { kind: 'tv', id: 70523 }, fetchFn });
  await searchSubtitles({ query: 'Heat', year: 1995, lang: 'tr', key: 'k', fetchFn });
  const q = urls.map((u) => new URL(u).searchParams);
  assert.equal(q[0].get('parent_tmdb_id'), '70523');
  assert.equal(q[0].get('query'), null);
  assert.equal(q[0].get('season_number'), '2');
  assert.equal(q[1].get('query'), 'Heat');
  assert.equal(q[1].get('year'), '1995');
  assert.deepEqual([...q[1].keys()], [...q[1].keys()].sort()); // sorted, as the API asks
});

test('search box offer: film pages only, not a site home page', () => {
  assert.strictEqual(offerableUrl('https://catflix.su/movie/dune-2021'), true);
  assert.strictEqual(offerableUrl('https://site.example/?id=42'), true);
  assert.strictEqual(offerableUrl('https://catflix.su/'), false);
  assert.strictEqual(offerableUrl('https://catflix.su'), false);
  assert.strictEqual(offerableUrl('file:///home/x/episode.html'), false);
  assert.strictEqual(offerableUrl('about:blank'), false);
  assert.strictEqual(offerableUrl(''), false);
});
