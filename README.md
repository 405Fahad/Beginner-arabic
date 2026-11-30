# Arabic Study Center

A lightweight, static client-side Arabic study site compatible with GitHub Pages. It provides Home, Vocabulary, Terminology, Grammar Rules, and a Sarf Verb Conjugation Table Generator with local browser persistence and JSON backup/restore.

## Architecture overview

- `index.html` & `styles.css`: Static shell, navigation, section panels, and responsive styles.
- `src/main.js` & `src/router.js`: ES-module bootstrap and hash routing (`#home`, `#vocabulary`, `#terminology`, `#rules`, `#rules/<id>`, `#sarf`).
- `src/data/contentRegistry.js`: Lazy-loads section modules and `sarf-engine-data.js` on demand, caches loaded modules, and normalizes stable item IDs.
- `src/storage/progressStore.js` & `src/storage/backup.js`: Centralized versioned `localStorage` persistence (`arabic-study-center:progress:v2` with automatic migration from legacy `arabic-grammar-mastered-v1`), study statistics/streaks, and validated JSON export/import (merge or replace).
- `src/components/`: Reusable study systems:
  - `flashcardSession.js` (flip, keyboard, swipe, audio, review status, shuffle, reset)
  - `quizEngine.js` (multiple-choice rendering, grading, inline feedback, score & attempt persistence)
  - `listRenderer.js` (grouped, searchable, paginated list rendering)
- `src/sections/`: Section controllers (`home.js`, `vocabulary.js`, `terminology.js`, `rules.js`, `sarf.js`).
- `src/utils/`: Focused helpers (`dom.js`, `text.js`, `speech.js`).

## Content files

- `data/manifest.js`: Lightweight summary counts loaded on startup for the Home view.
- `data/vocabulary.js`: Vocabulary cards and Arabic category names.
- `data/terminology.js`: Grammar and morphology term cards.
- `data/rules/index.js`: Grammar subjects and lesson catalog metadata.
- `data/rules/lessons/*.js`: Individual lazy-loaded grammar lesson modules.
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
3. Update `rules.lessonCount` in `data/manifest.js`.

## Sarf tables

The generator uses the local `sarf-main` source and its `@arabiyya/sarf` 6.1.0 chapter data. After updating `sarf-main`, regenerate `sarf-engine-data.js` with Node.js 23 or newer:

```sh
node sarf-main/build-browser-data.mjs
```

## Local development

Because the site uses native ES modules (`<script type="module">`), serve the folder over HTTP locally (for example with VS Code Live Server or `python3 -m http.server 8000`) rather than opening `index.html` directly via `file://`.
