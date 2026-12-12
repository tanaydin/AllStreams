# AllStreams

**Un navegador de escritorio que reúne cientos de sitios de películas, series, anime y streaming en directo en una sola ventana, y bloquea ventanas emergentes, redirecciones y anuncios.**

Construido sobre Electron; funciona en Linux, Windows y macOS. La lista de sitios se ha recopilado de [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Pantalla principal](screenshots/where-to-watch.png)

---

## Contenido

- [Lo más destacado](#lo-más-destacado)
- [Capturas de pantalla](#capturas-de-pantalla)
- [Atajos de teclado](#atajos-de-teclado)
- [Funciones en detalle](#funciones-en-detalle)
- [Instalación](#instalación)
- [Actualizaciones](#actualizaciones)
- [Desarrollo y compilación](#desarrollo-y-compilación)
- [Carpeta de datos, sincronización y copia de seguridad](#carpeta-de-datos-sincronización-y-copia-de-seguridad)
- [Privacidad](#privacidad)
- [Añadir un sitio](#añadir-un-sitio)
- [Añadir un idioma](#añadir-un-idioma)
- [Licencia](#licencia)

---

## Lo más destacado

| | |
|---|---|
| 🛡️ **Protección contra ventanas emergentes y anuncios** | Se bloquean las ventanas nuevas/emergentes, las redirecciones a sitios ajenos y las solicitudes de anuncios y rastreadores. |
| 🎞️ **Descubrir** | Películas y series en tendencia, populares, nuevas y mejor valoradas de TMDB, además de sugerencias basadas en lo que has visto. |
| 🔎 **Buscar en todos los sitios** | Busca una película o serie en cientos de sitios a la vez; los resultados se muestran por sitio o agrupados por título, con filtros de año, tipo y género. |
| 📍 **Dónde ver** | Elige una coincidencia de TMDB y ve en directo qué sitios tienen esa película, incluidas otras versiones y secuelas, además de los servicios de streaming oficiales que la ofrecen en tu país. |
| 🗂️ **Pestañas** | Mantén varios sitios o películas abiertos a la vez; clic central o `Ctrl`+clic en un resultado para abrirlo en una pestaña nueva. |
| ⌨️ **Paleta de comandos** | `Ctrl+P` encuentra cualquier sitio, película guardada, lista, entrada del historial, perfil o comando escribiendo unas pocas letras. |
| ⏯️ **Sigue donde lo dejaste** | Se registra cada película/episodio que ves; la posición del vídeo se guarda cada 5 segundos y se restaura al volver a abrir la página. |
| 📚 **Biblioteca** | Lista de Ver más tarde, listas de reproducción con elementos de distintos sitios, las series que sigues, historial de reproducción y estadísticas de visionado. |
| 📥 **Importar watchlist** | Trae tu watchlist de Letterboxd, IMDb o Trakt (CSV) y descubre dónde ver cada título. |
| 🔔 **Nuevos episodios** | Se comprueban en TMDB las series que sigues; un episodio nuevo se marca en la biblioteca y se anuncia con una notificación. |
| 💬 **Subtítulos** | Carga un archivo de subtítulos local o busca en OpenSubtitles (con tu propia clave) y muéstralos sobre el vídeo de cualquier sitio. |
| ⏩ **Saltar intros** | Pulsa el botón «Saltar intro» del propio sitio; `Ctrl+.` salta 85 segundos a mano. |
| ✕ **Cerrar ventanas emergentes** | Cierra las ventanas emergentes del sitio que se abren solas (bienvenida, Discord, nuevo dominio…); `Ctrl+Shift+X` cierra cualquier otra. |
| 🎹 **Teclas multimedia** | Las teclas de reproducir/pausar, siguiente y anterior del teclado o los auriculares controlan el vídeo, incluso con la aplicación en segundo plano. |
| ⏭️ **Siguiente episodio automático** | Durante los créditos finales, el siguiente episodio empieza tras una cuenta atrás de 10 segundos; si la página no tiene botón de siguiente, se prueba la dirección del siguiente episodio. |
| 🔊 **Amplificación e igualación del volumen** | `Ctrl+↑` por encima del 100 % amplifica los vídeos con poco volumen hasta el 300 %; la igualación sube los diálogos bajos y suaviza las escenas ruidosas. |
| 🎌 **Sincronización de lista de anime** | Los episodios terminados en sitios de anime se marcan como vistos en AniList o MyAnimeList. |
| 🌐 **DNS seguro y proxy** | DNS sobre HTTPS (Cloudflare, Google, Quad9, AdGuard o tu propio servidor) evita los bloqueos a nivel de DNS; un proxy HTTP / SOCKS puede llevar el tráfico de los sitios. |
| 🤖 **Control remoto (MCP)** | Claude y otros clientes MCP de este ordenador pueden buscar, abrir páginas, cambiar de pestaña y controlar el reproductor. |
| 🔗 **Enlaces allstreams://** | Copia un enlace a cualquier página; al abrirlo en otro lugar, aparece en AllStreams en una pestaña nueva. |
| 🌙 **Temporizador de apagado** | Pausa el vídeo (o sal de la aplicación) tras 15–120 minutos o cuando termine el vídeo actual. |
| ⭐ **Favoritos** | Abre tus sitios favoritos con una sola tecla: `Ctrl+1…9`. |
| 🖼️ **Imagen en imagen y minirreproductor** | Saca el vídeo a una ventana de imagen en imagen o reduce la aplicación a una pequeña ventana siempre visible. |
| 👥 **Perfiles** | Favoritos, biblioteca, historial, ajustes e inicios de sesión en sitios (cookies) separados para cada persona. |
| 🔒 **Control parental** | Un PIN por perfil protege los ajustes y oculta los grupos de sitios elegidos. |
| 🎨 **Temas** | Oscuro, claro o según el sistema. |
| 🩺 **Comprobación de sitios** | Detecta los sitios caídos o trasladados a un nuevo dominio; actualiza un sitio trasladado con un clic. |
| 🎬 **Integración con TMDB** | Con tu propia clave de TMDB, la búsqueda muestra pósteres, año, valoración y sinopsis. |
| 🌍 **26 idiomas** | 26 idiomas de interfaz; el idioma del sistema se detecta automáticamente. |
| ☁️ **Sincronización** | Mantén iguales los favoritos, la biblioteca, el historial y los ajustes en tus ordenadores mediante una carpeta sincronizada por Dropbox, iCloud Drive, OneDrive o Syncthing. |
| 💾 **Copia de seguridad** | Exporta / restaura los datos del perfil como un único archivo JSON. |
| 🔄 **Actualizaciones** | La aplicación busca nuevas versiones en GitHub, muestra qué ha cambiado y, si aceptas, se actualiza dentro de la aplicación. La lista de sitios se actualiza sin nueva versión. |

---

## Capturas de pantalla

### Pantalla principal
La página de la película abierta desde la búsqueda: se bloquean las ventanas emergentes, las redirecciones y los anuncios; la barra de herramientas contiene el cuadro de búsqueda, el selector de sitios, la biblioteca, guardar, imagen en imagen, el minirreproductor, los subtítulos, el temporizador de apagado y los favoritos.

![Pantalla principal](screenshots/main.png)

### Búsqueda en varios sitios
La búsqueda empieza por tus sitios favoritos y se extiende a todos los sitios activados. Incluye filtros por grupo, búsquedas recientes, filtros de año / tipo / género, las vistas «Por sitio / Por título» y la vista «dónde ver».

![Búsqueda](screenshots/search.png)

### Dónde ver
Haz clic en una coincidencia de TMDB para ver qué sitios la tienen, en directo mientras avanza la búsqueda, con el tiempo de respuesta de cada sitio. Otros años y secuelas se etiquetan. Los filtros de año, tipo y género están encima de los resultados.

![Dónde ver](screenshots/where-to-watch.png)

### Paleta de comandos
`Ctrl+P`: escribe unas pocas letras para saltar a un sitio, película guardada, lista, entrada del historial, perfil o comando.

![Paleta de comandos](screenshots/palette.png)

### Biblioteca
Seguir viendo (con la posición de reanudación), Ver más tarde, Historial, Series, Descubrir, Estadísticas y listas de reproducción.

![Biblioteca](screenshots/library.png)

### Series
Cada serie que ves, con el último episodio, un botón «Siguiente episodio» y la etiqueta «Nuevo» cuando se ha emitido uno más reciente (TMDB).

![Series](screenshots/series.png)

### Calendario de estrenos
Los episodios de tus series emitidos la última semana y los previstos para los próximos dos meses, día a día.

![Calendario de estrenos](screenshots/calendar.png)

### Descubrir
Recomendaciones «Para ti» basadas en tu historial, además de las listas de tendencias, populares, novedades y mejor valoradas de TMDB.

![Descubrir](screenshots/discover.png)

### Estadísticas de visionado (tema claro)
Tiempo de visionado esta semana y en total, vídeos terminados, racha de días, los últimos 7 días y los sitios más vistos.

![Estadísticas](screenshots/statistics.png)

### Ajustes
Agrupados en tarjetas con navegación lateral: General (perfiles, idioma, tema, inicio), Reproducción, Búsqueda y servicios (búsquedas simultáneas, claves de TMDB y OpenSubtitles), Sitios (grupos, sitios individuales, comprobación de estado), Privacidad y seguridad (historial, estadísticas, control parental), Datos y sincronización (carpeta de sincronización, copia de seguridad) y Actualizaciones.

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
| `Alt + ←` | Atrás (al inicio de una página abierta desde los resultados de búsqueda: vuelve a los resultados) |
| `Alt + →` | Adelante |
| `F5` | Recargar |
| `Ctrl + PageUp` | Sitio anterior |
| `Ctrl + PageDown` | Sitio siguiente |
| `Ctrl + T` | Nueva pestaña (con el sitio actual) |
| `Ctrl + W` | Cerrar pestaña |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Pestaña siguiente / anterior |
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
| `Ctrl + Shift + U` | Subtítulos |
| `Ctrl + Shift + X` | Cerrar la ventana emergente del frente |
| `Ctrl + Shift + N` | Activar / desactivar la igualación del volumen |

### Reproductor de vídeo

Funcionan mientras el sitio tiene el foco, sobre el vídeo principal de la página (incluso dentro de un iframe):

| Atajo | Acción |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avanzar / retroceder 10 segundos |
| `Ctrl + ↑` / `Ctrl + ↓` | Subir / bajar el volumen; por encima del 100 % el volumen se amplifica hasta el 300 % |
| `Ctrl + ]` / `Ctrl + [` | Más rápido / más lento (pasos de 0,25×) |
| `Ctrl + \` | Velocidad normal |
| `Ctrl + Space` | Reproducir / pausar |
| `Ctrl + .` | Saltar 85 segundos (intro) |

También funcionan las teclas multimedia del teclado y los auriculares, incluso con AllStreams en segundo plano (siempre que la página tenga un vídeo): **reproducir/pausar**, **siguiente** (siguiente elemento de la lista; si no hay, el siguiente episodio de la página) y **anterior** (elemento anterior de la lista; si no hay, 10 segundos atrás).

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
| ↩ Resultados | Volver a los resultados de búsqueda (aparece en una página abierta desde ellos) |
| `‹` selector de sitio `›` | Sitio anterior / lista de sitios / sitio siguiente |
| ＋ | Nueva pestaña |
| 📚 | Biblioteca |
| 🔖 | Guardar esta página |
| ⧉ | Imagen en imagen |
| ▣ | Minirreproductor |
| 💬 | Subtítulos |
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
- Primero se buscan los favoritos y luego todos los demás sitios activados, empezando por los que mejor funcionan en este ordenador: con qué frecuencia respondió un sitio, si tuvo resultados y con qué rapidez, aprendido de búsquedas anteriores (las recientes cuentan más). Pasa el ratón sobre el nombre de un sitio para ver sus cifras.
- El número de sitios buscados a la vez es configurable (1–32, 6 por defecto; el cambio se aplica también a la búsqueda en curso).
- Los grupos en los que buscar se pueden elegir en la pantalla de búsqueda.
- Los resultados pueden mostrarse **por sitio** o **agrupados por título**.
- Repetir una búsqueda muestra sus resultados al instante. Las 30 últimas búsquedas se listan en la pantalla de búsqueda; haz clic en una para volver a sus resultados. Con **Recordar búsquedas** (Ajustes → Privacidad y seguridad, activado por defecto) las 20 últimas búsquedas terminadas y sus resultados se conservan al cerrar la aplicación; desactivarlo o «Borrar» las elimina.
- **Volver a los resultados:** una página abierta desde los resultados muestra «↩ Resultados» en la barra de herramientas, y `Alt+←` en su primera página también vuelve allí: resultados, filtros y posición de desplazamiento tal como los dejaste.
- Clic central o `Ctrl`+clic en un resultado para abrirlo en una pestaña nueva y mantener los resultados delante.
- Una búsqueda puede detenerse en cualquier momento.
- **Lo que se está viendo:** un cuadro de búsqueda vacío propone el nombre de la película o serie abierta en la página, seleccionado: Intro lo busca en los demás sitios y escribir lo reemplaza.
- **Filtros:** un rango de años se aplica a las coincidencias de TMDB y a los resultados de sitios cuyo título incluye un año (los resultados sin año siguen visibles); el tipo (película / serie) y el género filtran las coincidencias de TMDB.
- **Dónde ver:** haz clic en una coincidencia de TMDB para listar los sitios que tienen esa película, actualizados en directo mientras avanza la búsqueda. Primero van las coincidencias exactas (mismo título, año ± 1), con los favoritos delante; después otros años (remakes, etiquetados «otro año») y secuelas (títulos que empiezan por el título de la película, etiquetados «relacionado»).
- **Servicios oficiales:** la vista «Dónde ver» también muestra los servicios de streaming que ofrecen el título en tu país (suscripción, gratis, con anuncios, alquiler, compra), con un enlace a TMDB. Los datos vienen de JustWatch a través de TMDB; el país se toma de la configuración regional del sistema. Necesita tu clave de TMDB; se puede desactivar en los ajustes.
- Cualquier resultado puede añadirse a Ver más tarde o a una lista desde su menú.

### Descubrir
- Biblioteca → Descubrir: Para ti (sugerencias según lo que has visto), Tendencias, Populares, Novedades y Mejor valorados, para películas o series, con filtro de género. Necesita tu clave de TMDB.
- Haz clic en un título para ver dónde verlo.

### Series
- Se reconocen las páginas de episodios (S02E05, «temporada 2 episodio 5»…) y la serie aparece en Biblioteca → Series con el último episodio visto y un enlace al siguiente.
- **Nuevos episodios:** con una clave de TMDB, las series que sigues se comprueban varias veces al día. Cuando se emite un episodio más reciente que el último al que llegaste, se marca como «Nuevo» en Biblioteca → Series y se muestra una notificación una sola vez. Se puede desactivar en los ajustes.
- **Calendario de estrenos:** Biblioteca → Calendario muestra, día a día, los episodios de las series que sigues emitidos la última semana y los previstos para los próximos dos meses (datos de TMDB, usa la comprobación de nuevos episodios). Un episodio emitido se abre donde lo dejaste.

### Subtítulos
- `Ctrl+Shift+U` o 💬: carga un archivo `.srt` / `.vtt` local o busca en [OpenSubtitles](https://www.opensubtitles.com/consumers) con tu propia clave de API, y muéstralo sobre el vídeo de la página, incluso dentro de un iframe. La sincronización se puede desplazar.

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
- **Watchlist:** importa el CSV exportado de tu watchlist de Letterboxd, IMDb o Trakt (se leen las columnas de título y año y se omiten los duplicados). Haz clic en un título para buscarlo en todos los sitios en la vista «Dónde ver».

### Sitios
- **Más de 480 sitios** agrupados en películas y series, anime, dibujos animados, dramas asiáticos, TV en directo, deportes en directo, repeticiones deportivas, clásicos, archivos de cine, indie, watch parties y más.
- Los grupos o sitios individuales se pueden desactivar en los ajustes.
- **Al iniciar, abrir:** el primer favorito, el último sitio, la última página o el primer sitio de la lista.
- **La lista se actualiza sola:** las aplicaciones instaladas descargan `src/data/sites.js` de GitHub cada 6 horas (se lee como datos, nunca se ejecuta, y se comprueba entrada por entrada) y usan la nueva lista al momento, sin reiniciar; no hace falta una nueva versión.
- **Comprobación semanal:** un flujo de trabajo de GitHub Actions compara la lista con [fmhy.net/video](https://fmhy.net/video) cada lunes, prueba todos los sitios y abre un pull request que añade los sitios nuevos, traslada los dominios cambiados y elimina los caídos.

### Comprobación de sitios
- Se ejecuta a petición desde los ajustes o automáticamente una vez al día (1 minuto después del inicio).
- Comprueba cada sitio en una sesión separada con 24 solicitudes en paralelo: **ok**, **caído** o **trasladado** (redirige a un dominio ajeno).
- Los sitios protegidos por desafíos de Cloudflare cuentan como activos.
- Un sitio trasladado se cambia a su nuevo dominio con un clic.
- El tiempo de respuesta de cada sitio (con redirecciones) se muestra a su lado: verde por debajo de 1 s, naranja por encima de 3 s. Los sitios caídos o trasladados se pueden desactivar con un clic, y deshacerlo durante 10 segundos.

### Reproductor
- **Imagen en imagen:** imagen en imagen nativa para el vídeo principal de la página; recurre al minirreproductor si el sitio lo impide.
- **Minirreproductor:** la ventana se reduce a una esquina de la pantalla y permanece encima; pulsa de nuevo para restaurarla.
- **Controles de teclado:** buscar, volumen, velocidad y reproducir/pausar para el vídeo principal (consulta [Reproductor de vídeo](#reproductor-de-vídeo)).
- **Amplificación del volumen:** al 100 %, `Ctrl+↑` sigue a 125 %, 150 %… hasta 300 % mediante Web Audio; `Ctrl+↓` retira primero la amplificación. Los reproductores que transmiten desde otra dirección sin permiso para ello (CORS) no se tocan, ya que la amplificación los silenciaría; un aviso lo indica.
- **Igualación del volumen:** Ajustes → Reproducción → Igualar el volumen (o `Ctrl+Shift+N`) pasa el vídeo por un compresor: diálogos bajos más fuertes, explosiones más suaves. Desactivada por defecto.
- **Saltar intros:** el botón «Saltar intro» (resumen, créditos) del propio sitio se pulsa automáticamente; `Ctrl+.` salta 85 segundos a mano. Se puede desactivar en los ajustes.
- **Cerrar ventanas emergentes:** las ventanas emergentes que un sitio abre por sí solo (bienvenida, Discord / Telegram, nuevo dominio, avisos del bloqueador de anuncios) se cierran con su propio botón de cierre; no se tocan las que abres tú, el reproductor ni los cuadros de búsqueda, y nunca se pulsan enlaces que llevan fuera. Se puede desactivar en los ajustes. `Ctrl+Shift+X` (también en la paleta de comandos) cierra a mano la ventana emergente del frente, incluso una que la comprobación automática deja en paz; si su botón de cierre no hace nada, se oculta. Una capa colocada sobre el vídeo (un anuncio o aviso encima del reproductor) también se cierra con su propio botón; los controles del reproductor nunca se tocan.
- **Teclas multimedia:** reproducir/pausar, siguiente y anterior en el teclado o los auriculares (consulta [Reproductor de vídeo](#reproductor-de-vídeo)).
- **Siguiente episodio automático:** cerca del final se busca un enlace de «siguiente episodio» en la página y en los marcos de su reproductor; se sigue tras una cuenta atrás de 10 segundos que puede cancelarse u omitirse («Reproducir ahora»). En las páginas de episodios la cuenta atrás empieza durante los créditos finales: 60 segundos antes del final por defecto (Ajustes → Reproducción → Cuenta atrás del siguiente episodio: justo al final, 30, 60, 90 o 120 segundos); los demás vídeos esperan a los últimos 15 segundos. Si la página no tiene enlace al siguiente episodio, su dirección se deduce de la actual (número de episodio + 1) y solo se ofrece si el sitio responde a ella. Salir durante los créditos sigue contando el episodio como visto. Se puede desactivar en los ajustes.
- **Temporizador de apagado:** 15, 30, 45, 60, 90 o 120 minutos, o «Cuando termine este vídeo»; «+10 min» lo amplía. Un minuto antes llega una notificación. Al terminar, el vídeo se pausa y se sale de la pantalla completa, o la aplicación se cierra (según el ajuste). El siguiente episodio automático queda en espera mientras el temporizador espera al final del vídeo y durante 5 minutos después de dispararse.

### Pestañas
- `Ctrl+T` o ＋ abre una pestaña nueva con el sitio actual; un clic central o `Ctrl`+clic en un resultado de búsqueda, un elemento de la biblioteca o una serie lo abre en una pestaña nueva. Hasta 10 pestañas.
- Con más de una pestaña aparece una barra de pestañas bajo la barra de herramientas: clic para cambiar, clic central o ✕ para cerrar (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` para moverse entre ellas. Con una sola pestaña la ventana se ve como antes.
- Al salir de una pestaña se pausa su vídeo. Todo lo demás (seguir viendo, historial, subtítulos, siguiente episodio, saltar intro) sigue a la pestaña del frente.
- Cada pestaña solo va a los dominios de su propio sitio.

### Enlaces allstreams://
- El menú de guardar 🔖 tiene **Copiar enlace de AllStreams**: `allstreams://open?url=…`. Abierto en un navegador o un chat en un ordenador con AllStreams, muestra la página en una pestaña nueva.
- También `allstreams://search?q=…` (buscar en todos los sitios) y `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` («dónde ver»).
- Solo se abren páginas de sitios de la lista; un sitio oculto por el control parental no.

### Red
- **DNS seguro:** Ajustes → Red → DNS seguro (DNS sobre HTTPS): Cloudflare, Google, Quad9, AdGuard (también bloquea dominios de anuncios) o tu propia dirección DNS-over-HTTPS. Las direcciones de los sitios se consultan entonces cifradas, lo que evita el bloqueo DNS del proveedor de internet. Se aplica a toda la aplicación a la vez.
- **Proxy:** `scheme://host:port` con http, https, socks4 o socks5 (por ejemplo Tor en `socks5://127.0.0.1:9050`). Lleva el tráfico de los sitios, la búsqueda, la comprobación de sitios, TMDB y las actualizaciones. Vacío = conexión directa.

### Control remoto (MCP)
- Ajustes → Red → **Control remoto (MCP)** inicia un servidor [MCP](https://modelcontextprotocol.io) integrado, para que Claude (Claude Code, Claude Desktop) o cualquier otro cliente MCP pueda manejar la aplicación: «busca Dune y ponla», «pausa», «¿cuánto le queda a este episodio?».
- La conexión es **HTTPS**, con un certificado creado en este ordenador (`mcp-cert.pem` en la carpeta de datos; su huella SHA-256 se muestra en los ajustes, en «Certificado»). Claude Code tiene que confiar en él mediante `NODE_EXTRA_CA_CERTS`.
- **Copiar comando de Claude Code** copia dos líneas, por ejemplo en Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Pon la primera línea en el perfil de tu shell (`~/.bashrc`, `~/.zshrc`; en Windows es una línea `setx` que se ejecuta una vez), abre una terminal nueva y ejecuta la segunda línea. Si ya usas `NODE_EXTRA_CA_CERTS` para otro certificado, junta ambos certificados en un solo archivo.
- Herramientas:

  | Herramienta | Qué hace |
  |---|---|
  | `search` | Busca en todos los sitios y devuelve las páginas encontradas (título, sitio, URL) |
  | `open` | Abre una página de los resultados / la biblioteca, o un sitio por su nombre; opcionalmente en una pestaña nueva |
  | `tabs` | Lista, cambia, abre y cierra pestañas |
  | `player` | Reproducir, pausar, avanzar/retroceder, volumen (con amplificación), velocidad, siguiente episodio, imagen en imagen, minirreproductor |
  | `now_playing` | La pestaña activa: sitio, título, dirección, temporada / episodio, posición y duración |
  | `library` | Seguir viendo, ver más tarde, series (con la dirección del siguiente episodio), historial, listas |
  | `subtitles` | Busca en OpenSubtitles (tu clave), muestra uno sobre el vídeo, los desactiva |
  | `sleep_timer` | Inicia el temporizador de apagado, lo pone en «al terminar este vídeo», lo cancela o lo consulta |
- **Seguridad:** desactivado por defecto. Solo escucha en `127.0.0.1`, mediante TLS; cada petición necesita el token (**Nuevo token** lo sustituye), debe indicar este ordenador como host y no puede venir de una página web (las peticiones del navegador se rechazan). Solo se abren sitios de la lista, nunca una dirección cualquiera; los grupos ocultos por el control parental quedan fuera de todas las respuestas y no se pueden abrir; los ajustes, los perfiles y el PIN no se pueden cambiar por esta vía. Cada comando muestra un aviso en la aplicación.
- Desde otro ordenador: redirige el puerto por SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) y usa allí el mismo comando.

### Sincronización de lista de anime
- Ajustes → Búsqueda y servicios → Sincronización de lista de anime: conecta AniList y / o MyAnimeList. Cuando un episodio en un sitio del grupo **Anime** se ve hasta el final (o se abandona durante los créditos para pasar al siguiente), se marca como visto en tu lista: el progreso solo avanza, una serie terminada no se toca y el último episodio la marca como completada.
- La serie se empareja estrictamente por título y temporada; si la coincidencia no es segura, no se cambia nada.
- Cada servicio necesita un ID de cliente de API: AniList en anilist.co/settings/developer (URL de redirección `https://anilist.co/api/v2/oauth/pin`), MyAnimeList en myanimelist.net/apiconfig (tipo «other», URL de redirección `http://localhost/allstreams`). El inicio de sesión se hace en una pequeña ventana de la aplicación.
- Los tokens se quedan en este ordenador (`accounts.json`, cifrado con el llavero del sistema cuando está disponible) y no forman parte de las copias de seguridad ni del archivo de sincronización.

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

Descarga el paquete para tu sistema desde la [última versión](https://github.com/tanaydin/AllStreams/releases/latest):

| Plataforma | Paquete |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` o `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (instalador; también arm64) o `-win-portable.exe` |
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

AppImage de Linux:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

La aplicación de macOS aún no está notarizada: si macOS dice que está dañada, ejecuta una vez `xattr -dr com.apple.quarantine /Applications/AllStreams.app`.

---

## Actualizaciones

- Al iniciarse y una vez al día, la aplicación consulta a GitHub la última versión (se puede desactivar en Ajustes → Actualizaciones; «Buscar actualizaciones» allí, en Acerca de y en el menú comprueba al instante). El aviso muestra las notas de la versión y ofrece Actualizar / Más tarde / Omitir esta versión / Página de descarga.
- **El instalador de Windows y el AppImage de Linux** descargan la actualización en segundo plano y la instalan al reiniciar.
- **macOS, el `.deb` y el `.exe` portátil** también se actualizan dentro de la aplicación: se descarga el nuevo paquete; la app de macOS y el `.exe` se reemplazan al cerrar la aplicación y se vuelven a abrir (en una carpeta sin permiso de escritura el sistema pide una contraseña de administrador; una app abierta directamente desde Descargas se instala en Aplicaciones), el `.deb` se instala después de que el sistema pida tu contraseña. Si una actualización no se puede instalar, la app ofrece Reintentar o la página de descarga; con Homebrew también puedes ejecutar `brew upgrade --cask allstreams`.
- La **lista de sitios** se actualiza en todas las plataformas sin una nueva versión (consulta [Sitios](#sitios)).

---

## Desarrollo y compilación

Requisitos: Node.js 20+ y npm. Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) antes de enviar un pull request.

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

GitHub Actions (`.github/workflows/build.yml`) ejecuta ambos conjuntos de pruebas y después compila los paquetes de Linux, Windows y macOS. Un push a `main` publica una release cuando la versión de `package.json` aún no tiene la etiqueta `v<versión>` (sube la versión para publicar); subir una etiqueta `v*` también publica una. Las notas de la versión se generan a partir del mensaje del commit «Release x.y.z» y de los commits desde la etiqueta anterior (`scripts/release-notes.sh`), y después se actualizan el tap de Homebrew, el bucket de Scoop y winget ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` ejecuta la comprobación semanal de la lista de sitios (`node scripts/site-report.js`; añade `--apply` para editar la lista en local).

### Variables de entorno

| Variable | Descripción |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de medición de Google Analytics 4 (opcional) |
| `ALLSTREAMS_GA_SECRET` | Secreto de API del Measurement Protocol de GA4 (opcional) |
| `ALLSTREAMS_USER_DATA` | Usar otra carpeta de datos (la usan las pruebas) |

Si ambas están vacías, la analítica queda totalmente desactivada y nunca se pregunta al usuario. También pueden guardarse en `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), que git ignora; en CI provienen de los secretos `ALLSTREAMS_GA_ID` y `ALLSTREAMS_GA_SECRET`.

---

## Carpeta de datos, sincronización y copia de seguridad

Todos los datos se guardan en la carpeta de datos del usuario (compartida por las versiones de desarrollo y empaquetadas):

| Plataforma | Ubicación |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Archivos por perfil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (búsquedas recordadas), `accounts.json` (inicio de sesión de AniList / MyAnimeList, nunca se sincroniza ni se copia).
Archivos globales: `profiles.json` (perfiles y los hashes de PIN de su control parental), `site-list.json` (lista de sitios descargada de GitHub), `site-health.json`, `site-overrides.json` (dominios de sitios trasladados), `search-templates.json` (caché de plantillas de búsqueda), `sync.json` (carpeta de sincronización de este ordenador), `analytics-id.json`, `mcp.json` (token de control remoto de este ordenador), `mcp-cert.pem` / `mcp-key.pem` (su certificado HTTPS y su clave privada, creados en este ordenador).
El perfil predeterminado usa la propia carpeta; los demás perfiles se guardan en `profiles/<id>/`.

**Sincronización:** Ajustes → Datos y sincronización → Elegir carpeta…: en cada ordenador, elige una carpeta que Dropbox, iCloud Drive, OneDrive, Syncthing o similar mantenga sincronizada. Los favoritos, la biblioteca, el historial, las series, las estadísticas y los ajustes del perfil activo se escriben allí como `AllStreams-sync.json` (otros perfiles: `AllStreams-sync-<nombre>.json`) cuando cambian. Cuando un ordenador encuentra datos más recientes escritos por otro, pregunta si cargarlos (la aplicación se reinicia) o conservar los suyos. El último sitio y la última página son propios de cada ordenador.

**Copia de seguridad:** Ajustes → Datos y sincronización → Copia de seguridad → Exportar… / Importar…. Los ajustes, favoritos, biblioteca, historial y estadísticas del perfil activo se escriben en `allstreams-backup-YYYY-MM-DD.json`. Al importar se pide confirmación y la aplicación se reinicia.

---

## Privacidad

- Para las estadísticas de uso anónimas se utiliza **Google Analytics 4**. Es **opcional**: está activado de forma predeterminada y puede desactivarse en cualquier momento en los ajustes. Las compilaciones sin credenciales de GA4 nunca envían nada.
- Se envían: nombres de eventos y valores generales (nombre del sitio, versión, idioma, plataforma) con un identificador de cliente aleatorio (UUID). Tras dos minutos de reproducción real, la película se envía una vez como una vista de página titulada **«Título de la película (año)»** (el año se toma de la página, o de TMDB si has configurado una clave), con un identificador aleatorio nuevo cada vez y una dirección fija en lugar de la real, de modo que los títulos pueden contarse pero nunca vincularse contigo ni entre sí.
- **País:** se toma de la configuración regional del sistema (por ejemplo `ES`), no de la dirección IP; se envía con los eventos de uso y los informes de errores, nunca con los títulos de películas.
- Los **informes de errores** se envían con el mismo consentimiento: los errores no capturados y los procesos que fallan se envían como eventos `app_error` con el tipo de error, su primera línea limpia de rutas de archivo, direcciones, correos electrónicos e identificadores, el punto del código de la aplicación donde ocurrió, la versión y la plataforma. El mismo error se envía una vez por ejecución, con un máximo de 10 por ejecución.
- Las solicitudes de analítica usan su propia sesión, separada del bloqueador de anuncios que protege los sitios.
- **TMDB** (solo con tu propia clave): el texto de búsqueda, los nombres de las series que sigues (para buscar episodios nuevos) y el título que estás viendo (para los servicios oficiales) se envían a TMDB, como en cualquier aplicación de TMDB.
- Las URL y los textos de búsqueda **nunca** se envían a las estadísticas. Las búsquedas recordadas, el historial de reproducción y las estadísticas permanecen en este ordenador y pueden desactivarse en los ajustes.
- **AniList / MyAnimeList** (solo después de conectarlos): el nombre de la serie de anime y el episodio que terminaste se envían a ese servicio para actualizar tu lista.

---

## Añadir un sitio

Añade una línea a `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID del grupo; su nombre visible es la clave `group_<id>` de los archivos de idioma.
- `domains`: el propio sitio y sus dominios espejo; solo se permite navegar a ellos.

Una vez enviado a `main`, las aplicaciones instaladas reciben el nuevo sitio en un plazo de seis horas, sin necesidad de una release.

---

## Añadir un idioma

1. Copia `src/locales/en.json` a `src/locales/<code>.json`.
2. Traduce los valores (sin cambiar las claves).
3. Reinicia la aplicación; el idioma aparece automáticamente en los ajustes.

---

## Licencia

MIT, consulta [LICENSE](../LICENSE).

> AllStreams es solo un navegador; no aloja ni distribuye ningún contenido. Los sitios de terceros listados son responsables de su contenido y de su legalidad. Los usuarios son responsables de cumplir las leyes de su país.
