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

const CAL_PAST = 7;     // days back: episodes that aired lately
const CAL_AHEAD = 60;   // days ahead: scheduled episodes
const shiftDay = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);

// Release calendar of the followed series (Library → Calendar): episodes that aired in the last
// week and those scheduled for the next two months, oldest first. One show watched on several
// sites appears once (its most recently watched entry). Item: { key, name, site, img, url,
// season, episode, air, title, aired, isNew }
function calendar(entries, today = new Date().toISOString().slice(0, 10)) {
  const from = shiftDay(today, -CAL_PAST);
  const to = shiftDay(today, CAL_AHEAD);
  const seen = new Set();
  const items = [];
  for (const e of entries || []) {
    const name = String(e.name || '').toLowerCase();
    if (!name || seen.has(name)) continue;
    seen.add(name);
    const fresh = newEpisode(e, today);
    const eps = new Set();
    for (const ep of [e.latest, e.next]) {
      if (!ep || !ep.season || !ep.episode || !/^\d{4}-\d{2}-\d{2}$/.test(ep.air || '')) continue;
      if (ep.air < from || ep.air > to || eps.has(epId(ep))) continue;
      eps.add(epId(ep));
      items.push({
        key: e.key, name: e.name, site: e.site, img: e.img || '', url: e.url || '',
        season: ep.season, episode: ep.episode, air: ep.air, title: String(ep.name || ''),
        aired: ep.air <= today, isNew: !!fresh && epId(fresh) === epId(ep),
      });
    }
  }
  return items.sort((a, b) => a.air.localeCompare(b.air) || a.name.localeCompare(b.name));
}

module.exports = { reached, newEpisode, epId, calendar };
