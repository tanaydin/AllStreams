#!/usr/bin/env bash
# Writes the Homebrew cask for one release to stdout.
#   packaging/homebrew/render-cask.sh <version> <arm64 dmg> <x64 dmg> [notarized]
# The checksums are taken from the two DMG files. Pass "notarized" when the app is signed and
# notarized: the cask then leaves out the "not notarized" note.
set -euo pipefail
version="$1"
sha_arm=$(shasum -a 256 "$2" | cut -d' ' -f1)
sha_intel=$(shasum -a 256 "$3" | cut -d' ' -f1)
notarized="${4:-}"
caveats=""
if [[ "$notarized" != "notarized" ]]; then
  caveats=$'\n  caveats <<~EOS\n    AllStreams is not notarized by Apple. If macOS says the app is damaged or\n    cannot be opened, run once:\n      xattr -dr com.apple.quarantine /Applications/AllStreams.app\n  EOS'
fi

cat <<CASK
cask "allstreams" do
  arch arm: "arm64", intel: "x64"

  version "${version}"
  sha256 arm:   "${sha_arm}",
         intel: "${sha_intel}"

  url "https://github.com/tanaydin/AllStreams/releases/download/v#{version}/AllStreams-#{version}-mac-#{arch}.dmg"
  name "AllStreams"
  desc "Browser for streaming sites that blocks popups, redirects and ads"
  homepage "https://github.com/tanaydin/AllStreams"

  livecheck do
    url :url
    strategy :github_latest
  end

  depends_on macos: ">= :monterey"

  app "AllStreams.app"

  zap trash: [
    "~/Library/Application Support/allstreams",
    "~/Library/Preferences/app.allstreams.browser.plist",
    "~/Library/Saved Application State/app.allstreams.browser.savedState",
  ]
${caveats}
end
CASK
