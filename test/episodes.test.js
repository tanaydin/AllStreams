const test = require('node:test');
const assert = require('node:assert/strict');
const { parseEpisode, seriesName, nextEpisodeUrl } = require('../src/main/services/episodes');
const { qualityOf } = require('../src/renderer/shared/quality');

test('season and episode from common URL shapes', () => {
  assert.deepEqual(parseEpisode('https://x.to/watch/the-bear-s02e05'), { season: 2, episode: 5 });
  assert.deepEqual(parseEpisode('https://x.to/series/dark/season-1-episode-3'), { season: 1, episode: 3 });
  assert.deepEqual(parseEpisode('https://x.to/tv/66732/3/8'), { season: 3, episode: 8 });
  assert.deepEqual(parseEpisode('https://x.to/play?id=9&season=2&episode=10'), { season: 2, episode: 10 });
  assert.deepEqual(parseEpisode('https://x.to/anime/frieren-episode-12'), { season: 1, episode: 12 });
  assert.equal(parseEpisode('https://x.to/movie/dune-2021'), null);
});

test('season and episode from titles when the URL has none', () => {
  assert.deepEqual(parseEpisode('https://x.to/w/abc', 'Severance S01E04 | Site'), { season: 1, episode: 4 });
  assert.deepEqual(parseEpisode('https://x.to/w/abc', 'Dark Season 2 Episode 6'), { season: 2, episode: 6 });
  assert.deepEqual(parseEpisode('https://x.to/w/abc', 'Kuruluş Osman 5. Sezon 12. Bölüm'), { season: 5, episode: 12 });
  assert.equal(parseEpisode('https://x.to/w/abc', 'Oppenheimer (2023)'), null);
});

test('series name without site, filler and episode', () => {
  assert.equal(seriesName('Watch Severance S01E04 Online Free | Catflix', 'Catflix'), 'Severance');
  assert.equal(seriesName('Dark - Season 2 Episode 6 - Vumeto', 'Vumeto'), 'Dark');
  assert.equal(seriesName('Frieren Episode 12', ''), 'Frieren');
  assert.equal(seriesName('Kuruluş Osman 5. Sezon 12. Bölüm', ''), 'Kuruluş Osman');
});

test('next episode address keeps the zero padding', () => {
  assert.equal(nextEpisodeUrl('https://x.to/watch/the-bear-s02e05'), 'https://x.to/watch/the-bear-s02e06');
  assert.equal(nextEpisodeUrl('https://x.to/tv/66732/3/9'), 'https://x.to/tv/66732/3/10');
  assert.equal(nextEpisodeUrl('https://x.to/play?season=2&episode=10'), 'https://x.to/play?season=2&episode=11');
  assert.equal(nextEpisodeUrl('https://x.to/movie/dune'), null);
});

test('quality labels from result titles', () => {
  assert.deepEqual(qualityOf('Dune (2021) 2160p'), { label: '4K', rank: 5 });
  assert.deepEqual(qualityOf('Dune 1080p WEB-DL'), { label: '1080p', rank: 4 });
  assert.deepEqual(qualityOf('Dune HD'), { label: 'HD', rank: 3 });
  assert.deepEqual(qualityOf('Dune HDCAM'), { label: 'CAM', rank: 0 });
  assert.deepEqual(qualityOf('Dune TS'), { label: 'CAM', rank: 0 });
  assert.equal(qualityOf('Dune'), null);
});

test('skip button texts: intros and credits yes, plain "Skip" and ads no', () => {
  const { SKIP_TEXT, SKIP_ATTR } = require('../src/main/services/intro-skip');
  for (const s of ['Skip Intro', 'SKIP RECAP', 'Skip credits', 'Intro überspringen', 'İntroyu atla', 'Passer l’intro', 'Saltar intro', 'Пропустить заставку', '跳过片头'])
    assert.ok(SKIP_TEXT.test(s), s);
  for (const s of ['Skip', 'Skip Ad', 'Skip ads in 5', 'Next episode']) assert.ok(!SKIP_TEXT.test(s), s);
  assert.ok(SKIP_ATTR.test('vjs-skip-intro-button'));
});
