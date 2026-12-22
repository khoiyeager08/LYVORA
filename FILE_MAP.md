# File migration map (source archive → LYVORA 1.29.0)

All application logic files were moved, not replaced with empty stubs. File contents were retained byte-for-byte except for the bootstrap, HTML resource loading and CSS logo path noted below.

| Original path | New path |
|---|---|
| `css/theme.css` | `css/foundation/theme.css` |
| `css/base.css` | `css/foundation/base.css` |
| `css/shell.css` | `css/layout/shell.css` |
| `css/home.css` | `css/pages/home.css` |
| `css/quiz.css` | `css/pages/quiz.css` |
| `css/reference.css` | `css/pages/reference.css` |
| `css/vocab-practice.css` | `css/learning/vocab-practice.css` |
| `css/flashcard.css` | `css/learning/flashcard.css` |
| `css/weakness.css` | `css/learning/weakness.css` |
| `css/time.css` | `css/personal/time.css` |
| `css/notes.css` | `css/personal/notes.css` |
| `css/planner.css` | `css/personal/planner.css` |
| `css/timetable.css` | `css/personal/timetable.css` |
| `css/profile.css` | `css/personal/profile.css` |
| `css/motion.css` | `css/personal/motion.css` |
| `js/boot.js` | `js/app/boot.js` |
| `js/00-data.js` | `js/app/data-init.js` |
| `js/main.js` | `js/app/main.js` |
| `js/quiz/engine.js` | `js/features/practice/engine.js` |
| `js/quiz/view.js` | `js/features/practice/view.js` |
| `js/views/home.js` | `js/features/dashboard/home.js` |
| `js/views/hub.js` | `js/features/dashboard/hub.js` |
| `js/views/reference.js` | `js/features/reference/reference.js` |
| `js/views/test-notes.js` | `js/features/notes/test-notes.js` |
| `js/views/vocab-practice.js` | `js/features/vocabulary/practice.js` |
| `js/views/vocab-import.js` | `js/features/vocabulary/import.js` |
| `js/views/dictionary.js` | `js/features/vocabulary/dictionary.js` |
| `js/views/flashcard.js` | `js/features/flashcard/flashcard.js` |
| `js/views/notes.js` | `js/features/notes/notes.js` |
| `js/views/planner.js` | `js/features/planner/planner.js` |
| `js/views/timetable.js` | `js/features/planner/timetable.js` |
| `js/views/weakness.js` | `js/features/weakness/weakness.js` |
| `js/ui/profile.js` | `js/profile/profile.js` |
| `js/ui/achievements.js` | `js/profile/achievements.js` |
| `js/ui/radar.js` | `js/statistics/radar.js` |
| `js/ui/weekly.js` | `js/statistics/weekly.js` |
| `js/ui/time.js` | `js/statistics/time.js` |
| `js/ui/sound.js` | `js/ui/sound.js` (retained) |
| `js/ui/theme.js` | `js/ui/theme.js` (retained) |
| `js/ui/motion.js` | `js/ui/motion.js` (retained) |
| `js/ui/qui.js` | `js/ui/components.js` |
| `js/core/*` | `js/core/*` (retained) |
| `data/level2/*` | `data/level2/*` (retained, unchanged) |
| `assets/*` | `assets/*` (retained) |

## Intentionally edited
- `index.html`: removed hard-coded stylesheet list and remote Google Fonts; CSS is now loaded from the manifest.
- `js/app/boot.js`: loads CSS, level JSON and JavaScript from the manifest in declared order.
- `css/foundation/theme.css`: corrected the logo's relative path after moving the stylesheet.
- `manifest.json`, `version.json`, `CHANGELOG.md`, build/validation tools and documentation: new release infrastructure.
