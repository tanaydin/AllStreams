// Settings: site health check.
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Site health check ----------
function healthBadge(s) {
  const b = document.createElement('span');
  const h = s.health || {};
  b.className = 'health health-' + (h.s || 'unknown');
  b.textContent = h.s === 'down' ? '⚠ ' + T.healthDown : h.s === 'moved' ? '↪ ' + (T.healthMoved || '').replace('{host}', h.host) : '';
  if (h.s === 'moved') {
    // Moved to another domain: one click switches the site to its new address
    const fix = document.createElement('button');
    fix.type = 'button';
    fix.className = 'link-btn';
    fix.textContent = T.healthFix;
    fix.addEventListener('click', (e) => { e.preventDefault(); api.siteFixDomain(s.name); });
    b.append(' ', fix);
  }
  return b;
}
let healthInfo = { checkedAt: 0, running: null };
function renderHealth() {
  const r = healthInfo.running;
  $('healthCheck').disabled = !!r;
  const down = allSites.filter((s) => s.health && s.health.s !== 'ok' && s.health.s).length;
  $('healthStatus').textContent = r ? (T.healthChecking || '').replace('{done}', r.done).replace('{total}', r.total)
    : healthInfo.checkedAt ? (T.healthLast || '').replace('{date}', new Date(healthInfo.checkedAt).toLocaleString(document.documentElement.lang))
      .replace('{n}', down) : '';
}
$('healthCheck').addEventListener('click', () => { api.healthCheck(); healthInfo.running = { done: 0, total: allSites.length }; renderHealth(); });
api.onHealth((p) => { healthInfo = { ...healthInfo, ...p }; if (!p.running) healthInfo.running = null; renderHealth(); });
api.healthInfo().then((p) => { healthInfo = p; renderHealth(); });
api.onSitesChanged(() => api.sites().then((list) => { allSites = list; renderTree(); renderHealth(); }));
