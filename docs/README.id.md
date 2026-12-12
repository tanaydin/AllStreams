# AllStreams

**Peramban desktop yang menghadirkan ratusan situs film, serial, anime, dan streaming langsung dalam satu jendela, serta memblokir popup, pengalihan, dan iklan.**

Dibangun di atas Electron; berjalan di Linux, Windows, dan macOS. Daftar situs dihimpun dari [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Layar utama](screenshots/where-to-watch.png)

---

## Daftar isi

- [Sorotan](#sorotan)
- [Tangkapan layar](#tangkapan-layar)
- [Pintasan keyboard](#pintasan-keyboard)
- [Fitur secara rinci](#fitur-secara-rinci)
- [Instalasi](#instalasi)
- [Pembaruan](#pembaruan)
- [Pengembangan dan build](#pengembangan-dan-build)
- [Folder data, sinkronisasi, dan cadangan](#folder-data-sinkronisasi-dan-cadangan)
- [Privasi](#privasi)
- [Menambahkan situs](#menambahkan-situs)
- [Menambahkan bahasa](#menambahkan-bahasa)
- [Lisensi](#lisensi)

---

## Sorotan

| | |
|---|---|
| 🛡️ **Perlindungan popup dan iklan** | Jendela baru/popup, pengalihan ke situs asing, dan permintaan iklan/pelacak diblokir. |
| 🎞️ **Jelajahi** | Film dan serial yang sedang tren, populer, baru, dan berating tertinggi dari TMDB, ditambah saran berdasarkan apa yang Anda tonton. |
| 🔎 **Cari di semua situs** | Mencari film atau serial di ratusan situs sekaligus; hasil ditampilkan per situs atau digabung per judul, dengan filter tahun, jenis, dan genre. |
| 📍 **Tonton di mana** | Pilih kecocokan TMDB dan lihat secara langsung situs mana yang memiliki film itu, termasuk versi lain dan sekuelnya, ditambah layanan streaming resmi yang menyediakannya di negara Anda. |
| 🗂️ **Tab** | Buka beberapa situs atau film berdampingan; klik tengah atau `Ctrl`+klik hasil pencarian untuk membukanya di tab baru. |
| ⌨️ **Palet perintah** | `Ctrl+P` menemukan situs, film tersimpan, daftar putar, entri riwayat, profil, atau perintah apa pun dengan mengetik beberapa huruf. |
| ⏯️ **Lanjutkan dari terakhir kali** | Setiap film/episode yang Anda tonton dicatat, posisi video disimpan setiap 5 detik dan dipulihkan saat halaman dibuka kembali. |
| 📚 **Pustaka** | Daftar Tonton nanti, daftar putar berisi item dari berbagai situs, serial yang Anda ikuti, riwayat tontonan, dan statistik tontonan. |
| 📥 **Impor watchlist** | Bawa watchlist Anda dari Letterboxd, IMDb, atau Trakt (CSV) dan temukan di mana setiap judul bisa ditonton. |
| 🔔 **Episode baru** | Serial yang Anda ikuti diperiksa di TMDB; episode baru ditandai di pustaka dan diumumkan dengan notifikasi. |
| 💬 **Subtitle** | Muat file subtitle lokal atau cari di OpenSubtitles (dengan kunci Anda sendiri) dan tampilkan di atas video situs mana pun. |
| ⏩ **Lewati intro** | Menekan tombol "Lewati intro" milik situs; `Ctrl+.` melompat 85 detik secara manual. |
| ✕ **Tutup pop-up** | Menutup pop-up situs yang terbuka sendiri (sambutan, Discord, domain baru…); `Ctrl+Shift+X` menutup pop-up lainnya. |
| 🎹 **Tombol media** | Tombol putar/jeda, berikutnya, dan sebelumnya di keyboard atau headset mengendalikan video, bahkan saat aplikasi berjalan di latar belakang. |
| ⏭️ **Putar episode berikutnya otomatis** | Saat kredit penutup, episode berikutnya dimulai setelah hitungan mundur 10 detik; jika halaman tidak punya tombol berikutnya, alamat episode berikutnya dicoba. |
| 🔊 **Penguat dan perata volume** | `Ctrl+↑` melewati 100% menguatkan video yang pelan hingga 300%; perata membuat dialog pelan lebih keras dan adegan bising lebih lembut. |
| 🎌 **Sinkronisasi daftar anime** | Episode yang selesai ditonton di situs anime ditandai sudah ditonton di AniList atau MyAnimeList. |
| 🌐 **DNS aman dan proxy** | DNS melalui HTTPS (Cloudflare, Google, Quad9, AdGuard, atau server Anda sendiri) menembus pemblokiran tingkat DNS; proxy HTTP / SOCKS dapat membawa lalu lintas situs. |
| 🤖 **Kendali jarak jauh (MCP)** | Claude dan klien MCP lain di komputer ini dapat mencari, membuka halaman, berpindah tab, dan mengendalikan pemutar. |
| 🔗 **Tautan allstreams://** | Salin tautan ke halaman mana pun; saat dibuka di tempat lain, halaman itu muncul di AllStreams dalam tab baru. |
| 🌙 **Pengatur waktu tidur** | Jeda video (atau tutup aplikasi) setelah 15–120 menit atau saat video yang diputar selesai. |
| ⭐ **Favorit** | Buka situs favorit dengan satu tombol: `Ctrl+1…9`. |
| 🖼️ **Gambar dalam gambar dan pemutar mini** | Lepaskan video ke jendela PiP, atau perkecil aplikasi menjadi jendela kecil yang selalu di atas. |
| 👥 **Profil** | Favorit, pustaka, riwayat, pengaturan, dan login situs (cookie) terpisah untuk setiap orang. |
| 🔒 **Kunci orang tua** | PIN per profil melindungi pengaturan dan menyembunyikan grup situs yang dipilih. |
| 🎨 **Tema** | Gelap, terang, atau mengikuti sistem. |
| 🩺 **Pemeriksaan kesehatan situs** | Mendeteksi situs yang mati atau pindah ke domain baru; memperbarui situs yang pindah dengan satu klik. |
| 🎬 **Integrasi TMDB** | Dengan kunci TMDB Anda sendiri, pencarian menampilkan poster, tahun, rating, dan sinopsis. |
| 🌍 **26 bahasa** | 26 bahasa antarmuka; bahasa sistem terdeteksi secara otomatis. |
| ☁️ **Sinkronisasi** | Jaga favorit, pustaka, riwayat, dan pengaturan tetap sama di komputer Anda melalui folder yang disinkronkan oleh Dropbox, iCloud Drive, OneDrive, atau Syncthing. |
| 💾 **Cadangan** | Ekspor / pulihkan data profil sebagai satu file JSON. |
| 🔄 **Pembaruan** | Aplikasi memeriksa versi baru di GitHub, menampilkan perubahannya, dan setelah Anda setuju memperbarui dirinya di dalam aplikasi. Daftar situs diperbarui tanpa versi baru. |

---

## Tangkapan layar

### Layar utama
Halaman film yang dibuka dari pencarian: popup, pengalihan, dan iklan diblokir; bilah alat berisi kotak pencarian, pemilih situs, pustaka, simpan, gambar dalam gambar, pemutar mini, subtitle, pengatur waktu tidur, dan favorit.

![Layar utama](screenshots/main.png)

### Pencarian multi-situs
Pencarian dimulai dari situs favorit Anda lalu meluas ke setiap situs yang aktif. Dilengkapi filter grup, pencarian terbaru, filter tahun / jenis / genre, tampilan "Per situs / Per judul", dan tampilan "tonton di mana".

![Pencarian](screenshots/search.png)

### Tonton di mana
Klik kecocokan TMDB untuk melihat situs mana yang memilikinya, secara langsung selama pencarian berjalan, beserta waktu respons setiap situs. Tahun lain dan sekuel diberi tanda. Filter tahun, jenis, dan genre berada di atas hasil.

![Tonton di mana](screenshots/where-to-watch.png)

### Palet perintah
`Ctrl+P`: ketik beberapa huruf untuk melompat ke situs, film tersimpan, daftar putar, entri riwayat, profil, atau perintah.

![Palet perintah](screenshots/palette.png)

### Pustaka
Lanjutkan menonton (dengan posisi lanjutan), Tonton nanti, Riwayat, Serial, Jelajahi, Statistik, dan daftar putar.

![Pustaka](screenshots/library.png)

### Serial
Setiap serial yang Anda tonton, dengan episode terakhir, tombol "Episode berikutnya" dan label "Baru" saat episode yang lebih baru tayang (TMDB).

![Serial](screenshots/series.png)

### Kalender rilis
Episode serial Anda yang tayang minggu lalu dan yang dijadwalkan dalam dua bulan ke depan, per hari.

![Kalender rilis](screenshots/calendar.png)

### Jelajahi
Rekomendasi "Untuk Anda" dari riwayat tontonan, ditambah daftar tren, populer, baru, dan rating tertinggi dari TMDB.

![Jelajahi](screenshots/discover.png)

### Statistik tontonan (tema terang)
Waktu tonton minggu ini dan total, video yang selesai, rentetan hari, 7 hari terakhir, dan situs yang paling banyak ditonton.

![Statistik](screenshots/statistics.png)

### Pengaturan
Dikelompokkan dalam kartu dengan navigasi samping: Umum (profil, bahasa, tema, saat mulai), Pemutaran, Pencarian & layanan (pencarian bersamaan, kunci TMDB dan OpenSubtitles), Situs (grup, situs tunggal, pemeriksaan kesehatan), Privasi & keamanan (riwayat, statistik, kunci orang tua), Data & sinkronisasi (folder sinkronisasi, cadangan), dan Pembaruan.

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
| `Alt + ←` | Kembali (di awal halaman yang dibuka dari hasil pencarian: kembali ke hasil) |
| `Alt + →` | Maju |
| `F5` | Muat ulang |
| `Ctrl + PageUp` | Situs sebelumnya |
| `Ctrl + PageDown` | Situs berikutnya |
| `Ctrl + T` | Tab baru (dengan situs saat ini) |
| `Ctrl + W` | Tutup tab |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Tab berikutnya / sebelumnya |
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
| `Ctrl + Shift + U` | Subtitle |
| `Ctrl + Shift + X` | Tutup pop-up paling depan |
| `Ctrl + Shift + N` | Perata volume aktif / nonaktif |

### Pemutar video

Pintasan ini berfungsi saat situs sedang fokus, pada video utama halaman (bahkan di dalam iframe):

| Pintasan | Tindakan |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Maju / mundur 10 detik |
| `Ctrl + ↑` / `Ctrl + ↓` | Volume naik / turun; di atas 100% volume dikuatkan hingga 300% |
| `Ctrl + ]` / `Ctrl + [` | Lebih cepat / lebih lambat (langkah 0,25×) |
| `Ctrl + \` | Kecepatan normal |
| `Ctrl + Space` | Putar / jeda |
| `Ctrl + .` | Lompat 85 detik (intro) |

Tombol media keyboard dan headset juga berfungsi, bahkan saat AllStreams berada di latar belakang (selama halaman memiliki video): **putar/jeda**, **berikutnya** (item daftar putar berikutnya, jika tidak ada maka episode berikutnya di halaman) dan **sebelumnya** (item daftar putar sebelumnya, jika tidak ada maka mundur 10 detik).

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
| ↩ Hasil | Kembali ke hasil pencarian (muncul di halaman yang dibuka dari hasil tersebut) |
| `‹` pemilih situs `›` | Situs sebelumnya / daftar situs / situs berikutnya |
| ＋ | Tab baru |
| 📚 | Pustaka |
| 🔖 | Simpan halaman ini |
| ⧉ | Gambar dalam gambar |
| ▣ | Pemutar mini |
| 💬 | Subtitle |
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
- Favorit dicari lebih dulu, lalu setiap situs aktif lainnya, dimulai dari yang paling baik kinerjanya di komputer ini: seberapa sering situs merespons, memberikan hasil, dan seberapa cepat, dipelajari dari pencarian sebelumnya (yang terbaru paling diperhitungkan). Arahkan kursor ke nama situs untuk melihat angkanya.
- Jumlah situs yang dicari bersamaan dapat diatur (1–32, bawaan 6; perubahan juga berlaku untuk pencarian yang sedang berjalan).
- Grup yang dicari dapat dipilih di layar pencarian.
- Hasil dapat ditampilkan **per situs** atau **digabung per judul**.
- Mengulangi pencarian menampilkan hasilnya secara instan. 30 pencarian terakhir ditampilkan di layar pencarian; klik salah satunya untuk kembali ke hasilnya. Dengan **Ingat pencarian** (Pengaturan → Privasi & keamanan, aktif secara bawaan) 20 pencarian terakhir yang selesai beserta hasilnya tetap disimpan setelah aplikasi ditutup; mematikannya atau "Hapus" akan menghapusnya.
- **Kembali ke hasil:** halaman yang dibuka dari hasil menampilkan "↩ Hasil" di bilah alat, dan `Alt+←` di halaman pertamanya juga kembali ke sana: hasil, filter, dan posisi gulir seperti saat Anda tinggalkan.
- Klik tengah atau `Ctrl`+klik hasil pencarian untuk membukanya di tab baru dan tetap menyimpan hasil di depan Anda.
- Pencarian dapat dihentikan kapan saja.
- **Yang sedang diputar:** kotak pencarian kosong menawarkan nama film atau serial yang terbuka di halaman, dalam keadaan terpilih: Enter mencarinya di situs lain, mengetik akan menggantinya.
- **Filter:** rentang tahun berlaku untuk kecocokan TMDB dan hasil situs yang judulnya memuat tahun (hasil tanpa tahun tetap terlihat); jenis (film / serial) dan genre menyaring kecocokan TMDB.
- **Tonton di mana:** klik kecocokan TMDB untuk menampilkan situs yang memiliki film itu, diperbarui secara langsung selama pencarian berjalan. Kecocokan persis (judul sama, tahun ± 1) muncul lebih dulu, favorit di depan; lalu tahun lain (remake, ditandai "tahun lain") dan sekuel (judul yang diawali judul film, ditandai "terkait").
- **Layanan resmi:** tampilan "Tonton di mana" juga menampilkan layanan streaming yang menyediakan judul itu di negara Anda (langganan, gratis, dengan iklan, sewa, beli), dengan tautan ke TMDB. Datanya berasal dari JustWatch melalui TMDB; negaranya diambil dari pengaturan wilayah sistem. Memerlukan kunci TMDB Anda; dapat dimatikan di pengaturan.
- Setiap hasil dapat ditambahkan ke Tonton nanti atau daftar putar dari menunya.

### Jelajahi
- Pustaka → Jelajahi: Untuk Anda (saran dari apa yang Anda tonton), Tren, Populer, Baru, dan Rating tertinggi, untuk film atau serial, dengan filter genre. Memerlukan kunci TMDB Anda.
- Klik judul untuk melihat di mana menontonnya.

### Serial
- Halaman episode dikenali (S02E05, "season 2 episode 5"...) dan serialnya dicantumkan di Pustaka → Serial beserta episode terakhir yang ditonton dan tautan ke episode berikutnya.
- **Episode baru:** dengan kunci TMDB, serial yang Anda ikuti diperiksa beberapa kali sehari. Jika episode yang lebih baru dari yang sudah Anda capai telah tayang, episode itu ditandai "Baru" di Pustaka → Serial dan notifikasi ditampilkan sekali. Dapat dimatikan di pengaturan.
- **Kalender rilis:** Pustaka → Kalender menampilkan per hari episode serial yang Anda ikuti yang tayang minggu lalu dan yang dijadwalkan dalam dua bulan ke depan (data TMDB, memakai pemeriksaan episode baru). Episode yang sudah tayang dibuka dari tempat terakhir Anda.

### Subtitle
- `Ctrl+Shift+U` atau 💬: muat file `.srt` / `.vtt` lokal, atau cari di [OpenSubtitles](https://www.opensubtitles.com/consumers) dengan kunci API Anda sendiri, lalu tampilkan di atas video halaman, bahkan di dalam iframe. Waktunya dapat digeser.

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
- **Watchlist:** impor ekspor CSV watchlist Letterboxd, IMDb, atau Trakt Anda (kolom judul dan tahun dibaca, duplikat dilewati). Klik sebuah judul untuk mencarinya di semua situs dalam tampilan "Tonton di mana".

### Situs
- **480+ situs** dikelompokkan sebagai film & serial, anime, kartun, drama Asia, TV langsung, olahraga langsung, siaran ulang olahraga, klasik, arsip film, indie, nonton bareng, dan lainnya.
- Grup atau situs tertentu dapat dinonaktifkan di pengaturan.
- **Saat mulai buka:** favorit pertama, situs terakhir, halaman terakhir, atau situs pertama di daftar.
- **Daftar memperbarui dirinya sendiri:** aplikasi yang terpasang mengunduh `src/data/sites.js` dari GitHub setiap 6 jam (dibaca sebagai data, tidak pernah dijalankan, diperiksa entri demi entri) dan langsung memakai daftar baru tanpa mulai ulang; tidak perlu versi baru.
- **Pemeriksaan mingguan:** alur kerja GitHub Actions membandingkan daftar dengan [fmhy.net/video](https://fmhy.net/video) setiap Senin, menguji setiap situs, dan membuka pull request yang menambahkan situs baru, memindahkan domain yang berubah, dan menghapus situs yang mati.

### Pemeriksaan kesehatan situs
- Dijalankan sesuai permintaan dari pengaturan, atau otomatis sekali sehari (1 menit setelah aplikasi dimulai).
- Memeriksa setiap situs dalam sesi terpisah dengan 24 permintaan paralel: **ok**, **mati**, atau **pindah** (mengalihkan ke domain asing).
- Situs di balik tantangan Cloudflare dianggap aktif.
- Situs yang pindah dialihkan ke domain barunya dengan satu klik.
- Waktu respons setiap situs (termasuk pengalihan) ditampilkan di sebelahnya: hijau di bawah 1 dtk, oranye di atas 3 dtk. Situs yang mati atau pindah bisa dimatikan dengan satu klik, dan bisa diurungkan selama 10 detik.

### Pemutar
- **Gambar dalam gambar:** PiP bawaan untuk video utama halaman; beralih ke pemutar mini jika situs menolak.
- **Pemutar mini:** jendela mengecil ke sudut layar dan tetap di atas; tekan lagi untuk memulihkan.
- **Kontrol keyboard:** lompat, volume, kecepatan, dan putar/jeda untuk video utama (lihat [Pemutar video](#pemutar-video)).
- **Penguat volume:** di 100%, `Ctrl+↑` berlanjut ke 125%, 150%… hingga 300% melalui Web Audio; `Ctrl+↓` menurunkan penguatan lebih dulu. Pemutar yang melakukan streaming dari alamat lain tanpa izin untuk ini (CORS) dibiarkan, karena penguatan akan membuatnya senyap; sebuah pemberitahuan menyampaikannya.
- **Perata volume:** Pengaturan → Pemutaran → Ratakan volume (atau `Ctrl+Shift+N`) mengalirkan video melalui kompresor: dialog pelan lebih keras, ledakan lebih lembut. Nonaktif secara bawaan.
- **Lewati intro:** tombol "Lewati intro" (rekap, kredit) milik situs diklik secara otomatis; `Ctrl+.` melompat 85 detik secara manual. Dapat dimatikan di pengaturan.
- **Tutup pop-up:** pop-up yang dibuka situs dengan sendirinya (sambutan, Discord / Telegram, domain baru, pemberitahuan pemblokir iklan) ditutup dengan tombol tutupnya sendiri; pop-up yang Anda buka, pemutar, dan kotak pencarian tidak disentuh, dan tautan yang mengarah ke luar tidak pernah diklik. Dapat dimatikan di pengaturan. `Ctrl+Shift+X` (juga di palet perintah) menutup pop-up paling depan secara manual, termasuk yang dibiarkan oleh pemeriksaan otomatis; jika tombol tutupnya tidak berfungsi, pop-up itu disembunyikan. Lapisan yang diletakkan di atas video (iklan atau pengumuman di atas pemutar) juga ditutup dengan tombol tutupnya sendiri; kontrol pemutar sendiri tidak pernah disentuh.
- **Tombol media:** putar/jeda, berikutnya, dan sebelumnya di keyboard atau headset (lihat [Pemutar video](#pemutar-video)).
- **Putar episode berikutnya otomatis:** menjelang akhir, halaman dan frame pemutarnya dicari tautan "episode berikutnya"; tautan itu diikuti setelah hitungan mundur 10 detik yang dapat dibatalkan atau dilewati ("Putar sekarang"). Di halaman episode hitungan mundur dimulai saat kredit penutup: secara bawaan 60 detik sebelum akhir (Pengaturan → Pemutaran → Hitung mundur episode berikutnya: tepat di akhir, 30, 60, 90, atau 120 detik); video lain menunggu 15 detik terakhir. Jika halaman tidak punya tautan episode berikutnya, alamatnya ditebak dari alamat saat ini (nomor episode + 1) dan hanya ditawarkan jika situs meresponsnya. Keluar saat kredit tetap menghitung episode sebagai sudah ditonton. Dapat dimatikan di pengaturan.
- **Pengatur waktu tidur:** 15, 30, 45, 60, 90, atau 120 menit, atau "Saat video ini selesai"; "+10 mnt" memperpanjangnya. Notifikasi muncul satu menit sebelumnya. Saat selesai, video dijeda dan layar penuh ditinggalkan, atau aplikasi ditutup (pengaturan). Putar episode berikutnya otomatis ditahan selama pengatur waktu menunggu akhir video dan selama 5 menit setelah berbunyi.

### Tab
- `Ctrl+T` atau ＋ membuka tab baru dengan situs saat ini; klik tengah atau `Ctrl`+klik pada hasil pencarian, item pustaka, atau serial membukanya di tab baru. Maksimal 10 tab.
- Jika ada lebih dari satu tab, strip tab muncul di bawah bilah alat: klik untuk berpindah, klik tengah atau ✕ untuk menutup (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` untuk berpindah di antaranya. Dengan satu tab, jendela tampak seperti sebelumnya.
- Meninggalkan tab menjeda videonya. Semua hal lain (lanjutkan menonton, riwayat, subtitle, episode berikutnya, lewati intro) mengikuti tab paling depan.
- Setiap tab hanya menuju domain situsnya sendiri.

### Tautan allstreams://
- Menu simpan 🔖 memiliki **Salin tautan AllStreams**: `allstreams://open?url=…`. Saat dibuka di peramban atau obrolan pada komputer yang memiliki AllStreams, halaman itu terbuka di tab baru.
- Juga `allstreams://search?q=…` (cari di semua situs) dan `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` ("tonton di mana").
- Hanya halaman situs dalam daftar yang terbuka; situs yang disembunyikan kunci orang tua tidak.

### Jaringan
- **DNS aman:** Pengaturan → Jaringan → DNS aman (DNS melalui HTTPS): Cloudflare, Google, Quad9, AdGuard (juga memblokir domain iklan), atau alamat DNS-over-HTTPS Anda sendiri. Alamat situs kemudian dicari secara terenkripsi, sehingga menembus pemblokiran DNS penyedia internet. Berlaku langsung untuk seluruh aplikasi.
- **Proxy:** `scheme://host:port` dengan http, https, socks4, atau socks5 (misalnya Tor di `socks5://127.0.0.1:9050`). Membawa lalu lintas situs, pencarian, pemeriksaan situs, TMDB, dan pembaruan. Kosong = koneksi langsung.

### Kendali jarak jauh (MCP)
- Pengaturan → Jaringan → **Kendali jarak jauh (MCP)** menjalankan server [MCP](https://modelcontextprotocol.io) bawaan, sehingga Claude (Claude Code, Claude Desktop) atau klien MCP lain dapat mengendalikan aplikasi: "cari Dune dan putar", "jeda", "berapa sisa episode ini?".
- Koneksinya **HTTPS**, dengan sertifikat yang dibuat di komputer ini (`mcp-cert.pem` di folder data; sidik jari SHA-256-nya ditampilkan di pengaturan, pada "Sertifikat"). Claude Code harus memercayainya melalui `NODE_EXTRA_CA_CERTS`.
- **Salin perintah Claude Code** menyalin dua baris, misalnya di Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Taruh baris pertama di profil shell Anda (`~/.bashrc`, `~/.zshrc`; di Windows berupa baris `setx` yang dijalankan sekali), buka terminal baru, lalu jalankan baris kedua. Jika Anda sudah memakai `NODE_EXTRA_CA_CERTS` untuk sertifikat lain, gabungkan kedua sertifikat dalam satu file.
- Alat:

  | Alat | Fungsinya |
  |---|---|
  | `search` | Mencari di semua situs dan mengembalikan halaman yang ditemukan (judul, situs, URL) |
  | `open` | Membuka halaman dari hasil / pustaka, atau situs berdasarkan nama; bisa juga di tab baru |
  | `tabs` | Menampilkan, berpindah, membuka, dan menutup tab |
  | `player` | Putar, jeda, lompat, volume (termasuk penguat), kecepatan, episode berikutnya, gambar-dalam-gambar, pemutar mini |
  | `now_playing` | Tab aktif: situs, judul, alamat, musim / episode, posisi, dan durasi |
  | `library` | Lanjutkan menonton, tonton nanti, serial (dengan alamat episode berikutnya), riwayat, daftar putar |
  | `subtitles` | Mencari di OpenSubtitles (kunci Anda), menampilkan satu subtitle di atas video, mematikannya |
  | `sleep_timer` | Memulai pengatur waktu tidur, mengaturnya ke "akhir video ini", membatalkan, atau membaca statusnya |
- **Keamanan:** nonaktif secara bawaan. Hanya mendengarkan di `127.0.0.1`, melalui TLS; setiap permintaan memerlukan token (**Token baru** menggantinya), harus menyebut komputer ini sebagai host, dan tidak boleh berasal dari halaman web (permintaan peramban ditolak). Hanya situs dalam daftar yang terbuka, tidak pernah alamat sembarang; grup yang disembunyikan kunci orang tua tidak muncul di jawaban mana pun dan tidak bisa dibuka; pengaturan, profil, dan PIN tidak dapat diubah dengan cara ini. Setiap perintah menampilkan pemberitahuan di aplikasi.
- Dari komputer lain: teruskan port melalui SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) dan gunakan perintah yang sama di sana.

### Sinkronisasi daftar anime
- Pengaturan → Pencarian & layanan → Sinkronisasi daftar anime: hubungkan AniList dan / atau MyAnimeList. Saat episode di situs grup **Anime** ditonton sampai akhir (atau ditinggalkan saat kredit untuk lanjut ke berikutnya), episode itu ditandai sudah ditonton di daftar Anda: progres hanya maju, serial yang sudah selesai dibiarkan, dan episode terakhir menandainya selesai.
- Serial dicocokkan secara ketat berdasarkan judul dan musim; jika kecocokan tidak pasti, tidak ada yang diubah.
- Setiap layanan memerlukan client ID API: AniList di anilist.co/settings/developer (URL pengalihan `https://anilist.co/api/v2/oauth/pin`), MyAnimeList di myanimelist.net/apiconfig (jenis "other", URL pengalihan `http://localhost/allstreams`). Proses masuk berjalan di jendela kecil aplikasi.
- Token tetap di komputer ini (`accounts.json`, dienkripsi dengan keychain sistem jika tersedia) dan tidak termasuk dalam cadangan maupun file sinkronisasi.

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

Unduh paket untuk sistem Anda dari [rilis terbaru](https://github.com/tanaydin/AllStreams/releases/latest):

| Platform | Paket |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` atau `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (penginstal; juga arm64) atau `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) atau `-mac-x64.dmg` (Intel) |

macOS dengan Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows dengan Scoop atau winget:

```powershell
scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams
scoop install allstreams

winget install tanaydin.AllStreams
```

AppImage Linux:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

Aplikasi macOS belum dinotarisasi: jika macOS mengatakan aplikasi rusak, jalankan `xattr -dr com.apple.quarantine /Applications/AllStreams.app` sekali.

---

## Pembaruan

- Saat mulai dan sekali sehari, aplikasi menanyakan rilis terbaru ke GitHub (dapat dimatikan di Pengaturan → Pembaruan; "Periksa pembaruan" di sana, di Tentang, dan di menu langsung memeriksa). Pemberitahuannya menampilkan catatan rilis dan menawarkan Perbarui / Nanti / Lewati versi ini / Halaman unduhan.
- **Penginstal Windows dan AppImage Linux** mengunduh pembaruan di latar belakang dan memasangnya saat dimulai ulang.
- **macOS, `.deb`, dan `.exe` portabel** juga diperbarui di dalam aplikasi: paket baru diunduh; aplikasi macOS dan `.exe` diganti saat aplikasi ditutup lalu dibuka lagi (untuk folder yang tidak dapat ditulisi, sistem meminta kata sandi administrator; aplikasi yang dijalankan langsung dari Unduhan dipasang ke Aplikasi), `.deb` dipasang setelah sistem meminta kata sandi Anda. Jika pembaruan tidak dapat dipasang, aplikasi menawarkan Coba lagi atau halaman unduhan; dengan Homebrew Anda juga dapat menjalankan `brew upgrade --cask allstreams`.
- **Daftar situs** diperbarui di semua platform tanpa versi baru (lihat [Situs](#situs)).

---

## Pengembangan dan build

Persyaratan: Node.js 20+ dan npm. Baca [CONTRIBUTING.md](../CONTRIBUTING.md) sebelum mengirim pull request.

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

GitHub Actions (`.github/workflows/build.yml`) menjalankan kedua rangkaian pengujian, lalu membangun paket Linux, Windows, dan macOS. Push ke `main` menerbitkan rilis jika versi di `package.json` belum memiliki tag `v<versi>` (naikkan versi untuk merilis); push tag `v*` juga menerbitkan rilis. Catatan rilis diambil dari pesan commit "Release x.y.z" dan commit sejak tag sebelumnya (`scripts/release-notes.sh`), lalu Homebrew tap, Scoop bucket, dan winget diperbarui ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` menjalankan pemeriksaan mingguan daftar situs (`node scripts/site-report.js`; tambahkan `--apply` untuk mengubah daftar secara lokal).

### Variabel lingkungan

| Variabel | Deskripsi |
|---|---|
| `ALLSTREAMS_GA_ID` | Measurement ID Google Analytics 4 (opsional) |
| `ALLSTREAMS_GA_SECRET` | API secret GA4 Measurement Protocol (opsional) |
| `ALLSTREAMS_USER_DATA` | Gunakan folder data lain (dipakai oleh pengujian) |

Jika keduanya kosong, analitik sepenuhnya mati dan pengguna tidak pernah ditanya. Keduanya juga dapat disimpan di `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), yang diabaikan oleh git; di CI keduanya berasal dari secret `ALLSTREAMS_GA_ID` dan `ALLSTREAMS_GA_SECRET`.

---

## Folder data, sinkronisasi, dan cadangan

Semua data berada di folder data pengguna (digunakan bersama oleh build pengembangan dan build terpaket):

| Platform | Lokasi |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

File per profil: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (pencarian yang diingat), `accounts.json` (login AniList / MyAnimeList, tidak pernah disinkronkan atau dicadangkan).
File global: `profiles.json` (profil dan hash PIN kunci orang tuanya), `site-list.json` (daftar situs yang diunduh dari GitHub), `site-health.json`, `site-overrides.json` (domain situs yang pindah), `search-templates.json` (cache templat pencarian), `sync.json` (folder sinkronisasi komputer ini), `analytics-id.json`, `mcp.json` (token kendali jarak jauh komputer ini), `mcp-cert.pem` / `mcp-key.pem` (sertifikat HTTPS dan kunci privatnya, dibuat di komputer ini).
Profil bawaan menggunakan folder itu sendiri; profil lain berada di `profiles/<id>/`.

**Sinkronisasi:** Pengaturan → Data & sinkronisasi → Pilih folder…: di setiap komputer, pilih folder yang disinkronkan oleh Dropbox, iCloud Drive, OneDrive, Syncthing, atau layanan serupa. Favorit, pustaka, riwayat, serial, statistik, dan pengaturan profil aktif ditulis ke sana sebagai `AllStreams-sync.json` (profil lain: `AllStreams-sync-<name>.json`) setiap kali berubah. Saat sebuah komputer menemukan data lebih baru yang ditulis komputer lain, ia bertanya apakah akan memuatnya (aplikasi dimulai ulang) atau mempertahankan datanya sendiri. Situs dan halaman terakhir tetap per komputer.

**Cadangan:** Pengaturan → Data & sinkronisasi → Cadangan → Ekspor… / Impor…. Pengaturan, favorit, pustaka, riwayat, dan statistik profil aktif ditulis ke `allstreams-backup-YYYY-MM-DD.json`. Impor meminta konfirmasi dan memulai ulang aplikasi.

---

## Privasi

- **Google Analytics 4** digunakan untuk statistik penggunaan anonim. Fitur ini **opsional**: aktif secara bawaan dan dapat dimatikan kapan saja di pengaturan. Build tanpa kredensial GA4 tidak pernah mengirim apa pun.
- Yang dikirim: nama peristiwa dan nilai umum (nama situs, versi, bahasa, platform) dengan ID klien acak (UUID). Setelah dua menit pemutaran nyata, film dikirim satu kali sebagai tampilan halaman berjudul **"Judul film (tahun)"** (tahun diambil dari halaman, atau dari TMDB jika Anda mengatur kunci), dengan ID acak baru setiap kali dan alamat tetap sebagai ganti alamat sebenarnya, sehingga judul dapat dihitung tetapi tidak pernah dapat dikaitkan dengan Anda atau satu sama lain.
- **Negara:** diambil dari pengaturan wilayah sistem (misalnya `ID`), bukan dari alamat IP; dikirim bersama peristiwa penggunaan dan laporan galat, tidak pernah bersama judul film.
- **Laporan kesalahan** dikirim dengan persetujuan yang sama: kesalahan yang tidak tertangani dan proses yang mogok dikirim sebagai peristiwa `app_error` dengan jenis kesalahan, baris pertamanya yang sudah dibersihkan dari path file, alamat, alamat e-mail, dan ID, lokasi terjadinya di kode aplikasi, versi, dan platform. Kesalahan yang sama dikirim sekali per jalannya aplikasi, paling banyak 10 per jalannya aplikasi.
- Permintaan analitik menggunakan sesinya sendiri, terpisah dari pemblokir iklan yang melindungi situs.
- **TMDB** (hanya dengan kunci Anda sendiri): teks pencarian, nama serial yang Anda ikuti (untuk mencari episode baru), dan judul yang sedang dilihat (untuk layanan resmi) dikirim ke TMDB, seperti pada aplikasi TMDB mana pun.
- URL dan teks pencarian **tidak pernah** dikirim ke statistik. Pencarian yang diingat, riwayat tontonan, dan statistik tetap di komputer ini dan dapat dimatikan di pengaturan.
- **AniList / MyAnimeList** (hanya setelah Anda menghubungkannya): nama serial anime dan episode yang Anda selesaikan dikirim ke layanan tersebut untuk memperbarui daftar Anda.

---

## Menambahkan situs

Tambahkan satu baris ke `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: id grup; nama tampilannya adalah kunci `group_<id>` di file bahasa.
- `domains`: situs itu sendiri dan domain mirror-nya; navigasi hanya diizinkan ke domain ini.

Setelah di-push ke `main`, aplikasi yang terpasang mendapatkan situs baru dalam enam jam, tanpa rilis.

---

## Menambahkan bahasa

1. Salin `src/locales/en.json` ke `src/locales/<code>.json`.
2. Terjemahkan nilainya (biarkan kuncinya tidak berubah).
3. Mulai ulang aplikasi; bahasa otomatis tercantum di pengaturan.

---

## Lisensi

MIT, lihat [LICENSE](../LICENSE).

> AllStreams hanyalah peramban; aplikasi ini tidak menghosting atau mendistribusikan konten apa pun. Situs pihak ketiga yang tercantum bertanggung jawab atas konten dan legalitasnya. Pengguna bertanggung jawab untuk mematuhi hukum di negaranya.
