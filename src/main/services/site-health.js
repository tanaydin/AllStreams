// Site health check: is each site reachable, and does it still live on its own domains?
// Results are kept in site-health.json: { checkedAt, sites: { <name>: { s, host?, code?, ms? } } }
//   s: 'ok' | 'down' (no answer / error page) | 'moved' (redirects to a foreign domain)
// electron is loaded only when a check runs, so unit tests can run without the Electron binary
const { readGlobal: readJson, writeGlobal: writeJson } = require('../store');
const { probeSite } = require('./site-probe');

const TIMEOUT_MS = 15000;
const CONCURRENCY = 12;

let data = null;
const load = () => data || (data = readJson('site-health.json', { checkedAt: 0, sites: {} }));
const status = (name) => (load().sites[name] || {});

let ses = null;
const getSession = () => {
  if (!ses) {
    const { session } = require('electron');
    // Separate session: no ad blocker, no cookies shared with browsing
    ses = session.fromPartition('health-check');
    ses.setUserAgent(session.defaultSession.getUserAgent().replace(/ (Electron|allstreams)\/\S+/gi, ''));
  }
  return ses;
};

const probe = (site) => probeSite(site, (url, opts) => getSession().fetch(url, opts), { timeoutMs: TIMEOUT_MS });

let running = null; // { done, total }

// Check every site; onProgress({ done, total }) after each one
async function checkAll(sites, onProgress) {
  if (running) return;
  running = { done: 0, total: sites.length };
  const results = {};
  let next = 0;
  const worker = async () => {
    while (next < sites.length) {
      const site = sites[next++];
      results[site.name] = await probe(site);
      running.done++;
      onProgress({ ...running });
    }
  };
  try {
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    data = { checkedAt: Date.now(), sites: results };
    writeJson('site-health.json', data);
  } finally { running = null; }
}

// Mark one site after a manual fix
function setStatus(name, st) {
  load().sites[name] = st;
  writeJson('site-health.json', data);
}

const info = () => ({ checkedAt: load().checkedAt, running });

module.exports = { status, setStatus, checkAll, info };
