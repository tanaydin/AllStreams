// Site health check: is each site reachable, and does it still live on its own domains?
// Results are kept in site-health.json: { checkedAt, sites: { <name>: { s, host?, code?, ms? } } }
//   s: 'ok' | 'down' (no answer / error page) | 'moved' (redirects to a foreign domain)
// electron is loaded only when a check runs, so unit tests can run without the Electron binary
const { readGlobal: readJson, writeGlobal: writeJson } = require('../store');
const { probeSite } = require('./site-probe');

const TIMEOUT_MS = 15000;
const CONCURRENCY = 24;
const RETRY_CONCURRENCY = 4; // second try for sites that did not answer, under less load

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

// Sites the last check found down or moved
const problemNames = () => Object.entries(load().sites).filter(([, st]) => st.s === 'down' || st.s === 'moved').map(([n]) => n);

// Check every site, or with only (names) just those; onProgress({ done, total }) after each one.
// A partial check updates only its sites and keeps the time of the last full check.
async function checkAll(allSites, onProgress, { only } = {}) {
  if (running) return;
  const sites = only ? allSites.filter((s) => only.includes(s.name)) : allSites;
  if (!sites.length) return;
  running = { done: 0, total: sites.length, partial: !!only };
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
    // Many requests at once can time out on a slow connection: a site counts as down only when
    // a second, quieter try fails too
    const retry = sites.filter((s) => results[s.name].s === 'down');
    let r = 0;
    await Promise.all(Array.from({ length: Math.min(RETRY_CONCURRENCY, retry.length) }, async () => {
      while (r < retry.length) { const site = retry[r++]; results[site.name] = await probe(site); }
    }));
    data = only ? { checkedAt: load().checkedAt, sites: { ...load().sites, ...results } } : { checkedAt: Date.now(), sites: results };
    writeJson('site-health.json', data);
  } finally { running = null; }
}

// Mark one site after a manual fix
function setStatus(name, st) {
  load().sites[name] = st;
  writeJson('site-health.json', data);
}

const info = () => ({ checkedAt: load().checkedAt, running });

module.exports = { status, setStatus, checkAll, info, problemNames };
