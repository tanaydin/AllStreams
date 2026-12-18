// End-to-end smoke test: starts the real app with a temporary data folder and no network,
// then checks that every local page loads without script errors and the main UI works.
// Run: npm run test:e2e   (on Linux CI wrap it in xvfb-run)
const fs = require('fs');
const os = require('os');
const path = require('path');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-e2e-'));
process.env.ALLSTREAMS_USER_DATA = dataDir;
process.env.ALLSTREAMS_GA_ID = '';     // never send statistics from tests
process.env.ALLSTREAMS_GA_SECRET = '';
process.env.ALLSTREAMS_TORRENT_OFFLINE = '1'; // no DHT / trackers: torrents never reach the network
// Sync folder (Settings → Sync): "Sync now" must write the profile's file there
const syncDir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-e2e-sync-'));
fs.writeFileSync(path.join(dataDir, 'sync.json'), JSON.stringify({ folder: syncDir }));
// A site check result with response times, shown next to the sites in settings
fs.writeFileSync(path.join(dataDir, 'site-health.json'), JSON.stringify({ checkedAt: Date.now(), sites: { Catflix: { s: 'ok', ms: 420 }, Vumeto: { s: 'ok', ms: 4800 },
  SweetFox: { s: 'down' }, FlyStream: { s: 'moved', host: 'elsewhere.example', ms: 900 } } }));
// creditsLead 15: the fake episode is 100 s long, the countdown must wait for its very end
fs.writeFileSync(path.join(dataDir, 'settings.json'), JSON.stringify({ language: 'en', startup: 'first', adblock: false, creditsLead: 15 }));
// One series being watched
fs.writeFileSync(path.join(dataDir, 'series.json'), JSON.stringify([{ key: 'dark|Catflix', name: 'Dark', site: 'Catflix', img: '',
  season: 2, episode: 5, url: 'https://catflix.su/watch/dark-s02e05', title: 'Dark S02E05', watched: ['2x5'], updatedAt: Date.now() }]));

const { app, BrowserWindow, ipcMain, webContents, session, Menu } = require('electron');

const errors = [];
const checks = [];
// Each result is printed at once, so a run that hangs shows where it stopped
const line = (c) => `${c.ok ? 'ok    ' : 'FAIL  '} ${c.name}${c.info ? '  (' + c.info + ')' : ''}`;
const check = (name, ok, info = '') => { const c = { name, ok: !!ok, info }; checks.push(c); console.log(line(c)); };
// A step that never returns (a native dialog, a page that does not answer) fails the run
// instead of hanging the CI job
const WATCHDOG_MS = 6 * 60 * 1000;
setTimeout(() => {
  console.log(`FAIL   timed out after ${WATCHDOG_MS / 60000} min; last check: ${checks.length ? checks[checks.length - 1].name : 'none'}`);
  console.log('E2E FAILED');
  process.exit(1);
}, WATCHDOG_MS).unref();

