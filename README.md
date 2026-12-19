# Arabic Study Center

A lightweight, static client-side Arabic study site compatible with GitHub Pages. It provides Home, Vocabulary, Terminology, Grammar Rules, a Sarf Verb Conjugation Table Generator, an External Resources library, and a Feedback & Requests page with local browser persistence and JSON backup/restore.

## Architecture overview

- `index.html` & `styles.css`: Static shell, navigation, section panels, and responsive styles.
- `src/main.js` & `src/router.js`: ES-module bootstrap and hash routing (`#home`, `#vocabulary`, `#terminology`, `#rules`, `#rules/<id>`, `#sarf`, `#resources`, `#feedback`).
- `src/data/contentRegistry.js`: Lazy-loads study section modules and `sarf-engine-data.js` on demand, caches loaded modules, and normalizes stable item IDs.
- `src/data/externalResources.js`: Curated external-resource types and the FSTU Sarf Games catalog; add future audio, books, drill books, and practice sites here.
- `src/storage/progressStore.js` & `src/storage/backup.js`: Centralized versioned `localStorage` persistence (`arabic-study-center:progress:v3`, migrating existing v2 and legacy `arabic-grammar-mastered-v1`), study statistics/streaks, and validated JSON export/import (merge or replace).
- `src/components/`: Reusable study systems:
  - `flashcardSession.js` (flip, keyboard, swipe, audio, review status, shuffle, reset)
  - `quizEngine.js` (multiple-choice rendering, grading, inline feedback, score & attempt persistence)
  - `listRenderer.js` (grouped, searchable, paginated list rendering)
- `src/sections/`: Section controllers (`home.js`, `vocabulary.js`, `terminology.js`, `rules.js`, `reading.js`, `sarf.js`, `resources.js`, `feedback.js`).
- `src/utils/`: Focused helpers (`dom.js`, `text.js`, `speech.js`).

## Content files

