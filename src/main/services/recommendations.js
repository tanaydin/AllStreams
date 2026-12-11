// "For you": TMDB recommendations built from what was watched.
// Watched titles are looked up on TMDB, each one's recommendations are merged, and titles
// recommended by several watched films rank first. Already watched titles are left out.
const { titleKey } = require('../../renderer/shared/title-key');

const MAX_SEEDS = 8;
const MAX_RESULTS = 24;

// Seeds: distinct watched films / series, newest first. entries: [{ name, year, type }]
function pickSeeds(entries) {
  const seen = new Set(), out = [];
  for (const e of entries) {
    const k = titleKey(e.name);
    if (!k || k.length < 2 || seen.has(k)) continue;
    seen.add(k); out.push(e);
    if (out.length >= MAX_SEEDS) break;
  }
  return out;
}

// Best TMDB match for a seed: same title (and year if known), else the first result
function bestMatch(seed, results) {
  const k = titleKey(seed.name);
  const same = results.filter((r) => [r.title, r.original].some((x) => titleKey(x) === k));
  const pool = same.length ? same : results.slice(0, 1);
  return pool.find((r) => seed.year && r.year === String(seed.year))
    || pool.find((r) => !seed.type || r.type === seed.type) || pool[0] || null;
}

// lists: [[item…] per seed]; watchedKeys: Set of titleKeys to leave out
function mergeRecommendations(lists, watchedKeys) {
  const byId = new Map();
  lists.forEach((list) => list.forEach((it, rank) => {
    if (watchedKeys.has(titleKey(it.title)) || watchedKeys.has(titleKey(it.original))) return;
    const id = it.type + ':' + it.id;
    const e = byId.get(id) || { item: it, votes: 0, score: 0 };
    e.votes++;
    e.score += 1 / (1 + rank * 0.15); // earlier in a list = closer match
    byId.set(id, e);
  }));
  return [...byId.values()]
    .sort((a, b) => b.votes - a.votes || b.score - a.score || (b.item.rating || 0) - (a.item.rating || 0))
    .slice(0, MAX_RESULTS)
    .map((e) => ({ ...e.item, votes: e.votes }));
}

module.exports = { pickSeeds, bestMatch, mergeRecommendations, MAX_SEEDS };
