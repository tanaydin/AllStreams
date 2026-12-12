// Settings IPC: read settings / translations and validate every change coming from the UI.
const { ipcMain } = require('electron');
const bus = require('../bus');
const i18n = require('../i18n');
const settingsStore = require('../settings');
const { sites } = require('../catalog');
const { setAdblock } = require('../security');
const { DNS_MODES, cleanDohUrl, cleanProxy } = require('../services/network');
const { CREDITS_LEADS } = require('../services/next-episode');
const { validPort } = require('../services/mcp-guard');

const { settings, STARTUP_MODES, MAX_SEARCH_CONCURRENCY } = settingsStore;

// Keep only known values, without duplicates
const onlyValid = (list, valid) => [...new Set(list.filter((v) => valid.has(v)))];

let tmdbTimer = null; // a key typed in: check new episodes once typing stops
function setSetting(key, value) {
  switch (key) {
    case 'language':
      if (!i18n.isLanguage(value)) return;
      settings.language = value;
      i18n.apply();
      settingsStore.save();
      bus.emit('language');
      return;
    case 'startup':
      if (!STARTUP_MODES.includes(value)) return;
      settings.startup = value;
      break;
    case 'disabledGroups':
    case 'disabledSites': {
      if (!Array.isArray(value)) return;
      const valid = new Set(sites.map((s) => (key === 'disabledGroups' ? s.group : s.name)));
      settings[key] = onlyValid(value, valid);
      settingsStore.save();
      bus.emit('sites-changed');
      return;
    }
    case 'searchConcurrency':
      // 1–32 hidden search windows
      if (!Number.isInteger(value) || value < 1 || value > MAX_SEARCH_CONCURRENCY) return;
      settings.searchConcurrency = value;
      bus.emit('search-concurrency', value);
      break;
    case 'searchGroups':
      if (!Array.isArray(value)) return;
      settings.searchGroups = onlyValid(value, new Set(sites.map((s) => s.group)));
      break;
    case 'searchView':
      if (value !== 'sites' && value !== 'titles') return;
      settings.searchView = value;
      break;
    case 'opensubtitlesKey':
      if (typeof value !== 'string') return;
      settings.opensubtitlesKey = value.trim().slice(0, 200);
      break;
    case 'tmdbKey':
      if (typeof value !== 'string') return;
      settings.tmdbKey = value.trim().slice(0, 400);
      clearTimeout(tmdbTimer);
      if (settings.tmdbKey) tmdbTimer = setTimeout(() => bus.emit('settings-tmdb'), 3000);
      break;
    case 'newEpisodeAlerts':
      settings.newEpisodeAlerts = !!value;
      if (value) bus.emit('settings-tmdb');
      break;
    case 'analytics':
      settings.analytics = !!value;
      if (!value) require('../analytics').onDisabled();
      break;
    case 'theme':
      if (!['system', 'dark', 'light'].includes(value)) return;
      settings.theme = value;
      i18n.applyTheme(); // nativeTheme 'updated' re-sends the pages their theme
      break;
    case 'sleepAction':
      if (!['pause', 'quit'].includes(value)) return;
      settings.sleepAction = value;
      break;
    case 'autoSkipIntro':
      settings.autoSkipIntro = !!value;
      break;
    case 'autoClosePopups':
      settings.autoClosePopups = !!value;
      break;
    case 'autoNext':
      settings.autoNext = !!value;
      break;
    case 'creditsLead':
      if (!CREDITS_LEADS.includes(value)) return;
      settings.creditsLead = value;
      break;
    case 'audioNormalize':
      settings.audioNormalize = !!value;
      bus.emit('menu');
      break;
    case 'dns':
      if (!DNS_MODES.includes(value)) return;
      settings.dns = value;
      break;
    case 'dnsUrl': {
      // '' clears it; anything else must be an https address
      const url = value === '' ? '' : cleanDohUrl(value);
      if (url === null) return;
      settings.dnsUrl = url;
      break;
    }
    case 'proxy': {
      const proxy = cleanProxy(value);
      if (proxy === null) return;
      settings.proxy = proxy;
      break;
    }
    case 'mcpEnabled':
      settings.mcpEnabled = !!value;
      break;
    case 'mcpPort':
      if (!validPort(value)) return;
      settings.mcpPort = value;
      break;
    case 'anilistClientId':
    case 'malClientId':
      if (typeof value !== 'string' || !/^[\w-]{0,100}$/.test(value.trim())) return;
      settings[key] = value.trim();
      break;
    case 'legalProviders':
      settings.legalProviders = !!value;
      break;
    case 'checkUpdates':
      settings.checkUpdates = !!value;
      break;
    case 'saveHistory':
      settings.saveHistory = !!value;
      break;
    case 'saveSearches':
      settings.saveSearches = !!value;
      break;
    case 'adblock':
      settings.adblock = !!value;
      setAdblock(settings.adblock);
      break;
    default:
      return;
  }
  settingsStore.save();
  bus.emit('setting', key);
  return true;
}

function registerSettings() {
  ipcMain.handle('i18n', () => i18n.payload());
  ipcMain.handle('settings', () => ({ settings, languages: i18n.languages, analyticsAvailable: require('../analytics').configured() }));
  ipcMain.on('set-setting', (_e, key, value) => setSetting(key, value));
  // Same, answering whether the value was taken (text fields that can hold a wrong value)
  ipcMain.handle('set-setting-checked', (_e, key, value) => ({ ok: setSetting(key, value) === true, value: settings[key] }));
}

module.exports = { registerSettings, setSetting };
