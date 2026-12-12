# Improvement sprint progress

Updated: 2026-12-12 (America/Detroit)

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

## Arabic rendering and new textbook audit (2026-12-11)

- Inspected the supplied *First Steps to Understanding Arabic*, First Edition, Third Print (September 2024), compiler Hashim Mohamed, Al-Qalam Institute. The PDF has 611 pages; the Arabic text layer is not safe for literal transcription because PDFKit separates Arabic glyphs/harakat. A rendered page image confirmed the printed Arabic direction is intact.
- Found and repaired a mixed-script RTL issue in `setMixedScriptText()`: Arabic words were individually isolated while the parent paragraph could remain LTR. Arabic phrases now stay together inside one RTL span, and unspecified paragraph direction follows the first Arabic/Latin letter. Source strings, card IDs, and progress records are unchanged.
- Added a Chrome browser regression for logical string preservation, RTL word placement, harakat, Arabic punctuation/digits, natural wrapping, and no horizontal overflow. The full test suite passes: 17 tests, including route checks across seven viewport widths.
- Created `ARABIC_RENDERING_AUDIT.md`, `TEXTBOOK_COVERAGE.md`, `CURRICULUM_MAP.md`, `CONCEPT_REGISTRY.md`, `CURRICULUM_OVERLAP_REPORT.md`, and `MANUAL_REVIEW_QUEUE.md`. Marked the older `CURRICULUM_COVERAGE.md` as using a prior pagination scheme.
- The full source analysis is not complete: 99 page images have been checked; 512 remain unchecked, and every page still needs substantive analysis. The current image samples include Unit 1 pp. 15–45, Unit 3 Section 1 phrase types, and Unit 3 Section 2 sentence-slot/phrase-slot applications. The curriculum map is preliminary and is not ready for approval or implementation.
- Existing curriculum inventory: four Rules lessons, 247 flashcards, and 76 quizzes; vocabulary has 287 cards / 14 categories. The browser-loaded terminology deck has 74 cards across 14 groups, and its manifest matches those runtime counts.
- SafariDriver responds locally, but WebDriver session creation still reports that **Allow Remote Automation** is disabled in Safari Settings. No Safari session was opened; no administrator password or system setting was changed.
- The Arabic renderer fix and regressions were committed as `adb131a` and pushed to `origin/main` at the user's explicit request. Only `src/utils/dom.js`, `tests/test_browser_regressions.py`, and `tests/test_static_integrity.py` were included. The full suite passed afterward: 18 tests, including Chrome page/route regression and Arabic rendering checks.
- The audit documents were subsequently committed in `513ad09`. They do not restructure the active curriculum or change lesson data; their proposed curriculum map is preliminary and still needs approval before implementation.

## Continued Unit 3 source audit (2026-12-11)

- Checked additional page images from Unit 3 Section 2, bringing the running visual sample count to 68 of 611 PDF pages. `TEXTBOOK_COVERAGE.md` lists every image-checked page and separates sampling from full linguistic analysis.
- Verified p. 253's nine phrase realizations in a verbal sentence; checked selected applications through `مَفْعُول بِهِ`, `نَائِب الْفَاعِل`, `مَفْعُول فِيهِ`, `مَفْعُول مُطْلَق`, `مَفْعُول لَهُ`, `تَمْيِيز`, `مُسْتَثْنَى`, `مَفْعُول مَعَهُ`, and `آلَة`.
- Verified p. 272's four phrase slots—نَعْت, مُضَاف إِلَيْهِ, بَدَل, and مَعْطُوف عَلَيْهِ—and sampled examples/notes through p. 279, including alternate parsing, idāfa, and `دُون` usage.
- Checked the Supplement and summary pages: `حَرْف صِلَة` uses of ب and مِن, apparent `إِعْرَاب لَفْظِي` versus inferred `إِعْرَاب مَحَلِّي`, and the textbook's phrase-agreement comparison. Updated the draft map, concept registry, overlap report, coverage ledger, and review queue. These remain proposals pending page-by-page verification and user approval.
- Attempted Safari WebDriver after the user said they were enabling it. Session creation still reports the setting is off; Safari results are not claimed.
- Continue with Unit 1 pp. 15–60 in sequential small batches, then Unit 2 and the remaining book. No curriculum restructuring was implemented.

## Unit 1 source audit, batch 1 (2026-12-11)

- Reviewed PDF text-layer headings for printed pp. 15–30, then inspected all 16 page images. The source's Arabic order, examples, and noun tables are now checked for this range; the extracted text remains unsuitable for copying.
- Mapped the Unit 1 introduction and Part 1's DING sequence: definite/indefinite, gender, number, and i‘rāb. Identified the three feminine noun categories, dual and sound/broken plural formation, declinable/indeclinable noun distinction, and the `غير منصرف` groups plus the stated prophetic-name exception.
- Updated the draft map, concept registry, overlap report, and coverage ledger. Proposed `غير منصرف` as a focused i‘rāb application rather than a new top-level characteristic. This is a draft curriculum decision pending full audit and user approval.
- Next: continue with printed p. 46–60. Unit 1 Part 3, the derivational supplement, key-term/vocabulary pages, and full exercise mapping remain open. Global source analysis and cross-curriculum comparison remain incomplete.

## Unit 1 verb audit, batch 2 (2026-12-11)

- Inspected all page images for printed pp. 31–45. This finished the Part 1 summary and checked all of Part 2: the `VoTING` characteristics, tense categories, verb i‘rāb table and weak-letter notes, tense-specific negative particles, gender forms, and active/passive formation and translation.
- Updated the proposed Unit 1 map and concept/overlap records. These lessons are foundations; connect them to later sentence-slot lessons and the Sarf generator rather than copying conjugation tables across sections.
- Reran `python3 -m unittest discover -s tests -v` after the push. All 18 tests passed; the browser suite used a disposable profile and localhost origin.
- Current coverage is 99 visually checked page images and 512 unchecked; only selected portions of Unit 3 have been reviewed out of order. Continue at Unit 1 p. 46, then proceed sequentially.

