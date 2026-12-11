// Parental lock management from the settings window (which itself needs the PIN when one is set).
const { ipcMain, BrowserWindow } = require('electron');
const bus = require('../bus');
const lock = require('../lock');
const { groupIds } = require('../catalog');
const analytics = require('../analytics');

function registerLock() {
  const changed = () => { bus.emit('sites-changed'); bus.emit('menu'); };
  const info = () => ({ hasPin: lock.hasPin(), pinOnOpen: lock.pinOnOpen(), lockedGroups: lock.lockedGroups() });
  // Only the (already unlocked) settings window may change the lock
  const allowed = () => lock.isUnlocked();

  ipcMain.handle('lock-info', () => info());
  ipcMain.handle('lock-set-pin', (_e, pin) => {
    if (!allowed()) return { ok: false };
    const ok = lock.setPin(pin);
    if (ok) analytics.track('parental_lock', { action: 'set' });
    return { ok, info: info() };
  });
  ipcMain.handle('lock-clear', () => {
    if (!allowed()) return info();
    lock.clearPin();
    changed();
    return info();
  });
  ipcMain.on('lock-groups', (_e, groups) => {
    if (!allowed() || !Array.isArray(groups)) return;
    lock.setLockedGroups([...new Set(groups.filter((g) => groupIds.includes(g)))]);
    changed();
  });
  ipcMain.on('lock-pin-on-open', (_e, on) => { if (allowed()) lock.setPinOnOpen(on); });
  // Lock again right away and close the settings window
  ipcMain.on('lock-now', (e) => {
    lock.lockNow();
    changed();
    const w = BrowserWindow.fromWebContents(e.sender);
    if (w) w.close();
  });
}

module.exports = { registerLock };
