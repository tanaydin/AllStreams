# AllStreams

**수백 개의 영화, 시리즈, 애니메이션, 라이브 스트리밍 사이트를 하나의 창에 모으고 팝업, 리디렉션, 광고를 차단하는 데스크톱 브라우저입니다.**

Electron 기반이며 Linux, Windows, macOS에서 실행됩니다. 사이트 목록은 [fmhy.net/video](https://fmhy.net/video)에서 수집했습니다.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![메인 화면](screenshots/where-to-watch.png)

---

## 목차

- [주요 기능](#주요-기능)
- [스크린샷](#스크린샷)
- [키보드 단축키](#키보드-단축키)
- [기능 상세](#기능-상세)
- [설치](#설치)
- [업데이트](#업데이트)
- [개발 및 빌드](#개발-및-빌드)
- [데이터 폴더, 동기화 및 백업](#데이터-폴더-동기화-및-백업)
- [개인정보 보호](#개인정보-보호)
- [프로젝트 구조](#프로젝트-구조)
- [사이트 추가](#사이트-추가)
- [언어 추가](#언어-추가)
- [라이선스](#라이선스)

---

## 주요 기능

| | |
|---|---|
| 🛡️ **팝업 및 광고 차단** | 새 창/팝업, 외부 사이트로의 리디렉션, 광고/추적기 요청을 차단합니다. |
| 🎞️ **탐색** | TMDB의 트렌드, 인기, 신작, 높은 평점 영화와 시리즈, 그리고 시청한 작품을 바탕으로 한 추천. |
| 🔎 **모든 사이트 검색** | 영화나 시리즈를 수백 개의 사이트에서 한 번에 검색합니다. 결과는 사이트별로 표시하거나 제목별로 묶어 볼 수 있으며, 연도·유형·장르 필터를 제공합니다. |
| 📍 **어디서 볼 수 있나** | TMDB 검색 결과를 선택하면 그 영화가 어느 사이트에 있는지 실시간으로 확인할 수 있습니다(다른 버전과 속편 포함). |
| ⌨️ **명령 팔레트** | `Ctrl+P`로 사이트, 저장한 영화, 재생목록, 기록 항목, 프로필, 명령을 몇 글자만 입력해 찾을 수 있습니다. |
| ⏯️ **이어서 보기** | 시청한 모든 영화/에피소드가 기록되고, 동영상 위치가 5초마다 저장되어 페이지를 다시 열면 복원됩니다. |
| 📚 **라이브러리** | 나중에 보기 목록, 여러 사이트의 항목을 담은 재생목록, 팔로우 중인 시리즈, 시청 기록, 시청 통계. |
| 💬 **자막** | 로컬 자막 파일을 불러오거나 OpenSubtitles에서 검색(자신의 키 사용)하여 어떤 사이트의 동영상 위에도 표시합니다. |
| ⏩ **인트로 건너뛰기** | 사이트 자체의 "인트로 건너뛰기" 버튼을 대신 누릅니다. `Ctrl+.`로 직접 85초 건너뜁니다. |
| ⏭️ **다음 에피소드 자동 재생** | 에피소드가 끝날 무렵 10초 카운트다운 후 다음 에피소드가 시작됩니다. |
| 🌙 **취침 타이머** | 15~120분 후 또는 현재 동영상이 끝나면 동영상을 일시 정지(또는 앱 종료)합니다. |
| ⭐ **즐겨찾기** | 즐겨찾는 사이트를 키 하나로 엽니다: `Ctrl+1…9`. |
| 🖼️ **PIP 모드 및 미니 플레이어** | 동영상을 PiP 창으로 띄우거나, 앱을 항상 위에 표시되는 작은 창으로 줄입니다. |
| 👥 **프로필** | 사람마다 즐겨찾기, 라이브러리, 기록, 설정, 사이트 로그인(쿠키)을 따로 관리합니다. |
| 🔒 **자녀 보호 잠금** | 프로필별 PIN으로 설정을 보호하고 선택한 사이트 그룹을 숨깁니다. |
| 🎨 **테마** | 어둡게, 밝게 또는 시스템 설정 따르기. |
| 🩺 **사이트 상태 확인** | 다운되었거나 새 도메인으로 이전한 사이트를 감지하고, 이전한 사이트를 클릭 한 번으로 업데이트합니다. |
| 🎬 **TMDB 연동** | 자신의 TMDB 키를 사용하면 검색 시 포스터, 연도, 평점, 줄거리를 표시합니다. |
| 🌍 **26개 언어** | 26개 인터페이스 언어를 지원하며, 시스템 언어를 자동으로 감지합니다. |
| ☁️ **동기화** | Dropbox, iCloud Drive, OneDrive 또는 Syncthing으로 동기화되는 폴더를 통해 즐겨찾기, 라이브러리, 기록, 설정을 여러 컴퓨터에서 똑같이 유지합니다. |
| 💾 **백업** | 프로필 데이터를 하나의 JSON 파일로 내보내기 / 복원합니다. |
| 🔄 **업데이트** | 앱이 GitHub에서 새 버전을 확인하고 변경 사항을 보여 줍니다. Windows 설치 버전과 Linux AppImage는 스스로 업데이트됩니다. 사이트 목록은 새 버전 없이도 업데이트됩니다. |

---

## 스크린샷

### 메인 화면
검색에서 연 영화 페이지: 팝업, 리디렉션, 광고가 차단됩니다. 도구 모음에는 검색창, 사이트 선택기, 라이브러리, 저장, PIP 모드, 미니 플레이어, 자막, 취침 타이머, 즐겨찾기가 있습니다.

![메인 화면](screenshots/main.png)

### 다중 사이트 검색
검색은 즐겨찾는 사이트부터 시작해 활성화된 모든 사이트로 확장됩니다. 그룹 필터, 최근 검색어, 연도 / 유형 / 장르 필터, "사이트별 / 제목별" 보기, "어디서 볼 수 있나" 보기를 제공합니다.

![검색](screenshots/search.png)

### 어디서 볼 수 있나
TMDB 결과를 클릭하면 검색이 진행되는 동안 어느 사이트에 있는지 각 사이트의 응답 시간과 함께 실시간으로 표시됩니다. 다른 연도의 작품과 속편에는 태그가 붙습니다. 연도, 유형, 장르 필터는 결과 위에 있습니다.

![어디서 볼 수 있나](screenshots/where-to-watch.png)

### 명령 팔레트
`Ctrl+P`: 몇 글자만 입력하면 사이트, 저장한 영화, 재생목록, 기록 항목, 프로필 또는 명령으로 바로 이동합니다.

![명령 팔레트](screenshots/palette.png)

### 라이브러리
이어서 보기(재개 위치 포함), 나중에 보기, 기록, 시리즈, 탐색, 통계 및 재생목록.

![라이브러리](screenshots/library.png)

### 시청 통계(밝은 테마)
이번 주 및 전체 시청 시간, 끝까지 본 동영상 수, 연속 일수, 최근 7일, 가장 많이 본 사이트.

![통계](screenshots/statistics.png)

### 설정
측면 탐색이 있는 카드로 구성됩니다: 일반(프로필, 언어, 테마, 시작), 재생, 검색 및 서비스(동시 검색 수, TMDB 및 OpenSubtitles 키), 사이트(그룹, 개별 사이트, 상태 확인), 개인정보 및 보안(기록, 통계, 자녀 보호 잠금), 데이터 및 동기화(동기화 폴더, 백업), 업데이트.

![설정](screenshots/settings.png)

### 자녀 보호 잠금
프로필별 PIN. 잠겨 있는 동안 선택한 그룹이 숨겨지고, 설정을 열 때 PIN을 묻습니다.

![자녀 보호 잠금](screenshots/parental-lock.png)

---

## 키보드 단축키

애플리케이션 메뉴는 숨겨져 있지만 모든 단축키가 작동합니다. macOS에서는 `Ctrl` 대신 `Cmd`를 사용하세요.

### 탐색

| 단축키 | 동작 |
|---|---|
| `Alt + ←` | 뒤로 |
| `Alt + →` | 앞으로 |
| `F5` | 새로고침 |
| `Ctrl + PageUp` | 이전 사이트 |
| `Ctrl + PageDown` | 다음 사이트 |
| `F11` | 전체 화면 |
| `F12` | 개발자 도구(DevTools, 자녀 보호 잠금 중에는 숨겨짐) |

### 즐겨찾기

| 단축키 | 동작 |
|---|---|
| `Ctrl + D` | 현재 사이트를 즐겨찾기에 추가 / 제거 |
| `Ctrl + 1` … `Ctrl + 9` | 즐겨찾기 사이트 1–9 열기 |

### 검색, 라이브러리 및 플레이어

| 단축키 | 동작 |
|---|---|
| `Ctrl + P` | 명령 팔레트 |
| `Ctrl + K` | 검색창에 포커스 |
| `Ctrl + L` | 라이브러리 패널 열기/닫기 |
| `Ctrl + S` | 현재 페이지 저장(나중에 보기 / 재생목록에 추가) |
| `Ctrl + Shift + ←` | 재생목록 이전 항목 |
| `Ctrl + Shift + →` | 재생목록 다음 항목 |
| `Ctrl + Shift + P` | PIP 모드 |
| `Ctrl + Shift + M` | 미니 플레이어 |
| `Ctrl + Shift + S` | 취침 타이머 |
| `Ctrl + Shift + U` | 자막 |

### 동영상 플레이어

사이트에 포커스가 있을 때 페이지의 메인 동영상(iframe 안에 있어도)에 적용됩니다:

| 단축키 | 동작 |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10초 앞으로 / 뒤로 이동 |
| `Ctrl + ↑` / `Ctrl + ↓` | 볼륨 높이기 / 낮추기 |
| `Ctrl + ]` / `Ctrl + [` | 빠르게 / 느리게(0.25× 단위) |
| `Ctrl + \` | 기본 속도 |
| `Ctrl + Space` | 재생 / 일시 정지 |
| `Ctrl + .` | 85초 건너뛰기(인트로) |

### 창

| 단축키 | 동작 |
|---|---|
| `Ctrl + ,` | 설정 |
| `F1` | 정보 |
| `Esc` | 열린 패널 / 대화상자 / 팔레트 닫기, 검색창 또는 "어디서 볼 수 있나" 보기 벗어나기 |
| `Enter` | 확인(재생목록 이름 변경 중) |

### 도구 모음 버튼

| 버튼 | 동작 |
|---|---|
| `←` `→` `⟳` `⌂` | 뒤로, 앞으로, 새로고침, 사이트 홈페이지 |
| 🔍 검색창 | 모든 사이트 검색(드롭다운 화살표로 최근 검색어 표시) |
| `‹` 사이트 선택기 `›` | 이전 사이트 / 사이트 목록 / 다음 사이트 |
| 📚 | 라이브러리 |
| 🔖 | 이 페이지 저장 |
| ⧉ | PIP 모드 |
| ▣ | 미니 플레이어 |
| 💬 | 자막 |
| 🌙 | 취침 타이머(작동 중에는 남은 시간(분)을 표시) |
| ☆ / ★ | 즐겨찾기 추가 / 제거 |
| ⚙ | 설정 |

---

## 기능 상세

### 보안 및 광고 차단
- **팝업 차단:** 사이트의 창 열기 요청을 거부하며, 앱에 속하지 않은 창은 나타나는 즉시 제거됩니다.
- **리디렉션 보호:** 메인 프레임은 해당 사이트의 자체 도메인(및 등록된 미러)으로만 이동할 수 있으며, 광고 리디렉션은 차단됩니다.
- **팝업 방지 스크립트:** 모든 페이지와 iframe에 삽입되어 `window.open`, `alert`, `confirm`, `prompt`를 비활성화하고 `target="_blank"` 링크를 현재 위치에서 엽니다.
- **광고 및 추적기 차단기:** [Ghostery adblocker](https://github.com/ghostery/adblocker)(EasyList 등) 기반이며, 설정에서 끌 수 있습니다.
- **권한:** 전체 화면과 포인터 잠금만 허용되며, 알림, 위치 정보, 카메라 등은 거부됩니다.

### 다중 사이트 검색
- 즐겨찾기를 먼저 검색한 다음, 활성화된 나머지 사이트를 순서대로 검색합니다.
- 동시에 검색하는 사이트 수를 조정할 수 있습니다(1–12, 기본값 6).
- 검색 화면에서 검색할 그룹을 선택할 수 있습니다.
- 결과는 **사이트별**로 표시하거나 **제목별로 묶어** 표시할 수 있습니다.
- 검색 결과는 세션 동안 메모리에 보관되어, 같은 검색을 반복하면 결과가 즉시 표시됩니다. 최근 30개의 검색어가 표시됩니다(디스크에는 저장되지 않음).
- 검색은 언제든지 중지할 수 있습니다.
- **필터:** 연도 범위는 TMDB 결과와 제목에 연도가 있는 사이트 결과에 적용됩니다(연도가 없는 결과는 계속 표시됩니다). 유형(영화 / 시리즈)과 장르는 TMDB 결과를 필터링합니다.
- **어디서 볼 수 있나:** TMDB 결과를 클릭하면 그 영화가 있는 사이트 목록이 표시되며, 검색이 진행되는 동안 실시간으로 업데이트됩니다. 정확히 일치하는 항목(같은 제목, 연도 ±1)이 먼저, 그중 즐겨찾기가 앞에 표시되고, 이어서 다른 연도의 작품(리메이크, "다른 연도" 태그)과 속편(제목이 영화 제목으로 시작, "관련" 태그)이 표시됩니다.
- 각 결과는 메뉴에서 나중에 보기 또는 재생목록에 추가할 수 있습니다.

### 탐색
- 라이브러리 → 탐색: 추천(시청한 작품 기반), 트렌드, 인기, 신작, 높은 평점을 영화 또는 시리즈별로, 장르 필터와 함께 제공합니다. 자신의 TMDB 키가 필요합니다.
- 제목을 클릭하면 어디서 볼 수 있는지 확인할 수 있습니다.

### 시리즈
- 에피소드 페이지(S02E05, "season 2 episode 5" 등)를 인식하여, 해당 시리즈를 라이브러리 → 시리즈에 마지막으로 본 에피소드와 다음 에피소드 링크와 함께 표시합니다.

### 자막
- `Ctrl+Shift+U` 또는 💬: 로컬 `.srt` / `.vtt` 파일을 불러오거나 자신의 API 키로 [OpenSubtitles](https://www.opensubtitles.com/consumers)를 검색해, 페이지 동영상 위에(iframe 안이라도) 표시합니다. 싱크를 조정할 수 있습니다.

### 이어서 보기 및 기록
- 영화/에피소드 페이지(사이트의 홈이나 검색 페이지 제외)는 제목과 표지 이미지(`og:image`)와 함께 기록됩니다.
- 페이지의 메인 동영상(1분 이상, iframe 안에 있어도 포함)을 찾아 5초마다 위치를 저장합니다.
- 페이지를 다시 열었을 때 저장된 위치가 30초를 넘으면 해당 위치로 이동하고 "…부터 이어서 재생" 알림이 표시됩니다.
- 기록은 설정에서 끌 수 있으며, 항목별 또는 전체 삭제가 가능합니다.

### 시청 통계
- 라이브러리 → 통계: 이번 주 및 전체 시청 시간, 끝까지 본 동영상 수, 연속 일수, 최근 7일 막대 그래프, 가장 많이 본 사이트.
- 동영상이 재생 중이고 기록이 켜져 있을 때만 집계됩니다. 이 컴퓨터에만 저장되며(`stats.json`, 백업에 포함) 삭제할 수 있습니다.

### 명령 팔레트
- `Ctrl+P`를 누르면 명령, 사이트(즐겨찾기 우선), 재생목록, 나중에 보기, 최근 기록, 프로필 등 모든 것을 검색하는 창이 열립니다.
- 퍼지 매칭("vmt"로 Vumeto 검색)을 지원하며 악센트는 무시됩니다. 첫 줄에는 항상 "모든 사이트에서 … 검색"이 표시됩니다.
- `↑` `↓`로 이동, `Enter`로 실행, `Esc`로 닫기.

### 라이브러리 및 재생목록
- **이어서 보기:** 끝까지 보지 않은 항목.
- **나중에 보기:** 저장한 항목.
- **기록:** 방문한 모든 콘텐츠 페이지.
- **재생목록:** 모든 사이트의 항목을 담을 수 있으며, 생성, 이름 변경, 삭제, 드래그 앤 드롭으로 순서 변경이 가능합니다. 재생목록에서 재생 중일 때 단축키로 이전/다음 항목으로 이동할 수 있습니다.

### 사이트
- 영화 및 시리즈, 애니메이션, 만화, 아시아 드라마, 라이브 TV, 라이브 스포츠, 스포츠 다시보기, 고전, 영화 아카이브, 인디, 같이 보기 등으로 분류된 **480개 이상의 사이트**.
- 설정에서 그룹 또는 개별 사이트를 비활성화할 수 있습니다.
- **시작 시 열기:** 첫 번째 즐겨찾기, 마지막 사이트, 마지막 페이지 또는 목록의 첫 번째 사이트.
- **목록 자동 업데이트:** 설치된 앱은 6시간마다 GitHub에서 `src/data/sites.js`를 내려받아(데이터로만 읽고 실행하지 않으며, 항목별로 검사) 다음 실행부터 새 목록을 사용합니다. 새 버전이 필요 없습니다.
- **주간 점검:** GitHub Actions 워크플로가 매주 월요일 목록을 [fmhy.net/video](https://fmhy.net/video)와 비교하고, 모든 사이트를 확인한 뒤 새 사이트 추가, 바뀐 도메인 이전, 사라진 사이트 제거를 담은 풀 리퀘스트를 엽니다.

### 사이트 상태 확인
- 설정에서 수동으로 실행하거나, 하루에 한 번 자동으로 실행됩니다(시작 1분 후).
- 별도의 세션에서 12개의 병렬 요청으로 모든 사이트를 확인합니다: **정상**, **다운** 또는 **이전됨**(외부 도메인으로 리디렉션).
- Cloudflare 확인 페이지 뒤에 있는 사이트는 정상으로 간주합니다.
- 이전된 사이트는 클릭 한 번으로 새 도메인으로 전환됩니다.

### 플레이어
- **PIP 모드:** 페이지 메인 동영상에 기본 PiP를 사용하며, 사이트가 거부하면 미니 플레이어로 대체됩니다.
- **미니 플레이어:** 창이 화면 모서리로 축소되어 항상 위에 표시되며, 다시 누르면 원래대로 돌아갑니다.
- **키보드 조작:** 메인 동영상의 탐색, 볼륨, 속도, 재생/일시 정지([동영상 플레이어](#동영상-플레이어) 참조).
- **인트로 건너뛰기:** 사이트 자체의 "인트로 건너뛰기"(요약, 크레딧) 버튼을 자동으로 누릅니다. `Ctrl+.`로 직접 85초 건너뜁니다. 설정에서 끌 수 있습니다.
- **다음 에피소드 자동 재생:** 끝나기 15초 전에 페이지와 플레이어 프레임에서 "다음 에피소드" 링크를 찾습니다. 10초 카운트다운 후 이동하며, 카운트다운은 취소하거나 건너뛸 수 있습니다("지금 재생"). 설정에서 끌 수 있습니다.
- **취침 타이머:** 15, 30, 45, 60, 90, 120분 또는 "이 동영상이 끝나면". "+10분"으로 연장할 수 있습니다. 1분 전에 알림이 표시됩니다. 타이머가 끝나면 동영상이 일시 정지되고 전체 화면이 해제되거나, 앱이 종료됩니다(설정). 타이머가 동영상 종료를 기다리는 동안과 작동 후 5분 동안은 다음 에피소드 자동 재생이 보류됩니다.

### 프로필
- 각 프로필은 고유한 즐겨찾기, 라이브러리, 기록, 설정 및 **별도의 브라우저 세션**(쿠키, 사이트 로그인)을 가집니다.
- 설정에서 프로필을 생성, 이름 변경, 삭제할 수 있으며, 프로필을 전환하면 앱이 다시 시작됩니다.
- 프로필이 둘 이상이면 활성 프로필의 이름이 창 제목에 표시됩니다.

### 자녀 보호 잠금
- 설정 → 자녀 보호 잠금: 현재 프로필에 4~8자리 PIN을 설정합니다. 솔트가 적용된 scrypt 해시만 저장됩니다.
- 잠겨 있는 동안: 설정(따라서 프로필 삭제와 백업 복원도)을 열 때 PIN을 묻고, 선택한 사이트 그룹은 모든 곳(목록, 메뉴, 검색, 팔레트)에서 숨겨지며, DevTools가 꺼집니다.
- 선택 사항: 이 프로필을 열 때 PIN 묻기(부모 프로필용).
- PIN을 5회 잘못 입력하면 입력 창이 30초 동안 대기합니다. 잠금을 해제한 후 "지금 잠그기"로 다시 잠글 수 있습니다.

### 테마
- 설정 → 테마: 시스템, 어둡게 또는 밝게. 모든 창에 한 번에 적용되며, "시스템"은 OS 설정을 실시간으로 따릅니다.

### TMDB
- 설정에 자신의 [TMDB](https://www.themoviedb.org/settings/api) API 키(v3 키 또는 v4 읽기 토큰)를 입력하면 검색할 때마다 최대 12개 영화/시리즈의 포스터, 연도, 평점, 장르, 줄거리를 볼 수 있습니다. 비워 두면 TMDB가 꺼집니다.
- TMDB 결과가 있으면 장르 필터와 "어디서 볼 수 있나" 보기를 사용할 수 있으며, 장르 이름은 앱 언어로 표시됩니다.

### 언어
아랍어, 체코어, 독일어, 그리스어, 영어, 스페인어, 페르시아어, 프랑스어, 힌디어, 헝가리어, 인도네시아어, 이탈리아어, 일본어, 한국어, 네덜란드어, 폴란드어, 포르투갈어, 루마니아어, 러시아어, 스웨덴어, 태국어, 터키어, 우크라이나어, 베트남어, 중국어 간체 및 중국어 번체. 언어를 변경해도 다시 시작할 필요가 없습니다.

---

## 설치

[최신 릴리스](https://github.com/tanaydin/AllStreams/releases/latest)에서 사용하는 시스템용 패키지를 내려받으세요:

| 플랫폼 | 패키지 |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` 또는 `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe`(설치 프로그램, arm64도 제공) 또는 `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg`(Apple 실리콘) 또는 `-mac-x64.dmg`(Intel) |

Homebrew를 사용하는 macOS:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Linux AppImage:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

macOS 앱은 아직 공증(notarization)되지 않았습니다. macOS에서 앱이 손상되었다고 표시되면 `xattr -dr com.apple.quarantine /Applications/AllStreams.app`을 한 번 실행하세요.

---

## 업데이트

- 시작할 때와 하루에 한 번 앱이 GitHub에 최신 릴리스를 확인합니다(설정 → 업데이트에서 끌 수 있으며, 그곳과 정보 창, 메뉴의 "업데이트 확인"으로 즉시 확인할 수 있습니다). 알림에는 릴리스 노트가 표시되고 다운로드 / 나중에 / 이 버전 건너뛰기를 선택할 수 있습니다.
- **Windows 설치 버전과 Linux AppImage**는 백그라운드에서 업데이트를 내려받아 다시 시작할 때 설치합니다.
- **macOS, `.deb`, 포터블 `.exe`**는 릴리스 페이지를 엽니다. Homebrew를 사용한다면 `brew upgrade --cask allstreams`를 실행하세요.
- **사이트 목록**은 모든 플랫폼에서 새 버전 없이 업데이트됩니다([사이트](#사이트) 참조).

---

## 개발 및 빌드

요구 사항: Node.js 20+ 및 npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

출력은 `dist/`에 생성되며, 앱 아이콘은 `build/icon.png`입니다.

### 테스트

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

디스플레이가 없는 Linux에서는 `xvfb-run -a npm run test:e2e`로 엔드투엔드 테스트를 실행하세요.

GitHub Actions(`.github/workflows/build.yml`)는 두 테스트 모음을 실행한 후 Linux, Windows, macOS 패키지를 빌드합니다. `package.json`의 버전에 아직 `v<version>` 태그가 없으면 `main`에 푸시할 때 릴리스가 게시되며(릴리스하려면 버전을 올리세요), `v*` 태그를 푸시해도 게시됩니다. 릴리스 노트는 "Release x.y.z" 커밋 메시지와 이전 태그 이후의 커밋으로 만들어지며(`scripts/release-notes.sh`), 그다음 Homebrew tap이 업데이트됩니다.

`.github/workflows/sites.yml`은 주간 사이트 목록 점검을 실행합니다(`node scripts/site-report.js`, 로컬에서 목록을 수정하려면 `--apply` 추가). macOS 서명과 공증은 Apple 시크릿을 설정하면 시작됩니다: [macos-signing.md](macos-signing.md) 참조.

### 환경 변수

| 변수 | 설명 |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 측정 ID(선택 사항) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API 비밀 키(선택 사항) |
| `ALLSTREAMS_USER_DATA` | 다른 데이터 폴더 사용(테스트에서 사용) |

둘 다 비어 있으면 분석 기능이 완전히 꺼지며 사용자에게 묻지 않습니다. git이 무시하는 `src/data/analytics.local.json`(`{ "measurementId": "…", "apiSecret": "…" }`)에 보관할 수도 있으며, CI에서는 `ALLSTREAMS_GA_ID` 및 `ALLSTREAMS_GA_SECRET` 시크릿에서 가져옵니다.

---

## 데이터 폴더, 동기화 및 백업

모든 데이터는 사용자 데이터 폴더에 저장됩니다(개발 빌드와 패키지 빌드가 공유):

| 플랫폼 | 위치 |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

프로필별 파일: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`.
전역 파일: `profiles.json`(프로필 및 자녀 보호 잠금 PIN 해시), `site-list.json`(GitHub에서 내려받은 사이트 목록), `site-health.json`, `site-overrides.json`(이전한 사이트 도메인), `search-templates.json`(검색 템플릿 캐시), `sync.json`(이 컴퓨터의 동기화 폴더), `analytics-id.json`.
기본 프로필은 폴더 자체를 사용하고, 다른 프로필은 `profiles/<id>/`에 저장됩니다.

**동기화:** 설정 → 데이터 및 동기화 → 폴더 선택…: 각 컴퓨터에서 Dropbox, iCloud Drive, OneDrive, Syncthing 등이 동기화하는 폴더를 고릅니다. 활성 프로필의 즐겨찾기, 라이브러리, 기록, 시리즈, 통계, 설정이 변경될 때마다 그곳에 `AllStreams-sync.json`(다른 프로필: `AllStreams-sync-<name>.json`)으로 저장됩니다. 다른 컴퓨터가 저장한 더 새로운 데이터를 발견하면 그것을 불러올지(앱이 다시 시작됨) 자신의 데이터를 유지할지 묻습니다. 마지막 사이트와 페이지는 컴퓨터별로 유지됩니다.

**백업:** 설정 → 데이터 및 동기화 → 백업 → 내보내기… / 가져오기…. 활성 프로필의 설정, 즐겨찾기, 라이브러리, 기록, 통계가 `allstreams-backup-YYYY-MM-DD.json`에 저장됩니다. 가져오기는 확인을 요청한 뒤 앱을 다시 시작합니다.

---

## 개인정보 보호

- 익명 사용 통계에는 **Google Analytics 4**를 사용합니다. 이는 **선택 사항**입니다. 기본적으로 켜져 있으며 설정에서 언제든지 끌 수 있습니다. GA4 자격 증명 없이 빌드된 앱은 아무것도 전송하지 않습니다.
- 전송 항목: 이벤트 이름과 대략적인 값(사이트 이름, 버전, 언어, 플랫폼)을 무작위 클라이언트 ID(UUID)와 함께 전송합니다. 실제로 2분간 재생되면 영화가 **"영화 제목 (연도)"**라는 제목의 페이지 뷰로 한 번 전송됩니다(연도는 페이지에서, 또는 키를 설정한 경우 TMDB에서 가져옵니다). 매번 새로운 무작위 ID와 실제 주소 대신 고정된 주소를 사용하므로, 제목은 집계할 수 있지만 사용자나 다른 제목과 절대 연결될 수 없습니다.
- **오류 보고**도 같은 동의에 따릅니다: 처리되지 않은 오류와 충돌한 프로세스는 오류 유형, 파일 경로·주소·이메일 주소·ID를 제거한 첫 줄, 앱 코드에서 발생한 위치, 버전, 플랫폼과 함께 `app_error` 이벤트로 전송됩니다. 같은 오류는 실행당 한 번만, 실행당 최대 10개까지 전송됩니다.
- 분석 요청은 사이트를 보호하는 광고 차단기와는 별도의 자체 세션을 사용합니다.
- URL과 검색어는 **절대** 전송되지 않습니다. 검색 기록은 디스크에 저장되지 않으며, 시청 기록과 통계는 이 컴퓨터에만 남고 설정에서 끌 수 있습니다.

---

## 프로젝트 구조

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

## 사이트 추가

`src/data/sites.js`에 한 줄을 추가하세요:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: 그룹 ID이며, 표시 이름은 언어 파일의 `group_<id>` 키입니다.
- `domains`: 사이트 자체 도메인과 미러 도메인이며, 이 도메인으로만 이동이 허용됩니다.

`main`에 푸시되면 설치된 앱은 릴리스 없이 6시간 안에 새 사이트를 받아 옵니다.

---

## 언어 추가

1. `src/locales/en.json`을 `src/locales/<code>.json`으로 복사합니다.
2. 값을 번역합니다(키는 변경하지 마세요).
3. 앱을 다시 시작하면 해당 언어가 설정에 자동으로 표시됩니다.

---

## 라이선스

MIT, [LICENSE](../LICENSE) 참조.

> AllStreams는 브라우저일 뿐이며 어떠한 콘텐츠도 호스팅하거나 배포하지 않습니다. 콘텐츠와 그 적법성에 대한 책임은 목록에 있는 제3자 사이트에 있습니다. 사용자는 자국의 법률을 준수할 책임이 있습니다.
