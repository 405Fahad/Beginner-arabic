# Arabic Rendering Integrity Audit

**Status:** Shared rendering fix is pushed; static regressions pass. Safari and broad rendered-screen coverage remain open.

## Finding and repair

The shared `setMixedScriptText()` helper in `src/utils/dom.js` split an Arabic phrase into a separate span at every space. Each word was marked `dir="rtl"` and isolated with `unicode-bidi: isolate`, while its containing paragraph could retain a left-to-right base direction. The browser could therefore lay out the isolated words in left-to-right sequence, making a phrase appear in the wrong word order when read right-to-left.

The helper now groups Arabic words and their internal whitespace into one isolated run. It sets an otherwise-unspecified paragraph direction from the first Arabic or Latin letter, ignoring leading punctuation and digits. It leaves caller-specified `dir` values in place and does not reverse or mutate the source string. Harakat, Arabic punctuation, digits, and original whitespace remain in the text node.

## Investigation evidence

- A source scan found no explicit bidi control characters (U+061C, U+200E/F, U+202A–E, U+2066–69) in the inspected `src/` and `data/` JavaScript.
- No string reversal or word-array reversal was found in the flashcard rendering path.
- PDFKit text extraction of *First Steps to Understanding Arabic* inserts spaces between some Arabic glyphs and marks. This is an extraction defect: a rendered PDF page image showed the printed Arabic in normal right-to-left order. The extracted string is not being treated as authoritative content.
- The prior helper’s per-word isolation was reproduced in Chrome; the corrected helper now renders the first word to the right of the second in an RTL phrase.

## Automated checks

`tests/test_browser_regressions.py` now checks an actual browser-rendered mixed-script sample containing numbered labels, Arabic words with harakat, Arabic punctuation, and Arabic-Indic digits. It verifies:

- The original string and marks are unchanged.
- A multiword Arabic phrase is one isolated RTL run.
- The first word is visually positioned to the right of the next word.
- Standalone Arabic and Arabic-first text after leading digits receive RTL base direction; English-first mixed text remains LTR.
- Long mixed-script content wraps without horizontal overflow.

The same suite checks the public routes at seven viewport widths when Chrome can start. On the latest run in this workspace sandbox, the static suite passed and the browser regression was skipped because process/socket permissions prevent local browser testing. Safari automation remains blocked at the WebDriver startup boundary, as described below. Do not interpret skipped browser tests as a fresh rendered-browser pass.

## Safari check status

The user authorized enabling Safari automation and said they would enable it. In this run, the preference key `AllowRemoteAutomation` is absent and launching `safaridriver --port 4444` exits without starting a usable session in the sandbox. No Safari session was opened and no system setting was changed. Earlier Chrome desktop/mobile screenshots are available under `/private/tmp/arabic-rendering-1440.png` and `/private/tmp/arabic-rendering-390.png`; they are not evidence of this run's current state.

Latest verification after the 2026-12-11 documentation update: `python3 -m unittest discover -s tests -v` ran 14 tests, with 13 passing and the browser test skipped because of the sandbox's `Operation not permitted` launch restriction. `git diff --check` passed. The latest Safari preference check still does not find `AllowRemoteAutomation`, and `safaridriver --port 4444` exits before opening a session. Safari and a fresh live browser-rendering pass are not claimed as verified in this run.

## Remaining visual audit

Continue checking the live components at desktop and mobile sizes, especially vocabulary card faces, Rules question/answer/context, terminology lists, Reading Practice, Sarf tables, quizzes, games/resources, and modal/search UI. The helper fix covers its call sites, but separately rendered Arabic fields that use raw `textContent` with explicit `dir` still need their own visual checks. Check all future Arabic PDF transcriptions against page images; never infer the correct word sequence by reversing extracted text.

The rendering fix and its browser/static regressions were committed as `adb131a` and pushed to `origin/main` at the user's request. Curriculum audit documents remain uncommitted and were not part of that push.
