// Which site is open, opening sites / pages, previous-next site, startup site, tabs.
// Each tab remembers its own site (tab.site); "current" is the active tab's site.
const { ipcMain } = require('electron');
const bus = require('./bus');
const analytics = require('./analytics');
const settingsStore = require('./settings');
const { t } = require('./i18n');
const { sites, siteAllows, isUsable, byName, favorites } = require('./catalog');

const { settings } = settingsStore;

function createNavigation(ui) {
  const tabSite = (tab) => tab.site || sites[0];
  const current = () => tabSite(ui.activeTab);

  const isAllowedUrl = (url) => siteAllows(current(), url);

  // Open site i; optionally at a specific page (e.g. a film). keepPlaylist: opened from a playlist.
  // newTab: open it in a new tab (falls back to the active tab when the tab limit is reached).
  // fromSearch: opened from the search results (the toolbar then offers a way back to them)
  function openSite(i, url, keepPlaylist = false, { newTab = false, fromSearch = false } = {}) {
    if (!sites[i]) return;
    if (url && !siteAllows(sites[i], url)) url = null; // never load foreign URLs
    let tab = ui.activeTab;
    if (newTab) {
      const created = ui.newTab();
      if (created) tab = created;
      else ui.toToolbar('toast', t('tabLimit').replace('{n}', ui.MAX_TABS));
    }
    bus.emit('site-opening', { keepPlaylist });
    ui.showPanel(null);
    // Set the site before switching, so the tab's page is checked against the right domains
    tab.site = sites[i];
    tab.fromSearch = fromSearch;
    if (tab !== ui.activeTab) ui.switchTab(tab.id);
    settings.lastSite = tab.site.name;
    settings.lastUrl = url || tab.site.url;
    settingsStore.save();
    tab.wc.loadURL(settings.lastUrl);
    analytics.track('site_open', { site: tab.site.name, group: tab.site.group, deep_link: url ? 1 : 0, new_tab: newTab ? 1 : 0 });
    bus.emit('state');
  }

  // Move to the previous / next enabled site
  function step(d) {
    const n = sites.length;
    let i = sites.indexOf(current());
    for (let k = 0; k < n; k++) {
      i = (i + d + n) % n;
      if (isUsable(sites[i])) return openSite(i);
    }
  }

  function command(cmd) {
    const wc = ui.wc;
    // At the start of a page opened from the search results, "back" returns to them
    if (cmd === 'back') { if (!wc.navigationHistory.canGoBack() && ui.activeTab.fromSearch) ui.showPanel('search'); else wc.navigationHistory.goBack(); }
    else if (cmd === 'forward') wc.navigationHistory.goForward();
    else if (cmd === 'reload') wc.reload();
    else if (cmd === 'home') wc.loadURL(current().url);
  }

  // New tab with the active tab's site (Ctrl+T)
  const newTab = () => openSite(sites.indexOf(current()), null, false, { newTab: true });
  const closeTab = (id = ui.activeTab.id) => {
    if (!ui.closeTab(id)) return;
    analytics.track('tab_close', { tabs: ui.tabs.length });
  };

  // Remember the exact page being watched (only pages on the current site's domains)
  const rememberPage = (url) => {
    if (!url || !isAllowedUrl(url)) return;
    if (current().name !== settings.lastSite) settings.lastSite = current().name;
    else if (url === settings.lastUrl) return;
    settings.lastUrl = url;
    settingsStore.saveSoon();
  };
  ui.siteOn('did-navigate', (_e, url) => rememberPage(url));
  ui.siteOn('did-navigate-in-page', (_e, url, isMainFrame) => { if (isMainFrame) rememberPage(url); });

  function openStartupSite() {
    const lastIdx = byName(settings.lastSite);
    const firstFav = favorites.names().map(byName).find((i) => i >= 0 && isUsable(sites[i])) ?? -1;
    if (settings.startup === 'lastPage' && lastIdx >= 0) {
      openSite(lastIdx, settings.lastUrl && siteAllows(sites[lastIdx], settings.lastUrl) ? settings.lastUrl : null);
    } else if (settings.startup === 'last' && lastIdx >= 0) openSite(lastIdx);
    else if (settings.startup === 'favorite' && firstFav >= 0) openSite(firstFav);
    else openSite(Math.max(0, sites.findIndex(isUsable)));
  }

  ipcMain.on('open-site', (_e, i, opts) => openSite(i, null, false, { newTab: !!(opts && opts.newTab) }));
  ipcMain.on('site-step', (_e, d) => step(d === -1 ? -1 : 1));
  ipcMain.on('nav', (_e, cmd) => command(cmd));
  ipcMain.on('tab-new', () => newTab());
  ipcMain.on('tab-close', (_e, id) => closeTab(Number(id) || undefined));
  ipcMain.on('tab-switch', (_e, id) => ui.switchTab(Number(id)));
  ipcMain.on('tab-step', (_e, d) => ui.stepTab(d === -1 ? -1 : 1));

  return {
    get current() { return current(); },
    siteOfTab: tabSite,
    isAllowedUrl,
    openSite,
    step,
    command,
    newTab,
    closeTab,
    openStartupSite,
  };
}

module.exports = { createNavigation };
