// In-app updates for unsigned macOS, the portable .exe and the .deb (services/self-update.js)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile, spawn } = require('child_process');
const { promisify } = require('util');
// Async on purpose: a blocked event loop would never reap the finished child, and the
// script's `kill -0` would see it as running forever
const sh = promisify(execFile);
const u = require('../src/main/services/self-update');

test('self-update: which package is running', () => {
  const mac = '/Applications/AllStreams.app/Contents/MacOS/AllStreams';
  assert.equal(u.packageKind({ platform: 'darwin', execPath: mac, packaged: true, signedMac: false }), 'mac');
  assert.equal(u.packageKind({ platform: 'darwin', execPath: mac, packaged: true, signedMac: true }), null); // electron-updater
  assert.equal(u.packageKind({ platform: 'win32', env: { PORTABLE_EXECUTABLE_FILE: 'C:\\a\\AllStreams.exe' }, packaged: true }), 'portable');
  assert.equal(u.packageKind({ platform: 'win32', env: {}, packaged: true }), null);                       // installer
  assert.equal(u.packageKind({ platform: 'linux', env: {}, execPath: '/opt/AllStreams/allstreams', packaged: true }), 'deb');
  assert.equal(u.packageKind({ platform: 'linux', env: { APPIMAGE: '/x.AppImage' }, execPath: '/tmp/.mount/allstreams', packaged: true }), null);
  assert.equal(u.packageKind({ platform: 'linux', env: {}, execPath: '/usr/bin/allstreams', packaged: true }), null);
  assert.equal(u.packageKind({ platform: 'darwin', execPath: mac, packaged: false }), null);             // npm start
});

test('self-update: release file per package and machine', () => {
  assert.equal(u.assetName('mac', '1.2.3', 'arm64'), 'AllStreams-1.2.3-mac-arm64.zip');
  assert.equal(u.assetName('mac', '1.2.3', 'x64'), 'AllStreams-1.2.3-mac-x64.zip');
  assert.equal(u.assetName('portable', '1.2.3', 'x64'), 'AllStreams-1.2.3-win-portable.exe');
  assert.equal(u.assetName('deb', '1.2.3', 'x64'), 'AllStreams-1.2.3-linux-amd64.deb');
  assert.equal(u.assetName('deb', '1.2.3', 'arm64'), null);
  assert.equal(u.assetUrl('1.2.3', 'AllStreams-1.2.3-mac-x64.zip'), 'https://github.com/tanaydin/AllStreams/releases/download/v1.2.3/AllStreams-1.2.3-mac-x64.zip');
  assert.equal(u.appBundle('/Users/a/Apps/AllStreams.app/Contents/MacOS/AllStreams'), '/Users/a/Apps/AllStreams.app');
  assert.equal(u.appBundle('/usr/bin/allstreams'), null);
  assert.ok(u.translocated('/private/var/folders/x/AppTranslocation/ABC/d/AllStreams.app'));
  assert.deepEqual(u.debInstallArgs('/tmp/a.deb'), ['dpkg', '-i', '/tmp/a.deb']);
});

test('self-update: portable script swaps the .exe, then starts it', () => {
  const s = u.portableScript({ target: 'C:\\Apps\\AllStreams.exe', newExe: 'C:\\Apps\\AllStreams.exe.new' });
  assert.match(s, /move \/y "C:\\Apps\\AllStreams\.exe\.new" "C:\\Apps\\AllStreams\.exe"/);
  assert.match(s, /start "" "C:\\Apps\\AllStreams\.exe"/);
  assert.ok(s.includes('\r\n'));
});

// The macOS swap script is plain sh: run it for real on fake bundles (xattr and open stubbed)
test('self-update: mac script waits for the app, swaps the bundle and opens it', { skip: process.platform === 'win32' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-su-'));
  const bin = path.join(dir, 'bin'); fs.mkdirSync(bin);
  for (const c of ['xattr', 'open']) fs.writeFileSync(path.join(bin, c), `#!/bin/sh\necho ${c} "$@" >> ${dir}/calls\n`, { mode: 0o755 });
  const oldApp = path.join(dir, "My Apps", "AllStreams.app"), newApp = path.join(dir, 'upd', 'AllStreams.app');
  fs.mkdirSync(oldApp, { recursive: true }); fs.writeFileSync(path.join(oldApp, 'v'), 'old');
  fs.mkdirSync(newApp, { recursive: true }); fs.writeFileSync(path.join(newApp, 'v'), 'new');
  const sleeper = spawn('sleep', ['1']);
  const script = path.join(dir, 'u.sh');
  fs.writeFileSync(script, u.macScript({ pid: sleeper.pid, oldApp, newApp }), { mode: 0o755 });
  const t0 = Date.now();
  await sh('/bin/sh', [script], { env: { ...process.env, PATH: bin + ':' + process.env.PATH }, timeout: 10000 });
  assert.ok(Date.now() - t0 >= 700, 'waited for the app to quit');
  assert.equal(fs.readFileSync(path.join(oldApp, 'v'), 'utf8'), 'new');
  assert.ok(!fs.existsSync(oldApp + '.old'));
  assert.ok(!fs.existsSync(script), 'script removes itself');
  assert.match(fs.readFileSync(path.join(dir, 'calls'), 'utf8'), /xattr -dr com\.apple\.quarantine .*AllStreams\.app\nopen .*AllStreams\.app/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('self-update: mac script keeps the old app when the new one is missing', { skip: process.platform === 'win32' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-su-'));
  const bin = path.join(dir, 'bin'); fs.mkdirSync(bin);
  for (const c of ['xattr', 'open']) fs.writeFileSync(path.join(bin, c), '#!/bin/sh\n', { mode: 0o755 });
  const oldApp = path.join(dir, 'AllStreams.app');
  fs.mkdirSync(oldApp); fs.writeFileSync(path.join(oldApp, 'v'), 'old');
  const script = path.join(dir, 'u.sh');
  fs.writeFileSync(script, u.macScript({ pid: 999999, oldApp, newApp: path.join(dir, 'missing.app') }), { mode: 0o755 });
  await sh('/bin/sh', [script], { env: { ...process.env, PATH: bin + ':' + process.env.PATH }, timeout: 10000 });
  assert.equal(fs.readFileSync(path.join(oldApp, 'v'), 'utf8'), 'old');
  fs.rmSync(dir, { recursive: true, force: true });
});