- `data/manifest.js`: Lightweight summary counts loaded on startup for the Home view.
- `data/vocabulary.js`: Vocabulary cards and Arabic category names.
- `data/fstu-arabic-vocabulary.js`: 1,086 source-cited FSTU Arabic vocabulary cards from Units 1–6, including the four printed p. 16 Key Words, summary lists, located lesson vocabulary, exercise-only lexical forms, and selected exercise crosswalks through p. 600. Unit 1 Part 1 Exercises 1–8 now map all 142 printed lexical occurrences by item number across pp. 20–30. Existing canonical IDs are reused; the two missing source forms أَمَانٍ and الْأَرْنَابُ receive source-scoped cards with course-provided glosses, preserving the p. 26 spelling as printed. Unit 1 Part 2 Exercises 1–10 on pp. 34–44 link 111 selected page-to-card references to canonical cards. Exercises 1–2 on p. 34 map all 48 lexical occurrences by item number and printed form, and Exercise 3 on p. 36 maps all 12 imperfect forms. Exercise 4 on p. 39 maps all 40 occurrences across 20 items to nine canonical cards. Exercise 5 on p. 40 maps all 20 printed verb forms by item number; Exercises 6–9 on pp. 42–43 map all 66 verb forms, and Exercise 10 on p. 44 maps all 32 verb/name occurrences across 16 items to existing canonical cards. The printed p. 39 negative-particle summary table is included in the lesson. The two printed active/passive examples and translations from p. 41 are now in the lesson; the passive-formation charts on pp. 42–43 and four-row English translation table on p. 44 are also included. Existing student-progress IDs are reused, including the previously added p. 43 source-scoped passive form. Supplement Exercises 2–5 on pp. 49, 50, 53, and 54 map 57 visible items and add 31 source-scoped cards, reusing canonical IDs for repeated forms. Unit 1 p. 29’s proper-name classification table preserves all 55 printed rows across 54 distinct names by reusing 20 existing IDs and adding 34 cards. Unit 6 Part 5 Exercises 1–4 on pp. 594–597 map 144 selected lexical references and add six source-scoped cards. Unit 3 Parts 1–3 exercises on pp. 138–172 now link selected lexical references to canonical cards; Unit 4 Section 2 Part 1 Exercises 1–6 on pp. 353–357 map 264 selected lexical occurrences across 75 items, and Exercises 7–8 on p. 359 map 65 selected occurrences across 20 items. Canonical cards are reused; eight missing forms receive stable source-scoped IDs and labeled course glosses. Exercise 7 item 11 is grammatical terminology and remains in the terminology/rules content. Repeated forms reuse canonical cards and keep saved progress attached to existing IDs; course-provided glosses are labeled.
- `data/terminology.js`: Grammar and morphology term cards, including the source-cited FSTU Arabic summary key terms.
- `data/rules/index.js`: Grammar subjects and lesson catalog metadata.
- `data/rules/lessons/*.js`: Individual lazy-loaded grammar lesson modules.
- `data/readingWorkbook.js`: Reading Practice source map for the 43-page 2026 *Nahw Workbook*. `data/readingContent.js` is generated from page-image-reviewed drafts by `scripts/build_reading_content.py`; unresolved lines are withheld from reconstructed study text.
- FSTU Arabic course data is organized under `data/rules/lessons/` and follows the 2024 source's unit and part structure across nine Rules lessons. The current local course contains 816 rule flashcards, 416 quizzes, and 405 teaching examples; existing activity IDs are retained and new activity IDs are appended. Printed summary/key-term lists and located exercise-vocabulary lists have source-page mappings. Exercise-group skill crosswalks now cover Unit 1 (23 groups / 373 items), Unit 2 Sections 1–2 (70 groups, including six revision exercises), Unit 3 Sections 1–2 (125 groups / 1,656 items), Unit 4 Sections 1–2 (109 groups / 1,410 items), Unit 5 Sections 1–3 (94 groups / 1,225 items), and Unit 6 (22 groups / 245 items). Numbered exercises are not reproduced; item-level semantic alignment and teacher review remain documented in the review queue.
- `word-foundations.js`: Unit 1 — Words with 94 flashcards, 64 quizzes, 36 examples, and source-linked terminology. It includes the source's word-class definitions, `ج` plural marker, named sun/moon letters, the full p. 18 reference table of 14 sun-letter and 14 moon-letter examples, the p. 21 distinction between grammatical gender and biological sex, noun translation and plural-formation notes, noun-ending rows and the full p. 30 iʿrāb reference table, the p. 29 proper-name classification table, listed non-diptote classes, named exceptions, and the fully vowelled p. 28 five-name mnemonic and Prophet-name exceptions, plus p. 29 مُنْصَرِفٌ terminology with its course-provided English rendering, verb iʿrāb, the p. 45 five-characteristic verb summary with the p. 35 imperative-iʿrāb discrepancy flagged for review, and negative-particle tense/mood and governance patterns, feminine and passive verb formation, passive translation, weak-letter notes, and derived-form patterns as paraphrased study material, with source-mapped worked examples from the pp. 49–54 supplement. Part 3 also includes the two printed p. 46 governance examples.
- `nominal-sentence-mastery.js`: Jumla Ismiyyah with 87 flashcards, 42 quizzes, and 26 examples across Parts 1–2 and linked pronoun applications. Part 1 displays the source's six-form agreement grid and p. 64 Tarkīb example; p. 78 contrasts noun and adjective predicates, and p. 80 participle examples distinguish active and passive predicates, and focused quizzes check the source translations. The p. 64 vocabulary cards preserve printed final vowel marks.
- `verbal-sentence-slots.js`: Jumla Fi‘liyya with source Part 1 as a parent over the preserved slot-topic IDs, source Part 2 — Additional Rules, and linked pronoun applications; 167 flashcards, 80 quizzes, and 98 examples across the Jumla Fi‘liyya curriculum (55 in the base lesson and 53 in Additional Rules). Its covered topics include stative, negative-indefinite, two-object, passive, time-adverb, and source-cited future/emphasis, negation, and restriction/exclusion rules.
- `personal-pronouns.js` and `interrogatives-emphasis.js`: Unit 4 Sections 1–2, with 39/25/22 and 60/43/37 flashcards/quizzes/examples respectively. The pronoun supplement includes source-checked teaching examples across pp. 340–347; interrogative focus and Tarkīb examples from pp. 358–360 are mapped directly.
- `nested-clauses.js`: Unit 5 Sections 1–3 and the verbal-phrase supplement, with 54 flashcards, 28 quizzes, and 16 examples.
- `joining-sentences.js`: Unit 6 Parts 1–6, with 56 flashcards, 35 quizzes, 40 examples, and 25 terminology records. Conditional examples on pp. 573, 576–577, 580–583, 585, and 588 cover conditional-noun parsing, condition-verb forms, result-first order and its terminology, إِنْ / إِذَا, unreal-condition patterns, the linking fa, and request/wish constructions; p. 589 command/result and p. 592 summary and both p. 600 لَكِنْ / وَ لَكِنْ teaching variants are source-cited. The vocative and oath parts cover the p. 563–570 rules and crosswalks; the oath part includes affirmative/negative answer patterns, the oath phrase as مَفْعُولٌ بِهِ غَيْرُ صَرِيحٍ, and emphatic لَا أُقْسِمُ.
- `data/rules/lessons/unit-3-phrases-mastery.js`: FSTU Arabic (First Edition, Third Print, 2024), Unit 3 Section 1 Introduction and Parts 1–6, both Section 1 supplements, and the separate Section 2 Prepositional Phrase. Current catalog totals are tracked in `data/rules/index.js`. Section 1 Part 5 includes source-checked tables for الأَسْمَاءُ الْخَمْسَة and both forms of فَم (p. 183), the full masculine/feminine ذُو paradigm (p. 184), plus rules/examples for مِثْل, غَيْر, سِوَى, and أَكْثَر. The مِثْل rule covers both direct-slot conditions from p. 190. Section 2 Part 1 includes source-specific sentence-slot applications and translation conditions. Section 1 has no Part 7 in this edition. Numbered exercise sets are not copied; exact activity-to-exercise matching remains in the review queue.
- `sarf-engine-data.js`: Generated Sarf conjugation engine data (lazy-loaded when Sarf Tables is opened).

