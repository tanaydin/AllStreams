// Subtitle search: OpenSubtitles (user's own API key) or a local .srt / .vtt file, shown on the
// playing video. One subtitle at a time; it is dropped when the site page changes.
const fs = require('fs');
const { ipcMain, BrowserWindow, dialog } = require('electron');
const { settings } = require('../settings');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { sites } = require('../catalog');
const filmTitle = require('../services/film-title');
const { nowPlaying } = require('../services/now-playing');
const { tmdbDetails, searchTmdb } = require('../services/tmdb');
const sub = require('../services/subtitles');
const { inFrames } = require('../services/video');

const MAX_FILE = 5 * 1024 * 1024;

function registerSubtitles({ ui, nav }) {
  // { cues, label, lang, offset } of the subtitle shown, or null
  let current = null;

  const state = () => (current ? { on: true, label: current.label, offset: current.offset, count: current.cues.length } : { on: false });
  const sendState = () => {
    for (const w of BrowserWindow.getAllWindows()) {
      if (!w.isDestroyed() && w.webContents.getURL().includes('/renderer/subtitles.html')) w.webContents.send('subtitle-state', state());
    }
  };

  // Show the current subtitle on the video; false when no video is playing
  const show = async () => {
    const data = current && current.cues.map((c) => [c.start, c.end, c.text]);
    const hit = await inFrames(ui.wc, sub.showCuesScript(data, current ? current.offset : 0, current && current.lang), (r) => r === true);
    return !!hit;
  };

  const use = async (cues, label, lang) => {
    if (!cues.length) return { ok: false, error: 'empty' };
    current = { cues, label, lang, offset: 0 };
    const ok = await show();
    sendState();
    analytics.track('subtitle_on', { lang: lang || 'file' });
    return ok ? { ok: true, count: cues.length } : { ok: true, count: cues.length, noVideo: true };
  };

  // A new page: the subtitle belongs to the old film
  ui.siteOn('did-navigate', () => { if (current) { current = null; sendState(); } });
  // Players often (re)load their frame after the page: show the subtitle there again
  ui.siteOn('did-frame-finish-load', (_e, isMain) => { if (current && !isMain) setTimeout(() => show().catch(() => {}), 1500); });

  // What is playing: film name, year and episode, to fill in the search
  // (page metadata, the TMDB id in the address and the user's TMDB key: services/now-playing.js)
  const info = async () => {
    const site = sites.find((s) => s === nav.current);
    const key = settings.tmdbKey;
    const info = await ui.wc.executeJavaScript(filmTitle.pageInfoScript, true).catch(() => null);
    const np = await nowPlaying({
      url: ui.wc.getURL(), title: ui.wc.getTitle(), info, siteName: site && site.name,
      tmdbDetails: key ? (kind, id) => tmdbDetails(kind, id, key) : null,
      tmdbSearch: key ? (name) => searchTmdb(name, key, 'en') : null,
    });
    return {
      query: np.query,
      year: np.year || null,
      season: np.season,
      episode: np.episode,
      tmdb: np.tmdb,
      lang: settings.subtitleLang || sub.osLang(settings.language),
      hasKey: !!settings.opensubtitlesKey,
      state: state(),
    };
  };
  ipcMain.handle('subtitle-info', info);

  const search = async (q) => {
    const key = settings.opensubtitlesKey;
    if (!key) return { ok: false, error: 'key' };
    if (!q || typeof q.query !== 'string' || !q.query.trim()) return { ok: false, error: 'empty' };
    const lang = String(q.lang || 'en').slice(0, 10);
    settings.subtitleLang = lang;
    try {
      const results = await sub.searchSubtitles({
        query: q.query.trim(), lang, key,
        year: Number(q.year) || null, season: Number(q.season) || null, episode: Number(q.episode) || null,
        tmdb: q.tmdb && Number(q.tmdb.id) > 0 ? { kind: q.tmdb.kind === 'tv' ? 'tv' : 'movie', id: Number(q.tmdb.id) } : null,
      });
      return { ok: true, results: results.slice(0, 60) };
    } catch (e) {
      return { ok: false, error: e.message === 'key' ? 'key' : 'network' };
    }
  };
  ipcMain.handle('subtitle-search', (_e, q) => search(q));

  const download = async (r) => {
    const key = settings.opensubtitlesKey;
    if (!key || !r || !Number(r.fileId)) return { ok: false, error: 'key' };
    try {
      const bytes = await sub.downloadSubtitle({ fileId: r.fileId, key });
      return await use(sub.parseSubtitles(sub.decodeSubtitle(bytes, r.lang)), String(r.release || '').slice(0, 120), String(r.lang || ''));
    } catch (e) {
      return { ok: false, error: ['key', 'quota'].includes(e.message) ? e.message : 'network' };
    }
  };
  ipcMain.handle('subtitle-download', (_e, r) => download(r));

  // filePath: tests only; normally a dialog asks
  ipcMain.handle('subtitle-file', async (e, filePath) => {
    if (!filePath) {
      const r = await dialog.showOpenDialog(BrowserWindow.fromWebContents(e.sender) || ui.win, {
        title: t('subtitleFile'), properties: ['openFile'],
        filters: [{ name: t('subtitles'), extensions: ['srt', 'vtt'] }],
      });
      if (r.canceled || !r.filePaths.length) return { ok: false };
      filePath = r.filePaths[0];
    }
    try {
      if (fs.statSync(filePath).size > MAX_FILE) return { ok: false, error: 'empty' };
      // "Film.tr.srt" says its language; otherwise the encoding is guessed
      const m = /\.([a-z]{2}(?:-[a-z]{2})?)\.(?:srt|vtt)$/i.exec(filePath);
      const text = sub.decodeSubtitle(fs.readFileSync(filePath), m ? m[1].toLowerCase() : '');
      return await use(sub.parseSubtitles(text), require('path').basename(filePath), '');
    } catch {
      return { ok: false, error: 'empty' };
    }
  });

  // Shift by seconds (subtitle early / late)
  ipcMain.handle('subtitle-offset', async (_e, delta) => {
    if (!current) return state();
    current.offset = Math.max(-600, Math.min(600, Math.round((current.offset + (Number(delta) || 0)) * 10) / 10));
    await show();
    sendState();
    return state();
  });
  const off = async () => {
    if (current) { current = null; await show(); sendState(); }
    return state();
  };
  ipcMain.handle('subtitle-off', off);

  return { active: () => !!current, info, search, download, off, state };
}

module.exports = { registerSubtitles };
