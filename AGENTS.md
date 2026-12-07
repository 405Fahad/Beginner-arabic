# Repository guide for coding agents

## Project overview

Arabic Study Center is a static browser application hosted from this repository. It uses native JavaScript modules, hash-based navigation, browser storage, and GitHub Pages-compatible relative paths. There is no root `package.json`, build pipeline, server, or database.

## Architecture

- `index.html` and `styles.css`: accessible page shell, navigation, and shared responsive styling.
- `src/main.js` and `src/router.js`: bootstrap and supported hash routes.
- `src/sections/`: view controllers for Home, Vocabulary, Terminology, Rules, Reading Practice, Sarf Tables, Resources, and Feedback.
- `src/data/contentRegistry.js`: lazy loads catalog and lesson modules and caches loaded data.
- `src/components/`: reusable flashcard, quiz, list, and select controls.
- `src/storage/progressStore.js` and `src/storage/backup.js`: versioned progress persistence, migration, and export/import.
- `data/`: vocabulary, terminology, manifest, Rules catalog, and lesson content.
- `sarf-engine-data.js`: generated browser data from the local `sarf-main/` source.
- `src/utils/analytics.js`: GA4 integration. Tracking requires visitor consent and excludes localhost and `file:` URLs.

## Curriculum and content rules

- Use the supplied FSTU textbooks as the source of truth. Cite printed page numbers in lesson `sourceReferences` and in explanations where practical.
- Keep Arabic spellings, classifications, translations, and part numbering faithful to the source. Flag unclear readings for teacher review; do not infer missing rules.
- Preserve stable IDs for cards, examples, mistakes, and quiz questions. Existing browser progress is keyed by these IDs.
- Add lesson catalog metadata in `data/rules/index.js` and the lesson implementation under `data/rules/lessons/`.
- Curriculum trees are built from taxonomy `curriculumNodes`; all groups are collapsed by default. Scoped content uses `curriculumPartId` and must map every scoped quiz item to a valid node.
- Keep proposed curriculum changes and proposed content out of production until the user approves them. Previously approved structures may be maintained and repaired.
- If changing the progress schema or storage key, migrate the previous key and preserve existing user progress; Reading Practice adds v3 while retaining v2 as a migration source.
- The FSTU Nahw text in the original workspace is outside this repository and may not exist in other environments. Do not delete or copy textbook files into the repository.

## Sarf generator

- The application loads the generated `sarf-engine-data.js` only when Sarf Tables is opened.
- Treat `sarf-main/` as the source and `sarf-engine-data.js` as generated output; do not hand-edit generated data.
- Rebuild with `node sarf-main/build-browser-data.mjs` only when a compatible Node runtime is available. The local source contains five verb-type groups; do not claim unsupported classes are implemented.
- Verify linguistic behavior against a readable textbook source before changing root replacement or conjugation rules. Preserve upstream attribution and check applicable licensing before redistribution.

## Validation and local development

- The dependency-free static data checks run with `python3 -m unittest discover -s tests -v`.
- The repository has no JavaScript test runner or root build script. If a supported JS runtime becomes available, add browser and interaction tests rather than treating static checks as full UI verification.
- Serve the root over HTTP for manual use; native ES modules do not work from `file:` URLs. The README documents a Python HTTP server command.
- Keep external links and embeds HTTPS. Feedback uses a third-party Google Form; do not claim delivery success can be observed by the static site.

## Privacy and publishing

- Never add credentials or personal data to source or analytics events. The GA4 measurement ID is a public property identifier.
- Do not push, deploy, or publish during the current improvement sprint. Follow the user's explicit instruction for this task even if later work would normally be published.
- Do not clear localStorage or test by overwriting a user's browser progress.


## Reading Practice

- Reading Practice is a supported route and embeds `assets/FSTU-Nahw-Workbook-2026.pdf`. The collapsed contents tree maps source exercises to PDF page anchors. Preserve this integration when editing the reader.
- The current mapped source is the 43-page 2026 *First Steps to Understanding — Nahw Workbook*. `review/readingWorkbook_previous_source.js` and similarly named archived proposal/ledger files refer to the previously supplied, incorrect workbook.
- The PDF states that reproduction requires prior written permission. Do not transcribe extracted raw text into separate public modules without page-image verification. Do not publish or deploy unless the user explicitly asks.
- `data/readingWorkbook.js` contains only the source sequence, stable IDs, and printed page references until passages are individually transcribed and checked. Keep unverified text, harakat, and translations in review-only files; do not load them into production modules.
- Preserve original question order and labels from the supplied workbook. Do not create flashcards or invented difficulty groupings.
- Keep the TOC collapsed on first entry, but preserve open groups while the reader rerenders. Opening an item should open its parent path.
- `readingPractice` progress lives in schema v3; maintain the existing v2 data and merge/export behavior. Opening or revealing content must never set a study status.