## Unit 1 completion and Unit 2 Section 1 audit (2026-12-11)

- Inspected all page images for printed pp. 46–60. This completes visual review of Unit 1 pp. 15–60, including Part 3 particles, the derived-form supplement, summary, key terms, and vocabulary. Page 60 is blank.
- Inspected all page images for Unit 2 Section 1, pp. 61–82. Mapped the `الْجُمْلَةُ الاسْمِيَّة` subject/information structure and Part 2 Additional Rules: `فِعْل نَاقِص`, negation patterns, `إِنَّ`, `لَامُ الِابْتِدَاءِ`, `اللَّامُ الْمُزَحْلَقَة`, and noun/adjective/participle uses of `خَبَر`. Page 82 is blank.
- Recorded source exercise ranges and the fact that numbering restarts within Part 2. Individual answer keys and matching to the current lesson's cards, quizzes, and examples still require a separate pass.
- Updated the preliminary curriculum map, coverage ledger, concept registry, overlap report, and manual review queue. No learning data or production content was changed.
- Current visual coverage: 136 of 611 page images; 475 remain unchecked. This is not a complete linguistic analysis or card-by-card source alignment.
- Next: proceed in order through Unit 2 Section 2, pp. 83–134.

## Unit 2 Section 2 source audit, batch 1 (2026-12-11)

- Inspected page images pp. 83–97 in order. Confirmed the Section 2 introduction's essential and non-essential slots and the first six Part 1 topics through `مَفْعُول فِيهِ`.
- Mapped exercises 1–15 in this range by skill and source page. Checked source notes on Arabic/English word order, indefinite arguments in negative sentences, two-object constructions, passive نائب الفاعل, and time/place translations.
- Some pages in this range (85, 90, 95) had already been sampled; the coverage count adds only the 12 newly checked pages. Current visual coverage is 148 of 611 pages, with 463 unchecked.
- Updated the preliminary map and source ledgers. Existing lesson records remain unchanged. Continue sequentially at p. 98.

## Unit 2 Section 2 source audit, completion (2026-12-11)

- Inspected the remaining page images pp. 98–134 in printed order, revisiting the previously sampled images in the 98–125 range. This completes the visual pass across Unit 2 Section 2.
- Part 1 coverage now includes multiple time/place adverbs, `مَفْعُول مُطْلَق` for degree/emphasis and frequency, its distinction from `مَفْعُول لَهُ`, `حَال`, `تَمْيِيز`, and exclusion with `إِلَّا`. Recorded Exercises 1–29 by topic and source range without entering answer content.
- Part 2 coverage confirms future particles, verb and sentence emphasis/order, restriction/exclusion distinctions, delayed فَاعِل and agreement notes, `إِنْ النَّافِيَة`, and `إِنَّمَا`. Its Exercises 1–13 use a restarted numbering scope. The revision section restarts again at Exercises 1–6, followed by key terms and vocabulary.
- Updated `CURRICULUM_MAP.md`, `TEXTBOOK_COVERAGE.md`, `CONCEPT_REGISTRY.md`, `CURRICULUM_OVERLAP_REPORT.md`, and `MANUAL_REVIEW_QUEUE.md`. Exact answer checks and comparison against current cards, examples, quizzes, and vocabulary remain open. No lesson or production content was changed.
- Visual coverage is now 176 of 611 pages; 435 page images remain unchecked. This remains a source mapping pass, not a full linguistic certification. Continue sequentially at p. 135 (Unit 3, Phrases).

## Unit 3 Section 1 source audit, batch 1 (2026-12-11)

- Inspected printed pp. 135–145 in order, revisiting earlier samples on pp. 137, 141, and 142. The contents page distinguishes the first six phrase types in Section 1 from Prepositional Phrases in Section 2.
- Mapped the Introduction, descriptive `مَنْعُوت`–`نَعْت` agreement in DING, phrase use as a sentence slot, non-human plural and human broken-plural agreement, omitted `مَنْعُوت`, and the descriptive `نَعْت` application to `مَفْعُول مُطْلَق`. Exercises 1–12 and the source vocabulary ranges are recorded without copying answer content.
- Updated the map, concept registry, overlap report, coverage ledger, and manual review queue. The existing Phrases and plural-agreement content still needs item-level comparison; no curriculum data was changed.
- Visual coverage is now 184 of 611 pages, with 427 images unchecked. Continue sequentially at p. 146.

## Unit 3 Section 1 source audit, batch 2 (2026-12-11)

- Inspected pp. 146–156 in order, revisiting the representative samples on pp. 146, 148, 151, 153, and 156. This completes the full-resolution check of the Descriptive Phrases section and checks the complete Demonstrative Phrases part plus the opening of Conjunctive Phrases.
- Confirmed the source's distinction between `مُبْتَدَأ`–`خَبَر` agreement (ING) and `مَنْعُوت`–`نَعْت` agreement (DING). The Demonstrative Phrases part lists twelve near/far forms, describes their definiteness and declension, states the article and agreement rules for `مُشَار إِلَيْهِ`, and distinguishes it from `خَبَر`. Exercises 1–6 and the part summary are on pp. 149–152.
- The Conjunctive Phrases part starts on p. 153 (the contents calls it “Conjunction Phrases”). Checked its three core roles, i‘rāb relation, the first four conjunction meanings, and the start of `إِمَّا ... وَإِمَّا` on p. 156. Exercises 1–5 begin on pp. 154–156.
- Updated the source map, registry, overlap report, coverage ledger, and manual review queue. The mapped material remains a proposal; no curriculum data or existing learning content was changed.
- Visual coverage is now 190 of 611 pages, with 421 images unchecked. Continue sequentially at p. 157.

