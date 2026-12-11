# AllStreams

**Un navegador de escritorio que reúne cientos de sitios de películas, series, anime y streaming en directo en una sola ventana, y bloquea ventanas emergentes, redirecciones y anuncios.**

Construido sobre Electron; funciona en Linux, Windows y macOS. La lista de sitios se ha recopilado de [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Pantalla principal](screenshots/main.png)

---

## Contenido

- [Lo más destacado](#lo-más-destacado)
- [Capturas de pantalla](#capturas-de-pantalla)
- [Atajos de teclado](#atajos-de-teclado)
- [Funciones en detalle](#funciones-en-detalle)
- [Instalación](#instalación)
- [Desarrollo y compilación](#desarrollo-y-compilación)
- [Carpeta de datos y copia de seguridad](#carpeta-de-datos-y-copia-de-seguridad)
- [Privacidad](#privacidad)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Añadir un sitio](#añadir-un-sitio)
- [Añadir un idioma](#añadir-un-idioma)
- [Licencia](#licencia)

---

## Lo más destacado

| | |
|---|---|
| 🛡️ **Protección contra ventanas emergentes y anuncios** | Se bloquean las ventanas nuevas/emergentes, las redirecciones a sitios ajenos y las solicitudes de anuncios y rastreadores. |
| 🔎 **Buscar en todos los sitios** | Busca una película o serie en cientos de sitios a la vez; los resultados se muestran por sitio o agrupados por título, con filtros de año, tipo y género. |
| 📍 **Dónde ver** | Elige una coincidencia de TMDB y ve en directo qué sitios tienen esa película, incluidas otras versiones y secuelas. |
| ⌨️ **Paleta de comandos** | `Ctrl+P` encuentra cualquier sitio, película guardada, lista, entrada del historial, perfil o comando escribiendo unas pocas letras. |
| ⏯️ **Sigue donde lo dejaste** | Se registra cada película/episodio que ves; la posición del vídeo se guarda cada 5 segundos y se restaura al volver a abrir la página. |
| 📚 **Biblioteca** | Lista de Ver más tarde, listas de reproducción con elementos de distintos sitios historial de reproducción y estadísticas de visionado. |
| ⏭️ **Siguiente episodio automático** | Cerca del final de un episodio, el siguiente empieza tras una cuenta atrás de 10 segundos. |
| 🌙 **Temporizador de apagado** | Pausa el vídeo (o sal de la aplicación) tras 15–120 minutos o cuando termine el vídeo actual. |
| ⭐ **Favoritos** | Abre tus sitios favoritos con una sola tecla: `Ctrl+1…9`. |
| 🖼️ **Imagen en imagen y minirreproductor** | Saca el vídeo a una ventana de imagen en imagen o reduce la aplicación a una pequeña ventana siempre visible. |
| 👥 **Perfiles** | Favoritos, biblioteca, historial, ajustes e inicios de sesión en sitios (cookies) separados para cada persona. |
| 🔒 **Control parental** | Un PIN por perfil protege los ajustes y oculta los grupos de sitios elegidos. |
| 🎨 **Temas** | Oscuro, claro o según el sistema. |
| 🩺 **Comprobación de sitios** | Detecta los sitios caídos o trasladados a un nuevo dominio; actualiza un sitio trasladado con un clic. |
| 🎬 **Integración con TMDB** | Con tu propia clave de TMDB, la búsqueda muestra pósteres, año, valoración y sinopsis. |
| 🌍 **26 idiomas** | 26 idiomas de interfaz; el idioma del sistema se detecta automáticamente. |
| 💾 **Copia de seguridad** | Exporta / restaura los datos del perfil como un único archivo JSON. |

---

## Capturas de pantalla

### Búsqueda en varios sitios
La búsqueda empieza por tus sitios favoritos y se extiende a todos los sitios activados. Incluye filtros por grupo, búsquedas recientes, filtros de año / tipo / género, las vistas «Por sitio / Por título» y la vista «dónde ver».

![Búsqueda](screenshots/search.png)

### Dónde ver
Haz clic en una coincidencia de TMDB para ver qué sitios la tienen, en directo mientras avanza la búsqueda. Otros años y secuelas se etiquetan. Los filtros de año, tipo y género están encima de los resultados; la insignia 🌙 de la barra de herramientas indica un temporizador de apagado en marcha.

![Dónde ver](screenshots/where-to-watch.png)

### Paleta de comandos
`Ctrl+P`: escribe unas pocas letras para saltar a un sitio, película guardada, lista, entrada del historial, perfil o comando.

![Paleta de comandos](screenshots/palette.png)

### Biblioteca
Seguir viendo, Ver más tarde, Historial, Estadísticas y listas de reproducción.

![Biblioteca](screenshots/library.png)

### Estadísticas de visionado (tema claro)
Tiempo de visionado esta semana y en total, vídeos terminados, racha de días, los últimos 7 días y los sitios más vistos.

![Estadísticas](screenshots/statistics.png)

### Ajustes
Perfiles, control parental, idioma, tema, comportamiento al iniciar, búsquedas simultáneas, acción del temporizador de apagado, siguiente episodio automático, historial, bloqueador de anuncios, grupos de sitios, clave de TMDB, analítica y copia de seguridad.

![Ajustes](screenshots/settings.png)

### Control parental
Un PIN por perfil; los grupos elegidos se ocultan mientras está bloqueado y los ajustes piden el PIN.

![Control parental](screenshots/parental-lock.png)

---

## Atajos de teclado

El menú de la aplicación está oculto, pero todos sus atajos funcionan. En macOS usa `Cmd` en lugar de `Ctrl`.

### Navegación

| Atajo | Acción |
|---|---|
| `Alt + ←` | Atrás |
| `Alt + →` | Adelante |
| `F5` | Recargar |
| `Ctrl + PageUp` | Sitio anterior |
| `Ctrl + PageDown` | Sitio siguiente |
| `F11` | Pantalla completa |
| `F12` | Herramientas de desarrollo (DevTools; ocultas mientras el control parental está activo) |

### Favoritos

| Atajo | Acción |
|---|---|
| `Ctrl + D` | Añadir / quitar el sitio actual de favoritos |
| `Ctrl + 1` … `Ctrl + 9` | Abrir el sitio favorito 1–9 |

### Búsqueda, biblioteca y reproductor

| Atajo | Acción |
|---|---|
| `Ctrl + P` | Paleta de comandos |
| `Ctrl + K` | Enfocar el cuadro de búsqueda |
| `Ctrl + L` | Mostrar/ocultar el panel de la biblioteca |
| `Ctrl + S` | Guardar la página actual (ver más tarde / añadir a una lista) |
| `Ctrl + Shift + ←` | Elemento anterior de la lista |
| `Ctrl + Shift + →` | Elemento siguiente de la lista |
| `Ctrl + Shift + P` | Imagen en imagen |
| `Ctrl + Shift + M` | Minirreproductor |
| `Ctrl + Shift + S` | Temporizador de apagado |

### Reproductor de vídeo

Funcionan mientras el sitio tiene el foco, sobre el vídeo principal de la página (incluso dentro de un iframe):

| Atajo | Acción |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avanzar / retroceder 10 segundos |
| `Ctrl + ↑` / `Ctrl + ↓` | Subir / bajar el volumen |
| `Ctrl + ]` / `Ctrl + [` | Más rápido / más lento (pasos de 0,25×) |
| `Ctrl + \` | Velocidad normal |
| `Ctrl + Space` | Reproducir / pausar |

### Ventanas

| Atajo | Acción |
|---|---|
| `Ctrl + ,` | Ajustes |
| `F1` | Acerca de |
| `Esc` | Cerrar el panel / diálogo / paleta abiertos, salir del cuadro de búsqueda o de la vista «dónde ver» |
| `Enter` | Confirmar (al renombrar una lista) |

### Botones de la barra de herramientas

| Botón | Acción |
|---|---|
| `←` `→` `⟳` `⌂` | Atrás, adelante, recargar, página principal del sitio |
| 🔍 Cuadro de búsqueda | Buscar en todos los sitios (la flecha desplegable muestra las búsquedas recientes) |
| `‹` selector de sitio `›` | Sitio anterior / lista de sitios / sitio siguiente |
| 📚 | Biblioteca |
| 🔖 | Guardar esta página |
| ⧉ | Imagen en imagen |
| ▣ | Minirreproductor |
| 🌙 | Temporizador de apagado (muestra los minutos restantes mientras está en marcha) |
| ☆ / ★ | Añadir / quitar de favoritos |
| ⚙ | Ajustes |

---

## Funciones en detalle

### Seguridad y bloqueo de anuncios
- **Bloqueo de ventanas emergentes:** se deniegan las solicitudes de los sitios para abrir ventanas; cualquier ventana que no pertenezca a la aplicación se destruye en cuanto aparece.
- **Protección contra redirecciones:** el marco principal solo puede navegar a los dominios propios del sitio (y sus espejos registrados); se bloquean las redirecciones publicitarias.
- **Script antiemergentes:** se inyecta en cada página e iframe; desactiva `window.open`, `alert`, `confirm`, `prompt` y abre los enlaces `target="_blank"` en la misma ventana.
- **Bloqueador de anuncios y rastreadores:** basado en [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList, etc.); se puede desactivar en los ajustes.
- **Permisos:** solo se permiten la pantalla completa y el bloqueo del puntero; se deniegan notificaciones, geolocalización, cámara, etc.

### Búsqueda en varios sitios
- Primero se buscan los favoritos y luego, por orden, todos los demás sitios activados.
- El número de sitios buscados a la vez es configurable (1–12, 6 por defecto).
- Los grupos en los que buscar se pueden elegir en la pantalla de búsqueda.
- Los resultados pueden mostrarse **por sitio** o **agrupados por título**.
- Las búsquedas se mantienen en memoria durante la sesión; repetir una muestra los resultados al instante. Se listan las 30 últimas búsquedas (nunca se escriben en disco).
- Una búsqueda puede detenerse en cualquier momento.
- **Filtros:** un rango de años se aplica a las coincidencias de TMDB y a los resultados de sitios cuyo título incluye un año (los resultados sin año siguen visibles); el tipo (película / serie) y el género filtran las coincidencias de TMDB.
- **Dónde ver:** haz clic en una coincidencia de TMDB para listar los sitios que tienen esa película, actualizados en directo mientras avanza la búsqueda. Primero van las coincidencias exactas (mismo título, año ± 1), con los favoritos delante; después otros años (remakes, etiquetados «otro año») y secuelas (títulos que empiezan por el título de la película, etiquetados «relacionado»).
- Cualquier resultado puede añadirse a Ver más tarde o a una lista desde su menú.

### Seguir viendo e historial
- Las páginas de películas/episodios (no las páginas de inicio o de búsqueda de un sitio) se registran con su título e imagen de portada (`og:image`).
- Se detecta el vídeo principal de la página (de más de un minuto, incluso dentro de un iframe) y su posición se guarda cada 5 segundos.
- Al volver a abrir la página, si la posición guardada supera los 30 segundos, el vídeo salta a ella y aparece el aviso «Continuar desde …».
- El historial se puede desactivar en los ajustes y borrar elemento a elemento o por completo.

### Estadísticas de visionado
- Biblioteca → Estadísticas: tiempo de visionado esta semana y en total, vídeos terminados, racha de días, un gráfico de barras de los últimos 7 días y los sitios más vistos.
- Solo se cuenta mientras el vídeo se reproduce y el historial está activado; se guarda solo en este ordenador (`stats.json`, incluido en las copias de seguridad) y se puede borrar.

### Paleta de comandos
- `Ctrl+P` abre un cuadro de búsqueda sobre todo: comandos, sitios (favoritos primero), listas, Ver más tarde, historial reciente y perfiles.
- Coincidencia aproximada («vmt» encuentra Vumeto), sin tener en cuenta los acentos; la primera línea siempre ofrece «Buscar … en todos los sitios».
- `↑` `↓` para moverse, `Enter` para ejecutar, `Esc` para cerrar.

### Biblioteca y listas de reproducción
- **Seguir viendo:** elementos sin terminar.
- **Ver más tarde:** elementos guardados.
- **Historial:** todas las páginas de contenido visitadas.
- **Listas:** elementos de cualquier sitio; crear, renombrar, eliminar y reordenar arrastrando y soltando. Al reproducir desde una lista, salta al elemento anterior/siguiente con atajos.

### Sitios
- **Más de 450 sitios** agrupados en películas y series, anime, dibujos animados, dramas asiáticos, TV en directo, deportes en directo, repeticiones deportivas, clásicos, archivos de cine, indie, watch parties y más.
- Los grupos o sitios individuales se pueden desactivar en los ajustes.
- **Al iniciar, abrir:** el primer favorito, el último sitio, la última página o el primer sitio de la lista.

### Comprobación de sitios
- Se ejecuta a petición desde los ajustes o automáticamente una vez al día (1 minuto después del inicio).
- Comprueba cada sitio en una sesión separada con 12 solicitudes en paralelo: **ok**, **caído** o **trasladado** (redirige a un dominio ajeno).
- Los sitios protegidos por desafíos de Cloudflare cuentan como activos.
- Un sitio trasladado se cambia a su nuevo dominio con un clic.

### Reproductor
- **Imagen en imagen:** imagen en imagen nativa para el vídeo principal de la página; recurre al minirreproductor si el sitio lo impide.
- **Minirreproductor:** la ventana se reduce a una esquina de la pantalla y permanece encima; pulsa de nuevo para restaurarla.
- **Controles de teclado:** buscar, volumen, velocidad y reproducir/pausar para el vídeo principal (consulta [Reproductor de vídeo](#reproductor-de-vídeo)).
- **Siguiente episodio automático:** 15 segundos antes del final se busca un enlace de «siguiente episodio» en la página y en los marcos de su reproductor; se sigue tras una cuenta atrás de 10 segundos que puede cancelarse u omitirse («Reproducir ahora»). Se puede desactivar en los ajustes.
- **Temporizador de apagado:** 15, 30, 45, 60, 90 o 120 minutos, o «Cuando termine este vídeo»; «+10 min» lo amplía. Un minuto antes llega una notificación. Al terminar, el vídeo se pausa y se sale de la pantalla completa, o la aplicación se cierra (según el ajuste). El siguiente episodio automático queda en espera mientras el temporizador espera al final del vídeo y durante 5 minutos después de dispararse.

### Perfiles
- Cada perfil tiene sus propios favoritos, biblioteca, historial, ajustes y una **sesión de navegador separada** (cookies, inicios de sesión en sitios).
- Los perfiles se crean, renombran y eliminan en los ajustes; cambiar de perfil reinicia la aplicación.
- Con más de un perfil, el nombre del perfil activo aparece en el título de la ventana.

### Control parental
- Ajustes → Control parental: establece un PIN de 4–8 dígitos para el perfil actual. Solo se guarda un hash scrypt con sal.
- Mientras está bloqueado: los ajustes (y por tanto también la eliminación de perfiles y la restauración de copias de seguridad) piden el PIN, los grupos de sitios elegidos se ocultan en todas partes (lista, menú, búsqueda, paleta) y DevTools queda desactivado.
- Opcional: pedir el PIN al abrir este perfil (para el perfil de un padre o una madre).
- Tras 5 intentos fallidos, la petición del PIN espera 30 segundos. «Bloquear ahora» vuelve a bloquear tras desbloquear.

### Temas
- Ajustes → Tema: Sistema, Oscuro o Claro. Se aplica a todas las ventanas a la vez; «Sistema» sigue en directo el ajuste del sistema operativo.

### TMDB
- Introduce en los ajustes tu propia clave API de [TMDB](https://www.themoviedb.org/settings/api) (clave v3 o token de lectura v4) para ver póster, año, valoración, géneros y sinopsis de hasta 12 películas/series en cada búsqueda. Déjala vacía para desactivar TMDB.
- Las coincidencias de TMDB activan el filtro de género y la vista «dónde ver»; los nombres de los géneros llegan en el idioma de la aplicación.

### Idiomas
Árabe, checo, alemán, griego, inglés, español, persa, francés, hindi, húngaro, indonesio, italiano, japonés, coreano, neerlandés, polaco, portugués, rumano, ruso, sueco, tailandés, turco, ucraniano, vietnamita, chino simplificado y chino tradicional. Cambiar de idioma no requiere reiniciar.

---

## Instalación

Usa uno de los paquetes compilados (generados en `dist/` con `npm run dist`):

| Plataforma | Paquete |
|---|---|
| Linux | `AllStreams-<version>.AppImage` o `.deb` |
| Windows | Instalador NSIS o `.exe` portable |
| macOS | `.dmg` |

AppImage de Linux:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Desarrollo y compilación

Requisitos: Node.js 20+ y npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

La salida va a `dist/`; el icono de la aplicación es `build/icon.png`.

### Pruebas

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

En Linux sin pantalla, ejecuta la prueba de extremo a extremo con `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) ejecuta ambos conjuntos de pruebas y después compila los paquetes de Linux, Windows y macOS; una etiqueta `v*` los publica como release.

### Variables de entorno

| Variable | Descripción |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de medición de Google Analytics 4 (opcional) |
| `ALLSTREAMS_GA_SECRET` | Secreto de API del Measurement Protocol de GA4 (opcional) |
| `ALLSTREAMS_USER_DATA` | Usar otra carpeta de datos (la usan las pruebas) |

Si ambas están vacías, la analítica queda totalmente desactivada y nunca se pregunta al usuario. También pueden guardarse en `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), que git ignora; en CI provienen de los secretos `GA_MEASUREMENT_ID` y `GA_API_SECRET`.

---

## Carpeta de datos y copia de seguridad

Todos los datos se guardan en la carpeta de datos del usuario (compartida por las versiones de desarrollo y empaquetadas):

| Plataforma | Ubicación |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Archivos por perfil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Archivos globales: `profiles.json` (perfiles y los hashes de PIN de su control parental), `site-health.json`, `site-overrides.json` (dominios de sitios trasladados), `search-templates.json` (caché de plantillas de búsqueda), `analytics-id.json`.
El perfil predeterminado usa la propia carpeta; los demás perfiles se guardan en `profiles/<id>/`.

**Copia de seguridad:** Ajustes → Copia de seguridad → Exportar… / Importar…. Los ajustes, favoritos, biblioteca, historial y estadísticas del perfil activo se escriben en `allstreams-backup-YYYY-MM-DD.json`. Al importar se pide confirmación y la aplicación se reinicia.

---

## Privacidad

- Para las estadísticas de uso anónimas se utiliza **Google Analytics 4**. Es **opcional**: está activado de forma predeterminada y puede desactivarse en cualquier momento en los ajustes. Las compilaciones sin credenciales de GA4 nunca envían nada.
- Se envían: nombres de eventos y valores generales (nombre del sitio, versión, idioma, plataforma) con un identificador de cliente aleatorio (UUID). Tras dos minutos de reproducción real, la película se envía una vez como una vista de página titulada **«Título de la película (año)»** (el año se toma de la página, o de TMDB si has configurado una clave), con un identificador aleatorio nuevo cada vez y una dirección fija en lugar de la real, de modo que los títulos pueden contarse pero nunca vincularse contigo ni entre sí.
- Las solicitudes de analítica usan su propia sesión, separada del bloqueador de anuncios que protege los sitios.
- Las URL y los textos de búsqueda **nunca** se envían. El historial de búsqueda nunca se escribe en el disco; el historial de reproducción y las estadísticas permanecen en este ordenador y pueden desactivarse en los ajustes.

---

## Estructura del proyecto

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

## Añadir un sitio

Añade una línea a `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID del grupo; su nombre visible es la clave `group_<id>` de los archivos de idioma.
- `domains`: el propio sitio y sus dominios espejo; solo se permite navegar a ellos.

---

## Añadir un idioma

1. Copia `src/locales/en.json` a `src/locales/<code>.json`.
2. Traduce los valores (sin cambiar las claves).
3. Reinicia la aplicación; el idioma aparece automáticamente en los ajustes.

---

## Licencia

MIT

> AllStreams es solo un navegador; no aloja ni distribuye ningún contenido. Los sitios de terceros listados son responsables de su contenido y de su legalidad. Los usuarios son responsables de cumplir las leyes de su país.
