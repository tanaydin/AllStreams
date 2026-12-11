// Settings: enable / disable groups and single sites.
// Part of this page; plain script sharing the page globals. Loaded before settings.js.

// ---------- Enable / disable groups and sites ----------
let T = {}, allSites = [], disabledGroups = new Set(), disabledSites = new Set();
const open = new Set(); // groups expanded by the user

function saveToggles() {
  api.setSetting('disabledGroups', [...disabledGroups]);
  api.setSetting('disabledSites', [...disabledSites]);
}
function renderTree() {
  const tree = $('siteTree');
  if (!allSites.length) return;
  const filter = $('siteFilter').value.trim().toLowerCase();
  tree.innerHTML = '';
  const groups = [...new Set(allSites.map((s) => s.group))];
  for (const g of groups) {
    const label = T['group_' + g] || g;
    const members = allSites.filter((s) => s.group === g);
    const shown = filter ? members.filter((s) => s.name.toLowerCase().includes(filter) || label.toLowerCase().includes(filter)) : members;
    if (!shown.length) continue;

    const det = document.createElement('details');
    det.className = 'site-group-row';
    det.open = !!filter || open.has(g);
    det.addEventListener('toggle', () => { if (!filter) det.open ? open.add(g) : open.delete(g); });

    const sum = document.createElement('summary');
    const gBox = document.createElement('input');
    gBox.type = 'checkbox';
    const groupOn = !disabledGroups.has(g);
    const onCount = members.filter((s) => !disabledSites.has(s.name)).length;
    gBox.checked = groupOn && onCount > 0;
    gBox.indeterminate = groupOn && onCount > 0 && onCount < members.length;
    gBox.addEventListener('click', (e) => e.stopPropagation());
    gBox.addEventListener('change', () => {
      if (gBox.checked) { disabledGroups.delete(g); members.forEach((s) => disabledSites.delete(s.name)); }
      else disabledGroups.add(g);
      saveToggles(); renderTree();
    });
    const name = document.createElement('span'); name.textContent = label;
    const count = document.createElement('span'); count.className = 'lib-count';
    count.textContent = (groupOn ? onCount : 0) + ' / ' + members.length;
    sum.append(gBox, name, count);
    det.appendChild(sum);

    const list = document.createElement('div');
    list.className = 'site-list';
    for (const s of shown) {
      const row = document.createElement('label');
      row.className = 'check site-row' + (groupOn ? '' : ' off');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = groupOn && !disabledSites.has(s.name);
      box.disabled = !groupOn;
      box.addEventListener('change', () => {
        box.checked ? disabledSites.delete(s.name) : disabledSites.add(s.name);
        saveToggles(); renderTree();
      });
      const n = document.createElement('span'); n.textContent = s.name;
      const u = document.createElement('span'); u.className = 'desc'; u.textContent = new URL(s.url).hostname;
      row.append(box, n, healthBadge(s), u);
      list.appendChild(row);
    }
    det.appendChild(list);
    tree.appendChild(det);
  }
}
$('siteFilter').addEventListener('input', renderTree);
