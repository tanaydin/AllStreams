const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { tempDir } = require('./helpers');
const { cleanProxy, cleanDohUrl, dohServers, DNS_MODES } = require('../src/main/services/network');
const { parseDeepLink, pageLink, linkInArgv } = require('../src/main/services/deep-link');
const { seasonOf, titleScore, pickMedia, searchText } = require('../src/main/services/anime-match');
const { anilist, mal, shouldUpdate } = require('../src/main/services/anime-lists');
const { countdownStart } = require('../src/main/services/next-episode');

// ---------- Network ----------
test('proxy addresses are checked and normalized', () => {
  assert.equal(cleanProxy(''), '');
  assert.equal(cleanProxy('  '), '');
  assert.equal(cleanProxy('SOCKS5://127.0.0.1:9050'), 'socks5://127.0.0.1:9050');
  assert.equal(cleanProxy('http://proxy.example.com:8080/'), 'http://proxy.example.com:8080');
  assert.equal(cleanProxy('https://[::1]:443'), 'https://[::1]:443');
  assert.equal(cleanProxy('127.0.0.1:9050'), null);           // no scheme
  assert.equal(cleanProxy('ftp://host:21'), null);
  assert.equal(cleanProxy('http://host:0'), null);
  assert.equal(cleanProxy('http://host:70000'), null);
  assert.equal(cleanProxy('http://user:pw@host:80'), null);   // credentials are not supported
  assert.equal(cleanProxy('http://host:80;direct://'), null); // no extra rules
});

test('secure DNS: providers, custom https address, system', () => {
  assert.deepEqual(dohServers('system', ''), []);
  assert.deepEqual(dohServers('cloudflare', ''), ['https://cloudflare-dns.com/dns-query']);
  assert.deepEqual(dohServers('custom', 'https://dns.example/dns-query'), ['https://dns.example/dns-query']);
  assert.deepEqual(dohServers('custom', 'http://dns.example/dns-query'), []);
  assert.deepEqual(dohServers('nonsense', ''), []);
  assert.equal(cleanDohUrl('https://u:p@dns.example/q'), null);
  assert.ok(DNS_MODES.includes('system') && DNS_MODES.includes('custom'));
});

// ---------- allstreams:// links ----------
test('deep links: open, search, film; anything else is ignored', () => {
  const url = 'https://catflix.su/watch/dark-s02e05?x=1&y=2';
  assert.deepEqual(parseDeepLink(pageLink(url)), { action: 'open', url });
  assert.deepEqual(parseDeepLink('allstreams://search?q=dune%20part%20two'), { action: 'search', q: 'dune part two' });
  assert.deepEqual(parseDeepLink('allstreams://film?title=Dune&year=2021&type=movie&id=438631'),
    { action: 'film', title: 'Dune', year: '2021', type: 'movie', id: 438631 });
  assert.deepEqual(parseDeepLink('allstreams://film?title=Dark&type=tv&year=abc&id=x'), { action: 'film', title: 'Dark', year: '', type: 'tv', id: 0 });
  assert.equal(parseDeepLink('allstreams://open?url=javascript:alert(1)'), null);
  assert.equal(parseDeepLink('allstreams://open?url=file:///etc/passwd'), null);
  assert.equal(parseDeepLink('allstreams://search?q='), null);
  assert.equal(parseDeepLink('allstreams://delete?all=1'), null);
  assert.equal(parseDeepLink('https://example.com/open?url=https://a.b'), null);
  assert.equal(parseDeepLink('not a link'), null);
  assert.equal(parseDeepLink('allstreams://search?q=' + 'a'.repeat(500)).q.length, 100);
});

test('deep link found among command line arguments', () => {
  assert.equal(linkInArgv(['/usr/bin/allstreams', '--no-sandbox', 'allstreams://search?q=x']), 'allstreams://search?q=x');
  assert.equal(linkInArgv(['/usr/bin/allstreams']), null);
});

// ---------- Next episode during the credits ----------
test('countdown starts during the credits only on episode pages', () => {
  assert.equal(countdownStart(60, true), 60);
  assert.equal(countdownStart(60, false), 15);
  assert.equal(countdownStart(45, true), 15); // not one of the choices
  assert.equal(countdownStart(undefined, true), 15);
});

// ---------- Anime list matching ----------
test('season numbers in anime titles', () => {
  assert.equal(seasonOf('Frieren: Beyond Journey’s End Season 2'), 2);
  assert.equal(seasonOf('Mushoku Tensei 2nd Season'), 2);
  assert.equal(seasonOf('Kingdom 3'), 3);
  assert.equal(seasonOf('Overlord IV'), 4);
  assert.equal(seasonOf('Frieren'), null);
  assert.equal(seasonOf('Mob Psycho 100'), null);
});