app.on('web-contents-created', (_e, wc) => {
  wc.on('console-message', (ev) => {
    if (ev.level === 'error' && wc.getURL().includes('/src/renderer/')) errors.push(path.basename(wc.getURL().split(/[?#]/)[0], '.html') + ': ' + ev.message);
  });
});

require('../../src/main/index.js');

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Resolves true as soon as cond() is true, false after ms
const until = async (cond, ms) => { for (const end = Date.now() + ms; Date.now() < end; await wait(250)) if (cond()) return true; return !!cond(); };
const page = (name) => webContents.getAllWebContents().find((c) => c.getURL().includes(`/renderer/${name}.html`));

app.whenReady().then(async () => {
  // No network: sites and the ad blocker list fail fast, nothing leaves the machine
  // (the site check uses its own session: blocked too)
  for (const ses of [session.defaultSession, session.fromPartition('health-check')]) {
    ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] }, (_d, cb) => cb({ cancel: true }));
  }
  let code = 1;
  try {
    // The ad blocker lists are downloaded before the window opens: that can take a while
    await until(() => BrowserWindow.getAllWindows().some((w) => w.webContents.getURL().includes('/renderer/toolbar.html')), 60000);
    await wait(3000);
    const win = BrowserWindow.getAllWindows().find((w) => w.webContents.getURL().includes('/renderer/toolbar.html'));
    check('main window', win && !win.isDestroyed());
    const tb = win.webContents;
    const optionCount = await tb.executeJavaScript("document.querySelectorAll('#sites option').length");
    check('site list filled', optionCount > 100, optionCount + ' options');
    const overflow = await tb.executeJavaScript("(() => { const b = document.querySelector('.bar'); return b.scrollWidth - b.clientWidth; })()");
    check('toolbar fits on one line', overflow <= 0, 'overflow ' + overflow);

    // Hidden panels can take longer than the 5 s above on slow machines (macOS CI): wait for them
    for (const p of ['search', 'library']) check(p + ' panel loaded', await until(() => page(p) && !page(p).isLoading(), 20000));
    await tb.executeJavaScript("api.togglePanel('library', true)");
    await wait(500);
    check('library opens on "continue watching"', await page('library').executeJavaScript("document.querySelector('.lib-nav.active').dataset.list === 'continue'"));

    ipcMain.emit('open-settings');
    // A new window can take a while on slow machines (macOS CI)
    await until(() => page('settings') && !page('settings').isLoading(), 20000);
    await wait(500);
    const settings = page('settings');
    check('settings window opens', !!settings);
    if (settings) {
      check('settings: site tree', await settings.executeJavaScript("document.querySelectorAll('.site-group-row').length > 5"));
      const speeds = await settings.executeJavaScript("[...document.querySelectorAll('.site-row .speed-tag')].map((x) => x.className.split(' ').pop() + ' ' + x.textContent).join('|')");
      check('settings: site check response times shown', /fast ⏱ 0\.4 s/.test(speeds) && /slow ⏱ 4\.8 s/.test(speeds), speeds);
      // One click turns off the sites the check found down or moved; "undo" turns them back on
      const { settings: st } = require('../../src/main/settings');
      const btnText = await settings.executeJavaScript("(() => { const b = document.getElementById('healthDisable'); return b.hidden ? '' : b.textContent; })()");
      await settings.executeJavaScript("document.getElementById('healthDisable').click()");
      await wait(500);
      const off = ['SweetFox', 'FlyStream'].every((n) => st.disabledSites.includes(n));
      await settings.executeJavaScript("document.getElementById('healthDisable').click()");
      await wait(500);
      const back = !st.disabledSites.includes('SweetFox') && !st.disabledSites.includes('FlyStream');
      check('settings: turn off problem sites, then undo', btnText === 'Turn off 2 problem sites' && off && back, `${btnText} | off ${off} | back ${back}`);
      // "↻ N" checks only the problem sites again (no network here, so they stay down); the
      // other results and the time of the full check are kept
      const healthSvc = require('../../src/main/services/site-health');
      const before = healthSvc.info().checkedAt;
      const again = await settings.executeJavaScript("(() => { const b = document.getElementById('healthRecheck'); return b.hidden ? '' : b.textContent; })()");
      await settings.executeJavaScript("document.getElementById('healthRecheck').click()");
      await until(() => !healthSvc.info().running, 30000);
      await wait(300);
      const kept = healthSvc.status('Catflix').ms === 420 && healthSvc.info().checkedAt === before;
      const rechecked = healthSvc.status('SweetFox').s === 'down' && healthSvc.status('FlyStream').s === 'down';
      check('settings: re-check only the problem sites', again === '↻ 2' && kept && rechecked, `${again} | kept ${kept} | rechecked ${rechecked}`);
      check('settings: profiles', await settings.executeJavaScript("document.querySelectorAll('.profile-row').length === 1"));
      // No network here, so a manual update check must end in "could not check"
      await settings.executeJavaScript("document.getElementById('checkUpdate').click()");
      await wait(3000);
      const status = await settings.executeJavaScript("document.getElementById('updateStatus').textContent");
      check('settings: manual update check answers', status === 'Could not check for updates.', JSON.stringify(status));
      await settings.executeJavaScript("document.getElementById('syncNow').click()");
      await wait(1500);
      let synced = null;
      try { synced = JSON.parse(fs.readFileSync(path.join(syncDir, 'AllStreams-sync.json'), 'utf8')); } catch { /* missing */ }
      check('settings: sync writes the sync file', synced && synced.format === 'allstreams-sync' && synced.files['series.json'].length === 1);
      check('settings: sync status shown', await settings.executeJavaScript("document.getElementById('syncStatus').textContent.includes('last synced')"));
    }
    // Player keys and next episode on a local page with a fake video
    const settingsWin = BrowserWindow.getAllWindows().find((w) => w.webContents === settings);
    if (settingsWin) settingsWin.close();
    await tb.executeJavaScript("api.togglePanel('library', false)");
    const site = win.contentView.children[0].webContents;
    await site.loadFile(path.join(__dirname, 'fixtures', 'episode.html'));
    site.focus();
    site.sendInputEvent({ type: 'keyDown', keyCode: 'Right', modifiers: ['control'] });
    await wait(800);
    check('Ctrl+Right seeks 10 s', (await site.executeJavaScript('document.getElementById("v").currentTime')) === 60);
    site.sendInputEvent({ type: 'keyDown', keyCode: ']', modifiers: ['control'] });
    await wait(800);
    check('Ctrl+] speeds up', (await site.executeJavaScript('document.getElementById("v").playbackRate')) === 1.25);
    // Volume past 100%: Ctrl+Up at full volume boosts through Web Audio, Ctrl+Down takes it back
    await site.executeJavaScript('document.getElementById("v").volume = 1');
    site.sendInputEvent({ type: 'keyDown', keyCode: 'Up', modifiers: ['control'] });
    await wait(800);
    const boosted = await tb.executeJavaScript("document.getElementById('toast').textContent");
    site.sendInputEvent({ type: 'keyDown', keyCode: 'Down', modifiers: ['control'] });
    await wait(800);
    const unboosted = await tb.executeJavaScript("document.getElementById('toast').textContent");
    check('Ctrl+Up past 100% boosts the volume, Ctrl+Down takes it back', /125%/.test(boosted) && /100%/.test(unboosted), boosted + ' | ' + unboosted);
    // Switching to another screen pauses the playing video
    await site.executeJavaScript('document.getElementById("v").play()');
    await tb.executeJavaScript("api.togglePanel('library', true)");
    await wait(800);
    check('opening a panel pauses the video', await site.executeJavaScript('document.getElementById("v").paused'));
    await tb.executeJavaScript("api.togglePanel('library', false)");
    await wait(300);
    await site.executeJavaScript('document.getElementById("v").play()');
    tb.focus();
    await tb.executeJavaScript("document.getElementById('searchInput').focus()");
    await wait(500);
    check('focusing the search box does not pause the video', !(await site.executeJavaScript('document.getElementById("v").paused')));
    await tb.executeJavaScript("document.getElementById('searchInput').value = 'dune'; document.getElementById('searchForm').requestSubmit()");
    await wait(1000);
    check('running a search pauses the video', await site.executeJavaScript('document.getElementById("v").paused'));
    // Subtitles from a local file are shown on the video, shifted, and turned off
    const srt = path.join(dataDir, 'film.srt');
    fs.writeFileSync(srt, Buffer.from('1\r\n00:00:02,000 --> 00:00:04,000\r\n\xdeimdi ba\xfel\xfdyoruz\r\n\r\n2\r\n00:00:05,000 --> 00:00:06,000\r\nSon\r\n', 'latin1'));
    const subOn = await tb.executeJavaScript('api.subtitleFile(' + JSON.stringify(srt) + ')');
    const trackInfo = () => site.executeJavaScript("(() => { const t = document.getElementById('v').__allstreamsTrack; const c = t && t.cues; return t ? t.mode + '|' + (c ? c.length : 0) + '|' + (c && c[0] && c[0].startTime) + '|' + (c && c[0] && c[0].text) : 'none'; })()");
    check('subtitle file shown on the video (legacy encoding decoded)', subOn.ok && (await trackInfo()) === 'showing|2|2|Şimdi başlıyoruz', JSON.stringify(subOn) + ' ' + await trackInfo());
    await tb.executeJavaScript('api.subtitleOffset(0.5)');
    check('subtitle timing shifts', (await trackInfo()).startsWith('showing|2|2.5|'), await trackInfo());
    await tb.executeJavaScript('api.subtitleOff()');
    check('subtitles turned off', (await trackInfo()).startsWith('disabled|0'), await trackInfo());
    await tb.executeJavaScript("api.searchStop(); api.togglePanel('search', false)");
    await wait(300);
    site.focus();
    await site.executeJavaScript('document.getElementById("v").currentTime = 92');
    await wait(6000);
    check('next-episode countdown shown', await tb.executeJavaScript("!document.getElementById('nextEp').hidden"));
    await tb.executeJavaScript("document.getElementById('nextGo').click()");
    await wait(1000);
    check('"Play now" clicks the next-episode link', (await site.executeJavaScript('document.title')) === 'clicked-next');

    // Intro skip: the site's "Skip Intro" button is clicked, "Skip Ad" is not; Ctrl+. skips 85 s
    await site.loadFile(path.join(__dirname, 'fixtures', 'intro.html'));
    // Checked every 2 s: on a busy machine the first check can come late
    let introTitle = '';
    for (const end = Date.now() + 8000; Date.now() < end && introTitle !== 'intro-skipped'; await wait(250)) introTitle = await site.executeJavaScript('document.title');
    check('"Skip intro" button clicked automatically', introTitle === 'intro-skipped', introTitle);
    site.focus();
    site.sendInputEvent({ type: 'keyDown', keyCode: '.', modifiers: ['control'] });
    await wait(800);
    check('Ctrl+. skips 85 s', (await site.executeJavaScript('document.getElementById("v").currentTime')) === 95);

    // Site pop-ups that open by themselves are closed; a search dialog is left open
    await site.loadFile(path.join(__dirname, 'fixtures', 'popup.html'));
    await wait(6000);
    const pops = await site.executeJavaScript("['welcome', 'notice', 'search'].map((id) => !!document.getElementById(id)).join() + '|' + (document.body.dataset.discord || '')");
    check('site pop-ups closed, search dialog kept, Discord link not clicked', pops === 'false,false,true|', pops);
    // A layer on top of the video is closed with its own ×; the player's controls are not touched
    await site.loadFile(path.join(__dirname, 'fixtures', 'overlay.html'));
    await wait(6000);
    const over = await site.executeJavaScript("[!!document.getElementById('ad'), document.body.dataset.cc || '', !!document.getElementById('note')].join()");
    check('pop-up on the video closed, player controls and plain layers kept', over === 'false,,true', over);
    // The "Download" arrow ad inside a player frame (no video yet): its plain × is clicked, the
    // Download link is not
    const pf = site.mainFrame.framesInSubtree.find((f) => f.url.endsWith('overlay-frame.html'));
    const frameAd = pf ? await pf.executeJavaScript("[!!document.getElementById('ad'), document.body.dataset.dl || ''].join()") : 'no frame';
    check('ad over the player frame closed with its ×, Download not clicked', frameAd === 'false,', frameAd);
    // Native alert / confirm boxes ("Verify you are not a bot.") never open, even from a fresh frame
    await site.loadFile(path.join(__dirname, 'fixtures', 'dialog.html'));
    await wait(1500);
    const dlg = await site.executeJavaScript('document.title');
    check('site dialogs never open; confirm() answers Cancel', dlg === 'confirm:false', dlg);

    // Theme
    ipcMain.emit('set-setting', {}, 'theme', 'light');
    await wait(800);
    check('light theme applied', (await tb.executeJavaScript('document.documentElement.dataset.theme')) === 'light');
    ipcMain.emit('set-setting', {}, 'theme', 'dark');

    // Command palette: Ctrl+P, type, Enter
    const findItem = (items, acc) => {
      for (const it of items) {
        if (it.accelerator === acc) return it;
        const sub = it.submenu && findItem(it.submenu.items, acc);
        if (sub) return sub;
      }
      return null;
    };
    const flat = (items) => items.flatMap((it) => [it, ...(it.submenu ? flat(it.submenu.items) : [])]);
    check('menu: check for updates', flat(Menu.getApplicationMenu().items).some((it) => it.label === 'Check for updates…'));
    // Ctrl+Shift+X closes the pop-up the automatic check left open (its × does nothing: hidden)
    findItem(Menu.getApplicationMenu().items, 'CmdOrCtrl+Shift+X').click();
    await wait(1500);
    const forced = await site.executeJavaScript("(() => { const el = document.getElementById('search'); return !el || getComputedStyle(el).display === 'none'; })()");
    check('Ctrl+Shift+X closes the remaining pop-up', forced === true);
    // …but a fixed player layer (an iframe, no close button) is not a pop-up
    await site.loadFile(path.join(__dirname, 'fixtures', 'player.html'));
    await wait(500);
    findItem(Menu.getApplicationMenu().items, 'CmdOrCtrl+Shift+X').click();
    await wait(1500);
    const player = await site.executeJavaScript("getComputedStyle(document.getElementById('theater')).display");
    check('Ctrl+Shift+X leaves a fixed player layer alone', player === 'block', player);
    findItem(Menu.getApplicationMenu().items, 'CmdOrCtrl+P').click();
    await wait(800);
    const pal = page('palette');
    await pal.executeJavaScript("document.getElementById('q').value = 'catfl'; document.getElementById('q').dispatchEvent(new Event('input'))");
    await wait(200);
    const firstHit = await pal.executeJavaScript("document.querySelectorAll('.palette-item')[1].textContent");
    check('palette finds a site', /Catflix/.test(firstHit), firstHit);
    await pal.executeJavaScript("document.querySelectorAll('.palette-item')[1].click()");
    await wait(800);
    const selected = await tb.executeJavaScript("document.getElementById('sites').selectedOptions[0].textContent");
    check('palette opens the site', /Catflix/.test(selected), selected);

    // Sleep timer started from the palette shows its badge in the toolbar
    findItem(Menu.getApplicationMenu().items, 'CmdOrCtrl+P').click();
    await wait(800);
    await page('palette').executeJavaScript("api.paletteRun('act:sleep-15')");
    await wait(500);
    const badge = await tb.executeJavaScript("document.getElementById('sleep').classList.contains('on') && document.getElementById('sleepLeft').textContent");
    check('sleep timer badge shows 15 min', badge === "15'", String(badge));

    // Search: "where to watch" and the year filter (fed with fake results; network is blocked)
    await tb.executeJavaScript("api.togglePanel('search', true)");
    await wait(500);
    const where = await page('search').executeJavaScript(`(() => {
      run = { id: 'e2e', q: 'Dune', total: 3, done: 3, found: 3, favs: new Set(), favOrder: [], ms: { 0: 1500, 1: 12000 }, results: [
        { site: 0, it: { title: 'Dune (2021) 1080p', url: 'https://a.example/1' } },
        { site: 1, it: { title: 'Dune (1984)', url: 'https://b.example/1' } },
        { site: 2, it: { title: 'Dune: Part Two', url: 'https://c.example/1' } },
        { site: 3, it: { title: 'Alien', url: 'https://d.example/1' } }] };
      tmdb = { items: [{ title: 'Dune', year: '2021', type: 'movie', genres: [878], overview: '' }], genres: { 878: 'Science Fiction' } };
      showWhere(tmdb.items[0]);
      const rows = [...document.querySelectorAll('.where-row')].map((r) => r.querySelector('.where-result').textContent);
      const tags = document.querySelectorAll('.where-tag').length;
      const quality = document.querySelectorAll('.where-quality').length, speeds = document.querySelectorAll('.where-row .speed-tag').length;
      closeWhere();
      renderFilters(); renderTmdb();
      const before = document.querySelectorAll('#tmdbList > *').length;
      const y = document.getElementById('yearFrom'); y.value = '2022'; y.dispatchEvent(new Event('input'));
      const after = document.querySelectorAll('#tmdbList > *').length;
      return { rows, tags, before, after, quality, speeds };
    })()`);
    check('where to watch lists exact match first, then other year and sequel', where.rows.join('|') === 'Dune (2021) 1080p|Dune (1984)|Dune: Part Two' && where.tags === 2, JSON.stringify(where));
    check('site comparison: quality badge and response times', where.quality === 1 && where.speeds === 2, JSON.stringify(where));
    check('year filter hides TMDB matches', where.before === 1 && where.after === 0, JSON.stringify(where));
    // "By title" view: each site chip shows how fast that site answered
    const chips = await page('search').executeJavaScript(`(async () => {
      const y = document.getElementById('yearFrom'); y.value = ''; y.dispatchEvent(new Event('input'));
      run.found = 4;
      setView('titles');
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const out = [...document.querySelectorAll('#titleGrid .site-chip')].map((c) => c.textContent).sort();
      setView('sites');
      return out;
    })()`);
    check('by-title view: response time next to the site', chips.some((c) => /1\.5 s/.test(c)) && chips.some((c) => /12 s/.test(c)), JSON.stringify(chips));

    // Official services: one line per kind, and a click on a service opens the TMDB page
    {
      const { shell } = require('electron');
      const realOpen = shell.openExternal;
      let opened = '';
      shell.openExternal = async (u) => { opened = u; };
      ipcMain.removeHandler('tmdb-providers');
      const chips = (n) => ['Netflix', 'Prime Video', 'Disney Plus', 'Apple TV Plus', 'Max', 'Paramount Plus', 'MUBI', 'BluTV'].slice(0, n).map((name) => ({ name, logo: '' }));
      ipcMain.handle('tmdb-providers', () => ({ link: 'https://www.themoviedb.org/movie/438631-dune/watch?locale=TR', country: 'TR', flatrate: chips(8), free: [], ads: [], rent: chips(3), buy: [] }));
      const legal = await page('search').executeJavaScript(`(async () => {
        showWhere({ id: 438631, title: 'Dune', year: '2021', type: 'movie', overview: '' });
        await new Promise((r) => setTimeout(r, 800));
        const rows = [...document.querySelectorAll('.where-legal-row')];
        const oneLine = rows.every((r) => r.getBoundingClientRect().height < 50);
        rows[1].querySelector('.provider').click();
        return rows.length + '|' + oneLine;
      })()`);
      await wait(500);
      check('official services: one line each, a click opens TMDB', legal === '2|true' && opened.startsWith('https://www.themoviedb.org/movie/438631'), `${legal} | ${opened}`);
      shell.openExternal = realOpen;
    }
    await tb.executeJavaScript("api.togglePanel('search', false)");

    // Series and discover views
    await tb.executeJavaScript("api.togglePanel('library', true)");
    await wait(500);
    await page('library').executeJavaScript("document.querySelector('[data-list=series]').click()");
    await wait(500);
    const series = await page('library').executeJavaScript(`(() => {
      const c = document.querySelector('.series-card');
      return c ? c.querySelector('.series-at').textContent + '|' + c.querySelectorAll('.series-actions button').length : '';
    })()`);
    check('series view lists the series with continue / next buttons', /2.*5/.test(series) && series.endsWith('|3'), series);
    // Calendar: without a TMDB key it asks for one instead of listing episodes
    await page('library').executeJavaScript("document.querySelector('[data-list=calendar]').click()");
    await wait(300);
    const cal = await page('library').executeJavaScript(`(() => [!document.getElementById('calendar').hidden,
      !document.getElementById('calendarKey').hidden, document.getElementById('calendarKeyText').textContent,
      document.querySelectorAll('.calendar-item').length].join('|'))()`);
    check('calendar view asks for the TMDB key', cal.startsWith('true|true|') && /TMDB/.test(cal) && cal.endsWith('|0'), cal);
    // Playlist shared by a friend: known-site items imported, the rest skipped
    const plFile = path.join(dataDir, 'friend.allstreams-playlist.json');
    fs.writeFileSync(plFile, JSON.stringify({ type: 'allstreams-playlist', version: 1, name: 'Friday night', items: [
      { title: 'Dune', url: 'https://catflix.mov/movie/dune', site: 'Catflix' },
      { title: 'Elsewhere', url: 'https://unknown.example/x', site: '' }] }));
    const imp = await page('library').executeJavaScript('api.playlistImport(' + JSON.stringify(plFile) + ')');
    await wait(500);
    const plShown = await page('library').executeJavaScript("[...document.querySelectorAll('#playlistNav .lib-nav')].map((b) => b.textContent).join('|')");
    check('playlist file imported; unknown-site item kept as pending', imp.ok && imp.count === 1 && imp.pending === 1 && imp.skipped === 0 && /Friday night/.test(plShown), JSON.stringify(imp) + ' ' + plShown);
    await page('library').executeJavaScript('view = ' + JSON.stringify(imp.id) + '; render()');
    const pend = await page('library').executeJavaScript("document.querySelectorAll('.result-cell.pending').length + '|' + !document.getElementById('retryPending').hidden");
    check('pending item shown with a retry button', pend === '1|true', pend);
    await page('library').executeJavaScript("document.querySelector('[data-list=discover]').click()");
    await wait(800);
    check('discover asks for a TMDB key when there is none', await page('library').executeJavaScript("!document.getElementById('discoverKey').hidden"));
    await tb.executeJavaScript("api.togglePanel('library', false)");

    // Statistics view
    await tb.executeJavaScript("api.togglePanel('library', true)");
    await page('library').executeJavaScript("document.querySelector('[data-list=stats]').click()");
    await wait(800);
    check('statistics view renders', await page('library').executeJavaScript("document.querySelectorAll('.stat-tile').length === 4 && document.querySelectorAll('.stat-col').length === 7"));
    await tb.executeJavaScript("api.togglePanel('library', false)");

    // Parental lock: hidden group, then the PIN unlocks settings
    const lock = require('../../src/main/lock');
    const bus = require('../../src/main/bus');
    lock.setPin('4821');
    lock.setLockedGroups(['anime']);
    lock.lockNow();
    bus.emit('sites-changed');
    await wait(800);
    const animeShown = await tb.executeJavaScript("[...document.querySelectorAll('#sites optgroup')].some((g) => /anime/i.test(g.label))");
    check('locked group hidden from the site list', !animeShown);
    ipcMain.emit('open-settings');
    await until(() => page('pin') && !page('pin').isLoading(), 20000);
    await wait(300);
    const pin = page('pin');
    check('settings ask for the PIN', !!pin && !page('settings'));
    if (pin) {
      const wrong = await pin.executeJavaScript("api.pinSubmit('0000')");
      check('wrong PIN rejected', wrong.ok === false);
      // The PIN window closes on success, so its pending call may never return
      await pin.executeJavaScript("api.pinSubmit('4821')").catch(() => {});
      await until(() => page('settings') && lock.isUnlocked(), 20000);
      check('right PIN opens settings', !!page('settings') && lock.isUnlocked());
    }

    // Statistics carry the country of the system's region setting, never a made-up value
    const { countryOf } = require('../../src/main/analytics');
    const sysCountry = countryOf(app.getLocaleCountryCode());
    check('analytics country from the region setting', countryOf('tr') === 'TR' && countryOf('419') === '' && countryOf('') === '' && /^([A-Z]{2})?$/.test(sysCountry), JSON.stringify(sysCountry));
    // A newer site list is used at once, without a restart: a new site shows up, a dropped one
    // goes, and every other site keeps its place (the toolbar's value is still the same site)
    {
      const catalog = require('../../src/main/catalog');
      const bus = require('../../src/main/bus');
      const curBefore = await tb.executeJavaScript("document.getElementById('sites').selectedOptions[0] && document.getElementById('sites').selectedOptions[0].textContent");
      const dropped = catalog.sites.find((s) => s.name !== 'Catflix' && !s.removed && catalog.isEnabled(s));
      const next = catalog.sites.filter((s) => !s.removed && s !== dropped).map((s) => ({ group: s.group, name: s.name, url: s.url, domains: [...s.domains] }));
      next.push({ group: 'movies', name: 'Live Added Site', url: 'https://live-added.example/', domains: ['live-added.example'] });
      const r = catalog.updateSites(next);
      bus.emit('sites-changed');
      await wait(1500);
      const names = await tb.executeJavaScript("[...document.querySelectorAll('#sites option')].map((o) => o.textContent)");
      const curAfter = await tb.executeJavaScript("document.getElementById('sites').selectedOptions[0] && document.getElementById('sites').selectedOptions[0].textContent");
      const shown = names.some((n) => n.includes('Live Added Site'));
      const gone = !names.some((n) => n.trim() === dropped.name);
      check('site list update applied without a restart', r.added === 1 && r.removed === 1 && shown && gone && curAfter === curBefore,
        `${JSON.stringify(r)} | new shown ${shown} | ${dropped.name} gone ${gone} | current ${curBefore} -> ${curAfter}`);
    }
    // Searches are kept on disk ("Remember searches", on by default) and come back after a restart
    const saved = (() => { try { return JSON.parse(fs.readFileSync(path.join(dataDir, 'searches.json'), 'utf8')); } catch { return null; } })();
    // A recent search is deleted with its ×
    {
      await tb.executeJavaScript("api.togglePanel('search', true)");
      await wait(500);
      const sp = page('search');
      const before = await sp.executeJavaScript("document.querySelectorAll('#recentChips .chip').length");
      await sp.executeJavaScript("document.querySelector('#recentChips .chip-del').click()");
      await wait(600);
      const after = await sp.executeJavaScript("document.querySelectorAll('#recentChips .chip').length");
      check('× on a recent search deletes it', before > 0 && after === before - 1, `${before} -> ${after}`);
      await tb.executeJavaScript("api.togglePanel('search', false)");
      await tb.executeJavaScript("api.searchStart('dune')");
      await wait(1500);
      await tb.executeJavaScript("api.searchStop(); api.togglePanel('search', false)");
      await wait(2500); // saved two seconds after a change
    }
    check('recent searches saved for the next start', !!saved && saved.searches.some((e) => e.begin.q === 'dune'), saved ? saved.searches.map((e) => e.begin.q).join() : 'no file');

    // A page opened from the search results offers the way back to them
    {
      const catflix = require('../../src/main/catalog').byName('Catflix');
      ipcMain.emit('open-result', {}, catflix, 'https://catflix.mov/movie/dune');
      await wait(800);
      const shown = await tb.executeJavaScript("!document.getElementById('toResults').hidden && !document.getElementById('back').disabled");
      await tb.executeJavaScript("document.getElementById('toResults').click()");
      await wait(800);
      const back = await tb.executeJavaScript("document.getElementById('searchForm').classList.contains('on') && document.getElementById('toResults').hidden");
      check('"Results" button returns from an opened result to the search results', shown && back, `${shown} | ${back}`);
      await tb.executeJavaScript("api.togglePanel('search', false)");
      await wait(300);
    }

    // Tabs: a second tab shows the tab strip, switching and closing work, one tab hides it again
    {
      const tabCount = () => tb.executeJavaScript("document.querySelectorAll('#tabStrip .site-tab').length");
      await tb.executeJavaScript('api.tabNew()');
      await wait(1000);
      const twoTabs = await tabCount();
      const strip = await tb.executeJavaScript("!document.getElementById('tabStrip').hidden && document.body.classList.contains('has-tabs')");
      const first = win.contentView.children[0];
      const second = win.contentView.children[1];
      check('new tab: tab strip shown, site views moved below it', twoTabs === 2 && strip && first.getBounds().y === 74 && second.getVisible() && !first.getVisible(),
        `${twoTabs} tabs | strip ${strip} | y ${first.getBounds().y}`);
      await tb.executeJavaScript("document.querySelectorAll('#tabStrip .site-tab')[0].click()");
      await wait(600);
      check('clicking a tab switches to it', first.getVisible() && !second.getVisible());
      await tb.executeJavaScript("document.querySelectorAll('#tabStrip .site-tab-close')[1].click()");
      await wait(800);
      check('closing the other tab leaves one, tab strip hidden', (await tabCount()) === 0 && first.getBounds().y === 44 && first.getVisible(), `y ${first.getBounds().y}`);

      // allstreams:// links: a page of a known site opens in a new tab, other sites do not open
      const deepLinks = require('../../src/main/features/deep-link');
      deepLinks.receive('allstreams://open?url=' + encodeURIComponent('https://catflix.mov/movie/dune'));
      await wait(1000);
      const linked = win.contentView.children[1];
      check('allstreams:// link opens the page in a new tab', (await tabCount()) === 2 && !!linked && linked.webContents.getURL().startsWith('https://catflix.mov/'),
        linked ? linked.webContents.getURL() : 'no tab');
      deepLinks.receive('allstreams://open?url=' + encodeURIComponent('https://unknown.example/x'));
      await wait(600);
      check('allstreams:// link to an unknown site is refused', (await tabCount()) === 2);
      findItem(Menu.getApplicationMenu().items, 'CmdOrCtrl+W').click();
      await wait(800);
      check('Ctrl+W closes the active tab', (await tabCount()) === 0);
    }

    // Settings: an invalid proxy is refused, a valid one is taken and normalized
    {
      const { setSetting } = require('../../src/main/features/settings');
      const { settings: st } = require('../../src/main/settings');
      const bad = setSetting('proxy', '127.0.0.1:9050');
      const good = setSetting('proxy', 'SOCKS5://127.0.0.1:9050');
      const value = st.proxy;
      setSetting('proxy', '');
      check('proxy setting checked and normalized', bad !== true && good === true && value === 'socks5://127.0.0.1:9050' && st.proxy === '', value);
    }
    // Built-in MCP server over HTTPS: a real MCP client, in its own Node process trusting the
    // app's certificate through NODE_EXTRA_CA_CERTS (as Claude Code does), lists the tools, opens a
    // page, controls the video; a client that does not trust the certificate, requests without
    // the token and requests from a browser are refused
    {
      const https = require('https');
      const { execFile } = require('child_process');
      const { setSetting } = require('../../src/main/features/settings');
      setSetting('mcpPort', 7399);
      setSetting('mcpEnabled', true);
      const certFile = path.join(dataDir, 'mcp-cert.pem');
      await until(() => fs.existsSync(certFile), 20000);
      await wait(800);
      const token = JSON.parse(fs.readFileSync(path.join(dataDir, 'mcp.json'), 'utf8')).token;
      const endpoint = 'https://127.0.0.1:7399/mcp';
      // System Node: Electron's own Node mode ignores NODE_EXTRA_CA_CERTS
      const mcpClient = (calls, trust = true) => new Promise((resolve) => {
        const env = { ...process.env, ...(trust ? { NODE_EXTRA_CA_CERTS: certFile } : {}) };
        delete env.ELECTRON_RUN_AS_NODE;
        if (!trust) delete env.NODE_EXTRA_CA_CERTS;
        execFile(process.platform === 'win32' ? 'node.exe' : 'node', [path.join(__dirname, 'mcp-client.js'), endpoint, token, JSON.stringify(calls)],
          { env, cwd: path.join(__dirname, '..', '..'), timeout: 60000 }, (err, stdout) => {
            try { resolve(JSON.parse(stdout.trim().split('\n').pop())); } catch { resolve({ error: err ? err.message : 'no output' }); }
          });
      });
      const a = await mcpClient([
        { name: 'open', arguments: { url: 'https://catflix.mov/movie/dune', new_tab: true }, pauseMs: 800 },
        { name: 'tabs', arguments: { action: 'list' } },
        { name: 'open', arguments: { url: 'https://unknown.example/x' } },
      ]);
      const names = (a.tools || []).join(',');
      check('MCP over HTTPS: tools listed by a client trusting the certificate', names === 'library,now_playing,open,player,search,sleep_timer,subtitles,tabs', names || JSON.stringify(a));
      const toast = await tb.executeJavaScript("document.getElementById('toast').textContent");
      const tabsNow = a.results ? a.results[1].data : [];
      check('MCP: open puts the page in a new tab, with a notice in the app', a.results && !a.results[0].isError && tabsNow.length === 2 && tabsNow.some((x) => x.active && x.url.startsWith('https://catflix.mov/')) && /Remote control/.test(toast),
        JSON.stringify(tabsNow.map && tabsNow.map((x) => x.url)) + ' | ' + toast);
      check('MCP: an address outside the site list is refused', a.results && a.results[2].isError === true);
      findItem(Menu.getApplicationMenu().items, 'CmdOrCtrl+W').click();
      await wait(500);
      await site.loadFile(path.join(__dirname, 'fixtures', 'episode.html'));
      await wait(500);
      const b = await mcpClient([{ name: 'player', arguments: { action: 'seek', value: 10 } }, { name: 'now_playing', arguments: {} }]);
      const seek = b.results && b.results[0], np = b.results && b.results[1].data;
      check('MCP: player seeks the video, now_playing reports it', seek && !seek.isError && seek.data.position_s === 60 && np.video && np.video.position_s === 60 && np.episode === 4,
        JSON.stringify(b).slice(0, 300));
      const untrusted = await mcpClient([], false);
      check('MCP: a client that does not trust the certificate cannot connect', !!untrusted.error && !untrusted.tools, JSON.stringify(untrusted));
      // Electron's own TLS does not take a self-signed certificate as a trust anchor: check the
      // server's certificate by its fingerprint instead
      const fingerprint = new (require('crypto').X509Certificate)(fs.readFileSync(certFile)).fingerprint256;
      const raw = (headers) => new Promise((resolve) => {
        const req = https.request(endpoint, { method: 'POST', rejectUnauthorized: false, headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers } },
          (res) => { const fp = res.socket.getPeerCertificate().fingerprint256; res.resume(); resolve(fp === fingerprint ? res.statusCode : 'wrong certificate ' + fp); });
        req.on('error', () => resolve('closed'));
        req.end(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }));
      });
      const noToken = await raw({});
      const fromPage = await raw({ Authorization: 'Bearer ' + token, Origin: 'https://evil.example' });
      check('MCP: no token → 401, a web page → 403', noToken === 401 && fromPage === 403, `${noToken} ${fromPage}`);
      const shown = await (async () => {
        // A settings window left open by an earlier step was drawn before the server started
        for (const w of BrowserWindow.getAllWindows()) if (w.webContents.getURL().includes('/renderer/settings.html')) w.close();
        await until(() => !page('settings'), 5000);
        ipcMain.emit('open-settings');
        await until(() => page('settings') && !page('settings').isLoading(), 20000);
        await wait(800);
        const st = page('settings');
        const out = st ? await st.executeJavaScript("[!document.getElementById('mcpCertBox').hidden, document.getElementById('mcpCertPrint').textContent.length, document.getElementById('mcpStatus').textContent].join('|')") : 'no settings';
        const w = BrowserWindow.getAllWindows().find((x) => x.webContents === st);
        if (w) w.close();
        return out;
      })();
      check('MCP: settings show the certificate and the running server', /^true\|95\|✓/.test(shown), shown);
      setSetting('mcpEnabled', false);
      await wait(300);
      const closed = await raw({ Authorization: 'Bearer ' + token });
      check('MCP: turned off, the port is closed', closed === 'closed', String(closed));
    }

    // ---------- Torrents (no network: only the window, the input checks and the client) ----------
    {
      await tb.executeJavaScript('api.openTorrent()');
      check('torrent window opens', await until(() => page('torrent') && !page('torrent').isLoading(), 20000));
      const tp = page('torrent');
      const bad = await tp.executeJavaScript("api.torrentAdd('not a torrent')");
      check('torrent: invalid input refused', bad.ok === false);
      const shown = await tp.executeJavaScript("!document.getElementById('start').hidden && document.getElementById('choose').textContent");
      check('torrent: drop area and file button shown', !!shown, String(shown));
      // A magnet link loads the WebTorrent client inside Electron and waits for peers
      const ok = await tp.executeJavaScript("api.torrentAdd('magnet:?xt=urn:btih:0123456789abcdef0123456789abcdef01234567&dn=test')");
      await wait(3000);
      const st = await tp.executeJavaScript('api.torrentState()');
      check('torrent: magnet link accepted, client running', ok.ok && st.phase === 'loading', JSON.stringify(st));
      // A .torrent file dropped on a site page opens in the torrent window instead
      const tw = BrowserWindow.getAllWindows().find((w) => w.webContents === tp);
      tw.close();
      await until(() => !page('torrent'), 5000);
      const dropped = path.join(dataDir, 'dropped.torrent');
      fs.writeFileSync(dropped, 'not really a torrent');
      // Dropping a file on a page makes the page navigate to it (renderer-initiated, like this)
      const tabWc = win.contentView.children.map((v) => v.webContents)
        .find((c) => c && !c.isDestroyed() && !c.getURL().includes('/renderer/') && c.getURL());
      tabWc.executeJavaScript(`location.href = ${JSON.stringify(require('url').pathToFileURL(dropped).href)}`).catch(() => {});
      const opened = await until(() => page('torrent') && !page('torrent').isLoading(), 20000);
      await wait(1500);
      const dst = opened ? await page('torrent').executeJavaScript('api.torrentState()') : null;
      check('torrent: file dropped on a site opens the torrent window', opened && dst && dst.phase === 'error', JSON.stringify(dst));
      const tw2 = BrowserWindow.getAllWindows().find((w) => page('torrent') && w.webContents === page('torrent'));
      if (tw2) tw2.close();
    }
    check('no script errors on local pages', errors.length === 0, errors.join(' | '));
    code = checks.every((c) => c.ok) ? 0 : 1;
  } catch (e) {
    check('test run', false, e.stack);
  }
  const failed = checks.filter((c) => !c.ok);
  if (failed.length) console.log('\nFailed:\n' + failed.map(line).join('\n'));
  console.log(`${checks.length - failed.length}/${checks.length} passed`);
  console.log(code === 0 ? 'E2E PASSED' : 'E2E FAILED');
  // Windows keeps the open data files locked: a folder that cannot be removed must not stop
  // the exit
  // app.exit() skips the quit events: stop the torrent client first, or Electron crashes on exit
  await require('../../src/main/features/torrent').shutdown();
  for (const dir of [dataDir, syncDir]) { try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* still in use */ } }
  app.exit(code);
});
