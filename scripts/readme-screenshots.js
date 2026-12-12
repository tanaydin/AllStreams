// Takes the README screenshots (docs/screenshots) with the real app, live sites and sample
// library data, using The Loss of Sexual Innocence (1999) as the example film. Linux (X11), either
// on the desktop, where the app stays visible, above the other windows, while it works:
//   TMDB_KEY=<your TMDB key> npx electron scripts/readme-screenshots.js
// or out of sight under Xvfb:
//   TMDB_KEY=<your TMDB key> xvfb-run -a -s "-screen 0 1400x860x24" npx electron scripts/readme-screenshots.js
// Each image is the app window's area of the screen; one whose toolbar strip does not match what
// the app drew (another window in the way) is deleted. Needs ImageMagick (import, compare). Search results,
// episode dates and recommendations come from live sites and TMDB, so check every image before
// committing it. ONLY_SEARCH=1 takes only search.png; SHOTS=series,discover takes only those (a
// search runs only for search, where-to-watch and main).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const APP = path.join(__dirname, '..'); const OUT = process.env.SHOT_DIR || path.join(APP, 'docs', 'screenshots');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-readme-'));
process.env.ALLSTREAMS_USER_DATA = dataDir;
process.env.ALLSTREAMS_GA_ID = ''; process.env.ALLSTREAMS_GA_SECRET = '';
const tmdbKey = process.env.TMDB_KEY || '';
if (!tmdbKey) console.warn('TMDB_KEY is not set: no posters, TMDB matches or "where to watch"');
const W = (f, d) => fs.writeFileSync(path.join(dataDir, f), JSON.stringify(d));
const H = 3600e3, D = 24 * H, now = Date.now();
const FILM = 'The Loss of Sexual Innocence';

const tmdb = async (p, params = {}) => {
  const u = new URL('https://api.themoviedb.org/3' + p);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  if (tmdbKey.length <= 40) u.searchParams.set('api_key', tmdbKey);
  const r = await fetch(u, tmdbKey.length > 40 ? { headers: { Authorization: 'Bearer ' + tmdbKey } } : {});
  if (!r.ok) throw new Error('TMDB ' + r.status);
  return r.json();
};
// Series being watched, with the newest aired and next episode from TMDB (what the new-episode
// check stores), so Library → Series and Calendar show real dates. behind: episodes the user is
// behind the newest one (1 shows the "New" tag).
const SHOWS = [['The Simpsons', 1], ['Family Guy', 0], ['Grey\'s Anatomy', 1], ['Law & Order: Special Victims Unit', 0],
  ['Abbott Elementary', 0], ['Tracker', 0], ['Saturday Night Live', 0], ['Bob\'s Burgers', 0]];
async function seriesData() {
  if (!tmdbKey) return [];
  const { mapEpisode } = require(path.join(APP, 'src/main/services/tmdb.js'));
  const sites = ['Catflix', 'Rive', 'Vumeto'];
  const out = [];
  for (const [name, behind] of SHOWS) {
    try {
      const hit = ((await tmdb('/search/tv', { query: name })).results || [])[0];
      if (!hit) continue;
      const show = await tmdb(`/tv/${hit.id}`);
      const latest = mapEpisode(show.last_episode_to_air);
      if (!latest) continue;
      const next = mapEpisode(show.next_episode_to_air);
      const episode = Math.max(1, latest.episode - behind);
      const site = sites[out.length % sites.length];
      const slug = show.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      out.push({ key: show.name.toLowerCase() + '|' + site, name: show.name, site, img: hit.poster_path ? 'https://image.tmdb.org/t/p/w342' + hit.poster_path : '',
        season: latest.season, episode, url: `https://catflix.mov/tv/${slug}/${latest.season}/${episode}`, title: `${show.name} S${latest.season}E${episode}`,
        watched: [latest.season + 'x' + episode], updatedAt: now - out.length * 7 * H, tmdbId: hit.id, latest, next, checkedAt: now });
      console.log('series', show.name, 'latest', latest.air, 'next', next ? next.air : '-');
    } catch (e) { console.warn('series', name, e.message); }
  }
  return out;
}

