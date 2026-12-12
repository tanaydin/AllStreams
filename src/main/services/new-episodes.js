// Pure helpers for new-episode alerts (features/new-episodes.js): is the newest aired episode
// ahead of where the user is in a series?
const cmp = (a, b) => (a.season - b.season) || (a.episode - b.episode);

// Furthest episode the user reached: the current one or any watched one ("2x5")
function reached(entry) {
  let best = { season: Number(entry.season) || 0, episode: Number(entry.episode) || 0 };
  for (const w of entry.watched || []) {
    const [season, episode] = String(w).split('x').map(Number);
    if (season && episode && cmp({ season, episode }, best) > 0) best = { season, episode };
  }
  return best;
}

// The new episode to show for an entry, or null. Only episodes that aired already count (TMDB
// "last episode to air"), and only when the user is at most one season behind it: a series
// left long ago is not "new".
function newEpisode(entry, today = new Date().toISOString().slice(0, 10)) {
  const l = entry.latest;
  if (!l || !l.season || !l.episode || (l.air && l.air > today)) return null;
  const at = reached(entry);
  if (!at.season || cmp(l, at) <= 0 || l.season - at.season > 1) return null;
  return { season: l.season, episode: l.episode, air: l.air || '' };
}

const epId = (e) => e.season + 'x' + e.episode;

module.exports = { reached, newEpisode, epId };
