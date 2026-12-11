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
