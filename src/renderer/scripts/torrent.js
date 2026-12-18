// Torrent window: choose / drop a .torrent file or paste a magnet link, then watch the video
// while it downloads. Talks to the main process only through window.api (see src/preload/index.js).

let T = {};
let st = { phase: 'idle' };

const status = (text) => { $('status').textContent = text || ''; $('status').hidden = !text; };
const size = (b) => {
  const u = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
  return (i ? b.toFixed(1) : b) + ' ' + u[i];
};

function draw() {
  const ready = st.phase === 'ready';
  $('start').hidden = ready;
  $('player').hidden = !ready;
  if (st.phase === 'loading') status(st.noPeers ? T.torrentNoPeers : T.torrentLoading);
  else if (st.phase === 'error') status({ noVideo: T.torrentNoVideo }[st.error] || T.torrentInvalid);
  else status('');
  if (!ready) return;
  document.title = st.name || T.torrent;
  const sel = $('files');
  sel.textContent = '';
  for (const f of st.files) {
    const o = document.createElement('option');
    o.value = f.index;
    o.textContent = `${f.name} (${size(f.length)})` + (f.playable ? '' : ' ⚠');
    sel.appendChild(o);
  }
  sel.value = st.selected;
  sel.hidden = st.files.length < 2;
  const v = $('video');
  if (st.url && v.dataset.src !== st.url) { v.dataset.src = st.url; v.src = st.url; v.play().catch(() => {}); }
}

api.i18n().then((p) => { T = p.strings; translatePage(p, 'torrent'); draw(); });
api.onI18n((p) => { T = p.strings; translatePage(p, 'torrent'); draw(); });
api.torrentState().then((s) => { st = s; draw(); });
api.onTorrentState((s) => { st = s; draw(); });
api.onTorrentProgress((p) => {
  $('stats').textContent = `${Math.floor(p.progress * 100)}% · ${size(p.downloaded)} / ${size(p.length)} · ↓ ${size(p.down)}/s · ${(T.torrentPeers || '{n}').replace('{n}', p.peers)}`;
});

$('choose').addEventListener('click', () => api.torrentChoose());
$('another').addEventListener('click', () => { $('video').pause(); st = { phase: 'idle' }; draw(); });
$('files').addEventListener('change', (e) => api.torrentPlay(Number(e.target.value)));
$('magnetForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = await api.torrentAdd($('magnet').value);
  if (!r.ok) status(T.torrentInvalid); else $('magnet').value = '';
});
// The video cannot be decoded (e.g. HEVC or AC3 sound in some .mkv files)
$('video').addEventListener('error', () => { if (st.phase === 'ready') status(T.torrentUnsupported); });
$('video').addEventListener('playing', () => status(''));
$('video').addEventListener('waiting', () => status(T.torrentBuffering));

// Drag and drop anywhere in the window: a .torrent file, or a magnet link as text
document.addEventListener('dragover', (e) => { e.preventDefault(); document.body.classList.add('dragging'); });
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('dragging'); });
document.addEventListener('drop', async (e) => {
  e.preventDefault();
  document.body.classList.remove('dragging');
  const file = e.dataTransfer.files[0];
  const input = file ? api.pathOfFile(file) : (e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain'));
  const r = await api.torrentAdd(input);
  if (!r.ok) status(T.torrentInvalid);
});
