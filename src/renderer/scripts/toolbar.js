// Toolbar: navigation, site picker, search box, favorites tabs, playlist controls.
// Talks to the main process only through window.api (see src/preload/index.js).

const sel = $('sites');
let total = 0, cur = 0, T = {}, siteList = [], favs = [];

['back', 'forward', 'reload', 'home'].forEach((id) => $(id).addEventListener('click', () => api.nav(id)));
const go = (i) => api.openSite((i + total) % total);
const groupName = (id) => T['group_' + id] || id;
$('prev').addEventListener('click', () => api.siteStep(-1));
$('next').addEventListener('click', () => api.siteStep(1));
$('fav').addEventListener('click', () => api.toggleFavorite());
$('newTab').addEventListener('click', () => api.tabNew());
// A page opened from the search results: back to them (results, filters and scroll kept)
$('toResults').addEventListener('click', () => api.togglePanel('search', true));
$('gear').addEventListener('click', () => api.openSettings());
// Always-visible search box: Enter searches every site and opens the results screen
$('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('searchInput').value.trim();
  if (q) api.searchStart(q);
  else api.togglePanel('search', true);
});
$('searchInput').addEventListener('focus', () => offerNowPlaying($('searchInput')));
$('searchInput').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { $('searchInput').blur(); api.togglePanel('search', false); }
});
// Short notices from the app (e.g. "Continue from 12:34")
let toastTimer = null;
api.onToast((msg) => {
  const { text, ms } = typeof msg === 'string' ? { text: msg, ms: 5000 } : msg;
  $('toast').textContent = text; $('toast').hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('toast').hidden = true; }, ms);
});

// Next episode countdown
let nextTimer = null;
api.onNextEpisode((p) => {
  clearInterval(nextTimer);
  $('nextEp').hidden = !p;
  if (!p) return;
  let left = p.seconds;
  const show = () => { $('nextText').textContent = (T.nextEpisodeIn || '{s}').replace('{s}', left); };
  $('nextEp').title = p.text;
  show();
  nextTimer = setInterval(() => { left = Math.max(0, left - 1); show(); }, 1000);
});
// Sleep timer: minutes left (or "end of video") next to the moon
let sleepTick = null;
function showSleep(st) {
  clearInterval(sleepTick);
  const on = st && st.mode !== 'off';
  $('sleep').classList.toggle('on', on);
  $('sleepLeft').hidden = !on;
  if (!on) return;
  if (st.mode === 'end') { $('sleepLeft').textContent = '⏹'; return; }
  const draw = () => {
    const sec = Math.max(0, Math.round((st.endsAt - Date.now()) / 1000));
    $('sleepLeft').textContent = sec >= 60 ? Math.ceil(sec / 60) + "'" : sec + '"';
  };
  draw();
  sleepTick = setInterval(draw, 1000);
}
api.onSleepState(showSleep);
api.sleepState().then(showSleep);
$('sleep').addEventListener('click', () => api.sleepMenu());
$('subs').addEventListener('click', () => api.openSubtitles());
$('torrent').addEventListener('click', () => api.openTorrent());
$('nextGo').addEventListener('click', () => api.nextEpisodeGo());
$('nextCancel').addEventListener('click', () => api.nextEpisodeCancel());
// Recent searches as suggestions in the search box
api.onSearchRecent((list) => {
  const dl = $('recentSearches');
  dl.innerHTML = '';
  for (const r of list) { const o = document.createElement('option'); o.value = r.q; dl.appendChild(o); }
});
api.onFocusToolbarSearch(() => { $('searchInput').focus(); $('searchInput').select(); });
api.onSearchBegin((p) => { if (document.activeElement !== $('searchInput')) $('searchInput').value = p.q; });
$('library').addEventListener('click', () => api.togglePanel('library'));
$('pip').addEventListener('click', () => api.pip());
$('mini').addEventListener('click', () => api.mini());
$('miniExit').addEventListener('click', () => api.mini());
$('savePage').addEventListener('click', () => api.pageMenu());
$('plPrev').addEventListener('click', () => api.playlistStep(-1));
$('plNext').addEventListener('click', () => api.playlistStep(1));
sel.addEventListener('change', () => go(Number(sel.value)));

