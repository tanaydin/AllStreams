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
$('close').addEventListener('click', () => api.closeWindow());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') api.closeWindow(); });
