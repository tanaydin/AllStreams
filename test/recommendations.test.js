const test = require('node:test');
const assert = require('node:assert/strict');
const { pickSeeds, bestMatch, mergeRecommendations } = require('../src/main/services/recommendations');

test('seeds are distinct titles, newest first', () => {
  const s = pickSeeds([{ name: 'Dune' }, { name: 'dune' }, { name: 'Dark', type: 'tv' }, { name: '' }]);
  assert.deepEqual(s.map((x) => x.name), ['Dune', 'Dark']);
});

test('best match prefers the same title and year', () => {
  const r = [{ title: 'Dune', year: '1984', type: 'movie' }, { title: 'Dune', year: '2021', type: 'movie' }, { title: 'Dune Drifter', year: '2020' }];
  assert.equal(bestMatch({ name: 'Dune', year: 2021 }, r).year, '2021');
  assert.equal(bestMatch({ name: 'Unknown thing' }, r).title, 'Dune');
});

test('titles recommended by several watched films come first; watched ones are left out', () => {
  const a = [{ id: 1, type: 'movie', title: 'Arrival' }, { id: 2, type: 'movie', title: 'Interstellar' }, { id: 9, type: 'movie', title: 'Dune' }];
  const b = [{ id: 2, type: 'movie', title: 'Interstellar' }, { id: 3, type: 'movie', title: 'Blade Runner 2049' }];
  const out = mergeRecommendations([a, b], new Set(['dune']));
  assert.deepEqual(out.map((x) => x.title), ['Interstellar', 'Arrival', 'Blade Runner 2049']);
  assert.equal(out[0].votes, 2);
});

test('discover lists: "new" and "top" use /discover with sensible limits', () => {
  const { discoverParams } = require('../src/main/services/tmdb');
  const today = new Date('2026-12-11T12:00:00Z');
  const tvNew = discoverParams('tv', 'new', undefined, today);
  assert.equal(tvNew['first_air_date.gte'], '2025-12-11');
  assert.equal(tvNew['first_air_date.lte'], '2026-12-11');
  assert.equal(discoverParams('movie', 'top')['vote_count.gte'], 1000);
  assert.equal(discoverParams('movie', 'popular', 878).with_genres, 878);
  assert.equal(discoverParams('movie', 'trending'), null);
});
