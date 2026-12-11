// Settings: parental lock (PIN, locked groups, ask on open).
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Parental lock ----------
let lockState = { hasPin: false, pinOnOpen: false, lockedGroups: [] };
function renderLock() {
  $('setPin').textContent = lockState.hasPin ? T.pinChange : T.pinSet;
  $('lockOptions').hidden = !lockState.hasPin;
  $('pinOnOpen').checked = lockState.pinOnOpen;
  const box = $('lockGroups');
  box.innerHTML = '';
  const locked = new Set(lockState.lockedGroups);
  for (const g of [...new Set(allSites.map((s) => s.group))]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (locked.has(g) ? ' on' : '');
    b.textContent = T['group_' + g] || g;
    b.addEventListener('click', () => {
      locked.has(g) ? locked.delete(g) : locked.add(g);
      lockState.lockedGroups = [...locked];
      api.lockGroups(lockState.lockedGroups);
      renderLock();
    });
    box.appendChild(b);
  }
}
$('newPin').addEventListener('input', () => { $('newPin').value = $('newPin').value.replace(/\D/g, ''); });
$('setPin').addEventListener('click', async () => {
  const r = await api.lockSetPin($('newPin').value);
  $('pinStatus').textContent = r.ok ? T.pinSaved : T.pinInvalid;
  if (r.ok) { $('newPin').value = ''; lockState = r.info; renderLock(); }
});
$('pinOnOpen').addEventListener('change', (e) => { lockState.pinOnOpen = e.target.checked; api.lockPinOnOpen(e.target.checked); });
$('lockNow').addEventListener('click', () => api.lockNow());
$('clearPin').addEventListener('click', async () => { lockState = await api.lockClear(); $('pinStatus').textContent = ''; renderLock(); });
const loadLock = () => api.lockInfo().then((s) => { lockState = s; renderLock(); });
