const test = require('node:test');
const assert = require('node:assert/strict');
const { urlStepScore, scoreNextCandidate, MIN_SCORE } = require('../src/main/services/next-episode');

const cur = 'https://site.example/show/breaking-bad/season-1/episode-4';
const score = (c) => scoreNextCandidate(c, cur);

test('URL with the episode number +1 is recognised', () => {
  assert.equal(urlStepScore(cur, 'https://site.example/show/breaking-bad/season-1/episode-5'), 5);
  assert.equal(urlStepScore('https://s.example/watch?id=9&ep=4', 'https://s.example/watch?id=9&ep=5'), 5);
  assert.equal(urlStepScore(cur, 'https://site.example/show/breaking-bad/season-1/episode-6'), 0);
  assert.equal(urlStepScore(cur, 'https://site.example/show/breaking-bad/season-2/episode-5'), 0); // two numbers changed
  assert.equal(urlStepScore(cur, 'https://other.example/show/breaking-bad/season-1/episode-5'), 0);
});

test('typical "next episode" controls pass the threshold', () => {
  assert.ok(score({ text: 'Next Episode', meta: 'btn' }) >= MIN_SCORE);
  assert.ok(score({ text: 'Sonraki bölüm' }) >= MIN_SCORE);
  assert.ok(score({ text: '', meta: 'jw-icon next-episode-button', href: '' }) >= MIN_SCORE);
  assert.ok(score({ text: 'E5', href: 'https://site.example/show/breaking-bad/season-1/episode-5' }) >= MIN_SCORE);
});

test('pagination, previous links and long text are rejected', () => {
  assert.ok(score({ text: 'Next', meta: 'pagination page-link', rel: 'next' }) < MIN_SCORE);
  assert.ok(score({ text: 'Previous episode' }) < MIN_SCORE);
  assert.ok(score({ text: 'Next episode '.repeat(10) }) < MIN_SCORE);
  assert.ok(score({ text: 'Home' }) < MIN_SCORE);
});
