# Cùng con lớn lên — Sổ tay gia đình

Website tĩnh bằng HTML, CSS và JavaScript thuần. Không cần framework, backend hay cài đặt package.

## Chạy thử
Mở `index.html` trực tiếp bằng trình duyệt.

## Đưa lên GitHub Pages
1. Tạo một repository GitHub mới, ví dụ `cung-con-lon-len`.
2. Upload toàn bộ file trong thư mục này lên nhánh `main`.
3. Vào **Settings → Pages**.
4. Ở **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn branch `main`, folder `/ (root)`, nhấn **Save**.
6. Sau khi GitHub Pages deploy xong, website sẽ có địa chỉ dạng `https://TEN-TAI-KHOAN.github.io/cung-con-lon-len/`.

Nếu muốn dùng làm trang chủ tài khoản, có thể đặt tên repository là `TEN-TAI-KHOAN.github.io`.

## Chỉnh sửa nội dung
- Nội dung và cấu trúc: `index.html`
- Màu sắc, bố cục, responsive: `styles.css`
- Menu và checklist: `script.js`

Checklist quan sát được lưu trong localStorage của trình duyệt hiện tại, không đồng bộ giữa thiết bị của hai vợ chồng. Google Fonts cần internet; nếu muốn chạy hoàn toàn offline, bỏ dòng `@import` trong `styles.css`.
