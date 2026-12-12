# AllStreams

**Asztali böngésző, amely több száz film-, sorozat-, anime- és élő streamingoldalt hoz egyetlen ablakba, és blokkolja a felugró ablakokat, az átirányításokat és a hirdetéseket.**

Electron alapú; Linuxon, Windowson és macOS-en fut. A webhelylista a [fmhy.net/video](https://fmhy.net/video) alapján készült.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Főképernyő](screenshots/where-to-watch.png)

---

## Tartalom

- [Kiemelt funkciók](#kiemelt-funkciók)
- [Képernyőképek](#képernyőképek)
- [Billentyűparancsok](#billentyűparancsok)
- [Funkciók részletesen](#funkciók-részletesen)
- [Telepítés](#telepítés)
- [Frissítések](#frissítések)
- [Fejlesztés és buildelés](#fejlesztés-és-buildelés)
- [Adatmappa, szinkronizálás és biztonsági mentés](#adatmappa-szinkronizálás-és-biztonsági-mentés)
- [Adatvédelem](#adatvédelem)
- [Webhely hozzáadása](#webhely-hozzáadása)
- [Nyelv hozzáadása](#nyelv-hozzáadása)
- [Licenc](#licenc)

---

## Kiemelt funkciók

| | |
|---|---|
| 🛡️ **Védelem a felugró ablakok és hirdetések ellen** | Az új ablakok/felugró ablakok, az idegen oldalakra történő átirányítások és a hirdetési/követő kérések blokkolva vannak. |
| 🎞️ **Felfedezés** | Felkapott, népszerű, új és legjobbra értékelt filmek és sorozatok a TMDB-ből, valamint ajánlások a megnézettek alapján. |
| 🔎 **Keresés minden webhelyen** | Egy filmet vagy sorozatot egyszerre több száz webhelyen keres; az eredmények oldalanként vagy cím szerint összevonva jelennek meg, év-, típus- és műfajszűrőkkel. |
| 📍 **Hol nézhető** | Válasszon egy TMDB-találatot, és élőben láthatja, mely oldalakon érhető el az adott film, a más változatokat és folytatásokat is beleértve, valamint azokat a hivatalos streamingszolgáltatásokat, amelyek az Ön országában kínálják. |
| 🗂️ **Lapok** | Több webhely vagy film is nyitva maradhat egymás mellett; középső kattintással vagy `Ctrl`+kattintással egy találat új lapon nyílik meg. |
| ⌨️ **Parancspaletta** | A `Ctrl+P` néhány betű begépelésével megtalál bármely webhelyet, mentett filmet, lejátszási listát, előzménybejegyzést, profilt vagy parancsot. |
| ⏯️ **Folytatás ott, ahol abbahagyta** | Minden megnézett film/epizód rögzítésre kerül, a videó pozíciója 5 másodpercenként mentődik, és az oldal újbóli megnyitásakor visszaáll. |
| 📚 **Könyvtár** | Megnézem később lista, különböző oldalakról származó elemeket tartalmazó lejátszási listák, a követett sorozatok, megtekintési előzmények és megtekintési statisztika. |
| 📥 **Watchlist importálása** | Hozza át a watchlistjét a Letterboxdról, az IMDb-ről vagy a Traktról (CSV), és derítse ki minden címről, hol nézhető. |
| 🔔 **Új epizódok** | A követett sorozatokat a TMDB-n ellenőrzi; az új epizódot megjelöli a könyvtárban, és értesítéssel jelzi. |
| 💬 **Feliratok** | Töltsön be egy helyi feliratfájlt, vagy keressen az OpenSubtitles-ön (saját kulccsal), és jelenítse meg bármely webhely videóján. |
| ⏩ **Intrók átugrása** | Rákattint a webhely saját „Intro átugrása” gombjára; a `Ctrl+.` kézzel 85 másodpercet ugrik előre. |
| ✕ **Felugró ablakok bezárása** | Bezárja a webhely magától megnyíló felugró ablakait (üdvözlés, Discord, új domain…); a `Ctrl+Shift+X` bármely mást is bezár. |
| 🎹 **Médiabillentyűk** | A billentyűzet vagy a headset lejátszás/szünet, következő és előző gombja vezérli a videót, akkor is, ha az alkalmazás a háttérben fut. |
| ⏭️ **Következő rész automatikusan** | A stáblista alatt egy 10 másodperces visszaszámlálás után elindul a következő rész; ha az oldalon nincs „következő” gomb, a következő rész címét próbálja meg. |
| 🔊 **Hangerő-erősítés és -kiegyenlítés** | A `Ctrl+↑` 100% fölött akár 300%-ig felerősíti a halk videókat; a kiegyenlítés a halk párbeszédeket hangosabbá, a hangos jeleneteket halkabbá teszi. |
| 🎌 **Animelista szinkronizálása** | Az anime webhelyeken végignézett részek megtekintettként jelölődnek az AniListen vagy a MyAnimeListen. |
| 🌐 **Biztonságos DNS és proxy** | A HTTPS-en keresztüli DNS (Cloudflare, Google, Quad9, AdGuard vagy saját szerver) megkerüli a DNS-szintű tiltásokat; a webhelyek forgalma HTTP / SOCKS proxyn is mehet. |
| 🤖 **Távvezérlés (MCP)** | A Claude és más MCP-kliensek ezen a számítógépen kereshetnek, oldalakat nyithatnak meg, lapot válthatnak és vezérelhetik a lejátszót. |
| 🔗 **allstreams:// hivatkozások** | Másoljon hivatkozást bármely oldalra; máshol megnyitva az oldal az AllStreamsben, új lapon jelenik meg. |
| 🌙 **Elalvási időzítő** | A videó szüneteltetése (vagy kilépés) 15–120 perc után, vagy amikor az aktuális videó véget ér. |
| ⭐ **Kedvencek** | Kedvenc webhelyek megnyitása egyetlen billentyűvel: `Ctrl+1…9`. |
| 🖼️ **Kép a képben és minilejátszó** | Emelje ki a videót egy PiP ablakba, vagy zsugorítsa az alkalmazást egy kis, mindig felül lévő ablakká. |
| 👥 **Profilok** | Külön kedvencek, könyvtár, előzmények, beállítások és webhely-bejelentkezések (sütik) személyenként. |
| 🔒 **Szülői felügyelet** | Profilonkénti PIN védi a beállításokat és elrejti a kiválasztott webhelycsoportokat. |
| 🎨 **Témák** | Sötét, világos vagy a rendszer szerinti. |
| 🩺 **Webhelyek állapotának ellenőrzése** | Felismeri a nem elérhető vagy új domainre költözött oldalakat; egy kattintással frissíti a költözött oldalt. |
| 🎬 **TMDB-integráció** | Saját TMDB-kulccsal a keresés plakátot, évet, értékelést és összefoglalót mutat. |
| 🌍 **26 nyelv** | 26 felületi nyelv; a rendszer nyelvét automatikusan felismeri. |
| ☁️ **Szinkronizálás** | A kedvencek, a könyvtár, az előzmények és a beállítások azonosak maradnak az összes számítógépén egy Dropbox, iCloud Drive, OneDrive vagy Syncthing által szinkronizált mappán keresztül. |
| 💾 **Biztonsági mentés** | A profiladatok exportálása / visszaállítása egyetlen JSON-fájlként. |
| 🔄 **Frissítések** | Az alkalmazás a GitHubon keres új verziót, megmutatja a változásokat, és jóváhagyás után az alkalmazáson belül frissíti magát. A webhelylista új verzió nélkül is frissül. |

---

## Képernyőképek

### Főképernyő
A film keresésből megnyitott oldala: a felugró ablakok, az átirányítások és a hirdetések blokkolva vannak; az eszköztáron található a keresőmező, a webhelyválasztó, a könyvtár, a mentés, a kép a képben, a minilejátszó, a feliratok, az elalvási időzítő és a kedvencek.

![Főképernyő](screenshots/main.png)

### Keresés több webhelyen
A keresés a kedvenc webhelyekkel kezdődik, majd minden engedélyezett oldalra kiterjed. Csoportszűrőket, legutóbbi kereséseket, év- / típus- / műfajszűrőket, „Oldal szerint / Cím szerint” nézeteket és a „hol nézhető” nézetet tartalmazza.

![Keresés](screenshots/search.png)

### Hol nézhető
Kattintson egy TMDB-találatra, és a keresés közben élőben láthatja, mely oldalakon érhető el, az egyes oldalak válaszidejével együtt. A más évek és a folytatások címkét kapnak. Az év-, típus- és műfajszűrők a találatok felett vannak.

![Hol nézhető](screenshots/where-to-watch.png)

### Parancspaletta
`Ctrl+P`: gépeljen be néhány betűt, és ugorjon egy webhelyre, mentett filmre, lejátszási listára, előzménybejegyzésre, profilra vagy parancsra.

![Parancspaletta](screenshots/palette.png)

### Könyvtár
Folytatás (a folytatási pozícióval), Megnézem később, Előzmények, Sorozatok, Felfedezés, Statisztika és lejátszási listák.

![Könyvtár](screenshots/library.png)

### Sorozatok
Minden nézett sorozat az utolsó epizóddal, „Következő epizód” gombbal és „Új” címkével, ha újabb epizód jelent meg (TMDB).

![Sorozatok](screenshots/series.png)

### Megjelenési naptár
A sorozataid elmúlt héten megjelent és a következő két hónapban érkező epizódjai, napról napra.

![Megjelenési naptár](screenshots/calendar.png)

### Felfedezés
„Neked” ajánlások a megtekintési előzmények alapján, valamint felkapott, népszerű, új és legjobbra értékelt listák a TMDB-ről.

![Felfedezés](screenshots/discover.png)

### Megtekintési statisztika (világos téma)
Nézési idő ezen a héten és összesen, befejezett videók, napi sorozat, az utolsó 7 nap és a legtöbbet nézett webhelyek.

![Statisztika](screenshots/statistics.png)

### Beállítások
Kártyákba csoportosítva, oldalsó navigációval: Általános (profilok, nyelv, téma, indítás), Lejátszás, Keresés és szolgáltatások (egyidejű keresések, TMDB- és OpenSubtitles-kulcs), Webhelyek (csoportok, egyes webhelyek, állapotellenőrzés), Adatvédelem és biztonság (előzmények, statisztika, szülői felügyelet), Adatok és szinkronizálás (szinkronizálási mappa, biztonsági mentés) és Frissítések.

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
| `Alt + ←` | Vissza (a keresési találatokból megnyitott oldal elején: vissza a találatokhoz) |
| `Alt + →` | Előre |
| `F5` | Újratöltés |
| `Ctrl + PageUp` | Előző webhely |
| `Ctrl + PageDown` | Következő webhely |
| `Ctrl + T` | Új lap (az aktuális webhellyel) |
| `Ctrl + W` | Lap bezárása |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Következő / előző lap |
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
| `Ctrl + Shift + U` | Feliratok |
| `Ctrl + Shift + X` | Az elöl lévő felugró ablak bezárása |
| `Ctrl + Shift + N` | Hangerő-kiegyenlítés be / ki |

### Videólejátszó

Ezek akkor működnek, amikor a webhely van fókuszban, az oldal fő videóján (akár iframe-en belül is):

| Billentyűparancs | Művelet |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Ugrás előre / hátra 10 másodpercet |
| `Ctrl + ↑` / `Ctrl + ↓` | Hangerő fel / le; 100% fölött a hangerőt akár 300%-ig erősíti |
| `Ctrl + ]` / `Ctrl + [` | Gyorsabb / lassabb (0,25×-es lépések) |
| `Ctrl + \` | Normál sebesség |
| `Ctrl + Space` | Lejátszás / szünet |
| `Ctrl + .` | 85 másodperc átugrása (intro) |

A billentyűzet és a headset médiabillentyűi is működnek, akkor is, ha az AllStreams a háttérben fut (amíg az oldalon van videó): **lejátszás/szünet**, **következő** (a lejátszási lista következő eleme, egyébként az oldal következő epizódja) és **előző** (a lejátszási lista előző eleme, egyébként 10 másodperc vissza).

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
| ↩ Találatok | Vissza a keresési találatokhoz (a találatokból megnyitott oldalon látható) |
| `‹` webhelyválasztó `›` | Előző webhely / webhelylista / következő webhely |
| ＋ | Új lap |
| 📚 | Könyvtár |
| 🔖 | Oldal mentése |
| ⧉ | Kép a képben |
| ▣ | Minilejátszó |
| 💬 | Feliratok |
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
- Először a kedvencekben keres, majd az összes többi engedélyezett webhelyen, elöl azokkal, amelyek ezen a számítógépen a legjobban működnek: milyen gyakran válaszolt egy webhely, volt-e találata és milyen gyorsan, a korábbi keresésekből tanulva (a legutóbbiak számítanak a legtöbbet). Vigye az egeret egy webhely neve fölé a számai megtekintéséhez.
- Az egyszerre keresett webhelyek száma állítható (1–32, alapértelmezés: 6; a változás a folyamatban lévő keresésre is érvényes).
- A keresendő csoportok a keresési képernyőn választhatók ki.
- Az eredmények megjeleníthetők **oldal szerint** vagy **cím szerint összevonva**.
- Egy keresés megismétlésekor az eredmények azonnal megjelennek. Az utolsó 30 keresés a keresőképernyőn listázva van; egyikre kattintva visszatérhet a találataihoz. A **Keresések megjegyzése** beállítással (Beállítások → Adatvédelem és biztonság, alapértelmezésben bekapcsolva) az utolsó 20 befejezett keresés és találatai az alkalmazás bezárása után is megmaradnak; a kikapcsolás vagy a „Törlés” törli őket.
- **Vissza a találatokhoz:** a találatokból megnyitott oldalon az eszköztáron megjelenik a „↩ Találatok” gomb, és az első oldalán az `Alt+←` is oda tér vissza: a találatok, a szűrők és a görgetési pozíció úgy, ahogy hagyta.
- Középső kattintással vagy `Ctrl`+kattintással egy találat új lapon nyílik meg, a találatok pedig ön előtt maradnak.
- A keresés bármikor leállítható.
- **Ami épp megy:** az üres keresőmező kijelölve felajánlja az oldalon megnyitott film vagy sorozat címét: az Enter megkeresi a többi oldalon, a gépelés lecseréli.
- **Szűrők:** az évtartomány a TMDB-találatokra és azokra a webhelyes találatokra vonatkozik, amelyek címében szerepel évszám (az évszám nélküli találatok láthatók maradnak); a típus (film / sorozat) és a műfaj a TMDB-találatokat szűri.
- **Hol nézhető:** kattintson egy TMDB-találatra az adott filmet kínáló webhelyek listájához, amely a keresés közben élőben frissül. Elöl a pontos egyezések (azonos cím, év ± 1), azon belül a kedvencek; utánuk a más évek (remake-ek, „más év” címkével) és a folytatások (a film címével kezdődő cím, „kapcsolódó” címkével).
- **Hivatalos szolgáltatások:** a „Hol nézhető” nézet azokat a streamingszolgáltatásokat is felsorolja, amelyek az Ön országában kínálják a címet (előfizetés, ingyenes, reklámokkal, kölcsönzés, vásárlás), TMDB-hivatkozással. Az adatok a JustWatch-tól származnak a TMDB-n keresztül; az ország a rendszer területi beállításából jön. Saját TMDB-kulcs szükséges hozzá; a beállításokban kikapcsolható.
- Bármely eredmény a menüjéből hozzáadható a Megnézem később listához vagy egy lejátszási listához.

### Felfedezés
- Könyvtár → Felfedezés: Neked (ajánlások a megnézettek alapján), Felkapott, Népszerű, Új és Legjobbra értékelt, filmekhez vagy sorozatokhoz, műfajszűrővel. Saját TMDB-kulcs szükséges hozzá.
- Kattintson egy címre, hogy lássa, hol nézhető.

### Sorozatok
- Az epizódoldalakat felismeri (S02E05, „2. évad 5. rész”...), és a sorozat megjelenik a Könyvtár → Sorozatok alatt az utoljára megnézett epizóddal és a következőre mutató hivatkozással.
- **Új epizódok:** TMDB-kulccsal a követett sorozatokat naponta néhányszor ellenőrzi. Ha az Ön által elértnél újabb epizód került adásba, a Könyvtár → Sorozatok alatt „Új” címkét kap, és egyszer értesítés jelenik meg. A beállításokban kikapcsolható.
- **Megjelenési naptár:** Könyvtár → Naptár napról napra mutatja a követett sorozatok elmúlt héten megjelent és a következő két hónapban érkező epizódjait (TMDB-adatok, az új epizód ellenőrzést használja). Egy megjelent epizód ott nyílik meg, ahol abbahagytad.

### Feliratok
- `Ctrl+Shift+U` vagy 💬: töltsön be egy helyi `.srt` / `.vtt` fájlt, vagy keressen az [OpenSubtitles](https://www.opensubtitles.com/consumers) oldalon saját API-kulccsal, és jelenítse meg az oldal videóján, akár iframe-en belül is. Az időzítés eltolható.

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
- **Watchlist:** importálja a Letterboxd-, IMDb- vagy Trakt-watchlistje CSV-exportját (a cím és az év oszlopát olvassa be, a duplikátumokat kihagyja). Egy címre kattintva a „Hol nézhető” nézetben az összes webhelyen rákereshet.

### Webhelyek
- **480+ webhely** csoportosítva: filmek és sorozatok, anime, rajzfilmek, ázsiai drámák, élő TV, élő sport, sportismétlések, klasszikusok, filmarchívumok, független filmek, közös nézés és még sok más.
- Csoportok vagy egyes webhelyek letilthatók a beállításokban.
- **Indításkor megnyitás:** első kedvenc, utolsó webhely, utolsó oldal vagy a lista első webhelye.
- **A lista magától frissül:** a telepített alkalmazások 6 óránként letöltik a `src/data/sites.js` fájlt a GitHubról (adatként olvassák, soha nem futtatják, és bejegyzésenként ellenőrzik), és azonnal az új listát használják, újraindítás nélkül; ehhez nincs szükség új verzióra.
- **Heti ellenőrzés:** egy GitHub Actions munkafolyamat minden hétfőn összeveti a listát a [fmhy.net/video](https://fmhy.net/video) oldallal, minden webhelyet megvizsgál, és pull requestet nyit, amely hozzáadja az új webhelyeket, átírja a megváltozott domaineket és eltávolítja a megszűnteket.

### Webhelyek állapotának ellenőrzése
- Igény szerint a beállításokból, vagy automatikusan naponta egyszer fut (1 perccel az indítás után).
- Minden webhelyet külön munkamenetben, 24 párhuzamos kéréssel ellenőriz: **rendben**, **nem elérhető** vagy **költözött** (idegen domainre irányít át).
- A Cloudflare-ellenőrzés mögötti oldalak elérhetőnek számítanak.
- A költözött webhely egy kattintással átállítható az új domainre.
- Minden oldal mellett látszik a válaszidő (átirányításokkal együtt): 1 mp alatt zöld, 3 mp felett narancs. A nem válaszoló vagy költözött oldalak egy kattintással kikapcsolhatók, 10 másodpercig visszavonható.

### Lejátszó
- **Kép a képben:** natív PiP az oldal fő videójához; ha a webhely nem engedi, a minilejátszóra vált.
- **Minilejátszó:** az ablak a képernyő egyik sarkába zsugorodik és felül marad; a visszaállításhoz nyomja meg újra.
- **Billentyűzetes vezérlés:** ugrás, hangerő, sebesség és lejátszás/szünet a fő videóhoz (lásd [Videólejátszó](#videólejátszó)).
- **Hangerő-erősítés:** 100%-on a `Ctrl+↑` tovább megy 125%, 150%… egészen 300%-ig a Web Audio segítségével; a `Ctrl+↓` először az erősítést veszi vissza. Azokat a lejátszókat, amelyek más címről, erre vonatkozó engedély (CORS) nélkül streamelnek, békén hagyja, mert az erősítés elnémítaná őket; ezt egy értesítés jelzi.
- **Hangerő-kiegyenlítés:** Beállítások → Lejátszás → Hangerő kiegyenlítése (vagy `Ctrl+Shift+N`) egy kompresszoron vezeti át a videót: a halk párbeszéd hangosabb, a robbanások halkabbak. Alapértelmezésben ki van kapcsolva.
- **Intrók átugrása:** a webhely saját „Intro átugrása” (összefoglaló, stáblista) gombjára automatikusan rákattint; a `Ctrl+.` kézzel 85 másodpercet ugrik előre. A beállításokban kikapcsolható.
- **Felugró ablakok bezárása:** a webhely által magától megnyitott ablakokat (üdvözlés, Discord / Telegram, új domain, reklámblokkoló-figyelmeztetések) a saját bezáró gombjukkal zárja be; az Ön által megnyitott ablakokhoz, a lejátszóhoz és a keresőmezőkhöz nem nyúl, kifelé vezető linkre soha nem kattint. A beállításokban kikapcsolható. A `Ctrl+Shift+X` (a parancspalettán is) kézzel bezárja az elöl lévő felugró ablakot, azt is, amelyhez az automatikus ellenőrzés nem nyúl; ha a bezáró gombja nem csinál semmit, elrejti. A videó fölé helyezett réteget (reklám vagy közlemény a lejátszó felett) is a saját bezáró gombjával zárja be; a lejátszó saját vezérlőihez sosem nyúl.
- **Médiabillentyűk:** lejátszás/szünet, következő és előző a billentyűzeten vagy a headseten (lásd [Videólejátszó](#videólejátszó)).
- **Következő rész automatikusan:** a vége felé az oldalon és a lejátszó keretein belül „következő epizód” hivatkozást keres; ezt egy 10 másodperces visszaszámlálás után követi, amely megszakítható vagy átugorható („Lejátszás most”). Epizódoldalakon a visszaszámlálás a stáblista alatt indul: alapértelmezésben 60 másodperccel a vége előtt (Beállítások → Lejátszás → Visszaszámlálás a következő részig: legvégén, 30, 60, 90 vagy 120 másodperc); a többi videó az utolsó 15 másodpercet várja. Ha az oldalon nincs hivatkozás a következő részre, annak címét a jelenlegiből találja ki (epizódszám + 1), és csak akkor ajánlja fel, ha a webhely válaszol rá. Ha a stáblista alatt kilép, a rész akkor is megnézettnek számít. A beállításokban kikapcsolható.
- **Elalvási időzítő:** 15, 30, 45, 60, 90 vagy 120 perc, vagy „Amikor ez a videó véget ér”; a „+10 perc” meghosszabbítja. Egy perccel előtte értesítés érkezik. Lejártakor a videó szünetel és kilép a teljes képernyőből, vagy az alkalmazás bezárul (beállítás). A következő rész automatikus lejátszása szünetel, amíg az időzítő a videó végére vár, és a lejárta után 5 percig.

### Lapok
- A `Ctrl+T` vagy a ＋ új lapot nyit az aktuális webhellyel; egy keresési találatra, könyvtárelemre vagy sorozatra középső kattintással vagy `Ctrl`+kattintással az új lapon nyílik meg. Legfeljebb 10 lap.
- Ha több lap van, az eszköztár alatt megjelenik egy lapsáv: kattintással válthat, középső kattintással vagy a ✕-szel bezárhat (`Ctrl+W`), a `Ctrl+Tab` / `Ctrl+Shift+Tab` kombinációval lépkedhet köztük. Egyetlen lappal az ablak a korábbi módon néz ki.
- Egy lap elhagyásakor a videója szünetel. Minden más (folytatás, előzmények, felirat, következő rész, intró átugrása) az elöl lévő lapot követi.
- Minden lap csak a saját webhelyének domainjeire lép.

### allstreams:// hivatkozások
- A 🔖 mentés menüben van **AllStreams-link másolása**: `allstreams://open?url=…`. Egy AllStreamset futtató számítógépen böngészőben vagy csevegésben megnyitva az oldalt új lapon jeleníti meg.
- Továbbá `allstreams://search?q=…` (keresés minden webhelyen) és `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` („hol nézhető”).
- Csak a listában szereplő webhelyek oldalai nyílnak meg; a szülői felügyelet által elrejtett webhely nem.

### Hálózat
- **Biztonságos DNS:** Beállítások → Hálózat → Biztonságos DNS (DNS HTTPS-en keresztül): Cloudflare, Google, Quad9, AdGuard (a reklámdomaineket is letiltja) vagy saját DNS-over-HTTPS cím. A webhelyek címeit így titkosítva kérdezi le, ami megkerüli az internetszolgáltató DNS-tiltását. Egyszerre az egész alkalmazásra érvényes.
- **Proxy:** `scheme://host:port` http, https, socks4 vagy socks5 sémával (például Tor: `socks5://127.0.0.1:9050`). Ezen megy a webhelyek, a keresés, a webhely-ellenőrzés, a TMDB és a frissítések forgalma. Üres = közvetlen kapcsolat.

### Távvezérlés (MCP)
- Beállítások → Hálózat → **Távvezérlés (MCP)** elindít egy beépített [MCP](https://modelcontextprotocol.io)-szervert, így a Claude (Claude Code, Claude Desktop) vagy bármely más MCP-kliens irányíthatja az alkalmazást: „keresd meg a Dűnét és játszd le”, „szünet”, „mennyi van még hátra ebből a részből?”.
- A kapcsolat **HTTPS**, ezen a számítógépen készült tanúsítvánnyal (`mcp-cert.pem` az adatmappában; az SHA-256 ujjlenyomata a beállításokban, a „Tanúsítvány” alatt látható). A Claude Code-nak a `NODE_EXTRA_CA_CERTS` segítségével kell megbíznia benne.
- A **Claude Code-parancs másolása** két sort másol, például Linuxon / macOS-en:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Az első sort tegye a shell profiljába (`~/.bashrc`, `~/.zshrc`; Windowson ez egy `setx` sor, amelyet egyszer kell lefuttatni), nyisson új terminált, és futtassa a második sort. Ha a `NODE_EXTRA_CA_CERTS` változót már egy másik tanúsítványhoz használja, tegye a két tanúsítványt egy fájlba.
- Eszközök:

  | Eszköz | Mit csinál |
  |---|---|
  | `search` | Minden webhelyen keres, és visszaadja a talált oldalakat (cím, webhely, URL) |
  | `open` | Megnyit egy oldalt a találatokból / a könyvtárból, vagy egy webhelyet név szerint; kérésre új lapon |
  | `tabs` | Listázza, váltja, megnyitja és bezárja a lapokat |
  | `player` | Lejátszás, szünet, ugrás, hangerő (erősítéssel együtt), sebesség, következő rész, kép a képben, minilejátszó |
  | `now_playing` | Az aktív lap: webhely, cím, címsor, évad / rész, pozíció és hossz |
  | `library` | Folytatás, megnézem később, sorozatok (a következő rész címével), előzmények, lejátszási listák |
  | `subtitles` | Keres az OpenSubtitlesben (az Ön kulcsával), megjelenít egy feliratot a videón, kikapcsolja őket |
  | `sleep_timer` | Elindítja az elalváskapcsolót, „a videó végén” módra állítja, leállítja vagy lekérdezi |
- **Biztonság:** alapértelmezésben ki van kapcsolva. Csak a `127.0.0.1` címen figyel, TLS-en keresztül; minden kéréshez kell a token (az **Új token** lecseréli), hosztként ezt a számítógépet kell megadnia, és nem érkezhet weboldalról (a böngészőből jövő kéréseket elutasítja). Csak a listában szereplő webhelyek nyílnak meg, tetszőleges cím soha; a szülői felügyelet által elrejtett csoportok kimaradnak minden válaszból, és nem nyithatók meg; a beállítások, a profilok és a PIN így nem módosíthatók. Minden parancs értesítést jelenít meg az alkalmazásban.
- Másik számítógépről: továbbítsa a portot SSH-n (`ssh -L 7884:127.0.0.1:7884 <this computer>`), és ott ugyanazt a parancsot használja.

### Animelista szinkronizálása
- Beállítások → Keresés és szolgáltatások → Animelista szinkronizálása: kapcsolja össze az AniListet és / vagy a MyAnimeListet. Ha egy, az **Anime** csoportba tartozó webhelyen egy részt végignéz (vagy a stáblista alatt továbblép a következőre), az a listáján megnézettként jelölődik: a haladás csak előre mozdul, a befejezett sorozathoz nem nyúl, az utolsó rész pedig befejezettnek jelöli.
- A sorozatot szigorúan cím és évad alapján párosítja; ha a párosítás nem biztos, semmit nem változtat.
- Mindkét szolgáltatáshoz API-ügyfélazonosító (client ID) kell: AniList: anilist.co/settings/developer (átirányítási URL `https://anilist.co/api/v2/oauth/pin`), MyAnimeList: myanimelist.net/apiconfig (típus „other”, átirányítási URL `http://localhost/allstreams`). A bejelentkezés az alkalmazás egy kis ablakában történik.
- A tokenek ezen a számítógépen maradnak (`accounts.json`, ahol lehet, a rendszer kulcstartójával titkosítva), és nem részei a biztonsági mentéseknek és a szinkronfájlnak.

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

Töltse le a rendszerének megfelelő csomagot a [legújabb kiadásból](https://github.com/tanaydin/AllStreams/releases/latest):

| Platform | Csomag |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` vagy `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (telepítő; arm64-hez is) vagy `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) vagy `-mac-x64.dmg` (Intel) |

macOS-en Homebrew-val:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windowson Scoop-pal vagy wingettel:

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

A macOS-alkalmazás még nincs hitelesítve (notarizálva): ha a macOS azt jelzi, hogy sérült, futtassa egyszer a `xattr -dr com.apple.quarantine /Applications/AllStreams.app` parancsot.

---

## Frissítések

- Indításkor és naponta egyszer az alkalmazás lekérdezi a GitHubtól a legújabb kiadást (ez a Beállítások → Frissítések alatt kikapcsolható; az ottani, a Névjegy ablakban és a menüben található „Frissítések keresése” azonnal ellenőriz). Az értesítés megmutatja a kiadási megjegyzéseket, és felkínálja a Frissítés / Később / Verzió kihagyása / Letöltési oldal lehetőséget.
- A **Windows-telepítő és a Linux AppImage** a háttérben letölti a frissítést, és újraindításkor telepíti.
- **A macOS, a `.deb` és a hordozható `.exe`** is az alkalmazáson belül frissül: az új csomag letöltődik; a macOS-alkalmazás és az `.exe` kilépéskor cserélődik, majd újraindul (nem írható mappánál a rendszer rendszergazdai jelszót kér; a Letöltések mappából közvetlenül futtatott alkalmazás az Alkalmazások mappába települ), a `.deb` pedig a rendszer jelszókérése után települ. Ha egy frissítés nem telepíthető, az alkalmazás az Újra vagy a letöltési oldal lehetőséget kínálja; Homebrew esetén a `brew upgrade --cask allstreams` is működik.
- A **webhelylista** minden platformon új verzió nélkül frissül (lásd [Webhelyek](#webhelyek)).

---

## Fejlesztés és buildelés

Követelmények: Node.js 20+ és npm. Pull request küldése előtt olvassa el a [CONTRIBUTING.md](../CONTRIBUTING.md) fájlt.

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

A GitHub Actions (`.github/workflows/build.yml`) mindkét tesztcsomagot lefuttatja, majd Linux-, Windows- és macOS-csomagokat készít. A `main` ágra történő push kiadást tesz közzé, ha a `package.json` fájlban szereplő verzióhoz még nincs `v<version>` címke (kiadáshoz emelje a verziószámot); egy `v*` címke push-olása szintén kiadást tesz közzé. A kiadási megjegyzések a „Release x.y.z” commit üzenetéből és az előző címke óta készült commitokból állnak össze (`scripts/release-notes.sh`), utána pedig a Homebrew tap, a Scoop bucket és a winget is frissül ([packaging/README.md](../packaging/README.md)).

A `.github/workflows/sites.yml` futtatja a heti webhelylista-ellenőrzést (`node scripts/site-report.js`; a `--apply` kapcsolóval a lista helyben szerkeszthető).

### Környezeti változók

| Változó | Leírás |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 mérési azonosító (opcionális) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API titok (opcionális) |
| `ALLSTREAMS_USER_DATA` | Másik adatmappa használata (a tesztek használják) |

Ha mindkettő üres, az analitika teljesen ki van kapcsolva, és a felhasználó soha nem kap kérdést. Ezek a `src/data/analytics.local.json` fájlban is tárolhatók (`{ "measurementId": "…", "apiSecret": "…" }`), amelyet a git figyelmen kívül hagy; CI-ben a `ALLSTREAMS_GA_ID` és `ALLSTREAMS_GA_SECRET` titkokból származnak.

---

## Adatmappa, szinkronizálás és biztonsági mentés

Minden adat a felhasználói adatmappában található (a fejlesztői és a csomagolt buildek közösen használják):

| Platform | Hely |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Profilonkénti fájlok: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (megjegyzett keresések), `accounts.json` (AniList / MyAnimeList bejelentkezés, soha nem szinkronizálódik és nem kerül biztonsági mentésbe).
Globális fájlok: `profiles.json` (profilok és szülői felügyeleti PIN-hash-eik), `site-list.json` (a GitHubról letöltött webhelylista), `site-health.json`, `site-overrides.json` (költözött webhelyek domainjei), `search-templates.json` (keresési sablon gyorsítótár), `sync.json` (ennek a számítógépnek a szinkronizálási mappája), `analytics-id.json`, `mcp.json` (ennek a számítógépnek a távvezérlési tokenje), `mcp-cert.pem` / `mcp-key.pem` (a HTTPS-tanúsítványa és privát kulcsa, ezen a számítógépen készült).
Az alapértelmezett profil magát a mappát használja; a többi profil a `profiles/<id>/` mappában található.

**Szinkronizálás:** Beállítások → Adatok és szinkronizálás → Mappa választása…: minden számítógépen válasszon egy mappát, amelyet a Dropbox, az iCloud Drive, a OneDrive, a Syncthing vagy egy hasonló szolgáltatás szinkronban tart. Az aktív profil kedvencei, könyvtára, előzményei, sorozatai, statisztikái és beállításai változáskor `AllStreams-sync.json` néven íródnak oda (a többi profil: `AllStreams-sync-<name>.json`). Ha egy számítógép egy másik által írt újabb adatokat talál, megkérdezi, hogy betöltse-e őket (az alkalmazás újraindul), vagy megtartsa a sajátjait. Az utolsó webhely és oldal számítógépenként külön marad.

**Biztonsági mentés:** Beállítások → Adatok és szinkronizálás → Biztonsági mentés → Exportálás… / Importálás…. Az aktív profil beállításai, kedvencei, könyvtára, előzményei és statisztikái az `allstreams-backup-YYYY-MM-DD.json` fájlba íródnak. Az importálás megerősítést kér, és újraindítja az alkalmazást.

---

## Adatvédelem

- A névtelen használati statisztikákhoz a **Google Analytics 4** szolgáltatást használjuk. Ez **opcionális**: alapértelmezetten be van kapcsolva, és a beállításokban bármikor kikapcsolható. A GA4-azonosítók nélkül készült buildek soha nem küldenek semmit.
- Elküldött adatok: eseménynevek és durva értékek (oldal neve, verzió, nyelv, platform) egy véletlen ügyfélazonosítóval (UUID). Két perc tényleges lejátszás után a film egyszer elküldésre kerül oldalmegtekintésként **„Film címe (év)”** címmel (az év az oldalról, vagy kulcs megadása esetén a TMDB-ből származik), minden alkalommal új véletlen azonosítóval és a valódi helyett rögzített címmel, így a címek megszámolhatók, de soha nem köthetők hozzád vagy egymáshoz.
- **Ország:** a rendszer régióbeállításából (például `HU`), nem az IP-címből; a használati eseményekkel és hibajelentésekkel együtt küldjük, filmcímekkel soha.
- A **hibajelentések** ugyanazzal a hozzájárulással kerülnek elküldésre: a nem kezelt hibák és az összeomlott folyamatok `app_error` eseményként mennek el a hiba típusával, a fájlútvonalaktól, címektől, e-mail-címektől és azonosítóktól megtisztított első sorával, azzal, hogy az alkalmazás kódjában hol történt, valamint a verzióval és a platformmal. Ugyanaz a hiba futásonként egyszer kerül elküldésre, futásonként legfeljebb 10.
- Az analitikai kérések saját munkamenetet használnak, elkülönítve a webhelyeket védő hirdetésblokkolótól.
- **TMDB** (csak saját kulccsal): a keresett szöveg, a követett sorozatok neve (az új epizódok kereséséhez) és a megtekintett cím (a hivatalos szolgáltatásokhoz) a TMDB-hez kerül, mint bármely TMDB-alkalmazásnál.
- URL-eket és keresett szöveget **soha** nem küld az analitikának. A megjegyzett keresések, a megtekintési előzmények és a statisztika ezen a számítógépen maradnak, és a beállításokban kikapcsolhatók.
- **AniList / MyAnimeList** (csak az összekapcsolásuk után): az anime sorozat neve és a befejezett rész az adott szolgáltatáshoz kerül, hogy frissüljön a listája.

---

## Webhely hozzáadása

Adjon egy sort a `src/data/sites.js` fájlhoz:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: csoportazonosító; megjelenített neve a nyelvi fájlok `group_<id>` kulcsa.
- `domains`: maga a webhely és tükördomainjei; a navigáció csak ezekre engedélyezett.

Miután a `main` ágra került, a telepített alkalmazások hat órán belül, kiadás nélkül megkapják az új webhelyet.

---

## Nyelv hozzáadása

1. Másolja a `src/locales/en.json` fájlt `src/locales/<code>.json` néven.
2. Fordítsa le az értékeket (a kulcsokat hagyja változatlanul).
3. Indítsa újra az alkalmazást; a nyelv automatikusan megjelenik a beállításokban.

---

## Licenc

MIT, lásd [LICENSE](../LICENSE).

> Az AllStreams csupán egy böngésző; nem tárol és nem terjeszt semmilyen tartalmat. A felsorolt harmadik féltől származó webhelyek felelősek a tartalmukért és annak jogszerűségéért. A felhasználók felelősek saját országuk törvényeinek betartásáért.
