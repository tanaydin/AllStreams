// Search page: year / type / genre filters and the TMDB matches row.
// Part of the search page; shares its globals (see state.js). Loaded before search.js.

// ---------- Filters: year range for everything, type and genre for TMDB matches ----------
const filters = { from: 0, to: 0, type: '', genre: '' };
let tmdb = { items: [], genres: {} }; // TMDB answer of the current search
const filtering = () => !!(filters.from || filters.to || filters.type || filters.genre);
const yearOk = (y) => !y || ((!filters.from || y >= filters.from) && (!filters.to || y <= filters.to));

function readYears() {
  const v = (id) => { const n = Number($(id).value); return n >= 1900 && n <= 2100 ? n : 0; };
  filters.from = v('yearFrom'); filters.to = v('yearTo');
}
function renderFilters() {
  $('filters').hidden = !run;
  $('tmdbFilters').hidden = !tmdb.items.length;
  $('tmdbFilters').querySelectorAll('[data-type]').forEach((b) => b.classList.toggle('on', b.dataset.type === filters.type));
  // Only the genres that occur in the matches
  const used = [...new Set(tmdb.items.flatMap((m) => m.genres || []))].filter((g) => tmdb.genres[g])
    .sort((a, b) => tmdb.genres[a].localeCompare(tmdb.genres[b]));
  const sel = $('genre');
  sel.length = 1;
  sel.options[0].textContent = T.anyGenre || '';
  for (const g of used) sel.add(new Option(tmdb.genres[g], String(g)));
  if (!used.includes(Number(filters.genre))) filters.genre = '';
  sel.value = filters.genre;
  sel.hidden = !used.length;
  $('clearFilters').hidden = !filtering();
}
function applyFilters() {
  renderFilters();
  renderTmdb();
  // Site cards: hide results with a year outside the range, then empty cards
  for (const cell of document.querySelectorAll('#favList .result-cell, #otherList .result-cell')) {
    cell.hidden = !yearOk(Number(cell.dataset.year));
  }
  for (const card of document.querySelectorAll('.site-card')) {
    card.hidden = !card.querySelector('.result-cell:not([hidden])');
  }
  if (viewMode === 'titles') renderTitles();
}
$('yearFrom').addEventListener('input', () => { readYears(); applyFilters(); });
$('yearTo').addEventListener('input', () => { readYears(); applyFilters(); });
$('genre').addEventListener('change', (e) => { filters.genre = e.target.value; applyFilters(); });
$('tmdbFilters').querySelectorAll('[data-type]').forEach((b) => b.addEventListener('click', () => { filters.type = b.dataset.type; applyFilters(); }));
$('clearFilters').addEventListener('click', () => {
  Object.assign(filters, { from: 0, to: 0, type: '', genre: '' });
  $('yearFrom').value = ''; $('yearTo').value = '';
  applyFilters();
});

// ---------- TMDB matches ----------
function renderTmdb() {
  const row = $('tmdbList');
  row.innerHTML = '';
  const items = tmdb.items.filter((m) => (!filters.type || m.type === filters.type)
    && (!filters.genre || (m.genres || []).includes(Number(filters.genre)))
    && yearOk(Number(m.year)));
  for (const m of items) {
    const sub = [m.year, m.type === 'tv' ? T.tvShow : T.movie, m.rating ? '★ ' + m.rating : ''].filter(Boolean).join(' · ');
    const card = makeCard({ title: m.title, img: m.poster, sub, tip: m.title + (m.original && m.original !== m.title ? ' (' + m.original + ')' : '') + '\n\n' + m.overview,
      onClick: () => openWhere(m) });
    row.appendChild(card);
  }
  $('tmdbSection').hidden = !items.length || !!where;
}
api.onTmdbResults((p) => {
  if (!run || p.id !== run.id) return;
  tmdb = { items: p.items || [], genres: p.genres || {} };
  applyFilters();
});