## Unit 3 Section 1 source audit, batch 3 (2026-12-11)

- Inspected pp. 157–166 in order, revisiting the earlier sample images on pp. 160, 164, and 166. This extends the Conjunctive Phrases review through multiple, separated, and intertwined coordinated elements.
- Checked the source's use of `لَا`, `وَلَا`, `لَا ... وَلَا`, `بَلْ`, and `لَكِنْ` and their stated polarity/translation effects; the recap on p. 162 compares the categories. Confirmed that repeated `مَعْطُوف` items take repeated `وَ`, that English generally uses “and” once, and how tarkīb represents separated and letter-paired constructions. Exercises 6–16 are within this range.
- Updated the map, registry, coverage ledger, and manual review queue. The rest of Part 3 (pp. 167–173) is still unaudited; no existing curriculum content was changed.
- Visual coverage is now 197 of 611 pages, with 414 images unchecked. Continue sequentially at p. 167.

## Unit 3 Section 1 source audit, batches 4–5 (2026-12-11)

- The Arabic mixed-script ordering repair is already pushed to `origin/main` as `adb131a`; verified that local `main` and `origin/main` point to the same commit. The textbook audit documents remain working drafts and were not pushed.
- Inspected every page image from pp. 167–195 in printed order, revisiting earlier samples. Completed Part 3 with the source's contrasts between `مَعْطُوف` and second objects/predicates/adjectives, the `مَفْعُول مَعَهُ` distinction, sentence-level conjunctions, follow-on notes, Exercises 17–21, and the p. 173 summary.
- Checked Part 4 pp. 174–175: `مُبْدَل مِنْهُ` / `بَدَل`, i‘rāb agreement, sentence-slot use, phrase-type recap, and its restarted exercise sequence.
- Checked Part 5 pp. 176–195: core and nested idāfa, dual/sound masculine plural nūn deletion, `الأَسْمَاءُ الْخَمْسَة`, special and regular forms of `فَم`, and adjective-like uses of `ذُو`, `مِثْل`, `غَيْر`, and `سِوَى`. Recorded sentence-slot, `مَفْعُول مُطْلَق`, exclusion, and emphasis applications and Exercises 1–20 without copying the source's answer text.
- The source's Part 5 ends at p. 195. Part 6 Number Phrases begins p. 196 and stays excluded from the active curriculum. The supplied Unit 3 Section 1 contents lists no Part 7; Unit 3 Section 2 is the separate Prepositional Phrase section and also remains outside the active scope.
- Updated the preliminary map, coverage ledger, concept registry, overlap report, and manual review queue. Visual coverage is 218 of 611 page images; 393 remain unchecked. Unit 3 Parts 1–5 now have sequential source-image coverage, but existing card/quiz/example/vocabulary matching and the rest of the textbook audit remain open. No learning data or production content was changed.
- Continue the page-image audit at p. 197, treating out-of-scope material as source coverage only. Do not publish or implement the proposed curriculum map without the required approval.

## Unit 3 Part 6 source-only audit, batch 1 (2026-12-11)

- Inspected page images pp. 197–206 in order, revisiting p. 200. This does not add Part 6 to the active curriculum.
- Recorded the source's number ranges and structures: 1–2 as optional emphatic number adjectives; 3–10 with plural counted nouns, idāfa, and chiasmic gender; the number phrase's sentence-slot and verb-agreement use; `مَرَّة` as a quantity form of `مَفْعُول مُطْلَق`; 11–19 with singular `تَمْيِيز`, the 11–12 and 13–19 gender conditions, and built versus declinable forms; and tens with sound masculine plural i‘rāb and singular `تَمْيِيز`. Exercises 1–10 begin in this range.
- Updated coverage totals to 227 of 611 page images checked, with 384 unchecked. Updated the draft map, registry, and review queue to keep Part 6 outside the active Phrases curriculum while preserving source-only notes.
- Continue at p. 207; number phrases and ordinal numbers remain excluded from the active course. No tests were run, and no code or learning content was changed.

## Unit 3 Part 6 source-only audit, batch 2 (2026-12-11)

- Continued the image review through pp. 207–220, revisiting pages that had been sampled in the prior pass. The source-only scope remains excluded from the active curriculum.
- Completed the cardinal-number map through p. 216: tens plus units, number phrases containing hundreds/thousands, approximation with `نَحْو`, the complete recap, and supplementary `بِضْع` / `بِضْعَة` rules. Exercises 11–22 are located in this range.
- Completed the ordinal-number map on pp. 217–220: 1–10, 11–19, 21–99, `نَعْت` use, irregular first/sixth forms, gender and definiteness conditions, and cardinal-form use for tens/hundreds/thousands without a unit. Exercises 23–26 and the summary table are recorded.
- Updated source coverage totals to 240 of 611 page images inspected, with 371 unchecked. p. 196 was previously sampled; pp. 197–220 have now been reviewed in sequence. Draft documents remain local; no tests, curriculum implementation, or educational data changes were made.
- Continue the image audit at p. 221. Part 6 and Unit 3 Section 2 remain excluded from the active curriculum.

## Unit 3 Section 1 supplement and summary audit (2026-12-11)

- Inspected pp. 221–240 in order, revisiting the p. 221 sample. Completed the Nested Phrases supplement map: nested descriptive/demonstrative/conjunctive structures; idāfa combinations with na‘t, demonstratives, and badal; attachment ambiguity, name ordering/spelling, and Exercises 1–5.
- Checked the completion i‘rāb table pp. 230–233, including `الاِسْمُ الْمَنْقُوص` and `الاِسْمُ الْمَقْصُور` as categories 8–9; recorded the p. 233 phrase summary.
- Checked Section 1 key terms and vocabulary pp. 234–240: terms, conjunctions, days/months, numbers, nouns, and verbs. Existing vocabulary and terminology matching remains outstanding.
- Updated visual coverage to 259 of 611 images, with 352 unchecked. Unit 3 Section 1 now has image review through p. 240; the Section 2 body audit begins at p. 241. No curriculum implementation, tests, or learning data changes were made.

