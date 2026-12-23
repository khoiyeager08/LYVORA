# VOIDRA · Mưa Thiên Thạch
Mở `index.html` bằng trình duyệt để chơi. Giữ nguyên cả thư mục.
Bản một file: `python3 build.py` → `dist/voidra.html`.

| Muốn sửa | File |
|---|---|
| Từ khởi động Level 0 | js/data/words.js |
| **Kho từ và tên dùng chung với website** | js/data/shared.js, js/core/host.js (Level 2 trở lên lấy từ `data/levelN/vocab.json` của website) |
| Độ khó, wave, rank, 4 tàu gốc | js/data/config.js |
| **Giá, phần thưởng, tỷ lệ gacha, pity, kỹ năng, thành tựu** | js/meta/data.js |
| **Phi thuyền (hình, giá, độ hiếm)** | js/meta/fleet.js (vẽ/hiệu ứng: shipfx.js) |
| **Lưu trữ, ví, cửa hàng, gacha** | js/meta/economy.js |
| **Kỹ năng trong trận, thưởng trong trận** | js/meta/abilities.js |
| **Màn Hangar/Shop/Gacha/Thành tựu…** | js/meta/ui.js, css/meta.css |
| **Bản đồ** | js/meta/maps.js |
| **Vũ khí và bộ phận tàu Mythic+** | js/meta/weapons.js, shipwings.js |
| Biểu tượng rank / icon | js/meta/emblems.js, icons.js |
| Hiệu ứng kỹ năng, nút kỹ năng | js/meta/skillfx.js, css/skills.css |
| Hoạt cảnh gacha, sân xem thử tàu | js/meta/gachacine.js, stage.js |
| Thiên thạch | js/meteors/ |
| Boss | js/bosses/ (thêm boss: tạo file, khai báo ở registry.js và index.html); hoạt cảnh xuất hiện/hạ gục riêng: cinema.js |
| Ô nhập khoá tiếng Anh, bàn phím trong game | js/ui/typing.js |
| Điều khiển, vòng lặp / vẽ | js/core/game.js, render.js |
| Menu, giao diện | js/ui/, css/ |
| Âm thanh | js/audio/synth.js, hooks.js, boss-hooks.js |
| Màn tổng kết | result/ |

## Kiểm tra
- `npm i playwright && npx playwright install chromium && node ../../tests/voidra/run.js` (hoặc `node ../../tests/voidra/run.js dist/voidra.html`).

## Tỷ lệ gacha (v24)
Rare 60 · Epic 28 · Legendary 10 · Mythic 1,7 · Celestial 0,3 (%). Bảo hiểm: Legendary 50, Mythic 120. **Celestial không có bảo hiểm và không đổi được bằng Shard.**

## Kiểm tra
`node ../../tests/voidra/run.js dist/voidra.html` (cần playwright). Công cụ gọi thẳng boss, Vorath và tự kiểm tra kinh tế nằm trong `tests/voidra/dev.js`, không có trong game phát hành.

## Dữ liệu lưu
Vẫn dùng localStorage `lingora_game_demo` (version 2). Dữ liệu cũ được giữ nguyên, bản sao ở `lingora_game_demo_backup_v1`.
Phần mới nằm trong `SV.meta`.

Các file dùng chung biến toàn cục, nên **thứ tự thẻ script trong index.html là quan trọng**.

## v39
- Màn kết của Vorath: js/bosses/vorath-end.js. Mốc thời gian ở bảng T, sự kiện âm thanh ở events(), 3 từ khóa ấn ở ask()/hold(). Thưởng ghi trong grant() ở vorath.js.
- Cảnh khi hạ đủ 5 boss mà chưa đủ Unit: js/bosses/vorath-omen.js (mốc ở bảng T, độ rộng khe ở width()).
- Các từ gõ đúng trong trận lưu tạm ở G.said để làm xích chữ. Nút xem lại màn kết trong Hồ sơ boss.

## v25
- Mỗi trận trang bị tối đa 1 kỹ năng chủ động; chọn kỹ năng khác sẽ thay kỹ năng đang gắn.
- Vào màn boss không hồi đầy máu; hạ boss hồi 1 tim. Kỹ năng Supernova vẫn hồi đầy.
- Bốn boss có hoạt cảnh và âm thanh xuất hiện/hạ gục riêng.
- Thêm 4 phi thuyền từ gacha: Nguyệt Ảnh, Hắc Điểu, Long Ngư (Mythic), Thiên Cơ (Celestial).

