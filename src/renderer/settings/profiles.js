// Settings: profiles.
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Profiles ----------
let profiles = { active: null, list: [] };
function renderProfiles() {
  const box = $('profileList');
  box.innerHTML = '';
  for (const p of profiles.list) {
    const row = document.createElement('div');
    row.className = 'profile-row' + (p.id === profiles.active ? ' active' : '');
    const name = document.createElement('span');
    name.className = 'profile-name';
    name.textContent = (p.id === profiles.active ? '● ' : '○ ') + p.name;
    row.appendChild(name);
    if (p.id !== profiles.active) {
      const sw = document.createElement('button');
      sw.className = 'btn-secondary'; sw.textContent = T.profileSwitch;
      sw.addEventListener('click', () => api.profileSwitch(p.id));
      row.appendChild(sw);
      if (!p.isDefault) {
        const del = document.createElement('button');
        del.className = 'btn-secondary'; del.textContent = T.delete;
        del.addEventListener('click', () => api.profileDelete(p.id));
        row.appendChild(del);
      }
    }
    box.appendChild(row);
  }
  const active = profiles.list.find((p) => p.id === profiles.active);
  if (active && document.activeElement !== $('profileName')) $('profileName').value = active.name;
}
const loadProfiles = () => api.profiles().then((p) => { profiles = p; renderProfiles(); });
api.onProfilesChanged((p) => { profiles = p; renderProfiles(); });
$('profileName').addEventListener('change', (e) => api.profileRename(profiles.active, e.target.value));
$('profileNew').addEventListener('click', () => api.profileCreate());
