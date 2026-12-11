const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  sites: () => ipcRenderer.invoke('sites'),
  openSite: (i) => ipcRenderer.send('open-site', i),
  nav: (cmd) => ipcRenderer.send('nav', cmd),
  siteStep: (d) => ipcRenderer.send('site-step', d),
  onFocusToolbarSearch: (cb) => ipcRenderer.on('focus-toolbar-search', () => cb()),
  onToast: (cb) => ipcRenderer.on('toast', (_e, msg) => cb(msg)), // string or { text, ms }
  onSitesChanged: (cb) => ipcRenderer.on('sites-changed', () => cb()),
  toggleFavorite: () => ipcRenderer.send('toggle-favorite'),
  removeFavorite: (i) => ipcRenderer.send('remove-favorite', i),
  onState: (cb) => ipcRenderer.on('state', (_e, st) => cb(st)),
  // Language
  i18n: () => ipcRenderer.invoke('i18n'),
  onI18n: (cb) => ipcRenderer.on('i18n', (_e, p) => cb(p)),
  // Settings
  openSettings: () => ipcRenderer.send('open-settings'),
  getSettings: () => ipcRenderer.invoke('settings'),
  setSetting: (key, value) => ipcRenderer.send('set-setting', key, value),
  closeWindow: () => ipcRenderer.send('close-window'),
  // About
  openAbout: () => ipcRenderer.send('open-about'),
  aboutInfo: () => ipcRenderer.invoke('about-info'),
  checkUpdates: () => ipcRenderer.invoke('check-updates'),
  openUpdate: () => ipcRenderer.send('open-update'),
  // Search
  togglePanel: (name, open) => ipcRenderer.send('toggle-panel', name, open),
  toggleSearch: (open) => ipcRenderer.send('toggle-panel', 'search', open),
  searchStart: (q, opts) => ipcRenderer.send('search-start', q, opts),
  searchRecent: () => ipcRenderer.invoke('search-recent'),
  searchRestore: (key) => ipcRenderer.send('search-restore', key),
  searchForget: (key) => ipcRenderer.send('search-forget', key),
  onSearchRecent: (cb) => ipcRenderer.on('search-recent', (_e, list) => cb(list)),
  searchStop: () => ipcRenderer.send('search-stop'),
  openResult: (site, url) => ipcRenderer.send('open-result', site, url),
  favorites: () => ipcRenderer.invoke('favorites'),
  onSearchBegin: (cb) => ipcRenderer.on('search-begin', (_e, p) => cb(p)),
  onSearchResult: (cb) => ipcRenderer.on('search-result', (_e, p) => cb(p)),
  onSearchDone: (cb) => ipcRenderer.on('search-done', (_e, p) => cb(p)),
  onFocusSearch: (cb) => ipcRenderer.on('panel-shown', () => cb()),
  onPanelShown: (cb) => ipcRenderer.on('panel-shown', () => cb()),
  // Library
  libraryGet: () => ipcRenderer.invoke('library-get'),
  onLibrary: (cb) => ipcRenderer.on('library', (_e, d) => cb(d)),
  itemMenu: (item) => ipcRenderer.send('item-menu', item),
  pageMenu: () => ipcRenderer.send('page-menu'),
  openItem: (item, playlistId) => ipcRenderer.send('open-item', item, playlistId),
  playlistStep: (d) => ipcRenderer.send('playlist-step', d),
  // Site health
  healthInfo: () => ipcRenderer.invoke('health-info'),
  healthCheck: () => ipcRenderer.send('health-check'),
  onHealth: (cb) => ipcRenderer.on('health', (_e, p) => cb(p)),
  // Player
  pip: () => ipcRenderer.send('pip'),
  mini: () => ipcRenderer.send('mini'),
  // Profiles
  profiles: () => ipcRenderer.invoke('profiles'),
  profileSwitch: (id) => ipcRenderer.send('profile-switch', id),
  profileCreate: () => ipcRenderer.send('profile-create'),
  profileRename: (id, name) => ipcRenderer.send('profile-rename', id, name),
  profileDelete: (id) => ipcRenderer.send('profile-delete', id),
  onProfilesChanged: (cb) => ipcRenderer.on('profiles-changed', (_e, p) => cb(p)),
  // Backup
  backupExport: () => ipcRenderer.invoke('backup-export'),
  backupImport: () => ipcRenderer.invoke('backup-import'),
  // Site fixes
  siteFixDomain: (name) => ipcRenderer.send('site-fix-domain', name),
  // Parental lock
  onPinInfo: (cb) => ipcRenderer.on('pin-info', (_e, p) => cb(p)),
  pinSubmit: (pin) => ipcRenderer.invoke('pin-submit', pin),
  pinCancel: () => ipcRenderer.send('pin-cancel'),
  lockInfo: () => ipcRenderer.invoke('lock-info'),
  lockSetPin: (pin) => ipcRenderer.invoke('lock-set-pin', pin),
  lockClear: () => ipcRenderer.invoke('lock-clear'),
  lockGroups: (groups) => ipcRenderer.send('lock-groups', groups),
  lockPinOnOpen: (on) => ipcRenderer.send('lock-pin-on-open', on),
  lockNow: () => ipcRenderer.send('lock-now'),
  // Command palette
  paletteItems: () => ipcRenderer.invoke('palette-items'),
  paletteRun: (id, query) => ipcRenderer.send('palette-run', id, query),
  paletteClose: () => ipcRenderer.send('palette-close'),
  onPaletteOpen: (cb) => ipcRenderer.on('palette-open', () => cb()),
  onLibraryView: (cb) => ipcRenderer.on('library-view', (_e, v) => cb(v)),
  // Share playlists as files (filePath: tests only; normally a dialog asks)
  playlistExport: (id) => ipcRenderer.invoke('playlist-export', id),
  playlistImport: (filePath) => ipcRenderer.invoke('playlist-import', filePath),
  // Discover (TMDB) and series
  discoverList: (opts) => ipcRenderer.invoke('discover-list', opts),
  discoverGenres: () => ipcRenderer.invoke('discover-genres'),
  discoverOpen: (item) => ipcRenderer.send('discover-open', item),
  onWhereFilm: (cb) => ipcRenderer.on('where-film', (_e, film) => cb(film)),
  // Sleep timer
  sleepMenu: () => ipcRenderer.send('sleep-menu'),
  // Subtitles (filePath: tests only)
  openSubtitles: () => ipcRenderer.send('open-subtitles'),
  subtitleInfo: () => ipcRenderer.invoke('subtitle-info'),
  subtitleSearch: (q) => ipcRenderer.invoke('subtitle-search', q),
  subtitleDownload: (r) => ipcRenderer.invoke('subtitle-download', r),
  subtitleFile: (filePath) => ipcRenderer.invoke('subtitle-file', filePath),
  subtitleOffset: (d) => ipcRenderer.invoke('subtitle-offset', d),
  subtitleOff: () => ipcRenderer.invoke('subtitle-off'),
  onSubtitleState: (cb) => ipcRenderer.on('subtitle-state', (_e, st) => cb(st)),
  sleepState: () => ipcRenderer.invoke('sleep-state'),
  onSleepState: (cb) => ipcRenderer.on('sleep-state', (_e, st) => cb(st)),
  // Next episode
  onNextEpisode: (cb) => ipcRenderer.on('next-episode', (_e, p) => cb(p)),
  nextEpisodeGo: () => ipcRenderer.send('next-episode-go'),
  nextEpisodeCancel: () => ipcRenderer.send('next-episode-cancel'),
  // TMDB
  onTmdbResults: (cb) => ipcRenderer.on('tmdb-results', (_e, p) => cb(p)),
  statsGet: () => ipcRenderer.invoke('stats-get'),
  statsClear: () => ipcRenderer.send('stats-clear'),
  libraryAction: (action, args) => ipcRenderer.send('library-action', action, args),
});
