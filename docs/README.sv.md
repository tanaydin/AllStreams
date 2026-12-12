# AllStreams

**En skrivbordswebbläsare som samlar hundratals sajter för filmer, serier, anime och livestreaming i ett enda fönster och blockerar popup-fönster, omdirigeringar och annonser.**

Byggd på Electron; körs på Linux, Windows och macOS. Sajtlistan är sammanställd från [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Huvudskärm](screenshots/where-to-watch.png)

---

## Innehåll

- [Höjdpunkter](#höjdpunkter)
- [Skärmbilder](#skärmbilder)
- [Kortkommandon](#kortkommandon)
- [Funktioner i detalj](#funktioner-i-detalj)
- [Installation](#installation)
- [Uppdateringar](#uppdateringar)
- [Utveckling och bygge](#utveckling-och-bygge)
- [Datamapp, synkronisering och säkerhetskopia](#datamapp-synkronisering-och-säkerhetskopia)
- [Integritet](#integritet)
- [Lägga till en sajt](#lägga-till-en-sajt)
- [Lägga till ett språk](#lägga-till-ett-språk)
- [Licens](#licens)

---

## Höjdpunkter

| | |
|---|---|
| 🛡️ **Skydd mot popup-fönster och annonser** | Nya fönster/popup-fönster, omdirigeringar till främmande sajter och annons-/spårningsförfrågningar blockeras. |
| 🎞️ **Upptäck** | Trendande, populära, nya och högst betygsatta filmer och serier från TMDB, plus förslag utifrån det du har tittat på. |
| 🔎 **Sök på alla sajter** | Söker efter en film eller serie på hundratals sajter samtidigt; resultaten visas per sajt eller sammanslagna per titel, med filter för år, typ och genre. |
| 📍 **Var kan jag se den** | Välj en TMDB-träff och se live vilka sajter som har filmen, inklusive andra versioner och uppföljare, plus de officiella streamingtjänsterna som har den i ditt land. |
| 🗂️ **Flikar** | Ha flera sajter eller filmer öppna sida vid sida; mittenklicka eller `Ctrl`+klicka på ett resultat för att öppna det i en ny flik. |
| ⌨️ **Kommandopalett** | `Ctrl+P` hittar valfri sajt, sparad film, spellista, historikpost, profil eller kommando när du skriver några bokstäver. |
| ⏯️ **Fortsätt där du slutade** | Varje film/avsnitt du tittar på registreras, videopositionen sparas var 5:e sekund och återställs när sidan öppnas igen. |
| 📚 **Bibliotek** | Titta senare-lista, spellistor med objekt från olika sajter, serierna du följer, tittarhistorik och tittarstatistik. |
| 📥 **Importera watchlist** | Hämta din watchlist från Letterboxd, IMDb eller Trakt (CSV) och hitta var du kan se varje titel. |
| 🔔 **Nya avsnitt** | Serierna du följer kontrolleras på TMDB; ett nytt avsnitt märks i biblioteket och meddelas med en avisering. |
| 💬 **Undertexter** | Läs in en lokal undertextfil eller sök på OpenSubtitles (med din egen nyckel) och visa den över videon på vilken sajt som helst. |
| ⏩ **Hoppa över intron** | Klickar på sajtens egen "Hoppa över intro"-knapp; `Ctrl+.` hoppar 85 sekunder för hand. |
| ✕ **Stäng popupfönster** | Stänger webbplatsens popupfönster som öppnas av sig själva (välkommen, Discord, ny domän…); `Ctrl+Shift+X` stänger alla andra. |
| 🎹 **Medieknappar** | Knapparna spela/pausa, nästa och föregående på tangentbordet eller headsetet styr videon, även när appen är i bakgrunden. |
| ⏭️ **Spela nästa avsnitt automatiskt** | Under eftertexterna startar nästa avsnitt efter en nedräkning på 10 sekunder; saknar sidan en nästa-knapp provas nästa avsnitts adress. |
| 🔊 **Volymförstärkning och utjämning** | `Ctrl+↑` förbi 100 % förstärker tysta videor upp till 300 %; utjämning gör tyst dialog högre och högljudda scener mjukare. |
| 🎌 **Synkning av animelista** | Avsnitt som du tittat klart på på animesajter markeras som sedda på AniList eller MyAnimeList. |
| 🌐 **Säker DNS och proxy** | DNS över HTTPS (Cloudflare, Google, Quad9, AdGuard eller din egen) tar sig förbi blockering på DNS-nivå; en HTTP- / SOCKS-proxy kan bära sajternas trafik. |
| 🤖 **Fjärrstyrning (MCP)** | Claude och andra MCP-klienter på den här datorn kan söka, öppna sidor, byta flik och styra spelaren. |
| 🔗 **allstreams://-länkar** | Kopiera en länk till valfri sida; öppnad någon annanstans visas den i AllStreams i en ny flik. |
| 🌙 **Insomningstimer** | Pausa videon (eller avsluta) efter 15–120 minuter eller när den aktuella videon slutar. |
| ⭐ **Favoriter** | Öppna favoritsajter med en enda tangent: `Ctrl+1…9`. |
| 🖼️ **Bild-i-bild och minispelare** | Lyft ut videon i ett PiP-fönster eller krymp appen till ett litet fönster som alltid ligger överst. |
| 👥 **Profiler** | Separata favoriter, bibliotek, historik, inställningar och sajtinloggningar (cookies) per person. |
| 🔒 **Föräldralås** | En PIN-kod per profil skyddar inställningarna och döljer valda sajtgrupper. |
| 🎨 **Teman** | Mörkt, ljust eller följ systemet. |
| 🩺 **Hälsokontroll av sajter** | Upptäcker sajter som ligger nere eller har flyttat till en ny domän; uppdaterar en flyttad sajt med ett klick. |
| 🎬 **TMDB-integration** | Med din egen TMDB-nyckel visar sökningen affischer, år, betyg och sammanfattning. |
| 🌍 **26 språk** | 26 gränssnittsspråk; systemspråket identifieras automatiskt. |
| ☁️ **Synkronisering** | Håll favoriter, bibliotek, historik och inställningar likadana på dina datorer via en mapp som synkroniseras av Dropbox, iCloud Drive, OneDrive eller Syncthing. |
| 💾 **Säkerhetskopia** | Exportera / återställ profildata som en enda JSON-fil. |
| 🔄 **Uppdateringar** | Appen söker efter nya versioner på GitHub, visar vad som ändrats och uppdaterar sig i appen när du godkänner. Sajtlistan uppdateras utan ny version. |

---

## Skärmbilder

### Huvudfönster
Filmens sida öppnad från sökningen: popup-fönster, omdirigeringar och annonser blockeras; verktygsfältet rymmer sökrutan, sajtväljaren, biblioteket, spara, bild-i-bild, minispelaren, undertexter, insomningstimern och favoriter.

![Huvudfönster](screenshots/main.png)

### Sökning på flera sajter
Sökningen börjar med dina favoritsajter och sprider sig till alla aktiverade sajter. Innehåller gruppfilter, senaste sökningar, filter för år / typ / genre, vyerna "Per sajt / Per titel" och vyn "var kan jag se den".

![Sök](screenshots/search.png)

### Var kan jag se den
Klicka på en TMDB-träff för att se vilka sajter som har den, live medan sökningen pågår, med varje sajts svarstid. Andra år och uppföljare märks ut. Filtren för år, typ och genre finns ovanför resultaten.

![Var kan jag se den](screenshots/where-to-watch.png)

### Kommandopalett
`Ctrl+P`: skriv några bokstäver för att hoppa till en sajt, sparad film, spellista, historikpost, profil eller kommando.

![Kommandopalett](screenshots/palette.png)

### Bibliotek
Fortsätt titta (med återupptagningspositionen), Titta senare, Historik, Serier, Upptäck, Statistik och spellistor.

![Bibliotek](screenshots/library.png)

### Serier
Varje serie du tittar på, med senaste avsnittet, knappen ”Nästa avsnitt” och etiketten ”Ny” när ett nyare avsnitt har kommit (TMDB).

![Serier](screenshots/series.png)

### Premiärkalender
Avsnitt av dina serier som kom senaste veckan och de som kommer de närmaste två månaderna, dag för dag.

![Premiärkalender](screenshots/calendar.png)

### Upptäck
Rekommendationer ”För dig” utifrån din tittarhistorik, plus listor med trendande, populära, nya och högst betygsatta från TMDB.

![Upptäck](screenshots/discover.png)

### Tittarstatistik (ljust tema)
Tittartid den här veckan och totalt, färdiga videor, dagar i rad, de senaste 7 dagarna och de mest besökta sajterna.

![Statistik](screenshots/statistics.png)

### Inställningar
Indelade i kort med navigering vid sidan: Allmänt (profiler, språk, tema, start), Uppspelning, Sök och tjänster (samtidiga sökningar, nycklar för TMDB och OpenSubtitles), Webbplatser (grupper, enskilda sajter, hälsokontroll), Integritet och säkerhet (historik, statistik, föräldralås), Data och synkronisering (synkroniseringsmapp, säkerhetskopia) och Uppdateringar.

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
| `Alt + ←` | Bakåt (i början av en sida som öppnats från sökresultaten: tillbaka till resultaten) |
| `Alt + →` | Framåt |
| `F5` | Ladda om |
| `Ctrl + PageUp` | Föregående sajt |
| `Ctrl + PageDown` | Nästa sajt |
| `Ctrl + T` | Ny flik (med den aktuella sajten) |
| `Ctrl + W` | Stäng fliken |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Nästa / föregående flik |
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
| `Ctrl + Shift + U` | Undertexter |
| `Ctrl + Shift + X` | Stäng det främsta popupfönstret |
| `Ctrl + Shift + N` | Volymutjämning på / av |

### Videospelare

Dessa fungerar när sajten har fokus, på sidans huvudvideo (även inuti en iframe):

| Kortkommando | Åtgärd |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Spola framåt / bakåt 10 sekunder |
| `Ctrl + ↑` / `Ctrl + ↓` | Volym upp / ned; över 100 % förstärks volymen upp till 300 % |
| `Ctrl + ]` / `Ctrl + [` | Snabbare / långsammare (steg om 0,25×) |
| `Ctrl + \` | Normal hastighet |
| `Ctrl + Space` | Spela / pausa |
| `Ctrl + .` | Hoppa 85 sekunder (intro) |

Även tangentbordets och headsetets medieknappar fungerar, också när AllStreams är i bakgrunden (så länge sidan har en video): **spela/pausa**, **nästa** (nästa objekt i spellistan, annars sidans nästa avsnitt) och **föregående** (föregående objekt i spellistan, annars 10 sekunder bakåt).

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
| ↩ Resultat | Tillbaka till sökresultaten (visas på en sida som öppnats från dem) |
| `‹` sajtväljare `›` | Föregående sajt / sajtlista / nästa sajt |
| ＋ | Ny flik |
| 📚 | Bibliotek |
| 🔖 | Spara den här sidan |
| ⧉ | Bild-i-bild |
| ▣ | Minispelare |
| 💬 | Undertexter |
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
- Favoriter söks först, sedan alla andra aktiverade sajter, de som fungerar bäst på den här datorn först: hur ofta en sajt svarade, hade resultat och hur snabbt, inlärt från tidigare sökningar (de senaste väger tyngst). Håll muspekaren över en sajts namn för att se dess siffror.
- Antalet sajter som söks samtidigt är justerbart (1–32, standard 6; en ändring gäller även den pågående sökningen).
- Vilka grupper som ska sökas kan väljas på sökskärmen.
- Resultaten kan visas **per sajt** eller **sammanslagna per titel**.
- En upprepad sökning visar resultaten direkt. De senaste 30 sökningarna listas på sökskärmen; klicka på en för att gå tillbaka till dess resultat. Med **Kom ihåg sökningar** (Inställningar → Integritet och säkerhet, på som standard) sparas de senaste 20 avslutade sökningarna och deras resultat även efter att appen stängts; att stänga av det eller "Rensa" tar bort dem.
- **Tillbaka till resultaten:** en sida som öppnats från resultaten visar "↩ Resultat" i verktygsfältet, och `Alt+←` på dess första sida går också tillbaka dit: resultat, filter och rullningsläge som du lämnade dem.
- Mittenklicka eller `Ctrl`+klicka på ett resultat för att öppna det i en ny flik och ha kvar resultaten framför dig.
- En sökning kan stoppas när som helst.
- **Det som spelas:** en tom sökruta föreslår namnet på filmen eller serien som är öppen på sidan, markerat: Enter söker efter den på de andra sajterna, att skriva ersätter det.
- **Filter:** ett årsintervall gäller TMDB-träffar och sajtresultat vars titel innehåller ett år (resultat utan år förblir synliga); typ (film / serie) och genre filtrerar TMDB-träffarna.
- **Var kan jag se den:** klicka på en TMDB-träff för att lista sajterna som har filmen, uppdaterat live medan sökningen pågår. Exakta träffar (samma titel, år ± 1) kommer först, favoriter före; sedan andra år (nyinspelningar, märkta "annat år") och uppföljare (titel som börjar med filmens titel, märkta "relaterad").
- **Officiella tjänster:** vyn "Var kan jag se den" listar också streamingtjänsterna som har titeln i ditt land (prenumeration, gratis, med reklam, hyra, köpa), med en länk till TMDB. Datan kommer från JustWatch via TMDB; landet hämtas från systemets regioninställning. Kräver din TMDB-nyckel; kan stängas av i inställningarna.
- Varje resultat kan läggas till i Titta senare eller en spellista via dess meny.

### Upptäck
- Bibliotek → Upptäck: För dig (förslag utifrån det du har tittat på), Trendar, Populärt, Nytt och Högst betyg, för filmer eller serier, med genrefilter. Kräver din TMDB-nyckel.
- Klicka på en titel för att se var du kan titta på den.

### Serier
- Avsnittssidor känns igen (S02E05, "säsong 2 avsnitt 5"...) och serien listas under Bibliotek → Serier med det senast sedda avsnittet och en länk till nästa.
- **Nya avsnitt:** med en TMDB-nyckel kontrolleras serierna du följer några gånger om dagen. När ett nyare avsnitt än det du har kommit till har sänts märks det "Nytt" under Bibliotek → Serier och en avisering visas en gång. Kan stängas av i inställningarna.
- **Premiärkalender:** Bibliotek → Kalender visar dag för dag avsnitten av serierna du följer som kommit senaste veckan och de som kommer de närmaste två månaderna (data från TMDB, använder kontrollen av nya avsnitt). Ett utkommet avsnitt öppnas där du slutade.

### Undertexter
- `Ctrl+Shift+U` eller 💬: läs in en lokal `.srt`- / `.vtt`-fil, eller sök på [OpenSubtitles](https://www.opensubtitles.com/consumers) med din egen API-nyckel, och visa den över sidans video, även inuti en iframe. Tidsinställningen kan förskjutas.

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
- **Watchlist:** importera CSV-exporten av din watchlist från Letterboxd, IMDb eller Trakt (kolumnerna för titel och år läses, dubbletter hoppas över). Klicka på en titel för att söka efter den på alla sajter i vyn "Var kan jag se den".

### Sajter
- **480+ sajter** grupperade som filmer och serier, anime, tecknat, asiatiska dramer, live-tv, livesport, sportrepriser, klassiker, filmarkiv, indie, tittarfester med mera.
- Grupper eller enskilda sajter kan inaktiveras i inställningarna.
- **Öppna vid start:** första favoriten, senaste sajten, senaste sidan eller första sajten i listan.
- **Listan uppdaterar sig själv:** installerade appar laddar ner `src/data/sites.js` från GitHub var 6:e timme (läses som data, körs aldrig, kontrolleras post för post) och använder den nya listan direkt, utan omstart; ingen ny version behövs.
- **Veckokontroll:** ett GitHub Actions-arbetsflöde jämför listan med [fmhy.net/video](https://fmhy.net/video) varje måndag, testar varje sajt och öppnar en pull request som lägger till nya sajter, flyttar ändrade domäner och tar bort döda.

### Hälsokontroll av sajter
- Körs på begäran från inställningarna, eller automatiskt en gång om dagen (1 minut efter start).
- Kontrollerar varje sajt i en separat session med 24 parallella förfrågningar: **ok**, **nere** eller **flyttad** (omdirigerar till en främmande domän).
- Sajter bakom Cloudflare-kontroller räknas som uppe.
- En flyttad sajt byts till sin nya domän med ett klick.
- Varje webbplats svarstid (omdirigeringar inräknade) visas bredvid: grön under 1 s, orange över 3 s. Webbplatser som inte svarar eller har flyttat kan stängas av med ett klick, och det kan ångras i 10 sekunder.

### Spelare
- **Bild-i-bild:** inbyggd PiP för sidans huvudvideo; faller tillbaka på minispelaren när sajten vägrar.
- **Minispelare:** fönstret krymper till ett hörn av skärmen och ligger överst; tryck igen för att återställa.
- **Tangentbordskontroller:** spolning, volym, hastighet och spela/pausa för huvudvideon (se [Videospelare](#videospelare)).
- **Volymförstärkning:** vid 100 % fortsätter `Ctrl+↑` till 125 %, 150 %… upp till 300 % via Web Audio; `Ctrl+↓` tar bort förstärkningen först. Spelare som strömmar från en annan adress utan tillåtelse för detta (CORS) lämnas orörda, eftersom förstärkningen skulle tysta dem; ett meddelande säger det.
- **Volymutjämning:** Inställningar → Uppspelning → Jämna ut volymen (eller `Ctrl+Shift+N`) skickar videon genom en kompressor: tyst dialog högre, explosioner mjukare. Av som standard.
- **Hoppa över intron:** sajtens egen "Hoppa över intro"-knapp (sammanfattning, eftertexter) klickas automatiskt; `Ctrl+.` hoppar 85 sekunder för hand. Kan stängas av i inställningarna.
- **Stäng popupfönster:** popupfönster som en webbplats öppnar av sig själv (välkommen, Discord / Telegram, ny domän, meddelanden om annonsblockerare) stängs med sin egen stängknapp; fönster du öppnar själv, spelaren och sökrutor lämnas orörda, och länkar som leder bort klickas aldrig. Kan stängas av i inställningarna. `Ctrl+Shift+X` (även i kommandopaletten) stänger det främsta popupfönstret för hand, även ett som den automatiska kontrollen lämnar orört; om dess stängknapp inte gör något döljs det. Ett lager ovanpå videon (en annons eller ett meddelande över spelaren) stängs också med sin egen stängknapp; spelarens egna kontroller rörs aldrig.
- **Medieknappar:** spela/pausa, nästa och föregående på tangentbordet eller headsetet (se [Videospelare](#videospelare)).
- **Spela nästa avsnitt automatiskt:** nära slutet söks sidan och dess spelarramar igenom efter en länk till "nästa avsnitt"; den följs efter en nedräkning på 10 sekunder som kan avbrytas eller hoppas över ("Spela nu"). På avsnittssidor startar nedräkningen under eftertexterna: 60 sekunder före slutet som standard (Inställningar → Uppspelning → Nedräkning till nästa avsnitt: allra sist, 30, 60, 90 eller 120 sekunder); andra videor väntar till de sista 15 sekunderna. Saknar sidan en länk till nästa avsnitt gissas dess adress utifrån den aktuella (avsnittsnummer + 1) och erbjuds bara om sajten svarar på den. Lämnar du under eftertexterna räknas avsnittet ändå som sett. Kan stängas av i inställningarna.
- **Insomningstimer:** 15, 30, 45, 60, 90 eller 120 minuter, eller "När den här videon slutar"; "+10 min" förlänger den. En avisering kommer en minut innan. När den löper ut pausas videon och helskärmsläget lämnas, eller så avslutas appen (inställning). Automatisk uppspelning av nästa avsnitt hålls tillbaka medan timern väntar på att videon ska ta slut och i 5 minuter efter att den har löst ut.

### Flikar
- `Ctrl+T` eller ＋ öppnar en ny flik med den aktuella sajten; ett mittenklick eller `Ctrl`+klick på ett sökresultat, ett biblioteksobjekt eller en serie öppnar det i en ny flik. Upp till 10 flikar.
- Med mer än en flik visas en flikrad under verktygsfältet: klicka för att byta, mittenklicka eller ✕ för att stänga (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` för att gå mellan dem. Med en enda flik ser fönstret ut som förut.
- När du lämnar en flik pausas dess video. Allt annat (fortsätt titta, historik, undertexter, nästa avsnitt, hoppa över intro) följer fliken längst fram.
- Varje flik går bara till sin egen sajts domäner.

### allstreams://-länkar
- Spara-menyn 🔖 har **Kopiera AllStreams-länk**: `allstreams://open?url=…`. Öppnad i en webbläsare eller chatt på en dator med AllStreams visas sidan i en ny flik.
- Även `allstreams://search?q=…` (sök på alla sajter) och `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` ("var kan jag se").
- Endast sidor från sajter i listan öppnas; en sajt som döljs av föräldralåset gör det inte.

### Nätverk
- **Säker DNS:** Inställningar → Nätverk → Säker DNS (DNS över HTTPS): Cloudflare, Google, Quad9, AdGuard (blockerar även annonsdomäner) eller din egen DNS-over-HTTPS-adress. Sajtadresser slås då upp krypterat, vilket tar sig förbi internetleverantörens DNS-blockering. Gäller hela appen på en gång.
- **Proxy:** `scheme://host:port` med http, https, socks4 eller socks5 (till exempel Tor på `socks5://127.0.0.1:9050`). Bär trafiken för sajterna, sökningen, sajtkontrollen, TMDB och uppdateringarna. Tomt = direkt anslutning.

### Fjärrstyrning (MCP)
- Inställningar → Nätverk → **Fjärrstyrning (MCP)** startar en inbyggd [MCP](https://modelcontextprotocol.io)-server, så att Claude (Claude Code, Claude Desktop) eller någon annan MCP-klient kan styra appen: "hitta Dune och spela den", "pausa", "hur mycket är kvar av det här avsnittet?".
- Anslutningen är **HTTPS**, med ett certifikat som skapats på den här datorn (`mcp-cert.pem` i datamappen; dess SHA-256-fingeravtryck visas i inställningarna under "Certifikat"). Claude Code måste lita på det via `NODE_EXTRA_CA_CERTS`.
- **Kopiera Claude Code-kommando** kopierar två rader, till exempel på Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Lägg den första raden i din skalprofil (`~/.bashrc`, `~/.zshrc`; på Windows är det en `setx`-rad som körs en gång), öppna en ny terminal och kör den andra raden. Om du redan använder `NODE_EXTRA_CA_CERTS` för ett annat certifikat, lägg båda certifikaten i en fil.
- Verktyg:

  | Verktyg | Vad det gör |
  |---|---|
  | `search` | Söker på alla sajter och returnerar de hittade sidorna (titel, sajt, URL) |
  | `open` | Öppnar en sida från resultaten / biblioteket, eller en sajt efter namn; vid behov i en ny flik |
  | `tabs` | Listar, byter, öppnar och stänger flikar |
  | `player` | Spela, pausa, spola, volym (förstärkning inräknad), hastighet, nästa avsnitt, bild-i-bild, minispelare |
  | `now_playing` | Den aktiva fliken: sajt, titel, adress, säsong / avsnitt, position och längd |
  | `library` | Fortsätt titta, titta senare, serier (med nästa avsnitts adress), historik, spellistor |
  | `subtitles` | Söker på OpenSubtitles (din nyckel), visar en undertext över videon, stänger av dem |
  | `sleep_timer` | Startar sovtimern, ställer in "när den här videon slutar", avbryter eller läser av den |
- **Säkerhet:** av som standard. Den lyssnar bara på `127.0.0.1`, över TLS; varje begäran behöver token (**Ny token** ersätter den), måste ange den här datorn som värd och får inte komma från en webbsida (begäranden från webbläsare avvisas). Bara sajter i listan öppnas, aldrig en godtycklig adress; grupper som döljs av föräldralåset utelämnas ur alla svar och kan inte öppnas; inställningar, profiler och PIN-koden kan inte ändras på det här sättet. Varje kommando visar ett meddelande i appen.
- Från en annan dator: vidarebefordra porten över SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) och använd samma kommando där.

### Synkning av animelista
- Inställningar → Sök och tjänster → Synkning av animelista: anslut AniList och / eller MyAnimeList. När ett avsnitt på en sajt i gruppen **Anime** ses till slutet (eller lämnas under eftertexterna för nästa) markeras det som sett på din lista: framstegen går bara framåt, en avslutad serie lämnas orörd och det sista avsnittet markerar den som klar.
- Serien matchas strikt på titel och säsong; är matchningen inte säker ändras ingenting.
- Varje tjänst behöver ett API-klient-ID: AniList på anilist.co/settings/developer (omdirigerings-URL `https://anilist.co/api/v2/oauth/pin`), MyAnimeList på myanimelist.net/apiconfig (typ "other", omdirigerings-URL `http://localhost/allstreams`). Inloggningen sker i ett litet fönster i appen.
- Token stannar på den här datorn (`accounts.json`, krypterad med systemets nyckelring där det finns) och ingår inte i säkerhetskopior eller synkfilen.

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

Ladda ner paketet för ditt system från [senaste versionen](https://github.com/tanaydin/AllStreams/releases/latest):

| Plattform | Paket |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` eller `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (installationsprogram; även arm64) eller `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) eller `-mac-x64.dmg` (Intel) |

macOS med Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows med Scoop eller winget:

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

macOS-appen är ännu inte notariserad: om macOS säger att den är skadad, kör `xattr -dr com.apple.quarantine /Applications/AllStreams.app` en gång.

---

## Uppdateringar

- Vid start och en gång om dagen frågar appen GitHub efter den senaste versionen (Inställningar → Uppdateringar kan stänga av detta; "Sök efter uppdateringar" där, i Om och i menyn söker direkt). Dialogen visar versionsinformationen och erbjuder Uppdatera / Senare / Hoppa över den här versionen / Nedladdningssida.
- **Windows-installationsprogrammet och Linux-AppImage** laddar ner uppdateringen i bakgrunden och installerar den vid omstart.
- **macOS, `.deb` och den portabla `.exe`-filen** uppdateras också i appen: det nya paketet laddas ned; macOS-appen och `.exe`-filen byts ut när appen avslutas och startas igen (för en mapp utan skrivrätt frågar systemet efter ett administratörslösenord; en app som körs direkt från Hämtade filer installeras i Program), `.deb` installeras efter att systemet frågat efter ditt lösenord. Om en uppdatering inte kan installeras erbjuder appen Försök igen eller nedladdningssidan; med Homebrew kan du också köra `brew upgrade --cask allstreams`.
- **Sajtlistan** uppdateras på alla plattformar utan en ny version (se [Sajter](#sajter)).

---

## Utveckling och bygge

Krav: Node.js 20+ och npm. Läs [CONTRIBUTING.md](../CONTRIBUTING.md) innan du skickar en pull request.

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

GitHub Actions (`.github/workflows/build.yml`) kör båda testsviterna och bygger sedan paket för Linux, Windows och macOS. En push till `main` publicerar en release när versionen i `package.json` ännu saknar taggen `v<version>` (höj versionen för att släppa); en pushad `v*`-tagg publicerar också en. Versionsinformationen hämtas från commit-meddelandet "Release x.y.z" och commitarna sedan föregående tagg (`scripts/release-notes.sh`), och Homebrew-tappen, Scoop-bucketen och winget uppdateras efteråt ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` kör veckokontrollen av sajtlistan (`node scripts/site-report.js`; lägg till `--apply` för att redigera listan lokalt).

### Miljövariabler

| Variabel | Beskrivning |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (valfritt) |
| `ALLSTREAMS_GA_SECRET` | API-hemlighet för GA4 Measurement Protocol (valfritt) |
| `ALLSTREAMS_USER_DATA` | Använd en annan datamapp (används av testerna) |

Om båda är tomma är statistiken helt avstängd och användaren tillfrågas aldrig. De kan också sparas i `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), som git ignorerar; i CI kommer de från hemligheterna `ALLSTREAMS_GA_ID` och `ALLSTREAMS_GA_SECRET`.

---

## Datamapp, synkronisering och säkerhetskopia

All data finns i användardatamappen (utvecklings- och paketerade byggen delar den):

| Plattform | Plats |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Filer per profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (sparade sökningar), `accounts.json` (inloggning på AniList / MyAnimeList, synkas eller säkerhetskopieras aldrig).
Globala filer: `profiles.json` (profiler och deras PIN-hashar för föräldralåset), `site-list.json` (sajtlistan nedladdad från GitHub), `site-health.json`, `site-overrides.json` (flyttade sajtdomäner), `search-templates.json` (cache för sökmallar), `sync.json` (den här datorns synkroniseringsmapp), `analytics-id.json`, `mcp.json` (den här datorns token för fjärrstyrning), `mcp-cert.pem` / `mcp-key.pem` (dess HTTPS-certifikat och privata nyckel, skapade på den här datorn).
Standardprofilen använder själva mappen; andra profiler finns i `profiles/<id>/`.

**Synkronisering:** Inställningar → Data och synkronisering → Välj mapp…: välj på varje dator en mapp som Dropbox, iCloud Drive, OneDrive, Syncthing eller liknande håller synkroniserad. Den aktiva profilens favoriter, bibliotek, historik, serier, statistik och inställningar skrivs dit som `AllStreams-sync.json` (andra profiler: `AllStreams-sync-<name>.json`) när de ändras. När en dator hittar nyare data som en annan har skrivit frågar den om den ska läsa in den (appen startas om) eller behålla sin egen. Senaste sajt och sida förblir per dator.

**Säkerhetskopia:** Inställningar → Data och synkronisering → Säkerhetskopia → Exportera… / Importera…. Den aktiva profilens inställningar, favoriter, bibliotek, historik och statistik skrivs till `allstreams-backup-YYYY-MM-DD.json`. Import kräver bekräftelse och startar om appen.

---

## Integritet

- **Google Analytics 4** används för anonym användningsstatistik. Det är **valfritt**: det är påslaget som standard och kan när som helst stängas av i inställningarna. Byggen utan GA4-uppgifter skickar aldrig något.
- Det som skickas: händelsenamn och grova värden (sajtnamn, version, språk, plattform) med ett slumpmässigt klient-ID (UUID). Efter två minuters verklig uppspelning skickas filmen en gång som en sidvisning med titeln **"Filmtitel (år)"** (året hämtas från sidan, eller från TMDB om du har angett en nyckel), med ett nytt slumpmässigt ID varje gång och en fast adress i stället för den verkliga, så att titlar kan räknas men aldrig kopplas till dig eller till varandra.
- **Land:** hämtas från systemets regioninställning (till exempel `SE`), inte från IP-adressen; skickas med användningshändelserna och felrapporterna, aldrig med filmtitlar.
- **Felrapporter** omfattas av samma samtycke: ohanterade fel och processer som kraschat skickas som `app_error`-händelser med feltypen, dess första rad rensad från filsökvägar, adresser, e-postadresser och id:n, var i appens kod det hände, versionen och plattformen. Samma fel skickas en gång per körning, högst 10 per körning.
- Statistikförfrågningarna använder en egen session, skild från annonsblockeraren som skyddar sajterna.
- **TMDB** (bara med din egen nyckel): söktext, namnen på serierna du följer (för att hitta nya avsnitt) och titeln som visas (för officiella tjänster) går till TMDB, som med vilken TMDB-app som helst.
- URL:er och söktext skickas **aldrig** till statistiken. Sparade sökningar, tittarhistorik och statistik stannar på den här datorn och kan stängas av i inställningarna.
- **AniList / MyAnimeList** (bara efter att du anslutit dem): namnet på animeserien och avsnittet du tittat klart på skickas till den tjänsten för att uppdatera din lista.

---

## Lägga till en sajt

Lägg till en rad i `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: grupp-id; dess visningsnamn är nyckeln `group_<id>` i språkfilerna.
- `domains`: själva sajten och dess speglingsdomäner; navigering tillåts endast till dessa.

När ändringen har pushats till `main` får installerade appar den nya sajten inom sex timmar, utan en ny release.

---

## Lägga till ett språk

1. Kopiera `src/locales/en.json` till `src/locales/<code>.json`.
2. Översätt värdena (låt nycklarna vara oförändrade).
3. Starta om appen; språket listas automatiskt i inställningarna.

---

## Licens

MIT, se [LICENSE](../LICENSE).

> AllStreams är bara en webbläsare; den varken lagrar eller distribuerar något innehåll. De listade tredjepartssajterna ansvarar för sitt innehåll och dess laglighet. Användarna ansvarar för att följa lagarna i sitt land.
