# AllStreams

**Un browser desktop che riunisce centinaia di siti di film, serie, anime e streaming dal vivo in un'unica finestra, e blocca popup, reindirizzamenti e pubblicità.**

Basato su Electron; funziona su Linux, Windows e macOS. L'elenco dei siti è compilato da [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Schermata principale](screenshots/where-to-watch.png)

---

## Indice

- [Punti di forza](#punti-di-forza)
- [Screenshot](#screenshot)
- [Scorciatoie da tastiera](#scorciatoie-da-tastiera)
- [Funzionalità in dettaglio](#funzionalità-in-dettaglio)
- [Installazione](#installazione)
- [Aggiornamenti](#aggiornamenti)
- [Sviluppo e compilazione](#sviluppo-e-compilazione)
- [Cartella dei dati, sincronizzazione e backup](#cartella-dei-dati-sincronizzazione-e-backup)
- [Privacy](#privacy)
- [Aggiungere un sito](#aggiungere-un-sito)
- [Aggiungere una lingua](#aggiungere-una-lingua)
- [Licenza](#licenza)

---

## Punti di forza

| | |
|---|---|
| 🛡️ **Protezione da popup e pubblicità** | Nuove finestre/popup, reindirizzamenti verso siti esterni e richieste pubblicitarie/di tracciamento vengono bloccati. |
| 🎞️ **Scopri** | Film e serie di tendenza, popolari, nuovi e più votati da TMDB, più suggerimenti basati su ciò che hai guardato. |
| 🔎 **Cerca su tutti i siti** | Cerca un film o una serie su centinaia di siti contemporaneamente; i risultati sono mostrati per sito o uniti per titolo, con filtri per anno, tipo e genere. |
| 📍 **Dove guardarlo** | Scegli una corrispondenza TMDB e vedi in tempo reale quali siti hanno quel film, incluse altre versioni e seguiti, oltre ai servizi di streaming ufficiali che lo offrono nel tuo paese. |
| 🗂️ **Schede** | Tieni aperti più siti o film fianco a fianco; clic centrale o `Ctrl`+clic su un risultato per aprirlo in una nuova scheda. |
| ⌨️ **Tavolozza comandi** | `Ctrl+P` trova qualsiasi sito, film salvato, playlist, voce della cronologia, profilo o comando digitando poche lettere. |
| ⏯️ **Riprendi da dove avevi interrotto** | Ogni film/episodio guardato viene registrato, la posizione del video è salvata ogni 5 secondi e ripristinata alla riapertura della pagina. |
| 📚 **Libreria** | Lista Guarda più tardi, playlist con elementi da siti diversi, le serie che segui, cronologia di visione e statistiche di visione. |
| 📥 **Importazione watchlist** | Porta la tua watchlist da Letterboxd, IMDb o Trakt (CSV) e scopri dove guardare ogni titolo. |
| 🔔 **Nuovi episodi** | Le serie che segui vengono controllate su TMDB; un nuovo episodio viene segnalato nella libreria e annunciato con una notifica. |
| 💬 **Sottotitoli** | Carica un file di sottotitoli locale o cerca su OpenSubtitles (con la tua chiave) e mostrali sopra il video di qualsiasi sito. |
| ⏩ **Salta le intro** | Clicca il pulsante «Salta intro» del sito stesso; `Ctrl+.` salta 85 secondi a mano. |
| ✕ **Chiusura dei popup** | Chiude i popup del sito che si aprono da soli (benvenuto, Discord, nuovo dominio…); `Ctrl+Shift+X` chiude qualsiasi altro. |
| 🎹 **Tasti multimediali** | I tasti riproduci/pausa, successivo e precedente della tastiera o delle cuffie controllano il video, anche con l'app in background. |
| ⏭️ **Episodio successivo automatico** | Durante i titoli di coda l'episodio successivo parte dopo un conto alla rovescia di 10 secondi; se la pagina non ha un pulsante "successivo", viene provato l'indirizzo dell'episodio successivo. |
| 🔊 **Amplificazione e livellamento del volume** | `Ctrl+↑` oltre il 100% amplifica i video troppo bassi fino al 300%; il livellamento alza i dialoghi bassi e abbassa le scene rumorose. |
| 🎌 **Sincronizzazione lista anime** | Gli episodi finiti sui siti di anime vengono segnati come visti su AniList o MyAnimeList. |
| 🌐 **DNS sicuro e proxy** | Il DNS over HTTPS (Cloudflare, Google, Quad9, AdGuard o un tuo server) aggira i blocchi a livello DNS; un proxy HTTP / SOCKS può trasportare il traffico dei siti. |
| 🤖 **Controllo remoto (MCP)** | Claude e gli altri client MCP su questo computer possono cercare, aprire pagine, cambiare scheda e controllare il lettore. |
| 🔗 **Link allstreams://** | Copia un link a qualsiasi pagina; aperto altrove, la apre in AllStreams in una nuova scheda. |
| 🌙 **Timer di spegnimento** | Mette in pausa il video (o chiude l'app) dopo 15–120 minuti o alla fine del video corrente. |
| ⭐ **Preferiti** | Apri i siti preferiti con un solo tasto: `Ctrl+1…9`. |
| 🖼️ **Picture-in-picture e mini lettore** | Sposta il video in una finestra PiP, o riduci l'app a una piccola finestra sempre in primo piano. |
| 👥 **Profili** | Preferiti, libreria, cronologia, impostazioni e accessi ai siti (cookie) separati per ogni persona. |
| 🔒 **Controllo parentale** | Un PIN per profilo protegge le impostazioni e nasconde i gruppi di siti scelti. |
| 🎨 **Temi** | Scuro, chiaro o come il sistema. |
| 🩺 **Controllo stato dei siti** | Rileva i siti non raggiungibili o spostati su un nuovo dominio; aggiorna un sito spostato con un clic. |
| 🎬 **Integrazione TMDB** | Con la tua chiave TMDB, la ricerca mostra locandine, anno, valutazione e trama. |
| 🌍 **26 lingue** | 26 lingue dell'interfaccia; la lingua di sistema viene rilevata automaticamente. |
| ☁️ **Sincronizzazione** | Mantieni uguali preferiti, libreria, cronologia e impostazioni sui tuoi computer tramite una cartella sincronizzata da Dropbox, iCloud Drive, OneDrive o Syncthing. |
| 💾 **Backup** | Esporta / ripristina i dati del profilo come un unico file JSON. |
| 🔄 **Aggiornamenti** | L’app cerca nuove versioni su GitHub, mostra cosa è cambiato e, se accetti, si aggiorna all’interno dell’app. L’elenco dei siti si aggiorna senza una nuova versione. |

---

## Screenshot

### Schermata principale
La pagina del film aperta dalla ricerca: popup, reindirizzamenti e pubblicità vengono bloccati; la barra degli strumenti contiene la casella di ricerca, il selettore dei siti, la libreria, salva, picture-in-picture, il mini lettore, i sottotitoli, il timer di spegnimento e i preferiti.

![Schermata principale](screenshots/main.png)

### Ricerca su più siti
La ricerca parte dai tuoi siti preferiti e si estende a ogni sito abilitato. Include filtri per gruppo, ricerche recenti, filtri per anno / tipo / genere, le viste "Per sito / Per titolo" e la vista "dove guardarlo".

![Ricerca](screenshots/search.png)

### Dove guardarlo
Fai clic su una corrispondenza TMDB per vedere quali siti ce l'hanno, in tempo reale mentre la ricerca è in corso, con il tempo di risposta di ogni sito. Altri anni e seguiti sono etichettati. I filtri per anno, tipo e genere si trovano sopra i risultati.

![Dove guardarlo](screenshots/where-to-watch.png)

### Tavolozza comandi
`Ctrl+P`: digita poche lettere per passare a un sito, film salvato, playlist, voce della cronologia, profilo o comando.

![Tavolozza comandi](screenshots/palette.png)

### Libreria
Continua a guardare (con la posizione di ripresa), Guarda più tardi, Cronologia, Serie, Scopri, Statistiche e playlist.

![Libreria](screenshots/library.png)

### Serie
Ogni serie che guardi, con l’ultimo episodio, un pulsante «Episodio successivo» e l’etichetta «Nuovo» quando ne è uscito uno più recente (TMDB).

![Serie](screenshots/series.png)

### Calendario delle uscite
Gli episodi delle tue serie usciti nell’ultima settimana e quelli previsti nei prossimi due mesi, giorno per giorno.

![Calendario delle uscite](screenshots/calendar.png)

### Scopri
Consigli «Per te» basati sulla cronologia, più le liste di tendenze, popolari, novità e più votati di TMDB.

![Scopri](screenshots/discover.png)

### Statistiche di visione (tema chiaro)
Tempo di visione di questa settimana e totale, video terminati, giorni consecutivi, gli ultimi 7 giorni e i siti più guardati.

![Statistiche](screenshots/statistics.png)

### Impostazioni
Raggruppate in schede con una navigazione laterale: Generali (profili, lingua, tema, avvio), Riproduzione, Ricerca e servizi (ricerche simultanee, chiavi TMDB e OpenSubtitles), Siti (gruppi, singoli siti, controllo dello stato), Privacy e sicurezza (cronologia, statistiche, controllo parentale), Dati e sincronizzazione (cartella di sincronizzazione, backup) e Aggiornamenti.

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
| `Alt + ←` | Indietro (all'inizio di una pagina aperta dai risultati di ricerca: torna ai risultati) |
| `Alt + →` | Avanti |
| `F5` | Ricarica |
| `Ctrl + PageUp` | Sito precedente |
| `Ctrl + PageDown` | Sito successivo |
| `Ctrl + T` | Nuova scheda (con il sito corrente) |
| `Ctrl + W` | Chiudi scheda |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Scheda successiva / precedente |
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
| `Ctrl + Shift + U` | Sottotitoli |
| `Ctrl + Shift + X` | Chiudi il popup in primo piano |
| `Ctrl + Shift + N` | Attiva / disattiva il livellamento del volume |

### Lettore video

Funzionano quando il sito ha il focus, sul video principale della pagina (anche all'interno di un iframe):

| Scorciatoia | Azione |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avanti / indietro di 10 secondi |
| `Ctrl + ↑` / `Ctrl + ↓` | Alza / abbassa il volume; oltre il 100% il volume viene amplificato fino al 300% |
| `Ctrl + ]` / `Ctrl + [` | Più veloce / più lento (passi di 0,25×) |
| `Ctrl + \` | Velocità normale |
| `Ctrl + Space` | Riproduci / pausa |
| `Ctrl + .` | Salta 85 secondi (intro) |

Funzionano anche i tasti multimediali della tastiera e delle cuffie, anche quando AllStreams è in background (purché la pagina abbia un video): **riproduci/pausa**, **successivo** (elemento successivo della playlist, altrimenti l'episodio successivo della pagina) e **precedente** (elemento precedente della playlist, altrimenti 10 secondi indietro).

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
| ↩ Risultati | Torna ai risultati di ricerca (mostrato su una pagina aperta da essi) |
| `‹` selettore sito `›` | Sito precedente / elenco siti / sito successivo |
| ＋ | Nuova scheda |
| 📚 | Libreria |
| 🔖 | Salva questa pagina |
| ⧉ | Picture-in-picture |
| ▣ | Mini lettore |
| 💬 | Sottotitoli |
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
- Vengono cercati prima i preferiti, poi tutti gli altri siti abilitati, a partire da quelli che funzionano meglio su questo computer: quanto spesso un sito ha risposto, ha avuto risultati e quanto velocemente, appreso dalle ricerche precedenti (quelle recenti contano di più). Passa il mouse sul nome di un sito per vederne i numeri.
- Il numero di siti cercati contemporaneamente è regolabile (1–32, predefinito 6; la modifica vale anche per la ricerca in corso).
- I gruppi in cui cercare possono essere scelti nella schermata di ricerca.
- I risultati possono essere mostrati **per sito** o **uniti per titolo**.
- Ripetere una ricerca ne mostra subito i risultati. Le ultime 30 ricerche sono elencate nella schermata di ricerca; cliccane una per tornare ai suoi risultati. Con **Ricorda le ricerche** (Impostazioni → Privacy e sicurezza, attivo per impostazione predefinita) le ultime 20 ricerche completate e i loro risultati restano anche dopo la chiusura dell'app; disattivarlo o "Cancella" le elimina.
- **Ritorno ai risultati:** una pagina aperta dai risultati mostra "↩ Risultati" nella barra degli strumenti, e `Alt+←` alla sua prima pagina riporta anch'esso lì: risultati, filtri e posizione di scorrimento come li hai lasciati.
- Clic centrale o `Ctrl`+clic su un risultato per aprirlo in una nuova scheda e tenere i risultati davanti a te.
- Una ricerca può essere interrotta in qualsiasi momento.
- **In riproduzione:** una casella di ricerca vuota propone il nome del film o della serie aperti nella pagina, selezionato: Invio lo cerca sugli altri siti, scrivere lo sostituisce.
- **Filtri:** un intervallo di anni si applica alle corrispondenze TMDB e ai risultati dei siti il cui titolo contiene un anno (i risultati senza anno restano visibili); tipo (film / serie) e genere filtrano le corrispondenze TMDB.
- **Dove guardarlo:** fai clic su una corrispondenza TMDB per elencare i siti che hanno quel film, aggiornati in tempo reale mentre la ricerca è in corso. Prima le corrispondenze esatte (stesso titolo, anno ± 1), con i preferiti in testa; poi altri anni (remake, etichettati "altro anno") e seguiti (titolo che inizia con il titolo del film, etichettati "correlato").
- **Servizi ufficiali:** la vista «Dove guardarlo» elenca anche i servizi di streaming che offrono il titolo nel tuo paese (abbonamento, gratis, con pubblicità, noleggio, acquisto), con un link a TMDB. I dati provengono da JustWatch tramite TMDB; il paese viene dall'impostazione della regione del sistema. Richiede la tua chiave TMDB; si può disattivare nelle impostazioni.
- Qualsiasi risultato può essere aggiunto a Guarda più tardi o a una playlist dal suo menu.

### Scopri
- Libreria → Scopri: Per te (suggerimenti in base a ciò che hai guardato), Di tendenza, Popolari, Novità e Più votati, per film o serie, con un filtro per genere. Richiede la tua chiave TMDB.
- Fai clic su un titolo per vedere dove guardarlo.

### Serie
- Le pagine degli episodi vengono riconosciute (S02E05, «stagione 2 episodio 5»…) e la serie compare in Libreria → Serie con l'ultimo episodio visto e un link al successivo.
- **Nuovi episodi:** con una chiave TMDB, le serie che segui vengono controllate alcune volte al giorno. Quando è uscito un episodio più recente di quello a cui sei arrivato, viene etichettato «Nuovo» in Libreria → Serie e viene mostrata una notifica una sola volta. Si può disattivare nelle impostazioni.
- **Calendario delle uscite:** Libreria → Calendario elenca, giorno per giorno, gli episodi delle serie che segui usciti nell’ultima settimana e quelli previsti nei prossimi due mesi (dati TMDB, usa il controllo dei nuovi episodi). Un episodio uscito si apre da dove eri rimasto.

### Sottotitoli
- `Ctrl+Shift+U` o 💬: carica un file `.srt` / `.vtt` locale, oppure cerca su [OpenSubtitles](https://www.opensubtitles.com/consumers) con la tua chiave API, e mostralo sopra il video della pagina, anche dentro un iframe. La sincronizzazione può essere spostata.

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
- **Watchlist:** importa l'esportazione CSV della tua watchlist di Letterboxd, IMDb o Trakt (vengono lette le colonne titolo e anno, i duplicati vengono saltati). Fai clic su un titolo per cercarlo su tutti i siti nella vista «Dove guardarlo».

### Siti
- **Oltre 480 siti** raggruppati in film e serie, anime, cartoni animati, drama asiatici, TV in diretta, sport in diretta, replay sportivi, classici, archivi cinematografici, indipendenti, watch party e altro.
- Gruppi o singoli siti possono essere disattivati nelle impostazioni.
- **All'avvio apri:** primo preferito, ultimo sito, ultima pagina o il primo sito dell'elenco.
- **L'elenco si aggiorna da solo:** le app installate scaricano `src/data/sites.js` da GitHub ogni 6 ore (letto come dati, mai eseguito, controllato voce per voce) e usano subito il nuovo elenco, senza riavvio; non serve una nuova versione.
- **Controllo settimanale:** un workflow di GitHub Actions confronta l'elenco con [fmhy.net/video](https://fmhy.net/video) ogni lunedì, verifica ogni sito e apre una pull request che aggiunge i nuovi siti, sposta i domini cambiati e rimuove quelli non più attivi.

### Controllo stato dei siti
- Si avvia su richiesta dalle impostazioni, o automaticamente una volta al giorno (1 minuto dopo l'avvio).
- Controlla ogni sito in una sessione separata con 24 richieste parallele: **ok**, **non raggiungibile** o **spostato** (reindirizza a un dominio esterno).
- I siti protetti dalle verifiche di Cloudflare sono considerati attivi.
- Un sito spostato viene passato al nuovo dominio con un clic.
- Accanto a ogni sito compare il tempo di risposta (reindirizzamenti inclusi): verde sotto 1 s, arancione oltre 3 s. I siti non raggiungibili o spostati si disattivano con un clic, annullabile per 10 secondi.

### Lettore
- **Picture-in-picture:** PiP nativo per il video principale della pagina; ripiega sul mini lettore quando il sito lo rifiuta.
- **Mini lettore:** la finestra si riduce in un angolo dello schermo e resta in primo piano; premi di nuovo per ripristinarla.
- **Controlli da tastiera:** avanzamento, volume, velocità e riproduci/pausa per il video principale (vedi [Lettore video](#lettore-video)).
- **Amplificazione del volume:** al 100% `Ctrl+↑` prosegue a 125%, 150%… fino al 300% tramite Web Audio; `Ctrl+↓` toglie prima l'amplificazione. I lettori che trasmettono da un altro indirizzo senza permesso per questo (CORS) non vengono toccati, perché l'amplificazione li renderebbe muti; un avviso lo segnala.
- **Livellamento del volume:** Impostazioni → Riproduzione → Uniforma il volume (o `Ctrl+Shift+N`) fa passare il video attraverso un compressore: dialoghi bassi più forti, esplosioni più morbide. Disattivato per impostazione predefinita.
- **Salta le intro:** il pulsante «Salta intro» (riassunto, titoli di coda) del sito stesso viene cliccato automaticamente; `Ctrl+.` salta 85 secondi a mano. Si può disattivare nelle impostazioni.
- **Chiusura dei popup:** i popup che un sito apre da solo (benvenuto, Discord / Telegram, nuovo dominio, avvisi sul blocco degli annunci) vengono chiusi con il loro pulsante di chiusura; quelli aperti da te, il lettore e le caselle di ricerca non vengono toccati e i link verso l'esterno non vengono mai cliccati. Si può disattivare nelle impostazioni. `Ctrl+Shift+X` (anche nella tavolozza comandi) chiude a mano il popup in primo piano, anche uno che il controllo automatico lascia stare; se il suo pulsante di chiusura non fa nulla, viene nascosto. Anche un livello posto sopra il video (pubblicità o avviso sopra il player) viene chiuso con il suo pulsante; i controlli del player non vengono mai toccati.
- **Tasti multimediali:** riproduci/pausa, successivo e precedente sulla tastiera o sulle cuffie (vedi [Lettore video](#lettore-video)).
- **Episodio successivo automatico:** verso la fine, la pagina e i frame del suo lettore vengono analizzati alla ricerca di un link "episodio successivo"; viene seguito dopo un conto alla rovescia di 10 secondi che può essere annullato o saltato ("Riproduci ora"). Nelle pagine degli episodi il conto alla rovescia parte durante i titoli di coda: 60 secondi prima della fine per impostazione predefinita (Impostazioni → Riproduzione → Conto alla rovescia del prossimo episodio: proprio alla fine, 30, 60, 90 o 120 secondi); gli altri video aspettano gli ultimi 15 secondi. Se la pagina non ha un link all'episodio successivo, il suo indirizzo viene ricavato da quello attuale (numero dell'episodio + 1) e proposto solo se il sito risponde. Uscire durante i titoli di coda conta comunque l'episodio come visto. Può essere disattivato nelle impostazioni.
- **Timer di spegnimento:** 15, 30, 45, 60, 90 o 120 minuti, oppure "Alla fine di questo video"; "+10 min" lo prolunga. Una notifica arriva un minuto prima. Allo scadere il video viene messo in pausa e si esce dallo schermo intero, oppure l'app si chiude (impostazione). L'episodio successivo automatico viene sospeso mentre il timer attende la fine del video e per 5 minuti dopo lo scadere.

### Schede
- `Ctrl+T` o ＋ apre una nuova scheda con il sito corrente; un clic centrale o `Ctrl`+clic su un risultato di ricerca, un elemento della libreria o una serie lo apre in una nuova scheda. Fino a 10 schede.
- Con più di una scheda compare una barra delle schede sotto la barra degli strumenti: clic per passare, clic centrale o ✕ per chiudere (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` per spostarsi tra di esse. Con una sola scheda la finestra appare come prima.
- Lasciando una scheda il suo video va in pausa. Tutto il resto (continua a guardare, cronologia, sottotitoli, episodio successivo, salto dell'intro) segue la scheda in primo piano.
- Ogni scheda va solo ai domini del proprio sito.

### Link allstreams://
- Il menu di salvataggio 🔖 ha **Copia link AllStreams**: `allstreams://open?url=…`. Aperto in un browser o in una chat su un computer con AllStreams, apre la pagina in una nuova scheda.
- Inoltre `allstreams://search?q=…` (cerca su tutti i siti) e `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` ("dove guardare").
- Si aprono solo pagine dei siti presenti nell'elenco; un sito nascosto dal controllo parentale no.

### Rete
- **DNS sicuro:** Impostazioni → Rete → DNS sicuro (DNS over HTTPS): Cloudflare, Google, Quad9, AdGuard (blocca anche i domini pubblicitari) o un tuo indirizzo DNS-over-HTTPS. Gli indirizzi dei siti vengono così risolti in modo cifrato, aggirando il blocco DNS del fornitore di internet. Si applica subito a tutta l'app.
- **Proxy:** `scheme://host:port` con http, https, socks4 o socks5 (ad esempio Tor su `socks5://127.0.0.1:9050`). Trasporta il traffico dei siti, della ricerca, del controllo dei siti, di TMDB e degli aggiornamenti. Vuoto = connessione diretta.

### Controllo remoto (MCP)
- Impostazioni → Rete → **Controllo remoto (MCP)** avvia un server [MCP](https://modelcontextprotocol.io) integrato, così Claude (Claude Code, Claude Desktop) o qualsiasi altro client MCP può guidare l'app: "trova Dune e riproducilo", "pausa", "quanto manca alla fine di questo episodio?".
- La connessione è **HTTPS**, con un certificato creato su questo computer (`mcp-cert.pem` nella cartella dei dati; la sua impronta SHA-256 è mostrata nelle impostazioni, sotto "Certificato"). Claude Code deve fidarsene tramite `NODE_EXTRA_CA_CERTS`.
- **Copia comando di Claude Code** copia due righe, ad esempio su Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Metti la prima riga nel profilo della tua shell (`~/.bashrc`, `~/.zshrc`; su Windows è una riga `setx`, da eseguire una volta), apri un nuovo terminale ed esegui la seconda riga. Se usi già `NODE_EXTRA_CA_CERTS` per un altro certificato, metti entrambi i certificati in un unico file.
- Strumenti:

  | Strumento | Cosa fa |
  |---|---|
  | `search` | Cerca su tutti i siti e restituisce le pagine trovate (titolo, sito, URL) |
  | `open` | Apre una pagina dai risultati / dalla libreria, o un sito per nome; facoltativamente in una nuova scheda |
  | `tabs` | Elenca, cambia, apre e chiude le schede |
  | `player` | Riproduci, pausa, avanzamento, volume (amplificazione inclusa), velocità, episodio successivo, picture-in-picture, mini lettore |
  | `now_playing` | La scheda attiva: sito, titolo, indirizzo, stagione / episodio, posizione e durata |
  | `library` | Continua a guardare, guarda più tardi, serie (con l'indirizzo dell'episodio successivo), cronologia, playlist |
  | `subtitles` | Cerca su OpenSubtitles (la tua chiave), ne mostra uno sul video, li disattiva |
  | `sleep_timer` | Avvia il timer di spegnimento, lo imposta su "fine di questo video", lo annulla o lo legge |
- **Sicurezza:** disattivato per impostazione predefinita. Ascolta solo su `127.0.0.1`, tramite TLS; ogni richiesta deve contenere il token (**Nuovo token** lo sostituisce), indicare questo computer come host e non può provenire da una pagina web (le richieste del browser vengono rifiutate). Si aprono solo i siti dell'elenco, mai un indirizzo arbitrario; i gruppi nascosti dal controllo parentale sono esclusi da ogni risposta e non si possono aprire; impostazioni, profili e PIN non si possono cambiare in questo modo. Ogni comando mostra un avviso nell'app.
- Da un altro computer: inoltra la porta via SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) e usa lì lo stesso comando.

### Sincronizzazione lista anime
- Impostazioni → Ricerca e servizi → Sincronizzazione lista anime: collega AniList e / o MyAnimeList. Quando un episodio su un sito del gruppo **Anime** viene guardato fino alla fine (o lasciato durante i titoli di coda per il successivo), viene segnato come visto sulla tua lista: l'avanzamento va solo avanti, una serie finita non viene toccata e l'ultimo episodio la segna come completata.
- La serie viene abbinata in modo rigoroso per titolo e stagione; se l'abbinamento non è certo, non viene cambiato nulla.
- Ogni servizio richiede un client ID dell'API: AniList su anilist.co/settings/developer (URL di reindirizzamento `https://anilist.co/api/v2/oauth/pin`), MyAnimeList su myanimelist.net/apiconfig (tipo "other", URL di reindirizzamento `http://localhost/allstreams`). L'accesso avviene in una piccola finestra dell'app.
- I token restano su questo computer (`accounts.json`, cifrato con il portachiavi di sistema dove disponibile) e non fanno parte dei backup né del file di sincronizzazione.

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

Scarica il pacchetto per il tuo sistema dall'[ultima release](https://github.com/tanaydin/AllStreams/releases/latest):

| Piattaforma | Pacchetto |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` o `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (installer; anche arm64) o `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) o `-mac-x64.dmg` (Intel) |

macOS con Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows con Scoop o winget:

```powershell
scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams
scoop install allstreams

winget install tanaydin.AllStreams
```

AppImage per Linux:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

L'app per macOS non è ancora notarizzata: se macOS dice che è danneggiata, esegui una volta `xattr -dr com.apple.quarantine /Applications/AllStreams.app`.

---

## Aggiornamenti

- All'avvio e una volta al giorno l'app chiede a GitHub l'ultima release (si può disattivare in Impostazioni → Aggiornamenti; «Cerca aggiornamenti» lì, in Informazioni e nel menu controlla subito). L'avviso mostra le note di rilascio e offre Aggiorna / Più tardi / Salta questa versione / Pagina di download.
- **L'installer di Windows e l'AppImage di Linux** scaricano l'aggiornamento in background e lo installano al riavvio.
- **macOS, il `.deb` e l’`.exe` portatile** si aggiornano anch’essi nell’app: il nuovo pacchetto viene scaricato; l’app macOS e l’`.exe` vengono sostituiti alla chiusura e riaperti (per una cartella non scrivibile il sistema chiede una password di amministratore; un’app avviata direttamente da Download viene installata in Applicazioni), il `.deb` viene installato dopo che il sistema chiede la password. Se un aggiornamento non si installa, l’app propone Riprova o la pagina di download; con Homebrew puoi anche eseguire `brew upgrade --cask allstreams`.
- L'**elenco dei siti** si aggiorna su tutte le piattaforme senza una nuova versione (vedi [Siti](#siti)).

---

## Sviluppo e compilazione

Requisiti: Node.js 20+ e npm. Leggi [CONTRIBUTING.md](../CONTRIBUTING.md) prima di inviare una pull request.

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

GitHub Actions (`.github/workflows/build.yml`) esegue entrambe le suite di test, poi compila i pacchetti per Linux, Windows e macOS. Un push su `main` pubblica una release quando la versione in `package.json` non ha ancora il tag `v<versione>` (aumenta la versione per pubblicare); anche il push di un tag `v*` ne pubblica una. Le note di rilascio vengono dal messaggio del commit «Release x.y.z» e dai commit successivi al tag precedente (`scripts/release-notes.sh`), dopodiché vengono aggiornati il tap Homebrew, il bucket Scoop e winget ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` esegue il controllo settimanale dell'elenco dei siti (`node scripts/site-report.js`; aggiungi `--apply` per modificare l'elenco in locale).

### Variabili d'ambiente

| Variabile | Descrizione |
|---|---|
| `ALLSTREAMS_GA_ID` | ID di misurazione Google Analytics 4 (facoltativo) |
| `ALLSTREAMS_GA_SECRET` | Secret API del Measurement Protocol GA4 (facoltativo) |
| `ALLSTREAMS_USER_DATA` | Usa un'altra cartella dei dati (usata dai test) |

Se entrambe sono vuote, le statistiche sono completamente disattivate e all'utente non viene mai chiesto nulla. Possono anche essere conservate in `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), ignorato da git; in CI provengono dai secret `ALLSTREAMS_GA_ID` e `ALLSTREAMS_GA_SECRET`.

---

## Cartella dei dati, sincronizzazione e backup

Tutti i dati si trovano nella cartella dei dati utente (condivisa dalle build di sviluppo e da quelle pacchettizzate):

| Piattaforma | Percorso |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

File per profilo: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (ricerche ricordate), `accounts.json` (accesso ad AniList / MyAnimeList, mai sincronizzato né incluso nei backup).
File globali: `profiles.json` (profili e hash dei PIN del controllo parentale), `site-list.json` (elenco dei siti scaricato da GitHub), `site-health.json`, `site-overrides.json` (domini dei siti spostati), `search-templates.json` (cache dei modelli di ricerca), `sync.json` (cartella di sincronizzazione di questo computer), `analytics-id.json`, `mcp.json` (token del controllo remoto di questo computer), `mcp-cert.pem` / `mcp-key.pem` (il suo certificato HTTPS e la chiave privata, creati su questo computer).
Il profilo predefinito usa la cartella stessa; gli altri profili si trovano in `profiles/<id>/`.

**Sincronizzazione:** Impostazioni → Dati e sincronizzazione → Scegli cartella…: su ogni computer scegli una cartella che Dropbox, iCloud Drive, OneDrive, Syncthing o simili mantengono sincronizzata. Preferiti, libreria, cronologia, serie, statistiche e impostazioni del profilo attivo vengono scritti lì come `AllStreams-sync.json` (altri profili: `AllStreams-sync-<nome>.json`) quando cambiano. Quando un computer trova dati più recenti scritti da un altro, chiede se caricarli (l'app si riavvia) o mantenere i propri. L'ultimo sito e l'ultima pagina restano specifici di ogni computer.

**Backup:** Impostazioni → Dati e sincronizzazione → Backup → Esporta… / Importa…. Impostazioni, preferiti, libreria, cronologia e statistiche del profilo attivo vengono scritti in `allstreams-backup-YYYY-MM-DD.json`. L'importazione chiede conferma e riavvia l'app.

---

## Privacy

- Per le statistiche di utilizzo anonime viene usato **Google Analytics 4**. È **facoltativo**: è attivo per impostazione predefinita e può essere disattivato in qualsiasi momento nelle impostazioni. Le build senza credenziali GA4 non inviano mai nulla.
- Vengono inviati: nomi degli eventi e valori generici (nome del sito, versione, lingua, piattaforma) con un ID client casuale (UUID). Dopo due minuti di riproduzione effettiva, il film viene inviato una volta come visualizzazione di pagina intitolata **"Titolo del film (anno)"** (l'anno proviene dalla pagina, o da TMDB se hai impostato una chiave), ogni volta con un nuovo ID casuale e un indirizzo fisso al posto di quello reale, così i titoli possono essere contati ma mai collegati a te o tra loro.
- **Paese:** preso dall'impostazione della regione del sistema (per esempio `IT`), non dall'indirizzo IP; inviato con gli eventi di utilizzo e le segnalazioni di errore, mai con i titoli dei film.
- I **rapporti sugli errori** vengono inviati con lo stesso consenso: gli errori non gestiti e i processi andati in crash vengono inviati come eventi `app_error` con il tipo di errore, la sua prima riga ripulita da percorsi di file, indirizzi, indirizzi e-mail e identificativi, il punto del codice dell'app in cui si è verificato, la versione e la piattaforma. Lo stesso errore viene inviato una volta per esecuzione, al massimo 10 per esecuzione.
- Le richieste di statistiche usano una sessione propria, separata dal blocco pubblicità che protegge i siti.
- **TMDB** (solo con la tua chiave): il testo di ricerca, i nomi delle serie che segui (per cercare nuovi episodi) e il titolo visualizzato (per i servizi ufficiali) vanno a TMDB, come con qualsiasi app TMDB.
- URL e testi di ricerca non vengono **mai** inviati alle statistiche. Le ricerche ricordate, la cronologia di visione e le statistiche restano su questo computer e possono essere disattivate nelle impostazioni.
- **AniList / MyAnimeList** (solo dopo averli collegati): il nome della serie anime e l'episodio che hai finito vengono inviati a quel servizio per aggiornare la tua lista.

---

## Aggiungere un sito

Aggiungi una riga a `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: id del gruppo; il nome visualizzato è la chiave `group_<id>` nei file di lingua.
- `domains`: il sito stesso e i suoi domini mirror; la navigazione è consentita solo verso questi.

Una volta inviato su `main`, le app installate ricevono il nuovo sito entro sei ore, senza una nuova release.

---

## Aggiungere una lingua

1. Copia `src/locales/en.json` in `src/locales/<code>.json`.
2. Traduci i valori (lascia invariate le chiavi).
3. Riavvia l'app; la lingua compare automaticamente nelle impostazioni.

---

## Licenza

MIT, vedi [LICENSE](../LICENSE).

> AllStreams è solo un browser; non ospita né distribuisce alcun contenuto. I siti di terze parti elencati sono responsabili dei propri contenuti e della loro legalità. Gli utenti sono responsabili del rispetto delle leggi del proprio paese.
