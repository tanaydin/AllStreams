// Which site is open, opening sites / pages, previous-next site, startup site.
const { ipcMain } = require('electron');
const bus = require('./bus');
const analytics = require('./analytics');
const settingsStore = require('./settings');
const { sites, siteAllows, isUsable, byName, favorites } = require('./catalog');

const { settings } = settingsStore;

function createNavigation(ui) {
  const { wc } = ui;
  let current = sites[0];

  const isAllowedUrl = (url) => siteAllows(current, url);

  // Open site i; optionally at a specific page (e.g. a film). keepPlaylist: opened from a playlist.
  function openSite(i, url, keepPlaylist = false) {
    if (!sites[i]) return;
    if (url && !siteAllows(sites[i], url)) url = null; // never load foreign URLs
    bus.emit('site-opening', { keepPlaylist });
    ui.showPanel(null);
    current = sites[i];
    settings.lastSite = current.name;
    settings.lastUrl = url || current.url;
    settingsStore.save();
    wc.loadURL(settings.lastUrl);
    analytics.track('site_open', { site: current.name, group: current.group, deep_link: url ? 1 : 0 });
    bus.emit('state');
  }

  // Move to the previous / next enabled site
  function step(d) {
    const n = sites.length;
    let i = sites.indexOf(current);
    for (let k = 0; k < n; k++) {
      i = (i + d + n) % n;
      if (isUsable(sites[i])) return openSite(i);
    }
  }

  function command(cmd) {
    if (cmd === 'back') wc.navigationHistory.goBack();
    else if (cmd === 'forward') wc.navigationHistory.goForward();
    else if (cmd === 'reload') wc.reload();
    else if (cmd === 'home') wc.loadURL(current.url);
  }

  // Remember the exact page being watched (only pages on the current site's domains)
  const rememberPage = (url) => {
    if (!isAllowedUrl(url) || url === settings.lastUrl) return;
    settings.lastUrl = url;
    settingsStore.saveSoon();
  };
  wc.on('did-navigate', (_e, url) => rememberPage(url));
  wc.on('did-navigate-in-page', (_e, url, isMainFrame) => { if (isMainFrame) rememberPage(url); });

  function openStartupSite() {
    const lastIdx = byName(settings.lastSite);
    const firstFav = favorites.names().map(byName).find((i) => i >= 0 && isUsable(sites[i])) ?? -1;
    if (settings.startup === 'lastPage' && lastIdx >= 0) {
      current = sites[lastIdx]; // so isAllowedUrl checks against the right domains
      openSite(lastIdx, settings.lastUrl && isAllowedUrl(settings.lastUrl) ? settings.lastUrl : null);
    } else if (settings.startup === 'last' && lastIdx >= 0) openSite(lastIdx);
    else if (settings.startup === 'favorite' && firstFav >= 0) openSite(firstFav);
    else openSite(Math.max(0, sites.findIndex(isUsable)));
  }

  ipcMain.on('open-site', (_e, i) => openSite(i));
  ipcMain.on('site-step', (_e, d) => step(d === -1 ? -1 : 1));
  ipcMain.on('nav', (_e, cmd) => command(cmd));

  return {
    get current() { return current; },
    isAllowedUrl,
    openSite,
    step,
    command,
    openStartupSite,
  };
}

module.exports = { createNavigation };