## Unit 3 Section 2 audit, batch 1 (2026-12-11)

- Checked pp. 241–272 in sequence, revisiting prior samples. The Introduction covers شبه الجملة structure, ظرف and حرف جار categories, common ظرف usage, and particle spelling/pronunciation changes.
- Completed image review of Part 1, شبه الجملة in a sentence: nominal sentence positions; all nine verbal sentence slots; and their ظرف and جارّ ومجرور applications, including exercises, vocabulary, tarkīb, and summaries. The section applies existing sentence-slot concepts rather than defining nine new slots.
- Began Part 2, شبه الجملة as a phrase, at p. 272. Its opening page identifies نعت, مضاف إليه, بدل, and معطوف عليه roles and starts the نعت distinction. Later pages have prior samples but still need sequential review.
- Updated source coverage totals to 278 of 611 images checked, with 333 unchecked. Unit 3 Section 2 remains excluded from the active curriculum. No curriculum implementation, tests, or educational data changes were made.
- Continue sequential image review at p. 273 and reconcile the source examples and exercises with existing site data after completing the source audit.

## Unit 3 Section 2 audit, completion (2026-12-11)

- Checked pp. 273–295 in sequence, revisiting all previously sampled pages. Completed the phrase-level material: نعت, بدل, معطوف, مضاف إليه غير صريح, the related numbered exercises, and summary taxonomy.
- Completed the Section 2 supplement audit: ب and من as حَرْف صِلَة, negative-sentence behavior, apparent/inferred i‘rāb and agreement, and the translate-plus-tarkīb exercise. Checked the section summaries, key terms, ظرف / preposition vocabulary, demonstrative adverbs, nouns, and verbs.
- Updated visual coverage to 290 of 611 images checked, with 321 unchecked. Unit 3 Section 2 remains excluded from the active curriculum; matching individual exercises and vocabulary against site data remains open. No curriculum implementation, tests, or educational data changes were made.
- Continue image review at p. 296.

## Unit 4 Section 1 source audit, batch 1 (2026-12-11)

- Inspected page images pp. 296–325 in sequence. The publisher's p. 296 note says tashkīl is selectively omitted from this section for common words and context-inferable marks, including long-vowel marks; these omissions are intentional and must not be silently filled in as source transcription.
- Checked the pronoun introduction and Part 1: person and grammatical-state categories; nominative pronouns as مُبْتَدَأ and فَاعِل; hidden/attached subject pronouns; pronouns with كَان / لَيْس and نائب الفاعل; verb i‘rāb paradigms; imperative, prohibition, لَامُ الأَمْر, and نُون التَّوْكِيد. Exercises 1–27 fall in the reviewed range.
- Updated the coverage ledger, preliminary map, and concept registry. Parts 2–3, Additional Rules, summary, and all card/quiz/example comparisons remain open. No learning data, Arabic lesson content, or production code was changed.
- Visual coverage is now 320 of 611 images, with 291 unchecked. Continue sequentially at p. 326.

## Unit 4 Section 1 source audit, batches 2–3 (2026-12-11)

- Inspected pp. 326–345 in sequence. Completed source mapping of accusative and genitive pronouns, attached and detached forms, pronoun roles, suffix spelling/pronunciation notes, and the p. 338 overview table.
- Began the Additional Rules supplement: demonstrative addressee suffix agreement, كَذَٰلِكَ, pronoun khabar and emphasis, ضَمِير الْفَصْل, reflexive نَفْس, and reciprocal بَعْض. The supplement continues beyond this batch.
- Updated the map and coverage registry. Current-site examples, terms, and exercises still need item-level comparison. The source's selective tashkīl note applies; do not silently reconstruct omitted marks. No content or production code was changed.
- Visual coverage is now 340 of 611 images, with 271 unchecked. Continue sequentially at p. 346.

## Unit 4 Section 1 completion and Section 2 opening (2026-12-11)

- Inspected pp. 346–355 in printed order. Completed Unit 4 Section 1 with the remaining reciprocal-pronoun exercises, delayed فَاعِل / مفعول به translation rule, summary terminology, and vocabulary; p. 350 is blank.
- Started Unit 4 Section 2, Part 1: identified particle/noun interrogative categories, polar/non-polar questions, أَ / هَلْ, their tarkīb role, translation patterns, and initial exercises.
- Updated the map, coverage ledger, and concept registry. Existing curriculum records have not yet been matched item by item. No learning data or production code changed.
- Visual coverage is now 350 of 611 images, with 261 unchecked. Continue at p. 356.

## Unit 4 Section 2 source audit, batch 1 (2026-12-11)

- Inspected pp. 356–365 in order. Completed the opening polar-question response rules and reviewed non-polar focus with أَ / أَمْ, its ordering relative to the focal constituent and coordinated options, then introduced the eight noun interrogatives.
- Mapped initial مَنْ and مَا / مَاذَا constructions across nominal sentences, verbal sentences, and phrases, where the interrogative's tarkīb role depends on the following structure. Exercises 5–16 occur in this range.
- Updated the preliminary map, concept registry, and coverage ledger. Unit 4 Section 2, later interrogative forms, and site-data comparison remain incomplete. No curriculum data or production code changed.
- Visual coverage is now 360 of 611 images, with 251 unchecked. Continue at p. 366.

## Unit 4 Section 2 source audit, batch 2 (2026-12-11)

