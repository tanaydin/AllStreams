// ==================== sites.js ====================
// Settings: enable / disable groups and single sites.
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Enable / disable groups and sites ----------
let T = {}, allSites = [], disabledGroups = new Set(), disabledSites = new Set();
const open = new Set(); // groups expanded by the user

function saveToggles() {
  api.setSetting('disabledGroups', [...disabledGroups]);
  api.setSetting('disabledSites', [...disabledSites]);
}
function renderTree() {
  const tree = $('siteTree');
  if (!allSites.length) return;
  const filter = $('siteFilter').value.trim().toLowerCase();
  tree.innerHTML = '';
  const groups = [...new Set(allSites.map((s) => s.group))];
  for (const g of groups) {
    const label = T['group_' + g] || g;
    const members = allSites.filter((s) => s.group === g);
    const shown = filter ? members.filter((s) => s.name.toLowerCase().includes(filter) || label.toLowerCase().includes(filter)) : members;
    if (!shown.length) continue;

    const det = document.createElement('details');
    det.className = 'site-group-row';
    det.open = !!filter || open.has(g);
    det.addEventListener('toggle', () => { if (!filter) det.open ? open.add(g) : open.delete(g); });

    const sum = document.createElement('summary');
    const gBox = document.createElement('input');
    gBox.type = 'checkbox';
    const groupOn = !disabledGroups.has(g);
    const onCount = members.filter((s) => !disabledSites.has(s.name)).length;
    gBox.checked = groupOn && onCount > 0;
    gBox.indeterminate = groupOn && onCount > 0 && onCount < members.length;
    gBox.addEventListener('click', (e) => e.stopPropagation());
    gBox.addEventListener('change', () => {
      if (gBox.checked) { disabledGroups.delete(g); members.forEach((s) => disabledSites.delete(s.name)); }
      else disabledGroups.add(g);
      saveToggles(); renderTree(); renderHealth();
    });
    const name = document.createElement('span'); name.textContent = label;
    const count = document.createElement('span'); count.className = 'lib-count';
    count.textContent = (groupOn ? onCount : 0) + ' / ' + members.length;
    sum.append(gBox, name, count);
    det.appendChild(sum);

    const list = document.createElement('div');
    list.className = 'site-list';
    for (const s of shown) {
      const row = document.createElement('label');
      row.className = 'check site-row' + (groupOn ? '' : ' off');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = groupOn && !disabledSites.has(s.name);
      box.disabled = !groupOn;
      box.addEventListener('change', () => {
        box.checked ? disabledSites.delete(s.name) : disabledSites.add(s.name);
        saveToggles(); renderTree(); renderHealth();
      });
      const n = document.createElement('span'); n.textContent = s.name;
      const u = document.createElement('span'); u.className = 'desc'; u.textContent = new URL(s.url).hostname;
      row.append(box, n, healthBadge(s), u);
      list.appendChild(row);
    }
    det.appendChild(list);
    tree.appendChild(det);
  }
}
$('siteFilter').addEventListener('input', renderTree);

// ==================== profiles.js ====================
// Settings: profiles.
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Profiles ----------
let profiles = { active: null, list: [] };
function renderProfiles() {
  const box = $('profileList');
  box.innerHTML = '';
  for (const p of profiles.list) {
    const row = document.createElement('div');
    row.className = 'profile-row' + (p.id === profiles.active ? ' active' : '');
    const name = document.createElement('span');
    name.className = 'profile-name';
    name.textContent = (p.id === profiles.active ? '● ' : '○ ') + p.name;
    row.appendChild(name);
    if (p.id !== profiles.active) {
      const sw = document.createElement('button');
      sw.className = 'btn-secondary'; sw.textContent = T.profileSwitch;
      sw.addEventListener('click', () => api.profileSwitch(p.id));
      row.appendChild(sw);
      if (!p.isDefault) {
        const del = document.createElement('button');
        del.className = 'btn-secondary'; del.textContent = T.delete;
        del.addEventListener('click', () => api.profileDelete(p.id));
        row.appendChild(del);
      }
    }
    box.appendChild(row);
  }
  const active = profiles.list.find((p) => p.id === profiles.active);
  if (active && document.activeElement !== $('profileName')) $('profileName').value = active.name;
}
const loadProfiles = () => api.profiles().then((p) => { profiles = p; renderProfiles(); });
api.onProfilesChanged((p) => { profiles = p; renderProfiles(); });
$('profileName').addEventListener('change', (e) => api.profileRename(profiles.active, e.target.value));
$('profileNew').addEventListener('click', () => api.profileCreate());

