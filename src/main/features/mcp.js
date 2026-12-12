// Built-in MCP server (Settings → Network → Remote control): lets Claude and other MCP clients on
// this computer search, open pages, switch tabs and control the player.
//
// Streamable HTTP over HTTPS, stateless (a fresh server per request), on 127.0.0.1 only, behind
// the checks in services/mcp-guard.js (token, Host, no browser Origin). The certificate is made
// on this computer (services/mcp-cert.js); clients trust it through NODE_EXTRA_CA_CERTS. The
// token lives in mcp.json in the data folder root: per computer, never in settings, backups or
// the sync file.
//
// Safety: only sites in the list open (never an arbitrary address); groups hidden by the
// parental lock are left out of every answer and cannot be opened; settings, profiles and the
// PIN cannot be changed from here; every command shows a notice in the app.
const https = require('https');
const { clipboard, ipcMain } = require('electron');
const z = require('zod');
const { McpServer } = require('@modelcontextprotocol/sdk/server/mcp.js');
const { StreamableHTTPServerTransport } = require('@modelcontextprotocol/sdk/server/streamableHttp.js');
const bus = require('../bus');
const { t } = require('../i18n');
const analytics = require('../analytics');
const { settings } = require('../settings');
const store = require('../store');
const lock = require('../lock');
const { sites, siteOfItem, byName } = require('../catalog');
const { findVideo, controlVideo, togglePip } = require('../services/video');
const { parseEpisode } = require('../services/episodes');
const { DEFAULT_PORT, newToken, checkRequest, setupText } = require('../services/mcp-guard');
const { ensureCert } = require('../services/mcp-cert');

const MAX_BODY = 1024 * 1024;
const FILE = 'mcp.json';

const INSTRUCTIONS = `AllStreams is a desktop browser for streaming sites, running on this computer.
Typical flow: "search" a title (it searches hundreds of sites and returns pages with their URLs),
then "open" a result URL, then use "player" to play / pause / seek. "now_playing" says what is on
screen. "library" lists continue-watching, watch later, series (with the next episode's URL) and
history. Only URLs of sites in AllStreams' list can be opened. Every command shows a notice in the app.`;

