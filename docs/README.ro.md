# AllStreams

**Un browser desktop care adună sute de site-uri de filme, seriale, anime și transmisiuni live într-o singură fereastră și blochează ferestrele pop-up, redirecționările și reclamele.**

Construit pe Electron; rulează pe Linux, Windows și macOS. Lista de site-uri este compilată din [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Ecranul principal](screenshots/main.png)

---

## Cuprins

- [Puncte forte](#puncte-forte)
- [Capturi de ecran](#capturi-de-ecran)
- [Comenzi rapide de la tastatură](#comenzi-rapide-de-la-tastatură)
- [Funcții în detaliu](#funcții-în-detaliu)
- [Instalare](#instalare)
- [Dezvoltare și compilare](#dezvoltare-și-compilare)
- [Folderul de date și copia de rezervă](#folderul-de-date-și-copia-de-rezervă)
- [Confidențialitate](#confidențialitate)
- [Structura proiectului](#structura-proiectului)
- [Adăugarea unui site](#adăugarea-unui-site)
- [Adăugarea unei limbi](#adăugarea-unei-limbi)
- [Licență](#licență)

---

## Puncte forte

| | |
|---|---|
| 🛡️ **Protecție împotriva pop-up-urilor și reclamelor** | Ferestrele noi/pop-up-urile, redirecționările către site-uri străine și cererile de reclame/trackere sunt blocate. |
| 🔎 **Căutare pe toate site-urile** | Caută un film sau un serial pe sute de site-uri deodată; rezultatele sunt afișate pe site sau grupate după titlu, cu filtre de an, tip și gen. |
| 📍 **Unde se poate viziona** | Alege o potrivire TMDB și vezi în timp real ce site-uri au filmul, inclusiv alte versiuni și continuări. |
| ⌨️ **Paletă de comenzi** | `Ctrl+P` găsește orice site, film salvat, playlist, intrare din istoric, profil sau comandă tastând câteva litere. |
| ⏯️ **Continuă de unde ai rămas** | Fiecare film/episod vizionat este înregistrat, poziția video este salvată la fiecare 5 secunde și restaurată când pagina se redeschide. |
| 📚 **Bibliotecă** | Lista De vizionat mai târziu, playlisturi cu elemente de pe site-uri diferite istoricul vizionărilor și statisticile de vizionare. |
| ⏭️ **Episodul următor automat** | Aproape de finalul unui episod, următorul pornește după o numărătoare inversă de 10 secunde. |
| 🌙 **Temporizator de oprire** | Pune videoclipul pe pauză (sau închide aplicația) după 15–120 de minute sau când se termină videoclipul curent. |
| ⭐ **Favorite** | Deschide site-urile favorite cu o singură tastă: `Ctrl+1…9`. |
| 🖼️ **Imagine în imagine și mini player** | Mută videoclipul într-o fereastră PiP sau micșorează aplicația într-o fereastră mică, mereu deasupra. |
| 👥 **Profiluri** | Favorite, bibliotecă, istoric, setări și autentificări pe site-uri (cookie-uri) separate pentru fiecare persoană. |
| 🔒 **Control parental** | Un PIN pentru fiecare profil protejează setările și ascunde grupurile de site-uri alese. |
| 🎨 **Teme** | Întunecată, luminoasă sau după sistem. |
| 🩺 **Verificarea stării site-urilor** | Detectează site-urile căzute sau mutate pe un domeniu nou; actualizează un site mutat cu un singur clic. |
| 🎬 **Integrare TMDB** | Cu propria cheie TMDB, căutarea afișează postere, anul, nota și rezumatul. |
| 🌍 **26 de limbi** | 26 de limbi pentru interfață; limba sistemului este detectată automat. |
| 💾 **Copie de rezervă** | Exportă / restaurează datele profilului într-un singur fișier JSON. |

---

## Capturi de ecran

### Căutare pe mai multe site-uri
Căutarea începe cu site-urile favorite și se extinde la toate site-urile activate. Include filtre de grup, căutări recente, filtre de an / tip / gen, vizualizările „După site / După titlu” și vizualizarea „unde se poate viziona”.

![Căutare](screenshots/search.png)

### Unde se poate viziona
Dă clic pe o potrivire TMDB pentru a vedea ce site-uri o au, în timp real, în timp ce căutarea rulează. Alți ani și continuările sunt etichetate. Filtrele de an, tip și gen stau deasupra rezultatelor; insigna 🌙 din bara de instrumente arată un temporizator de oprire activ.

![Unde se poate viziona](screenshots/where-to-watch.png)

### Paletă de comenzi
`Ctrl+P`: tastează câteva litere pentru a sări la un site, film salvat, playlist, intrare din istoric, profil sau comandă.

![Paletă de comenzi](screenshots/palette.png)

### Bibliotecă
Continuă vizionarea, De vizionat mai târziu, Istoric, Statistici și playlisturi.

![Bibliotecă](screenshots/library.png)

### Statistici de vizionare (tema luminoasă)
Timpul de vizionare din această săptămână și total, videoclipuri terminate, zile consecutive, ultimele 7 zile și cele mai vizionate site-uri.

![Statistici](screenshots/statistics.png)

### Setări
Profiluri, control parental, limbă, temă, comportament la pornire, căutări simultane, acțiunea temporizatorului de oprire, episodul următor automat, istoric, blocare reclame, grupuri de site-uri, cheie TMDB, analiză și copie de rezervă.

![Setări](screenshots/settings.png)

### Control parental
Un PIN pentru fiecare profil; grupurile alese sunt ascunse cât timp blocarea este activă, iar setările cer PIN-ul.

![Control parental](screenshots/parental-lock.png)

---

## Comenzi rapide de la tastatură

Meniul aplicației este ascuns, dar toate comenzile sale rapide funcționează. Pe macOS folosește `Cmd` în loc de `Ctrl`.

### Navigare

| Comandă rapidă | Acțiune |
|---|---|
| `Alt + ←` | Înapoi |
| `Alt + →` | Înainte |
| `F5` | Reîncarcă |
| `Ctrl + PageUp` | Site-ul anterior |
| `Ctrl + PageDown` | Site-ul următor |
| `F11` | Ecran complet |
| `F12` | Instrumente pentru dezvoltatori (DevTools; ascunse cât timp controlul parental este activ) |

### Favorite

| Comandă rapidă | Acțiune |
|---|---|
| `Ctrl + D` | Adaugă / elimină site-ul curent din favorite |
| `Ctrl + 1` … `Ctrl + 9` | Deschide site-ul favorit 1–9 |

### Căutare, bibliotecă și player

| Comandă rapidă | Acțiune |
|---|---|
| `Ctrl + P` | Paletă de comenzi |
| `Ctrl + K` | Focalizează caseta de căutare |
| `Ctrl + L` | Afișează/ascunde panoul bibliotecii |
| `Ctrl + S` | Salvează pagina curentă (de vizionat mai târziu / adaugă în playlist) |
| `Ctrl + Shift + ←` | Elementul anterior din playlist |
| `Ctrl + Shift + →` | Elementul următor din playlist |
| `Ctrl + Shift + P` | Imagine în imagine |
| `Ctrl + Shift + M` | Mini player |
| `Ctrl + Shift + S` | Temporizator de oprire |

### Player video

Acestea funcționează cât timp site-ul are focusul, pe videoclipul principal al paginii (chiar și într-un iframe):

| Comandă rapidă | Acțiune |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Derulează înainte / înapoi 10 secunde |
| `Ctrl + ↑` / `Ctrl + ↓` | Volum mai tare / mai încet |
| `Ctrl + ]` / `Ctrl + [` | Mai rapid / mai lent (pași de 0,25×) |
| `Ctrl + \` | Viteză normală |
| `Ctrl + Space` | Redare / pauză |

### Ferestre

| Comandă rapidă | Acțiune |
|---|---|
| `Ctrl + ,` | Setări |
| `F1` | Despre |
| `Esc` | Închide panoul / dialogul / paleta deschisă, părăsește caseta de căutare sau vizualizarea „unde se poate viziona” |
| `Enter` | Confirmă (la redenumirea unui playlist) |

### Butoanele barei de instrumente

| Buton | Acțiune |
|---|---|
| `←` `→` `⟳` `⌂` | Înapoi, înainte, reîncarcă, pagina principală a site-ului |
| 🔍 Caseta de căutare | Caută pe toate site-urile (săgeata derulantă afișează căutările recente) |
| `‹` selector de site `›` | Site-ul anterior / lista de site-uri / site-ul următor |
| 📚 | Bibliotecă |
| 🔖 | Salvează această pagină |
| ⧉ | Imagine în imagine |
| ▣ | Mini player |
| 🌙 | Temporizator de oprire (afișează minutele rămase cât timp rulează) |
| ☆ / ★ | Adaugă / elimină favorit |
| ⚙ | Setări |

---

## Funcții în detaliu

### Securitate și blocarea reclamelor
- **Blocarea pop-up-urilor:** cererile site-urilor de a deschide ferestre sunt refuzate; orice fereastră care nu aparține aplicației este distrusă imediat ce apare.
- **Protecție împotriva redirecționărilor:** cadrul principal poate naviga doar către domeniile proprii ale site-ului (și oglinzile listate); redirecționările publicitare sunt blocate.
- **Script anti-pop-up:** injectat în fiecare pagină și iframe; dezactivează `window.open`, `alert`, `confirm`, `prompt` și deschide linkurile `target="_blank"` pe loc.
- **Blocare reclame și trackere:** bazată pe [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList etc.); poate fi dezactivată din setări.
- **Permisiuni:** sunt permise doar ecranul complet și blocarea cursorului; notificările, geolocalizarea, camera etc. sunt refuzate.

### Căutare pe mai multe site-uri
- Favoritele sunt căutate primele, apoi toate celelalte site-uri activate, în ordine.
- Numărul de site-uri căutate simultan este reglabil (1–12, implicit 6).
- Grupurile de căutat pot fi alese din ecranul de căutare.
- Rezultatele pot fi afișate **după site** sau **grupate după titlu**.
- Căutările sunt păstrate în memorie pe durata sesiunii; repetarea uneia afișează rezultatele instantaneu. Sunt listate ultimele 30 de căutări (niciodată scrise pe disc).
- O căutare poate fi oprită oricând.
- **Filtre:** intervalul de ani se aplică potrivirilor TMDB și rezultatelor de pe site-uri al căror titlu conține un an (rezultatele fără an rămân vizibile); tipul (film / serial) și genul filtrează potrivirile TMDB.
- **Unde se poate viziona:** dă clic pe o potrivire TMDB pentru a lista site-urile care au acel film, actualizate în timp real în timp ce căutarea rulează. Potrivirile exacte (același titlu, anul ± 1) vin primele, cu favoritele înainte; apoi alți ani (refaceri, etichetate „alt an”) și continuările (titlul începe cu titlul filmului, etichetate „înrudit”).
- Orice rezultat poate fi adăugat din meniul său la De vizionat mai târziu sau într-un playlist.

### Continuă vizionarea și istoricul
- Paginile de filme/episoade (nu paginile principale sau de căutare ale unui site) sunt înregistrate cu titlul și imaginea de copertă (`og:image`).
- Videoclipul principal al paginii (mai lung de un minut, chiar și într-un iframe) este detectat, iar poziția lui este salvată la fiecare 5 secunde.
- Când pagina se redeschide și poziția salvată depășește 30 de secunde, videoclipul sare acolo și apare notificarea „Se reia de la …”.
- Istoricul poate fi dezactivat din setări și șters pe elemente sau complet.

### Statistici de vizionare
- Bibliotecă → Statistici: timpul de vizionare din această săptămână și total, videoclipuri terminate, zile consecutive, un grafic cu bare al ultimelor 7 zile și cele mai vizionate site-uri.
- Se contorizează doar cât timp videoclipul rulează și istoricul este activ; datele sunt stocate doar pe acest computer (`stats.json`, inclus în copiile de rezervă) și pot fi șterse.

### Paletă de comenzi
- `Ctrl+P` deschide o casetă de căutare peste tot: comenzi, site-uri (favoritele primele), playlisturi, De vizionat mai târziu, istoricul recent și profiluri.
- Potrivire aproximativă („vmt” găsește Vumeto), diacriticele sunt ignorate; prima linie oferă mereu „Caută pe toate site-urile …”.
- `↑` `↓` pentru deplasare, `Enter` pentru executare, `Esc` pentru închidere.

### Bibliotecă și playlisturi
- **Continuă vizionarea:** elemente neterminate.
- **De vizionat mai târziu:** elemente salvate.
- **Istoric:** fiecare pagină de conținut vizitată.
- **Playlisturi:** elemente de pe orice site; creează, redenumește, șterge, reordonează prin glisare și plasare. În timpul redării dintr-un playlist, treci la elementul anterior/următor cu comenzi rapide.

### Site-uri
- **Peste 450 de site-uri** grupate în filme și seriale, anime, desene animate, drame asiatice, TV live, sport live, reluări sportive, clasice, arhive de filme, indie, vizionări în grup și altele.
- Grupurile sau site-urile individuale pot fi dezactivate din setări.
- **La pornire deschide:** primul favorit, ultimul site, ultima pagină sau primul site din listă.

### Verificarea stării site-urilor
- Rulează la cerere din setări sau automat o dată pe zi (la 1 minut după pornire).
- Verifică fiecare site într-o sesiune separată, cu 12 cereri paralele: **ok**, **căzut** sau **mutat** (redirecționează către un domeniu străin).
- Site-urile aflate în spatele verificărilor Cloudflare sunt considerate funcționale.
- Un site mutat este trecut pe noul domeniu cu un singur clic.

### Player
- **Imagine în imagine:** PiP nativ pentru videoclipul principal al paginii; revine la mini player când site-ul refuză.
- **Mini player:** fereastra se micșorează într-un colț al ecranului și rămâne deasupra; apasă din nou pentru a o restaura.
- **Controale de la tastatură:** derulare, volum, viteză și redare/pauză pentru videoclipul principal (vezi [Player video](#player-video)).
- **Episodul următor automat:** cu 15 secunde înainte de final, pagina și cadrele playerului sunt căutate pentru un link „episodul următor”; acesta este urmat după o numărătoare inversă de 10 secunde, care poate fi anulată sau sărită („Redă acum”). Poate fi dezactivat din setări.
- **Temporizator de oprire:** 15, 30, 45, 60, 90 sau 120 de minute, sau „Când se termină acest video”; „+10 min” îl prelungește. O notificare apare cu un minut înainte. La final, videoclipul se pune pe pauză și se iese din ecranul complet, sau aplicația se închide (setare). Episodul următor automat este suspendat cât timp temporizatorul așteaptă finalul videoclipului și timp de 5 minute după declanșare.

### Profiluri
- Fiecare profil are propriile favorite, bibliotecă, istoric, setări și o **sesiune de browser separată** (cookie-uri, autentificări pe site-uri).
- Creează, redenumește și șterge profiluri din setări; schimbarea profilului repornește aplicația.
- Cu mai multe profiluri, numele profilului activ apare în titlul ferestrei.

### Control parental
- Setări → Control parental: setează un PIN de 4–8 cifre pentru profilul curent. Se stochează doar un hash scrypt cu salt.
- Cât timp este blocat: setările (deci și ștergerea profilurilor și restaurarea copiei de rezervă) cer PIN-ul, grupurile de site-uri alese sunt ascunse peste tot (listă, meniu, căutare, paletă), iar DevTools este dezactivat.
- Opțional: cere PIN-ul la deschiderea acestui profil (pentru profilul unui părinte).
- După 5 încercări greșite, solicitarea PIN-ului așteaptă 30 de secunde. „Blochează acum” blochează din nou după deblocare.

### Teme
- Setări → Temă: Sistem, Întunecată sau Luminoasă. Se aplică tuturor ferestrelor deodată; „Sistem” urmează în timp real setarea sistemului de operare.

### TMDB
- Introdu în setări propria cheie API [TMDB](https://www.themoviedb.org/settings/api) (cheie v3 sau token de citire v4) pentru a vedea posterul, anul, nota, genurile și rezumatul pentru până la 12 filme/seriale la fiecare căutare. Lasă câmpul gol pentru a dezactiva TMDB.
- Potrivirile TMDB activează filtrul de gen și vizualizarea „unde se poate viziona”; numele genurilor apar în limba aplicației.

### Limbi
Arabă, cehă, germană, greacă, engleză, spaniolă, persană, franceză, hindi, maghiară, indoneziană, italiană, japoneză, coreeană, neerlandeză, poloneză, portugheză, română, rusă, suedeză, thailandeză, turcă, ucraineană, vietnameză, chineză simplificată și chineză tradițională. Schimbarea limbii nu necesită repornire.

---

## Instalare

Folosește unul dintre pachetele compilate (generate în `dist/` de `npm run dist`):

| Platformă | Pachet |
|---|---|
| Linux | `AllStreams-<version>.AppImage` sau `.deb` |
| Windows | Program de instalare NSIS sau `.exe` portabil |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Dezvoltare și compilare

Cerințe: Node.js 20+ și npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Rezultatul ajunge în `dist/`; pictograma aplicației este `build/icon.png`.

### Teste

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Pe Linux fără ecran, rulează testul end-to-end cu `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) rulează ambele suite de teste, apoi compilează pachetele pentru Linux, Windows și macOS; o etichetă `v*` le publică drept release.

### Variabile de mediu

| Variabilă | Descriere |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de măsurare Google Analytics 4 (opțional) |
| `ALLSTREAMS_GA_SECRET` | Secret API GA4 Measurement Protocol (opțional) |
| `ALLSTREAMS_USER_DATA` | Folosește alt folder de date (folosit de teste) |

Dacă ambele sunt goale, analiza este complet dezactivată și utilizatorul nu este întrebat niciodată. Pot fi păstrate și în `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), ignorat de git; în CI provin din secretele `GA_MEASUREMENT_ID` și `GA_API_SECRET`.

---

## Folderul de date și copia de rezervă

Toate datele se află în folderul de date al utilizatorului (comun pentru versiunea de dezvoltare și cea împachetată):

| Platformă | Locație |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Fișiere per profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Fișiere globale: `profiles.json` (profilurile și hash-urile PIN-urilor de control parental), `site-health.json`, `site-overrides.json` (domeniile site-urilor mutate), `search-templates.json` (cache pentru șabloanele de căutare), `analytics-id.json`.
Profilul implicit folosește folderul însuși; celelalte profiluri se află în `profiles/<id>/`.

**Copie de rezervă:** Setări → Copie de rezervă → Exportă… / Importă…. Setările, favoritele, biblioteca, istoricul și statisticile profilului activ sunt scrise în `allstreams-backup-YYYY-MM-DD.json`. Importul cere confirmare și repornește aplicația.

---

## Confidențialitate

- Pentru statisticile anonime de utilizare se folosește **Google Analytics 4**. Este **opțional**: este activat implicit și poate fi dezactivat oricând din setări. Versiunile compilate fără date de acces GA4 nu trimit niciodată nimic.
- Se trimit: numele evenimentelor și valori generale (numele site-ului, versiunea, limba, platforma) cu un ID de client aleatoriu (UUID). După două minute de redare reală, filmul este trimis o dată ca vizualizare de pagină cu titlul **„Titlul filmului (an)”** (anul provine din pagină sau din TMDB dacă ai setat o cheie), de fiecare dată cu un nou ID aleatoriu și cu o adresă fixă în locul celei reale, astfel încât titlurile pot fi numărate, dar niciodată asociate cu tine sau între ele.
- Cererile de analiză folosesc o sesiune proprie, separată de blocarea reclamelor care protejează site-urile.
- URL-urile și textul căutărilor **nu** sunt trimise niciodată. Istoricul căutărilor nu este scris niciodată pe disc; istoricul și statisticile vizionărilor rămân pe acest computer și pot fi dezactivate din setări.

---

## Structura proiectului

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

## Adăugarea unui site

Adaugă o linie în `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID-ul grupului; numele afișat este cheia `group_<id>` din fișierele de limbă.
- `domains`: site-ul însuși și domeniile sale oglindă; navigarea este permisă doar către acestea.

---

## Adăugarea unei limbi

1. Copiază `src/locales/en.json` în `src/locales/<code>.json`.
2. Tradu valorile (păstrează cheile neschimbate).
3. Repornește aplicația; limba apare automat în setări.

---

## Licență

MIT

> AllStreams este doar un browser; nu găzduiește și nu distribuie niciun conținut. Site-urile terțe listate sunt responsabile pentru conținutul lor și legalitatea acestuia. Utilizatorii sunt responsabili pentru respectarea legilor din țara lor.
