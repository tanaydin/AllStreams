// New version check: shortly after startup (and once a day while running) asks GitHub for the
// latest release and offers to open its download page. Also checked on demand from About.
const { app, dialog, ipcMain, shell } = require('electron');
const { settings, save } = require('../settings');
const { t } = require('../i18n');
const { checkForUpdate } = require('../services/update-check');

const FIRST_CHECK_MS = 10 * 1000;
const RECHECK_MS = 24 * 60 * 60 * 1000;

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

function registerUpdates({ ui }) {
  let last = null;      // last check result
  let prompting = false;

  const check = async () => {
    last = await checkForUpdate(app.getVersion(), (...a) => require('electron').net.fetch(...a));
    return last;
  };

  const openDownload = () => {
    const url = last && last.latest && last.latest.url;
    if (url && url.startsWith('https://github.com/')) shell.openExternal(url);
  };

  // Download / Later / Skip this version
  const prompt = async (latest) => {
    if (prompting || ui.win.isDestroyed()) return;
    prompting = true;
    try {
      const { response } = await dialog.showMessageBox(ui.win, {
        type: 'info',
        title: 'AllStreams',
        message: fill(t('updateAvailable'), { version: latest.version }),
        detail: fill(t('updateDetail'), { current: app.getVersion() }),
        buttons: [t('updateDownload'), t('updateLater'), t('updateSkip')],
        defaultId: 0,
        cancelId: 1,
      });
      if (response === 0) openDownload();
      if (response === 2) { settings.skippedVersion = latest.version; save(); }
    } finally {
      prompting = false;
    }
  };

  const automaticCheck = async () => {
    if (!settings.checkUpdates) return;
    const r = await check();
    if (r.status === 'available' && r.latest.version !== settings.skippedVersion) prompt(r.latest);
  };

  setTimeout(automaticCheck, FIRST_CHECK_MS).unref();
  setInterval(automaticCheck, RECHECK_MS).unref();

  // About: manual check, ignores "skip this version"
  ipcMain.handle('check-updates', async () => {
    const r = await check();
    return { status: r.status, current: app.getVersion(), latest: r.latest ? r.latest.version : null };
  });
  ipcMain.on('open-update', openDownload);
}

module.exports = { registerUpdates };
