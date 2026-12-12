const test = require('node:test');
const assert = require('node:assert/strict');
const { parse, compare, applyChanges } = require('../scripts/fmhy');

const md = `# ► Streaming Sites
## ▷ Stream Aggregators
* ⭐ **[Alpha](https://alpha.to/)**, [2](https://alpha2.to/) - 4K / [Status](https://alpha-status.to/) / [Discord](https://discord.gg/x)
* [Beta](https://beta.new/) - 1080p
* [Gamma](https://gamma.to/) or [Delta](https://delta.to/) - 4K
* 🌐 **[Directory](https://dir.to/)** - Index
## ▷ IPTV Tools
* [Tool](https://tool.to/)
## ▷ Live Sports
* [⁠Sporty](https://sporty.st/) / [Telegram](https://t.me/s)
`;

const sites = [
  { group: 'movies', name: 'Alpha', url: 'https://alpha.to/', domains: ['alpha.to'] },
  { group: 'movies', name: 'Beta', url: 'https://beta.old/', domains: ['beta.old'] },
  { group: 'movies', name: 'Gone', url: 'https://gone.to/', domains: ['gone.to'] },
  { group: 'liveSports', name: 'Sporty', url: 'https://sporty.st/', domains: ['sporty.st'] },
];

test('parse reads entries of known sections only', () => {
  const { entries, hosts } = parse(md);
  assert.deepEqual(entries.map((e) => [e.group, e.name, e.domains.join(',')]), [
    ['movies', 'Alpha', 'alpha.to,alpha2.to'],
    ['movies', 'Beta', 'beta.new'],
    ['movies', 'Gamma', 'gamma.to'],
    ['movies', 'Delta', 'delta.to'],
    ['liveSports', 'Sporty', 'sporty.st'],
  ]);
  assert.ok(hosts.has('tool.to') && hosts.has('alpha-status.to'));
});

test('compare finds added, moved and gone sites', () => {
  const r = compare(sites, parse(md));
  assert.deepEqual(r.added.map((a) => a.name), ['Gamma', 'Delta']);
  assert.deepEqual(r.moved.map((m) => [m.site.name, m.url]), [['Beta', 'https://beta.new/']]);
  assert.deepEqual(r.gone.map((s) => s.name), ['Beta', 'Gone']);
});

test('applyChanges edits the list text in place', () => {
  const src = 'module.exports = [\n' + sites.map((s) => `  { group: ${JSON.stringify(s.group)}, name: ${JSON.stringify(s.name)}, url: ${JSON.stringify(s.url)}, domains: [${s.domains.map((d) => JSON.stringify(d)).join(', ')}] },`).join('\n') + '\n];\n';
  const r = compare(sites, parse(md));
  const out = applyChanges(src, sites, { added: r.added, moved: r.moved, removed: ['Gone'] });
  const list = eval(out.replace('module.exports =', '(') .replace(/;\s*$/, ')'));
  assert.deepEqual(list.map((s) => s.name), ['Alpha', 'Beta', 'Gamma', 'Delta', 'Sporty']);
  assert.deepEqual(list[1], { group: 'movies', name: 'Beta', url: 'https://beta.new/', domains: ['beta.new', 'beta.old'] });
});

test('an added site whose name is already in the list gets its group name', () => {
  const sites = [{ group: 'liveSports', name: 'NontonGP', url: 'https://esp32.nontonx.com/', domains: ['esp32.nontonx.com'] }];
  const parsed = { entries: [{ group: 'sportsReplays', name: 'NontonGP', url: 'https://replay.nontonx.com/', domains: ['replay.nontonx.com'] }], hosts: new Set(['esp32.nontonx.com', 'replay.nontonx.com']) };
  const { added } = compare(sites, parsed);
  assert.deepEqual(added.map((a) => a.name), ['NontonGP (Sports Replays)']);
});