// ==================== lock.js ====================
// Settings: parental lock (PIN, locked groups, ask on open).
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Parental lock ----------
let lockState = { hasPin: false, pinOnOpen: false, lockedGroups: [] };
function renderLock() {
  $('setPin').textContent = lockState.hasPin ? T.pinChange : T.pinSet;
  $('lockOptions').hidden = !lockState.hasPin;
  $('pinOnOpen').checked = lockState.pinOnOpen;
  const box = $('lockGroups');
  box.innerHTML = '';
  const locked = new Set(lockState.lockedGroups);
  for (const g of [...new Set(allSites.map((s) => s.group))]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (locked.has(g) ? ' on' : '');
    b.textContent = T['group_' + g] || g;
    b.addEventListener('click', () => {
      locked.has(g) ? locked.delete(g) : locked.add(g);
      lockState.lockedGroups = [...locked];
      api.lockGroups(lockState.lockedGroups);
      renderLock();
    });
    box.appendChild(b);
  }
}
$('newPin').addEventListener('input', () => { $('newPin').value = $('newPin').value.replace(/\D/g, ''); });
$('setPin').addEventListener('click', async () => {
  const r = await api.lockSetPin($('newPin').value);
  $('pinStatus').textContent = r.ok ? T.pinSaved : T.pinInvalid;
  if (r.ok) { $('newPin').value = ''; lockState = r.info; renderLock(); }
});
$('pinOnOpen').addEventListener('change', (e) => { lockState.pinOnOpen = e.target.checked; api.lockPinOnOpen(e.target.checked); });
$('lockNow').addEventListener('click', () => api.lockNow());
$('clearPin').addEventListener('click', async () => { lockState = await api.lockClear(); $('pinStatus').textContent = ''; renderLock(); });
const loadLock = () => api.lockInfo().then((s) => { lockState = s; renderLock(); });

