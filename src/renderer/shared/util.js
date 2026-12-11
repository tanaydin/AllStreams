// Small helpers shared by every renderer page (loaded before the page script).

// Shortcut for document.getElementById
const $ = (id) => document.getElementById(id);

// Seconds -> "m:ss" or "h:mm:ss"
const fmtTime = (sec) => {
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = String(sec % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + s : m + ':' + s;
};

// Apply language code and text direction (ltr / rtl) to the document
// (the same payload also carries the resolved theme: 'dark' or 'light')
const setDocumentLanguage = (p) => {
  document.documentElement.lang = p.lang;
  document.documentElement.dir = p.dir;
  document.documentElement.dataset.theme = p.theme || 'dark';
};

// History entries that were started but not finished, most recent first
const inProgress = (history) => (history || []).filter((it) => it.position > 0 && it.duration > 0);

// Film card (cover, title, optional sub line and resume bar) used by search and library
function makeCard({ title, img, sub, position, duration, tip, onClick }) {
  const b = document.createElement('button');
  b.className = 'result';
  b.title = tip || title;
  const thumb = document.createElement('div');
  thumb.className = 'thumb';
  if (img) {
    const im = document.createElement('img');
    im.src = img; im.loading = 'lazy'; im.referrerPolicy = 'no-referrer'; im.alt = '';
    im.addEventListener('error', () => im.remove());
    thumb.appendChild(im);
  }
  if (position > 0 && duration > 0) {
    const bar = document.createElement('div'); bar.className = 'progress-bar';
    const fill = document.createElement('div'); fill.style.width = Math.min(100, 100 * position / duration) + '%';
    bar.appendChild(fill); thumb.appendChild(bar);
  }
  const t = document.createElement('span'); t.className = 'result-title'; t.textContent = title;
  b.append(thumb, t);
  if (sub) { const s = document.createElement('span'); s.className = 'result-site'; s.textContent = sub; b.appendChild(s); }
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