// disabled: unreachable at the last health check (shown greyed out, cannot be picked)
const opt = (i, label, disabled = false) => {
  const o = document.createElement('option');
  o.value = i; o.textContent = label; o.disabled = disabled;
  if (disabled) o.title = T.healthDown;
  return o;
};
// Health check marks: ⚠ not reachable, ↪ moved to another domain
const healthMark = (s) => (s.health && s.health.s === 'down' ? '  ⚠' : s.health && s.health.s === 'moved' ? '  ↪' : '');
// Dropdown: favorites on top
function renderList() {
  sel.innerHTML = '';
  if (favs.length) {
    const g = document.createElement('optgroup'); g.label = '★ ' + T.favorites;
    favs.forEach((i) => g.appendChild(opt(i, '★ ' + siteList[i].name + healthMark(siteList[i]), siteList[i].down && i !== cur)));
    sel.appendChild(g);
  }
  // One optgroup per site group, in list order
  const groups = new Map();
  siteList.forEach((s, i) => {
    if (!s.enabled && i !== cur) return; // switched off in settings
    if (!groups.has(s.group)) {
      const g = document.createElement('optgroup'); g.label = groupName(s.group);
      groups.set(s.group, g); sel.appendChild(g);
    }
    groups.get(s.group).appendChild(opt(i, (i + 1) + '. ' + s.name + healthMark(s), s.down && i !== cur));
  });
  sel.value = String(cur);
}
// Favorite quick-access tabs (right / middle click: remove from favorites)
function renderFavs() {
  const box = $('favs');
  box.innerHTML = '';
  if (!favs.length) {
    const h = document.createElement('span'); h.className = 'hint'; h.textContent = T.favHint;
    box.appendChild(h); return;
  }
  favs.forEach((i, k) => {
    const b = document.createElement('button');
    const down = siteList[i].down;
    b.className = 'tab' + (i === cur ? ' active' : '') + (down ? ' down' : ''); b.dataset.i = i;
    b.textContent = siteList[i].name + (down ? ' ⚠' : '');
    b.title = (down ? '⚠ ' + T.healthDown + '\n' : '') + siteList[i].url + (k < 9 ? '  (Ctrl+' + (k + 1) + ')' : '') + '\n' + T.removeFavHint;
    b.addEventListener('click', () => { if (!down) api.openSite(i); });
    b.addEventListener('contextmenu', (e) => { e.preventDefault(); api.removeFavorite(i); });
    b.addEventListener('auxclick', (e) => { if (e.button === 1) api.removeFavorite(i); });
    box.appendChild(b);
  });
}
function applyI18n(p) {
  T = p.strings;
  setDocumentLanguage(p);
  document.querySelectorAll('[data-t]').forEach((el) => {
    el.title = T[el.dataset.t] + (el.dataset.k ? ' (' + el.dataset.k + ')' : '');
  });
  document.querySelectorAll('[data-t-placeholder]').forEach((el) => { el.placeholder = T[el.dataset.tPlaceholder]; });
  $('nextGo').textContent = T.playNow;
  $('toResults').textContent = '↩ ' + T.backToResults;
  $('newTab').title = T.tabNew + ' (Ctrl+T)\n' + T.tabNewHint;
  tabsKey = null;
  renderList(); renderFavs();
}

const ready = Promise.all([api.sites(), api.i18n()]).then(([list, p]) => {
  siteList = list; total = list.length; applyI18n(p);
});
api.onI18n((p) => ready.then(() => applyI18n(p)));
// Settings changed which sites are enabled
api.onSitesChanged(() => api.sites().then((list) => { siteList = list; renderList(); renderFavs(); }));
// Tab strip under the toolbar: shown while there is more than one tab (the main process
// leaves room for it). Middle click or × closes a tab.
let tabsKey = null;
function renderTabs(tabs) {
  const key = JSON.stringify(tabs);
  if (key === tabsKey) return;
  tabsKey = key;
  const box = $('tabStrip');
  box.hidden = !tabs.length;
  document.body.classList.toggle('has-tabs', tabs.length > 0);
  box.innerHTML = '';
  tabs.forEach((tab) => {
    const b = document.createElement('div');
    b.className = 'site-tab' + (tab.active ? ' active' : '') + (tab.loading ? ' loading' : '');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', tab.active);
    b.title = tab.title + '\n' + tab.site;
    const name = document.createElement('span');
    name.className = 'site-tab-name';
    name.textContent = tab.title;
    const close = document.createElement('button');
    close.className = 'site-tab-close';
    close.textContent = '✕';
    close.title = T.tabClose + ' (Ctrl+W)';
    close.addEventListener('click', (e) => { e.stopPropagation(); api.tabClose(tab.id); });
    b.append(name, close);
    b.addEventListener('click', () => api.tabSwitch(tab.id));
    b.addEventListener('auxclick', (e) => { if (e.button === 1) api.tabClose(tab.id); });
    b.addEventListener('mousedown', (e) => { if (e.button === 1) e.preventDefault(); });
    box.appendChild(b);
  });
  const add = document.createElement('button');
  add.className = 'site-tab-new';
  add.textContent = '＋';
  add.title = T.tabNew + ' (Ctrl+T)\n' + T.tabNewHint;
  add.addEventListener('click', () => api.tabNew());
  box.appendChild(add);
}

let favKey = null;
api.onState((st) => ready.then(() => {
  document.body.classList.toggle('mini-mode', !!st.mini);
  renderTabs(st.mini ? [] : st.tabs || []);
  cur = st.current;
  const key = st.favorites.join(',');
  if (key !== favKey) { favKey = key; favs = st.favorites; renderList(); renderFavs(); }
  [...$('favs').children].forEach((b) => b.classList.toggle('active', Number(b.dataset.i) === cur));
  const isFav = favs.includes(cur);
  $('fav').textContent = isFav ? '★' : '☆'; $('fav').classList.toggle('on', isFav);
  sel.value = String(cur);
  $('count').textContent = groupName(siteList[cur].group) + ' · ' + (cur + 1) + ' / ' + total;
  $('back').disabled = !st.canBack;
  $('forward').disabled = !st.canForward;
  $('spin').classList.toggle('on', st.loading);
  $('searchForm').classList.toggle('on', st.panel === 'search');
  $('library').classList.toggle('on', st.panel === 'library');
  $('savePage').disabled = !!st.panel;
  $('toResults').hidden = !st.fromSearch || !!st.panel;
  $('plist').hidden = !st.playlist;
  if (st.playlist) $('plName').textContent = st.playlist.name + ' · ' + (st.playlist.index + 1) + '/' + st.playlist.length;
}));
