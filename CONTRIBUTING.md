# Contributing to AllStreams

Thanks for helping. Bug reports, site list fixes, translations and code are all welcome.
Open an issue first for anything bigger than a small fix, so we can agree on the approach.

## Running the app

Requirements: Node.js 20+ and npm.

```bash
npm install          # install dependencies
npm start            # run the app in development mode
npm test             # unit tests (node --test test/*.test.js)
npm run test:e2e     # end-to-end smoke test in Electron (network blocked, temporary data folder)
```

On Linux without a display, run the end-to-end test under a virtual one:

```bash
xvfb-run -a npm run test:e2e
```

On Ubuntu 24.04 Chromium's sandbox may also need
`sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0` (CI does the same).
More details (packaging, environment variables, data folder) are in
[docs/README.en.md](docs/README.en.md#development-and-building).

## Project rules

- **English in the code.** Code, comments, identifiers, log messages and commit messages are written in English.
- **Every user-facing string is translated.** Text shown in the app comes from `src/locales/*.json`,
  never hard-coded. When you add or change a key, add it to **all 26 locale files** with the same key and
  the same `{placeholders}`. `src/locales/en.json` is the reference; `test/locales.test.js` fails on missing
  or unknown keys. If you cannot translate a string, use the English text and say so in the pull request.
- **Privacy.** No telemetry beyond the anonymous statistics described in
  [docs/README.en.md](docs/README.en.md#privacy) (optional, Google Analytics 4, same consent for error
  reports). Never send URLs or search text; searches are written to disk only in the
  profile folder while "Remember searches" is on (and deleted when it is turned off); keep file paths,
  addresses and ids out of error reports. Tokens for outside services (AniList, MyAnimeList) stay in
  `accounts.json`, outside backups and the sync file.
- Keep pull requests focused: one fix or feature per pull request.

## Adding or fixing a site

The site list is `src/data/sites.js`, one entry per site:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: one of the existing group ids (`movies`, `moviesMulti`, `moviesSingle`, `moviesPStream`, `tvShows`,
  `anime`, `cartoons`, `asianDramas`, `freeOfficial`, `videoPlatforms`, `indie`, `watchParties`, `classics`,
  `filmArchives`, `liveTv`, `liveSports`, `sportsReplays`, `other`). Its display name is the `group_<id>` locale
  key, so a new group needs that key in all 26 locale files.
- `name`: the name shown in the app.
- `url`: the address the site opens at.
- `domains`: the site itself plus its mirror domains; navigation is allowed only to these.
- Keep it a plain list of `{ group, name, url, domains }` with string values: installed apps download this
  file as data and skip it if the format is wrong.

The list follows [fmhy.net/video](https://fmhy.net/video). A weekly check (`.github/workflows/sites.yml`,
`scripts/site-report.js`) compares it with FMHY, probes every site and opens a pull request automatically
when sites should be added, moved or removed. You can run it locally:

```bash
node scripts/site-report.js            # report only
node scripts/site-report.js --apply    # also edit src/data/sites.js
```

Once a change to `sites.js` is merged into `main`, installed apps pick it up within six hours, without a
release. If you are not sure about a site, open a "Site list" issue instead.

## Adding a language

1. Copy `src/locales/en.json` to `src/locales/<code>.json`.
2. Translate the values; keep the keys and `{placeholders}` unchanged. Set `_name` (the language's own name)
   and `_dir` (`ltr` or `rtl`).
3. Restart the app; the language is listed in settings automatically.
4. Optionally add `docs/README.<code>.md`, translated from `docs/README.en.md`, and link it from the
   table in `README.md`.

## Documentation

`docs/README.en.md` is the reference README. The 25 translations in `docs/README.<code>.md` follow it:
when you change the English README, update the translations too (or say in the pull request which ones
still need it). The short root `README.md` links to all of them.

## Pull request checklist

- [ ] `npm test` passes.
- [ ] `npm run test:e2e` passes (`xvfb-run -a npm run test:e2e` on Linux without a display).
- [ ] New or changed strings are in all 26 files in `src/locales`, with the same keys and placeholders.
- [ ] `docs/README.en.md` is updated if behavior changed, and the 25 translations follow it.
- [ ] Code, comments and commit messages are in English.
- [ ] Nothing new is sent off the computer (no URLs, no search text, no new telemetry).

## Releases

Releases are made by the maintainer. GitHub Actions (`.github/workflows/build.yml`) builds and publishes a
release when the version in `package.json` changes on `main` (there is no `v<version>` tag yet). Do not
bump the version in your pull request.

## License

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
