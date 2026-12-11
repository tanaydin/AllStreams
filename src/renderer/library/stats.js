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
