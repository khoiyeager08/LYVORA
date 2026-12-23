# LYVORA 1.31.1: báo cáo thay đổi và kiểm thử

Ngày 23/12/2026. Nền source: v1.31.0 (commit `7eea593`).

| Bộ kiểm tra | Kết quả |
|---|---|
| Dữ liệu và đường dẫn (`tools/validate_project.py`) | 0 lỗi, 0 cảnh báo |
| Toàn vẹn file (`tests/run_tests.py`) | Đạt |
| Website, Game Hub, nâng cấp từ 1.31.0 giữ dữ liệu (`tests/browser_test.py`) | 120/120 đạt |
| Game VOIDRA, gồm màn kết mới (`tests/voidra/run.js`) | Đạt hết |
| Hạ đủ 5 boss khi chưa đủ Unit: cảnh suýt thoát ra, bỏ qua, thoát giữa chừng | Đạt |
| Thắng Vorath thật trên bản một file, Level 2, xem hết màn kết tới bảng kết quả | Đạt |

Chưa kiểm tra: điện thoại thật, Safari, Firefox, nghe âm thanh bằng tai, ứng dụng Windows 1.31.1 (chưa build).

---

# Bản trước: LYVORA 1.31.0: báo cáo thay đổi và kiểm thử

Ngày 23/12/2026. Nền source: GitHub `khoiyeager08/LYVORA`, commit `da2f46b` (v1.30.0).

## Kết quả kiểm thử

| Bộ kiểm tra | Kết quả |
|---|---|
| Kiểm tra dữ liệu và đường dẫn (`tools/validate_project.py`) | 0 lỗi, 0 cảnh báo |
| Toàn vẹn file và cú pháp JavaScript (`tests/run_tests.py`) | Đạt |
| Website và Game Hub trên Chromium thật (`tests/browser_test.py`) | 120/120 đạt |
| Game VOIDRA (`tests/voidra/run.js`) | 121/121 đạt |
| Ứng dụng Electron 45.6.1: màn hình mở đầu, bỏ qua, nâng từ 1.30.0 lên 1.31.0 trên cùng dữ liệu, Game Hub, VOIDRA, toàn màn hình, mở lại app | 9/9 đạt |

Đã kiểm tra ở cỡ màn hình máy tính 1366×850, máy tính bảng 820×1100, điện thoại 375×740, cả giao diện sáng và tối.

## Chưa kiểm tra được

- **Cài đặt trên Windows thật.** Bộ cài được build trên Linux và đã đối chiếu tên app, mã app, nội dung bên trong. App chạy thử bằng Electron cùng phiên bản trên Linux. Cần cài thử trên máy Windows trước khi phát hành.
- **Điện thoại và máy tính bảng thật**, trình duyệt Safari và Firefox. Mới giả lập kích thước trong Chromium. iPhone không cho web vào toàn màn hình thật nên game chỉ thu gọn thanh trên.
- **GitHub Pages sau khi đẩy lên.** Cần kiểm tra theo `HUONG_DAN_CAP_NHAT.md`.

## Game Hub, VOIDRA và ứng dụng

- Game đổi tên thành VOIDRA, thư mục `games/voidra/`. Khóa lưu, file sao lưu cũ và địa chỉ `#game/lyvora` vẫn dùng được.
- Ứng dụng Windows có màn hình mở đầu khoảng 3 giây trong lúc nạp ngầm; bấm chuột hoặc phím bất kỳ để bỏ qua. Màn hình này lỗi thì sau tối đa 5 giây app vẫn mở.
- Bìa động cho VOIDRA và một game bị phong ấn. Chỉ chạy khi di chuột tới; điện thoại chạy khoảng 5 giây khi thẻ vào giữa màn hình; tắt hẳn khi bật Giảm hiệu ứng chuyển động. Máy yếu thì tự giảm độ phân giải.
- Từ của tôi trong VOIDRA: đã thử thắng một trận độ Khó, so toàn bộ XP, sao, điểm cao, vàng, nhiệm vụ, thành tựu trước và sau, không đổi.
- Sửa lỗi mục Game Hub bị khung tên che, thử ở chiều cao 900, 730, 660 và 600.

## Ngân hàng câu hỏi

Mỗi Unit (cả 10 Unit giống nhau):