- Inspected pp. 366–375 in sequence. Mapped مَتَى, كَيْفَ, أَيَّانَ, كَمْ with singular تَمْيِيز, أَيُّ, and لِمَ / لِمَاذَا; recorded the source's restrictions, translations, and the interrogatives' grammatical roles.
- Checked how noun interrogatives work in nominal and verbal sentences, prepositional phrases, and idāfa, including suffix/orthographic changes when حرف جارّ precedes ما. Exercises 17–25 occur in this range.
- Updated source map, concept registry, and coverage ledger; remaining pages in Part 1 and alignment with site data remain open. No educational content or production code changed.
- Visual coverage is now 370 of 611 images, with 241 unchecked. Continue at p. 376.

## Unit 4 completion and Unit 5 opening audit, batch 1 (2026-12-11)

- Inspected pp. 376–425 in printed order. Completed Unit 4 Section 2, including rhetorical questions, rhetorical vs interrogative كَمْ, تأكيد لفظي / معنوي, quantifiers, additional pronoun emphasis rules, verb emphasis, exercises 26–31 and 1–29, and section vocabulary. p. 416 is blank.
- Began Unit 5 Section 1: checked the nested-sentence introduction and the خَبَر, مَفْعُول بِهِ, and حَال clause parts through p. 435. Recorded anticipatory pronouns, distinguishing مُبْتَدَأ and مُقَدَّم roles, direct vs تفسيرية quotations, simultaneous/past/contrast meanings of sentence-level حَال, and exercise ranges.
- Updated the source map, concept registry, overlap report, and coverage ledger. Visual coverage is now 430 of 611 images, with 181 unchecked. Continue at p. 436.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 1 source audit, batch 2 (2026-12-11)

- Inspected pp. 436–445 in order. Completed Part 3 — حَال as a clause, including independent exercises on both verbal and nominal clauses, واو حالية, simultaneous/prior/contrast readings, and its summary table. Began Part 4 — مَعْطُوف as a clause and Part 5 — بَدَل as a clause; both are distinct from independent coordinated sentences or a noun phrase. Began Part 6 — مُضَاف إِلَيْهِ as a clause: regular time adverbs and the special time/place-adverb inventory, with first لَمَّا examples.
- Updated the source map, concept registry, overlap report, and coverage ledger. Visual coverage is now 440 of 611 images, with 171 unchecked. Continue at p. 446.
- The standard test command ran 14 tests: 13 passed and the local Chrome browser test was skipped because the sandbox denied browser launch (`Operation not permitted`). Safari automation also could not start in the current sandbox. The rendering fix remains pushed as `adb131a`.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 1 source audit, batch 3 (2026-12-11)

- Inspected pp. 446–455 in sequence. Continued Part 6 — مُضَاف إِلَيْهِ as a clause: لَمَّا / كُلَّمَا / إِذْ / إِذَا temporal uses and their clause tense; فاء رابطة for an initial إذا clause (often before an imperative); ما الصِّلَة; the sudden-event constructions إِذَا الفُجَائِيَّة / إِذْ الفُجَائِيَّة; and مُذْ / مُنْذُ with past clauses and “since.” Recorded tanwīn العِوَض and the source’s unusual sentence-slot analyses and exercises.
- Updated the coverage notes. Visual coverage is now 450 of 611 images, with 161 unchecked. Continue at p. 456.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 1 source audit, batch 4 (2026-12-11)

- Inspected pp. 456–465 in order. Completed Part 6 — مُضَاف إِلَيْهِ as a clause (pp. 441–458), including مُذْ / مُنْذُ with nouns and clauses, حَيْثُ, مِنْ حَيْثُ, and the special-adverb summary. Began Part 7 — نَعْت as a clause: the clause has no Arabic relative pronoun but must contain an عائد; its English translation depends on whether the عائد is فاعل, مفعول به, مُضَاف إِلَيْهِ / مجرور, or occurs in a fronted خَبَر. Checked Exercises 1–5 through p. 465.
- Updated the source map and coverage ledger. Visual coverage is now 460 of 611 images, with 151 unchecked. Continue at p. 466.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 1 completion and Section 2 opening (2026-12-11)

- Inspected pp. 466–475 in order. Completed Part 7 — نَعْت as a clause: the summary compares how عائد roles translate for human/non-human مُنْعُوت; the examples show clause placement and word order when a noun has both a single-word and sentence نَعْت. Checked Exercises 6–7, the nested-sentence summary, and the Section 1 key terms/vocabulary. p. 472 is blank.
- Began Unit 5 Section 2, اسم موصول and its صِلَة. The divider is p. 473; pp. 474–475 introduce direct and indirect sentence embedding, the distinction between extracting noun meaning and verb meaning, and gender/number-neutral مَنْ and مَا.
- Updated the source map, concept registry, and coverage ledger. Visual coverage is now 470 of 611 page images, with 141 unchecked. Continue at p. 476.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 2 source audit, batch 1 (2026-12-11)

- Inspected pp. 476–485 in order. Completed the introduction's relative-pronoun forms and parsing note, صِلَة types and عائد requirement, and translation patterns for each عائد role. Exercises 1–10 practice translation, slot-specific relative-noun insertion, and recognition. Began Part 1: اسم موصول + صِلَة can occupy a definite noun's sentence slots; pp. 484–485 introduce nominal/verbal slot lists, ضمير الفصل, the stated predicate فاء, and alternative English word order for a subject clause.
- Updated the source coverage, map, and concept registry. Visual coverage is now 480 of 611 page images; 131 remain unchecked. Continue at p. 486.
- No production code or learning data changed; the proposed map remains unapproved for implementation.
- Re-ran `python3 -m unittest discover -s tests -v`: 14 tests, 13 passed, and the local browser test skipped because the sandbox denied browser launch. `git diff --check` passed. Safari automation could not start in this environment; no Safari result is claimed.

## Unit 5 Section 2 source audit, batch 2 (2026-12-11)