// ==================== health.js ====================
// Settings: site health check.
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Site health check ----------
function healthBadge(s) {
  const b = document.createElement('span');
  const h = s.health || {};
  b.className = 'health health-' + (h.s || 'unknown');
  b.textContent = h.s === 'down' ? '⚠ ' + T.healthDown : h.s === 'moved' ? '↪ ' + (T.healthMoved || '').replace('{host}', h.host) : '';
  // How long the site took to answer in the last check (first response, redirects included)
  if (h.ms > 0 && h.s !== 'down') {
    const sp = document.createElement('span');
    sp.className = 'speed-tag ' + (h.ms < 1000 ? 'fast' : h.ms < 3000 ? 'mid' : 'slow');
    sp.textContent = '⏱ ' + (h.ms < 10000 ? (h.ms / 1000).toFixed(1) : Math.round(h.ms / 1000)) + ' s';
    sp.title = T.healthSpeed || '';
    b.append(h.s === 'moved' ? ' ' : '', sp);
  }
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
  // Check again only the sites with problems (also the ones turned off): are they back?
  const again = $('healthRecheck');
  again.textContent = '↻ ' + down;
  again.title = fill(T.healthRecheck || '{n}', { n: down });
  again.hidden = !!r || !down;
  $('healthCheck').disabled = !!r;
  // After a check: turn off, in one go, the sites that did not answer or moved elsewhere
  const btn = $('healthDisable');
  if (undoDisable) {
    btn.textContent = '↶ ' + fill(T.healthDisableUndo || '{n}', { n: undoDisable.length });
    btn.hidden = false;
  } else {
    const n = problemSites().length;
    btn.textContent = fill(T.healthDisable || '{n}', { n });
    btn.hidden = !!r || !n;
  }
  // One line: short date, and without "· N with problems" while the button already shows the count
  const date = new Date(healthInfo.checkedAt).toLocaleString(document.documentElement.lang, { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const last = fill(T.healthLast || '', { date, n: down });
  const text = r ? fill(T.healthChecking || '', { done: r.done, total: r.total })
    : healthInfo.checkedAt ? (btn.hidden ? last : last.split(' · ')[0]) : '';
  const st = $('healthStatus');
  st.textContent = text;
  st.title = r ? '' : healthInfo.checkedAt ? last : '';
  // Long button labels (some languages) leave little room: the date alone still fits
  if (!r && healthInfo.checkedAt && st.scrollWidth > st.clientWidth) st.textContent = date;
}
// Problem sites (down, or moved and not fixed) that are still turned on
const problemSites = () => allSites.filter((s) => s.health && (s.health.s === 'down' || s.health.s === 'moved')
  && !disabledSites.has(s.name) && !disabledGroups.has(s.group)).map((s) => s.name);
let undoDisable = null, undoTimer = null; // names just turned off, for a short "undo"
$('healthDisable').addEventListener('click', () => {
  clearTimeout(undoTimer);
  if (undoDisable) {
    for (const name of undoDisable) disabledSites.delete(name);
    undoDisable = null;
  } else {
    undoDisable = problemSites();
    for (const name of undoDisable) disabledSites.add(name);
    undoTimer = setTimeout(() => { undoDisable = null; renderHealth(); }, 10000);
  }
  saveToggles(); renderTree(); renderHealth();
});
$('healthCheck').addEventListener('click', () => { api.healthCheck(); healthInfo.running = { done: 0, total: allSites.length }; renderHealth(); });
$('healthRecheck').addEventListener('click', () => {
  const n = allSites.filter((s) => s.health && (s.health.s === 'down' || s.health.s === 'moved')).length;
  api.healthCheck({ problems: true });
  healthInfo.running = { done: 0, total: n, partial: true };
  renderHealth();
});
api.onHealth((p) => { healthInfo = { ...healthInfo, ...p }; if (!p.running) healthInfo.running = null; renderHealth(); });
api.healthInfo().then((p) => { healthInfo = p; renderHealth(); });
// Sites dropped from the list while the app runs stay in it, marked removed: not shown here
api.onSitesChanged(() => api.sites().then((list) => { allSites = list.filter((s) => !s.removed); renderTree(); renderHealth(); }));

// ==================== settings.js ====================
// Settings window.
// Talks to the main process only through window.api (see src/preload/index.js).

function applyI18n(p) {
  translatePage(p, 'settings');
  T = p.strings;
  renderTree();
  renderHealth();
  loadProfiles();
  loadLock();
  api.syncInfo().then(renderSync);
  renderCreditsLead();
  renderAccounts();
  renderMcp();
}

// ---------- Backup ----------
$('backupExport').addEventListener('click', () => api.backupExport().then((r) => {
  $('backupStatus').textContent = r.ok ? T.backupDone : '';
  if (r.ok) $('backupStatus').title = r.file;
}));
$('backupImport').addEventListener('click', () => api.backupImport());

// ---------- Sync folder ----------
let syncState = { folder: '', lastSyncedAt: 0, error: '' };
function renderSync(st = syncState) {
  syncState = st;
  const on = !!st.folder;
  $('syncNow').hidden = !on;
  $('syncOff').hidden = !on;
  $('syncChoose').textContent = on ? T.syncChange : T.syncChoose;
  let text = on ? fill(T.syncFolder, { folder: st.folder }) : T.syncNone;
  if (on && st.lastSyncedAt) text += ' · ' + fill(T.syncLast, { time: new Date(st.lastSyncedAt).toLocaleString() });
  if (on && st.error) text += ' · ' + T.syncFailed;
  $('syncStatus').textContent = text || '';
  $('syncStatus').title = st.error || '';
}
$('syncChoose').addEventListener('click', () => api.syncChoose().then(renderSync));
$('syncNow').addEventListener('click', () => api.syncNow().then(renderSync));
$('syncOff').addEventListener('click', () => api.syncOff().then(renderSync));

Promise.all([api.getSettings(), api.i18n(), api.sites()]).then(([{ settings, languages, analyticsAvailable }, p, list]) => {
  $('analyticsRow').hidden = !analyticsAvailable;
  $('analytics').checked = settings.analytics === true;
  allSites = list.filter((s) => !s.removed);
  disabledGroups = new Set(settings.disabledGroups);
  disabledSites = new Set(settings.disabledSites);
  languages.forEach((l) => {
    const o = document.createElement('option');
    o.value = l.code; o.textContent = l.name + ' (' + l.code + ')';
    $('language').appendChild(o);
  });
  $('language').value = settings.language;
  $('startup').value = settings.startup;
  $('theme').value = settings.theme || 'system';
  for (let n = 1; n <= 32; n++) $('searchConcurrency').add(new Option(String(n), String(n)));
  $('searchConcurrency').value = String(settings.searchConcurrency);
  $('adblock').checked = settings.adblock;
  $('saveHistory').checked = settings.saveHistory;
  $('autoNext').checked = settings.autoNext !== false;
  $('checkUpdates').checked = settings.checkUpdates !== false;
  $('autoSkipIntro').checked = settings.autoSkipIntro !== false;
  $('autoClosePopups').checked = settings.autoClosePopups !== false;
  $('legalProviders').checked = settings.legalProviders !== false;
  $('newEpisodeAlerts').checked = settings.newEpisodeAlerts !== false;
  $('sleepAction').value = settings.sleepAction || 'pause';
  $('tmdbKey').value = settings.tmdbKey || '';
  $('opensubtitlesKey').value = settings.opensubtitlesKey || '';
  for (const n of [15, 30, 60, 90, 120]) $('creditsLead').add(new Option('', String(n)));
  $('creditsLead').value = String(settings.creditsLead || 15);
  $('audioNormalize').checked = !!settings.audioNormalize;
  $('saveSearches').checked = settings.saveSearches !== false;
  $('dns').value = settings.dns || 'system';
  $('dnsUrl').value = settings.dnsUrl || '';
  $('dnsUrl').hidden = $('dns').value !== 'custom';
  $('proxy').value = settings.proxy || '';
  applyI18n(p);
});
api.onI18n(applyI18n);

// ---------- Playback: next episode countdown, volume levelling ----------
function renderCreditsLead() {
  for (const o of $('creditsLead').options) o.textContent = o.value === '15' ? T.creditsLeadEnd : fill(T.creditsLeadSec, { n: o.value });
}
$('creditsLead').addEventListener('change', (e) => api.setSetting('creditsLead', Number(e.target.value)));
$('audioNormalize').addEventListener('change', (e) => api.setSetting('audioNormalize', e.target.checked));
$('saveSearches').addEventListener('change', (e) => api.setSetting('saveSearches', e.target.checked));

// ---------- Network: secure DNS and proxy (checked by the main process) ----------
const showStatus = (id, ok, bad) => {
  $(id).textContent = ok ? '✓ ' + T.networkApplied : '⚠ ' + bad;
  $(id).classList.toggle('error', !ok);
};
async function saveDns() {
  const mode = $('dns').value;
  $('dnsUrl').hidden = mode !== 'custom';
  if (mode === 'custom') {
    const r = await api.setSettingChecked('dnsUrl', $('dnsUrl').value.trim());
    if (!r.ok || !r.value) { showStatus('dnsStatus', false, T.dnsInvalid); return; }
  }
  const r = await api.setSettingChecked('dns', mode);
  showStatus('dnsStatus', r.ok, T.dnsInvalid);
}
$('dns').addEventListener('change', () => { if ($('dns').value !== 'custom' || $('dnsUrl').value.trim()) saveDns(); else { $('dnsUrl').hidden = false; $('dnsUrl').focus(); } });
$('dnsUrl').addEventListener('change', saveDns);
$('proxy').addEventListener('change', async () => {
  const r = await api.setSettingChecked('proxy', $('proxy').value.trim());
  if (r.ok) $('proxy').value = r.value;
  showStatus('proxyStatus', r.ok, T.proxyInvalid);
});

// ---------- Anime list sync ----------
let animeInfo = {};
function renderAccounts() {
  for (const row of document.querySelectorAll('.account-row')) {
    const s = row.dataset.service, a = animeInfo[s] || {};
    const input = row.querySelector('.account-client');
    input.hidden = a.builtIn || a.connected;
    if (document.activeElement !== input) input.value = a.clientId || '';
    const btn = row.querySelector('.account-btn');
    btn.textContent = a.connected ? T.accountDisconnect : T.accountConnect;
    btn.disabled = !a.connected && !a.builtIn && !input.value.trim();
    const st = row.querySelector('.account-status');
    if (!st.classList.contains('error')) st.textContent = a.connected ? fill(T.accountConnected, { name: a.name }) : T.accountNotConnected;
    document.querySelector('.account-help[data-service="' + s + '"]').hidden = a.builtIn || a.connected;
  }
}
for (const row of document.querySelectorAll('.account-row')) {
  const s = row.dataset.service;
  const input = row.querySelector('.account-client');
  const st = row.querySelector('.account-status');
  input.addEventListener('input', () => { row.querySelector('.account-btn').disabled = !input.value.trim(); });
  input.addEventListener('change', () => api.setSetting(s + 'ClientId', input.value.trim()));
  row.querySelector('.account-btn').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    st.classList.remove('error');
    if ((animeInfo[s] || {}).connected) { animeInfo = await api.animeDisconnect(s); renderAccounts(); return; }
    if (input.value.trim()) await api.setSettingChecked(s + 'ClientId', input.value.trim());
    btn.disabled = true;
    const r = await api.animeConnect(s);
    if (r.ok) animeInfo = r.info;
    else if (r.error) { st.textContent = '⚠ ' + T.accountFailed; st.classList.add('error'); }
    renderAccounts();
  });
}
api.animeAccounts().then((info) => { animeInfo = info; renderAccounts(); });

