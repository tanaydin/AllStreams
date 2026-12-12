# AllStreams

**Yüzlerce film, dizi, anime ve canlı yayın sitesini tek pencerede toplayan; popup, yönlendirme ve reklamları engelleyen masaüstü tarayıcı.**

Electron tabanlıdır; Linux, Windows ve macOS'ta çalışır. Site listesi [fmhy.net/video](https://fmhy.net/video) kaynağından derlenmiştir.

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Ana ekran](screenshots/where-to-watch.png)

---

## İçindekiler

- [Öne çıkan özellikler](#öne-çıkan-özellikler)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Klavye kısayolları](#klavye-kısayolları)
- [Özellikler (ayrıntılı)](#özellikler-ayrıntılı)
- [Kurulum](#kurulum)
- [Güncellemeler](#güncellemeler)
- [Geliştirme ve derleme](#geliştirme-ve-derleme)
- [Veri klasörü, eşitleme ve yedekleme](#veri-klasörü-eşitleme-ve-yedekleme)
- [Gizlilik](#gizlilik)
- [Site ekleme](#site-ekleme)
- [Yeni dil ekleme](#yeni-dil-ekleme)
- [Lisans](#lisans)

---

## Öne çıkan özellikler

| | |
|---|---|
| 🛡️ **Popup ve reklam koruması** | Yeni pencere/popup açma, yabancı sitelere yönlendirme ve reklam/izleyici istekleri engellenir. |
| 🎞️ **Keşfet** | TMDB'den trend, popüler, yeni ve en beğenilen filmler ve diziler; ayrıca izlediklerine göre öneriler. |
| 🔎 **Tüm sitelerde arama** | Bir film veya diziyi aynı anda yüzlerce sitede arar; sonuçlar site site ya da başlığa göre gruplanmış gösterilir; yıl, tür ve kategori filtreleri vardır. |
| 📍 **Nerede izlenir** | Bir TMDB eşleşmesi seç, o filmin hangi sitelerde olduğunu canlı gör; diğer sürümler ve devam filmleri dahil; ayrıca filmi ülkende sunan resmî yayın servisleri de listelenir. |
| 🗂️ **Sekmeler** | Birden çok siteyi veya filmi yan yana açık tut; bir sonuca orta tıklayınca ya da `Ctrl`+tıklayınca yeni sekmede açılır. |
| ⌨️ **Komut paleti** | `Ctrl+P` ile birkaç harf yazarak herhangi bir siteyi, kayıtlı filmi, oynatma listesini, geçmiş kaydını, profili veya komutu bul. |
| ⏯️ **Kaldığın yerden devam** | İzlenen her film/bölüm kaydedilir, video konumu 5 saniyede bir saklanır ve sayfa açılınca otomatik geri sarılır. |
| 📚 **Kütüphane** | “Sonra izle” listesi, farklı sitelerden öğeler içeren oynatma listeleri, takip ettiğin diziler, izleme geçmişi ve izleme istatistikleri. |
| 📥 **İzleme listesi içe aktarma** | Letterboxd, IMDb veya Trakt izleme listeni (CSV) getir, her yapımı nerede izleyebileceğini bul. |
| 🔔 **Yeni bölümler** | Takip ettiğin diziler TMDB'de kontrol edilir; yeni bölüm kütüphanede etiketlenir ve bildirimle duyurulur. |
| 💬 **Alt yazı** | Yerel bir alt yazı dosyası yükle ya da OpenSubtitles'ta ara (kendi anahtarınla) ve herhangi bir sitenin videosunun üzerinde göster. |
| ⏩ **İntro atlama** | Sitenin kendi “İntroyu atla” düğmesine basar; `Ctrl+.` ile elle 85 saniye atlanır. |
| ✕ **Açılır pencereleri kapatma** | Sitenin kendiliğinden açılan pencerelerini kapatır (hoş geldin, Discord, yeni adres…); diğerlerini `Ctrl+Shift+X` kapatır. |
| 🎹 **Medya tuşları** | Klavyedeki veya kulaklıktaki oynat/duraklat, sonraki ve önceki tuşları videoyu kontrol eder; uygulama arka plandayken bile. |
| ⏭️ **Otomatik sonraki bölüm** | Jenerik sırasında sonraki bölüm 10 saniyelik geri sayımdan sonra başlar; sayfada sonraki bölüm düğmesi yoksa sonraki bölümün adresi denenir. |
| 🔊 **Ses yükseltme ve dengeleme** | `Ctrl+↑` %100'ü geçince sessiz videoları %300'e kadar yükseltir; dengeleme sessiz diyalogları yükseltir, gürültülü sahneleri kısar. |
| 🎌 **Anime listesi eşitleme** | Anime sitelerinde bitirilen bölümler AniList veya MyAnimeList'te izlendi olarak işaretlenir. |
| 🌐 **Güvenli DNS ve proxy** | HTTPS üzerinden DNS (Cloudflare, Google, Quad9, AdGuard ya da kendi sunucun) DNS düzeyindeki engelleri aşar; site trafiği bir HTTP / SOCKS proxy üzerinden geçebilir. |
| 🤖 **Uzaktan kumanda (MCP)** | Bu bilgisayardaki Claude ve diğer MCP istemcileri arama yapabilir, sayfa açabilir, sekme değiştirebilir ve oynatıcıyı kontrol edebilir. |
| 🔗 **allstreams:// bağlantıları** | Herhangi bir sayfanın bağlantısını kopyala; başka bir yerde açınca AllStreams'te yeni bir sekmede açılır. |
| 🌙 **Uyku zamanlayıcı** | 15–120 dakika sonra ya da geçerli video bitince videoyu duraklat (veya uygulamayı kapat). |
| ⭐ **Favoriler** | Favori siteler `Ctrl+1…9` ile tek tuşla açılır. |
| 🖼️ **Resim içinde resim ve mini oynatıcı** | Videoyu PiP penceresine al veya uygulamayı her zaman üstte duran küçük bir pencereye dönüştür. |
| 👥 **Profiller** | Her kişi için ayrı favoriler, kütüphane, geçmiş, ayarlar ve site oturumları (çerezler). |
| 🔒 **Çocuk kilidi** | Profil başına bir PIN ayarları korur ve seçilen site gruplarını gizler. |
| 🎨 **Temalar** | Koyu, açık veya sistemi takip et. |
| 🩺 **Site sağlık kontrolü** | Kapanan veya alan adı değiştiren siteleri tespit eder; taşınan siteyi tek tıkla yeni adrese günceller. |
| 🎬 **TMDB entegrasyonu** | Kendi TMDB anahtarınla aramalarda poster, yıl, puan ve özet gösterir. |
| 🌍 **26 dil** | Türkçe dahil 26 arayüz dili; sistem dili otomatik algılanır. |
| ☁️ **Eşitleme** | Favorileri, kütüphaneyi, geçmişi ve ayarları Dropbox, iCloud Drive, OneDrive veya Syncthing ile eşitlenen bir klasör üzerinden bilgisayarlarında aynı tut. |
| 💾 **Yedekleme** | Profil verilerini tek bir JSON dosyasına dışa aktar / geri yükle. |
| 🔄 **Güncellemeler** | Uygulama yeni sürümleri GitHub'dan denetler, nelerin değiştiğini gösterir ve onay verirsen kendini uygulamanın içinden günceller. Site listesi yeni sürüm gerektirmeden güncellenir. |

---

## Ekran görüntüleri

### Ana ekran
Aramadan açılan film sayfası: popup'lar, yönlendirmeler ve reklamlar engellenir; araç çubuğunda arama kutusu, site seçici, kütüphane, kaydet, resim içinde resim, mini oynatıcı, alt yazı, uyku zamanlayıcı ve favoriler bulunur.

![Ana ekran](screenshots/main.png)

### Çoklu site araması
Arama, favori sitelerden başlayıp tüm etkin sitelere yayılır. Grup filtreleri, son aramalar, yıl / tür / kategori filtreleri, “Siteye göre / Başlığa göre” görünümleri ve “nerede izlenir” görünümü bulunur.

![Arama](screenshots/search.png)

### Nerede izlenir
Bir TMDB eşleşmesine tıkla, arama sürerken hangi sitelerde olduğunu her sitenin yanıt süresiyle birlikte canlı gör. Başka yıllar ve devam filmleri etiketlenir. Yıl, tür ve kategori filtreleri sonuçların üstündedir.

![Nerede izlenir](screenshots/where-to-watch.png)

### Komut paleti
`Ctrl+P`: birkaç harf yazıp bir siteye, kayıtlı filme, oynatma listesine, geçmiş kaydına, profile veya komuta geç.

![Komut paleti](screenshots/palette.png)

### Kütüphane
Devam et (kalınan konumla), Sonra izle, Geçmiş, Diziler, Keşfet, İstatistikler ve oynatma listeleri.

![Kütüphane](screenshots/library.png)

### Diziler
İzlediğin her dizi; son bölümü, "Sıradaki bölüm" düğmesi ve daha yeni bir bölüm yayınlandığında "Yeni" etiketiyle (TMDB).

![Diziler](screenshots/series.png)

### Yayın takvimi
Dizilerinin son bir haftada çıkan ve önümüzdeki iki ayda çıkacak bölümleri, gün gün.

![Yayın takvimi](screenshots/calendar.png)

### Keşfet
İzleme geçmişinden oluşturulan "Sana özel" öneriler; ayrıca TMDB'den trend, popüler, yeni ve en yüksek puanlı listeler.

![Keşfet](screenshots/discover.png)

### İzleme istatistikleri (açık tema)
Bu haftaki ve toplam izleme süresi, bitirilen videolar, gün serisi, son 7 gün ve en çok izlenen siteler.

![İstatistikler](screenshots/statistics.png)

### Ayarlar
Yan gezinme çubuğuyla kartlar halinde gruplanmıştır: Genel (profiller, dil, tema, açılış), Oynatma, Arama ve servisler (eşzamanlı arama sayısı, TMDB ve OpenSubtitles anahtarları), Siteler (gruplar, tek tek siteler, sağlık kontrolü), Gizlilik ve güvenlik (geçmiş, istatistikler, çocuk kilidi), Veri ve eşitleme (eşitleme klasörü, yedekleme) ve Güncellemeler.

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
| `Alt + ←` | Geri (arama sonuçlarından açılan bir sayfanın başındayken: sonuçlara dön) |
| `Alt + →` | İleri |
| `F5` | Sayfayı yenile |
| `Ctrl + PageUp` | Önceki site |
| `Ctrl + PageDown` | Sonraki site |
| `Ctrl + T` | Yeni sekme (geçerli siteyle) |
| `Ctrl + W` | Sekmeyi kapat |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Sonraki / önceki sekme |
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
| `Ctrl + Shift + U` | Alt yazı |
| `Ctrl + Shift + X` | Öndeki açılır pencereyi kapat |
| `Ctrl + Shift + N` | Ses dengelemeyi aç / kapat |

### Video oynatıcı

Site odaktayken sayfanın ana videosunda (iframe içinde olsa bile) çalışır:

| Kısayol | İşlev |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | 10 saniye ileri / geri sar |
| `Ctrl + ↑` / `Ctrl + ↓` | Sesi aç / kıs; %100'ün üstünde ses %300'e kadar yükseltilir |
| `Ctrl + ]` / `Ctrl + [` | Hızlandır / yavaşlat (0,25× adımlarla) |
| `Ctrl + \` | Normal hız |
| `Ctrl + Space` | Oynat / duraklat |
| `Ctrl + .` | 85 saniye atla (intro) |

Klavyenin ve kulaklığın medya tuşları da çalışır, AllStreams arka plandayken bile (sayfada video olduğu sürece): **oynat/duraklat**, **sonraki** (oynatma listesindeki sonraki öğe, yoksa sayfanın sonraki bölümü) ve **önceki** (oynatma listesindeki önceki öğe, yoksa 10 saniye geri).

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
| ↩ Sonuçlar | Arama sonuçlarına dön (sonuçlardan açılan bir sayfada görünür) |
| `‹` site seçici `›` | Önceki site / site listesi / sonraki site |
| ＋ | Yeni sekme |
| 📚 | Kütüphane |
| 🔖 | Bu sayfayı kaydet |
| ⧉ | Resim içinde resim |
| ▣ | Mini oynatıcı |
| 💬 | Alt yazı |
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
- Favoriler önce, ardından diğer etkin siteler aranır; bu bilgisayarda en iyi çalışanlar önce gelir: bir sitenin ne sıklıkla yanıt verdiği, sonuç bulup bulmadığı ve ne kadar hızlı olduğu önceki aramalardan öğrenilir (son aramalar daha ağır basar). Bir sitenin sayılarını görmek için fareyi adının üzerine getir.
- Aynı anda aranan site sayısı ayarlanabilir (1–32, varsayılan 6; değişiklik süren aramaya da uygulanır).
- Hangi grupların aranacağı arama ekranından seçilebilir.
- Sonuçlar **siteye göre** veya **başlığa göre birleştirilmiş** gösterilebilir.
- Aynı arama tekrarlanınca sonuçlar anında gösterilir. Son 30 arama, arama ekranında listelenir; birine tıklayınca sonuçlarına geri dönülür. **Aramaları hatırla** (Ayarlar → Gizlilik ve güvenlik, varsayılan olarak açık) ile tamamlanan son 20 arama ve sonuçları uygulama kapandıktan sonra da saklanır; bu ayarı kapatmak ya da “Temizle” onları siler.
- **Sonuçlara dönüş:** sonuçlardan açılan bir sayfada araç çubuğunda “↩ Sonuçlar” görünür; o sayfanın ilk adımında `Alt+←` de oraya döner: sonuçlar, filtreler ve kaydırma konumu bıraktığın gibidir.
- Bir sonuca orta tıklarsan ya da `Ctrl`+tıklarsan yeni sekmede açılır ve sonuçlar önünde kalır.
- Arama istendiği an durdurulabilir.
- **Şu an izlenen:** boş arama kutusu, site sayfasında açık olan film ya da dizinin adını seçili olarak önerir: Enter onu diğer sitelerde arar, yazmaya başlamak onu siler.
- **Filtreler:** yıl aralığı TMDB eşleşmelerine ve başlığında yıl bulunan site sonuçlarına uygulanır (yılı olmayan sonuçlar görünür kalır); tür (film / dizi) ve kategori TMDB eşleşmelerini filtreler.
- **Nerede izlenir:** bir TMDB eşleşmesine tıklayınca o filmi barındıran siteler listelenir ve arama sürerken canlı güncellenir. Önce tam eşleşmeler (aynı başlık, yıl ± 1) gelir, favoriler başta; ardından başka yıllar (yeniden çevrimler, “başka yıl” etiketli) ve devam filmleri (başlığı filmin adıyla başlayanlar, “ilgili” etiketli).
- **Resmî servisler:** “Nerede izlenir” görünümü, yapımı ülkende sunan yayın servislerini de listeler (abonelik, ücretsiz, reklamlı, kiralama, satın alma) ve TMDB bağlantısı verir. Veriler TMDB üzerinden JustWatch'tan gelir; ülke, sistemin bölge ayarından alınır. TMDB anahtarın gerekir; ayarlardan kapatılabilir.
- Sonuçlarda sağ tık / menü ile öğe doğrudan Sonra izle veya bir oynatma listesine eklenebilir.

### Keşfet
- Kütüphane → Keşfet: Size özel (izlediklerinden öneriler), Trend, Popüler, Yeni ve En beğenilen; filmler veya diziler için, tür filtresiyle. TMDB anahtarın gerekir.
- Bir başlığa tıklayınca nerede izlenebileceğini görürsün.

### Diziler
- Bölüm sayfaları tanınır (S02E05, “2. sezon 5. bölüm”...) ve dizi, izlenen son bölüm ve sonraki bölümün bağlantısıyla birlikte Kütüphane → Diziler altında listelenir.
- **Yeni bölümler:** TMDB anahtarı varsa takip ettiğin diziler günde birkaç kez kontrol edilir. Kaldığın bölümden daha yeni bir bölüm yayınlandığında Kütüphane → Diziler altında “Yeni” olarak etiketlenir ve bir kez bildirim gösterilir. Ayarlardan kapatılabilir.
- **Yayın takvimi:** Kütüphane → Takvim, takip ettiğin dizilerin son bir haftada çıkan ve önümüzdeki iki ayda çıkacak bölümlerini gün gün listeler (TMDB verisi, yeni bölüm kontrolünü kullanır). Çıkmış bir bölüm kaldığın yerden açılır.

### Alt yazı
- `Ctrl+Shift+U` veya 💬: yerel bir `.srt` / `.vtt` dosyası yükle ya da kendi API anahtarınla [OpenSubtitles](https://www.opensubtitles.com/consumers)'ta ara ve alt yazıyı, iframe içinde olsa bile sayfadaki videonun üzerinde göster. Zamanlama kaydırılabilir.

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
- **İzleme listesi:** Letterboxd, IMDb veya Trakt izleme listenin CSV dışa aktarımını içe aktar (başlık ve yıl sütunları okunur, tekrar edenler atlanır). Bir başlığa tıklayınca “Nerede izlenir” görünümünde tüm sitelerde aranır.

### Siteler
- Film & dizi, anime, çizgi film, Asya dizileri, canlı TV, canlı spor, spor tekrarları, klasikler, film arşivleri, bağımsız yapımlar, izleme partileri ve daha fazlası olmak üzere gruplanmış **480+ site**.
- Gruplar veya tek tek siteler ayarlardan devre dışı bırakılabilir.
- **Açılışta:** ilk favori, son açılan site, son açılan sayfa veya listedeki ilk site.
- **Liste kendini günceller:** kurulu uygulamalar `src/data/sites.js` dosyasını 6 saatte bir GitHub'dan indirir (veri olarak okunur, asla çalıştırılmaz, kayıt kayıt denetlenir) ve yeni listeyi yeniden başlatmadan hemen kullanır; yeni sürüm gerekmez.
- **Haftalık kontrol:** bir GitHub Actions iş akışı her pazartesi listeyi [fmhy.net/video](https://fmhy.net/video) ile karşılaştırır, her siteyi yoklar ve yeni siteleri ekleyen, değişen alan adlarını taşıyan ve ölü siteleri kaldıran bir pull request açar.

### Site sağlık kontrolü
- Ayarlardan istenildiğinde ya da günde bir kez otomatik (açılıştan 1 dk sonra) çalışır.
- Her siteyi ayrı bir oturumla, 24 paralel istekle kontrol eder: **çalışıyor**, **kapalı** veya **taşınmış** (yabancı alan adına yönlendiriyor).
- Cloudflare korumalı siteler çalışıyor kabul edilir.
- Taşınan bir site tek tıkla yeni alan adına güncellenir.
- Her sitenin yanıt süresi (yönlendirmeler dahil) yanında gösterilir: 1 sn altı yeşil, 3 sn üstü turuncu. Yanıt vermeyen ya da taşınmış siteler tek tıkla kapatılabilir; 10 saniye boyunca geri alınabilir.

### Oynatıcı
- **Resim içinde resim:** Sayfadaki ana video için yerel PiP; site izin vermezse otomatik olarak mini oynatıcıya geçer.
- **Mini oynatıcı:** Pencere küçülüp ekranın köşesinde her zaman üstte kalır; tekrar basınca eski boyutuna döner.
- **Klavye kontrolleri:** ana video için sarma, ses, hız ve oynat/duraklat (bkz. [Video oynatıcı](#video-oynatıcı)).
- **Ses yükseltme:** `Ctrl+↑` %100'deyken Web Audio ile %125, %150… diye %300'e kadar devam eder; `Ctrl+↓` önce yükseltmeyi geri alır. Başka bir adresten buna izin vermeden (CORS) yayın yapan oynatıcılara dokunulmaz, çünkü yükseltme onları sessizleştirirdi; bunu bir bildirim söyler.
- **Ses dengeleme:** Ayarlar → Oynatma → Ses seviyesini dengele (ya da `Ctrl+Shift+N`) videoyu bir sıkıştırıcıdan (compressor) geçirir: sessiz diyaloglar daha yüksek, patlamalar daha alçak. Varsayılan olarak kapalıdır.
- **İntro atlama:** sitenin kendi “İntroyu atla” (özet, jenerik) düğmesine otomatik basılır; `Ctrl+.` ile elle 85 saniye atlanır. Ayarlardan kapatılabilir.
- **Açılır pencereleri kapatma:** sitenin kendiliğinden açtığı pencereler (hoş geldin, Discord / Telegram, yeni adres, reklam engelleyici uyarıları) kendi kapatma düğmesiyle kapatılır; sizin açtığınız pencerelere, oynatıcıya ve arama kutularına dokunulmaz, dışarı götüren bağlantılara asla tıklanmaz. Ayarlardan kapatılabilir. `Ctrl+Shift+X` (komut paletinde de var) öndeki açılır pencereyi elle kapatır, otomatik kontrolün dokunmadığı bir pencere olsa bile; kapatma düğmesi işe yaramazsa pencere gizlenir. Videonun üstüne yerleştirilen bir katman (oynatıcının üzerindeki reklam ya da duyuru) da kendi kapatma düğmesiyle kapatılır; oynatıcının kendi düğmelerine asla dokunulmaz.
- **Medya tuşları:** klavyede veya kulaklıkta oynat/duraklat, sonraki ve önceki (bkz. [Video oynatıcı](#video-oynatıcı)).
- **Otomatik sonraki bölüm:** sona yaklaşınca sayfa ve oynatıcı çerçevelerinde “sonraki bölüm” bağlantısı aranır; iptal edilebilen veya atlanabilen (“Şimdi oynat”) 10 saniyelik geri sayımdan sonra bu bağlantıya gidilir. Bölüm sayfalarında geri sayım jenerik sırasında başlar: varsayılan olarak bitişe 60 saniye kala (Ayarlar → Oynatma → Sonraki bölüm geri sayımı: en sonda, 30, 60, 90 veya 120 saniye); diğer videolar son 15 saniyeyi bekler. Sayfada sonraki bölüm bağlantısı yoksa sonraki bölümün adresi geçerli adresten tahmin edilir (bölüm numarası + 1) ve yalnızca site bu adrese yanıt verirse önerilir. Jenerik sırasında ayrılsan da bölüm izlenmiş sayılır. Ayarlardan kapatılabilir.
- **Uyku zamanlayıcı:** 15, 30, 45, 60, 90 veya 120 dakika ya da “Bu video bitince”; “+10 dk” süreyi uzatır. Bitmeden bir dakika önce bildirim gelir. Süre dolunca video duraklatılır ve tam ekrandan çıkılır ya da uygulama kapanır (ayar). Zamanlayıcı video sonunu beklerken ve tetiklendikten sonraki 5 dakika boyunca otomatik sonraki bölüm bekletilir.

### Sekmeler
- `Ctrl+T` ya da ＋ geçerli siteyle yeni bir sekme açar; bir arama sonucuna, kütüphane öğesine veya diziye orta tıklamak ya da `Ctrl`+tıklamak onu yeni sekmede açar. En fazla 10 sekme.
- Birden çok sekme varken araç çubuğunun altında bir sekme şeridi belirir: geçmek için tıkla, kapatmak için orta tıkla ya da ✕'e bas (`Ctrl+W`), aralarında `Ctrl+Tab` / `Ctrl+Shift+Tab` ile geçiş yap. Tek sekmeyle pencere eskisi gibi görünür.
- Bir sekmeden ayrılınca videosu duraklatılır. Geri kalan her şey (izlemeye devam, geçmiş, alt yazı, sonraki bölüm, intro atlama) öndeki sekmeyi izler.
- Her sekme yalnızca kendi sitesinin alan adlarına gider.

### allstreams:// bağlantıları
- 🔖 kaydetme menüsünde **AllStreams bağlantısını kopyala** vardır: `allstreams://open?url=…`. AllStreams kurulu bir bilgisayarda tarayıcıda ya da bir sohbette açılınca sayfayı yeni bir sekmede açar.
- Ayrıca `allstreams://search?q=…` (tüm sitelerde ara) ve `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` (“nerede izlenir”).
- Yalnızca listedeki sitelerin sayfaları açılır; çocuk kilidiyle gizlenen bir site açılmaz.

### Ağ
- **Güvenli DNS:** Ayarlar → Ağ → Güvenli DNS (HTTPS üzerinden DNS): Cloudflare, Google, Quad9, AdGuard (reklam alan adlarını da engeller) ya da kendi DNS-over-HTTPS adresin. Site adresleri böylece şifreli olarak sorgulanır; bu da internet sağlayıcısının DNS engellerini aşar. Tüm uygulamaya bir anda uygulanır.
- **Proxy:** http, https, socks4 veya socks5 ile `scheme://host:port` (örneğin Tor için `socks5://127.0.0.1:9050`). Sitelerin, aramanın, site kontrolünün, TMDB'nin ve güncellemelerin trafiğini taşır. Boş = doğrudan bağlantı.

### Uzaktan kumanda (MCP)
- Ayarlar → Ağ → **Uzaktan kumanda (MCP)** yerleşik bir [MCP](https://modelcontextprotocol.io) sunucusu başlatır; böylece Claude (Claude Code, Claude Desktop) ya da başka bir MCP istemcisi uygulamayı yönetebilir: “Dune'u bul ve oynat”, “duraklat”, “bu bölümün ne kadarı kaldı?”.
- Bağlantı **HTTPS**'tir ve bu bilgisayarda oluşturulan bir sertifika kullanır (veri klasöründe `mcp-cert.pem`; SHA-256 parmak izi ayarlarda “Sertifika” altında gösterilir). Claude Code'un ona `NODE_EXTRA_CA_CERTS` ile güvenmesi gerekir.
- **Claude Code komutunu kopyala** iki satır kopyalar, örneğin Linux / macOS'ta:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  İlk satırı kabuk profiline koy (`~/.bashrc`, `~/.zshrc`; Windows'ta bu bir kez çalıştırılan bir `setx` satırıdır), yeni bir terminal aç ve ikinci satırı çalıştır. `NODE_EXTRA_CA_CERTS`'i zaten başka bir sertifika için kullanıyorsan iki sertifikayı tek bir dosyada birleştir.
- Araçlar:

  | Araç | Ne yapar |
  |---|---|
  | `search` | Tüm sitelerde arar ve bulunan sayfaları döndürür (başlık, site, URL) |
  | `open` | Sonuçlardan / kütüphaneden bir sayfayı ya da adıyla bir siteyi açar; istenirse yeni sekmede |
  | `tabs` | Sekmeleri listeler, aralarında geçer, açar ve kapatır |
  | `player` | Oynat, duraklat, sar, ses (yükseltme dahil), hız, sonraki bölüm, resim içinde resim, mini oynatıcı |
  | `now_playing` | Etkin sekme: site, başlık, adres, sezon / bölüm, konum ve süre |
  | `library` | İzlemeye devam, sonra izle, diziler (sonraki bölümün adresiyle), geçmiş, oynatma listeleri |
  | `subtitles` | OpenSubtitles'ta arar (kendi anahtarınla), birini videonun üzerinde gösterir, alt yazıyı kapatır |
  | `sleep_timer` | Uyku zamanlayıcıyı başlatır, “bu video bitince” olarak ayarlar, iptal eder ya da durumunu okur |
- **Güvenlik:** varsayılan olarak kapalıdır. Yalnızca `127.0.0.1` üzerinde, TLS ile dinler; her istek token gerektirir (**Yeni token** onu yeniler), ana bilgisayar (host) olarak bu bilgisayarı belirtmelidir ve bir web sayfasından gelemez (tarayıcı istekleri reddedilir). Yalnızca listedeki siteler açılır, rastgele bir adres asla açılmaz; çocuk kilidiyle gizlenen gruplar hiçbir yanıtta yer almaz ve açılamaz; ayarlar, profiller ve PIN bu yolla değiştirilemez. Her komut uygulamada bir bildirim gösterir.
- Başka bir bilgisayardan: portu SSH ile yönlendir (`ssh -L 7884:127.0.0.1:7884 <this computer>`) ve aynı komutu orada kullan.

### Anime listesi eşitleme
- Ayarlar → Arama ve servisler → Anime listesi eşitleme: AniList ve / veya MyAnimeList'i bağla. **Anime** grubundaki bir sitede bir bölüm sonuna kadar izlenince (ya da sonrakine geçmek için jenerik sırasında ayrılınca) listende izlendi olarak işaretlenir: ilerleme yalnızca ileri gider, bitmiş bir diziye dokunulmaz ve son bölüm diziyi tamamlandı olarak işaretler.
- Dizi, başlık ve sezona göre sıkı biçimde eşleştirilir; eşleşme kesin değilse hiçbir şey değiştirilmez.
- Her servis bir API istemci kimliği (client ID) ister: AniList için anilist.co/settings/developer (yönlendirme adresi `https://anilist.co/api/v2/oauth/pin`), MyAnimeList için myanimelist.net/apiconfig (tür “other”, yönlendirme adresi `http://localhost/allstreams`). Giriş, uygulamanın küçük bir penceresinde yapılır.
- Erişim anahtarları (token) bu bilgisayarda kalır (`accounts.json`, mümkünse sistem anahtarlığıyla şifrelenir) ve yedeklere ya da eşitleme dosyasına girmez.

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

Sisteminize uygun paketi [son sürümden](https://github.com/tanaydin/AllStreams/releases/latest) indirin:

| Platform | Paket |
|---|---|
| Linux | `AllStreams-<sürüm>-linux-x86_64.AppImage` veya `.deb` |
| Windows | `AllStreams-<sürüm>-win-setup-x64.exe` (kurulum dosyası; arm64 de var) veya `-win-portable.exe` |
| macOS | `AllStreams-<sürüm>-mac-arm64.dmg` (Apple silicon) veya `-mac-x64.dmg` (Intel) |

Homebrew ile macOS:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Scoop veya winget ile Windows:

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

macOS uygulaması henüz noter onaylı (notarized) değil: macOS uygulamanın hasarlı olduğunu söylerse bir kez `xattr -dr com.apple.quarantine /Applications/AllStreams.app` çalıştırın.

---

## Güncellemeler

- Uygulama açılışta ve günde bir kez GitHub'a en son sürümü sorar (Ayarlar → Güncellemeler'den kapatılabilir; oradaki, Hakkında penceresindeki ve menüdeki “Güncellemeleri denetle” hemen denetler). Bildirim sürüm notlarını gösterir ve Güncelle / Sonra / Bu sürümü atla / İndirme sayfası seçeneklerini sunar.
- **Windows kurulum sürümü ve Linux AppImage** güncellemeyi arka planda indirir ve yeniden başlatınca kurar.
- **macOS, `.deb` ve taşınabilir `.exe`** de uygulamanın içinden güncellenir: yeni paket indirilir; macOS uygulaması ve `.exe` uygulama kapanınca değiştirilip yeniden açılır (yazma izni olmayan bir klasörde sistem yönetici parolası sorar; doğrudan İndirilenler'den çalıştırılan uygulama Uygulamalar klasörüne kurulur), `.deb` sistem parolanı sorduktan sonra kurulur. Güncelleme kurulamazsa uygulama Tekrar dene ya da indirme sayfası seçeneklerini sunar; Homebrew ile `brew upgrade --cask allstreams` da çalıştırabilirsiniz.
- **Site listesi** her platformda yeni sürüm gerektirmeden güncellenir (bkz. [Siteler](#siteler)).

---

## Geliştirme ve derleme

Gereksinim: Node.js 20+ ve npm. Pull request göndermeden önce [CONTRIBUTING.md](../CONTRIBUTING.md) dosyasına göz atın.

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

GitHub Actions (`.github/workflows/build.yml`) iki test grubunu da çalıştırır, ardından Linux, Windows ve macOS paketlerini derler. `main` dalına push edildiğinde, `package.json` içindeki sürümün `v<sürüm>` etiketi henüz yoksa bir sürüm (release) yayımlanır (yayımlamak için sürümü artırın); bir `v*` etiketi push etmek de sürüm yayımlar. Sürüm notları “Release x.y.z” commit mesajından ve önceki etiketten bu yana yapılan commit'lerden (`scripts/release-notes.sh`) oluşturulur, ardından Homebrew tap'i, Scoop bucket'ı ve winget güncellenir ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` haftalık site listesi kontrolünü çalıştırır (`node scripts/site-report.js`; listeyi yerelde düzenlemek için `--apply` ekleyin).

### Ortam değişkenleri

| Değişken | Açıklama |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (isteğe bağlı) |
| `ALLSTREAMS_GA_SECRET` | GA4 Measurement Protocol API secret (isteğe bağlı) |
| `ALLSTREAMS_USER_DATA` | Başka bir veri klasörü kullan (testlerde kullanılır) |

İkisi de boşsa analitik tamamen kapalıdır ve kullanıcıya sorulmaz. Git'in yok saydığı `src/data/analytics.local.json` dosyasında da tutulabilirler (`{ "measurementId": "…", "apiSecret": "…" }`); CI'da `ALLSTREAMS_GA_ID` ve `ALLSTREAMS_GA_SECRET` gizli değişkenlerinden gelirler.

---

## Veri klasörü, eşitleme ve yedekleme

Tüm veriler kullanıcı veri klasöründe saklanır (geliştirme ve paketlenmiş sürüm aynı klasörü kullanır):

| Platform | Konum |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Profil başına dosyalar: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (hatırlanan aramalar), `accounts.json` (AniList / MyAnimeList girişi; asla eşitlenmez ve yedeklenmez).
Genel dosyalar: `profiles.json` (profiller ve çocuk kilidi PIN özetleri), `site-list.json` (GitHub'dan indirilen site listesi), `site-health.json`, `site-overrides.json` (taşınan site alan adları), `search-templates.json` (arama şablonu önbelleği), `sync.json` (bu bilgisayarın eşitleme klasörü), `analytics-id.json`, `mcp.json` (bu bilgisayarın uzaktan kumanda token'ı), `mcp-cert.pem` / `mcp-key.pem` (HTTPS sertifikası ve özel anahtarı, bu bilgisayarda oluşturulur).
Varsayılan profil klasörün kendisini kullanır; diğer profiller `profiles/<id>/` içinde bulunur.

**Eşitleme:** Ayarlar → Veri ve eşitleme → Klasör seç…: her bilgisayarda Dropbox, iCloud Drive, OneDrive, Syncthing veya benzeri bir servisin eşitlediği bir klasör seç. Etkin profilin favorileri, kütüphanesi, geçmişi, dizileri, istatistikleri ve ayarları değiştikçe oraya `AllStreams-sync.json` olarak yazılır (diğer profiller: `AllStreams-sync-<ad>.json`). Bir bilgisayar, başka bir bilgisayarın yazdığı daha yeni veriler bulduğunda bunları yüklemeyi (uygulama yeniden başlar) ya da kendi verilerini korumayı sorar. Son site ve sayfa her bilgisayarda ayrı tutulur.

**Yedekleme:** Ayarlar → Veri ve eşitleme → Yedekleme → Dışa aktar… / İçe aktar…. Etkin profilin ayarları, favorileri, kütüphanesi, geçmişi ve istatistikleri `allstreams-backup-YYYY-MM-DD.json` dosyasına yazılır. Geri yükleme onay ister ve uygulamayı yeniden başlatır.

---

## Gizlilik

- Anonim kullanım istatistikleri için **Google Analytics 4** kullanılır. Bu **isteğe bağlıdır**: varsayılan olarak açıktır ve ayarlardan her an kapatılabilir. GA4 kimlikleri olmadan derlenen sürümler hiçbir şey göndermez.
- Gönderilenler: olay adları ve kaba değerler (site adı, sürüm, dil, platform), rastgele bir istemci kimliğiyle (UUID). İki dakikalık gerçek oynatmadan sonra film, **“Film adı (yıl)”** başlıklı bir sayfa görüntüleme olarak bir kez gönderilir (yıl sayfadan ya da anahtar girdiysen TMDB'den alınır); her seferinde yeni bir rastgele kimlikle ve gerçek adres yerine sabit bir adresle; böylece film adları sayılabilir ama sana veya birbirine asla bağlanamaz.
- **Ülke:** IP adresinden değil, sistemin bölge ayarından alınır (örneğin `TR`); kullanım olayları ve hata raporlarıyla gönderilir, film adlarıyla asla gönderilmez.
- **Hata raporları** aynı onayla gönderilir: yakalanmamış hatalar ve çöken süreçler `app_error` olayları olarak gönderilir; içerikleri hata türü, dosya yollarından, adreslerden, e-posta adreslerinden ve kimliklerden arındırılmış ilk satırı, hatanın uygulama kodunda nerede oluştuğu, sürüm ve platformdur. Aynı hata her çalıştırmada bir kez gönderilir, çalıştırma başına en fazla 10 hata.
- Analitik istekleri, siteleri koruyan reklam engelleyiciden ayrı, kendi oturumunu kullanır.
- **TMDB** (yalnızca kendi anahtarınla): arama metni, takip ettiğin dizilerin adları (yeni bölümleri bulmak için) ve görüntülenen yapımın adı (resmî servisler için) her TMDB uygulamasında olduğu gibi TMDB'ye gider.
- URL'ler ve arama metni istatistiklere **asla** gönderilmez. Hatırlanan aramalar, izleme geçmişi ve istatistikler bu bilgisayarda kalır ve ayarlardan kapatılabilir.
- **AniList / MyAnimeList** (yalnızca bağladıktan sonra): bitirdiğin anime dizisinin adı ve bölümü, listeni güncellemek için o servise gider.

---

## Site ekleme

`src/data/sites.js` dosyasına bir satır ekleyin:

```js
{ group: "movies", name: "OrnekSite", url: "https://ornek.site/", domains: ["ornek.site", "ornek-yansi.to"] },
```

- `group`: grup kimliği; görünen adı dil dosyalarındaki `group_<id>` anahtarıdır.
- `domains`: sitenin kendisi ve yansı alan adları; yalnızca bunlara gezinmeye izin verilir.

`main` dalına push edildikten sonra kurulu uygulamalar yeni siteyi, sürüm yayımlamaya gerek kalmadan altı saat içinde alır.

---

## Yeni dil ekleme

1. `src/locales/en.json` dosyasını kopyalayıp `src/locales/<kod>.json` olarak kaydedin.
2. Değerleri çevirin (anahtarlar aynı kalmalı).
3. Uygulamayı yeniden başlatın; dil ayarlarda otomatik listelenir.

---

## Lisans

MIT, bkz. [LICENSE](../LICENSE).

> AllStreams yalnızca bir tarayıcıdır; hiçbir içerik barındırmaz veya dağıtmaz. Listelenen üçüncü taraf sitelerin içeriğinden ve yasallığından ilgili siteler sorumludur. Bulunduğunuz ülkenin yasalarına uymak kullanıcının sorumluluğundadır.