- Inspected pp. 486–495 in order. Completed Part 2 — اسم موصول in a Phrase: its مُشَار إِلَيْهِ, مُضَاف إِلَيْهِ, مَجْرُور, and phrase نَعْت roles; the definite/indefinite noun distinction for sentence نَعْت; and مِنْ البَيَانِيَّة with بَدَل of مَنْ / مَا. Checked Exercises 1–6.
- Checked the النَّكِرَة الْمَوْصُوفَة supplement: generic/indefinite readings of مَنْ / مَا, its tarkīb, and the four-way summary of مَا. The Section 2 key-term summary is on p. 495.
- Updated the source coverage, map, and concept registry. Visual coverage is now 490 of 611 pages; 121 remain unchecked. Continue at p. 496.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 3 source audit, batch 1 (2026-12-11)

- Inspected pp. 496–505 in order. p. 496 is blank; p. 497 is the section contents. The introduction distinguishes directly embedded جملة صغرى, اسم موصول, and حَرْف مَوْصُول; lists unrestricted أنَّ / ما / أنْ and restricted كَيْ; then explains indicative and subjunctive mood, governance, translations, and initial sentence/phrase slots. Recorded the diagnostic for ambiguous ما as relative noun vs particle using the عائد in the صِلَة. Exercises 1–5 appear through p. 505; negative أنْ is written أَلَّا in ordinary text but parsed separately in tarkīb.
- Updated the coverage ledger, map, and concept registry. Visual coverage is now 500 of 611 pages; 111 remain unchecked. Continue at p. 506.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 3 source audit, batch 2 (2026-12-11)

- Inspected pp. 506–515 in order. Part 1 uses an embedded relative clause as مُبْتَدَأ / مُبْتَدَأ مُؤَخَّر and shows alternative English orders; Parts 2 and 3 use the construction as خَبَر and فَاعِل. Part 4 covers مَفْعُول بِهِ with أنْ and أنَّ, translation and tarkīb, and the distinction between أن التفسيرية and أن المصدرية. Recorded Exercises 1–3 and their page ranges.
- Updated the coverage ledger, map, and concept registry. Visual coverage is now 510 of 611 page images; 101 remain unchecked. Continue at p. 516.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 3 source audit, batch 3 (2026-12-11)

- Inspected pp. 516–525 in order. Completed Part 5 — مَفْعُول فِيه with ما الظَّرْفِيَّة and the “as long as / until” patterns, and began Part 6 — مَفْعُول لَهُ with كَيْ / أنْ, its purpose translations, particle omission conditions, and negative-clause cases. Exercises 1–5 for Part 5 and Exercises 1–3 beginning Part 6 were recorded by page.
- Updated the coverage ledger, map, and concept registry. Visual coverage is now 520 of 611 page images; 91 remain unchecked. Continue at p. 526.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 3 source audit, batch 4 (2026-12-11)

- Inspected pp. 526–535 in order. Finished Part 6 — مَفْعُول لَهُ, then checked Part 7 — مَفْعُول مُطْلَق, Part 8 — مُسْتَثْنَى, and Part 9 — مُضَاف إِلَيْهِ, including their clause patterns, translation contrasts, summaries, and exercise numbering. p. 533 summarizes all nine clause roles. The Supplement begins p. 534 with five verbal-phrase types; p. 535 starts the مَصْدَر verbal phrase.
- Updated the coverage ledger, map, and concept registry. Visual coverage is now 530 of 611 page images; 81 remain unchecked. Continue at p. 536.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 5 Section 3 source audit, batch 5 (2026-12-11)

- Inspected pp. 536–560 in order. Completed the مَصْدَر and اِسْم الْفَاعِل phrases; reviewed the الصِّفَة الْمُشَبَّهَة بِاسْم الْفَاعِل, اِسْم الْمَفْعُول, and اِسْم التَّفْضِيل constructions, including their slots, sentence uses, translation distinctions, agreement, and Exercises 8–11. The section summary is p. 558, followed by vocabulary on pp. 559–560.
- Updated the coverage ledger, map, and concept registry. Visual coverage is now 555 of 611 page images; 56 remain unchecked. Continue at Unit 6, p. 561.
- No production code or learning data changed; the proposed map remains unapproved for implementation.

## Unit 6 and complete textbook image review (2026-12-11)

- Inspected pp. 561–611 in sequence. Mapped Unit 6 Parts 1–6, their conditions and exercise-number ranges, the Unit 6 summary/key terms/vocabulary, glossary/index, and final publisher page. Also checked previously unchecked front matter: p. 2 publication/copyright details, pp. 11–13 foreword, and blank p. 14.
- All 611 PDF page images have now been visually inspected. This completes page-by-page source review; it does not complete the item-by-item comparison of the source with every live lesson, card, example, quiz, vocabulary entry, and terminology record.
- Updated `TEXTBOOK_COVERAGE.md`, `CURRICULUM_MAP.md`, and `CONCEPT_REGISTRY.md`. No production code, learning data, or curriculum structure was changed; the proposed map remains unapproved for implementation.
- Next: inventory the existing educational data by stable ID, compare concepts and exercises against the source map, and classify new material versus expansions, contextual applications, repetition, and potential conflicts.

## Initial terminology count reconciliation (2026-12-11; superseded by browser verification below)

- Evaluated the current JavaScript data modules in JavaScriptCore: 25 base terminology cards and 56 lesson-linked terms across the four Rules lessons.
- Initial source-only arithmetic counted eight suppressed lesson records and produced 73; this was later found to overcount one matching record. Browser-loaded registry results confirm seven lesson records are suppressed and 74 cards are displayed.
- The merged terms include duplicate `اِسْمُ الْإِشَارَة` entries and shared terms for مُبْتَدَأ, خَبَر, نَعْت, مُشَار إِلَيْهِ, فَاعِل, and مَفْعُول بِهِ. Verify differing definitions/categories in MR-011 before further deduplication changes.
- No lesson content, IDs, or student progress data changed. Static tests were run; the local browser test remained skipped due to sandbox process restrictions.

