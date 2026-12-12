// Closes the site's own pop-up windows ("Welcome", "Join our Discord"…) that open by themselves.
const { settings } = require('../settings');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { inFrames } = require('../services/video');
const { closePopupScript } = require('../services/popup-close');

const POLL_MS = 1500;

function registerPopupClose({ ui, nav }) {
  let busy = false;
  setInterval(async () => {
    if (busy || settings.autoClosePopups === false || ui.activePanel) return;
    busy = true;
    try {
      // userGesture: some dialogs ignore clicks that are not from the user
      const hit = await inFrames(ui.wc, closePopupScript, (r) => !!r, true);
      if (!hit) return;
      ui.toToolbar('toast', '✕ ' + t('popupClosed'));
      analytics.track('popup_close', { site: nav.current.name });
    } finally { busy = false; }
  }, POLL_MS);
}

module.exports = { registerPopupClose };
