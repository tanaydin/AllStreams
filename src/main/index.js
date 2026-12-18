// AllStreams main process entry: wires the modules together.
//
//   settings / store / i18n / catalog   data and configuration
//   security                            popup, redirect, ad and window blocking
//   window                              main window, site view, panels
//   navigation                          current site, opening sites, startup site
//   features/*                          IPC for sites, search, library, history, dialogs, settings
//   menu                                hidden menu with keyboard shortcuts
const { app, session, nativeTheme } = require('electron');
const path = require('path');

// Same data folder in development and in packaged builds (productName would otherwise change it)
// ALLSTREAMS_USER_DATA lets tests run against a temporary folder
app.setPath('userData', process.env.ALLSTREAMS_USER_DATA || path.join(app.getPath('appData'), 'allstreams'));
// One running copy per data folder: opening the app again brings the existing window forward
if (!app.requestSingleInstanceLock()) app.exit(0);
// The media keys are handled by AllStreams (features/media-keys.js), not by the page's own
// media session: otherwise one key press would toggle the video twice
app.commandLine.appendSwitch('disable-features', 'HardwareMediaKeyHandling');
// Windows shows notifications (sleep timer, intro skip) only for an app with this id
if (process.platform === 'win32') app.setAppUserModelId('app.allstreams.browser');
// Anonymous error reports (only with the user's consent to usage statistics)
require('./error-report').installErrorReporting();
const bus = require('./bus');
const settingsStore = require('./settings');
const i18n = require('./i18n');
const { sites, favorites, siteAllows } = require('./catalog');
const security = require('./security');
const { createMainWindow } = require('./window');
const { createNavigation } = require('./navigation');
const { buildMenu } = require('./menu');
const { dataFile } = require('./store');
const { createHistory } = require('./services/history-store');
const { createSeries } = require('./services/series-store');
const { createStats } = require('./services/stats-store');
const { registerSites } = require('./features/sites');
const { registerSearch } = require('./features/search');
const { registerLibrary } = require('./features/library');
const { registerHistory } = require('./features/history');
const { registerDialogs } = require('./features/dialogs');
const { registerSettings } = require('./features/settings');
const { registerHealth } = require('./features/health');
const { registerPlayer } = require('./features/player');
const { registerSubtitles } = require('./features/subtitles');
const { registerProfiles } = require('./features/profiles');
const { registerBackup } = require('./features/backup');
const { registerSync } = require('./features/sync');
const { registerNextEpisode } = require('./features/next-episode');
const { registerPalette } = require('./features/palette');
const { registerSleepTimer } = require('./features/sleep-timer');
const { registerIntroSkip } = require('./features/intro-skip');
const { registerPopupClose } = require('./features/popup-close');
const { registerMediaKeys } = require('./features/media-keys');
const { registerNewEpisodes } = require('./features/new-episodes');
const { registerDiscover } = require('./features/discover');
const { registerLock } = require('./features/lock');
const { registerUpdates } = require('./features/updates');
const { registerSiteList } = require('./features/site-list');
const { registerNetwork } = require('./features/network');
const { registerDeepLinks } = require('./features/deep-link');
const { registerAudio } = require('./features/audio');
const { registerAnimeSync } = require('./features/anime-sync');
const { registerMcp } = require('./features/mcp');
const { registerTorrent } = require('./features/torrent');
const deepLinks = require('./features/deep-link');
const lock = require('./lock');
const { requestPin } = require('./pin-prompt');
const store = require('./store');
const catalog = require('./catalog');

// allstreams:// links: macOS delivers them as an event, also the one that launched the app
app.on('open-url', (e, url) => { e.preventDefault(); deepLinks.receive(url); });

let starting = true; // the PIN prompt may be the only window during startup

// Profile that needs a PIN to open: ask before showing anything
async function unlockStartProfile() {
  const p = store.getProfiles();
  if (!lock.pinOnOpen(p.active)) return true;
  if (process.argv.includes('--profile-unlocked=' + p.active)) { lock.unlock(); return true; }
  if (await requestPin({ reason: 'pinProfile' })) { lock.unlock(); return true; }
  // Cancelled: fall back to a profile that opens without a PIN, or quit
  const open = p.list.find((x) => !lock.pinOnOpen(x.id));
  if (open) {
    p.active = open.id;
    store.saveProfiles();
    app.relaunch({ args: process.argv.slice(1).filter((a) => !a.startsWith('--profile-unlocked=')) });
  }
  app.exit(0);
  return false;
}