| Dạng | Trước | Sau |
|---|---:|---:|
| Ngữ pháp | 19 | 19 |
| Từ vựng | 12 | 12 |
| Tìm lỗi sai | 6 | 6 |
| Tình huống | 1 | 6 |
| Anh → Việt | 6 | 6 |
| Việt → Anh | 6 | 6 |
| Đọc hiểu | 0 | 12 (2 bài × 6 câu) |

Tổng 500 → 670 câu. 380 câu soạn sẵn cũ giữ nguyên từng ký tự nên tiến độ không lệch. Lệnh build báo lỗi nếu có dạng nào dưới 6 câu.

## Lỗi phát hiện và đã sửa khi kiểm thử

- Rời Game Hub giữa trận làm mất XP vừa kiếm. Nay lưu trước khi đóng.
- Phím C, D chọn được đáp án không tồn tại ở câu True/False.
- Ứng dụng Windows chặn quyền toàn màn hình.
- Tên người học bị cắt trên điện thoại hẹp, nhãn menu của game đè lên nhau ở màn hình 375 px.
- Trang chủ hiện tên giáo trình. Đã đổi thành "Giao tiếp cơ bản".

## Thay đổi người học sẽ thấy

- Đề "Thi thử có giờ" từ 30 câu, 30 phút thành 36 câu, 40 phút vì có thêm bài đọc.
- Thành tựu "Hoàn thành Unit" cần làm thêm các câu mới. Thành tựu đã mở vẫn giữ.
- Giờ chơi game không tính vào giờ học.

## File mới (so với GitHub v1.30.0)

- `HUONG_DAN_CAP_NHAT.md`
- `css/learning/reading.css`
- `css/pages/games.css`
- `data/level2/reading.json`
- `desktop/splash.html`
- `games/README.md`
- `games/games.json`
- `games/sealed/hub/cover.jpg`
- `games/sealed/hub/live.html`
- `games/sealed/hub/live.js`
- `games/voidra/hub/cover.jpg`
- `games/voidra/hub/live.html`
- `games/voidra/hub/live.js`
- `games/voidra/hub/shot-battle.jpg`
- `games/voidra/hub/shot-hangar.jpg`
- `games/voidra/hub/shot-units.jpg`
- `games/voidra/hub/shot-vorath.jpg`
- `games/voidra/hub/thumb.jpg`
- `js/core/upgrade-backup.js`
- `js/features/games/bridge.js`
- `js/features/games/hub.js`
- `js/features/games/live.js`
- `js/features/reading/reading.js`
- `tests/browser_test.py`
- `games/voidra/`: toàn bộ source game (68 file)

## File sửa

- `.github/workflows/pages.yml`
- `.gitignore`
- `CHANGELOG.md`
- `QA_REPORT.md`
- `README.md`
- `css/layout/shell.css`
- `css/learning/weakness.css`
- `data/level2/questions.json`
- `desktop/main.js`
- `desktop/package-lock.json`
- `desktop/package.json`
- `desktop/prepare.js`
- `index.html`
- `js/app/data-init.js`
- `js/app/main.js`
- `js/core/config.js`
- `js/core/utils.js`
- `js/features/dashboard/home.js`
- `js/features/dashboard/hub.js`
- `js/features/notes/notes.js`
- `js/features/notes/test-notes.js`
- `js/features/planner/planner.js`
- `js/features/practice/engine.js`
- `js/features/practice/view.js`
- `js/features/vocabulary/dictionary.js`
- `js/features/weakness/weakness.js`
- `js/profile/achievements.js`
- `js/statistics/radar.js`
- `js/statistics/time.js`
- `manifest.json`
- `registry.json`
- `tests/baseline_integrity.json`
- `tools/build_release.py`
- `tools/build_single.py`
- `tools/validate_project.py`
- `version.json`
- `dist/`: sinh lại bằng lệnh build.

## File xóa

Không có.

## Dữ liệu lưu

| Khóa | Nội dung | Thay đổi |
|---|---|---|
| `lyvora2` | Tiến độ học, lịch sử, XP, thành tựu | Không đổi khóa, không đổi cấu trúc |
| `lyvora1`, `lingora1`, `tn1v3` | Dữ liệu bản cũ | Không đụng tới |
| `lyvora_backup_1.31.0` | Bản sao `lyvora2` trước lần đầu chạy bản này | Mới |
| `lingora_game_demo` | Tiến độ game | Không đổi khóa. Tên trong game đổi theo tên trên web, tên cũ giữ ở trường `nameOld` |
| `lingora_game_demo_backup_v36` | Bản sao dữ liệu game trước lần đầu chạy bản này | Mới |
