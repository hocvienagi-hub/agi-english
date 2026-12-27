# AGI English

App học và ôn thi tiếng Anh cho học sinh lớp 1 đến lớp 12 của Học viện AGI, bám khung chương trình Global Success. 170 Unit học theo từng phần của sách (hội thoại và đóng vai, từ vựng, phát âm, ngữ pháp, nghe, nói, đọc, viết, dự án, Review), kèm thẻ từ có hình, trò chơi, đề ôn thi và mục tải tài liệu lên để làm bài.

**Mở app:** https://hocvienagi-hub.github.io/agi-english/

## Cài lên máy
- **Android, máy tính (Chrome, Edge):** mở link, chọn **Cài đặt ứng dụng**.
- **iPhone, iPad:** mở link bằng Safari, bấm Chia sẻ, chọn **Thêm vào MH chính**.
- Muốn học khi mất mạng: vào trang của lớp mình, kéo xuống cuối, bấm **Tải lớp**.

Điểm, huy hiệu, bài viết và tài liệu tải lên chỉ lưu trên máy của học sinh, không gửi về đâu. Giọng học sinh thu trong bài học bị xoá khi rời trang.

## Dành cho người chỉnh sửa
- Trang chạy thẳng từ các tệp ở đây, không cần build khi đăng. `data/`: nội dung bài học từng lớp (sinh từ `content/` bằng `tools/build.py --audio`, hình gói bằng `tools/pics.py`, giọng đọc tạo bằng `tools/tts.py` và `tools/tts_bai.py`). Trong `content/`, `gNN.txt` là từ vựng, ngữ pháp, bài tập; `bNN.txt` là bài học theo từng phần của sách. `js/`: màn hình, trò chơi, chấm điểm, tài liệu. `img/p/`: hình theo lớp. `audio/`: giọng đọc theo Unit.
- Sửa mã hoặc nội dung: đẩy lên là máy học sinh tự nhận bản mới khi có mạng.
- Hình và giọng đọc có mã số ở cuối đường dẫn nên máy học sinh tự tải bản mới khi tệp đổi. Sửa phông chữ thì tăng số trong `MEDIA` ở `sw.js`. Tệp trong `audio/` phải đi cùng `data/` của lớp đó, vì `data/` ghi vị trí từng đoạn tiếng.

Ví dụ, bài tập và bài đọc soạn riêng cho ứng dụng. Ứng dụng không phải sản phẩm của Nhà xuất bản Giáo dục Việt Nam.
Giấy phép hình, phông chữ và thư viện dùng kèm: xem `GIAY-PHEP.txt`.
