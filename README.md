# Sabai Thai – Website học tiếng Thái (v15)

Bản xuất mã nguồn tĩnh từ phiên bản 15 đã xuất bản ngày 19/12/2026.
Mã nguồn đối chiếu: `475823cf9b2ee82ead04dc15ccbf145d9623d873`.

Bản này giữ nguyên byte của toàn bộ tệp chạy website tại phiên bản đó: HTML, CSS, JavaScript, ảnh SVG, bốn font và giấy phép font. Nội dung gồm khóa 21 ngày, 813 từ/cụm từ thuộc 32 chủ đề; 18 bài ngữ pháp, 54 bài ghép câu, 22 hội thoại mẫu và 13 câu chuyện tương tác. Không chứa khóa API, đăng nhập ChatGPT, lịch sử Git hay dữ liệu tiến độ cá nhân. Các tệp gốc được chuyển từ thư mục `dist/` ra ngay thư mục gốc để GitHub Pages phục vụ trực tiếp. Thêm `.nojekyll`, README này và tiện ích `tien-do.html` để hỗ trợ sao lưu/chuyển tiến độ, không thay đổi trang học chính. Manifest riêng của nền tảng ChatGPT không cần cho GitHub Pages nên không đưa vào.

## Triển khai trên GitHub Pages (không cần build)

1. Giải nén ZIP.
2. Đăng nhập GitHub, chọn **New repository**, đặt tên chẳng hạn `sabai-thai`.
3. Nếu dùng GitHub Free, chọn Public để sử dụng GitHub Pages. Lưu ý: trang Pages có thể truy cập công khai; bản hiện tại vẫn có tên gọi cá nhân hóa "Hường" ở lộ trình theo thiết kế cũ. Nếu muốn giữ riêng tư hoặc đổi tên trước khi công khai, hãy chỉnh trước khi tải lên.
4. Mở repository, chọn **Add file → Upload files**. Tải **các tệp bên trong ZIP** lên thư mục gốc (không tải ZIP hoặc cả thư mục lồng), bảo đảm `index.html` xuất hiện ngay ở gốc nhánh main. Giữ đúng tên tệp, font và chữ hoa/thường. Commit changes.
5. Kiểm tra có tệp trống `.nojekyll` ở gốc. Nếu trình chọn tệp không hiện tệp ẩn này, vào **Add file → Create new file**, đặt tên `.nojekyll`, để trống nội dung và commit. Tệp này bỏ bước xử lý Jekyll.
6. Mở **Settings → Pages → Build and deployment**, đặt **Source: Deploy from a branch**, chọn **Branch: main**, **Folder: / (root)**, bấm **Save**.
7. Theo dõi tab Actions cho đến khi deploy thành công. Quay lại Settings → Pages để lấy URL chính thức. Ví dụ: `https://TEN-TAI-KHOAN.github.io/sabai-thai/`. Mở URL trên trình duyệt, tải lại nếu cần.

Không phải cài Node.js, npm, framework, cơ sở dữ liệu, API key hay chạy lệnh build. Không cần ChatGPT Plus để truy cập website đã được GitHub Pages triển khai.

Tài liệu GitHub chính thức: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Chạy thử tại máy (tùy chọn)

Trong thư mục đã giải nén, nếu cài Python 3, mở PowerShell/Terminal và chạy:

```bash
python -m http.server 8000
```

Nếu Windows không nhận lệnh python, thử `py -m http.server 8000`. Mở http://localhost:8000/ và dừng server bằng Ctrl+C. Không khuyến nghị mở trực tiếp file:// vì mỗi trình duyệt có cách xử lý localStorage khác nhau. Nếu thử chạy và sau đó chuyển sang GitHub Pages, dữ liệu của localhost cũng không tự đồng bộ sang tên miền mới.

## Kiểm tra sau triển khai

- Lộ trình: mở ngày 1, học tiếp, lưu & về lộ trình, tải lại; tiến độ vẫn giữ.
- Ghép vần → Từ theo chủ đề: tìm chủ đề, nghe từ và lưu từ; thử bài điền một chữ.
- Giao tiếp → Ghép câu: mỗi từ được chọn gọi chức năng phát âm; kiểm tra kết quả.
- Giao tiếp → Hội thoại: chuyển Nữ/Nam để đổi cách nói, thử câu chuyện tương tác có ghi nhận tiến độ.
- Ôn tập: từ lưu và từ hay sai vẫn xuất hiện theo lịch.
- Dịch: thử tra cục bộ từ "ngân hàng" hoặc "ธนาคาร". Bản dịch câu ngoài từ điển sử dụng MyMemory qua mạng và có thể gặp hạn mức/CORS/lỗi mạng; khi đó bản hiện tại cung cấp liên kết Google Dịch. Không nhập dữ liệu riêng tư khi dịch online.

## Phát âm

