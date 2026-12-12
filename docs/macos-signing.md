# macOS signing and notarization

Without these secrets the macOS build is ad-hoc signed: it works, but macOS may say the app is
damaged until the quarantine flag is removed (`xattr -dr com.apple.quarantine /Applications/AllStreams.app`),
and the app cannot update itself. With them the CI build is signed with a Developer ID
certificate and notarized by Apple, so it opens normally, updates itself in the app, and the
Homebrew cask drops the `xattr` note. Nothing else needs to change: the next release uses them.

## 1. Apple Developer Program

Join at <https://developer.apple.com/programs/> (99 USD a year). Note your **Team ID**
(Membership details, 10 characters).

## 2. Developer ID Application certificate

On a Mac:

1. Keychain Access → Certificate Assistant → Request a Certificate From a Certificate Authority…
   → saved to disk.
2. <https://developer.apple.com/account/resources/certificates/add> → **Developer ID Application**
   → upload the request → download the certificate and double-click it.
3. In Keychain Access, under My Certificates, right-click
   "Developer ID Application: … (TEAMID)" → Export… → `.p12`, with a password.

## 3. App-specific password

<https://account.apple.com> → Sign-In and Security → App-Specific Passwords → generate one
for "AllStreams notarization".

## 4. GitHub secrets

Run each line and paste the value when asked (it is not shown):

```sh
base64 -i DeveloperID.p12 | gh secret set MAC_CERT_P12_BASE64 -R tanaydin/AllStreams
gh secret set MAC_CERT_PASSWORD -R tanaydin/AllStreams            # the .p12 password
gh secret set APPLE_ID -R tanaydin/AllStreams                     # your Apple Account e-mail
gh secret set APPLE_APP_SPECIFIC_PASSWORD -R tanaydin/AllStreams  # from step 3
gh secret set APPLE_TEAM_ID -R tanaydin/AllStreams                # from step 1
```

The build signs only when all of `MAC_CERT_P12_BASE64`, `APPLE_ID`,
`APPLE_APP_SPECIFIC_PASSWORD` and `APPLE_TEAM_ID` are set. Delete the `.p12` file afterwards.

## Check

The macOS build log shows "Signing with the Developer ID certificate and notarizing". On a Mac:

```sh
spctl -a -vv /Applications/AllStreams.app   # "accepted, source=Notarized Developer ID"
```