async function start() {
  catalog.applyOverrides();
  settingsStore.load();
  i18n.apply();
  i18n.applyTheme();
  if (!(await unlockStartProfile())) return;
  starting = false;
  const { settings } = settingsStore;
  favorites.load();
  settingsStore.save();

  // Each profile browses in its own session (cookies, logins, site storage)
  const profileId = store.getProfiles().active;
  const partition = profileId === store.DEFAULT_ID ? null : 'persist:profile-' + profileId;
  const browsing = partition ? session.fromPartition(partition) : session.defaultSession;
  await security.setupSession(browsing);
  security.guardWindows();
  // Secure DNS and proxy apply before the first page loads
  await registerNetwork({ browsing });

  // Every site tab is locked down to its own site's domains
  bus.on('tab-created', (tab) => security.hardenSiteContents(tab.wc, (url) => !!tab.site && siteAllows(tab.site, url)));
  const ui = createMainWindow({ partition });
  app.on('second-instance', (_e, argv) => {
    if (ui.win.isDestroyed()) return;
    if (ui.win.isMinimized()) ui.win.restore();
    ui.win.show();
    ui.win.focus();
    deepLinks.fromArgv(argv);
  });
  const nav = createNavigation(ui);

  const historyStore = createHistory(dataFile('history.json'));
  const statsStore = createStats(dataFile('stats.json'));
  const seriesStore = createSeries(dataFile('series.json'));
  const ctx = { ui, nav, historyStore, statsStore, seriesStore };
  const sitesFeature = registerSites(ctx);
  const search = registerSearch(ctx);
  const library = registerLibrary(ctx);
  registerHistory(ctx);
  const dialogs = registerDialogs(ctx);
  registerSettings();
  registerLock();
  registerHealth(ctx);
  const player = registerPlayer(ctx);
  const profiles = registerProfiles();
  registerBackup(ctx);
  registerSync(ctx);
  const sleep = registerSleepTimer(ctx);
  registerIntroSkip(ctx);
  const popups = registerPopupClose(ctx);
  const subtitles = registerSubtitles(ctx);
  registerDiscover({ ...ctx, search });
  registerNewEpisodes(ctx);
  const updates = registerUpdates(ctx);
  registerSiteList(ctx);
  const nextEpisode = registerNextEpisode({ ...ctx, sleep });
  const audio = registerAudio(ctx);
  const torrent = registerTorrent(ctx);
  registerAnimeSync(ctx);
  registerMediaKeys({ ...ctx, library, nextEpisode });
  const palette = registerPalette({ ...ctx, library, profiles, dialogs, sitesFeature, player, search, sleep, popups, torrent });
  registerDeepLinks({ ...ctx, search });
  registerMcp({ ...ctx, search, library, subtitles, sleep, nextEpisode });
  const setTitle = () => ui.win.setTitle(store.getProfiles().list.length > 1 ? 'AllStreams · ' + profiles.activeName() : 'AllStreams');
  ui.win.on('page-title-updated', (e) => e.preventDefault());
  setTitle();

  // ---------- Keep the UI in sync ----------
  const { win } = ui;
  const tabTitle = (tab) => {
    const site = nav.siteOfTab(tab);
    const title = tab.wc.isDestroyed() ? '' : tab.wc.getTitle();
    // A page that has no title yet shows its address: the site's name reads better
    return !title || /^(https?:|file:|about:|www\.)/i.test(title) || /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(title) ? site.name : title;
  };
  const sendState = () => ui.toToolbar('state', {
    current: sites.indexOf(nav.current),
    canBack: ui.wc.navigationHistory.canGoBack() || !!ui.activeTab.fromSearch,
    fromSearch: !!ui.activeTab.fromSearch,
    canForward: ui.wc.navigationHistory.canGoForward(),
    loading: ui.wc.isLoading(),
    tabs: ui.tabs.length > 1 ? ui.tabs.map((tab) => ({
      id: tab.id, title: tabTitle(tab).slice(0, 80), site: nav.siteOfTab(tab).name,
      active: tab === ui.activeTab, loading: !tab.wc.isDestroyed() && tab.wc.isLoading(),
    })) : [],
    favorites: favorites.indexes(),
    panel: ui.activePanel,
    playlist: library.activePlaylistState(),
    mini: ui.mini,
  });
  ['did-navigate', 'did-navigate-in-page', 'did-start-loading', 'did-stop-loading'].forEach((ev) => ui.siteOn(ev, sendState));
  win.webContents.on('did-finish-load', sendState);

  const rebuildMenu = () => buildMenu({ ui, nav, sitesFeature, library, dialogs, player, palette, sleep, updates, popups, audio, torrent });
  bus.on('state', sendState);
  bus.on('menu', rebuildMenu);
  // Language and theme travel together in the i18n payload
  const broadcastI18n = () => {
    const bg = i18n.resolvedTheme() === 'light' ? '#f5f6f8' : '#15161a';
    for (const w of security.ownWindows) {
      if (w.isDestroyed()) continue;
      w.setBackgroundColor(bg);
      w.webContents.send('i18n', i18n.payload());
    }
    ui.toPanels('i18n', i18n.payload());
  };
  bus.on('language', () => { rebuildMenu(); setTitle(); broadcastI18n(); });
  nativeTheme.on('updated', broadcastI18n);
  bus.on('sites-changed', () => {
    rebuildMenu();
    ui.toToolbar('sites-changed');
    ui.toPanels('sites-changed');
    sendState();
  });
  app.on('before-quit', () => settingsStore.flush());

  rebuildMenu();
  nav.openStartupSite();

  // ---------- Anonymous usage statistics ----------
  const analytics = require('./analytics');
  analytics.track('app_start', {
    platform: process.platform, language: settings.language, profiles: store.getProfiles().list.length,
    favorites: favorites.names().length,
  });
  app.on('before-quit', () => analytics.flush());
}

// Pages and hidden search windows can vanish while Electron still has a script request in flight;
// that rejection is harmless. Anything else is logged.
process.on('unhandledRejection', (e) => {
  if (e && /Render frame was disposed/.test(e.message)) return;
  console.error('Unhandled rejection:', e);
});

app.whenReady().then(start);
app.on('window-all-closed', () => { if (!starting) app.quit(); });
// Hidden search windows would otherwise keep the app running after the main window closes.
// If a page blocks closing, exit anyway (before-quit has already saved everything).
bus.on('main-closed', () => {
  app.quit();
  setTimeout(() => app.exit(0), 3000).unref();
});