// ---------- Remote control (MCP) ----------
let mcp = { enabled: false, port: 7884, running: false, error: '' };
function renderMcp(info = mcp) {
  mcp = info;
  $('mcpEnabled').checked = mcp.enabled;
  $('mcpOptions').hidden = !mcp.enabled;
  // HTTPS: the certificate Claude Code has to trust (NODE_EXTRA_CA_CERTS)
  $('mcpCertBox').hidden = !mcp.enabled || !mcp.certFile;
  $('mcpCertFile').textContent = mcp.certFile || '';
  $('mcpCertPrint').textContent = mcp.fingerprint || '';
  $('mcpCopy').disabled = !mcp.command;
  if (document.activeElement !== $('mcpPort')) $('mcpPort').value = mcp.port;
  const st = $('mcpStatus');
  st.classList.toggle('error', !!mcp.error);
  st.textContent = !mcp.enabled ? '' : mcp.running ? '✓ ' + fill(T.mcpRunning, { address: '127.0.0.1:' + mcp.port })
    : mcp.error === 'busy' ? '⚠ ' + fill(T.mcpPortBusy, { port: mcp.port }) : mcp.error ? '⚠ ' + T.accountFailed : '';
}
// The server starts or stops a moment after the setting changes
const refreshMcp = () => setTimeout(() => api.mcpInfo().then(renderMcp), 400);
$('mcpEnabled').addEventListener('change', (e) => { api.setSetting('mcpEnabled', e.target.checked); refreshMcp(); });
$('mcpPort').addEventListener('change', async () => {
  const r = await api.setSettingChecked('mcpPort', Number($('mcpPort').value));
  if (!r.ok) $('mcpPort').value = mcp.port;
  refreshMcp();
});
$('mcpCopy').addEventListener('click', async () => {
  await api.mcpCopy();
  $('mcpStatus').textContent = '✓ ' + T.mcpCopied;
  setTimeout(() => renderMcp(), 2000);
});
$('mcpToken').addEventListener('click', async () => renderMcp(await api.mcpTokenNew()));
api.mcpInfo().then(renderMcp);
// The server may have been turned on or off while this window stayed open (e.g. by a test or
// another window): refresh when it comes back to the front
window.addEventListener('focus', () => api.mcpInfo().then(renderMcp));

