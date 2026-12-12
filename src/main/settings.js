// User settings, persisted to settings.json. The exported object is shared and mutated in place.
const { readJson, writeJson } = require('./store');

const DEFAULTS = {
  language: null,          // null = detect from the system
  startup: 'favorite',     // see STARTUP_MODES
  adblock: true,
  lastSite: null,
  lastUrl: null,
  searchConcurrency: 6,
  saveHistory: true,
  saveSearches: true,      // keep recent searches and their results after the app closes (searches.json)
  searchGroups: [],        // empty = search every group
  disabledGroups: [],
  disabledSites: [],
  searchView: 'sites',     // 'sites' or 'titles' (results merged by title)
  opensubtitlesKey: '',    // user's OpenSubtitles API key; empty = only local subtitle files
  subtitleLang: '',        // last subtitle language searched (OpenSubtitles code)
  tmdbKey: '',             // user's TMDB API key / read token; empty = TMDB off
  theme: 'system',         // 'system', 'dark' or 'light'
  sleepAction: 'pause',     // sleep timer: 'pause' the video or 'quit' the app
  autoSkipIntro: true,      // click the site's "Skip intro" button
  autoClosePopups: true,    // close the site's own pop-ups that open by themselves
  autoNext: true,           // play the next episode automatically
  creditsLead: 60,          // episode pages: start the next-episode countdown this many seconds before the end
  audioNormalize: false,    // even out the volume of the site's video (Web Audio compressor)
  dns: 'system',            // secure DNS: 'system' (off), a provider id (services/network.js) or 'custom'
  dnsUrl: '',               // custom DNS-over-HTTPS address
  proxy: '',                // proxy for site traffic (scheme://host:port); empty = direct
  anilistClientId: '',      // the user's own AniList API client (when the app has none built in)
  malClientId: '',          // the user's own MyAnimeList API client
  mcpEnabled: false,        // built-in MCP server for remote control (features/mcp.js)
  mcpPort: 7884,            // its port on 127.0.0.1
  legalProviders: true,     // "where to watch": official services in the user's country (TMDB)
  newEpisodeAlerts: true,   // notify when a followed series has a new episode (TMDB)
  checkUpdates: true,       // look for a new version on GitHub at startup and once a day
  skippedVersion: '',       // version the user chose to skip in the update prompt
  analytics: true,         // anonymous usage statistics; on by default, can be turned off in settings
};
const STARTUP_MODES = ['favorite', 'last', 'lastPage', 'first'];
const MAX_SEARCH_CONCURRENCY = 32;

const settings = { ...DEFAULTS };

function load() {
  Object.assign(settings, DEFAULTS, readJson('settings.json', {}));
  // Older versions had 0 = "every site at once" and allowed up to 64: now 1–32
  const n = settings.searchConcurrency;
  if (!Number.isInteger(n) || n < 1 || n > MAX_SEARCH_CONCURRENCY) settings.searchConcurrency = n === 0 || n > MAX_SEARCH_CONCURRENCY ? MAX_SEARCH_CONCURRENCY : DEFAULTS.searchConcurrency;
  return settings;
}
const save = () => writeJson('settings.json', settings);

// Debounced save for frequent updates (e.g. the last visited URL)
let timer = null;
const saveSoon = () => { clearTimeout(timer); timer = setTimeout(save, 1000); };
const flush = () => { clearTimeout(timer); save(); };

module.exports = { settings, STARTUP_MODES, MAX_SEARCH_CONCURRENCY, load, save, saveSoon, flush };
