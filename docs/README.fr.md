# AllStreams

**Un navigateur de bureau qui réunit des centaines de sites de films, séries, animes et streaming en direct dans une seule fenêtre, et bloque les popups, les redirections et les publicités.**

Basé sur Electron ; fonctionne sous Linux, Windows et macOS. La liste des sites est compilée à partir de [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Écran principal](screenshots/main.png)

---

## Sommaire

- [Points forts](#points-forts)
- [Captures d'écran](#captures-décran)
- [Raccourcis clavier](#raccourcis-clavier)
- [Fonctionnalités en détail](#fonctionnalités-en-détail)
- [Installation](#installation)
- [Développement et compilation](#développement-et-compilation)
- [Dossier de données et sauvegarde](#dossier-de-données-et-sauvegarde)
- [Confidentialité](#confidentialité)
- [Structure du projet](#structure-du-projet)
- [Ajouter un site](#ajouter-un-site)
- [Ajouter une langue](#ajouter-une-langue)
- [Licence](#licence)

---

## Points forts

| | |
|---|---|
| 🛡️ **Protection contre les popups et les publicités** | Les nouvelles fenêtres/popups, les redirections vers des sites étrangers et les requêtes publicitaires/de pistage sont bloquées. |
| 🔎 **Recherche sur tous les sites** | Recherche un film ou une série sur des centaines de sites à la fois ; les résultats sont affichés par site ou regroupés par titre, avec des filtres par année, type et genre. |
| 📍 **Où regarder** | Choisissez une correspondance TMDB et voyez en direct quels sites proposent ce film, autres versions et suites comprises. |
| ⌨️ **Palette de commandes** | `Ctrl+P` trouve n'importe quel site, film enregistré, playlist, entrée d'historique, profil ou commande en tapant quelques lettres. |
| ⏯️ **Reprenez là où vous vous êtes arrêté** | Chaque film/épisode regardé est enregistré, la position de la vidéo est sauvegardée toutes les 5 secondes et restaurée à la réouverture de la page. |
| 📚 **Bibliothèque** | Liste « À regarder plus tard », playlists avec des éléments provenant de différents sites, historique de visionnage et statistiques de visionnage. |
| ⏭️ **Épisode suivant automatique** | Vers la fin d'un épisode, le suivant démarre après un compte à rebours de 10 secondes. |
| 🌙 **Minuteur de veille** | Met la vidéo en pause (ou quitte l'application) après 15 à 120 minutes ou à la fin de la vidéo en cours. |
| ⭐ **Favoris** | Ouvrez vos sites favoris d'une seule touche : `Ctrl+1…9`. |
| 🖼️ **Image dans l'image et mini-lecteur** | Détachez la vidéo dans une fenêtre PiP, ou réduisez l'application en une petite fenêtre toujours au premier plan. |
| 👥 **Profils** | Favoris, bibliothèque, historique, paramètres et connexions aux sites (cookies) séparés pour chaque personne. |
| 🔒 **Contrôle parental** | Un code PIN par profil protège les paramètres et masque les groupes de sites choisis. |
| 🎨 **Thèmes** | Sombre, clair ou selon le système. |
| 🩺 **Vérification de l'état des sites** | Détecte les sites hors service ou déplacés vers un nouveau domaine ; met à jour un site déplacé en un clic. |
| 🎬 **Intégration TMDB** | Avec votre propre clé TMDB, la recherche affiche affiches, année, note et résumé. |
| 🌍 **26 langues** | 26 langues d'interface ; la langue du système est détectée automatiquement. |
| 💾 **Sauvegarde** | Exportez / restaurez les données du profil dans un seul fichier JSON. |

---

## Captures d'écran

### Recherche multi-sites
La recherche commence par vos sites favoris et s'étend à tous les sites activés. Comprend des filtres par groupe, les recherches récentes, les filtres par année / type / genre, les vues « Par site / Par titre » et la vue « où regarder ».

![Recherche](screenshots/search.png)

### Où regarder
Cliquez sur une correspondance TMDB pour voir quels sites la proposent, en direct pendant la recherche. Les autres années et les suites sont signalées. Les filtres par année, type et genre se trouvent au-dessus des résultats ; le badge 🌙 de la barre d'outils indique un minuteur de veille en cours.

![Où regarder](screenshots/where-to-watch.png)

### Palette de commandes
`Ctrl+P` : tapez quelques lettres pour accéder à un site, un film enregistré, une playlist, une entrée d'historique, un profil ou une commande.

![Palette de commandes](screenshots/palette.png)

### Bibliothèque
Reprendre la lecture, À regarder plus tard, Historique, Statistiques et playlists.

![Bibliothèque](screenshots/library.png)

### Statistiques de visionnage (thème clair)
Temps de visionnage cette semaine et au total, vidéos terminées, série de jours, les 7 derniers jours et les sites les plus regardés.

![Statistiques](screenshots/statistics.png)

### Paramètres
Profils, contrôle parental, langue, thème, comportement au démarrage, recherches simultanées, action du minuteur de veille, épisode suivant automatique, historique, bloqueur de publicités, groupes de sites, clé TMDB, statistiques et sauvegarde.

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
| `Alt + ←` | Précédent |
| `Alt + →` | Suivant |
| `F5` | Recharger |
| `Ctrl + PageUp` | Site précédent |
| `Ctrl + PageDown` | Site suivant |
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

### Lecteur vidéo

Ces raccourcis fonctionnent lorsque le site a le focus, sur la vidéo principale de la page (même à l'intérieur d'un iframe) :

| Raccourci | Action |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avancer / reculer de 10 secondes |
| `Ctrl + ↑` / `Ctrl + ↓` | Augmenter / baisser le volume |
| `Ctrl + ]` / `Ctrl + [` | Plus rapide / plus lent (par pas de 0,25×) |
| `Ctrl + \` | Vitesse normale |
| `Ctrl + Space` | Lecture / pause |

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
| `‹` sélecteur de site `›` | Site précédent / liste des sites / site suivant |
| 📚 | Bibliothèque |
| 🔖 | Enregistrer cette page |
| ⧉ | Image dans l'image |
| ▣ | Mini-lecteur |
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
- Les favoris sont recherchés en premier, puis tous les autres sites activés dans l'ordre.
- Le nombre de sites recherchés simultanément est réglable (1–12, 6 par défaut).
- Les groupes à rechercher peuvent être choisis sur l'écran de recherche.
- Les résultats peuvent être affichés **par site** ou **regroupés par titre**.
- Les recherches sont conservées en mémoire pendant la session ; en répéter une affiche les résultats instantanément. Les 30 dernières recherches sont listées (jamais écrites sur le disque).
- Une recherche peut être arrêtée à tout moment.
- **Filtres :** une plage d'années s'applique aux correspondances TMDB et aux résultats des sites dont le titre contient une année (les résultats sans année restent visibles) ; le type (film / série) et le genre filtrent les correspondances TMDB.
- **Où regarder :** cliquez sur une correspondance TMDB pour lister les sites qui proposent ce film, mis à jour en direct pendant la recherche. Les correspondances exactes (même titre, année ± 1) viennent en premier, favoris en tête ; puis les autres années (remakes, marqués « autre année ») et les suites (titre commençant par celui du film, marqués « lié »).
- Tout résultat peut être ajouté à « À regarder plus tard » ou à une playlist depuis son menu.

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

### Sites
- **Plus de 450 sites** regroupés en films et séries, animes, dessins animés, dramas asiatiques, TV en direct, sports en direct, rediffusions sportives, classiques, archives de films, indépendants, soirées de visionnage et plus encore.
- Des groupes ou des sites individuels peuvent être désactivés dans les paramètres.
- **Au démarrage, ouvrir :** le premier favori, le dernier site, la dernière page ou le premier site de la liste.

### Vérification de l'état des sites
- S'exécute à la demande depuis les paramètres, ou automatiquement une fois par jour (1 minute après le démarrage).
- Vérifie chaque site dans une session séparée avec 12 requêtes parallèles : **ok**, **hors service** ou **déplacé** (redirige vers un domaine étranger).
- Les sites protégés par des défis Cloudflare sont considérés comme en ligne.
- Un site déplacé est basculé vers son nouveau domaine en un clic.

### Lecteur
- **Image dans l'image :** PiP natif pour la vidéo principale de la page ; bascule sur le mini-lecteur lorsque le site le refuse.
- **Mini-lecteur :** la fenêtre se réduit dans un coin de l'écran et reste au premier plan ; appuyez de nouveau pour la restaurer.
- **Commandes clavier :** avance/recul, volume, vitesse et lecture/pause pour la vidéo principale (voir [Lecteur vidéo](#lecteur-vidéo)).
- **Épisode suivant automatique :** 15 secondes avant la fin, la page et les cadres de son lecteur sont parcourus à la recherche d'un lien « épisode suivant » ; il est suivi après un compte à rebours de 10 secondes qui peut être annulé ou passé (« Lire maintenant »). Peut être désactivé dans les paramètres.
- **Minuteur de veille :** 15, 30, 45, 60, 90 ou 120 minutes, ou « À la fin de cette vidéo » ; « +10 min » le prolonge. Une notification arrive une minute avant. À l'échéance, la vidéo se met en pause et le plein écran est quitté, ou l'application se ferme (paramètre). L'épisode suivant automatique est suspendu tant que le minuteur attend la fin de la vidéo et pendant 5 minutes après son déclenchement.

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

Utilisez l'un des paquets compilés (générés dans `dist/` par `npm run dist`) :

| Plateforme | Paquet |
|---|---|
| Linux | `AllStreams-<version>.AppImage` ou `.deb` |
| Windows | Installateur NSIS ou `.exe` portable |
| macOS | `.dmg` |

AppImage Linux :

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Développement et compilation

Prérequis : Node.js 20+ et npm.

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

GitHub Actions (`.github/workflows/build.yml`) exécute les deux suites de tests, puis compile les paquets Linux, Windows et macOS ; une étiquette `v*` les publie en tant que release.

### Variables d'environnement

| Variable | Description |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de mesure Google Analytics 4 (facultatif) |
| `ALLSTREAMS_GA_SECRET` | Secret API du Measurement Protocol GA4 (facultatif) |
| `ALLSTREAMS_USER_DATA` | Utiliser un autre dossier de données (utilisé par les tests) |

Si les deux sont vides, les statistiques sont entièrement désactivées et rien n'est jamais demandé à l'utilisateur. Elles peuvent aussi être conservées dans `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), ignoré par git ; en CI, elles proviennent des secrets `GA_MEASUREMENT_ID` et `GA_API_SECRET`.

---

## Dossier de données et sauvegarde

Toutes les données se trouvent dans le dossier de données utilisateur (partagé par les versions de développement et empaquetées) :

| Plateforme | Emplacement |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Fichiers par profil : `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Fichiers globaux : `profiles.json` (profils et hachages de leur code PIN de contrôle parental), `site-health.json`, `site-overrides.json` (domaines des sites déplacés), `search-templates.json` (cache des modèles de recherche), `analytics-id.json`.
Le profil par défaut utilise le dossier lui-même ; les autres profils se trouvent dans `profiles/<id>/`.

**Sauvegarde :** Paramètres → Sauvegarde → Exporter… / Importer…. Les paramètres, favoris, bibliothèque, historique et statistiques du profil actif sont écrits dans `allstreams-backup-YYYY-MM-DD.json`. L'importation demande une confirmation et redémarre l'application.

---

## Confidentialité

- **Google Analytics 4** est utilisé pour les statistiques d’utilisation anonymes. C’est **facultatif** : activé par défaut, il peut être désactivé à tout moment dans les paramètres. Les builds sans identifiants GA4 n’envoient jamais rien.
- Données envoyées : noms d’événements et valeurs générales (nom du site, version, langue, plateforme) avec un identifiant client aléatoire (UUID). Après deux minutes de lecture réelle, le film est envoyé une fois sous forme de page vue intitulée **« Titre du film (année) »** (l’année provient de la page, ou de TMDB si vous avez défini une clé), avec un nouvel identifiant aléatoire à chaque fois et une adresse fixe au lieu de la vraie : les titres peuvent être comptés mais jamais reliés à vous ni entre eux.
- Les requêtes de statistiques utilisent leur propre session, distincte du bloqueur de publicités qui protège les sites.
- Les URL et les recherches ne sont **jamais** envoyées. L’historique de recherche n’est jamais écrit sur le disque ; l’historique et les statistiques de visionnage restent sur cet ordinateur et peuvent être désactivés dans les paramètres.

---

## Structure du projet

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

## Ajouter un site

Ajoutez une ligne à `src/data/sites.js` :

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group` : identifiant du groupe ; son nom affiché est la clé `group_<id>` dans les fichiers de langue.
- `domains` : le site lui-même et ses domaines miroirs ; la navigation n'est autorisée que vers ceux-ci.

---

## Ajouter une langue

1. Copiez `src/locales/en.json` vers `src/locales/<code>.json`.
2. Traduisez les valeurs (laissez les clés inchangées).
3. Redémarrez l'application ; la langue apparaît automatiquement dans les paramètres.

---

## Licence

MIT

> AllStreams n'est qu'un navigateur ; il n'héberge ni ne distribue aucun contenu. Les sites tiers répertoriés sont responsables de leur contenu et de sa légalité. Les utilisateurs sont responsables du respect des lois de leur pays.
