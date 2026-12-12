// Main window: toolbar page on top, the site tabs below it, and panels (search, library)
// that are shown in place of the site view while open.
//
// Tabs: each tab is its own site view. Features follow the active tab: ui.wc is always the
// active tab's web contents, and ui.siteOn(event, fn) listens to that event on whichever tab
// is active. Switching tabs replays 'did-navigate' with the new tab's address, so features
// that track "the page being watched" move to it.
const { EventEmitter } = require('events');
const { BrowserWindow, WebContentsView, ipcMain, screen } = require('electron');
const paths = require('./paths');
const bus = require('./bus');
const { ownWindows, lockLocalPage } = require('./security');

const BAR = 44;      // toolbar height
const TAB_ROW = 30;  // tab strip under the toolbar, shown while there is more than one tab
const MAX_TABS = 10;
const PANELS = ['search', 'library'];
// Site view events features can listen to with ui.siteOn()
const SITE_EVENTS = ['did-navigate', 'did-navigate-in-page', 'did-start-loading', 'did-stop-loading',
  'page-title-updated', 'did-frame-finish-load', 'before-input-event', 'dom-ready'];

const webPrefs = (withPreload) => ({
  contextIsolation: true, sandbox: true, nodeIntegration: false,
  ...(withPreload ? { preload: paths.preload } : {}),
});

