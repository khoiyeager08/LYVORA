# Changelog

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
