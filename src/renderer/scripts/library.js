// ==================== series.js ====================
// Library → Series: the series being watched, with the last episode and the next one.
// Uses T, data and $ from library.js / util.js.

function renderSeries() {
  const box = $('series');
  box.innerHTML = '';
  const list = data.series || [];
  for (const s of list) {
    const card = document.createElement('article');
    card.className = 'series-card';
    const thumb = document.createElement('div');
    thumb.className = 'series-thumb';
    if (s.img) {
      const img = document.createElement('img');
      img.src = s.img; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; img.alt = '';
      img.addEventListener('error', () => img.remove());
      thumb.appendChild(img);
    }
    const body = document.createElement('div');
    body.className = 'series-body';
    const name = document.createElement('h3');
    name.className = 'series-name';
    name.textContent = s.name;
    const at = document.createElement('div');
    at.className = 'series-at';
    const done = s.watched.includes(s.season + 'x' + s.episode);
    at.textContent = (T.seriesAt || 'S{s} E{e}').replace('{s}', s.season).replace('{e}', s.episode)
      + (done ? ' ✓' : '') + ' · ' + s.site;
    const meta = document.createElement('div');
    meta.className = 'desc';
    meta.textContent = (T.seriesWatched || '{n}').replace('{n}', s.watched.length)
      + ' · ' + new Date(s.updatedAt).toLocaleDateString(document.documentElement.lang);
    const actions = document.createElement('div');
    actions.className = 'series-actions';
    const btn = (label, cls, fn, tip) => {
      const b = document.createElement('button');
      b.className = cls; b.textContent = label; if (tip) b.title = tip;
      if (fn.length) onOpen(b, fn); else b.addEventListener('click', fn);
      actions.appendChild(b);
      return b;
    };
    // After the episode was finished, "next episode" is the main action
    btn('▶ ' + T.seriesContinue, done ? 'btn-secondary' : 'btn-primary', (o) => api.openItem({ url: s.url, site: s.site, title: s.title }, undefined, o), s.url);
    if (s.nextUrl) btn('⏭ ' + T.seriesNext, done ? 'btn-primary' : 'btn-secondary', (o) => api.openItem({ url: s.nextUrl, site: s.site, title: s.name }, undefined, o), s.nextUrl);
    btn('✕', 'btn-secondary series-remove', () => api.libraryAction('removeSeries', { key: s.key }), T.remove);
    if (s.newEpisode) {
      const tag = document.createElement('span');
      tag.className = 'series-new';
      tag.textContent = fill(T.newEpisodeTag || 'S{s} E{e}', { s: s.newEpisode.season, e: s.newEpisode.episode });
      // air is a date without a time ("2026-12-10"): shown as that day in every time zone
      if (s.newEpisode.air) tag.title = new Date(s.newEpisode.air + 'T00:00:00Z').toLocaleDateString(document.documentElement.lang, { timeZone: 'UTC' });
      name.append(' ', tag);
    }
    body.append(name, at, meta, actions);
    card.append(thumb, body);
    box.appendChild(card);
  }
  $('empty').textContent = list.length ? '' : T.seriesEmpty;
  $('empty').hidden = list.length > 0;
}

// ==================== calendar.js ====================
// Library → Calendar: episodes of the followed series that aired in the last week and those
// scheduled for the next two months (TMDB, filled by the new-episode check), grouped by day.
// Uses T, data, $ and fill from library.js / util.js.

