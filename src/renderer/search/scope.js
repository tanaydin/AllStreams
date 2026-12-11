// Search page: recent searches and the groups to search in.
// Part of the search page; shares its globals (see state.js). Loaded before search.js.

// ---------- Recent searches (kept in memory while the app runs) ----------
let recent = [];
function renderRecent() {
  const box = $('recentChips');
  box.innerHTML = '';
  for (const r of recent) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (run && run.q && run.q.toLowerCase() === r.q.toLowerCase() && r.key === run.key ? ' on' : '');
    b.textContent = r.q + (r.done ? ' · ' + r.found : ' …');
    b.title = new Date(r.at).toLocaleTimeString(document.documentElement.lang) + ' · ' + (T.searchProgress || '')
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
