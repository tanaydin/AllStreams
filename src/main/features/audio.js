// Volume levelling ("even out the volume"): quiet dialogue louder, loud scenes softer, through a
// Web Audio compressor on the site's video (services/video.js). Off by default; while it is on,
// each new video gets it within a few seconds. Volume above 100% is in features/player.js.
const bus = require('../bus');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { setLevelling, findVideo } = require('../services/video');

const POLL_MS = 3000;

function registerAudio({ ui }) {
  const settingsStore = require('../settings');
  const { settings } = settingsStore;
  let failedUrl = null; // page whose player refused: not retried

  let busy = false;
  setInterval(async () => {
    if (busy || !settings.audioNormalize || ui.activePanel) return;
    const wc = ui.wc;
    if (wc.isDestroyed() || wc.getURL() === failedUrl) return;
    busy = true;
    try {
      const v = await findVideo(wc);
      if (!v || v.paused) return;
      const r = await setLevelling(wc, true);
      if (r === 'fail') failedUrl = wc.getURL();
    } finally { busy = false; }
  }, POLL_MS);
  ui.siteOn('did-navigate', () => { failedUrl = null; });

  // Menu / palette: turn it on or off and say what happened on the current video
  const toggle = async () => {
    settings.audioNormalize = !settings.audioNormalize;
    settingsStore.save();
    bus.emit('setting', 'audioNormalize');
    bus.emit('menu');
    analytics.track('audio_normalize', { on: settings.audioNormalize ? 1 : 0 });
    const r = await setLevelling(ui.wc, settings.audioNormalize);
    const text = r === 'fail' ? t('normalizeFail') : t(settings.audioNormalize ? 'normalizeOn' : 'normalizeOff');
    ui.toToolbar('toast', { text, ms: 2500 });
  };
  // Turned off in settings: take it off the video playing now
  bus.on('setting', (key) => { if (key === 'audioNormalize' && !settings.audioNormalize) setLevelling(ui.wc, false).catch(() => {}); });

  return { toggle };
}

module.exports = { registerAudio };
