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

// The macOS scripts are plain sh: run them for real on fake bundles. ditto, xattr, open and
// osascript are stubbed (ditto copies; osascript runs the swap script it is given, as admin would).
function macRig() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-su-'));
  const bin = path.join(dir, 'bin'); fs.mkdirSync(bin);
  const stub = (name, body) => fs.writeFileSync(path.join(bin, name), `#!/bin/sh\necho ${name} "$@" >> '${dir}/calls'\n${body}\n`, { mode: 0o755 });
  stub('ditto', 'cp -R "$1" "$2"');
  stub('xattr', '');
  stub('open', '');
  stub('osascript', 'for a; do last="$a"; done; /bin/sh "$last"');
  const env = { ...process.env, PATH: bin + ':' + process.env.PATH };
  const calls = () => (fs.existsSync(path.join(dir, 'calls')) ? fs.readFileSync(path.join(dir, 'calls'), 'utf8') : '');
  return { dir, env, calls };
}
function macRun(rig, { pid, oldApp, newApp, admin }) {
  const swapFile = path.join(rig.dir, 'swap.sh'), script = path.join(rig.dir, 'u.sh');
  fs.writeFileSync(swapFile, u.macSwapScript({ oldApp, newApp }), { mode: 0o755 });
  fs.writeFileSync(script, u.macScript({ pid, oldApp, swapFile, admin }), { mode: 0o755 });
  return sh('/bin/sh', [script], { env: rig.env, timeout: 10000 }).then(() => ({ swapFile, script }));
}
const bundle = (p, v) => { fs.mkdirSync(p, { recursive: true }); fs.writeFileSync(path.join(p, 'v'), v); };

test('self-update: mac script waits for the app, swaps the bundle and opens it', { skip: process.platform === 'win32' }, async () => {
  const rig = macRig();
  const oldApp = path.join(rig.dir, 'My Apps', 'AllStreams.app'), newApp = path.join(rig.dir, 'upd', 'AllStreams.app');
  bundle(oldApp, 'old'); bundle(newApp, 'new');
  const sleeper = spawn('sleep', ['1']);
  const t0 = Date.now();
  const { swapFile, script } = await macRun(rig, { pid: sleeper.pid, oldApp, newApp, admin: false });
  assert.ok(Date.now() - t0 >= 700, 'waited for the app to quit');
  assert.equal(fs.readFileSync(path.join(oldApp, 'v'), 'utf8'), 'new');
  assert.ok(!fs.existsSync(oldApp + '.old') && !fs.existsSync(newApp));
  assert.ok(!fs.existsSync(script) && !fs.existsSync(swapFile), 'scripts remove themselves');
  assert.doesNotMatch(rig.calls(), /osascript/);
  assert.match(rig.calls(), /xattr -dr com\.apple\.quarantine .*AllStreams\.app\nopen .*AllStreams\.app/);
  fs.rmSync(rig.dir, { recursive: true, force: true });
});

test('self-update: mac script asks for the admin password for a folder the user cannot write to', { skip: process.platform === 'win32' }, async () => {
  const rig = macRig();
  const oldApp = path.join(rig.dir, 'Applications', 'AllStreams.app'), newApp = path.join(rig.dir, 'upd', 'AllStreams.app');
  bundle(oldApp, 'old'); bundle(newApp, 'new');
  await macRun(rig, { pid: 999999, oldApp, newApp, admin: true });
  assert.match(rig.calls(), /^osascript -e on run argv -e do shell script .* with administrator privileges -e end run .*swap\.sh$/m);
  assert.equal(fs.readFileSync(path.join(oldApp, 'v'), 'utf8'), 'new');
  fs.rmSync(rig.dir, { recursive: true, force: true });
});

test('self-update: mac script keeps the old app when the new one is missing', { skip: process.platform === 'win32' }, async () => {
  const rig = macRig();
  const oldApp = path.join(rig.dir, 'AllStreams.app');
  bundle(oldApp, 'old');
  await macRun(rig, { pid: 999999, oldApp, newApp: path.join(rig.dir, 'missing.app'), admin: false });
  assert.equal(fs.readFileSync(path.join(oldApp, 'v'), 'utf8'), 'old');
  assert.match(rig.calls(), /open .*AllStreams\.app/, 'the old app opens again');
  fs.rmSync(rig.dir, { recursive: true, force: true });
});

test('self-update: an app run from Downloads is installed to Applications; elevated .exe swap', () => {
  assert.equal(u.macTarget('/private/var/folders/x/AppTranslocation/ABC/d/AllStreams.app'), '/Applications/AllStreams.app');
  assert.equal(u.macTarget('/Users/a/Apps/AllStreams.app'), '/Users/a/Apps/AllStreams.app');
  const args = u.portableElevateArgs('C:\\Temp\\allstreams-update.cmd');
  assert.equal(args[0], '-NoProfile');
  assert.match(args[3], /Start-Process -FilePath cmd\.exe -ArgumentList '\/c "C:\\Temp\\allstreams-update\.cmd"' -Verb RunAs/);
});

test('self-update: the installer runs in its own session and reports how it ended', { skip: process.platform === 'win32' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'allstreams-su-'));
  const out = path.join(dir, 'pgid');
  await u.runInOwnSession('/bin/sh', ['-c', `ps -o pgid= -p $$ > '${out}'`]);
  const own = Number(fs.readFileSync(out, 'utf8').trim());
  const mine = Number(require('child_process').execFileSync('ps', ['-o', 'pgid=', '-p', String(process.pid)]).toString().trim());
  assert.ok(own > 0 && own !== mine, `own process group (${own} vs ${mine}): a closing app or terminal does not stop it`);
  await assert.rejects(u.runInOwnSession('/bin/sh', ['-c', 'exit 126']), /password prompt was cancelled/);
  await assert.rejects(u.runInOwnSession('/bin/sh', ['-c', 'exit 3']), /exit code 3/);
  fs.rmSync(dir, { recursive: true, force: true });
});
