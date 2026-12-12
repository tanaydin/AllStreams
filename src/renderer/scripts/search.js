// ==================== state.js ====================
// Search screen state shared by its scripts (state.js, scope.js, results.js, filters.js, where.js,
// search.js). They are plain scripts sharing the page's global scope; load order is set in
// index.html. Talks to the main process only through window.api (see src/preload/index.js).

let T = {}, sites = [], run = null; // run: { id, total, done, found, favs:Set, results: [{ site, it }] }
let viewMode = 'sites';             // 'sites' (one card per site) or 'titles' (merged by title)

function applyI18n(p) {
  T = p.strings;
  translatePage(p);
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

// ==================== scope.js ====================
// Search page: recent searches and the groups to search in.
// Part of the search page; shares its globals (see state.js). Loaded before search.js.

// ---------- Recent searches (also kept after a restart with "Remember searches") ----------
let recent = [];
// When a search ran: the time today, the date and time on another day
const whenText = (at) => {
  const d = new Date(at), lang = document.documentElement.lang;
  return d.toDateString() === new Date().toDateString()
    ? d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleString(lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
};
function renderRecent() {
  const box = $('recentChips');
  box.innerHTML = '';
  for (const r of recent) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (run && run.q && run.q.toLowerCase() === r.q.toLowerCase() && r.key === run.key ? ' on' : '');
    b.classList.add('recent-chip');
    const label = document.createElement('span');
    label.textContent = r.q + (r.done ? ' · ' + r.found : ' …');
    // × deletes the search (right / middle click still do too)
    const del = document.createElement('span');
    del.className = 'chip-del';
    del.setAttribute('role', 'button');
    del.textContent = '×';
    del.title = T.remove || '';
    del.addEventListener('click', (e) => { e.stopPropagation(); api.searchForget(r.key); });
    b.append(label, del);
    b.title = whenText(r.at) + ' · ' + (T.searchProgress || '')
      .replace('{done}', r.total).replace('{total}', r.total).replace('{found}', r.found);
    b.addEventListener('click', () => api.searchRestore(r.key));
    b.addEventListener('auxclick', (e) => { if (e.button === 1) api.searchForget(r.key); });
    b.addEventListener('contextmenu', (e) => { e.preventDefault(); api.searchForget(r.key); });
    box.appendChild(b);
  }
  $('recentRow').hidden = !recent.length;
}
api.onSearchRecent((list) => { recent = list; if (run) run.key = (recent.find((r) => r.q === run.q) || {}).key; renderRecent(); });
$('clearRecent').addEventListener('click', () => api.searchForget());
$('refresh').addEventListener('click', () => { if (run) api.searchStart(run.q, { fresh: true }); });

// ---------- Which groups to search ----------
let scope = new Set(); // empty = all groups
function renderScope() {
  const box = $('groupChips');
  if (!sites.length) return;
  box.innerHTML = '';
  const groups = [...new Set(sites.filter((s) => s.enabled).map((s) => s.group))];
  for (const g of groups) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (scope.has(g) ? ' on' : '');
    b.textContent = T['group_' + g] || g;
    b.setAttribute('aria-pressed', scope.has(g));
    b.addEventListener('click', () => {
      scope.has(g) ? scope.delete(g) : scope.add(g);
      if (scope.size === groups.length) scope.clear(); // all selected = all
      api.setSetting('searchGroups', [...scope]);
      renderScope();
    });
    box.appendChild(b);
  }
  $('allGroups').classList.toggle('on', scope.size === 0);
  $('allGroups').setAttribute('aria-pressed', scope.size === 0);
}
$('allGroups').addEventListener('click', () => { scope.clear(); api.setSetting('searchGroups', []); renderScope(); });

function setRunning(on) {
  $('stop').hidden = !on;
  document.body.classList.toggle('running', on);
}

// ==================== results.js ====================
// Search page: result views (by site / by title), site comparison and continue watching.
// Part of the search page; shares its globals (see state.js). Loaded before search.js.

