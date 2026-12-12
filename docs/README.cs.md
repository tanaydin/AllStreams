# AllStreams

**Desktopový prohlížeč, který spojuje stovky webů s filmy, seriály, anime a živým vysíláním do jednoho okna a blokuje vyskakovací okna, přesměrování a reklamy.**

Postaveno na Electronu; běží na Linuxu, Windows a macOS. Seznam webů je sestaven z [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Hlavní obrazovka](screenshots/where-to-watch.png)

---

## Obsah

- [Hlavní přednosti](#hlavní-přednosti)
- [Snímky obrazovky](#snímky-obrazovky)
- [Klávesové zkratky](#klávesové-zkratky)
- [Funkce podrobně](#funkce-podrobně)
- [Instalace](#instalace)
- [Aktualizace](#aktualizace)
- [Vývoj a sestavení](#vývoj-a-sestavení)
- [Datová složka, synchronizace a záloha](#datová-složka-synchronizace-a-záloha)
- [Soukromí](#soukromí)
- [Přidání webu](#přidání-webu)
- [Přidání jazyka](#přidání-jazyka)
- [Licence](#licence)

---

## Hlavní přednosti

| | |
|---|---|
| 🛡️ **Ochrana před vyskakovacími okny a reklamami** | Nová okna/vyskakovací okna, přesměrování na cizí weby a požadavky reklam a sledovačů jsou blokovány. |
| 🎞️ **Objevovat** | Trendy, oblíbené, nové a nejlépe hodnocené filmy a seriály z TMDB a k tomu tipy podle toho, co jste sledovali. |
| 🔎 **Hledání na všech webech** | Vyhledá film nebo seriál na stovkách webů najednou; výsledky se zobrazují podle webu nebo sloučené podle názvu, s filtry roku, typu a žánru. |
| 📍 **Kde sledovat** | Vyberte shodu z TMDB a živě uvidíte, které weby daný film mají, včetně jiných verzí a pokračování, a navíc oficiální streamovací služby, které ho nabízejí ve vaší zemi. |
| 🗂️ **Karty** | Mějte otevřeno několik webů nebo filmů vedle sebe; prostředním kliknutím nebo `Ctrl`+kliknutím otevřete výsledek v nové kartě. |
| ⌨️ **Paleta příkazů** | `Ctrl+P` najde libovolný web, uložený film, playlist, položku historie, profil nebo příkaz po napsání několika písmen. |
| ⏯️ **Pokračujte tam, kde jste skončili** | Každý sledovaný film/díl se zaznamená, pozice videa se ukládá každých 5 sekund a po opětovném otevření stránky se obnoví. |
| 📚 **Knihovna** | Seznam Přehrát později, playlisty s položkami z různých webů, seriály, které sledujete, historie sledování a statistiky sledování. |
| 📥 **Import watchlistu** | Přeneste si watchlist z Letterboxd, IMDb nebo Trakt (CSV) a zjistěte, kde se dá každý titul sledovat. |
| 🔔 **Nové díly** | Seriály, které sledujete, se kontrolují na TMDB; nový díl se v knihovně označí a ohlásí oznámením. |
| 💬 **Titulky** | Načtěte místní soubor s titulky nebo je vyhledejte na OpenSubtitles (s vlastním klíčem) a zobrazte je přes video libovolného webu. |
| ⏩ **Přeskakování úvodů** | Klikne na vlastní tlačítko webu „Přeskočit úvod“; `Ctrl+.` ručně přeskočí 85 sekund. |
| ✕ **Zavírání vyskakovacích oken** | Zavírá vyskakovací okna webu, která se otevřou sama (uvítání, Discord, nová doména…); `Ctrl+Shift+X` zavře jakékoli jiné. |
| 🎹 **Multimediální klávesy** | Klávesy přehrát/pozastavit, další a předchozí na klávesnici nebo sluchátkách ovládají video, i když je aplikace na pozadí. |
| ⏭️ **Automaticky další díl** | Během závěrečných titulků se po 10sekundovém odpočtu spustí další díl; když stránka nemá tlačítko „další“, zkusí se adresa dalšího dílu. |
| 🔊 **Zesílení a vyrovnání hlasitosti** | `Ctrl+↑` nad 100 % zesílí tichá videa až na 300 %; vyrovnání zesílí tiché dialogy a ztiší hlučné scény. |
| 🎌 **Synchronizace seznamu anime** | Díly dokoukané na anime webech se na AniList nebo MyAnimeList označí jako zhlédnuté. |
| 🌐 **Zabezpečené DNS a proxy** | DNS přes HTTPS (Cloudflare, Google, Quad9, AdGuard nebo vlastní server) obchází blokování na úrovni DNS; provoz webů může vést přes proxy HTTP / SOCKS. |
| 🤖 **Dálkové ovládání (MCP)** | Claude a další klienti MCP na tomto počítači mohou vyhledávat, otevírat stránky, přepínat karty a ovládat přehrávač. |
| 🔗 **Odkazy allstreams://** | Zkopírujte odkaz na libovolnou stránku; otevřený jinde ji zobrazí v AllStreams v nové kartě. |
| 🌙 **Časovač vypnutí** | Pozastaví video (nebo ukončí aplikaci) po 15–120 minutách nebo po skončení aktuálního videa. |
| ⭐ **Oblíbené** | Oblíbené weby otevřete jedinou klávesou: `Ctrl+1…9`. |
| 🖼️ **Obraz v obraze a miniaturní přehrávač** | Vysuňte video do okna obraz v obraze nebo zmenšete aplikaci do malého okna, které je vždy navrchu. |
| 👥 **Profily** | Oddělené oblíbené, knihovna, historie, nastavení a přihlášení na webech (cookies) pro každou osobu. |
| 🔒 **Rodičovský zámek** | PIN pro každý profil chrání nastavení a skrývá vybrané skupiny webů. |
| 🎨 **Motivy** | Tmavý, světlý, nebo podle systému. |
| 🩺 **Kontrola webů** | Rozpozná weby, které nefungují nebo se přesunuly na novou doménu; přesunutý web aktualizuje jedním kliknutím. |
| 🎬 **Integrace TMDB** | S vlastním klíčem TMDB zobrazuje vyhledávání plakáty, rok, hodnocení a popis. |
| 🌍 **26 jazyků** | 26 jazyků rozhraní; jazyk systému se rozpozná automaticky. |
| ☁️ **Synchronizace** | Udržujte oblíbené, knihovnu, historii a nastavení stejné na všech svých počítačích pomocí složky synchronizované přes Dropbox, iCloud Drive, OneDrive nebo Syncthing. |
| 💾 **Záloha** | Export / obnovení dat profilu jako jediného souboru JSON. |
| 🔄 **Aktualizace** | Aplikace hledá nové verze na GitHubu, ukáže, co se změnilo, a po vašem souhlasu se aktualizuje přímo v aplikaci. Seznam webů se aktualizuje bez nové verze. |

---

## Snímky obrazovky

### Hlavní obrazovka
Stránka filmu otevřená z hledání: vyskakovací okna, přesměrování a reklamy jsou blokovány; panel nástrojů obsahuje vyhledávací pole, výběr webu, knihovnu, uložení, obraz v obraze, miniaturní přehrávač, titulky, časovač vypnutí a oblíbené.

![Hlavní obrazovka](screenshots/main.png)

### Hledání na více webech
Hledání začíná u vašich oblíbených webů a rozšiřuje se na všechny povolené weby. Obsahuje filtry skupin, nedávná hledání, filtry roku / typu / žánru, zobrazení „Podle webu / Podle názvu“ a zobrazení „kde sledovat“.

![Hledání](screenshots/search.png)

### Kde sledovat
Klikněte na shodu z TMDB a uvidíte, které weby ji mají, živě během hledání, s dobou odezvy každého webu. Jiné roky a pokračování jsou označeny. Filtry roku, typu a žánru jsou nad výsledky.

![Kde sledovat](screenshots/where-to-watch.png)

### Paleta příkazů
`Ctrl+P`: napište několik písmen a přejděte na web, uložený film, playlist, položku historie, profil nebo příkaz.

![Paleta příkazů](screenshots/palette.png)

### Knihovna
Pokračovat ve sledování (s pozicí pro obnovení), Přehrát později, Historie, Seriály, Objevovat, Statistiky a playlisty.

![Knihovna](screenshots/library.png)

### Seriály
Každý sledovaný seriál s posledním dílem, tlačítkem „Další díl“ a štítkem „Nový“, když vyjde novější díl (TMDB).

![Seriály](screenshots/series.png)

### Kalendář premiér
Díly vašich seriálů vydané za poslední týden a ty plánované na příští dva měsíce, den po dni.

![Kalendář premiér](screenshots/calendar.png)

### Objevovat
Doporučení „Pro vás“ podle historie sledování a seznamy trendů, populárních, nových a nejlépe hodnocených z TMDB.

![Objevovat](screenshots/discover.png)

### Statistiky sledování (světlý motiv)
Doba sledování tento týden a celkem, dokončená videa, série dní, posledních 7 dní a nejsledovanější weby.

![Statistiky](screenshots/statistics.png)

### Nastavení
Rozdělené do karet s boční navigací: Obecné (profily, jazyk, motiv, spuštění), Přehrávání, Vyhledávání a služby (souběžná hledání, klíče TMDB a OpenSubtitles), Weby (skupiny, jednotlivé weby, kontrola webů), Soukromí a zabezpečení (historie, statistiky, rodičovský zámek), Data a synchronizace (složka synchronizace, záloha) a Aktualizace.

![Nastavení](screenshots/settings.png)

### Rodičovský zámek
PIN pro každý profil; vybrané skupiny jsou při zamčení skryté a nastavení vyžaduje PIN.

![Rodičovský zámek](screenshots/parental-lock.png)

---

## Klávesové zkratky

Nabídka aplikace je skrytá, ale všechny její zkratky fungují. Na macOS použijte `Cmd` místo `Ctrl`.

### Navigace

| Zkratka | Akce |
|---|---|
| `Alt + ←` | Zpět (na začátku stránky otevřené z výsledků hledání: zpět na výsledky) |
| `Alt + →` | Vpřed |
| `F5` | Obnovit |
| `Ctrl + PageUp` | Předchozí web |
| `Ctrl + PageDown` | Další web |
| `Ctrl + T` | Nová karta (s aktuálním webem) |
| `Ctrl + W` | Zavřít kartu |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Další / předchozí karta |
| `F11` | Celá obrazovka |
| `F12` | Vývojářské nástroje (DevTools; skryté při zapnutém rodičovském zámku) |

### Oblíbené

| Zkratka | Akce |
|---|---|
| `Ctrl + D` | Přidat / odebrat aktuální web z oblíbených |
| `Ctrl + 1` … `Ctrl + 9` | Otevřít oblíbený web 1–9 |

### Hledání, knihovna a přehrávač

| Zkratka | Akce |
|---|---|
| `Ctrl + P` | Paleta příkazů |
| `Ctrl + K` | Přejít do vyhledávacího pole |
| `Ctrl + L` | Zobrazit/skrýt panel knihovny |
| `Ctrl + S` | Uložit aktuální stránku (přehrát později / přidat do playlistu) |
| `Ctrl + Shift + ←` | Předchozí položka playlistu |
| `Ctrl + Shift + →` | Další položka playlistu |
| `Ctrl + Shift + P` | Obraz v obraze |
| `Ctrl + Shift + M` | Miniaturní přehrávač |
| `Ctrl + Shift + S` | Časovač vypnutí |
| `Ctrl + Shift + U` | Titulky |
| `Ctrl + Shift + X` | Zavřít vyskakovací okno v popředí |
| `Ctrl + Shift + N` | Zapnout / vypnout vyrovnání hlasitosti |

### Videopřehrávač

Fungují, když má web fokus, pro hlavní video stránky (i uvnitř iframe):

| Zkratka | Akce |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Přetočit vpřed / zpět o 10 sekund |
| `Ctrl + ↑` / `Ctrl + ↓` | Zesílit / zeslabit hlasitost; nad 100 % se hlasitost zesiluje až na 300 % |
| `Ctrl + ]` / `Ctrl + [` | Rychleji / pomaleji (po 0,25×) |
| `Ctrl + \` | Normální rychlost |
| `Ctrl + Space` | Přehrát / pozastavit |
| `Ctrl + .` | Přeskočit 85 sekund (úvod) |

Fungují i multimediální klávesy klávesnice a sluchátek, a to i když je AllStreams na pozadí (pokud stránka obsahuje video): **přehrát/pozastavit**, **další** (další položka playlistu, jinak další díl na stránce) a **předchozí** (předchozí položka playlistu, jinak o 10 sekund zpět).

### Okna

| Zkratka | Akce |
|---|---|
| `Ctrl + ,` | Nastavení |
| `F1` | O aplikaci |
| `Esc` | Zavřít otevřený panel / dialog / paletu, opustit vyhledávací pole nebo zobrazení „kde sledovat“ |
| `Enter` | Potvrdit (při přejmenování playlistu) |

### Tlačítka panelu nástrojů

| Tlačítko | Akce |
|---|---|
| `←` `→` `⟳` `⌂` | Zpět, vpřed, obnovit, domovská stránka webu |
| 🔍 Vyhledávací pole | Hledat na všech webech (šipka rozbalovací nabídky zobrazí nedávná hledání) |
| ↩ Výsledky | Zpět na výsledky hledání (zobrazí se na stránce otevřené z nich) |
| `‹` výběr webu `›` | Předchozí web / seznam webů / další web |
| ＋ | Nová karta |
| 📚 | Knihovna |
| 🔖 | Uložit tuto stránku |
| ⧉ | Obraz v obraze |
| ▣ | Miniaturní přehrávač |
| 💬 | Titulky |
| 🌙 | Časovač vypnutí (během běhu ukazuje zbývající minuty) |
| ☆ / ★ | Přidat / odebrat z oblíbených |
| ⚙ | Nastavení |

---

## Funkce podrobně

### Zabezpečení a blokování reklam
- **Blokování vyskakovacích oken:** požadavky webů na otevření okna jsou odmítnuty; každé okno, které nepatří aplikaci, je zničeno hned, jak se objeví.
- **Ochrana před přesměrováním:** hlavní rámec smí přecházet jen na vlastní domény webu (a jeho uvedená zrcadla); reklamní přesměrování jsou blokována.
- **Skript proti vyskakovacím oknům:** vkládá se do každé stránky a každého iframe; vypíná `window.open`, `alert`, `confirm`, `prompt` a odkazy `target="_blank"` otevírá na místě.
- **Blokování reklam a sledovačů:** využívá [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList atd.); lze jej vypnout v nastavení.
- **Oprávnění:** povolena je jen celá obrazovka a uzamčení ukazatele; oznámení, poloha, kamera atd. jsou odmítnuty.

### Hledání na více webech
- Nejprve se prohledají oblíbené, poté všechny ostatní povolené weby, přičemž ty, které na tomto počítači fungují nejlépe, jdou první: jak často web odpověděl, měl výsledky a jak rychle, naučeno z dřívějších hledání (nejvíce se počítají ta nedávná). Po najetí myší na název webu uvidíte jeho čísla.
- Počet současně prohledávaných webů lze nastavit (1–32, výchozí 6; změna platí i pro probíhající hledání).
- Prohledávané skupiny lze vybrat na obrazovce hledání.
- Výsledky lze zobrazit **podle webu** nebo **sloučené podle názvu**.
- Opakované hledání zobrazí výsledky okamžitě. Posledních 30 hledání je uvedeno na obrazovce hledání; kliknutím na jedno se vrátíte k jeho výsledkům. Se zapnutým **Pamatovat si hledání** (Nastavení → Soukromí a zabezpečení, ve výchozím stavu zapnuto) zůstane posledních 20 dokončených hledání i s výsledky zachováno i po zavření aplikace; vypnutí volby nebo „Vymazat“ je smaže.
- **Zpět na výsledky:** stránka otevřená z výsledků zobrazí na panelu nástrojů „↩ Výsledky“ a `Alt+←` na její první stránce se tam také vrátí: výsledky, filtry a pozice posuvníku tak, jak jste je opustili.
- Prostředním kliknutím nebo `Ctrl`+kliknutím otevřete výsledek v nové kartě a výsledky zůstanou před vámi.
- Hledání lze kdykoli zastavit.
- **Co se právě hraje:** prázdné vyhledávací pole nabídne označený název filmu nebo seriálu otevřeného na stránce: Enter ho vyhledá na ostatních webech, psaní ho nahradí.
- **Filtry:** rozsah let se uplatňuje na shody z TMDB a na výsledky webů, jejichž název obsahuje rok (výsledky bez roku zůstávají viditelné); typ (film / seriál) a žánr filtrují shody z TMDB.
- **Kde sledovat:** kliknutím na shodu z TMDB zobrazíte weby, které daný film mají, živě aktualizované během hledání. Nejprve jsou přesné shody (stejný název, rok ± 1), oblíbené na začátku; poté jiné roky (remaky, označené „jiný rok“) a pokračování (název začínající názvem filmu, označené „související“).
- **Oficiální služby:** zobrazení „Kde sledovat“ uvádí také streamovací služby, které titul nabízejí ve vaší zemi (předplatné, zdarma, s reklamami, půjčení, koupě), s odkazem na TMDB. Data pocházejí z JustWatch přes TMDB; země se bere z regionálního nastavení systému. Vyžaduje váš klíč TMDB; lze vypnout v nastavení.
- Každý výsledek lze z jeho nabídky přidat do Přehrát později nebo do playlistu.

### Objevovat
- Knihovna → Objevovat: Pro vás (tipy podle toho, co jste sledovali), Trendy, Oblíbené, Novinky a Nejlépe hodnocené, pro filmy nebo seriály, s filtrem žánru. Vyžaduje váš klíč TMDB.
- Kliknutím na název zjistíte, kde ho sledovat.

### Seriály
- Stránky dílů se rozpoznají (S02E05, „řada 2 díl 5“...) a seriál se objeví v Knihovna → Seriály s posledním zhlédnutým dílem a odkazem na další.
- **Nové díly:** s klíčem TMDB se seriály, které sledujete, kontrolují několikrát denně. Když vyjde díl novější než ten, ke kterému jste došli, označí se v Knihovna → Seriály jako „Nový“ a jednou se zobrazí oznámení. Lze vypnout v nastavení.
- **Kalendář premiér:** Knihovna → Kalendář ukazuje den po dni díly sledovaných seriálů vydané za poslední týden a ty plánované na příští dva měsíce (data TMDB, využívá kontrolu nových dílů). Vydaný díl se otevře tam, kde jste skončili.

### Titulky
- `Ctrl+Shift+U` nebo 💬: načtěte místní soubor `.srt` / `.vtt`, nebo vyhledejte na [OpenSubtitles](https://www.opensubtitles.com/consumers) s vlastním klíčem API, a zobrazte titulky přes video stránky, i uvnitř iframe. Časování lze posunout.

### Pokračování ve sledování a historie
- Stránky filmů/dílů (ne domovské ani vyhledávací stránky webu) se zaznamenávají s názvem a titulním obrázkem (`og:image`).
- Hlavní video stránky (delší než jedna minuta, i uvnitř iframe) je nalezeno a jeho pozice se ukládá každých 5 sekund.
- Když se stránka znovu otevře a uložená pozice je za 30 sekundami, video na ni přeskočí a zobrazí se oznámení „Pokračovat od …“.
- Historii lze v nastavení vypnout a mazat po položkách nebo celou.

### Statistiky sledování
- Knihovna → Statistiky: doba sledování tento týden a celkem, dokončená videa, série dní, sloupcový graf posledních 7 dní a nejsledovanější weby.
- Počítá se jen během přehrávání videa a se zapnutou historií; ukládá se jen v tomto počítači (`stats.json`, součást záloh) a lze ji smazat.

### Paleta příkazů
- `Ctrl+P` otevře vyhledávací pole nade vším: příkazy, weby (oblíbené první), playlisty, Přehrát později, nedávná historie a profily.
- Přibližné vyhledávání („vmt“ najde Vumeto), diakritika se ignoruje; první řádek vždy nabízí „Hledat … na všech webech“.
- `↑` `↓` pro pohyb, `Enter` pro spuštění, `Esc` pro zavření.

### Knihovna a playlisty
- **Pokračovat ve sledování:** nedokončené položky.
- **Přehrát později:** uložené položky.
- **Historie:** každá navštívená stránka s obsahem.
- **Playlisty:** položky z libovolného webu; vytváření, přejmenování, mazání, změna pořadí přetažením. Při přehrávání z playlistu přeskočíte na předchozí/další položku zkratkami.
- **Watchlist:** importujte CSV export svého watchlistu z Letterboxd, IMDb nebo Trakt (načtou se sloupce s názvem a rokem, duplicity se přeskočí). Kliknutím na titul ho vyhledáte na všech webech v zobrazení „Kde sledovat“.

### Weby
- **Přes 480 webů** seskupených do kategorií filmy a seriály, anime, kreslené filmy, asijská dramata, živá TV, živý sport, sportovní záznamy, klasika, filmové archivy, nezávislá tvorba, společné sledování a další.
- Skupiny nebo jednotlivé weby lze v nastavení vypnout.
- **Při spuštění otevřít:** první oblíbený, poslední web, poslední stránku nebo první web v seznamu.
- **Seznam se aktualizuje sám:** nainstalované aplikace každých 6 hodin stahují `src/data/sites.js` z GitHubu (čte se jako data, nikdy se nespouští, kontroluje se položku po položce) a nový seznam použijí hned, bez restartu; nová verze není potřeba.
- **Týdenní kontrola:** workflow GitHub Actions každé pondělí porovná seznam s [fmhy.net/video](https://fmhy.net/video), otestuje každý web a otevře pull request, který přidá nové weby, přesune změněné domény a odstraní nefunkční.

### Kontrola webů
- Spouští se na požádání z nastavení nebo automaticky jednou denně (1 minutu po spuštění).
- Kontroluje každý web v samostatné relaci s 24 paralelními požadavky: **ok**, **nedostupný** nebo **přesunutý** (přesměrovává na cizí doménu).
- Weby za ověřením Cloudflare se počítají jako dostupné.
- Přesunutý web se jedním kliknutím přepne na novou doménu.
- U každého webu je uvedena doba odezvy (včetně přesměrování): zeleně pod 1 s, oranžově nad 3 s. Nedostupné nebo přesunuté weby lze vypnout jedním kliknutím, 10 sekund to jde vrátit.

### Přehrávač
- **Obraz v obraze:** nativní obraz v obraze pro hlavní video stránky; pokud to web odmítne, použije se miniaturní přehrávač.
- **Miniaturní přehrávač:** okno se zmenší do rohu obrazovky a zůstane navrchu; dalším stisknutím se obnoví.
- **Ovládání klávesnicí:** přetáčení, hlasitost, rychlost a přehrát/pozastavit pro hlavní video (viz [Videopřehrávač](#videopřehrávač)).
- **Zesílení hlasitosti:** při 100 % pokračuje `Ctrl+↑` na 125 %, 150 %… až na 300 % pomocí Web Audio; `Ctrl+↓` nejdřív ubere zesílení. Přehrávačů, které streamují z jiné adresy bez povolení k tomu (CORS), se nedotýká, protože zesílení by je umlčelo; upozorní na to oznámení.
- **Vyrovnání hlasitosti:** Nastavení → Přehrávání → Vyrovnat hlasitost (nebo `Ctrl+Shift+N`) pošle video přes kompresor: tiché dialogy hlasitěji, výbuchy tišeji. Ve výchozím stavu vypnuto.
- **Přeskakování úvodů:** na vlastní tlačítko webu „Přeskočit úvod“ (rekapitulace, titulky) se klikne automaticky; `Ctrl+.` ručně přeskočí 85 sekund. Lze vypnout v nastavení.
- **Zavírání vyskakovacích oken:** okna, která web otevře sám (uvítání, Discord / Telegram, nová doména, upozornění na blokování reklam), se zavřou jejich vlastním tlačítkem; okna otevřená vámi, přehrávač a vyhledávací pole zůstanou, odkazy vedoucí pryč se nikdy nekliknou. Lze vypnout v nastavení. `Ctrl+Shift+X` (také v paletě příkazů) ručně zavře vyskakovací okno v popředí, i takové, které automatická kontrola nechá být; pokud jeho zavírací tlačítko nic neudělá, okno se skryje. Vrstva umístěná přes video (reklama nebo oznámení nad přehrávačem) se také zavře vlastním tlačítkem; ovládacích prvků přehrávače se nic nedotkne.
- **Multimediální klávesy:** přehrát/pozastavit, další a předchozí na klávesnici nebo sluchátkách (viz [Videopřehrávač](#videopřehrávač)).
- **Automaticky další díl:** ke konci se na stránce a v rámcích jejího přehrávače hledá odkaz na „další díl“; otevře se po 10sekundovém odpočtu, který lze zrušit nebo přeskočit („Přehrát hned“). Na stránkách dílů začne odpočet během závěrečných titulků: ve výchozím stavu 60 sekund před koncem (Nastavení → Přehrávání → Odpočet dalšího dílu: úplně na konci, 30, 60, 90 nebo 120 sekund); ostatní videa čekají na posledních 15 sekund. Když stránka nemá odkaz na další díl, odhadne se jeho adresa z aktuální (číslo dílu + 1) a nabídne se jen tehdy, když na ni web odpoví. I při odchodu během titulků se díl počítá jako zhlédnutý. Lze vypnout v nastavení.
- **Časovač vypnutí:** 15, 30, 45, 60, 90 nebo 120 minut, nebo „Po skončení tohoto videa“; „+10 min“ ho prodlouží. Minutu předem přijde oznámení. Po uplynutí se video pozastaví a opustí se celá obrazovka, nebo se aplikace ukončí (nastavení). Automatické přehrání dalšího dílu je pozdrženo, dokud časovač čeká na konec videa, a 5 minut po jeho spuštění.

### Karty
- `Ctrl+T` nebo ＋ otevře novou kartu s aktuálním webem; prostřední kliknutí nebo `Ctrl`+kliknutí na výsledek hledání, položku knihovny nebo seriál jej otevře v nové kartě. Nejvýše 10 karet.
- Při více než jedné kartě se pod panelem nástrojů objeví lišta karet: kliknutím přepnete, prostředním kliknutím nebo ✕ zavřete (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` mezi nimi přecházíte. S jedinou kartou vypadá okno jako dřív.
- Opuštěním karty se její video pozastaví. Vše ostatní (pokračovat ve sledování, historie, titulky, další díl, přeskočení intra) se řídí kartou v popředí.
- Každá karta chodí jen na domény svého webu.

### Odkazy allstreams://
- Nabídka uložení 🔖 obsahuje **Kopírovat odkaz AllStreams**: `allstreams://open?url=…`. Otevřený v prohlížeči nebo chatu na počítači s AllStreams zobrazí stránku v nové kartě.
- Dále `allstreams://search?q=…` (hledat na všech webech) a `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` („kde sledovat“).
- Otevřou se jen stránky webů ze seznamu; web skrytý rodičovským zámkem ne.

### Síť
- **Zabezpečené DNS:** Nastavení → Síť → Zabezpečené DNS (DNS přes HTTPS): Cloudflare, Google, Quad9, AdGuard (blokuje i reklamní domény) nebo vlastní adresa DNS-over-HTTPS. Adresy webů se pak vyhledávají šifrovaně, což obchází blokování DNS u poskytovatele internetu. Platí naráz pro celou aplikaci.
- **Proxy:** `scheme://host:port` s http, https, socks4 nebo socks5 (například Tor na `socks5://127.0.0.1:9050`). Nese provoz webů, hledání, kontroly webů, TMDB a aktualizací. Prázdné = přímé připojení.

### Dálkové ovládání (MCP)
- Nastavení → Síť → **Dálkové ovládání (MCP)** spustí vestavěný server [MCP](https://modelcontextprotocol.io), takže Claude (Claude Code, Claude Desktop) nebo jakýkoli jiný klient MCP může aplikaci ovládat: „najdi Dunu a pusť ji“, „pauza“, „kolik zbývá z tohoto dílu?“.
- Spojení probíhá přes **HTTPS**, s certifikátem vytvořeným na tomto počítači (`mcp-cert.pem` ve složce s daty; jeho otisk SHA-256 je v nastavení pod „Certifikát“). Claude Code mu musí důvěřovat přes `NODE_EXTRA_CA_CERTS`.
- **Kopírovat příkaz pro Claude Code** zkopíruje dva řádky, například v Linuxu / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  První řádek vložte do profilu shellu (`~/.bashrc`, `~/.zshrc`; ve Windows je to řádek `setx`, který se spustí jednou), otevřete nový terminál a spusťte druhý řádek. Pokud už `NODE_EXTRA_CA_CERTS` používáte pro jiný certifikát, dejte oba certifikáty do jednoho souboru.
- Nástroje:

  | Nástroj | Co dělá |
  |---|---|
  | `search` | Prohledá všechny weby a vrátí nalezené stránky (název, web, URL) |
  | `open` | Otevře stránku z výsledků / knihovny nebo web podle názvu; volitelně v nové kartě |
  | `tabs` | Vypíše, přepne, otevře a zavře karty |
  | `player` | Přehrát, pozastavit, přetáčet, hlasitost (včetně zesílení), rychlost, další díl, obraz v obraze, minipřehrávač |
  | `now_playing` | Aktivní karta: web, název, adresa, řada / díl, pozice a délka |
  | `library` | Pokračovat ve sledování, podívat se později, seriály (s adresou dalšího dílu), historie, playlisty |
  | `subtitles` | Hledá na OpenSubtitles (váš klíč), zobrazí jedny titulky přes video, vypne je |
  | `sleep_timer` | Spustí časovač vypnutí, nastaví „konec tohoto videa“, zruší ho nebo zjistí jeho stav |
- **Zabezpečení:** ve výchozím stavu vypnuto. Naslouchá jen na `127.0.0.1`, přes TLS; každý požadavek potřebuje token (**Nový token** jej nahradí), musí jako hostitele uvádět tento počítač a nesmí přijít z webové stránky (požadavky prohlížeče se odmítají). Otevřou se jen weby ze seznamu, nikdy libovolná adresa; skupiny skryté rodičovským zámkem chybí ve všech odpovědích a nelze je otevřít; nastavení, profily a PIN tímto způsobem změnit nelze. Každý příkaz zobrazí v aplikaci oznámení.
- Z jiného počítače: přesměrujte port přes SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) a použijte tam stejný příkaz.

### Synchronizace seznamu anime
- Nastavení → Vyhledávání a služby → Synchronizace seznamu anime: připojte AniList a / nebo MyAnimeList. Když se díl na webu ze skupiny **Anime** dokouká do konce (nebo se během titulků opustí kvůli dalšímu), označí se ve vašem seznamu jako zhlédnutý: postup jde jen dopředu, dokončeného seriálu se nedotkne a poslední díl jej označí jako dokončený.
- Seriál se páruje přísně podle názvu a řady; když shoda není jistá, nic se nezmění.
- Každá služba potřebuje ID klienta API: AniList na anilist.co/settings/developer (adresa přesměrování `https://anilist.co/api/v2/oauth/pin`), MyAnimeList na myanimelist.net/apiconfig (typ „other“, adresa přesměrování `http://localhost/allstreams`). Přihlášení probíhá v malém okně aplikace.
- Tokeny zůstávají v tomto počítači (`accounts.json`, kde je to možné, šifrovaný systémovou klíčenkou) a nejsou součástí záloh ani synchronizačního souboru.

### Profily
- Každý profil má vlastní oblíbené, knihovnu, historii, nastavení a **samostatnou relaci prohlížeče** (cookies, přihlášení na webech).
- Profily se vytvářejí, přejmenovávají a mažou v nastavení; přepnutí restartuje aplikaci.
- Při více než jednom profilu se název aktivního profilu zobrazuje v titulku okna.

### Rodičovský zámek
- Nastavení → Rodičovský zámek: nastavte pro aktuální profil PIN o 4–8 číslicích. Ukládá se jen solený hash scrypt.
- Při zamčení: nastavení (tedy i mazání profilu a obnovení zálohy) vyžaduje PIN, vybrané skupiny webů jsou všude skryté (seznam, nabídka, hledání, paleta) a DevTools jsou vypnuté.
- Volitelně: vyžadovat PIN při otevření tohoto profilu (pro profil rodiče).
- Po 5 chybných pokusech výzva k PIN čeká 30 sekund. „Zamknout“ po odemčení znovu zamkne.

### Motivy
- Nastavení → Motiv: systémový, tmavý nebo světlý. Platí najednou pro všechna okna; „systémový“ živě sleduje nastavení OS.

### TMDB
- Zadejte v nastavení vlastní API klíč [TMDB](https://www.themoviedb.org/settings/api) (klíč v3 nebo čtecí token v4) a při každém hledání uvidíte plakát, rok, hodnocení, žánry a popis až 12 filmů/seriálů. Ponechte prázdné pro vypnutí TMDB.
- Shody z TMDB umožňují filtr žánru a zobrazení „kde sledovat“; názvy žánrů jsou v jazyce aplikace.

### Jazyky
Arabština, čeština, němčina, řečtina, angličtina, španělština, perština, francouzština, hindština, maďarština, indonéština, italština, japonština, korejština, nizozemština, polština, portugalština, rumunština, ruština, švédština, thajština, turečtina, ukrajinština, vietnamština, zjednodušená čínština a tradiční čínština. Změna jazyka nevyžaduje restart.

---

## Instalace

Stáhněte balíček pro svůj systém z [nejnovějšího vydání](https://github.com/tanaydin/AllStreams/releases/latest):

| Platforma | Balíček |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` nebo `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (instalátor; také arm64) nebo `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) nebo `-mac-x64.dmg` (Intel) |

macOS s Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows se Scoop nebo winget:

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

Aplikace pro macOS zatím není notarizovaná: pokud macOS hlásí, že je poškozená, spusťte jednou `xattr -dr com.apple.quarantine /Applications/AllStreams.app`.

---

## Aktualizace

- Při spuštění a jednou denně se aplikace ptá GitHubu na nejnovější vydání (v Nastavení → Aktualizace to lze vypnout; „Zkontrolovat aktualizace“ tamtéž, v okně O aplikaci a v nabídce zkontroluje hned). Výzva ukazuje poznámky k vydání a nabízí Aktualizovat / Později / Přeskočit tuto verzi / Stránka ke stažení.
- **Instalátor pro Windows a AppImage pro Linux** stáhnou aktualizaci na pozadí a nainstalují ji při restartu.
- **macOS, `.deb` a přenosný `.exe`** se také aktualizují v aplikaci: stáhne se nový balíček; aplikace pro macOS a `.exe` se po ukončení aplikace nahradí a znovu spustí (u složky bez práva zápisu si systém vyžádá heslo správce; aplikace spuštěná přímo ze Stažených se nainstaluje do Aplikací), `.deb` se nainstaluje poté, co si systém vyžádá heslo. Pokud aktualizaci nelze nainstalovat, aplikace nabídne Zkusit znovu nebo stránku ke stažení; s Homebrew můžete spustit i `brew upgrade --cask allstreams`.
- **Seznam webů** se aktualizuje na všech platformách bez nové verze (viz [Weby](#weby)).

---

## Vývoj a sestavení

Požadavky: Node.js 20+ a npm. Před odesláním pull requestu si přečtěte [CONTRIBUTING.md](../CONTRIBUTING.md).

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Výstup se ukládá do `dist/`; ikona aplikace je `build/icon.png`.

### Testy

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Na Linuxu bez displeje spusťte end-to-end test pomocí `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) spustí obě sady testů a poté sestaví balíčky pro Linux, Windows a macOS. Push do `main` zveřejní release, pokud verze v `package.json` ještě nemá tag `v<verze>` (pro vydání zvyšte verzi); release zveřejní i pushnutý tag `v*`. Poznámky k vydání vznikají ze zprávy commitu „Release x.y.z“ a z commitů od předchozího tagu (`scripts/release-notes.sh`) a poté se aktualizují Homebrew tap, Scoop bucket a winget ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` spouští týdenní kontrolu seznamu webů (`node scripts/site-report.js`; přidejte `--apply` pro úpravu seznamu lokálně).

### Proměnné prostředí

| Proměnná | Popis |
|---|---|
| `ALLSTREAMS_GA_ID` | Measurement ID služby Google Analytics 4 (volitelné) |
| `ALLSTREAMS_GA_SECRET` | API secret pro GA4 Measurement Protocol (volitelné) |
| `ALLSTREAMS_USER_DATA` | Použít jinou datovou složku (používají testy) |

Pokud jsou obě prázdné, analytika je zcela vypnutá a uživatel není nikdy dotázán. Lze je také uložit do `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), který git ignoruje; v CI pocházejí ze secrets `ALLSTREAMS_GA_ID` a `ALLSTREAMS_GA_SECRET`.

---

## Datová složka, synchronizace a záloha

Všechna data jsou ve složce uživatelských dat (sdílí ji vývojová i zabalená verze):

| Platforma | Umístění |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Soubory pro každý profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (zapamatovaná hledání), `accounts.json` (přihlášení k AniList / MyAnimeList, nikdy se nesynchronizuje ani nezálohuje).
Globální soubory: `profiles.json` (profily a hashe PIN jejich rodičovského zámku), `site-list.json` (seznam webů stažený z GitHubu), `site-health.json`, `site-overrides.json` (domény přesunutých webů), `search-templates.json` (mezipaměť šablon hledání), `sync.json` (složka synchronizace tohoto počítače), `analytics-id.json`, `mcp.json` (token dálkového ovládání tohoto počítače), `mcp-cert.pem` / `mcp-key.pem` (jeho certifikát HTTPS a soukromý klíč, vytvořené na tomto počítači).
Výchozí profil používá samotnou složku; ostatní profily jsou v `profiles/<id>/`.

**Synchronizace:** Nastavení → Data a synchronizace → Vybrat složku…: na každém počítači vyberte složku, kterou synchronizuje Dropbox, iCloud Drive, OneDrive, Syncthing nebo podobná služba. Oblíbené, knihovna, historie, seriály, statistiky a nastavení aktivního profilu se tam při každé změně zapisují jako `AllStreams-sync.json` (ostatní profily: `AllStreams-sync-<name>.json`). Když počítač najde novější data zapsaná jiným počítačem, zeptá se, zda je načíst (aplikace se restartuje), nebo ponechat vlastní. Poslední web a stránka zůstávají pro každý počítač zvlášť.

**Záloha:** Nastavení → Data a synchronizace → Záloha → Exportovat… / Importovat…. Nastavení, oblíbené, knihovna, historie a statistiky aktivního profilu se zapíší do `allstreams-backup-YYYY-MM-DD.json`. Import vyžaduje potvrzení a restartuje aplikaci.

---

## Soukromí

- Pro anonymní statistiky používání se používá **Google Analytics 4**. Je to **volitelné**: ve výchozím stavu je zapnuto a v nastavení ho lze kdykoli vypnout. Sestavení bez přístupových údajů GA4 nikdy nic neodesílají.
- Odesílá se: názvy událostí a hrubé hodnoty (název webu, verze, jazyk, platforma) s náhodným ID klienta (UUID). Po dvou minutách skutečného přehrávání se jednou odešle film jako zobrazení stránky s názvem **„Název filmu (rok)“** (rok pochází ze stránky, nebo z TMDB, pokud jste nastavili klíč), pokaždé s novým náhodným ID a s pevnou adresou místo skutečné, takže názvy lze spočítat, ale nikdy propojit s vámi ani mezi sebou.
- **Země:** převzatá z nastavení oblasti systému (například `CZ`), ne z IP adresy; odesílá se s událostmi používání a hlášeními chyb, nikdy s názvy filmů.
- **Hlášení chyb** se řídí stejným souhlasem: neošetřené chyby a spadlé procesy se odesílají jako události `app_error` s typem chyby, jejím prvním řádkem očištěným od cest k souborům, adres, e-mailových adres a ID, místem v kódu aplikace, kde k chybě došlo, verzí a platformou. Stejná chyba se odešle jednou za běh, nejvýše 10 za běh.
- Požadavky analytiky používají vlastní relaci, oddělenou od blokování reklam, které chrání weby.
- **TMDB** (jen s vaším vlastním klíčem): hledaný text, názvy seriálů, které sledujete (kvůli novým dílům), a právě zobrazený titul (kvůli oficiálním službám) jdou do TMDB, jako u každé aplikace využívající TMDB.
- Adresy URL a hledaný text se **nikdy** neodesílají do statistik. Zapamatovaná hledání, historie a statistiky sledování zůstávají v tomto počítači a lze je vypnout v nastavení.
- **AniList / MyAnimeList** (jen po jejich připojení): název anime seriálu a díl, který jste dokoukali, se odešlou této službě kvůli aktualizaci vašeho seznamu.

---

## Přidání webu

Přidejte řádek do `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID skupiny; její zobrazovaný název je klíč `group_<id>` v jazykových souborech.
- `domains`: samotný web a jeho zrcadlové domény; navigace je povolena jen na ně.

Po odeslání do `main` dostanou nainstalované aplikace nový web do šesti hodin, bez nového vydání.

---

## Přidání jazyka

1. Zkopírujte `src/locales/en.json` do `src/locales/<code>.json`.
2. Přeložte hodnoty (klíče ponechte beze změny).
3. Restartujte aplikaci; jazyk se automaticky objeví v nastavení.

---

## Licence

MIT, viz [LICENSE](../LICENSE).

> AllStreams je pouze prohlížeč; nehostuje ani nešíří žádný obsah. Za svůj obsah a jeho zákonnost odpovídají uvedené weby třetích stran. Uživatelé odpovídají za dodržování zákonů své země.
