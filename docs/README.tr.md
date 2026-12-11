# AllStreams

**Yüzlerce film, dizi, anime ve canlı yayın sitesini tek pencerede toplayan; popup, yönlendirme ve reklamları engelleyen masaüstü tarayıcı.**

Electron tabanlıdır; Linux, Windows ve macOS'ta çalışır. Site listesi [fmhy.net/video](https://fmhy.net/video) kaynağından derlenmiştir.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Ana ekran](screenshots/main.png)

---

## İçindekiler

- [Öne çıkan özellikler](#öne-çıkan-özellikler)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Klavye kısayolları](#klavye-kısayolları)
- [Özellikler (ayrıntılı)](#özellikler-ayrıntılı)
- [Kurulum](#kurulum)
- [Geliştirme ve derleme](#geliştirme-ve-derleme)
- [Veri klasörü ve yedekleme](#veri-klasörü-ve-yedekleme)
- [Gizlilik](#gizlilik)
- [Proje yapısı](#proje-yapısı)
- [Site ekleme](#site-ekleme)
- [Yeni dil ekleme](#yeni-dil-ekleme)
- [Lisans](#lisans)

---

## Öne çıkan özellikler

| | |
|---|---|
| 🛡️ **Popup ve reklam koruması** | Yeni pencere/popup açma, yabancı sitelere yönlendirme ve reklam/izleyici istekleri engellenir. |
| 🔎 **Tüm sitelerde arama** | Bir film veya diziyi aynı anda yüzlerce sitede arar; sonuçlar site site ya da başlığa göre gruplanmış gösterilir; yıl, tür ve kategori filtreleri vardır. |
| 📍 **Nerede izlenir** | Bir TMDB eşleşmesi seç, o filmin hangi sitelerde olduğunu canlı gör; diğer sürümler ve devam filmleri dahil. |
| ⌨️ **Komut paleti** | `Ctrl+P` ile birkaç harf yazarak herhangi bir siteyi, kayıtlı filmi, oynatma listesini, geçmiş kaydını, profili veya komutu bul. |
| ⏯️ **Kaldığın yerden devam** | İzlenen her film/bölüm kaydedilir, video konumu 5 saniyede bir saklanır ve sayfa açılınca otomatik geri sarılır. |
| 📚 **Kütüphane** | “Sonra izle” listesi, farklı sitelerden öğeler içeren oynatma listeleri, izleme geçmişi ve izleme istatistikleri. |
| ⏭️ **Otomatik sonraki bölüm** | Bölüm sona yaklaşınca sonraki bölüm 10 saniyelik geri sayımdan sonra başlar. |
| 🌙 **Uyku zamanlayıcı** | 15–120 dakika sonra ya da geçerli video bitince videoyu duraklat (veya uygulamayı kapat). |
| ⭐ **Favoriler** | Favori siteler `Ctrl+1…9` ile tek tuşla açılır. |
| 🖼️ **Resim içinde resim ve mini oynatıcı** | Videoyu PiP penceresine al veya uygulamayı her zaman üstte duran küçük bir pencereye dönüştür. |
| 👥 **Profiller** | Her kişi için ayrı favoriler, kütüphane, geçmiş, ayarlar ve site oturumları (çerezler). |
| 🔒 **Çocuk kilidi** | Profil başına bir PIN ayarları korur ve seçilen site gruplarını gizler. |
| 🎨 **Temalar** | Koyu, açık veya sistemi takip et. |
| 🩺 **Site sağlık kontrolü** | Kapanan veya alan adı değiştiren siteleri tespit eder; taşınan siteyi tek tıkla yeni adrese günceller. |
| 🎬 **TMDB entegrasyonu** | Kendi TMDB anahtarınla aramalarda poster, yıl, puan ve özet gösterir. |
| 🌍 **26 dil** | Türkçe dahil 26 arayüz dili; sistem dili otomatik algılanır. |
| 💾 **Yedekleme** | Profil verilerini tek bir JSON dosyasına dışa aktar / geri yükle. |

---

## Ekran görüntüleri

### Çoklu site araması
Arama, favori sitelerden başlayıp tüm etkin sitelere yayılır. Grup filtreleri, son aramalar, yıl / tür / kategori filtreleri, “Siteye göre / Başlığa göre” görünümleri ve “nerede izlenir” görünümü bulunur.

![Arama](screenshots/search.png)

### Nerede izlenir
Bir TMDB eşleşmesine tıkla, arama sürerken hangi sitelerde olduğunu canlı gör. Başka yıllar ve devam filmleri etiketlenir. Yıl, tür ve kategori filtreleri sonuçların üstündedir; araç çubuğundaki 🌙 rozeti çalışan bir uyku zamanlayıcısını gösterir.

![Nerede izlenir](screenshots/where-to-watch.png)

### Komut paleti
`Ctrl+P`: birkaç harf yazıp bir siteye, kayıtlı filme, oynatma listesine, geçmiş kaydına, profile veya komuta geç.

![Komut paleti](screenshots/palette.png)

### Kütüphane
Devam et, Sonra izle, Geçmiş, İstatistikler ve oynatma listeleri.

![Kütüphane](screenshots/library.png)

### İzleme istatistikleri (açık tema)
Bu haftaki ve toplam izleme süresi, bitirilen videolar, gün serisi, son 7 gün ve en çok izlenen siteler.

![İstatistikler](screenshots/statistics.png)

### Ayarlar
Profiller, çocuk kilidi, dil, tema, açılış davranışı, eşzamanlı arama sayısı, uyku zamanlayıcı eylemi, otomatik sonraki bölüm, geçmiş, reklam engelleyici, site grupları, TMDB anahtarı, analitik ve yedekleme.

![Ayarlar](screenshots/settings.png)

### Çocuk kilidi
Profil başına bir PIN; kilitliyken seçilen gruplar gizlenir ve ayarlar PIN ister.

![Çocuk kilidi](screenshots/parental-lock.png)


---

## Klavye kısayolları

Uygulama menüsü gizlidir ama tüm kısayolları çalışır. macOS'ta `Ctrl` yerine `Cmd` kullanılır.

### Gezinme

| Kısayol | İşlev |
|---|---|
| `Alt + ←` | Geri |
| `Alt + →` | İleri |
| `F5` | Sayfayı yenile |
| `Ctrl + PageUp` | Önceki site |
| `Ctrl + PageDown` | Sonraki site |
| `F11` | Tam ekran |
| `F12` | Geliştirici araçları (DevTools; çocuk kilidi açıkken gizli) |

### Favoriler

| Kısayol | İşlev |
|---|---|
| `Ctrl + D` | Geçerli siteyi favorilere ekle / çıkar |
| `Ctrl + 1` … `Ctrl + 9` | 1.–9. favori siteyi aç |

### Arama, kütüphane ve oynatıcı

| Kısayol | İşlev |
|---|---|
| `Ctrl + P` | Komut paleti |
| `Ctrl + K` | Arama kutusuna odaklan |
| `Ctrl + L` | Kütüphane panelini aç / kapat |
| `Ctrl + S` | Geçerli sayfayı kaydet (Sonra izle / oynatma listesine ekle) |
| `Ctrl + Shift + ←` | Oynatma listesinde önceki öğe |
| `Ctrl + Shift + →` | Oynatma listesinde sonraki öğe |
| `Ctrl + Shift + P` | Resim içinde resim (PiP) |
| `Ctrl + Shift + M` | Mini oynatıcı |
| `Ctrl + Shift + S` | Uyku zamanlayıcı |

### Video oynatıcı

Site odaktayken sayfanın ana videosunda (iframe içinde olsa bile) çalışır:

| Kısayol | İşlev |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10 saniye ileri / geri sar |
| `Ctrl + ↑` / `Ctrl + ↓` | Sesi aç / kıs |
| `Ctrl + ]` / `Ctrl + [` | Hızlandır / yavaşlat (0,25× adımlarla) |
| `Ctrl + \` | Normal hız |
| `Ctrl + Space` | Oynat / duraklat |

### Pencereler

| Kısayol | İşlev |
|---|---|
| `Ctrl + ,` | Ayarlar |
| `F1` | Hakkında |
| `Esc` | Açık paneli / iletişim penceresini / paleti kapat, arama kutusundan veya “nerede izlenir” görünümünden çık |
| `Enter` | (Oynatma listesi yeniden adlandırılırken) kaydet |

### Araç çubuğu düğmeleri

| Düğme | İşlev |
|---|---|
| `←` `→` `⟳` `⌂` | Geri, ileri, yenile, sitenin ana sayfası |
| 🔍 Arama kutusu | Tüm sitelerde ara (açılır ok son aramaları gösterir) |
| `‹` site seçici `›` | Önceki site / site listesi / sonraki site |
| 📚 | Kütüphane |
| 🔖 | Bu sayfayı kaydet |
| ⧉ | Resim içinde resim |
| ▣ | Mini oynatıcı |
| 🌙 | Uyku zamanlayıcı (çalışırken kalan dakikayı gösterir) |
| ☆ / ★ | Favorilere ekle / çıkar |
| ⚙ | Ayarlar |

---

## Özellikler (ayrıntılı)

### Güvenlik ve reklam engelleme
- **Popup engelleme:** Sitelerin yeni pencere açma istekleri reddedilir; uygulamaya ait olmayan her pencere oluşur oluşmaz yok edilir.
- **Yönlendirme koruması:** Ana çerçevede yalnızca sitenin kendi alan adlarına (ve tanımlı yansı alan adlarına) gidilebilir; reklam yönlendirmeleri engellenir.
- **Anti-popup betiği:** Her sayfa ve iframe'e enjekte edilir; `window.open`, `alert`, `confirm`, `prompt` etkisizleştirilir, `target="_blank"` bağlantıları aynı sekmede açılır.
- **Reklam ve izleyici engelleyici:** [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList vb.) ile; ayarlardan kapatılabilir.
- **İzinler:** Yalnızca tam ekran ve imleç kilidi izinlidir; bildirim, konum, kamera vb. reddedilir.

### Çoklu site araması
- Favoriler önce, ardından diğer etkin siteler sırayla aranır.
- Aynı anda aranan site sayısı ayarlanabilir (1–12, varsayılan 6).
- Hangi grupların aranacağı arama ekranından seçilebilir.
- Sonuçlar **siteye göre** veya **başlığa göre birleştirilmiş** gösterilebilir.
- Aramalar oturum boyunca hafızada tutulur; aynı arama tekrarlanınca sonuçlar anında gösterilir. Son 30 arama listelenir (diske yazılmaz).
- Arama istendiği an durdurulabilir.
- **Filtreler:** yıl aralığı TMDB eşleşmelerine ve başlığında yıl bulunan site sonuçlarına uygulanır (yılı olmayan sonuçlar görünür kalır); tür (film / dizi) ve kategori TMDB eşleşmelerini filtreler.
- **Nerede izlenir:** bir TMDB eşleşmesine tıklayınca o filmi barındıran siteler listelenir ve arama sürerken canlı güncellenir. Önce tam eşleşmeler (aynı başlık, yıl ± 1) gelir, favoriler başta; ardından başka yıllar (yeniden çevrimler, “başka yıl” etiketli) ve devam filmleri (başlığı filmin adıyla başlayanlar, “ilgili” etiketli).
- Sonuçlarda sağ tık / menü ile öğe doğrudan Sonra izle veya bir oynatma listesine eklenebilir.

### Kaldığın yerden devam ve geçmiş
- Film/bölüm sayfaları (sitenin ana ve arama sayfaları hariç) geçmişe kaydedilir; başlık ve kapak görseli (`og:image`) alınır.
- Sayfadaki ana video (1 dakikadan uzun, iframe içinde olsa bile) bulunur ve konumu 5 saniyede bir kaydedilir.
- Sayfa yeniden açıldığında, 30 saniyeden ileri bir konum varsa video oraya sarılır ve “… konumundan devam ediliyor” bildirimi gösterilir.
- Geçmiş ayarlardan kapatılabilir; tek tek veya tamamen silinebilir.

### İzleme istatistikleri
- Kütüphane → İstatistikler: bu haftaki ve toplam izleme süresi, bitirilen videolar, gün serisi, son 7 günün çubuk grafiği ve en çok izlenen siteler.
- Yalnızca video oynarken ve geçmiş açıkken sayılır; yalnızca bu bilgisayarda saklanır (`stats.json`, yedeklere dahil) ve silinebilir.

### Komut paleti
- `Ctrl+P` her şeyin üzerinde bir arama kutusu açar: komutlar, siteler (önce favoriler), oynatma listeleri, sonra izle, son geçmiş ve profiller.
- Bulanık eşleştirme (“vmt” Vumeto'yu bulur), aksanlar yok sayılır; ilk satır her zaman “Tüm sitelerde ara: …” seçeneğini sunar.
- `↑` `↓` ile gezin, `Enter` ile çalıştır, `Esc` ile kapat.

### Kütüphane ve oynatma listeleri
- **Devam et:** Yarıda kalan içerikler.
- **Sonra izle:** Kaydedilen içerikler.
- **Geçmiş:** Tüm ziyaret edilen içerik sayfaları.
- **Oynatma listeleri:** Farklı sitelerden öğeler; oluşturma, yeniden adlandırma, silme, sürükle-bırak ile sıralama. Listeden oynatırken önceki/sonraki öğeye kısayolla geçilir.

### Siteler
- Film & dizi, anime, çizgi film, Asya dizileri, canlı TV, canlı spor, spor tekrarları, klasikler, film arşivleri, bağımsız yapımlar, izleme partileri ve daha fazlası olmak üzere gruplanmış **450+ site**.
- Gruplar veya tek tek siteler ayarlardan devre dışı bırakılabilir.
- **Açılışta:** ilk favori, son açılan site, son açılan sayfa veya listedeki ilk site.

### Site sağlık kontrolü
- Ayarlardan istenildiğinde ya da günde bir kez otomatik (açılıştan 1 dk sonra) çalışır.
- Her siteyi ayrı bir oturumla, 12 paralel istekle kontrol eder: **çalışıyor**, **kapalı** veya **taşınmış** (yabancı alan adına yönlendiriyor).
- Cloudflare korumalı siteler çalışıyor kabul edilir.
- Taşınan bir site tek tıkla yeni alan adına güncellenir.

### Oynatıcı
- **Resim içinde resim:** Sayfadaki ana video için yerel PiP; site izin vermezse otomatik olarak mini oynatıcıya geçer.
- **Mini oynatıcı:** Pencere küçülüp ekranın köşesinde her zaman üstte kalır; tekrar basınca eski boyutuna döner.
- **Klavye kontrolleri:** ana video için sarma, ses, hız ve oynat/duraklat (bkz. [Video oynatıcı](#video-oynatıcı)).
- **Otomatik sonraki bölüm:** bitişe 15 saniye kala sayfa ve oynatıcı çerçevelerinde “sonraki bölüm” bağlantısı aranır; iptal edilebilen veya atlanabilen (“Şimdi oynat”) 10 saniyelik geri sayımdan sonra bu bağlantıya gidilir. Ayarlardan kapatılabilir.
- **Uyku zamanlayıcı:** 15, 30, 45, 60, 90 veya 120 dakika ya da “Bu video bitince”; “+10 dk” süreyi uzatır. Bitmeden bir dakika önce bildirim gelir. Süre dolunca video duraklatılır ve tam ekrandan çıkılır ya da uygulama kapanır (ayar). Zamanlayıcı video sonunu beklerken ve tetiklendikten sonraki 5 dakika boyunca otomatik sonraki bölüm bekletilir.

### Profiller
- Her profilin kendi favorileri, kütüphanesi, geçmişi, ayarları ve **ayrı tarayıcı oturumu** (çerezler, site girişleri) vardır.
- Profil oluşturma, yeniden adlandırma ve silme ayarlardan yapılır; geçiş uygulamayı yeniden başlatır.
- Birden fazla profil varken pencere başlığında etkin profil adı görünür.

### Çocuk kilidi
- Ayarlar → Çocuk kilidi: geçerli profil için 4–8 haneli bir PIN belirle. Yalnızca tuzlanmış bir scrypt özeti saklanır.
- Kilitliyken: ayarlar (dolayısıyla profil silme ve yedekten geri yükleme de) PIN ister, seçilen site grupları her yerde (liste, menü, arama, palet) gizlenir ve DevTools kapalıdır.
- İsteğe bağlı: bu profil açılırken PIN iste (bir ebeveyn profili için).
- 5 yanlış denemeden sonra PIN istemi 30 saniye bekler. “Şimdi kilitle” kilidi açtıktan sonra yeniden kilitler.

### Temalar
- Ayarlar → Tema: Sistem, Koyu veya Açık. Tüm pencerelere aynı anda uygulanır; “Sistem” işletim sistemi ayarını canlı takip eder.

### TMDB
- Ayarlara kendi [TMDB](https://www.themoviedb.org/settings/api) API anahtarını (v3 key veya v4 read token) girersen aramalarda en fazla 12 film/dizi için poster, yıl, puan, türler ve özet gösterilir. Boş bırakılırsa TMDB kapalıdır.
- TMDB eşleşmeleri kategori filtresini ve “nerede izlenir” görünümünü etkinleştirir; tür adları uygulama dilinde gelir.

### Diller
Arapça, Çekçe, Almanca, Yunanca, İngilizce, İspanyolca, Farsça, Fransızca, Hintçe, Macarca, Endonezce, İtalyanca, Japonca, Korece, Felemenkçe, Lehçe, Portekizce, Rumence, Rusça, İsveççe, Tayca, **Türkçe**, Ukraynaca, Vietnamca, Basitleştirilmiş Çince ve Geleneksel Çince. Dil değişikliği yeniden başlatma gerektirmez.

---

## Kurulum

Derlenmiş paketlerden birini kullanın (`npm run dist` ile `dist/` klasörüne üretilir):

| Platform | Paket |
|---|---|
| Linux | `AllStreams-<sürüm>.AppImage` veya `.deb` |
| Windows | NSIS kurulum dosyası veya taşınabilir `.exe` |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Geliştirme ve derleme

Gereksinim: Node.js 20+ ve npm.

```bash
npm install          # bağımlılıkları kur
npm start            # geliştirme modunda çalıştır

npm run dist         # geçerli platform için paketle
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Çıktılar `dist/` klasörüne yazılır; uygulama simgesi `build/icon.png`'dir.

### Testler

```bash
npm test             # birim testleri (node --test)
npm run test:e2e     # Electron'da uçtan uca duman testi, ağ engelli, geçici veri klasörü
```

Ekranı olmayan Linux'ta uçtan uca testi `xvfb-run -a npm run test:e2e` ile çalıştırın.

GitHub Actions (`.github/workflows/build.yml`) iki test grubunu da çalıştırır, ardından Linux, Windows ve macOS paketlerini derler. `main` dalına push edildiğinde, `package.json` içindeki sürümün `v<sürüm>` etiketi henüz yoksa bir sürüm (release) yayımlanır (yayımlamak için sürümü artırın); bir `v*` etiketi push etmek de sürüm yayımlar.

### Ortam değişkenleri

| Değişken | Açıklama |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (isteğe bağlı) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API secret (isteğe bağlı) |
| `ALLSTREAMS_USER_DATA` | Başka bir veri klasörü kullan (testlerde kullanılır) |

İkisi de boşsa analitik tamamen kapalıdır ve kullanıcıya sorulmaz. Git'in yok saydığı `src/data/analytics.local.json` dosyasında da tutulabilirler (`{ "measurementId": "…", "apiSecret": "…" }`); CI'da `GA_MEASUREMENT_ID` ve `GA_API_SECRET` gizli değişkenlerinden gelirler.

---

## Veri klasörü ve yedekleme

Tüm veriler kullanıcı veri klasöründe saklanır (geliştirme ve paketlenmiş sürüm aynı klasörü kullanır):

| Platform | Konum |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Profil başına dosyalar: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Genel dosyalar: `profiles.json` (profiller ve çocuk kilidi PIN özetleri), `site-health.json`, `site-overrides.json` (taşınan site alan adları), `search-templates.json` (arama şablonu önbelleği), `analytics-id.json`.
Varsayılan profil klasörün kendisini kullanır; diğer profiller `profiles/<id>/` içinde bulunur.

**Yedekleme:** Ayarlar → Yedekleme → Dışa aktar… / İçe aktar…. Etkin profilin ayarları, favorileri, kütüphanesi, geçmişi ve istatistikleri `allstreams-backup-YYYY-MM-DD.json` dosyasına yazılır. Geri yükleme onay ister ve uygulamayı yeniden başlatır.

---

## Gizlilik

- Anonim kullanım istatistikleri için **Google Analytics 4** kullanılır. Bu **isteğe bağlıdır**: varsayılan olarak açıktır ve ayarlardan her an kapatılabilir. GA4 kimlikleri olmadan derlenen sürümler hiçbir şey göndermez.
- Gönderilenler: olay adları ve kaba değerler (site adı, sürüm, dil, platform), rastgele bir istemci kimliğiyle (UUID). İki dakikalık gerçek oynatmadan sonra film, **“Film adı (yıl)”** başlıklı bir sayfa görüntüleme olarak bir kez gönderilir (yıl sayfadan ya da anahtar girdiysen TMDB'den alınır); her seferinde yeni bir rastgele kimlikle ve gerçek adres yerine sabit bir adresle; böylece film adları sayılabilir ama sana veya birbirine asla bağlanamaz.
- Analitik istekleri, siteleri koruyan reklam engelleyiciden ayrı, kendi oturumunu kullanır.
- URL'ler ve arama metni **asla** gönderilmez. Arama geçmişi diske yazılmaz; izleme geçmişi ve istatistikler bu bilgisayarda kalır ve ayarlardan kapatılabilir.

---

## Proje yapısı

```
src/
├── main/                 Ana süreç (Electron)
│   ├── index.js          Giriş noktası, modülleri birbirine bağlar
│   ├── security.js       Popup / yönlendirme / reklam / pencere engelleme
│   ├── window.js         Ana pencere, site görünümü, paneller, mini oynatıcı
│   ├── navigation.js     Site açma, açılış sitesi, izinli URL kontrolü
│   ├── menu.js           Gizli menü ve klavye kısayolları
│   ├── catalog.js        Site listesi, favoriler, gruplar
│   ├── settings.js       Kullanıcı ayarları
│   ├── store.js          JSON dosya deposu ve profil klasörleri
│   ├── i18n.js           Çeviri yükleme ve tema
│   ├── lock.js           Çocuk kilidi (PIN özeti, kilitli gruplar)
│   ├── pin-prompt.js     PIN penceresi
│   ├── analytics.js      İsteğe bağlı anonim istatistik (GA4)
│   ├── features/         IPC: arama, kütüphane, geçmiş, oynatıcı, palet, uyku zamanlayıcı, sonraki bölüm, kilit, profiller, yedekleme, sağlık…
│   └── services/         Arama motoru, TMDB, site sağlığı, video bulma, sonraki bölüm, uyku zamanlayıcı, film başlıkları, veri depoları
├── preload/index.js      Arayüz sayfalarına güvenli API köprüsü
├── renderer/             Arayüz sayfaları: toolbar, search, library, palette, settings, PIN, about
├── data/sites.js         Site listesi
├── data/analytics.js     GA4 yapılandırması (kimlikler: ortam değişkeni veya analytics.local.json)
└── locales/*.json        26 dil dosyası
test/                     Birim testleri (*.test.js) ve uçtan uca test (e2e/smoke.js)
```

---

## Site ekleme

`src/data/sites.js` dosyasına bir satır ekleyin:

```js
{ group: "movies", name: "OrnekSite", url: "https://ornek.site/", domains: ["ornek.site", "ornek-yansi.to"] },
```

- `group`: grup kimliği; görünen adı dil dosyalarındaki `group_<id>` anahtarıdır.
- `domains`: sitenin kendisi ve yansı alan adları; yalnızca bunlara gezinmeye izin verilir.

---

## Yeni dil ekleme

1. `src/locales/en.json` dosyasını kopyalayıp `src/locales/<kod>.json` olarak kaydedin.
2. Değerleri çevirin (anahtarlar aynı kalmalı).
3. Uygulamayı yeniden başlatın; dil ayarlarda otomatik listelenir.

---

## Lisans

MIT

> AllStreams yalnızca bir tarayıcıdır; hiçbir içerik barındırmaz veya dağıtmaz. Listelenen üçüncü taraf sitelerin içeriğinden ve yasallığından ilgili siteler sorumludur. Bulunduğunuz ülkenin yasalarına uymak kullanıcının sorumluluğundadır.
