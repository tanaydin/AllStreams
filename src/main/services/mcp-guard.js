// Who may talk to the built-in MCP server (features/mcp.js). Pure functions (unit tested).
//
// The server listens on 127.0.0.1 only. On top of that every request must:
//   - go to /mcp with POST (the server is stateless: no GET stream, no DELETE)
//   - name this computer in its Host header: a web page that points its own domain at 127.0.0.1
//     (DNS rebinding) sends its domain there, and is refused
//   - carry no Origin header: browsers always send one, MCP clients do not, so no web page can
//     drive the app even if it guessed the token
//   - carry the token: Authorization: Bearer <token>
const crypto = require('crypto');

const DEFAULT_PORT = 7884;
const newToken = () => crypto.randomBytes(24).toString('base64url');

// Ports a user may pick: not the privileged ones
const validPort = (n) => Number.isInteger(n) && n >= 1024 && n <= 65535;

function sameSecret(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/**
 * @param {{ method, path, host, origin, authorization }} req  (header values may be undefined)
 * @param {{ port, token }} cfg
 * @returns null when allowed, else { status, error }
 */
function checkRequest(req, { port, token }) {
  const path = String(req.path || '').split('?')[0];
  if (path !== '/mcp') return { status: 404, error: 'Not found' };
  const hosts = [`127.0.0.1:${port}`, `localhost:${port}`, `[::1]:${port}`];
  if (!hosts.includes(String(req.host || '').toLowerCase())) return { status: 403, error: 'Host not allowed' };
  if (req.origin !== undefined && req.origin !== '') return { status: 403, error: 'Browser requests are not allowed' };
  const auth = String(req.authorization || '');
  if (!token || !auth.startsWith('Bearer ') || !sameSecret(auth.slice(7), token)) return { status: 401, error: 'Missing or wrong token' };
  if (req.method !== 'POST') return { status: 405, error: 'Use POST' };
  return null;
}

// The command that adds this server to Claude Code
const claudeCommand = (port, token) => `claude mcp add --transport http allstreams https://127.0.0.1:${port}/mcp --header "Authorization: Bearer ${token}"`;

// Makes Claude Code trust this computer's certificate (services/mcp-cert.js): Windows keeps it
// with setx; elsewhere the line goes into the shell profile (~/.bashrc, ~/.zshrc)
const certEnvLine = (file, platform = process.platform) => (platform === 'win32'
  ? `setx NODE_EXTRA_CA_CERTS "${file}"`
  : `export NODE_EXTRA_CA_CERTS="${file}"`);

// What "Copy Claude Code command" copies: trust the certificate, then add the server
const setupText = (port, token, file, platform = process.platform) => certEnvLine(file, platform) + '\n' + claudeCommand(port, token);

module.exports = { DEFAULT_PORT, newToken, validPort, checkRequest, claudeCommand, certEnvLine, setupText };
