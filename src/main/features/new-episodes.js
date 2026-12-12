// New-episode alerts: every few hours, ask TMDB for the newest aired and next scheduled episode of
// the series the user follows (Library → Series; the next one feeds Library → Calendar). A newer one than the user reached shows a "New" tag in the
// library and, once per episode, a system notification.
const { Notification } = require('electron');
const { settings } = require('../settings');
const { t } = require('../i18n');
const analytics = require('../analytics');
const bus = require('../bus');
const { tmdbLatestEpisode } = require('../services/tmdb');
const { newEpisode, epId } = require('../services/new-episodes');

const FIRST_DELAY = 60 * 1000;     // after startup
const INTERVAL = 6 * 3600 * 1000;  // between rounds
const RECHECK = 12 * 3600 * 1000;  // one series at most this often
const MAX_SERIES = 40;             // most recently watched first
const GAP_MS = 400;                // between TMDB requests

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function registerNewEpisodes({ ui, seriesStore }) {
  let running = false;
  async function check(force) {
    if (running || !settings.tmdbKey || settings.newEpisodeAlerts === false) return;
    running = true;
    let found = 0;
    try {
      // Same show on several sites: ask TMDB once per name
      const byName = new Map();
      for (const e of seriesStore.list().slice(0, MAX_SERIES)) {
        const name = e.name.toLowerCase();
        if (!byName.has(name)) byName.set(name, []);
        byName.get(name).push(e);
      }
      for (const entries of byName.values()) {
        const first = entries[0];
        // Entries saved before the calendar have no `next` yet: check them now
        if (!force && first.checkedAt && first.next !== undefined && Date.now() - first.checkedAt < RECHECK) continue;
        let r = null;
        try { r = await tmdbLatestEpisode(first.name, settings.tmdbKey, first.tmdbId); } catch { /* offline or bad key */ }
        if (r) for (const e of entries) seriesStore.setLatest(e.key, { tmdbId: r.id, latest: r.latest, next: r.next });
        await sleep(GAP_MS);
      }
      for (const e of seriesStore.list()) {
        const ep = newEpisode(e);
        if (!ep) continue;
        found++;
        if (e.notified === epId(ep)) continue;
        seriesStore.setNotified(e.key, epId(ep));
        const body = t('newEpisodeBody').replace('{name}', e.name).replace('{s}', ep.season).replace('{e}', ep.episode);
        if (Notification.isSupported()) {
          const n = new Notification({ title: t('newEpisodeTitle'), body, silent: true });
          n.on('click', () => { ui.win.show(); ui.showPanel('library'); ui.toPanel('library', 'library-view', 'series'); });
          n.show();
        }
      }
      if (found) analytics.track('new_episodes', { count: found });
      bus.emit('library');
    } finally { running = false; }
  }
  setTimeout(() => check(false), FIRST_DELAY);
  setInterval(() => check(false), INTERVAL);
  bus.on('settings-tmdb', () => check(true));
  return { check };
}

module.exports = { registerNewEpisodes };
