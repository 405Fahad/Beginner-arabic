# Reading Practice — workbook audit and implementation proposal

**Status:** Approved design implemented as a production route and reader shell. Workbook text remains review-only until checked. No commit, push, or deployment has been made. The source workbook has 70 PDF pages. Page numbers below are the printed page numbers.

## Source and progression

Source inspected: *First Steps to Understanding: Nahw Tarkib Workbook*, Al-Qalam Institute, updated 8 August 2026. The PDF's pages are digitally readable and representative pages were visually checked. Its exercises are not random reading passages: they follow the book's Unit/Section/Part order, give Arabic items with spaces for translation and Tarkīb, and gradually introduce more complex sentence structures and longer source excerpts. The digital sequence should therefore use the workbook's printed order and question numbers exactly.

The broad progression visible in the workbook is:

1. Unit 2 Section 1 begins with short nominal-sentence examples (Questions 1–5), then explicitly asks the student to add a nāsikh, add tashkīl, translate, and write Tarkīb (6–8), followed by its Supplement (9–13).
2. Unit 2 Section 2 moves into verbal-sentence examples, verb-form selection, tashkīl, Tarkīb, and translation (14–26).
3. Unit 3 introduces phrase types one at a time, then combines them as Nested Phrases (38–41), before Parts 6–8 and its Supplement. These Parts 6–8 are in this workbook and belong in this separate reading sequence, regardless of the current Rules-course scope.
4. Unit 4 Section 1 proceeds through sentence elements and increasingly involved examples; later it includes a separately headed Verbal Phrase group.
5. Unit 4 Section 2 and Unit 5 Questions continue the workbook order, with the latter moving from short interrogative examples to longer excerpts.
6. Unit 6 presents seven named sentence types, in order, using increasingly extended examples. The Appendix then presents an opening quotation group and numbered reading selections 1–29.

This describes the printed sequence, not a newly assigned difficulty ranking. Questions 1–121 and Appendix selections 1–29 remain in source order. The cover says “Tarkib Workbook”; it does not state reuse or redistribution terms. The exact permission for reproducing the workbook online and for using its embedded font needs confirmation before workbook text or font files are published.

## Complete proposed contents map

The hierarchy below follows the headings and numbered exercises as printed. Exercises are numbered rather than individually titled in the workbook, so their source question numbers are the item labels. Each question remains its own sequential reading/exercise position; ranges below are only a compact display of that sequence.

