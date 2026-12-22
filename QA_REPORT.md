# LYVORA 1.29.0 — QA report

## Passed
- Manifest and all declared CSS, JavaScript and JSON paths validated.
- All four Level 2 JSON files parsed successfully.
- 380 questions validated for required prompt/options/answer index; stable identity keys are unique.
- Unit references in questions and vocabulary validated against the 10 units.
- SHA-256 regression fingerprints match the original archive for the four Level 2 JSON files and six critical storage/question/XP/Leitner source files.
- JavaScript syntax checks passed with Node.js.
- Single HTML generated and statically checked for embedded CSS, JS and data with no external script, stylesheet or URL dependencies.
- Offline folder generated and all manifest paths verified.
- Release ZIP generated.

## Not verified in this build environment
- Interactive Chromium browser testing (desktop/mobile navigation, actual browser localStorage persistence, file import/export UI and direct `file://` opening) could not run: the provided Chromium environment blocks navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`, including localhost and file URLs.
- Therefore this report does **not** claim full interactive browser QA. Before publishing broadly, open both `dist/offline/index.html` using `serve.bat` and `dist/lyvora_single.html` directly in a normal desktop browser, then verify the feature list and mobile layout on a real device.

## Data and storage safety
- The source Level 2 JSON files and protected core logic are byte-identical to the original ZIP according to the recorded SHA-256 checks.
- No localStorage schema migration was made; key `lyvora1` and legacy compatibility code remain unchanged.
