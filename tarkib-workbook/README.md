# Interactive Tarkīb Workbook

This static study tool contains the complete 70-page 2026 FSTU Nahw Tarkīb Workbook and is linked from **Explore → Interactive Tarkīb**. It is GitHub Pages compatible and loads independently from the main study app.

## Coverage

The navigator contains all **157 learning items** in printed order:

- Questions 1–121.
- The unnumbered Unit 6 opening exercise.
- Appendix selections 1–35.

Every item opens an Arabic passage, a proposed English translation, an analysis view, and a Practice mode with selectable Arabic tokens. Students can group adjacent tokens and assign terminology from the workbook role picker. Every entry links to its original PDF page.

## Content status

The source workbook provides blank Translation and Tarkīb grids rather than an answer key. The English translations, added vowelization, and model grammatical analyses are therefore proposed teaching material, clearly marked **teacher review**. They must not be treated as a verified answer key. The printed PDF remains available next to each item so students and instructors can compare the original layout and wording.

Appendix selections 11–35 are now included in the interactive reader. Their source text is transcribed from the corresponding printed selections, but still needs a line-by-line page-image and instructor check. Arabic words are selectable in their printed written order; attached prefixes remain with the word as printed, so instructors can group the full word or use the morpheme terminology when they teach its internal analysis.

## Progress and preview

The app saves only the current item, bookmarks, and explicitly marked practice items under `arabic-study-center:tarkib-workbook:review-v1`. It does not read or modify the main site's progress keys, and simply opening an item never marks it complete.

Run the repository's HTTP server and visit `/tarkib-workbook/`. To rebuild the numbered source index from the preserved extraction, run:

```sh
python3 scripts/build_tarkib_review_catalog.py
```

See [audit.md](./audit.md) for source mapping, checked pages, and remaining linguistic verification.