```text
First Steps to Understanding — Nahw Tarkib Workbook
├─ Unit 2 · printed pp. 2–8
│  ├─ Section 1 · pp. 2–4
│  │  ├─ Questions 1–8 · pp. 2–3
│  │  └─ Supplement · Questions 9–13 · p. 4
│  └─ Section 2 · Questions 14–26 · pp. 5–8
├─ Unit 3 · printed pp. 9–22
│  ├─ Part 1: Descriptive Phrases · Questions 27–28 · p. 9
│  ├─ Part 2: Demonstrative Phrases · Questions 29–30 · p. 10
│  ├─ Part 3: Conjunction Phrases · Questions 31–33 · p. 11
│  ├─ Part 4: Appositive Phrases · Questions 34–35 · p. 12
│  ├─ Part 5: Possessive Phrases · Questions 36–37 · p. 13
│  ├─ Nested Phrases · Questions 38–41 · pp. 14–15
│  ├─ Part 6: Emphatic Phrases · Questions 42–43 · p. 16
│  ├─ Part 7: Numeric Phrases · Questions 44–45 · p. 17
│  ├─ Part 8: Prepositional Phrase · Questions 46–50 · pp. 18–20
│  └─ Supplement · Questions 51–54 · pp. 20–22
├─ Unit 4 · printed pp. 22–46
│  ├─ Section 1 · pp. 22–38
│  │  ├─ Part 1: خَبَرٌ · Questions 55–56 · pp. 22–23
│  │  ├─ Part 2: مَفْعُولٌ بِهِ · heading printed on p. 23; exercise assignment needs review
│  │  ├─ Part 3: حَالٌ · Questions 57–60 · pp. 24–25
│  │  ├─ Part 4: نَعْتٌ · Question 61 · p. 26
│  │  ├─ Part 5: مَعْطُوفٌ · Question 62 · p. 27
│  │  ├─ Part 6: مُضَافٌ إِلَيْهِ · Questions 63–66 · pp. 28–29
│  │  ├─ Supplement: الظرف المستقر · Questions 67–73 · pp. 30–33
│  │  └─ Verbal Phrase · Questions 74–82 · pp. 34–38
│  └─ Section 2 · Part 1, Questions 83–92 · pp. 39–46
├─ Unit 5: Questions · Questions 93–102 · pp. 47–51
├─ Unit 6 · printed pp. 52–64
│  ├─ Part 1: “Parenetical Sentence” · opening unnumbered exercise, p. 52
│  ├─ Part 2: Explanatory Sentence · Questions 103–105 · pp. 53–54
│  ├─ Part 3: Corrective Sentence · Questions 106–107 · pp. 54–55
│  ├─ Part 4: Oath Sentence · Question 108 · p. 56
│  ├─ Part 5: Vocative Sentence · Questions 109–111 · pp. 57–58
│  ├─ Part 6: Conditional Sentence · Questions 112–119 · pp. 58–62
│  └─ Part 7: Result Sentence · Questions 120–121 · pp. 63–64
└─ Appendix · printed pp. 65–70
   ├─ Opening quotation group (not numbered)
   └─ Numbered readings 1–29, in printed order
```

**Source-layout review needed:** On p. 23, Question 56 appears before the green `Part 2: مَفْعُولٌ بِهِ` heading at the page bottom. The next page begins with `Part 3: حَالٌ` and Question 57. The printed layout does not clearly associate an exercise with Part 2. Keep the Part 2 heading visible in the contents, but do not invent a question assignment until checked with the instructor/source author. In Unit 6, the p. 52 opening item has no printed question number; preserve it as an unnumbered item rather than renumbering later questions. The printed spelling “Parenetical” may be a typo; preserve it in the proposal and ask the instructor before changing it.

## Proposed reading workspace

### Overview and navigation

- Add a `Reading Practice` route and a textbook overview. The overview identifies the workbook by its printed title, shows a `Continue Reading` action, and presents a collapsible table of contents matching the map above. Groups start collapsed; opening a question opens only its path.
- Display the original Unit/Section/Part names, question number, and printed page reference. Do not invent chapter names where the workbook only says `Part 1`.
- Preserve sequential Previous/Next navigation. Later items remain accessible; no lesson locks or shuffle mode.
- Show progress at the question, printed Part/Section, and Unit level from underlying item statuses. Appendix progress is kept separate.

### Main reader

The Arabic exercise occupies most of the reading workspace in one quiet, wide RTL text area. A narrow toolbar carries font-size adjustment, bookmark, full-screen, Previous/Next, and the source page. Keep the red Unit and green Part colors as small hierarchy cues, not as large repeated containers. The workbook's answer grids are useful for the original paper task but should not force every digital item into a grid: preserve the full item shape and internal punctuation, with simple words, short phrases, sentences, multiple sentences, and long excerpts rendered as appropriate.

Example layouts:

| Workbook form | Proposed digital presentation |
| --- | --- |
| Short phrase / sentence (e.g. Question 1, p. 2) | One RTL line or naturally wrapped sentence; independent translation reveal below. |
| A longer single sentence with numbered Tarkīb rows (e.g. Question 43, p. 16) | Whole sentence remains together; optional source-provided analysis slots can be shown below without splitting the reading. |
| Long sequence / quotation (e.g. Questions 77–78, pp. 36–37) | Preserve the complete printed item and punctuation; sentence-level toggles only if sentence boundaries are clear in the source. |
| Qur’anic excerpt with verse markers (Unit 6 and Appendix) | Keep verse markers and source boundaries intact; do not split or normalize the text. |

