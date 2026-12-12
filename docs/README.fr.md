# AllStreams

**Un navigateur de bureau qui réunit des centaines de sites de films, séries, animes et streaming en direct dans une seule fenêtre, et bloque les popups, les redirections et les publicités.**

Basé sur Electron ; fonctionne sous Linux, Windows et macOS. La liste des sites est compilée à partir de [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Écran principal](screenshots/where-to-watch.png)

---

## Sommaire

- [Points forts](#points-forts)
- [Captures d'écran](#captures-décran)
- [Raccourcis clavier](#raccourcis-clavier)
- [Fonctionnalités en détail](#fonctionnalités-en-détail)
- [Installation](#installation)
- [Mises à jour](#mises-à-jour)
- [Développement et compilation](#développement-et-compilation)
- [Dossier de données, synchronisation et sauvegarde](#dossier-de-données-synchronisation-et-sauvegarde)
- [Confidentialité](#confidentialité)
- [Ajouter un site](#ajouter-un-site)
- [Ajouter une langue](#ajouter-une-langue)
- [Licence](#licence)

---

## Points forts

| | |
|---|---|
| 🛡️ **Protection contre les popups et les publicités** | Les nouvelles fenêtres/popups, les redirections vers des sites étrangers et les requêtes publicitaires/de pistage sont bloquées. |
| 🎞️ **Découvrir** | Films et séries tendances, populaires, nouveaux et les mieux notés sur TMDB, ainsi que des suggestions selon ce que vous avez regardé. |
| 🔎 **Recherche sur tous les sites** | Recherche un film ou une série sur des centaines de sites à la fois ; les résultats sont affichés par site ou regroupés par titre, avec des filtres par année, type et genre. |
| 📍 **Où regarder** | Choisissez une correspondance TMDB et voyez en direct quels sites proposent ce film, autres versions et suites comprises, ainsi que les services de streaming officiels qui le proposent dans votre pays. |
| 🗂️ **Onglets** | Gardez plusieurs sites ou films ouverts côte à côte ; clic du milieu ou `Ctrl`+clic sur un résultat pour l'ouvrir dans un nouvel onglet. |
| ⌨️ **Palette de commandes** | `Ctrl+P` trouve n'importe quel site, film enregistré, playlist, entrée d'historique, profil ou commande en tapant quelques lettres. |
| ⏯️ **Reprenez là où vous vous êtes arrêté** | Chaque film/épisode regardé est enregistré, la position de la vidéo est sauvegardée toutes les 5 secondes et restaurée à la réouverture de la page. |
| 📚 **Bibliothèque** | Liste « À regarder plus tard », playlists avec des éléments provenant de différents sites, les séries que vous suivez, historique de visionnage et statistiques de visionnage. |
| 📥 **Import de watchlist** | Importez votre watchlist depuis Letterboxd, IMDb ou Trakt (CSV) et trouvez où regarder chaque titre. |
| 🔔 **Nouveaux épisodes** | Les séries que vous suivez sont vérifiées sur TMDB ; un nouvel épisode est signalé dans la bibliothèque et annoncé par une notification. |
| 💬 **Sous-titres** | Chargez un fichier de sous-titres local ou cherchez sur OpenSubtitles (avec votre propre clé) et affichez-les sur la vidéo de n'importe quel site. |
| ⏩ **Passer les intros** | Clique sur le bouton « Passer l'intro » du site lui-même ; `Ctrl+.` avance de 85 secondes à la main. |
| ✕ **Fermeture des fenêtres surgissantes** | Ferme les fenêtres surgissantes du site qui s'ouvrent d'elles-mêmes (bienvenue, Discord, nouveau domaine…) ; `Ctrl+Shift+X` ferme toutes les autres. |
| 🎹 **Touches multimédia** | Les touches lecture/pause, suivant et précédent du clavier ou du casque contrôlent la vidéo, même quand l'application est en arrière-plan. |
| ⏭️ **Épisode suivant automatique** | Pendant le générique de fin, l'épisode suivant démarre après un compte à rebours de 10 secondes ; quand la page n'a pas de bouton « suivant », l'adresse de l'épisode suivant est essayée. |
| 🔊 **Amplification et égalisation du volume** | `Ctrl+↑` au-delà de 100 % amplifie les vidéos trop faibles jusqu'à 300 % ; l'égalisation rend les dialogues faibles plus forts et les scènes bruyantes plus douces. |
| 🎌 **Synchronisation de liste d'anime** | Les épisodes terminés sur les sites d'anime sont marqués comme vus sur AniList ou MyAnimeList. |
| 🌐 **DNS sécurisé et proxy** | Le DNS over HTTPS (Cloudflare, Google, Quad9, AdGuard ou votre propre serveur) contourne les blocages au niveau DNS ; un proxy HTTP / SOCKS peut acheminer le trafic des sites. |
| 🤖 **Contrôle à distance (MCP)** | Claude et les autres clients MCP de cet ordinateur peuvent rechercher, ouvrir des pages, changer d'onglet et piloter le lecteur. |
| 🔗 **Liens allstreams://** | Copiez un lien vers n'importe quelle page ; ouvert ailleurs, il l'affiche dans AllStreams dans un nouvel onglet. |
| 🌙 **Minuteur de veille** | Met la vidéo en pause (ou quitte l'application) après 15 à 120 minutes ou à la fin de la vidéo en cours. |
| ⭐ **Favoris** | Ouvrez vos sites favoris d'une seule touche : `Ctrl+1…9`. |
| 🖼️ **Image dans l'image et mini-lecteur** | Détachez la vidéo dans une fenêtre PiP, ou réduisez l'application en une petite fenêtre toujours au premier plan. |
| 👥 **Profils** | Favoris, bibliothèque, historique, paramètres et connexions aux sites (cookies) séparés pour chaque personne. |
| 🔒 **Contrôle parental** | Un code PIN par profil protège les paramètres et masque les groupes de sites choisis. |
| 🎨 **Thèmes** | Sombre, clair ou selon le système. |
| 🩺 **Vérification de l'état des sites** | Détecte les sites hors service ou déplacés vers un nouveau domaine ; met à jour un site déplacé en un clic. |
| 🎬 **Intégration TMDB** | Avec votre propre clé TMDB, la recherche affiche affiches, année, note et résumé. |
| 🌍 **26 langues** | 26 langues d'interface ; la langue du système est détectée automatiquement. |
| ☁️ **Synchronisation** | Gardez les mêmes favoris, bibliothèque, historique et paramètres sur vos ordinateurs grâce à un dossier synchronisé par Dropbox, iCloud Drive, OneDrive ou Syncthing. |
| 💾 **Sauvegarde** | Exportez / restaurez les données du profil dans un seul fichier JSON. |
| 🔄 **Mises à jour** | L’application vérifie les nouvelles versions sur GitHub, montre ce qui a changé et, avec votre accord, se met à jour dans l’application. La liste des sites se met à jour sans nouvelle version. |

---

## Captures d'écran

### Écran principal
La page du film ouverte depuis la recherche : les popups, les redirections et les publicités sont bloqués ; la barre d'outils contient le champ de recherche, le sélecteur de sites, la bibliothèque, l'enregistrement, l'image dans l'image, le mini-lecteur, les sous-titres, le minuteur de veille et les favoris.

![Écran principal](screenshots/main.png)

### Recherche multi-sites
La recherche commence par vos sites favoris et s'étend à tous les sites activés. Comprend des filtres par groupe, les recherches récentes, les filtres par année / type / genre, les vues « Par site / Par titre » et la vue « où regarder ».

![Recherche](screenshots/search.png)

### Où regarder
Cliquez sur une correspondance TMDB pour voir quels sites la proposent, en direct pendant la recherche, avec le temps de réponse de chaque site. Les autres années et les suites sont signalées. Les filtres par année, type et genre se trouvent au-dessus des résultats.

![Où regarder](screenshots/where-to-watch.png)

### Palette de commandes
`Ctrl+P` : tapez quelques lettres pour accéder à un site, un film enregistré, une playlist, une entrée d'historique, un profil ou une commande.

![Palette de commandes](screenshots/palette.png)

### Bibliothèque
Reprendre la lecture (avec la position de reprise), À regarder plus tard, Historique, Séries, Découvrir, Statistiques et playlists.

![Bibliothèque](screenshots/library.png)

### Séries
Chaque série que vous regardez, avec le dernier épisode, un bouton « Épisode suivant » et une étiquette « Nouveau » quand un épisode plus récent est sorti (TMDB).

![Séries](screenshots/series.png)

### Calendrier des sorties
Les épisodes de vos séries sortis la semaine dernière et ceux prévus dans les deux prochains mois, jour par jour.

![Calendrier des sorties](screenshots/calendar.png)

### Découvrir
Des recommandations « Pour vous » tirées de votre historique, et les listes tendances, populaires, nouveautés et mieux notés de TMDB.

![Découvrir](screenshots/discover.png)

### Statistiques de visionnage (thème clair)
Temps de visionnage cette semaine et au total, vidéos terminées, série de jours, les 7 derniers jours et les sites les plus regardés.

![Statistiques](screenshots/statistics.png)

### Paramètres
Regroupés en cartes avec une navigation latérale : Général (profils, langue, thème, démarrage), Lecture, Recherche et services (recherches simultanées, clés TMDB et OpenSubtitles), Sites (groupes, sites individuels, vérification de l'état), Confidentialité et sécurité (historique, statistiques, contrôle parental), Données et synchronisation (dossier de synchronisation, sauvegarde) et Mises à jour.

![Paramètres](screenshots/settings.png)

### Contrôle parental
Un code PIN par profil ; les groupes choisis sont masqués tant que le verrou est actif, et les paramètres demandent le code PIN.

![Contrôle parental](screenshots/parental-lock.png)

---

## Raccourcis clavier

Le menu de l'application est masqué, mais tous ses raccourcis fonctionnent. Sous macOS, utilisez `Cmd` au lieu de `Ctrl`.

### Navigation

| Raccourci | Action |
|---|---|
| `Alt + ←` | Précédent (au début d'une page ouverte depuis les résultats de recherche : retour aux résultats) |
| `Alt + →` | Suivant |
| `F5` | Recharger |
| `Ctrl + PageUp` | Site précédent |
| `Ctrl + PageDown` | Site suivant |
| `Ctrl + T` | Nouvel onglet (avec le site actuel) |
| `Ctrl + W` | Fermer l'onglet |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Onglet suivant / précédent |
| `F11` | Plein écran |
| `F12` | Outils de développement (DevTools ; masqués lorsque le contrôle parental est actif) |

### Favoris

| Raccourci | Action |
|---|---|
| `Ctrl + D` | Ajouter / retirer le site actuel des favoris |
| `Ctrl + 1` … `Ctrl + 9` | Ouvrir le site favori 1–9 |

### Recherche, bibliothèque et lecteur

| Raccourci | Action |
|---|---|
| `Ctrl + P` | Palette de commandes |
| `Ctrl + K` | Placer le curseur dans le champ de recherche |
| `Ctrl + L` | Afficher / masquer le panneau de la bibliothèque |
| `Ctrl + S` | Enregistrer la page actuelle (à regarder plus tard / ajouter à une playlist) |
| `Ctrl + Shift + ←` | Élément précédent de la playlist |
| `Ctrl + Shift + →` | Élément suivant de la playlist |
| `Ctrl + Shift + P` | Image dans l'image |
| `Ctrl + Shift + M` | Mini-lecteur |
| `Ctrl + Shift + S` | Minuteur de veille |
| `Ctrl + Shift + U` | Sous-titres |
| `Ctrl + Shift + X` | Fermer la fenêtre surgissante au premier plan |
| `Ctrl + Shift + N` | Activer / désactiver l'égalisation du volume |

### Lecteur vidéo

Ces raccourcis fonctionnent lorsque le site a le focus, sur la vidéo principale de la page (même à l'intérieur d'un iframe) :

| Raccourci | Action |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avancer / reculer de 10 secondes |
| `Ctrl + ↑` / `Ctrl + ↓` | Augmenter / baisser le volume ; au-delà de 100 %, le volume est amplifié jusqu'à 300 % |
| `Ctrl + ]` / `Ctrl + [` | Plus rapide / plus lent (par pas de 0,25×) |
| `Ctrl + \` | Vitesse normale |
| `Ctrl + Space` | Lecture / pause |
| `Ctrl + .` | Avancer de 85 secondes (intro) |

Les touches multimédia du clavier et du casque fonctionnent aussi, même quand AllStreams est en arrière-plan (tant que la page contient une vidéo) : **lecture/pause**, **suivant** (élément suivant de la playlist, sinon l'épisode suivant de la page) et **précédent** (élément précédent de la playlist, sinon 10 secondes en arrière).

### Fenêtres

| Raccourci | Action |
|---|---|
| `Ctrl + ,` | Paramètres |
| `F1` | À propos |
| `Esc` | Fermer le panneau / la boîte de dialogue / la palette ouvert(e), quitter le champ de recherche ou la vue « où regarder » |
| `Enter` | Valider (lors du renommage d'une playlist) |

### Boutons de la barre d'outils

| Bouton | Action |
|---|---|
| `←` `→` `⟳` `⌂` | Précédent, suivant, recharger, page d'accueil du site |
| 🔍 Champ de recherche | Rechercher sur tous les sites (la flèche déroulante affiche les recherches récentes) |
| ↩ Résultats | Retour aux résultats de recherche (affiché sur une page ouverte depuis ceux-ci) |
| `‹` sélecteur de site `›` | Site précédent / liste des sites / site suivant |
| ＋ | Nouvel onglet |
| 📚 | Bibliothèque |
| 🔖 | Enregistrer cette page |
| ⧉ | Image dans l'image |
| ▣ | Mini-lecteur |
| 💬 | Sous-titres |
| 🌙 | Minuteur de veille (affiche les minutes restantes pendant qu'il tourne) |
| ☆ / ★ | Ajouter / retirer des favoris |
| ⚙ | Paramètres |

---

## Fonctionnalités en détail

### Sécurité et blocage des publicités
- **Blocage des popups :** les demandes d'ouverture de fenêtre des sites sont refusées ; toute fenêtre n'appartenant pas à l'application est détruite dès son apparition.
- **Protection contre les redirections :** le cadre principal ne peut naviguer que vers les domaines propres du site (et ses miroirs répertoriés) ; les redirections publicitaires sont bloquées.
- **Script anti-popup :** injecté dans chaque page et iframe ; désactive `window.open`, `alert`, `confirm`, `prompt` et ouvre les liens `target="_blank"` sur place.
- **Bloqueur de publicités et de traceurs :** propulsé par [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList, etc.) ; peut être désactivé dans les paramètres.
- **Autorisations :** seuls le plein écran et le verrouillage du pointeur sont autorisés ; notifications, géolocalisation, caméra, etc. sont refusées.

### Recherche multi-sites
- Les favoris sont recherchés en premier, puis tous les autres sites activés, en commençant par ceux qui fonctionnent le mieux sur cet ordinateur : à quelle fréquence un site a répondu, a eu des résultats et à quelle vitesse, appris des recherches précédentes (les plus récentes comptent le plus). Survolez le nom d'un site pour voir ses chiffres.
- Le nombre de sites recherchés simultanément est réglable (1–32, 6 par défaut ; un changement s’applique aussi à la recherche en cours).
- Les groupes à rechercher peuvent être choisis sur l'écran de recherche.
- Les résultats peuvent être affichés **par site** ou **regroupés par titre**.
- Répéter une recherche affiche ses résultats instantanément. Les 30 dernières recherches sont listées sur l'écran de recherche ; cliquez sur l'une d'elles pour revenir à ses résultats. Avec **Mémoriser les recherches** (Paramètres → Confidentialité et sécurité, activé par défaut), les 20 dernières recherches terminées et leurs résultats sont conservés après la fermeture de l'application ; le désactiver ou « Effacer » les supprime.
- **Retour aux résultats :** une page ouverte depuis les résultats affiche « ↩ Résultats » dans la barre d'outils, et `Alt+←` sur sa première page y revient aussi : résultats, filtres et position de défilement tels que vous les avez laissés.
- Clic du milieu ou `Ctrl`+clic sur un résultat pour l'ouvrir dans un nouvel onglet tout en gardant les résultats sous les yeux.
- Une recherche peut être arrêtée à tout moment.
- **En cours de lecture :** un champ de recherche vide propose le nom du film ou de la série ouvert sur la page, sélectionné : Entrée le cherche sur les autres sites, taper le remplace.
- **Filtres :** une plage d'années s'applique aux correspondances TMDB et aux résultats des sites dont le titre contient une année (les résultats sans année restent visibles) ; le type (film / série) et le genre filtrent les correspondances TMDB.
- **Où regarder :** cliquez sur une correspondance TMDB pour lister les sites qui proposent ce film, mis à jour en direct pendant la recherche. Les correspondances exactes (même titre, année ± 1) viennent en premier, favoris en tête ; puis les autres années (remakes, marqués « autre année ») et les suites (titre commençant par celui du film, marqués « lié »).
- **Services officiels :** la vue « Où regarder » liste aussi les services de streaming qui proposent le titre dans votre pays (abonnement, gratuit, avec publicités, location, achat), avec un lien vers TMDB. Les données viennent de JustWatch via TMDB ; le pays provient du réglage de région du système. Nécessite votre clé TMDB ; désactivable dans les paramètres.
- Tout résultat peut être ajouté à « À regarder plus tard » ou à une playlist depuis son menu.

### Découvrir
- Bibliothèque → Découvrir : Pour vous (suggestions selon ce que vous avez regardé), Tendances, Populaires, Nouveautés et Mieux notés, pour les films ou les séries, avec un filtre par genre. Nécessite votre clé TMDB.
- Cliquez sur un titre pour voir où le regarder.

### Séries
- Les pages d'épisodes sont reconnues (S02E05, « saison 2 épisode 5 »…) et la série apparaît dans Bibliothèque → Séries avec le dernier épisode vu et un lien vers le suivant.
- **Nouveaux épisodes :** avec une clé TMDB, les séries que vous suivez sont vérifiées plusieurs fois par jour. Quand un épisode plus récent que celui où vous en êtes a été diffusé, il est marqué « Nouveau » dans Bibliothèque → Séries et une notification s'affiche une fois. Désactivable dans les paramètres.
- **Calendrier des sorties :** Bibliothèque → Calendrier affiche, jour par jour, les épisodes de vos séries sortis la semaine dernière et ceux prévus dans les deux prochains mois (données TMDB, utilise la vérification des nouveaux épisodes). Un épisode sorti s’ouvre là où vous vous êtes arrêté.

### Sous-titres
- `Ctrl+Shift+U` ou 💬 : chargez un fichier `.srt` / `.vtt` local, ou cherchez sur [OpenSubtitles](https://www.opensubtitles.com/consumers) avec votre propre clé d'API, et affichez-le sur la vidéo de la page, même dans un iframe. Le décalage peut être ajusté.

### Reprendre la lecture et historique
- Les pages de films/épisodes (et non les pages d'accueil ou de recherche d'un site) sont enregistrées avec leur titre et leur image de couverture (`og:image`).
- La vidéo principale de la page (de plus d'une minute, même à l'intérieur d'un iframe) est détectée et sa position est sauvegardée toutes les 5 secondes.
- Lorsque la page est rouverte et que la position sauvegardée dépasse 30 secondes, la vidéo s'y positionne et une notification « Reprise à … » apparaît.
- L'historique peut être désactivé dans les paramètres et effacé élément par élément ou entièrement.

### Statistiques de visionnage
- Bibliothèque → Statistiques : temps de visionnage cette semaine et au total, vidéos terminées, série de jours, un graphique en barres des 7 derniers jours et les sites les plus regardés.
- Comptabilisées uniquement pendant la lecture de la vidéo et lorsque l'historique est activé ; stockées uniquement sur cet ordinateur (`stats.json`, inclus dans les sauvegardes) et peuvent être effacées.

### Palette de commandes
- `Ctrl+P` ouvre un champ de recherche sur tout : commandes, sites (favoris en premier), playlists, à regarder plus tard, historique récent et profils.
- Correspondance approximative (« vmt » trouve Vumeto), accents ignorés ; la première ligne propose toujours « Rechercher … sur tous les sites ».
- `↑` `↓` pour se déplacer, `Enter` pour exécuter, `Esc` pour fermer.

### Bibliothèque et playlists
- **Reprendre la lecture :** éléments non terminés.
- **À regarder plus tard :** éléments enregistrés.
- **Historique :** chaque page de contenu visitée.
- **Playlists :** éléments de n'importe quel site ; créer, renommer, supprimer, réorganiser par glisser-déposer. Pendant la lecture d'une playlist, passez à l'élément précédent/suivant avec les raccourcis.
- **Watchlist :** importez l'export CSV de votre watchlist Letterboxd, IMDb ou Trakt (les colonnes titre et année sont lues, les doublons ignorés). Cliquez sur un titre pour le rechercher sur tous les sites dans la vue « Où regarder ».

### Sites
- **Plus de 480 sites** regroupés en films et séries, animes, dessins animés, dramas asiatiques, TV en direct, sports en direct, rediffusions sportives, classiques, archives de films, indépendants, soirées de visionnage et plus encore.
- Des groupes ou des sites individuels peuvent être désactivés dans les paramètres.
- **Au démarrage, ouvrir :** le premier favori, le dernier site, la dernière page ou le premier site de la liste.
- **La liste se met à jour toute seule :** les applications installées téléchargent `src/data/sites.js` depuis GitHub toutes les 6 heures (lu comme des données, jamais exécuté, vérifié entrée par entrée) et utilisent aussitôt la nouvelle liste, sans redémarrage ; aucune nouvelle version n'est nécessaire.
- **Vérification hebdomadaire :** un workflow GitHub Actions compare chaque lundi la liste avec [fmhy.net/video](https://fmhy.net/video), teste chaque site et ouvre une pull request qui ajoute les nouveaux sites, déplace les domaines modifiés et retire les sites morts.

### Vérification de l'état des sites
- S'exécute à la demande depuis les paramètres, ou automatiquement une fois par jour (1 minute après le démarrage).
- Vérifie chaque site dans une session séparée avec 24 requêtes parallèles : **ok**, **hors service** ou **déplacé** (redirige vers un domaine étranger).
- Les sites protégés par des défis Cloudflare sont considérés comme en ligne.
- Un site déplacé est basculé vers son nouveau domaine en un clic.
- Le temps de réponse de chaque site (redirections comprises) s'affiche à côté : vert sous 1 s, orange au-delà de 3 s. Les sites injoignables ou déplacés peuvent être désactivés en un clic, avec une annulation possible pendant 10 secondes.

### Lecteur
- **Image dans l'image :** PiP natif pour la vidéo principale de la page ; bascule sur le mini-lecteur lorsque le site le refuse.
- **Mini-lecteur :** la fenêtre se réduit dans un coin de l'écran et reste au premier plan ; appuyez de nouveau pour la restaurer.
- **Commandes clavier :** avance/recul, volume, vitesse et lecture/pause pour la vidéo principale (voir [Lecteur vidéo](#lecteur-vidéo)).
- **Amplification du volume :** à 100 %, `Ctrl+↑` continue à 125 %, 150 %… jusqu'à 300 % via Web Audio ; `Ctrl+↓` retire d'abord l'amplification. Les lecteurs qui diffusent depuis une autre adresse sans autorisation pour cela (CORS) ne sont pas touchés, car l'amplification les rendrait muets ; une notification le signale.
- **Égalisation du volume :** Paramètres → Lecture → Égaliser le volume (ou `Ctrl+Shift+N`) fait passer la vidéo par un compresseur : dialogues faibles plus forts, explosions plus douces. Désactivée par défaut.
- **Passer les intros :** le bouton « Passer l'intro » (récap, générique) du site lui-même est cliqué automatiquement ; `Ctrl+.` avance de 85 secondes à la main. Peut être désactivé dans les paramètres.
- **Fermeture des fenêtres surgissantes:** les fenêtres qu'un site ouvre de lui-même (bienvenue, Discord / Telegram, nouveau domaine, avertissements de bloqueur de publicités) sont fermées avec leur propre bouton de fermeture ; celles que vous ouvrez, le lecteur et les champs de recherche ne sont pas touchés, et les liens vers l'extérieur ne sont jamais cliqués. Désactivable dans les paramètres. `Ctrl+Shift+X` (aussi dans la palette de commandes) ferme à la main la fenêtre surgissante au premier plan, même celle que la vérification automatique laisse tranquille ; si son bouton de fermeture ne fait rien, elle est masquée. Une couche placée sur la vidéo (publicité ou annonce sur le lecteur) est aussi fermée avec son propre bouton de fermeture ; les commandes du lecteur ne sont jamais touchées.
- **Touches multimédia :** lecture/pause, suivant et précédent sur le clavier ou le casque (voir [Lecteur vidéo](#lecteur-vidéo)).
- **Épisode suivant automatique :** vers la fin, la page et les cadres de son lecteur sont parcourus à la recherche d'un lien « épisode suivant » ; il est suivi après un compte à rebours de 10 secondes qui peut être annulé ou passé (« Lire maintenant »). Sur les pages d'épisode, le compte à rebours démarre pendant le générique de fin : 60 secondes avant la fin par défaut (Paramètres → Lecture → Compte à rebours de l'épisode suivant : tout à la fin, 30, 60, 90 ou 120 secondes) ; les autres vidéos attendent les 15 dernières secondes. Quand la page n'a pas de lien vers l'épisode suivant, son adresse est déduite de l'adresse actuelle (numéro d'épisode + 1) et proposée seulement si le site y répond. Quitter pendant le générique compte quand même l'épisode comme vu. Peut être désactivé dans les paramètres.
- **Minuteur de veille :** 15, 30, 45, 60, 90 ou 120 minutes, ou « À la fin de cette vidéo » ; « +10 min » le prolonge. Une notification arrive une minute avant. À l'échéance, la vidéo se met en pause et le plein écran est quitté, ou l'application se ferme (paramètre). L'épisode suivant automatique est suspendu tant que le minuteur attend la fin de la vidéo et pendant 5 minutes après son déclenchement.

### Onglets
- `Ctrl+T` ou ＋ ouvre un nouvel onglet avec le site actuel ; un clic du milieu ou `Ctrl`+clic sur un résultat de recherche, un élément de la bibliothèque ou une série l'ouvre dans un nouvel onglet. Jusqu'à 10 onglets.
- Avec plus d'un onglet, une barre d'onglets apparaît sous la barre d'outils : cliquez pour changer, clic du milieu ou ✕ pour fermer (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` pour passer de l'un à l'autre. Avec un seul onglet, la fenêtre reste comme avant.
- Quitter un onglet met sa vidéo en pause. Tout le reste (reprendre la lecture, historique, sous-titres, épisode suivant, passage de l'intro) suit l'onglet au premier plan.
- Chaque onglet ne va que vers les domaines de son propre site.

### Liens allstreams://
- Le menu d'enregistrement 🔖 propose **Copier le lien AllStreams** : `allstreams://open?url=…`. Ouvert dans un navigateur ou une discussion sur un ordinateur où AllStreams est installé, il affiche la page dans un nouvel onglet.
- Aussi `allstreams://search?q=…` (rechercher sur tous les sites) et `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` (« où regarder »).
- Seules les pages des sites de la liste s'ouvrent ; un site masqué par le contrôle parental ne s'ouvre pas.

### Réseau
- **DNS sécurisé :** Paramètres → Réseau → DNS sécurisé (DNS over HTTPS) : Cloudflare, Google, Quad9, AdGuard (bloque aussi les domaines publicitaires) ou votre propre adresse DNS-over-HTTPS. Les adresses des sites sont alors résolues de façon chiffrée, ce qui contourne le blocage DNS du fournisseur d'accès. S'applique à toute l'application d'un coup.
- **Proxy :** `scheme://host:port` avec http, https, socks4 ou socks5 (par exemple Tor sur `socks5://127.0.0.1:9050`). Achemine le trafic des sites, de la recherche, de la vérification des sites, de TMDB et des mises à jour. Vide = connexion directe.

### Contrôle à distance (MCP)
- Paramètres → Réseau → **Contrôle à distance (MCP)** démarre un serveur [MCP](https://modelcontextprotocol.io) intégré, pour que Claude (Claude Code, Claude Desktop) ou tout autre client MCP puisse piloter l'application : « trouve Dune et lance-le », « pause », « combien reste-t-il de cet épisode ? ».
- La connexion est en **HTTPS**, avec un certificat créé sur cet ordinateur (`mcp-cert.pem` dans le dossier de données ; son empreinte SHA-256 est affichée dans les paramètres, sous « Certificat »). Claude Code doit lui faire confiance via `NODE_EXTRA_CA_CERTS`.
- **Copier la commande Claude Code** copie deux lignes, par exemple sous Linux / macOS :
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Mettez la première ligne dans le profil de votre shell (`~/.bashrc`, `~/.zshrc` ; sous Windows c'est une ligne `setx`, à exécuter une fois), ouvrez un nouveau terminal et exécutez la seconde ligne. Si vous utilisez déjà `NODE_EXTRA_CA_CERTS` pour un autre certificat, réunissez les deux certificats dans un seul fichier.
- Outils :

  | Outil | Ce qu'il fait |
  |---|---|
  | `search` | Recherche sur tous les sites et renvoie les pages trouvées (titre, site, URL) |
  | `open` | Ouvre une page des résultats / de la bibliothèque, ou un site par son nom ; éventuellement dans un nouvel onglet |
  | `tabs` | Liste, change, ouvre et ferme les onglets |
  | `player` | Lecture, pause, avance/recul, volume (amplification comprise), vitesse, épisode suivant, image dans l'image, mini-lecteur |
  | `now_playing` | L'onglet actif : site, titre, adresse, saison / épisode, position et durée |
  | `library` | Reprendre la lecture, à regarder plus tard, séries (avec l'adresse de l'épisode suivant), historique, playlists |
  | `subtitles` | Recherche sur OpenSubtitles (votre clé), en affiche un sur la vidéo, les désactive |
  | `sleep_timer` | Démarre la minuterie de mise en veille, la règle sur « fin de cette vidéo », l'annule ou la lit |
- **Sécurité :** désactivé par défaut. Il n'écoute que sur `127.0.0.1`, via TLS ; chaque requête doit fournir le jeton (**Nouveau jeton** le remplace), désigner cet ordinateur comme hôte et ne pas venir d'une page web (les requêtes de navigateur sont refusées). Seuls les sites de la liste s'ouvrent, jamais une adresse arbitraire ; les groupes masqués par le contrôle parental sont exclus de toutes les réponses et ne peuvent pas être ouverts ; les paramètres, les profils et le code PIN ne peuvent pas être modifiés par ce biais. Chaque commande affiche une notification dans l'application.
- Depuis un autre ordinateur : redirigez le port via SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) et utilisez la même commande là-bas.

### Synchronisation de liste d'anime
- Paramètres → Recherche et services → Synchronisation de liste d'anime : connectez AniList et / ou MyAnimeList. Quand un épisode sur un site du groupe **Anime** est regardé jusqu'au bout (ou quitté pendant le générique pour le suivant), il est marqué comme vu sur votre liste : la progression ne fait qu'avancer, une série terminée n'est pas touchée et le dernier épisode la marque comme terminée.
- La série est associée strictement par titre et saison ; si l'association n'est pas certaine, rien n'est modifié.
- Chaque service demande un identifiant client d'API : AniList sur anilist.co/settings/developer (URL de redirection `https://anilist.co/api/v2/oauth/pin`), MyAnimeList sur myanimelist.net/apiconfig (type « other », URL de redirection `http://localhost/allstreams`). La connexion se fait dans une petite fenêtre de l'application.
- Les jetons restent sur cet ordinateur (`accounts.json`, chiffré avec le trousseau du système quand il est disponible) et ne font partie ni des sauvegardes ni du fichier de synchronisation.

### Profils
- Chaque profil a ses propres favoris, bibliothèque, historique, paramètres et **session de navigation séparée** (cookies, connexions aux sites).
- Créez, renommez et supprimez des profils dans les paramètres ; changer de profil redémarre l'application.
- Avec plus d'un profil, le nom du profil actif apparaît dans le titre de la fenêtre.

### Contrôle parental
- Paramètres → Contrôle parental : définissez un code PIN de 4 à 8 chiffres pour le profil actuel. Seul un hachage scrypt salé est stocké.
- Lorsque le verrou est actif : les paramètres (donc aussi la suppression de profil et la restauration de sauvegarde) demandent le code PIN, les groupes de sites choisis sont masqués partout (liste, menu, recherche, palette) et les DevTools sont désactivés.
- Facultatif : demander le code PIN à l'ouverture de ce profil (pour le profil d'un parent).
- Après 5 essais erronés, la demande de code PIN attend 30 secondes. « Verrouiller » verrouille à nouveau après un déverrouillage.

### Thèmes
- Paramètres → Thème : Système, Sombre ou Clair. S'applique à toutes les fenêtres à la fois ; « Système » suit en direct le réglage du système d'exploitation.

### TMDB
- Saisissez votre propre clé API [TMDB](https://www.themoviedb.org/settings/api) (clé v3 ou jeton de lecture v4) dans les paramètres pour voir l'affiche, l'année, la note, les genres et le résumé de jusqu'à 12 films/séries à chaque recherche. Laissez-la vide pour désactiver TMDB.
- Les correspondances TMDB activent le filtre par genre et la vue « où regarder » ; les noms de genres sont affichés dans la langue de l'application.

### Langues
Arabe, tchèque, allemand, grec, anglais, espagnol, persan, français, hindi, hongrois, indonésien, italien, japonais, coréen, néerlandais, polonais, portugais, roumain, russe, suédois, thaï, turc, ukrainien, vietnamien, chinois simplifié et chinois traditionnel. Changer de langue ne nécessite aucun redémarrage.

---

## Installation

Téléchargez le paquet pour votre système depuis la [dernière version](https://github.com/tanaydin/AllStreams/releases/latest) :

| Plateforme | Paquet |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` ou `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (installateur ; aussi arm64) ou `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) ou `-mac-x64.dmg` (Intel) |

macOS avec Homebrew :

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows avec Scoop ou winget :

```powershell
scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams
scoop install allstreams

winget install tanaydin.AllStreams
```

AppImage Linux :

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

L'application macOS n'est pas encore notarisée : si macOS indique qu'elle est endommagée, exécutez une fois `xattr -dr com.apple.quarantine /Applications/AllStreams.app`.

---

## Mises à jour

- Au démarrage puis une fois par jour, l'application demande à GitHub la dernière version (désactivable dans Paramètres → Mises à jour ; « Rechercher des mises à jour » à cet endroit, dans À propos et dans le menu vérifie immédiatement). La fenêtre affiche les notes de version et propose Mettre à jour / Plus tard / Ignorer cette version / Page de téléchargement.
- **L'installateur Windows et l'AppImage Linux** téléchargent la mise à jour en arrière-plan et l'installent au redémarrage.
- **macOS, le `.deb` et le `.exe` portable** se mettent aussi à jour dans l’application : le nouveau paquet est téléchargé ; l’app macOS et le `.exe` sont remplacés à la fermeture puis relancés (pour un dossier non modifiable, le système demande un mot de passe administrateur ; une app lancée directement depuis Téléchargements est installée dans Applications), le `.deb` est installé après la demande de mot de passe du système. Si une mise à jour ne peut pas être installée, l’app propose Réessayer ou la page de téléchargement ; avec Homebrew, `brew upgrade --cask allstreams` fonctionne aussi.
- La **liste des sites** se met à jour sur toutes les plateformes sans nouvelle version (voir [Sites](#sites)).

---

## Développement et compilation

Prérequis : Node.js 20+ et npm. Consultez [CONTRIBUTING.md](../CONTRIBUTING.md) avant d'envoyer une pull request.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

La sortie va dans `dist/` ; l'icône de l'application est `build/icon.png`.

### Tests

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Sous Linux sans écran, lancez le test de bout en bout avec `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) exécute les deux suites de tests, puis compile les paquets Linux, Windows et macOS. Un push sur `main` publie une release lorsque la version de `package.json` n'a pas encore d'étiquette `v<version>` (augmentez la version pour publier) ; pousser une étiquette `v*` en publie aussi une. Les notes de version proviennent du message du commit « Release x.y.z » et des commits depuis l'étiquette précédente (`scripts/release-notes.sh`), puis le tap Homebrew, le bucket Scoop et winget sont mis à jour ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` exécute la vérification hebdomadaire de la liste des sites (`node scripts/site-report.js` ; ajoutez `--apply` pour modifier la liste en local).

### Variables d'environnement

| Variable | Description |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de mesure Google Analytics 4 (facultatif) |
| `ALLSTREAMS_GA_SECRET` | Secret API du Measurement Protocol GA4 (facultatif) |
| `ALLSTREAMS_USER_DATA` | Utiliser un autre dossier de données (utilisé par les tests) |

Si les deux sont vides, les statistiques sont entièrement désactivées et rien n'est jamais demandé à l'utilisateur. Elles peuvent aussi être conservées dans `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), ignoré par git ; en CI, elles proviennent des secrets `ALLSTREAMS_GA_ID` et `ALLSTREAMS_GA_SECRET`.

---

## Dossier de données, synchronisation et sauvegarde

Toutes les données se trouvent dans le dossier de données utilisateur (partagé par les versions de développement et empaquetées) :

| Plateforme | Emplacement |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Fichiers par profil : `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (recherches mémorisées), `accounts.json` (connexion AniList / MyAnimeList, jamais synchronisé ni sauvegardé).
Fichiers globaux : `profiles.json` (profils et hachages de leur code PIN de contrôle parental), `site-list.json` (liste des sites téléchargée depuis GitHub), `site-health.json`, `site-overrides.json` (domaines des sites déplacés), `search-templates.json` (cache des modèles de recherche), `sync.json` (dossier de synchronisation de cet ordinateur), `analytics-id.json`, `mcp.json` (jeton de contrôle à distance de cet ordinateur), `mcp-cert.pem` / `mcp-key.pem` (son certificat HTTPS et sa clé privée, créés sur cet ordinateur).
Le profil par défaut utilise le dossier lui-même ; les autres profils se trouvent dans `profiles/<id>/`.

**Synchronisation :** Paramètres → Données et synchronisation → Choisir un dossier… : sur chaque ordinateur, choisissez un dossier que Dropbox, iCloud Drive, OneDrive, Syncthing ou un service similaire garde synchronisé. Les favoris, la bibliothèque, l'historique, les séries, les statistiques et les paramètres du profil actif y sont écrits dans `AllStreams-sync.json` (autres profils : `AllStreams-sync-<nom>.json`) lorsqu'ils changent. Quand un ordinateur trouve des données plus récentes écrites par un autre, il demande s'il faut les charger (l'application redémarre) ou garder les siennes. Le dernier site et la dernière page restent propres à chaque ordinateur.

**Sauvegarde :** Paramètres → Données et synchronisation → Sauvegarde → Exporter… / Importer…. Les paramètres, favoris, bibliothèque, historique et statistiques du profil actif sont écrits dans `allstreams-backup-YYYY-MM-DD.json`. L'importation demande une confirmation et redémarre l'application.

---

## Confidentialité

- **Google Analytics 4** est utilisé pour les statistiques d’utilisation anonymes. C’est **facultatif** : activé par défaut, il peut être désactivé à tout moment dans les paramètres. Les builds sans identifiants GA4 n’envoient jamais rien.
- Données envoyées : noms d’événements et valeurs générales (nom du site, version, langue, plateforme) avec un identifiant client aléatoire (UUID). Après deux minutes de lecture réelle, le film est envoyé une fois sous forme de page vue intitulée **« Titre du film (année) »** (l’année provient de la page, ou de TMDB si vous avez défini une clé), avec un nouvel identifiant aléatoire à chaque fois et une adresse fixe au lieu de la vraie : les titres peuvent être comptés mais jamais reliés à vous ni entre eux.
- **Pays :** tiré du paramètre de région du système (par exemple `FR`), pas de l'adresse IP ; envoyé avec les événements d'utilisation et les rapports d'erreur, jamais avec les titres de films.
- Les **rapports d'erreur** sont envoyés avec le même consentement : les erreurs non interceptées et les processus plantés sont envoyés comme événements `app_error` avec le type d'erreur, sa première ligne débarrassée des chemins de fichiers, adresses, adresses e-mail et identifiants, l'endroit du code de l'application où elle s'est produite, la version et la plateforme. Une même erreur est envoyée une fois par exécution, 10 au maximum par exécution.
- Les requêtes de statistiques utilisent leur propre session, distincte du bloqueur de publicités qui protège les sites.
- **TMDB** (uniquement avec votre propre clé) : le texte recherché, le nom des séries que vous suivez (pour trouver les nouveaux épisodes) et le titre affiché (pour les services officiels) sont envoyés à TMDB, comme avec toute application TMDB.
- Les URL et les recherches ne sont **jamais** envoyées aux statistiques. Les recherches mémorisées, l’historique et les statistiques de visionnage restent sur cet ordinateur et peuvent être désactivés dans les paramètres.
- **AniList / MyAnimeList** (seulement après les avoir connectés) : le nom de la série d'anime et l'épisode que vous avez terminé sont envoyés à ce service pour mettre à jour votre liste.

---

## Ajouter un site

Ajoutez une ligne à `src/data/sites.js` :

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group` : identifiant du groupe ; son nom affiché est la clé `group_<id>` dans les fichiers de langue.
- `domains` : le site lui-même et ses domaines miroirs ; la navigation n'est autorisée que vers ceux-ci.

Une fois poussé sur `main`, le nouveau site arrive dans les applications installées en moins de six heures, sans nouvelle release.

---

## Ajouter une langue

1. Copiez `src/locales/en.json` vers `src/locales/<code>.json`.
2. Traduisez les valeurs (laissez les clés inchangées).
3. Redémarrez l'application ; la langue apparaît automatiquement dans les paramètres.

---

## Licence

MIT, voir [LICENSE](../LICENSE).

> AllStreams n'est qu'un navigateur ; il n'héberge ni ne distribue aucun contenu. Les sites tiers répertoriés sont responsables de leur contenu et de sa légalité. Les utilisateurs sont responsables du respect des lois de leur pays.