// ---------- View: one card per site, or results merged by title ----------
function setView(mode) {
  viewMode = mode;
  $('viewSites').classList.toggle('on', mode === 'sites');
  $('viewTitles').classList.toggle('on', mode === 'titles');
  const titles = mode === 'titles';
  $('titleSection').hidden = !!where || !titles || !run || !run.found;
  $('favSection').hidden = !!where || titles || !$('favList').children.length;
  $('otherSection').hidden = !!where || titles || !$('otherList').children.length;
  if (titles) renderTitles();
}
$('viewSites').addEventListener('click', () => { setView('sites'); api.setSetting('searchView', 'sites'); });
$('viewTitles').addEventListener('click', () => { setView('titles'); api.setSetting('searchView', 'titles'); });

let titlesQueued = false;
function renderTitles() {
  if (titlesQueued) return;
  titlesQueued = true;
  requestAnimationFrame(() => {
    titlesQueued = false;
    if (!run || viewMode !== 'titles') return;
    const groups = new Map();
    run.results.forEach(({ site, it }, n) => {
      if (!yearOk(yearOf(it.title))) return;
      const k = titleKey(it.title) || it.url;
      if (!groups.has(k)) groups.set(k, { title: it.title, img: '', entries: [], first: n });
      const g = groups.get(k);
      if (!g.img && it.img) g.img = it.img;
      if (!g.entries.some((e) => e.site === site)) g.entries.push({ site, it });
    });
    const favRank = (e) => { const r = run.favOrder.indexOf(e.site); return r < 0 ? 1e6 : r; };
    const list = [...groups.values()];
    list.forEach((g) => g.entries.sort((a, b) => favRank(a) - favRank(b)));
    // Most sites first, then favorites, then arrival order
    list.sort((a, b) => b.entries.length - a.entries.length || favRank(a.entries[0]) - favRank(b.entries[0]) || a.first - b.first);
    const grid = $('titleGrid');
    grid.innerHTML = '';
    for (const g of list) {
      const best = g.entries[0];
      const cell = document.createElement('div');
      cell.className = 'result-cell';
      const sub = g.entries.length > 1 ? (T.onSites || '{n}').replace('{n}', g.entries.length) : sites[best.site].name;
      const card = makeCard({ title: g.title, img: g.img, sub, tip: g.title + '\n' + best.it.url, onClick: (o) => api.openResult(best.site, best.it.url, o) });
      const add = document.createElement('button');
      add.className = 'result-add'; add.textContent = '＋';
      add.title = T.saveForLater + ' / ' + T.addToPlaylist;
      add.addEventListener('click', (e) => { e.stopPropagation(); api.itemMenu({ ...best.it, site: sites[best.site].name }); });
      const chips = document.createElement('div');
      chips.className = 'title-sites';
      for (const e of g.entries) {
        const c = document.createElement('button');
        c.className = 'site-chip' + (run.favs.has(e.site) ? ' fav' : '');
        const q = qualityOf(e.it.title);
        c.textContent = (run.favs.has(e.site) ? '★ ' : '') + sites[e.site].name + (q ? ' · ' + q.label : '');
        // How fast the site answered, next to its name (as in the site cards)
        const sp = speedTag(e.site);
        if (sp) c.append(' ', sp);
        c.title = e.it.title + '\n' + e.it.url;
        onOpen(c, (o) => api.openResult(e.site, e.it.url, o));
        chips.appendChild(c);
      }
      cell.append(card, add, chips);
      grid.appendChild(cell);
    }
    $('titleSection').hidden = !list.length || !!where;
  });
}

// ---------- Site comparison: response time and video quality ----------
const fmtMs = (ms) => (ms >= 10000 ? Math.round(ms / 1000) : (ms / 1000).toFixed(1)) + ' s';
const speedClass = (ms) => (ms < 4000 ? 'fast' : ms < 10000 ? 'mid' : 'slow');
function qualityBadge(title, cls) {
  const q = qualityOf(title);
  if (!q) return null;
  const b = document.createElement('span');
  b.className = cls + ' q-' + q.label.toLowerCase();
  b.textContent = q.label;
  return b;
}
function speedTag(site) {
  const ms = run && run.ms[site];
  if (!ms) return null;
  const s = document.createElement('span');
  s.className = 'speed-tag ' + speedClass(ms);
  s.textContent = '⏱ ' + fmtMs(ms);
  s.title = T.responseTime || '';
  return s;
}

