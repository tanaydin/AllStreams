# AllStreams

**Een desktopbrowser die honderden sites voor films, series, anime en livestreams in één venster samenbrengt en pop-ups, doorverwijzingen en advertenties blokkeert.**

Gebouwd op Electron; draait op Linux, Windows en macOS. De sitelijst is samengesteld uit [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Hoofdscherm](screenshots/main.png)

---

## Inhoud

- [Hoogtepunten](#hoogtepunten)
- [Schermafbeeldingen](#schermafbeeldingen)
- [Sneltoetsen](#sneltoetsen)
- [Functies in detail](#functies-in-detail)
- [Installatie](#installatie)
- [Ontwikkelen en bouwen](#ontwikkelen-en-bouwen)
- [Gegevensmap en back-up](#gegevensmap-en-back-up)
- [Privacy](#privacy)
- [Projectstructuur](#projectstructuur)
- [Een site toevoegen](#een-site-toevoegen)
- [Een taal toevoegen](#een-taal-toevoegen)
- [Licentie](#licentie)

---

## Hoogtepunten

| | |
|---|---|
| 🛡️ **Bescherming tegen pop-ups en advertenties** | Nieuwe vensters/pop-ups, doorverwijzingen naar vreemde sites en advertentie-/trackerverzoeken worden geblokkeerd. |
| 🔎 **Zoeken op alle sites** | Zoekt een film of serie op honderden sites tegelijk; resultaten worden per site getoond of per titel samengevoegd, met filters op jaar, type en genre. |
| 📍 **Waar te kijken** | Kies een TMDB-treffer en zie live welke sites die film hebben, inclusief andere versies en vervolgen. |
| ⌨️ **Opdrachtpalet** | `Ctrl+P` vindt elke site, bewaarde film, afspeellijst, geschiedenisitem, elk profiel of commando door een paar letters te typen. |
| ⏯️ **Verder waar je gebleven was** | Elke film/aflevering die je bekijkt wordt vastgelegd; de videopositie wordt elke 5 seconden opgeslagen en hersteld wanneer de pagina opnieuw opent. |
| 📚 **Bibliotheek** | Later kijken-lijst, afspeellijsten met items van verschillende sites, kijkgeschiedenis en kijkstatistieken. |
| ⏭️ **Volgende aflevering automatisch** | Vlak voor het einde van een aflevering start de volgende na een aftelling van 10 seconden. |
| 🌙 **Slaaptimer** | Pauzeer de video (of sluit af) na 15–120 minuten of wanneer de huidige video afloopt. |
| ⭐ **Favorieten** | Open favoriete sites met één toets: `Ctrl+1…9`. |
| 🖼️ **Beeld-in-beeld en minispeler** | Zet de video in een PiP-venster of verklein de app tot een klein venster dat altijd bovenaan blijft. |
| 👥 **Profielen** | Aparte favorieten, bibliotheek, geschiedenis, instellingen en site-aanmeldingen (cookies) per persoon. |
| 🔒 **Ouderlijk toezicht** | Een pincode per profiel beschermt de instellingen en verbergt gekozen sitegroepen. |
| 🎨 **Thema's** | Donker, licht of het systeem volgen. |
| 🩺 **Sitestatuscontrole** | Detecteert sites die offline zijn of naar een nieuw domein zijn verhuisd; werkt een verhuisde site met één klik bij. |
| 🎬 **TMDB-integratie** | Met je eigen TMDB-sleutel toont het zoeken posters, jaar, beoordeling en samenvatting. |
| 🌍 **26 talen** | 26 interfacetalen; de systeemtaal wordt automatisch herkend. |
| 💾 **Back-up** | Profielgegevens exporteren / herstellen als één JSON-bestand. |

---

## Schermafbeeldingen

### Zoeken op meerdere sites
Het zoeken begint bij je favoriete sites en breidt zich uit naar alle ingeschakelde sites. Inclusief groepsfilters, recente zoekopdrachten, filters op jaar / type / genre, de weergaven "Per site / Per titel" en de weergave "waar te kijken".

![Zoeken](screenshots/search.png)

### Waar te kijken
Klik op een TMDB-treffer om te zien welke sites hem hebben, live terwijl het zoeken loopt. Andere jaren en vervolgen worden gemarkeerd. De filters op jaar, type en genre staan boven de resultaten; het 🌙-label in de werkbalk toont een lopende slaaptimer.

![Waar te kijken](screenshots/where-to-watch.png)

### Opdrachtpalet
`Ctrl+P`: typ een paar letters om naar een site, bewaarde film, afspeellijst, geschiedenisitem, profiel of commando te springen.

![Opdrachtpalet](screenshots/palette.png)

### Bibliotheek
Verder kijken, Later kijken, Geschiedenis, Statistieken en afspeellijsten.

![Bibliotheek](screenshots/library.png)

### Kijkstatistieken (licht thema)
Kijktijd deze week en in totaal, voltooide video's, reeks dagen, de laatste 7 dagen en de meest bekeken sites.

![Statistieken](screenshots/statistics.png)

### Instellingen
Profielen, ouderlijk toezicht, taal, thema, opstartgedrag, gelijktijdige zoekopdrachten, actie van de slaaptimer, volgende aflevering automatisch, geschiedenis, advertentieblokkering, sitegroepen, TMDB-sleutel, analytics en back-up.

![Instellingen](screenshots/settings.png)

### Ouderlijk toezicht
Een pincode per profiel; de gekozen groepen zijn verborgen zolang vergrendeld, en de instellingen vragen om de pincode.

![Ouderlijk toezicht](screenshots/parental-lock.png)

---

## Sneltoetsen

Het applicatiemenu is verborgen, maar alle sneltoetsen werken. Gebruik op macOS `Cmd` in plaats van `Ctrl`.

### Navigatie

| Sneltoets | Actie |
|---|---|
| `Alt + ←` | Terug |
| `Alt + →` | Vooruit |
| `F5` | Herladen |
| `Ctrl + PageUp` | Vorige site |
| `Ctrl + PageDown` | Volgende site |
| `F11` | Volledig scherm |
| `F12` | Ontwikkelaarshulpmiddelen (DevTools; verborgen zolang ouderlijk toezicht aan staat) |

### Favorieten

| Sneltoets | Actie |
|---|---|
| `Ctrl + D` | Huidige site aan favorieten toevoegen / eruit verwijderen |
| `Ctrl + 1` … `Ctrl + 9` | Favoriete site 1–9 openen |

### Zoeken, bibliotheek en speler

| Sneltoets | Actie |
|---|---|
| `Ctrl + P` | Opdrachtpalet |
| `Ctrl + K` | Zoekvak focussen |
| `Ctrl + L` | Bibliotheekpaneel tonen/verbergen |
| `Ctrl + S` | Huidige pagina bewaren (later kijken / aan afspeellijst toevoegen) |
| `Ctrl + Shift + ←` | Vorig item in afspeellijst |
| `Ctrl + Shift + →` | Volgend item in afspeellijst |
| `Ctrl + Shift + P` | Beeld-in-beeld |
| `Ctrl + Shift + M` | Minispeler |
| `Ctrl + Shift + S` | Slaaptimer |

### Videospeler

Deze werken wanneer de site de focus heeft, op de hoofdvideo van de pagina (ook binnen een iframe):

| Sneltoets | Actie |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10 seconden vooruit / terug |
| `Ctrl + ↑` / `Ctrl + ↓` | Volume omhoog / omlaag |
| `Ctrl + ]` / `Ctrl + [` | Sneller / langzamer (stappen van 0,25×) |
| `Ctrl + \` | Normale snelheid |
| `Ctrl + Space` | Afspelen / pauzeren |

### Vensters

| Sneltoets | Actie |
|---|---|
| `Ctrl + ,` | Instellingen |
| `F1` | Over |
| `Esc` | Open paneel / dialoogvenster / palet sluiten, zoekvak of de weergave "waar te kijken" verlaten |
| `Enter` | Bevestigen (bij het hernoemen van een afspeellijst) |

### Werkbalkknoppen

| Knop | Actie |
|---|---|
| `←` `→` `⟳` `⌂` | Terug, vooruit, herladen, startpagina van de site |
| 🔍 Zoekvak | Alle sites doorzoeken (de vervolgkeuzepijl toont recente zoekopdrachten) |
| `‹` sitekiezer `›` | Vorige site / sitelijst / volgende site |
| 📚 | Bibliotheek |
| 🔖 | Deze pagina bewaren |
| ⧉ | Beeld-in-beeld |
| ▣ | Minispeler |
| 🌙 | Slaaptimer (toont de resterende minuten zolang hij loopt) |
| ☆ / ★ | Favoriet toevoegen / verwijderen |
| ⚙ | Instellingen |

---

## Functies in detail

### Beveiliging en advertentieblokkering
- **Pop-upblokkering:** verzoeken van sites om vensters te openen worden geweigerd; elk venster dat niet bij de app hoort, wordt vernietigd zodra het verschijnt.
- **Bescherming tegen doorverwijzingen:** het hoofdframe mag alleen navigeren naar de eigen domeinen van de site (en de vermelde mirrors); advertentiedoorverwijzingen worden geblokkeerd.
- **Anti-pop-upscript:** wordt in elke pagina en iframe geïnjecteerd; schakelt `window.open`, `alert`, `confirm`, `prompt` uit en opent `target="_blank"`-links op dezelfde plek.
- **Advertentie- en trackerblokkering:** aangedreven door [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList enz.); kan in de instellingen worden uitgeschakeld.
- **Machtigingen:** alleen volledig scherm en aanwijzervergrendeling zijn toegestaan; meldingen, locatie, camera enz. worden geweigerd.

### Zoeken op meerdere sites
- Favorieten worden eerst doorzocht, daarna alle andere ingeschakelde sites op volgorde.
- Het aantal sites dat tegelijk wordt doorzocht is instelbaar (1–12, standaard 6).
- Op het zoekscherm kun je kiezen welke groepen worden doorzocht.
- Resultaten kunnen **per site** of **per titel samengevoegd** worden getoond.
- Zoekopdrachten blijven tijdens de sessie in het geheugen; bij herhaling verschijnen de resultaten direct. De laatste 30 zoekopdrachten worden getoond (nooit naar schijf geschreven).
- Een zoekopdracht kan op elk moment worden gestopt.
- **Filters:** een jaarbereik geldt voor TMDB-treffers en voor siteresultaten met een jaar in de titel (resultaten zonder jaar blijven zichtbaar); type (film / serie) en genre filteren de TMDB-treffers.
- **Waar te kijken:** klik op een TMDB-treffer om de sites te tonen die die film hebben, live bijgewerkt terwijl het zoeken loopt. Exacte treffers (zelfde titel, jaar ± 1) komen eerst, favorieten vooraan; daarna andere jaren (remakes, gemarkeerd als "ander jaar") en vervolgen (titel die begint met de titel van de film, gemarkeerd als "verwant").
- Elk resultaat kan via het menu aan Later kijken of een afspeellijst worden toegevoegd.

### Verder kijken en geschiedenis
- Film-/afleveringspagina's (niet de start- of zoekpagina's van een site) worden vastgelegd met hun titel en omslagafbeelding (`og:image`).
- De hoofdvideo van de pagina (langer dan één minuut, ook binnen een iframe) wordt gevonden en de positie wordt elke 5 seconden opgeslagen.
- Wanneer de pagina opnieuw opent en de opgeslagen positie voorbij 30 seconden ligt, springt de video daarheen en verschijnt een melding "Hervatten op …".
- Geschiedenis kan in de instellingen worden uitgeschakeld en per item of volledig worden gewist.

### Kijkstatistieken
- Bibliotheek → Statistieken: kijktijd deze week en in totaal, voltooide video's, reeks dagen, een staafdiagram van de laatste 7 dagen en de meest bekeken sites.
- Wordt alleen geteld terwijl de video speelt en de geschiedenis aan staat; alleen op deze computer opgeslagen (`stats.json`, opgenomen in back-ups) en kan worden gewist.

### Opdrachtpalet
- `Ctrl+P` opent een zoekvak over alles: commando's, sites (favorieten eerst), afspeellijsten, later kijken, recente geschiedenis en profielen.
- Vage overeenkomsten ("vmt" vindt Vumeto), accenten worden genegeerd; de eerste regel biedt altijd "Alle sites doorzoeken naar …".
- `↑` `↓` om te bewegen, `Enter` om uit te voeren, `Esc` om te sluiten.

### Bibliotheek en afspeellijsten
- **Verder kijken:** onvoltooide items.
- **Later kijken:** bewaarde items.
- **Geschiedenis:** elke bezochte inhoudspagina.
- **Afspeellijsten:** items van elke site; aanmaken, hernoemen, verwijderen, herschikken met slepen en neerzetten. Tijdens het afspelen vanuit een afspeellijst spring je met sneltoetsen naar het vorige/volgende item.

### Sites
- **450+ sites**, gegroepeerd als films en series, anime, tekenfilms, Aziatische drama's, live-tv, live sport, sportherhalingen, klassiekers, filmarchieven, indie, samen kijken en meer.
- Groepen of afzonderlijke sites kunnen in de instellingen worden uitgeschakeld.
- **Bij opstarten openen:** eerste favoriet, laatste site, laatste pagina of de eerste site in de lijst.

### Sitestatuscontrole
- Draait op verzoek vanuit de instellingen, of automatisch eenmaal per dag (1 minuut na het opstarten).
- Controleert elke site in een aparte sessie met 12 parallelle verzoeken: **ok**, **offline** of **verhuisd** (doorverwijzing naar een vreemd domein).
- Sites achter Cloudflare-controles gelden als online.
- Een verhuisde site wordt met één klik naar het nieuwe domein omgezet.

### Speler
- **Beeld-in-beeld:** native PiP voor de hoofdvideo van de pagina; valt terug op de minispeler als de site weigert.
- **Minispeler:** het venster krimpt naar een hoek van het scherm en blijft bovenaan; druk opnieuw om te herstellen.
- **Toetsenbordbediening:** spoelen, volume, snelheid en afspelen/pauzeren voor de hoofdvideo (zie [Videospeler](#videospeler)).
- **Volgende aflevering automatisch:** 15 seconden voor het einde worden de pagina en de spelerframes doorzocht op een link naar de "volgende aflevering"; die wordt gevolgd na een aftelling van 10 seconden die je kunt annuleren of overslaan ("Nu afspelen"). Kan in de instellingen worden uitgeschakeld.
- **Slaaptimer:** 15, 30, 45, 60, 90 of 120 minuten, of "Als deze video afloopt"; "+10 min" verlengt hem. Eén minuut van tevoren komt een melding. Als hij afloopt, pauzeert de video en wordt volledig scherm verlaten, of sluit de app af (instelling). Volgende aflevering automatisch wordt aangehouden zolang de timer op het einde van de video wacht en tot 5 minuten nadat hij is afgegaan.

### Profielen
- Elk profiel heeft eigen favorieten, bibliotheek, geschiedenis, instellingen en een **aparte browsersessie** (cookies, site-aanmeldingen).
- Profielen aanmaken, hernoemen en verwijderen in de instellingen; wisselen herstart de app.
- Bij meer dan één profiel verschijnt de naam van het actieve profiel in de venstertitel.

### Ouderlijk toezicht
- Instellingen → Ouderlijk toezicht: stel een pincode van 4–8 cijfers in voor het huidige profiel. Alleen een gezouten scrypt-hash wordt opgeslagen.
- Zolang vergrendeld: de instellingen (dus ook profiel verwijderen en back-up herstellen) vragen om de pincode, gekozen sitegroepen zijn overal verborgen (lijst, menu, zoeken, palet) en DevTools staat uit.
- Optioneel: om de pincode vragen wanneer dit profiel wordt geopend (voor het profiel van een ouder).
- Na 5 foute pogingen wacht de pincodeprompt 30 seconden. "Nu vergrendelen" vergrendelt opnieuw na het ontgrendelen.

### Thema's
- Instellingen → Thema: systeem, donker of licht. Geldt direct voor alle vensters; "systeem" volgt de instelling van het besturingssysteem live.

### TMDB
- Voer je eigen [TMDB](https://www.themoviedb.org/settings/api)-API-sleutel (v3-sleutel of v4-leestoken) in de instellingen in om bij elke zoekopdracht poster, jaar, beoordeling, genres en samenvatting van maximaal 12 films/series te zien. Laat het leeg om TMDB uit te schakelen.
- TMDB-treffers maken het genrefilter en de weergave "waar te kijken" mogelijk; genrenamen komen in de taal van de app.

### Talen
Arabisch, Tsjechisch, Duits, Grieks, Engels, Spaans, Perzisch, Frans, Hindi, Hongaars, Indonesisch, Italiaans, Japans, Koreaans, Nederlands, Pools, Portugees, Roemeens, Russisch, Zweeds, Thais, Turks, Oekraïens, Vietnamees, Vereenvoudigd Chinees en Traditioneel Chinees. Voor het wijzigen van de taal is geen herstart nodig.

---

## Installatie

Gebruik een van de gebouwde pakketten (aangemaakt in `dist/` door `npm run dist`):

| Platform | Pakket |
|---|---|
| Linux | `AllStreams-<version>.AppImage` of `.deb` |
| Windows | NSIS-installatieprogramma of draagbare `.exe` |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Ontwikkelen en bouwen

Vereisten: Node.js 20+ en npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

De uitvoer komt in `dist/`; het app-pictogram is `build/icon.png`.

### Tests

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Voer op Linux zonder beeldscherm de end-to-endtest uit met `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) draait beide testsuites en bouwt daarna pakketten voor Linux, Windows en macOS; een `v*`-tag publiceert ze als release.

### Omgevingsvariabelen

| Variabele | Beschrijving |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4-meet-ID (optioneel) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol-API-geheim (optioneel) |
| `ALLSTREAMS_USER_DATA` | Een andere gegevensmap gebruiken (gebruikt door de tests) |

Als beide leeg zijn, is analytics volledig uitgeschakeld en wordt het de gebruiker nooit gevraagd. Ze kunnen ook worden bewaard in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), dat door git wordt genegeerd; in CI komen ze uit de secrets `GA_MEASUREMENT_ID` en `GA_API_SECRET`.

---

## Gegevensmap en back-up

Alle gegevens staan in de map met gebruikersgegevens (ontwikkel- en verpakte builds delen deze):

| Platform | Locatie |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Bestanden per profiel: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Globale bestanden: `profiles.json` (profielen en hun pincode-hashes voor ouderlijk toezicht), `site-health.json`, `site-overrides.json` (verhuisde sitedomeinen), `search-templates.json` (cache van zoeksjablonen), `analytics-id.json`.
Het standaardprofiel gebruikt de map zelf; andere profielen staan in `profiles/<id>/`.

**Back-up:** Instellingen → Back-up → Exporteren… / Importeren…. De instellingen, favorieten, bibliotheek, geschiedenis en statistieken van het actieve profiel worden naar `allstreams-backup-YYYY-MM-DD.json` geschreven. Importeren vraagt om bevestiging en herstart de app.

---

## Privacy

- Voor anonieme gebruiksstatistieken wordt **Google Analytics 4** gebruikt. Dit is **optioneel**: het staat standaard aan en kan op elk moment in de instellingen worden uitgezet. Builds zonder GA4-gegevens versturen nooit iets.
- Verstuurd worden: namen van gebeurtenissen en grove waarden (sitenaam, versie, taal, platform) met een willekeurige client-ID (UUID). Na twee minuten echt afspelen wordt de film één keer verstuurd als paginaweergave met de titel **"Filmtitel (jaar)"** (het jaar komt van de pagina, of van TMDB als je een sleutel hebt ingesteld), elke keer met een nieuwe willekeurige ID en een vast adres in plaats van het echte, zodat titels geteld kunnen worden maar nooit aan jou of aan elkaar gekoppeld.
- Analyticsverzoeken gebruiken een eigen sessie, los van de advertentieblokkering die de sites beschermt.
- URL’s en zoekteksten worden **nooit** verstuurd. De zoekgeschiedenis wordt nooit naar schijf geschreven; kijkgeschiedenis en statistieken blijven op deze computer en kunnen in de instellingen worden uitgezet.

---

## Projectstructuur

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

## Een site toevoegen

Voeg een regel toe aan `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: groeps-ID; de weergavenaam is de sleutel `group_<id>` in de taalbestanden.
- `domains`: de site zelf en de mirrordomeinen; navigatie is alleen naar deze domeinen toegestaan.

---

## Een taal toevoegen

1. Kopieer `src/locales/en.json` naar `src/locales/<code>.json`.
2. Vertaal de waarden (laat de sleutels ongewijzigd).
3. Herstart de app; de taal verschijnt automatisch in de instellingen.

---

## Licentie

MIT

> AllStreams is slechts een browser; het host of verspreidt geen inhoud. De vermelde sites van derden zijn verantwoordelijk voor hun inhoud en de rechtmatigheid daarvan. Gebruikers zijn verantwoordelijk voor het naleven van de wetten van hun land.
