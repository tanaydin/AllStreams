// Secure DNS (DNS over HTTPS) providers and proxy address checks. Pure functions (unit tested).

const DNS_PROVIDERS = {
  cloudflare: 'https://cloudflare-dns.com/dns-query',
  google: 'https://dns.google/dns-query',
  quad9: 'https://dns.quad9.net/dns-query',
  adguard: 'https://dns.adguard-dns.com/dns-query', // also blocks ad domains
};
const DNS_MODES = ['system', ...Object.keys(DNS_PROVIDERS), 'custom'];

// A DNS-over-HTTPS address: https, a host, no credentials; returned normalized or null
function cleanDohUrl(value) {
  const s = String(value || '').trim();
  if (!s || s.length > 300) return null;
  let u;
  try { u = new URL(s); } catch { return null; }
  if (u.protocol !== 'https:' || !u.hostname || u.username || u.password) return null;
  return u.toString();
}

// DoH servers for a setting, [] = system DNS
function dohServers(mode, customUrl) {
  if (DNS_PROVIDERS[mode]) return [DNS_PROVIDERS[mode]];
  if (mode === 'custom') { const u = cleanDohUrl(customUrl); return u ? [u] : []; }
  return [];
}

// Proxy as scheme://host:port (http, https, socks4, socks5); '' stays '' (direct); null = invalid
const PROXY_RE = /^(https?|socks4|socks5):\/\/(\[[0-9a-f:.]+\]|[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*):(\d{1,5})\/?$/i;
function cleanProxy(value) {
  const s = String(value || '').trim();
  if (!s) return '';
  const m = PROXY_RE.exec(s);
  if (!m) return null;
  const port = Number(m[6]);
  if (port < 1 || port > 65535) return null;
  return `${m[1].toLowerCase()}://${m[2].toLowerCase()}:${port}`;
}

module.exports = { DNS_PROVIDERS, DNS_MODES, cleanDohUrl, dohServers, cleanProxy };
