// Watch history and "continue where you left off".
// Every film / episode page is recorded; every 5 s the main video's position is saved,
// and when a page is reopened the video is moved back to the saved position.
const { app } = require('electron');
const bus = require('../bus');
const { t } = require('../i18n');
const { settings } = require('../settings');

const POLL_MS = 5000;
const MAX_STEP_SEC = 15; // more than this between polls = a seek, not watching
const RESUME_WINDOW_MS = 3 * 60000; // keep retrying the seek for this long
const MIN_RESUME_SEC = 30;
const COUNT_VIEW_SEC = 120; // real playback needed before a page counts as one view
const analytics = require('../analytics');

const filmTitle = require('../services/film-title');
const { parseEpisode, seriesName } = require('../services/episodes');
const { searchTmdb } = require('../services/tmdb');

const { videoScript, findVideo: findVideoIn } = require('../services/video');

const fmtTime = (sec) => {
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = String(sec % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

function registerHistory({ ui, nav, historyStore: history, statsStore: stats, seriesStore: series }) {
  const findVideo = () => findVideoIn(ui.wc);

  let pageKey = null;       // history URL of the page being watched
  let sample = null;        // { key, t } last playback position, for watch-time statistics
  const finishedKeys = new Set(); // pages already counted as finished
  const viewed = new Map();       // page -> seconds played, until it is counted as a view
  const countedKeys = new Set();  // pages already sent as a view in this run
  let pendingResume = null; // { url, pos, until, toasted }

  // Film / episode pages only: not the site's home page or its search pages
  const isContentPage = (url) => nav.isAllowedUrl(url)
    && url.replace(/\/$/, '') !== nav.current.url.replace(/\/$/, '')
    && !/\/search\b|[?&](q|s|query|keyword)=/i.test(url);

  const recordVisit = (url) => {
    if (!settings.saveHistory || !isContentPage(url)) { pageKey = null; pendingResume = null; return; }
    if (url === pageKey) return;
    pageKey = url;
    const prev = history.get(url);
    pendingResume = prev && prev.position > MIN_RESUME_SEC
      ? { url, pos: prev.position, until: Date.now() + RESUME_WINDOW_MS } : null;
    history.touch({ url, title: ui.wc.getTitle(), site: nav.current.name });
    bus.emit('library');
  };
  ui.siteOn('did-navigate', (_e, url) => recordVisit(url));
  ui.siteOn('did-navigate-in-page', (_e, url, isMainFrame) => { if (isMainFrame) recordVisit(url); });
  ui.siteOn('page-title-updated', (_e, title) => { if (pageKey) history.update(pageKey, { title }); });
  ui.siteOn('did-stop-loading', async () => {
    if (!pageKey) return;
    const img = await ui.wc.executeJavaScript(
      "(document.querySelector('meta[property=\"og:image\"]') || {}).content || ''", true).catch(() => '');
    history.update(pageKey, { title: ui.wc.getTitle(), img });
    trackSeries(img);
  });

  // Series: an episode page becomes that series' current episode
  let episode = null; // { url, key, season, episode } of the page being watched
  const trackSeries = (img) => {
    const url = pageKey;
    if (!url) { episode = null; return; }
    const title = ui.wc.getTitle();
    const ep = parseEpisode(url, title);
    if (!ep) { episode = null; return; }
    const name = seriesName(title, nav.current.name);
    if (!name || /^https?:/i.test(name)) return;
    const key = series.keyOf(name, nav.current.name);
    if (episode && episode.url === url && episode.key === key) { if (img) series.setImage(key, img); return; }
    series.touch({ name, site: nav.current.name, ...ep, url, title, img });
    episode = { url, key, name, ...ep };
    bus.emit('library');
  };
  ui.siteOn('page-title-updated', () => trackSeries());

  // Turning history off stops tracking the current page
  bus.on('setting', (key) => { if (key === 'saveHistory' && !settings.saveHistory) { pageKey = null; pendingResume = null; } });

  // Anonymous view count per film title: once per page per run, after real playback
  const countView = async (key, played) => {
    viewed.set(key, played);
    if (played < COUNT_VIEW_SEC) return;
    countedKeys.add(key);
    viewed.delete(key);
    const info = await ui.wc.executeJavaScript(filmTitle.pageInfoScript, true).catch(() => null);
    const site = nav.current.name;
    const { name, year: titleYear } = filmTitle.splitYear(
      filmTitle.cleanTitle((info && info.og) || ui.wc.getTitle(), site));
    if (!name) return;
    let year = titleYear || filmTitle.yearFromMeta(info || {});
    // Last resort: the user's own TMDB key, best match by name
    if (!year && settings.tmdbKey) {
      const hits = await searchTmdb(name, settings.tmdbKey, 'en').catch(() => []);
      const low = name.toLowerCase();
      const hit = hits.find((h) => [h.title, h.original].some((x) => x.toLowerCase() === low)) || hits[0];
      year = (hit && filmTitle.validYear(hit.year)) || '';
    }
    // Sent as the GA "page title"; the real address is never sent
    analytics.trackUnlinked('page_view', {
      page_title: filmTitle.formatPageTitle(name, year),
      page_location: 'app://allstreams/watch',
      site,
    });
  };

  // A film / episode watched to the end (or left during the end credits for the next episode)
  const markFinished = (key) => {
    if (!key || finishedKeys.has(key)) return;
    finishedKeys.add(key);
    stats.addFinished();
    if (episode && episode.url === key) {
      series.markWatched(episode.key, episode.season, episode.episode);
      bus.emit('library');
      const site = nav.current;
      bus.emit('episode-watched', { name: episode.name, site: site.name, group: site.group, season: episode.season, episode: episode.episode });
    }
  };
  bus.on('page-finished', () => markFinished(pageKey));

  // Resume to the saved position if needed, otherwise save the current position
  let polling = false;
  setInterval(async () => {
    if (polling || !pageKey || !settings.saveHistory || ui.activePanel) return;
    polling = true;
    try {
      const key = pageKey;
      const v = await findVideo();
      if (!v || key !== pageKey) return;
      const r = pendingResume;
      if (r && r.url === key) {
        if (Date.now() > r.until) pendingResume = null;
        else if (v.t < r.pos - 10) {
          // Not there yet: seek (players may reset on first play, so retry until confirmed)
          try { await v.frame.executeJavaScript(videoScript(r.pos)); } catch { /* frame gone */ }
          if (!r.toasted) { r.toasted = true; ui.toToolbar('toast', t('resumeAt').replace('{t}', fmtTime(r.pos))); }
          return; // don't overwrite the saved position meanwhile
        } else pendingResume = null; // reached the saved position
      }
      history.setProgress(key, v.t, v.d);
      // Statistics: count real playback between two polls (capped, so seeking does not count)
      if (!v.paused && sample && sample.key === key) {
        const delta = v.t - sample.t;
        if (delta > 0 && delta <= MAX_STEP_SEC) {
          stats.addTime(nav.current.name, delta);
          if (!countedKeys.has(key)) countView(key, (viewed.get(key) || 0) + delta);
        }
      }
      sample = { key, t: v.t };
      if (v.d - v.t < 60) markFinished(key);
    } finally { polling = false; }
  }, POLL_MS);

  app.on('before-quit', () => { history.flush(); stats.flush(); series.flush(); });
}

module.exports = { registerHistory };
