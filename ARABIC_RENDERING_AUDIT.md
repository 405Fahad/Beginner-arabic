# Arabic Rendering Integrity Audit

**Status (2026-12-12):** Shared rendering fix is pushed. The current local Chrome browser suite and static checks pass. Safari remains unverified because Safari remote automation is not enabled in the current macOS profile.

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

The same suite checks the public routes at seven viewport widths. On 2026-12-12, all 11 Chrome browser regression tests passed when run outside the restricted sandbox. The full standard suite ran 15 tests successfully, with its browser group skipped inside the sandbox; the separate elevated Chrome run completed the 11 browser checks. Desktop and mobile screenshots were captured and reviewed for the mixed-direction sample. These checks do not certify every individually rendered Arabic field.

## Safari check status

The user authorized temporary Safari automation. The current Safari preference lookup reports that `AllowRemoteAutomation` is absent, and Python Selenium is not installed. No Safari session was opened and no system setting was changed. Chrome screenshots from this run are available at `/private/tmp/arabic-rendering-1440.png` and `/private/tmp/arabic-rendering-390.png`; the sample rendering places the first Arabic word on the right and wraps without horizontal overflow.

Latest verification on 2026-12-12: `python3 -m unittest discover -s tests -v` ran 15 tests, with all available tests passing and one browser skip under sandbox restrictions; a separate outside-sandbox run passed all 11 Chrome browser tests. Python compilation and `git diff --check` passed. Safari and a Safari-specific visual pass are not claimed as verified.

## Remaining visual audit

Continue checking the live components at desktop and mobile sizes, especially vocabulary card faces, Rules question/answer/context, terminology lists, Reading Practice, Sarf tables, quizzes, games/resources, and modal/search UI. The helper fix covers its call sites, but separately rendered Arabic fields that use raw `textContent` with explicit `dir` still need their own visual checks. Check all future Arabic PDF transcriptions against page images; never infer the correct word sequence by reversing extracted text.

The rendering fix and its browser/static regressions were committed as `adb131a` and pushed to `origin/main` at the user's request. Curriculum audit documents remain uncommitted and were not part of that push.
