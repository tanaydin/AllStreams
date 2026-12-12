#!/usr/bin/env node
// Writes the Scoop manifest (allstreams.json) for one release to stdout.
//   node packaging/scoop/render-manifest.js <version> <x64 setup exe> <arm64 setup exe>
// Scoop installs from the NSIS installer without running it: the app is the app-64.7z /
// app-arm64.7z archive inside it (the same way Scoop's "extras" bucket installs Electron apps).
// checkver / autoupdate let `scoop update` find newer releases even before the bucket is updated.
const fs = require('fs');
const crypto = require('crypto');

const [version, x64, arm64] = process.argv.slice(2);
if (!version || !x64 || !arm64) {
  console.error('usage: render-manifest.js <version> <x64 setup exe> <arm64 setup exe>');
  process.exit(1);
}
const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const base = 'https://github.com/tanaydin/AllStreams/releases/download/v';
const url = (v, arch) => `${base}${v}/AllStreams-${v}-win-setup-${arch}.exe#/dl.7z`;
const install = (archive) => ({
  script: [
    `Expand-7zipArchive "$dir\\\`$PLUGINSDIR\\${archive}" "$dir"`,
    'Remove-Item "$dir\\`$PLUGINSDIR" -Recurse -Force',
  ],
});

const manifest = {
  version,
  description: 'Browser for streaming sites that blocks popups, redirects and ads',
  homepage: 'https://github.com/tanaydin/AllStreams',
  license: 'MIT',
  architecture: {
    '64bit': { url: url(version, 'x64'), hash: sha(x64), installer: install('app-64.7z') },
    arm64: { url: url(version, 'arm64'), hash: sha(arm64), installer: install('app-arm64.7z') },
  },
  shortcuts: [['AllStreams.exe', 'AllStreams']],
  checkver: { github: 'https://github.com/tanaydin/AllStreams' },
  autoupdate: {
    architecture: {
      '64bit': { url: url('$version', 'x64') },
      arm64: { url: url('$version', 'arm64') },
    },
  },
};
process.stdout.write(JSON.stringify(manifest, null, 4) + '\n');
