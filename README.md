# Arabic Study Center

A lightweight, static client-side Arabic study site compatible with GitHub Pages. It provides Home, Vocabulary, Terminology, Grammar Rules, a Sarf Verb Conjugation Table Generator, and a Feedback & Requests page with local browser persistence and JSON backup/restore.

## Architecture overview

- `index.html` & `styles.css`: Static shell, navigation, section panels, and responsive styles.
- `src/main.js` & `src/router.js`: ES-module bootstrap and hash routing (`#home`, `#vocabulary`, `#terminology`, `#rules`, `#rules/<id>`, `#sarf`, `#feedback`).
- `src/data/contentRegistry.js`: Lazy-loads section modules and `sarf-engine-data.js` on demand, caches loaded modules, and normalizes stable item IDs.
- `src/storage/progressStore.js` & `src/storage/backup.js`: Centralized versioned `localStorage` persistence (`arabic-study-center:progress:v2` with automatic migration from legacy `arabic-grammar-mastered-v1`), study statistics/streaks, and validated JSON export/import (merge or replace).
- `src/components/`: Reusable study systems:
  - `flashcardSession.js` (flip, keyboard, swipe, audio, review status, shuffle, reset)
  - `quizEngine.js` (multiple-choice rendering, grading, inline feedback, score & attempt persistence)
  - `listRenderer.js` (grouped, searchable, paginated list rendering)
- `src/sections/`: Section controllers (`home.js`, `vocabulary.js`, `terminology.js`, `rules.js`, `sarf.js`, `feedback.js`).
- `src/utils/`: Focused helpers (`dom.js`, `text.js`, `speech.js`).

## Content files

- `data/manifest.js`: Lightweight summary counts loaded on startup for the Home view.
- `data/vocabulary.js`: Vocabulary cards and Arabic category names.
- `data/terminology.js`: Grammar and morphology term cards.
- `data/rules/index.js`: Grammar subjects and lesson catalog metadata.
- `data/rules/lessons/*.js`: Individual lazy-loaded grammar lesson modules.
- `data/rules/lessons/nominal-sentence-mastery.js`: The FSTU Nahw Unit 2 Section 1 course data in one file: 72 flashcards, 30 quiz exercises (including free-response Tarkīb), 13 worked examples, and the 14-form pronoun table (pp. 33–44, with relevant particle terms from p. 27).
- `data/rules/lessons/unit-3-phrases-mastery.js`: Selected FSTU Nahw Unit 3 material in one file: Introduction, Parts 1–5, and Part 8 only (pp. 64–75, 83–88), with 85 flashcards, 18 quiz questions, worked Tarkīb examples, reference tables, and lesson terminology collected into Terminology. Parts 6 and 7 are omitted.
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

## Feedback form setup

The Feedback & Requests page uses Formspree's hosted form endpoint and does not need a backend. Create a form in Formspree, set the notification recipient to the website administrator's address in the Formspree dashboard, then replace `FORMSPREE_ENDPOINT` in `src/config/feedback.js` with the public endpoint (`https://formspree.io/f/<form-id>`). The recipient email must not be placed in this public repository. The provided placeholder deliberately prevents submissions and displays a not-connected message until a real endpoint is configured; no success is simulated. Formspree uses the visitor's optional `email` field as the notification reply-to address. A `_gotcha` honeypot and Formspree's built-in spam filtering are enabled. The free plan currently allows 50 submissions per month; Formspree stores submissions in its dashboard and sends notification emails. See [Formspree pricing](https://formspree.io/plans/), [reply-to field setup](https://help.formspree.io/articles/building-your-form/email-reply-to-address), and [honeypot documentation](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/).
