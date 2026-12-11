// Search screen state shared by its scripts (state.js, scope.js, results.js, filters.js, where.js,
// search.js). They are plain scripts sharing the page's global scope; load order is set in
// index.html. Talks to the main process only through window.api (see src/preload/index.js).

let T = {}, sites = [], run = null; // run: { id, total, done, found, favs:Set, results: [{ site, it }] }
let viewMode = 'sites';             // 'sites' (one card per site) or 'titles' (merged by title)

function applyI18n(p) {
  T = p.strings;
  setDocumentLanguage(p);
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T[el.dataset.t]; });
  document.querySelectorAll('[data-t-placeholder]').forEach((el) => { el.placeholder = T[el.dataset.tPlaceholder]; });
  renderProgress();
  renderScope();
  renderRecent();
  if (run) { renderFilters(); renderTmdb(); renderWhere(); }
}

function renderProgress() {
  if (!run) { $('progress').textContent = ''; $('bar').style.width = '0'; return; }
  $('progress').textContent = (T.searchProgress || '')
    .replace('{done}', run.done).replace('{total}', run.total).replace('{found}', run.found);
  $('bar').style.width = (run.total ? (100 * run.done / run.total) : 0) + '%';
}