function createMainWindow({ partition } = {}) {
  // Size from the screen: 90% of the work area, capped, so the toolbar fits on one line
  const area = screen.getPrimaryDisplay().workAreaSize;
  const win = new BrowserWindow({
    width: Math.min(1680, Math.round(area.width * 0.9)),
    height: Math.min(1000, Math.round(area.height * 0.9)),
    minWidth: 900,
    minHeight: 500,
    center: true,
    title: 'AllStreams',
    autoHideMenuBar: true,
    backgroundColor: require('./i18n').resolvedTheme() === 'light' ? '#f5f6f8' : '#15161a',
    webPreferences: webPrefs(true),
  });
  ownWindows.add(win);
  win.loadFile(paths.page('toolbar'));

  let htmlFullscreen = false;
  let activePanel = null; // null = site view
  let mini = null;        // { bounds } while the mini player is on

  // ---------- Tabs ----------
  // Site content: no preload (streaming sites never get access to the app API). No alert /
  // confirm / prompt boxes: ad scripts use them ("Verify you are not a bot" → OK opens an ad)
  // and reach the native ones through a fresh about:blank frame, past any page-level override;
  // confirm() answers Cancel.
  const siteEvents = new EventEmitter();
  siteEvents.setMaxListeners(50);
  const tabs = []; // { id, view, wc, site }  site: entry of the site list, set by navigation
  let active = null;
  let nextTabId = 1;

  function createTab() {
    const view = new WebContentsView({ webPreferences: { ...webPrefs(false), disableDialogs: true, ...(partition ? { partition } : {}) } });
    const tab = { id: nextTabId++, view, wc: view.webContents, site: null };
    view.setVisible(false);
    // Tab views sit below the panels and the palette
    win.contentView.addChildView(view, tabs.length);
    tabs.push(tab);
    for (const ev of SITE_EVENTS) tab.wc.on(ev, (...args) => { if (tab === active) siteEvents.emit(ev, ...args); });
    // When a video goes fullscreen, let the site view cover the whole window
    tab.wc.on('enter-html-full-screen', () => { if (tab !== active) return; htmlFullscreen = true; win.setFullScreen(true); layout(); });
    tab.wc.on('leave-html-full-screen', () => { if (tab !== active) return; htmlFullscreen = false; win.setFullScreen(false); layout(); });
    // The tab strip shows every tab's title and loading state
    for (const ev of ['page-title-updated', 'did-start-loading', 'did-stop-loading']) tab.wc.on(ev, () => bus.emit('state'));
    bus.emit('tab-created', tab);
    return tab;
  }

  // Panels: one view each, hidden until opened
  const panels = {};
  for (const name of PANELS) {
    const p = new WebContentsView({ webPreferences: webPrefs(true) });
    p.setVisible(false);
    win.contentView.addChildView(p);
    p.webContents.loadFile(paths.page(name));
    lockLocalPage(p.webContents);
    panels[name] = p;
  }

  // Command palette: floats above the site view, hidden until Ctrl+P
  const palette = new WebContentsView({ webPreferences: webPrefs(true) });
  palette.setVisible(false);
  palette.setBackgroundColor('#00000000');
  win.contentView.addChildView(palette);
  palette.webContents.loadFile(paths.page('palette'));
  lockLocalPage(palette.webContents);
  let paletteOpen = false;

  // Closing the main window ends the app. The views' pages are not destroyed with the window
  // by Electron, so a playing video would go on without any window: silence and close them.
  win.on('close', () => { for (const t of tabs) if (!t.wc.isDestroyed()) t.wc.setAudioMuted(true); });
  win.on('closed', () => {
    for (const v of [...tabs.map((t) => t.view), ...Object.values(panels), palette]) {
      if (!v.webContents.isDestroyed()) v.webContents.close();
    }
    bus.emit('main-closed');
  });

  // Height of the toolbar area: the tab strip only with several tabs, never in the mini player
  const top = () => (htmlFullscreen ? 0 : BAR + (tabs.length > 1 && !mini ? TAB_ROW : 0));
  const layout = () => {
    const [w, h] = win.getContentSize();
    const y = top();
    for (const t of tabs) t.view.setBounds({ x: 0, y, width: w, height: h - y });
    const py = BAR + (tabs.length > 1 && !mini ? TAB_ROW : 0);
    for (const p of Object.values(panels)) p.setBounds({ x: 0, y: py, width: w, height: h - py });
    const pw = Math.min(680, w - 40), ph = Math.min(460, h - py - 60);
    palette.setBounds({ x: Math.round((w - pw) / 2), y: py + 24, width: pw, height: Math.max(120, ph) });
  };

  const focusActive = () => { if (activePanel) panels[activePanel].webContents.focus(); else if (active) active.wc.focus(); };

  function setPalette(open) {
    if (open === paletteOpen) return;
    paletteOpen = open;
    palette.setVisible(open);
    if (open) {
      layout();
      palette.webContents.focus();
      palette.webContents.send('palette-open');
    } else focusActive();
  }
  // Clicking anywhere else closes it
  palette.webContents.on('blur', () => setPalette(false));
  win.on('resize', () => layout());

  // Make a tab the active one. Leaving a tab pauses its video (like opening a panel does).
  function activate(tab) {
    if (!tab || tab === active) return;
    const prev = active;
    active = tab;
    for (const t of tabs) t.view.setVisible(t === tab && !activePanel);
    if (htmlFullscreen) { htmlFullscreen = false; if (win.isFullScreen()) win.setFullScreen(false); }
    layout();
    if (prev && !prev.wc.isDestroyed()) bus.emit('tab-left', prev);
    if (!activePanel) tab.wc.focus();
    // Features that follow "the page being watched" move to the new tab's page
    siteEvents.emit('did-navigate', { synthetic: true }, tab.wc.getURL());
    bus.emit('tab-switched', tab);
    bus.emit('state');
  }

  // New tab (not shown yet); null when the limit is reached
  function newTab() {
    if (tabs.length >= MAX_TABS) return null;
    const tab = createTab();
    layout();
    return tab;
  }

  function closeTab(id) {
    const i = tabs.findIndex((t) => t.id === id);
    if (i < 0 || tabs.length < 2) return false;
    const tab = tabs[i];
    if (tab === active) activate(tabs[i + 1] || tabs[i - 1]);
    tabs.splice(i, 1);
    win.contentView.removeChildView(tab.view);
    if (!tab.wc.isDestroyed()) { tab.wc.setAudioMuted(true); tab.wc.close(); }
    layout();
    bus.emit('tab-closed', tab);
    bus.emit('state');
    return true;
  }

  const switchTab = (id) => activate(tabs.find((t) => t.id === id));
  const stepTab = (d) => {
    if (tabs.length < 2) return;
    const i = tabs.indexOf(active);
    activate(tabs[(i + d + tabs.length) % tabs.length]);
  };

  active = createTab();
  active.view.setVisible(true);
  layout();

  // Show a panel by name, or the site view when name is null
  function showPanel(name) {
    if (name && !panels[name]) return;
    if (name === activePanel) return;
    const fromSite = !activePanel;
    activePanel = name;
    // Leaving the site view for a panel: the video behind it should not keep playing
    if (name && fromSite) bus.emit('site-hidden');
    for (const t of tabs) t.view.setVisible(!name && t === active);
    for (const [n, p] of Object.entries(panels)) p.setVisible(n === name);
    layout();
    if (name) { panels[name].webContents.focus(); panels[name].webContents.send('panel-shown'); }
    else active.wc.focus();
    bus.emit('state');
  }
  const togglePanel = (name) => showPanel(activePanel === name ? null : name);

  ipcMain.on('toggle-panel', (_e, name, open) => {
    if (!panels[name]) return;
    if (open === undefined) togglePanel(name); else showPanel(open ? name : null);
  });

  // Mini player: small always-on-top window in the bottom corner, toolbar reduced to one button
  function toggleMini() {
    if (mini) {
      win.setAlwaysOnTop(false);
      win.setBounds(mini.bounds);
      mini = null;
    } else {
      showPanel(null);
      if (win.isFullScreen()) win.setFullScreen(false);
      if (win.isMaximized()) win.unmaximize();
      mini = { bounds: win.getBounds() };
      const area = screen.getDisplayMatching(mini.bounds).workArea;
      const w = 480, h = 270 + BAR;
      win.setAlwaysOnTop(true, 'floating');
      win.setBounds({ x: area.x + area.width - w - 16, y: area.y + area.height - h - 16, width: w, height: h });
    }
    layout();
    bus.emit('state');
  }

  const send = (contents, ch, payload) => { if (!contents.isDestroyed()) contents.send(ch, payload); };

  return {
    win, panels,
    get wc() { return active.wc; },
    get view() { return active.view; },
    get activeTab() { return active; },
    get tabs() { return tabs; },
    get activePanel() { return activePanel; },
    get mini() { return !!mini; },
    MAX_TABS,
    // Listen to an event of the active tab's site view
    siteOn: (ev, fn) => { siteEvents.on(ev, fn); },
    newTab,
    closeTab,
    switchTab,
    stepTab,
    tabOf: (contents) => tabs.find((t) => t.wc === contents) || null,
    togglePalette: () => setPalette(!paletteOpen),
    closePalette: () => setPalette(false),
    toggleMini,
    showPanel,
    togglePanel,
    focusToolbarSearch: () => { win.webContents.focus(); send(win.webContents, 'focus-toolbar-search'); },
    toToolbar: (ch, payload) => send(win.webContents, ch, payload),
    toPanel: (name, ch, payload) => send(panels[name].webContents, ch, payload),
    toPanels: (ch, payload) => { for (const p of Object.values(panels)) send(p.webContents, ch, payload); },
  };
}

module.exports = { createMainWindow, SITE_EVENTS };
