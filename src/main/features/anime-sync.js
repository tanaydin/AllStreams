// Anime list sync: an episode finished on an anime site is marked as watched on AniList and / or
// MyAnimeList (Settings → Search & services). Sign-in runs in a small window of the app; its
// redirect address carries the token (AniList) or the code (MyAnimeList) and is caught before it
// loads. Tokens stay on this computer: accounts.json in the profile folder, encrypted with the
// system keychain when one is available, and never part of backups or the sync file.
const crypto = require('crypto');
const { ipcMain, BrowserWindow, net, safeStorage } = require('electron');
const bus = require('../bus');
const { t } = require('../i18n');
const analytics = require('../analytics');
const settingsStore = require('../settings');
const { readJson, writeJson } = require('../store');
const { ownWindows } = require('../security');
const { anilist, mal, shouldUpdate } = require('../services/anime-lists');
const { pickMedia, searchText, normalize } = require('../services/anime-match');

const { settings } = settingsStore;
const FILE = 'accounts.json';
const SERVICES = { anilist: 'AniList', mal: 'MyAnimeList' };
// API clients registered for AllStreams itself; empty = each user enters their own client ID
const BUILT_IN_CLIENTS = { anilist: '', mal: '' };
const SIGN_IN_TIMEOUT_MS = 10 * 60 * 1000;

const fetch = (...a) => net.fetch(...a);

// ---------- Token storage ----------
const canEncrypt = () => { try { return safeStorage.isEncryptionAvailable(); } catch { return false; } };
const seal = (obj) => {
  const json = JSON.stringify(obj);
  return canEncrypt() ? { enc: safeStorage.encryptString(json).toString('base64') } : { plain: json };
};
const unseal = (box) => {
  try {
    if (box && box.enc) return JSON.parse(safeStorage.decryptString(Buffer.from(box.enc, 'base64')));
    if (box && box.plain) return JSON.parse(box.plain);
  } catch { /* another computer's keychain, or damaged */ }
  return null;
};

