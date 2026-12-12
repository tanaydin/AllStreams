// Library: "watch later", playlists (items from any site) and the history list shown with them.
const fs = require('fs');
const path = require('path');
const { app, ipcMain, Menu, BrowserWindow, dialog, clipboard } = require('electron');
const { pageLink } = require('../services/deep-link');
const analytics = require('../analytics');
const playlistFile = require('../services/playlist-file');
const { parseWatchlist } = require('../services/watchlist-file');
const bus = require('../bus');
const { t } = require('../i18n');
const { dataFile } = require('../store');
const { sites, siteOfItem } = require('../catalog');
const { settings } = require('../settings');
const { newEpisode, calendar } = require('../services/new-episodes');
const { createLibrary } = require('../services/library-store');
const { nextEpisodeUrl } = require('../services/episodes');

function registerLibrary({ ui, nav, historyStore, statsStore, seriesStore }) {
  const { win } = ui;
  const library = createLibrary(dataFile('library.json'));
  let activePlaylist = null; // { id, index } while playing from a playlist

  // Series: add the guessed address of the next episode
  const seriesList = () => seriesStore.list().map((s) => ({ ...s, nextUrl: nextEpisodeUrl(s.url), newEpisode: settings.newEpisodeAlerts === false ? null : newEpisode(s) }));
  // Library → Calendar: needs the TMDB key and the new-episode check that fills latest / next
  const calendarView = () => {
    const state = !settings.tmdbKey ? 'noKey' : settings.newEpisodeAlerts === false ? 'off' : 'ok';
    return { state, items: state === 'ok' ? calendar(seriesStore.list()).map((c) => ({ ...c, nextUrl: nextEpisodeUrl(c.url) })) : [] };
  };
  const payload = () => ({ ...library.get(), history: historyStore.list(), series: seriesList(), calendar: calendarView(), currentUrl: ui.wc.getURL() });
  const broadcast = () => { ui.toPanels('library', payload()); bus.emit('state'); };
  bus.on('library', broadcast);
  ui.siteOn('did-navigate', broadcast);

  // Opening anything outside a playlist ends playlist mode
  bus.on('site-opening', ({ keepPlaylist }) => { if (!keepPlaylist) activePlaylist = null; });

  function activePlaylistState() {
    if (!activePlaylist) return null;
    const p = library.playlist(activePlaylist.id);
    if (!p) { activePlaylist = null; return null; }
    return { name: p.name, index: activePlaylist.index, length: p.items.length };
  }

  // Items of shared playlists whose site is not known yet: retried when the site list changes
  const retryPending = (id) => library.resolvePending(siteOfItem, (i) => sites[i].name, id);
  bus.on('sites-changed', () => { if (retryPending()) broadcast(); });
  retryPending();

  const openItem = (it, playlistId, { newTab = false } = {}) => {
    const i = siteOfItem(it);
    if (i < 0) { ui.toToolbar('toast', t('playlistPendingOpen')); return; }
    if (playlistId) {
      const p = library.playlist(playlistId);
      const index = p ? p.items.findIndex((x) => x.url === it.url) : -1;
      activePlaylist = index >= 0 ? { id: playlistId, index } : null;
    }
    nav.openSite(i, it.url, !!playlistId, { newTab });
  };

  const playlistStep = (d) => {
    const p = activePlaylist && library.playlist(activePlaylist.id);
    if (!p || !p.items.length) return;
    const index = (activePlaylist.index + d + p.items.length) % p.items.length;
    openItem(p.items[index], p.id);
  };

  // Native menu for "save / add to playlist" (rendered above every view)
  const newPlaylistName = () => t('playlistName').replace('{n}', library.get().playlists.length + 1);
  const showItemMenu = (sender, it) => {
    const data = library.get();
    const template = [
      { label: t('saveForLater'), type: 'checkbox', checked: library.isSaved(it.url),
        click: () => { library.toggleSaved(it); broadcast(); } },
      { type: 'separator' },
      { label: t('addToPlaylist'), enabled: false },
      ...data.playlists.map((p) => ({
        label: p.name, type: 'checkbox', checked: p.items.some((x) => x.url === it.url),
        click: () => { library.togglePlaylistItem(p.id, it); broadcast(); },
      })),
      { label: '＋ ' + t('newPlaylist'), click: () => {
        const id = library.createPlaylist(newPlaylistName());
        library.togglePlaylistItem(id, it);
        broadcast();
      } },
      { type: 'separator' },
      { label: t('copyLink'), enabled: !it.pending, click: () => {
        clipboard.writeText(pageLink(it.url));
        ui.toToolbar('toast', t('linkCopied'));
        analytics.track('link_copy');
      } },
    ];
    Menu.buildFromTemplate(template).popup({ window: BrowserWindow.fromWebContents(sender) || win });
  };

  // Item for the page currently open in the site view
  const currentPageItem = async () => {
    const wc = ui.wc;
    const img = await wc.executeJavaScript(
      "(document.querySelector('meta[property=\"og:image\"]') || {}).content || ''", true).catch(() => '');
    return { title: wc.getTitle(), url: wc.getURL(), site: nav.current.name, img };
  };
  const showPageMenu = async (sender) => { if (!ui.activePanel) showItemMenu(sender, await currentPageItem()); };

  // Validate items coming from renderer pages
  const cleanItem = (it) => {
    if (!it || typeof it.url !== 'string') return null;
    const site = sites[siteOfItem(it)];
    if (site) return { title: it.title, url: it.url, site: site.name, img: it.img };
    // Unknown site (pending playlist item): keep it so opening it can explain why
    return /^https?:\/\//.test(it.url || '') ? { title: it.title, url: it.url, site: String(it.site || ''), img: it.img, pending: true } : null;
  };

  // ---------- Share playlists as files ----------
  const FILTERS = [{ name: 'AllStreams playlist', extensions: ['json'] }];
  ipcMain.handle('playlist-export', async (e, id) => {
    const p = library.playlist(id);
    if (!p) return { ok: false };
    const { canceled, filePath } = await dialog.showSaveDialog(BrowserWindow.fromWebContents(e.sender) || win, {
      title: t('playlistExport'), defaultPath: path.join(app.getPath('documents'), playlistFile.fileName(p.name)), filters: FILTERS,
    });
    if (canceled || !filePath) return { ok: false };
    fs.writeFileSync(filePath, JSON.stringify(playlistFile.toFile(p), null, 2));
    analytics.track('playlist_export', { items: p.items.length });
    return { ok: true, file: filePath };
  });
  ipcMain.handle('playlist-import', async (e, filePath) => {
    const owner = BrowserWindow.fromWebContents(e.sender) || win;
    if (!filePath) {
      const r = await dialog.showOpenDialog(owner, { title: t('playlistImport'), properties: ['openFile'], filters: FILTERS });
      if (r.canceled || !r.filePaths.length) return { ok: false };
      filePath = r.filePaths[0];
    }
    let parsed;
    try {
      if (fs.statSync(filePath).size > 2 * 1024 * 1024) throw new Error('invalid');
      parsed = playlistFile.parseFile(fs.readFileSync(filePath, 'utf8'), siteOfItem);
    } catch {
      await dialog.showMessageBox(owner, { type: 'error', message: t('playlistInvalid') });
      return { ok: false };
    }
    const name = playlistFile.uniqueName(parsed.name || t('newPlaylist'), library.get().playlists.map((p) => p.name));
    const id = library.importPlaylist(name, parsed.items);
    analytics.track('playlist_import', { items: parsed.items.length, pending: parsed.pending, skipped: parsed.skipped });
    broadcast();
    return { ok: true, id, name, count: parsed.items.length - parsed.pending, pending: parsed.pending, skipped: parsed.skipped };
  });

  // ---------- Watchlists from Letterboxd, IMDb or Trakt (CSV) ----------
  ipcMain.handle('watchlist-import', async (e) => {
    const owner = BrowserWindow.fromWebContents(e.sender) || win;
    const r = await dialog.showOpenDialog(owner, { title: t('watchlistImport'), properties: ['openFile'], filters: [{ name: 'CSV', extensions: ['csv'] }] });
    if (r.canceled || !r.filePaths.length) return { ok: false };
    let items;
    try {
      if (fs.statSync(r.filePaths[0]).size > 5 * 1024 * 1024) throw new Error('invalid');
      items = parseWatchlist(fs.readFileSync(r.filePaths[0], 'utf8'));
    } catch {
      await dialog.showMessageBox(owner, { type: 'error', message: t('watchlistInvalid') });
      return { ok: false };
    }
    const added = library.addWatchlist(items);
    analytics.track('watchlist_import', { items: items.length, added });
    broadcast();
    return { ok: true, count: items.length, added };
  });
  // A watchlist title: search every site for it ("where to watch")
  ipcMain.on('watchlist-open', (_e, id) => {
    const it = library.get().watchlist.find((x) => x.id === id);
    if (it) bus.emit('open-film', { title: it.title, year: it.year, type: it.type || 'movie' });
  });

  ipcMain.handle('library-get', () => payload());
  ipcMain.handle('stats-get', () => statsStore.summary());
  ipcMain.on('stats-clear', () => { statsStore.clear(); broadcast(); });
  ipcMain.on('item-menu', (e, it) => { it = cleanItem(it); if (it) showItemMenu(e.sender, it); });
  ipcMain.on('page-menu', (e) => showPageMenu(e.sender));
  ipcMain.on('open-item', (_e, it, playlistId, opts) => { it = cleanItem(it); if (it) openItem(it, playlistId, { newTab: !!(opts && opts.newTab) }); });
  ipcMain.on('playlist-step', (_e, d) => playlistStep(d === -1 ? -1 : 1));
  ipcMain.on('library-action', (_e, action, a = {}) => {
    switch (action) {
      case 'removeSaved': library.removeSaved(String(a.url)); break;
      case 'createPlaylist': library.createPlaylist(String(a.name || newPlaylistName())); break;
      case 'renamePlaylist': library.renamePlaylist(a.id, a.name); break;
      case 'deletePlaylist': library.deletePlaylist(a.id); break;
      case 'removeFromPlaylist': library.removePlaylistItem(a.id, String(a.url)); break;
      case 'moveItem': library.moveItem(a.id, Number(a.from), Number(a.to)); break;
      case 'removeHistory': historyStore.remove(String(a.url)); break;
      case 'clearHistory': historyStore.clear(); break;
      case 'removeSeries': seriesStore.remove(String(a.key)); break;
      case 'removeWatchlist': library.removeWatchlist(String(a.id)); break;
      case 'retryPending': {
        const n = retryPending(a.id);
        ui.toPanel('library', 'toast', n ? t('playlistResolved').replace('{n}', n) : t('playlistStillPending'));
        break;
      }
      default: return;
    }
    broadcast();
  });

  return { activePlaylistState, playlistStep, showPageMenu, openItem, store: library };
}

module.exports = { registerLibrary };