test('titles match closely or not at all', () => {
  assert.equal(titleScore('Frieren', 'Frieren'), 1);
  assert.ok(titleScore('Frieren', 'Frieren: Beyond Journey’s End') >= 0.85);
  assert.ok(titleScore('One Piece', 'One Punch Man') < 0.85);
  assert.ok(titleScore('Naruto', 'Naruto Shippuden') >= 0.85); // same start: season / episode checks decide
});

test('pickMedia: right season, episode within the count, else nothing', () => {
  const candidates = [
    { id: 1, titles: ['Sousou no Frieren', 'Frieren: Beyond Journey’s End'], episodes: 28 },
    { id: 2, titles: ['Sousou no Frieren 2nd Season', 'Frieren: Beyond Journey’s End Season 2'], episodes: 12 },
  ];
  assert.equal(pickMedia('Frieren', 1, 5, candidates).id, 1);
  assert.equal(pickMedia('Frieren', 2, 5, candidates).id, 2);
  assert.equal(pickMedia('Frieren', 3, 5, candidates), null);
  assert.equal(pickMedia('Frieren', 2, 40, candidates), null); // episode counted over all seasons
  assert.equal(pickMedia('Dandadan', 1, 1, candidates), null);
  assert.equal(searchText('Frieren', 2), 'Frieren season 2');
  assert.equal(searchText('Frieren', 1), 'Frieren');
});

test('list entries only move forward, never on a finished show', () => {
  assert.ok(shouldUpdate({ progress: 3, status: 'CURRENT' }, 4));
  assert.ok(shouldUpdate({ progress: 0, status: null }, 1));
  assert.ok(!shouldUpdate({ progress: 5, status: 'CURRENT' }, 4));
  assert.ok(!shouldUpdate({ progress: 12, status: 'COMPLETED' }, 13));
  assert.ok(!shouldUpdate({ progress: 2, status: 'completed' }, 3));
});

test('sign-in redirects: AniList token, MyAnimeList code with the right state', () => {
  const a = anilist.tokenFromRedirect('https://anilist.co/api/v2/oauth/pin#access_token=abc.def&token_type=Bearer&expires_in=100');
  assert.equal(a.token, 'abc.def');
  assert.ok(a.expiresAt > Date.now() && a.expiresAt <= Date.now() + 100000);
  assert.equal(anilist.tokenFromRedirect('https://anilist.co/login'), null);
  assert.deepEqual(mal.codeFromRedirect(mal.REDIRECT + '?code=xyz&state=s1', 's1'), { code: 'xyz' });
  assert.equal(mal.codeFromRedirect(mal.REDIRECT + '?code=xyz&state=other', 's1'), null);
  assert.equal(mal.codeFromRedirect('https://evil.example/allstreams?code=xyz&state=s1', 's1'), null);
  const u = new URL(mal.authorizeUrl('client', 'v'.repeat(64), 's1'));
  assert.equal(u.searchParams.get('code_challenge_method'), 'plain');
  assert.equal(u.searchParams.get('redirect_uri'), mal.REDIRECT);
});

test('AniList search and progress update requests', async () => {
  const calls = [];
  const fetch = async (url, opts) => {
    const body = JSON.parse(opts.body);
    calls.push({ url, auth: opts.headers.Authorization, body });
    const data = body.query.includes('SaveMediaListEntry') ? { SaveMediaListEntry: { id: 9 } }
      : { Page: { media: [{ id: 7, episodes: 12, title: { romaji: 'Dandadan', english: 'DAN DA DAN', native: null }, synonyms: [], mediaListEntry: { progress: 2, status: 'CURRENT' } }] } };
    return { ok: true, status: 200, json: async () => ({ data }) };
  };
  const list = await anilist.search(fetch, 'tok', 'Dandadan');
  assert.deepEqual(list[0], { id: 7, episodes: 12, titles: ['DAN DA DAN', 'Dandadan', null], progress: 2, status: 'CURRENT' });
  await anilist.save(fetch, 'tok', 7, 3, false);
  assert.equal(calls[1].auth, 'Bearer tok');
  assert.deepEqual(calls[1].body.variables, { id: 7, p: 3, s: 'CURRENT' });
});

