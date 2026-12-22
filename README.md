# LYVORA — Offline English Learning

LYVORA remains a plain HTML, CSS, JavaScript and JSON application. No framework, Node.js runtime, database, hosted service or paid dependency is required to develop or use it.

## Run the application

- **Windows:** double-click `serve.bat` (requires Python 3 installed). It starts a local-only static server and opens the browser.
- **macOS / Linux:** run `sh serve.sh`, then open `http://localhost:8000`.
- **Single-file mode:** open `dist/lyvora_single.html` directly in a browser. It embeds CSS, JavaScript, images and learning JSON.

The folder build is offline after it has been copied to the device. The app does not need Internet access to run. The app bundles the Be Vietnam Pro font locally (`assets/fonts/`, SIL OFL), so no Internet request is needed.

## Project structure

```text
LYVORA/
├── assets/                 # logo, favicon, images, icons, audio, fonts
├── data/
│   └── level2/             # units.json, questions.json, vocab.json, grammar.json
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

## Registry and resource loading

`registry.json` is the one place to maintain the resource list (it is not a PWA web app manifest). The old `manifest.json` is kept temporarily for cached older `boot.js` and is no longer read by the app or tools; it can be deleted once the new release is confirmed.

- `css`: CSS files, in cascade order.
- `scripts`: JavaScript files, in dependency/load order.
- `levels`: each level's four JSON resource paths.
- `version` and `dataVersion`: app and learning-data versions.

`index.html` does not duplicate the CSS or JS lists. `js/app/boot.js` reads the registry, loads CSS, fetches level data, then loads JavaScript sequentially. Preserve the script order when editing it; `tools/validate_project.py` checks required startup dependencies and missing paths.

## Editing learning data

Current Level 2 data is kept in its original format and location:

- `data/level2/units.json`
- `data/level2/questions.json`
- `data/level2/vocab.json`
- `data/level2/grammar.json`

Do not rename JSON properties, reorder question fields, change question text/options/answer indices, or regenerate question IDs. The current question identity is derived in `js/core/question-builder.js` from Unit, prompt and correct answer. Editing those values can detach an existing user's progress from a question.

When preparing another level, place its four JSON files under `data/levelN/` and register the paths in `registry.json`. Important: the present learning UI/data initializer is still explicitly wired to Level 2; registering a folder alone does not activate a new selectable level. Extend the level-selection/data binding logic as a separately tested change before publishing another level.

## Validate and release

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

## Updating the application

1. Make a copy of the current project folder and retain the previous release ZIP.
2. Edit code/data. Add or remove resource paths only in `registry.json`.
3. Increase `registry.json` → `version` for an app release. Increase `dataVersion` only when learning data changes. `build_release.py` synchronizes `version.json` from the registry.
4. Add a short entry to `CHANGELOG.md`.
5. Run `build_release.bat` (or the Python command above) and resolve every validation error.
6. Test `dist/offline/index.html` using `dist/offline/serve.bat` / `serve.sh`, and open `dist/lyvora_single.html` directly.
7. Publish the contents of `dist/offline/` as the folder/web build, and attach the ZIP from `releases/` as the downloadable source release. Keep the prior release available for rollback.

For a static GitHub Pages deployment, upload the **contents** of `dist/offline/` to the published branch/folder. Do not upload only `index.html`; the folder build needs `assets/`, `css/`, `data/`, `js/`, `registry.json` and `version.json` beside it. The single HTML is an independent alternative.

## User data and compatibility

- Data version 2 lives in **`lyvora2`** as `{v, src, study, game}`. `lyvora1`, `lingora1` and `tn1v3` are read once for migration and never modified.
- Migration: validate → back up to `lyvora_backup_v1_<time>` → convert and compare → write `lyvora2` → read back. On any failure the app becomes read-only and old data is left as is.
- Exported backup files keep the flat v1 format. Rolling back to an older app shows the pre-migration snapshot; progress made there is not merged after upgrading again.
- For the next version: raise `Store.VERSION`, add a tested migration that backs up `lyvora2` first, and keep the read-only fallback.

## Levels and update notice

- To add a level: put its four JSON files in `data/levelN/`, then register them under `levels` and add `levelInfo.N` (`name`, `sub`, `hue`) in `registry.json`.
- To publish an update: raise `registry.json` → `version`, add a `## [x.y.z] - date` entry to `CHANGELOG.md`, run the build and upload `dist/offline/`. `updater.js` compares the server `version.json` and offers a reload; it is disabled on `file://`.

## Automated regression guard

`tests/baseline_integrity.json` records SHA-256 fingerprints of the four original Level 2 JSON files and critical persistence/XP/question/Leitner logic. `tests/run_tests.py` verifies those exact files still match the original archive and checks JavaScript syntax when Node.js is available. This does not replace interactive browser QA; navigation, localStorage behavior, import/export, offline behavior and responsive layout still require manual browser testing before calling a release fully verified.

## Source archive file mapping

See `FILE_MAP.md` for the old → new path mapping. Existing logic was moved to its new location; it was not replaced by empty modules.