### Independent reveal controls

- Default state shows the workbook's Arabic exactly as printed, including all existing marks. It does not show English or any generated tashkīl.
- `Show Harakat` is an in-place toggle to an editor-verified fully vowelled string. The data stores the exact original string and a separate candidate/approved fully marked string; rendering never strips the original marks. A diff-aware renderer can color only added combining marks after typography review. This must not rely on automatic diacritic generation.
- `Show Translation` is independent and reveals a reviewed English translation below the Arabic. It never turns on automatically with Harakat.
- For a long passage, optional sentence/paragraph-level reveal is enabled only after source segmentation and translation are verified. Whole-item controls remain available.
- Reserve stable line height and translation placement so toggling causes minimal movement. Keep a setting to show all added marks in one accessible style if color contrast or Arabic glyph shaping makes mark-by-mark color unreliable.

### Typography comparison

PDF font metadata names `adwa-assalaf` for the Arabic body and also includes `KFGQPCNastaleeq-Regular` elsewhere in the file; Latin headings include Calibri, Arial, Montserrat, and Times New Roman. The page images show a clear Naskh-like Arabic body. The website currently requests Lateef and falls back to Noto Naskh Arabic. Lateef is visually more calligraphic and less like this workbook; Noto Naskh Arabic is the closer available fallback for a reading surface. Proposed order: use `adwa-assalaf` only if its separate web-use license/permission is confirmed; otherwise use the existing Noto Naskh Arabic fallback, compare real harakat rendering on the supported browsers, and keep Lateef for existing site UI unless separately approved. The PDF's embedded subset is not permission to extract or redistribute the font.

### Progress model proposal

The existing browser-local progress store was migrated to v3 while retaining the v2 source key and all legacy fields. Reading section:

```text
readingPractice:
  lastPositionId: stable item ID
  items: { stable item ID: { status, updatedAt } }
  bookmarks: [stable item IDs]
  preferences: { fontScale, highlightAddedHarakat }
```

Statuses are one explicit student choice: no status, `completed`, `needs-practice`, `difficult`, or `mastered`. Opening an item or revealing help never changes status. Derive section/part/unit summaries from unique child item statuses, not separate parent counters. Review mode filters `needs-practice`, `difficult`, and previously completed/mastered items but preserves the saved primary position and never reorders the primary sequence. Use stable IDs based on source unit/section/part plus printed question number; the p. 52 unnumbered item gets a stable `unit-6-part-1-opening` ID. Add backup/export support for the new section before relying on it.

## Separate review dataset

`reading-practice-review.json` is a review-only extraction ledger, not imported by the app. It contains the sequence map and one short sample marked for teacher verification. It intentionally does not reproduce all 70 workbook pages. Before building the production reader, transcribe each exercise from page images, compare every Arabic token/punctuation mark to the PDF, and get translations and added harakat reviewed. Keep each field's verification status and printed page alongside the text; never promote a candidate into production by default.

## Implementation status

The approved route uses the mapped source order and keeps all contents groups collapsed by default. The reader includes continue position, previous/next, bookmarks, focus mode, adjustable Arabic font size, independent harakat and translation toggles, explicit progress statuses, review mode, and tree-level status summaries. Reading fields are part of the browser-local v3 store and backup format; the prior v2 key is retained as the migration source.

`review/reading-practice-review.json` and `review/FSTU_Nahw_Tarkib_Workbook_2026-2027.raw.txt` are not loaded by the app. The production curriculum currently contains only stable question IDs and printed page references; passage text, vowelization, and translations remain unapproved. Before publishing transcribed material, confirm the applicable reproduction permission and web-use rights for the original embedded font. Noto Naskh Arabic is used as the closest readily available font alternative; the source font files were not extracted.
