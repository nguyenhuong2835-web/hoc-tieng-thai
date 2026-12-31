# Sabai Thai · Học tiếng Thái

Phiên bản 21 (31/12/2026), giao diện lộ trình mới. Đây là bản xuất **toàn bộ mã nguồn web tĩnh** gồm HTML, CSS, JavaScript, dữ liệu bài học và tài nguyên. Không cần build, npm, server, API key hoặc đăng nhập ChatGPT.

## Đưa lên GitHub Pages

1. Giải nén ZIP. Trong thư mục sau khi giải nén, bạn sẽ thấy trực tiếp `index.html`, các tệp JS, CSS, font, hình ảnh và tài liệu này.
2. Mở repository GitHub của bạn. Nếu cập nhật web cũ, hãy mở đúng repository đã triển khai; nếu tạo mới, tạo một repo (public nếu dùng GitHub Free).
3. Trên tab **Code**, chọn **Add file > Upload files**. Tải toàn bộ nội dung đã giải nén vào thư mục nguồn đang dùng để publish (thông thường là root của nhánh `main`), không tải nguyên ZIP và không lồng thêm một thư mục. Bảo đảm `index.html` nằm đúng ở root. Commit các tệp, ghi chú ví dụ “Update Sabai Thai v21”. Khi cập nhật giữ nguyên tên tệp để thay thế phiên bản cũ.
4. Vào **Settings > Pages**. Ở **Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/(root)`, rồi **Save**. Nếu repo đang dùng cách triển khai khác, điều chỉnh nguồn để trỏ đến các tệp vừa tải.
5. Chờ GitHub Actions triển khai xong. Mở URL được hiển thị ở Settings > Pages. Nếu thấy giao diện cũ, tải lại bằng Ctrl+F5 (Windows) hoặc xóa cache của trang, KHÔNG xóa dữ liệu trang nếu muốn giữ tiến độ.

Tất cả đường dẫn tệp nội bộ là tương đối, hỗ trợ dạng `https://<tên-user>.github.io/<tên-repo>/`. Tệp `.nojekyll` giúp phục vụ trực tiếp các tệp tĩnh; có thể cần bật hiển thị tệp ẩn để tải tệp này.

### Chạy thử cục bộ (không bắt buộc)

Có thể mở `index.html` để xem nhanh. Để thử giống website thật, chạy từ thư mục chứa `index.html`:

```bash
python -m http.server 8000
```

Sau đó truy cập http://localhost:8000/ trong trình duyệt. Không cần cài thêm thư viện JavaScript.

## Những gì được giữ nguyên

- Bảng chữ cái: 44 phụ âm, 28 nguyên âm; nền vàng chữ đã học, dấu tích xanh chữ đã thuộc.
- Hành trình 21 ngày, bài luyện nhận diện, viết, nghe, kiểm tra; ngày 1 không đòi hỏi ôn bài cũ.
- 813 từ và cụm từ thuộc 32 chủ đề; ghép vần, từ nối, từ đọc đặc biệt; ôn tập thông minh.
- Ngữ pháp, ghép câu (đọc từng từ khi chọn nếu có giọng), hội thoại, câu chuyện, luyện nghe; cách nói nam/nữ.
- Từ đã lưu, tiến độ, cài đặt âm thanh, hoạt động và chuỗi ngày học.
- Dịch Thái–Việt và Việt–Thái, từ điển sẵn có; MyMemory cho nội dung ngoài từ điển và liên kết Google Dịch.

## Lưu ý khi sử dụng

- Tiến độ và tùy chọn lưu cục bộ trong `localStorage` của trình duyệt (khóa `sabai`), không có dữ liệu cá nhân của người tạo web trong ZIP. Mỗi người bắt đầu riêng; không đồng bộ qua tài khoản hay thiết bị. Chuyển từ ChatGPT Sites sang GitHub Pages là đổi origin, vì vậy tiến độ trước đó không tự chuyển. Cập nhật ở cùng địa chỉ GitHub Pages thường giữ tiến độ nếu không xóa dữ liệu trình duyệt.
- Phát âm dùng Web Speech API với giọng tiếng Thái có trên hệ điều hành/trình duyệt; nếu máy không có giọng phù hợp, web cung cấp hỗ trợ bằng chữ hoặc liên kết Google Dịch. Không cần API key cho phát âm, nhưng không bảo đảm thiết bị nào cũng có giọng.
- Nội dung học, font và tài nguyên được đóng gói cục bộ. Dịch câu ngoài từ điển cần kết nối internet và dịch vụ MyMemory có thể hết hạn mức hoặc lỗi; có liên kết Google Dịch thay thế. Không nhập thông tin riêng tư vào chức năng dịch trực tuyến.
- Font Noto kèm điều khoản trong `license.txt`. Giữ tệp này khi phân phối.
- Bản xuất dựa trên phiên bản 21; bổ sung README và .nojekyll để triển khai GitHub Pages, đồng thời sửa lỗi nút Thử dịch nhanh lấy sai ngôn ngữ đầu vào. Các tệp còn lại được giữ nguyên. Không có thông tin xác thực, metadata hosting riêng của ChatGPT hoặc dữ liệu học tập cá nhân.

## Cấu trúc

- `index.html`: khung website và các liên kết tài nguyên.
- `app.js`, `path.js`, `daily.js`, `mastery.js`, `focus.js`, `course.js`: điều hướng, bảng chữ cái và lộ trình học.
- `data.js`, `spelling.js`, `vocabulary-extra.js`, `learning.js`, `dialogues-extra.js`, `stories.js`, `stories-extra.js`, `special-reading.js`: nội dung và bài tập.
- `speech-style.js`, `audio-settings.js`, `translate.js`: cách nói, âm thanh, dịch.
- Các tệp CSS, SVG, TTF: giao diện, hình ảnh và font chữ.
