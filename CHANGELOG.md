# Changelog

## [1.31.1] - 2026-12-23
- VOIDRA: màn kết mới khi hạ Vorath, "Phong Ấn Vạn Ngữ". Năm linh hồn boss thoát ra, những từ bạn đã gõ đúng kết thành xích, bạn gõ 3 từ cuối để khóa ấn.
- VOIDRA: hạ đủ 5 boss mà chưa đủ Unit thì có cảnh mới: khe nứt mở ra, con mắt nhìn ra, hai bàn tay cố xé rộng khe rồi bị phong ấn ép đóng lại.
- Nhạc và âm thanh riêng cho màn kết. Từ lần hạ thứ hai có thể bỏ qua, và xem lại được trong Hồ sơ boss.
- Phần thưởng hạ Vorath được lưu ngay lúc hạ, thoát giữa màn kết không mất.
- Dữ liệu học và dữ liệu game giữ nguyên, không đổi cấu trúc.

## [1.31.0] - 2026-12-23
- Đọc hiểu: 20 bài đọc mới (2 bài mỗi Unit) với 120 câu hỏi có giải thích, nghe đọc bài, tô sáng chỗ chứa đáp án.
- Thi thử có thêm bài đọc hiểu, thêm đề Thi đọc hiểu, chọn được phạm vi đề theo Unit, xem lại bài đọc và điểm từng phần sau khi nộp.
- Thêm 50 câu Tình huống. Mỗi dạng bài trong mỗi Unit nay có ít nhất 6 câu.
- Game Hub: khu vực game mới, có trang chi tiết, chơi toàn màn hình, sao lưu dữ liệu game, ảnh bìa chuyển động khi di chuột.
- Game VOIDRA chơi ngay trên web, dùng chung tên và kho từ vựng Level 2 với phần học. Chơi được bằng Từ của tôi (không tính thưởng).
- Một game bí ẩn đang bị phong ấn trong Game Hub.
- Ứng dụng Windows có màn hình mở đầu và chơi game toàn màn hình được.
- Trước khi nâng cấp, tiến độ được sao một bản sang khóa `lyvora_backup_1.31.0`. Khóa `lyvora2` và cấu trúc dữ liệu không đổi.
- Sửa lỗi mục cuối thanh bên bị khung tên che trên màn hình thấp.

## [1.30.0] - 2026-12-22
- Thông báo khi có phiên bản mới, kèm nội dung thay đổi.
- Level có dữ liệu tự được bật; thành tựu Unit tính riêng theo level.
- Đổi danh mục tài nguyên `manifest.json` → `registry.json` (boot, build, validate, test). File cũ được giữ tạm.
- Dữ liệu v2 (khóa `lyvora2`, tách `study`/`game`), migration có sao lưu; `lyvora1` giữ nguyên.
- Sửa lỗi: dữ liệu `lyvora1` hỏng được sao lưu sang `lyvora1_corrupt_<thời gian>` trước khi ghi đè (cập nhật baseline của `store.js`).
- Thêm `js/core/vocab-service.js`: dịch vụ từ vựng dùng chung nhiều level; `SC`/`CF` đổi theo level đang mở.

## [1.29.1]
- Sửa lỗi phông chữ: nhúng font Be Vietnam Pro (woff2, giấy phép OFL) vào `assets/fonts/`, khai báo trong `css/foundation/fonts.css`.
- Bổ sung fallback `system-ui...` cho mọi chỗ chỉ khai báo `"Be Vietnam Pro",sans-serif`.
- `build_single.py` nhúng font base64 vào bản single HTML.

## [1.29.0] - 2026-12-21
- Tái cấu trúc thư mục CSS và JavaScript theo nhóm chức năng.
- Dùng `manifest.json` làm nguồn duy nhất cho thứ tự nạp CSS, JavaScript và dữ liệu.
- Chuẩn hóa build single HTML và quy trình phát hành offline.
- Thêm kiểm tra JSON, đường dẫn, câu hỏi, ID ổn định và Unit.
- Loại bỏ phụ thuộc Google Fonts; dùng font hệ thống để hỗ trợ offline.
- Giữ nguyên nội dung JSON Level 2, localStorage key `lyvora1`, XP, thành tựu, chuỗi ngày và Leitner.

## [1.28]
- Phiên bản source gốc trước khi tái cấu trúc.
