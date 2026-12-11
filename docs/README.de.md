# AllStreams

**Ein Desktop-Browser, der Hunderte Film-, Serien-, Anime- und Live-Streaming-Websites in einem Fenster vereint und Popups, Weiterleitungen und Werbung blockiert.**

Basiert auf Electron; läuft unter Linux, Windows und macOS. Die Website-Liste wurde aus [fmhy.net/video](https://fmhy.net/video) zusammengestellt.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Hauptbildschirm](screenshots/main.png)

---

## Inhalt

- [Auf einen Blick](#auf-einen-blick)
- [Screenshots](#screenshots)
- [Tastenkürzel](#tastenkürzel)
- [Funktionen im Detail](#funktionen-im-detail)
- [Installation](#installation)
- [Entwicklung und Build](#entwicklung-und-build)
- [Datenordner und Sicherung](#datenordner-und-sicherung)
- [Datenschutz](#datenschutz)
- [Projektstruktur](#projektstruktur)
- [Eine Website hinzufügen](#eine-website-hinzufügen)
- [Eine Sprache hinzufügen](#eine-sprache-hinzufügen)
- [Lizenz](#lizenz)

---

## Auf einen Blick

| | |
|---|---|
| 🛡️ **Schutz vor Popups und Werbung** | Neue Fenster/Popups, Weiterleitungen auf fremde Websites sowie Werbe- und Tracker-Anfragen werden blockiert. |
| 🔎 **Alle Websites durchsuchen** | Sucht einen Film oder eine Serie gleichzeitig auf Hunderten Websites; Ergebnisse werden pro Website oder nach Titel zusammengefasst angezeigt, mit Filtern für Jahr, Typ und Genre. |
| 📍 **Wo ansehen** | Wähle einen TMDB-Treffer und sieh live, welche Websites diesen Film haben, inklusive anderer Fassungen und Fortsetzungen. |
| ⌨️ **Befehlspalette** | `Ctrl+P` findet jede Website, jeden gespeicherten Film, jede Playlist, jeden Verlaufseintrag, jedes Profil und jeden Befehl, wenn du ein paar Buchstaben tippst. |
| ⏯️ **Dort weiterschauen, wo du aufgehört hast** | Jeder angesehene Film und jede Folge wird erfasst; die Videoposition wird alle 5 Sekunden gespeichert und beim erneuten Öffnen der Seite wiederhergestellt. |
| 📚 **Bibliothek** | „Später ansehen“-Liste, Playlists mit Einträgen von verschiedenen Websites, Wiedergabeverlauf und Wiedergabestatistiken. |
| ⏭️ **Nächste Folge automatisch** | Kurz vor dem Ende einer Folge startet die nächste nach einem 10-Sekunden-Countdown. |
| 🌙 **Schlaftimer** | Das Video nach 15–120 Minuten oder am Ende des aktuellen Videos pausieren (oder die App beenden). |
| ⭐ **Favoriten** | Lieblingsseiten mit einer einzigen Taste öffnen: `Ctrl+1…9`. |
| 🖼️ **Bild im Bild und Mini-Player** | Das Video in ein Bild-im-Bild-Fenster lösen oder die App zu einem kleinen, immer oben liegenden Fenster verkleinern. |
| 👥 **Profile** | Getrennte Favoriten, Bibliothek, Verlauf, Einstellungen und Website-Anmeldungen (Cookies) pro Person. |
| 🔒 **Kindersicherung** | Eine PIN pro Profil schützt die Einstellungen und blendet ausgewählte Website-Gruppen aus. |
| 🎨 **Designs** | Dunkel, hell oder wie das System. |
| 🩺 **Website-Prüfung** | Erkennt Websites, die nicht erreichbar oder auf eine neue Domain umgezogen sind; aktualisiert eine umgezogene Website mit einem Klick. |
| 🎬 **TMDB-Integration** | Mit deinem eigenen TMDB-Schlüssel zeigt die Suche Poster, Jahr, Bewertung und Inhaltsangabe. |
| 🌍 **26 Sprachen** | 26 Oberflächensprachen; die Systemsprache wird automatisch erkannt. |
| 💾 **Sicherung** | Profildaten als einzelne JSON-Datei exportieren / wiederherstellen. |

---

## Screenshots

### Suche über mehrere Websites
Die Suche beginnt mit deinen Favoriten und weitet sich auf alle aktivierten Websites aus. Mit Gruppenfiltern, letzten Suchen, Filtern für Jahr / Typ / Genre, den Ansichten „Nach Seite / Nach Titel“ und der Ansicht „Wo ansehen“.

![Suche](screenshots/search.png)

### Wo ansehen
Klicke auf einen TMDB-Treffer, um live während der Suche zu sehen, welche Websites ihn haben. Andere Jahre und Fortsetzungen werden markiert. Die Filter für Jahr, Typ und Genre stehen über den Ergebnissen; das 🌙-Symbol in der Symbolleiste zeigt einen laufenden Schlaftimer.

![Wo ansehen](screenshots/where-to-watch.png)

### Befehlspalette
`Ctrl+P`: ein paar Buchstaben tippen, um zu einer Website, einem gespeicherten Film, einer Playlist, einem Verlaufseintrag, einem Profil oder einem Befehl zu springen.

![Befehlspalette](screenshots/palette.png)

### Bibliothek
Weiterschauen, Später ansehen, Verlauf, Statistiken und Playlists.

![Bibliothek](screenshots/library.png)

### Wiedergabestatistiken (helles Design)
Wiedergabezeit dieser Woche und insgesamt, beendete Videos, Tage in Folge, die letzten 7 Tage und die meistgesehenen Websites.

![Statistiken](screenshots/statistics.png)

### Einstellungen
Profile, Kindersicherung, Sprache, Design, Startverhalten, gleichzeitige Suchen, Aktion des Schlaftimers, nächste Folge automatisch, Verlauf, Werbeblocker, Website-Gruppen, TMDB-Schlüssel, Analyse und Sicherung.

![Einstellungen](screenshots/settings.png)

### Kindersicherung
Eine PIN pro Profil; die ausgewählten Gruppen sind im gesperrten Zustand ausgeblendet, und die Einstellungen fragen nach der PIN.

![Kindersicherung](screenshots/parental-lock.png)

---

## Tastenkürzel

Das Anwendungsmenü ist ausgeblendet, aber alle seine Tastenkürzel funktionieren. Unter macOS `Cmd` statt `Ctrl` verwenden.

### Navigation

| Tastenkürzel | Aktion |
|---|---|
| `Alt + ←` | Zurück |
| `Alt + →` | Vorwärts |
| `F5` | Neu laden |
| `Ctrl + PageUp` | Vorherige Website |
| `Ctrl + PageDown` | Nächste Website |
| `F11` | Vollbild |
| `F12` | Entwicklerwerkzeuge (DevTools; bei aktiver Kindersicherung ausgeblendet) |

### Favoriten

| Tastenkürzel | Aktion |
|---|---|
| `Ctrl + D` | Aktuelle Website zu den Favoriten hinzufügen / daraus entfernen |
| `Ctrl + 1` … `Ctrl + 9` | Favoriten-Website 1–9 öffnen |

### Suche, Bibliothek und Player

| Tastenkürzel | Aktion |
|---|---|
| `Ctrl + P` | Befehlspalette |
| `Ctrl + K` | Suchfeld fokussieren |
| `Ctrl + L` | Bibliotheksbereich ein-/ausblenden |
| `Ctrl + S` | Aktuelle Seite speichern (Später ansehen / zur Playlist hinzufügen) |
| `Ctrl + Shift + ←` | Vorheriger Playlist-Eintrag |
| `Ctrl + Shift + →` | Nächster Playlist-Eintrag |
| `Ctrl + Shift + P` | Bild im Bild |
| `Ctrl + Shift + M` | Mini-Player |
| `Ctrl + Shift + S` | Schlaftimer |

### Videoplayer

Diese funktionieren, solange die Website den Fokus hat, für das Hauptvideo der Seite (auch innerhalb eines iframe):

| Tastenkürzel | Aktion |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10 Sekunden vor / zurück |
| `Ctrl + ↑` / `Ctrl + ↓` | Lauter / leiser |
| `Ctrl + ]` / `Ctrl + [` | Schneller / langsamer (in 0,25×-Schritten) |
| `Ctrl + \` | Normale Geschwindigkeit |
| `Ctrl + Space` | Wiedergabe / Pause |

### Fenster

| Tastenkürzel | Aktion |
|---|---|
| `Ctrl + ,` | Einstellungen |
| `F1` | Über |
| `Esc` | Geöffneten Bereich / Dialog / Palette schließen, Suchfeld oder die Ansicht „Wo ansehen“ verlassen |
| `Enter` | Bestätigen (beim Umbenennen einer Playlist) |

### Schaltflächen der Symbolleiste

| Schaltfläche | Aktion |
|---|---|
| `←` `→` `⟳` `⌂` | Zurück, vorwärts, neu laden, Startseite der Website |
| 🔍 Suchfeld | Alle Websites durchsuchen (der Dropdown-Pfeil zeigt die letzten Suchen) |
| `‹` Website-Auswahl `›` | Vorherige Website / Website-Liste / nächste Website |
| 📚 | Bibliothek |
| 🔖 | Diese Seite speichern |
| ⧉ | Bild im Bild |
| ▣ | Mini-Player |
| 🌙 | Schlaftimer (zeigt während der Laufzeit die verbleibenden Minuten) |
| ☆ / ★ | Favorit hinzufügen / entfernen |
| ⚙ | Einstellungen |

---

## Funktionen im Detail

### Sicherheit und Werbeblocker
- **Popup-Blocker:** Anfragen von Websites zum Öffnen neuer Fenster werden abgelehnt; jedes Fenster, das nicht zur App gehört, wird sofort nach seinem Erscheinen geschlossen.
- **Schutz vor Weiterleitungen:** Der Hauptframe darf nur zu den eigenen Domains der Website (und ihren eingetragenen Spiegeln) navigieren; Werbe-Weiterleitungen werden blockiert.
- **Anti-Popup-Skript:** wird in jede Seite und jedes iframe eingefügt; deaktiviert `window.open`, `alert`, `confirm`, `prompt` und öffnet `target="_blank"`-Links an Ort und Stelle.
- **Werbe- und Tracker-Blocker:** basiert auf dem [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList usw.); kann in den Einstellungen deaktiviert werden.
- **Berechtigungen:** Nur Vollbild und Zeigersperre sind erlaubt; Benachrichtigungen, Standort, Kamera usw. werden abgelehnt.

### Suche über mehrere Websites
- Zuerst werden die Favoriten durchsucht, danach der Reihe nach alle anderen aktivierten Websites.
- Die Anzahl gleichzeitig durchsuchter Websites ist einstellbar (1–12, Standard 6).
- Die zu durchsuchenden Gruppen können im Suchbildschirm gewählt werden.
- Ergebnisse können **nach Website** oder **nach Titel zusammengefasst** angezeigt werden.
- Suchen werden für die Sitzung im Speicher gehalten; eine wiederholte Suche zeigt die Ergebnisse sofort. Die letzten 30 Suchen werden aufgelistet (nie auf die Festplatte geschrieben).
- Eine Suche kann jederzeit angehalten werden.
- **Filter:** Ein Jahresbereich gilt für TMDB-Treffer und für Website-Ergebnisse mit Jahr im Titel (Ergebnisse ohne Jahr bleiben sichtbar); Typ (Film / Serie) und Genre filtern die TMDB-Treffer.
- **Wo ansehen:** Klicke auf einen TMDB-Treffer, um die Websites aufzulisten, die diesen Film haben, live aktualisiert während der Suche. Exakte Treffer (gleicher Titel, Jahr ± 1) kommen zuerst, Favoriten voran; danach andere Jahre (Neuverfilmungen, markiert mit „anderes Jahr“) und Fortsetzungen (Titel beginnt mit dem Filmtitel, markiert mit „verwandt“).
- Jedes Ergebnis kann über sein Menü zu „Später ansehen“ oder einer Playlist hinzugefügt werden.

### Weiterschauen und Verlauf
- Film- und Folgenseiten (nicht Start- oder Suchseiten einer Website) werden mit Titel und Titelbild (`og:image`) erfasst.
- Das Hauptvideo der Seite (länger als eine Minute, auch innerhalb eines iframe) wird erkannt und seine Position alle 5 Sekunden gespeichert.
- Wird die Seite erneut geöffnet und liegt die gespeicherte Position nach 30 Sekunden, springt das Video dorthin und es erscheint der Hinweis „Ab … fortsetzen“.
- Der Verlauf kann in den Einstellungen deaktiviert und einzeln oder vollständig gelöscht werden.

### Wiedergabestatistiken
- Bibliothek → Statistiken: Wiedergabezeit dieser Woche und insgesamt, beendete Videos, Tage in Folge, ein Balkendiagramm der letzten 7 Tage und die meistgesehenen Websites.
- Gezählt wird nur, während das Video läuft und der Verlauf aktiviert ist; nur auf diesem Computer gespeichert (`stats.json`, in Sicherungen enthalten) und löschbar.

### Befehlspalette
- `Ctrl+P` öffnet ein Suchfeld über alles: Befehle, Websites (Favoriten zuerst), Playlists, Später ansehen, letzter Verlauf und Profile.
- Unscharfe Suche („vmt“ findet Vumeto), Akzente werden ignoriert; die erste Zeile bietet immer „Alle Websites nach … durchsuchen“.
- `↑` `↓` zum Bewegen, `Enter` zum Ausführen, `Esc` zum Schließen.

### Bibliothek und Playlists
- **Weiterschauen:** nicht beendete Einträge.
- **Später ansehen:** gespeicherte Einträge.
- **Verlauf:** jede besuchte Inhaltsseite.
- **Playlists:** Einträge von beliebigen Websites; erstellen, umbenennen, löschen, per Drag & Drop neu anordnen. Bei der Wiedergabe aus einer Playlist springst du mit Tastenkürzeln zum vorherigen/nächsten Eintrag.

### Websites
- **Über 450 Websites**, gruppiert nach Filme & Serien, Anime, Zeichentrick, Asiatische Dramen, Live-TV, Live-Sport, Sport-Wiederholungen, Klassiker, Filmarchive, Indie, Watch-Partys und mehr.
- Gruppen oder einzelne Websites können in den Einstellungen deaktiviert werden.
- **Beim Start öffnen:** erster Favorit, letzte Website, letzte Seite oder die erste Website der Liste.

### Website-Prüfung
- Läuft auf Wunsch aus den Einstellungen oder automatisch einmal täglich (1 Minute nach dem Start).
- Prüft jede Website in einer separaten Sitzung mit 12 parallelen Anfragen: **ok**, **nicht erreichbar** oder **umgezogen** (Weiterleitung auf eine fremde Domain).
- Websites hinter Cloudflare-Prüfungen gelten als erreichbar.
- Eine umgezogene Website wird mit einem Klick auf ihre neue Domain umgestellt.

### Player
- **Bild im Bild:** natives Bild im Bild für das Hauptvideo der Seite; fällt auf den Mini-Player zurück, wenn die Website es verweigert.
- **Mini-Player:** Das Fenster schrumpft in eine Bildschirmecke und bleibt im Vordergrund; erneut drücken zum Wiederherstellen.
- **Tastatursteuerung:** Spulen, Lautstärke, Geschwindigkeit und Wiedergabe/Pause für das Hauptvideo (siehe [Videoplayer](#videoplayer)).
- **Nächste Folge automatisch:** 15 Sekunden vor dem Ende werden die Seite und ihre Player-Frames nach einem Link „nächste Folge“ durchsucht; ihm wird nach einem 10-Sekunden-Countdown gefolgt, der abgebrochen oder übersprungen werden kann („Jetzt abspielen“). Kann in den Einstellungen deaktiviert werden.
- **Schlaftimer:** 15, 30, 45, 60, 90 oder 120 Minuten oder „Wenn dieses Video endet“; „+10 Min.“ verlängert ihn. Eine Minute vorher kommt eine Benachrichtigung. Am Ende wird das Video pausiert und der Vollbildmodus verlassen oder die App beendet (Einstellung). Die automatische nächste Folge wird zurückgehalten, solange der Timer auf das Videoende wartet, und noch 5 Minuten nach seinem Auslösen.

### Profile
- Jedes Profil hat eigene Favoriten, Bibliothek, Verlauf, Einstellungen und eine **eigene Browser-Sitzung** (Cookies, Website-Anmeldungen).
- Profile werden in den Einstellungen erstellt, umbenannt und gelöscht; ein Wechsel startet die App neu.
- Bei mehr als einem Profil erscheint der Name des aktiven Profils im Fenstertitel.

### Kindersicherung
- Einstellungen → Kindersicherung: eine 4- bis 8-stellige PIN für das aktuelle Profil festlegen. Gespeichert wird nur ein gesalzener scrypt-Hash.
- Im gesperrten Zustand: Die Einstellungen (also auch das Löschen von Profilen und das Wiederherstellen von Sicherungen) fragen nach der PIN, ausgewählte Website-Gruppen werden überall ausgeblendet (Liste, Menü, Suche, Palette) und die DevTools sind deaktiviert.
- Optional: beim Öffnen dieses Profils nach der PIN fragen (für das Profil eines Elternteils).
- Nach 5 Fehlversuchen wartet die PIN-Abfrage 30 Sekunden. „Jetzt sperren“ sperrt nach dem Entsperren wieder.

### Designs
- Einstellungen → Design: System, Dunkel oder Hell. Gilt sofort für alle Fenster; „System“ folgt live der Einstellung des Betriebssystems.

### TMDB
- Gib in den Einstellungen deinen eigenen [TMDB](https://www.themoviedb.org/settings/api)-API-Schlüssel (v3-Schlüssel oder v4-Lese-Token) ein, um bei jeder Suche Poster, Jahr, Bewertung, Genres und Inhaltsangabe für bis zu 12 Filme/Serien zu sehen. Leer lassen, um TMDB zu deaktivieren.
- TMDB-Treffer aktivieren den Genrefilter und die Ansicht „Wo ansehen“; Genrenamen erscheinen in der Sprache der App.

### Sprachen
Arabisch, Tschechisch, Deutsch, Griechisch, Englisch, Spanisch, Persisch, Französisch, Hindi, Ungarisch, Indonesisch, Italienisch, Japanisch, Koreanisch, Niederländisch, Polnisch, Portugiesisch, Rumänisch, Russisch, Schwedisch, Thai, Türkisch, Ukrainisch, Vietnamesisch, vereinfachtes Chinesisch und traditionelles Chinesisch. Ein Sprachwechsel erfordert keinen Neustart.

---

## Installation

Verwende eines der erstellten Pakete (von `npm run dist` in `dist/` erzeugt):

| Plattform | Paket |
|---|---|
| Linux | `AllStreams-<version>.AppImage` oder `.deb` |
| Windows | NSIS-Installer oder portable `.exe` |
| macOS | `.dmg` |

Linux-AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Entwicklung und Build

Voraussetzungen: Node.js 20+ und npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Die Ausgabe landet in `dist/`; das App-Symbol ist `build/icon.png`.

### Tests

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Unter Linux ohne Display den End-to-End-Test mit `xvfb-run -a npm run test:e2e` ausführen.

GitHub Actions (`.github/workflows/build.yml`) führt beide Testsuiten aus und baut dann Pakete für Linux, Windows und macOS; ein `v*`-Tag veröffentlicht sie als Release.

### Umgebungsvariablen

| Variable | Beschreibung |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (optional) |
| `ALLSTREAMS_GA_SECRET` | GA4-Measurement-Protocol-API-Secret (optional) |
| `ALLSTREAMS_USER_DATA` | Einen anderen Datenordner verwenden (von den Tests genutzt) |

Sind beide leer, ist die Analyse vollständig deaktiviert und der Nutzer wird nie gefragt. Sie können auch in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`) hinterlegt werden, das von git ignoriert wird; in der CI kommen sie aus den Secrets `GA_MEASUREMENT_ID` und `GA_API_SECRET`.

---

## Datenordner und Sicherung

Alle Daten liegen im Benutzerdatenordner (Entwicklungs- und paketierte Builds teilen ihn sich):

| Plattform | Ort |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Dateien pro Profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Globale Dateien: `profiles.json` (Profile und die PIN-Hashes ihrer Kindersicherung), `site-health.json`, `site-overrides.json` (Domains umgezogener Websites), `search-templates.json` (Cache für Suchvorlagen), `analytics-id.json`.
Das Standardprofil verwendet den Ordner selbst; andere Profile liegen in `profiles/<id>/`.

**Sicherung:** Einstellungen → Sicherung → Exportieren… / Importieren…. Einstellungen, Favoriten, Bibliothek, Verlauf und Statistiken des aktiven Profils werden in `allstreams-backup-YYYY-MM-DD.json` geschrieben. Der Import fragt nach einer Bestätigung und startet die App neu.

---

## Datenschutz

- Für anonyme Nutzungsstatistiken wird **Google Analytics 4** verwendet. Das ist **optional**: Es ist standardmäßig eingeschaltet und kann jederzeit in den Einstellungen ausgeschaltet werden. Builds ohne GA4-Zugangsdaten senden nie etwas.
- Gesendet werden: Ereignisnamen und grobe Werte (Website-Name, Version, Sprache, Plattform) mit einer zufälligen Client-ID (UUID). Nach zwei Minuten tatsächlicher Wiedergabe wird der Film einmal als Seitenaufruf mit dem Titel **„Filmtitel (Jahr)“** gesendet (das Jahr stammt von der Seite oder von TMDB, falls du einen Schlüssel eingetragen hast), jedes Mal mit einer neuen zufälligen ID und einer festen Adresse statt der echten – Titel lassen sich so zählen, aber nie dir oder einander zuordnen.
- Analyse-Anfragen nutzen eine eigene Sitzung, getrennt vom Werbeblocker, der die Websites schützt.
- URLs und Suchtexte werden **nie** gesendet. Der Suchverlauf wird nie auf die Festplatte geschrieben; Wiedergabeverlauf und Statistiken bleiben auf diesem Computer und können in den Einstellungen deaktiviert werden.

---

## Projektstruktur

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

## Eine Website hinzufügen

Füge eine Zeile zu `src/data/sites.js` hinzu:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: Gruppen-ID; ihr Anzeigename ist der Schlüssel `group_<id>` in den Sprachdateien.
- `domains`: die Website selbst und ihre Spiegel-Domains; nur zu diesen ist Navigation erlaubt.

---

## Eine Sprache hinzufügen

1. Kopiere `src/locales/en.json` nach `src/locales/<code>.json`.
2. Übersetze die Werte (die Schlüssel unverändert lassen).
3. Starte die App neu; die Sprache erscheint automatisch in den Einstellungen.

---

## Lizenz

MIT

> AllStreams ist nur ein Browser; es hostet oder verbreitet keine Inhalte. Die aufgeführten Websites Dritter sind für ihre Inhalte und deren Rechtmäßigkeit verantwortlich. Nutzer sind dafür verantwortlich, die Gesetze ihres Landes einzuhalten.
