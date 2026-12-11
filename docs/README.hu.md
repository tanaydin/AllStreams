# AllStreams

**Asztali böngésző, amely több száz film-, sorozat-, anime- és élő streamingoldalt hoz egyetlen ablakba, és blokkolja a felugró ablakokat, az átirányításokat és a hirdetéseket.**

Electron alapú; Linuxon, Windowson és macOS-en fut. A webhelylista a [fmhy.net/video](https://fmhy.net/video) alapján készült.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Főképernyő](screenshots/main.png)

---

## Tartalom

- [Kiemelt funkciók](#kiemelt-funkciók)
- [Képernyőképek](#képernyőképek)
- [Billentyűparancsok](#billentyűparancsok)
- [Funkciók részletesen](#funkciók-részletesen)
- [Telepítés](#telepítés)
- [Fejlesztés és buildelés](#fejlesztés-és-buildelés)
- [Adatmappa és biztonsági mentés](#adatmappa-és-biztonsági-mentés)
- [Adatvédelem](#adatvédelem)
- [Projektszerkezet](#projektszerkezet)
- [Webhely hozzáadása](#webhely-hozzáadása)
- [Nyelv hozzáadása](#nyelv-hozzáadása)
- [Licenc](#licenc)

---

## Kiemelt funkciók

| | |
|---|---|
| 🛡️ **Védelem a felugró ablakok és hirdetések ellen** | Az új ablakok/felugró ablakok, az idegen oldalakra történő átirányítások és a hirdetési/követő kérések blokkolva vannak. |
| 🔎 **Keresés minden webhelyen** | Egy filmet vagy sorozatot egyszerre több száz webhelyen keres; az eredmények oldalanként vagy cím szerint összevonva jelennek meg, év-, típus- és műfajszűrőkkel. |
| 📍 **Hol nézhető** | Válasszon egy TMDB-találatot, és élőben láthatja, mely oldalakon érhető el az adott film, a más változatokat és folytatásokat is beleértve. |
| ⌨️ **Parancspaletta** | A `Ctrl+P` néhány betű begépelésével megtalál bármely webhelyet, mentett filmet, lejátszási listát, előzménybejegyzést, profilt vagy parancsot. |
| ⏯️ **Folytatás ott, ahol abbahagyta** | Minden megnézett film/epizód rögzítésre kerül, a videó pozíciója 5 másodpercenként mentődik, és az oldal újbóli megnyitásakor visszaáll. |
| 📚 **Könyvtár** | Megnézem később lista, különböző oldalakról származó elemeket tartalmazó lejátszási listák, megtekintési előzmények és megtekintési statisztika. |
| ⏭️ **Következő rész automatikusan** | Egy epizód vége felé a következő egy 10 másodperces visszaszámlálás után elindul. |
| 🌙 **Elalvási időzítő** | A videó szüneteltetése (vagy kilépés) 15–120 perc után, vagy amikor az aktuális videó véget ér. |
| ⭐ **Kedvencek** | Kedvenc webhelyek megnyitása egyetlen billentyűvel: `Ctrl+1…9`. |
| 🖼️ **Kép a képben és minilejátszó** | Emelje ki a videót egy PiP ablakba, vagy zsugorítsa az alkalmazást egy kis, mindig felül lévő ablakká. |
| 👥 **Profilok** | Külön kedvencek, könyvtár, előzmények, beállítások és webhely-bejelentkezések (sütik) személyenként. |
| 🔒 **Szülői felügyelet** | Profilonkénti PIN védi a beállításokat és elrejti a kiválasztott webhelycsoportokat. |
| 🎨 **Témák** | Sötét, világos vagy a rendszer szerinti. |
| 🩺 **Webhelyek állapotának ellenőrzése** | Felismeri a nem elérhető vagy új domainre költözött oldalakat; egy kattintással frissíti a költözött oldalt. |
| 🎬 **TMDB-integráció** | Saját TMDB-kulccsal a keresés plakátot, évet, értékelést és összefoglalót mutat. |
| 🌍 **26 nyelv** | 26 felületi nyelv; a rendszer nyelvét automatikusan felismeri. |
| 💾 **Biztonsági mentés** | A profiladatok exportálása / visszaállítása egyetlen JSON-fájlként. |

---

## Képernyőképek

### Keresés több webhelyen
A keresés a kedvenc webhelyekkel kezdődik, majd minden engedélyezett oldalra kiterjed. Csoportszűrőket, legutóbbi kereséseket, év- / típus- / műfajszűrőket, „Oldal szerint / Cím szerint” nézeteket és a „hol nézhető” nézetet tartalmazza.

![Keresés](screenshots/search.png)

### Hol nézhető
Kattintson egy TMDB-találatra, és a keresés közben élőben láthatja, mely oldalakon érhető el. A más évek és a folytatások címkét kapnak. Az év-, típus- és műfajszűrők a találatok felett vannak; az eszköztár 🌙 jelvénye a futó elalvási időzítőt mutatja.

![Hol nézhető](screenshots/where-to-watch.png)

### Parancspaletta
`Ctrl+P`: gépeljen be néhány betűt, és ugorjon egy webhelyre, mentett filmre, lejátszási listára, előzménybejegyzésre, profilra vagy parancsra.

![Parancspaletta](screenshots/palette.png)

### Könyvtár
Folytatás, Megnézem később, Előzmények, Statisztika és lejátszási listák.

![Könyvtár](screenshots/library.png)

### Megtekintési statisztika (világos téma)
Nézési idő ezen a héten és összesen, befejezett videók, napi sorozat, az utolsó 7 nap és a legtöbbet nézett webhelyek.

![Statisztika](screenshots/statistics.png)

### Beállítások
Profilok, szülői felügyelet, nyelv, téma, indítási viselkedés, egyidejű keresések, az elalvási időzítő művelete, következő rész automatikus lejátszása, előzmények, hirdetésblokkoló, webhelycsoportok, TMDB-kulcs, analitika és biztonsági mentés.

![Beállítások](screenshots/settings.png)

### Szülői felügyelet
Profilonkénti PIN; zárolt állapotban a kiválasztott csoportok rejtve vannak, a beállítások pedig PIN-t kérnek.

![Szülői felügyelet](screenshots/parental-lock.png)

---

## Billentyűparancsok

Az alkalmazás menüje rejtett, de minden billentyűparancsa működik. macOS-en `Ctrl` helyett `Cmd` használandó.

### Navigáció

| Billentyűparancs | Művelet |
|---|---|
| `Alt + ←` | Vissza |
| `Alt + →` | Előre |
| `F5` | Újratöltés |
| `Ctrl + PageUp` | Előző webhely |
| `Ctrl + PageDown` | Következő webhely |
| `F11` | Teljes képernyő |
| `F12` | Fejlesztői eszközök (DevTools; a szülői felügyelet bekapcsolt állapotában rejtve) |

### Kedvencek

| Billentyűparancs | Művelet |
|---|---|
| `Ctrl + D` | Az aktuális webhely hozzáadása a kedvencekhez / eltávolítása onnan |
| `Ctrl + 1` … `Ctrl + 9` | Az 1–9. kedvenc webhely megnyitása |

### Keresés, könyvtár és lejátszó

| Billentyűparancs | Művelet |
|---|---|
| `Ctrl + P` | Parancspaletta |
| `Ctrl + K` | Fókusz a keresőmezőre |
| `Ctrl + L` | A könyvtár panel megjelenítése / elrejtése |
| `Ctrl + S` | Az aktuális oldal mentése (megnézem később / hozzáadás lejátszási listához) |
| `Ctrl + Shift + ←` | Előző lejátszásilista-elem |
| `Ctrl + Shift + →` | Következő lejátszásilista-elem |
| `Ctrl + Shift + P` | Kép a képben |
| `Ctrl + Shift + M` | Minilejátszó |
| `Ctrl + Shift + S` | Elalvási időzítő |

### Videólejátszó

Ezek akkor működnek, amikor a webhely van fókuszban, az oldal fő videóján (akár iframe-en belül is):

| Billentyűparancs | Művelet |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Ugrás előre / hátra 10 másodpercet |
| `Ctrl + ↑` / `Ctrl + ↓` | Hangerő fel / le |
| `Ctrl + ]` / `Ctrl + [` | Gyorsabb / lassabb (0,25×-es lépések) |
| `Ctrl + \` | Normál sebesség |
| `Ctrl + Space` | Lejátszás / szünet |

### Ablakok

| Billentyűparancs | Művelet |
|---|---|
| `Ctrl + ,` | Beállítások |
| `F1` | Névjegy |
| `Esc` | A nyitott panel / párbeszédablak / paletta bezárása, kilépés a keresőmezőből vagy a „hol nézhető” nézetből |
| `Enter` | Megerősítés (lejátszási lista átnevezésekor) |

### Eszköztár gombjai

| Gomb | Művelet |
|---|---|
| `←` `→` `⟳` `⌂` | Vissza, előre, újratöltés, a webhely kezdőlapja |
| 🔍 Keresőmező | Keresés minden webhelyen (a legördülő nyíl a legutóbbi kereséseket mutatja) |
| `‹` webhelyválasztó `›` | Előző webhely / webhelylista / következő webhely |
| 📚 | Könyvtár |
| 🔖 | Oldal mentése |
| ⧉ | Kép a képben |
| ▣ | Minilejátszó |
| 🌙 | Elalvási időzítő (futás közben a hátralévő perceket mutatja) |
| ☆ / ★ | Kedvenc hozzáadása / eltávolítása |
| ⚙ | Beállítások |

---

## Funkciók részletesen

### Biztonság és hirdetésblokkolás
- **Felugró ablakok blokkolása:** a webhelyek ablaknyitási kérései elutasításra kerülnek; minden ablak, amely nem az alkalmazáshoz tartozik, megjelenésekor azonnal megsemmisül.
- **Átirányítás elleni védelem:** a fő keret csak a webhely saját domainjeire (és felsorolt tükreire) navigálhat; a hirdetési átirányítások blokkolva vannak.
- **Felugró ablakok elleni szkript:** minden oldalba és iframe-be bekerül; letiltja a `window.open`, `alert`, `confirm`, `prompt` hívásokat, és a `target="_blank"` hivatkozásokat helyben nyitja meg.
- **Hirdetés- és követőblokkoló:** a [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList stb.) működteti; a beállításokban kikapcsolható.
- **Engedélyek:** csak a teljes képernyő és az egérmutató zárolása engedélyezett; az értesítések, a helymeghatározás, a kamera stb. elutasításra kerülnek.

### Keresés több webhelyen
- Először a kedvencekben keres, majd sorban az összes többi engedélyezett webhelyen.
- Az egyszerre keresett webhelyek száma állítható (1–12, alapértelmezés: 6).
- A keresendő csoportok a keresési képernyőn választhatók ki.
- Az eredmények megjeleníthetők **oldal szerint** vagy **cím szerint összevonva**.
- A keresések a munkamenet alatt a memóriában maradnak; egy keresés megismétlésekor az eredmények azonnal megjelennek. Az utolsó 30 keresés listázva van (soha nem kerülnek lemezre).
- A keresés bármikor leállítható.
- **Szűrők:** az évtartomány a TMDB-találatokra és azokra a webhelyes találatokra vonatkozik, amelyek címében szerepel évszám (az évszám nélküli találatok láthatók maradnak); a típus (film / sorozat) és a műfaj a TMDB-találatokat szűri.
- **Hol nézhető:** kattintson egy TMDB-találatra az adott filmet kínáló webhelyek listájához, amely a keresés közben élőben frissül. Elöl a pontos egyezések (azonos cím, év ± 1), azon belül a kedvencek; utánuk a más évek (remake-ek, „más év” címkével) és a folytatások (a film címével kezdődő cím, „kapcsolódó” címkével).
- Bármely eredmény a menüjéből hozzáadható a Megnézem később listához vagy egy lejátszási listához.

### Folytatás és előzmények
- A film-/epizódoldalak (nem a webhely kezdő- vagy keresőoldalai) a címükkel és borítóképükkel (`og:image`) együtt rögzítésre kerülnek.
- Az oldal fő videója (egy percnél hosszabb, akár iframe-en belül is) felismerésre kerül, és pozíciója 5 másodpercenként mentődik.
- Amikor az oldal újra megnyílik, és a mentett pozíció 30 másodpercnél későbbi, a videó oda ugrik, és megjelenik egy „Folytatás innen: …” értesítés.
- Az előzmények a beállításokban kikapcsolhatók, és elemenként vagy teljesen törölhetők.

### Megtekintési statisztika
- Könyvtár → Statisztika: nézési idő ezen a héten és összesen, befejezett videók, napi sorozat, oszlopdiagram az utolsó 7 napról és a legtöbbet nézett webhelyek.
- Csak lejátszás közben és bekapcsolt előzmények mellett számol; kizárólag ezen a számítógépen tárolódik (`stats.json`, a biztonsági mentés része), és törölhető.

### Parancspaletta
- A `Ctrl+P` egy mindenre kiterjedő keresőmezőt nyit: parancsok, webhelyek (elöl a kedvencek), lejátszási listák, Megnézem később, legutóbbi előzmények és profilok.
- Elmosódott egyezés (a „vmt” megtalálja a Vumeto-t), az ékezeteket figyelmen kívül hagyja; az első sor mindig felkínálja a „Keresés minden webhelyen: …” lehetőséget.
- `↑` `↓` a mozgáshoz, `Enter` a futtatáshoz, `Esc` a bezáráshoz.

### Könyvtár és lejátszási listák
- **Folytatás:** befejezetlen elemek.
- **Megnézem később:** mentett elemek.
- **Előzmények:** minden meglátogatott tartalomoldal.
- **Lejátszási listák:** bármely webhely elemei; létrehozás, átnevezés, törlés, átrendezés húzással. Lejátszási listából való lejátszás közben billentyűparancsokkal ugorhat az előző/következő elemre.

### Webhelyek
- **450+ webhely** csoportosítva: filmek és sorozatok, anime, rajzfilmek, ázsiai drámák, élő TV, élő sport, sportismétlések, klasszikusok, filmarchívumok, független filmek, közös nézés és még sok más.
- Csoportok vagy egyes webhelyek letilthatók a beállításokban.
- **Indításkor megnyitás:** első kedvenc, utolsó webhely, utolsó oldal vagy a lista első webhelye.

### Webhelyek állapotának ellenőrzése
- Igény szerint a beállításokból, vagy automatikusan naponta egyszer fut (1 perccel az indítás után).
- Minden webhelyet külön munkamenetben, 12 párhuzamos kéréssel ellenőriz: **rendben**, **nem elérhető** vagy **költözött** (idegen domainre irányít át).
- A Cloudflare-ellenőrzés mögötti oldalak elérhetőnek számítanak.
- A költözött webhely egy kattintással átállítható az új domainre.

### Lejátszó
- **Kép a képben:** natív PiP az oldal fő videójához; ha a webhely nem engedi, a minilejátszóra vált.
- **Minilejátszó:** az ablak a képernyő egyik sarkába zsugorodik és felül marad; a visszaállításhoz nyomja meg újra.
- **Billentyűzetes vezérlés:** ugrás, hangerő, sebesség és lejátszás/szünet a fő videóhoz (lásd [Videólejátszó](#videólejátszó)).
- **Következő rész automatikusan:** 15 másodperccel a vége előtt az oldalon és a lejátszó keretein belül „következő epizód” hivatkozást keres; ezt egy 10 másodperces visszaszámlálás után követi, amely megszakítható vagy átugorható („Lejátszás most”). A beállításokban kikapcsolható.
- **Elalvási időzítő:** 15, 30, 45, 60, 90 vagy 120 perc, vagy „Amikor ez a videó véget ér”; a „+10 perc” meghosszabbítja. Egy perccel előtte értesítés érkezik. Lejártakor a videó szünetel és kilép a teljes képernyőből, vagy az alkalmazás bezárul (beállítás). A következő rész automatikus lejátszása szünetel, amíg az időzítő a videó végére vár, és a lejárta után 5 percig.

### Profilok
- Minden profilnak saját kedvencei, könyvtára, előzményei, beállításai és **külön böngészési munkamenete** (sütik, webhely-bejelentkezések) van.
- Profilok létrehozása, átnevezése és törlése a beállításokban; váltáskor az alkalmazás újraindul.
- Egynél több profil esetén az aktív profil neve megjelenik az ablak címsorában.

### Szülői felügyelet
- Beállítások → Szülői felügyelet: állítson be egy 4–8 számjegyű PIN-t az aktuális profilhoz. Csak egy sózott scrypt-hash tárolódik.
- Zárolt állapotban: a beállítások (így a profil törlése és a biztonsági mentés visszaállítása is) PIN-t kérnek, a kiválasztott webhelycsoportok mindenhol rejtve vannak (lista, menü, keresés, paletta), és a DevTools ki van kapcsolva.
- Opcionális: PIN kérése a profil megnyitásakor (szülői profilhoz).
- 5 hibás próbálkozás után a PIN-kérés 30 másodpercet vár. A „Zárolás most” feloldás után újra zárol.

### Témák
- Beállítások → Téma: Rendszer, Sötét vagy Világos. Egyszerre minden ablakra érvényes; a „Rendszer” élőben követi az operációs rendszer beállítását.

### TMDB
- Adja meg saját [TMDB](https://www.themoviedb.org/settings/api) API-kulcsát (v3 kulcs vagy v4 olvasási token) a beállításokban, hogy minden keresésnél legfeljebb 12 film/sorozat plakátját, évét, értékelését, műfajait és összefoglalóját lássa. Hagyja üresen a TMDB kikapcsolásához.
- A TMDB-találatok teszik lehetővé a műfajszűrőt és a „hol nézhető” nézetet; a műfajnevek az alkalmazás nyelvén jelennek meg.

### Nyelvek
Arab, cseh, német, görög, angol, spanyol, perzsa, francia, hindi, magyar, indonéz, olasz, japán, koreai, holland, lengyel, portugál, román, orosz, svéd, thai, török, ukrán, vietnami, egyszerűsített kínai és hagyományos kínai. A nyelv módosítása nem igényel újraindítást.

---

## Telepítés

Használja az egyik elkészített csomagot (az `npm run dist` a `dist/` mappába készíti őket):

| Platform | Csomag |
|---|---|
| Linux | `AllStreams-<version>.AppImage` vagy `.deb` |
| Windows | NSIS telepítő vagy hordozható `.exe` |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Fejlesztés és buildelés

Követelmények: Node.js 20+ és npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

A kimenet a `dist/` mappába kerül; az alkalmazás ikonja a `build/icon.png`.

### Tesztek

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Kijelző nélküli Linuxon a végponttól végpontig tartó tesztet így futtassa: `xvfb-run -a npm run test:e2e`.

A GitHub Actions (`.github/workflows/build.yml`) mindkét tesztcsomagot lefuttatja, majd Linux-, Windows- és macOS-csomagokat készít; egy `v*` címke kiadásként teszi közzé őket.

### Környezeti változók

| Változó | Leírás |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 mérési azonosító (opcionális) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API titok (opcionális) |
| `ALLSTREAMS_USER_DATA` | Másik adatmappa használata (a tesztek használják) |

Ha mindkettő üres, az analitika teljesen ki van kapcsolva, és a felhasználó soha nem kap kérdést. Ezek a `src/data/analytics.local.json` fájlban is tárolhatók (`{ "measurementId": "…", "apiSecret": "…" }`), amelyet a git figyelmen kívül hagy; CI-ben a `GA_MEASUREMENT_ID` és `GA_API_SECRET` titkokból származnak.

---

## Adatmappa és biztonsági mentés

Minden adat a felhasználói adatmappában található (a fejlesztői és a csomagolt buildek közösen használják):

| Platform | Hely |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Profilonkénti fájlok: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Globális fájlok: `profiles.json` (profilok és szülői felügyeleti PIN-hash-eik), `site-health.json`, `site-overrides.json` (költözött webhelyek domainjei), `search-templates.json` (keresési sablon gyorsítótár), `analytics-id.json`.
Az alapértelmezett profil magát a mappát használja; a többi profil a `profiles/<id>/` mappában található.

**Biztonsági mentés:** Beállítások → Biztonsági mentés → Exportálás… / Importálás…. Az aktív profil beállításai, kedvencei, könyvtára, előzményei és statisztikái az `allstreams-backup-YYYY-MM-DD.json` fájlba íródnak. Az importálás megerősítést kér, és újraindítja az alkalmazást.

---

## Adatvédelem

- A névtelen használati statisztikákhoz a **Google Analytics 4** szolgáltatást használjuk. Ez **opcionális**: alapértelmezetten be van kapcsolva, és a beállításokban bármikor kikapcsolható. A GA4-azonosítók nélkül készült buildek soha nem küldenek semmit.
- Elküldött adatok: eseménynevek és durva értékek (oldal neve, verzió, nyelv, platform) egy véletlen ügyfélazonosítóval (UUID). Két perc tényleges lejátszás után a film egyszer elküldésre kerül oldalmegtekintésként **„Film címe (év)”** címmel (az év az oldalról, vagy kulcs megadása esetén a TMDB-ből származik), minden alkalommal új véletlen azonosítóval és a valódi helyett rögzített címmel, így a címek megszámolhatók, de soha nem köthetők hozzád vagy egymáshoz.
- Az analitikai kérések saját munkamenetet használnak, elkülönítve a webhelyeket védő hirdetésblokkolótól.
- URL-eket és keresett szöveget **soha** nem küld. A keresési előzmények soha nem kerülnek lemezre; a megtekintési előzmények és a statisztika ezen a számítógépen maradnak, és a beállításokban kikapcsolhatók.

---

## Projektszerkezet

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

## Webhely hozzáadása

Adjon egy sort a `src/data/sites.js` fájlhoz:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: csoportazonosító; megjelenített neve a nyelvi fájlok `group_<id>` kulcsa.
- `domains`: maga a webhely és tükördomainjei; a navigáció csak ezekre engedélyezett.

---

## Nyelv hozzáadása

1. Másolja a `src/locales/en.json` fájlt `src/locales/<code>.json` néven.
2. Fordítsa le az értékeket (a kulcsokat hagyja változatlanul).
3. Indítsa újra az alkalmazást; a nyelv automatikusan megjelenik a beállításokban.

---

## Licenc

MIT

> Az AllStreams csupán egy böngésző; nem tárol és nem terjeszt semmilyen tartalmat. A felsorolt harmadik féltől származó webhelyek felelősek a tartalmukért és annak jogszerűségéért. A felhasználók felelősek saját országuk törvényeinek betartásáért.
