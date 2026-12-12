// Takes the README screenshots (docs/screenshots) with the real app, live sites and sample
// library data, using The Loss of Sexual Innocence (1999) as the example film. Linux, under Xvfb:
//   TMDB_KEY=<your TMDB key> xvfb-run -a -s "-screen 0 1400x860x24" npx electron scripts/readme-screenshots.js
// Needs ImageMagick (import). Search results come from live sites, so check every image
// before committing it. ONLY_SEARCH=1 takes only search.png.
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

async function poster(title, year) {
  const auth = tmdbKey.length > 40 ? { headers: { Authorization: 'Bearer ' + tmdbKey } } : {};
  const q = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(title)}&year=${year}` + (tmdbKey.length > 40 ? '' : '&api_key=' + tmdbKey);
  try { const r = await (await fetch(q, auth)).json(); const p = r.results && r.results[0] && r.results[0].poster_path; return p ? 'https://image.tmdb.org/t/p/w342' + p : ''; } catch { return ''; }
}

const { app, ipcMain, webContents, BrowserWindow, Menu } = require('electron');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (name) => { execFileSync('import', ['-window', 'root', path.join(OUT, name + '.png')]); console.log('shot', name); };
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

  require(path.join(APP, 'src/main/index.js'));
  await app.whenReady();
  await wait(5000);
  const win = BrowserWindow.getAllWindows().find((w) => w.webContents.getURL().includes('/renderer/toolbar.html')) || BrowserWindow.getAllWindows()[0];
  win.setBounds({ x: 0, y: 0, width: 1400, height: 860 });
  await wait(1500);
  const tb = win.webContents;

  // Search
  await tb.executeJavaScript('api.toggleSearch(true)'); await wait(1500);
  const sp = page('search');
  await sp.executeJavaScript(`document.getElementById('q').value = ${JSON.stringify(FILM)}; document.getElementById('form').requestSubmit();`);
  await wait(110000);
  await sp.executeJavaScript('window.scrollTo(0, 0)'); await wait(1000);
  shot('search');

  // Where to watch
  if (process.env.ONLY_SEARCH) { app.exit(0); return; }
  await sp.executeJavaScript("document.querySelector('#tmdbList > *').click()");
  await wait(4000);
  shot('where-to-watch');

  // Main: open the film on the first site that has it
  const opened = await sp.executeJavaScript("(() => { const r = document.querySelector('#whereList > *'); if (r) r.click(); return !!r; })()");
  console.log('opened from where list', opened);
  await wait(15000);
  // Dismiss the site's own onboarding tip so the page is visible
  const view = webContents.getAllWebContents().find((c) => /^https?:/.test(c.getURL()) && c.getURL().includes('atlantic') ) || webContents.getAllWebContents().find((c) => /^https?:/.test(c.getURL()));
  if (view) { try { await view.executeJavaScript("(() => { for (const b of document.querySelectorAll('button')) if (/^\\s*skip\\s*$/i.test(b.textContent)) { b.click(); return true; } return false; })()"); } catch {} }
  await wait(1500);
  shot('main');

  // Command palette
  const find = (items, acc) => { for (const it of items) { if (it.accelerator === acc) return it; const s = it.submenu && find(it.submenu.items, acc); if (s) return s; } return null; };
  find(Menu.getApplicationMenu().items, 'CmdOrCtrl+P').click(); await wait(1200);
  const pp = page('palette');
  await pp.executeJavaScript("(() => { const i = document.querySelector('input'); i.value = 'innocence'; i.dispatchEvent(new Event('input', { bubbles: true })); })()");
  await wait(1000);
  shot('palette');
  await pp.executeJavaScript('api.paletteClose()'); await wait(600);

  // Library
  await tb.executeJavaScript("api.togglePanel('library', true)"); await wait(1500);
  const lp = page('library');
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=continue]').click()"); await wait(1200);
  shot('library');

  // Statistics, light theme
  await tb.executeJavaScript("api.setSetting('theme', 'light')"); await wait(1200);
  await lp.executeJavaScript("document.querySelector('.lib-nav[data-list=stats]').click()"); await wait(1500);
  shot('statistics');
  await tb.executeJavaScript("api.setSetting('theme', 'dark')"); await wait(1000);

  // Settings
  await tb.executeJavaScript("api.togglePanel('library', false)"); await wait(800);
  ipcMain.emit('open-settings'); await wait(2500);
  const st = page('settings');
  const sw = BrowserWindow.fromWebContents(st);
  sw.setBounds({ x: 290, y: 50, width: 820, height: 760 }); await wait(800);
  shot('settings');

  // Parental lock
  await st.executeJavaScript("api.lockSetPin('2468')"); await wait(500);
  await st.executeJavaScript("api.lockGroups(['liveTv','liveSports','sportsReplays','watchParties'])"); await wait(500);
  st.reload(); await wait(2500);
  await st.executeJavaScript("document.querySelector('[data-section=sec-privacy]').click()"); await wait(1200);
  shot('parental-lock');
  app.exit(0);
})().catch((e) => { console.error(e); app.exit(1); });
