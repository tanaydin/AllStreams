// Secure DNS and proxy (Settings → Network). DNS over HTTPS applies to the whole app; the proxy
// to the sessions that load sites: browsing, the hidden search windows (default session, which
// also carries TMDB and update requests) and the site check.
const { app, session } = require('electron');
const bus = require('../bus');
const { settings } = require('../settings');
const { dohServers } = require('../services/network');

function registerNetwork({ browsing }) {
  const sessions = () => [...new Set([browsing, session.defaultSession, session.fromPartition('health-check')])];

  function applyDns() {
    const servers = dohServers(settings.dns, settings.dnsUrl);
    try {
      // 'secure': only the chosen DoH server is asked, so a blocking provider DNS is never used
      app.configureHostResolver(servers.length ? { secureDnsMode: 'secure', secureDnsServers: servers } : { secureDnsMode: 'automatic', secureDnsServers: [] });
    } catch (e) { console.error('Secure DNS could not be set:', e.message); }
  }

  async function applyProxy() {
    const config = settings.proxy ? { proxyRules: settings.proxy, proxyBypassRules: '<local>' } : { mode: 'system' };
    for (const ses of sessions()) {
      try {
        await ses.setProxy(config);
        // Open connections would keep the old route
        await ses.closeAllConnections();
      } catch (e) { console.error('Proxy could not be set:', e.message); }
    }
  }

  applyDns();
  bus.on('setting', (key) => {
    if (key === 'dns' || key === 'dnsUrl') applyDns();
    if (key === 'proxy') applyProxy();
  });
  // Resolves once the proxy is in place, so the first page already goes through it
  return applyProxy();
}

module.exports = { registerNetwork };