### Terminology merge follow-up

- The initial analysis recorded 73 records / 72 normalized keys; browser normalization later confirmed 74 records / 73 unique normalized keys, with one duplicate base pair (`term-grammar-terms-demonstrative-pronoun` and `term-grammar-terms-a-demonstrative-noun`) sharing `اسم الاشارة`.
- The first spelling `إِسْمُ` also differs from the source's hamzat-waṣl `اِسْمُ`; both base cards have near-synonymous English labels/definitions.
- `mergeTerminologyCards()` only suppresses lesson records matching a prior key. It does not merge base cards with each other; when a lesson term matches, it can replace the base card's category and discards the lesson definition, example, tags, and difficulty. MR-011 now tracks a semantic review and an ID-preserving migration decision. No card or progress record was changed.

## Item-level source comparison: Phrases Parts 1–2 (2026-12-11)

- Compared the live Part 1 agreement records and Part 2 demonstrative records against scanned FSTU Arabic page images 141, 142, and 148.
- Confirmed a content accuracy issue: `unit3-phrase-dem-rules` says all demonstratives are `مَبْنِي`, while the source makes the dual forms `مُعْرَب` and says they decline like dual nouns (p. 148). The Part 2 explanation repeats the overbroad claim. The current twelve-form table does not explain this exception.
- Confirmed the standalone non-rational lesson teaches the common singular-feminine agreement of non-human plurals but omits the source's note that a `نَعْت` may also occur plural (p. 141). It does not teach the separate human broken-plural alternative: singular feminine or singular masculine agreement affecting `خَبَر`, `نَعْت`, or `فِعْل` (p. 142). Part 2 also lacks the source's singular-feminine demonstrative applications to non-human and broken-human plurals (p. 148).
- Checked p. 151's analysis of a demonstrative followed by a word without `الـ`: that word is `خَبَر` (including a proper name), while the demonstrative is `مُبْتَدَأ`, so the construction follows ING. The live common-mistake note only says to parse the demonstrative separately and omits the explicit `خَبَر` label/name example.
- Recorded these findings in the overlap report and manual review queue. No live lesson/card data was changed because the new curriculum map still requires approval. Preserve current IDs when making the approved correction.
- This is an initial comparison of identified records, not a full item-by-item certification of Phrases Parts 1–2. Exercise alignment, exact example coverage, and complete quiz/terminology comparison remain open.

## Initial source comparison: Phrases Part 1 (2026-12-11)

- Compared Part 1's flashcards, terminology, example, quizzes, and explanation against image-checked source pages 141–146, and searched the nominal-sentence lesson for the related ING rule.
- The current lesson teaches core DING and common non-human singular-feminine agreement. The source adds a plural `نَعْت` possibility (p. 141); human broken-plural agreement in singular feminine or singular masculine for `خَبَر`, `نَعْت`, or `فِعْل` (p. 142); omission of `مَنْعُوت` with `نَعْت` carrying both meanings (p. 143); `نَعْت` replacing `مَفْعُول مُطْلَق` and the `شَيْئًا` degree/intensity use (p. 144); and a diagnostic contrasting sentence-level ING with phrase-level DING (p. 146).
- Recorded the gaps in MR-017 and the overlap report. Recommended linking the ING reminder to its nominal-sentence lesson rather than adding a second authoritative ING explanation. Exercises 1–12 still require item-by-item alignment.
- No live lesson content or student progress was changed; source-specific additions remain for the approved curriculum/content pass.

## Item-level source comparison: Phrases Part 3 (2026-12-11)

- Compared all live Part 3 flashcard prompts, terminology entries, example, quiz items, and part explanation against the checked source map for printed pp. 153–173.
- Verified the live part covers the basic conjunctive phrase structure, matching i‘rāb, four conjunctions, multiple-`وَ` translation, and one basic tarkīb example. It does not cover the source's `إِمَّا ... وَإِمَّا`, negative/contrast polarity (`لَا`, `وَلَا`, `بَلْ`, `لَكِنْ`), separated/intertwined coordination, diagnostic differences from second sentence slots and `مَفْعُول مَعَهُ`, or coordination between sentences (pp. 156–172).
- Recorded the specific missing conditions and the existing item counts in `CURRICULUM_OVERLAP_REPORT.md` and MR-019. The 21 source exercises still need one-by-one mapping.
- No live lesson data or student progress was changed. Treat these as proposed additions for the post-approval content pass.

## Initial source comparison: Phrases Part 5 (2026-12-11)

- Compared the current Part 5 flashcards, quiz items, example, terminology, pronoun table, and explanation against the checked source images on pp. 183–195.
- Confirmed the live lesson covers core and nested idāfa, nūn deletion, translation, and possessive pronouns. It does not teach the source's `الأَسْمَاءُ الْخَمْسَة` declension and special/regular `فَم` forms (p. 183), `ذُو` as an adjective or direct slot (p. 184), `مِثْل` as `مَفْعُول مُطْلَق` (p. 190), or the source's different adjective/direct-slot/exclusion/emphasis uses of `غَيْر` and `سِوَى` (through p. 195).
- Repository search found `ذُو الْحَال` in Jumla Fi‘liyya, but it is a separate grammatical expression; it does not cover the possessive-phrase `ذُو` forms. No such instructional entries were found in the vocabulary or terminology datasets.
- Updated MR-020 and the overlap report. Part 4, Exercise 1–20 mapping, source-vocabulary comparison, and full item verification remain outstanding. No production lesson or student progress was changed.

## Initial source comparison: Phrases Part 4 (2026-12-11)