Phát âm dùng Web Speech API của trình duyệt, lựa chọn giọng tiếng Thái (th-TH hoặc th) có sẵn từ hệ thống, tốc độ 0,76× hoặc 1×. Các từ ghép câu được xếp hàng phát âm. Website không cần tài khoản ChatGPT; nhưng nếu thiết bị không có giọng tiếng Thái, sẽ không tự đọc được trên web và hiển thị liên kết nghe trên Google Dịch. Bản mã giữ nguyên cơ chế dự phòng. Giọng nam/nữ tổng hợp tùy hệ điều hành; cách nói ค่ะ/คะ/ครับ là lựa chọn nội dung riêng. Nếu dùng Windows, có thể kiểm tra Settings → Time & language → Language & region hoặc Speech để xem gói giọng có sẵn, rồi mở lại trình duyệt. Không cam kết mọi hệ điều hành đều có giọng Thai.

## Giữ và chuyển tiến độ học

Website lưu dữ liệu bằng localStorage, khóa `sabai`: tiến độ, từ lưu, từ hay sai, lịch ôn, câu chuyện và cài đặt. Dữ liệu gắn với origin (giao thức + tên miền + cổng), trình duyệt và hồ sơ sử dụng, không nằm trong mã nguồn ZIP và không đồng bộ giữa tên miền. Do đó chuyển sang GitHub Pages sẽ thấy một bộ tiến độ mới nếu chưa khôi phục.

Để mang tiến độ từ web ChatGPT cũ:

1. Dùng chính trình duyệt/hồ sơ đã học ở trang cũ và mở trang đó.
2. F12 → Console, **tự gõ** lệnh đọc duy nhất dưới đây rồi Enter:

```js
copy(localStorage.getItem('sabai') || '{}')
```

Lệnh chỉ sao chép khóa tiến độ của Sabai Thai vào clipboard; không gửi đi đâu. Nếu trình duyệt không có hàm copy, mở F12 → Application → Local Storage → chọn tên miền trang cũ → tìm khóa `sabai` và sao chép giá trị JSON. Không sao chép các khóa khác.

3. Mở cùng địa chỉ GitHub Pages mới, thêm `tien-do.html` vào URL. Ví dụ `https://TEN-TAI-KHOAN.github.io/sabai-thai/tien-do.html`.
4. Dán JSON vào ô nhập (hoặc chọn bản sao JSON), đánh dấu xác nhận và bấm **Khôi phục tiến độ**. Nếu đã học trên tên miền mới, trước tiên tải bản sao hiện tại vì quá trình khôi phục thay thế dữ liệu mới.
5. Sau khi báo thành công, chọn **Về Sabai Thai**, tải lại trang học. Kiểm tra số ngày đã học và mục từ đã lưu.

Tiện ích cũng cho tải sao lưu JSON tại tên miền hiện tại. Không đưa tệp sao lưu lên repository; giữ riêng trên thiết bị của em. Xóa dữ liệu trang web, dùng chế độ riêng tư, đổi trình duyệt hoặc tên miền có thể làm mất tiến độ nếu không sao lưu.

Tham khảo localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

## Giới hạn

Trang học không có backend hoặc hệ tài khoản riêng. Nội dung bài học gốc chưa được người bản xứ thẩm định toàn bộ. Giao diện và nội dung gốc được giữ nguyên; trang tiện ích sao lưu là bổ sung riêng. GitHub Pages không tự cung cấp quyền truy cập riêng tư giống website Sites. Không công bố dữ liệu cá nhân hoặc tệp sao lưu khi đưa mã lên repo.

## Kết quả kiểm tra bản xuất (21/12/2026)

- Đối chiếu 27 tệp gốc bằng byte với commit của phiên bản 15: khớp hoàn toàn.
- 28 tham chiếu tệp trong HTML/CSS: đều tìm thấy, không sử dụng đường dẫn tuyệt đối từ gốc tên miền. Kiểm tra cú pháp toàn bộ JavaScript: đạt.
- Mô phỏng GitHub Pages với website tĩnh trong thư mục con `/sabai-thai/`: trang tải đúng; ôn từ và tiếp tục đúng thẻ sau khi tải lại; ghép câu đúng 3 từ; tra từ nội bộ "ngân hàng" → "ธนาคาร" thành công.
- Giọng đọc: kiểm thử logic bằng giọng Thái giả lập, xác minh chọn giọng, tốc độ, xếp hàng từng từ và dự phòng; trình duyệt kiểm thử không có giọng đọc Thái thực nên chưa xác nhận được âm thanh thực tế. Nút nghe và chọn từng từ đã hiển thị liên kết Google Dịch đúng khi thiếu giọng.
- Tiện ích tiến độ: từ chối dữ liệu rỗng, khôi phục dữ liệu thử có 2 ngày hoàn thành và từ lưu; mở lại trang học hiển thị đúng. Dữ liệu thử không được đưa vào ZIP.
- Chưa triển khai trên repository GitHub thực tế vì bản xuất được chuẩn bị cho em tự tải lên. Dịch online MyMemory và âm thanh thực tế trên từng thiết bị cần thử lại sau triển khai; không phụ thuộc ChatGPT nhưng phụ thuộc dịch vụ/trình duyệt và kết nối mạng.
