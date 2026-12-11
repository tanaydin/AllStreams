# AllStreams

**Trình duyệt máy tính gom hàng trăm trang phim lẻ, phim bộ, anime và phát trực tiếp vào một cửa sổ duy nhất, đồng thời chặn cửa sổ bật lên, chuyển hướng và quảng cáo.**

Xây dựng trên Electron; chạy trên Linux, Windows và macOS. Danh sách trang được tổng hợp từ [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Màn hình chính](screenshots/main.png)

---

## Mục lục

- [Điểm nổi bật](#điểm-nổi-bật)
- [Ảnh chụp màn hình](#ảnh-chụp-màn-hình)
- [Phím tắt](#phím-tắt)
- [Chi tiết tính năng](#chi-tiết-tính-năng)
- [Cài đặt ứng dụng](#cài-đặt-ứng-dụng)
- [Phát triển và đóng gói](#phát-triển-và-đóng-gói)
- [Thư mục dữ liệu và sao lưu](#thư-mục-dữ-liệu-và-sao-lưu)
- [Quyền riêng tư](#quyền-riêng-tư)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Thêm trang](#thêm-trang)
- [Thêm ngôn ngữ](#thêm-ngôn-ngữ)
- [Giấy phép](#giấy-phép)

---

## Điểm nổi bật

| | |
|---|---|
| 🛡️ **Chống cửa sổ bật lên và quảng cáo** | Chặn cửa sổ mới/bật lên, chuyển hướng sang trang khác và các yêu cầu quảng cáo/theo dõi. |
| 🔎 **Tìm trên mọi trang** | Tìm một phim lẻ hoặc phim bộ trên hàng trăm trang cùng lúc; kết quả hiển thị theo từng trang hoặc gộp theo tên phim, kèm bộ lọc năm, loại và thể loại. |
| 📍 **Xem ở đâu** | Chọn một kết quả khớp từ TMDB và xem trực tiếp những trang nào có phim đó, kể cả các phiên bản khác và phần tiếp theo. |
| ⌨️ **Bảng lệnh** | `Ctrl+P` tìm bất kỳ trang, phim đã lưu, danh sách phát, mục lịch sử, hồ sơ hoặc lệnh nào chỉ bằng vài chữ cái. |
| ⏯️ **Xem tiếp từ chỗ đã dừng** | Mọi phim/tập bạn xem đều được ghi lại, vị trí video được lưu mỗi 5 giây và khôi phục khi mở lại trang. |
| 📚 **Thư viện** | Danh sách Xem sau, danh sách phát chứa mục từ nhiều trang khác nhau, lịch sử xem và thống kê xem. |
| ⏭️ **Tự động phát tập tiếp theo** | Gần cuối một tập, tập tiếp theo sẽ bắt đầu sau 10 giây đếm ngược. |
| 🌙 **Hẹn giờ ngủ** | Tạm dừng video (hoặc thoát) sau 15–120 phút hoặc khi video hiện tại kết thúc. |
| ⭐ **Yêu thích** | Mở trang yêu thích chỉ bằng một phím: `Ctrl+1…9`. |
| 🖼️ **Hình trong hình và trình phát mini** | Tách video ra cửa sổ PiP, hoặc thu nhỏ ứng dụng thành cửa sổ nhỏ luôn nằm trên cùng. |
| 👥 **Hồ sơ** | Yêu thích, thư viện, lịch sử, cài đặt và đăng nhập trang (cookie) riêng cho từng người. |
| 🔒 **Khóa trẻ em** | Mã PIN cho từng hồ sơ bảo vệ phần cài đặt và ẩn các nhóm trang được chọn. |
| 🎨 **Giao diện** | Tối, sáng hoặc theo hệ thống. |
| 🩺 **Kiểm tra tình trạng trang** | Phát hiện trang bị sập hoặc đã chuyển sang tên miền mới; cập nhật trang đã chuyển chỉ với một cú nhấp. |
| 🎬 **Tích hợp TMDB** | Với khóa TMDB của riêng bạn, tìm kiếm sẽ hiển thị áp phích, năm, điểm đánh giá và tóm tắt. |
| 🌍 **26 ngôn ngữ** | 26 ngôn ngữ giao diện; ngôn ngữ hệ thống được nhận diện tự động. |
| 💾 **Sao lưu** | Xuất / khôi phục dữ liệu hồ sơ dưới dạng một tệp JSON duy nhất. |

---

## Ảnh chụp màn hình

### Tìm kiếm trên nhiều trang
Tìm kiếm bắt đầu từ các trang yêu thích của bạn rồi lan sang mọi trang đang bật. Có bộ lọc nhóm, tìm kiếm gần đây, bộ lọc năm / loại / thể loại, chế độ xem "Theo trang / Theo tên phim" và chế độ "xem ở đâu".

![Tìm kiếm](screenshots/search.png)

### Xem ở đâu
Nhấp vào một kết quả khớp từ TMDB để xem những trang nào có phim đó, cập nhật trực tiếp trong khi tìm kiếm. Các năm khác và phần tiếp theo được gắn nhãn. Bộ lọc năm, loại và thể loại nằm phía trên kết quả; huy hiệu 🌙 trên thanh công cụ cho biết hẹn giờ ngủ đang chạy.

![Xem ở đâu](screenshots/where-to-watch.png)

### Bảng lệnh
`Ctrl+P`: gõ vài chữ cái để chuyển đến một trang, phim đã lưu, danh sách phát, mục lịch sử, hồ sơ hoặc lệnh.

![Bảng lệnh](screenshots/palette.png)

### Thư viện
Xem tiếp, Xem sau, Lịch sử, Thống kê và danh sách phát.

![Thư viện](screenshots/library.png)

### Thống kê xem (giao diện sáng)
Thời gian xem trong tuần này và tổng cộng, số video đã xem xong, chuỗi ngày liên tiếp, 7 ngày gần nhất và các trang được xem nhiều nhất.

![Thống kê](screenshots/statistics.png)

### Cài đặt
Hồ sơ, khóa trẻ em, ngôn ngữ, giao diện, hành vi khi khởi động, số tìm kiếm đồng thời, hành động của hẹn giờ ngủ, tự động phát tập tiếp theo, lịch sử, trình chặn quảng cáo, nhóm trang, khóa TMDB, thống kê sử dụng và sao lưu.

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
| `Alt + ←` | Quay lại |
| `Alt + →` | Tiến tới |
| `F5` | Tải lại |
| `Ctrl + PageUp` | Trang trước |
| `Ctrl + PageDown` | Trang tiếp theo |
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

### Trình phát video

Các phím này hoạt động khi trang đang được chọn, với video chính của trang (kể cả bên trong iframe):

| Phím tắt | Thao tác |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Tua tới / lùi 10 giây |
| `Ctrl + ↑` / `Ctrl + ↓` | Tăng / giảm âm lượng |
| `Ctrl + ]` / `Ctrl + [` | Nhanh hơn / chậm hơn (mỗi bước 0,25×) |
| `Ctrl + \` | Tốc độ bình thường |
| `Ctrl + Space` | Phát / tạm dừng |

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
| `‹` bộ chọn trang `›` | Trang trước / danh sách trang / trang tiếp theo |
| 📚 | Thư viện |
| 🔖 | Lưu trang này |
| ⧉ | Hình trong hình |
| ▣ | Trình phát mini |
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
- Tìm trong các trang yêu thích trước, sau đó lần lượt đến mọi trang đang bật khác.
- Có thể điều chỉnh số trang được tìm cùng lúc (1–12, mặc định 6).
- Có thể chọn nhóm cần tìm trên màn hình tìm kiếm.
- Kết quả có thể hiển thị **theo trang** hoặc **gộp theo tên phim**.
- Các lượt tìm được giữ trong bộ nhớ trong suốt phiên; tìm lại sẽ hiện kết quả ngay lập tức. 30 lượt tìm gần nhất được liệt kê (không bao giờ ghi ra đĩa).
- Có thể dừng tìm kiếm bất cứ lúc nào.
- **Bộ lọc:** khoảng năm áp dụng cho các kết quả khớp từ TMDB và cho kết quả của trang có năm trong tên (kết quả không có năm vẫn hiển thị); loại (phim lẻ / phim bộ) và thể loại lọc các kết quả khớp từ TMDB.
- **Xem ở đâu:** nhấp vào một kết quả khớp từ TMDB để liệt kê các trang có phim đó, cập nhật trực tiếp trong khi tìm kiếm. Kết quả khớp chính xác (cùng tên, năm ± 1) xếp đầu, trang yêu thích được ưu tiên; sau đó là các năm khác (bản làm lại, gắn nhãn "năm khác") và phần tiếp theo (tên bắt đầu bằng tên phim, gắn nhãn "liên quan").
- Mọi kết quả đều có thể thêm vào Xem sau hoặc danh sách phát từ menu của nó.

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

### Các trang
- **Hơn 450 trang** được nhóm thành phim lẻ và phim bộ, anime, hoạt hình, phim truyền hình châu Á, TV trực tiếp, thể thao trực tiếp, phát lại thể thao, phim kinh điển, kho lưu trữ phim, phim độc lập, xem chung và nhiều hơn nữa.
- Có thể tắt nhóm hoặc từng trang riêng lẻ trong cài đặt.
- **Mở khi khởi động:** trang yêu thích đầu tiên, trang gần nhất, trang web gần nhất, hoặc trang đầu tiên trong danh sách.

### Kiểm tra tình trạng trang
- Chạy theo yêu cầu từ cài đặt, hoặc tự động mỗi ngày một lần (1 phút sau khi khởi động).
- Kiểm tra mọi trang trong một phiên riêng với 12 yêu cầu song song: **ổn**, **sập** hoặc **đã chuyển** (chuyển hướng sang tên miền khác).
- Các trang nằm sau kiểm tra của Cloudflare được tính là đang hoạt động.
- Trang đã chuyển được đổi sang tên miền mới chỉ với một cú nhấp.

### Trình phát
- **Hình trong hình:** PiP gốc cho video chính của trang; chuyển sang trình phát mini khi trang không cho phép.
- **Trình phát mini:** cửa sổ thu nhỏ về một góc màn hình và luôn nằm trên cùng; nhấn lần nữa để khôi phục.
- **Điều khiển bằng bàn phím:** tua, âm lượng, tốc độ và phát/tạm dừng cho video chính (xem [Trình phát video](#trình-phát-video)).
- **Tự động phát tập tiếp theo:** 15 giây trước khi kết thúc, trang và các khung trình phát của nó được tìm liên kết "tập tiếp theo"; liên kết được mở sau 10 giây đếm ngược, có thể hủy hoặc bỏ qua ("Phát ngay"). Có thể tắt trong cài đặt.
- **Hẹn giờ ngủ:** 15, 30, 45, 60, 90 hoặc 120 phút, hoặc "Khi video này kết thúc"; "+10 phút" để kéo dài. Thông báo xuất hiện một phút trước đó. Khi hết giờ, video tạm dừng và thoát toàn màn hình, hoặc ứng dụng thoát (tùy cài đặt). Tự động phát tập tiếp theo bị tạm giữ khi hẹn giờ đang chờ video kết thúc và trong 5 phút sau khi hẹn giờ kích hoạt.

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

Dùng một trong các gói đã đóng gói (được tạo vào `dist/` bởi `npm run dist`):

| Nền tảng | Gói |
|---|---|
| Linux | `AllStreams-<version>.AppImage` hoặc `.deb` |
| Windows | Trình cài đặt NSIS hoặc `.exe` di động |
| macOS | `.dmg` |

Linux AppImage:

```bash
chmod +x AllStreams-1.0.0.AppImage
./AllStreams-1.0.0.AppImage
```

---

## Phát triển và đóng gói

Yêu cầu: Node.js 20+ và npm.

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

GitHub Actions (`.github/workflows/build.yml`) chạy cả hai bộ kiểm thử, sau đó dựng gói cho Linux, Windows và macOS; thẻ `v*` sẽ phát hành chúng dưới dạng một bản release.

### Biến môi trường

| Biến | Mô tả |
|---|---|
| `ALLSTREAMS_GA_ID` | Google Analytics 4 Measurement ID (tùy chọn) |
| `ALLSTREAMS_GA_SECRET` | API secret của GA4 Measurement Protocol (tùy chọn) |
| `ALLSTREAMS_USER_DATA` | Dùng một thư mục dữ liệu khác (được dùng bởi các bài kiểm thử) |

Nếu cả hai đều trống, tính năng thống kê sẽ tắt hoàn toàn và người dùng không bao giờ bị hỏi. Cũng có thể lưu chúng trong `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), tệp này được git bỏ qua; trong CI chúng lấy từ các secret `GA_MEASUREMENT_ID` và `GA_API_SECRET`.

---

## Thư mục dữ liệu và sao lưu

Mọi dữ liệu nằm trong thư mục dữ liệu người dùng (bản phát triển và bản đóng gói dùng chung):

| Nền tảng | Vị trí |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Tệp theo từng hồ sơ: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`.
Tệp dùng chung: `profiles.json` (các hồ sơ và mã băm PIN khóa trẻ em của chúng), `site-health.json`, `site-overrides.json` (tên miền của các trang đã chuyển), `search-templates.json` (bộ nhớ đệm mẫu tìm kiếm), `analytics-id.json`.
Hồ sơ mặc định dùng chính thư mục này; các hồ sơ khác nằm trong `profiles/<id>/`.

**Sao lưu:** Cài đặt → Sao lưu → Xuất… / Nhập…. Cài đặt, yêu thích, thư viện, lịch sử và thống kê của hồ sơ đang dùng được ghi vào `allstreams-backup-YYYY-MM-DD.json`. Khi nhập sẽ yêu cầu xác nhận và khởi động lại ứng dụng.

---

## Quyền riêng tư

- **Google Analytics 4** được dùng cho thống kê sử dụng ẩn danh. Tính năng này là **tùy chọn**: được bật theo mặc định và có thể tắt bất cứ lúc nào trong phần cài đặt. Các bản dựng không có thông tin GA4 không bao giờ gửi bất cứ thứ gì.
- Dữ liệu được gửi: tên sự kiện và các giá trị chung (tên trang, phiên bản, ngôn ngữ, nền tảng) kèm một mã khách ngẫu nhiên (UUID). Sau hai phút phát thực tế, phim được gửi một lần dưới dạng lượt xem trang có tiêu đề **"Tên phim (năm)"** (năm lấy từ trang, hoặc từ TMDB nếu bạn đã đặt khóa), mỗi lần với một mã ngẫu nhiên mới và một địa chỉ cố định thay cho địa chỉ thật, nên có thể đếm số lượt nhưng không bao giờ liên kết được với bạn hay với nhau.
- Các yêu cầu thống kê dùng phiên riêng, tách biệt với trình chặn quảng cáo bảo vệ các trang.
- URL và nội dung tìm kiếm **không bao giờ** được gửi. Lịch sử tìm kiếm không bao giờ được ghi xuống đĩa; lịch sử xem và thống kê chỉ nằm trên máy tính này và có thể tắt trong phần cài đặt.

---

## Cấu trúc dự án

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

## Thêm trang

Thêm một dòng vào `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: id nhóm; tên hiển thị của nhóm là khóa `group_<id>` trong các tệp ngôn ngữ.
- `domains`: chính trang đó và các tên miền bản sao; chỉ cho phép điều hướng đến những tên miền này.

---

## Thêm ngôn ngữ

1. Sao chép `src/locales/en.json` thành `src/locales/<code>.json`.
2. Dịch các giá trị (giữ nguyên các khóa).
3. Khởi động lại ứng dụng; ngôn ngữ sẽ tự động xuất hiện trong cài đặt.

---

## Giấy phép

MIT

> AllStreams chỉ là một trình duyệt; nó không lưu trữ hay phân phối bất kỳ nội dung nào. Các trang bên thứ ba được liệt kê chịu trách nhiệm về nội dung và tính hợp pháp của nội dung đó. Người dùng có trách nhiệm tuân thủ luật pháp của quốc gia mình.