// ---------- Side navigation: jump to a card, highlight the card in view ----------
const navLinks = [...document.querySelectorAll('.settings-link')];
const setActive = (id) => navLinks.forEach((a) => a.classList.toggle('active', a.dataset.section === id));
navLinks.forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById(a.dataset.section).scrollIntoView({ block: 'start' });
  setActive(a.dataset.section);
}));
const scroller = document.querySelector('.settings-main');
const updateActive = () => {
  const top = scroller.getBoundingClientRect().top + 40;
  let current = navLinks[0].dataset.section;
  for (const a of navLinks) if (document.getElementById(a.dataset.section).getBoundingClientRect().top <= top) current = a.dataset.section;
  // Scrolled to the end: the last cards may never reach the top
  if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) current = navLinks[navLinks.length - 1].dataset.section;
  setActive(current);
};
scroller.addEventListener('scroll', updateActive, { passive: true });
setActive(navLinks[0].dataset.section);
$('language').addEventListener('change', (e) => api.setSetting('language', e.target.value));
$('theme').addEventListener('change', (e) => api.setSetting('theme', e.target.value));
$('startup').addEventListener('change', (e) => api.setSetting('startup', e.target.value));
$('searchConcurrency').addEventListener('change', (e) => api.setSetting('searchConcurrency', Number(e.target.value)));
$('sleepAction').addEventListener('change', (e) => api.setSetting('sleepAction', e.target.value));
$('autoSkipIntro').addEventListener('change', (e) => api.setSetting('autoSkipIntro', e.target.checked));
$('autoClosePopups').addEventListener('change', (e) => api.setSetting('autoClosePopups', e.target.checked));
for (const id of ['legalProviders', 'newEpisodeAlerts']) $(id).addEventListener('change', (e) => api.setSetting(id, e.target.checked));
$('autoNext').addEventListener('change', (e) => api.setSetting('autoNext', e.target.checked));
$('checkUpdates').addEventListener('change', (e) => api.setSetting('checkUpdates', e.target.checked));