// air is a date without a time ("2026-12-10"): shown as that day in every time zone
const calendarDay = (air) => {
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  if (air === today) return T.calendarToday;
  if (air === tomorrow) return T.calendarTomorrow;
  return new Date(air + 'T00:00:00Z').toLocaleDateString(document.documentElement.lang, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
};

function renderCalendar() {
  const cal = data.calendar || { state: 'ok', items: [] };
  const days = $('calendarDays');
  days.innerHTML = '';
  $('calendarKey').hidden = cal.state === 'ok';
  $('calendarKeyText').textContent = cal.state === 'noKey' ? T.calendarNeedKey : T.calendarOff;
  if (cal.state !== 'ok') return;
  let group = null, last = '';
  for (const c of cal.items) {
    if (c.air !== last) {
      last = c.air;
      group = document.createElement('div');
      group.className = 'calendar-day';
      const h = document.createElement('h3');
      h.textContent = calendarDay(c.air);
      group.appendChild(h);
      days.appendChild(group);
    }
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'calendar-item' + (c.aired ? ' aired' : '');
    const thumb = document.createElement('span');
    thumb.className = 'calendar-thumb';
    if (c.img) {
      const img = document.createElement('img');
      img.src = c.img; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; img.alt = '';
      img.addEventListener('error', () => img.remove());
      thumb.appendChild(img);
    }
    const body = document.createElement('span');
    body.className = 'calendar-body';
    const name = document.createElement('strong');
    name.textContent = c.name;
    if (c.isNew) {
      const tag = document.createElement('span');
      tag.className = 'series-new';
      tag.textContent = fill(T.newEpisodeTag || 'S{s} E{e}', { s: c.season, e: c.episode });
      name.append(' ', tag);
    }
    const ep = document.createElement('span');
    ep.className = 'series-at';
    ep.textContent = fill(T.seriesAt || 'S{s} E{e}', { s: c.season, e: c.episode }) + (c.title ? ' · ' + c.title : '');
    const site = document.createElement('span');
    site.className = 'desc';
    site.textContent = c.site;
    body.append(name, ep, site);
    row.append(thumb, body);
    // An aired episode opens where the user goes on (the guessed next episode, else the last one)
    const url = c.aired ? (c.isNew && c.nextUrl) || c.url : '';
    if (url) {
      row.title = url;
      onOpen(row, (o) => api.openItem({ url, site: c.site, title: c.name }, undefined, o));
    } else row.disabled = true;
    group.appendChild(row);
  }
  $('empty').textContent = cal.items.length ? '' : T.calendarEmpty;
  $('empty').hidden = cal.items.length > 0;
}

$('calendarOpenSettings').addEventListener('click', () => api.openSettings());

// ==================== discover.js ====================
// Library → Discover: TMDB lists (trending, popular, new, top rated) by type and genre, and
// "For you" recommendations built from the watch history. A card opens "where to watch".
// Uses T, $ and makeCard from library.js / util.js.

const discover = { list: 'forYou', kind: 'movie', genre: '', genres: null, token: 0 };
const DISCOVER_TABS = [['forYou', 'discoverForYou'], ['trending', 'discoverTrending'], ['popular', 'discoverPopular'], ['new', 'discoverNew'], ['top', 'discoverTop']];

function renderDiscoverControls() {
  const tabs = $('discoverTabs');
  tabs.innerHTML = '';
  for (const [id, key] of DISCOVER_TABS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (discover.list === id ? ' on' : '');
    b.textContent = (id === 'forYou' ? '✨ ' : '') + T[key];
    b.addEventListener('click', () => { discover.list = id; loadDiscover(); });
    tabs.appendChild(b);
  }
  const forYou = discover.list === 'forYou';
  $('discoverKind').hidden = forYou;
  $('discoverKind').querySelectorAll('[data-kind]').forEach((b) => b.classList.toggle('on', b.dataset.kind === discover.kind));
  const sel = $('discoverGenre');
  sel.hidden = forYou || !discover.genres;
  if (discover.genres) {
    const names = discover.genres[discover.kind] || {};
    sel.length = 1;
    sel.options[0].textContent = T.anyGenre;
    Object.entries(names).sort((a, b) => a[1].localeCompare(b[1])).forEach(([id, n]) => sel.add(new Option(n, id)));
    if (!names[discover.genre]) discover.genre = '';
    sel.value = discover.genre;
  }
}

async function loadDiscover() {
  renderDiscoverControls();
  const token = ++discover.token;
  const grid = $('discoverGrid');
  grid.innerHTML = '';
  $('discoverStatus').textContent = T.loading || '…';
  $('discoverStatus').hidden = false;
  $('discoverKey').hidden = true;
  if (!discover.genres) api.discoverGenres().then((g) => { discover.genres = g; if (token === discover.token) renderDiscoverControls(); });
  const r = await api.discoverList({ list: discover.list, kind: discover.kind, genre: discover.genre });
  if (token !== discover.token) return; // a newer request replaced this one
  if (r.needKey) { $('discoverStatus').hidden = true; $('discoverKey').hidden = false; return; }
  if (r.error) { $('discoverStatus').textContent = 'TMDB: ' + r.error; return; }
  $('discoverStatus').hidden = !!r.items.length;
  $('discoverStatus').textContent = discover.list === 'forYou' ? T.discoverForYouEmpty : T.searchNoResults;
  $('discoverSeeds').hidden = !(discover.list === 'forYou' && r.seeds && r.seeds.length);
  if (r.seeds) $('discoverSeeds').textContent = (T.discoverBecause || '{t}').replace('{t}', r.seeds.slice(0, 5).join(', '));
  for (const m of r.items) {
    const sub = [m.year, m.type === 'tv' ? T.tvShow : T.movie, m.rating ? '★ ' + m.rating : ''].filter(Boolean).join(' · ');
    const card = makeCard({ title: m.title, img: m.poster, sub, tip: m.title + (m.overview ? '\n\n' + m.overview : ''), onClick: () => api.discoverOpen(m) });
    const cell = document.createElement('div');
    cell.className = 'result-cell';
    cell.appendChild(card);
    grid.appendChild(cell);
  }
}

$('discoverKind').querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => {
  discover.kind = b.dataset.kind; discover.genre = ''; loadDiscover();
}));
$('discoverGenre').addEventListener('change', (e) => { discover.genre = e.target.value; loadDiscover(); });
$('discoverOpenSettings').addEventListener('click', () => api.openSettings());

