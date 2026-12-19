# Interactive Nahw Workbook — Source Audit and Prototype Plan

**State:** linked from Explore as a static workbook page. The source items are all present; proposed teaching material remains visibly marked for instructor review.

## Source identity and extraction

- Source supplied: **FSTU Nahw Tarkib Workbook (2026 Website).pdf**
- PDF pages: **70**
- SHA-256: 55c6143059ce6459bf895f76931a9d378138babf0ed9349c867afca5e0ad3fe6
- The repository already contained a review-only PDF text extraction for the 2026–2027-named copy. Comparing the extracted pages after whitespace normalization gives an exact match on **all 70 pages**. This establishes textual equivalence between the copies, not correctness of Arabic grouping, marks, grammar, or translations.
- I rendered and checked source-page images across pp. 2, 14, 22, 24, 34, 38, 52, 64, and 65–70. The text layer has spacing artifacts; page images control transcription and order. Arabic must remain in normal logical Unicode order and be rendered with lang=ar and dir=rtl; no string or word reversal is appropriate.
- The workbook presents questions and answer grids but no answer key or supplied English translations. Analyses, translations, and added full tashkīl therefore remain proposed teaching material until independently reviewed.

## Printed sequence

~~~text
First Steps to Understanding — Nahw Tarkib Workbook
├─ Unit 2
│  ├─ Section 1 · Questions 1–8 · printed pp. 2–3
│  ├─ Supplement · Questions 9–13 · p. 4
│  └─ Section 2 · Questions 14–26 · pp. 5–8
├─ Unit 3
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
├─ Unit 4
│  ├─ Section 1 · Questions 55–82 · pp. 22–38
│  │  ├─ Part 1: خَبَرٌ · Questions 55–56 · pp. 22–23
│  │  ├─ Part 2: مَفْعُولٌ بِهِ · heading at foot of p. 23; no question is clearly assigned to it
│  │  ├─ Part 3: حَالٌ · Questions 57–60 · pp. 24–25
│  │  ├─ Part 4: نَعْتٌ · Question 61 · p. 26
│  │  ├─ Part 5: مَعْطُوفٌ · Question 62 · p. 27
│  │  ├─ Part 6: مُضَافٌ إِلَيْهِ · Questions 63–66 · pp. 28–29
│  │  ├─ Supplement: الظَّرْفُ الْمُسْتَقَرُّ · Questions 67–73 · pp. 30–33
│  │  └─ Verbal Phrase · Questions 74–82 · pp. 34–38
│  └─ Section 2 · pp. 39–46
│     ├─ Part 1 · Questions 83–86 · pp. 39–42
│     └─ Part 2 · Questions 87–92 · pp. 43–46
├─ Unit 5: Questions · Questions 93–102 · pp. 47–51
├─ Unit 6 · pp. 52–64
│  ├─ Part 1: “Parenetical Sentence” · unnumbered opening item · p. 52
│  ├─ Part 2: Explanatory Sentence · Questions 103–105 · pp. 53–54
│  ├─ Part 3: Corrective Sentence · Questions 106–107 · pp. 54–55
│  ├─ Part 4: Oath Sentence · Question 108 · p. 56
│  ├─ Part 5: Vocative Sentence · Questions 109–111 · pp. 57–58
│  ├─ Part 6: Conditional Sentence · Questions 112–119 · pp. 58–62
│  └─ Part 7: Result Sentence · Questions 120–121 · pp. 63–64
└─ Appendix · pp. 65–70
   ├─ Opening quotation group · unnumbered
   └─ Numbered reading selections 1–35 · printed order
~~~

There are **121 numbered questions**, one unnumbered Unit 6 opening exercise, an appendix opening group, and **35 numbered appendix selections**. The appendix selections are numbered through 35 on the source pages; the earlier count of 29 was incorrect. The answer grids are part of the workbook's task design; they do not provide model Tarkīb answers.

The older proposal grouped Unit 4 Section 2 Questions 83–92 under one part. The newly supplied page images show the printed Part 2 heading before Question 87 on p. 43. The map above follows that page boundary and keeps Questions 83–86 in Part 1 and 87–92 in Part 2.

## Complexity progression

1. Unit 2 begins with short nominal sentences, then asks students to add nāsikhāt, vowelize, translate, and write Tarkīb. It proceeds to verb-centered sentences, verb-form selection, and expanding complements.
2. Unit 3 isolates phrase families, then combines them in Nested Phrases (Questions 38–41), numeric phrases, prepositional phrases, and mixed supplements.
3. Unit 4 explicitly moves from sentence roles such as خَبَرٌ, حَالٌ, نَعْتٌ, and مَعْطُوفٌ to attached clauses, the ظَرْفُ الْمُسْتَقَرُّ supplement, and long verbal phrases. It includes an entire nominal sentence inside a حال in Question 82 and a relative clause modifying عِلْمًا.
4. Unit 4 Section 2 and Unit 5 use long source excerpts and interrogative material. Unit 6 extends to explanatory, corrective, oath, vocative, conditional, and result sentence types. The Appendix consists of long marked Qur'anic reading selections.

The most demanding material is not represented by one short sentence: Question 82 (p. 38) nests a temporal clause, a main verbal clause, a nominal clause functioning circumstantially, a quoted request, and a relative clause. Long Appendix passages require sentence and verse boundaries to be retained rather than flattened into one large node.

## Prototype selections

The local prototype uses source items from the uploaded PDF:

| Sample | Printed source | Purpose | Review state |
| --- | --- | --- | --- |
| Question 1 | Unit 2, Section 1, p. 2 | A short nominal sentence | Visible source wording checked; complete printed-mark inventory and teaching vowelization still need review. |
| Question 54 | Unit 3 Supplement, p. 22 | Demonstrative, modifier, emphasis, possessive, coordination, time, duration, and prepositional phrases in one sentence | Page-image wording checked; analysis and translation are drafts. |
| Question 57 | Unit 4, Section 1, Part 3, p. 24 | A basic clause with two circumstantial elements, including a clause-level حال | Page-image wording checked; analysis and translation are drafts. |
| Question 58 | Unit 4, Section 1, Part 3, p. 24 | An embedded إِنَّ clause, coordinated verbal predicates, and circumstantial forms | Page-image wording checked; analysis and translation are drafts. |
| Question 82 | Unit 4, Section 1, Verbal Phrase, p. 38 | Nested clause and phrase relationships, including وأنا طائف and ينفعني | Page-image wording checked; the complete analysis is a teacher-review draft. |

The white reference image's sentence الطالب يقرأ الكتاب is a visual example, not the source text printed for Question 57. The actual workbook Question 57 is the Friday-prayer sentence. The prototype uses the workbook's sentence while applying the reference's layered parent/child diagram idea in the site's existing obsidian, ivory, and gold theme.

## Existing curriculum relationship

The site already has lessons that overlap with this workbook's subject matter: nominal and verbal sentences, phrases, nested clauses, sentence joining, pronouns, interrogatives, and terminology. Its router currently supports the landing, study desk, vocabulary, terminology, rules, reading, Sarf, resources, and feedback routes. The content registry lazy-loads rule lessons; browser progress is already centralized in the versioned progress store.

The workbook should remain its own ordered revision experience. It should reference existing rule and terminology IDs when genuinely equivalent, while keeping workbook exercise IDs, questions, and proposed answers separate. It should not duplicate existing flashcard progress or treat the 2024 textbook's classification as a replacement for the workbook's printed headings.

## Data and progress design proposed for approval

- Keep the 2026 workbook in a separate curriculum manifest and separate lazily loaded exercise modules, grouped by printed Unit/Section/Part. Opening one question must not download all 70 pages of transcribed content.
- Preserve source references as a structured tuple of PDF page, printed page, question number, and appendix number. Stable IDs should use the source edition and original number, for example fstu-nahw-tarkib-2026-q057 and fstu-nahw-tarkib-2026-appendix-01.
- Represent a complete sentence, phrase, word, attached pronoun, implied element, and relation as distinct recursive node types. Each node stores its surface/token span, role, iʿrāb, parent relation, optional explanation, and review state. Phrase-level محلّ الإعراب belongs to the phrase/sentence node; it must not be copied onto every word.
- Store alternative analyses as named variants when the source and textbook support more than one. Do not silently select an uncertain interpretation; teacher-review state is visible to students.
- Keep sourceText, source marks, optional teaching vowelization, translation, and analysis separate, each with its own review state. Preserve question wording and original order exactly.
- Add a namespaced tarkibWorkbook progress record inside the existing browser-local backup/progress system: last question, per-question explicit status, bookmarks, and preferences. Derive Unit/Part progress from unique child questions. Never mark an item complete on open or on the final diagram reveal.
- Reuse one recursive diagram renderer for Full Analysis, Guided Analysis, and the practice/flashcard renderer later. Persisted progress remains attached to stable question/card IDs and does not replace existing site progress.
- A production games layer can start with source-backed “find the role,” phrase grouping, branch completion, and error spotting. Each item's accepted responses must be individually reviewed; no random path is the default curriculum.

## Open verification gates

- The user confirmed in chat on 2026-12-17 that written permission covers public reproduction of this specific workbook. This is a user-provided confirmation, not an independent rights verification.
- Translations and model analyses must be reviewed against the user's intended Nahw methodology. The PDF leaves the Translation and Tarkīb rows blank.
- Preserve the printed “Parenetical Sentence” label in source metadata and learner view unless the workbook owner approves an editorial correction.
- Keep the p. 23 Part 2 heading unassigned until its question relationship is clarified.
- Compare all marks, Qur'anic orthography, punctuation, word order, and continuation boundaries to the new PDF's images before a question passes release review.
- Purple harakat must not be implemented by splitting or reversing Arabic in a way that breaks shaping or Unicode order. The prototype tests a mark-only styling path; if the browser renders it poorly, preserve the joined text and use purple in the annotation layer instead.

## Current implementation and release notes · 2026-12-18

- The page is available through **Explore → Interactive Tarkīb** at `/tarkib-workbook/`. It remains a static page, and its source PDF and modules load independently from the main app.
- The navigator covers all **157 items**: Questions 1–121, the unnumbered Unit 6 opening exercise, and Appendix selections 1–35. Every catalog item maps to an interactive entry with Arabic source text, a proposed English translation, a proposed analysis view, and selectable source tokens for Practice.
- Appendix selections 11–35 are now included, including the repeated selection 25 in its original place. These entries have token-level practice and a searchable picker populated from Arabic role labels used across the workbook analyses.
- The user confirmed written permission to publish this specific workbook. The supplied PDF remains linked as the authority for each printed page.
- Transcriptions, proposed vowelization, translations, and parses are **not a verified answer key**. The workbook has blank answer grids. The page labels proposed material for instructor review and provides a direct link to the original page on every item. Appendix transcriptions and translations still need line-by-line human checking; attached prefixes remain attached in the printed token view.
- Explicit practice completion, bookmarks, and last-item restoration use only the namespaced `arabic-study-center:tarkib-workbook:review-v1` key. Existing site progress keys are not read or altered.
- Targeted static checks pass for catalog coverage and public navigation. Targeted browser checks pass for all 157 entries, Appendix 35 text/translation/token practice, the role picker, public Explore launch, Arabic RTL, mobile width, and isolated progress storage.
