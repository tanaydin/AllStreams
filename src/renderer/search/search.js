// Search page: search events and start-up. Loaded last (see index.html).

function reset() {
  $('favList').innerHTML = ''; $('otherList').innerHTML = '';
  $('favSection').hidden = true; $('otherSection').hidden = true;
  $('titleGrid').innerHTML = ''; $('titleSection').hidden = true;
  $('tmdbList').innerHTML = ''; $('tmdbSection').hidden = true;
  $('continueSection').hidden = true;
  tmdb = { items: [], genres: {} };
}

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('q').value.trim();
  if (q) api.searchStart(q);
});
$('stop').addEventListener('click', () => api.searchStop());
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (where) closeWhere(); else api.toggleSearch(false);
});

api.onSearchBegin((p) => {
  $('q').value = p.q;
  run = { id: p.id, q: p.q, total: p.total, done: 0, found: 0, favs: new Set(p.favorites), favOrder: p.favorites, results: [], ms: {} };
  run.key = (recent.find((r) => r.q === p.q) || {}).key;
  $('cachedNote').hidden = !p.cached;
  if (p.cached) $('cachedText').textContent = (T.cachedResults || '{time}').replace('{time}', new Date(p.at).toLocaleTimeString(document.documentElement.lang, { hour: '2-digit', minute: '2-digit' }));
  reset(); setRunning(true); renderProgress();
  $('empty').hidden = false; $('hint').hidden = true;
  // Keep the "where to watch" view only for the film it was opened for
  const film = whereNext && whereNext.title.toLowerCase() === p.q.toLowerCase() ? whereNext : null;
  whereNext = null;
  if (film) showWhere(film); else if (where) closeWhere();
  renderFilters();
});
api.onSearchResult((r) => {
  if (!run || r.id !== run.id) return;
  run.done++;
  if (r.status === 'ok' && r.ms) run.ms[r.site] = r.ms;
  if (r.items.length) {
    run.found++;
    addSiteCard(r.site, r.items);
    for (const it of r.items) run.results.push({ site: r.site, it });
    if (viewMode === 'titles') renderTitles();
  }
  renderProgress();
  renderWhere();
});
api.onSearchDone((d) => {
  if (run && (d.stopped || d.id === run.id)) { setRunning(false); renderWhere(); }
});
api.onFocusSearch(() => { $('q').focus(); $('q').select(); renderContinue(); });
api.onI18n(applyI18n);

Promise.all([api.sites(), api.i18n(), api.getSettings()]).then(([list, p, st]) => {
  sites = list;
  scope = new Set(st.settings.searchGroups || []);
  applyI18n(p);
  setView(st.settings.searchView || 'sites');
  api.searchRecent().then((list) => { recent = list; renderRecent(); });
  renderContinue();
  $('q').focus();
});
api.onSitesChanged(() => api.sites().then((list) => { sites = list; renderScope(); }));
