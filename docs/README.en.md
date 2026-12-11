# AllStreams

**A desktop browser that brings hundreds of movie, series, anime and live streaming sites into one window, and blocks popups, redirects and ads.**

Built on Electron; runs on Linux, Windows and macOS. The site list is compiled from [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Main screen](screenshots/main.png)

---

## Contents

- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Features in detail](#features-in-detail)
- [Installation](#installation)
- [Development and building](#development-and-building)
- [Data folder and backup](#data-folder-and-backup)
- [Privacy](#privacy)
- [Project structure](#project-structure)
- [Adding a site](#adding-a-site)
- [Adding a language](#adding-a-language)
- [License](#license)

---

## Highlights

| | |
|---|---|
| 🛡️ **Popup and ad protection** | New windows/popups, redirects to foreign sites and ad/tracker requests are blocked. |
| 🔎 **Search every site** | Searches a film or series on hundreds of sites at once; results are shown per site or merged by title, with year, type and genre filters. |
| 📍 **Where to watch** | Pick a TMDB match and see live which sites have that film, other versions and sequels included. |
| ⌨️ **Command palette** | `Ctrl+P` finds any site, saved film, playlist, history entry, profile or command by typing a few letters. |
| ⏯️ **Continue where you left off** | Every film/episode you watch is recorded, the video position is saved every 5 seconds and restored when the page reopens. |
| 📚 **Library** | Watch later list, playlists with items from different sites, watch history and watch statistics. |
| ⏭️ **Auto next episode** | Near the end of an episode the next one starts after a 10-second countdown. |
| 🌙 **Sleep timer** | Pause the video (or quit) after 15–120 minutes or when the current video ends. |
| ⭐ **Favorites** | Open favorite sites with a single key: `Ctrl+1…9`. |
| 🖼️ **Picture-in-picture and mini player** | Pop the video into a PiP window, or shrink the app into a small always-on-top window. |
| 👥 **Profiles** | Separate favorites, library, history, settings and site logins (cookies) per person. |
| 🔒 **Parental lock** | A PIN per profile protects settings and hides chosen site groups. |
| 🎨 **Themes** | Dark, light, or follow the system. |
| 🩺 **Site health check** | Detects sites that are down or moved to a new domain; updates a moved site with one click. |
| 🎬 **TMDB integration** | With your own TMDB key, search shows posters, year, rating and overview. |
| 🌍 **26 languages** | 26 interface languages; the system language is detected automatically. |
| 💾 **Backup** | Export / restore profile data as a single JSON file. |

---

## Screenshots

### Multi-site search
Search starts with your favorite sites and spreads to every enabled site. Includes group filters, recent searches, year / type / genre filters, "By site / By title" views and the "where to watch" view.

![Search](screenshots/search.png)

### Where to watch
Click a TMDB match to see which sites have it, live while the search runs. Other years and sequels are tagged. The year, type and genre filters sit above the results; the 🌙 badge in the toolbar shows a running sleep timer.

![Where to watch](screenshots/where-to-watch.png)

### Command palette
`Ctrl+P`: type a few letters to jump to a site, saved film, playlist, history entry, profile or command.

![Command palette](screenshots/palette.png)

### Library
Continue watching, Watch later, History, Statistics and playlists.

![Library](screenshots/library.png)

### Watch statistics (light theme)
Watch time this week and in total, finished videos, day streak, the last 7 days and the most watched sites.

![Statistics](screenshots/statistics.png)

### Settings
Profiles, parental lock, language, theme, startup behavior, concurrent searches, sleep timer action, auto next episode, history, ad blocker, site groups, TMDB key, analytics and backup.

![Settings](screenshots/settings.png)

### Parental lock
A PIN per profile; the chosen groups are hidden while locked, and settings ask for the PIN.

![Parental lock](screenshots/parental-lock.png)

---

## Keyboard shortcuts

The application menu is hidden, but all of its shortcuts work. On macOS use `Cmd` instead of `Ctrl`.

### Navigation

| Shortcut | Action |
|---|---|
| `Alt + ←` | Back |
| `Alt + →` | Forward |
| `F5` | Reload |
| `Ctrl + PageUp` | Previous site |
| `Ctrl + PageDown` | Next site |
| `F11` | Fullscreen |
| `F12` | Developer tools (DevTools; hidden while the parental lock is on) |

### Favorites

| Shortcut | Action |
|---|---|
| `Ctrl + D` | Add / remove the current site from favorites |
| `Ctrl + 1` … `Ctrl + 9` | Open favorite site 1–9 |

### Search, library and player

| Shortcut | Action |
|---|---|
| `Ctrl + P` | Command palette |
| `Ctrl + K` | Focus the search box |
| `Ctrl + L` | Toggle the library panel |
| `Ctrl + S` | Save the current page (watch later / add to playlist) |
| `Ctrl + Shift + ←` | Previous playlist item |
| `Ctrl + Shift + →` | Next playlist item |
| `Ctrl + Shift + P` | Picture-in-picture |
| `Ctrl + Shift + M` | Mini player |
| `Ctrl + Shift + S` | Sleep timer |

### Video player

These work while the site has focus, on the page's main video (even inside an iframe):

| Shortcut | Action |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Seek forward / back 10 seconds |
| `Ctrl + ↑` / `Ctrl + ↓` | Volume up / down |
| `Ctrl + ]` / `Ctrl + [` | Faster / slower (0.25× steps) |
| `Ctrl + \` | Normal speed |
| `Ctrl + Space` | Play / pause |

### Windows

| Shortcut | Action |
|---|---|
| `Ctrl + ,` | Settings |
| `F1` | About |
| `Esc` | Close the open panel / dialog / palette, leave the search box or the "where to watch" view |
| `Enter` | Confirm (while renaming a playlist) |

### Toolbar buttons

| Button | Action |
|---|---|
| `←` `→` `⟳` `⌂` | Back, forward, reload, site home page |
| 🔍 Search box | Search all sites (the dropdown arrow shows recent searches) |
| `‹` site picker `›` | Previous site / site list / next site |
| 📚 | Library |
| 🔖 | Save this page |
| ⧉ | Picture-in-picture |
| ▣ | Mini player |
| 🌙 | Sleep timer (shows the minutes left while it runs) |
| ☆ / ★ | Add / remove favorite |
| ⚙ | Settings |

---

## Features in detail

### Security and ad blocking
- **Popup blocking:** window-open requests from sites are denied; any window that does not belong to the app is destroyed as soon as it appears.
- **Redirect protection:** the main frame may only navigate to the site's own domains (and its listed mirrors); ad redirects are blocked.
- **Anti-popup script:** injected into every page and iframe; disables `window.open`, `alert`, `confirm`, `prompt` and opens `target="_blank"` links in place.
- **Ad and tracker blocker:** powered by [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList etc.); can be turned off in settings.
- **Permissions:** only fullscreen and pointer lock are allowed; notifications, geolocation, camera etc. are denied.

### Multi-site search
- Favorites are searched first, then every other enabled site in order.
- Number of sites searched at the same time is adjustable (1–12, default 6).
- Groups to search can be chosen on the search screen.
- Results can be shown **by site** or **merged by title**.
- Searches are kept in memory for the session; repeating one shows results instantly. The last 30 searches are listed (never written to disk).
- A search can be stopped at any time.
- **Filters:** a year range applies to TMDB matches and to site results whose title has a year (results without a year stay visible); type (film / series) and genre filter the TMDB matches.
- **Where to watch:** click a TMDB match to list the sites that have that film, updated live while the search runs. Exact matches (same title, year ± 1) come first, favorites ahead; then other years (remakes, tagged "other year") and sequels (title starting with the film's title, tagged "related").
- Any result can be added to Watch later or a playlist from its menu.

### Continue watching and history
- Film/episode pages (not a site's home or search pages) are recorded with their title and cover image (`og:image`).
- The page's main video (longer than one minute, even inside an iframe) is found and its position is saved every 5 seconds.
- When the page reopens and the saved position is past 30 seconds, the video seeks there and a "Resuming at …" toast appears.
- History can be turned off in settings and cleared per item or entirely.

### Watch statistics
- Library → Statistics: watch time this week and in total, finished videos, day streak, a bar chart of the last 7 days and the most watched sites.
- Counted only while the video plays and history is on; stored only on this computer (`stats.json`, included in backups) and can be cleared.

### Command palette
- `Ctrl+P` opens a search box over everything: commands, sites (favorites first), playlists, watch later, recent history and profiles.
- Fuzzy matching ("vmt" finds Vumeto), accents ignored; the first line always offers "Search all sites for …".
- `↑` `↓` to move, `Enter` to run, `Esc` to close.

### Library and playlists
- **Continue watching:** unfinished items.
- **Watch later:** saved items.
- **History:** every visited content page.
- **Playlists:** items from any site; create, rename, delete, reorder with drag and drop. While playing from a playlist, jump to the previous/next item with shortcuts.

### Sites
- **450+ sites** grouped as movies & series, anime, cartoons, Asian dramas, live TV, live sports, sports replays, classics, film archives, indie, watch parties and more.
- Groups or single sites can be disabled in settings.
- **On startup open:** first favorite, last site, last page, or the first site in the list.

### Site health check
- Runs on demand from settings, or automatically once a day (1 minute after startup).
- Checks every site in a separate session with 12 parallel requests: **ok**, **down** or **moved** (redirects to a foreign domain).
- Sites behind Cloudflare challenges count as up.
- A moved site is switched to its new domain with one click.

### Player
- **Picture-in-picture:** native PiP for the page's main video; falls back to the mini player when the site refuses.
- **Mini player:** the window shrinks to a corner of the screen and stays on top; press again to restore.
- **Keyboard controls:** seek, volume, speed and play/pause for the main video (see [Video player](#video-player)).
- **Auto next episode:** 15 seconds before the end, the page and its player frames are searched for a "next episode" link; it is followed after a 10-second countdown that can be cancelled or skipped ("Play now"). Can be turned off in settings.
- **Sleep timer:** 15, 30, 45, 60, 90 or 120 minutes, or "when this video ends"; "+10 min" extends it. A notification comes one minute before. When it ends the video pauses and fullscreen is left, or the app quits (setting). Auto next episode is held while the timer waits for the video end and for 5 minutes after it fires.

### Profiles
- Every profile has its own favorites, library, history, settings and **separate browser session** (cookies, site logins).
- Create, rename and delete profiles in settings; switching restarts the app.
- With more than one profile, the active profile's name appears in the window title.

### Parental lock
- Settings → Parental lock: set a 4–8 digit PIN for the current profile. Only a salted scrypt hash is stored.
- While locked: settings (so also profile deletion and backup restore) ask for the PIN, chosen site groups are hidden everywhere (list, menu, search, palette) and DevTools is off.
- Optional: ask for the PIN when this profile is opened (for a parent's profile).
- After 5 wrong tries the PIN prompt waits 30 seconds. "Lock now" locks again after unlocking.

### Themes
- Settings → Theme: system, dark or light. Applies to every window at once; "system" follows the OS setting live.

### TMDB
- Enter your own [TMDB](https://www.themoviedb.org/settings/api) API key (v3 key or v4 read token) in settings to see poster, year, rating, genres and overview for up to 12 films/series on every search. Leave it empty to turn TMDB off.
- TMDB matches enable the genre filter and the "where to watch" view; genre names come in the app language.

### Languages
Arabic, Czech, German, Greek, English, Spanish, Persian, French, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Dutch, Polish, Portuguese, Romanian, Russian, Swedish, Thai, Turkish, Ukrainian, Vietnamese, Simplified Chinese and Traditional Chinese. Changing the language needs no restart.

---

## Installation

Use one of the built packages (produced into `dist/` by `npm run dist`):

| Platform | Package |
|---|---|
| Linux | `AllStreams-<version>.AppImage` or `.deb` |
| Windows | NSIS installer or portable `.exe` |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Development and building

Requirements: Node.js 20+ and npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Output goes to `dist/`; the app icon is `build/icon.png`.

### Tests

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

On Linux without a display, run the end-to-end test with `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) runs both test suites, then builds Linux, Windows and macOS packages. Pushing to `main` publishes a release when the version in `package.json` has no `v<version>` tag yet (bump the version to release); pushing a `v*` tag also publishes one.

### Environment variables

| Variable | Description |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (optional) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API secret (optional) |
| `ALLSTREAMS_USER_DATA` | Use another data folder (used by the tests) |

If both are empty, analytics is fully off and the user is never asked. They can also be kept in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), which git ignores; in CI they come from the `GA_MEASUREMENT_ID` and `GA_API_SECRET` secrets.

---

## Data folder and backup

All data lives in the user data folder (development and packaged builds share it):

| Platform | Location |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Per-profile files: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Global files: `profiles.json` (profiles and their parental-lock PIN hashes), `site-health.json`, `site-overrides.json` (moved site domains), `search-templates.json` (search template cache), `analytics-id.json`.
The default profile uses the folder itself; other profiles live in `profiles/<id>/`.

**Backup:** Settings → Backup → Export… / Import…. The active profile's settings, favorites, library, history and statistics are written to `allstreams-backup-YYYY-MM-DD.json`. Importing asks for confirmation and restarts the app.

---

## Privacy

- **Google Analytics 4** is used for anonymous usage statistics. It is **optional**: it is on by default and can be turned off at any time in settings. Builds without GA4 credentials never send anything.
- Sent: event names and coarse values (site name, version, language, platform) with a random client id (UUID). After two minutes of real playback, the film is sent once as a page view titled **"Film title (year)"** (the year comes from the page, or from TMDB if you set a key), with a new random id each time and a fixed address instead of the real one, so titles can be counted but never linked to you or to each other.
- Analytics requests use their own session, apart from the ad blocker that protects the sites.
- URLs and search text are **never** sent. Search history is never written to disk; watch history and statistics stay on this computer and can be turned off in settings.

---

## Project structure

```
src/
├── main/                 Main process (Electron)
│   ├── index.js          Entry point, wires the modules together
│   ├── security.js       Popup / redirect / ad / window blocking
│   ├── window.js         Main window, site view, panels, mini player
│   ├── navigation.js     Opening sites, startup site, allowed-URL checks
│   ├── menu.js           Hidden menu and keyboard shortcuts
│   ├── catalog.js        Site list, favorites, groups
│   ├── settings.js       User settings
│   ├── store.js          JSON file store and profile folders
│   ├── i18n.js           Translation loading and theme
│   ├── lock.js           Parental lock (PIN hash, locked groups)
│   ├── pin-prompt.js     PIN window
│   ├── analytics.js      Optional anonymous statistics (GA4)
│   ├── features/         IPC: search, library, history, player, palette, sleep timer, next episode, lock, profiles, backup, health…
│   └── services/         Search engine, TMDB, site health, video detection, next episode, sleep timer, film titles, data stores
├── preload/index.js      Safe API bridge for the UI pages
├── renderer/             UI pages: toolbar, search, library, palette, settings, PIN, about
├── data/sites.js         Site list
├── data/analytics.js     GA4 configuration (credentials: env or analytics.local.json)
└── locales/*.json        26 language files
test/                     Unit tests (*.test.js) and the end-to-end test (e2e/smoke.js)
```

---

## Adding a site

Append a line to `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: group id; its display name is the `group_<id>` key in the locale files.
- `domains`: the site itself and its mirror domains; navigation is allowed only to these.

---

## Adding a language

1. Copy `src/locales/en.json` to `src/locales/<code>.json`.
2. Translate the values (keep the keys unchanged).
3. Restart the app; the language is listed in settings automatically.

---

## License

MIT

> AllStreams is only a browser; it does not host or distribute any content. The listed third-party sites are responsible for their content and its legality. Users are responsible for following the laws of their country.
