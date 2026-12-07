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
- `data/terminology.js`: Grammar and morphology term cards.
- `data/rules/index.js`: Grammar subjects and lesson catalog metadata.
- `data/rules/lessons/*.js`: Individual lazy-loaded grammar lesson modules.
- `data/readingWorkbook.js`: Reading Practice source map for the 43-page 2026 *Nahw Workbook*. `data/readingContent.js` is generated from page-image-reviewed drafts by `scripts/build_reading_content.py`; unresolved lines are withheld from reconstructed study text.
- `data/rules/lessons/nominal-sentence-mastery.js`: The FSTU Nahw Unit 2 Section 1 course data in one file: 72 flashcards, 30 quiz exercises (including free-response Tarkīb), 13 worked examples, and the 14-form pronoun table (pp. 33–44, with relevant particle terms from p. 27). Its Rules curriculum is titled Jumla Ismiyyah and follows Part 1, Part 2, and the Pronouns supplement.
- `data/rules/lessons/unit-3-phrases-mastery.js`: Selected FSTU Nahw Unit 3 material in one file: the Introduction and Parts 1–5 (pp. 64–75), with 65 flashcards, 15 quiz questions, worked Tarkīb examples, reference tables, and lesson terminology collected into Terminology. Parts 6–8 are not part of this curriculum.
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

If a Rules lesson includes standalone grammatical term cards, add them to that lesson's `terminologyCards` array using the standard terminology-card fields (`category`, optional `categoryArabic`, `english`, `arabic`, and `extra`). The Terminology section collects these from all registered Rules lessons, adds each category to its filters and grouped list, and skips Arabic terms already present there.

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

Reading Practice follows the supplied 43-page *First Steps to Understanding — Nahw Workbook* (first edition, 2026). It displays page-checked printed Arabic, with separate reveals for fully vowelled learning text and English translation. Any editorial learning corrections are labeled and explained separately while the exact printed text remains visible. The original PDF remains available in a collapsed comparison panel and is loaded when opened. The contents tree follows the printed Units 2–7, maps all 96 numbered exercises, and keeps material with unresolved curriculum placement separate. Bookmarks, review statuses, continue position, and progress summaries are saved locally; existing exercise and vocabulary IDs are preserved. The previous 70-page Tarkīb workbook map is archived under `review/` and has separate IDs from the current book. The user confirmed written permission to reproduce this workbook. These changes are local and have not been deployed.

## Appearance and accessibility

The site uses a shared visual token system in `styles.css` for surfaces, text, accent colors, spacing, shadows, and motion. `src/utils/theme.js` follows the device theme until the visitor chooses Light or Dark; that choice is saved under `arabic-study-center:theme:v1`, separately from study progress. The head initialization script applies the saved or system theme before the page paints. Arabic interface and learning text use Noto Naskh Arabic, while the workbook remains text-first and keeps the source PDF available for comparison.

Flashcard counters announce card changes to assistive technology, and study progress bars expose their live percentage. The page has a keyboard skip link, visible focus states, named controls, reduced-motion support, responsive Sarf table scrolling, and print styles. Theme changes do not alter curriculum data or progress keys. The UI modernization audit and screenshots are in `review/ui-ux-modernization/`.
