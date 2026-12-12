# Package managers

Every release (`.github/workflows/build.yml`) updates these after the GitHub release is out.
Each job is skipped, with a warning, while its secret is missing.

| Manager | Install | Job | Secret |
|---|---|---|---|
| Homebrew (macOS) | `brew install --cask tanaydin/allstreams/allstreams` | `homebrew` | `HOMEBREW_TAP_TOKEN` |
| Scoop (Windows) | `scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams`<br>`scoop install allstreams` | `scoop` | `SCOOP_BUCKET_TOKEN` |
| winget (Windows) | `winget install tanaydin.AllStreams` | `winget` | `WINGET_TOKEN` |

## Homebrew

`homebrew/render-cask.sh` writes `Casks/allstreams.rb` in
[tanaydin/homebrew-allstreams](https://github.com/tanaydin/homebrew-allstreams).

## Scoop

`scoop/render-manifest.js` writes `bucket/allstreams.json` in the bucket repository. Scoop does not
run the installer: it opens the NSIS setup file as an archive and unpacks the app from
`$PLUGINSDIR/app-64.7z` (x64) or `app-arm64.7z` (arm64), the way Scoop's "extras" bucket installs
Electron apps. The manifest also has `checkver` / `autoupdate`, so `scoop update` finds new
releases on GitHub by itself.

One-time setup:

1. Create the public repository `tanaydin/scoop-allstreams` (an empty `README.md` is enough).
2. Create a fine-grained token with *Contents: read and write* on that repository only.
3. Add it to this repository's secrets as `SCOOP_BUCKET_TOKEN`.

To try a manifest by hand:

```sh
node packaging/scoop/render-manifest.js 1.0.10 AllStreams-1.0.10-win-setup-x64.exe AllStreams-1.0.10-win-setup-arm64.exe > allstreams.json
scoop install ./allstreams.json   # on Windows
```

## winget

The `winget` job uses [winget-releaser](https://github.com/vedantmgoyal9/winget-releaser) to open a
pull request on [microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs) with the
x64 and arm64 setup files. Microsoft's checks and a moderator review it; it is usually merged
within a few days.

One-time setup:

1. Fork `microsoft/winget-pkgs` to the same account.
2. Send the first version by hand, on Windows (winget-releaser can only update a package that
   is already there):
   ```powershell
   winget install wingetcreate
   wingetcreate new https://github.com/tanaydin/AllStreams/releases/download/v1.0.10/AllStreams-1.0.10-win-setup-x64.exe https://github.com/tanaydin/AllStreams/releases/download/v1.0.10/AllStreams-1.0.10-win-setup-arm64.exe
   ```
   Use `tanaydin.AllStreams` as the package identifier, then let it submit the pull request.
3. Create a classic token with the `public_repo` scope and add it as `WINGET_TOKEN`.