// ==================== stats.js ====================
// Library → Statistics: watch time, finished videos, streak, last 7 days, top sites.
// Part of this page; plain script sharing the page globals. Loaded before library.js.

// ---------- Statistics view ----------
const hm = (sec) => {
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  return h ? (T.hoursMinutes || '{h} h {m} min').replace('{h}', h).replace('{m}', m) : (T.minutes || '{m} min').replace('{m}', m);
};
function renderStats() {
  api.statsGet().then((s) => {
    const box = $('stats');
    box.innerHTML = '';
    const tile = (value, label) => {
      const d = document.createElement('div'); d.className = 'stat-tile';
      const v = document.createElement('div'); v.className = 'stat-value'; v.textContent = value;
      const l = document.createElement('div'); l.className = 'stat-label'; l.textContent = label;
      d.append(v, l); return d;
    };
    const tiles = document.createElement('div'); tiles.className = 'stat-tiles';
    tiles.append(tile(hm(s.weekTotal), T.statsWeek), tile(hm(s.total), T.statsTotal),
      tile(String(s.finished), T.statsFinished), tile(String(s.streak), T.statsStreak));
    box.appendChild(tiles);

    // Last 7 days as bars
    const h2 = (key) => { const h = document.createElement('h2'); h.className = 'section-title'; h.textContent = T[key]; return h; };
    box.appendChild(h2('statsLast7'));
    const chart = document.createElement('div'); chart.className = 'stat-chart';
    const max = Math.max(60, ...s.week.map((d) => d.sec));
    for (const d of s.week) {
      const col = document.createElement('div'); col.className = 'stat-col';
      col.title = d.date + ' · ' + hm(d.sec);
      const bar = document.createElement('div'); bar.className = 'stat-bar'; bar.style.height = (100 * d.sec / max) + '%';
      const lab = document.createElement('div'); lab.className = 'stat-day';
      lab.textContent = new Date(d.date + 'T12:00').toLocaleDateString(document.documentElement.lang, { weekday: 'short' });
      const val = document.createElement('div'); val.className = 'stat-day-value'; val.textContent = d.sec ? hm(d.sec) : '';
      col.append(val, bar, lab); chart.appendChild(col);
    }
    box.appendChild(chart);

    box.appendChild(h2('statsTopSites'));
    if (!s.topSites.length) {
      const p = document.createElement('p'); p.className = 'empty'; p.textContent = T.statsEmpty; box.appendChild(p);
    }
    const top = s.topSites[0] ? s.topSites[0].sec : 1;
    for (const site of s.topSites) {
      const row = document.createElement('div'); row.className = 'stat-site';
      const n = document.createElement('span'); n.textContent = site.name;
      const meter = document.createElement('div'); meter.className = 'stat-meter';
      const fill = document.createElement('div'); fill.style.width = (100 * site.sec / top) + '%'; meter.appendChild(fill);
      const v = document.createElement('span'); v.className = 'stat-site-value'; v.textContent = hm(site.sec);
      row.append(n, meter, v); box.appendChild(row);
    }
    const note = document.createElement('p'); note.className = 'desc'; note.textContent = T.statsNote; box.appendChild(note);
  });
}
$('clearStats').addEventListener('click', () => api.statsClear());

