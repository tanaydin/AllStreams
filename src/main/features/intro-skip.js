// Clicks the site's own "Skip intro / recap / credits" button while a video plays.
const { settings } = require('../settings');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { findVideo, inFrames } = require('../services/video');
const { skipIntroScript } = require('../services/intro-skip');

const POLL_MS = 2000;

function registerIntroSkip({ ui, nav }) {
  let busy = false;
  setInterval(async () => {
    if (busy || settings.autoSkipIntro === false || ui.activePanel) return;
    busy = true;
    try {
      const v = await findVideo(ui.wc);
      if (!v || v.paused) return;
      const hit = await inFrames(ui.wc, skipIntroScript, (r) => !!r, true);
      if (!hit) return;
      ui.toToolbar('toast', '⏭ ' + t('introSkipped'));
      analytics.track('intro_skip', { site: nav.current.name });
    } finally { busy = false; }
  }, POLL_MS);
}

module.exports = { registerIntroSkip };
