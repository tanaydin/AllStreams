// Watch torrents while they download (like Stremio): a .torrent file (chosen, or dropped on
// any AllStreams window) or a magnet link opens the torrent window; the chosen video file is
// downloaded in order and streamed to the window's <video> from a local HTTP server
// (127.0.0.1 only, with a random secret in every address).
//
// One torrent at a time. Downloaded pieces live in a temporary folder that is deleted when the
// torrent window closes and when the app starts.
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const bus = require('../bus');
const paths = require('../paths');
const i18n = require('../i18n');
const { t } = i18n;
const analytics = require('../analytics');
const lock = require('../lock');
const { requestPin } = require('../pin-prompt');
const { ownWindows } = require('../security');
const src = require('../services/torrent-source');

const PROGRESS_MS = 1000;
const NO_PEERS_MS = 45000; // no metadata after this long: tell the user, keep trying

// Stops torrents and the client; set by registerTorrent (app.exit() skips the quit events)
let shutdown = () => Promise.resolve();

function registerTorrent({ ui }) {
  const tmpRoot = path.join(app.getPath('temp'), 'allstreams-torrents');
  const wipe = () => fs.promises.rm(tmpRoot, { recursive: true, force: true }).catch(() => {});
  wipe();

  let client = null;   // WebTorrent client, created on first use
  let server = null;   // local stream server
  let port = 0;
  const secret = crypto.randomBytes(16).toString('hex');
  let win = null;      // torrent window
  let torrent = null;  // the torrent being watched
  let selected = -1;   // index of the file being played
  let state = { phase: 'idle' }; // what the window shows
  let progressTimer = null, noPeersTimer = null;

  const send = (ch, payload) => { if (win && !win.isDestroyed()) win.webContents.send(ch, payload); };
  const setState = (s) => { state = s; send('torrent-state', state); };

  async function getClient() {
    if (client) return client;
    const { default: WebTorrent } = await import('webtorrent');
    // ALLSTREAMS_TORRENT_OFFLINE: tests run without DHT, trackers or local peer discovery
    client = new WebTorrent(process.env.ALLSTREAMS_TORRENT_OFFLINE ? { dht: false, tracker: false, lsd: false, natUpnp: false, natPmp: false } : {});
    client.on('error', (e) => { console.error('[torrent]', e && e.message); setState({ phase: 'error', error: 'invalid' }); });
    return client;
  }

  // ---------- Local stream server ----------
  function handle(req, res) {
    const m = /^\/([a-f0-9]{32})\/([a-f0-9]{40})\/(\d+)$/.exec(req.url.split('?')[0]);
    const file = m && m[1] === secret && torrent && torrent.infoHash === m[2] ? torrent.files[Number(m[3])] : null;
    if (!file) { res.writeHead(404).end(); return; }
    const size = file.length;
    const range = src.parseRange(req.headers.range, size);
    const head = { 'Accept-Ranges': 'bytes', 'Content-Type': src.mimeOf(file.name), 'Cache-Control': 'no-store' };
    if (range === false) { res.writeHead(416, { ...head, 'Content-Range': `bytes */${size}` }).end(); return; }
    const { start, end } = range || { start: 0, end: size - 1 };
    res.writeHead(range ? 206 : 200, {
      ...head, 'Content-Length': end - start + 1, ...(range ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
    });
    if (req.method === 'HEAD' || size === 0) { res.end(); return; }
    const stream = file.createReadStream({ start, end });
    stream.on('error', () => res.destroy());
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  }

  function getServer() {
    if (server) return Promise.resolve();
    return new Promise((resolve, reject) => {
      server = http.createServer(handle);
      server.on('error', reject);
      server.listen(0, '127.0.0.1', () => { port = server.address().port; resolve(); });
    });
  }

  const fileUrl = (i) => `http://127.0.0.1:${port}/${secret}/${torrent.infoHash}/${i}`;

  // ---------- Torrent ----------
  function stopTorrent() {
    clearInterval(progressTimer); clearTimeout(noPeersTimer);
    progressTimer = noPeersTimer = null;
    selected = -1;
    const old = torrent;
    torrent = null;
    if (old && client) {
      return new Promise((resolve) => {
        try { client.remove(old, { destroyStore: true }, () => resolve()); } catch { resolve(); }
      });
    }
    return Promise.resolve();
  }

  function progress() {
    if (!torrent) return;
    const f = torrent.files[selected];
    send('torrent-progress', {
      progress: f ? f.progress : torrent.progress,
      down: torrent.downloadSpeed,
      up: torrent.uploadSpeed,
      peers: torrent.numPeers,
      downloaded: f ? Math.round(f.progress * f.length) : torrent.downloaded,
      length: f ? f.length : torrent.length,
    });
  }

  function play(index) {
    if (!torrent || !torrent.files[index]) return false;
    // The torrent was added with nothing selected: only the file being watched downloads
    torrent.files.forEach((f, i) => { if (i !== index) f.deselect(); });
    torrent.files[index].select();
    selected = index;
    setState({ ...state, phase: 'ready', selected: index, url: fileUrl(index) });
    return true;
  }

  // source: { kind: 'magnet' | 'file', value }
  async function load(source) {
    await stopTorrent();
    setState({ phase: 'loading' });
    let input = source.value;
    try {
      if (source.kind === 'file') {
        const st = await fs.promises.stat(input);
        if (!st.isFile() || st.size > src.MAX_TORRENT_FILE) throw new Error('size');
        input = await fs.promises.readFile(input);
        if (!src.looksLikeTorrent(input)) throw new Error('not a torrent');
      }
      await getServer();
      const c = await getClient();
      await fs.promises.mkdir(tmpRoot, { recursive: true });
      // A torrent already in the client (opened again quickly) is reused
      const existing = await Promise.resolve().then(() => c.get(input)).catch(() => null);
      const tor = existing || c.add(input, { path: tmpRoot, deselect: true });
      torrent = tor;
      tor.on('error', () => { if (torrent === tor) setState({ phase: 'error', error: 'invalid' }); });
      noPeersTimer = setTimeout(() => { if (torrent === tor && !tor.ready) setState({ phase: 'loading', noPeers: true }); }, NO_PEERS_MS);
      const onReady = () => {
        if (torrent !== tor) return;
        clearTimeout(noPeersTimer);
        const files = src.mediaFiles(tor.files.map((f) => ({ name: f.name, path: f.path, length: f.length })));
        if (!files.length) { setState({ phase: 'error', error: 'noVideo', name: tor.name }); return; }
        state = { phase: 'ready', name: tor.name, files, selected: -1 };
        play((files.find((f) => f.playable) || files[0]).index);
        clearInterval(progressTimer);
        progressTimer = setInterval(progress, PROGRESS_MS);
        analytics.track('torrent_play', { source: source.kind, files: files.length });
      };
      if (tor.ready) onReady(); else tor.once('ready', onReady);
    } catch (e) {
      console.error('[torrent] open failed:', e && e.message);
      setState({ phase: 'error', error: 'invalid' });
    }
  }

  // ---------- Window ----------
  function openWindow() {
    if (win && !win.isDestroyed()) { if (win.isMinimized()) win.restore(); win.focus(); return; }
    win = new BrowserWindow({
      width: 1000, height: 680, minWidth: 560, minHeight: 420,
      title: t('torrent'), autoHideMenuBar: true, show: false,
      backgroundColor: i18n.resolvedTheme() === 'light' ? '#f5f6f8' : '#15161a',
      webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, preload: paths.preload },
    });
    win.titleKey = 'torrent';
    ownWindows.add(win);
    win.setMenu(null);
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    // A file dropped outside the drop area would navigate the page to it: open it instead
    win.webContents.on('will-navigate', (e, url) => { e.preventDefault(); const s = src.classify(url); if (s) load(s); });
    win.webContents.on('enter-html-full-screen', () => win.setFullScreen(true));
    win.webContents.on('leave-html-full-screen', () => win.setFullScreen(false));
    win.once('ready-to-show', () => win.show());
    win.on('closed', () => {
      ownWindows.delete(win);
      win = null;
      state = { phase: 'idle' };
      stopTorrent().then(wipe);
    });
    win.loadFile(paths.page('torrent'));
  }

  // Open the torrent window, optionally with a source. Behind the parental lock's PIN, like
  // the settings: a torrent is not one of the sites the lock filters.
  async function open(source) {
    if (!lock.isUnlocked()) {
      if (!(await requestPin({ parent: ui.win, reason: 'pinRequired' }))) return;
      lock.unlock();
      bus.emit('sites-changed');
      bus.emit('menu');
    }
    openWindow();
    if (source) load(source);
    analytics.track('torrent_open', { source: source ? source.kind : 'none' });
  }

  async function chooseFile(parent) {
    const r = await dialog.showOpenDialog(parent || ui.win, {
      properties: ['openFile'],
      filters: [{ name: 'Torrent', extensions: ['torrent'] }],
    });
    if (r.canceled || !r.filePaths[0]) return false;
    await open({ kind: 'file', value: r.filePaths[0] });
    return true;
  }

  // Dropping a .torrent file (or a magnet link) on the main window: its pages would try to
  // navigate to it; open it in the torrent window instead
  const catchDrops = (contents) => {
    contents.on('will-navigate', (e, url) => {
      const s = src.classify(url);
      if (!s) return;
      e.preventDefault();
      open(s);
    });
  };
  catchDrops(ui.win.webContents);
  for (const p of Object.values(ui.panels)) catchDrops(p.webContents);
  for (const tab of ui.tabs) catchDrops(tab.wc);
  bus.on('tab-created', (tab) => catchDrops(tab.wc));

  ipcMain.on('torrent-open', () => open());
  ipcMain.handle('torrent-state', () => state);
  ipcMain.handle('torrent-choose', (e) => chooseFile(BrowserWindow.fromWebContents(e.sender)));
  // Pasted magnet link / info hash, or the path of a dropped file
  ipcMain.handle('torrent-add', (_e, input) => {
    const s = src.classify(String(input || ''));
    if (!s) return { ok: false };
    open(s);
    return { ok: true };
  });
  ipcMain.handle('torrent-play', (_e, index) => play(Number(index)));

  bus.on('language', () => { if (win && !win.isDestroyed()) win.setTitle(t('torrent')); });
  // The WebTorrent client must be destroyed before the process ends: its native WebRTC module
  // crashes (Linux) or hangs (macOS) an exit that leaves it running
  let closing = null;
  shutdown = () => closing || (closing = (async () => {
    await stopTorrent();
    const c = client;
    client = null;
    if (c) await new Promise((resolve) => { try { c.destroy(() => resolve()); } catch { resolve(); } setTimeout(resolve, 3000); });
    if (server) server.close();
    try { fs.rmSync(tmpRoot, { recursive: true, force: true }); } catch { /* still in use */ }
  })());
  let quitReady = false;
  app.on('will-quit', (e) => {
    if (quitReady || !client) return;
    e.preventDefault();
    shutdown().then(() => { quitReady = true; app.quit(); });
  });

  return { open, chooseFile };
}

module.exports = { registerTorrent, shutdown: () => shutdown() };