## v26
- Boss thứ 5: The Puppeteer (js/bosses/puppeteer.js). Cắt dây để lộ lõi; hết giờ mất 1 tim. Phase 2 có Unstable Stage, Phase 3 thêm Upside Down.
- Lõi Hồi Sinh: cứ 45 giây hồi 1 tim trong trận (không còn hồi sinh khi hết máu).

## v27
- Bỏ chữ tên chiêu/qua phase của mọi boss; chỉ giữ màn giới thiệu lúc xuất hiện.
- The Puppeteer dùng nền chiến trường chung; dây hiện nghĩa tiếng Việt và vài chữ gợi ý, lõi dùng bảng câu hỏi chung.

## v28
- The Puppeteer: chiêu chạy theo đồng hồ hồi (không phụ thuộc trả lời đúng/sai). Phase 1–2 dùng Unstable Stage; phase 3 bắt buộc mở đầu bằng Upside Down, sau đó chia đều 50/50.
- Unstable Stage rung cả màn hình (chiến trường, bảng chữ, thanh trên, ô nhập). Bàn phím cảm ứng đứng yên; bật "giảm chuyển động" thì rung nhẹ.
- Bảng từ riêng cho từng boss: js/ui/boards.js. Luật gõ từ và gợi ý không đổi.

## v38
- Đổi tên thành VOIDRA. Khóa lưu dữ liệu giữ nguyên.
- Level "Từ của tôi" (mã 99) lấy từ người học nhập trên website, cần ít nhất 6 từ. Trận ở Level này đặt `TEST={free:1}`: không XP, vàng, tinh thạch, sao, điểm cao, nhiệm vụ, thành tựu, không có Siêu khó, không tốn vật phẩm.
- Bìa động cho Game Hub: hub/live.html, hub/live.js.

## v37
- Chạy trong Game Hub của website. Tên phi công dùng chung với tên trên website, đổi bên nào cũng cập nhật bên kia.
- Level 2 có 10 Unit, lấy thẳng từ kho từ của website. Mã Unit = Level × 100 + số Unit (201 = Level 2, Unit 1). Unit 1–5 của Level 0 giữ mã cũ nên sao và điểm cao không đổi.
- Thoát giữa trận từ Game Hub vẫn lưu XP và vàng đã kiếm được.
- Bản sao dữ liệu trước khi nâng cấp: `lingora_game_demo_backup_v36`.

## v36
- Gỡ mọi mã thử nghiệm khỏi game: ô mã ở Cài đặt, lệnh Console, đường dẫn ?boss=. Công cụ cho bộ kiểm tra nằm ở `tests/voidra/dev.js`, build không đưa vào.
- Xem lại màn xuất hiện của Vorath: Hồ sơ boss → Vorath (sau khi đã hạ).

## v35.1
- Sửa lỗi đứng game ở khung hình đầu (bán kính âm) khi đồng hồ trình duyệt lùi vài mili giây, gặp với tàu hạng cao.

## v35
- Đại tu màn xuất hiện của Vorath (`js/bosses/vorath-scene.js`): 7 đoạn nối nhau, chạy bằng một đồng hồ. Mốc thời gian ở `T`, mọi tiếng/rung nằm trong bảng `events()`.
- Bàn tay vẽ lại (`VART.hand`, `VART.reach`): có lớp trước/sau nên ngón tay thật sự khép quanh vật bị nắm.
- `SFX.duck(mức, giây)`: hạ nhạc nền từ từ, vẫn theo thanh âm lượng và nút tắt tiếng.
- Không đổi máu, sát thương, chiêu, thời gian của 5 phase.

## v34
- Level: js/data/levels.js. Mọi Unit hiện tại thuộc Level 0; Unit mới thêm `lv:2` … `lv:6` trong js/data/words.js là tự hiện ở Level đó.
- Độ khó Siêu khó (khoá lưu thêm hậu tố x): mở khi Unit có 3 sao Khó. 5 wave → 5 boss ngẫu nhiên (60% máu, phase 2) → Vorath nếu đã thắng mọi Unit của Level.
- Boss cuối Vorath: js/bosses/vorath.js (luật, chỉnh độ khó ở VORB), vorath-art.js (hình), vorath-scene.js (hội tụ, xé không gian).
- Phi thuyền độc quyền Hư Môn (js/meta/ship-vorath.js), Hồ sơ boss (js/ui/codex.js), 8 thành tựu mới.

