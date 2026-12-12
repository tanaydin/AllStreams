# AllStreams

**Een desktopbrowser die honderden sites voor films, series, anime en livestreams in één venster samenbrengt en pop-ups, doorverwijzingen en advertenties blokkeert.**

Gebouwd op Electron; draait op Linux, Windows en macOS. De sitelijst is samengesteld uit [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Hoofdscherm](screenshots/where-to-watch.png)

---

## Inhoud

- [Hoogtepunten](#hoogtepunten)
- [Schermafbeeldingen](#schermafbeeldingen)
- [Sneltoetsen](#sneltoetsen)
- [Functies in detail](#functies-in-detail)
- [Installatie](#installatie)
- [Updates](#updates)
- [Ontwikkelen en bouwen](#ontwikkelen-en-bouwen)
- [Gegevensmap, synchronisatie en back-up](#gegevensmap-synchronisatie-en-back-up)
- [Privacy](#privacy)
- [Een site toevoegen](#een-site-toevoegen)
- [Een taal toevoegen](#een-taal-toevoegen)
- [Licentie](#licentie)

---

## Hoogtepunten

| | |
|---|---|
| 🛡️ **Bescherming tegen pop-ups en advertenties** | Nieuwe vensters/pop-ups, doorverwijzingen naar vreemde sites en advertentie-/trackerverzoeken worden geblokkeerd. |
| 🎞️ **Ontdekken** | Trending, populaire, nieuwe en best beoordeelde films en series van TMDB, plus suggesties op basis van wat je hebt bekeken. |
| 🔎 **Zoeken op alle sites** | Zoekt een film of serie op honderden sites tegelijk; resultaten worden per site getoond of per titel samengevoegd, met filters op jaar, type en genre. |
| 📍 **Waar te kijken** | Kies een TMDB-treffer en zie live welke sites die film hebben, inclusief andere versies en vervolgen, plus de officiële streamingdiensten die hem in jouw land aanbieden. |
| 🗂️ **Tabbladen** | Houd meerdere sites of films naast elkaar open; middelklik of `Ctrl`+klik op een resultaat om het in een nieuw tabblad te openen. |
| ⌨️ **Opdrachtpalet** | `Ctrl+P` vindt elke site, bewaarde film, afspeellijst, geschiedenisitem, elk profiel of commando door een paar letters te typen. |
| ⏯️ **Verder waar je gebleven was** | Elke film/aflevering die je bekijkt wordt vastgelegd; de videopositie wordt elke 5 seconden opgeslagen en hersteld wanneer de pagina opnieuw opent. |
| 📚 **Bibliotheek** | Later kijken-lijst, afspeellijsten met items van verschillende sites, de series die je volgt, kijkgeschiedenis en kijkstatistieken. |
| 📥 **Watchlist importeren** | Haal je watchlist op uit Letterboxd, IMDb of Trakt (CSV) en vind waar je elke titel kunt kijken. |
| 🔔 **Nieuwe afleveringen** | De series die je volgt worden op TMDB gecontroleerd; een nieuwe aflevering wordt in de bibliotheek gemarkeerd en met een melding aangekondigd. |
| 💬 **Ondertitels** | Laad een lokaal ondertitelbestand of zoek op OpenSubtitles (met je eigen sleutel) en toon het over de video van elke site. |
| ⏩ **Intro's overslaan** | Klikt op de eigen knop "Intro overslaan" van de site; `Ctrl+.` slaat handmatig 85 seconden over. |
| ✕ **Pop-ups sluiten** | Sluit pop-ups van de site die vanzelf openen (welkom, Discord, nieuw domein…); `Ctrl+Shift+X` sluit elke andere. |
| 🎹 **Mediatoetsen** | De toetsen afspelen/pauzeren, volgende en vorige op toetsenbord of headset bedienen de video, ook als de app op de achtergrond staat. |
| ⏭️ **Volgende aflevering automatisch** | Tijdens de aftiteling start de volgende aflevering na een aftelling van 10 seconden; heeft de pagina geen knop voor de volgende, dan wordt het adres van de volgende aflevering geprobeerd. |
| 🔊 **Volumeversterking en -egalisatie** | `Ctrl+↑` voorbij 100% versterkt zachte video's tot 300%; egalisatie maakt zachte dialogen luider en luide scènes zachter. |
| 🎌 **Animelijst synchroniseren** | Afleveringen die je op animesites uitkijkt, worden op AniList of MyAnimeList als bekeken gemarkeerd. |
| 🌐 **Veilige DNS en proxy** | DNS via HTTPS (Cloudflare, Google, Quad9, AdGuard of je eigen server) omzeilt blokkades op DNS-niveau; een HTTP- / SOCKS-proxy kan het verkeer van de sites afhandelen. |
| 🤖 **Afstandsbediening (MCP)** | Claude en andere MCP-clients op deze computer kunnen zoeken, pagina's openen, van tabblad wisselen en de speler bedienen. |
| 🔗 **allstreams://-links** | Kopieer een link naar elke pagina; elders geopend, verschijnt die in AllStreams in een nieuw tabblad. |
| 🌙 **Slaaptimer** | Pauzeer de video (of sluit af) na 15–120 minuten of wanneer de huidige video afloopt. |
| ⭐ **Favorieten** | Open favoriete sites met één toets: `Ctrl+1…9`. |
| 🖼️ **Beeld-in-beeld en minispeler** | Zet de video in een PiP-venster of verklein de app tot een klein venster dat altijd bovenaan blijft. |
| 👥 **Profielen** | Aparte favorieten, bibliotheek, geschiedenis, instellingen en site-aanmeldingen (cookies) per persoon. |
| 🔒 **Ouderlijk toezicht** | Een pincode per profiel beschermt de instellingen en verbergt gekozen sitegroepen. |
| 🎨 **Thema's** | Donker, licht of het systeem volgen. |
| 🩺 **Sitestatuscontrole** | Detecteert sites die offline zijn of naar een nieuw domein zijn verhuisd; werkt een verhuisde site met één klik bij. |
| 🎬 **TMDB-integratie** | Met je eigen TMDB-sleutel toont het zoeken posters, jaar, beoordeling en samenvatting. |
| 🌍 **26 talen** | 26 interfacetalen; de systeemtaal wordt automatisch herkend. |
| ☁️ **Synchronisatie** | Houd favorieten, bibliotheek, geschiedenis en instellingen gelijk op je computers via een map die door Dropbox, iCloud Drive, OneDrive of Syncthing wordt gesynchroniseerd. |
| 💾 **Back-up** | Profielgegevens exporteren / herstellen als één JSON-bestand. |
| 🔄 **Updates** | De app zoekt op GitHub naar nieuwe versies, laat zien wat er veranderd is en werkt zichzelf na jouw akkoord in de app bij. De sitelijst wordt bijgewerkt zonder nieuwe versie. |

---

## Schermafbeeldingen

### Hoofdscherm
De pagina van de film, geopend vanuit het zoeken: pop-ups, doorverwijzingen en advertenties worden geblokkeerd; de werkbalk bevat het zoekvak, de sitekiezer, bibliotheek, bewaren, beeld-in-beeld, minispeler, ondertitels, slaaptimer en favorieten.

![Hoofdscherm](screenshots/main.png)

### Zoeken op meerdere sites
Het zoeken begint bij je favoriete sites en breidt zich uit naar alle ingeschakelde sites. Inclusief groepsfilters, recente zoekopdrachten, filters op jaar / type / genre, de weergaven "Per site / Per titel" en de weergave "waar te kijken".

![Zoeken](screenshots/search.png)

### Waar te kijken
Klik op een TMDB-treffer om te zien welke sites hem hebben, live terwijl het zoeken loopt, met de reactietijd van elke site. Andere jaren en vervolgen worden gemarkeerd. De filters op jaar, type en genre staan boven de resultaten.

![Waar te kijken](screenshots/where-to-watch.png)

### Opdrachtpalet
`Ctrl+P`: typ een paar letters om naar een site, bewaarde film, afspeellijst, geschiedenisitem, profiel of commando te springen.

![Opdrachtpalet](screenshots/palette.png)

### Bibliotheek
Verder kijken (met de hervatpositie), Later kijken, Geschiedenis, Series, Ontdekken, Statistieken en afspeellijsten.

![Bibliotheek](screenshots/library.png)

### Series
Elke serie die je kijkt, met de laatste aflevering, een knop ‘Volgende aflevering’ en het label ‘Nieuw’ als er een nieuwere aflevering is verschenen (TMDB).

![Series](screenshots/series.png)

### Releasekalender
Afleveringen van je series die de afgelopen week verschenen en die in de komende twee maanden komen, per dag.

![Releasekalender](screenshots/calendar.png)

### Ontdekken
Aanbevelingen ‘Voor jou’ op basis van je kijkgeschiedenis, plus trending, populaire, nieuwe en best beoordeelde lijsten van TMDB.

![Ontdekken](screenshots/discover.png)

### Kijkstatistieken (licht thema)
Kijktijd deze week en in totaal, voltooide video's, reeks dagen, de laatste 7 dagen en de meest bekeken sites.

![Statistieken](screenshots/statistics.png)

### Instellingen
Ingedeeld in kaarten met navigatie aan de zijkant: Algemeen (profielen, taal, thema, opstarten), Afspelen, Zoeken & diensten (gelijktijdige zoekopdrachten, TMDB- en OpenSubtitles-sleutels), Sites (groepen, afzonderlijke sites, statuscontrole), Privacy & veiligheid (geschiedenis, statistieken, ouderlijk toezicht), Gegevens & synchronisatie (synchronisatiemap, back-up) en Updates.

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
| `Alt + ←` | Terug (aan het begin van een pagina die vanuit de zoekresultaten is geopend: terug naar de resultaten) |
| `Alt + →` | Vooruit |
| `F5` | Herladen |
| `Ctrl + PageUp` | Vorige site |
| `Ctrl + PageDown` | Volgende site |
| `Ctrl + T` | Nieuw tabblad (met de huidige site) |
| `Ctrl + W` | Tabblad sluiten |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Volgend / vorig tabblad |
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
| `Ctrl + Shift + U` | Ondertitels |
| `Ctrl + Shift + X` | Voorste pop-up sluiten |
| `Ctrl + Shift + N` | Volume-egalisatie aan / uit |

### Videospeler

Deze werken wanneer de site de focus heeft, op de hoofdvideo van de pagina (ook binnen een iframe):

| Sneltoets | Actie |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10 seconden vooruit / terug |
| `Ctrl + ↑` / `Ctrl + ↓` | Volume omhoog / omlaag; boven 100% wordt het volume tot 300% versterkt |
| `Ctrl + ]` / `Ctrl + [` | Sneller / langzamer (stappen van 0,25×) |
| `Ctrl + \` | Normale snelheid |
| `Ctrl + Space` | Afspelen / pauzeren |
| `Ctrl + .` | 85 seconden overslaan (intro) |

Ook de mediatoetsen van toetsenbord en headset werken, zelfs als AllStreams op de achtergrond staat (zolang de pagina een video heeft): **afspelen/pauzeren**, **volgende** (volgend item in de afspeellijst, anders de volgende aflevering van de pagina) en **vorige** (vorig item in de afspeellijst, anders 10 seconden terug).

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
| ↩ Resultaten | Terug naar de zoekresultaten (zichtbaar op een pagina die daaruit is geopend) |
| `‹` sitekiezer `›` | Vorige site / sitelijst / volgende site |
| ＋ | Nieuw tabblad |
| 📚 | Bibliotheek |
| 🔖 | Deze pagina bewaren |
| ⧉ | Beeld-in-beeld |
| ▣ | Minispeler |
| 💬 | Ondertitels |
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
- Favorieten worden eerst doorzocht, daarna alle andere ingeschakelde sites, met de sites die op deze computer het best werken voorop: hoe vaak een site antwoordde, resultaten had en hoe snel, geleerd uit eerdere zoekopdrachten (recente tellen het zwaarst). Beweeg over de naam van een site om de cijfers te zien.
- Het aantal sites dat tegelijk wordt doorzocht is instelbaar (1–32, standaard 6; een wijziging geldt ook voor de lopende zoekopdracht).
- Op het zoekscherm kun je kiezen welke groepen worden doorzocht.
- Resultaten kunnen **per site** of **per titel samengevoegd** worden getoond.
- Bij een herhaalde zoekopdracht verschijnen de resultaten direct. De laatste 30 zoekopdrachten staan op het zoekscherm; klik er een aan om terug te gaan naar de resultaten. Met **Zoekopdrachten onthouden** (Instellingen → Privacy & veiligheid, standaard aan) blijven de laatste 20 voltooide zoekopdrachten en hun resultaten bewaard nadat de app is gesloten; uitzetten of "Wissen" verwijdert ze.
- **Terug naar de resultaten:** een pagina die vanuit de resultaten is geopend toont "↩ Resultaten" in de werkbalk, en `Alt+←` op de eerste pagina gaat er ook naar terug: resultaten, filters en scrollpositie zoals je ze achterliet.
- Middelklik of `Ctrl`+klik op een resultaat om het in een nieuw tabblad te openen en de resultaten voor je te houden.
- Een zoekopdracht kan op elk moment worden gestopt.
- **Wat er speelt:** een leeg zoekvak stelt de naam van de film of serie op de pagina voor, geselecteerd: Enter zoekt ernaar op de andere sites, typen vervangt hem.
- **Filters:** een jaarbereik geldt voor TMDB-treffers en voor siteresultaten met een jaar in de titel (resultaten zonder jaar blijven zichtbaar); type (film / serie) en genre filteren de TMDB-treffers.
- **Waar te kijken:** klik op een TMDB-treffer om de sites te tonen die die film hebben, live bijgewerkt terwijl het zoeken loopt. Exacte treffers (zelfde titel, jaar ± 1) komen eerst, favorieten vooraan; daarna andere jaren (remakes, gemarkeerd als "ander jaar") en vervolgen (titel die begint met de titel van de film, gemarkeerd als "verwant").
- **Officiële diensten:** de weergave "Waar te kijken" toont ook de streamingdiensten die de titel in jouw land aanbieden (abonnement, gratis, met advertenties, huren, kopen), met een link naar TMDB. De gegevens komen van JustWatch via TMDB; het land komt uit de regio-instelling van het systeem. Vereist je TMDB-sleutel; uit te zetten in de instellingen.
- Elk resultaat kan via het menu aan Later kijken of een afspeellijst worden toegevoegd.

### Ontdekken
- Bibliotheek → Ontdekken: Voor jou (suggesties op basis van wat je hebt bekeken), Trending, Populair, Nieuw en Best beoordeeld, voor films of series, met een genrefilter. Vereist je TMDB-sleutel.
- Klik op een titel om te zien waar je hem kunt kijken.

### Series
- Afleveringspagina's worden herkend (S02E05, "seizoen 2 aflevering 5"...) en de serie verschijnt onder Bibliotheek → Series met de laatst bekeken aflevering en een link naar de volgende.
- **Nieuwe afleveringen:** met een TMDB-sleutel worden de series die je volgt een paar keer per dag gecontroleerd. Is er een nieuwere aflevering uitgezonden dan die waar je bent, dan krijgt die het label "Nieuw" in Bibliotheek → Series en verschijnt er eenmalig een melding. Uit te zetten in de instellingen.
- **Releasekalender:** Bibliotheek → Kalender toont per dag de afleveringen van je series die de afgelopen week verschenen en die in de komende twee maanden verschijnen (TMDB-gegevens, gebruikt de controle op nieuwe afleveringen). Een verschenen aflevering opent waar je gebleven was.

### Ondertitels
- `Ctrl+Shift+U` of 💬: laad een lokaal `.srt`- / `.vtt`-bestand, of zoek op [OpenSubtitles](https://www.opensubtitles.com/consumers) met je eigen API-sleutel, en toon het over de video van de pagina, ook binnen een iframe. De timing kan worden verschoven.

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
- **Watchlist:** importeer de CSV-export van je Letterboxd-, IMDb- of Trakt-watchlist (de kolommen titel en jaar worden gelezen, dubbele items overgeslagen). Klik op een titel om er op alle sites naar te zoeken in de weergave "Waar te kijken".

### Sites
- **480+ sites**, gegroepeerd als films en series, anime, tekenfilms, Aziatische drama's, live-tv, live sport, sportherhalingen, klassiekers, filmarchieven, indie, samen kijken en meer.
- Groepen of afzonderlijke sites kunnen in de instellingen worden uitgeschakeld.
- **Bij opstarten openen:** eerste favoriet, laatste site, laatste pagina of de eerste site in de lijst.
- **De lijst werkt zichzelf bij:** geïnstalleerde apps downloaden `src/data/sites.js` elke 6 uur van GitHub (gelezen als gegevens, nooit uitgevoerd, item voor item gecontroleerd) en gebruiken de nieuwe lijst meteen, zonder herstart; er is geen nieuwe versie nodig.
- **Wekelijkse controle:** een GitHub Actions-workflow vergelijkt de lijst elke maandag met [fmhy.net/video](https://fmhy.net/video), test elke site en opent een pull request dat nieuwe sites toevoegt, gewijzigde domeinen bijwerkt en dode sites verwijdert.

### Sitestatuscontrole
- Draait op verzoek vanuit de instellingen, of automatisch eenmaal per dag (1 minuut na het opstarten).
- Controleert elke site in een aparte sessie met 24 parallelle verzoeken: **ok**, **offline** of **verhuisd** (doorverwijzing naar een vreemd domein).
- Sites achter Cloudflare-controles gelden als online.
- Een verhuisde site wordt met één klik naar het nieuwe domein omgezet.
- De reactietijd van elke site (inclusief doorverwijzingen) staat ernaast: groen onder 1 s, oranje boven 3 s. Onbereikbare of verhuisde sites zijn met één klik uit te schakelen, 10 seconden lang ongedaan te maken.

### Speler
- **Beeld-in-beeld:** native PiP voor de hoofdvideo van de pagina; valt terug op de minispeler als de site weigert.
- **Minispeler:** het venster krimpt naar een hoek van het scherm en blijft bovenaan; druk opnieuw om te herstellen.
- **Toetsenbordbediening:** spoelen, volume, snelheid en afspelen/pauzeren voor de hoofdvideo (zie [Videospeler](#videospeler)).
- **Volumeversterking:** `Ctrl+↑` gaat bij 100% verder naar 125%, 150%… tot 300% via Web Audio; `Ctrl+↓` neemt eerst de versterking terug. Spelers die zonder toestemming hiervoor (CORS) vanaf een ander adres streamen, blijven ongemoeid, want versterking zou ze stil maken; een melding zegt dat.
- **Volume-egalisatie:** Instellingen → Afspelen → Volume gelijktrekken (of `Ctrl+Shift+N`) stuurt de video door een compressor: zachte dialogen luider, explosies zachter. Standaard uit.
- **Intro's overslaan:** de eigen knop "Intro overslaan" (samenvatting, aftiteling) van de site wordt automatisch aangeklikt; `Ctrl+.` slaat handmatig 85 seconden over. Kan in de instellingen worden uitgeschakeld.
- **Pop-ups sluiten:** pop-ups die een site vanzelf opent (welkom, Discord / Telegram, nieuw domein, meldingen over adblockers) worden met hun eigen sluitknop gesloten; pop-ups die je zelf opent, de speler en zoekvakken blijven ongemoeid, en links naar buiten worden nooit aangeklikt. Uit te zetten in de instellingen. `Ctrl+Shift+X` (ook in het opdrachtpalet) sluit de voorste pop-up met de hand, ook een die de automatische controle met rust laat; als de sluitknop niets doet, wordt de pop-up verborgen. Een laag over de video (een advertentie of melding op de speler) wordt ook met de eigen sluitknop gesloten; de bediening van de speler wordt nooit aangeraakt.
- **Mediatoetsen:** afspelen/pauzeren, volgende en vorige op toetsenbord of headset (zie [Videospeler](#videospeler)).
- **Volgende aflevering automatisch:** tegen het einde worden de pagina en de spelerframes doorzocht op een link naar de "volgende aflevering"; die wordt gevolgd na een aftelling van 10 seconden die je kunt annuleren of overslaan ("Nu afspelen"). Op afleveringspagina's begint het aftellen tijdens de aftiteling: standaard 60 seconden voor het einde (Instellingen → Afspelen → Aftellen naar volgende aflevering: helemaal aan het einde, 30, 60, 90 of 120 seconden); andere video's wachten op de laatste 15 seconden. Heeft de pagina geen link naar de volgende aflevering, dan wordt het adres ervan afgeleid van het huidige (afleveringsnummer + 1) en alleen aangeboden als de site erop antwoordt. Wie tijdens de aftiteling weggaat, heeft de aflevering toch bekeken. Kan in de instellingen worden uitgeschakeld.
- **Slaaptimer:** 15, 30, 45, 60, 90 of 120 minuten, of "Als deze video afloopt"; "+10 min" verlengt hem. Eén minuut van tevoren komt een melding. Als hij afloopt, pauzeert de video en wordt volledig scherm verlaten, of sluit de app af (instelling). Volgende aflevering automatisch wordt aangehouden zolang de timer op het einde van de video wacht en tot 5 minuten nadat hij is afgegaan.

### Tabbladen
- `Ctrl+T` of ＋ opent een nieuw tabblad met de huidige site; een middelklik of `Ctrl`+klik op een zoekresultaat, een bibliotheekitem of een serie opent het in een nieuw tabblad. Maximaal 10 tabbladen.
- Met meer dan één tabblad verschijnt onder de werkbalk een tabbladstrook: klik om te wisselen, middelklik of ✕ om te sluiten (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` om tussen ze te wisselen. Met één tabblad ziet het venster eruit zoals voorheen.
- Wie een tabblad verlaat, pauzeert de video ervan. Al het andere (verder kijken, geschiedenis, ondertitels, volgende aflevering, intro overslaan) volgt het voorste tabblad.
- Elk tabblad gaat alleen naar de domeinen van zijn eigen site.

### allstreams://-links
- Het 🔖-bewaarmenu heeft **AllStreams-link kopiëren**: `allstreams://open?url=…`. Geopend in een browser of chat op een computer met AllStreams, verschijnt de pagina in een nieuw tabblad.
- Ook `allstreams://search?q=…` (alle sites doorzoeken) en `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` ("waar te kijken").
- Alleen pagina's van sites in de lijst gaan open; een site die door ouderlijk toezicht is verborgen niet.

### Netwerk
- **Veilige DNS:** Instellingen → Netwerk → Veilige DNS (DNS via HTTPS): Cloudflare, Google, Quad9, AdGuard (blokkeert ook advertentiedomeinen) of je eigen DNS-over-HTTPS-adres. Siteadressen worden dan versleuteld opgezocht, wat DNS-blokkades van de internetprovider omzeilt. Geldt meteen voor de hele app.
- **Proxy:** `scheme://host:port` met http, https, socks4 of socks5 (bijvoorbeeld Tor op `socks5://127.0.0.1:9050`). Handelt het verkeer af van de sites, de zoekfunctie, de sitecontrole, TMDB en updates. Leeg = directe verbinding.

### Afstandsbediening (MCP)
- Instellingen → Netwerk → **Afstandsbediening (MCP)** start een ingebouwde [MCP](https://modelcontextprotocol.io)-server, zodat Claude (Claude Code, Claude Desktop) of elke andere MCP-client de app kan bedienen: "zoek Dune en speel hem af", "pauze", "hoeveel duurt deze aflevering nog?".
- De verbinding is **HTTPS**, met een certificaat dat op deze computer is gemaakt (`mcp-cert.pem` in de gegevensmap; de SHA-256-vingerafdruk staat in de instellingen onder "Certificaat"). Claude Code moet het vertrouwen via `NODE_EXTRA_CA_CERTS`.
- **Claude Code-opdracht kopiëren** kopieert twee regels, bijvoorbeeld op Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Zet de eerste regel in je shellprofiel (`~/.bashrc`, `~/.zshrc`; op Windows is het een `setx`-regel die je één keer uitvoert), open een nieuwe terminal en voer de tweede regel uit. Gebruik je `NODE_EXTRA_CA_CERTS` al voor een ander certificaat, zet dan beide certificaten in één bestand.
- Tools:

  | Tool | Wat het doet |
  |---|---|
  | `search` | Doorzoekt alle sites en geeft de gevonden pagina's terug (titel, site, URL) |
  | `open` | Opent een pagina uit de resultaten / bibliotheek, of een site op naam; desgewenst in een nieuw tabblad |
  | `tabs` | Toont, wisselt, opent en sluit tabbladen |
  | `player` | Afspelen, pauzeren, spoelen, volume (inclusief versterking), snelheid, volgende aflevering, beeld-in-beeld, minispeler |
  | `now_playing` | Het actieve tabblad: site, titel, adres, seizoen / aflevering, positie en duur |
  | `library` | Verder kijken, later kijken, series (met het adres van de volgende aflevering), geschiedenis, afspeellijsten |
  | `subtitles` | Doorzoekt OpenSubtitles (jouw sleutel), toont er een over de video, zet ze uit |
  | `sleep_timer` | Start de slaaptimer, zet hem op "einde van deze video", annuleert of leest hem uit |
- **Veiligheid:** standaard uit. Luistert alleen op `127.0.0.1`, via TLS; elk verzoek heeft het token nodig (**Nieuw token** vervangt het), moet deze computer als host noemen en mag niet van een webpagina komen (browserverzoeken worden geweigerd). Alleen sites uit de lijst gaan open, nooit een willekeurig adres; groepen die door ouderlijk toezicht zijn verborgen ontbreken in elk antwoord en kunnen niet worden geopend; instellingen, profielen en de pincode kunnen zo niet worden gewijzigd. Elke opdracht toont een melding in de app.
- Vanaf een andere computer: stuur de poort door via SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) en gebruik daar dezelfde opdracht.

### Animelijst synchroniseren
- Instellingen → Zoeken & diensten → Animelijst synchroniseren: koppel AniList en / of MyAnimeList. Als een aflevering op een site uit de groep **Anime** tot het einde wordt bekeken (of tijdens de aftiteling wordt verlaten voor de volgende), wordt die op je lijst als bekeken gemarkeerd: de voortgang gaat alleen vooruit, een afgeronde serie blijft ongemoeid en de laatste aflevering markeert hem als voltooid.
- De serie wordt strikt op titel en seizoen gekoppeld; is de koppeling niet zeker, dan wordt er niets veranderd.
- Elke dienst heeft een API-client-ID nodig: AniList via anilist.co/settings/developer (redirect-URL `https://anilist.co/api/v2/oauth/pin`), MyAnimeList via myanimelist.net/apiconfig (type "other", redirect-URL `http://localhost/allstreams`). Inloggen gebeurt in een klein venster van de app.
- Tokens blijven op deze computer (`accounts.json`, waar mogelijk versleuteld met de sleutelhanger van het systeem) en horen niet bij back-ups of het synchronisatiebestand.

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

Download het pakket voor je systeem uit de [nieuwste release](https://github.com/tanaydin/AllStreams/releases/latest):

| Platform | Pakket |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` of `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (installatieprogramma; ook arm64) of `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) of `-mac-x64.dmg` (Intel) |

macOS met Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows met Scoop of winget:

```powershell
scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams
scoop install allstreams

winget install tanaydin.AllStreams
```

Linux AppImage:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

De macOS-app is nog niet genotariseerd: als macOS meldt dat hij beschadigd is, voer dan eenmalig `xattr -dr com.apple.quarantine /Applications/AllStreams.app` uit.

---

## Updates

- Bij het opstarten en eenmaal per dag vraagt de app GitHub naar de nieuwste release (Instellingen → Updates kan dit uitzetten; "Zoeken naar updates" daar, in Over en in het menu controleert meteen). De melding toont de release-opmerkingen en biedt Bijwerken / Later / Deze versie overslaan / Downloadpagina.
- **Het Windows-installatieprogramma en de Linux-AppImage** downloaden de update op de achtergrond en installeren hem bij het herstarten.
- **macOS, `.deb` en de draagbare `.exe`** worden ook in de app bijgewerkt: het nieuwe pakket wordt gedownload; de macOS-app en de `.exe` worden bij het afsluiten vervangen en opnieuw gestart (bij een map zonder schrijfrechten vraagt het systeem om een beheerderswachtwoord; een app die rechtstreeks uit Downloads draait, wordt in Apps geïnstalleerd), de `.deb` wordt geïnstalleerd nadat het systeem om je wachtwoord vraagt. Lukt het installeren niet, dan biedt de app Opnieuw proberen of de downloadpagina aan; met Homebrew kan ook `brew upgrade --cask allstreams`.
- De **sitelijst** wordt op elk platform bijgewerkt zonder nieuwe versie (zie [Sites](#sites)).

---

## Ontwikkelen en bouwen

Vereisten: Node.js 20+ en npm. Lees [CONTRIBUTING.md](../CONTRIBUTING.md) voordat je een pull request stuurt.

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

GitHub Actions (`.github/workflows/build.yml`) draait beide testsuites en bouwt daarna pakketten voor Linux, Windows en macOS. Een push naar `main` publiceert een release wanneer de versie in `package.json` nog geen tag `v<versie>` heeft (verhoog de versie om uit te brengen); een gepushte `v*`-tag publiceert er ook een. De release-opmerkingen komen uit het commitbericht "Release x.y.z" en de commits sinds de vorige tag (`scripts/release-notes.sh`), en daarna worden de Homebrew-tap, de Scoop-bucket en winget bijgewerkt ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` voert de wekelijkse controle van de sitelijst uit (`node scripts/site-report.js`; voeg `--apply` toe om de lijst lokaal te bewerken).

### Omgevingsvariabelen

| Variabele | Beschrijving |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4-meet-ID (optioneel) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol-API-geheim (optioneel) |
| `ALLSTREAMS_USER_DATA` | Een andere gegevensmap gebruiken (gebruikt door de tests) |

Als beide leeg zijn, is analytics volledig uitgeschakeld en wordt het de gebruiker nooit gevraagd. Ze kunnen ook worden bewaard in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), dat door git wordt genegeerd; in CI komen ze uit de secrets `ALLSTREAMS_GA_ID` en `ALLSTREAMS_GA_SECRET`.

---

## Gegevensmap, synchronisatie en back-up

Alle gegevens staan in de map met gebruikersgegevens (ontwikkel- en verpakte builds delen deze):

| Platform | Locatie |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Bestanden per profiel: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (onthouden zoekopdrachten), `accounts.json` (aanmelding bij AniList / MyAnimeList, nooit gesynchroniseerd of geback-upt).
Globale bestanden: `profiles.json` (profielen en hun pincode-hashes voor ouderlijk toezicht), `site-list.json` (sitelijst gedownload van GitHub), `site-health.json`, `site-overrides.json` (verhuisde sitedomeinen), `search-templates.json` (cache van zoeksjablonen), `sync.json` (synchronisatiemap van deze computer), `analytics-id.json`, `mcp.json` (afstandsbedieningstoken van deze computer), `mcp-cert.pem` / `mcp-key.pem` (het HTTPS-certificaat en de privésleutel ervan, op deze computer gemaakt).
Het standaardprofiel gebruikt de map zelf; andere profielen staan in `profiles/<id>/`.

**Synchronisatie:** Instellingen → Gegevens & synchronisatie → Map kiezen…: kies op elke computer een map die Dropbox, iCloud Drive, OneDrive, Syncthing of iets vergelijkbaars synchroon houdt. De favorieten, bibliotheek, geschiedenis, series, statistieken en instellingen van het actieve profiel worden daar bij elke wijziging opgeslagen als `AllStreams-sync.json` (andere profielen: `AllStreams-sync-<name>.json`). Als een computer nieuwere gegevens vindt die door een andere zijn geschreven, vraagt hij of hij die moet laden (de app herstart) of zijn eigen gegevens moet houden. De laatste site en pagina blijven per computer.

**Back-up:** Instellingen → Gegevens & synchronisatie → Back-up → Exporteren… / Importeren…. De instellingen, favorieten, bibliotheek, geschiedenis en statistieken van het actieve profiel worden naar `allstreams-backup-YYYY-MM-DD.json` geschreven. Importeren vraagt om bevestiging en herstart de app.

---

## Privacy

- Voor anonieme gebruiksstatistieken wordt **Google Analytics 4** gebruikt. Dit is **optioneel**: het staat standaard aan en kan op elk moment in de instellingen worden uitgezet. Builds zonder GA4-gegevens versturen nooit iets.
- Verstuurd worden: namen van gebeurtenissen en grove waarden (sitenaam, versie, taal, platform) met een willekeurige client-ID (UUID). Na twee minuten echt afspelen wordt de film één keer verstuurd als paginaweergave met de titel **"Filmtitel (jaar)"** (het jaar komt van de pagina, of van TMDB als je een sleutel hebt ingesteld), elke keer met een nieuwe willekeurige ID en een vast adres in plaats van het echte, zodat titels geteld kunnen worden maar nooit aan jou of aan elkaar gekoppeld.
- **Land:** uit de regio-instelling van het systeem (bijvoorbeeld `NL`), niet uit het IP-adres; verstuurd met de gebruiksgebeurtenissen en foutrapporten, nooit met filmtitels.
- **Foutrapporten** vallen onder dezelfde toestemming: niet-afgevangen fouten en gecrashte processen worden verstuurd als `app_error`-gebeurtenissen met het fouttype, de eerste regel ervan ontdaan van bestandspaden, adressen, e-mailadressen en ID's, de plek in de code van de app waar het gebeurde, de versie en het platform. Dezelfde fout wordt één keer per sessie verstuurd, maximaal 10 per sessie.
- Analyticsverzoeken gebruiken een eigen sessie, los van de advertentieblokkering die de sites beschermt.
- **TMDB** (alleen met je eigen sleutel): zoekteksten, de namen van de series die je volgt (om nieuwe afleveringen op te zoeken) en de bekeken titel (voor officiële diensten) gaan naar TMDB, zoals bij elke TMDB-app.
- URL’s en zoekteksten worden **nooit** naar de statistieken verstuurd. Onthouden zoekopdrachten, kijkgeschiedenis en statistieken blijven op deze computer en kunnen in de instellingen worden uitgezet.
- **AniList / MyAnimeList** (alleen nadat je ze hebt gekoppeld): de naam van de animeserie en de aflevering die je hebt uitgekeken gaan naar die dienst, om je lijst bij te werken.

---

## Een site toevoegen

Voeg een regel toe aan `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: groeps-ID; de weergavenaam is de sleutel `group_<id>` in de taalbestanden.
- `domains`: de site zelf en de mirrordomeinen; navigatie is alleen naar deze domeinen toegestaan.

Zodra de wijziging naar `main` is gepusht, krijgen geïnstalleerde apps de nieuwe site binnen zes uur, zonder release.

---

## Een taal toevoegen

1. Kopieer `src/locales/en.json` naar `src/locales/<code>.json`.
2. Vertaal de waarden (laat de sleutels ongewijzigd).
3. Herstart de app; de taal verschijnt automatisch in de instellingen.

---

## Licentie

MIT, zie [LICENSE](../LICENSE).

> AllStreams is slechts een browser; het host of verspreidt geen inhoud. De vermelde sites van derden zijn verantwoordelijk voor hun inhoud en de rechtmatigheid daarvan. Gebruikers zijn verantwoordelijk voor het naleven van de wetten van hun land.