### Add a vocabulary card

Add an object to `cards` in `data/vocabulary.js` with a unique, permanent `id`:

```js
{
  id: "vocab-category-unique-slug",
  category: "New category",
  english: "Meaning",
  arabic: "كَلِمَةٌ",
  subtext: "Optional hint",
  translit: "Optional transliteration",
  extra: "Optional note",
  tags: ["grammar"],
  difficulty: "beginner"
}
```

If using a new category, add its Arabic label to `categoryNames` in `data/vocabulary.js` and update `vocabulary` counts in `data/manifest.js`.

### Add a terminology card

Add an object to `cards` in `data/terminology.js` with a unique `id`, `category`, `english`, `arabic`, and `extra` (definition). `translit`, `exampleArabic`, `tags`, and `difficulty` are optional. Update `terminology` counts in `data/manifest.js`.

### Add a grammar lesson

1. Create `data/rules/lessons/<lesson-id>.js` exporting a default lesson object (follow `data/rules/lessons/non-rational-plural-agreement.js` and give each example, mistake, flashcard, and quiz question a unique `id`).
2. Add its metadata entry (including `modulePath: "./lessons/<lesson-id>.js"`) to `lessons` in `data/rules/index.js`.
3. Assign a `categoryId` to the lesson and add it to a leaf in `taxonomy` in `data/rules/index.js`. Taxonomy nodes can contain `children` to create nested subject and topic groups; empty leaves appear as places to add future lessons.
4. Update `rules.lessonCount` in `data/manifest.js`.

Keep `sourceReferences` with the lesson whenever its material comes from a textbook. The verbal-sentence slot matrix in `data/rules/lessons/verbal-sentence-slots.js` shows the supported bilingual table format and cites its printed pages.

If a Rules lesson includes standalone grammatical term cards, add them to that lesson's `terminologyCards` array using the standard terminology-card fields (`category`, optional `categoryArabic`, `english`, `arabic`, and `extra`). The Terminology section collects and preserves each registered lesson record, including distinct definitions that share an Arabic label; use stable IDs and source references when adding textbook terms.