// ---------- Continue watching (shown while no search has been run) ----------
function renderContinue() {
  if (run) { $('continueSection').hidden = true; return; }
  api.libraryGet().then((d) => {
    const items = inProgress(d.history).slice(0, 20);
    const row = $('continueList');
    row.innerHTML = '';
    for (const it of items) {
      row.appendChild(makeCard({ title: it.title || it.url, img: it.img, sub: it.site + ' · ' + fmtTime(it.position) + ' / ' + fmtTime(it.duration),
        position: it.position, duration: it.duration, tip: it.title + '\n' + it.url, onClick: (o) => api.openItem(it, undefined, o) }));
    }
    $('continueSection').hidden = run || !items.length;
  });
}

// One card per site with results; appended as soon as that site answers
function addSiteCard(siteIdx, items) {
  const fav = run.favs.has(siteIdx);
  const list = fav ? $('favList') : $('otherList');
  (fav ? $('favSection') : $('otherSection')).hidden = viewMode === 'titles' || !!where;
  $('empty').hidden = true;

  const card = document.createElement('article');
  card.className = 'site-card';
  const head = document.createElement('div');
  head.className = 'site-card-head';
  const name = document.createElement('button');
  name.className = 'site-name';
  name.textContent = (fav ? '★ ' : '') + sites[siteIdx].name;
  name.title = sites[siteIdx].url + (reliabilityText(siteIdx) ? '\n' + reliabilityText(siteIdx) : '');
  name.addEventListener('click', () => api.openSite(siteIdx));
  const group = document.createElement('span');
  group.className = 'site-group';
  group.textContent = (T['group_' + sites[siteIdx].group] || sites[siteIdx].group) + ' · ' + items.length;
  head.append(name, group);
  const sp = speedTag(siteIdx);
  if (sp) head.append(sp);

  const grid = document.createElement('div');
  grid.className = 'result-grid';
  for (const it of items) {
    const b = document.createElement('button');
    b.className = 'result';
    b.title = it.title + '\n' + it.url;
    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    if (it.img) {
      const img = document.createElement('img');
      img.src = it.img; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; img.alt = '';
      img.addEventListener('error', () => img.remove());
      thumb.appendChild(img);
    }
    const qb = qualityBadge(it.title, 'quality-badge');
    if (qb) thumb.appendChild(qb);
    const title = document.createElement('span');
    title.className = 'result-title';
    title.textContent = it.title;
    b.append(thumb, title);
    onOpen(b, (o) => api.openResult(siteIdx, it.url, o));
    const add = document.createElement('button');
    add.className = 'result-add';
    add.textContent = '＋';
    add.title = T.saveForLater + ' / ' + T.addToPlaylist;
    add.addEventListener('click', (e) => {
      e.stopPropagation();
      api.itemMenu({ title: it.title, url: it.url, img: it.img, site: sites[siteIdx].name });
    });
    const cell = document.createElement('div');
    cell.className = 'result-cell';
    cell.dataset.year = yearOf(it.title) || '';
    cell.hidden = !yearOk(yearOf(it.title));
    cell.append(b, add);
    grid.appendChild(cell);
  }
  card.append(head, grid);
  card.hidden = !grid.querySelector('.result-cell:not([hidden])');

  // Keep favorites in favorite order; other sites by how well they work on this computer
  card.dataset.order = fav ? run.favOrder.indexOf(siteIdx) : -reliabilityOf(siteIdx);
  const after = [...list.children].find((c) => Number(c.dataset.order) > Number(card.dataset.order));
  list.insertBefore(card, after || null);
}

// 0..1 from earlier searches (unknown sites in the middle)
const reliabilityOf = (site) => { const r = run && run.reliability && run.reliability[site]; return r ? r.score : 0.6; };
// "Works 92% of the time · 3.1 s on average · 14 searches"
function reliabilityText(site) {
  const r = run && run.reliability && run.reliability[site];
  return r ? fill(T.siteReliability || '{ok}% · {ms} · {n}', { ok: r.ok, ms: fmtMs(r.ms), n: r.n }) : '';
}

// ==================== filters.js ====================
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

