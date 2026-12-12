// Matching a series name from a streaming site ("Frieren", season 2) to an AniList / MyAnimeList
// entry. Wrong matches would mark the wrong show as watched, so this is strict: the title must
// match closely and the season must agree; otherwise nothing is updated. Pure (unit tested).

const ROMAN = { ii: 2, iii: 3, iv: 4, v: 5, vi: 6 };

const normalize = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9぀-ヿ一-鿿]+/g, ' ').trim();

// Season number a title names, or null ("Season 2", "2nd Season", "Part II" style "II" at the end)
function seasonOf(title) {
  const n = normalize(title);
  let m = n.match(/\bseason (\d{1,2})\b/) || n.match(/\b(\d{1,2})(?:st|nd|rd|th) season\b/) || n.match(/\bs(\d{1,2})$/);
  if (m) return Number(m[1]);
  m = n.match(/\b(ii|iii|iv|v|vi)$/);
  if (m) return ROMAN[m[1]];
  m = n.match(/ (\d)$/); // "Kingdom 3"
  if (m && Number(m[1]) > 1) return Number(m[1]);
  return null;
}

// Title without its season part, normalized
const baseTitle = (title) => normalize(title)
  .replace(/\b(season \d{1,2}|\d{1,2}(?:st|nd|rd|th) season|s\d{1,2})\b.*$/, '')
  .replace(/\b(ii|iii|iv|v|vi)$/, '').replace(/ \d$/, '').replace(/\b(the )?(final|tv|part \d+|cour \d+)\b.*$/, '')
  .trim();

// 0..1: how well two names match
function titleScore(name, title) {
  const a = baseTitle(name), b = baseTitle(title);
  if (!a || !b) return 0;
  if (a === b) return 1;
  // Short names ("Frieren") against a long title ("Frieren: Beyond Journey's End")
  if (b.startsWith(a + ' ') && a.length >= 4) return 0.9;
  if (a.startsWith(b + ' ') && b.length >= 4) return 0.85;
  const ta = new Set(a.split(' ')), tb = new Set(b.split(' '));
  const common = [...ta].filter((x) => tb.has(x)).length;
  return common / Math.max(ta.size, tb.size);
}

const MIN_SCORE = 0.85;

/**
 * @param {string} name      series name from the site
 * @param {number} season    season from the page (1 when the page has none)
 * @param {number} episode   episode just watched
 * @param {{ id, titles: string[], episodes?: number }[]} candidates  search results, best first
 * @returns the chosen candidate or null
 */
function pickMedia(name, season, episode, candidates) {
  let best = null;
  for (const c of candidates || []) {
    const titles = (c.titles || []).filter(Boolean);
    if (!titles.length) continue;
    const score = Math.max(...titles.map((x) => titleScore(name, x)));
    if (score < MIN_SCORE) continue;
    const seasons = titles.map(seasonOf).filter((x) => x);
    const cSeason = seasons.length ? Math.max(...seasons) : 1;
    if (cSeason !== (season || 1)) continue;
    // Episode numbers counted over all seasons ("episode 30") do not fit a 12-episode entry
    if (c.episodes && episode > c.episodes) continue;
    if (!best || score > best.score) best = { score, c };
  }
  return best ? best.c : null;
}

// Search text for a season: the name alone for the first one
const searchText = (name, season) => (season > 1 ? `${name} season ${season}` : String(name || '')).slice(0, 64);

module.exports = { normalize, seasonOf, baseTitle, titleScore, pickMedia, searchText, MIN_SCORE };
