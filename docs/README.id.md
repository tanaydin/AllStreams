# AllStreams

**Peramban desktop yang menghadirkan ratusan situs film, serial, anime, dan streaming langsung dalam satu jendela, serta memblokir popup, pengalihan, dan iklan.**

Dibangun di atas Electron; berjalan di Linux, Windows, dan macOS. Daftar situs dihimpun dari [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Layar utama](screenshots/main.png)

---

## Daftar isi

- [Sorotan](#sorotan)
- [Tangkapan layar](#tangkapan-layar)
- [Pintasan keyboard](#pintasan-keyboard)
- [Fitur secara rinci](#fitur-secara-rinci)
- [Instalasi](#instalasi)
- [Pengembangan dan build](#pengembangan-dan-build)
- [Folder data dan cadangan](#folder-data-dan-cadangan)
- [Privasi](#privasi)
- [Struktur proyek](#struktur-proyek)
- [Menambahkan situs](#menambahkan-situs)
- [Menambahkan bahasa](#menambahkan-bahasa)
- [Lisensi](#lisensi)

---

## Sorotan

| | |
|---|---|
| 🛡️ **Perlindungan popup dan iklan** | Jendela baru/popup, pengalihan ke situs asing, dan permintaan iklan/pelacak diblokir. |
| 🔎 **Cari di semua situs** | Mencari film atau serial di ratusan situs sekaligus; hasil ditampilkan per situs atau digabung per judul, dengan filter tahun, jenis, dan genre. |
| 📍 **Tonton di mana** | Pilih kecocokan TMDB dan lihat secara langsung situs mana yang memiliki film itu, termasuk versi lain dan sekuelnya. |
| ⌨️ **Palet perintah** | `Ctrl+P` menemukan situs, film tersimpan, daftar putar, entri riwayat, profil, atau perintah apa pun dengan mengetik beberapa huruf. |
| ⏯️ **Lanjutkan dari terakhir kali** | Setiap film/episode yang Anda tonton dicatat, posisi video disimpan setiap 5 detik dan dipulihkan saat halaman dibuka kembali. |
| 📚 **Pustaka** | Daftar Tonton nanti, daftar putar berisi item dari berbagai situs, riwayat tontonan, dan statistik tontonan. |
| ⏭️ **Putar episode berikutnya otomatis** | Menjelang akhir episode, episode berikutnya dimulai setelah hitungan mundur 10 detik. |
| 🌙 **Pengatur waktu tidur** | Jeda video (atau tutup aplikasi) setelah 15–120 menit atau saat video yang diputar selesai. |
| ⭐ **Favorit** | Buka situs favorit dengan satu tombol: `Ctrl+1…9`. |
| 🖼️ **Gambar dalam gambar dan pemutar mini** | Lepaskan video ke jendela PiP, atau perkecil aplikasi menjadi jendela kecil yang selalu di atas. |
| 👥 **Profil** | Favorit, pustaka, riwayat, pengaturan, dan login situs (cookie) terpisah untuk setiap orang. |
| 🔒 **Kunci orang tua** | PIN per profil melindungi pengaturan dan menyembunyikan grup situs yang dipilih. |
| 🎨 **Tema** | Gelap, terang, atau mengikuti sistem. |
| 🩺 **Pemeriksaan kesehatan situs** | Mendeteksi situs yang mati atau pindah ke domain baru; memperbarui situs yang pindah dengan satu klik. |
| 🎬 **Integrasi TMDB** | Dengan kunci TMDB Anda sendiri, pencarian menampilkan poster, tahun, rating, dan sinopsis. |
| 🌍 **26 bahasa** | 26 bahasa antarmuka; bahasa sistem terdeteksi secara otomatis. |
| 💾 **Cadangan** | Ekspor / pulihkan data profil sebagai satu file JSON. |

---

## Tangkapan layar

### Pencarian multi-situs
Pencarian dimulai dari situs favorit Anda lalu meluas ke setiap situs yang aktif. Dilengkapi filter grup, pencarian terbaru, filter tahun / jenis / genre, tampilan "Per situs / Per judul", dan tampilan "tonton di mana".

![Pencarian](screenshots/search.png)

### Tonton di mana
Klik kecocokan TMDB untuk melihat situs mana yang memilikinya, secara langsung selama pencarian berjalan. Tahun lain dan sekuel diberi tanda. Filter tahun, jenis, dan genre berada di atas hasil; lencana 🌙 di bilah alat menunjukkan pengatur waktu tidur yang sedang berjalan.

![Tonton di mana](screenshots/where-to-watch.png)

### Palet perintah
`Ctrl+P`: ketik beberapa huruf untuk melompat ke situs, film tersimpan, daftar putar, entri riwayat, profil, atau perintah.

![Palet perintah](screenshots/palette.png)

### Pustaka
Lanjutkan menonton, Tonton nanti, Riwayat, Statistik, dan daftar putar.

![Pustaka](screenshots/library.png)

### Statistik tontonan (tema terang)
Waktu tonton minggu ini dan total, video yang selesai, rentetan hari, 7 hari terakhir, dan situs yang paling banyak ditonton.

![Statistik](screenshots/statistics.png)

### Pengaturan
Profil, kunci orang tua, bahasa, tema, perilaku saat mulai, pencarian bersamaan, tindakan pengatur waktu tidur, putar episode berikutnya otomatis, riwayat, pemblokir iklan, grup situs, kunci TMDB, analitik, dan cadangan.

![Pengaturan](screenshots/settings.png)

### Kunci orang tua
PIN per profil; grup yang dipilih disembunyikan selama terkunci, dan pengaturan meminta PIN.

![Kunci orang tua](screenshots/parental-lock.png)

---

## Pintasan keyboard

Menu aplikasi disembunyikan, tetapi semua pintasannya berfungsi. Di macOS gunakan `Cmd` sebagai ganti `Ctrl`.

### Navigasi

| Pintasan | Tindakan |
|---|---|
| `Alt + ←` | Kembali |
| `Alt + →` | Maju |
| `F5` | Muat ulang |
| `Ctrl + PageUp` | Situs sebelumnya |
| `Ctrl + PageDown` | Situs berikutnya |
| `F11` | Layar penuh |
| `F12` | Alat pengembang (DevTools; disembunyikan saat kunci orang tua aktif) |

### Favorit

| Pintasan | Tindakan |
|---|---|
| `Ctrl + D` | Tambahkan / hapus situs saat ini dari favorit |
| `Ctrl + 1` … `Ctrl + 9` | Buka situs favorit 1–9 |

### Pencarian, pustaka, dan pemutar

| Pintasan | Tindakan |
|---|---|
| `Ctrl + P` | Palet perintah |
| `Ctrl + K` | Fokus ke kotak pencarian |
| `Ctrl + L` | Tampilkan / sembunyikan panel pustaka |
| `Ctrl + S` | Simpan halaman saat ini (tonton nanti / tambahkan ke daftar putar) |
| `Ctrl + Shift + ←` | Item daftar putar sebelumnya |
| `Ctrl + Shift + →` | Item daftar putar berikutnya |
| `Ctrl + Shift + P` | Gambar dalam gambar |
| `Ctrl + Shift + M` | Pemutar mini |
| `Ctrl + Shift + S` | Pengatur waktu tidur |

### Pemutar video

Pintasan ini berfungsi saat situs sedang fokus, pada video utama halaman (bahkan di dalam iframe):

| Pintasan | Tindakan |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Maju / mundur 10 detik |
| `Ctrl + ↑` / `Ctrl + ↓` | Volume naik / turun |
| `Ctrl + ]` / `Ctrl + [` | Lebih cepat / lebih lambat (langkah 0,25×) |
| `Ctrl + \` | Kecepatan normal |
| `Ctrl + Space` | Putar / jeda |

### Jendela

| Pintasan | Tindakan |
|---|---|
| `Ctrl + ,` | Pengaturan |
| `F1` | Tentang |
| `Esc` | Tutup panel / dialog / palet yang terbuka, keluar dari kotak pencarian atau tampilan "tonton di mana" |
| `Enter` | Konfirmasi (saat mengganti nama daftar putar) |

### Tombol bilah alat

| Tombol | Tindakan |
|---|---|
| `←` `→` `⟳` `⌂` | Kembali, maju, muat ulang, beranda situs |
| 🔍 Kotak pencarian | Cari di semua situs (panah tarik-turun menampilkan pencarian terbaru) |
| `‹` pemilih situs `›` | Situs sebelumnya / daftar situs / situs berikutnya |
| 📚 | Pustaka |
| 🔖 | Simpan halaman ini |
| ⧉ | Gambar dalam gambar |
| ▣ | Pemutar mini |
| 🌙 | Pengatur waktu tidur (menampilkan sisa menit saat berjalan) |
| ☆ / ★ | Tambahkan / hapus favorit |
| ⚙ | Pengaturan |

---

## Fitur secara rinci

### Keamanan dan pemblokiran iklan
- **Pemblokiran popup:** permintaan membuka jendela dari situs ditolak; setiap jendela yang bukan milik aplikasi langsung dihancurkan begitu muncul.
- **Perlindungan pengalihan:** frame utama hanya boleh bernavigasi ke domain milik situs itu sendiri (dan mirror yang terdaftar); pengalihan iklan diblokir.
- **Skrip anti-popup:** disisipkan ke setiap halaman dan iframe; menonaktifkan `window.open`, `alert`, `confirm`, `prompt` dan membuka tautan `target="_blank"` di tempat.
- **Pemblokir iklan dan pelacak:** didukung oleh [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList, dll.); dapat dimatikan di pengaturan.
- **Izin:** hanya layar penuh dan kunci penunjuk yang diizinkan; notifikasi, geolokasi, kamera, dll. ditolak.

### Pencarian multi-situs
- Favorit dicari lebih dulu, lalu setiap situs aktif lainnya secara berurutan.
- Jumlah situs yang dicari bersamaan dapat diatur (1–12, bawaan 6).
- Grup yang dicari dapat dipilih di layar pencarian.
- Hasil dapat ditampilkan **per situs** atau **digabung per judul**.
- Pencarian disimpan di memori selama sesi; mengulanginya menampilkan hasil secara instan. 30 pencarian terakhir ditampilkan (tidak pernah ditulis ke disk).
- Pencarian dapat dihentikan kapan saja.
- **Filter:** rentang tahun berlaku untuk kecocokan TMDB dan hasil situs yang judulnya memuat tahun (hasil tanpa tahun tetap terlihat); jenis (film / serial) dan genre menyaring kecocokan TMDB.
- **Tonton di mana:** klik kecocokan TMDB untuk menampilkan situs yang memiliki film itu, diperbarui secara langsung selama pencarian berjalan. Kecocokan persis (judul sama, tahun ± 1) muncul lebih dulu, favorit di depan; lalu tahun lain (remake, ditandai "tahun lain") dan sekuel (judul yang diawali judul film, ditandai "terkait").
- Setiap hasil dapat ditambahkan ke Tonton nanti atau daftar putar dari menunya.

### Lanjutkan menonton dan riwayat
- Halaman film/episode (bukan beranda atau halaman pencarian situs) dicatat beserta judul dan gambar sampulnya (`og:image`).
- Video utama halaman (lebih dari satu menit, bahkan di dalam iframe) ditemukan dan posisinya disimpan setiap 5 detik.
- Saat halaman dibuka kembali dan posisi tersimpan melewati 30 detik, video melompat ke sana dan muncul notifikasi "Melanjutkan dari …".
- Riwayat dapat dimatikan di pengaturan dan dihapus per item atau seluruhnya.

### Statistik tontonan
- Pustaka → Statistik: waktu tonton minggu ini dan total, video yang selesai, rentetan hari, grafik batang 7 hari terakhir, dan situs yang paling banyak ditonton.
- Hanya dihitung saat video diputar dan riwayat aktif; hanya disimpan di komputer ini (`stats.json`, termasuk dalam cadangan) dan dapat dihapus.

### Palet perintah
- `Ctrl+P` membuka kotak pencarian untuk semuanya: perintah, situs (favorit lebih dulu), daftar putar, tonton nanti, riwayat terbaru, dan profil.
- Pencocokan fuzzy ("vmt" menemukan Vumeto), aksen diabaikan; baris pertama selalu menawarkan "Cari di semua situs: …".
- `↑` `↓` untuk berpindah, `Enter` untuk menjalankan, `Esc` untuk menutup.

### Pustaka dan daftar putar
- **Lanjutkan menonton:** item yang belum selesai.
- **Tonton nanti:** item yang disimpan.
- **Riwayat:** setiap halaman konten yang dikunjungi.
- **Daftar putar:** item dari situs mana pun; buat, ganti nama, hapus, atur ulang dengan seret dan lepas. Saat memutar dari daftar putar, lompat ke item sebelumnya/berikutnya dengan pintasan.

### Situs
- **450+ situs** dikelompokkan sebagai film & serial, anime, kartun, drama Asia, TV langsung, olahraga langsung, siaran ulang olahraga, klasik, arsip film, indie, nonton bareng, dan lainnya.
- Grup atau situs tertentu dapat dinonaktifkan di pengaturan.
- **Saat mulai buka:** favorit pertama, situs terakhir, halaman terakhir, atau situs pertama di daftar.

### Pemeriksaan kesehatan situs
- Dijalankan sesuai permintaan dari pengaturan, atau otomatis sekali sehari (1 menit setelah aplikasi dimulai).
- Memeriksa setiap situs dalam sesi terpisah dengan 12 permintaan paralel: **ok**, **mati**, atau **pindah** (mengalihkan ke domain asing).
- Situs di balik tantangan Cloudflare dianggap aktif.
- Situs yang pindah dialihkan ke domain barunya dengan satu klik.

### Pemutar
- **Gambar dalam gambar:** PiP bawaan untuk video utama halaman; beralih ke pemutar mini jika situs menolak.
- **Pemutar mini:** jendela mengecil ke sudut layar dan tetap di atas; tekan lagi untuk memulihkan.
- **Kontrol keyboard:** lompat, volume, kecepatan, dan putar/jeda untuk video utama (lihat [Pemutar video](#pemutar-video)).
- **Putar episode berikutnya otomatis:** 15 detik sebelum akhir, halaman dan frame pemutarnya dicari tautan "episode berikutnya"; tautan itu diikuti setelah hitungan mundur 10 detik yang dapat dibatalkan atau dilewati ("Putar sekarang"). Dapat dimatikan di pengaturan.
- **Pengatur waktu tidur:** 15, 30, 45, 60, 90, atau 120 menit, atau "Saat video ini selesai"; "+10 mnt" memperpanjangnya. Notifikasi muncul satu menit sebelumnya. Saat selesai, video dijeda dan layar penuh ditinggalkan, atau aplikasi ditutup (pengaturan). Putar episode berikutnya otomatis ditahan selama pengatur waktu menunggu akhir video dan selama 5 menit setelah berbunyi.

### Profil
- Setiap profil memiliki favorit, pustaka, riwayat, pengaturan, dan **sesi peramban terpisah** (cookie, login situs) sendiri.
- Buat, ganti nama, dan hapus profil di pengaturan; berganti profil akan memulai ulang aplikasi.
- Jika ada lebih dari satu profil, nama profil aktif muncul di judul jendela.

### Kunci orang tua
- Pengaturan → Kunci orang tua: atur PIN 4–8 digit untuk profil saat ini. Hanya hash scrypt bergaram yang disimpan.
- Selama terkunci: pengaturan (termasuk penghapusan profil dan pemulihan cadangan) meminta PIN, grup situs yang dipilih disembunyikan di mana pun (daftar, menu, pencarian, palet), dan DevTools nonaktif.
- Opsional: minta PIN saat profil ini dibuka (untuk profil orang tua).
- Setelah 5 kali salah, permintaan PIN menunggu 30 detik. "Kunci sekarang" mengunci kembali setelah dibuka.

### Tema
- Pengaturan → Tema: Sistem, Gelap, atau Terang. Berlaku untuk semua jendela sekaligus; "Sistem" mengikuti pengaturan OS secara langsung.

### TMDB
- Masukkan kunci API [TMDB](https://www.themoviedb.org/settings/api) Anda sendiri (kunci v3 atau token baca v4) di pengaturan untuk melihat poster, tahun, rating, genre, dan sinopsis hingga 12 film/serial di setiap pencarian. Biarkan kosong untuk mematikan TMDB.
- Kecocokan TMDB mengaktifkan filter genre dan tampilan "tonton di mana"; nama genre ditampilkan dalam bahasa aplikasi.

### Bahasa
Arab, Ceko, Jerman, Yunani, Inggris, Spanyol, Persia, Prancis, Hindi, Hungaria, Indonesia, Italia, Jepang, Korea, Belanda, Polandia, Portugis, Rumania, Rusia, Swedia, Thai, Turki, Ukraina, Vietnam, Tionghoa Sederhana, dan Tionghoa Tradisional. Mengganti bahasa tidak memerlukan mulai ulang.

---

## Instalasi

Gunakan salah satu paket yang sudah dibuat (dihasilkan ke `dist/` oleh `npm run dist`):

| Platform | Paket |
|---|---|
| Linux | `AllStreams-<version>.AppImage` atau `.deb` |
| Windows | Penginstal NSIS atau `.exe` portabel |
| macOS | `.dmg` |

AppImage Linux:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Pengembangan dan build

Persyaratan: Node.js 20+ dan npm.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Keluaran masuk ke `dist/`; ikon aplikasi adalah `build/icon.png`.

### Pengujian

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Di Linux tanpa layar, jalankan pengujian end-to-end dengan `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) menjalankan kedua rangkaian pengujian, lalu membangun paket Linux, Windows, dan macOS; tag `v*` menerbitkannya sebagai rilis.

### Variabel lingkungan

| Variabel | Deskripsi |
|---|---|
| `ALLSTREAMS_GA_ID` | Measurement ID Google Analytics 4 (opsional) |
| `ALLSTREAMS_GA_SECRET` | API secret GA4 Measurement Protocol (opsional) |
| `ALLSTREAMS_USER_DATA` | Gunakan folder data lain (dipakai oleh pengujian) |

Jika keduanya kosong, analitik sepenuhnya mati dan pengguna tidak pernah ditanya. Keduanya juga dapat disimpan di `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), yang diabaikan oleh git; di CI keduanya berasal dari secret `GA_MEASUREMENT_ID` dan `GA_API_SECRET`.

---

## Folder data dan cadangan

Semua data berada di folder data pengguna (digunakan bersama oleh build pengembangan dan build terpaket):

| Platform | Lokasi |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

File per profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
File global: `profiles.json` (profil dan hash PIN kunci orang tuanya), `site-health.json`, `site-overrides.json` (domain situs yang pindah), `search-templates.json` (cache templat pencarian), `analytics-id.json`.
Profil bawaan menggunakan folder itu sendiri; profil lain berada di `profiles/<id>/`.

**Cadangan:** Pengaturan → Cadangan → Ekspor… / Impor…. Pengaturan, favorit, pustaka, riwayat, dan statistik profil aktif ditulis ke `allstreams-backup-YYYY-MM-DD.json`. Impor meminta konfirmasi dan memulai ulang aplikasi.

---

## Privasi

- **Google Analytics 4** digunakan untuk statistik penggunaan anonim. Fitur ini **opsional**: aktif secara bawaan dan dapat dimatikan kapan saja di pengaturan. Build tanpa kredensial GA4 tidak pernah mengirim apa pun.
- Yang dikirim: nama peristiwa dan nilai umum (nama situs, versi, bahasa, platform) dengan ID klien acak (UUID). Setelah dua menit pemutaran nyata, film dikirim satu kali sebagai tampilan halaman berjudul **"Judul film (tahun)"** (tahun diambil dari halaman, atau dari TMDB jika Anda mengatur kunci), dengan ID acak baru setiap kali dan alamat tetap sebagai ganti alamat sebenarnya, sehingga judul dapat dihitung tetapi tidak pernah dapat dikaitkan dengan Anda atau satu sama lain.
- Permintaan analitik menggunakan sesinya sendiri, terpisah dari pemblokir iklan yang melindungi situs.
- URL dan teks pencarian **tidak pernah** dikirim. Riwayat pencarian tidak pernah ditulis ke disk; riwayat tontonan dan statistik tetap di komputer ini dan dapat dimatikan di pengaturan.

---

## Struktur proyek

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

## Menambahkan situs

Tambahkan satu baris ke `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: id grup; nama tampilannya adalah kunci `group_<id>` di file bahasa.
- `domains`: situs itu sendiri dan domain mirror-nya; navigasi hanya diizinkan ke domain ini.

---

## Menambahkan bahasa

1. Salin `src/locales/en.json` ke `src/locales/<code>.json`.
2. Terjemahkan nilainya (biarkan kuncinya tidak berubah).
3. Mulai ulang aplikasi; bahasa otomatis tercantum di pengaturan.

---

## Lisensi

MIT

> AllStreams hanyalah peramban; aplikasi ini tidak menghosting atau mendistribusikan konten apa pun. Situs pihak ketiga yang tercantum bertanggung jawab atas konten dan legalitasnya. Pengguna bertanggung jawab untuk mematuhi hukum di negaranya.
