# Improvement sprint progress

Updated: 2026-12-05 (America/Detroit)

## Completed this pass

- Inspected repository layout, app boot/navigation, lazy content loading, static data, progress storage/migration, analytics consent, feedback form, Rules curriculum, and Sarf UI/source format.
- Confirmed textbook files are available in the supplied AQI-Year1 folder. FSTU Nahw has an extracted text version; FSTU Sarf is PDF-only here.
- Found Phrases quiz `u3-q18` lacked a curriculum section, so it was omitted from scoped quizzes. Mapped it to the Introduction and updated that section's question count.
- Corrected README scope/count documentation for current Phrases and Jumla Ismiyyah lessons.
- Documented progress capabilities and gaps: manual review lists, limited activity history, streaks, backup/restore and migration exist; scheduled spaced repetition, bookmarks, and cross-device sync do not.
- Added `tests/test_static_integrity.py`; all 5 checks pass with Python's standard library.
- Added `CURRICULUM_COVERAGE.md` and this continuation log.

## Current constraints and findings

- No root `package.json`, Node, npm, Bun, or browser automation is installed. The app itself and browser interactions cannot be launched or fully tested here. Python is available.
- The dependency-free tests validate static counts, generated Sarf JSON structure, registered lesson paths, storage schema markers, and scoped Phrases quiz mapping. They do not verify UI, network requests, or Arabic grammar correctness.
- The local Sarf data supports five classes and 60 usable patterns; Mahmuz and Lafif are absent. The Sarf PDF could not be text-extracted in this environment, so outputs remain unverified against that book.
- `sarf-main/` lacks a visible license file and package license declaration; check upstream terms before redistribution.
- No production curriculum expansion or new teaching content was added. Existing approved course structures were preserved.
- Do not push, deploy, or publish during this sprint.

## Approval boundary and next work

- `CURRICULUM_COVERAGE.md` contains the proposed map for UNIT 1 and UNIT 4–6. Wait for approval before creating or reorganizing those courses.
- Continue safe audits while waiting: source-check existing Nahw cards against page-cited FSTU Nahw text, improve static checks without making unsupported claims, and document precise items requiring teacher review.
- Once a supported JS runtime/browser is available, run module syntax/build checks and add browser tests for navigation, flashcards, quizzes, progress migration, Sarf input, and responsive behavior.
- Verify the Sarf package's upstream licensing and obtain a text-readable copy of FSTU Sarf before certifying conjugation output.

## Reading Practice source correction (2026-12-06)

- The user supplied the correct source, `/Users/syedali/Downloads/FSTU Nahw Workbook.pdf`. It is a different, 43-page book: *First Steps to Understanding — Nahw Workbook*, First Edition 2026, compiler Mawlana Hashim Mohamed, Al-Qalam Institute.
- Extracted all 43 PDF pages to `review/FSTU_Nahw_Workbook.raw.txt` with PDFKit. It remains review-only because Arabic text extraction may disturb word spacing, marks, and order.
- Replaced `data/readingWorkbook.js` with the correct book's Unit 2–7 structure, vocabulary sections, exercises 1–96, page references, and unnumbered reading sections. The new IDs use `nahw-workbook-2026-` so prior progress is not attached to different exercises.
- Archived the previous wrong-book map, proposal, and review ledger under `review/readingWorkbook_previous_source.js`, `review/reading-practice-previous-source-proposal.md`, and `review/reading-practice-previous-source.json`.
- The PDF states all rights reserved and requires prior written permission for reproduction. Its text, translations, and added harakat remain absent from the live UI until reviewed and cleared for reproduction.
- The user then asked to have the 43-page book implemented. Added the PDF as a site asset, restored Reading Practice navigation/routing, and connected TOC exercise selections to PDF page anchors. The old source map stays archived.
- The browser-local progress v3 migration remains in place and does not delete old records. The new source uses separate IDs from the previous book; the reader still stores bookmarks, statuses, and reading position.
- No commit, push, deployment, or publication was performed. Python static checks are available; JavaScript/browser execution remains unavailable because Node.js and browser automation are not installed.

## Premium interface refinement and QA (2026-12-09)

- Refined mobile navigation contrast and spacing, flashcard face background seams, flashcard setting and card focus states, and flashcard toggle contrast. Replaced an unavailable feedback icon with a supported icon.
- Fixed the command palette so stale matches cannot be activated while the new search index is loading. Removed a timed focus delay from its Settings result. Rules taxonomy groups with no available material now say so clearly instead of displaying a zero-lesson count.
- Kept the Hans Wehr dictionary out of the public navigation and page flow; dictionary files remain local in the working tree. No dictionary dataset was added to the public build.
- Checked all nine public routes at 320, 390, 768, 1024, and 1440 CSS pixels for horizontal overflow and browser errors. Exercised the mobile Explore menu, keyboard command palette, search-result navigation and focus, terminology picker, keyboard flashcard flip, Reading Practice contents disclosure, and Sarf generation. Verified the skip link remains hidden until keyboard focus.
- Ran 13 Python tests successfully and `git diff --check` clean. Earlier route, interaction, and data-integrity checks are documented above.
- Local cold-load samples were mixed: First Contentful Paint moved from 268 ms to 216 ms and DOMContentLoaded from 288 ms to 240 ms; the `load` event moved from 357 ms to 442 ms. Resource count stayed at 34, transferred navigation bytes were nearly unchanged (91,405 to 91,400), and JavaScript transfer increased by 296 bytes. These are single local samples, not a Lighthouse run or real-user performance data.
- Captured before/after desktop and mobile screenshots plus a route walkthrough under `/private/tmp`. The embedded Google Form keeps Google's own visual styling, which is controlled by the third-party form.
- No commit, push, deployment, or publication was performed.

## Reliability fixes and release QA (2026-12-11)

- Reproduced and fixed nine reliability issues across progress storage, backup import, and route analytics. See `docs/QA_ISSUE_TRACKER.md` for root causes and status.
- Progress writes now merge concurrent tab changes, preserve malformed data before repair, and protect data from newer schemas. Backup merge is idempotent for attempts/history; invalid backup versions and unsafe map keys are rejected. Import UI reports failed saves.
- Added route event deduplication and key-order-independent progress comparison.
- Added isolated headless Chrome regressions and learning-data checks, plus a GitHub Actions quality workflow. Documented test commands and limitations in `docs/TESTING.md` and `docs/QA_REPORT.md`.
- The full suite passed with 16 tests, including nine routes across seven viewport widths, 608 vocabulary, terminology, and rules flashcards, and 76 quiz answer mappings. `git diff --check` was clean. Chrome used a temporary profile; the real student profile was not accessed.
- Safari, Firefox, Edge, iOS, and Android automation remain unavailable in this environment. The language content still needs teacher verification; the automated tests check data shape and answer mapping only.
- No dictionary dataset was added; the dictionary remains unregistered and hidden from public navigation.