// ==================== where.js ====================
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
  renderLegal(m);
  $('tmdbSection').hidden = true;
  renderWhere();
}
function closeWhere() {
  where = null;
  $('whereLegal').hidden = true;
  document.body.classList.remove('where-mode');
  $('whereSection').hidden = true;
  renderTmdb();
  setView(viewMode);
}
$('whereBack').addEventListener('click', closeWhere);

// Official services for the film in the user's country (TMDB / JustWatch); hidden when none
let legalLink = '';
function renderLegal(m) {
  $('whereLegal').hidden = true;
  if (!m.id) return;
  api.tmdbProviders(m.type, m.id).then((p) => {
    if (!p || where !== m) return;
    const rows = $('whereLegalRows');
    rows.innerHTML = '';
    for (const kind of ['flatrate', 'free', 'ads', 'rent', 'buy']) {
      if (!p[kind].length) continue;
      const row = document.createElement('div');
      row.className = 'where-legal-row';
      const label = document.createElement('span');
      label.className = 'desc';
      label.textContent = T['legal_' + kind] || kind;
      // One line per kind: logos only (name on hover), scrolling sideways if they still do not fit
      const list = document.createElement('span');
      list.className = 'provider-list';
      row.append(label, list);
      for (const x of p[kind]) {
        // TMDB gives one link per title and country (its "where to watch" page, which links to
        // each service); every service opens it
        const chip = document.createElement(p.link ? 'button' : 'span');
        chip.className = 'provider';
        chip.title = p.link ? fill(T.legalProviderOpen || '{name}', { name: x.name }) : x.name;
        if (p.link) { chip.type = 'button'; chip.addEventListener('click', () => api.openTmdbLink(p.link)); }
        if (x.logo) {
          chip.classList.add('logo-only');
          const img = document.createElement('img');
          img.src = x.logo; img.alt = x.name; img.referrerPolicy = 'no-referrer';
          // No logo after all: show the name instead
          img.addEventListener('error', () => { img.remove(); chip.classList.remove('logo-only'); chip.append(x.name); });
          chip.appendChild(img);
        } else chip.append(x.name);
        list.appendChild(chip);
      }
      rows.appendChild(row);
    }
    $('whereLegalTitle').textContent = fill(T.legalProvidersIn || '{country}', { country: countryName(p.country) });
    legalLink = p.link;
    $('whereLegalMore').hidden = !p.link;
    $('whereLegal').hidden = false;
  });
}
const countryName = (cc) => { try { return new Intl.DisplayNames([document.documentElement.lang], { type: 'region' }).of(cc); } catch { return cc; } };
$('whereLegalMore').addEventListener('click', () => { if (legalLink) api.openTmdbLink(legalLink); });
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
    || qRank(b[1].it) - qRank(a[1].it) || reliabilityOf(b[0]) - reliabilityOf(a[0]) || speed(a[0]) - speed(b[0]));
  const list = $('whereList');
  list.innerHTML = '';
  for (const [site, { it, score }] of hits) {
    const fav = run.favs.has(site);
    const b = document.createElement('button');
    b.className = 'where-row' + (fav ? ' fav' : '');
    b.title = it.url + (reliabilityText(site) ? '\n' + reliabilityText(site) : '');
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
    onOpen(b, (o) => api.openResult(site, it.url, o));
    list.appendChild(b);
  }
  const running = run.done < run.total;
  $('whereStatus').textContent = (hits.length ? (T.whereFound || '{n}').replace('{n}', hits.length) : T.whereNone || '')
    + (running ? ' · ' + (T.whereSearching || '{done}/{total}').replace('{done}', run.done).replace('{total}', run.total) : '');
}

// ==================== search.js ====================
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
  run = { id: p.id, q: p.q, total: p.total, done: 0, found: 0, favs: new Set(p.favorites), favOrder: p.favorites, results: [], ms: {}, reliability: p.reliability || {} };
  run.key = (recent.find((r) => r.q === p.q) || {}).key;
  $('cachedNote').hidden = !p.cached;
  if (p.cached) $('cachedText').textContent = (T.cachedResults || '{time}').replace('{time}', whenText(p.at));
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
api.onFocusSearch(() => { $('q').focus(); $('q').select(); offerNowPlaying($('q')); renderContinue(); });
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
