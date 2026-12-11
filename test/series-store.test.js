const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { tempDir } = require('./helpers');
const { createSeries } = require('../src/main/services/series-store');

test('touch keeps one entry per series and site, newest first', (t) => {
  const file = path.join(tempDir(t), 'series.json');
  const s = createSeries(file);
  s.touch({ name: 'Dark', site: 'A', season: 1, episode: 1, url: 'u1' });
  s.touch({ name: 'Severance', site: 'A', season: 1, episode: 2, url: 'u2' });
  const e = s.touch({ name: 'DARK', site: 'A', season: 1, episode: 2, url: 'u3' });
  assert.equal(s.list().length, 2);
  assert.equal(s.list()[0].url, 'u3');
  s.markWatched(e.key, 1, 1); s.markWatched(e.key, 1, 1);
  assert.deepEqual(s.list()[0].watched, ['1x1']);
  s.flush();
  assert.equal(createSeries(file).list()[0].episode, 2);
});
