// Watchlist CSV import, new-episode detection, site reliability scores, TMDB providers.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { parseCsv, parseWatchlist } = require('../src/main/services/watchlist-file');
const { reached, newEpisode, calendar } = require('../src/main/services/new-episodes');
const { mapEpisode } = require('../src/main/services/tmdb');
const { createSiteScores, scoreOf, PRIOR } = require('../src/main/services/site-scores');
const { mapProviders } = require('../src/main/services/tmdb');

test('CSV: quotes, commas and line ends', () => {
  assert.deepStrictEqual(parseCsv('a,b\r\n"x, y","say ""hi"""\n'), [['a', 'b'], ['x, y', 'say "hi"']]);
  assert.deepStrictEqual(parseCsv('a\n"multi\nline"'), [['a'], ['multi\nline']]);
});

test('watchlist: Letterboxd export', () => {
  const csv = 'Date,Name,Year,Letterboxd URI\n2024-01-02,Dune: Part Two,2024,https://boxd.it/x\n2024-01-03,"Paris, Texas",1984,https://boxd.it/y\n';
  assert.deepStrictEqual(parseWatchlist(csv), [
    { title: 'Dune: Part Two', year: '2024', type: '' },
    { title: 'Paris, Texas', year: '1984', type: '' },
  ]);
});

test('watchlist: IMDb export with title types, BOM and duplicates', () => {
  const csv = '﻿Const,Created,Title,Original Title,Title Type,Year\n'
    + 'tt1,2024-01-01,Dark,Dark,TV Series,2017\ntt2,2024-01-01,Heat,Heat,Movie,1995\ntt2,2024-01-01,Heat,Heat,Movie,1995\n';
  assert.deepStrictEqual(parseWatchlist(csv), [
    { title: 'Dark', year: '2017', type: 'tv' },
    { title: 'Heat', year: '1995', type: 'movie' },
  ]);
});

test('watchlist: year from a release date; files without titles are refused', () => {
  assert.deepStrictEqual(parseWatchlist('title,release date,type\nAlien,1979-05-25,movie\n'), [{ title: 'Alien', year: '1979', type: 'movie' }]);
  assert.throws(() => parseWatchlist('foo,bar\n1,2\n'), /invalid/);
  assert.throws(() => parseWatchlist('Name\n'), /invalid/);
});

test('new episode: only aired episodes ahead of the user, at most a season ahead', () => {
  const base = { season: 2, episode: 3, watched: ['2x4'] };
  assert.deepStrictEqual(reached(base), { season: 2, episode: 4 });
  assert.deepStrictEqual(newEpisode({ ...base, latest: { season: 2, episode: 5, air: '2026-01-01' } }, '2026-02-01'), { season: 2, episode: 5, air: '2026-01-01' });
  assert.strictEqual(newEpisode({ ...base, latest: { season: 2, episode: 4, air: '2026-01-01' } }, '2026-02-01'), null);
  assert.strictEqual(newEpisode({ ...base, latest: { season: 2, episode: 5, air: '2026-03-01' } }, '2026-02-01'), null); // not aired
  assert.ok(newEpisode({ ...base, latest: { season: 3, episode: 1, air: '' } }, '2026-02-01'));
  assert.strictEqual(newEpisode({ ...base, latest: { season: 5, episode: 1, air: '' } }, '2026-02-01'), null); // left long ago
  assert.strictEqual(newEpisode({ ...base, latest: null }), null);
});

