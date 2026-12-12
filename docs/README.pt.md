# AllStreams

**Um navegador para desktop que reúne centenas de sites de filmes, séries, anime e transmissões ao vivo em uma única janela e bloqueia pop-ups, redirecionamentos e anúncios.**

Construído com Electron; funciona em Linux, Windows e macOS. A lista de sites foi compilada a partir de [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Tela principal](screenshots/where-to-watch.png)

---

## Conteúdo

- [Destaques](#destaques)
- [Capturas de tela](#capturas-de-tela)
- [Atalhos de teclado](#atalhos-de-teclado)
- [Recursos em detalhe](#recursos-em-detalhe)
- [Instalação](#instalação)
- [Atualizações](#atualizações)
- [Desenvolvimento e compilação](#desenvolvimento-e-compilação)
- [Pasta de dados, sincronização e backup](#pasta-de-dados-sincronização-e-backup)
- [Privacidade](#privacidade)
- [Adicionar um site](#adicionar-um-site)
- [Adicionar um idioma](#adicionar-um-idioma)
- [Licença](#licença)

---

## Destaques

| | |
|---|---|
| 🛡️ **Proteção contra pop-ups e anúncios** | Novas janelas/pop-ups, redirecionamentos para sites externos e requisições de anúncios/rastreadores são bloqueados. |
| 🎞️ **Descobrir** | Filmes e séries em alta, populares, novos e mais bem avaliados do TMDB, além de sugestões com base no que você assistiu. |
| 🔎 **Pesquisa em todos os sites** | Pesquisa um filme ou série em centenas de sites ao mesmo tempo; os resultados são exibidos por site ou agrupados por título, com filtros de ano, tipo e gênero. |
| 📍 **Onde assistir** | Escolha uma correspondência do TMDB e veja ao vivo quais sites têm esse filme, incluindo outras versões e continuações, além dos serviços de streaming oficiais que o oferecem no seu país. |
| 🗂️ **Abas** | Mantenha vários sites ou filmes abertos lado a lado; clique do meio ou `Ctrl`+clique em um resultado para abri-lo em uma nova aba. |
| ⌨️ **Paleta de comandos** | `Ctrl+P` encontra qualquer site, filme salvo, playlist, item do histórico, perfil ou comando digitando poucas letras. |
| ⏯️ **Continue de onde parou** | Cada filme/episódio assistido é registrado, a posição do vídeo é salva a cada 5 segundos e restaurada quando a página é reaberta. |
| 📚 **Biblioteca** | Lista Assistir depois, playlists com itens de sites diferentes, as séries que você acompanha, histórico e estatísticas de exibição. |
| 📥 **Importar watchlist** | Traga sua watchlist do Letterboxd, IMDb ou Trakt (CSV) e descubra onde assistir cada título. |
| 🔔 **Novos episódios** | As séries que você acompanha são verificadas no TMDB; um episódio novo é marcado na biblioteca e anunciado com uma notificação. |
| 💬 **Legendas** | Carregue um arquivo de legenda local ou pesquise no OpenSubtitles (com sua própria chave) e exiba-a sobre o vídeo de qualquer site. |
| ⏩ **Pular aberturas** | Clica no botão "Pular abertura" do próprio site; `Ctrl+.` pula 85 segundos manualmente. |
| ✕ **Fechar pop-ups** | Fecha os pop-ups do site que abrem sozinhos (boas-vindas, Discord, novo domínio…); `Ctrl+Shift+X` fecha qualquer outro. |
| 🎹 **Teclas de mídia** | As teclas reproduzir/pausar, próximo e anterior do teclado ou do fone de ouvido controlam o vídeo, mesmo com o app em segundo plano. |
| ⏭️ **Próximo episódio automático** | Durante os créditos finais, o próximo episódio começa após uma contagem regressiva de 10 segundos; quando a página não tem botão de próximo, o endereço do próximo episódio é testado. |
| 🔊 **Reforço e equilíbrio do volume** | `Ctrl+↑` acima de 100% reforça vídeos baixos até 300%; o equilíbrio deixa diálogos baixos mais altos e cenas barulhentas mais suaves. |
| 🎌 **Sincronização da lista de anime** | Episódios terminados em sites de anime são marcados como assistidos no AniList ou no MyAnimeList. |
| 🌐 **DNS seguro e proxy** | DNS sobre HTTPS (Cloudflare, Google, Quad9, AdGuard ou o seu próprio) contorna bloqueios no nível do DNS; um proxy HTTP / SOCKS pode levar o tráfego dos sites. |
| 🤖 **Controle remoto (MCP)** | O Claude e outros clientes MCP neste computador podem pesquisar, abrir páginas, trocar de aba e controlar o player. |
| 🔗 **Links allstreams://** | Copie um link para qualquer página; aberto em outro lugar, ele a abre no AllStreams em uma nova aba. |
| 🌙 **Temporizador de suspensão** | Pause o vídeo (ou saia do app) após 15–120 minutos ou quando o vídeo atual terminar. |
| ⭐ **Favoritos** | Abra sites favoritos com uma única tecla: `Ctrl+1…9`. |
| 🖼️ **Picture-in-picture e miniplayer** | Coloque o vídeo em uma janela PiP ou reduza o app a uma pequena janela sempre visível. |
| 👥 **Perfis** | Favoritos, biblioteca, histórico, configurações e logins de sites (cookies) separados para cada pessoa. |
| 🔒 **Controle parental** | Um PIN por perfil protege as configurações e oculta os grupos de sites escolhidos. |
| 🎨 **Temas** | Escuro, claro ou seguir o sistema. |
| 🩺 **Verificação de saúde dos sites** | Detecta sites fora do ar ou que mudaram de domínio; atualiza um site que mudou com um clique. |
| 🎬 **Integração com TMDB** | Com sua própria chave do TMDB, a pesquisa mostra pôsteres, ano, nota e sinopse. |
| 🌍 **26 idiomas** | 26 idiomas de interface; o idioma do sistema é detectado automaticamente. |
| ☁️ **Sincronização** | Mantenha favoritos, biblioteca, histórico e configurações iguais nos seus computadores por meio de uma pasta sincronizada pelo Dropbox, iCloud Drive, OneDrive ou Syncthing. |
| 💾 **Backup** | Exporte / restaure os dados do perfil como um único arquivo JSON. |
| 🔄 **Atualizações** | O app procura novas versões no GitHub, mostra o que mudou e, se você concordar, se atualiza dentro do app. A lista de sites se atualiza sem nova versão. |

---

## Capturas de tela

### Tela principal
A página do filme aberta a partir da pesquisa: pop-ups, redirecionamentos e anúncios são bloqueados; a barra de ferramentas reúne a caixa de pesquisa, o seletor de sites, a biblioteca, salvar, picture-in-picture, miniplayer, legendas, temporizador de suspensão e favoritos.

![Tela principal](screenshots/main.png)

### Pesquisa em vários sites
A pesquisa começa pelos seus sites favoritos e se estende a todos os sites ativados. Inclui filtros de grupo, pesquisas recentes, filtros de ano / tipo / gênero, as visualizações "Por site / Por título" e a visualização "onde assistir".

![Pesquisa](screenshots/search.png)

### Onde assistir
Clique em uma correspondência do TMDB para ver quais sites a têm, ao vivo enquanto a pesquisa é executada, com o tempo de resposta de cada site. Outros anos e continuações são marcados. Os filtros de ano, tipo e gênero ficam acima dos resultados.

![Onde assistir](screenshots/where-to-watch.png)

### Paleta de comandos
`Ctrl+P`: digite poucas letras para ir a um site, filme salvo, playlist, item do histórico, perfil ou comando.

![Paleta de comandos](screenshots/palette.png)

### Biblioteca
Continuar assistindo (com a posição de retomada), Assistir depois, Histórico, Séries, Descobrir, Estatísticas e playlists.

![Biblioteca](screenshots/library.png)

### Séries
Cada série que você assiste, com o último episódio, um botão "Próximo episódio" e a etiqueta "Novo" quando sai um episódio mais recente (TMDB).

![Séries](screenshots/series.png)

### Calendário de estreias
Os episódios das suas séries lançados na última semana e os previstos para os próximos dois meses, dia a dia.

![Calendário de estreias](screenshots/calendar.png)

### Descobrir
Recomendações "Para você" a partir do seu histórico, além das listas de tendências, populares, novidades e mais bem avaliados do TMDB.

![Descobrir](screenshots/discover.png)

### Estatísticas de exibição (tema claro)
Tempo assistido nesta semana e no total, vídeos concluídos, sequência de dias, os últimos 7 dias e os sites mais assistidos.

![Estatísticas](screenshots/statistics.png)

### Configurações
Organizadas em cartões com navegação lateral: Geral (perfis, idioma, tema, inicialização), Reprodução, Pesquisa e serviços (pesquisas simultâneas, chaves do TMDB e do OpenSubtitles), Sites (grupos, sites individuais, verificação de saúde), Privacidade e segurança (histórico, estatísticas, controle parental), Dados e sincronização (pasta de sincronização, backup) e Atualizações.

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
| `Alt + ←` | Voltar (no início de uma página aberta a partir dos resultados da pesquisa: volta aos resultados) |
| `Alt + →` | Avançar |
| `F5` | Recarregar |
| `Ctrl + PageUp` | Site anterior |
| `Ctrl + PageDown` | Próximo site |
| `Ctrl + T` | Nova aba (com o site atual) |
| `Ctrl + W` | Fechar aba |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Próxima aba / aba anterior |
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
| `Ctrl + Shift + U` | Legendas |
| `Ctrl + Shift + X` | Fechar o pop-up da frente |
| `Ctrl + Shift + N` | Ativar / desativar o equilíbrio do volume |

### Player de vídeo

Funcionam enquanto o site está em foco, no vídeo principal da página (mesmo dentro de um iframe):

| Atalho | Ação |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Avançar / voltar 10 segundos |
| `Ctrl + ↑` / `Ctrl + ↓` | Aumentar / diminuir o volume; acima de 100% o volume é reforçado até 300% |
| `Ctrl + ]` / `Ctrl + [` | Mais rápido / mais lento (passos de 0,25×) |
| `Ctrl + \` | Velocidade normal |
| `Ctrl + Space` | Reproduzir / pausar |
| `Ctrl + .` | Pular 85 segundos (abertura) |

As teclas de mídia do teclado e do fone de ouvido também funcionam, inclusive com o AllStreams em segundo plano (desde que a página tenha um vídeo): **reproduzir/pausar**, **próximo** (próximo item da playlist, senão o próximo episódio da página) e **anterior** (item anterior da playlist, senão 10 segundos para trás).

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
| ↩ Resultados | Voltar aos resultados da pesquisa (aparece em uma página aberta a partir deles) |
| `‹` seletor de sites `›` | Site anterior / lista de sites / próximo site |
| ＋ | Nova aba |
| 📚 | Biblioteca |
| 🔖 | Salvar esta página |
| ⧉ | Picture-in-picture |
| ▣ | Miniplayer |
| 💬 | Legendas |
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
- Os favoritos são pesquisados primeiro, depois todos os outros sites ativados, começando pelos que funcionam melhor neste computador: com que frequência um site respondeu, teve resultados e com que rapidez, aprendido com pesquisas anteriores (as recentes contam mais). Passe o mouse sobre o nome de um site para ver seus números.
- O número de sites pesquisados ao mesmo tempo é ajustável (1–32, padrão 6; a mudança vale também para a pesquisa em andamento).
- Os grupos a pesquisar podem ser escolhidos na tela de pesquisa.
- Os resultados podem ser exibidos **por site** ou **agrupados por título**.
- Repetir uma pesquisa mostra os resultados instantaneamente. As últimas 30 pesquisas são listadas na tela de pesquisa; clique em uma para voltar aos resultados dela. Com **Lembrar pesquisas** (Configurações → Privacidade e segurança, ativado por padrão) as últimas 20 pesquisas concluídas e seus resultados são mantidos depois que o app fecha; desativar a opção ou "Limpar" os apaga.
- **Voltar aos resultados:** uma página aberta a partir dos resultados mostra "↩ Resultados" na barra de ferramentas, e `Alt+←` na primeira página dela também volta para lá: resultados, filtros e posição de rolagem como você os deixou.
- Clique do meio ou `Ctrl`+clique em um resultado para abri-lo em uma nova aba e manter os resultados à sua frente.
- Uma pesquisa pode ser interrompida a qualquer momento.
- **O que está passando:** uma caixa de pesquisa vazia sugere o nome do filme ou série aberto na página, selecionado: Enter o procura nos outros sites e digitar o substitui.
- **Filtros:** um intervalo de anos se aplica às correspondências do TMDB e aos resultados dos sites cujo título tem um ano (resultados sem ano continuam visíveis); tipo (filme / série) e gênero filtram as correspondências do TMDB.
- **Onde assistir:** clique em uma correspondência do TMDB para listar os sites que têm esse filme, atualizados ao vivo enquanto a pesquisa é executada. Correspondências exatas (mesmo título, ano ± 1) vêm primeiro, com os favoritos à frente; depois outros anos (refilmagens, marcadas como "outro ano") e continuações (título que começa com o título do filme, marcadas como "relacionado").
- **Serviços oficiais:** a tela "Onde assistir" também lista os serviços de streaming que oferecem o título no seu país (assinatura, grátis, com anúncios, aluguel, compra), com um link para o TMDB. Os dados vêm do JustWatch por meio do TMDB; o país vem da configuração de região do sistema. Requer sua chave do TMDB; pode ser desativado nas configurações.
- Qualquer resultado pode ser adicionado a Assistir depois ou a uma playlist pelo seu menu.

### Descobrir
- Biblioteca → Descobrir: Para você (sugestões com base no que você assistiu), Em alta, Populares, Novidades e Mais bem avaliados, para filmes ou séries, com filtro de gênero. Requer sua chave do TMDB.
- Clique em um título para ver onde assisti-lo.

### Séries
- Páginas de episódios são reconhecidas (S02E05, "temporada 2 episódio 5"...) e a série aparece em Biblioteca → Séries com o último episódio assistido e um link para o próximo.
- **Novos episódios:** com uma chave do TMDB, as séries que você acompanha são verificadas algumas vezes por dia. Quando um episódio mais novo do que aquele em que você parou já foi ao ar, ele é marcado como "Novo" em Biblioteca → Séries e uma notificação é exibida uma vez. Pode ser desativado nas configurações.
- **Calendário de estreias:** Biblioteca → Calendário mostra, dia a dia, os episódios das séries que você acompanha lançados na última semana e os previstos para os próximos dois meses (dados do TMDB, usa a verificação de novos episódios). Um episódio lançado abre de onde você parou.

### Legendas
- `Ctrl+Shift+U` ou 💬: carregue um arquivo `.srt` / `.vtt` local, ou pesquise no [OpenSubtitles](https://www.opensubtitles.com/consumers) com sua própria chave de API, e exiba-o sobre o vídeo da página, mesmo dentro de um iframe. A sincronia pode ser ajustada.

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
- **Watchlist:** importe o CSV exportado da sua watchlist do Letterboxd, IMDb ou Trakt (as colunas de título e ano são lidas, duplicatas são ignoradas). Clique em um título para pesquisá-lo em todos os sites na tela "Onde assistir".

### Sites
- **Mais de 480 sites** agrupados em filmes e séries, anime, desenhos animados, doramas asiáticos, TV ao vivo, esportes ao vivo, reprises de esportes, clássicos, arquivos de filmes, independentes, sessões coletivas e mais.
- Grupos ou sites individuais podem ser desativados nas configurações.
- **Ao iniciar, abrir:** primeiro favorito, último site, última página ou o primeiro site da lista.
- **A lista se atualiza sozinha:** os apps instalados baixam `src/data/sites.js` do GitHub a cada 6 horas (lido como dados, nunca executado, verificado entrada por entrada) e usam a nova lista na hora, sem reiniciar; não é preciso uma nova versão.
- **Verificação semanal:** um workflow do GitHub Actions compara a lista com [fmhy.net/video](https://fmhy.net/video) toda segunda-feira, testa cada site e abre um pull request que adiciona sites novos, atualiza domínios alterados e remove os que saíram do ar.

### Verificação de saúde dos sites
- É executada sob demanda nas configurações ou automaticamente uma vez por dia (1 minuto após a inicialização).
- Verifica cada site em uma sessão separada com 24 requisições paralelas: **ok**, **fora do ar** ou **mudou** (redireciona para um domínio externo).
- Sites protegidos por desafios do Cloudflare contam como no ar.
- Um site que mudou é trocado para o novo domínio com um clique.
- O tempo de resposta de cada site (com redirecionamentos) aparece ao lado: verde abaixo de 1 s, laranja acima de 3 s. Sites fora do ar ou que mudaram podem ser desativados com um clique, com 10 segundos para desfazer.

### Player
- **Picture-in-picture:** PiP nativo para o vídeo principal da página; recorre ao miniplayer quando o site não permite.
- **Miniplayer:** a janela encolhe para um canto da tela e fica sempre visível; pressione novamente para restaurar.
- **Controles de teclado:** avançar/voltar, volume, velocidade e reproduzir/pausar para o vídeo principal (veja [Player de vídeo](#player-de-vídeo)).
- **Reforço do volume:** em 100%, `Ctrl+↑` continua para 125%, 150%… até 300% via Web Audio; `Ctrl+↓` retira o reforço primeiro. Players que transmitem de outro endereço sem permissão para isso (CORS) não são alterados, pois o reforço os deixaria mudos; um aviso informa isso.
- **Equilíbrio do volume:** Configurações → Reprodução → Equilibrar o volume (ou `Ctrl+Shift+N`) passa o vídeo por um compressor: diálogos baixos mais altos, explosões mais suaves. Desativado por padrão.
- **Pular aberturas:** o botão "Pular abertura" (recapitulação, créditos) do próprio site é clicado automaticamente; `Ctrl+.` pula 85 segundos manualmente. Pode ser desativado nas configurações.
- **Fechar pop-ups:** os pop-ups que um site abre sozinho (boas-vindas, Discord / Telegram, novo domínio, avisos de bloqueador de anúncios) são fechados com o próprio botão de fechar; os que você abre, o player e as caixas de busca não são tocados, e links que levam para fora nunca são clicados. Pode ser desativado nas configurações. `Ctrl+Shift+X` (também na paleta de comandos) fecha manualmente o pop-up da frente, mesmo um que a verificação automática deixa em paz; se o botão de fechar não fizer nada, ele é ocultado. Uma camada colocada sobre o vídeo (anúncio ou aviso em cima do player) também é fechada pelo próprio botão de fechar; os controles do player nunca são tocados.
- **Teclas de mídia:** reproduzir/pausar, próximo e anterior no teclado ou no fone de ouvido (veja [Player de vídeo](#player-de-vídeo)).
- **Próximo episódio automático:** perto do fim, a página e os quadros do player são examinados em busca de um link de "próximo episódio"; ele é seguido após uma contagem regressiva de 10 segundos que pode ser cancelada ou pulada ("Reproduzir agora"). Em páginas de episódio a contagem começa durante os créditos finais: 60 segundos antes do fim por padrão (Configurações → Reprodução → Contagem regressiva do próximo episódio: bem no final, 30, 60, 90 ou 120 segundos); outros vídeos esperam os últimos 15 segundos. Quando a página não tem link de próximo episódio, o endereço do próximo episódio é deduzido do atual (número do episódio + 1) e só é oferecido se o site responder a ele. Sair durante os créditos ainda conta o episódio como assistido. Pode ser desativado nas configurações.
- **Temporizador de suspensão:** 15, 30, 45, 60, 90 ou 120 minutos, ou "Quando este vídeo terminar"; "+10 min" o prolonga. Uma notificação chega um minuto antes. Ao terminar, o vídeo é pausado e a tela cheia é encerrada, ou o app é fechado (configuração). O próximo episódio automático fica suspenso enquanto o temporizador espera o fim do vídeo e por 5 minutos depois que ele dispara.

### Abas
- `Ctrl+T` ou ＋ abre uma nova aba com o site atual; um clique do meio ou `Ctrl`+clique em um resultado de pesquisa, um item da biblioteca ou uma série o abre em uma nova aba. Até 10 abas.
- Com mais de uma aba, uma faixa de abas aparece abaixo da barra de ferramentas: clique para alternar, clique do meio ou ✕ para fechar (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` para passar entre elas. Com uma única aba a janela fica como antes.
- Sair de uma aba pausa o vídeo dela. Todo o resto (continuar assistindo, histórico, legendas, próximo episódio, pular abertura) acompanha a aba da frente.
- Cada aba só vai aos domínios do próprio site.

### Links allstreams://
- O menu de salvar 🔖 tem **Copiar link do AllStreams**: `allstreams://open?url=…`. Aberto em um navegador ou em um chat num computador com o AllStreams, ele abre a página em uma nova aba.
- Também `allstreams://search?q=…` (pesquisar em todos os sites) e `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` ("onde assistir").
- Só abrem páginas de sites da lista; um site oculto pelo controle parental não abre.

### Rede
- **DNS seguro:** Configurações → Rede → DNS seguro (DNS sobre HTTPS): Cloudflare, Google, Quad9, AdGuard (também bloqueia domínios de anúncios) ou o seu próprio endereço DNS-over-HTTPS. Os endereços dos sites passam a ser consultados de forma criptografada, o que contorna o bloqueio de DNS do provedor de internet. Vale para o app inteiro de uma vez.
- **Proxy:** `scheme://host:port` com http, https, socks4 ou socks5 (por exemplo, Tor em `socks5://127.0.0.1:9050`). Leva o tráfego dos sites, da pesquisa, da verificação de sites, do TMDB e das atualizações. Vazio = conexão direta.

### Controle remoto (MCP)
- Configurações → Rede → **Controle remoto (MCP)** inicia um servidor [MCP](https://modelcontextprotocol.io) embutido, para que o Claude (Claude Code, Claude Desktop) ou qualquer outro cliente MCP possa comandar o app: "encontre Duna e reproduza", "pausar", "quanto falta deste episódio?".
- A conexão é **HTTPS**, com um certificado criado neste computador (`mcp-cert.pem` na pasta de dados; sua impressão digital SHA-256 aparece nas configurações, em "Certificado"). O Claude Code precisa confiar nele por meio de `NODE_EXTRA_CA_CERTS`.
- **Copiar comando do Claude Code** copia duas linhas, por exemplo no Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Coloque a primeira linha no perfil do seu shell (`~/.bashrc`, `~/.zshrc`; no Windows é uma linha `setx`, executada uma vez), abra um novo terminal e execute a segunda linha. Se você já usa `NODE_EXTRA_CA_CERTS` para outro certificado, junte os dois certificados em um único arquivo.
- Ferramentas:

  | Ferramenta | O que faz |
  |---|---|
  | `search` | Pesquisa em todos os sites e retorna as páginas encontradas (título, site, URL) |
  | `open` | Abre uma página dos resultados / da biblioteca, ou um site pelo nome; opcionalmente em uma nova aba |
  | `tabs` | Lista, alterna, abre e fecha abas |
  | `player` | Reproduzir, pausar, avançar/voltar, volume (com reforço), velocidade, próximo episódio, picture-in-picture, miniplayer |
  | `now_playing` | A aba ativa: site, título, endereço, temporada / episódio, posição e duração |
  | `library` | Continuar assistindo, assistir depois, séries (com o endereço do próximo episódio), histórico, playlists |
  | `subtitles` | Pesquisa no OpenSubtitles (sua chave), mostra uma legenda sobre o vídeo, desativa as legendas |
  | `sleep_timer` | Inicia o timer de desligamento, define "fim deste vídeo", cancela ou consulta o timer |
- **Segurança:** desativado por padrão. Escuta apenas em `127.0.0.1`, via TLS; toda requisição precisa do token (**Novo token** o substitui), deve indicar este computador como host e não pode vir de uma página web (requisições do navegador são recusadas). Só abrem sites da lista, nunca um endereço qualquer; grupos ocultos pelo controle parental ficam fora de todas as respostas e não podem ser abertos; configurações, perfis e o PIN não podem ser alterados por esse meio. Cada comando mostra um aviso no app.
- De outro computador: encaminhe a porta via SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) e use o mesmo comando lá.

### Sincronização da lista de anime
- Configurações → Pesquisa e serviços → Sincronização da lista de anime: conecte o AniList e / ou o MyAnimeList. Quando um episódio em um site do grupo **Anime** é assistido até o fim (ou deixado durante os créditos para ir ao próximo), ele é marcado como assistido na sua lista: o progresso só avança, uma série terminada não é alterada e o último episódio a marca como concluída.
- A série é associada de forma estrita por título e temporada; quando a correspondência não é certa, nada é alterado.
- Cada serviço precisa de um ID de cliente da API: AniList em anilist.co/settings/developer (URL de redirecionamento `https://anilist.co/api/v2/oauth/pin`), MyAnimeList em myanimelist.net/apiconfig (tipo "other", URL de redirecionamento `http://localhost/allstreams`). O login acontece em uma pequena janela do app.
- Os tokens ficam neste computador (`accounts.json`, criptografado com o chaveiro do sistema quando disponível) e não fazem parte dos backups nem do arquivo de sincronização.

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

Baixe o pacote para o seu sistema na [versão mais recente](https://github.com/tanaydin/AllStreams/releases/latest):

| Plataforma | Pacote |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` ou `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (instalador; também arm64) ou `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) ou `-mac-x64.dmg` (Intel) |

macOS com Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows com Scoop ou winget:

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

O app para macOS ainda não é notarizado: se o macOS disser que ele está danificado, execute `xattr -dr com.apple.quarantine /Applications/AllStreams.app` uma vez.

---

## Atualizações

- Na inicialização e uma vez por dia, o app consulta o GitHub em busca da versão mais recente (Configurações → Atualizações permite desativar isso; "Procurar atualizações" ali, em Sobre e no menu verifica na hora). O aviso mostra as notas da versão e oferece Atualizar / Mais tarde / Ignorar esta versão / Página de download.
- **O instalador do Windows e o AppImage do Linux** baixam a atualização em segundo plano e a instalam ao reiniciar.
- **macOS, `.deb` e o `.exe` portátil** também se atualizam dentro do app: o novo pacote é baixado; o app do macOS e o `.exe` são substituídos quando o app fecha e abrem de novo (numa pasta sem permissão de gravação o sistema pede uma senha de administrador; um app aberto direto de Downloads é instalado em Aplicativos), o `.deb` é instalado depois que o sistema pede sua senha. Se uma atualização não puder ser instalada, o app oferece Tentar novamente ou a página de download; com Homebrew você também pode executar `brew upgrade --cask allstreams`.
- A **lista de sites** é atualizada em todas as plataformas sem uma nova versão (veja [Sites](#sites)).

---

## Desenvolvimento e compilação

Requisitos: Node.js 20+ e npm. Leia o [CONTRIBUTING.md](../CONTRIBUTING.md) antes de enviar um pull request.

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

O GitHub Actions (`.github/workflows/build.yml`) executa os dois conjuntos de testes e depois gera os pacotes para Linux, Windows e macOS. Um push para `main` publica uma release quando a versão em `package.json` ainda não tem a tag `v<versão>` (aumente a versão para publicar); enviar uma tag `v*` também publica uma. As notas da versão vêm da mensagem do commit "Release x.y.z" e dos commits desde a tag anterior (`scripts/release-notes.sh`), e o tap do Homebrew, o bucket do Scoop e o winget são atualizados em seguida ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` executa a verificação semanal da lista de sites (`node scripts/site-report.js`; adicione `--apply` para editar a lista localmente).

### Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `ALLSTREAMS_GA_ID` | ID de medição do Google Analytics 4 (opcional) |
| `ALLSTREAMS_GA_SECRET` | Segredo da API do GA4 Measurement Protocol (opcional) |
| `ALLSTREAMS_USER_DATA` | Usar outra pasta de dados (usado pelos testes) |

Se ambas estiverem vazias, a análise fica totalmente desativada e o usuário nunca é consultado. Elas também podem ser mantidas em `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), que o git ignora; na CI elas vêm dos segredos `ALLSTREAMS_GA_ID` e `ALLSTREAMS_GA_SECRET`.

---

## Pasta de dados, sincronização e backup

Todos os dados ficam na pasta de dados do usuário (compartilhada entre as versões de desenvolvimento e empacotada):

| Plataforma | Local |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Arquivos por perfil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (pesquisas lembradas), `accounts.json` (login no AniList / MyAnimeList, nunca sincronizado nem incluído em backups).
Arquivos globais: `profiles.json` (perfis e os hashes dos PINs do controle parental), `site-list.json` (lista de sites baixada do GitHub), `site-health.json`, `site-overrides.json` (domínios de sites que mudaram), `search-templates.json` (cache de modelos de pesquisa), `sync.json` (pasta de sincronização deste computador), `analytics-id.json`, `mcp.json` (token de controle remoto deste computador), `mcp-cert.pem` / `mcp-key.pem` (seu certificado HTTPS e sua chave privada, criados neste computador).
O perfil padrão usa a própria pasta; os outros perfis ficam em `profiles/<id>/`.

**Sincronização:** Configurações → Dados e sincronização → Escolher pasta…: escolha, em cada computador, uma pasta que o Dropbox, iCloud Drive, OneDrive, Syncthing ou similar mantenha sincronizada. Os favoritos, biblioteca, histórico, séries, estatísticas e configurações do perfil ativo são gravados ali como `AllStreams-sync.json` (outros perfis: `AllStreams-sync-<name>.json`) sempre que mudam. Quando um computador encontra dados mais recentes gravados por outro, ele pergunta se deve carregá-los (o app reinicia) ou manter os seus. O último site e a última página continuam próprios de cada computador.

**Backup:** Configurações → Dados e sincronização → Backup → Exportar… / Importar…. As configurações, favoritos, biblioteca, histórico e estatísticas do perfil ativo são gravados em `allstreams-backup-YYYY-MM-DD.json`. A importação pede confirmação e reinicia o app.

---

## Privacidade

- O **Google Analytics 4** é usado para estatísticas de uso anônimas. É **opcional**: vem ativado por padrão e pode ser desativado a qualquer momento nas configurações. Builds sem credenciais do GA4 nunca enviam nada.
- É enviado: nomes de eventos e valores gerais (nome do site, versão, idioma, plataforma) com um ID de cliente aleatório (UUID). Após dois minutos de reprodução real, o filme é enviado uma vez como uma visualização de página intitulada **"Título do filme (ano)"** (o ano vem da página, ou do TMDB se você definir uma chave), com um novo ID aleatório a cada vez e um endereço fixo em vez do real, para que os títulos possam ser contados, mas nunca vinculados a você nem entre si.
- **País:** obtido da configuração de região do sistema (por exemplo `BR`), não do endereço IP; enviado com os eventos de uso e os relatórios de erros, nunca com os títulos de filmes.
- **Relatórios de erros** seguem o mesmo consentimento: erros não tratados e processos que travaram são enviados como eventos `app_error` com o tipo do erro, sua primeira linha limpa de caminhos de arquivos, endereços, endereços de e-mail e IDs, o ponto do código do app onde ocorreu, a versão e a plataforma. O mesmo erro é enviado uma vez por execução, no máximo 10 por execução.
- As requisições de análise usam uma sessão própria, separada do bloqueador de anúncios que protege os sites.
- **TMDB** (somente com sua própria chave): o texto de pesquisa, os nomes das séries que você acompanha (para buscar novos episódios) e o título exibido (para os serviços oficiais) vão para o TMDB, como em qualquer app do TMDB.
- URLs e textos de pesquisa **nunca** são enviados para as estatísticas. As pesquisas lembradas, o histórico de exibição e as estatísticas ficam neste computador e podem ser desativados nas configurações.
- **AniList / MyAnimeList** (só depois que você os conectar): o nome da série de anime e o episódio que você terminou vão para esse serviço, para atualizar sua lista.

---

## Adicionar um site

Acrescente uma linha a `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: ID do grupo; seu nome de exibição é a chave `group_<id>` nos arquivos de idioma.
- `domains`: o próprio site e seus domínios espelho; a navegação só é permitida para eles.

Depois de enviado para `main`, os apps instalados recebem o novo site em até seis horas, sem uma nova release.

---

## Adicionar um idioma

1. Copie `src/locales/en.json` para `src/locales/<code>.json`.
2. Traduza os valores (mantenha as chaves inalteradas).
3. Reinicie o app; o idioma aparece automaticamente nas configurações.

---

## Licença

MIT, veja [LICENSE](../LICENSE).

> O AllStreams é apenas um navegador; ele não hospeda nem distribui nenhum conteúdo. Os sites de terceiros listados são responsáveis por seu conteúdo e pela legalidade dele. Os usuários são responsáveis por cumprir as leis de seu país.
