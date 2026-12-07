# Reading Practice — current workbook source audit

**Source:** *First Steps to Understanding — Nahw Workbook*, first edition, 2026, compiler Mawlana Hashim Mohamed, Al-Qalam Institute. PDF: `/Users/syedali/Downloads/FSTU Nahw Workbook.pdf` (43 PDF pages). Metadata title reads “FSTU Arabic Abrdiged.”

The PDF itself states that all rights are reserved and reproduction requires prior written permission. The reader embeds the supplied PDF itself. Extracted text stays in review-only files until its layout and wording have been checked against page images and permission to reproduce it separately is confirmed.

## Printed progression mapped

- Unit 2, Section 1: Part 1 Sentences (Exercises 1–2), Part 2 Prefixes (3–6), Supplement: Pronouns (7–13), Hadith (14), vocabulary lists (PDF pp. 6–7).
- Unit 2, Section 2: Parts 2–10, Subject through Exemption (Exercises 15–44), followed by vocabulary lists (PDF pp. 14–15).
- Unit 3: Part 1 Prepositional Phrase (45–48); Part 2 Possessive Phrases (49–52); Part 3 Conjunction Phrases (53–56); Part 4 Descriptive Phrases (57–60); Part 5 Appositive Phrases (61–64); Part 6 Demonstrative Phrases (65–66); the printed book repeats “Part 6: Emphatic Phrases” (67); Part 7 Numeric Phrases (68–70).
- Unit 4, Section 1: Directly Nested Sentences; Parts 1–6 classify a Jumla Sughra as Khabar, Maf’ul Bihi, Hal, Na’t, Ma’tuf, and Mudaf Ilayhi (Exercises 71–86); Supplement Part 1 Al-Zarf Al-Mustaqarr (87–88); Part 2 Verbal Phrase (89).
- Unit 4, Section 2: Indirectly Nested Sentences, Part 1 Al-Asma Al-Mawsula and Part 2 Al-Huruf Al-Mawsula (Exercises 90–91; introductory examples also appear before Exercise 90).
- Unit 5: unnumbered reading passage (PDF p. 32).
- Unit 6: seven printed sentence-type parts on PDF pp. 33–37; no exercise numbers are printed for these passages.
- Unit 7: unnumbered reading passages on PDF pp. 38–39, followed by Miscellaneous Exercises 92–96 on PDF pp. 40–43 (Practice, Quran, and Hadith items).

The application map uses IDs prefixed `nahw-workbook-2026-` so progress from the earlier, incorrect 70-page workbook map is not accidentally associated with different material. Existing progress records are retained in localStorage. The old source map and proposal have been archived in this folder.

## Current state

The Reading Practice route is visible and embeds `assets/FSTU-Nahw-Workbook-2026.pdf`. Selecting a TOC item navigates the embedded viewer to its PDF page. `data/readingWorkbook.js` maps the correct source sequence, page references, headings, exercise labels, and unnumbered sections. Separate translations and added-harakat reveals are not implemented; the embedded original retains its printed marks and formatting. The geometry reconstruction in `review/FSTU_Nahw_Workbook.geometry-draft.txt` remains a draft: glyph characters and their order are preserved, while word boundaries and multi-column order need visual review. The old source map remains archived and is not loaded.
