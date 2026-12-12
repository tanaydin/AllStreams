// About window.
// Talks to the main process only through window.api (see src/preload/index.js).

function applyI18n(p) {
  setDocumentLanguage(p);
  document.title = p.strings.about;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = p.strings[el.dataset.t]; });
}
Promise.all([api.aboutInfo(), api.i18n()]).then(([info, p]) => {
  $('name').textContent = info.name;
  $('version').textContent = info.version;
  $('sites').textContent = info.sites;
  $('electron').textContent = info.electron;
  $('chrome').textContent = info.chrome;
  $('node').textContent = info.node;
  applyI18n(p);
});
api.onI18n(applyI18n);

// New version check
let strings = {};
api.i18n().then((p) => { strings = p.strings; });
api.onI18n((p) => { strings = p.strings; });
const fill = (s, vars) => (s || '').replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
$('checkUpdate').addEventListener('click', async () => {
  const btn = $('checkUpdate');
  btn.disabled = true;
  $('openUpdate').hidden = true;
  $('updateNotes').hidden = true;
  $('updateStatus').textContent = strings.updateChecking;
  const r = await api.checkUpdates();
  btn.disabled = false;
  if (r.status === 'available') {
    $('updateStatus').textContent = fill(strings.updateFound, { version: r.latest });
    $('openUpdate').hidden = false;
    $('updateNotes').textContent = r.notes || '';
    $('updateNotes').hidden = !r.notes;
  } else {
    $('updateStatus').textContent = r.status === 'latest' ? strings.updateLatest : strings.updateFailed;
  }
});
$('openUpdate').addEventListener('click', () => api.openUpdate());
$('close').addEventListener('click', () => api.closeWindow());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') api.closeWindow(); });
