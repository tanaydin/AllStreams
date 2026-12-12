# AllStreams

**一款桌面瀏覽器，將數百個電影、影集、動畫和直播網站集中在一個視窗中，並封鎖彈出視窗、重新導向和廣告。**

以 Electron 打造；可在 Linux、Windows 和 macOS 上執行。網站清單整理自 [fmhy.net/video](https://fmhy.net/video)。

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![主畫面](screenshots/where-to-watch.png)

---

## 目錄

- [特色](#特色)
- [螢幕截圖](#螢幕截圖)
- [鍵盤快速鍵](#鍵盤快速鍵)
- [功能詳解](#功能詳解)
- [安裝](#安裝)
- [更新](#更新)
- [開發與建置](#開發與建置)
- [資料夾、同步與備份](#資料夾同步與備份)
- [隱私權](#隱私權)
- [專案結構](#專案結構)
- [新增網站](#新增網站)
- [新增語言](#新增語言)
- [授權](#授權)

---

## 特色

| | |
|---|---|
| 🛡️ **彈出視窗與廣告防護** | 封鎖新視窗/彈出視窗、導向外部網站的重新導向，以及廣告/追蹤器請求。 |
| 🎞️ **探索** | 來自 TMDB 的熱門趨勢、人氣、最新和高評分電影與影集，以及根據你的觀看內容提供的推薦。 |
| 🔎 **搜尋所有網站** | 同時在數百個網站上搜尋電影或影集；結果可依網站顯示或依標題合併，並提供年份、類型和類別篩選。 |
| 📍 **在哪裡看** | 選擇一個 TMDB 相符結果，即時查看哪些網站有這部電影，包括其他版本和續集。 |
| ⌨️ **命令面板** | `Ctrl+P` 只要輸入幾個字母，就能找到任何網站、已儲存的電影、播放清單、觀看紀錄、設定檔或命令。 |
| ⏯️ **從上次停下的地方繼續** | 記錄你觀看的每部電影/每一集，每 5 秒儲存一次影片進度，重新開啟頁面時自動還原。 |
| 📚 **媒體庫** | 稍後觀看清單、可收錄不同網站項目的播放清單、你追蹤的影集、觀看紀錄以及觀看統計。 |
| 💬 **字幕** | 載入本機字幕檔，或（使用你自己的金鑰）搜尋 OpenSubtitles，並顯示在任何網站的影片上。 |
| ⏩ **跳過片頭** | 自動點選網站本身的「跳過片頭」按鈕；`Ctrl+.` 可手動快轉 85 秒。 |
| ⏭️ **自動播放下一集** | 一集快結束時，10 秒倒數後自動開始下一集。 |
| 🌙 **睡眠定時** | 在 15–120 分鐘後或目前影片結束時暫停影片（或結束應用程式）。 |
| ⭐ **我的最愛** | 一鍵開啟最愛的網站：`Ctrl+1…9`。 |
| 🖼️ **子母畫面與迷你播放器** | 將影片彈出到子母畫面視窗，或將應用程式縮小為永遠置頂的小視窗。 |
| 👥 **設定檔** | 每個人擁有獨立的我的最愛、媒體庫、紀錄、設定和網站登入狀態（cookies）。 |
| 🔒 **家長鎖** | 每個設定檔一組 PIN，用來保護設定並隱藏所選的網站群組。 |
| 🎨 **主題** | 深色、淺色或跟隨系統。 |
| 🩺 **網站健康檢查** | 偵測已停止運作或遷移到新網域的網站；一鍵更新已遷移的網站。 |
| 🎬 **TMDB 整合** | 使用你自己的 TMDB 金鑰，搜尋時會顯示海報、年份、評分和簡介。 |
| 🌍 **26 種語言** | 26 種介面語言；自動偵測系統語言。 |
| ☁️ **同步** | 透過 Dropbox、iCloud Drive、OneDrive 或 Syncthing 同步的資料夾，讓我的最愛、媒體庫、觀看紀錄和設定在你的多台電腦上保持一致。 |
| 💾 **備份** | 將設定檔資料匯出 / 還原為單一 JSON 檔案。 |
| 🔄 **更新** | 應用程式會在 GitHub 上檢查新版本並顯示更新內容；Windows 安裝版和 Linux AppImage 會自行更新。網站清單不需新版本即可更新。 |

---

## 螢幕截圖

### 主畫面
從搜尋開啟的影片頁面：彈出視窗、重新導向和廣告都會被封鎖；工具列包含搜尋框、網站選擇器、媒體庫、儲存、子母畫面、迷你播放器、字幕、睡眠定時和我的最愛。

![主畫面](screenshots/main.png)

### 多網站搜尋
搜尋會從你最愛的網站開始，再擴及所有已啟用的網站。提供群組篩選、最近搜尋、年份 / 類型 / 類別篩選、「依網站 / 依標題」檢視，以及「在哪裡看」檢視。

![搜尋](screenshots/search.png)

### 在哪裡看
點選一個 TMDB 相符結果，即可在搜尋進行時即時看到哪些網站有它，並顯示每個網站的回應時間。其他年份的作品和續集會加上標籤。年份、類型和類別篩選位於結果上方。

![在哪裡看](screenshots/where-to-watch.png)

### 命令面板
`Ctrl+P`：輸入幾個字母，即可跳到網站、已儲存的電影、播放清單、觀看紀錄、設定檔或命令。

![命令面板](screenshots/palette.png)

### 媒體庫
繼續觀看（含續播位置）、稍後觀看、觀看紀錄、影集、探索、統計和播放清單。

![媒體庫](screenshots/library.png)

### 觀看統計（淺色主題）
本週和總計觀看時間、已看完的影片、連續天數、最近 7 天以及最常觀看的網站。

![統計](screenshots/statistics.png)

### 設定
以卡片分組並搭配側邊導覽：一般（設定檔、語言、主題、啟動）、播放、搜尋與服務（同時搜尋數、TMDB 和 OpenSubtitles 金鑰）、網站（群組、個別網站、健康檢查）、隱私與安全（紀錄、統計、家長鎖）、資料與同步（同步資料夾、備份）以及更新。

![設定](screenshots/settings.png)

### 家長鎖
每個設定檔一組 PIN；鎖定期間會隱藏所選群組，開啟設定時需要輸入 PIN。

![家長鎖](screenshots/parental-lock.png)

---

## 鍵盤快速鍵

應用程式選單是隱藏的，但所有快速鍵都能使用。在 macOS 上請以 `Cmd` 取代 `Ctrl`。

### 導覽

| 快速鍵 | 動作 |
|---|---|
| `Alt + ←` | 上一頁 |
| `Alt + →` | 下一頁 |
| `F5` | 重新載入 |
| `Ctrl + PageUp` | 上一個網站 |
| `Ctrl + PageDown` | 下一個網站 |
| `F11` | 全螢幕 |
| `F12` | 開發人員工具（DevTools；家長鎖開啟時隱藏） |

### 我的最愛

| 快速鍵 | 動作 |
|---|---|
| `Ctrl + D` | 將目前網站加入 / 移出我的最愛 |
| `Ctrl + 1` … `Ctrl + 9` | 開啟第 1–9 個最愛網站 |

### 搜尋、媒體庫與播放器

| 快速鍵 | 動作 |
|---|---|
| `Ctrl + P` | 命令面板 |
| `Ctrl + K` | 聚焦搜尋框 |
| `Ctrl + L` | 顯示/隱藏媒體庫面板 |
| `Ctrl + S` | 儲存目前頁面（稍後觀看 / 加入播放清單） |
| `Ctrl + Shift + ←` | 播放清單上一個項目 |
| `Ctrl + Shift + →` | 播放清單下一個項目 |
| `Ctrl + Shift + P` | 子母畫面 |
| `Ctrl + Shift + M` | 迷你播放器 |
| `Ctrl + Shift + S` | 睡眠定時 |
| `Ctrl + Shift + U` | 字幕 |

### 影片播放器

當網站取得焦點時，以下快速鍵作用於頁面的主影片（即使位於 iframe 中）：

| 快速鍵 | 動作 |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 快轉 / 倒轉 10 秒 |
| `Ctrl + ↑` / `Ctrl + ↓` | 調高 / 調低音量 |
| `Ctrl + ]` / `Ctrl + [` | 加快 / 放慢（每次 0.25×） |
| `Ctrl + \` | 正常速度 |
| `Ctrl + Space` | 播放 / 暫停 |
| `Ctrl + .` | 快轉 85 秒（片頭） |

### 視窗

| 快速鍵 | 動作 |
|---|---|
| `Ctrl + ,` | 設定 |
| `F1` | 關於 |
| `Esc` | 關閉開啟中的面板 / 對話框 / 命令面板，離開搜尋框或「在哪裡看」檢視 |
| `Enter` | 確認（重新命名播放清單時） |

### 工具列按鈕

| 按鈕 | 動作 |
|---|---|
| `←` `→` `⟳` `⌂` | 上一頁、下一頁、重新載入、網站首頁 |
| 🔍 搜尋框 | 搜尋所有網站（下拉箭頭顯示最近搜尋） |
| `‹` 網站選擇器 `›` | 上一個網站 / 網站清單 / 下一個網站 |
| 📚 | 媒體庫 |
| 🔖 | 儲存此頁面 |
| ⧉ | 子母畫面 |
| ▣ | 迷你播放器 |
| 💬 | 字幕 |
| 🌙 | 睡眠定時（執行時顯示剩餘分鐘數） |
| ☆ / ★ | 加入 / 移除我的最愛 |
| ⚙ | 設定 |

---

## 功能詳解

### 安全性與廣告封鎖
- **彈出視窗封鎖：** 拒絕網站開啟視窗的請求；任何不屬於本應用程式的視窗一出現就會被銷毀。
- **重新導向防護：** 主框架只能導覽至網站本身的網域（及其列出的鏡像）；廣告重新導向會被封鎖。
- **防彈出視窗指令碼：** 注入到每個頁面和 iframe；停用 `window.open`、`alert`、`confirm`、`prompt`，並在原頁面開啟 `target="_blank"` 連結。
- **廣告與追蹤器封鎖：** 由 [Ghostery adblocker](https://github.com/ghostery/adblocker)（EasyList 等）提供；可在設定中關閉。
- **權限：** 僅允許全螢幕和指標鎖定；通知、地理位置、相機等一律拒絕。

### 多網站搜尋
- 先搜尋我的最愛，再依序搜尋其他所有已啟用的網站。
- 可調整同時搜尋的網站數量（1–12，預設 6）。
- 可在搜尋畫面中選擇要搜尋的群組。
- 結果可**依網站**顯示，或**依標題合併**顯示。
- 搜尋會在本次工作階段中保留於記憶體；重複搜尋會立即顯示結果。列出最近 30 次搜尋（絕不寫入磁碟）。
- 搜尋可隨時停止。
- **篩選：** 年份範圍適用於 TMDB 相符結果，以及標題中含有年份的網站結果（沒有年份的結果仍會顯示）；類型（電影 / 影集）和類別用於篩選 TMDB 相符結果。
- **在哪裡看：** 點選一個 TMDB 相符結果，即可列出有這部電影的網站，並在搜尋進行時即時更新。完全相符（標題相同，年份 ±1）排在最前，其中我的最愛優先；接著是其他年份的作品（重拍版，標示為「其他年份」）和續集（標題以該電影標題開頭，標示為「相關」）。
- 任何結果都能從其選單加入稍後觀看或播放清單。

### 探索
- 媒體庫 → 探索：為你推薦（根據你的觀看內容提供的建議）、熱門趨勢、人氣、最新和高評分，可選電影或影集，並提供類別篩選。需要你自己的 TMDB 金鑰。
- 點選標題即可查看在哪裡看。

### 影集
- 能辨識影集單集頁面（S02E05、「season 2 episode 5」……），並將該影集列在媒體庫 → 影集中，顯示最後觀看的一集以及下一集的連結。

### 字幕
- `Ctrl+Shift+U` 或 💬：載入本機 `.srt` / `.vtt` 檔案，或使用你自己的 API 金鑰搜尋 [OpenSubtitles](https://www.opensubtitles.com/consumers)，並顯示在頁面影片上，即使影片位於 iframe 中。可以調整字幕時間偏移。

### 繼續觀看與紀錄
- 電影/影集單集頁面（而非網站首頁或搜尋頁）會連同標題和封面圖片（`og:image`）一起記錄。
- 找出頁面的主要影片（長度超過一分鐘，即使位於 iframe 內），並每 5 秒儲存一次進度。
- 重新開啟頁面且已儲存的進度超過 30 秒時，影片會跳到該位置，並顯示「從 … 繼續」提示。
- 可在設定中關閉紀錄，並可逐筆或全部清除。

### 觀看統計
- 媒體庫 → 統計：本週和總計觀看時間、已看完的影片、連續天數、最近 7 天的長條圖以及最常觀看的網站。
- 僅在影片播放且觀看紀錄開啟時統計；只儲存在這台電腦（`stats.json`，包含在備份中），並可清除。

### 命令面板
- `Ctrl+P` 會開啟一個可搜尋所有內容的搜尋框：命令、網站（我的最愛優先）、播放清單、稍後觀看、最近的觀看紀錄和設定檔。
- 支援模糊比對（「vmt」可找到 Vumeto），忽略重音符號；第一行一律提供「在所有網站搜尋 …」。
- `↑` `↓` 移動，`Enter` 執行，`Esc` 關閉。

### 媒體庫與播放清單
- **繼續觀看：** 尚未看完的項目。
- **稍後觀看：** 已儲存的項目。
- **觀看紀錄：** 造訪過的每個內容頁面。
- **播放清單：** 可收錄任何網站的項目；可建立、重新命名、刪除，並以拖放方式重新排序。從播放清單播放時，可用快速鍵跳到上一個/下一個項目。

### 網站
- **480+ 個網站**，分為電影與影集、動畫、卡通、亞洲劇、電視直播、運動直播、運動重播、經典、電影典藏、獨立製作、一起看等群組。
- 可在設定中停用群組或個別網站。
- **啟動時開啟：** 第一個最愛、上次的網站、上次的頁面，或清單中的第一個網站。
- **清單自動更新：** 已安裝的應用程式每 6 小時從 GitHub 下載 `src/data/sites.js`（只當作資料讀取，從不執行，並逐筆檢查），並在下次啟動時使用新清單；不需要新版本。
- **每週檢查：** 一個 GitHub Actions 工作流程每週一將清單與 [fmhy.net/video](https://fmhy.net/video) 比對，探測每個網站，並開啟一個 pull request：新增網站、遷移已變更的網域、移除失效的網站。

### 網站健康檢查
- 可從設定中手動執行，或每天自動執行一次（啟動後 1 分鐘）。
- 在獨立的工作階段中以 12 個平行請求檢查每個網站：**正常**、**停止運作**或**已遷移**（重新導向至外部網域）。
- 位於 Cloudflare 驗證之後的網站視為正常運作。
- 已遷移的網站可一鍵切換至新網域。

### 播放器
- **子母畫面：** 對頁面主要影片使用原生子母畫面；網站拒絕時改用迷你播放器。
- **迷你播放器：** 視窗縮小到螢幕角落並保持置頂；再按一次即可還原。
- **鍵盤控制：** 主影片的跳轉、音量、速度和播放/暫停（請參閱[影片播放器](#影片播放器)）。
- **跳過片頭：** 自動點選網站本身的「跳過片頭」（前情提要、片尾）按鈕；`Ctrl+.` 可手動快轉 85 秒。可在設定中關閉。
- **自動播放下一集：** 結束前 15 秒，會在頁面及其播放器框架中尋找「下一集」連結；10 秒倒數後前往，倒數可以取消或略過（「立即播放」）。可在設定中關閉。
- **睡眠定時：** 15、30、45、60、90 或 120 分鐘，或「本影片結束時」；「+10 分鐘」可延長。結束前一分鐘會跳出通知。結束時影片會暫停並離開全螢幕，或結束應用程式（依設定而定）。在定時等待影片結束期間以及觸發後 5 分鐘內，自動播放下一集會暫停。

### 設定檔
- 每個設定檔都有自己的我的最愛、媒體庫、紀錄、設定和**獨立的瀏覽器工作階段**（cookies、網站登入狀態）。
- 在設定中建立、重新命名和刪除設定檔；切換設定檔會重新啟動應用程式。
- 有多個設定檔時，使用中設定檔的名稱會顯示在視窗標題中。

### 家長鎖
- 設定 → 家長鎖：為目前的設定檔設定 4–8 位數的 PIN。只會儲存加鹽的 scrypt 雜湊值。
- 鎖定期間：開啟設定（因此也包括刪除設定檔和還原備份）需要輸入 PIN，所選網站群組在所有地方（清單、選單、搜尋、命令面板）都會隱藏，DevTools 會停用。
- 選用：開啟此設定檔時要求輸入 PIN（適用於家長的設定檔）。
- 連續輸錯 5 次後，PIN 輸入視窗會等待 30 秒。解鎖後可用「立即鎖定」再次鎖定。

### 主題
- 設定 → 主題：跟隨系統、深色或淺色。會立即套用到所有視窗；「跟隨系統」會即時跟隨作業系統設定。

### TMDB
- 在設定中輸入你自己的 [TMDB](https://www.themoviedb.org/settings/api) API 金鑰（v3 金鑰或 v4 讀取權杖），即可在每次搜尋時看到最多 12 部電影/影集的海報、年份、評分、類別和簡介。留空即可關閉 TMDB。
- TMDB 相符結果可啟用類別篩選和「在哪裡看」檢視；類別名稱會以應用程式的語言顯示。

### 語言
阿拉伯文、捷克文、德文、希臘文、英文、西班牙文、波斯文、法文、印地文、匈牙利文、印尼文、義大利文、日文、韓文、荷蘭文、波蘭文、葡萄牙文、羅馬尼亞文、俄文、瑞典文、泰文、土耳其文、烏克蘭文、越南文、簡體中文和繁體中文。切換語言無需重新啟動。

---

## 安裝

從[最新 release](https://github.com/tanaydin/AllStreams/releases/latest) 下載適合你系統的套件：

| 平台 | 套件 |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` 或 `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe`（安裝程式；也有 arm64 版）或 `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg`（Apple 晶片）或 `-mac-x64.dmg`（Intel） |

macOS 使用 Homebrew：

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Linux AppImage：

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

macOS 版應用程式尚未經過公證（notarization）：如果 macOS 顯示應用程式已損毀，請執行一次 `xattr -dr com.apple.quarantine /Applications/AllStreams.app`。

---

## 更新

- 應用程式會在啟動時及每天一次向 GitHub 查詢最新 release（可在設定 → 更新中關閉；該處、關於視窗和選單中的「檢查更新」會立即檢查）。提示視窗會顯示版本說明，並提供 下載 / 稍後 / 略過此版本。
- **Windows 安裝版和 Linux AppImage** 會在背景下載更新，並於重新啟動時安裝。
- **macOS、`.deb` 和可攜式 `.exe`** 會開啟 release 頁面；使用 Homebrew 時請執行 `brew upgrade --cask allstreams`。
- **網站清單**在所有平台上都不需新版本即可更新（請參閱[網站](#網站)）。

---

## 開發與建置

需求：Node.js 20+ 和 npm。

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

輸出位於 `dist/`；應用程式圖示為 `build/icon.png`。

### 測試

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

在沒有顯示器的 Linux 上，請使用 `xvfb-run -a npm run test:e2e` 執行端對端測試。

GitHub Actions（`.github/workflows/build.yml`）會執行兩套測試，接著建置 Linux、Windows 和 macOS 套件。當 `package.json` 中的版本還沒有 `v<version>` 標籤時，推送到 `main` 就會發布 release（要發布請提升版本號）；推送 `v*` 標籤也會發布。版本說明取自「Release x.y.z」提交訊息以及自上一個標籤以來的提交（`scripts/release-notes.sh`），之後會更新 Homebrew tap。

`.github/workflows/sites.yml` 執行每週的網站清單檢查（`node scripts/site-report.js`；加上 `--apply` 可在本機修改清單）。設定好 Apple 的 secret 後，macOS 簽署與公證即會啟用：請參閱 [macos-signing.md](macos-signing.md)。

### 環境變數

| 變數 | 說明 |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID（選用） |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API secret（選用） |
| `ALLSTREAMS_USER_DATA` | 使用其他資料夾（供測試使用） |

若兩者皆為空，統計功能會完全關閉，且永遠不會詢問使用者。也可以存放在 git 會忽略的 `src/data/analytics.local.json` 中（`{ "measurementId": "…", "apiSecret": "…" }`）；在 CI 中則來自 `ALLSTREAMS_GA_ID` 和 `ALLSTREAMS_GA_SECRET` 這兩個 secret。

---

## 資料夾、同步與備份

所有資料都存放在使用者資料夾中（開發版與封裝版共用）：

| 平台 | 位置 |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

各設定檔的檔案：`settings.json`、`favorites.json`、`library.json`、`history.json`、`stats.json`、`series.json`。
全域檔案：`profiles.json`（設定檔及其家長鎖 PIN 雜湊值）、`site-list.json`（從 GitHub 下載的網站清單）、`site-health.json`、`site-overrides.json`（已遷移網站的網域）、`search-templates.json`（搜尋範本快取）、`sync.json`（這台電腦的同步資料夾）、`analytics-id.json`。
預設設定檔直接使用該資料夾；其他設定檔位於 `profiles/<id>/`。

**同步：** 設定 → 資料與同步 → 選擇資料夾…：在每台電腦上選擇一個由 Dropbox、iCloud Drive、OneDrive、Syncthing 或類似工具保持同步的資料夾。使用中設定檔的我的最愛、媒體庫、觀看紀錄、影集、統計和設定在有變更時會以 `AllStreams-sync.json`（其他設定檔：`AllStreams-sync-<name>.json`）寫入其中。當一台電腦發現另一台電腦寫入的較新資料時，會詢問要載入它（應用程式將重新啟動）還是保留自己的資料。上次的網站和頁面依電腦分別保存。

**備份：** 設定 → 資料與同步 → 備份 → 匯出… / 匯入…。使用中設定檔的設定、我的最愛、媒體庫、紀錄和統計會寫入 `allstreams-backup-YYYY-MM-DD.json`。匯入時會要求確認並重新啟動應用程式。

---

## 隱私權

- 匿名使用統計使用 **Google Analytics 4**。此功能為**選用**：預設為開啟，可隨時在設定中關閉。未設定 GA4 憑證的建置版本絕不傳送任何資料。
- 傳送的內容：事件名稱與粗略數值（網站名稱、版本、語言、平台），附帶一個隨機用戶端 ID（UUID）。實際播放滿兩分鐘後，影片會以標題為 **「影片標題 (年份)」** 的網頁瀏覽傳送一次（年份取自頁面，或在設定金鑰時取自 TMDB），每次使用新的隨機 ID，並以固定網址取代真實網址，因此標題可以被計數，但永遠無法與你或彼此連結。
- **錯誤報告**依循同一項同意：未攔截的錯誤和當機的處理程序會以 `app_error` 事件傳送，內容包含錯誤類型、已移除檔案路徑、網址、電子郵件地址和各種 ID 的錯誤第一行、錯誤在應用程式程式碼中發生的位置、版本和平台。同一個錯誤每次執行只會傳送一次，每次執行最多 10 筆。
- 統計請求使用獨立的工作階段，與保護網站的廣告封鎖器分開。
- 網址與搜尋文字**絕不**傳送。搜尋紀錄絕不寫入磁碟；觀看紀錄和統計只保留在這台電腦，並可在設定中關閉。

---

## 專案結構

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
│   ├── error-report.js   Anonymous error reports (with the statistics consent)
│   ├── features/         IPC: search, library, history, player, palette, discover, subtitles, sleep timer, next episode,
│   │                     intro skip, lock, profiles, backup, sync, updates, site list, health…
│   └── services/         Search engine, TMDB, site health and probe, site list, sync file, update check, video detection,
│                         next episode, sleep timer, subtitles, film titles, data stores
├── preload/index.js      Safe API bridge for the UI pages
├── renderer/             UI pages: toolbar, search, library, palette, settings, subtitles, PIN, about
│   ├── styles/           Stylesheets by area (styles.css imports them in cascade order)
│   └── scripts/          One script per page, plus shared.js (helpers also used by main and tests)
├── data/sites.js         Site list
├── data/analytics.js     GA4 configuration (credentials: env or analytics.local.json)
└── locales/*.json        26 language files
test/                     Unit tests (*.test.js) and the end-to-end test (e2e/smoke.js)
scripts/                  Weekly site list check (site-report.js, fmhy.js) and release notes
packaging/homebrew/       Homebrew cask template
docs/                     READMEs in 26 languages, screenshots, macOS signing guide
```

---

## 新增網站

在 `src/data/sites.js` 中加入一行：

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`：群組 ID；其顯示名稱為語言檔中的 `group_<id>` 鍵。
- `domains`：網站本身及其鏡像網域；只允許導覽至這些網域。

推送到 `main` 後，已安裝的應用程式會在六小時內取得新網站，不需要發布 release。

---

## 新增語言

1. 將 `src/locales/en.json` 複製為 `src/locales/<code>.json`。
2. 翻譯各個值（鍵保持不變）。
3. 重新啟動應用程式；該語言會自動出現在設定中。

---

## 授權

MIT，請參閱 [LICENSE](../LICENSE)。

> AllStreams 只是一個瀏覽器；它不託管也不散布任何內容。所列的第三方網站須對其內容及其合法性負責。使用者有責任遵守所在國家的法律。
