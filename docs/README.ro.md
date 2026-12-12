# AllStreams

**Un browser desktop care adună sute de site-uri de filme, seriale, anime și transmisiuni live într-o singură fereastră și blochează ferestrele pop-up, redirecționările și reclamele.**

Construit pe Electron; rulează pe Linux, Windows și macOS. Lista de site-uri este compilată din [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Ecranul principal](screenshots/where-to-watch.png)

---

## Cuprins

- [Puncte forte](#puncte-forte)
- [Capturi de ecran](#capturi-de-ecran)
- [Comenzi rapide de la tastatură](#comenzi-rapide-de-la-tastatură)
- [Funcții în detaliu](#funcții-în-detaliu)
- [Instalare](#instalare)
- [Actualizări](#actualizări)
- [Dezvoltare și compilare](#dezvoltare-și-compilare)
- [Folderul de date, sincronizarea și copia de rezervă](#folderul-de-date-sincronizarea-și-copia-de-rezervă)
- [Confidențialitate](#confidențialitate)
- [Adăugarea unui site](#adăugarea-unui-site)
- [Adăugarea unei limbi](#adăugarea-unei-limbi)
- [Licență](#licență)

---

## Puncte forte

| | |
|---|---|
| 🛡️ **Protecție împotriva pop-up-urilor și reclamelor** | Ferestrele noi/pop-up-urile, redirecționările către site-uri străine și cererile de reclame/trackere sunt blocate. |
| 🎞️ **Descoperă** | Filme și seriale în tendințe, populare, noi și cele mai apreciate din TMDB, plus sugestii pe baza a ceea ce ai vizionat. |
| 🔎 **Căutare pe toate site-urile** | Caută un film sau un serial pe sute de site-uri deodată; rezultatele sunt afișate pe site sau grupate după titlu, cu filtre de an, tip și gen. |
| 📍 **Unde se poate viziona** | Alege o potrivire TMDB și vezi în timp real ce site-uri au filmul, inclusiv alte versiuni și continuări, plus serviciile oficiale de streaming care îl oferă în țara ta. |
| 🗂️ **File** | Ține mai multe site-uri sau filme deschise unul lângă altul; clic de mijloc sau `Ctrl`+clic pe un rezultat pentru a-l deschide într-o filă nouă. |
| ⌨️ **Paletă de comenzi** | `Ctrl+P` găsește orice site, film salvat, playlist, intrare din istoric, profil sau comandă tastând câteva litere. |
| ⏯️ **Continuă de unde ai rămas** | Fiecare film/episod vizionat este înregistrat, poziția video este salvată la fiecare 5 secunde și restaurată când pagina se redeschide. |
| 📚 **Bibliotecă** | Lista De vizionat mai târziu, playlisturi cu elemente de pe site-uri diferite, serialele pe care le urmărești, istoricul vizionărilor și statisticile de vizionare. |
| 📥 **Import watchlist** | Adu-ți watchlistul din Letterboxd, IMDb sau Trakt (CSV) și află unde poți viziona fiecare titlu. |
| 🔔 **Episoade noi** | Serialele pe care le urmărești sunt verificate pe TMDB; un episod nou este marcat în bibliotecă și anunțat printr-o notificare. |
| 💬 **Subtitrări** | Încarcă un fișier de subtitrare local sau caută pe OpenSubtitles (cu propria cheie) și afișează-l peste videoclipul oricărui site. |
| ⏩ **Sari peste intro** | Apasă butonul „Sari peste intro” al site-ului; `Ctrl+.` sare manual 85 de secunde. |
| ✕ **Închiderea ferestrelor pop-up** | Închide ferestrele pop-up ale site-ului care se deschid singure (bun venit, Discord, domeniu nou…); `Ctrl+Shift+X` o închide pe oricare alta. |
| 🎹 **Taste media** | Tastele redare/pauză, următorul și anteriorul de pe tastatură sau căști controlează videoclipul, chiar și cu aplicația în fundal. |
| ⏭️ **Episodul următor automat** | În timpul genericului de final, episodul următor pornește după o numărătoare inversă de 10 secunde; când pagina nu are buton „următorul”, se încearcă adresa episodului următor. |
| 🔊 **Amplificarea și egalizarea volumului** | `Ctrl+↑` peste 100% amplifică videoclipurile încete până la 300%; egalizarea face dialogurile încete mai tari și scenele zgomotoase mai blânde. |
| 🎌 **Sincronizarea listei de anime** | Episoadele terminate pe site-urile de anime sunt marcate ca vizionate pe AniList sau MyAnimeList. |
| 🌐 **DNS securizat și proxy** | DNS prin HTTPS (Cloudflare, Google, Quad9, AdGuard sau propriul tău server) ocolește blocările la nivel de DNS; un proxy HTTP / SOCKS poate transporta traficul site-urilor. |
| 🤖 **Control de la distanță (MCP)** | Claude și alți clienți MCP de pe acest computer pot căuta, deschide pagini, schimba filele și controla playerul. |
| 🔗 **Linkuri allstreams://** | Copiază un link către orice pagină; deschis în altă parte, o afișează în AllStreams într-o filă nouă. |
| 🌙 **Temporizator de oprire** | Pune videoclipul pe pauză (sau închide aplicația) după 15–120 de minute sau când se termină videoclipul curent. |
| ⭐ **Favorite** | Deschide site-urile favorite cu o singură tastă: `Ctrl+1…9`. |
| 🖼️ **Imagine în imagine și mini player** | Mută videoclipul într-o fereastră PiP sau micșorează aplicația într-o fereastră mică, mereu deasupra. |
| 👥 **Profiluri** | Favorite, bibliotecă, istoric, setări și autentificări pe site-uri (cookie-uri) separate pentru fiecare persoană. |
| 🔒 **Control parental** | Un PIN pentru fiecare profil protejează setările și ascunde grupurile de site-uri alese. |
| 🎨 **Teme** | Întunecată, luminoasă sau după sistem. |
| 🩺 **Verificarea stării site-urilor** | Detectează site-urile căzute sau mutate pe un domeniu nou; actualizează un site mutat cu un singur clic. |
| 🎬 **Integrare TMDB** | Cu propria cheie TMDB, căutarea afișează postere, anul, nota și rezumatul. |
| 🌍 **26 de limbi** | 26 de limbi pentru interfață; limba sistemului este detectată automat. |
| ☁️ **Sincronizare** | Păstrează favoritele, biblioteca, istoricul și setările la fel pe toate computerele tale printr-un folder sincronizat de Dropbox, iCloud Drive, OneDrive sau Syncthing. |
| 💾 **Copie de rezervă** | Exportă / restaurează datele profilului într-un singur fișier JSON. |
| 🔄 **Actualizări** | Aplicația caută versiuni noi pe GitHub, arată ce s-a schimbat și, cu acordul tău, se actualizează în aplicație. Lista de site-uri se actualizează fără versiune nouă. |

---

## Capturi de ecran

### Ecranul principal
Pagina filmului, deschisă din căutare: ferestrele pop-up, redirecționările și reclamele sunt blocate; bara de instrumente conține caseta de căutare, selectorul de site, biblioteca, salvarea, imaginea în imagine, mini playerul, subtitrările, temporizatorul de oprire și favoritele.

![Ecranul principal](screenshots/main.png)

### Căutare pe mai multe site-uri
Căutarea începe cu site-urile favorite și se extinde la toate site-urile activate. Include filtre de grup, căutări recente, filtre de an / tip / gen, vizualizările „După site / După titlu” și vizualizarea „unde se poate viziona”.

![Căutare](screenshots/search.png)

### Unde se poate viziona
Dă clic pe o potrivire TMDB pentru a vedea ce site-uri o au, în timp real, în timp ce căutarea rulează, cu timpul de răspuns al fiecărui site. Alți ani și continuările sunt etichetate. Filtrele de an, tip și gen stau deasupra rezultatelor.

![Unde se poate viziona](screenshots/where-to-watch.png)

### Paletă de comenzi
`Ctrl+P`: tastează câteva litere pentru a sări la un site, film salvat, playlist, intrare din istoric, profil sau comandă.

![Paletă de comenzi](screenshots/palette.png)

### Bibliotecă
Continuă vizionarea (cu poziția de reluare), De vizionat mai târziu, Istoric, Seriale, Descoperă, Statistici și playlisturi.

![Bibliotecă](screenshots/library.png)

### Seriale
Fiecare serial urmărit, cu ultimul episod, un buton „Episodul următor” și eticheta „Nou” când a apărut un episod mai recent (TMDB).

![Seriale](screenshots/series.png)

### Calendarul lansărilor
Episoadele serialelor tale apărute în ultima săptămână și cele programate în următoarele două luni, zi de zi.

![Calendarul lansărilor](screenshots/calendar.png)

### Descoperă
Recomandări „Pentru tine” din istoricul vizionărilor, plus listele în tendințe, populare, noi și cele mai apreciate de pe TMDB.

![Descoperă](screenshots/discover.png)

### Statistici de vizionare (tema luminoasă)
Timpul de vizionare din această săptămână și total, videoclipuri terminate, zile consecutive, ultimele 7 zile și cele mai vizionate site-uri.

![Statistici](screenshots/statistics.png)

### Setări
Grupate în carduri, cu navigare laterală: General (profiluri, limbă, temă, pornire), Redare, Căutare și servicii (căutări simultane, cheile TMDB și OpenSubtitles), Site-uri (grupuri, site-uri individuale, verificarea stării), Confidențialitate și siguranță (istoric, statistici, control parental), Date și sincronizare (folderul de sincronizare, copie de rezervă) și Actualizări.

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
| `Alt + ←` | Înapoi (la începutul unei pagini deschise din rezultatele căutării: înapoi la rezultate) |
| `Alt + →` | Înainte |
| `F5` | Reîncarcă |
| `Ctrl + PageUp` | Site-ul anterior |
| `Ctrl + PageDown` | Site-ul următor |
| `Ctrl + T` | Filă nouă (cu site-ul curent) |
| `Ctrl + W` | Închide fila |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Fila următoare / anterioară |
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
| `Ctrl + Shift + U` | Subtitrări |
| `Ctrl + Shift + X` | Închide fereastra pop-up din față |
| `Ctrl + Shift + N` | Pornește / oprește egalizarea volumului |

### Player video

Acestea funcționează cât timp site-ul are focusul, pe videoclipul principal al paginii (chiar și într-un iframe):

| Comandă rapidă | Acțiune |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Derulează înainte / înapoi 10 secunde |
| `Ctrl + ↑` / `Ctrl + ↓` | Volum mai tare / mai încet; peste 100% volumul este amplificat până la 300% |
| `Ctrl + ]` / `Ctrl + [` | Mai rapid / mai lent (pași de 0,25×) |
| `Ctrl + \` | Viteză normală |
| `Ctrl + Space` | Redare / pauză |
| `Ctrl + .` | Sari 85 de secunde (intro) |

Funcționează și tastele media ale tastaturii și căștilor, chiar și când AllStreams este în fundal (cât timp pagina are un videoclip): **redare/pauză**, **următorul** (următorul element din playlist, altfel următorul episod al paginii) și **anteriorul** (elementul anterior din playlist, altfel 10 secunde înapoi).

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
| ↩ Rezultate | Înapoi la rezultatele căutării (apare pe o pagină deschisă din ele) |
| `‹` selector de site `›` | Site-ul anterior / lista de site-uri / site-ul următor |
| ＋ | Filă nouă |
| 📚 | Bibliotecă |
| 🔖 | Salvează această pagină |
| ⧉ | Imagine în imagine |
| ▣ | Mini player |
| 💬 | Subtitrări |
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
- Favoritele sunt căutate primele, apoi toate celelalte site-uri activate, începând cu cele care funcționează cel mai bine pe acest computer: cât de des a răspuns un site, dacă a avut rezultate și cât de repede, învățat din căutările anterioare (cele recente contează cel mai mult). Ține cursorul pe numele unui site pentru a-i vedea cifrele.
- Numărul de site-uri căutate simultan este reglabil (1–32, implicit 6; schimbarea se aplică și căutării în curs).
- Grupurile de căutat pot fi alese din ecranul de căutare.
- Rezultatele pot fi afișate **după site** sau **grupate după titlu**.
- Repetarea unei căutări îi afișează instantaneu rezultatele. Ultimele 30 de căutări sunt listate pe ecranul de căutare; dă clic pe una pentru a reveni la rezultatele ei. Cu **Ține minte căutările** (Setări → Confidențialitate și siguranță, activat implicit) ultimele 20 de căutări terminate și rezultatele lor sunt păstrate și după închiderea aplicației; dezactivarea opțiunii sau „Șterge” le elimină.
- **Înapoi la rezultate:** o pagină deschisă din rezultate afișează „↩ Rezultate” în bara de instrumente, iar `Alt+←` pe prima ei pagină revine și el acolo: rezultate, filtre și poziția de derulare exact cum le-ai lăsat.
- Clic de mijloc sau `Ctrl`+clic pe un rezultat pentru a-l deschide într-o filă nouă și a păstra rezultatele în fața ta.
- O căutare poate fi oprită oricând.
- **Ce rulează acum:** o casetă de căutare goală propune, selectat, numele filmului sau serialului deschis pe pagină: Enter îl caută pe celelalte site-uri, tastarea îl înlocuiește.
- **Filtre:** intervalul de ani se aplică potrivirilor TMDB și rezultatelor de pe site-uri al căror titlu conține un an (rezultatele fără an rămân vizibile); tipul (film / serial) și genul filtrează potrivirile TMDB.
- **Unde se poate viziona:** dă clic pe o potrivire TMDB pentru a lista site-urile care au acel film, actualizate în timp real în timp ce căutarea rulează. Potrivirile exacte (același titlu, anul ± 1) vin primele, cu favoritele înainte; apoi alți ani (refaceri, etichetate „alt an”) și continuările (titlul începe cu titlul filmului, etichetate „înrudit”).
- **Servicii oficiale:** vizualizarea „Unde se poate viziona” listează și serviciile de streaming care oferă titlul în țara ta (abonament, gratuit, cu reclame, închiriere, cumpărare), cu un link către TMDB. Datele vin de la JustWatch prin TMDB; țara provine din setarea de regiune a sistemului. Necesită propria cheie TMDB; se poate dezactiva din setări.
- Orice rezultat poate fi adăugat din meniul său la De vizionat mai târziu sau într-un playlist.

### Descoperă
- Bibliotecă → Descoperă: Pentru tine (sugestii pe baza a ceea ce ai vizionat), În tendințe, Populare, Noi și Cele mai apreciate, pentru filme sau seriale, cu filtru de gen. Necesită propria cheie TMDB.
- Dă clic pe un titlu pentru a vedea unde se poate viziona.

### Seriale
- Paginile de episoade sunt recunoscute (S02E05, „sezonul 2 episodul 5”...), iar serialul apare în Bibliotecă → Seriale cu ultimul episod vizionat și un link către următorul.
- **Episoade noi:** cu o cheie TMDB, serialele pe care le urmărești sunt verificate de câteva ori pe zi. Când a fost difuzat un episod mai nou decât cel la care ai ajuns, este etichetat „Nou” în Bibliotecă → Seriale și se afișează o singură dată o notificare. Se poate dezactiva din setări.
- **Calendarul lansărilor:** Bibliotecă → Calendar arată, zi de zi, episoadele serialelor urmărite apărute în ultima săptămână și cele programate în următoarele două luni (date TMDB, folosește verificarea episoadelor noi). Un episod apărut se deschide de unde ai rămas.

### Subtitrări
- `Ctrl+Shift+U` sau 💬: încarcă un fișier local `.srt` / `.vtt` sau caută pe [OpenSubtitles](https://www.opensubtitles.com/consumers) cu propria cheie API și afișează subtitrarea peste videoclipul paginii, chiar și într-un iframe. Sincronizarea în timp poate fi decalată.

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
- **Watchlist:** importă exportul CSV al watchlistului tău din Letterboxd, IMDb sau Trakt (se citesc coloanele titlu și an, duplicatele sunt omise). Dă clic pe un titlu pentru a-l căuta pe toate site-urile în vizualizarea „Unde se poate viziona”.

### Site-uri
- **Peste 480 de site-uri** grupate în filme și seriale, anime, desene animate, drame asiatice, TV live, sport live, reluări sportive, clasice, arhive de filme, indie, vizionări în grup și altele.
- Grupurile sau site-urile individuale pot fi dezactivate din setări.
- **La pornire deschide:** primul favorit, ultimul site, ultima pagină sau primul site din listă.
- **Lista se actualizează singură:** aplicațiile instalate descarcă `src/data/sites.js` de pe GitHub la fiecare 6 ore (citit ca date, niciodată executat, verificat intrare cu intrare) și folosesc imediat noua listă, fără repornire; nu este nevoie de o versiune nouă.
- **Verificare săptămânală:** un workflow GitHub Actions compară lista cu [fmhy.net/video](https://fmhy.net/video) în fiecare luni, testează fiecare site și deschide un pull request care adaugă site-urile noi, mută domeniile schimbate și le elimină pe cele moarte.

### Verificarea stării site-urilor
- Rulează la cerere din setări sau automat o dată pe zi (la 1 minut după pornire).
- Verifică fiecare site într-o sesiune separată, cu 24 cereri paralele: **ok**, **căzut** sau **mutat** (redirecționează către un domeniu străin).
- Site-urile aflate în spatele verificărilor Cloudflare sunt considerate funcționale.
- Un site mutat este trecut pe noul domeniu cu un singur clic.
- Lângă fiecare site apare timpul de răspuns (cu redirecționări): verde sub 1 s, portocaliu peste 3 s. Site-urile căzute sau mutate pot fi dezactivate cu un clic, cu anulare posibilă timp de 10 secunde.

### Player
- **Imagine în imagine:** PiP nativ pentru videoclipul principal al paginii; revine la mini player când site-ul refuză.
- **Mini player:** fereastra se micșorează într-un colț al ecranului și rămâne deasupra; apasă din nou pentru a o restaura.
- **Controale de la tastatură:** derulare, volum, viteză și redare/pauză pentru videoclipul principal (vezi [Player video](#player-video)).
- **Amplificarea volumului:** la 100%, `Ctrl+↑` continuă la 125%, 150%… până la 300% prin Web Audio; `Ctrl+↓` retrage mai întâi amplificarea. Playerele care transmit de la altă adresă fără permisiune pentru asta (CORS) sunt lăsate în pace, deoarece amplificarea le-ar amuți; o notificare spune acest lucru.
- **Egalizarea volumului:** Setări → Redare → Egalizează volumul (sau `Ctrl+Shift+N`) trece videoclipul printr-un compresor: dialogurile încete mai tari, exploziile mai blânde. Dezactivată implicit.
- **Sari peste intro:** butonul „Sari peste intro” (rezumat, generic) al site-ului este apăsat automat; `Ctrl+.` sare manual 85 de secunde. Poate fi dezactivat din setări.
- **Închiderea ferestrelor pop-up:** ferestrele pe care un site le deschide singur (bun venit, Discord / Telegram, domeniu nou, avertismente despre blocarea reclamelor) sunt închise cu propriul buton de închidere; cele deschise de tine, playerul și casetele de căutare nu sunt atinse, iar linkurile spre exterior nu sunt apăsate niciodată. Se poate dezactiva din setări. `Ctrl+Shift+X` (și din paleta de comenzi) închide manual fereastra pop-up din față, chiar și pe una pe care verificarea automată o lasă în pace; dacă butonul ei de închidere nu face nimic, este ascunsă. Un strat pus peste video (o reclamă sau un anunț peste player) este închis și el cu propriul buton; controalele playerului nu sunt atinse niciodată.
- **Taste media:** redare/pauză, următorul și anteriorul pe tastatură sau căști (vezi [Player video](#player-video)).
- **Episodul următor automat:** aproape de final, pagina și cadrele playerului sunt căutate pentru un link „episodul următor”; acesta este urmat după o numărătoare inversă de 10 secunde, care poate fi anulată sau sărită („Redă acum”). Pe paginile de episod numărătoarea începe în timpul genericului de final: implicit cu 60 de secunde înainte de final (Setări → Redare → Numărătoare inversă pentru episodul următor: chiar la final, 30, 60, 90 sau 120 de secunde); celelalte videoclipuri așteaptă ultimele 15 secunde. Când pagina nu are link către episodul următor, adresa acestuia este dedusă din cea curentă (numărul episodului + 1) și oferită doar dacă site-ul răspunde la ea. Dacă pleci în timpul genericului, episodul tot este considerat vizionat. Poate fi dezactivat din setări.
- **Temporizator de oprire:** 15, 30, 45, 60, 90 sau 120 de minute, sau „Când se termină acest video”; „+10 min” îl prelungește. O notificare apare cu un minut înainte. La final, videoclipul se pune pe pauză și se iese din ecranul complet, sau aplicația se închide (setare). Episodul următor automat este suspendat cât timp temporizatorul așteaptă finalul videoclipului și timp de 5 minute după declanșare.

### File
- `Ctrl+T` sau ＋ deschide o filă nouă cu site-ul curent; un clic de mijloc sau `Ctrl`+clic pe un rezultat al căutării, un element din bibliotecă sau un serial îl deschide într-o filă nouă. Până la 10 file.
- Cu mai mult de o filă, sub bara de instrumente apare o bandă de file: clic pentru a comuta, clic de mijloc sau ✕ pentru a închide (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` pentru a trece de la una la alta. Cu o singură filă fereastra arată ca înainte.
- Când părăsești o filă, videoclipul ei este pus pe pauză. Restul (continuă vizionarea, istoric, subtitrări, episodul următor, săritul introului) urmează fila din față.
- Fiecare filă merge doar pe domeniile propriului site.

### Linkuri allstreams://
- Meniul de salvare 🔖 are **Copiază linkul AllStreams**: `allstreams://open?url=…`. Deschis într-un browser sau într-un chat pe un computer cu AllStreams, afișează pagina într-o filă nouă.
- De asemenea `allstreams://search?q=…` (caută pe toate site-urile) și `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` („unde vizionez”).
- Se deschid doar paginile site-urilor din listă; un site ascuns de controlul parental nu se deschide.

### Rețea
- **DNS securizat:** Setări → Rețea → DNS securizat (DNS prin HTTPS): Cloudflare, Google, Quad9, AdGuard (blochează și domeniile de reclame) sau propria ta adresă DNS-over-HTTPS. Adresele site-urilor sunt atunci căutate criptat, ceea ce ocolește blocarea DNS a furnizorului de internet. Se aplică întregii aplicații deodată.
- **Proxy:** `scheme://host:port` cu http, https, socks4 sau socks5 (de exemplu Tor la `socks5://127.0.0.1:9050`). Transportă traficul site-urilor, al căutării, al verificării site-urilor, al TMDB și al actualizărilor. Gol = conexiune directă.

### Control de la distanță (MCP)
- Setări → Rețea → **Control de la distanță (MCP)** pornește un server [MCP](https://modelcontextprotocol.io) integrat, astfel încât Claude (Claude Code, Claude Desktop) sau orice alt client MCP să poată conduce aplicația: „găsește Dune și redă-l”, „pauză”, „cât a mai rămas din episodul ăsta?”.
- Conexiunea este **HTTPS**, cu un certificat creat pe acest computer (`mcp-cert.pem` în folderul de date; amprenta sa SHA-256 apare în setări, la „Certificat”). Claude Code trebuie să aibă încredere în el prin `NODE_EXTRA_CA_CERTS`.
- **Copiază comanda Claude Code** copiază două linii, de exemplu pe Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Pune prima linie în profilul shellului (`~/.bashrc`, `~/.zshrc`; pe Windows este o linie `setx`, rulată o singură dată), deschide un terminal nou și rulează a doua linie. Dacă folosești deja `NODE_EXTRA_CA_CERTS` pentru alt certificat, pune ambele certificate într-un singur fișier.
- Instrumente:

  | Instrument | Ce face |
  |---|---|
  | `search` | Caută pe toate site-urile și returnează paginile găsite (titlu, site, URL) |
  | `open` | Deschide o pagină din rezultate / bibliotecă sau un site după nume; opțional într-o filă nouă |
  | `tabs` | Listează, comută, deschide și închide file |
  | `player` | Redare, pauză, derulare, volum (inclusiv amplificare), viteză, episodul următor, picture-in-picture, mini player |
  | `now_playing` | Fila activă: site, titlu, adresă, sezon / episod, poziție și durată |
  | `library` | Continuă vizionarea, de văzut mai târziu, seriale (cu adresa episodului următor), istoric, playlisturi |
  | `subtitles` | Caută pe OpenSubtitles (cheia ta), afișează o subtitrare peste videoclip, le dezactivează |
  | `sleep_timer` | Pornește temporizatorul de somn, îl setează pe „la finalul acestui videoclip”, îl anulează sau îi citește starea |
- **Siguranță:** dezactivat implicit. Ascultă doar pe `127.0.0.1`, prin TLS; fiecare cerere are nevoie de token (**Token nou** îl înlocuiește), trebuie să indice acest computer drept host și nu poate veni de la o pagină web (cererile din browser sunt refuzate). Se deschid doar site-urile din listă, niciodată o adresă oarecare; grupurile ascunse de controlul parental lipsesc din orice răspuns și nu pot fi deschise; setările, profilurile și PIN-ul nu pot fi schimbate pe această cale. Fiecare comandă afișează o notificare în aplicație.
- De pe alt computer: redirecționează portul prin SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) și folosește aceeași comandă acolo.

### Sincronizarea listei de anime
- Setări → Căutare și servicii → Sincronizarea listei de anime: conectează AniList și / sau MyAnimeList. Când un episod de pe un site din grupul **Anime** este vizionat până la capăt (sau părăsit în timpul genericului pentru următorul), este marcat ca vizionat în lista ta: progresul merge doar înainte, un serial terminat este lăsat în pace, iar ultimul episod îl marchează ca finalizat.
- Serialul este potrivit strict după titlu și sezon; când potrivirea nu este sigură, nu se schimbă nimic.
- Fiecare serviciu are nevoie de un ID de client API: AniList la anilist.co/settings/developer (URL de redirecționare `https://anilist.co/api/v2/oauth/pin`), MyAnimeList la myanimelist.net/apiconfig (tip „other”, URL de redirecționare `http://localhost/allstreams`). Autentificarea se face într-o fereastră mică a aplicației.
- Tokenurile rămân pe acest computer (`accounts.json`, criptat cu portcheiul sistemului acolo unde este disponibil) și nu fac parte din copiile de rezervă sau din fișierul de sincronizare.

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

Descarcă pachetul pentru sistemul tău din [cea mai recentă versiune](https://github.com/tanaydin/AllStreams/releases/latest):

| Platformă | Pachet |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` sau `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (program de instalare; și pentru arm64) sau `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) sau `-mac-x64.dmg` (Intel) |

macOS cu Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows cu Scoop sau winget:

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

Aplicația pentru macOS nu este încă notarizată: dacă macOS spune că este deteriorată, rulează o singură dată `xattr -dr com.apple.quarantine /Applications/AllStreams.app`.

---

## Actualizări

- La pornire și o dată pe zi, aplicația cere de la GitHub cea mai recentă versiune (se poate dezactiva din Setări → Actualizări; „Caută actualizări” de acolo, din Despre și din meniu verifică imediat). Notificarea arată notele de versiune și oferă Actualizează / Mai târziu / Omite această versiune / Pagina de descărcare.
- **Programul de instalare pentru Windows și AppImage-ul pentru Linux** descarcă actualizarea în fundal și o instalează la repornire.
- **macOS, `.deb` și `.exe`-ul portabil** se actualizează și ele în aplicație: noul pachet este descărcat; aplicația macOS și `.exe`-ul sunt înlocuite la închidere și repornite (pentru un folder fără drept de scriere, sistemul cere o parolă de administrator; o aplicație pornită direct din Descărcări este instalată în Aplicații), iar `.deb`-ul este instalat după ce sistemul îți cere parola. Dacă o actualizare nu se poate instala, aplicația oferă Încearcă din nou sau pagina de descărcare; cu Homebrew poți rula și `brew upgrade --cask allstreams`.
- **Lista de site-uri** se actualizează pe toate platformele fără o versiune nouă (vezi [Site-uri](#site-uri)).

---

## Dezvoltare și compilare

Cerințe: Node.js 20+ și npm. Citește [CONTRIBUTING.md](../CONTRIBUTING.md) înainte de a trimite un pull request.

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

GitHub Actions (`.github/workflows/build.yml`) rulează ambele suite de teste, apoi compilează pachetele pentru Linux, Windows și macOS. Un push pe `main` publică un release atunci când versiunea din `package.json` nu are încă o etichetă `v<version>` (crește versiunea pentru a lansa); un push al unei etichete `v*` publică, de asemenea, un release. Notele de versiune provin din mesajul commitului „Release x.y.z” și din commiturile de după eticheta anterioară (`scripts/release-notes.sh`), iar apoi sunt actualizate tap-ul Homebrew, bucket-ul Scoop și winget ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` rulează verificarea săptămânală a listei de site-uri (`node scripts/site-report.js`; adaugă `--apply` pentru a modifica lista local).

### Variabile de mediu

| Variabilă | Descriere |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de măsurare Google Analytics 4 (opțional) |
| `ALLSTREAMS_GA_SECRET` | Secret API GA4 Measurement Protocol (opțional) |
| `ALLSTREAMS_USER_DATA` | Folosește alt folder de date (folosit de teste) |

Dacă ambele sunt goale, analiza este complet dezactivată și utilizatorul nu este întrebat niciodată. Pot fi păstrate și în `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), ignorat de git; în CI provin din secretele `ALLSTREAMS_GA_ID` și `ALLSTREAMS_GA_SECRET`.

---

## Folderul de date, sincronizarea și copia de rezervă

Toate datele se află în folderul de date al utilizatorului (comun pentru versiunea de dezvoltare și cea împachetată):

| Platformă | Locație |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Fișiere per profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (căutări ținute minte), `accounts.json` (autentificarea AniList / MyAnimeList, niciodată sincronizat sau salvat în copii de rezervă).
Fișiere globale: `profiles.json` (profilurile și hash-urile PIN-urilor de control parental), `site-list.json` (lista de site-uri descărcată de pe GitHub), `site-health.json`, `site-overrides.json` (domeniile site-urilor mutate), `search-templates.json` (cache pentru șabloanele de căutare), `sync.json` (folderul de sincronizare al acestui computer), `analytics-id.json`, `mcp.json` (tokenul de control de la distanță al acestui computer), `mcp-cert.pem` / `mcp-key.pem` (certificatul său HTTPS și cheia privată, create pe acest computer).
Profilul implicit folosește folderul însuși; celelalte profiluri se află în `profiles/<id>/`.

**Sincronizare:** Setări → Date și sincronizare → Alege dosarul…: alege pe fiecare computer un folder pe care Dropbox, iCloud Drive, OneDrive, Syncthing sau un serviciu similar îl ține sincronizat. Favoritele, biblioteca, istoricul, serialele, statisticile și setările profilului activ sunt scrise acolo ca `AllStreams-sync.json` (celelalte profiluri: `AllStreams-sync-<name>.json`) atunci când se schimbă. Când un computer găsește date mai noi scrise de altul, întreabă dacă să le încarce (aplicația repornește) sau să le păstreze pe ale sale. Ultimul site și ultima pagină rămân specifice fiecărui computer.

**Copie de rezervă:** Setări → Date și sincronizare → Copie de rezervă → Exportă… / Importă…. Setările, favoritele, biblioteca, istoricul și statisticile profilului activ sunt scrise în `allstreams-backup-YYYY-MM-DD.json`. Importul cere confirmare și repornește aplicația.

---

## Confidențialitate

- Pentru statisticile anonime de utilizare se folosește **Google Analytics 4**. Este **opțional**: este activat implicit și poate fi dezactivat oricând din setări. Versiunile compilate fără date de acces GA4 nu trimit niciodată nimic.
- Se trimit: numele evenimentelor și valori generale (numele site-ului, versiunea, limba, platforma) cu un ID de client aleatoriu (UUID). După două minute de redare reală, filmul este trimis o dată ca vizualizare de pagină cu titlul **„Titlul filmului (an)”** (anul provine din pagină sau din TMDB dacă ai setat o cheie), de fiecare dată cu un nou ID aleatoriu și cu o adresă fixă în locul celei reale, astfel încât titlurile pot fi numărate, dar niciodată asociate cu tine sau între ele.
- **Țara:** preluată din setarea de regiune a sistemului (de exemplu `RO`), nu din adresa IP; trimisă cu evenimentele de utilizare și rapoartele de erori, niciodată cu titlurile filmelor.
- **Rapoartele de erori** se trimit cu același consimțământ: erorile neprinse și procesele care s-au oprit brusc sunt trimise ca evenimente `app_error` cu tipul erorii, prima ei linie curățată de căi de fișiere, adrese, adrese de e-mail și ID-uri, locul din codul aplicației unde a apărut, versiunea și platforma. Aceeași eroare este trimisă o singură dată pe rulare, cel mult 10 pe rulare.
- Cererile de analiză folosesc o sesiune proprie, separată de blocarea reclamelor care protejează site-urile.
- **TMDB** (doar cu propria cheie): textul căutat, numele serialelor pe care le urmărești (pentru a găsi episoade noi) și titlul vizualizat (pentru serviciile oficiale) ajung la TMDB, ca în orice aplicație TMDB.
- URL-urile și textul căutărilor **nu** sunt trimise niciodată către statistici. Căutările ținute minte, istoricul și statisticile vizionărilor rămân pe acest computer și pot fi dezactivate din setări.
- **AniList / MyAnimeList** (doar după ce le conectezi): numele serialului anime și episodul pe care l-ai terminat ajung la acel serviciu, pentru a-ți actualiza lista.

---

## Adăugarea unui site

Adaugă o linie în `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID-ul grupului; numele afișat este cheia `group_<id>` din fișierele de limbă.
- `domains`: site-ul însuși și domeniile sale oglindă; navigarea este permisă doar către acestea.

Odată împins pe `main`, aplicațiile instalate preiau noul site în cel mult șase ore, fără un release.

---

## Adăugarea unei limbi

1. Copiază `src/locales/en.json` în `src/locales/<code>.json`.
2. Tradu valorile (păstrează cheile neschimbate).
3. Repornește aplicația; limba apare automat în setări.

---

## Licență

MIT, vezi [LICENSE](../LICENSE).

> AllStreams este doar un browser; nu găzduiește și nu distribuie niciun conținut. Site-urile terțe listate sunt responsabile pentru conținutul lor și legalitatea acestuia. Utilizatorii sunt responsabili pentru respectarea legilor din țara lor.