async function poster(title, year) {
  const auth = tmdbKey.length > 40 ? { headers: { Authorization: 'Bearer ' + tmdbKey } } : {};
  const q = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(title)}&year=${year}` + (tmdbKey.length > 40 ? '' : '&api_key=' + tmdbKey);
  try { const r = await (await fetch(q, auth)).json(); const p = r.results && r.results[0] && r.results[0].poster_path; return p ? 'https://image.tmdb.org/t/p/w342' + p : ''; } catch { return ''; }
}

const { app, ipcMain, webContents, BrowserWindow, Menu } = require('electron');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// The app window's content area of the screen (dialogs on top of it included, no window frame)
let area = null, toolbar = null;
const want = (name) => !process.env.SHOTS || process.env.SHOTS.split(',').includes(name);
// Waits until fn() is true in a page (at most ms)
const until = async (wc, fn, ms = 20000) => { for (let t = 0; t < ms; t += 500) { if (await wc.executeJavaScript(fn).catch(() => false)) return true; await wait(500); } return false; };
const TOOLBAR_H = 40;
async function shot(name) {
  if (!want(name)) return;
  const file = path.join(OUT, name + '.png');
  execFileSync('import', ['-window', 'root', '-crop', `${area.width}x${area.height}+${area.x}+${area.y}`, '+repage', file]);
  // The toolbar strip on the screen must be the app's own toolbar: anything else on top of the
  // window (another app, a notification) would end up in the README
  const own = path.join(dataDir, 'toolbar.png'), strip = path.join(dataDir, 'strip.png');
  fs.writeFileSync(own, (await toolbar.capturePage({ x: 0, y: 0, width: area.width, height: TOOLBAR_H })).resize({ width: area.width, height: TOOLBAR_H }).toPNG());
  execFileSync('convert', [file, '-crop', `${area.width}x${TOOLBAR_H}+0+0`, '+repage', strip]);
  let diff = 1;
  try { execFileSync('compare', ['-metric', 'AE', '-fuzz', '12%', own, strip, 'null:'], { stdio: 'pipe' }); diff = 0; }
  catch (e) { diff = Number(String(e.stderr).trim().split(' ')[0]) / (area.width * TOOLBAR_H) || 1; }
  if (process.env.SHOT_DEBUG) { fs.copyFileSync(own, path.join(process.env.SHOT_DEBUG, name + '-app.png')); fs.copyFileSync(strip, path.join(process.env.SHOT_DEBUG, name + '-screen.png')); fs.copyFileSync(file, path.join(process.env.SHOT_DEBUG, name + '-full.png')); }
  if (diff > 0.03) { fs.unlinkSync(file); console.warn(`SKIPPED ${name}: the window was covered (${Math.round(diff * 100)}% of the toolbar differs)`); return; }
  console.log('shot', name);
}
const page = (name) => webContents.getAllWebContents().find((c) => c.getURL().includes(`/renderer/${name}.html`));

(async () => {
  const films = [
    [FILM, 1999, 'Catflix', 2140, 6360],
    ['Leaving Las Vegas', 1995, 'Rive', 0, 6660],
    ['Timecode', 2000, 'Vumeto', 3010, 5820],
    ['Miss Julie', 1999, 'Catflix', 0, 0],
    ['One Night Stand', 1997, 'Rive', 0, 0],
    ['Stormy Monday', 1988, 'Vumeto', 0, 0],
  ];
  const items = [];
  for (const [t, y, site, pos, dur] of films) {
    const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    items.push({ title: `${t} (${y})`, url: `https://${site === 'Catflix' ? 'catflix.mov' : site === 'Rive' ? 'www.rivestream.app' : 'vumeto.live'}/movie/${slug}-${y}`, site, img: await poster(t, y), pos, dur });
  }
  W('settings.json', { language: 'en', theme: 'dark', startup: 'first', adblock: true, tmdbKey, checkUpdates: false, analytics: true, searchView: 'sites' });
  W('favorites.json', ['Vumeto', 'Catflix', 'Rive', 'Flixer']);
  W('history.json', items.slice(0, 3).map((it, i) => ({ url: it.url, title: it.title, site: it.site, img: it.img, position: it.pos, duration: it.dur, watchedAt: now - (i * 20 + 1) * H })));
  W('library.json', {
    saved: [items[3], items[4], items[5]].map((it, i) => ({ title: it.title, url: it.url, site: it.site, img: it.img, addedAt: now - i * D })),
    playlists: [{ id: 'figgis', name: 'Mike Figgis', items: [0, 1, 2, 3].map((i) => ({ title: items[i].title, url: items[i].url, site: items[i].site, img: items[i].img, addedAt: now })) }],
  });
  const days = {}; const mins = [95, 40, 0, 128, 62, 110, 74, 30, 55, 88];
  mins.forEach((m, i) => { const d = new Date(now - i * D); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (m) days[k] = { sec: m * 60, finished: m > 90 ? 1 : 0, sites: { Catflix: m * 30, Rive: m * 18, Vumeto: m * 12 } }; });
  W('stats.json', { days });
  W('series.json', await seriesData());

  // Every app window stays above the other windows while the screenshots are taken
  app.on('browser-window-created', (_e, w) => w.setAlwaysOnTop(true, 'screen-saver'));
  require(path.join(APP, 'src/main/index.js'));
  await app.whenReady();
  await wait(5000);
  const win = BrowserWindow.getAllWindows().find((w) => w.webContents.getURL().includes('/renderer/toolbar.html')) || BrowserWindow.getAllWindows()[0];
  // On a desktop: in front of the other windows, all of it on the screen
  win.setContentBounds({ x: 60, y: 60, width: 1400, height: 860 });
  for (const w of BrowserWindow.getAllWindows()) w.setAlwaysOnTop(true, 'screen-saver');
  win.show(); win.moveTop(); win.focus();
  await wait(1500);
  area = win.getContentBounds();
  toolbar = win.webContents;
  console.log('window area', JSON.stringify(area));
  const tb = win.webContents;

  // Search
  const searching = ['search', 'where-to-watch', 'main'].some(want);
  if (searching) {
  await tb.executeJavaScript('api.toggleSearch(true)'); await wait(1500);
  const sp = page('search');
  await sp.executeJavaScript(`document.getElementById('q').value = ${JSON.stringify(FILM)}; document.getElementById('form').requestSubmit();`);
  await wait(110000);
  await sp.executeJavaScript('window.scrollTo(0, 0)'); await wait(1000);
  await shot('search');

  // Where to watch
  if (process.env.ONLY_SEARCH) { app.exit(0); return; }
  await sp.executeJavaScript("document.querySelector('#tmdbList > *').click()");
  await wait(4000);
  await shot('where-to-watch');

  // Main: open the film on the first site that has it
  const opened = await sp.executeJavaScript("(() => { const r = document.querySelector('#whereList > *'); if (r) r.click(); return !!r; })()");
  console.log('opened from where list', opened);
  await wait(15000);
  // Dismiss the site's own onboarding tip so the page is visible
  const view = webContents.getAllWebContents().find((c) => /^https?:/.test(c.getURL()) && c.getURL().includes('atlantic') ) || webContents.getAllWebContents().find((c) => /^https?:/.test(c.getURL()));
  if (view) { try { await view.executeJavaScript("(() => { for (const b of document.querySelectorAll('button')) if (/^\\s*skip\\s*$/i.test(b.textContent)) { b.click(); return true; } return false; })()"); } catch {} }
  await wait(1500);
  await shot('main');

  }

  // Command palette
  const find = (items, acc) => { for (const it of items) { if (it.accelerator === acc) return it; const s = it.submenu && find(it.submenu.items, acc); if (s) return s; } return null; };
  find(Menu.getApplicationMenu().items, 'CmdOrCtrl+P').click(); await wait(1200);
  const pp = page('palette');
  await pp.executeJavaScript("(() => { const i = document.querySelector('input'); i.value = 'innocence'; i.dispatchEvent(new Event('input', { bubbles: true })); })()");
  await wait(1000);
  await shot('palette');
  await pp.executeJavaScript('api.paletteClose()'); await wait(600);

  // Library
  await tb.executeJavaScript("api.togglePanel('library', true)"); await wait(1500);
  const lp = page('library');
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=continue]').click()"); await wait(1200);
  await shot('library');

  // Series, release calendar and "For you" recommendations (TMDB)
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=series]').click()"); await wait(1000);
  await until(lp, "[...document.querySelectorAll('.series-thumb img')].every((i) => i.complete && i.naturalWidth)", 15000);
  await shot('series');
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=calendar]').click()"); await wait(1500);
  await shot('calendar');
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=discover]').click()");
  await until(lp, "document.querySelectorAll('#discoverGrid img, #discover .result img').length > 6", 30000);
  await wait(3000); // posters
  await shot('discover');

  // Statistics, light theme
  await tb.executeJavaScript("api.setSetting('theme', 'light')"); await wait(1200);
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=stats]').click()"); await wait(1500);
  await shot('statistics');
  await tb.executeJavaScript("api.setSetting('theme', 'dark')"); await wait(1000);

  // Settings
  await tb.executeJavaScript("api.togglePanel('library', false)"); await wait(800);
  ipcMain.emit('open-settings'); await wait(2500);
  const st = page('settings');
  const sw = BrowserWindow.fromWebContents(st);
  sw.setBounds({ x: area.x + 290, y: area.y + 50, width: 820, height: 760 }); sw.moveTop(); await wait(800);
  await shot('settings');

  // Parental lock
  await st.executeJavaScript("api.lockSetPin('2468')"); await wait(500);
  await st.executeJavaScript("api.lockGroups(['liveTv','liveSports','sportsReplays','watchParties'])"); await wait(500);
  st.reload(); await wait(2500);
  await st.executeJavaScript("document.querySelector('[data-section=sec-privacy]').click()"); await wait(1200);
  await shot('parental-lock');
  app.exit(0);
})().catch((e) => { console.error(e); app.exit(1); });
