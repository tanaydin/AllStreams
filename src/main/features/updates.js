// New version check: shortly after startup (and once a day while running) asks GitHub for the
// latest release. Also checked on demand from About, Settings and the menu.
//
// A new version is offered in a dialog and installed in the app:
//   - Windows installer, Linux AppImage, signed macOS: electron-updater, installed on restart
//   - unsigned macOS, the portable .exe, the .deb: services/self-update.js (the new package is
//     downloaded; the app / .exe is swapped after quitting, the .deb installed with pkexec)
// If that is not possible here or fails, the release page is opened instead.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');
const { execFile, spawn } = require('child_process');
const { app, dialog, ipcMain, shell, net } = require('electron');
const selfUpdate = require('../services/self-update');
const { settings, save } = require('../settings');
const { t } = require('../i18n');
const { checkForUpdate, notesText, RELEASES_PAGE } = require('../services/update-check');

const FIRST_CHECK_MS = 10 * 1000;
const RECHECK_MS = 24 * 60 * 60 * 1000;

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

// Set in package.json by the CI build when the macOS app is signed and notarized
const signedMac = () => { try { return require('../../../package.json').allstreamsSigned === true; } catch { return false; } };

// Package types electron-updater can replace in place (macOS only when signed: Squirrel.Mac
// refuses unsigned updates)
const canSelfUpdate = () => app.isPackaged && (
  (process.platform === 'win32' && !process.env.PORTABLE_EXECUTABLE_DIR) ||
  (process.platform === 'linux' && !!process.env.APPIMAGE) ||
  (process.platform === 'darwin' && signedMac()));

// unsigned macOS, portable .exe or .deb, or null
const packageKind = () => selfUpdate.packageKind({
  platform: process.platform, env: process.env, execPath: process.execPath, packaged: app.isPackaged, signedMac: signedMac(),
});

const run = (cmd, args) => new Promise((resolve, reject) => {
  execFile(cmd, args, { timeout: 10 * 60 * 1000 }, (err) => (err ? reject(err) : resolve()));
});
const writable = (dir) => { try { fs.accessSync(dir, fs.constants.W_OK); return true; } catch { return false; } };

// Release file -> disk, checked against the announced size
async function download(url, file) {
  const r = await net.fetch(url);
  if (!r.ok || !r.body) throw new Error('download failed: HTTP ' + r.status);
  await pipeline(Readable.fromWeb(r.body), fs.createWriteStream(file));
  const want = Number(r.headers.get('content-length')) || 0;
  if (want && fs.statSync(file).size !== want) throw new Error('download incomplete');
}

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

  const askRestart = async (version) => {
    if (ui.win.isDestroyed()) return false;
    const { response } = await dialog.showMessageBox(ui.win, {
      type: 'info',
      title: 'AllStreams',
      message: fill(t('updateReady'), { version }),
      detail: t('updateReadyDetail'),
      buttons: [t('updateRestart'), t('updateLater')],
      defaultId: 0,
      cancelId: 1,
    });
    return response === 0;
  };

  // Unsigned macOS, portable .exe, .deb: download the release file and put it in place
  const installPackage = async (kind) => {
    if (installing) return;
    installing = true;
    try {
      const version = last && last.latest && last.latest.version;
      const name = version && selfUpdate.assetName(kind, version, process.arch);
      if (!name) throw new Error('no release file for this system');
      const url = selfUpdate.assetUrl(version, name);
      toast('⬇ ' + t('updateDownloading'));

      if (kind === 'deb') {
        const file = path.join(os.tmpdir(), name);
        await download(url, file);
        await run('pkexec', selfUpdate.debInstallArgs(file)); // the system asks for the password
        fs.rm(file, { force: true }, () => {});
        if (await askRestart(version)) { app.relaunch(); app.quit(); }
        return;
      }

      let script, runScript;
      if (kind === 'mac') {
        const bundle = selfUpdate.appBundle(process.execPath);
        const dir = path.dirname(bundle);
        if (selfUpdate.translocated(bundle) || !writable(dir) || !writable(bundle)) throw new Error('the app folder is not writable');
        const work = path.join(dir, '.AllStreams-update');
        fs.rmSync(work, { recursive: true, force: true });
        fs.mkdirSync(work);
        const zip = path.join(work, name);
        await download(url, zip);
        await run('ditto', ['-x', '-k', zip, work]);
        fs.rmSync(zip, { force: true });
        const found = fs.readdirSync(work).find((f) => f.endsWith('.app'));
        if (!found) throw new Error('no app in the download');
        script = path.join(os.tmpdir(), 'allstreams-update.sh');
        fs.writeFileSync(script, selfUpdate.macScript({ pid: process.pid, oldApp: bundle, newApp: path.join(work, found) }), { mode: 0o755 });
        runScript = () => spawn('/bin/sh', [script], { detached: true, stdio: 'ignore' }).unref();
      } else {
        const target = process.env.PORTABLE_EXECUTABLE_FILE;
        if (!writable(path.dirname(target))) throw new Error('the app folder is not writable');
        const newExe = target + '.new';
        await download(url, newExe);
        script = path.join(os.tmpdir(), 'allstreams-update.cmd');
        fs.writeFileSync(script, selfUpdate.portableScript({ target, newExe }));
        runScript = () => spawn('cmd.exe', ['/c', script], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
      }
      // The swap runs once the app has quit, now or whenever the user quits ("Later")
      app.once('will-quit', runScript);
      if (await askRestart(version)) setImmediate(() => app.quit());
    } catch (e) {
      console.error('Update could not be installed:', e && e.message);
      installing = false;
      toast(t('updateInstallFailed'));
      openPage();
    }
  };

  const getUpdate = () => {
    if (canSelfUpdate()) return install();
    const kind = packageKind();
    return kind ? installPackage(kind) : openPage();
  };

  // Download / Later / Skip this version
  const prompt = async (latest) => {
    if (prompting || installing || ui.win.isDestroyed()) return;
    prompting = true;
    try {
      const { response } = await dialog.showMessageBox(ui.win, {
        type: 'info',
        title: 'AllStreams',
        message: fill(t('updateAvailable'), { version: latest.version }),
        detail: [fill(t('updateDetail'), { current: app.getVersion() }), notesText(latest.notes)].filter(Boolean).join('\n\n'),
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
    return {
      status: r.status,
      current: app.getVersion(),
      latest: r.latest ? r.latest.version : null,
      notes: r.status === 'available' ? notesText(r.latest.notes, 1500) : '',
    };
  });
  ipcMain.on('open-update', getUpdate);
  return { checkNow };
}

module.exports = { registerUpdates };
