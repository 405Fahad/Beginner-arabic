# Curriculum coverage audit

> **Superseded for the newly supplied 611-page source.** This document describes the previously used FSTU Nahw pagination. Do not use its old page references as citations for *First Steps to Understanding Arabic* (First Edition, Third Print, September 2024). See `TEXTBOOK_COVERAGE.md`, `CURRICULUM_MAP.md`, and `CURRICULUM_OVERLAP_REPORT.md` for the current audit. The new map is still preliminary and has not been approved or implemented.

**Status:** Repository-level inventory, not a line-by-line certification of every linguistic claim. No new grammar content or major curriculum structure has been added in this audit. Proposed next units below are for approval before implementation.

## Current coverage

| Textbook scope | Current website coverage | Status |
| --- | --- | --- |
| UNIT 1: Introduction: Words; Parts 1–3; Supplement (pp. 8–28) | Vocabulary and Terminology include 287 vocabulary records in 14 categories and 74 displayed terminology records across 14 groups. Sarf units are represented in the vocabulary/terms. There is no full UNIT 1 Rules course. | Partial; entries need source-by-source audit. |
| UNIT 2 Section 1: Sentences (pp. 33–44) | Jumla Ismiyyah: Part 1, Part 2, and Pronouns supplement. 72 flashcards, 30 quiz questions, 13 examples, and a 14-form pronoun table. | Structured course present; detailed linguistic review remains. |
| UNIT 2 Section 2: Sentences (pp. 45–61) | Jumla Fi‘liyya: Introduction, Parts 1–9, and Pronouns supplement. 90 flashcards, 27 quiz questions, and 13 examples. | Structured course present; detailed linguistic review remains. |
| UNIT 3: Phrases (pp. 63–89) | Introduction and Parts 1–5. 65 flashcards, 15 quiz questions, and 6 examples. Parts 6–8 are not currently in this course. | Partially covered. Existing scope is preserved pending approval for any expansion. |
| UNIT 4 Section 1: جُمْلَةٌ صُغْرَى (pp. 91–112) | No Rules course registered. | Missing as a structured course. |
| UNIT 4 Section 2: Relative clauses (pp. 115–122) | No Rules course registered. | Missing as a structured course. |
| UNIT 5: Questions (pp. 123–129) | No Rules course registered. | Missing as a structured course. |
| UNIT 6: Sentence types (pp. 131–147) | No Rules course registered. | Missing as a structured course. |

The separate Non-rational plural agreement course has 20 flashcards, 4 quiz questions, and 3 examples. Related content also appears in the descriptive-phrase lesson. Ism Isharah is covered inside Phrases Part 2 (12 flashcards, 3 quizzes, and a forms table); Idafah is covered inside Part 5; Mawsoof/Na‘t and DING are covered inside Part 1. Broken plural has a terminology entry. Kana and Inna are in the Jumla Ismiyyah lesson.

## Proposed curriculum map for approval

Use the textbook's own section order and titles as the navigation structure. Keep the approved Jumla Ismiyyah, Jumla Fi‘liyya, and Phrases structures in place. For topics not yet structured as Rules courses, the proposed map is:

- **UNIT 1 — Words**
  - Introduction: Words
  - Part 1: Nouns
  - Part 2: Verbs
  - Part 3: Particles
  - Supplement
- **UNIT 4 Section 1 — جُمْلَةٌ صُغْرَى**
  - Introduction
  - Parts 1–6, using the headings in the contents page
  - Supplement and Summary
- **UNIT 4 Section 2**
  - Part 1: The أَسْمَاءُ مَوْصُولَة and their صِلَة
  - Part 2: The حُرُوفُ مَوْصُولَة and their صِلَة
  - Summary
- **UNIT 5 — Questions**
  - Introduction
  - Part 1: Polar Questions
  - Part 2: Non-Polar Questions
- **UNIT 6 — Independent Sentences**
  - Introduction
  - Parts 1–7, using the textbook headings
  - Summary

The phrase scope decision remains as currently approved. The textbook also has Parts 6–8; any addition of those parts needs a clear scope decision before implementation. This proposal does not split individual rules into navigation levels.

## Sarf generator audit

The committed generator source and serialized browser data expose five verb-type groups: صحيح, أجوف, ناقص, مثال, and مضاعف. The serialized data contains 15 chapter slots per type, with 60 currently usable patterns across those groups. Mahmuz and Lafif are not in the local upstream source or generated dataset, so the UI cannot generate those classes. No Sarf conjugation algorithms were changed in this sprint.

The FSTU Sarf PDF is present in the supplied textbook folder, but no compatible PDF text extraction utility was available in this environment. Consequently, conjugation outputs have **not** been certified against its tables. The local `sarf-main` package also contains no visible LICENSE file or package license field; verify upstream licensing before redistribution.

## Architecture and data integrity

- Static app with native ES modules, hash routing, lazy-loaded study data, and no backend/database.
- Progress remains in `arabic-study-center:progress:v2`; legacy `arabic-grammar-mastered-v1` migration remains in place.
- Google Analytics is consent-gated and excludes localhost/file URLs. Page views and learning events only send after consent.
- Feedback is embedded from Google Forms. The site cannot inspect the cross-origin form's answers or confirm delivery itself.
- GitHub Pages compatibility is provided through static files and relative URLs; this audit did not alter deployment settings.

## Study progress and feature audit

- Vocabulary and terminology cards store mastered/review IDs; Rules store completion, per-lesson mastered/review IDs, and quiz best/last score, attempt count, and timestamp.
- The store tracks study days, review/quiz totals, last study time, and up to 50 recent activity entries. A study streak can be calculated from stored study days.
- Legacy v1 progress migrates to schema v2. JSON export/import validates app/schema and supports merge or replace. No sync across browsers/devices is implemented.
- There is no date-based spaced-repetition scheduler or bookmark collection in the progress schema. Review IDs provide a manual review list, not an interval scheduler.
- The test suite currently checks static data and storage schema markers. Store migration, export/import merge behavior, quiz scoring, card interaction, search, accessibility, and responsive behavior need runtime/browser tests.

## Other feature limitations

- Feedback is an embedded Google Form. A static cross-origin embed cannot confirm that an administrator received an individual submission; confirmation happens in Google's form flow.
- No browser runtime or automation is available in this environment, so route navigation, keyboard interaction, mobile layouts, GA4 network behavior, and page performance were not measured.

## Items requiring teacher verification

- Confirm exact Arabic spellings, harakat, and English renderings throughout every existing lesson and terminology card against the printed source.
- Confirm classifications and exception wording in DING, non-rational plural agreement, nominal sentence prefixes, and the nine verbal sentence slots.
- Verify all Sarf tables against the FSTU Sarf book once its text can be inspected page by page.
- Confirm which omitted UNIT 3 phrase parts should be in scope before adding them.

## Recommended next development order

1. Approve or revise the proposed UNIT 1 and UNIT 4–6 map.
2. Finish source-level review of the four existing Rules lessons and correct only verified discrepancies.
3. Confirm scope/licensing for omitted phrase parts and the upstream Sarf package.
4. Expand approved lessons with distinct identification, translation, Tarkīb, and application practice.
5. Add browser-level regression coverage when a supported JavaScript runtime is available.
