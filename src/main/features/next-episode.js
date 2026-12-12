// Auto-play the next episode: near the end of the video, look for a "next episode" link or
// button on the page (and inside the player iframes) and follow it after a short countdown.
//
// On episode pages the countdown can start during the end credits (settings.creditsLead
// seconds before the end). When the page has no next episode link, the next episode's address
// is guessed from the current one (episode number + 1) and offered if the site answers it.
const { ipcMain } = require('electron');
const bus = require('../bus');
const { settings } = require('../settings');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { findVideo } = require('../services/video');
const { findNextScript, clickNextScript, countdownStart } = require('../services/next-episode');
const { parseEpisode, nextEpisodeUrl } = require('../services/episodes');

const POLL_MS = 4000;
const COUNTDOWN_SEC = 10;
const PROBE_TIMEOUT_MS = 8000;

function registerNextEpisode({ ui, nav, sleep }) {
  let checkedUrl = null; // page already searched (found or not): search once per page
  let pending = null;    // { frame?, url?, text, timer }

  const cancel = () => {
    if (!pending) return;
    clearTimeout(pending.timer);
    pending = null;
    ui.toToolbar('next-episode', null);
  };

  const go = async () => {
    if (!pending) return;
    const { frame, url } = pending;
    cancel();
    analytics.track('next_episode', { site: nav.current.name, by: url ? 'address' : 'link' });
    // Leaving during the credits: the episode still counts as watched
    bus.emit('page-finished');
    if (url) { if (nav.isAllowedUrl(url)) ui.wc.loadURL(url); return; }
    // Click inside the element's own frame; the navigation guard still applies
    try { await frame.executeJavaScript(clickNextScript, true); } catch { /* frame gone */ }
  };

  // Look through every frame for the best candidate
  async function findNext() {
    let best = null;
    const wc = ui.wc;
    let frames = [];
    try { frames = wc.mainFrame.framesInSubtree; } catch { return null; }
    for (const frame of frames) {
      let r = null;
      try { r = await frame.executeJavaScript(findNextScript()); } catch { /* frame gone */ }
      if (r && (!best || r.score > best.score)) best = { ...r, frame };
    }
    return best;
  }

  // The next episode's address guessed from this one, if the site answers it (not a 404)
  async function guessNext(url) {
    const next = nextEpisodeUrl(url);
    if (!next || next === url || !nav.isAllowedUrl(next)) return null;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), PROBE_TIMEOUT_MS);
      const r = await ui.wc.session.fetch(next, { method: 'GET', redirect: 'follow', signal: ctrl.signal });
      clearTimeout(timer);
      return r.ok ? next : null;
    } catch { return null; }
  }

  const reset = () => { cancel(); checkedUrl = null; };
  ui.siteOn('did-navigate', reset);
  ui.siteOn('did-navigate-in-page', (_e, _url, isMainFrame) => { if (isMainFrame) reset(); });

  const start = (p) => {
    pending = { ...p, timer: setTimeout(go, COUNTDOWN_SEC * 1000) };
    ui.toToolbar('next-episode', { seconds: COUNTDOWN_SEC, text: p.text });
  };

  let busy = false;
  setInterval(async () => {
    if (busy || pending || !settings.autoNext || ui.activePanel) return;
    if (sleep && sleep.blocksAutoNext()) return; // the sleep timer wants playback to stop
    const wc = ui.wc;
    if (wc.isDestroyed()) return; // quitting
    const url = wc.getURL();
    if (!url || url === checkedUrl) return;
    busy = true;
    try {
      const v = await findVideo(wc);
      const episode = !!parseEpisode(url, wc.getTitle());
      if (!v || wc.isDestroyed() || v.d - v.t > countdownStart(settings.creditsLead, episode) || wc !== ui.wc || wc.getURL() !== url) return;
      checkedUrl = url;
      const next = await findNext();
      if (wc !== ui.wc || wc.isDestroyed() || wc.getURL() !== url) return;
      if (next) { start({ frame: next.frame, text: next.text }); return; }
      // No link on the page: try the address of the next episode
      const guessed = episode ? await guessNext(url) : null;
      if (guessed && wc === ui.wc && !wc.isDestroyed() && wc.getURL() === url) start({ url: guessed, text: t('nextEpisodeGuess') });
    } finally { busy = false; }
  }, POLL_MS);

  ipcMain.on('next-episode-go', go);
  ipcMain.on('next-episode-cancel', cancel);

  // Media key "next": skip the countdown, or look for the next episode link right away.
  // Returns false when the page has none.
  const playNow = async () => {
    if (pending) { await go(); return true; }
    const next = await findNext();
    if (next) { pending = { frame: next.frame, text: next.text, timer: null }; await go(); return true; }
    const guessed = await guessNext(ui.wc.getURL());
    if (!guessed) return false;
    pending = { url: guessed, text: t('nextEpisodeGuess'), timer: null };
    await go();
    return true;
  };
  return { playNow };
}

module.exports = { registerNextEpisode };
