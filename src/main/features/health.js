// Site health check: runs on demand from settings and automatically once a day.
const { ipcMain, BrowserWindow } = require('electron');
const bus = require('../bus');
const { sites, moveSite } = require('../catalog');
const health = require('../services/site-health');

const DAY_MS = 24 * 3600 * 1000;
const AUTO_DELAY_MS = 60 * 1000; // let startup settle first
const HOUR_MS = 3600 * 1000;

function registerHealth({ ui }) {
  const broadcast = (p) => {
    for (const w of BrowserWindow.getAllWindows()) if (!w.isDestroyed()) w.webContents.send('health', p);
    ui.toPanels('health', p);
  };
  const run = async () => {
    await health.checkAll(sites, (p) => broadcast({ running: p }));
    broadcast(health.info());
    bus.emit('sites-changed');
  };

  ipcMain.handle('health-info', () => health.info());
  ipcMain.on('health-check', () => run());
  // A site moved to another domain: use the new address from now on
  ipcMain.on('site-fix-domain', (_e, name) => {
    const st = health.status(name);
    if (st.s !== 'moved' || !moveSite(name, st.host)) return;
    health.setStatus(name, { s: 'ok' });
    require('../analytics').track('site_fix_domain', { site: name });
    bus.emit('sites-changed');
  });

  // Once a day: shortly after startup if the last check is older than a day,
  // then every hour see whether a day has passed (the app may stay open for days)
  const due = () => !health.info().running && Date.now() - health.info().checkedAt > DAY_MS;
  setTimeout(() => { if (due()) run(); }, AUTO_DELAY_MS);
  setInterval(() => { if (due()) run(); }, HOUR_MS);
}

module.exports = { registerHealth };