// ==================== watchlist.js ====================
// Library → Watchlist: titles imported from Letterboxd, IMDb or Trakt. A title has no site yet:
// opening it searches every site for it ("where to watch").

function renderWatchlist() {
  const box = $('watchlistItems');
  box.innerHTML = '';
  for (const it of data.watchlist || []) {
    const b = document.createElement('button');
    b.className = 'where-row';
    const name = document.createElement('span');
    name.className = 'where-result watchlist-title';
    name.textContent = it.title + (it.year ? ' (' + it.year + ')' : '');
    const kind = document.createElement('span');
    kind.className = 'where-tag';
    kind.textContent = it.type === 'tv' ? T.tvShow : it.type === 'movie' ? T.movie : '';
    const del = document.createElement('span');
    del.className = 'icon-btn';
    del.textContent = '✕';
    del.title = T.remove;
    del.addEventListener('click', (e) => { e.stopPropagation(); api.libraryAction('removeWatchlist', { id: it.id }); });
    const go = document.createElement('span');
    go.className = 'where-go';
    go.textContent = '🔍';
    b.append(name, kind, go, del);
    if (!kind.textContent) kind.remove();
    b.title = T.watchlistOpen || '';
    b.addEventListener('click', () => api.watchlistOpen(it.id));
    box.appendChild(b);
  }
  $('empty').textContent = T.watchlistEmpty;
  $('empty').hidden = (data.watchlist || []).length > 0;
}
$('importWatchlist').addEventListener('click', async () => {
  const r = await api.watchlistImport();
  if (!r.ok) return;
  const st = $('importStatus');
  st.textContent = fill(T.watchlistImported || '{added}/{n}', { added: r.added, n: r.count });
  st.hidden = false;
  setTimeout(() => { st.hidden = true; }, 8000);
});

// ==================== library.js ====================
// Library screen: watch later, history (with resume info) and playlists.
// Talks to the main process only through window.api (see src/preload/index.js).

let T = {}, data = { saved: [], playlists: [], history: [], series: [], watchlist: [] }, view = 'continue', shownView = null; // 'continue', 'saved', 'history' or a playlist id
const FIXED = ['continue', 'saved', 'history', 'watchlist', 'series', 'calendar', 'discover', 'stats'];
const PAGES = { stats: 'stats', series: 'series', calendar: 'calendar', discover: 'discover', watchlist: 'watchlist' }; // views with their own container

const currentList = () => view === 'stats' ? { name: T.stats, items: [] }
  : view === 'series' ? { name: T.series, items: [] }
  : view === 'calendar' ? { name: T.calendar, items: [] }
  : view === 'watchlist' ? { name: T.watchlist, items: [] }
  : view === 'discover' ? { name: T.discover, items: [] }
  : view === 'continue' ? { name: T.continueWatching, items: inProgress(data.history) }
  : view === 'saved' ? { name: T.savedFilms, items: data.saved }
  : view === 'history' ? { name: T.history, items: data.history || [] }
  : data.playlists.find((p) => p.id === view);

