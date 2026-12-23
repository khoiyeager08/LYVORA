# LYVORA — Offline English Learning

**Learn smart. Grow further.** · Học tiếng Anh ngay trên trình duyệt.

**Website:** https://khoiyeager08.github.io/LYVORA/

[Trailer](#trailer) · [Introduction](#introduction--giới-thiệu) · [Features](#features--tính-năng) · [Screenshots](#screenshots--ảnh-màn-hình) · [Getting Started](#getting-started--bắt-đầu) · [Download](#download--tải-về) · [Installation](#installation--cài-đặt) · [Update](#update-guide--cập-nhật) · [Privacy](#data--privacy--dữ-liệu-và-quyền-riêng-tư) · [Developers](#developer-guide--dành-cho-lập-trình-viên) · [Roadmap](#roadmap--lộ-trình) · [Changelog](#changelog--lịch-sử-thay-đổi) · [Support](#support--hỗ-trợ)

## Trailer

<p align="center">
  <a href="https://github.com/khoiyeager08/LYVORA/blob/main/docs/media/lyvora-trailer.mp4"><img src="docs/media/lyvora-trailer.gif" width="100%" alt="LYVORA trailer: học từ vựng trên web, rồi mang từ đó vào game VOIDRA"></a>
</p>
<p align="center"><b><a href="https://github.com/khoiyeager08/LYVORA/blob/main/docs/media/lyvora-trailer.mp4">▶ Watch the trailer / Xem trailer (61s, có tiếng)</a></b><br><sub>⚠️ Contains flashing lights / Có ánh sáng nhấp nháy</sub></p>

## Introduction / Giới thiệu

LYVORA is an English learning app for Vietnamese speakers, built with plain HTML, CSS, JavaScript and JSON. The interface is in Vietnamese. No account is needed. Version **1.31.1** includes **Level 2 (Units 1–10)**.

LYVORA là ứng dụng học tiếng Anh cho người Việt, giao diện tiếng Việt, không cần tài khoản. Phiên bản **1.31.1** có nội dung **Level 2 (Unit 1–10)**. Level 3–6 chưa có nội dung.

## Features / Tính năng

- **Practice / Luyện tập:** 670 questions with explanations, filtered by Unit and type. 670 câu có giải thích, lọc theo Unit và dạng bài.
- **Reading / Đọc hiểu:** 20 original passages (2 per Unit) with 120 questions. 20 bài đọc tự biên soạn, nghe đọc bài, tô sáng chỗ chứa đáp án.
- **Mock test / Thi thử:** timed tests, including Reading, for all Units or one Unit. Làm bài tính giờ có phần đọc hiểu, chọn phạm vi theo Unit, xem lại đáp án.
- **Game Hub:** play VOIDRA (space shooter) with the same name and word bank. Chơi game VOIDRA, dùng chung tên và kho từ.
- **Reference / Tra cứu:** grammar, vocabulary and quick dictionary search. Ngữ pháp, từ vựng và tra từ nhanh.
- **Vocabulary / Từ vựng:** typing practice and importing your own word lists (`.txt`, `.csv`, `.tsv`). Luyện gõ từ và tự nhập danh sách từ.
- **Flashcards:** spaced repetition with 5 Leitner boxes. Lặp lại ngắt quãng với 5 ngăn Leitner.
- **Planner / Lịch học:** study plan and weekly timetable. Lịch học và thời khóa biểu tuần.
- **Notes / Sổ tay:** your notes and missed questions. Ghi chú và câu đã sai.
- **Progress / Tiến độ:** weak areas, study time, streak, XP and achievements. Điểm yếu, thời gian học, chuỗi ngày, XP và thành tựu.
- **Personal / Cá nhân:** light and dark themes, profile, progress backup and restore. Giao diện sáng và tối, hồ sơ, sao lưu và khôi phục.

## Screenshots / Ảnh màn hình

| Home / Trang chủ | Practice / Luyện tập |
|---|---|
| ![Home screen](docs/screenshots/home.png) | ![Practice setup](docs/screenshots/practice.png) |
| **Flashcard** | **Reference / Tra cứu** |
| ![Flashcard setup](docs/screenshots/flashcard.png) | ![Grammar and vocabulary](docs/screenshots/reference.png) |

## Getting Started / Bắt đầu

Nhanh nhất: tải `lyvora_single.html` và mở bằng trình duyệt. Muốn chạy bản thư mục, dùng `serve.bat` (Windows, cần Python 3) hoặc `sh serve.sh` (macOS / Linux).

### Run the application

- **Windows:** double-click `serve.bat` (requires Python 3 installed). It starts a local-only static server and opens the browser.
- **macOS / Linux:** run `sh serve.sh`, then open `http://localhost:8000`.
- **Single-file mode:** open `dist/lyvora_single.html` directly in a browser. It embeds CSS, JavaScript, images and learning JSON.

The folder build is offline after it has been copied to the device. The app does not need Internet access to run. The app bundles the Be Vietnam Pro font locally (`assets/fonts/`, SIL OFL), so no Internet request is needed.

## Download / Tải về

Packaged versions are published on the [Releases page](https://github.com/khoiyeager08/LYVORA/releases). Các bản đóng gói nằm ở trang Releases.

**Windows:** download the latest `LYVORA_v1.31.1_Setup.exe` from the Releases page. The installer is not code-signed, so Windows may show a warning. The installed app keeps its own progress and does not update itself. Bộ cài chưa ký số nên Windows có thể cảnh báo; app lưu tiến độ riêng và không tự cập nhật.

| | Single HTML | Folder Offline |
|---|---|---|
| Location / Vị trí | [`dist/lyvora_single.html`](dist/lyvora_single.html) | `dist/offline/` |
| Contents / Gồm | One file / Một file | Many files and folders / Nhiều file, thư mục |
| How to open / Cách mở | Open in a browser / Mở trực tiếp | Local server: `serve.bat` or `serve.sh` / Cần máy chủ cục bộ |
| Python | Not needed / Không cần | Python 3 |
| Update notice / Báo bản mới | No / Không | When served over HTTP / Có khi chạy qua HTTP |

To download the single file from this repository, open it and click **Download raw file**. Mở file rồi bấm **Download raw file** để tải.

## Installation / Cài đặt

The website and both offline versions need no installer. Website và hai bản offline không cần cài đặt.

1. **Single HTML:** save the file in a fixed folder and open it. Lưu file vào một thư mục cố định rồi mở.
2. **Folder Offline:** extract the whole ZIP, go to `dist/offline/`, then run `serve.bat` or `sh serve.sh`. Giải nén toàn bộ ZIP rồi chạy trong thư mục đó.

## Update Guide / Cập nhật

1. **Back up first:** open your profile and choose **Sao lưu tiến độ (tải file)**. Sao lưu tiến độ trước.
2. Download the new version and keep the previous one. Tải bản mới, giữ lại bản cũ.
3. Open it in the same browser. If your progress is missing, use **Khôi phục tiến độ từ file**. Nếu không thấy tiến độ, khôi phục từ file.

When the app is served over HTTP and a newer version is available, it offers to reload. It does not update downloaded copies. Khi chạy qua HTTP, ứng dụng sẽ mời tải lại nếu có bản mới; bản đã tải về máy không tự cập nhật.

## Data & Privacy / Dữ liệu và quyền riêng tư

- Progress, notes and profile data are stored in your browser (`localStorage`). Dữ liệu học lưu trong trình duyệt của bạn.
- The app code has no sign-in, analytics or upload of your data. It requests only its own files. Mã ứng dụng không có đăng nhập, theo dõi hay gửi dữ liệu học đi.
- Pronunciation uses the browser's speech engine; some browser voices may work online. Phát âm dùng giọng đọc của trình duyệt, một số giọng có thể cần mạng.
- Data does not sync between devices. Different addresses may have separate storage. Không đồng bộ giữa các thiết bị; mỗi địa chỉ có thể lưu riêng.
- Clearing browser data deletes progress, so keep a backup file. Xóa dữ liệu trình duyệt sẽ mất tiến độ.
- A hosted copy is subject to the hosting provider's own logging and policies. Bản chạy trên web còn theo chính sách của nhà cung cấp máy chủ.

## Developer Guide / Dành cho lập trình viên

Đọc kỹ phần dữ liệu và tương thích trước khi sửa mã, để không làm mất tiến độ của người học.

### Project structure

```text
LYVORA/
├── assets/                 # logo, favicon, images, icons, audio, fonts
├── data/
│   └── level2/             # units.json, questions.json, vocab.json, grammar.json, reading.json
├── games/                  # games.json + one folder per game, see games/README.md
├── desktop/                # Windows app (Electron), built by .github/workflows/build-windows.yml
├── css/
│   ├── foundation/         # base styles and theme tokens
│   ├── layout/             # app shell and navigation
│   ├── pages/              # dashboard, practice and reference screens
│   ├── learning/           # vocabulary, flashcards and weaknesses
│   └── personal/           # notes, planner, profile, time and motion styles
├── js/
│   ├── app/                # boot, data initialization and main entry
│   ├── core/               # config, state, Store, utilities, question builder
│   ├── features/           # dashboard, practice, vocabulary, notes, planner...
│   ├── profile/            # profile and achievements
│   ├── statistics/         # radar, weekly and study-time statistics
│   └── ui/                 # theme, sound, motion and shared UI components
├── tools/                  # build, release and validation scripts
├── tests/                  # integrity regression checks
├── dist/                   # generated offline folder and single HTML
├── releases/               # versioned ZIP packages
├── registry.json           # single source of truth for CSS, JS and level data
├── version.json            # generated version metadata
├── CHANGELOG.md
├── FILE_MAP.md
└── index.html
```

### Registry and resource loading

`registry.json` is the one place to maintain the resource list (it is not a PWA web app manifest). `manifest.json` is an automatic copy for browsers that still cache an older `boot.js`; the build refreshes it.

- `css`: CSS files, in cascade order.
- `scripts`: JavaScript files, in dependency/load order.
- `levels`: each level's four JSON resource paths.
- `games`: path of the Game Hub list (`games/games.json`).
- `version` and `dataVersion`: app and learning-data versions.

`index.html` does not duplicate the CSS or JS lists. `js/app/boot.js` reads the registry, loads CSS, fetches level data, then loads JavaScript sequentially. Preserve the script order when editing it; `tools/validate_project.py` checks required startup dependencies and missing paths.

### Editing learning data

Current Level 2 data is kept in its original format and location:

- `data/level2/units.json`
- `data/level2/questions.json`
- `data/level2/vocab.json`
- `data/level2/grammar.json`
- `data/level2/reading.json` (optional per level): passages with 5–8 questions each; `evidence` must be copied word for word from the passage

Do not rename JSON properties, reorder question fields, change question text/options/answer indices, or regenerate question IDs. The current question identity is derived in `js/core/question-builder.js` from Unit, prompt and correct answer. Editing those values can detach an existing user's progress from a question.

When preparing another level, place its four JSON files under `data/levelN/` and register the paths in `registry.json`. Important: the present learning UI/data initializer is still explicitly wired to Level 2; registering a folder alone does not activate a new selectable level. Extend the level-selection/data binding logic as a separately tested change before publishing another level.

### Validate and release

Requirements for the build computer: Python 3. No third-party Python package is needed. Node.js is optional and used only for additional JavaScript syntax checks in `tests/run_tests.py`.

**Windows:** double-click `build_release.bat`.

**Any OS:**

```bash
python tools/build_release.py
```

The release command:
1. Validates the registry and every declared path.
2. Parses all JSON and checks question answers, stable duplicate question IDs and Unit references.
3. Builds `dist/lyvora_single.html`.
4. Creates `dist/offline/`, a complete runnable folder build.
5. Verifies the files in the offline folder.
6. Creates `releases/LYVORA_v<version>.zip` and `dist/release-summary.json`.

To run checks independently:

```bash
python tools/validate_project.py
python tests/run_tests.py
python tools/build_single.py
```

### Updating the application

1. Make a copy of the current project folder and retain the previous release ZIP.
2. Edit code/data. Add or remove resource paths only in `registry.json`.
3. Increase `registry.json` → `version` for an app release. Increase `dataVersion` only when learning data changes. `build_release.py` synchronizes `version.json` from the registry.
4. Add a short entry to `CHANGELOG.md`.
5. Run `build_release.bat` (or the Python command above) and resolve every validation error.
6. Test `dist/offline/index.html` using `dist/offline/serve.bat` / `serve.sh`, and open `dist/lyvora_single.html` directly.
7. Publish the contents of `dist/offline/` as the folder/web build, and attach the ZIP from `releases/` as the downloadable source release. Keep the prior release available for rollback.

For GitHub Pages, `.github/workflows/pages.yml` publishes `dist/offline/` on every push to `main`. Run the build before pushing source changes; the workflow stops if `dist/offline/` is out of date.

### User data and compatibility

- Data version 2 lives in **`lyvora2`** as `{v, src, study, game}`. `lyvora1`, `lingora1` and `tn1v3` are read once for migration and never modified.
- Migration: validate → back up to `lyvora_backup_v1_<time>` → convert and compare → write `lyvora2` → read back. On any failure the app becomes read-only and old data is left as is.
- Exported backup files keep the flat v1 format. Rolling back to an older app shows the pre-migration snapshot; progress made there is not merged after upgrading again.
- For the next version: raise `Store.VERSION`, add a tested migration that backs up `lyvora2` first, and keep the read-only fallback.

### Levels and update notice

- To add a level: put its four JSON files in `data/levelN/`, then register them under `levels` and add `levelInfo.N` (`name`, `sub`, `hue`) in `registry.json`.
- To publish an update: raise `registry.json` → `version`, add a `## [x.y.z] - date` entry to `CHANGELOG.md`, run the build and upload `dist/offline/`. `updater.js` compares the server `version.json` and offers a reload; it is disabled on `file://`.

### Automated regression guard

`tests/baseline_integrity.json` records SHA-256 fingerprints of the four original Level 2 JSON files and critical persistence/XP/question/Leitner logic. `tests/run_tests.py` verifies those exact files still match the original archive and checks JavaScript syntax when Node.js is available. This does not replace interactive browser QA; navigation, localStorage behavior, import/export, offline behavior and responsive layout still require manual browser testing before calling a release fully verified.

### Browser tests

`python tests/browser_test.py [old dist/offline folder] [screenshot folder]` runs the real site and game in Chromium (needs `pip install playwright` and `playwright install chromium`). Pass the previous release's `dist/offline` to also test upgrading existing progress. The game has its own suite: `node tests/voidra/run.js`.

### Source archive file mapping

See `FILE_MAP.md` for the old → new path mapping. Existing logic was moved to its new location; it was not replaced by empty modules.

## Roadmap / Lộ trình

There is no dated roadmap yet. Level 2 is currently the only level with content. Chưa có lộ trình kèm thời hạn; hiện chỉ Level 2 có nội dung.

## Changelog / Lịch sử thay đổi

See / Xem [CHANGELOG.md](CHANGELOG.md).

## Support / Hỗ trợ

Report bugs or ask questions in [GitHub Issues](https://github.com/khoiyeager08/LYVORA/issues). Include your browser, app version and steps to reproduce. Do not attach your progress backup, as it contains personal notes. Báo lỗi tại Issues, ghi rõ trình duyệt, phiên bản và cách tái hiện; đừng đính kèm file sao lưu cá nhân.
