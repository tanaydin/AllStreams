// Reads FMHY's video page (github.com/fmhy/edit, docs/video.md) and compares it with the site
// list. Pure functions, used by scripts/site-report.js and tested in test/fmhy.test.js.

const SOURCE = 'https://raw.githubusercontent.com/fmhy/edit/main/docs/video.md';

// FMHY section -> site group. Sections not listed (download sites, IPTV tools, apps...) are skipped.
const SECTION_GROUPS = {
  'Stream Aggregators': 'movies',
  'P-Stream Forks': 'moviesPStream',
  'Dedicated-Server': 'moviesSingle',
  'Multi-Server': 'moviesMulti',
  'Stream Lounges': 'watchParties',
  'Free w/ Ads': 'freeOfficial',
  'Video Streaming': 'videoPlatforms',
  'Anime Streaming': 'anime',
  'Cartoon Streaming': 'cartoons',
  'TV Streaming': 'tvShows',
  'Drama Streaming': 'asianDramas',
  'Classics / Public Domain': 'classics',
  'Film Archives': 'filmArchives',
  'Live TV': 'liveTv',
  'Live Sports': 'liveSports',
  'Sports Replays': 'sportsReplays',
};

// Links that are never a streaming site of their own
const NOT_SITES = /(^|\.)(github\.com|githubusercontent\.com|reddit\.com|discord\.(gg|com)|t\.me|telegram\.me|rentry\.(co|org)|wikipedia\.org|fmhy\.(net|pages\.dev)|youtube\.com|x\.com|twitter\.com|google\.com|mozilla\.org|greasyfork\.org|codeberg\.org|ko-fi\.com|patreon\.com)$/;

const host = (url) => { try { return new URL(url).hostname.replace(/^www\./, '').toLowerCase(); } catch { return null; } };
const cleanName = (s) => s.replace(/[​-‏⁠﻿*⭐🌐]/g, '').trim();
const key = (name) => cleanName(name).replace(/\s*\(.*\)\s*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '');

// video.md -> { entries: [{ section, group, name, url, domains }], hosts: Set of every linked host }
function parse(md) {
  const entries = [];
  const hosts = new Set();
  let section = '';
  for (const line of md.split('\n')) {
    const h = /^#{1,3}\s*[►▷]?\s*(.+?)\s*$/.exec(line);
    if (h) { section = h[1].replace(/^\[([^\]]+)\]\(.*\)$/, '$1').trim(); continue; }
    const links = [...line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => ({ text: cleanName(m[1]), url: m[2], host: host(m[2]) }));
    for (const l of links) if (l.host) hosts.add(l.host);
    const group = SECTION_GROUPS[section];
    if (!group || !/^\s*\*/.test(line) || !links.length || line.includes('🌐')) continue;
    // Entry: "* ⭐ **[Name](url)**, [2](mirror), [3](mirror) - notes / [Status](...)"; also "[A](a) or [B](b)"
    const head = line.split(/\s+-\s+/)[0];
    const headLinks = links.filter((l) => head.includes(l.url));
    let current = null;
    for (const l of headLinks) {
      if (!l.host || NOT_SITES.test(l.host)) continue;
      if (/^\d+$/.test(l.text)) { if (current && !current.domains.includes(l.host)) current.domains.push(l.host); continue; }
      if (/^(status|mirrors?|backups?|index|wiki|database|enhancements?)/i.test(l.text)) continue;
      current = { section, group, name: l.text, url: l.url, domains: [l.host] };
      entries.push(current);
    }
  }
  return { entries, hosts };
}

const known = (sites) => {
  const hosts = new Set();
  for (const s of sites) for (const d of s.domains) hosts.add(d.toLowerCase());
  return hosts;
};
const coveredBy = (hosts, h) => [...hosts].some((d) => h === d || h.endsWith('.' + d));

// Compare: { added: [site], moved: [{ site, url, domains }], gone: [site] }
//   added  FMHY entries whose name and domains are not in the list
//   moved  sites FMHY now lists under another domain (same name, same group)
//   gone   sites none of whose domains FMHY links to anywhere on the page any more
function compare(sites, fmhy) {
  const ours = known(sites);
  const byKey = new Map();
  for (const s of sites) {
    const k = key(s.name) + '|' + s.group;
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(s);
  }
  const added = [];
  const moved = [];
  const seen = new Set();
  // Names are keys (settings, favorites, statistics): one already in the list gets its group's
  // name added, as in "Matchora (Live Sports)"
  const taken = new Set(sites.map((s) => s.name.toLowerCase()));
  const groupName = (g) => require('../src/locales/en.json')['group_' + g] || g;
  for (const e of fmhy.entries) {
    if (e.domains.some((d) => coveredBy(ours, d))) continue;
    const same = byKey.get(key(e.name) + '|' + e.group);
    if (same) {
      for (const s of same) if (!moved.some((m) => m.site === s)) moved.push({ site: s, url: e.url, domains: e.domains });
      continue;
    }
    const k = key(e.name);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    let name = e.name;
    if (taken.has(name.toLowerCase())) name = `${e.name} (${groupName(e.group)})`;
    if (taken.has(name.toLowerCase())) continue; // that one is in the list too
    taken.add(name.toLowerCase());
    added.push({ group: e.group, name, url: e.url, domains: e.domains });
  }
  const gone = sites.filter((s) => !s.domains.some((d) => [...fmhy.hosts].some((h) => h === d || h.endsWith('.' + d))));
  return { added, moved, gone };
}

// Apply changes to the text of src/data/sites.js, keeping its layout:
// moved sites get the new url and domains in front, added sites go after their group's last
// entry, removed sites (names) are deleted.
const line = (s) => `  { group: ${JSON.stringify(s.group)}, name: ${JSON.stringify(s.name)}, url: ${JSON.stringify(s.url)}, domains: [${s.domains.map((d) => JSON.stringify(d)).join(', ')}] },`;
function applyChanges(source, sites, { added = [], moved = [], removed = [] }) {
  const lines = source.split('\n');
  const at = (name) => lines.findIndex((l) => l.includes(`name: ${JSON.stringify(name)},`));
  for (const m of moved) {
    const i = at(m.site.name);
    if (i < 0) continue;
    const domains = [...new Set([...m.domains, ...m.site.domains])];
    lines[i] = line({ ...m.site, url: m.url, domains });
  }
  for (const name of removed) {
    const i = at(name);
    if (i >= 0) lines.splice(i, 1);
  }
  for (const a of added) {
    let last = -1;
    lines.forEach((l, i) => { if (l.includes(`group: ${JSON.stringify(a.group)},`)) last = i; });
    if (last < 0) continue;
    lines.splice(last + 1, 0, line(a));
  }
  return lines.join('\n');
}

module.exports = { SOURCE, SECTION_GROUPS, parse, compare, applyChanges, key };
