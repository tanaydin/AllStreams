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
      const card = makeCard({ title: g.title, img: g.img, sub, tip: g.title + '\n' + best.it.url, onClick: () => api.openResult(best.site, best.it.url) });
      const add = document.createElement('button');
      add.className = 'result-add'; add.textContent = '＋';
      add.title = T.saveForLater + ' / ' + T.addToPlaylist;
      add.addEventListener('click', (e) => { e.stopPropagation(); api.itemMenu({ ...best.it, site: sites[best.site].name }); });
      const chips = document.createElement('div');
      chips.className = 'title-sites';
      for (const e of g.entries) {
        const c = document.createElement('button');
        c.className = 'site-chip' + (run.favs.has(e.site) ? ' fav' : '');
        const q = qualityOf(e.it.title), ms = run.ms[e.site];
        c.textContent = (run.favs.has(e.site) ? '★ ' : '') + sites[e.site].name + (q ? ' · ' + q.label : '');
        if (ms) c.title = '⏱ ' + fmtMs(ms) + '\n';
        c.title = (c.title || '') + e.it.title + '\n' + e.it.url;
        c.addEventListener('click', () => api.openResult(e.site, e.it.url));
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
        position: it.position, duration: it.duration, tip: it.title + '\n' + it.url, onClick: () => api.openItem(it) }));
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
  name.title = sites[siteIdx].url;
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
    b.addEventListener('click', () => api.openResult(siteIdx, it.url));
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

  // Keep favorites in favorite order; other sites in arrival order
  if (fav) {
    card.dataset.order = run.favOrder.indexOf(siteIdx);
    const after = [...list.children].find((c) => Number(c.dataset.order) > Number(card.dataset.order));
    list.insertBefore(card, after || null);
  } else list.appendChild(card);
}
