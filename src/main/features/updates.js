// New version check: shortly after startup (and once a day while running) asks GitHub for the
// latest release. Also checked on demand from About, Settings and the menu.
//
// Where the package can update itself (Windows installer, Linux AppImage) the update is
// downloaded in the background and installed on restart (electron-updater). Elsewhere (macOS,
// which needs a signed app for that; the portable .exe; .deb) the release page is opened instead.
const { app, dialog, ipcMain, shell } = require('electron');
const { settings, save } = require('../settings');
const { t } = require('../i18n');
const { checkForUpdate, RELEASES_PAGE } = require('../services/update-check');

const FIRST_CHECK_MS = 10 * 1000;
const RECHECK_MS = 24 * 60 * 60 * 1000;

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

// Package types electron-updater can replace in place
const canSelfUpdate = () => app.isPackaged && (
  (process.platform === 'win32' && !process.env.PORTABLE_EXECUTABLE_DIR) ||
  (process.platform === 'linux' && !!process.env.APPIMAGE));

function registerUpdates({ ui }) {
  let last = null;        // last check result
  let prompting = false;
  let installing = false; // download running or finished

  const check = async () => {
    last = await checkForUpdate(app.getVersion(), (...a) => require('electron').net.fetch(...a));
    return last;
  };

  const openPage = () => {
    const url = (last && last.latest && last.latest.url) || RELEASES_PAGE;
    if (url.startsWith('https://github.com/')) shell.openExternal(url);
  };

  const toast = (text) => { if (!ui.win.isDestroyed()) ui.toToolbar('toast', { text, ms: 6000 }); };

  // Download in the background, then offer to restart; any failure falls back to the release page
  const install = async () => {
    if (installing) return;
    installing = true;
    try {
      const { autoUpdater } = require('electron-updater');
      autoUpdater.autoDownload = false;
      autoUpdater.autoInstallOnAppQuit = true; // "Later" still installs when the app quits
      autoUpdater.logger = null;
      toast('⬇ ' + t('updateDownloading'));
      const found = await autoUpdater.checkForUpdates();
      if (!found || !found.isUpdateAvailable) throw new Error('no update in the release feed');
      await autoUpdater.downloadUpdate();
      if (ui.win.isDestroyed()) return;
      const { response } = await dialog.showMessageBox(ui.win, {
        type: 'info',
        title: 'AllStreams',
        message: fill(t('updateReady'), { version: found.updateInfo.version }),
        detail: t('updateReadyDetail'),
        buttons: [t('updateRestart'), t('updateLater')],
        defaultId: 0,
        cancelId: 1,
      });
      if (response === 0) setImmediate(() => autoUpdater.quitAndInstall());
    } catch (e) {
      console.error('Update could not be installed:', e && e.message);
      installing = false;
      toast(t('updateInstallFailed'));
      openPage();
    }
  };

  const getUpdate = () => (canSelfUpdate() ? install() : openPage());

  // Download / Later / Skip this version
  const prompt = async (latest) => {
    if (prompting || installing || ui.win.isDestroyed()) return;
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
      if (response === 0) getUpdate();
      if (response === 2) { settings.skippedVersion = latest.version; save(); }
    } finally {
      prompting = false;
    }
  };

  const automaticCheck = async () => {
    if (!settings.checkUpdates || installing) return;
    const r = await check();
    if (r.status === 'available' && r.latest.version !== settings.skippedVersion) prompt(r.latest);
  };

  setTimeout(automaticCheck, FIRST_CHECK_MS).unref();
  setInterval(automaticCheck, RECHECK_MS).unref();

  // Menu: manual check, ignores "skip this version"; always answers, also when up to date
  const checkNow = async () => {
    if (installing) { toast('⬇ ' + t('updateDownloading')); return; }
    const r = await check();
    if (r.status === 'available') return prompt(r.latest);
    if (ui.win.isDestroyed()) return;
    dialog.showMessageBox(ui.win, {
      type: r.status === 'latest' ? 'info' : 'warning',
      title: 'AllStreams',
      message: r.status === 'latest' ? t('updateLatest') : t('updateFailed'),
      detail: r.status === 'latest' ? 'AllStreams ' + app.getVersion() : '',
      buttons: ['OK'],
    });
  };

  // About and Settings: manual check, ignores "skip this version"
  ipcMain.handle('check-updates', async () => {
    const r = await check();
    return { status: r.status, current: app.getVersion(), latest: r.latest ? r.latest.version : null };
  });
  ipcMain.on('open-update', getUpdate);
  return { checkNow };
}

module.exports = { registerUpdates };