// ---------- Settings: concurrent searches 1–32 ----------
test('concurrent searches: "every site at once" and values over 32 become 32', (t) => {
  const dir = tempDir(t);
  process.env.ALLSTREAMS_USER_DATA = dir;
  const settingsStore = require('../src/main/settings');
  for (const [stored, expected] of [[0, 32], [64, 32], [12, 12], ['x', 6], [32, 32]]) {
    fs.writeFileSync(path.join(dir, 'settings.json'), JSON.stringify({ searchConcurrency: stored }));
    settingsStore.load();
    assert.equal(settingsStore.settings.searchConcurrency, expected, String(stored));
  }
  assert.equal(settingsStore.MAX_SEARCH_CONCURRENCY, 32);
});

// ---------- Built-in MCP server: who may connect ----------
const { checkRequest, newToken, validPort, claudeCommand, certEnvLine, setupText } = require('../src/main/services/mcp-guard');
const { ensureCert, needsNew, generate } = require('../src/main/services/mcp-cert');

test('MCP: only this computer, only with the token, never from a browser', () => {
  const token = newToken();
  const cfg = { port: 7884, token };
  const ok = { method: 'POST', path: '/mcp', host: '127.0.0.1:7884', authorization: 'Bearer ' + token };
  assert.equal(checkRequest(ok, cfg), null);
  assert.equal(checkRequest({ ...ok, host: 'localhost:7884' }, cfg), null);
  assert.equal(checkRequest({ ...ok, path: '/other' }, cfg).status, 404);
  assert.equal(checkRequest({ ...ok, host: 'evil.example:7884' }, cfg).status, 403);     // DNS rebinding
  assert.equal(checkRequest({ ...ok, host: '127.0.0.1:9999' }, cfg).status, 403);
  assert.equal(checkRequest({ ...ok, origin: 'https://evil.example' }, cfg).status, 403); // a web page
  assert.equal(checkRequest({ ...ok, origin: 'null' }, cfg).status, 403);
  assert.equal(checkRequest({ ...ok, authorization: undefined }, cfg).status, 401);
  assert.equal(checkRequest({ ...ok, authorization: 'Bearer wrong' }, cfg).status, 401);
  assert.equal(checkRequest({ ...ok, authorization: 'Bearer ' + token + 'x' }, cfg).status, 401);
  assert.equal(checkRequest(ok, { port: 7884, token: '' }).status, 401);
  assert.equal(checkRequest({ ...ok, method: 'GET' }, cfg).status, 405);
  assert.ok(token.length >= 32 && token !== newToken());
});

test('MCP: ports and the Claude Code command', () => {
  assert.ok(validPort(7884) && validPort(65535));
  assert.ok(!validPort(80) && !validPort(70000) && !validPort(7884.5));
  assert.equal(claudeCommand(7884, 'abc'), 'claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer abc"');
  assert.equal(certEnvLine('/home/u/.config/allstreams/mcp-cert.pem', 'linux'), 'export NODE_EXTRA_CA_CERTS="/home/u/.config/allstreams/mcp-cert.pem"');
  assert.equal(certEnvLine('C:\\Users\\u\\mcp-cert.pem', 'win32'), 'setx NODE_EXTRA_CA_CERTS "C:\\Users\\u\\mcp-cert.pem"');
  const lines = setupText(7884, 'abc', '/x/mcp-cert.pem', 'darwin').split('\n');
  assert.deepEqual(lines, ['export NODE_EXTRA_CA_CERTS="/x/mcp-cert.pem"', claudeCommand(7884, 'abc')]);
});

test('MCP certificate: made once, kept, renewed before it expires or when the key does not match', async (t) => {
  const dir = tempDir(t);
  const first = await ensureCert(dir);
  assert.ok(first.renewed && /BEGIN CERTIFICATE/.test(first.cert) && /PRIVATE KEY/.test(first.key));
  assert.match(first.fingerprint, /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/);
  assert.ok(first.notAfter > Date.now() + 800 * 86400000);
  const x = new (require('crypto').X509Certificate)(first.cert);
  assert.match(x.subjectAltName, /DNS:localhost/);
  assert.match(x.subjectAltName, /IP Address:127\.0\.0\.1/);
  if (process.platform !== 'win32') assert.equal(fs.statSync(path.join(dir, 'mcp-key.pem')).mode & 0o777, 0o600);
  const again = await ensureCert(dir);
  assert.ok(!again.renewed && again.fingerprint === first.fingerprint);
  // Close to expiry, or another certificate's key: a new one
  assert.ok(needsNew(first.cert, first.key, Date.now() + 820 * 86400000));
  const other = await generate();
  assert.ok(needsNew(first.cert, other.key));
  assert.ok(needsNew('', ''));
  fs.writeFileSync(path.join(dir, 'mcp-key.pem'), other.key);
  const fixed = await ensureCert(dir);
  assert.ok(fixed.renewed && fixed.fingerprint !== first.fingerprint);
});