test('calendar: last week and next two months, one row per show, oldest first', () => {
  const today = '2026-02-01';
  const ep = (season, episode, air, name = '') => ({ season, episode, air, name });
  const items = calendar([
    { key: 'a|X', name: 'Alpha', site: 'X', season: 1, episode: 4, url: 'u1', latest: ep(1, 5, '2026-01-30', 'Five'), next: ep(1, 6, '2026-02-06') },
    { key: 'a|Y', name: 'alpha', site: 'Y', season: 1, episode: 1, latest: ep(1, 5, '2026-01-30'), next: ep(1, 6, '2026-02-06') }, // same show, other site
    { key: 'b|X', name: 'Beta', site: 'X', season: 3, episode: 2, latest: ep(3, 2, '2025-12-01'), next: ep(3, 3, '2026-02-01') },
    { key: 'c|X', name: 'Gamma', site: 'X', season: 1, episode: 1, latest: null, next: ep(2, 1, '2026-06-01') }, // too far ahead
    { key: 'd|X', name: 'Delta', site: 'X', season: 1, episode: 1, latest: ep(1, 2, ''), next: null }, // no date
    { key: 'e|X', name: 'Epsilon', site: 'X', season: 1, episode: 1 }, // never checked
  ], today);
  assert.deepStrictEqual(items.map((i) => [i.name, i.season + 'x' + i.episode, i.air, i.aired, i.isNew]), [
    ['Alpha', '1x5', '2026-01-30', true, true],
    ['Beta', '3x3', '2026-02-01', true, false],
    ['Alpha', '1x6', '2026-02-06', false, false],
  ]);
  assert.strictEqual(items[0].title, 'Five');
  assert.strictEqual(items[0].url, 'u1');
  assert.deepStrictEqual(calendar([], today), []);
});

test('TMDB episode mapping', () => {
  assert.deepStrictEqual(mapEpisode({ season_number: 2, episode_number: 3, air_date: '2026-01-02', name: 'Hi' }), { season: 2, episode: 3, air: '2026-01-02', name: 'Hi' });
  assert.deepStrictEqual(mapEpisode({ season_number: 1, episode_number: 1, air_date: null }), { season: 1, episode: 1, air: '', name: '' });
  assert.strictEqual(mapEpisode(null), null);
});

test('site scores: reliable, fast sites score higher and are saved', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'as-scores-')), 's.json');
  let now = 1000;
  const s = createSiteScores(file, () => now);
  assert.strictEqual(s.score('A'), scoreOf(PRIOR));
  assert.strictEqual(s.info('A'), null);
  for (let i = 0; i < 6; i++) { s.record('A', { ok: true, found: true, ms: 2000 }); s.record('B', { ok: false, found: false, ms: 25000 }); }
  assert.ok(s.score('A') > scoreOf(PRIOR) && scoreOf(PRIOR) > s.score('B'));
  assert.strictEqual(s.info('A').n, 6);
  s.flush();
  assert.strictEqual(createSiteScores(file, () => now).info('A').n, 6);
  now += 91 * 864e5; // not searched for 90+ days: forgotten
  assert.strictEqual(createSiteScores(file, () => now).info('A'), null);
});

test('TMDB providers: one country, sorted, safe link', () => {
  const results = { TR: { link: 'https://www.themoviedb.org/movie/1/watch?locale=TR',
    flatrate: [{ provider_name: 'B', logo_path: '/b.png', display_priority: 2 }, { provider_name: 'A', logo_path: '/a.png', display_priority: 1 }] },
  US: { link: 'javascript:alert(1)', rent: [{ provider_name: 'C', display_priority: 1 }] } };
  const tr = mapProviders(results, 'TR');
  assert.deepStrictEqual(tr.flatrate.map((x) => x.name), ['A', 'B']);
  assert.match(tr.flatrate[0].logo, /^https:\/\/image\.tmdb\.org\/t\/p\/w92\/a\.png$/);
  assert.strictEqual(mapProviders(results, 'US').link, '');
  assert.strictEqual(mapProviders(results, 'DE'), null);
  assert.strictEqual(mapProviders({ DE: { link: '' } }, 'DE'), null);
});

test('site probe: answer time is measured, redirects included', async () => {
  const { probeSite } = require('../src/main/services/site-probe');
  const site = { url: 'https://a.example/', domains: ['a.example'] };
  const res = (status, headers = {}) => ({ status, headers: { get: (k) => headers[k.toLowerCase()] || null }, body: null });
  let hop = 0;
  const fetchFn = async () => {
    await new Promise((r) => setTimeout(r, 30));
    return hop++ === 0 ? res(302, { location: '/home' }) : res(200);
  };
  const r = await probeSite(site, fetchFn);
  assert.strictEqual(r.s, 'ok');
  assert.ok(r.ms >= 55 && r.ms < 2000, String(r.ms)); // two answers of ~30 ms
  const away = await probeSite({ ...site, url: 'https://b.example/' }, async () => res(200));
  assert.strictEqual(away.s, 'moved');
  assert.ok(away.ms >= 0);
  const down = await probeSite(site, async () => { throw new Error('offline'); });
  assert.deepStrictEqual(down, { s: 'down' });
});