## v33
- Frost Tyrant: thanh Nhiệt (lạnh dưới 30% thì bắn chậm), Tường Băng (3 khối, 3 từ), Tuyết Lở (phá 1 trong 3 cột để né, từ càng dài càng gây nhiều sát thương), ngoại hình 3 phase. Chỉnh ở FROSTB (js/bosses/frost-skills.js).
- Null Overlord: thân khối lập phương lỗi, virus cài vào 4 góc, Tường Lửa (3 từ đúng liên tiếp), Khôi Phục (đúng 2 từ để ngắt). Chỉnh ở NULLB (js/bosses/null-skills.js).
- Puppeteer: thu đủ 3 dây thì có rối đồng minh, Kéo Co, Màn Kịch (nhớ thứ tự đèn rọi). Chỉnh ở PUPB (js/bosses/puppeteer.js).
- Cả 5 boss: màn xuất hiện, hạ gục, chuyển phase, tung chiêu, trúng đòn, mất tim có hiệu ứng riêng (js/bosses/cinema-plus.js, chỉ hình ảnh).

## v32
- Abyssal Nightmare làm mới: thanh Ánh sáng (ngoài vùng sáng chỉ hiện mờ, tắt hẳn thì mất 1 tim), Ảo Ảnh (3 đèn, chỉ 1 đúng nghĩa; gõ đèn giả mất 1 tim), Nuốt Chửng (phase 2–3, gõ 3 từ để thoát), ngoại hình riêng từng phase.
- Bỏ Shadow Veil và thanh Năng lượng cũ. Chỉnh độ khó ở bảng ANB (dim, sw, mi).

## v31
- Giá quay: 300 💎 một lượt, 2.700 💎 mười lượt (khoảng 1 Celestial mỗi tuần nếu làm đủ nhiệm vụ). Tỷ lệ, bảo hiểm 150 và nhiệm vụ giữ nguyên.
- 23 phi thuyền mới: 5 Rare, 5 Epic, 4 Legendary, 6 Mythic, 3 Celestial (hiệu ứng ở js/meta/ships31.js).
- Sửa: khiên và hiệu ứng kỹ năng đi theo thuyền ở boss Puppeteer; màn xuất hiện Celestial không còn bị cắt ở Hangar.
- Đổi tên game thành LYVORA (khoá lưu dữ liệu giữ nguyên).

## v30
- Gacha: Rare 56 · Epic 27 · Legendary 10 · Mythic 5 · Celestial 2 (%). Chắc chắn nhận Celestial ở lượt 150 (mỗi banner đếm riêng, hiện bộ đếm). Số ở `BAL.rates`, `BAL.pity` (js/meta/data.js).
- Nhiệm vụ: 5 nhiệm vụ ngày + 6 nhiệm vụ tuần (làm mới thứ Hai) + rương hoàn thành. Làm hết: 14.000 Tinh Thạch/tuần (`DAILY`, `WEEKLY`, `QCHEST`).
- Boss: không còn nhảy vị trí sau màn xuất hiện / khi đổi phase; hiệu ứng hạ diễn ra tại chỗ boss đang đứng.
- Tricli (js/bosses/tricli.js): ngoại hình mới; 4 chiêu Tia Huỷ Diệt, Bào Tử Ký Sinh (phase 1+), Thôi Miên (phase 2+), Tam Nhãn Phán Quyết (phase 3).

## v29
- The Puppeteer: màn giới thiệu cùng khuôn với 4 boss kia (BOSSFX.puppet trong js/bosses/cinema.js).
- 5 tàu Celestial mới (tổng 10): Kim Ô, Thiên Hạc, Vô Cực Xà, Vạn Hoa Kính, Thiên Cầm. Tỉ lệ gacha không đổi, nên với 9 tàu Celestial từ gacha (trước là 4), tỉ lệ ra mỗi chiếc giảm từ khoảng 0,075% còn khoảng 0,033% mỗi lượt.
- Màn xuất hiện riêng cho mỗi tàu Celestial (js/meta/entrance.js): đầu trận (Enter/chạm để bỏ qua), khi mở gacha, khi chọn trong Hangar.
- Hiệu ứng chung bậc Celestial: vầng ngũ sắc, vòng ấn ký, bóng ảnh, đạn và va chạm lớn hơn, viền thẻ chuyển màu.
