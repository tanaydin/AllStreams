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
  legalProviders: true,     // "where to watch": official services in the user's country (TMDB)
  newEpisodeAlerts: true,   // notify when a followed series has a new episode (TMDB)
  checkUpdates: true,       // look for a new version on GitHub at startup and once a day
  skippedVersion: '',       // version the user chose to skip in the update prompt
  analytics: true,         // anonymous usage statistics; on by default, can be turned off in settings
};
const STARTUP_MODES = ['favorite', 'last', 'lastPage', 'first'];

const settings = { ...DEFAULTS };

const load = () => Object.assign(settings, DEFAULTS, readJson('settings.json', {}));
const save = () => writeJson('settings.json', settings);

// Debounced save for frequent updates (e.g. the last visited URL)
let timer = null;
const saveSoon = () => { clearTimeout(timer); timer = setTimeout(save, 1000); };
const flush = () => { clearTimeout(timer); save(); };

module.exports = { settings, STARTUP_MODES, load, save, saveSoon, flush };
