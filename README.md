# IELTS/TOEIC Cùng thầy Trần Bằng 8.0/990

Landing page giới thiệu các lớp tiếng Anh của Team IELTS 8.0 tại 274 Lạch Tray, Ngô Quyền, Hải Phòng.

Website tĩnh, chỉ gồm HTML, CSS và JavaScript thuần: không cần cài đặt, không có thư viện ngoài, không dùng API key.

## Chạy trên máy

Cách nhanh nhất: mở tệp `index.html` bằng trình duyệt (bấm đúp).

Hoặc chạy máy chủ nhỏ (cần Python 3), rồi mở http://localhost:8000 :

```bash
python3 -m http.server 8000
```

(Trên Windows có thể dùng `py -m http.server 8000`.)

## Sửa nội dung

| Muốn sửa | Tệp |
| --- | --- |
| Tên, khóa học, giáo viên, Zalo, fanpage, địa chỉ, học phí | `assets/js/content.js` |
| Tiêu đề trang và mô tả SEO (Google, Facebook) | phần `<head>` trong `index.html` |
| Màu sắc, bố cục | `assets/css/styles.css` |
| Ảnh | thư mục `assets/img/` |

Muốn hiện nút **Gọi điện**: trong `content.js` đặt `phoneLink: "tel:0966402807"` (để trống thì nút ẩn).

## Đăng ký

Website chưa có biểu mẫu lưu dữ liệu. Học viên đăng ký bằng cách nhắn Zalo hoặc Messenger fanpage.
Nếu sau này muốn có biểu mẫu, có thể dùng Google Form (miễn phí) rồi thêm nút dẫn tới link form.

## Đưa lên mạng

Repo này đã cấu hình cho **GitHub Pages**: Settings → Pages → Source: *Deploy from a branch*, Branch: `main`, thư mục `/ (root)`.
Mỗi lần sửa và push lên nhánh `main`, website tự cập nhật sau khoảng 1 phút.

Nếu dùng tên miền riêng, thêm tên miền ở Settings → Pages → Custom domain, rồi cập nhật đường dẫn ảnh chia sẻ `og:image` trong `index.html` thành địa chỉ đầy đủ.
