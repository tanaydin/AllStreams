// allstreams:// links (services/deep-link.js): registered with the system, received on the
// command line (Windows, Linux: the first launch and second-instance) or as an event (macOS),
// queued until the window is ready. A page opens in a new tab.
const path = require('path');
const { app } = require('electron');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { SCHEME, parseDeepLink, linkInArgv } = require('../services/deep-link');

let handler = null;   // set by registerDeepLinks once the window is ready
const queue = [];

function receive(link) {
  const parsed = parseDeepLink(link);
  if (!parsed) return;
  if (handler) handler(parsed); else queue.push(parsed);
}
const fromArgv = (argv) => { const link = linkInArgv(argv); if (link) receive(link); };

// Make the system open allstreams:// links with this app. Not from tests (temporary data
// folder): that would change the machine's settings.
function registerProtocol() {
  if (process.env.ALLSTREAMS_USER_DATA) return;
  try {
    if (process.defaultApp && process.argv[1]) {
      // Development (electron .): the link must start Electron with the app folder
      app.setAsDefaultProtocolClient(SCHEME, process.execPath, [path.resolve(process.argv[1])]);
    } else app.setAsDefaultProtocolClient(SCHEME);
  } catch (e) { console.error('allstreams:// could not be registered:', e.message); }
}

function registerDeepLinks({ ui, nav, search }) {
  const { sites, siteOfItem } = require('../catalog');
  const lock = require('../lock');
  const toast = (text) => ui.toToolbar('toast', text);

  handler = (link) => {
    analytics.track('deep_link', { action: link.action });
    if (link.action === 'search') { search.run(link.q); return; }
    if (link.action === 'film') {
      search.openFilm({ id: link.id, title: link.title, original: '', year: link.year, type: link.type, rating: null, overview: '', poster: '', genres: [] });
      return;
    }
    const i = siteOfItem({ url: link.url, site: '' });
    if (i < 0) { toast(t('linkUnknownSite')); return; }
    if (lock.groupHidden(sites[i].group)) { toast(t('linkLocked')); return; }
    nav.openSite(i, link.url, false, { newTab: true });
  };
  registerProtocol();
  fromArgv(process.argv);
  // The window's pages may still be loading: give the toolbar a moment for any notice
  setTimeout(() => { for (const link of queue.splice(0)) handler(link); }, 1500);
}

module.exports = { registerDeepLinks, receive, fromArgv };
