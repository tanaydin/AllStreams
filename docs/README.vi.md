# AllStreams

**Trình duyệt máy tính gom hàng trăm trang phim lẻ, phim bộ, anime và phát trực tiếp vào một cửa sổ duy nhất, đồng thời chặn cửa sổ bật lên, chuyển hướng và quảng cáo.**

Xây dựng trên Electron; chạy trên Linux, Windows và macOS. Danh sách trang được tổng hợp từ [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Màn hình chính](screenshots/where-to-watch.png)

---

## Mục lục

- [Điểm nổi bật](#điểm-nổi-bật)
- [Ảnh chụp màn hình](#ảnh-chụp-màn-hình)
- [Phím tắt](#phím-tắt)
- [Chi tiết tính năng](#chi-tiết-tính-năng)
- [Cài đặt ứng dụng](#cài-đặt-ứng-dụng)
- [Cập nhật](#cập-nhật)
- [Phát triển và đóng gói](#phát-triển-và-đóng-gói)
- [Thư mục dữ liệu, đồng bộ và sao lưu](#thư-mục-dữ-liệu-đồng-bộ-và-sao-lưu)
- [Quyền riêng tư](#quyền-riêng-tư)
- [Thêm trang](#thêm-trang)
- [Thêm ngôn ngữ](#thêm-ngôn-ngữ)
- [Giấy phép](#giấy-phép)

---

## Điểm nổi bật

| | |
|---|---|
| 🛡️ **Chống cửa sổ bật lên và quảng cáo** | Chặn cửa sổ mới/bật lên, chuyển hướng sang trang khác và các yêu cầu quảng cáo/theo dõi. |
| 🎞️ **Khám phá** | Phim lẻ và phim bộ thịnh hành, phổ biến, mới và được đánh giá cao từ TMDB, cùng các gợi ý dựa trên những gì bạn đã xem. |
| 🔎 **Tìm trên mọi trang** | Tìm một phim lẻ hoặc phim bộ trên hàng trăm trang cùng lúc; kết quả hiển thị theo từng trang hoặc gộp theo tên phim, kèm bộ lọc năm, loại và thể loại. |
| 📍 **Xem ở đâu** | Chọn một kết quả khớp từ TMDB và xem trực tiếp những trang nào có phim đó, kể cả các phiên bản khác và phần tiếp theo, cùng các dịch vụ phát trực tuyến chính thức có phim đó tại quốc gia của bạn. |
| 🗂️ **Thẻ** | Mở nhiều trang hoặc phim cạnh nhau; nhấp chuột giữa hoặc `Ctrl`+nhấp vào một kết quả để mở nó trong thẻ mới. |
| ⌨️ **Bảng lệnh** | `Ctrl+P` tìm bất kỳ trang, phim đã lưu, danh sách phát, mục lịch sử, hồ sơ hoặc lệnh nào chỉ bằng vài chữ cái. |
| ⏯️ **Xem tiếp từ chỗ đã dừng** | Mọi phim/tập bạn xem đều được ghi lại, vị trí video được lưu mỗi 5 giây và khôi phục khi mở lại trang. |
| 📚 **Thư viện** | Danh sách Xem sau, danh sách phát chứa mục từ nhiều trang khác nhau, các phim bộ bạn đang theo dõi, lịch sử xem và thống kê xem. |
| 📥 **Nhập danh sách muốn xem** | Đưa danh sách muốn xem (watchlist) từ Letterboxd, IMDb hoặc Trakt (CSV) vào và tìm nơi xem từng tựa phim. |
| 🔔 **Tập mới** | Các phim bộ bạn theo dõi được kiểm tra trên TMDB; tập mới được gắn nhãn trong thư viện và báo cho bạn bằng thông báo. |
| 💬 **Phụ đề** | Tải tệp phụ đề trên máy hoặc tìm trên OpenSubtitles (bằng khóa của riêng bạn) và hiển thị lên video của bất kỳ trang nào. |
| ⏩ **Bỏ qua đoạn mở đầu** | Bấm nút "Bỏ qua mở đầu" của chính trang; `Ctrl+.` tua thủ công 85 giây. |
| ✕ **Đóng cửa sổ bật lên** | Đóng các cửa sổ bật lên tự mở của trang (chào mừng, Discord, tên miền mới…); `Ctrl+Shift+X` đóng mọi cửa sổ khác. |
| 🎹 **Phím đa phương tiện** | Các phím phát/tạm dừng, tiếp theo và trước đó trên bàn phím hoặc tai nghe điều khiển video, kể cả khi ứng dụng chạy nền. |
| ⏭️ **Tự động phát tập tiếp theo** | Trong lúc chạy danh đề cuối, tập tiếp theo bắt đầu sau 10 giây đếm ngược; khi trang không có nút tập tiếp theo, địa chỉ của tập tiếp theo sẽ được thử. |
| 🔊 **Tăng và cân bằng âm lượng** | `Ctrl+↑` vượt quá 100% tăng âm lượng video nhỏ tiếng lên đến 300%; cân bằng giúp lời thoại nhỏ to hơn và cảnh ồn ào nhẹ hơn. |
| 🎌 **Đồng bộ danh sách anime** | Các tập xem xong trên trang anime được đánh dấu đã xem trên AniList hoặc MyAnimeList. |
| 🌐 **DNS an toàn và proxy** | DNS qua HTTPS (Cloudflare, Google, Quad9, AdGuard hoặc máy chủ của riêng bạn) vượt qua chặn ở mức DNS; proxy HTTP / SOCKS có thể chuyển lưu lượng của các trang. |
| 🤖 **Điều khiển từ xa (MCP)** | Claude và các ứng dụng khách MCP khác trên máy tính này có thể tìm kiếm, mở trang, chuyển thẻ và điều khiển trình phát. |
| 🔗 **Liên kết allstreams://** | Sao chép liên kết tới bất kỳ trang nào; khi mở ở nơi khác, trang đó hiện ra trong AllStreams ở một thẻ mới. |
| 🌙 **Hẹn giờ ngủ** | Tạm dừng video (hoặc thoát) sau 15–120 phút hoặc khi video hiện tại kết thúc. |
| ⭐ **Yêu thích** | Mở trang yêu thích chỉ bằng một phím: `Ctrl+1…9`. |
| 🖼️ **Hình trong hình và trình phát mini** | Tách video ra cửa sổ PiP, hoặc thu nhỏ ứng dụng thành cửa sổ nhỏ luôn nằm trên cùng. |
| 👥 **Hồ sơ** | Yêu thích, thư viện, lịch sử, cài đặt và đăng nhập trang (cookie) riêng cho từng người. |
| 🔒 **Khóa trẻ em** | Mã PIN cho từng hồ sơ bảo vệ phần cài đặt và ẩn các nhóm trang được chọn. |
| 🎨 **Giao diện** | Tối, sáng hoặc theo hệ thống. |
| 🩺 **Kiểm tra tình trạng trang** | Phát hiện trang bị sập hoặc đã chuyển sang tên miền mới; cập nhật trang đã chuyển chỉ với một cú nhấp. |
| 🎬 **Tích hợp TMDB** | Với khóa TMDB của riêng bạn, tìm kiếm sẽ hiển thị áp phích, năm, điểm đánh giá và tóm tắt. |
| 🌍 **26 ngôn ngữ** | 26 ngôn ngữ giao diện; ngôn ngữ hệ thống được nhận diện tự động. |
| ☁️ **Đồng bộ** | Giữ mục yêu thích, thư viện, lịch sử và cài đặt giống nhau trên các máy tính của bạn qua một thư mục được Dropbox, iCloud Drive, OneDrive hoặc Syncthing đồng bộ. |
| 💾 **Sao lưu** | Xuất / khôi phục dữ liệu hồ sơ dưới dạng một tệp JSON duy nhất. |
| 🔄 **Cập nhật** | Ứng dụng kiểm tra phiên bản mới trên GitHub, cho xem những gì thay đổi và khi bạn đồng ý sẽ tự cập nhật ngay trong ứng dụng. Danh sách trang được cập nhật mà không cần phiên bản mới. |

---

## Ảnh chụp màn hình

### Màn hình chính
Trang của phim được mở từ kết quả tìm kiếm: cửa sổ bật lên, chuyển hướng và quảng cáo đều bị chặn; thanh công cụ chứa ô tìm kiếm, bộ chọn trang, thư viện, lưu, hình trong hình, trình phát mini, phụ đề, hẹn giờ ngủ và yêu thích.

![Màn hình chính](screenshots/main.png)

### Tìm kiếm trên nhiều trang
Tìm kiếm bắt đầu từ các trang yêu thích của bạn rồi lan sang mọi trang đang bật. Có bộ lọc nhóm, tìm kiếm gần đây, bộ lọc năm / loại / thể loại, chế độ xem "Theo trang / Theo tên phim" và chế độ "xem ở đâu".

![Tìm kiếm](screenshots/search.png)

### Xem ở đâu
Nhấp vào một kết quả khớp từ TMDB để xem những trang nào có phim đó, cập nhật trực tiếp trong khi tìm kiếm, kèm thời gian phản hồi của từng trang. Các năm khác và phần tiếp theo được gắn nhãn. Bộ lọc năm, loại và thể loại nằm phía trên kết quả.

![Xem ở đâu](screenshots/where-to-watch.png)

### Bảng lệnh
`Ctrl+P`: gõ vài chữ cái để chuyển đến một trang, phim đã lưu, danh sách phát, mục lịch sử, hồ sơ hoặc lệnh.

![Bảng lệnh](screenshots/palette.png)

### Thư viện
Xem tiếp (kèm vị trí xem dở), Xem sau, Lịch sử, Phim bộ, Khám phá, Thống kê và danh sách phát.

![Thư viện](screenshots/library.png)

### Phim bộ
Mọi phim bộ bạn đang xem, kèm tập cuối, nút "Tập tiếp theo" và nhãn "Mới" khi có tập mới hơn (TMDB).

![Phim bộ](screenshots/series.png)

### Lịch phát hành
Các tập của phim bộ bạn đã ra trong tuần qua và sẽ ra trong hai tháng tới, theo từng ngày.

![Lịch phát hành](screenshots/calendar.png)

### Khám phá
Gợi ý "Dành cho bạn" từ lịch sử xem, cùng các danh sách thịnh hành, phổ biến, mới và đánh giá cao nhất từ TMDB.

![Khám phá](screenshots/discover.png)

### Thống kê xem (giao diện sáng)
Thời gian xem trong tuần này và tổng cộng, số video đã xem xong, chuỗi ngày liên tiếp, 7 ngày gần nhất và các trang được xem nhiều nhất.

![Thống kê](screenshots/statistics.png)

### Cài đặt
Được chia thành các thẻ với thanh điều hướng bên cạnh: Chung (hồ sơ, ngôn ngữ, giao diện, khởi động), Phát, Tìm kiếm & dịch vụ (số tìm kiếm đồng thời, khóa TMDB và OpenSubtitles), Các trang (nhóm, từng trang, kiểm tra tình trạng), Quyền riêng tư & an toàn (lịch sử, thống kê, khóa trẻ em), Dữ liệu & đồng bộ (thư mục đồng bộ, sao lưu) và Cập nhật.

![Cài đặt](screenshots/settings.png)

### Khóa trẻ em
Mã PIN cho từng hồ sơ; các nhóm được chọn sẽ bị ẩn khi đang khóa, và phần cài đặt sẽ yêu cầu mã PIN.

![Khóa trẻ em](screenshots/parental-lock.png)

---

## Phím tắt

Menu ứng dụng bị ẩn nhưng mọi phím tắt của nó vẫn hoạt động. Trên macOS hãy dùng `Cmd` thay cho `Ctrl`.

### Điều hướng

| Phím tắt | Thao tác |
|---|---|
| `Alt + ←` | Quay lại (ở đầu một trang mở từ kết quả tìm kiếm: quay về kết quả) |
| `Alt + →` | Tiến tới |
| `F5` | Tải lại |
| `Ctrl + PageUp` | Trang trước |
| `Ctrl + PageDown` | Trang tiếp theo |
| `Ctrl + T` | Thẻ mới (với trang hiện tại) |
| `Ctrl + W` | Đóng thẻ |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Thẻ tiếp theo / trước đó |
| `F11` | Toàn màn hình |
| `F12` | Công cụ nhà phát triển (DevTools; bị ẩn khi khóa trẻ em đang bật) |

### Yêu thích

| Phím tắt | Thao tác |
|---|---|
| `Ctrl + D` | Thêm / xóa trang hiện tại khỏi yêu thích |
| `Ctrl + 1` … `Ctrl + 9` | Mở trang yêu thích 1–9 |

### Tìm kiếm, thư viện và trình phát

| Phím tắt | Thao tác |
|---|---|
| `Ctrl + P` | Bảng lệnh |
| `Ctrl + K` | Chuyển đến ô tìm kiếm |
| `Ctrl + L` | Bật/tắt bảng thư viện |
| `Ctrl + S` | Lưu trang hiện tại (xem sau / thêm vào danh sách phát) |
| `Ctrl + Shift + ←` | Mục trước trong danh sách phát |
| `Ctrl + Shift + →` | Mục tiếp theo trong danh sách phát |
| `Ctrl + Shift + P` | Hình trong hình |
| `Ctrl + Shift + M` | Trình phát mini |
| `Ctrl + Shift + S` | Hẹn giờ ngủ |
| `Ctrl + Shift + U` | Phụ đề |
| `Ctrl + Shift + X` | Đóng cửa sổ bật lên phía trước |
| `Ctrl + Shift + N` | Bật / tắt cân bằng âm lượng |

### Trình phát video

Các phím này hoạt động khi trang đang được chọn, với video chính của trang (kể cả bên trong iframe):

| Phím tắt | Thao tác |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Tua tới / lùi 10 giây |
| `Ctrl + ↑` / `Ctrl + ↓` | Tăng / giảm âm lượng; trên 100% âm lượng được tăng cường đến 300% |
| `Ctrl + ]` / `Ctrl + [` | Nhanh hơn / chậm hơn (mỗi bước 0,25×) |
| `Ctrl + \` | Tốc độ bình thường |
| `Ctrl + Space` | Phát / tạm dừng |
| `Ctrl + .` | Tua 85 giây (mở đầu) |

Các phím đa phương tiện của bàn phím và tai nghe cũng hoạt động, kể cả khi AllStreams chạy nền (miễn là trang có video): **phát/tạm dừng**, **tiếp theo** (mục tiếp theo trong danh sách phát, nếu không thì tập tiếp theo của trang) và **trước đó** (mục trước trong danh sách phát, nếu không thì lùi 10 giây).

### Cửa sổ

| Phím tắt | Thao tác |
|---|---|
| `Ctrl + ,` | Cài đặt |
| `F1` | Giới thiệu |
| `Esc` | Đóng bảng / hộp thoại / bảng lệnh đang mở, rời ô tìm kiếm hoặc chế độ "xem ở đâu" |
| `Enter` | Xác nhận (khi đổi tên danh sách phát) |

### Nút trên thanh công cụ

| Nút | Thao tác |
|---|---|
| `←` `→` `⟳` `⌂` | Quay lại, tiến tới, tải lại, trang chủ của trang |
| 🔍 Ô tìm kiếm | Tìm trên mọi trang (mũi tên thả xuống hiển thị tìm kiếm gần đây) |
| ↩ Kết quả | Quay về kết quả tìm kiếm (hiện trên trang mở từ đó) |
| `‹` bộ chọn trang `›` | Trang trước / danh sách trang / trang tiếp theo |
| ＋ | Thẻ mới |
| 📚 | Thư viện |
| 🔖 | Lưu trang này |
| ⧉ | Hình trong hình |
| ▣ | Trình phát mini |
| 💬 | Phụ đề |
| 🌙 | Hẹn giờ ngủ (hiện số phút còn lại khi đang chạy) |
| ☆ / ★ | Thêm / xóa yêu thích |
| ⚙ | Cài đặt |

---

## Chi tiết tính năng

### Bảo mật và chặn quảng cáo
- **Chặn cửa sổ bật lên:** yêu cầu mở cửa sổ từ các trang đều bị từ chối; mọi cửa sổ không thuộc ứng dụng sẽ bị hủy ngay khi xuất hiện.
- **Chống chuyển hướng:** khung chính chỉ được điều hướng đến tên miền của chính trang đó (và các bản sao được liệt kê); chuyển hướng quảng cáo bị chặn.
- **Script chống bật lên:** được chèn vào mọi trang và iframe; vô hiệu hóa `window.open`, `alert`, `confirm`, `prompt` và mở liên kết `target="_blank"` ngay tại chỗ.
- **Trình chặn quảng cáo và theo dõi:** dựa trên [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList, v.v.); có thể tắt trong cài đặt.
- **Quyền:** chỉ cho phép toàn màn hình và khóa con trỏ; thông báo, vị trí, camera, v.v. đều bị từ chối.

### Tìm kiếm trên nhiều trang
- Tìm trong các trang yêu thích trước, sau đó đến mọi trang đang bật khác, ưu tiên những trang hoạt động tốt nhất trên máy tính này: mức độ thường xuyên trang phản hồi, có kết quả và nhanh đến đâu, học được từ các lần tìm trước (lần gần đây có trọng số lớn nhất). Di chuột lên tên trang để xem các con số của nó.
- Có thể điều chỉnh số trang được tìm cùng lúc (1–32, mặc định 6; thay đổi cũng áp dụng cho lượt tìm đang chạy).
- Có thể chọn nhóm cần tìm trên màn hình tìm kiếm.
- Kết quả có thể hiển thị **theo trang** hoặc **gộp theo tên phim**.
- Tìm lại sẽ hiện kết quả ngay lập tức. 30 lượt tìm gần nhất được liệt kê trên màn hình tìm kiếm; nhấp vào một lượt để quay lại kết quả của nó. Với **Ghi nhớ tìm kiếm** (Cài đặt → Quyền riêng tư & an toàn, bật theo mặc định) 20 lượt tìm đã hoàn tất gần nhất và kết quả của chúng được giữ lại sau khi đóng ứng dụng; tắt tùy chọn này hoặc "Xóa" sẽ xóa chúng.
- **Quay về kết quả:** trang mở từ kết quả hiện "↩ Kết quả" trên thanh công cụ, và `Alt+←` ở trang đầu tiên của nó cũng quay về đó: kết quả, bộ lọc và vị trí cuộn vẫn như khi bạn rời đi.
- Nhấp chuột giữa hoặc `Ctrl`+nhấp vào một kết quả để mở nó trong thẻ mới mà vẫn giữ kết quả trước mặt.
- Có thể dừng tìm kiếm bất cứ lúc nào.
- **Đang phát:** ô tìm kiếm trống sẽ gợi ý tên phim hoặc phim bộ đang mở trên trang, được chọn sẵn: Enter tìm nó trên các trang khác, gõ phím sẽ thay thế nó.
- **Bộ lọc:** khoảng năm áp dụng cho các kết quả khớp từ TMDB và cho kết quả của trang có năm trong tên (kết quả không có năm vẫn hiển thị); loại (phim lẻ / phim bộ) và thể loại lọc các kết quả khớp từ TMDB.
- **Xem ở đâu:** nhấp vào một kết quả khớp từ TMDB để liệt kê các trang có phim đó, cập nhật trực tiếp trong khi tìm kiếm. Kết quả khớp chính xác (cùng tên, năm ± 1) xếp đầu, trang yêu thích được ưu tiên; sau đó là các năm khác (bản làm lại, gắn nhãn "năm khác") và phần tiếp theo (tên bắt đầu bằng tên phim, gắn nhãn "liên quan").
- **Dịch vụ chính thức:** chế độ xem "Xem ở đâu" cũng liệt kê các dịch vụ phát trực tuyến có tựa phim đó tại quốc gia của bạn (thuê bao, miễn phí, có quảng cáo, thuê, mua), kèm liên kết đến TMDB. Dữ liệu lấy từ JustWatch thông qua TMDB; quốc gia lấy từ cài đặt khu vực của hệ thống. Cần khóa TMDB của bạn; có thể tắt trong cài đặt.
- Mọi kết quả đều có thể thêm vào Xem sau hoặc danh sách phát từ menu của nó.

### Khám phá
- Thư viện → Khám phá: Dành cho bạn (gợi ý từ những gì bạn đã xem), Thịnh hành, Phổ biến, Mới và Đánh giá cao, cho phim lẻ hoặc phim bộ, kèm bộ lọc thể loại. Cần khóa TMDB của bạn.
- Nhấp vào một tựa phim để xem có thể xem nó ở đâu.

### Phim bộ
- Các trang tập phim được nhận diện (S02E05, "season 2 episode 5"...) và phim bộ được liệt kê trong Thư viện → Phim bộ kèm tập đã xem gần nhất và liên kết đến tập tiếp theo.
- **Tập mới:** khi có khóa TMDB, các phim bộ bạn theo dõi được kiểm tra vài lần mỗi ngày. Khi một tập mới hơn tập bạn đã xem tới được phát sóng, tập đó được gắn nhãn "Mới" trong Thư viện → Phim bộ và một thông báo được hiển thị một lần. Có thể tắt trong cài đặt.
- **Lịch phát hành:** Thư viện → Lịch hiển thị theo từng ngày các tập của phim bộ bạn theo dõi đã ra trong tuần qua và sẽ ra trong hai tháng tới (dữ liệu TMDB, dùng việc kiểm tra tập mới). Tập đã ra sẽ mở từ chỗ bạn dừng lại.

### Phụ đề
- `Ctrl+Shift+U` hoặc 💬: tải tệp `.srt` / `.vtt` trên máy, hoặc tìm trên [OpenSubtitles](https://www.opensubtitles.com/consumers) bằng khóa API của riêng bạn, rồi hiển thị lên video của trang, kể cả bên trong iframe. Có thể dịch chuyển thời gian.

### Xem tiếp và lịch sử
- Trang phim/tập phim (không phải trang chủ hay trang tìm kiếm của trang) được ghi lại cùng tên và ảnh bìa (`og:image`).
- Video chính của trang (dài hơn một phút, kể cả bên trong iframe) được tìm thấy và vị trí của nó được lưu mỗi 5 giây.
- Khi mở lại trang và vị trí đã lưu vượt quá 30 giây, video sẽ tua đến đó và hiện thông báo "Tiếp tục từ …".
- Có thể tắt lịch sử trong cài đặt và xóa từng mục hoặc xóa toàn bộ.

### Thống kê xem
- Thư viện → Thống kê: thời gian xem trong tuần này và tổng cộng, số video đã xem xong, chuỗi ngày liên tiếp, biểu đồ cột 7 ngày gần nhất và các trang được xem nhiều nhất.
- Chỉ được tính khi video đang phát và lịch sử đang bật; chỉ lưu trên máy tính này (`stats.json`, có trong bản sao lưu) và có thể xóa.

### Bảng lệnh
- `Ctrl+P` mở một ô tìm kiếm trên mọi thứ: lệnh, trang (yêu thích trước), danh sách phát, xem sau, lịch sử gần đây và hồ sơ.
- Khớp gần đúng ("vmt" tìm thấy Vumeto), bỏ qua dấu; dòng đầu tiên luôn đề xuất "Tìm … trên mọi trang".
- `↑` `↓` để di chuyển, `Enter` để chạy, `Esc` để đóng.

### Thư viện và danh sách phát
- **Xem tiếp:** các mục chưa xem xong.
- **Xem sau:** các mục đã lưu.
- **Lịch sử:** mọi trang nội dung đã truy cập.
- **Danh sách phát:** mục từ bất kỳ trang nào; tạo, đổi tên, xóa, sắp xếp lại bằng kéo thả. Khi phát từ danh sách phát, chuyển đến mục trước/tiếp theo bằng phím tắt.
- **Danh sách muốn xem:** nhập tệp CSV xuất từ watchlist Letterboxd, IMDb hoặc Trakt của bạn (đọc các cột tên và năm, bỏ qua mục trùng). Nhấp vào một tựa để tìm nó trên mọi trang trong chế độ xem "Xem ở đâu".

### Các trang
- **Hơn 480 trang** được nhóm thành phim lẻ và phim bộ, anime, hoạt hình, phim truyền hình châu Á, TV trực tiếp, thể thao trực tiếp, phát lại thể thao, phim kinh điển, kho lưu trữ phim, phim độc lập, xem chung và nhiều hơn nữa.
- Có thể tắt nhóm hoặc từng trang riêng lẻ trong cài đặt.
- **Mở khi khởi động:** trang yêu thích đầu tiên, trang gần nhất, trang web gần nhất, hoặc trang đầu tiên trong danh sách.
- **Danh sách tự cập nhật:** ứng dụng đã cài tải `src/data/sites.js` từ GitHub mỗi 6 giờ (đọc như dữ liệu, không bao giờ chạy, kiểm tra từng mục) và dùng ngay danh sách mới mà không cần khởi động lại; không cần phiên bản mới.
- **Kiểm tra hằng tuần:** một workflow GitHub Actions so sánh danh sách với [fmhy.net/video](https://fmhy.net/video) vào mỗi thứ Hai, thăm dò từng trang và mở một pull request để thêm trang mới, chuyển các tên miền đã thay đổi và xóa các trang đã chết.

### Kiểm tra tình trạng trang
- Chạy theo yêu cầu từ cài đặt, hoặc tự động mỗi ngày một lần (1 phút sau khi khởi động).
- Kiểm tra mọi trang trong một phiên riêng với 24 yêu cầu song song: **ổn**, **sập** hoặc **đã chuyển** (chuyển hướng sang tên miền khác).
- Các trang nằm sau kiểm tra của Cloudflare được tính là đang hoạt động.
- Trang đã chuyển được đổi sang tên miền mới chỉ với một cú nhấp.
- Thời gian phản hồi của từng trang (gồm cả chuyển hướng) hiện bên cạnh: xanh dưới 1 giây, cam trên 3 giây. Các trang không phản hồi hoặc đã chuyển có thể tắt bằng một cú nhấp, và hoàn tác được trong 10 giây.

### Trình phát
- **Hình trong hình:** PiP gốc cho video chính của trang; chuyển sang trình phát mini khi trang không cho phép.
- **Trình phát mini:** cửa sổ thu nhỏ về một góc màn hình và luôn nằm trên cùng; nhấn lần nữa để khôi phục.
- **Điều khiển bằng bàn phím:** tua, âm lượng, tốc độ và phát/tạm dừng cho video chính (xem [Trình phát video](#trình-phát-video)).
- **Tăng âm lượng:** ở 100%, `Ctrl+↑` tiếp tục lên 125%, 150%… đến 300% qua Web Audio; `Ctrl+↓` giảm phần tăng cường trước. Trình phát truyền từ địa chỉ khác mà không có quyền cho việc này (CORS) sẽ không bị đụng tới, vì tăng âm lượng sẽ làm chúng mất tiếng; một thông báo sẽ cho biết điều đó.
- **Cân bằng âm lượng:** Cài đặt → Phát → Cân bằng âm lượng (hoặc `Ctrl+Shift+N`) cho video đi qua bộ nén: lời thoại nhỏ to hơn, tiếng nổ nhẹ hơn. Tắt theo mặc định.
- **Bỏ qua đoạn mở đầu:** nút "Bỏ qua mở đầu" (tóm tắt, đoạn kết) của chính trang được tự động bấm; `Ctrl+.` tua thủ công 85 giây. Có thể tắt trong cài đặt.
- **Đóng cửa sổ bật lên:** các cửa sổ mà trang tự mở (chào mừng, Discord / Telegram, tên miền mới, thông báo về trình chặn quảng cáo) được đóng bằng chính nút đóng của chúng; cửa sổ do bạn mở, trình phát và ô tìm kiếm không bị động đến, và không bao giờ bấm vào liên kết dẫn ra ngoài. Có thể tắt trong cài đặt. `Ctrl+Shift+X` (cũng có trong bảng lệnh) đóng thủ công cửa sổ bật lên phía trước, kể cả cửa sổ mà kiểm tra tự động bỏ qua; nếu nút đóng của nó không có tác dụng, cửa sổ sẽ bị ẩn. Lớp đặt đè lên video (quảng cáo hoặc thông báo trên trình phát) cũng được đóng bằng nút đóng của chính nó; các nút điều khiển của trình phát không bao giờ bị chạm vào.
- **Phím đa phương tiện:** phát/tạm dừng, tiếp theo và trước đó trên bàn phím hoặc tai nghe (xem [Trình phát video](#trình-phát-video)).
- **Tự động phát tập tiếp theo:** gần cuối, trang và các khung trình phát của nó được tìm liên kết "tập tiếp theo"; liên kết được mở sau 10 giây đếm ngược, có thể hủy hoặc bỏ qua ("Phát ngay"). Trên trang tập phim, đếm ngược bắt đầu trong lúc chạy danh đề cuối: mặc định 60 giây trước khi kết thúc (Cài đặt → Phát → Đếm ngược tập tiếp theo: ngay ở cuối, 30, 60, 90 hoặc 120 giây); các video khác chờ đến 15 giây cuối. Khi trang không có liên kết tập tiếp theo, địa chỉ của tập tiếp theo được đoán từ địa chỉ hiện tại (số tập + 1) và chỉ được đề xuất nếu trang phản hồi địa chỉ đó. Rời đi trong lúc chạy danh đề vẫn tính tập đó là đã xem. Có thể tắt trong cài đặt.
- **Hẹn giờ ngủ:** 15, 30, 45, 60, 90 hoặc 120 phút, hoặc "Khi video này kết thúc"; "+10 phút" để kéo dài. Thông báo xuất hiện một phút trước đó. Khi hết giờ, video tạm dừng và thoát toàn màn hình, hoặc ứng dụng thoát (tùy cài đặt). Tự động phát tập tiếp theo bị tạm giữ khi hẹn giờ đang chờ video kết thúc và trong 5 phút sau khi hẹn giờ kích hoạt.

### Thẻ
- `Ctrl+T` hoặc ＋ mở thẻ mới với trang hiện tại; nhấp chuột giữa hoặc `Ctrl`+nhấp vào một kết quả tìm kiếm, mục thư viện hoặc phim bộ sẽ mở nó trong thẻ mới. Tối đa 10 thẻ.
- Khi có nhiều hơn một thẻ, một dải thẻ hiện ra dưới thanh công cụ: nhấp để chuyển, nhấp chuột giữa hoặc ✕ để đóng (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab` để chuyển qua lại. Với một thẻ duy nhất, cửa sổ trông như trước.
- Rời một thẻ sẽ tạm dừng video của thẻ đó. Mọi thứ khác (xem tiếp, lịch sử, phụ đề, tập tiếp theo, bỏ qua đoạn mở đầu) đi theo thẻ phía trước.
- Mỗi thẻ chỉ đi đến các tên miền của trang riêng của nó.

### Liên kết allstreams://
- Menu lưu 🔖 có **Sao chép liên kết AllStreams**: `allstreams://open?url=…`. Khi mở trong trình duyệt hoặc cuộc trò chuyện trên máy tính có AllStreams, trang sẽ hiện ra trong thẻ mới.
- Ngoài ra còn `allstreams://search?q=…` (tìm trên mọi trang) và `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` ("xem ở đâu").
- Chỉ trang của các trang web trong danh sách mới mở được; trang bị khóa trẻ em ẩn thì không.

### Mạng
- **DNS an toàn:** Cài đặt → Mạng → DNS an toàn (DNS qua HTTPS): Cloudflare, Google, Quad9, AdGuard (cũng chặn tên miền quảng cáo) hoặc địa chỉ DNS-over-HTTPS của riêng bạn. Khi đó địa chỉ các trang được tra cứu ở dạng mã hóa, giúp vượt qua chặn DNS của nhà mạng. Áp dụng cho toàn bộ ứng dụng cùng lúc.
- **Proxy:** `scheme://host:port` với http, https, socks4 hoặc socks5 (ví dụ Tor tại `socks5://127.0.0.1:9050`). Chuyển lưu lượng của các trang, tìm kiếm, kiểm tra trang, TMDB và cập nhật. Để trống = kết nối trực tiếp.

### Điều khiển từ xa (MCP)
- Cài đặt → Mạng → **Điều khiển từ xa (MCP)** khởi động một máy chủ [MCP](https://modelcontextprotocol.io) tích hợp, để Claude (Claude Code, Claude Desktop) hoặc bất kỳ ứng dụng khách MCP nào khác điều khiển ứng dụng: "tìm Dune và phát", "tạm dừng", "tập này còn bao lâu?".
- Kết nối dùng **HTTPS**, với chứng chỉ được tạo trên máy tính này (`mcp-cert.pem` trong thư mục dữ liệu; dấu vân tay SHA-256 của nó hiện trong cài đặt, mục "Chứng chỉ"). Claude Code phải tin cậy chứng chỉ này qua `NODE_EXTRA_CA_CERTS`.
- **Sao chép lệnh Claude Code** sao chép hai dòng, ví dụ trên Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Đặt dòng đầu vào hồ sơ shell của bạn (`~/.bashrc`, `~/.zshrc`; trên Windows đó là một dòng `setx`, chạy một lần), mở terminal mới rồi chạy dòng thứ hai. Nếu bạn đã dùng `NODE_EXTRA_CA_CERTS` cho một chứng chỉ khác, hãy gộp cả hai chứng chỉ vào một tệp.
- Công cụ:

  | Công cụ | Chức năng |
  |---|---|
  | `search` | Tìm trên mọi trang và trả về các trang tìm thấy (tiêu đề, trang, URL) |
  | `open` | Mở một trang từ kết quả / thư viện, hoặc một trang web theo tên; có thể mở trong thẻ mới |
  | `tabs` | Liệt kê, chuyển, mở và đóng thẻ |
  | `player` | Phát, tạm dừng, tua, âm lượng (kể cả tăng cường), tốc độ, tập tiếp theo, hình trong hình, trình phát mini |
  | `now_playing` | Thẻ đang hoạt động: trang, tiêu đề, địa chỉ, mùa / tập, vị trí và thời lượng |
  | `library` | Xem tiếp, xem sau, phim bộ (kèm địa chỉ tập tiếp theo), lịch sử, danh sách phát |
  | `subtitles` | Tìm trên OpenSubtitles (khóa của bạn), hiển thị một phụ đề trên video, tắt phụ đề |
  | `sleep_timer` | Bắt đầu hẹn giờ ngủ, đặt "khi video này kết thúc", hủy hoặc đọc trạng thái |
- **An toàn:** tắt theo mặc định. Chỉ lắng nghe trên `127.0.0.1`, qua TLS; mọi yêu cầu đều cần token (**Token mới** thay thế nó), phải ghi máy tính này là host và không được đến từ một trang web (yêu cầu từ trình duyệt bị từ chối). Chỉ các trang trong danh sách mới mở được, không bao giờ mở một địa chỉ tùy ý; các nhóm bị khóa trẻ em ẩn bị loại khỏi mọi câu trả lời và không thể mở; không thể thay đổi cài đặt, hồ sơ và mã PIN bằng cách này. Mỗi lệnh đều hiện một thông báo trong ứng dụng.
- Từ máy tính khác: chuyển tiếp cổng qua SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) và dùng cùng lệnh đó ở đó.

### Đồng bộ danh sách anime
- Cài đặt → Tìm kiếm & dịch vụ → Đồng bộ danh sách anime: kết nối AniList và / hoặc MyAnimeList. Khi một tập trên trang thuộc nhóm **Anime** được xem đến hết (hoặc rời đi trong lúc chạy danh đề để sang tập tiếp theo), tập đó được đánh dấu đã xem trong danh sách của bạn: tiến độ chỉ tiến lên, bộ phim đã xem xong không bị đụng tới, và tập cuối đánh dấu nó là hoàn thành.
- Bộ phim được khớp chặt chẽ theo tiêu đề và mùa; khi việc khớp không chắc chắn, không có gì bị thay đổi.
- Mỗi dịch vụ cần một client ID API: AniList tại anilist.co/settings/developer (URL chuyển hướng `https://anilist.co/api/v2/oauth/pin`), MyAnimeList tại myanimelist.net/apiconfig (loại "other", URL chuyển hướng `http://localhost/allstreams`). Đăng nhập diễn ra trong một cửa sổ nhỏ của ứng dụng.
- Token chỉ nằm trên máy tính này (`accounts.json`, được mã hóa bằng chuỗi khóa hệ thống khi có) và không nằm trong bản sao lưu hay tệp đồng bộ.

### Hồ sơ
- Mỗi hồ sơ có yêu thích, thư viện, lịch sử, cài đặt và **phiên trình duyệt riêng** (cookie, đăng nhập trang).
- Tạo, đổi tên và xóa hồ sơ trong cài đặt; chuyển hồ sơ sẽ khởi động lại ứng dụng.
- Khi có nhiều hơn một hồ sơ, tên hồ sơ đang dùng sẽ hiện trên tiêu đề cửa sổ.

### Khóa trẻ em
- Cài đặt → Khóa trẻ em: đặt mã PIN 4–8 chữ số cho hồ sơ hiện tại. Chỉ lưu mã băm scrypt có muối.
- Khi đang khóa: phần cài đặt (do đó cả xóa hồ sơ và khôi phục sao lưu) yêu cầu mã PIN, các nhóm trang được chọn bị ẩn ở mọi nơi (danh sách, menu, tìm kiếm, bảng lệnh) và DevTools bị tắt.
- Tùy chọn: yêu cầu mã PIN khi mở hồ sơ này (dành cho hồ sơ của cha mẹ).
- Sau 5 lần nhập sai, ô nhập PIN sẽ chờ 30 giây. "Khóa ngay" khóa lại sau khi đã mở khóa.

### Giao diện
- Cài đặt → Giao diện: hệ thống, tối hoặc sáng. Áp dụng cho mọi cửa sổ cùng lúc; "hệ thống" theo cài đặt của hệ điều hành theo thời gian thực.

### TMDB
- Nhập khóa API [TMDB](https://www.themoviedb.org/settings/api) của riêng bạn (khóa v3 hoặc token đọc v4) trong cài đặt để xem áp phích, năm, điểm đánh giá, thể loại và tóm tắt của tối đa 12 phim lẻ/phim bộ trong mỗi lượt tìm. Để trống để tắt TMDB.
- Kết quả khớp từ TMDB bật bộ lọc thể loại và chế độ "xem ở đâu"; tên thể loại hiển thị theo ngôn ngữ của ứng dụng.

### Ngôn ngữ
Tiếng Ả Rập, Séc, Đức, Hy Lạp, Anh, Tây Ban Nha, Ba Tư, Pháp, Hindi, Hungary, Indonesia, Ý, Nhật, Hàn, Hà Lan, Ba Lan, Bồ Đào Nha, Romania, Nga, Thụy Điển, Thái, Thổ Nhĩ Kỳ, Ukraina, Việt, Trung giản thể và Trung phồn thể. Đổi ngôn ngữ không cần khởi động lại.

---

## Cài đặt ứng dụng

Tải gói cho hệ thống của bạn từ [bản phát hành mới nhất](https://github.com/tanaydin/AllStreams/releases/latest):

| Nền tảng | Gói |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` hoặc `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (trình cài đặt; có cả arm64) hoặc `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) hoặc `-mac-x64.dmg` (Intel) |

macOS với Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows với Scoop hoặc winget:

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

Ứng dụng macOS chưa được notarize: nếu macOS báo ứng dụng bị hỏng, hãy chạy `xattr -dr com.apple.quarantine /Applications/AllStreams.app` một lần.

---

## Cập nhật

- Khi khởi động và mỗi ngày một lần, ứng dụng hỏi GitHub về bản phát hành mới nhất (có thể tắt trong Cài đặt → Cập nhật; nút "Kiểm tra cập nhật" ở đó, trong Giới thiệu và trong menu sẽ kiểm tra ngay). Thông báo hiển thị ghi chú phát hành và đưa ra các lựa chọn Cập nhật / Để sau / Bỏ qua phiên bản này / Trang tải xuống.
- **Trình cài đặt Windows và Linux AppImage** tải bản cập nhật ở chế độ nền và cài đặt khi khởi động lại.
- **macOS, `.deb` và `.exe` di động** cũng được cập nhật trong ứng dụng: gói mới được tải về; ứng dụng macOS và `.exe` được thay khi ứng dụng thoát rồi mở lại (với thư mục không có quyền ghi, hệ thống sẽ hỏi mật khẩu quản trị; ứng dụng chạy thẳng từ Downloads sẽ được cài vào Applications), `.deb` được cài sau khi hệ thống hỏi mật khẩu. Nếu không cài được bản cập nhật, ứng dụng đưa ra lựa chọn Thử lại hoặc trang tải xuống; với Homebrew bạn cũng có thể chạy `brew upgrade --cask allstreams`.
- **Danh sách trang** được cập nhật trên mọi nền tảng mà không cần phiên bản mới (xem [Các trang](#các-trang)).

---

## Phát triển và đóng gói

Yêu cầu: Node.js 20+ và npm. Xem [CONTRIBUTING.md](../CONTRIBUTING.md) trước khi gửi pull request.

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Kết quả nằm trong `dist/`; biểu tượng ứng dụng là `build/icon.png`.

### Kiểm thử

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Trên Linux không có màn hình, hãy chạy kiểm thử đầu cuối bằng `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) chạy cả hai bộ kiểm thử, sau đó dựng gói cho Linux, Windows và macOS. Push lên `main` sẽ phát hành một bản release khi phiên bản trong `package.json` chưa có thẻ `v<phiên bản>` (tăng phiên bản để phát hành); push một thẻ `v*` cũng phát hành một bản. Ghi chú phát hành được lấy từ thông điệp commit "Release x.y.z" và các commit kể từ thẻ trước (`scripts/release-notes.sh`), sau đó Homebrew tap, Scoop bucket và winget được cập nhật ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` chạy đợt kiểm tra danh sách trang hằng tuần (`node scripts/site-report.js`; thêm `--apply` để sửa danh sách trên máy).

### Biến môi trường

| Biến | Mô tả |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (tùy chọn) |
| `ALLSTREAMS_GA_SECRET` | API secret của GA4 Measurement Protocol (tùy chọn) |
| `ALLSTREAMS_USER_DATA` | Dùng một thư mục dữ liệu khác (được dùng bởi các bài kiểm thử) |

Nếu cả hai đều trống, tính năng thống kê sẽ tắt hoàn toàn và người dùng không bao giờ bị hỏi. Cũng có thể lưu chúng trong `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), tệp này được git bỏ qua; trong CI chúng lấy từ các secret `ALLSTREAMS_GA_ID` và `ALLSTREAMS_GA_SECRET`.

---

## Thư mục dữ liệu, đồng bộ và sao lưu

Mọi dữ liệu nằm trong thư mục dữ liệu người dùng (bản phát triển và bản đóng gói dùng chung):

| Nền tảng | Vị trí |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Tệp theo từng hồ sơ: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (tìm kiếm được ghi nhớ), `accounts.json` (đăng nhập AniList / MyAnimeList, không bao giờ được đồng bộ hay sao lưu).
Tệp dùng chung: `profiles.json` (các hồ sơ và mã băm PIN khóa trẻ em của chúng), `site-list.json` (danh sách trang tải từ GitHub), `site-health.json`, `site-overrides.json` (tên miền của các trang đã chuyển), `search-templates.json` (bộ nhớ đệm mẫu tìm kiếm), `sync.json` (thư mục đồng bộ của máy tính này), `analytics-id.json`, `mcp.json` (token điều khiển từ xa của máy tính này), `mcp-cert.pem` / `mcp-key.pem` (chứng chỉ HTTPS và khóa riêng của nó, được tạo trên máy tính này).
Hồ sơ mặc định dùng chính thư mục này; các hồ sơ khác nằm trong `profiles/<id>/`.

**Đồng bộ:** Cài đặt → Dữ liệu & đồng bộ → Chọn thư mục…: trên mỗi máy tính, chọn một thư mục được Dropbox, iCloud Drive, OneDrive, Syncthing hoặc dịch vụ tương tự giữ đồng bộ. Mục yêu thích, thư viện, lịch sử, phim bộ, thống kê và cài đặt của hồ sơ đang dùng được ghi vào đó dưới dạng `AllStreams-sync.json` (các hồ sơ khác: `AllStreams-sync-<name>.json`) mỗi khi chúng thay đổi. Khi một máy tìm thấy dữ liệu mới hơn do máy khác ghi, nó sẽ hỏi bạn muốn tải dữ liệu đó (ứng dụng khởi động lại) hay giữ dữ liệu của mình. Trang và trang web gần nhất vẫn riêng cho từng máy.

**Sao lưu:** Cài đặt → Dữ liệu & đồng bộ → Sao lưu → Xuất… / Nhập…. Cài đặt, yêu thích, thư viện, lịch sử và thống kê của hồ sơ đang dùng được ghi vào `allstreams-backup-YYYY-MM-DD.json`. Khi nhập sẽ yêu cầu xác nhận và khởi động lại ứng dụng.

---

## Quyền riêng tư

- **Google Analytics 4** được dùng cho thống kê sử dụng ẩn danh. Tính năng này là **tùy chọn**: được bật theo mặc định và có thể tắt bất cứ lúc nào trong phần cài đặt. Các bản dựng không có thông tin GA4 không bao giờ gửi bất cứ thứ gì.
- Dữ liệu được gửi: tên sự kiện và các giá trị chung (tên trang, phiên bản, ngôn ngữ, nền tảng) kèm một mã khách ngẫu nhiên (UUID). Sau hai phút phát thực tế, phim được gửi một lần dưới dạng lượt xem trang có tiêu đề **"Tên phim (năm)"** (năm lấy từ trang, hoặc từ TMDB nếu bạn đã đặt khóa), mỗi lần với một mã ngẫu nhiên mới và một địa chỉ cố định thay cho địa chỉ thật, nên có thể đếm số lượt nhưng không bao giờ liên kết được với bạn hay với nhau.
- **Quốc gia:** lấy từ cài đặt vùng của hệ thống (ví dụ `VN`), không lấy từ địa chỉ IP; được gửi cùng các sự kiện sử dụng và báo cáo lỗi, không bao giờ gửi cùng tên phim.
- **Báo cáo lỗi** được gửi với cùng sự đồng ý đó: các lỗi không được xử lý và các tiến trình bị sập được gửi dưới dạng sự kiện `app_error` kèm loại lỗi, dòng đầu tiên của lỗi đã được xóa đường dẫn tệp, địa chỉ, địa chỉ e-mail và ID, vị trí xảy ra trong mã của ứng dụng, phiên bản và nền tảng. Cùng một lỗi chỉ được gửi một lần mỗi lần chạy, tối đa 10 lỗi mỗi lần chạy.
- Các yêu cầu thống kê dùng phiên riêng, tách biệt với trình chặn quảng cáo bảo vệ các trang.
- **TMDB** (chỉ khi dùng khóa của riêng bạn): nội dung tìm kiếm, tên các phim bộ bạn theo dõi (để tìm tập mới) và tựa phim đang xem (cho dịch vụ chính thức) được gửi đến TMDB, như với mọi ứng dụng TMDB.
- URL và nội dung tìm kiếm **không bao giờ** được gửi đến phần thống kê. Tìm kiếm được ghi nhớ, lịch sử xem và thống kê chỉ nằm trên máy tính này và có thể tắt trong phần cài đặt.
- **AniList / MyAnimeList** (chỉ sau khi bạn kết nối): tên bộ anime và tập bạn đã xem xong được gửi tới dịch vụ đó để cập nhật danh sách của bạn.

---

## Thêm trang

Thêm một dòng vào `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: id nhóm; tên hiển thị của nhóm là khóa `group_<id>` trong các tệp ngôn ngữ.
- `domains`: chính trang đó và các tên miền bản sao; chỉ cho phép điều hướng đến những tên miền này.

Sau khi được push lên `main`, các ứng dụng đã cài sẽ nhận trang mới trong vòng sáu giờ mà không cần bản phát hành.

---

## Thêm ngôn ngữ

1. Sao chép `src/locales/en.json` thành `src/locales/<code>.json`.
2. Dịch các giá trị (giữ nguyên các khóa).
3. Khởi động lại ứng dụng; ngôn ngữ sẽ tự động xuất hiện trong cài đặt.

---

## Giấy phép

MIT, xem [LICENSE](../LICENSE).

> AllStreams chỉ là một trình duyệt; nó không lưu trữ hay phân phối bất kỳ nội dung nào. Các trang bên thứ ba được liệt kê chịu trách nhiệm về nội dung và tính hợp pháp của nội dung đó. Người dùng có trách nhiệm tuân thủ luật pháp của quốc gia mình.
