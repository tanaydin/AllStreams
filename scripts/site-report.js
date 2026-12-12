#!/usr/bin/env node
// Weekly site list check (.github/workflows/sites.yml), also runnable by hand:
//   node scripts/site-report.js [--apply] [--out report.md] [--fmhy file] [--no-probe]
//
// 1. Compares src/data/sites.js with FMHY's video page (scripts/fmhy.js).
// 2. Probes every site (src/main/services/site-probe.js).
// With --apply it edits src/data/sites.js:
//   - adds sites FMHY lists that are missing, under the group of their FMHY section
//   - moves sites FMHY now lists under a new domain (the old domains stay allowed)
//   - removes sites that FMHY no longer links to AND that are down or redirect elsewhere
// Everything else that needs a person (down but still on FMHY, redirects to another domain,
// gone from FMHY but still up) is only listed in the report.
const fs = require('fs');
const path = require('path');
const fmhy = require('./fmhy');
const { probeSite } = require('../src/main/services/site-probe');
const { parseSitesSource, checkSites } = require('../src/main/services/site-list');

const SITES_FILE = path.join(__dirname, '..', 'src', 'data', 'sites.js');
const CONCURRENCY = 24;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const flag = (name) => args.includes(name);

async function probeAll(sites) {
  const results = new Map();
  let next = 0;
  const worker = async () => {
    while (next < sites.length) {
      const s = sites[next++];
      // Two tries: CI runners see more timeouts than people do
      let r = await probeSite(s, fetch, { timeoutMs: 20000, headers: { 'User-Agent': UA, Accept: 'text/html,*/*' } });
      if (r.s === 'down') r = await probeSite(s, fetch, { timeoutMs: 20000, headers: { 'User-Agent': UA, Accept: 'text/html,*/*' } });
      results.set(s.name, r);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return results;
}

const li = (s, extra = '') => `- **${s.name}** (${s.group}) ${s.url}${extra ? ' — ' + extra : ''}`;

async function main() {
  const source = fs.readFileSync(SITES_FILE, 'utf8');
  const sites = parseSitesSource(source);
  const fmhyFile = opt('--fmhy');
  const md = fmhyFile ? fs.readFileSync(fmhyFile, 'utf8') : await (await fetch(fmhy.SOURCE)).text();
  const parsed = fmhy.parse(md);
  if (parsed.entries.length < 100) throw new Error(`FMHY page looks wrong: only ${parsed.entries.length} entries`);
  const { added, moved, gone } = fmhy.compare(sites, parsed);

  const probes = flag('--no-probe') ? new Map() : await probeAll(sites);
  const st = (s) => probes.get(s.name) || { s: 'ok' };
  const movedNames = new Set(moved.map((m) => m.site.name));
  // Off FMHY and not answering on its own domains (down, or sent elsewhere): dead
  const removed = gone.filter((s) => st(s).s !== 'ok' && !movedNames.has(s.name));
  const goneUp = gone.filter((s) => st(s).s === 'ok' && !movedNames.has(s.name));
  const goneNames = new Set(gone.map((s) => s.name));
  const down = sites.filter((s) => st(s).s === 'down' && !goneNames.has(s.name) && !movedNames.has(s.name));
  const redirected = sites.filter((s) => st(s).s === 'moved' && !movedNames.has(s.name) && !goneNames.has(s.name));

  let changed = false;
  if (flag('--apply') && (added.length || moved.length || removed.length)) {
    const out = fmhy.applyChanges(source, sites, { added, moved, removed: removed.map((s) => s.name) });
    const list = parseSitesSource(out);
    const groups = [...new Set(sites.map((s) => s.group))];
    if (!checkSites(list, groups)) throw new Error('the edited list does not pass the app\'s checks; nothing written');
    fs.writeFileSync(SITES_FILE, out);
    changed = true;
  }

  const lines = [`Checked ${sites.length} sites against [FMHY video](https://fmhy.net/video) (${parsed.entries.length} entries)` +
    (probes.size ? ' and probed each.' : '.'), ''];
  const section = (title, items, note) => {
    if (!items.length) return;
    lines.push(`### ${title} (${items.length})`, '');
    if (note) lines.push(note, '');
    lines.push(...items, '');
  };
  section('Added from FMHY', added.map((a) => li(a, a.domains.join(', '))));
  section('Moved to a new domain (FMHY)', moved.map((m) => li(m.site, '→ ' + m.url)), 'Old domains stay allowed.');
  const why = (r) => (r.s === 'moved' ? 'redirects to ' + r.host : r.code ? 'HTTP ' + r.code : 'no answer');
  section('Removed', removed.map((s) => li(s, 'no longer on FMHY, ' + why(st(s)))));
  section('To review: down, but still on FMHY', down.map((s) => li(s, st(s).code ? 'HTTP ' + st(s).code : 'no answer')),
    'Often temporary, or the site blocks data center addresses. Not changed.');
  const secs = (ms) => (ms / 1000).toFixed(1) + ' s';
  section('To review: redirects to another domain', redirected.map((s) => li(s, '→ ' + st(s).host + (st(s).ms ? ' · ' + secs(st(s).ms) : ''))),
    'The site may have moved; add the new domain if it is the same site. Not changed.');
  section('To review: no longer on FMHY, but still up', goneUp.map((s) => li(s)), 'FMHY may have dropped it for a reason. Not changed.');
  if (lines.length === 2) lines.push('Nothing to change.');
  // How fast the working sites answered (first response, redirects included)
  const timed = sites.filter((s) => st(s).s === 'ok' && st(s).ms > 0).sort((a, b) => st(b).ms - st(a).ms);
  if (timed.length) {
    const ms = timed.map((s) => st(s).ms).sort((a, b) => a - b);
    const fast = ms.filter((x) => x < 1000).length;
    section('Response times', timed.slice(0, 15).map((s) => li(s, secs(st(s).ms))),
      `Median ${secs(ms[Math.floor(ms.length / 2)])}; ${Math.round(100 * fast / ms.length)}% of ${ms.length} working sites answered within 1 s. Slowest ${Math.min(15, timed.length)}:`);
  }
  const report = lines.join('\n');

  const outFile = opt('--out');
  if (outFile) fs.writeFileSync(outFile, report + '\n'); else console.log(report);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\nsummary=${added.length} added, ${moved.length} moved, ${removed.length} removed\n`);
  console.error(`added ${added.length}, moved ${moved.length}, removed ${removed.length}, down ${down.length}, redirected ${redirected.length}, gone-but-up ${goneUp.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
