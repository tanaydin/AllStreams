# AllStreams

**一款桌面浏览器，将数百个电影、剧集、动漫和直播网站汇聚在一个窗口中，并拦截弹窗、重定向和广告。**

基于 Electron 构建；可在 Linux、Windows 和 macOS 上运行。站点列表整理自 [fmhy.net/video](https://fmhy.net/video)。

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![主界面](screenshots/main.png)

---

## 目录

- [亮点](#亮点)
- [截图](#截图)
- [键盘快捷键](#键盘快捷键)
- [功能详解](#功能详解)
- [安装](#安装)
- [开发与构建](#开发与构建)
- [数据文件夹与备份](#数据文件夹与备份)
- [隐私](#隐私)
- [项目结构](#项目结构)
- [添加站点](#添加站点)
- [添加语言](#添加语言)
- [许可证](#许可证)

---

## 亮点

| | |
|---|---|
| 🛡️ **弹窗与广告防护** | 拦截新窗口/弹窗、跳转到外部站点的重定向以及广告/跟踪器请求。 |
| 🔎 **搜索所有站点** | 同时在数百个站点上搜索电影或剧集；结果可按站点显示或按标题合并，并支持年份、类型和题材筛选。 |
| 📍 **在哪里看** | 选择一个 TMDB 匹配结果，实时查看哪些站点有这部电影，包括其他版本和续集。 |
| ⌨️ **命令面板** | `Ctrl+P` 只需输入几个字母，即可找到任意站点、已保存的电影、播放列表、历史记录、个人资料或命令。 |
| ⏯️ **从上次中断处继续** | 记录你观看的每部电影/每一集，每 5 秒保存一次视频进度，重新打开页面时自动恢复。 |
| 📚 **媒体库** | 稍后观看列表、可包含不同站点内容的播放列表、观看历史以及观看统计。 |
| ⏭️ **自动播放下一集** | 一集快结束时，10 秒倒计时后自动开始下一集。 |
| 🌙 **睡眠定时** | 在 15–120 分钟后或当前视频结束时暂停视频（或退出应用）。 |
| ⭐ **收藏** | 一键打开收藏的站点：`Ctrl+1…9`。 |
| 🖼️ **画中画与迷你播放器** | 将视频弹出到画中画窗口，或将应用缩小为始终置顶的小窗口。 |
| 👥 **个人资料** | 每个人拥有独立的收藏、媒体库、历史、设置和站点登录状态（cookies）。 |
| 🔒 **家长锁** | 每个个人资料一个 PIN，用于保护设置并隐藏所选的站点分组。 |
| 🎨 **主题** | 深色、浅色或跟随系统。 |
| 🩺 **站点健康检查** | 检测已失效或迁移到新域名的站点；一键更新已迁移的站点。 |
| 🎬 **TMDB 集成** | 使用你自己的 TMDB 密钥，搜索时显示海报、年份、评分和简介。 |
| 🌍 **26 种语言** | 26 种界面语言；自动识别系统语言。 |
| 💾 **备份** | 将个人资料数据导出 / 恢复为单个 JSON 文件。 |

---

## 截图

### 多站点搜索
搜索从你收藏的站点开始，然后扩展到所有已启用的站点。支持分组筛选、最近搜索、年份 / 类型 / 题材筛选、"按站点 / 按标题"视图以及"在哪里看"视图。

![搜索](screenshots/search.png)

### 在哪里看
点击一个 TMDB 匹配结果，即可在搜索进行时实时查看哪些站点有它。其他年份的作品和续集会被加上标签。年份、类型和题材筛选位于结果上方；工具栏中的 🌙 标记表示睡眠定时正在运行。

![在哪里看](screenshots/where-to-watch.png)

### 命令面板
`Ctrl+P`：输入几个字母，即可跳转到站点、已保存的电影、播放列表、历史记录、个人资料或命令。

![命令面板](screenshots/palette.png)

### 媒体库
继续观看、稍后观看、历史记录、统计和播放列表。

![媒体库](screenshots/library.png)

### 观看统计（浅色主题）
本周和总计观看时长、已看完的视频、连续天数、最近 7 天以及最常观看的站点。

![统计](screenshots/statistics.png)

### 设置
个人资料、家长锁、语言、主题、启动行为、并发搜索、睡眠定时结束操作、自动播放下一集、历史记录、广告拦截、站点分组、TMDB 密钥、统计分析和备份。

![设置](screenshots/settings.png)

### 家长锁
每个个人资料一个 PIN；锁定期间所选分组会被隐藏，打开设置时需要输入 PIN。

![家长锁](screenshots/parental-lock.png)

---

## 键盘快捷键

应用菜单是隐藏的，但其所有快捷键都可用。在 macOS 上请使用 `Cmd` 代替 `Ctrl`。

### 导航

| 快捷键 | 操作 |
|---|---|
| `Alt + ←` | 后退 |
| `Alt + →` | 前进 |
| `F5` | 重新加载 |
| `Ctrl + PageUp` | 上一个站点 |
| `Ctrl + PageDown` | 下一个站点 |
| `F11` | 全屏 |
| `F12` | 开发者工具（DevTools；家长锁开启时隐藏） |

### 收藏

| 快捷键 | 操作 |
|---|---|
| `Ctrl + D` | 将当前站点加入 / 移出收藏 |
| `Ctrl + 1` … `Ctrl + 9` | 打开第 1–9 个收藏站点 |

### 搜索、媒体库与播放器

| 快捷键 | 操作 |
|---|---|
| `Ctrl + P` | 命令面板 |
| `Ctrl + K` | 聚焦搜索框 |
| `Ctrl + L` | 显示/隐藏媒体库面板 |
| `Ctrl + S` | 保存当前页面（稍后观看 / 添加到播放列表） |
| `Ctrl + Shift + ←` | 播放列表上一项 |
| `Ctrl + Shift + →` | 播放列表下一项 |
| `Ctrl + Shift + P` | 画中画 |
| `Ctrl + Shift + M` | 迷你播放器 |
| `Ctrl + Shift + S` | 睡眠定时 |

### 视频播放器

当站点获得焦点时，以下快捷键作用于页面的主视频（即使位于 iframe 中）：

| 快捷键 | 操作 |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 快进 / 后退 10 秒 |
| `Ctrl + ↑` / `Ctrl + ↓` | 音量增大 / 减小 |
| `Ctrl + ]` / `Ctrl + [` | 加速 / 减速（每次 0.25×） |
| `Ctrl + \` | 正常速度 |
| `Ctrl + Space` | 播放 / 暂停 |

### 窗口

| 快捷键 | 操作 |
|---|---|
| `Ctrl + ,` | 设置 |
| `F1` | 关于 |
| `Esc` | 关闭打开的面板 / 对话框 / 命令面板，离开搜索框或"在哪里看"视图 |
| `Enter` | 确认（重命名播放列表时） |

### 工具栏按钮

| 按钮 | 操作 |
|---|---|
| `←` `→` `⟳` `⌂` | 后退、前进、重新加载、站点首页 |
| 🔍 搜索框 | 搜索所有站点（下拉箭头显示最近搜索） |
| `‹` 站点选择器 `›` | 上一个站点 / 站点列表 / 下一个站点 |
| 📚 | 媒体库 |
| 🔖 | 保存此页面 |
| ⧉ | 画中画 |
| ▣ | 迷你播放器 |
| 🌙 | 睡眠定时（运行时显示剩余分钟数） |
| ☆ / ★ | 添加 / 移除收藏 |
| ⚙ | 设置 |

---

## 功能详解

### 安全与广告拦截
- **弹窗拦截：** 拒绝站点打开窗口的请求；任何不属于本应用的窗口一出现就会被销毁。
- **重定向防护：** 主框架只能导航到站点自身的域名（及其列出的镜像）；广告重定向会被拦截。
- **防弹窗脚本：** 注入到每个页面和 iframe 中；禁用 `window.open`、`alert`、`confirm`、`prompt`，并在当前页打开 `target="_blank"` 链接。
- **广告与跟踪器拦截：** 由 [Ghostery adblocker](https://github.com/ghostery/adblocker)（EasyList 等）提供支持；可在设置中关闭。
- **权限：** 仅允许全屏和指针锁定；通知、地理位置、摄像头等均被拒绝。

### 多站点搜索
- 先搜索收藏的站点，然后依次搜索其他所有已启用的站点。
- 同时搜索的站点数量可调（1–12，默认 6）。
- 可在搜索界面中选择要搜索的分组。
- 结果可以**按站点**显示，也可以**按标题合并**显示。
- 搜索结果在本次会话中保存在内存中；重复搜索会立即显示结果。列出最近 30 次搜索（从不写入磁盘）。
- 搜索可随时停止。
- **筛选：** 年份范围适用于 TMDB 匹配结果以及标题中带有年份的站点结果（没有年份的结果仍会显示）；类型（电影 / 剧集）和题材用于筛选 TMDB 匹配结果。
- **在哪里看：** 点击一个 TMDB 匹配结果，即可列出拥有这部电影的站点，并在搜索进行时实时更新。完全匹配（标题相同，年份 ±1）排在最前，其中收藏优先；然后是其他年份的作品（翻拍，标记为"其他年份"）和续集（标题以该电影标题开头，标记为"相关"）。
- 任何结果都可以通过其菜单添加到稍后观看或播放列表。

### 继续观看与历史记录
- 电影/剧集页面（而非站点首页或搜索页）会连同标题和封面图（`og:image`）一起记录。
- 找到页面的主视频（时长超过一分钟，即使位于 iframe 中），并每 5 秒保存一次进度。
- 重新打开页面且保存的进度超过 30 秒时，视频会跳转到该位置，并显示"从 … 继续"提示。
- 可在设置中关闭历史记录，并可逐条或全部清除。

### 观看统计
- 媒体库 → 统计：本周和总计观看时长、已看完的视频、连续天数、最近 7 天的柱状图以及最常观看的站点。
- 仅在视频播放且历史记录开启时统计；只保存在本机（`stats.json`，包含在备份中），并可清除。

### 命令面板
- `Ctrl+P` 打开一个可搜索所有内容的搜索框：命令、站点（收藏优先）、播放列表、稍后观看、最近历史和个人资料。
- 支持模糊匹配（"vmt" 可找到 Vumeto），忽略重音符号；第一行始终提供"在所有站点搜索 …"。
- `↑` `↓` 移动，`Enter` 执行，`Esc` 关闭。

### 媒体库与播放列表
- **继续观看：** 未看完的项目。
- **稍后观看：** 已保存的项目。
- **历史记录：** 访问过的每个内容页面。
- **播放列表：** 可包含任意站点的项目；可创建、重命名、删除，并通过拖放重新排序。从播放列表播放时，可用快捷键跳到上一项/下一项。

### 站点
- **450+ 个站点**，分为电影与剧集、动漫、动画片、亚洲剧、电视直播、体育直播、体育回放、经典、电影档案、独立电影、一起看等分组。
- 可在设置中禁用分组或单个站点。
- **启动时打开：** 第一个收藏、上次的站点、上次的页面或列表中的第一个站点。

### 站点健康检查
- 可在设置中手动运行，或每天自动运行一次（启动后 1 分钟）。
- 在独立会话中以 12 个并行请求检查每个站点：**正常**、**失效**或**已迁移**（重定向到外部域名）。
- 位于 Cloudflare 验证之后的站点视为正常。
- 已迁移的站点可一键切换到新域名。

### 播放器
- **画中画：** 对页面主视频使用原生画中画；站点拒绝时回退到迷你播放器。
- **迷你播放器：** 窗口缩小到屏幕一角并保持置顶；再按一次即可恢复。
- **键盘控制：** 主视频的跳转、音量、速度和播放/暂停（参见[视频播放器](#视频播放器)）。
- **自动播放下一集：** 结束前 15 秒，会在页面及其播放器框架中查找"下一集"链接；10 秒倒计时后跳转，倒计时可以取消或跳过（"立即播放"）。可在设置中关闭。
- **睡眠定时：** 15、30、45、60、90 或 120 分钟，或"本视频结束时"；"+10 分钟"可延长。结束前一分钟会弹出通知。结束时视频暂停并退出全屏，或退出应用（取决于设置）。在定时等待视频结束期间以及触发后 5 分钟内，自动播放下一集会暂停。

### 个人资料
- 每个个人资料都有独立的收藏、媒体库、历史、设置和**独立的浏览器会话**（cookies、站点登录状态）。
- 在设置中创建、重命名和删除个人资料；切换个人资料会重启应用。
- 当存在多个个人资料时，当前个人资料的名称会显示在窗口标题中。

### 家长锁
- 设置 → 家长锁：为当前个人资料设置 4–8 位数字 PIN。只保存加盐的 scrypt 哈希。
- 锁定期间：打开设置（因此也包括删除个人资料和恢复备份）需要输入 PIN，所选站点分组在所有地方（列表、菜单、搜索、命令面板）都会被隐藏，DevTools 被禁用。
- 可选：打开此个人资料时要求输入 PIN（适用于家长的个人资料）。
- 连续 5 次输错后，PIN 输入框会等待 30 秒。解锁后可用"立即锁定"再次锁定。

### 主题
- 设置 → 主题：跟随系统、深色或浅色。立即应用到所有窗口；"跟随系统"会实时跟随操作系统设置。

### TMDB
- 在设置中输入你自己的 [TMDB](https://www.themoviedb.org/settings/api) API 密钥（v3 密钥或 v4 读取令牌），即可在每次搜索时查看最多 12 部电影/剧集的海报、年份、评分、题材和简介。留空即可关闭 TMDB。
- TMDB 匹配结果可启用题材筛选和"在哪里看"视图；题材名称以应用语言显示。

### 语言
阿拉伯语、捷克语、德语、希腊语、英语、西班牙语、波斯语、法语、印地语、匈牙利语、印度尼西亚语、意大利语、日语、韩语、荷兰语、波兰语、葡萄牙语、罗马尼亚语、俄语、瑞典语、泰语、土耳其语、乌克兰语、越南语、简体中文和繁体中文。切换语言无需重启。

---

## 安装

使用已构建的安装包之一（由 `npm run dist` 生成到 `dist/`）：

| 平台 | 安装包 |
|---|---|
| Linux | `AllStreams-<version>.AppImage` 或 `.deb` |
| Windows | NSIS 安装程序或便携版 `.exe` |
| macOS | `.dmg` |

Linux AppImage：

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## 开发与构建

要求：Node.js 20+ 和 npm。

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

输出位于 `dist/`；应用图标为 `build/icon.png`。

### 测试

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

在没有显示器的 Linux 上，请使用 `xvfb-run -a npm run test:e2e` 运行端到端测试。

GitHub Actions（`.github/workflows/build.yml`）会运行两套测试，然后构建 Linux、Windows 和 macOS 安装包；推送 `v*` 标签时会将其发布为 release。

### 环境变量

| 变量 | 说明 |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID（可选） |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API secret（可选） |
| `ALLSTREAMS_USER_DATA` | 使用其他数据文件夹（供测试使用） |

如果两者都为空，统计功能将完全关闭，且永远不会询问用户。也可以保存在 git 忽略的 `src/data/analytics.local.json` 中（`{ "measurementId": "…", "apiSecret": "…" }`）；在 CI 中则来自 `GA_MEASUREMENT_ID` 和 `GA_API_SECRET` 两个 secret。

---

## 数据文件夹与备份

所有数据都保存在用户数据文件夹中（开发版和打包版共用）：

| 平台 | 位置 |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

每个个人资料的文件：`settings.json`、`favorites.json`、`library.json`、`history.json`、`stats.json`。
全局文件：`profiles.json`（个人资料及其家长锁 PIN 哈希）、`site-health.json`、`site-overrides.json`（已迁移站点的域名）、`search-templates.json`（搜索模板缓存）、`analytics-id.json`。
默认个人资料直接使用该文件夹；其他个人资料位于 `profiles/<id>/`。

**备份：** 设置 → 备份 → 导出… / 导入…。当前个人资料的设置、收藏、媒体库、历史和统计会写入 `allstreams-backup-YYYY-MM-DD.json`。导入时会要求确认并重启应用。

---

## 隐私

- 匿名使用统计使用 **Google Analytics 4**。此功能是**可选的**：默认开启，可随时在设置中关闭。未配置 GA4 凭据的构建版本从不发送任何数据。
- 发送的内容：事件名称和粗略数值（站点名称、版本、语言、平台），附带一个随机客户端 ID（UUID）。实际播放满两分钟后，影片会以标题为 **"影片标题 (年份)"** 的页面浏览发送一次（年份取自页面，或在设置了密钥时取自 TMDB），每次使用新的随机 ID，并用固定地址代替真实地址，因此标题可以被计数，但永远无法与你或彼此关联。
- 统计请求使用独立的会话，与保护站点的广告拦截器分开。
- 网址和搜索文本**从不**发送。搜索历史从不写入磁盘；观看历史和统计只保存在本机，并可在设置中关闭。

---

## 项目结构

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

## 添加站点

在 `src/data/sites.js` 中追加一行：

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`：分组 ID；其显示名称为语言文件中的 `group_<id>` 键。
- `domains`：站点本身及其镜像域名；只允许导航到这些域名。

---

## 添加语言

1. 将 `src/locales/en.json` 复制为 `src/locales/<code>.json`。
2. 翻译各项值（键保持不变）。
3. 重启应用；该语言会自动出现在设置中。

---

## 许可证

MIT

> AllStreams 只是一个浏览器；它不托管也不分发任何内容。所列第三方站点对其内容及其合法性负责。用户有责任遵守所在国家的法律。