// Manual new version check (same as About)
$('checkUpdate').addEventListener('click', async () => {
  const btn = $('checkUpdate');
  btn.disabled = true;
  $('openUpdate').hidden = true;
  $('updateNotes').hidden = true;
  $('updateStatus').textContent = T.updateChecking;
  const r = await api.checkUpdates();
  btn.disabled = false;
  if (r.status === 'available') {
    $('updateStatus').textContent = fill(T.updateFound, { version: r.latest });
    $('openUpdate').hidden = false;
    $('updateNotes').textContent = r.notes || '';
    $('updateNotes').hidden = !r.notes;
  } else {
    $('updateStatus').textContent = r.status === 'latest' ? T.updateLatest : T.updateFailed;
  }
});
$('openUpdate').addEventListener('click', () => api.openUpdate());
$('saveHistory').addEventListener('change', (e) => api.setSetting('saveHistory', e.target.checked));
$('tmdbKey').addEventListener('change', (e) => api.setSetting('tmdbKey', e.target.value));
$('opensubtitlesKey').addEventListener('change', (e) => api.setSetting('opensubtitlesKey', e.target.value));
$('analytics').addEventListener('change', (e) => api.setSetting('analytics', e.target.checked));
$('adblock').addEventListener('change', (e) => api.setSetting('adblock', e.target.checked));
wireDialogClose();
$('about').addEventListener('click', () => api.openAbout());
