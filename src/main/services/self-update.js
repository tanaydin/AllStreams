// In-app updates for the packages electron-updater cannot replace (features/updates.js): the
// unsigned macOS app, the portable Windows .exe and the Linux .deb. The new package is downloaded
// from the GitHub release; the macOS app and the portable .exe are swapped by a small script
// once the app has quit, the .deb is installed with pkexec (the system's password prompt).
// Pure helpers: which package this is, which release file it needs, the swap scripts.
const path = require('path');

const REPO = 'tanaydin/AllStreams';

// 'mac' | 'portable' | 'deb' | null (null: electron-updater's job, or not updatable in place)
function packageKind({ platform, env = {}, execPath = '', packaged, signedMac }) {
  if (!packaged) return null;
  if (platform === 'darwin') return signedMac ? null : (appBundle(execPath) ? 'mac' : null);
  if (platform === 'win32') return env.PORTABLE_EXECUTABLE_FILE ? 'portable' : null;
  if (platform === 'linux') return !env.APPIMAGE && execPath.startsWith('/opt/') ? 'deb' : null;
  return null;
}

// Release file for a package kind, or null when the release has none for this machine
function assetName(kind, version, arch) {
  if (kind === 'mac') return ['arm64', 'x64'].includes(arch) ? `AllStreams-${version}-mac-${arch}.zip` : null;
  if (kind === 'portable') return `AllStreams-${version}-win-portable.exe`;
  if (kind === 'deb') return arch === 'x64' ? `AllStreams-${version}-linux-amd64.deb` : null;
  return null;
}

const assetUrl = (version, name) => `https://github.com/${REPO}/releases/download/v${version}/${encodeURIComponent(name)}`;

// /Applications/AllStreams.app/Contents/MacOS/AllStreams -> /Applications/AllStreams.app
function appBundle(execPath) {
  const m = /^(.*?\.app)\/Contents\/MacOS\/[^/]+$/.exec(String(execPath));
  return m ? m[1] : null;
}

// macOS runs a downloaded app that was never moved from a read-only, random place
// ("App Translocation"): it cannot be replaced there
const translocated = (bundle) => /\/AppTranslocation\//.test(String(bundle));

const sh = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";

// Waits for the app to quit, swaps the bundle (the old one comes back if that fails), drops the
// download quarantine and opens the new version
function macScript({ pid, oldApp, newApp }) {
  const o = sh(oldApp), n = sh(newApp), b = sh(oldApp + '.old');
  return [
    '#!/bin/sh',
    `while kill -0 ${Number(pid)} 2>/dev/null; do sleep 0.5; done`,
    `rm -rf ${b}`,
    `if mv ${o} ${b} && mv ${n} ${o}; then rm -rf ${b}; else rm -rf ${o}; mv ${b} ${o}; fi`,
    `xattr -dr com.apple.quarantine ${o} 2>/dev/null`,
    `open ${o}`,
    'rm -f "$0"',
    '',
  ].join('\n');
}

// Waits until the running .exe can be replaced (it is locked while the app runs), then starts
// the new one; gives up after about two minutes and keeps the old one
function portableScript({ target, newExe }) {
  const q = (s) => '"' + String(s).replace(/"/g, '') + '"';
  return [
    '@echo off',
    'set n=0',
    ':wait',
    'timeout /t 1 /nobreak >nul',
    `move /y ${q(newExe)} ${q(target)} >nul 2>&1 && goto done`,
    'set /a n+=1',
    'if %n% lss 120 goto wait',
    `del ${q(newExe)}`,
    'goto end',
    ':done',
    `start "" ${q(target)}`,
    ':end',
    '(goto) 2>nul & del "%~f0"',
    '',
  ].join('\r\n');
}

// pkexec arguments that install a downloaded .deb (Linux only: always a POSIX path)
const debInstallArgs = (file) => ['dpkg', '-i', path.posix.resolve(file)];

module.exports = { packageKind, assetName, assetUrl, appBundle, translocated, macScript, portableScript, debInstallArgs };
