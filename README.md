# Thiệp kỷ yếu – GitHub Pages

## Chỉnh sửa trước khi đăng
1. Mở `config.js`:
   - Sửa `eventDate`, `eventDateText`, `eventPlace`, `mapQuery`.
   - Sửa hoặc thêm khách trong `window.GUESTS`.
2. Thêm ảnh đúng tên vào `images/`. Tên file và đường dẫn phải khớp.
3. Thêm nhạc MP3 vào `music/nhac.mp3`.
4. Upload toàn bộ nội dung thư mục lên repository GitHub Pages.

## Thêm một khách
Sao chép một object trong `window.GUESTS` ở `config.js`. Khóa phải là tên không dấu, chữ thường, ví dụ `"pham thi mai"`. Ảnh cần nằm trong thư mục `images/`.

## Lưu lời chúc và RSVP trực tuyến (Firebase)
GitHub Pages không có máy chủ để lưu dữ liệu. Nếu chưa cấu hình Firebase, phần giao diện vẫn chạy nhưng biểu mẫu sẽ báo chưa gửi trực tuyến.

1. Tạo project tại https://console.firebase.google.com/
2. Tạo ứng dụng Web, sao chép cấu hình SDK.
3. Tạo Firestore Database.
4. Trong `config.js`, thay `firebaseConfig: null` bằng object cấu hình của Firebase.
5. Thiết lập Firestore Rules phù hợp trước khi dùng thật. Không dùng rule mở công khai cho dữ liệu cá nhân. Có thể dùng Firebase Authentication/Cloud Functions để xác thực và chống spam.

## Lưu ý quyền riêng tư
Danh sách khách trong `config.js` được tải xuống trình duyệt và có thể xem trong mã nguồn. Việc kiểm tra tên chỉ là cổng giao diện, không phải xác thực bảo mật. Không đặt thông tin nhạy cảm hoặc riêng tư trong file này. Nếu cần giới hạn thực sự, triển khai xác thực phía máy chủ.

## Bản đồ và ngày
`mapQuery` là nội dung tìm kiếm Google Maps; `eventDate` phải là ngày giờ có múi giờ, ví dụ `2027-05-15T08:00:00+07:00`.
