// Subtitle window: search OpenSubtitles or load a local file, then shift the timing.
// Talks to the main process only through window.api (see src/preload/index.js).

const LANGS = ['tr', 'en', 'de', 'fr', 'es', 'it', 'pt-BR', 'pt-PT', 'nl', 'pl', 'ru', 'uk', 'sv', 'cs', 'ro', 'hu', 'el',
  'ar', 'fa', 'he', 'hi', 'zh-CN', 'zh-TW', 'ja', 'ko', 'id', 'vi', 'th', 'da', 'fi', 'no', 'bg', 'hr', 'sr'];
let T = {}, hasKey = false;

function applyI18n(p) {
  T = p.strings;
  setDocumentLanguage(p);
  document.title = T.subtitles;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T[el.dataset.t]; });
  document.querySelectorAll('[data-t-placeholder]').forEach((el) => { el.placeholder = T[el.dataset.tPlaceholder] || ''; });
  const names = new Intl.DisplayNames([p.lang], { type: 'language' });
  for (const o of $('lang').options) { try { o.textContent = names.of(o.value); } catch { o.textContent = o.value; } }
}

const status = (text) => { $('status').textContent = text || ''; $('status').hidden = !text; };
const errorText = (e) => ({ key: T.subtitleNeedKey, quota: T.subtitleQuota, empty: T.subtitleEmpty }[e] || T.subtitleNetwork);

function drawState(st) {
  $('current').hidden = !st.on;
  if (!st.on) return;
  $('curLabel').textContent = st.label;
  $('offset').textContent = (st.offset > 0 ? '+' : '') + st.offset.toFixed(1) + ' s';
}

function afterUse(r) {
  if (!r.ok) { if (r.error) status(errorText(r.error)); return; }
  status(r.noVideo ? T.subtitleNoVideo : (T.subtitleOn || '{n}').replace('{n}', r.count));
}

function renderResults(list) {
  const box = $('results');
  box.textContent = '';
  for (const r of list) {
    const b = document.createElement('button');
    b.className = 'sub-row';
    const name = document.createElement('span'); name.className = 'sub-name'; name.textContent = r.release || r.title;
    const meta = document.createElement('span'); meta.className = 'sub-meta';
    meta.textContent = [r.lang.toUpperCase(), r.season ? `S${r.season}E${r.episode || '?'}` : r.year, '⬇ ' + r.downloads.toLocaleString(), r.hi ? T.subtitleHi : '']
      .filter(Boolean).join(' · ');
    b.append(name, meta);
    b.addEventListener('click', async () => {
      status(T.loading);
      afterUse(await api.subtitleDownload(r));
    });
    box.append(b);
  }
}

$('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!hasKey) { status(T.subtitleNeedKey); return; }
  status(T.loading);
  $('results').textContent = '';
  const r = await api.subtitleSearch({ query: $('query').value, lang: $('lang').value, year: $('year').value, season: $('season').value, episode: $('episode').value });
  if (!r.ok) { status(errorText(r.error)); return; }
  status(r.results.length ? '' : T.subtitleNoResults);
  renderResults(r.results);
});
$('file').addEventListener('click', async () => afterUse(await api.subtitleFile()));
$('earlier').addEventListener('click', async () => drawState(await api.subtitleOffset(-0.5)));
$('later').addEventListener('click', async () => drawState(await api.subtitleOffset(0.5)));
$('subOff').addEventListener('click', async () => { drawState(await api.subtitleOff()); status(''); });
$('close').addEventListener('click', () => api.closeWindow());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') api.closeWindow(); });
api.onSubtitleState(drawState);
api.onI18n(applyI18n);

for (const l of LANGS) { const o = document.createElement('option'); o.value = l; o.textContent = l; $('lang').append(o); }
Promise.all([api.subtitleInfo(), api.i18n()]).then(([info, p]) => {
  hasKey = info.hasKey;
  if (!LANGS.includes(info.lang)) { const o = document.createElement('option'); o.value = info.lang; $('lang').append(o); }
  $('lang').value = info.lang;
  $('query').value = info.query || '';
  $('year').value = info.year || '';
  $('season').value = info.season || '';
  $('episode').value = info.episode || '';
  applyI18n(p);
  drawState(info.state);
  if (!hasKey) status(T.subtitleNeedKey);
  else if (info.query) $('form').requestSubmit();
});