function render() {
  if (!FIXED.includes(view) && !data.playlists.some((p) => p.id === view)) view = 'continue';
  $('continueCount').textContent = inProgress(data.history).length || '';
  $('savedCount').textContent = data.saved.length || '';
  $('historyCount').textContent = (data.history || []).length || '';
  $('seriesCount').textContent = (data.series || []).length || '';
  $('calendarCount').textContent = ((data.calendar || {}).items || []).filter((c) => !c.aired).length || '';
  $('watchlistCount').textContent = (data.watchlist || []).length || '';
  // Sidebar
  const nav = $('playlistNav');
  nav.innerHTML = '';
  for (const p of data.playlists) {
    const b = document.createElement('button');
    b.className = 'lib-nav';
    b.dataset.list = p.id;
    b.textContent = '▶ ' + p.name + ' ';
    const c = document.createElement('span'); c.className = 'lib-count'; c.textContent = p.items.length || '';
    b.appendChild(c);
    nav.appendChild(b);
  }
  document.querySelectorAll('.lib-nav').forEach((b) => b.classList.toggle('active', b.dataset.list === view));

  // Header
  const list = currentList();
  const isPl = !FIXED.includes(view);
  const isHistory = view === 'history' || view === 'continue';
  $('clearHistory').hidden = view !== 'history' || !list.items.length;
  $('title').textContent = list.name;
  $('title').hidden = false; $('renameInput').hidden = true;
  $('rename').hidden = $('delete').hidden = !isPl;
  $('exportPlaylist').hidden = !isPl || !list.items.length;
  const pendingCount = isPl ? list.items.filter((x) => x.pending).length : 0;
  $('retryPending').hidden = !pendingCount;
  $('retryPending').textContent = '↻ ' + (T.playlistRetryAll || '{n}').replace('{n}', pendingCount);
  $('playAll').hidden = !isPl || !list.items.length;
  $('clearStats').hidden = view !== 'stats';
  $('importWatchlist').hidden = view !== 'watchlist';
  for (const id of Object.values(PAGES)) $(id).hidden = view !== id;
  $('grid').hidden = !!PAGES[view];
  $('empty').textContent = T.libraryEmpty;
  $('empty').hidden = list.items.length > 0 || !!PAGES[view];
  if (view === 'stats') renderStats();
  if (view === 'series') renderSeries();
  if (view === 'calendar') renderCalendar();
  if (view === 'watchlist') renderWatchlist();
  if (view === 'discover' && view !== shownView) loadDiscover();
  shownView = view;

  // Items
  const grid = $('grid');
  grid.innerHTML = '';
  list.items.forEach((it, i) => {
    const cell = document.createElement('div');
    cell.className = 'result-cell' + (it.pending ? ' pending' : '');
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
    const title = document.createElement('span'); title.className = 'result-title'; title.textContent = it.title;
    const site = document.createElement('span'); site.className = 'result-site';
    // Shared playlist item whose site this app does not know (yet)
    site.textContent = it.pending ? '⏳ ' + T.playlistPending + (it.site ? ' · ' + it.site : '') : it.site;
    b.append(thumb, title, site);
    // Resume info: progress bar on the cover + "Continue from 12:34"
    if (it.position > 0 && it.duration > 0) {
      const bar = document.createElement('div'); bar.className = 'progress-bar';
      const fill = document.createElement('div'); fill.style.width = Math.min(100, 100 * it.position / it.duration) + '%';
      bar.appendChild(fill); thumb.appendChild(bar);
      const res = document.createElement('span'); res.className = 'result-resume';
      res.textContent = (T.resumeAt || '{t}').replace('{t}', fmtTime(it.position)) + ' / ' + fmtTime(it.duration);
      b.appendChild(res);
    }
    onOpen(b, (o) => api.openItem(it, isPl ? view : undefined, o));

    const tools = document.createElement('div');
    tools.className = 'item-tools';
    const tool = (label, tip, fn) => {
      const t = document.createElement('button'); t.textContent = label; t.title = tip;
      t.addEventListener('click', (e) => { e.stopPropagation(); fn(); }); tools.appendChild(t);
    };
    tool('＋', T.addToPlaylist, () => api.itemMenu(it));
    if (isPl) {
      if (it.pending) tool('↻', T.playlistRetry, () => api.libraryAction('retryPending', { id: view }));
      if (i > 0) tool('↑', '', () => api.libraryAction('moveItem', { id: view, from: i, to: i - 1 }));
      if (i < list.items.length - 1) tool('↓', '', () => api.libraryAction('moveItem', { id: view, from: i, to: i + 1 }));
      tool('✕', T.remove, () => api.libraryAction('removeFromPlaylist', { id: view, url: it.url }));
    } else if (isHistory) {
      tool('✕', T.remove, () => api.libraryAction('removeHistory', { url: it.url }));
    } else {
      tool('✕', T.remove, () => api.libraryAction('removeSaved', { url: it.url }));
    }
    cell.append(b, tools);
    grid.appendChild(cell);
  });
}

