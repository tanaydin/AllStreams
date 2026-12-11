const test = require('node:test');
const assert = require('node:assert/strict');
const ft = require('../src/main/services/film-title');

test('site name and streaming filler are removed', () => {
  assert.equal(ft.cleanTitle('Watch Dune: Part Two Online Free | Catflix', 'Catflix'), 'Dune: Part Two');
  assert.equal(ft.cleanTitle('Vumeto - Oppenheimer (2023) Full Movie', 'Vumeto'), 'Oppenheimer (2023)');
});

test('year in the title is split off', () => {
  assert.deepEqual(ft.splitYear('Oppenheimer (2023)'), { name: 'Oppenheimer', year: '2023' });
  // A number that cannot be a release year stays part of the name
  assert.deepEqual(ft.splitYear('Blade Runner 2049'), { name: 'Blade Runner 2049', year: '' });
  assert.deepEqual(ft.splitYear('1917 [2019]'), { name: '1917', year: '2019' });
  assert.deepEqual(ft.splitYear('Alien'), { name: 'Alien', year: '' });
});

test('year from meta tags, then JSON-LD', () => {
  assert.equal(ft.yearFromMeta({ dates: ['2024-03-01'], ldDates: ['1999'] }), '2024');
  assert.equal(ft.yearFromMeta({ dates: [], ldDates: ['2010-07-16T00:00:00Z'] }), '2010');
  assert.equal(ft.yearFromMeta({ dates: ['soon'] }), '');
});

test('page title fits in 100 characters with the year kept', () => {
  assert.equal(ft.formatPageTitle('Dune: Part Two', '2024'), 'Dune: Part Two (2024)');
  assert.equal(ft.formatPageTitle('Alien', ''), 'Alien');
  const long = ft.formatPageTitle('x'.repeat(150), '2020');
  assert.equal(long.length, 100);
  assert.ok(long.endsWith(' (2020)'));
});
