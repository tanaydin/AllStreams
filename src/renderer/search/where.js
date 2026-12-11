// Search page: "where to watch" view for one film.
// Part of the search page; shares its globals (see state.js). Loaded before search.js.

// ---------- Where to watch: which sites have one film ----------
let where = null;        // TMDB item shown in the "where to watch" view
let whereNext = null;    // film to show once its search begins
function openWhere(m) {
  if (run && run.q.toLowerCase() === m.title.toLowerCase()) { showWhere(m); return; }
  whereNext = m;
  $('q').value = m.title;
  api.searchStart(m.title);
}
function showWhere(m) {
  where = m;
  document.body.classList.add('where-mode');
  $('whereTitle').textContent = m.title + (m.year ? ' (' + m.year + ')' : '');
  $('whereMeta').textContent = [m.original && m.original !== m.title ? m.original : '', m.type === 'tv' ? T.tvShow : T.movie,
    m.rating ? '★ ' + m.rating : '', (m.genres || []).map((g) => tmdb.genres[g]).filter(Boolean).join(', ')].filter(Boolean).join(' · ');
  $('whereOverview').textContent = m.overview || '';
  $('wherePoster').hidden = !m.poster;
  if (m.poster) $('wherePoster').src = m.poster;
  $('whereSection').hidden = false;
  $('tmdbSection').hidden = true;
  renderWhere();
}
function closeWhere() {
  where = null;
  document.body.classList.remove('where-mode');
  $('whereSection').hidden = true;
  renderTmdb();
  setView(viewMode);
}
$('whereBack').addEventListener('click', closeWhere);
// Opened from the discover screen: show this film's view when its search begins
api.onWhereFilm((film) => { whereNext = film; });

function renderWhere() {
  if (!where || !run) return;
  const favRank = (s) => { const r = run.favOrder.indexOf(s); return r < 0 ? 1e6 : r; };
  // Best match per site; exact matches first, then other years and sequels
  const bySite = new Map();
  for (const { site, it } of run.results) {
    const score = filmMatch(it.title, where);
    if (score && (!bySite.has(site) || score > bySite.get(site).score)) bySite.set(site, { it, score });
  }
  const qRank = (it) => { const q = qualityOf(it.title); return q ? q.rank : 1; }; // unknown: between SD and CAM
  const speed = (s) => run.ms[s] || 1e9;
  const hits = [...bySite.entries()].sort((a, b) => b[1].score - a[1].score
    || (run.favs.has(b[0]) - run.favs.has(a[0])) || favRank(a[0]) - favRank(b[0])
    || qRank(b[1].it) - qRank(a[1].it) || speed(a[0]) - speed(b[0]));
  const list = $('whereList');
  list.innerHTML = '';
  for (const [site, { it, score }] of hits) {
    const fav = run.favs.has(site);
    const b = document.createElement('button');
    b.className = 'where-row' + (fav ? ' fav' : '');
    b.title = it.url;
    const name = document.createElement('span');
    name.className = 'where-site';
    name.textContent = (fav ? '★ ' : '') + sites[site].name;
    const title = document.createElement('span');
    title.className = 'where-result';
    title.textContent = it.title;
    const go = document.createElement('span');
    go.className = 'where-go';
    go.textContent = '▶';
    b.append(name, title);
    const wq = qualityBadge(it.title, 'where-quality');
    if (wq) b.append(wq);
    const ws = speedTag(site);
    if (ws) b.append(ws);
    if (score < 3) {
      const tag = document.createElement('span');
      tag.className = 'where-tag';
      tag.textContent = score === 2 ? T.whereOtherYear : T.whereRelated;
      b.append(tag);
    }
    b.append(go);
    b.addEventListener('click', () => api.openResult(site, it.url));
    list.appendChild(b);
  }
  const running = run.done < run.total;
  $('whereStatus').textContent = (hits.length ? (T.whereFound || '{n}').replace('{n}', hits.length) : T.whereNone || '')
    + (running ? ' · ' + (T.whereSearching || '{done}/{total}').replace('{done}', run.done).replace('{total}', run.total) : '');
}