const text = (obj) => ({ content: [{ type: 'text', text: typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2) }] });
const fail = (msg) => ({ content: [{ type: 'text', text: msg }], isError: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function registerMcp({ ui, nav, search, library, historyStore, seriesStore, subtitles, sleep, nextEpisode }) {
  const state = store.readGlobal(FILE, {}) || {};
  if (!state.token) { state.token = newToken(); store.writeGlobal(FILE, state); }
  let server = null;          // https.Server while listening
  let status = { running: false, error: '' };
  let tls = null;             // { cert, key, file, fingerprint, notAfter } once made
  let generation = 0;         // start() calls: a slow certificate must not start an old setting

  const notice = (action) => ui.toToolbar('toast', { text: '🤖 ' + t('mcpNotice').replace('{action}', action), ms: 3000 });
  // Not hidden by the parental lock (and still in the list)
  const visible = (site) => !!site && !site.removed && !lock.groupHidden(site.group);
  const siteOfUrl = (url) => { const i = siteOfItem({ url, site: '' }); return i >= 0 ? sites[i] : null; };
  const itemOut = (it) => ({ title: it.title, url: it.url, site: it.site, ...(it.position > 0 ? { position_s: Math.round(it.position), duration_s: Math.round(it.duration || 0) } : {}) });
  const visibleItem = (it) => visible(siteOfUrl(it.url));

  // ---------- Tools ----------
  function buildServer() {
    const mcp = new McpServer({ name: 'allstreams', version: require('electron').app.getVersion() }, { instructions: INSTRUCTIONS });

    mcp.registerTool('search', {
      title: 'Search every site',
      description: 'Search a film or series on all enabled streaming sites. Waits up to wait_seconds for the search to finish and returns the pages found (title, site, URL). Pass a URL to "open" to watch it.',
      inputSchema: { query: z.string().min(1).max(100), wait_seconds: z.number().int().min(0).max(90).optional() },
      annotations: { readOnlyHint: false, openWorldHint: true },
    }, async ({ query, wait_seconds: waitS = 25 }) => {
      notice('🔍 ' + query);
      analytics.track('mcp_tool', { tool: 'search' });
      search.run(query);
      const until = Date.now() + waitS * 1000;
      let s = search.latest();
      while (Date.now() < until && !(s && s.q.toLowerCase() === query.trim().toLowerCase().slice(0, 100) && s.done)) { await wait(500); s = search.latest(); }
      if (!s) return fail('The search did not start (no enabled sites?).');
      const results = [];
      for (const r of s.results) {
        const site = sites[r.site];
        if (!visible(site)) continue;
        for (const it of r.items) results.push({ title: it.title, site: site.name, url: it.url });
      }
      return text({ query: s.q, finished: s.done, sites_answered: s.results.length, sites_total: s.total, results: results.slice(0, 80) });
    });

    mcp.registerTool('open', {
      title: 'Open a page or site',
      description: 'Open a page (a URL from "search", "library" or "now_playing") or a site\'s home page by its name. Only sites in AllStreams\' list can be opened.',
      inputSchema: { url: z.string().max(2000).optional(), site: z.string().max(100).optional(), new_tab: z.boolean().optional() },
    }, async ({ url, site, new_tab: newTab = false }) => {
      let i = -1;
      if (url) {
        if (!/^https?:\/\//i.test(url)) return fail('Only http(s) addresses.');
        i = siteOfItem({ url, site: site || '' });
      } else if (site) i = byName(sites.find((s) => s.name.toLowerCase() === site.toLowerCase())?.name);
      else return fail('Give a url or a site name.');
      if (i < 0) return fail('That address is not on a site in AllStreams\' list.');
      if (!visible(sites[i])) return fail('That site is hidden by the parental lock.');
      notice('▶ ' + sites[i].name);
      analytics.track('mcp_tool', { tool: 'open' });
      nav.openSite(i, url || null, false, { newTab });
      return text({ opened: url || sites[i].url, site: sites[i].name, tab_id: ui.activeTab.id });
    });

    mcp.registerTool('tabs', {
      title: 'Tabs',
      description: 'List, switch to, close or open tabs. "new" opens the current site in a new tab.',
      inputSchema: { action: z.enum(['list', 'switch', 'close', 'new']), tab_id: z.number().int().optional() },
    }, async ({ action, tab_id: id }) => {
      if (action !== 'list') notice('🗂 ' + action);
      if (action === 'switch') { if (!ui.tabs.some((x) => x.id === id)) return fail('No such tab.'); ui.switchTab(id); }
      if (action === 'close' && !ui.closeTab(id ?? ui.activeTab.id)) return fail('That tab cannot be closed (the last tab, or no such tab).');
      if (action === 'new') nav.newTab();
      return text(ui.tabs.map((x) => {
        const site = nav.siteOfTab(x);
        const hidden = !visible(site);
        return { tab_id: x.id, active: x === ui.activeTab, site: hidden ? '' : site.name, title: hidden ? '' : x.wc.getTitle(), url: hidden ? '' : x.wc.getURL() };
      }));
    });

    mcp.registerTool('player', {
      title: 'Control the video',
      description: 'Control the main video of the active tab. seek: value = seconds (negative = back). volume: value = change, e.g. 0.1 or -0.1 (above 1.0 boosts up to 3.0). speed: value = change, e.g. 0.25. next_episode: the page\'s next episode.',
      inputSchema: {
        action: z.enum(['play', 'pause', 'toggle', 'seek', 'volume', 'speed', 'speed_reset', 'next_episode', 'pip', 'mini_player']),
        value: z.number().min(-36000).max(36000).optional(),
      },
    }, async ({ action, value = 0 }) => {
      notice('⏯ ' + action + (value ? ' ' + value : ''));
      analytics.track('mcp_tool', { tool: 'player', action });
      const wc = ui.wc;
      if (action === 'next_episode') return (await nextEpisode.playNow()) ? text('Going to the next episode.') : fail('No next episode found on this page.');
      if (action === 'pip') return text({ pip: await togglePip(wc) });
      if (action === 'mini_player') { ui.toggleMini(); return text({ mini_player: ui.mini }); }
      let r;
      if (action === 'play') {
        const v = await findVideo(wc);
        if (!v) return fail('No video on this page.');
        r = v.paused ? await controlVideo(wc, 'toggle', 0) : await controlVideo(wc, 'status', 0);
      } else {
        const map = { pause: ['pause', 0], toggle: ['toggle', 0], seek: ['seek', value], speed: ['rate', value], speed_reset: ['rateReset', 0] };
        if (action === 'volume') {
          // Steps of the keyboard control: 0.1 below 100%, 0.25 above (boost)
          const steps = Math.min(20, Math.max(1, Math.round(Math.abs(value) / 0.1)));
          for (let k = 0; k < steps; k++) r = await controlVideo(wc, 'volume', value > 0 ? 0.1 : -0.1);
        } else r = await controlVideo(wc, ...map[action]);
      }
      if (!r) return fail('No video on this page.');
      return text({ position_s: Math.round(r.t), duration_s: Math.round(r.d), paused: r.paused, volume: Math.round(r.volume * 100) / 100, speed: r.rate, ...(r.boostFail ? { note: 'This player does not allow volume above 100%.' } : {}) });
    });

    mcp.registerTool('now_playing', {
      title: 'What is on screen',
      description: 'The active tab: site, page title and URL, season / episode when it is an episode page, and the video\'s position, duration, volume and speed.',
      inputSchema: {},
      annotations: { readOnlyHint: true },
    }, async () => {
      const wc = ui.wc;
      const site = nav.current;
      if (!visible(site)) return text({ site: '', hidden: true });
      const r = await controlVideo(wc, 'status', 0).catch(() => null);
      const ep = parseEpisode(wc.getURL(), wc.getTitle());
      return text({
        tab_id: ui.activeTab.id, site: site.name, title: wc.getTitle(), url: wc.getURL(), panel: ui.activePanel,
        ...(ep ? { season: ep.season, episode: ep.episode } : {}),
        video: r ? { position_s: Math.round(r.t), duration_s: Math.round(r.d), paused: r.paused, volume: Math.round(r.volume * 100) / 100, speed: r.rate } : null,
      });
    });

    mcp.registerTool('library', {
      title: 'Library',
      description: 'Lists from the library: continue_watching (started, not finished), watch_later, series (last episode and the guessed next episode URL), history, playlists. Open an item with "open".',
      inputSchema: { list: z.enum(['continue_watching', 'watch_later', 'series', 'history', 'playlists']), limit: z.number().int().min(1).max(100).optional() },
      annotations: { readOnlyHint: true },
    }, async ({ list, limit = 20 }) => {
      const { nextEpisodeUrl } = require('../services/episodes');
      let out;
      if (list === 'continue_watching') out = historyStore.list().filter((it) => it.position > 0 && it.duration > 0 && it.duration - it.position > 60 && visibleItem(it)).map(itemOut);
      else if (list === 'history') out = historyStore.list().filter(visibleItem).map(itemOut);
      else if (list === 'watch_later') out = library.store.get().saved.filter(visibleItem).map(itemOut);
      else if (list === 'series') {
        out = seriesStore.list().filter((s) => visibleItem(s)).map((s) => ({ name: s.name, site: s.site, season: s.season, episode: s.episode, url: s.url, next_episode_url: nextEpisodeUrl(s.url) || null }));
      } else out = library.store.get().playlists.map((p) => ({ name: p.name, items: p.items.filter(visibleItem).map(itemOut) }));
      return text(out.slice(0, limit));
    });

    mcp.registerTool('subtitles', {
      title: 'Subtitles',
      description: 'search: find subtitles on OpenSubtitles for what is playing (needs the user\'s OpenSubtitles key in settings; query and language default to the page and the last language). apply: show one on the video (file_id, language and release from a search result). off: hide them.',
      inputSchema: {
        action: z.enum(['search', 'apply', 'off']),
        query: z.string().max(200).optional(), language: z.string().max(10).optional(),
        file_id: z.number().int().optional(), release: z.string().max(200).optional(),
      },
    }, async ({ action, query, language, file_id: fileId, release }) => {
      notice('💬 ' + action);
      if (action === 'off') return text(await subtitles.off());
      if (action === 'apply') {
        if (!fileId) return fail('file_id is needed (from a search result).');
        const r = await subtitles.download({ fileId, lang: language || '', release: release || '' });
        return r.ok ? text(r) : fail('Could not load the subtitle: ' + (r.error || 'error'));
      }
      const info = await subtitles.info();
      const r = await subtitles.search({ query: query || info.query, lang: language || info.lang, year: info.year, season: info.season, episode: info.episode, tmdb: query ? null : info.tmdb });
      if (!r.ok) return fail(r.error === 'key' ? 'No OpenSubtitles key in AllStreams\' settings.' : 'Subtitle search failed: ' + r.error);
      return text(r.results.slice(0, 20));
    });

    mcp.registerTool('sleep_timer', {
      title: 'Sleep timer',
      description: 'start: pause (or quit, as set in the app) after the given minutes. end_of_video: when the current video ends. cancel. status.',
      inputSchema: { action: z.enum(['start', 'end_of_video', 'cancel', 'status']), minutes: z.number().int().min(1).max(600).optional() },
    }, async ({ action, minutes }) => {
      if (action !== 'status') notice('🌙 ' + action + (minutes ? ' ' + minutes : ''));
      if (action === 'start') { if (!minutes) return fail('minutes is needed.'); sleep.start(minutes); }
      if (action === 'end_of_video') sleep.endOfVideo();
      if (action === 'cancel') sleep.cancel();
      return text(sleep.status());
    });

    return mcp;
  }

  // ---------- HTTP ----------
  async function handle(req, res) {
    const deny = checkRequest({ method: req.method, path: req.url, host: req.headers.host, origin: req.headers.origin, authorization: req.headers.authorization },
      { port: settings.mcpPort, token: state.token });
    if (deny) {
      res.writeHead(deny.status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message: deny.error }, id: null }));
      return;
    }
    let size = 0;
    const chunks = [];
    for await (const c of req) {
      size += c.length;
      if (size > MAX_BODY) { res.writeHead(413).end(); return; }
      chunks.push(c);
    }
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch {
      res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null }));
      return;
    }
    const mcp = buildServer();
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on('close', () => { transport.close().catch(() => {}); mcp.close().catch(() => {}); });
    await mcp.connect(transport);
    await transport.handleRequest(req, res, body);
  }

  function stop() {
    if (server) { server.close(); server.closeAllConnections?.(); server = null; }
    status = { running: false, error: '' };
  }
  async function start() {
    stop();
    const mine = ++generation;
    if (!settings.mcpEnabled) { broadcast(); return; }
    try {
      tls = await ensureCert(require('path').dirname(store.globalFile(FILE)));
    } catch (e) {
      console.error('MCP certificate could not be made:', e.message);
      status = { running: false, error: 'error' };
      broadcast();
      return;
    }
    if (mine !== generation || !settings.mcpEnabled) return;
    const port = settings.mcpPort;
    const srv = https.createServer({ key: tls.key, cert: tls.cert, minVersion: 'TLSv1.2' }, (req, res) => {
      handle(req, res).catch((e) => {
        console.error('MCP request failed:', e.message);
        if (!res.headersSent) res.writeHead(500).end();
      });
    });
    srv.on('error', (e) => {
      status = { running: false, error: e.code === 'EADDRINUSE' ? 'busy' : 'error' };
      if (server === srv) server = null;
      broadcast();
    });
    srv.listen(port, '127.0.0.1', () => { status = { running: true, error: '' }; broadcast(); });
    server = srv;
  }

  const info = () => ({
    enabled: !!settings.mcpEnabled, port: settings.mcpPort, ...status,
    certFile: tls ? tls.file : '', fingerprint: tls ? tls.fingerprint : '',
    command: tls ? setupText(settings.mcpPort, state.token, tls.file) : '',
  });
  const broadcast = () => bus.emit('mcp-state', info());

  bus.on('setting', (key) => { if (key === 'mcpEnabled' || key === 'mcpPort') start(); });
  require('electron').app.on('before-quit', stop);
  ipcMain.handle('mcp-info', () => info());
  ipcMain.handle('mcp-copy', () => { clipboard.writeText(info().command); return true; });
  ipcMain.handle('mcp-token-new', () => {
    state.token = newToken();
    store.writeGlobal(FILE, state);
    return info();
  });
  start();
  return { info };
}

module.exports = { registerMcp, DEFAULT_PORT };
