# AllStreams

A desktop browser for hundreds of streaming sites that blocks popups, redirects and ads. Built with Electron for Linux, Windows and macOS.

Multi-site search with filters and a "where to watch" view, continue watching, library and playlists, watch statistics, command palette (`Ctrl+P`), auto next episode, sleep timer, picture-in-picture, profiles with parental lock, dark / light themes and 26 languages.

![AllStreams](docs/screenshots/search.png)

## Documentation

| | | |
|---|---|---|
| 🇬🇧 [English](docs/README.en.md) | 🇹🇷 [Türkçe](docs/README.tr.md) | 🇩🇪 [Deutsch](docs/README.de.md) |
| 🇪🇸 [Español](docs/README.es.md) | 🇫🇷 [Français](docs/README.fr.md) | 🇮🇹 [Italiano](docs/README.it.md) |
| 🇵🇹 [Português](docs/README.pt.md) | 🇳🇱 [Nederlands](docs/README.nl.md) | 🇸🇪 [Svenska](docs/README.sv.md) |
| 🇵🇱 [Polski](docs/README.pl.md) | 🇨🇿 [Čeština](docs/README.cs.md) | 🇭🇺 [Magyar](docs/README.hu.md) |
| 🇷🇴 [Română](docs/README.ro.md) | 🇬🇷 [Ελληνικά](docs/README.el.md) | 🇷🇺 [Русский](docs/README.ru.md) |
| 🇺🇦 [Українська](docs/README.uk.md) | 🇸🇦 [العربية](docs/README.ar.md) | 🇮🇷 [فارسی](docs/README.fa.md) |
| 🇮🇳 [हिन्दी](docs/README.hi.md) | 🇮🇩 [Bahasa Indonesia](docs/README.id.md) | 🇻🇳 [Tiếng Việt](docs/README.vi.md) |
| 🇹🇭 [ไทย](docs/README.th.md) | 🇯🇵 [日本語](docs/README.ja.md) | 🇰🇷 [한국어](docs/README.ko.md) |
| 🇨🇳 [简体中文](docs/README.zh-CN.md) | 🇹🇼 [繁體中文](docs/README.zh-TW.md) | |

## Privacy

Anonymous usage statistics use **Google Analytics 4** and are **optional**: on by default, can be turned off at any time in settings. Watched films are sent as "Film title (year)" page views with a new random id each time, so they cannot be linked to anyone. URLs and search text are never sent.

## Install

Download the package for your system from the [latest release](https://github.com/tanaydin/AllStreams/releases/latest), or on macOS:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

The Windows installer and the Linux AppImage update themselves; the site list updates on every platform.

## Quick start

```bash
npm install
npm start
npm test             # unit tests
npm run test:e2e     # end-to-end test
```

License: MIT
