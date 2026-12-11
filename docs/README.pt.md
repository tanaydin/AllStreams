# AllStreams

**Um navegador para desktop que reúne centenas de sites de filmes, séries, anime e transmissões ao vivo em uma única janela e bloqueia pop-ups, redirecionamentos e anúncios.**

Construído com Electron; funciona em Linux, Windows e macOS. A lista de sites foi compilada a partir de [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Tela principal](screenshots/main.png)

---

## Conteúdo

- [Destaques](#destaques)
- [Capturas de tela](#capturas-de-tela)
- [Atalhos de teclado](#atalhos-de-teclado)
- [Recursos em detalhe](#recursos-em-detalhe)
- [Instalação](#instalação)
- [Desenvolvimento e compilação](#desenvolvimento-e-compilação)
- [Pasta de dados e backup](#pasta-de-dados-e-backup)
- [Privacidade](#privacidade)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Adicionar um site](#adicionar-um-site)
- [Adicionar um idioma](#adicionar-um-idioma)
- [Licença](#licença)

---

## Destaques

| | |
|---|---|
| 🛡️ **Proteção contra pop-ups e anúncios** | Novas janelas/pop-ups, redirecionamentos para sites externos e requisições de anúncios/rastreadores são bloqueados. |
| 🔎 **Pesquisa em todos os sites** | Pesquisa um filme ou série em centenas de sites ao mesmo tempo; os resultados são exibidos por site ou agrupados por título, com filtros de ano, tipo e gênero. |
| 📍 **Onde assistir** | Escolha uma correspondência do TMDB e veja ao vivo quais sites têm esse filme, incluindo outras versões e continuações. |
| ⌨️ **Paleta de comandos** | `Ctrl+P` encontra qualquer site, filme salvo, playlist, item do histórico, perfil ou comando digitando poucas letras. |
| ⏯️ **Continue de onde parou** | Cada filme/episódio assistido é registrado, a posição do vídeo é salva a cada 5 segundos e restaurada quando a página é reaberta. |
| 📚 **Biblioteca** | Lista Assistir depois, playlists com itens de sites diferentes, histórico e estatísticas de exibição. |
| ⏭️ **Próximo episódio automático** | Perto do fim de um episódio, o próximo começa após uma contagem regressiva de 10 segundos. |
| 🌙 **Temporizador de suspensão** | Pause o vídeo (ou saia do app) após 15–120 minutos ou quando o vídeo atual terminar. |
| ⭐ **Favoritos** | Abra sites favoritos com uma única tecla: `Ctrl+1…9`. |
| 🖼️ **Picture-in-picture e miniplayer** | Coloque o vídeo em uma janela PiP ou reduza o app a uma pequena janela sempre visível. |
| 👥 **Perfis** | Favoritos, biblioteca, histórico, configurações e logins de sites (cookies) separados para cada pessoa. |
| 🔒 **Controle parental** | Um PIN por perfil protege as configurações e oculta os grupos de sites escolhidos. |
| 🎨 **Temas** | Escuro, claro ou seguir o sistema. |
| 🩺 **Verificação de saúde dos sites** | Detecta sites fora do ar ou que mudaram de domínio; atualiza um site que mudou com um clique. |
| 🎬 **Integração com TMDB** | Com sua própria chave do TMDB, a pesquisa mostra pôsteres, ano, nota e sinopse. |
| 🌍 **26 idiomas** | 26 idiomas de interface; o idioma do sistema é detectado automaticamente. |
| 💾 **Backup** | Exporte / restaure os dados do perfil como um único arquivo JSON. |

---

## Capturas de tela

### Pesquisa em vários sites
A pesquisa começa pelos seus sites favoritos e se estende a todos os sites ativados. Inclui filtros de grupo, pesquisas recentes, filtros de ano / tipo / gênero, as visualizações "Por site / Por título" e a visualização "onde assistir".

![Pesquisa](screenshots/search.png)

### Onde assistir
Clique em uma correspondência do TMDB para ver quais sites a têm, ao vivo enquanto a pesquisa é executada. Outros anos e continuações são marcados. Os filtros de ano, tipo e gênero ficam acima dos resultados; o selo 🌙 na barra de ferramentas mostra um temporizador de suspensão em andamento.

![Onde assistir](screenshots/where-to-watch.png)

### Paleta de comandos
`Ctrl+P`: digite poucas letras para ir a um site, filme salvo, playlist, item do histórico, perfil ou comando.

![Paleta de comandos](screenshots/palette.png)

### Biblioteca
Continuar assistindo, Assistir depois, Histórico, Estatísticas e playlists.

![Biblioteca](screenshots/library.png)

### Estatísticas de exibição (tema claro)
Tempo assistido nesta semana e no total, vídeos concluídos, sequência de dias, os últimos 7 dias e os sites mais assistidos.

![Estatísticas](screenshots/statistics.png)

### Configurações
Perfis, controle parental, idioma, tema, comportamento ao iniciar, pesquisas simultâneas, ação do temporizador de suspensão, próximo episódio automático, histórico, bloqueador de anúncios, grupos de sites, chave do TMDB, análise e backup.

![Configurações](screenshots/settings.png)

### Controle parental
Um PIN por perfil; os grupos escolhidos ficam ocultos enquanto bloqueado, e as configurações pedem o PIN.

![Controle parental](screenshots/parental-lock.png)

---

## Atalhos de teclado

O menu do aplicativo fica oculto, mas todos os seus atalhos funcionam. No macOS use `Cmd` em vez de `Ctrl`.

### Navegação

| Atalho | Ação |
|---|---|
| `Alt + ←` | Voltar |
| `Alt + →` | Avançar |
| `F5` | Recarregar |
| `Ctrl + PageUp` | Site anterior |
| `Ctrl + PageDown` | Próximo site |
| `F11` | Tela cheia |
| `F12` | Ferramentas de desenvolvedor (DevTools; ocultas enquanto o controle parental está ativo) |

### Favoritos

| Atalho | Ação |
|---|---|
| `Ctrl + D` | Adicionar / remover o site atual dos favoritos |
| `Ctrl + 1` … `Ctrl + 9` | Abrir o site favorito 1–9 |

### Pesquisa, biblioteca e player

| Atalho | Ação |
|---|---|
| `Ctrl + P` | Paleta de comandos |
| `Ctrl + K` | Focar a caixa de pesquisa |
| `Ctrl + L` | Mostrar/ocultar o painel da biblioteca |
| `Ctrl + S` | Salvar a página atual (assistir depois / adicionar à playlist) |
| `Ctrl + Shift + ←` | Item anterior da playlist |
| `Ctrl + Shift + →` | Próximo item da playlist |
| `Ctrl + Shift + P` | Picture-in-picture |
| `Ctrl + Shift + M` | Miniplayer |
| `Ctrl + Shift + S` | Temporizador de suspensão |

### Player de vídeo

Funcionam enquanto o site está em foco, no vídeo principal da página (mesmo dentro de um iframe):

| Atalho | Ação |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avançar / voltar 10 segundos |
| `Ctrl + ↑` / `Ctrl + ↓` | Aumentar / diminuir o volume |
| `Ctrl + ]` / `Ctrl + [` | Mais rápido / mais lento (passos de 0,25×) |
| `Ctrl + \` | Velocidade normal |
| `Ctrl + Space` | Reproduzir / pausar |

### Janelas

| Atalho | Ação |
|---|---|
| `Ctrl + ,` | Configurações |
| `F1` | Sobre |
| `Esc` | Fechar o painel / diálogo / paleta aberto, sair da caixa de pesquisa ou da visualização "onde assistir" |
| `Enter` | Confirmar (ao renomear uma playlist) |

### Botões da barra de ferramentas

| Botão | Ação |
|---|---|
| `←` `→` `⟳` `⌂` | Voltar, avançar, recarregar, página inicial do site |
| 🔍 Caixa de pesquisa | Pesquisar em todos os sites (a seta suspensa mostra as pesquisas recentes) |
| `‹` seletor de sites `›` | Site anterior / lista de sites / próximo site |
| 📚 | Biblioteca |
| 🔖 | Salvar esta página |
| ⧉ | Picture-in-picture |
| ▣ | Miniplayer |
| 🌙 | Temporizador de suspensão (mostra os minutos restantes enquanto está ativo) |
| ☆ / ★ | Adicionar / remover favorito |
| ⚙ | Configurações |

---

## Recursos em detalhe

### Segurança e bloqueio de anúncios
- **Bloqueio de pop-ups:** pedidos de abertura de janela feitos pelos sites são negados; qualquer janela que não pertença ao app é destruída assim que aparece.
- **Proteção contra redirecionamentos:** o quadro principal só pode navegar para os domínios do próprio site (e seus espelhos listados); redirecionamentos de anúncios são bloqueados.
- **Script antipop-up:** injetado em cada página e iframe; desativa `window.open`, `alert`, `confirm`, `prompt` e abre links `target="_blank"` no mesmo lugar.
- **Bloqueador de anúncios e rastreadores:** baseado no [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList etc.); pode ser desativado nas configurações.
- **Permissões:** apenas tela cheia e bloqueio do ponteiro são permitidos; notificações, geolocalização, câmera etc. são negados.

### Pesquisa em vários sites
- Os favoritos são pesquisados primeiro, depois todos os outros sites ativados, em ordem.
- O número de sites pesquisados ao mesmo tempo é ajustável (1–12, padrão 6).
- Os grupos a pesquisar podem ser escolhidos na tela de pesquisa.
- Os resultados podem ser exibidos **por site** ou **agrupados por título**.
- As pesquisas ficam na memória durante a sessão; repetir uma mostra os resultados instantaneamente. As últimas 30 pesquisas são listadas (nunca gravadas em disco).
- Uma pesquisa pode ser interrompida a qualquer momento.
- **Filtros:** um intervalo de anos se aplica às correspondências do TMDB e aos resultados dos sites cujo título tem um ano (resultados sem ano continuam visíveis); tipo (filme / série) e gênero filtram as correspondências do TMDB.
- **Onde assistir:** clique em uma correspondência do TMDB para listar os sites que têm esse filme, atualizados ao vivo enquanto a pesquisa é executada. Correspondências exatas (mesmo título, ano ± 1) vêm primeiro, com os favoritos à frente; depois outros anos (refilmagens, marcadas como "outro ano") e continuações (título que começa com o título do filme, marcadas como "relacionado").
- Qualquer resultado pode ser adicionado a Assistir depois ou a uma playlist pelo seu menu.

### Continuar assistindo e histórico
- Páginas de filmes/episódios (não a página inicial nem as páginas de pesquisa de um site) são registradas com seu título e imagem de capa (`og:image`).
- O vídeo principal da página (com mais de um minuto, mesmo dentro de um iframe) é localizado e sua posição é salva a cada 5 segundos.
- Quando a página é reaberta e a posição salva passa de 30 segundos, o vídeo avança até ela e aparece o aviso "Retomando em …".
- O histórico pode ser desativado nas configurações e apagado item por item ou por completo.

### Estatísticas de exibição
- Biblioteca → Estatísticas: tempo assistido nesta semana e no total, vídeos concluídos, sequência de dias, um gráfico de barras dos últimos 7 dias e os sites mais assistidos.
- Contado apenas enquanto o vídeo é reproduzido e o histórico está ativado; armazenado apenas neste computador (`stats.json`, incluído nos backups) e pode ser apagado.

### Paleta de comandos
- `Ctrl+P` abre uma caixa de pesquisa sobre tudo: comandos, sites (favoritos primeiro), playlists, assistir depois, histórico recente e perfis.
- Correspondência aproximada ("vmt" encontra Vumeto), acentos ignorados; a primeira linha sempre oferece "Pesquisar … em todos os sites".
- `↑` `↓` para mover, `Enter` para executar, `Esc` para fechar.

### Biblioteca e playlists
- **Continuar assistindo:** itens não concluídos.
- **Assistir depois:** itens salvos.
- **Histórico:** todas as páginas de conteúdo visitadas.
- **Playlists:** itens de qualquer site; crie, renomeie, exclua e reordene arrastando e soltando. Ao reproduzir a partir de uma playlist, pule para o item anterior/próximo com atalhos.

### Sites
- **Mais de 450 sites** agrupados em filmes e séries, anime, desenhos animados, doramas asiáticos, TV ao vivo, esportes ao vivo, reprises de esportes, clássicos, arquivos de filmes, independentes, sessões coletivas e mais.
- Grupos ou sites individuais podem ser desativados nas configurações.
- **Ao iniciar, abrir:** primeiro favorito, último site, última página ou o primeiro site da lista.

### Verificação de saúde dos sites
- É executada sob demanda nas configurações ou automaticamente uma vez por dia (1 minuto após a inicialização).
- Verifica cada site em uma sessão separada com 12 requisições paralelas: **ok**, **fora do ar** ou **mudou** (redireciona para um domínio externo).
- Sites protegidos por desafios do Cloudflare contam como no ar.
- Um site que mudou é trocado para o novo domínio com um clique.

### Player
- **Picture-in-picture:** PiP nativo para o vídeo principal da página; recorre ao miniplayer quando o site não permite.
- **Miniplayer:** a janela encolhe para um canto da tela e fica sempre visível; pressione novamente para restaurar.
- **Controles de teclado:** avançar/voltar, volume, velocidade e reproduzir/pausar para o vídeo principal (veja [Player de vídeo](#player-de-vídeo)).
- **Próximo episódio automático:** 15 segundos antes do fim, a página e os quadros do player são examinados em busca de um link de "próximo episódio"; ele é seguido após uma contagem regressiva de 10 segundos que pode ser cancelada ou pulada ("Reproduzir agora"). Pode ser desativado nas configurações.
- **Temporizador de suspensão:** 15, 30, 45, 60, 90 ou 120 minutos, ou "Quando este vídeo terminar"; "+10 min" o prolonga. Uma notificação chega um minuto antes. Ao terminar, o vídeo é pausado e a tela cheia é encerrada, ou o app é fechado (configuração). O próximo episódio automático fica suspenso enquanto o temporizador espera o fim do vídeo e por 5 minutos depois que ele dispara.

### Perfis
- Cada perfil tem seus próprios favoritos, biblioteca, histórico, configurações e uma **sessão de navegador separada** (cookies, logins de sites).
- Crie, renomeie e exclua perfis nas configurações; trocar de perfil reinicia o app.
- Com mais de um perfil, o nome do perfil ativo aparece no título da janela.

### Controle parental
- Configurações → Controle parental: defina um PIN de 4–8 dígitos para o perfil atual. Apenas um hash scrypt com salt é armazenado.
- Enquanto bloqueado: as configurações (portanto também a exclusão de perfis e a restauração de backup) pedem o PIN, os grupos de sites escolhidos ficam ocultos em todos os lugares (lista, menu, pesquisa, paleta) e o DevTools fica desativado.
- Opcional: pedir o PIN ao abrir este perfil (para o perfil de um responsável).
- Após 5 tentativas erradas, a solicitação de PIN aguarda 30 segundos. "Bloquear agora" bloqueia novamente após o desbloqueio.

### Temas
- Configurações → Tema: sistema, escuro ou claro. Aplica-se a todas as janelas de uma vez; "sistema" segue a configuração do sistema operacional ao vivo.

### TMDB
- Informe sua própria chave de API do [TMDB](https://www.themoviedb.org/settings/api) (chave v3 ou token de leitura v4) nas configurações para ver pôster, ano, nota, gêneros e sinopse de até 12 filmes/séries em cada pesquisa. Deixe em branco para desativar o TMDB.
- As correspondências do TMDB habilitam o filtro de gênero e a visualização "onde assistir"; os nomes dos gêneros vêm no idioma do app.

### Idiomas
Árabe, tcheco, alemão, grego, inglês, espanhol, persa, francês, hindi, húngaro, indonésio, italiano, japonês, coreano, holandês, polonês, português, romeno, russo, sueco, tailandês, turco, ucraniano, vietnamita, chinês simplificado e chinês tradicional. Mudar o idioma não exige reinicialização.

---

## Instalação

Use um dos pacotes gerados (produzidos em `dist/` por `npm run dist`):

| Plataforma | Pacote |
|---|---|
| Linux | `AllStreams-<version>.AppImage` ou `.deb` |
| Windows | Instalador NSIS ou `.exe` portátil |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Desenvolvimento e compilação

Requisitos: Node.js 20+ e npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

A saída vai para `dist/`; o ícone do app é `build/icon.png`.

### Testes

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

No Linux sem tela, execute o teste de ponta a ponta com `xvfb-run -a npm run test:e2e`.

O GitHub Actions (`.github/workflows/build.yml`) executa os dois conjuntos de testes e depois gera os pacotes para Linux, Windows e macOS; uma tag `v*` os publica como uma release.

### Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de medição do Google Analytics 4 (opcional) |
| `ALLSTREAMS_GA_SECRET` | Segredo da API do GA4 Measurement Protocol (opcional) |
| `ALLSTREAMS_USER_DATA` | Usar outra pasta de dados (usado pelos testes) |

Se ambas estiverem vazias, a análise fica totalmente desativada e o usuário nunca é consultado. Elas também podem ser mantidas em `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), que o git ignora; na CI elas vêm dos segredos `GA_MEASUREMENT_ID` e `GA_API_SECRET`.

---

## Pasta de dados e backup

Todos os dados ficam na pasta de dados do usuário (compartilhada entre as versões de desenvolvimento e empacotada):

| Plataforma | Local |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Arquivos por perfil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Arquivos globais: `profiles.json` (perfis e os hashes dos PINs do controle parental), `site-health.json`, `site-overrides.json` (domínios de sites que mudaram), `search-templates.json` (cache de modelos de pesquisa), `analytics-id.json`.
O perfil padrão usa a própria pasta; os outros perfis ficam em `profiles/<id>/`.

**Backup:** Configurações → Backup → Exportar… / Importar…. As configurações, favoritos, biblioteca, histórico e estatísticas do perfil ativo são gravados em `allstreams-backup-YYYY-MM-DD.json`. A importação pede confirmação e reinicia o app.

---

## Privacidade

- O **Google Analytics 4** é usado para estatísticas de uso anônimas. É **opcional**: vem ativado por padrão e pode ser desativado a qualquer momento nas configurações. Builds sem credenciais do GA4 nunca enviam nada.
- É enviado: nomes de eventos e valores gerais (nome do site, versão, idioma, plataforma) com um ID de cliente aleatório (UUID). Após dois minutos de reprodução real, o filme é enviado uma vez como uma visualização de página intitulada **"Título do filme (ano)"** (o ano vem da página, ou do TMDB se você definir uma chave), com um novo ID aleatório a cada vez e um endereço fixo em vez do real, para que os títulos possam ser contados, mas nunca vinculados a você nem entre si.
- As requisições de análise usam uma sessão própria, separada do bloqueador de anúncios que protege os sites.
- URLs e textos de pesquisa **nunca** são enviados. O histórico de pesquisa nunca é gravado no disco; o histórico de exibição e as estatísticas ficam neste computador e podem ser desativados nas configurações.

---

## Estrutura do projeto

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

## Adicionar um site

Acrescente uma linha a `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID do grupo; seu nome de exibição é a chave `group_<id>` nos arquivos de idioma.
- `domains`: o próprio site e seus domínios espelho; a navegação só é permitida para eles.

---

## Adicionar um idioma

1. Copie `src/locales/en.json` para `src/locales/<code>.json`.
2. Traduza os valores (mantenha as chaves inalteradas).
3. Reinicie o app; o idioma aparece automaticamente nas configurações.

---

## Licença

MIT

> O AllStreams é apenas um navegador; ele não hospeda nem distribui nenhum conteúdo. Os sites de terceiros listados são responsáveis por seu conteúdo e pela legalidade dele. Os usuários são responsáveis por cumprir as leis de seu país.
