# Sổ ghi chú 2027

Sổ ghi chú cho từng ngày của năm 2027: việc cần làm theo giờ, ảnh và tệp minh chứng, nhắc việc qua Google Calendar, và một trang vision board.
Đây là trang web tĩnh, không cần máy chủ. Dữ liệu nằm trong Google Drive của người đăng nhập, thư mục "Sổ ghi chú 2027".

## Cài đặt

1. **GitHub Pages:** trong kho mã này, mở Settings → Pages. Ở Source chọn "Deploy from a branch", chọn nhánh `main`, thư mục `/ (root)`, bấm Save. Địa chỉ trang có dạng `https://TEN.github.io/TEN-KHO/`.
2. **Google Cloud** (https://console.cloud.google.com):
   - Tạo một project.
   - Bật **Google Drive API** và **Google Calendar API**.
   - Google Auth Platform: đặt tên ứng dụng, chọn đối tượng External, rồi bấm Publish app.
   - Tạo Client loại **Web application**. Authorized JavaScript origins là `https://TEN.github.io`, Authorized redirect URIs là địa chỉ trang đầy đủ, có dấu `/` ở cuối.
3. Dán Client ID vào `config.js`. Mã này không phải mật khẩu. Không đưa Client secret vào đây.

## Các tệp

- `index.html`: giao diện và cách hoạt động của sổ.
- `google.js`: đăng nhập, lưu vào Drive, đặt lịch. Đầu tệp có giải thích cách gộp dữ liệu giữa các máy.
- `zip.js`: sao lưu và chuyển dữ liệu.
- `sw.js`: mở được sổ khi mất mạng.
