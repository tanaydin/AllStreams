// AniList and MyAnimeList API clients: sign-in addresses, the user's name, search and progress
// updates. fetch is passed in (Electron's net.fetch in the app, a stub in tests).

// ---------- AniList (GraphQL, implicit grant: the token comes back in the redirect address) ----------
const ANILIST_API = 'https://graphql.anilist.co';

const anilist = {
  authorizeUrl: (clientId) => `https://anilist.co/api/v2/oauth/authorize?client_id=${encodeURIComponent(clientId)}&response_type=token`,
  // Token from the address AniList redirects to (#access_token=…&expires_in=…), or null
  tokenFromRedirect(url) {
    const hash = String(url || '').split('#')[1];
    if (!hash) return null;
    const p = new URLSearchParams(hash);
    const token = p.get('access_token');
    return token ? { token, expiresAt: Date.now() + (Number(p.get('expires_in')) || 365 * 86400) * 1000 } : null;
  },
  async query(fetch, token, query, variables) {
    const r = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ query, variables }),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || j.errors) throw new Error((j && j.errors && j.errors[0] && j.errors[0].message) || 'AniList ' + r.status);
    return j.data;
  },
  async viewer(fetch, token) {
    const d = await anilist.query(fetch, token, 'query { Viewer { id name } }');
    return d.Viewer.name;
  },
  // -> [{ id, titles, episodes, progress, status }]
  async search(fetch, token, q) {
    const d = await anilist.query(fetch, token, `query ($q: String) { Page(perPage: 8) { media(search: $q, type: ANIME) {
      id episodes title { romaji english native } synonyms mediaListEntry { progress status } } } }`, { q });
    return d.Page.media.map((m) => ({
      id: m.id, episodes: m.episodes || 0,
      titles: [m.title.english, m.title.romaji, m.title.native, ...(m.synonyms || [])],
      progress: m.mediaListEntry ? m.mediaListEntry.progress || 0 : 0,
      status: m.mediaListEntry ? m.mediaListEntry.status : null,
    }));
  },
  async save(fetch, token, id, progress, done) {
    await anilist.query(fetch, token, `mutation ($id: Int, $p: Int, $s: MediaListStatus) {
      SaveMediaListEntry(mediaId: $id, progress: $p, status: $s) { id } }`, { id, p: progress, s: done ? 'COMPLETED' : 'CURRENT' });
  },
};

// ---------- MyAnimeList (OAuth 2 with PKCE "plain"; the code comes back in the redirect address) ----------
const MAL_REDIRECT = 'http://localhost/allstreams';
const MAL_API = 'https://api.myanimelist.net/v2';

const form = (o) => Object.entries(o).map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v)).join('&');

const mal = {
  REDIRECT: MAL_REDIRECT,
  authorizeUrl: (clientId, verifier, state) => 'https://myanimelist.net/v1/oauth2/authorize?' + form({
    response_type: 'code', client_id: clientId, code_challenge: verifier, code_challenge_method: 'plain', state, redirect_uri: MAL_REDIRECT,
  }),
  // { code } from the redirect address when the state matches, or null
  codeFromRedirect(url, state) {
    if (!String(url || '').startsWith(MAL_REDIRECT)) return null;
    let u;
    try { u = new URL(url); } catch { return null; }
    const code = u.searchParams.get('code');
    return code && u.searchParams.get('state') === state ? { code } : null;
  },
  async token(fetch, body) {
    const r = await fetch('https://myanimelist.net/v1/oauth2/token', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form(body),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || !j.access_token) throw new Error('MyAnimeList ' + r.status);
    return { token: j.access_token, refresh: j.refresh_token, expiresAt: Date.now() + (Number(j.expires_in) || 2592000) * 1000 };
  },
  exchange: (fetch, clientId, code, verifier) => mal.token(fetch, { client_id: clientId, grant_type: 'authorization_code', code, code_verifier: verifier, redirect_uri: MAL_REDIRECT }),
  refresh: (fetch, clientId, refresh) => mal.token(fetch, { client_id: clientId, grant_type: 'refresh_token', refresh_token: refresh }),
  async get(fetch, token, path) {
    const r = await fetch(MAL_API + path, { headers: { Authorization: 'Bearer ' + token } });
    if (r.status === 401) throw Object.assign(new Error('unauthorized'), { status: 401 });
    if (!r.ok) throw new Error('MyAnimeList ' + r.status);
    return r.json();
  },
  async viewer(fetch, token) { return (await mal.get(fetch, token, '/users/@me')).name; },
  async search(fetch, token, q) {
    const j = await mal.get(fetch, token, '/anime?' + form({ q, limit: 8, fields: 'alternative_titles,num_episodes,my_list_status' }));
    return (j.data || []).map(({ node: n }) => ({
      id: n.id, episodes: n.num_episodes || 0,
      titles: [n.title, n.alternative_titles && n.alternative_titles.en, n.alternative_titles && n.alternative_titles.ja, ...((n.alternative_titles && n.alternative_titles.synonyms) || [])],
      progress: n.my_list_status ? n.my_list_status.num_episodes_watched || 0 : 0,
      status: n.my_list_status ? n.my_list_status.status : null,
    }));
  },
  async save(fetch, token, id, progress, done) {
    const r = await fetch(`${MAL_API}/anime/${id}/my_list_status`, {
      method: 'PATCH', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form({ num_watched_episodes: progress, status: done ? 'completed' : 'watching' }),
    });
    if (r.status === 401) throw Object.assign(new Error('unauthorized'), { status: 401 });
    if (!r.ok) throw new Error('MyAnimeList ' + r.status);
  },
};

// Should a list entry move to this episode? Only forward, and not for a finished show
// (a rewatch is the user's business).
const shouldUpdate = (entry, episode) => episode > (entry.progress || 0) && !/^(COMPLETED|completed)$/.test(entry.status || '');

module.exports = { anilist, mal, shouldUpdate };