function applyI18n(p) {
  T = p.strings;
  translatePage(p);
  shownView = null; // reload the discover lists in the new language
  render();
}

document.addEventListener('click', (e) => {
  const nav = e.target.closest('.lib-nav');
  if (nav) { view = nav.dataset.list; render(); }
});
$('newPlaylist').addEventListener('click', () => api.libraryAction('createPlaylist', {}));
// Share a playlist with friends as a small file
$('exportPlaylist').addEventListener('click', () => api.playlistExport(view));
$('retryPending').addEventListener('click', () => api.libraryAction('retryPending', { id: view }));
// Short notices (retry results) in the import status line
api.onToast((msg) => {
  const st = $('importStatus');
  st.textContent = typeof msg === 'string' ? msg : msg.text;
  st.hidden = false;
  setTimeout(() => { st.hidden = true; }, 6000);
});
$('importPlaylist').addEventListener('click', async () => {
  const r = await api.playlistImport();
  if (!r.ok) return;
  view = r.id;
  render();
  const st = $('importStatus');
  st.textContent = (T.playlistImported || '{n}').replace('{name}', r.name).replace('{n}', r.count)
    + (r.pending ? ' · ' + (T.playlistImportedPending || '{n}').replace('{n}', r.pending) : '')
    + (r.skipped ? ' · ' + (T.playlistSkipped || '{n}').replace('{n}', r.skipped) : '');
  st.hidden = false;
  setTimeout(() => { st.hidden = true; }, 8000);
});
$('playAll').addEventListener('click', () => {
  const list = currentList();
  if (list.items.length) api.openItem(list.items[0], view);
});
$('clearHistory').addEventListener('click', () => api.libraryAction('clearHistory'));
$('delete').addEventListener('click', () => api.libraryAction('deletePlaylist', { id: view }));
// Inline rename (window.prompt is not available in Electron)
$('rename').addEventListener('click', () => {
  const inp = $('renameInput');
  inp.value = currentList().name;
  $('title').hidden = true; inp.hidden = false; inp.focus(); inp.select();
});
const commitRename = () => {
  const inp = $('renameInput');
  if (inp.hidden) return;
  const name = inp.value.trim();
  if (name) api.libraryAction('renamePlaylist', { id: view, name });
  else render();
};
$('renameInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') commitRename();
  if (e.key === 'Escape') { e.stopPropagation(); render(); }
});
$('renameInput').addEventListener('blur', commitRename);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('renameInput').hidden) api.togglePanel('library', false);
});

api.onLibrary((d) => { data = d; render(); });
api.onLibraryView((v) => { view = v; render(); });
// Progress changes in the background; refresh whenever the library is shown
api.onPanelShown(() => api.libraryGet().then((d) => { data = d; render(); }));
api.onI18n(applyI18n);
Promise.all([api.libraryGet(), api.i18n()]).then(([d, p]) => { data = d; applyI18n(p); });
