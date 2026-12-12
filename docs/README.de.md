# AllStreams

**Ein Desktop-Browser, der Hunderte Film-, Serien-, Anime- und Live-Streaming-Websites in einem Fenster vereint und Popups, Weiterleitungen und Werbung blockiert.**

Basiert auf Electron; läuft unter Linux, Windows und macOS. Die Website-Liste wurde aus [fmhy.net/video](https://fmhy.net/video) zusammengestellt.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Hauptbildschirm](screenshots/where-to-watch.png)

---

## Inhalt

- [Auf einen Blick](#auf-einen-blick)
- [Screenshots](#screenshots)
- [Tastenkürzel](#tastenkürzel)
- [Funktionen im Detail](#funktionen-im-detail)
- [Installation](#installation)
- [Updates](#updates)
- [Entwicklung und Build](#entwicklung-und-build)
- [Datenordner, Synchronisierung und Sicherung](#datenordner-synchronisierung-und-sicherung)
- [Datenschutz](#datenschutz)
- [Eine Website hinzufügen](#eine-website-hinzufügen)
- [Eine Sprache hinzufügen](#eine-sprache-hinzufügen)
- [Lizenz](#lizenz)

---

## Auf einen Blick

| | |
|---|---|
| 🛡️ **Schutz vor Popups und Werbung** | Neue Fenster/Popups, Weiterleitungen auf fremde Websites sowie Werbe- und Tracker-Anfragen werden blockiert. |
| 🎞️ **Entdecken** | Angesagte, beliebte, neue und bestbewertete Filme und Serien von TMDB, dazu Vorschläge auf Basis dessen, was du gesehen hast. |
| 🔎 **Alle Websites durchsuchen** | Sucht einen Film oder eine Serie gleichzeitig auf Hunderten Websites; Ergebnisse werden pro Website oder nach Titel zusammengefasst angezeigt, mit Filtern für Jahr, Typ und Genre. |
| 📍 **Wo ansehen** | Wähle einen TMDB-Treffer und sieh live, welche Websites diesen Film haben, inklusive anderer Fassungen und Fortsetzungen, dazu die offiziellen Streamingdienste, die ihn in deinem Land anbieten. |
| 🗂️ **Tabs** | Mehrere Websites oder Filme nebeneinander offen halten; ein Ergebnis mit Mittelklick oder `Ctrl`+Klick in einem neuen Tab öffnen. |
| ⌨️ **Befehlspalette** | `Ctrl+P` findet jede Website, jeden gespeicherten Film, jede Playlist, jeden Verlaufseintrag, jedes Profil und jeden Befehl, wenn du ein paar Buchstaben tippst. |
| ⏯️ **Dort weiterschauen, wo du aufgehört hast** | Jeder angesehene Film und jede Folge wird erfasst; die Videoposition wird alle 5 Sekunden gespeichert und beim erneuten Öffnen der Seite wiederhergestellt. |
| 📚 **Bibliothek** | „Später ansehen“-Liste, Playlists mit Einträgen von verschiedenen Websites, die Serien, denen du folgst, Wiedergabeverlauf und Wiedergabestatistiken. |
| 📥 **Watchlist-Import** | Hol deine Watchlist von Letterboxd, IMDb oder Trakt (CSV) und finde heraus, wo du jeden Titel ansehen kannst. |
| 🔔 **Neue Folgen** | Die Serien, denen du folgst, werden auf TMDB geprüft; eine neue Folge wird in der Bibliothek markiert und mit einer Benachrichtigung angekündigt. |
| 💬 **Untertitel** | Eine lokale Untertiteldatei laden oder OpenSubtitles durchsuchen (mit deinem eigenen Schlüssel) und sie über dem Video jeder Website anzeigen. |
| ⏩ **Intros überspringen** | Klickt den „Intro überspringen“-Knopf der Website; `Ctrl+.` springt von Hand 85 Sekunden vor. |
| ✕ **Pop-ups schließen** | Schließt Pop-ups der Website, die sich von selbst öffnen (Willkommen, Discord, neue Domain…); `Ctrl+Shift+X` schließt jedes andere. |
| 🎹 **Medientasten** | Wiedergabe/Pause-, Weiter- und Zurück-Tasten auf Tastatur oder Headset steuern das Video, auch wenn die App im Hintergrund ist. |
| ⏭️ **Nächste Folge automatisch** | Während des Abspanns startet die nächste Folge nach einem 10-Sekunden-Countdown; hat die Seite keinen Weiter-Knopf, wird die Adresse der nächsten Folge ausprobiert. |
| 🔊 **Lautstärke-Boost und -Ausgleich** | `Ctrl+↑` über 100 % hinaus macht leise Videos bis zu 300 % lauter; der Ausgleich macht leise Dialoge lauter und laute Szenen leiser. |
| 🎌 **Anime-Listen-Synchronisierung** | Auf Anime-Websites zu Ende gesehene Folgen werden auf AniList oder MyAnimeList als gesehen markiert. |
| 🌐 **Sicheres DNS und Proxy** | DNS über HTTPS (Cloudflare, Google, Quad9, AdGuard oder ein eigener Server) umgeht Sperren auf DNS-Ebene; ein HTTP- / SOCKS-Proxy kann den Verkehr der Websites übernehmen. |
| 🤖 **Fernsteuerung (MCP)** | Claude und andere MCP-Clients auf diesem Computer können suchen, Seiten öffnen, Tabs wechseln und den Player steuern. |
| 🔗 **allstreams://-Links** | Kopiere einen Link zu jeder Seite; woanders geöffnet, erscheint sie in AllStreams in einem neuen Tab. |
| 🌙 **Schlaftimer** | Das Video nach 15–120 Minuten oder am Ende des aktuellen Videos pausieren (oder die App beenden). |
| ⭐ **Favoriten** | Lieblingsseiten mit einer einzigen Taste öffnen: `Ctrl+1…9`. |
| 🖼️ **Bild im Bild und Mini-Player** | Das Video in ein Bild-im-Bild-Fenster lösen oder die App zu einem kleinen, immer oben liegenden Fenster verkleinern. |
| 👥 **Profile** | Getrennte Favoriten, Bibliothek, Verlauf, Einstellungen und Website-Anmeldungen (Cookies) pro Person. |
| 🔒 **Kindersicherung** | Eine PIN pro Profil schützt die Einstellungen und blendet ausgewählte Website-Gruppen aus. |
| 🎨 **Designs** | Dunkel, hell oder wie das System. |
| 🩺 **Website-Prüfung** | Erkennt Websites, die nicht erreichbar oder auf eine neue Domain umgezogen sind; aktualisiert eine umgezogene Website mit einem Klick. |
| 🎬 **TMDB-Integration** | Mit deinem eigenen TMDB-Schlüssel zeigt die Suche Poster, Jahr, Bewertung und Inhaltsangabe. |
| 🌍 **26 Sprachen** | 26 Oberflächensprachen; die Systemsprache wird automatisch erkannt. |
| ☁️ **Synchronisierung** | Favoriten, Bibliothek, Verlauf und Einstellungen auf deinen Computern gleich halten, über einen Ordner, den Dropbox, iCloud Drive, OneDrive oder Syncthing synchronisiert. |
| 💾 **Sicherung** | Profildaten als einzelne JSON-Datei exportieren / wiederherstellen. |
| 🔄 **Updates** | Die App sucht auf GitHub nach neuen Versionen, zeigt, was sich geändert hat, und aktualisiert sich nach deiner Zustimmung in der App. Die Website-Liste aktualisiert sich ohne neue Version. |

---

## Screenshots

### Hauptfenster
Die Seite des Films, aus der Suche geöffnet: Popups, Weiterleitungen und Werbung werden blockiert; die Symbolleiste enthält das Suchfeld, die Website-Auswahl, Bibliothek, Speichern, Bild im Bild, Mini-Player, Untertitel, Schlaftimer und Favoriten.

![Hauptfenster](screenshots/main.png)

### Suche über mehrere Websites
Die Suche beginnt mit deinen Favoriten und weitet sich auf alle aktivierten Websites aus. Mit Gruppenfiltern, letzten Suchen, Filtern für Jahr / Typ / Genre, den Ansichten „Nach Seite / Nach Titel“ und der Ansicht „Wo ansehen“.

![Suche](screenshots/search.png)

### Wo ansehen
Klicke auf einen TMDB-Treffer, um live während der Suche zu sehen, welche Websites ihn haben, mit der Antwortzeit jeder Website. Andere Jahre und Fortsetzungen werden markiert. Die Filter für Jahr, Typ und Genre stehen über den Ergebnissen.

![Wo ansehen](screenshots/where-to-watch.png)

### Befehlspalette
`Ctrl+P`: ein paar Buchstaben tippen, um zu einer Website, einem gespeicherten Film, einer Playlist, einem Verlaufseintrag, einem Profil oder einem Befehl zu springen.

![Befehlspalette](screenshots/palette.png)

### Bibliothek
Weiterschauen (mit der Fortsetzungsposition), Später ansehen, Verlauf, Serien, Entdecken, Statistiken und Playlists.

![Bibliothek](screenshots/library.png)

### Serien
Jede Serie, die du schaust, mit der letzten Folge, einer Schaltfläche „Nächste Folge“ und dem Hinweis „Neu“, wenn eine neuere Folge erschienen ist (TMDB).

![Serien](screenshots/series.png)

### Veröffentlichungskalender
Folgen deiner Serien aus der letzten Woche und die der nächsten zwei Monate, Tag für Tag.

![Veröffentlichungskalender](screenshots/calendar.png)

### Entdecken
Empfehlungen „Für dich“ aus deinem Wiedergabeverlauf sowie Listen mit Trends, Beliebtem, Neuem und Bestbewertetem von TMDB.

![Entdecken](screenshots/discover.png)

### Wiedergabestatistiken (helles Design)
Wiedergabezeit dieser Woche und insgesamt, beendete Videos, Tage in Folge, die letzten 7 Tage und die meistgesehenen Websites.

![Statistiken](screenshots/statistics.png)

### Einstellungen
In Karten gruppiert, mit seitlicher Navigation: Allgemein (Profile, Sprache, Design, Start), Wiedergabe, Suche & Dienste (gleichzeitige Suchen, TMDB- und OpenSubtitles-Schlüssel), Websites (Gruppen, einzelne Websites, Website-Prüfung), Datenschutz & Sicherheit (Verlauf, Statistiken, Kindersicherung), Daten & Synchronisierung (Sync-Ordner, Sicherung) und Updates.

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
| `Alt + ←` | Zurück (am Anfang einer aus den Suchergebnissen geöffneten Seite: zurück zu den Ergebnissen) |
| `Alt + →` | Vorwärts |
| `F5` | Neu laden |
| `Ctrl + PageUp` | Vorherige Website |
| `Ctrl + PageDown` | Nächste Website |
| `Ctrl + T` | Neuer Tab (mit der aktuellen Website) |
| `Ctrl + W` | Tab schließen |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Nächster / vorheriger Tab |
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
| `Ctrl + Shift + U` | Untertitel |
| `Ctrl + Shift + X` | Vorderstes Pop-up schließen |
| `Ctrl + Shift + N` | Lautstärkeausgleich ein / aus |

### Videoplayer

Diese funktionieren, solange die Website den Fokus hat, für das Hauptvideo der Seite (auch innerhalb eines iframe):

| Tastenkürzel | Aktion |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10 Sekunden vor / zurück |
| `Ctrl + ↑` / `Ctrl + ↓` | Lauter / leiser; über 100 % wird die Lautstärke bis zu 300 % verstärkt |
| `Ctrl + ]` / `Ctrl + [` | Schneller / langsamer (in 0,25×-Schritten) |
| `Ctrl + \` | Normale Geschwindigkeit |
| `Ctrl + Space` | Wiedergabe / Pause |
| `Ctrl + .` | 85 Sekunden überspringen (Intro) |

Auch die Medientasten von Tastatur und Headset funktionieren, selbst wenn AllStreams im Hintergrund ist (solange die Seite ein Video hat): **Wiedergabe/Pause**, **Weiter** (nächster Playlist-Eintrag, sonst die nächste Folge der Seite) und **Zurück** (vorheriger Playlist-Eintrag, sonst 10 Sekunden zurück).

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
| ↩ Ergebnisse | Zurück zu den Suchergebnissen (erscheint auf einer aus ihnen geöffneten Seite) |
| `‹` Website-Auswahl `›` | Vorherige Website / Website-Liste / nächste Website |
| ＋ | Neuer Tab |
| 📚 | Bibliothek |
| 🔖 | Diese Seite speichern |
| ⧉ | Bild im Bild |
| ▣ | Mini-Player |
| 💬 | Untertitel |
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
- Zuerst werden die Favoriten durchsucht, danach alle anderen aktivierten Websites, die auf diesem Computer am besten funktionierenden zuerst: wie oft eine Website geantwortet hat, Ergebnisse hatte und wie schnell, gelernt aus früheren Suchen (neuere zählen am meisten). Fahre mit der Maus über den Namen einer Website, um ihre Werte zu sehen.
- Die Anzahl gleichzeitig durchsuchter Websites ist einstellbar (1–32, Standard 6; eine Änderung gilt auch für die laufende Suche).
- Die zu durchsuchenden Gruppen können im Suchbildschirm gewählt werden.
- Ergebnisse können **nach Website** oder **nach Titel zusammengefasst** angezeigt werden.
- Eine wiederholte Suche zeigt ihre Ergebnisse sofort. Die letzten 30 Suchen werden im Suchbildschirm aufgelistet; ein Klick auf eine führt zurück zu ihren Ergebnissen. Mit **Suchen merken** (Einstellungen → Datenschutz & Sicherheit, standardmäßig an) bleiben die letzten 20 abgeschlossenen Suchen samt Ergebnissen auch nach dem Beenden der App erhalten; Ausschalten oder „Leeren“ löscht sie.
- **Zurück zu den Ergebnissen:** Eine aus den Ergebnissen geöffnete Seite zeigt „↩ Ergebnisse“ in der Symbolleiste, und `Alt+←` auf ihrer ersten Seite führt ebenfalls dorthin zurück: Ergebnisse, Filter und Scrollposition so, wie du sie verlassen hast.
- Mittelklick oder `Ctrl`+Klick auf ein Ergebnis öffnet es in einem neuen Tab, und die Ergebnisse bleiben vor dir.
- Eine Suche kann jederzeit angehalten werden.
- **Was gerade läuft:** Ein leeres Suchfeld schlägt den Namen des Films oder der Serie auf der Seite vor, markiert: Enter sucht danach auf den anderen Seiten, Tippen ersetzt ihn.
- **Filter:** Ein Jahresbereich gilt für TMDB-Treffer und für Website-Ergebnisse mit Jahr im Titel (Ergebnisse ohne Jahr bleiben sichtbar); Typ (Film / Serie) und Genre filtern die TMDB-Treffer.
- **Wo ansehen:** Klicke auf einen TMDB-Treffer, um die Websites aufzulisten, die diesen Film haben, live aktualisiert während der Suche. Exakte Treffer (gleicher Titel, Jahr ± 1) kommen zuerst, Favoriten voran; danach andere Jahre (Neuverfilmungen, markiert mit „anderes Jahr“) und Fortsetzungen (Titel beginnt mit dem Filmtitel, markiert mit „verwandt“).
- **Offizielle Dienste:** Die Ansicht „Wo ansehen“ listet auch die Streamingdienste auf, die den Titel in deinem Land anbieten (Abo, kostenlos, mit Werbung, Leihen, Kaufen), mit einem Link zu TMDB. Die Daten stammen von JustWatch über TMDB; das Land kommt aus der Regionseinstellung des Systems. Benötigt deinen TMDB-Schlüssel; in den Einstellungen abschaltbar.
- Jedes Ergebnis kann über sein Menü zu „Später ansehen“ oder einer Playlist hinzugefügt werden.

### Entdecken
- Bibliothek → Entdecken: Für dich (Vorschläge auf Basis dessen, was du gesehen hast), Im Trend, Beliebt, Neu und Bestbewertet, für Filme oder Serien, mit Genrefilter. Benötigt deinen TMDB-Schlüssel.
- Klicke auf einen Titel, um zu sehen, wo er läuft.

### Serien
- Folgenseiten werden erkannt (S02E05, „Staffel 2 Folge 5“…) und die Serie erscheint unter Bibliothek → Serien mit der zuletzt gesehenen Folge und einem Link zur nächsten.
- **Neue Folgen:** Mit einem TMDB-Schlüssel werden die Serien, denen du folgst, einige Male am Tag geprüft. Wurde eine neuere Folge als die, bei der du bist, ausgestrahlt, wird sie unter Bibliothek → Serien mit „Neu“ markiert und einmalig eine Benachrichtigung angezeigt. In den Einstellungen abschaltbar.
- **Veröffentlichungskalender:** Bibliothek → Kalender zeigt Tag für Tag die Folgen deiner Serien, die in der letzten Woche erschienen sind oder in den nächsten zwei Monaten erscheinen (TMDB-Daten, nutzt die Prüfung auf neue Folgen). Eine erschienene Folge öffnet dort, wo du aufgehört hast.

### Untertitel
- `Ctrl+Shift+U` oder 💬: eine lokale `.srt`- / `.vtt`-Datei laden oder [OpenSubtitles](https://www.opensubtitles.com/consumers) mit deinem eigenen API-Schlüssel durchsuchen und die Untertitel über dem Video der Seite anzeigen, auch in einem iframe. Das Timing lässt sich verschieben.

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
- **Watchlist:** Importiere den CSV-Export deiner Watchlist von Letterboxd, IMDb oder Trakt (die Spalten für Titel und Jahr werden gelesen, Duplikate übersprungen). Klicke auf einen Titel, um in der Ansicht „Wo ansehen“ alle Websites danach zu durchsuchen.

### Websites
- **Über 480 Websites**, gruppiert nach Filme & Serien, Anime, Zeichentrick, Asiatische Dramen, Live-TV, Live-Sport, Sport-Wiederholungen, Klassiker, Filmarchive, Indie, Watch-Partys und mehr.
- Gruppen oder einzelne Websites können in den Einstellungen deaktiviert werden.
- **Beim Start öffnen:** erster Favorit, letzte Website, letzte Seite oder die erste Website der Liste.
- **Die Liste aktualisiert sich selbst:** Installierte Apps laden `src/data/sites.js` alle 6 Stunden von GitHub herunter (als Daten gelesen, nie ausgeführt, Eintrag für Eintrag geprüft) und verwenden die neue Liste sofort, ohne Neustart; eine neue Version ist nicht nötig.
- **Wöchentliche Prüfung:** Ein GitHub-Actions-Workflow vergleicht die Liste jeden Montag mit [fmhy.net/video](https://fmhy.net/video), prüft jede Website und öffnet einen Pull Request, der neue Websites hinzufügt, geänderte Domains umzieht und tote entfernt.

### Website-Prüfung
- Läuft auf Wunsch aus den Einstellungen oder automatisch einmal täglich (1 Minute nach dem Start).
- Prüft jede Website in einer separaten Sitzung mit 24 parallelen Anfragen: **ok**, **nicht erreichbar** oder **umgezogen** (Weiterleitung auf eine fremde Domain).
- Websites hinter Cloudflare-Prüfungen gelten als erreichbar.
- Eine umgezogene Website wird mit einem Klick auf ihre neue Domain umgestellt.
- Die Antwortzeit jeder Seite (inklusive Weiterleitungen) steht daneben: grün unter 1 s, orange über 3 s. Nicht erreichbare oder umgezogene Seiten lassen sich mit einem Klick ausschalten, 10 Sekunden lang rückgängig machbar.

### Player
- **Bild im Bild:** natives Bild im Bild für das Hauptvideo der Seite; fällt auf den Mini-Player zurück, wenn die Website es verweigert.
- **Mini-Player:** Das Fenster schrumpft in eine Bildschirmecke und bleibt im Vordergrund; erneut drücken zum Wiederherstellen.
- **Tastatursteuerung:** Spulen, Lautstärke, Geschwindigkeit und Wiedergabe/Pause für das Hauptvideo (siehe [Videoplayer](#videoplayer)).
- **Lautstärke-Boost:** `Ctrl+↑` geht bei 100 % weiter auf 125 %, 150 %… bis 300 % über Web Audio; `Ctrl+↓` nimmt zuerst den Boost zurück. Player, die ohne Erlaubnis dafür (CORS) von einer anderen Adresse streamen, bleiben unberührt, da der Boost sie stumm schalten würde; ein Hinweis sagt das.
- **Lautstärkeausgleich:** Einstellungen → Wiedergabe → Lautstärke ausgleichen (oder `Ctrl+Shift+N`) schickt das Video durch einen Kompressor: leise Dialoge lauter, Explosionen leiser. Standardmäßig aus.
- **Intros überspringen:** Der eigene „Intro überspringen“-Knopf der Website (auch Rückblick, Abspann) wird automatisch geklickt; `Ctrl+.` springt von Hand 85 Sekunden vor. Lässt sich in den Einstellungen ausschalten.
- **Pop-ups schließen:** Pop-ups, die eine Website von selbst öffnet (Willkommen, Discord / Telegram, neue Domain, Hinweise zum Werbeblocker), werden mit ihrem eigenen Schließen-Knopf geschlossen; selbst geöffnete Fenster, der Player und Suchfelder bleiben unberührt, und Links nach außen werden nie angeklickt. In den Einstellungen abschaltbar. `Ctrl+Shift+X` (auch in der Befehlspalette) schließt das vorderste Pop-up von Hand, auch eines, das die automatische Prüfung in Ruhe lässt; bewirkt sein Schließen-Knopf nichts, wird es ausgeblendet. Eine Ebene über dem Video (Werbung oder Hinweis über dem Player) wird ebenfalls mit ihrem eigenen Schließen-Knopf geschlossen; die Bedienelemente des Players werden nie angetastet.
- **Medientasten:** Wiedergabe/Pause, Weiter und Zurück auf Tastatur oder Headset (siehe [Videoplayer](#videoplayer)).
- **Nächste Folge automatisch:** Kurz vor dem Ende werden die Seite und ihre Player-Frames nach einem Link „nächste Folge“ durchsucht; ihm wird nach einem 10-Sekunden-Countdown gefolgt, der abgebrochen oder übersprungen werden kann („Jetzt abspielen“). Auf Folgenseiten beginnt der Countdown während des Abspanns: standardmäßig 60 Sekunden vor dem Ende (Einstellungen → Wiedergabe → Countdown zur nächsten Folge: ganz am Ende, 30, 60, 90 oder 120 Sekunden); andere Videos warten auf die letzten 15 Sekunden. Hat die Seite keinen Link zur nächsten Folge, wird deren Adresse aus der aktuellen abgeleitet (Folgennummer + 1) und nur angeboten, wenn die Website darauf antwortet. Wer während des Abspanns geht, hat die Folge trotzdem gesehen. Kann in den Einstellungen deaktiviert werden.
- **Schlaftimer:** 15, 30, 45, 60, 90 oder 120 Minuten oder „Wenn dieses Video endet“; „+10 Min.“ verlängert ihn. Eine Minute vorher kommt eine Benachrichtigung. Am Ende wird das Video pausiert und der Vollbildmodus verlassen oder die App beendet (Einstellung). Die automatische nächste Folge wird zurückgehalten, solange der Timer auf das Videoende wartet, und noch 5 Minuten nach seinem Auslösen.

### Tabs
- `Ctrl+T` oder ＋ öffnet einen neuen Tab mit der aktuellen Website; ein Mittelklick oder `Ctrl`+Klick auf ein Suchergebnis, einen Bibliothekseintrag oder eine Serie öffnet sie in einem neuen Tab. Bis zu 10 Tabs.
- Mit mehr als einem Tab erscheint unter der Symbolleiste eine Tableiste: Klick zum Wechseln, Mittelklick oder ✕ zum Schließen (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` zum Durchblättern. Mit nur einem Tab sieht das Fenster aus wie bisher.
- Beim Verlassen eines Tabs wird sein Video pausiert. Alles andere (Weiterschauen, Verlauf, Untertitel, nächste Folge, Intros überspringen) folgt dem vorderen Tab.
- Jeder Tab ruft nur die Domains seiner eigenen Website auf.

### allstreams://-Links
- Das 🔖-Speichermenü hat **AllStreams-Link kopieren**: `allstreams://open?url=…`. In einem Browser oder Chat auf einem Computer mit AllStreams geöffnet, erscheint die Seite in einem neuen Tab.
- Außerdem `allstreams://search?q=…` (alle Websites durchsuchen) und `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` („Wo ansehen“).
- Es öffnen sich nur Seiten von Websites aus der Liste; eine durch die Kindersicherung ausgeblendete Website nicht.

### Netzwerk
- **Sicheres DNS:** Einstellungen → Netzwerk → Sicheres DNS (DNS über HTTPS): Cloudflare, Google, Quad9, AdGuard (blockiert auch Werbedomains) oder eine eigene DNS-over-HTTPS-Adresse. Website-Adressen werden dann verschlüsselt aufgelöst, was DNS-Sperren des Internetanbieters umgeht. Gilt sofort für die ganze App.
- **Proxy:** `scheme://host:port` mit http, https, socks4 oder socks5 (zum Beispiel Tor unter `socks5://127.0.0.1:9050`). Übernimmt den Verkehr der Websites, der Suche, der Website-Prüfung, von TMDB und der Updates. Leer = direkte Verbindung.

### Fernsteuerung (MCP)
- Einstellungen → Netzwerk → **Fernsteuerung (MCP)** startet einen eingebauten [MCP](https://modelcontextprotocol.io)-Server, sodass Claude (Claude Code, Claude Desktop) oder jeder andere MCP-Client die App steuern kann: „finde Dune und spiel ihn ab“, „Pause“, „wie viel ist von dieser Folge noch übrig?“.
- Die Verbindung läuft über **HTTPS**, mit einem auf diesem Computer erzeugten Zertifikat (`mcp-cert.pem` im Datenordner; sein SHA-256-Fingerabdruck steht in den Einstellungen unter „Zertifikat“). Claude Code muss ihm über `NODE_EXTRA_CA_CERTS` vertrauen.
- **Claude-Code-Befehl kopieren** kopiert zwei Zeilen, zum Beispiel unter Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Die erste Zeile gehört in dein Shell-Profil (`~/.bashrc`, `~/.zshrc`; unter Windows ist es eine `setx`-Zeile, die einmal ausgeführt wird); dann ein neues Terminal öffnen und die zweite Zeile ausführen. Nutzt du `NODE_EXTRA_CA_CERTS` schon für ein anderes Zertifikat, leg beide Zertifikate in eine Datei.
- Werkzeuge:

  | Werkzeug | Was es tut |
  |---|---|
  | `search` | Durchsucht alle Websites und liefert die gefundenen Seiten (Titel, Website, URL) |
  | `open` | Öffnet eine Seite aus den Ergebnissen / der Bibliothek oder eine Website nach Namen; auf Wunsch in einem neuen Tab |
  | `tabs` | Listet, wechselt, öffnet und schließt Tabs |
  | `player` | Wiedergabe, Pause, Spulen, Lautstärke (inklusive Boost), Geschwindigkeit, nächste Folge, Bild im Bild, Mini-Player |
  | `now_playing` | Der aktive Tab: Website, Titel, Adresse, Staffel / Folge, Position und Dauer |
  | `library` | Weiterschauen, Später ansehen, Serien (mit der Adresse der nächsten Folge), Verlauf, Playlists |
  | `subtitles` | Durchsucht OpenSubtitles (dein Schlüssel), zeigt einen Untertitel über dem Video an, schaltet sie aus |
  | `sleep_timer` | Startet den Schlaftimer, setzt „Ende dieses Videos“, bricht ihn ab oder liest ihn aus |
- **Sicherheit:** standardmäßig aus. Er lauscht nur auf `127.0.0.1`, über TLS; jede Anfrage braucht das Token (**Neues Token** ersetzt es), muss diesen Computer als Host angeben und darf nicht von einer Webseite kommen (Browser-Anfragen werden abgelehnt). Es öffnen sich nur Websites aus der Liste, nie eine beliebige Adresse; durch die Kindersicherung ausgeblendete Gruppen fehlen in jeder Antwort und lassen sich nicht öffnen; Einstellungen, Profile und die PIN lassen sich so nicht ändern. Jeder Befehl zeigt einen Hinweis in der App.
- Von einem anderen Computer: den Port per SSH weiterleiten (`ssh -L 7884:127.0.0.1:7884 <this computer>`) und dort denselben Befehl verwenden.

### Anime-Listen-Synchronisierung
- Einstellungen → Suche & Dienste → Anime-Listen-Synchronisierung: AniList und / oder MyAnimeList verbinden. Wird eine Folge auf einer Website der Gruppe **Anime** bis zum Ende gesehen (oder während des Abspanns für die nächste verlassen), wird sie auf deiner Liste als gesehen markiert: Der Fortschritt geht nur vorwärts, eine abgeschlossene Serie bleibt unberührt, und die letzte Folge markiert sie als abgeschlossen.
- Die Serie wird streng nach Titel und Staffel zugeordnet; ist die Zuordnung nicht sicher, wird nichts geändert.
- Jeder Dienst braucht eine API-Client-ID: AniList unter anilist.co/settings/developer (Weiterleitungs-URL `https://anilist.co/api/v2/oauth/pin`), MyAnimeList unter myanimelist.net/apiconfig (Typ „other“, Weiterleitungs-URL `http://localhost/allstreams`). Die Anmeldung läuft in einem kleinen Fenster der App.
- Die Tokens bleiben auf diesem Computer (`accounts.json`, wo verfügbar mit dem Schlüsselbund des Systems verschlüsselt) und sind weder Teil von Sicherungen noch der Sync-Datei.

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

Lade das Paket für dein System aus dem [neuesten Release](https://github.com/tanaydin/AllStreams/releases/latest) herunter:

| Plattform | Paket |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` oder `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (Installer; auch arm64) oder `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple Silicon) oder `-mac-x64.dmg` (Intel) |

macOS mit Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows mit Scoop oder winget:

```powershell
scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams
scoop install allstreams

winget install tanaydin.AllStreams
```

Linux-AppImage:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

Die macOS-App ist noch nicht notarisiert: Meldet macOS, sie sei beschädigt, führe einmal `xattr -dr com.apple.quarantine /Applications/AllStreams.app` aus.

---

## Updates

- Beim Start und einmal täglich fragt die App GitHub nach dem neuesten Release (unter Einstellungen → Updates abschaltbar; „Nach Updates suchen“ dort, im Fenster „Über“ und im Menü prüft sofort). Der Hinweis zeigt die Versionshinweise und bietet Aktualisieren / Später / Diese Version überspringen / Download-Seite an.
- **Windows-Installer und Linux-AppImage** laden das Update im Hintergrund herunter und installieren es beim Neustart.
- **macOS, `.deb` und die portable `.exe`** aktualisieren sich ebenfalls in der App: Das neue Paket wird heruntergeladen; die macOS-App und die `.exe` werden beim Beenden ersetzt und neu gestartet (bei einem nicht beschreibbaren Ordner fragt das System nach einem Administratorpasswort; eine direkt aus „Downloads“ gestartete App wird in „Programme“ installiert), das `.deb` wird installiert, nachdem das System nach deinem Passwort gefragt hat. Lässt sich ein Update nicht installieren, bietet die App „Erneut versuchen“ oder die Download-Seite an; mit Homebrew geht auch `brew upgrade --cask allstreams`.
- Die **Website-Liste** aktualisiert sich auf jeder Plattform ohne neue Version (siehe [Websites](#websites)).

---

## Entwicklung und Build

Voraussetzungen: Node.js 20+ und npm. Lies vor einem Pull Request die [CONTRIBUTING.md](../CONTRIBUTING.md).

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

GitHub Actions (`.github/workflows/build.yml`) führt beide Testsuiten aus und baut dann Pakete für Linux, Windows und macOS. Ein Push auf `main` veröffentlicht ein Release, wenn es für die Version in `package.json` noch kein Tag `v<version>` gibt (für ein Release die Version erhöhen); auch ein gepushtes `v*`-Tag veröffentlicht eines. Die Versionshinweise entstehen aus der Commit-Nachricht „Release x.y.z“ und den Commits seit dem vorherigen Tag (`scripts/release-notes.sh`), danach werden der Homebrew-Tap, der Scoop-Bucket und winget aktualisiert ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` führt die wöchentliche Prüfung der Website-Liste aus (`node scripts/site-report.js`; mit `--apply` wird die Liste lokal bearbeitet).

### Umgebungsvariablen

| Variable | Beschreibung |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (optional) |
| `ALLSTREAMS_GA_SECRET` | GA4-Measurement-Protocol-API-Secret (optional) |
| `ALLSTREAMS_USER_DATA` | Einen anderen Datenordner verwenden (von den Tests genutzt) |

Sind beide leer, ist die Analyse vollständig deaktiviert und der Nutzer wird nie gefragt. Sie können auch in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`) hinterlegt werden, das von git ignoriert wird; in der CI kommen sie aus den Secrets `ALLSTREAMS_GA_ID` und `ALLSTREAMS_GA_SECRET`.

---

## Datenordner, Synchronisierung und Sicherung

Alle Daten liegen im Benutzerdatenordner (Entwicklungs- und paketierte Builds teilen ihn sich):

| Plattform | Ort |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Dateien pro Profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (gemerkte Suchen), `accounts.json` (Anmeldung bei AniList / MyAnimeList, nie synchronisiert oder gesichert).
Globale Dateien: `profiles.json` (Profile und die PIN-Hashes ihrer Kindersicherung), `site-list.json` (von GitHub heruntergeladene Website-Liste), `site-health.json`, `site-overrides.json` (Domains umgezogener Websites), `search-templates.json` (Cache für Suchvorlagen), `sync.json` (Sync-Ordner dieses Computers), `analytics-id.json`, `mcp.json` (Fernsteuerungs-Token dieses Computers), `mcp-cert.pem` / `mcp-key.pem` (sein HTTPS-Zertifikat und privater Schlüssel, auf diesem Computer erzeugt).
Das Standardprofil verwendet den Ordner selbst; andere Profile liegen in `profiles/<id>/`.

**Synchronisierung:** Einstellungen → Daten & Synchronisierung → Ordner wählen…: Wähle auf jedem Computer einen Ordner, den Dropbox, iCloud Drive, OneDrive, Syncthing o. Ä. synchron hält. Favoriten, Bibliothek, Verlauf, Serien, Statistiken und Einstellungen des aktiven Profils werden bei jeder Änderung dort als `AllStreams-sync.json` gespeichert (andere Profile: `AllStreams-sync-<name>.json`). Findet ein Computer neuere Daten, die ein anderer geschrieben hat, fragt er, ob sie geladen werden sollen (die App startet neu) oder ob er seine eigenen behält. Die letzte Website und Seite bleiben pro Computer.

**Sicherung:** Einstellungen → Daten & Synchronisierung → Sicherung → Exportieren… / Importieren…. Einstellungen, Favoriten, Bibliothek, Verlauf und Statistiken des aktiven Profils werden in `allstreams-backup-YYYY-MM-DD.json` geschrieben. Der Import fragt nach einer Bestätigung und startet die App neu.

---

## Datenschutz

- Für anonyme Nutzungsstatistiken wird **Google Analytics 4** verwendet. Das ist **optional**: Es ist standardmäßig eingeschaltet und kann jederzeit in den Einstellungen ausgeschaltet werden. Builds ohne GA4-Zugangsdaten senden nie etwas.
- Gesendet werden: Ereignisnamen und grobe Werte (Website-Name, Version, Sprache, Plattform) mit einer zufälligen Client-ID (UUID). Nach zwei Minuten tatsächlicher Wiedergabe wird der Film einmal als Seitenaufruf mit dem Titel **„Filmtitel (Jahr)“** gesendet (das Jahr stammt von der Seite oder von TMDB, falls du einen Schlüssel eingetragen hast), jedes Mal mit einer neuen zufälligen ID und einer festen Adresse statt der echten – Titel lassen sich so zählen, aber nie dir oder einander zuordnen.
- **Land:** aus der Regionseinstellung des Systems (zum Beispiel `DE`), nicht aus der IP-Adresse; wird mit den Nutzungsereignissen und Fehlerberichten gesendet, nie mit Filmtiteln.
- **Fehlerberichte** werden mit derselben Zustimmung gesendet: Nicht abgefangene Fehler und abgestürzte Prozesse werden als `app_error`-Ereignisse gesendet, mit dem Fehlertyp, seiner ersten Zeile (bereinigt um Dateipfade, Adressen, E-Mail-Adressen und IDs), der Stelle im Code der App, an der er auftrat, der Version und der Plattform. Derselbe Fehler wird einmal pro Programmlauf gesendet, höchstens 10 pro Lauf.
- Analyse-Anfragen nutzen eine eigene Sitzung, getrennt vom Werbeblocker, der die Websites schützt.
- **TMDB** (nur mit deinem eigenen Schlüssel): Suchtexte, die Namen der Serien, denen du folgst (um neue Folgen zu finden), und der angesehene Titel (für offizielle Dienste) gehen an TMDB, wie bei jeder TMDB-App.
- URLs und Suchtexte werden **nie** an die Statistik gesendet. Gemerkte Suchen, Wiedergabeverlauf und Statistiken bleiben auf diesem Computer und können in den Einstellungen deaktiviert werden.
- **AniList / MyAnimeList** (nur nachdem du sie verbunden hast): Der Name der Anime-Serie und die Folge, die du beendet hast, gehen an diesen Dienst, um deine Liste zu aktualisieren.

---

## Eine Website hinzufügen

Füge eine Zeile zu `src/data/sites.js` hinzu:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: Gruppen-ID; ihr Anzeigename ist der Schlüssel `group_<id>` in den Sprachdateien.
- `domains`: die Website selbst und ihre Spiegel-Domains; nur zu diesen ist Navigation erlaubt.

Sobald die Änderung auf `main` gepusht ist, übernehmen installierte Apps die neue Website innerhalb von sechs Stunden, ohne Release.

---

## Eine Sprache hinzufügen

1. Kopiere `src/locales/en.json` nach `src/locales/<code>.json`.
2. Übersetze die Werte (die Schlüssel unverändert lassen).
3. Starte die App neu; die Sprache erscheint automatisch in den Einstellungen.

---

## Lizenz

MIT, siehe [LICENSE](../LICENSE).

> AllStreams ist nur ein Browser; es hostet oder verbreitet keine Inhalte. Die aufgeführten Websites Dritter sind für ihre Inhalte und deren Rechtmäßigkeit verantwortlich. Nutzer sind dafür verantwortlich, die Gesetze ihres Landes einzuhalten.
