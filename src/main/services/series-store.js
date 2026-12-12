// Series being watched, per profile (series.json): last episode, watched episodes, next guess.
// Entry: { key, name, site, img, season, episode, url, title, watched: ['1x5', …], updatedAt,
//          tmdbId, latest / next: { season, episode, air, name }, notified: '2x5' }
//          (the last four: new-episodes.js; next is the upcoming episode, for the calendar)
const fs = require('fs');

const MAX_SERIES = 200;
const SAVE_DELAY = 2000;
const epKey = (s, e) => s + 'x' + e;
const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

function createSeries(file) {
  let list = [];
  try { const d = JSON.parse(fs.readFileSync(file, 'utf8')); if (Array.isArray(d)) list = d; } catch { /* first run */ }
  let timer = null;
  const flush = () => {
    clearTimeout(timer); timer = null;
    try { fs.writeFileSync(file, JSON.stringify(list, null, 2)); } catch (e) { console.error('series.json could not be saved:', e.message); }
  };
  const save = () => { clearTimeout(timer); timer = setTimeout(flush, SAVE_DELAY); };
  const keyOf = (name, site) => norm(name) + '|' + site;
  const find = (key) => list.find((x) => x.key === key);

  return {
    list: () => list,
    keyOf,
    // An episode page was opened: it becomes the series' current episode
    touch({ name, site, season, episode, url, title, img }) {
      if (!name || !site) return null;
      const key = keyOf(name, site);
      let e = find(key);
      if (e) list = list.filter((x) => x !== e);
      else e = { key, name, site, img: '', watched: [] };
      Object.assign(e, { name, season, episode, url, title: String(title || '').slice(0, 200), updatedAt: Date.now() });
      if (/^https?:\/\//.test(img || '')) e.img = img;
      list.unshift(e);
      list.length = Math.min(list.length, MAX_SERIES);
      save();
      return e;
    },
    setImage(key, img) { const e = find(key); if (e && /^https?:\/\//.test(img || '') && e.img !== img) { e.img = img; save(); } },
    markWatched(key, season, episode) {
      const e = find(key);
      if (!e || e.watched.includes(epKey(season, episode))) return;
      e.watched.push(epKey(season, episode));
      save();
    },
    // Newest aired and next scheduled episode found on TMDB (new-episodes.js)
    setLatest(key, { tmdbId, latest, next }) {
      const e = find(key);
      if (!e) return;
      e.tmdbId = tmdbId;
      e.latest = latest || null;
      e.next = next || null;
      e.checkedAt = Date.now();
      save();
    },
    setNotified(key, ep) { const e = find(key); if (e) { e.notified = ep; save(); } },
    remove(key) { list = list.filter((x) => x.key !== key); save(); },
    clear() { list = []; save(); },
    flush,
  };
}

module.exports = { createSeries, epKey };
