# Việc cần làm trước khi đưa website lên chạy thật / chạy quảng cáo

Website đang dùng thông tin và ảnh MẪU. Thay các mục sau khi đã có thông tin thật.

## 1. Thông tin công ty (tìm và thay trong `index.html`, `script.js`)
| Hiện đang là | Thay bằng |
|---|---|
| `AURA` / `AURA Home & Interior` | Tên công ty thật (cả phần logo, tiêu đề, dữ liệu SEO) |
| `0900 000 000` / `tel:0900000000` | Số hotline thật |
| `https://zalo.me/0900000000` | Link Zalo thật của công ty |
| `hello@aura-interior.vn` | Email thật |
| `Số 25 Phố Mẫu, Cầu Giấy, Hà Nội` | Địa chỉ trụ sở thật |
| `Số 10 Đường Mẫu, Lê Chân, Hải Phòng` | Địa chỉ chi nhánh thật (xóa nếu không có) |
| Số liệu 15+ năm / 320+ công trình / 60+ nhân sự / 98% | Số liệu thật |
| Tên dự án (Biệt thự Sala, Nhà phố Hiên Nắng...) | Dự án thật của công ty |

## 2. Tên miền
Đổi `https://www.aura-interior.vn` thành tên miền thật trong:
`index.html` (canonical, hreflang, og:url, dữ liệu có cấu trúc), `robots.txt`, `sitemap.xml`.

## 3. Nhận khách từ form
Điền địa chỉ nhận dữ liệu vào `FORM_ENDPOINT` trong `script.js`
(Google Apps Script ghi vào Google Sheets, Formspree, hoặc API riêng).
Nếu để trống, form chỉ chạy thử, KHÔNG gửi thông tin đi đâu.

## 4. Ảnh thật
Ảnh hiện lấy từ Unsplash/Pexels để minh họa. Khi có ảnh công trình thật:
- Đặt vào thư mục `images/`, nén (WebP, rộng khoảng 2000px).
- Thay các đường dẫn ảnh trong `index.html` (thẻ `<img>`, các `.layer` của phần "Không gian"), `style.css` (`.hero-bg`) và ảnh chia sẻ `og:image`.
- Xóa các dòng `<p class="note">Hình ảnh chỉ mang tính chất minh họa</p>`.

## 5. Mã theo dõi quảng cáo
Trong `index.html`, bỏ ghi chú và điền mã thật cho Google tag (GA4 + Google Ads) và Meta Pixel.

## 6. Sau khi đưa lên mạng
- Dùng hosting có HTTPS.
- Đăng ký Google Search Console, nộp `sitemap.xml`.
- Tạo Google Business Profile cho trụ sở để lên kết quả tìm kiếm địa phương.
