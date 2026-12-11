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
      b.addEventListener('click', fn);
      actions.appendChild(b);
      return b;
    };
    // After the episode was finished, "next episode" is the main action
    btn('▶ ' + T.seriesContinue, done ? 'btn-secondary' : 'btn-primary', () => api.openItem({ url: s.url, site: s.site, title: s.title }), s.url);
    if (s.nextUrl) btn('⏭ ' + T.seriesNext, done ? 'btn-primary' : 'btn-secondary', () => api.openItem({ url: s.nextUrl, site: s.site, title: s.name }), s.nextUrl);
    btn('✕', 'btn-secondary series-remove', () => api.libraryAction('removeSeries', { key: s.key }), T.remove);
    body.append(name, at, meta, actions);
    card.append(thumb, body);
    box.appendChild(card);
  }
  $('empty').textContent = list.length ? '' : T.seriesEmpty;
  $('empty').hidden = list.length > 0;
}
