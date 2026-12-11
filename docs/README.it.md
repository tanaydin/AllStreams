# AllStreams

**Un browser desktop che riunisce centinaia di siti di film, serie, anime e streaming dal vivo in un'unica finestra, e blocca popup, reindirizzamenti e pubblicità.**

Basato su Electron; funziona su Linux, Windows e macOS. L'elenco dei siti è compilato da [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Schermata principale](screenshots/main.png)

---

## Indice

- [Punti di forza](#punti-di-forza)
- [Screenshot](#screenshot)
- [Scorciatoie da tastiera](#scorciatoie-da-tastiera)
- [Funzionalità in dettaglio](#funzionalità-in-dettaglio)
- [Installazione](#installazione)
- [Sviluppo e compilazione](#sviluppo-e-compilazione)
- [Cartella dei dati e backup](#cartella-dei-dati-e-backup)
- [Privacy](#privacy)
- [Struttura del progetto](#struttura-del-progetto)
- [Aggiungere un sito](#aggiungere-un-sito)
- [Aggiungere una lingua](#aggiungere-una-lingua)
- [Licenza](#licenza)

---

## Punti di forza

| | |
|---|---|
| 🛡️ **Protezione da popup e pubblicità** | Nuove finestre/popup, reindirizzamenti verso siti esterni e richieste pubblicitarie/di tracciamento vengono bloccati. |
| 🔎 **Cerca su tutti i siti** | Cerca un film o una serie su centinaia di siti contemporaneamente; i risultati sono mostrati per sito o uniti per titolo, con filtri per anno, tipo e genere. |
| 📍 **Dove guardarlo** | Scegli una corrispondenza TMDB e vedi in tempo reale quali siti hanno quel film, incluse altre versioni e seguiti. |
| ⌨️ **Tavolozza comandi** | `Ctrl+P` trova qualsiasi sito, film salvato, playlist, voce della cronologia, profilo o comando digitando poche lettere. |
| ⏯️ **Riprendi da dove avevi interrotto** | Ogni film/episodio guardato viene registrato, la posizione del video è salvata ogni 5 secondi e ripristinata alla riapertura della pagina. |
| 📚 **Libreria** | Lista Guarda più tardi, playlist con elementi da siti diversi, cronologia di visione e statistiche di visione. |
| ⏭️ **Episodio successivo automatico** | Verso la fine di un episodio il successivo parte dopo un conto alla rovescia di 10 secondi. |
| 🌙 **Timer di spegnimento** | Mette in pausa il video (o chiude l'app) dopo 15–120 minuti o alla fine del video corrente. |
| ⭐ **Preferiti** | Apri i siti preferiti con un solo tasto: `Ctrl+1…9`. |
| 🖼️ **Picture-in-picture e mini lettore** | Sposta il video in una finestra PiP, o riduci l'app a una piccola finestra sempre in primo piano. |
| 👥 **Profili** | Preferiti, libreria, cronologia, impostazioni e accessi ai siti (cookie) separati per ogni persona. |
| 🔒 **Controllo parentale** | Un PIN per profilo protegge le impostazioni e nasconde i gruppi di siti scelti. |
| 🎨 **Temi** | Scuro, chiaro o come il sistema. |
| 🩺 **Controllo stato dei siti** | Rileva i siti non raggiungibili o spostati su un nuovo dominio; aggiorna un sito spostato con un clic. |
| 🎬 **Integrazione TMDB** | Con la tua chiave TMDB, la ricerca mostra locandine, anno, valutazione e trama. |
| 🌍 **26 lingue** | 26 lingue dell'interfaccia; la lingua di sistema viene rilevata automaticamente. |
| 💾 **Backup** | Esporta / ripristina i dati del profilo come un unico file JSON. |

---

## Screenshot

### Ricerca su più siti
La ricerca parte dai tuoi siti preferiti e si estende a ogni sito abilitato. Include filtri per gruppo, ricerche recenti, filtri per anno / tipo / genere, le viste "Per sito / Per titolo" e la vista "dove guardarlo".

![Ricerca](screenshots/search.png)

### Dove guardarlo
Fai clic su una corrispondenza TMDB per vedere quali siti ce l'hanno, in tempo reale mentre la ricerca è in corso. Altri anni e seguiti sono etichettati. I filtri per anno, tipo e genere si trovano sopra i risultati; il badge 🌙 nella barra degli strumenti indica un timer di spegnimento attivo.

![Dove guardarlo](screenshots/where-to-watch.png)

### Tavolozza comandi
`Ctrl+P`: digita poche lettere per passare a un sito, film salvato, playlist, voce della cronologia, profilo o comando.

![Tavolozza comandi](screenshots/palette.png)

### Libreria
Continua a guardare, Guarda più tardi, Cronologia, Statistiche e playlist.

![Libreria](screenshots/library.png)

### Statistiche di visione (tema chiaro)
Tempo di visione di questa settimana e totale, video terminati, giorni consecutivi, gli ultimi 7 giorni e i siti più guardati.

![Statistiche](screenshots/statistics.png)

### Impostazioni
Profili, controllo parentale, lingua, tema, comportamento all'avvio, ricerche simultanee, azione del timer di spegnimento, episodio successivo automatico, cronologia, blocco pubblicità, gruppi di siti, chiave TMDB, statistiche e backup.

![Impostazioni](screenshots/settings.png)

### Controllo parentale
Un PIN per profilo; i gruppi scelti sono nascosti mentre è bloccato e le impostazioni chiedono il PIN.

![Controllo parentale](screenshots/parental-lock.png)

---

## Scorciatoie da tastiera

Il menu dell'applicazione è nascosto, ma tutte le sue scorciatoie funzionano. Su macOS usa `Cmd` al posto di `Ctrl`.

### Navigazione

| Scorciatoia | Azione |
|---|---|
| `Alt + ←` | Indietro |
| `Alt + →` | Avanti |
| `F5` | Ricarica |
| `Ctrl + PageUp` | Sito precedente |
| `Ctrl + PageDown` | Sito successivo |
| `F11` | Schermo intero |
| `F12` | Strumenti per sviluppatori (DevTools; nascosti quando il controllo parentale è attivo) |

### Preferiti

| Scorciatoia | Azione |
|---|---|
| `Ctrl + D` | Aggiungi / rimuovi il sito corrente dai preferiti |
| `Ctrl + 1` … `Ctrl + 9` | Apri il sito preferito 1–9 |

### Ricerca, libreria e lettore

| Scorciatoia | Azione |
|---|---|
| `Ctrl + P` | Tavolozza comandi |
| `Ctrl + K` | Attiva la casella di ricerca |
| `Ctrl + L` | Mostra / nascondi il pannello della libreria |
| `Ctrl + S` | Salva la pagina corrente (guarda più tardi / aggiungi a playlist) |
| `Ctrl + Shift + ←` | Elemento precedente della playlist |
| `Ctrl + Shift + →` | Elemento successivo della playlist |
| `Ctrl + Shift + P` | Picture-in-picture |
| `Ctrl + Shift + M` | Mini lettore |
| `Ctrl + Shift + S` | Timer di spegnimento |

### Lettore video

Funzionano quando il sito ha il focus, sul video principale della pagina (anche all'interno di un iframe):

| Scorciatoia | Azione |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avanti / indietro di 10 secondi |
| `Ctrl + ↑` / `Ctrl + ↓` | Alza / abbassa il volume |
| `Ctrl + ]` / `Ctrl + [` | Più veloce / più lento (passi di 0,25×) |
| `Ctrl + \` | Velocità normale |
| `Ctrl + Space` | Riproduci / pausa |

### Finestre

| Scorciatoia | Azione |
|---|---|
| `Ctrl + ,` | Impostazioni |
| `F1` | Informazioni |
| `Esc` | Chiudi il pannello / la finestra di dialogo / la tavolozza aperta, esci dalla casella di ricerca o dalla vista "dove guardarlo" |
| `Enter` | Conferma (durante la rinomina di una playlist) |

### Pulsanti della barra degli strumenti

| Pulsante | Azione |
|---|---|
| `←` `→` `⟳` `⌂` | Indietro, avanti, ricarica, home page del sito |
| 🔍 Casella di ricerca | Cerca su tutti i siti (la freccia a discesa mostra le ricerche recenti) |
| `‹` selettore sito `›` | Sito precedente / elenco siti / sito successivo |
| 📚 | Libreria |
| 🔖 | Salva questa pagina |
| ⧉ | Picture-in-picture |
| ▣ | Mini lettore |
| 🌙 | Timer di spegnimento (mostra i minuti rimanenti mentre è attivo) |
| ☆ / ★ | Aggiungi / rimuovi preferito |
| ⚙ | Impostazioni |

---

## Funzionalità in dettaglio

### Sicurezza e blocco della pubblicità
- **Blocco dei popup:** le richieste di apertura finestre dei siti vengono rifiutate; qualsiasi finestra che non appartiene all'app viene distrutta appena compare.
- **Protezione dai reindirizzamenti:** il frame principale può navigare solo verso i domini del sito stesso (e i suoi mirror elencati); i reindirizzamenti pubblicitari sono bloccati.
- **Script anti-popup:** iniettato in ogni pagina e iframe; disattiva `window.open`, `alert`, `confirm`, `prompt` e apre i link `target="_blank"` nella stessa posizione.
- **Blocco di pubblicità e tracker:** basato su [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList ecc.); può essere disattivato nelle impostazioni.
- **Permessi:** sono consentiti solo schermo intero e blocco del puntatore; notifiche, geolocalizzazione, fotocamera ecc. vengono negati.

### Ricerca su più siti
- Vengono cercati prima i preferiti, poi tutti gli altri siti abilitati in ordine.
- Il numero di siti cercati contemporaneamente è regolabile (1–12, predefinito 6).
- I gruppi in cui cercare possono essere scelti nella schermata di ricerca.
- I risultati possono essere mostrati **per sito** o **uniti per titolo**.
- Le ricerche restano in memoria per la sessione; ripeterne una mostra i risultati all'istante. Sono elencate le ultime 30 ricerche (mai scritte su disco).
- Una ricerca può essere interrotta in qualsiasi momento.
- **Filtri:** un intervallo di anni si applica alle corrispondenze TMDB e ai risultati dei siti il cui titolo contiene un anno (i risultati senza anno restano visibili); tipo (film / serie) e genere filtrano le corrispondenze TMDB.
- **Dove guardarlo:** fai clic su una corrispondenza TMDB per elencare i siti che hanno quel film, aggiornati in tempo reale mentre la ricerca è in corso. Prima le corrispondenze esatte (stesso titolo, anno ± 1), con i preferiti in testa; poi altri anni (remake, etichettati "altro anno") e seguiti (titolo che inizia con il titolo del film, etichettati "correlato").
- Qualsiasi risultato può essere aggiunto a Guarda più tardi o a una playlist dal suo menu.

### Continua a guardare e cronologia
- Le pagine di film/episodi (non la home o le pagine di ricerca di un sito) vengono registrate con titolo e immagine di copertina (`og:image`).
- Il video principale della pagina (più lungo di un minuto, anche all'interno di un iframe) viene individuato e la sua posizione è salvata ogni 5 secondi.
- Quando la pagina viene riaperta e la posizione salvata supera i 30 secondi, il video salta lì e compare la notifica "Ripresa da …".
- La cronologia può essere disattivata nelle impostazioni e cancellata per singolo elemento o per intero.

### Statistiche di visione
- Libreria → Statistiche: tempo di visione di questa settimana e totale, video terminati, giorni consecutivi, un grafico a barre degli ultimi 7 giorni e i siti più guardati.
- Conteggiate solo mentre il video è in riproduzione e la cronologia è attiva; salvate solo su questo computer (`stats.json`, incluso nei backup) e cancellabili.

### Tavolozza comandi
- `Ctrl+P` apre una casella di ricerca su tutto: comandi, siti (prima i preferiti), playlist, guarda più tardi, cronologia recente e profili.
- Corrispondenza approssimativa ("vmt" trova Vumeto), accenti ignorati; la prima riga offre sempre "Cerca … su tutti i siti".
- `↑` `↓` per spostarsi, `Enter` per eseguire, `Esc` per chiudere.

### Libreria e playlist
- **Continua a guardare:** elementi non terminati.
- **Guarda più tardi:** elementi salvati.
- **Cronologia:** ogni pagina di contenuto visitata.
- **Playlist:** elementi da qualsiasi sito; crea, rinomina, elimina, riordina con il trascinamento. Durante la riproduzione da una playlist, passa all'elemento precedente/successivo con le scorciatoie.

### Siti
- **Oltre 450 siti** raggruppati in film e serie, anime, cartoni animati, drama asiatici, TV in diretta, sport in diretta, replay sportivi, classici, archivi cinematografici, indipendenti, watch party e altro.
- Gruppi o singoli siti possono essere disattivati nelle impostazioni.
- **All'avvio apri:** primo preferito, ultimo sito, ultima pagina o il primo sito dell'elenco.

### Controllo stato dei siti
- Si avvia su richiesta dalle impostazioni, o automaticamente una volta al giorno (1 minuto dopo l'avvio).
- Controlla ogni sito in una sessione separata con 12 richieste parallele: **ok**, **non raggiungibile** o **spostato** (reindirizza a un dominio esterno).
- I siti protetti dalle verifiche di Cloudflare sono considerati attivi.
- Un sito spostato viene passato al nuovo dominio con un clic.

### Lettore
- **Picture-in-picture:** PiP nativo per il video principale della pagina; ripiega sul mini lettore quando il sito lo rifiuta.
- **Mini lettore:** la finestra si riduce in un angolo dello schermo e resta in primo piano; premi di nuovo per ripristinarla.
- **Controlli da tastiera:** avanzamento, volume, velocità e riproduci/pausa per il video principale (vedi [Lettore video](#lettore-video)).
- **Episodio successivo automatico:** 15 secondi prima della fine, la pagina e i frame del suo lettore vengono analizzati alla ricerca di un link "episodio successivo"; viene seguito dopo un conto alla rovescia di 10 secondi che può essere annullato o saltato ("Riproduci ora"). Può essere disattivato nelle impostazioni.
- **Timer di spegnimento:** 15, 30, 45, 60, 90 o 120 minuti, oppure "Alla fine di questo video"; "+10 min" lo prolunga. Una notifica arriva un minuto prima. Allo scadere il video viene messo in pausa e si esce dallo schermo intero, oppure l'app si chiude (impostazione). L'episodio successivo automatico viene sospeso mentre il timer attende la fine del video e per 5 minuti dopo lo scadere.

### Profili
- Ogni profilo ha i propri preferiti, libreria, cronologia, impostazioni e una **sessione del browser separata** (cookie, accessi ai siti).
- Crea, rinomina ed elimina profili nelle impostazioni; il cambio di profilo riavvia l'app.
- Con più di un profilo, il nome del profilo attivo appare nel titolo della finestra.

### Controllo parentale
- Impostazioni → Controllo parentale: imposta un PIN di 4–8 cifre per il profilo corrente. Viene salvato solo un hash scrypt con salt.
- Mentre è bloccato: le impostazioni (quindi anche l'eliminazione dei profili e il ripristino dei backup) chiedono il PIN, i gruppi di siti scelti sono nascosti ovunque (elenco, menu, ricerca, tavolozza) e i DevTools sono disattivati.
- Facoltativo: chiedi il PIN all'apertura di questo profilo (per il profilo di un genitore).
- Dopo 5 tentativi errati la richiesta del PIN attende 30 secondi. "Blocca ora" blocca di nuovo dopo lo sblocco.

### Temi
- Impostazioni → Tema: sistema, scuro o chiaro. Si applica a tutte le finestre contemporaneamente; "sistema" segue in tempo reale l'impostazione del sistema operativo.

### TMDB
- Inserisci la tua chiave API [TMDB](https://www.themoviedb.org/settings/api) (chiave v3 o token di lettura v4) nelle impostazioni per vedere locandina, anno, valutazione, generi e trama di fino a 12 film/serie a ogni ricerca. Lasciala vuota per disattivare TMDB.
- Le corrispondenze TMDB abilitano il filtro per genere e la vista "dove guardarlo"; i nomi dei generi sono nella lingua dell'app.

### Lingue
Arabo, ceco, tedesco, greco, inglese, spagnolo, persiano, francese, hindi, ungherese, indonesiano, italiano, giapponese, coreano, olandese, polacco, portoghese, rumeno, russo, svedese, thailandese, turco, ucraino, vietnamita, cinese semplificato e cinese tradizionale. Il cambio di lingua non richiede il riavvio.

---

## Installazione

Usa uno dei pacchetti compilati (generati in `dist/` da `npm run dist`):

| Piattaforma | Pacchetto |
|---|---|
| Linux | `AllStreams-<version>.AppImage` o `.deb` |
| Windows | Installer NSIS o `.exe` portabile |
| macOS | `.dmg` |

AppImage per Linux:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Sviluppo e compilazione

Requisiti: Node.js 20+ e npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

L'output va in `dist/`; l'icona dell'app è `build/icon.png`.

### Test

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Su Linux senza display, esegui il test end-to-end con `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) esegue entrambe le suite di test, poi compila i pacchetti per Linux, Windows e macOS; un tag `v*` li pubblica come release.

### Variabili d'ambiente

| Variabile | Descrizione |
|---|---|
| `ALLSTREAMS_GA_ID` | ID di misurazione Google Analytics 4 (facoltativo) |
| `ALLSTREAMS_GA_SECRET` | Secret API del Measurement Protocol GA4 (facoltativo) |
| `ALLSTREAMS_USER_DATA` | Usa un'altra cartella dei dati (usata dai test) |

Se entrambe sono vuote, le statistiche sono completamente disattivate e all'utente non viene mai chiesto nulla. Possono anche essere conservate in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), ignorato da git; in CI provengono dai secret `GA_MEASUREMENT_ID` e `GA_API_SECRET`.

---

## Cartella dei dati e backup

Tutti i dati si trovano nella cartella dei dati utente (condivisa dalle build di sviluppo e da quelle pacchettizzate):

| Piattaforma | Percorso |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

File per profilo: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
File globali: `profiles.json` (profili e hash dei PIN del controllo parentale), `site-health.json`, `site-overrides.json` (domini dei siti spostati), `search-templates.json` (cache dei modelli di ricerca), `analytics-id.json`.
Il profilo predefinito usa la cartella stessa; gli altri profili si trovano in `profiles/<id>/`.

**Backup:** Impostazioni → Backup → Esporta… / Importa…. Impostazioni, preferiti, libreria, cronologia e statistiche del profilo attivo vengono scritti in `allstreams-backup-YYYY-MM-DD.json`. L'importazione chiede conferma e riavvia l'app.

---

## Privacy

- Per le statistiche di utilizzo anonime viene usato **Google Analytics 4**. È **facoltativo**: è attivo per impostazione predefinita e può essere disattivato in qualsiasi momento nelle impostazioni. Le build senza credenziali GA4 non inviano mai nulla.
- Vengono inviati: nomi degli eventi e valori generici (nome del sito, versione, lingua, piattaforma) con un ID client casuale (UUID). Dopo due minuti di riproduzione effettiva, il film viene inviato una volta come visualizzazione di pagina intitolata **"Titolo del film (anno)"** (l'anno proviene dalla pagina, o da TMDB se hai impostato una chiave), ogni volta con un nuovo ID casuale e un indirizzo fisso al posto di quello reale, così i titoli possono essere contati ma mai collegati a te o tra loro.
- Le richieste di statistiche usano una sessione propria, separata dal blocco pubblicità che protegge i siti.
- URL e testi di ricerca non vengono **mai** inviati. La cronologia delle ricerche non viene mai scritta su disco; la cronologia di visione e le statistiche restano su questo computer e possono essere disattivate nelle impostazioni.

---

## Struttura del progetto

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

## Aggiungere un sito

Aggiungi una riga a `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: id del gruppo; il nome visualizzato è la chiave `group_<id>` nei file di lingua.
- `domains`: il sito stesso e i suoi domini mirror; la navigazione è consentita solo verso questi.

---

## Aggiungere una lingua

1. Copia `src/locales/en.json` in `src/locales/<code>.json`.
2. Traduci i valori (lascia invariate le chiavi).
3. Riavvia l'app; la lingua compare automaticamente nelle impostazioni.

---

## Licenza

MIT

> AllStreams è solo un browser; non ospita né distribuisce alcun contenuto. I siti di terze parti elencati sono responsabili dei propri contenuti e della loro legalità. Gli utenti sono responsabili del rispetto delle leggi del proprio paese.
