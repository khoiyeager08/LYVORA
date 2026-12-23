# Thêm game vào Game Hub

Game Hub vẽ mọi thứ từ `games/games.json`. Thêm game mới **không cần sửa code giao diện**.

## 4 bước

1. Đặt thư mục game vào `games/<slug>/` (chữ thường, số, dấu gạch ngang), trong đó có `index.html`. Mọi đường dẫn CSS, JS, ảnh, âm thanh trong game phải là đường dẫn tương đối.
2. Đặt ảnh bìa (16:9, khoảng 1600×900) và ảnh thẻ (khoảng 960×540) vào `games/<slug>/hub/`.
3. Thêm một mục vào mảng `games` trong `games/games.json`.
4. Tăng `version` trong `registry.json`, thêm mục vào `CHANGELOG.md`, chạy `build_release.bat`.

```json
{
  "id": "ten-game", "slug": "ten-game", "name": "Tên game",
  "tagline": "Một câu dưới tên game.",
  "description": "Mô tả ngắn trên thẻ.",
  "about": ["Đoạn giới thiệu ở trang chi tiết."],
  "features": ["Điểm nổi bật"],
  "controls": "Cách điều khiển.",
  "category": ["Puzzle"],
  "version": "1.0", "status": "available", "releaseDate": "2027-01-15",
  "cover": "games/ten-game/hub/cover.jpg",
  "thumbnail": "games/ten-game/hub/thumb.jpg",
  "screenshots": [{"src": "games/ten-game/hub/shot-1.jpg", "alt": "Chú thích"}],
  "gamePath": "games/ten-game/index.html",
  "saveKeys": ["ten_game_save"]
}
```

| Trường | Ghi chú |
|---|---|
| `status` | `available` Chơi được · `beta` Thử nghiệm · `coming-soon` Sắp ra mắt · `maintenance` Đang bảo trì · `sealed` Phong ấn (tên và mô tả hiện bằng ký tự lạ, nút bị khóa). Ba trạng thái sau không cần `gamePath`. |
| `saveKeys` | Các khóa `localStorage` của game. Có khai báo thì trang chi tiết hiện nút sao lưu và khôi phục. Đặt tên khóa riêng cho từng game, không dùng khóa bắt đầu bằng `lyvora`. |
| `live` | Không bắt buộc. Trang bìa động, xem mục dưới. |
| `aliases` | Slug cũ khi đổi tên game, để đường dẫn và file sao lưu cũ vẫn dùng được. |
| `handshake` | Đặt `true` nếu game tự gọi `LyvoraHost.ready()` khi đã sẵn sàng. Bỏ qua thì màn hình tải ẩn đi khi trang game nạp xong. |

Lệnh build tự kiểm tra: thiếu trường, slug trùng, thiếu file ảnh hoặc file game đều bị báo lỗi.

## Bản một file và ứng dụng Windows

Hai bản này chạy từ `lyvora_single.html` nên game được nhúng thẳng vào file:

- Game có `games/<slug>/build.py`: build gọi `python build.py <file ra>` để lấy bản một file (VOIDRA dùng cách này).
- Không có `build.py`: build tự nhúng CSS, JS, ảnh, âm thanh khai báo trong `index.html` và trong CSS. File mà JavaScript tự tải lúc chạy (`fetch`, `new Image()`, ES module) thì không nhúng được, khi đó cần viết `build.py`.

## Dùng chung tên và từ vựng với website

Game trong Game Hub đọc được `window.parent.LyvoraHost`:

| Hàm | Trả về |
|---|---|
| `getName()` / `setName(ten)` | Tên người học, dùng chung hai chiều |
| `getMyWords()` | Từ người học tự nhập: `[{en, vi, topic}]` |
| `getVocab()` | `[{id, name, units: [{unit, name, words: [{en, vi, type, kind}]}]}]`, `kind` là `word` hoặc `phrase` |
| `ready()` | Báo game đã sẵn sàng (khi `handshake: true`) |
| `exit()` | Quay lại Game Hub |

Đặt `window.GAME_BUSY = () => true/false` trong game để web hỏi lại trước khi thoát giữa trận. Đặt `window.GAME_SAVE = () => {...}` để game lưu dữ liệu ngay trước khi bị đóng. Xem ví dụ: `games/voidra/js/data/shared.js` và `games/voidra/js/core/host.js`.

## Bìa động

`live` trỏ tới một trang HTML nền trong suốt, có biến `window.LIVE` với các hàm:

| Hàm | Khi nào được gọi |
|---|---|
| `geo(o, host)` | Lúc nạp và khi thẻ đổi kích thước. `o` có `m` (lề 160px quanh thẻ), `w`, `h`, `img` (vùng ảnh), `rad` (góc bo), `stacked`, `dark`, `text`, `btn` (vị trí các nút). Vẽ một khung hình tĩnh rồi dừng. |
| `on()` / `off()` | Chuột vào hoặc rời thẻ. Trên điện thoại: thẻ vào giữa màn hình, chạy khoảng 5 giây |
| `move(x, y)` | Vị trí chuột trong thẻ |
| `jolt(x, y)` | Không bắt buộc. Người dùng chạm vào nút bị khóa |

`host.crack(x, y, r)` làm vỡ chữ quanh một điểm, `host.shake(0–1)` rung phần chữ của thẻ. Bìa không nạp được thì vẫn còn ảnh `thumbnail`. Xem `games/voidra/hub/live.js` và `games/sealed/hub/live.js`.
