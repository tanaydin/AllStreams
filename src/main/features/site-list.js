// Keeps the site list current between app versions: shortly after startup and every few hours,
// downloads src/data/sites.js from GitHub (see services/site-list.js). A changed list is saved
// and used from the next start; the user is told how many sites are new.
const { readGlobal, writeGlobal } = require('../store');
const { t } = require('../i18n');
const { sites, bundledGroups } = require('../catalog');
const siteList = require('../services/site-list');

const FIRST_CHECK_MS = 20 * 1000;
const RECHECK_MS = 6 * 60 * 60 * 1000;

function registerSiteList({ ui }) {
  const check = async () => {
    const next = await siteList.fetchSites((...a) => require('electron').net.fetch(...a), bundledGroups);
    if (!next) return;
    const saved = readGlobal(siteList.CACHE_FILE, null);
    const savedSites = saved && Array.isArray(saved.sites) ? saved.sites : null;
    // Already running this list, or already saved and announced
    if (siteList.sameSites(next, sites)) {
      if (savedSites && !siteList.sameSites(next, savedSites)) writeGlobal(siteList.CACHE_FILE, { fetchedAt: Date.now(), sites: next });
      return;
    }
    if (savedSites && siteList.sameSites(next, savedSites)) return;
    writeGlobal(siteList.CACHE_FILE, { fetchedAt: Date.now(), sites: next });
    if (ui.win.isDestroyed()) return;
    const added = siteList.newNames(sites, next).length;
    const text = added ? t('siteListAdded').replace('{n}', added) : t('siteListChanged');
    ui.toToolbar('toast', { text: '🆕 ' + text, ms: 10000 });
  };

  setTimeout(check, FIRST_CHECK_MS).unref();
  setInterval(check, RECHECK_MS).unref();
}

module.exports = { registerSiteList };