## Sarf tables

The generator uses the local `sarf-main` source and its `@arabiyya/sarf` 6.1.0 chapter data. After updating `sarf-main`, regenerate `sarf-engine-data.js` with Node.js 23 or newer:

```sh
node sarf-main/build-browser-data.mjs
```

## Local development

Because the site uses native ES modules (`<script type="module">`), serve the folder over HTTP locally (for example with VS Code Live Server or `python3 -m http.server 8000`) rather than opening `index.html` directly via `file://`.

## Analytics and privacy

The optional GA4 integration is in `src/utils/analytics.js`. It loads the standard Google tag asynchronously only after the visitor opts in, and is disabled on localhost and `file:` URLs. Analytics consent uses its own `localStorage` key and does not read or modify study progress. The event allowlist sends route and learning-feature counts/IDs only; it excludes answers, scores, search text, Sarf root letters, and progress records. The measurement ID (`G-D93R79Q9L6`) is a public GA4 property identifier, not an API key or credential.

When deploying, check the GA4 web stream's Enhanced Measurement settings: turn off browser-history page changes, form interactions, and site search so GA4 does not add duplicate SPA page views or collect search/form activity outside this integration. Localhost is intentionally excluded, so verify analytics on the deployed site.

## External resources

The `#resources` page groups companion links by resource type and topic. It includes 41 FSTU Sarf Wordwall activities and 113 unit recordings from YouTube in `src/data/externalResources.js`. Recordings load in an embedded player after the learner selects Play; each also has a direct YouTube link. Add textbook links, drill books, and other practice sites to that catalog as they are selected.

## Feedback form

The Feedback & Requests page embeds the published Google Form directly. The iframe source is in `index.html`; replace it with the embed URL copied from Google Forms if the form changes. Keep the Google Form responder access open to anyone with its link and turn off any sign-in requirement when anonymous submissions are desired. The form owner can enable response notifications from the Responses tab. Google Forms controls the questions, response confirmation, timestamp, and response storage. Because the embedded form is cross-origin, the site cannot read submitted answers or reliably track success and failure in GA4. Only page opens and initial interaction with the embedded form are tracked; no form values are sent to analytics.



## Reading Practice

Reading Practice follows the supplied 43-page *First Steps to Understanding — Nahw Workbook* (first edition, 2026). It displays page-checked printed Arabic, with separate reveals for fully vowelled learning text and English translation. Any editorial learning corrections are labeled and explained separately while the exact printed text remains visible. The original PDF remains available in a collapsed comparison panel and is loaded when opened. The contents tree follows the printed Units 2–7, maps all 96 numbered exercises, and keeps material with unresolved curriculum placement separate. Bookmarks, review statuses, continue position, and progress summaries are saved locally; existing exercise and vocabulary IDs are preserved. Separately, the 70-page *FSTU Nahw Tarkīb Workbook (2026 Website)* is linked from **Explore → Interactive Tarkīb**. Its 157 source items link to the printed PDF; proposed vowelization, translations, and parses are labeled for instructor review because the workbook provides no answer key. Workbook progress is stored under a separate local key. Written permission to reproduce this specific workbook was confirmed by the user.

## Appearance and accessibility

The site uses a shared visual token system in `styles.css` for surfaces, text, accent colors, spacing, shadows, and motion. `src/utils/theme.js` follows the device theme until the visitor chooses Light or Dark; that choice is saved under `arabic-study-center:theme:v1`, separately from study progress. The head initialization script applies the saved or system theme before the page paints. Arabic interface and learning text use Noto Naskh Arabic, while the workbook remains text-first and keeps the source PDF available for comparison.

Flashcard counters announce card changes to assistive technology, and study progress bars expose their live percentage. The page has a keyboard skip link, visible focus states, named controls, reduced-motion support, responsive Sarf table scrolling, and print styles. Theme changes do not alter curriculum data or progress keys. The UI modernization audit and screenshots are in `review/ui-ux-modernization/`.
