// TLS certificate of the built-in MCP server (features/mcp.js): self-signed, made on this
// computer for localhost / 127.0.0.1 / ::1, kept in the data folder root (mcp-cert.pem,
// mcp-key.pem). The private key never leaves the computer. A certificate that is missing,
// unreadable or within 30 days of expiry is replaced.
//
// MCP clients have to trust it: Claude Code (and other Node-based clients) with
// NODE_EXTRA_CA_CERTS pointing at mcp-cert.pem.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CERT_FILE = 'mcp-cert.pem';
const KEY_FILE = 'mcp-key.pem';
const VALID_DAYS = 825;
const RENEW_DAYS = 30;

// { notAfter (ms), fingerprint (SHA-256, AA:BB:…) } of a PEM certificate, or null
function describe(certPem) {
  try {
    const x = new crypto.X509Certificate(certPem);
    return { notAfter: Date.parse(x.validTo), fingerprint: x.fingerprint256 };
  } catch { return null; }
}

// Does the key belong to the certificate?
function matches(certPem, keyPem) {
  try { return new crypto.X509Certificate(certPem).checkPrivateKey(crypto.createPrivateKey(keyPem)); } catch { return false; }
}

const needsNew = (certPem, keyPem, now = Date.now()) => {
  const d = describe(certPem);
  return !d || !matches(certPem, keyPem) || d.notAfter - now < RENEW_DAYS * 86400000;
};

async function generate(now = Date.now()) {
  const selfsigned = require('selfsigned');
  const pems = await selfsigned.generate([{ name: 'commonName', value: 'AllStreams MCP (this computer)' }], {
    keyType: 'ec', curve: 'P-256', algorithm: 'sha256',
    notBeforeDate: new Date(now - 86400000), // a clock a little behind still accepts it
    notAfterDate: new Date(now + VALID_DAYS * 86400000),
    extensions: [
      { name: 'basicConstraints', cA: false, critical: true },
      { name: 'keyUsage', digitalSignature: true, critical: true },
      { name: 'extKeyUsage', serverAuth: true },
      { name: 'subjectAltName', altNames: [{ type: 2, value: 'localhost' }, { type: 7, ip: '127.0.0.1' }, { type: 7, ip: '::1' }] },
    ],
  });
  return { cert: pems.cert, key: pems.private };
}

// The certificate to use, made or renewed when needed: { cert, key, file, fingerprint, notAfter, renewed }
async function ensureCert(dir) {
  const certFile = path.join(dir, CERT_FILE), keyFile = path.join(dir, KEY_FILE);
  let cert = '', key = '';
  try { cert = fs.readFileSync(certFile, 'utf8'); key = fs.readFileSync(keyFile, 'utf8'); } catch { /* not made yet */ }
  let renewed = false;
  if (needsNew(cert, key)) {
    ({ cert, key } = await generate());
    // Only this user may read the key
    fs.writeFileSync(keyFile, key, { mode: 0o600 });
    try { fs.chmodSync(keyFile, 0o600); } catch { /* Windows: the profile folder is already private */ }
    fs.writeFileSync(certFile, cert);
    renewed = true;
  }
  return { cert, key, file: certFile, ...describe(cert), renewed };
}

module.exports = { ensureCert, needsNew, describe, generate, CERT_FILE, KEY_FILE };