function registerAnimeSync({ ui }) {
  const data = readJson(FILE, {}) || {};
  const accounts = { anilist: unseal(data.anilist), mal: unseal(data.mal) }; // { token, refresh?, expiresAt, name }
  const ids = data.ids && typeof data.ids === 'object' ? data.ids : {};    // "service|name|season" -> media id
  const save = () => writeJson(FILE, {
    ...(accounts.anilist ? { anilist: seal(accounts.anilist) } : {}),
    ...(accounts.mal ? { mal: seal(accounts.mal) } : {}),
    ids,
  });

  const clientId = (service) => BUILT_IN_CLIENTS[service] || settings[service + 'ClientId'] || '';
  const info = () => Object.fromEntries(Object.keys(SERVICES).map((s) => [s, {
    connected: !!accounts[s], name: accounts[s] ? accounts[s].name : '', builtIn: !!BUILT_IN_CLIENTS[s], clientId: settings[s + 'ClientId'] || '',
  }]));

  // Sign-in window; resolves with the first address isDone() accepts, or null when closed
  function signIn(url, isDone) {
    return new Promise((resolve) => {
      const win = new BrowserWindow({
        width: 520, height: 720, parent: ui.win, modal: true, autoHideMenuBar: true,
        webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, partition: 'persist:accounts' },
      });
      ownWindows.add(win);
      let done = false;
      const finish = (value) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(value);
        if (!win.isDestroyed()) win.close();
      };
      const timer = setTimeout(() => finish(null), SIGN_IN_TIMEOUT_MS);
      const check = (e, to) => { if (isDone(to)) { if (e && e.preventDefault) e.preventDefault(); finish(to); } };
      const wc = win.webContents;
      wc.setWindowOpenHandler(() => ({ action: 'deny' }));
      wc.on('will-redirect', (e, to) => check(e, to));
      wc.on('will-navigate', (e, to) => check(e, to));
      wc.on('did-navigate', (e, to) => check(null, to));
      wc.on('did-navigate-in-page', (e, to) => check(null, to));
      win.on('closed', () => { ownWindows.delete(win); finish(null); });
      win.loadURL(url);
    });
  }

  async function connect(service) {
    const id = clientId(service);
    if (!id) return { ok: false, error: 'noClient' };
    try {
      let account;
      if (service === 'anilist') {
        const to = await signIn(anilist.authorizeUrl(id), (u) => !!anilist.tokenFromRedirect(u));
        if (!to) return { ok: false };
        account = anilist.tokenFromRedirect(to);
        account.name = await anilist.viewer(fetch, account.token);
      } else {
        // PKCE "plain": the verifier is also the challenge (43–128 characters)
        const verifier = crypto.randomBytes(48).toString('base64url');
        const state = crypto.randomBytes(12).toString('hex');
        const to = await signIn(mal.authorizeUrl(id, verifier, state), (u) => !!mal.codeFromRedirect(u, state));
        if (!to) return { ok: false };
        account = await mal.exchange(fetch, id, mal.codeFromRedirect(to, state).code, verifier);
        account.name = await mal.viewer(fetch, account.token);
      }
      accounts[service] = account;
      save();
      analytics.track('anime_connect', { service });
      return { ok: true, info: info() };
    } catch (e) {
      console.error(SERVICES[service] + ' sign-in failed:', e.message);
      return { ok: false, error: 'failed' };
    }
  }

  // MyAnimeList tokens last a month: refresh when needed (and once after a 401)
  async function token(service, force = false) {
    const a = accounts[service];
    if (!a) return null;
    if (service === 'mal' && a.refresh && (force || Date.now() > a.expiresAt - 86400000)) {
      Object.assign(a, await mal.refresh(fetch, clientId('mal'), a.refresh));
      save();
    }
    if (service === 'anilist' && Date.now() > a.expiresAt) { accounts.anilist = null; save(); return null; }
    return a.token;
  }

  async function syncEpisode(service, ep) {
    const api = service === 'anilist' ? anilist : mal;
    const run = async (force) => {
      const tok = await token(service, force);
      if (!tok) return;
      const key = `${service}|${normalize(ep.name)}|${ep.season}`;
      const results = await api.search(fetch, tok, searchText(ep.name, ep.season));
      // A remembered match is used only when the search still returns it (fresh progress / status)
      const media = (ids[key] && results.find((r) => r.id === ids[key])) || pickMedia(ep.name, ep.season, ep.episode, results);
      if (!media) return;
      if (ids[key] !== media.id) { ids[key] = media.id; save(); }
      if (!shouldUpdate(media, ep.episode)) return;
      await api.save(fetch, tok, media.id, ep.episode, !!media.episodes && ep.episode >= media.episodes);
      analytics.track('anime_sync', { service });
      ui.toToolbar('toast', t('animeSynced').replace('{service}', SERVICES[service]).replace('{title}', media.titles.find(Boolean)).replace('{n}', ep.episode));
    };
    try { await run(false); } catch (e) {
      if (e.status === 401 && service === 'mal') { try { await run(true); return; } catch (e2) { e = e2; } }
      if (e.status === 401) { accounts[service] = null; save(); }
      console.error(SERVICES[service] + ' update failed:', e.message);
    }
  }

  // Only anime sites: a series name on a film site would too easily match some anime
  bus.on('episode-watched', (ep) => {
    if (ep.group !== 'anime' || !ep.name || !ep.episode) return;
    for (const service of Object.keys(SERVICES)) if (accounts[service]) syncEpisode(service, ep);
  });

  ipcMain.handle('anime-accounts', () => info());
  ipcMain.handle('anime-connect', (_e, service) => (SERVICES[service] ? connect(service) : { ok: false }));
  ipcMain.handle('anime-disconnect', (_e, service) => {
    if (SERVICES[service]) { accounts[service] = null; save(); }
    return info();
  });
}

module.exports = { registerAnimeSync };
