// Auto-play the next episode: near the end of the video, look for a "next episode" link or
// button on the page (and inside the player iframes) and follow it after a short countdown.
const { ipcMain } = require('electron');
const { settings } = require('../settings');
const analytics = require('../analytics');
const { findVideo } = require('../services/video');
const { findNextScript, clickNextScript } = require('../services/next-episode');

const POLL_MS = 4000;
const REMAINING_SEC = 15; // start looking this close to the end
const COUNTDOWN_SEC = 10;

function registerNextEpisode({ ui, nav, sleep }) {
  const { wc } = ui;
  let checkedUrl = null; // page already searched (found or not): search once per page
  let pending = null;    // { frame, text, timer }

  const cancel = () => {
    if (!pending) return;
    clearTimeout(pending.timer);
    pending = null;
    ui.toToolbar('next-episode', null);
  };

  const go = async () => {
    if (!pending) return;
    const { frame } = pending;
    cancel();
    analytics.track('next_episode', { site: nav.current.name });
    // Click inside the element's own frame; the navigation guard still applies
    try { await frame.executeJavaScript(clickNextScript, true); } catch { /* frame gone */ }
  };

  // Look through every frame for the best candidate
  async function findNext() {
    let best = null;
    for (const frame of wc.mainFrame.framesInSubtree) {
      let r = null;
      try { r = await frame.executeJavaScript(findNextScript()); } catch { /* frame gone */ }
      if (r && (!best || r.score > best.score)) best = { ...r, frame };
    }
    return best;
  }

  const reset = () => { cancel(); checkedUrl = null; };
  wc.on('did-navigate', reset);
  wc.on('did-navigate-in-page', (_e, _url, isMainFrame) => { if (isMainFrame) reset(); });

  let busy = false;
  setInterval(async () => {
    if (busy || pending || !settings.autoNext || ui.activePanel) return;
    if (sleep && sleep.blocksAutoNext()) return; // the sleep timer wants playback to stop
    if (wc.isDestroyed()) return; // quitting
    const url = wc.getURL();
    if (!url || url === checkedUrl) return;
    busy = true;
    try {
      const v = await findVideo(wc);
      if (!v || wc.isDestroyed() || v.d - v.t > REMAINING_SEC || wc.getURL() !== url) return;
      checkedUrl = url;
      const next = await findNext();
      if (!next || wc.isDestroyed() || wc.getURL() !== url) return;
      pending = { frame: next.frame, text: next.text, timer: setTimeout(go, COUNTDOWN_SEC * 1000) };
      ui.toToolbar('next-episode', { seconds: COUNTDOWN_SEC, text: next.text });
    } finally { busy = false; }
  }, POLL_MS);

  ipcMain.on('next-episode-go', go);
  ipcMain.on('next-episode-cancel', cancel);

  // Media key "next": skip the countdown, or look for the next episode link right away.
  // Returns false when the page has none.
  const playNow = async () => {
    if (pending) { await go(); return true; }
    const next = await findNext();
    if (!next) return false;
    pending = { frame: next.frame, text: next.text, timer: null };
    await go();
    return true;
  };
  return { playNow };
}

module.exports = { registerNextEpisode };