- Checked source page images 174–175 against all current Part 4 cards, terminology, quiz items, and the Tarkīb example.
- The core definition, `مُبْدَل مِنْهُ` / `بَدَل` roles, matching i‘rāb, English comma convention, any-slot behavior, and the p. 174 example are substantially represented. The book's recap chart and Exercises 1–2 provide broader translation and phrase-identification practice not yet mapped item by item.
- The live Part 4 content cites p. 71 from the earlier pagination. Recorded the edition/page mismatch in the overlap report and MR-020 so future citations can be tied to the supplied 2024 book.
- No new Part 4 rule is proposed from this initial comparison. No live content or student progress was changed.

## CI correction and publication check (2026-12-12)

- Investigated GitHub Actions run 6 and found a platform-specific screenshot path (`/private/tmp`) that exists on macOS but not Ubuntu. Also reconciled the terminology count with the browser-loaded deck.
- Corrected the manifest to 74 cards / 14 groups, made screenshot output use Python's platform temporary directory, and extended browser regression checks to compare both manifest counts to loaded content.
- The full suite passes locally with headless Chrome: 18 tests, including route/layout, Arabic rendering, storage, data mapping, and manifest consistency checks. No learning content or saved student progress was modified.
- GitHub Actions run 7 passed and GitHub Pages deployed `58d87a9`. The live manifest returns 74 terminology cards and 14 groups.

## Initial site-content comparison: Unit 6 Part 1 (2026-12-12)

- Searched the four registered Rules lessons, base terminology and vocabulary, and the reading workbook for vocative instruction and terminology. No existing grammar lesson or terminology card covers نداء, منادى, جواب النداء, vocative-particle omission, or the source's suffix note.
- Found one related reading-workbook item, `nahw-2026-u6-part-4`, with the Qur'anic direct-address passage `يَا أَيُّهَا الَّذِينَ آمَنُوا`. It provides contextual reading practice, not an explanation of vocative grammar. The verbal lesson's implicit “you” in commands/prohibitions is also a separate construction.
- Classified Unit 6 Part 1 as a new instructional concept with links to related reading and command/prohibition practice. Recorded the distinction in the concept registry and overlap report; no site lesson, flashcard, or student progress was changed.
- Exact comparison of source examples and Exercises 1–2 remains open under MR-022.

## Initial Unit 6 reading-resource cross-reference (2026-12-12)

- Located separate reading-workbook passages for explanatory (`nahw-2026-u6-part-2`), corrective (`-part-3`), vocative (`-part-4`), oath (`-part-5`), conditional (`-part-6`), and result (`-part-7`) sentences. Their Arabic texts and translations provide candidate application practice, not rule instruction.
- Confirmed the reading-workbook numbering differs from the supplied 2024 textbook's Unit 6 Parts 1–6. Recorded stable IDs and the no-renumbering requirement in the draft map, overlap report, concept registry, and MR-010.
- These are preliminary links; each passage still needs content-level comparison with the matching textbook conditions and examples before inclusion in the approval map. No learning content or progress data changed.

## Initial site-content comparison: Unit 6 Part 2, oath (2026-12-12)

- Searched existing terminology, vocabulary, and Rules lesson content for قَسَم / جواب القسم / واو القسم and oath instruction; no dedicated oath lesson or term was found.
- Confirmed the existing vocabulary record `vocab-conjunctions-and` and Phrases card `conj-wa` teach وَ as a conjunction. The separate reading item `nahw-2026-u6-part-5` includes `فَوَالَّذِي ... لَهُوَ`, illustrating an oath and emphatic response without explaining the construction.
- Classified the oath chapter as new sentence-level instruction related to, but distinct from, conjunction and preposition material. Exact source-example and Exercise 1 comparison remains in MR-023; no content was added.

## Initial site-content comparison: Unit 6 Part 3, conditionals (2026-12-12)

- Searched all registered Rules lessons, terminology, and vocabulary for interrogative/conditional concepts and forms. No dedicated conditional or interrogative lesson/term was found. The verbal lesson does contain commands and prohibitions, but not the condition/jawāb al-sharṭ system.
- The separate reading workbook has conditional/result examples under `nahw-2026-u6-part-6` and `-part-7`; they do not provide rule instruction. Updated the overlap notes to avoid treating the new book's own Unit 4 interrogatives as existing site content.
- Classified Unit 6 Part 3 as new instruction with possible links to verified verb and particle foundations. Detailed comparison of the textbook's real/unreal conditions and Exercises 1–9 remains open under MR-024; no learning content was added.

## Initial site-content comparison: Unit 6 Part 4, command responses (2026-12-12)

- Compared Unit 6 Part 4's source scope with the existing verbal lesson's pronoun supplement and its command/prohibition cards. Current content explains the implied addressee and translation of أَمْر / نَهْي, but not the following جواب construction or its fa/no-fa mood conditions.
- Found candidate practice examples in reading-workbook item `nahw-2026-u6-part-7`; its results are passages, without the source's response-rule explanation.
- Classified جَوَاب الأمر / جَوَاب النهي as a distinct contextual extension of command/prohibition material, not a duplicate of how commands are formed. Exercise and exact translation comparison remains open under MR-025; no lesson data was changed.

## Initial site-content comparisons: Unit 6 Parts 5–6 (2026-12-12)

- Part 5 search found the general vocabulary entry `vocab-conjunctions-so-then` for فَـ and a reading-workbook explanatory passage, but no current lesson/term for جُمْلَة تَعْلِيلِيَّة, فاء سببية, or لعل. The source also allows an explanatory sentence without a connector, so it is not reducible to the existing conjunction card.
- Part 6 search found two stable vocabulary records for لَكِنْ as “but” and a separate corrective reading passage; no lesson explains اِسْتِدْرَاك or the difference between non-governing لَكِنْ and governing لَكِنَّ.
- Classified both as distinct sentence-level instruction with candidate vocabulary/reading links. Source-specific examples, i‘rāb, and numbered exercises remain for comparison under MR-026 and MR-027; no production content changed.
