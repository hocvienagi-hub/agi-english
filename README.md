# AGI English

App học và ôn thi tiếng Anh cho học sinh lớp 1 đến lớp 12 của Học viện AGI, bám khung chương trình Global Success: thẻ từ có hình và giọng đọc, mẫu câu, ngữ pháp, trò chơi, bài tập, đề ôn thi, tải tài liệu lên để làm bài.

**Mở app:** https://hocvienagi-hub.github.io/agi-english/

## Cài lên máy
- **Android, máy tính (Chrome, Edge):** mở link, chọn **Cài đặt ứng dụng**.
- **iPhone, iPad:** mở link bằng Safari, bấm Chia sẻ, chọn **Thêm vào MH chính**.
- Muốn học khi mất mạng: vào trang của lớp mình, kéo xuống cuối, bấm **Tải lớp**.

Điểm, huy hiệu và tài liệu tải lên chỉ lưu trên máy của học sinh, không gửi về đâu.

## Dành cho người chỉnh sửa
- Trang chạy thẳng từ các tệp ở đây, không cần build khi đăng. `data/`: nội dung bài học từng lớp (sinh từ `content/` bằng `tools/build.py`, hình gói bằng `tools/pics.py`, giọng đọc tạo bằng `tools/tts.py`). `js/`: màn hình, trò chơi, chấm điểm, tài liệu. `img/p/`: hình theo lớp. `audio/`: giọng đọc theo Unit.
- Sửa mã hoặc nội dung: đẩy lên là máy học sinh tự nhận bản mới khi có mạng.
- Sửa hình, giọng đọc hoặc phông chữ: tăng số trong `MEDIA` ở `sw.js` để máy đã lưu bản cũ tải lại. Tệp trong `audio/` phải đi cùng `data/` của lớp đó, vì `data/` ghi vị trí từng đoạn tiếng.

Ví dụ, bài tập và bài đọc soạn riêng cho ứng dụng. Ứng dụng không phải sản phẩm của Nhà xuất bản Giáo dục Việt Nam.
Giấy phép hình, phông chữ và thư viện dùng kèm: xem `GIAY-PHEP.txt`.
