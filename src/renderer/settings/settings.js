// Settings window.
// Talks to the main process only through window.api (see src/preload/index.js).

const fill = (s, vars) => (s || '').replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

function applyI18n(p) {
  setDocumentLanguage(p);
  document.title = p.strings.settings;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = p.strings[el.dataset.t]; });
  document.querySelectorAll('[data-t-placeholder]').forEach((el) => { el.placeholder = p.strings[el.dataset.tPlaceholder]; });
  T = p.strings;
  renderTree();
  renderHealth();
  loadProfiles();
  loadLock();
  api.syncInfo().then(renderSync);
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
  allSites = list;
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
  for (let n = 1; n <= 12; n++) $('searchConcurrency').add(new Option(String(n), String(n)));
  $('searchConcurrency').value = String(settings.searchConcurrency);
  $('adblock').checked = settings.adblock;
  $('saveHistory').checked = settings.saveHistory;
  $('autoNext').checked = settings.autoNext !== false;
  $('checkUpdates').checked = settings.checkUpdates !== false;
  $('autoSkipIntro').checked = settings.autoSkipIntro !== false;
  $('sleepAction').value = settings.sleepAction || 'pause';
  $('tmdbKey').value = settings.tmdbKey || '';
  $('opensubtitlesKey').value = settings.opensubtitlesKey || '';
  applyI18n(p);
});
api.onI18n(applyI18n);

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
$('close').addEventListener('click', () => api.closeWindow());
$('about').addEventListener('click', () => api.openAbout());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') api.closeWindow(); });
