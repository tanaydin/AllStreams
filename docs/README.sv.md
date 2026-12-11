# AllStreams

**En skrivbordswebbläsare som samlar hundratals sajter för filmer, serier, anime och livestreaming i ett enda fönster och blockerar popup-fönster, omdirigeringar och annonser.**

Byggd på Electron; körs på Linux, Windows och macOS. Sajtlistan är sammanställd från [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Huvudskärm](screenshots/main.png)

---

## Innehåll

- [Höjdpunkter](#höjdpunkter)
- [Skärmbilder](#skärmbilder)
- [Kortkommandon](#kortkommandon)
- [Funktioner i detalj](#funktioner-i-detalj)
- [Installation](#installation)
- [Utveckling och bygge](#utveckling-och-bygge)
- [Datamapp och säkerhetskopia](#datamapp-och-säkerhetskopia)
- [Integritet](#integritet)
- [Projektstruktur](#projektstruktur)
- [Lägga till en sajt](#lägga-till-en-sajt)
- [Lägga till ett språk](#lägga-till-ett-språk)
- [Licens](#licens)

---

## Höjdpunkter

| | |
|---|---|
| 🛡️ **Skydd mot popup-fönster och annonser** | Nya fönster/popup-fönster, omdirigeringar till främmande sajter och annons-/spårningsförfrågningar blockeras. |
| 🔎 **Sök på alla sajter** | Söker efter en film eller serie på hundratals sajter samtidigt; resultaten visas per sajt eller sammanslagna per titel, med filter för år, typ och genre. |
| 📍 **Var kan jag se den** | Välj en TMDB-träff och se live vilka sajter som har filmen, inklusive andra versioner och uppföljare. |
| ⌨️ **Kommandopalett** | `Ctrl+P` hittar valfri sajt, sparad film, spellista, historikpost, profil eller kommando när du skriver några bokstäver. |
| ⏯️ **Fortsätt där du slutade** | Varje film/avsnitt du tittar på registreras, videopositionen sparas var 5:e sekund och återställs när sidan öppnas igen. |
| 📚 **Bibliotek** | Titta senare-lista, spellistor med objekt från olika sajter, tittarhistorik och tittarstatistik. |
| ⏭️ **Spela nästa avsnitt automatiskt** | Nära slutet av ett avsnitt startar nästa efter en nedräkning på 10 sekunder. |
| 🌙 **Insomningstimer** | Pausa videon (eller avsluta) efter 15–120 minuter eller när den aktuella videon slutar. |
| ⭐ **Favoriter** | Öppna favoritsajter med en enda tangent: `Ctrl+1…9`. |
| 🖼️ **Bild-i-bild och minispelare** | Lyft ut videon i ett PiP-fönster eller krymp appen till ett litet fönster som alltid ligger överst. |
| 👥 **Profiler** | Separata favoriter, bibliotek, historik, inställningar och sajtinloggningar (cookies) per person. |
| 🔒 **Föräldralås** | En PIN-kod per profil skyddar inställningarna och döljer valda sajtgrupper. |
| 🎨 **Teman** | Mörkt, ljust eller följ systemet. |
| 🩺 **Hälsokontroll av sajter** | Upptäcker sajter som ligger nere eller har flyttat till en ny domän; uppdaterar en flyttad sajt med ett klick. |
| 🎬 **TMDB-integration** | Med din egen TMDB-nyckel visar sökningen affischer, år, betyg och sammanfattning. |
| 🌍 **26 språk** | 26 gränssnittsspråk; systemspråket identifieras automatiskt. |
| 💾 **Säkerhetskopia** | Exportera / återställ profildata som en enda JSON-fil. |

---

## Skärmbilder

### Sökning på flera sajter
Sökningen börjar med dina favoritsajter och sprider sig till alla aktiverade sajter. Innehåller gruppfilter, senaste sökningar, filter för år / typ / genre, vyerna "Per sajt / Per titel" och vyn "var kan jag se den".

![Sök](screenshots/search.png)

### Var kan jag se den
Klicka på en TMDB-träff för att se vilka sajter som har den, live medan sökningen pågår. Andra år och uppföljare märks ut. Filtren för år, typ och genre finns ovanför resultaten; 🌙-märket i verktygsfältet visar en pågående insomningstimer.

![Var kan jag se den](screenshots/where-to-watch.png)

### Kommandopalett
`Ctrl+P`: skriv några bokstäver för att hoppa till en sajt, sparad film, spellista, historikpost, profil eller kommando.

![Kommandopalett](screenshots/palette.png)

### Bibliotek
Fortsätt titta, Titta senare, Historik, Statistik och spellistor.

![Bibliotek](screenshots/library.png)

### Tittarstatistik (ljust tema)
Tittartid den här veckan och totalt, färdiga videor, dagar i rad, de senaste 7 dagarna och de mest besökta sajterna.

![Statistik](screenshots/statistics.png)

### Inställningar
Profiler, föräldralås, språk, tema, startbeteende, samtidiga sökningar, insomningstimerns åtgärd, spela nästa avsnitt automatiskt, historik, annonsblockerare, sajtgrupper, TMDB-nyckel, statistik och säkerhetskopia.

![Inställningar](screenshots/settings.png)

### Föräldralås
En PIN-kod per profil; de valda grupperna döljs medan låset är på, och inställningarna kräver PIN-koden.

![Föräldralås](screenshots/parental-lock.png)

---

## Kortkommandon

Programmenyn är dold, men alla dess kortkommandon fungerar. På macOS används `Cmd` i stället för `Ctrl`.

### Navigering

| Kortkommando | Åtgärd |
|---|---|
| `Alt + ←` | Bakåt |
| `Alt + →` | Framåt |
| `F5` | Ladda om |
| `Ctrl + PageUp` | Föregående sajt |
| `Ctrl + PageDown` | Nästa sajt |
| `F11` | Helskärm |
| `F12` | Utvecklarverktyg (DevTools; dolda när föräldralåset är på) |

### Favoriter

| Kortkommando | Åtgärd |
|---|---|
| `Ctrl + D` | Lägg till / ta bort aktuell sajt från favoriter |
| `Ctrl + 1` … `Ctrl + 9` | Öppna favoritsajt 1–9 |

### Sökning, bibliotek och spelare

| Kortkommando | Åtgärd |
|---|---|
| `Ctrl + P` | Kommandopalett |
| `Ctrl + K` | Fokusera sökrutan |
| `Ctrl + L` | Visa/dölj bibliotekspanelen |
| `Ctrl + S` | Spara aktuell sida (titta senare / lägg till i spellista) |
| `Ctrl + Shift + ←` | Föregående objekt i spellistan |
| `Ctrl + Shift + →` | Nästa objekt i spellistan |
| `Ctrl + Shift + P` | Bild-i-bild |
| `Ctrl + Shift + M` | Minispelare |
| `Ctrl + Shift + S` | Insomningstimer |

### Videospelare

Dessa fungerar när sajten har fokus, på sidans huvudvideo (även inuti en iframe):

| Kortkommando | Åtgärd |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Spola framåt / bakåt 10 sekunder |
| `Ctrl + ↑` / `Ctrl + ↓` | Volym upp / ned |
| `Ctrl + ]` / `Ctrl + [` | Snabbare / långsammare (steg om 0,25×) |
| `Ctrl + \` | Normal hastighet |
| `Ctrl + Space` | Spela / pausa |

### Fönster

| Kortkommando | Åtgärd |
|---|---|
| `Ctrl + ,` | Inställningar |
| `F1` | Om |
| `Esc` | Stäng öppen panel / dialog / palett, lämna sökrutan eller vyn "var kan jag se den" |
| `Enter` | Bekräfta (när en spellista byter namn) |

### Verktygsfältets knappar

| Knapp | Åtgärd |
|---|---|
| `←` `→` `⟳` `⌂` | Bakåt, framåt, ladda om, sajtens startsida |
| 🔍 Sökruta | Sök på alla sajter (rullgardinspilen visar senaste sökningar) |
| `‹` sajtväljare `›` | Föregående sajt / sajtlista / nästa sajt |
| 📚 | Bibliotek |
| 🔖 | Spara den här sidan |
| ⧉ | Bild-i-bild |
| ▣ | Minispelare |
| 🌙 | Insomningstimer (visar återstående minuter medan den går) |
| ☆ / ★ | Lägg till / ta bort favorit |
| ⚙ | Inställningar |

---

## Funktioner i detalj

### Säkerhet och annonsblockering
- **Blockering av popup-fönster:** sajters förfrågningar om att öppna fönster nekas; alla fönster som inte tillhör appen förstörs så fort de dyker upp.
- **Skydd mot omdirigering:** huvudramen får bara navigera till sajtens egna domäner (och dess listade speglar); annonsomdirigeringar blockeras.
- **Anti-popup-skript:** injiceras i varje sida och iframe; inaktiverar `window.open`, `alert`, `confirm`, `prompt` och öppnar `target="_blank"`-länkar på plats.
- **Annons- och spårningsblockerare:** drivs av [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList m.fl.); kan stängas av i inställningarna.
- **Behörigheter:** endast helskärm och pekarlåsning tillåts; aviseringar, geolokalisering, kamera m.m. nekas.

### Sökning på flera sajter
- Favoriter söks först, sedan alla andra aktiverade sajter i tur och ordning.
- Antalet sajter som söks samtidigt är justerbart (1–12, standard 6).
- Vilka grupper som ska sökas kan väljas på sökskärmen.
- Resultaten kan visas **per sajt** eller **sammanslagna per titel**.
- Sökningar hålls i minnet under sessionen; en upprepad sökning visar resultaten direkt. De senaste 30 sökningarna listas (skrivs aldrig till disk).
- En sökning kan stoppas när som helst.
- **Filter:** ett årsintervall gäller TMDB-träffar och sajtresultat vars titel innehåller ett år (resultat utan år förblir synliga); typ (film / serie) och genre filtrerar TMDB-träffarna.
- **Var kan jag se den:** klicka på en TMDB-träff för att lista sajterna som har filmen, uppdaterat live medan sökningen pågår. Exakta träffar (samma titel, år ± 1) kommer först, favoriter före; sedan andra år (nyinspelningar, märkta "annat år") och uppföljare (titel som börjar med filmens titel, märkta "relaterad").
- Varje resultat kan läggas till i Titta senare eller en spellista via dess meny.

### Fortsätt titta och historik
- Film-/avsnittssidor (inte en sajts start- eller söksidor) registreras med titel och omslagsbild (`og:image`).
- Sidans huvudvideo (längre än en minut, även inuti en iframe) hittas och dess position sparas var 5:e sekund.
- När sidan öppnas igen och den sparade positionen är över 30 sekunder spolar videon dit och ett meddelande "Fortsätter från …" visas.
- Historiken kan stängas av i inställningarna och rensas per objekt eller helt.

### Tittarstatistik
- Bibliotek → Statistik: tittartid den här veckan och totalt, färdiga videor, dagar i rad, ett stapeldiagram över de senaste 7 dagarna och de mest besökta sajterna.
- Räknas bara medan videon spelas och historiken är på; lagras bara på den här datorn (`stats.json`, ingår i säkerhetskopior) och kan rensas.

### Kommandopalett
- `Ctrl+P` öppnar en sökruta över allt: kommandon, sajter (favoriter först), spellistor, titta senare, senaste historik och profiler.
- Ungefärlig matchning ("vmt" hittar Vumeto), accenter ignoreras; första raden erbjuder alltid "Sök på alla sajter efter …".
- `↑` `↓` för att flytta, `Enter` för att köra, `Esc` för att stänga.

### Bibliotek och spellistor
- **Fortsätt titta:** ofärdiga objekt.
- **Titta senare:** sparade objekt.
- **Historik:** varje besökt innehållssida.
- **Spellistor:** objekt från valfri sajt; skapa, byt namn, ta bort, ändra ordning med dra och släpp. Vid uppspelning från en spellista hoppar du till föregående/nästa objekt med kortkommandon.

### Sajter
- **450+ sajter** grupperade som filmer och serier, anime, tecknat, asiatiska dramer, live-tv, livesport, sportrepriser, klassiker, filmarkiv, indie, tittarfester med mera.
- Grupper eller enskilda sajter kan inaktiveras i inställningarna.
- **Öppna vid start:** första favoriten, senaste sajten, senaste sidan eller första sajten i listan.

### Hälsokontroll av sajter
- Körs på begäran från inställningarna, eller automatiskt en gång om dagen (1 minut efter start).
- Kontrollerar varje sajt i en separat session med 12 parallella förfrågningar: **ok**, **nere** eller **flyttad** (omdirigerar till en främmande domän).
- Sajter bakom Cloudflare-kontroller räknas som uppe.
- En flyttad sajt byts till sin nya domän med ett klick.

### Spelare
- **Bild-i-bild:** inbyggd PiP för sidans huvudvideo; faller tillbaka på minispelaren när sajten vägrar.
- **Minispelare:** fönstret krymper till ett hörn av skärmen och ligger överst; tryck igen för att återställa.
- **Tangentbordskontroller:** spolning, volym, hastighet och spela/pausa för huvudvideon (se [Videospelare](#videospelare)).
- **Spela nästa avsnitt automatiskt:** 15 sekunder före slutet söks sidan och dess spelarramar igenom efter en länk till "nästa avsnitt"; den följs efter en nedräkning på 10 sekunder som kan avbrytas eller hoppas över ("Spela nu"). Kan stängas av i inställningarna.
- **Insomningstimer:** 15, 30, 45, 60, 90 eller 120 minuter, eller "När den här videon slutar"; "+10 min" förlänger den. En avisering kommer en minut innan. När den löper ut pausas videon och helskärmsläget lämnas, eller så avslutas appen (inställning). Automatisk uppspelning av nästa avsnitt hålls tillbaka medan timern väntar på att videon ska ta slut och i 5 minuter efter att den har löst ut.

### Profiler
- Varje profil har egna favoriter, bibliotek, historik, inställningar och en **separat webbläsarsession** (cookies, sajtinloggningar).
- Skapa, byt namn på och ta bort profiler i inställningarna; byte av profil startar om appen.
- Med fler än en profil visas den aktiva profilens namn i fönstertiteln.

### Föräldralås
- Inställningar → Föräldralås: ange en PIN-kod på 4–8 siffror för den aktuella profilen. Endast en saltad scrypt-hash lagras.
- När låset är på: inställningarna (och därmed även borttagning av profiler och återställning av säkerhetskopior) kräver PIN-koden, valda sajtgrupper döljs överallt (lista, meny, sökning, palett) och DevTools är avstängt.
- Valfritt: kräv PIN-koden när den här profilen öppnas (för en förälders profil).
- Efter 5 felaktiga försök väntar PIN-dialogen i 30 sekunder. "Lås nu" låser igen efter upplåsning.

### Teman
- Inställningar → Tema: system, mörkt eller ljust. Gäller alla fönster samtidigt; "system" följer operativsystemets inställning live.

### TMDB
- Ange din egen [TMDB](https://www.themoviedb.org/settings/api)-API-nyckel (v3-nyckel eller v4-lästoken) i inställningarna för att se affisch, år, betyg, genrer och sammanfattning för upp till 12 filmer/serier vid varje sökning. Lämna fältet tomt för att stänga av TMDB.
- TMDB-träffar aktiverar genrefiltret och vyn "var kan jag se den"; genrenamnen visas på appens språk.

### Språk
Arabiska, tjeckiska, tyska, grekiska, engelska, spanska, persiska, franska, hindi, ungerska, indonesiska, italienska, japanska, koreanska, nederländska, polska, portugisiska, rumänska, ryska, svenska, thailändska, turkiska, ukrainska, vietnamesiska, förenklad kinesiska och traditionell kinesiska. Språkbyte kräver ingen omstart.

---

## Installation

Använd något av de byggda paketen (skapas i `dist/` av `npm run dist`):

| Plattform | Paket |
|---|---|
| Linux | `AllStreams-<version>.AppImage` eller `.deb` |
| Windows | NSIS-installationsprogram eller portabel `.exe` |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Utveckling och bygge

Krav: Node.js 20+ och npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Utdata hamnar i `dist/`; appikonen är `build/icon.png`.

### Tester

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

På Linux utan skärm kör du end-to-end-testet med `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) kör båda testsviterna och bygger sedan paket för Linux, Windows och macOS; en `v*`-tagg publicerar dem som en release.

### Miljövariabler

| Variabel | Beskrivning |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (valfritt) |
| `ALLSTREAMS_GA_SECRET` | API-hemlighet för GA4 Measurement Protocol (valfritt) |
| `ALLSTREAMS_USER_DATA` | Använd en annan datamapp (används av testerna) |

Om båda är tomma är statistiken helt avstängd och användaren tillfrågas aldrig. De kan också sparas i `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), som git ignorerar; i CI kommer de från hemligheterna `GA_MEASUREMENT_ID` och `GA_API_SECRET`.

---

## Datamapp och säkerhetskopia

All data finns i användardatamappen (utvecklings- och paketerade byggen delar den):

| Plattform | Plats |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Filer per profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Globala filer: `profiles.json` (profiler och deras PIN-hashar för föräldralåset), `site-health.json`, `site-overrides.json` (flyttade sajtdomäner), `search-templates.json` (cache för sökmallar), `analytics-id.json`.
Standardprofilen använder själva mappen; andra profiler finns i `profiles/<id>/`.

**Säkerhetskopia:** Inställningar → Säkerhetskopia → Exportera… / Importera…. Den aktiva profilens inställningar, favoriter, bibliotek, historik och statistik skrivs till `allstreams-backup-YYYY-MM-DD.json`. Import kräver bekräftelse och startar om appen.

---

## Integritet

- **Google Analytics 4** används för anonym användningsstatistik. Det är **valfritt**: det är påslaget som standard och kan när som helst stängas av i inställningarna. Byggen utan GA4-uppgifter skickar aldrig något.
- Det som skickas: händelsenamn och grova värden (sajtnamn, version, språk, plattform) med ett slumpmässigt klient-ID (UUID). Efter två minuters verklig uppspelning skickas filmen en gång som en sidvisning med titeln **"Filmtitel (år)"** (året hämtas från sidan, eller från TMDB om du har angett en nyckel), med ett nytt slumpmässigt ID varje gång och en fast adress i stället för den verkliga, så att titlar kan räknas men aldrig kopplas till dig eller till varandra.
- Statistikförfrågningarna använder en egen session, skild från annonsblockeraren som skyddar sajterna.
- URL:er och söktext skickas **aldrig**. Sökhistoriken skrivs aldrig till disk; tittarhistorik och statistik stannar på den här datorn och kan stängas av i inställningarna.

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

## Lägga till en sajt

Lägg till en rad i `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: grupp-id; dess visningsnamn är nyckeln `group_<id>` i språkfilerna.
- `domains`: själva sajten och dess speglingsdomäner; navigering tillåts endast till dessa.

---

## Lägga till ett språk

1. Kopiera `src/locales/en.json` till `src/locales/<code>.json`.
2. Översätt värdena (låt nycklarna vara oförändrade).
3. Starta om appen; språket listas automatiskt i inställningarna.

---

## Licens

MIT

> AllStreams är bara en webbläsare; den varken lagrar eller distribuerar något innehåll. De listade tredjepartssajterna ansvarar för sitt innehåll och dess laglighet. Användarna ansvarar för att följa lagarna i sitt land.
