# Cập nhật LYVORA lên 1.31.1

## 1. Đưa lên GitHub

File ZIP chứa **toàn bộ** thư mục dự án, đã build sẵn. Không cần chạy lệnh build nếu bạn không sửa gì thêm.

### Cách A: dùng Git (nên dùng)

1. Mở thư mục repo LYVORA trên máy. Chưa có thì tải về: `git clone https://github.com/khoiyeager08/LYVORA.git`
2. Giải nén ZIP ra chỗ khác. Mở thư mục `LYVORA` bên trong, chọn tất cả (Ctrl+A), chép vào thư mục repo, chọn **Thay thế** khi Windows hỏi.
3. Mở Terminal tại thư mục repo, chạy lần lượt:

```bash
git status
git add -A
git commit -m "LYVORA 1.31.1: man phong an Vorath"
git push origin main
```

Ở bước `git status`, chỉ nên thấy file mới và file sửa. Nếu thấy dòng `deleted`, bạn chép thiếu, hãy chép lại.

Bộ test của game đã chuyển từ `games/voidra/tests` sang `tests/voidra`. Hai thư mục cũ `games/voidra/tests` và `dist/offline/games/voidra/tests` không còn dùng. Muốn xóa thì **xóa cả hai**, đừng xóa một cái, vì bước kiểm tra trên GitHub so hai bên với nhau.

### Cách B: dùng GitHub Desktop

Làm bước 1–2 như trên, mở GitHub Desktop, xem danh sách thay đổi, gõ tóm tắt, bấm **Commit to main** rồi **Push origin**.

Không nên kéo thả file lên trang web GitHub: mỗi lần chỉ được 100 file và dễ thiếu thư mục ẩn `.github`.

### File nào làm gì

| Thư mục, file | Cách xử lý |
|---|---|
| `.git` | **Giữ nguyên**, không xóa. ZIP không chứa thư mục này |
| `dist/` | Thay thế. GitHub Pages phát từ `dist/offline/` |
| `data/`, `js/`, `css/`, `index.html`, `registry.json`, `manifest.json`, `version.json` | Thay thế |
| `games/` | Thay thế |
| `.github/`, `desktop/`, `tests/`, `tools/` | Thay thế |
| `assets/`, `docs/` | Không đổi, chép đè cũng được |

## 2. Kiểm tra GitHub Pages

1. Vào tab **Actions**, chờ **Deploy LYVORA to GitHub Pages** có dấu xanh.
2. Mở https://khoiyeager08.github.io/LYVORA/version.json, phải thấy `"version": "1.31.1"`.
3. Mở website bằng trình duyệt bạn vẫn học. Sẽ có khung "Có phiên bản mới 1.31.1", bấm **Tải lại để cập nhật**.
4. Kiểm tra: tiến độ còn nguyên, Game Hub mở được, VOIDRA chạy được.

| Hiện tượng | Cách xử lý |
|---|---|
| Vẫn thấy bản cũ | Chờ khoảng 10 phút rồi bấm Ctrl+F5 |
| Actions báo đỏ ở "Check that dist/offline is up to date" | Bạn đã sửa source mà chưa build. Chạy `build_release.bat`, commit lại cả `dist/` |
| Actions báo đỏ ở "Test source" | Mở log, dòng `ERROR` hoặc `FAIL` ghi rõ file nào sai |
| Ảnh hoặc game lỗi 404 | GitHub phân biệt chữ hoa, chữ thường. Tên file phải khớp từng chữ với `games/games.json` |
| Trang trắng, "Không tải được trang" | Bấm F12, xem tab Console và Network để biết file nào thiếu, rồi chép lại file đó từ ZIP |

Muốn quay về bản cũ: `git revert HEAD` rồi `git push`. Tiến độ học không bị ảnh hưởng vì cấu trúc dữ liệu không đổi.

## 3. Ứng dụng Windows

**App đóng gói sẵn website bên trong**, không đọc website trực tuyến. Nó mở file `lyvora_single.html` nằm trong bộ cài. Vì vậy đẩy code lên GitHub **không** làm app đã cài đổi theo. Phải build bộ cài mới và cài lại.

Gói này chỉ có bản web. App 1.31.0 đã cài vẫn dùng bình thường, nhưng chưa có màn kết mới cho tới khi cài bộ cài 1.31.1.

### Build bộ cài bằng GitHub (không cần cài gì)

1. Sau khi đã push, vào **Actions** → **Build Windows installer** → **Run workflow**.
2. Chờ dấu xanh, mở lần chạy đó, tải mục **LYVORA-Windows** ở phần Artifacts. Bên trong là `LYVORA_v1.31.1_Setup.exe`.

### Hoặc build trên máy Windows

Cần Node.js 22. Mở Terminal trong thư mục `desktop`:

```bash
npm ci
npm run dist
```

Bộ cài nằm ở `desktop/out/`.

### Cài mà không mất dữ liệu

1. Mở app cũ, vào hồ sơ → Tài khoản → **Sao lưu tiến độ (tải file)**.
2. Đóng app, chạy bộ cài mới, **cài đè**, không cần gỡ bản cũ.
3. Mở app, chờ màn hình mở đầu khoảng 3 giây (bấm chuột để bỏ qua), rồi kiểm tra tiến độ.

Dữ liệu nằm riêng ở `%APPDATA%\LYVORA`, ngoài thư mục cài đặt. Để dữ liệu luôn nối tiếp ở các bản sau, **đừng đổi** `name`, `productName`, `appId` trong `desktop/package.json` và cách `main.js` mở file bằng `loadFile`.

Bộ cài chưa ký số nên Windows có thể hiện cảnh báo SmartScreen. Bấm **More info → Run anyway**.

## 4. Tạo Release

1. Trên GitHub: **Releases** → **Draft a new release**.
2. Tag: `v1.31.1`, target: `main`. Tiêu đề: `LYVORA 1.31.1`.
3. Mô tả: chép mục `[1.31.1]` trong `CHANGELOG.md`.
4. Đính kèm: `LYVORA_v1.31.1.zip`, `dist/lyvora_single.html`, và `LYVORA_v1.31.1_Setup.exe` nếu đã build ở mục 3.
5. Có file `.exe` thì cài thử trước, rồi mới bấm **Publish release**.

## 5. Mang tiến độ game cũ lên website

Trình duyệt lưu dữ liệu riêng cho từng địa chỉ, nên tiến độ bạn chơi bằng file HTML trên máy không tự có trên website hay trong app.

1. Dùng **đúng trình duyệt Chrome hoặc Edge** bạn đã chơi, mở `dist/lyvora_single.html` trong ZIP.
2. Vào Game Hub → Xem chi tiết → **Tải file sao lưu**.
3. Trên website hoặc trong app Windows: Game Hub → Xem chi tiết → **Khôi phục từ file**.

## 6. Những lần cập nhật sau

1. Sửa code hoặc dữ liệu.
2. Tăng `version` trong `registry.json`, sửa cùng số đó trong `desktop/package.json`.
3. Thêm mục mới vào đầu `CHANGELOG.md`.
4. Chạy `build_release.bat`, sửa hết lỗi nếu có.
5. Commit, push, rồi build bộ cài Windows.

Nếu bạn cố ý sửa file dữ liệu Level 2 hoặc các file lõi, `tests/run_tests.py` sẽ báo `Protected source changed`. Đó là chốt an toàn: kiểm tra kỹ thay đổi rồi cập nhật mã SHA-256 trong `tests/baseline_integrity.json`.

Thêm game mới: xem `games/README.md`.
