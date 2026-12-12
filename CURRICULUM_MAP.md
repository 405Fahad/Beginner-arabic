# Proposed FSTU Arabic Curriculum Map

**Status: preliminary source-mapped draft — not ready for implementation approval.**

This map uses the supplied 611-page *First Steps to Understanding Arabic* (First Edition, Third Print, September 2024) and follows the book's printed units and numbering. All 611 page images have been visually inspected. Body content has been source-mapped for Units 1–6 (pp. 15–600); pp. 2 and 11–13 are publication/foreword matter, p. 14 is blank, pp. 601–610 contain the Unit 6 summary and appendix, and p. 611 is the publisher's other-publications page. The map is still preliminary: existing cards, examples, quizzes, terminology, and vocabulary have not yet been matched item by item across the entire curriculum. No lessons, rules, or cards have been added or reorganized for this draft.

## Existing website curriculum inventory

This is the baseline to preserve while the source-to-site comparison is completed. Counts are from the repository's Rules catalog metadata and current vocabulary manifest; they describe existing records, not textbook equivalence.

| Existing stable content | Current scope and records | Initial source relationship |
| --- | --- | --- |
| `nominal-sentence-mastery` | Jumla Ismiyyah: Part 1, Part 2, Pronouns supplement; 72 flashcards, 30 quiz items, 13 examples. | Maps broadly to the new edition's Unit 2 Section 1, but page references and each rule/example still need item-level confirmation. |
| `verbal-sentence-slots` | Jumla Fi‘liyya: Introduction, Parts 1–9, Pronouns supplement; 90 flashcards, 27 quiz items, 13 examples. | Maps broadly to Unit 2 Section 2 Part 1 and pronoun applications; the new edition also has a Part 2 — Additional Rules that is not a current node. |
| `unit-3-phrases-mastery` | Phrases Introduction and Parts 1–5; 65 flashcards, 15 quiz items, 6 examples. | Maps to Unit 3 Section 1 Parts 1–5. Number Phrases (Part 6), Nested Phrases supplement, and the new Section 2 Prepositional Phrase remain separate scope decisions; preserve current IDs. |
| `non-rational-plural-agreement` | Dedicated agreement lesson; 20 flashcards, 4 quiz items, 3 examples. | Cross-cuts Descriptive and Demonstrative Phrases and Unit 1 noun gender/number. Compare its human broken-plural cases with the source before deciding its authoritative location. |
| Vocabulary | 287 cards in 14 categories. | Mixes ordinary vocabulary with demonstratives, conjunctions, particles, and Sarf forms; classify each record before importing source vocabulary. |
| Terminology | 25 base records plus 56 lesson-linked terms; registry output has 74 records after seven lesson records match existing normalized Arabic keys. | There are 73 distinct normalized Arabic keys among the 74 records: two base `اِسْمُ الْإِشَارَة` records normalize to one key, and the registry does not merge base records with one another. Review definitions, spellings, categories, and saved-ID migration before changing displayed cards. |
| Sarf generator and pattern data | Separate morphology tool and datasets. | Unit 5's five verbal-phrase types include derived forms but do not replace the generator's own conjugation dataset. Treat only actual overlap as a cross-reference. |
| Reading practice / workbook, resources, games, and feedback | Separate platform features and content sources. | Include in the site inventory for preservation, but do not assume they are sourced from this Nahw textbook. |

The four Rules lessons contain 247 catalogued flashcards, 76 quiz items, and 35 examples in total. This inventory preserves their stable IDs. A future approved map should reference existing records by ID and add no parallel teaching copy when an existing concept can be extended or linked.

## Proposed disposition of current lessons

These are curriculum recommendations for review, not implementation instructions. “Unit” numbers below are source citations to the book; the site should continue to present established names such as **Phrases**, **Jumla Ismiyyah**, and **Jumla Fi‘liyya** without adding a Unit number to the visible lesson title.

| Current area | Proposed disposition | Guard against duplication |
| --- | --- | --- |
| Jumla Ismiyyah (`nominal-sentence-mastery`) | Keep the existing lesson and stable IDs as the anchor for Unit 2 Section 1. Compare and selectively expand Part 1 and Part 2 with the new edition's added conditions, examples, and exercises. | Do not duplicate `مُبْتَدَأ` / `خَبَر`, `كَانَ` / `لَيْسَ`, `إِنَّ`, or pronoun rules. Keep distinct particle effects, placements, and conditions together. |
| Jumla Fi‘liyya (`verbal-sentence-slots`) | Keep Parts 1–9 and current IDs as the anchor for Unit 2 Section 2 Part 1. Add a proposed Part 2 — Additional Rules under the same lesson, after comparing its current data; link Unit 1 verb/particle foundations. | Preserve existing slot explanations. Do not recopy conjugation tables from Sarf or restate the nine slot definitions in the new additional-rules material. |
| Phrases (`unit-3-phrases-mastery`) | Keep visible title, Parts 1–5, and all card IDs. Compare each part against the expanded 2024 source and add only missing conditions or contextual applications after approval. | Keep Number Phrases (Section 1 Part 6) and the separate Prepositional Phrase section outside the active Phrases course under the prior scope decision. The source's Unit/Section/Part labels are citations, not proposed UI labels. |
| Non-rational plural agreement (`non-rational-plural-agreement`) | Retain the separate lesson and IDs during comparison. Proposed shared home for the general agreement rule; link contextual applications from Descriptive and Demonstrative Phrases and add the source's human broken-plural distinction only if verified against current records. | Avoid creating another full explanation inside Phrases. Do not collapse human and non-human plural behavior into one unconditional rule. |
| Unit 1 — Words | Propose a new foundational Rules area for word classes, noun characteristics, verb characteristics, particles, and the listed مشتقات, using existing terms and Sarf references where applicable. | Keep conjugation output in the Sarf tool; distinguish word-class foundations from later sentence-role applications. |
| Personal pronouns | Propose one cross-referenced source for shared form tables, while preserving existing nominal/verbal role-specific application cards. | Do not merge مرفوع / منصوب / مجرور roles, hidden/attached forms, or constructions just because they share a pronoun paradigm. |
| Interrogatives and emphasis | Propose new lessons for Unit 4 Section 2, with links to existing nominal-sentence emphasis, particles, pronouns, and quantifier/idāfa material. | Separate question use from conditional use of the same forms; preserve interrogative vs rhetorical كَمْ and the source's named emphasis types. |
| Nested sentences and relative constructions | Propose new linked lessons for Unit 5, using current sentence-slot and phrase lessons as prerequisites. | A full sentence filling a slot is not a phrase filling a slot. Preserve عائد conditions and each clause role's source numbering. |
| Joining sentences | Propose a new Unit 6 course using the six source parts, linked to existing conjunction, particle, imperative, and prohibition concepts. | Keep word/phrase coordination separate from sentence-level connection; same Arabic particle does not imply the same grammatical function. |
| Vocabulary, terminology, and Sarf | Keep existing data and stable IDs; classify against the source before any additions. | Resolve terminology-count and Arabic-normalization issues before claiming complete deduplication. Do not treat the Nahw source's derived-form supplement as a replacement for the Sarf generator dataset. |

## Unit 1 — Words (printed pp. 15–60)

- Introduction — Words (p. 16; image-checked): `كَلِمَة`, and the book's three word categories: اِسْم, فِعْل, حَرْف.
- Part 1 — Nouns (pp. 17–31; pp. 17–30 image-checked)
  - Characteristic 1 — Definite and Indefinite (pp. 17–20): proper names and `الـ`; moon/sun-letter pronunciation; the book's stated translation exceptions; نَكِرَة with تَنْوِين and singular/plural English rendering.
  - Characteristic 2 — Gender (pp. 21–22): natural gender, grammatical sign, and Arab usage; masculine is the remaining category. Keep the three feminine-noun classes together.
  - Characteristic 3 — Number (pp. 23–26): مُفْرَد, مُثَنَّى formation, جَمْع سَالِم (masculine/feminine), and جَمْع مُكَسَّر. Include the book's stated translation note and plural forms in the same sequence.
  - Characteristic 4 — I‘rāb (pp. 27–31): مَرْفُوع, مَنْصُوب, مَجْرُور; مُعْرَب and مَبْنِي; noun-ending table across singular, broken plural, dual, sound masculine/feminine plurals, and غير منصرف.
  - Candidate focused lesson — غير منصرف (pp. 27–30): its lack of تَنْوِين and stated genitive ending; the book groups qualifying names, broken plurals, and adjective patterns and gives an exception list for prophets' names. Treat as a focused application of i‘rāb, not a separate noun-characteristic branch.
- Part 2 — Verbs (pp. 32–45; pp. 32–45 image-checked)
  - Five characteristics (p. 32): Tense, I‘rāb, Affirmative and Negative, Gender, and Voice (`VoTING`).
  - Characteristic 1 — Tense (pp. 33–34): الْمَاضِي; الْمُضَارِع (habitual, continuous, or future by context); الْأَمْر.
  - Characteristic 2 — I‘rāb (pp. 35–36): الْمَاضِي is مَبْنِي; الْمُضَارِع is مُعْرَب across the three states; فِعْل الْأَمْر occurs in the مَجْزُوم state in this book's table. Includes the stated weak-letter ending changes.
  - Characteristic 3 — Affirmative and Negative (pp. 37–39): classify with مُثْبَت / مَنْفِي; negative particles differ by tense and govern the الْمُضَارِع endings (`لَمْ`, `مَا`, `لَا`, `لَنْ`) as tabulated.
  - Characteristic 4 — Gender (p. 40): masculine/feminine past and المضارع forms and the feminine-marking changes shown.
  - Characteristic 5 — Voice (pp. 41–44): فِعْل مَعْلُوم / فِعْل مَجْهُول; separate past and المضارع passive patterns, then translate tense through the English auxiliary.
  - Summary (p. 45).
- Part 3 — Particles (pp. 46–47)
  - Characteristic 1 — I‘rāb: particles are مَبْنِي and remain unchanged.
  - Characteristic 2 — Governance: عَامِل versus غَيْر عَامِل, defined by whether the following word's i‘rāb changes. The Unit 1 example links this distinction to the negative-particle material in Part 2.
- Supplement — Derived forms and related nouns (pp. 48–55)
  - مَصْدَر: English infinitive, gerund, and verbal-noun translations; distinguish this noun from the listed مَاضِي / مُضَارِع verb forms (p. 48).
  - الْمُشْتَقَّات: اِسْم الْفَاعِل and اِسْم الْمَفْعُول formation for triliteral and longer verbs (pp. 49–50).
  - الصِّفَة الْمُشَبَّهَة بِاسْم الْفَاعِل: listed patterns, longer/intensive quality meaning, and the book's adjective-versus-noun distinction for plural formation (pp. 51–53).
  - اِسْم التَّفْضِيل: comparative and superlative meaning, the listed pattern, and feminine form (p. 54).
  - Summary and mixed examples (p. 55). Keep this supplementary family linked to Sarf resources and phrase uses; do not duplicate generated tables.
- Summary, key terms, and vocabulary (pp. 56–59; p. 60 is blank; all page images in the range checked).

**Current relationship:** all 46 printed pages of Unit 1 (pp. 15–60) have now been visually checked, but the exercises have not yet been individually transcribed or compared against every existing curriculum item. The site has no complete Unit 1 Nahw/Sarf Rules course. The Sarf generator covers five local verb classes, but it is not a substitute for this source's full verb characteristics or derived-noun material.

## Unit 2 — Sentences

### Section 1 — Sentences (printed pp. 61–82)

- Introduction — Sentences (p. 62): a `جُمْلَة` and the two sentence types named as `الْجُمْلَةُ الاسْمِيَّة` and `الْجُمْلَةُ الْفِعْلِيَّة`.
- Part 1 — `الْجُمْلَةُ الاسْمِيَّة` (pp. 63–65)
  - `مُبْتَدَأ` (subject) and `خَبَر` (the information about it); order, case, definiteness, and agreement in i‘rāb, number, and gender (p. 63).
  - Sentence translation and the textbook's tarkīb layout; exercises 1–3 include translation, vocabulary, and changing a bracketed word into a matching خَبَر (pp. 63–65).
- Part 2 — Additional Rules of `الْجُمْلَةُ الاسْمِيَّة` (pp. 66–80)
  - Candidate lesson — `فِعْل نَاقِص`: `كَانَ`, `يَكُونُ`, `لَيْسَ`, and the stated negation patterns with `مَا`; the `اسْم` remains مَرْفُوع and the `خَبَر` becomes مَنْصُوب. Include the feminine forms and their joining/pronunciation note (pp. 66–73; exercises 1–11, pp. 67–72).
  - Candidate lesson — `حَرْف مُشَبَّه بِالْفِعْل` and emphasis: `إِنَّ` changes `اسْم` to مَنْصُوب while `خَبَر` remains مَرْفُوع; `لَامُ الِابْتِدَاءِ` and `اللَّامُ الْمُزَحْلَقَة` are described as emphasis and غَيْر عَامِل. Preserve their different placement and the spelling note (pp. 74–77; exercises 12–17, pp. 74–77).
  - Candidate lesson — `خَبَر` as noun, adjective, or participle: an adjective agrees with the `مُبْتَدَأ` in number and gender, while a noun need not; `اِسْم الْفَاعِل` and `اِسْم الْمَفْعُول` can function as participles with the book's stated present-continuous / near-future translations and active/passive meanings (pp. 78–80; exercises 18–19).
- Summary (p. 81); printed p. 82 is blank.

**Current relationship:** `nominal-sentence-mastery` is the existing anchor (72 flashcards, 30 quizzes, 13 examples). Retain its stable IDs. All Unit 2 Section 1 page images pp. 61–82 have now been checked, but individual source exercises have not yet been mapped to the existing lesson's cards, quizzes, and examples. The current lesson cites an older pagination scheme (pp. 34–44); line-by-line equivalence to this edition is not yet established.

### Section 2 — Sentences (printed pp. 83–134)

- Introduction (p. 84)
- Part 1 — جُمْلَة فِعْلِيَّة (pp. 85–110)
  - Essential slots are verb and subject/deputy subject; the Introduction lists eight other non-essential slots (p. 84).
  - Subject (p. 85): فَاعِل is مَرْفُوع and follows the verb in Arabic, while English translation places the subject first. Includes tarkīb and negative-particle labeling. Feminine subject agreement follows on p. 86; stative/dynamic verb translations on p. 87.
  - Object (pp. 88–89): مَفْعُول بِهِ is مَنْصُوب and follows فَاعِل. The source gives translation handling for indefinite subjects/objects in negative sentences and notes أَحَد and شَيْء (p. 89).
  - Direct and Indirect Object (pp. 90–92): the first object is مَفْعُول بِهِ and the second مَفْعُول بِهِ ثَانٍ; both are مَنْصُوب and the second usually follows the first. Keep the noun/adjective agreement and English ordering notes together (pp. 90–91).
  - Deputy Subject (pp. 93–94): in passive constructions فَاعِل is removed and مَفْعُول بِهِ takes its place as نَائِب الْفَاعِل, مَرْفُوع; the verb agrees in gender. Preserve the book's passive tarkīb labeling and translation table.
  - مَفْعُول بِهِ with a verb that has two objects (p. 95): in the passive the first object becomes نَائِب الْفَاعِل and the second remains مَنْصُوب.
  - Adverbs of Time and Place (pp. 96–97): مَفْعُول فِيهِ is مَنْصُوب and may precede or follow the sentence. Include the translation notes and the source's use of قَطّ with a negative past verb (p. 96).
  - Exercises 1–15 (pp. 86–97) provide translation, verb insertion, passive transformation, and time/place adverb selection; map each exercise without assuming its answers.
  - Multiple time/place adverbs in one sentence; includes a nominal sentence with `فِعْل نَاقِص` (p. 98).
  - Degree/emphasis using `مَفْعُول مُطْلَق` and its source/translation (pp. 99–100; Exercises 17–18).
  - Frequency uses of `مَفْعُول مُطْلَق`: a `مَصْدَر` on the pattern `فَعْلَة` that can form dual/plural, or a regular noun such as `مَرَّة` (p. 101; Exercise 19).
  - `مَفْعُول لَهُ` for reason, contrasted with `مَفْعُول مُطْلَق`: the former is a `مَصْدَر` of another verb, while the latter is from the main verb (pp. 102–103; Exercises 20–22).
  - State (`حَال`): condition at the time of the action, mansub and indefinite in the described construction; includes `مَعًا` when `مَعَ` is indefinite (pp. 104–105; Exercises 23–24).
  - Clarification (`تَمْيِيز`): includes nominal-sentence and `اِسْم التَّفْضِيل` applications and the source's translation note (pp. 106–107; Exercises 25–26).
  - Exclusion (`مُسْتَثْنَى`, `مُسْتَثْنَى مِنْهُ`) with `إِلَّا` (pp. 108–109; Exercises 27–29).
  - Summary of sentence slots and Part 1 (p. 110).
  - Exercises 1–16 (pp. 86–98) include translation, verb insertion, passive transformations, and time/place selection; map each prompt by skill without assuming its answer. Exercises 17–29 are associated with the Part 1 topics above (pp. 99–109).
- Part 2 — Additional Rules of جُمْلَة فِعْلِيَّة (pp. 111–124)
  - Future particles `س` and `سَوْف` (p. 111).
  - Verb emphasis with `قَدْ`, `لَامُ الِابْتِدَاءِ`, `نُون التَّأْكِيد`, and `لَنْ` (pp. 112–116).
  - Emphasising parts and order of a sentence (pp. 117–118).
  - `إِلَّا` for exclusion versus emphasis/restriction; delayed فَاعِل, verb placement, and the stated gender-agreement conditions (pp. 119–122).
  - `إِنْ النَّافِيَة` with `إِلَّا` and `إِنَّمَا` (`حَرْف حَصْر`) (pp. 123–124).
  - Part 2 exercises 1–13 use a separate restarted numbering sequence (pp. 111–124); preserve it separately from Part 1 Exercises 1–29.
- Summary (p. 125); revision exercises restart at Exercise 1 on p. 128 and continue through Exercise 6 on p. 129. Key terms are on p. 130, noun vocabulary on pp. 131–132, and verb vocabulary on pp. 133–134.

**Current relationship:** all Unit 2 Section 2 images pp. 83–134 have been checked. `verbal-sentence-slots` is the existing anchor for the Introduction and Part 1 slot sequence (90 flashcards, 27 quizzes, 13 examples). It has current Parts 1–9 and a pronouns supplement, based on older pagination, but no node for the new edition's Part 2 — Additional Rules. Preserve every existing ID. Source topics and exercise ranges are mapped here, but the current rules, cards, examples, quizzes, and answers have not yet been compared line-by-line with the new edition.

## Unit 3 — Phrases

### Section 1 — Phrases (printed pp. 135–240)

- Introduction — Phrases (pp. 136–136)
- Part 1 — Descriptive Phrases (pp. 137–146)
  - `مَنْعُوت` (described noun) precedes `نَعْت` (adjective) in Arabic; the adjective agrees with the noun in definiteness, i‘rāb, number, and gender (p. 137). The book labels each phrase word in tarkīb and lets a descriptive phrase fill sentence slots (p. 139).
  - Exercises and vocabulary (pp. 138–142): Exercises 1–8 test translation, selecting matched `مَنْعُوت` / `نَعْت`, sentence translation, and building descriptive phrases. Preserve the book's separate revision of non-human-plural and human broken-plural agreement.
  - Non-human plurals may be treated as singular feminine in the described agreement contexts; the source notes `نَعْت` can also occur in the plural (p. 141). Human broken plurals may be treated as singular feminine or singular masculine, affecting `خَبَر`, `نَعْت`, or `فِعْل` (p. 142). Keep the alternate treatment and its examples together.
  - An omitted `مَنْعُوت` may leave `نَعْت` to represent both in translation; the hidden noun need not be shown in tarkīb (p. 143; Exercise 9).
  - In `مَفْعُول مُطْلَق`, the `مَنْعُوت` can likewise be omitted and the descriptive word can represent it (p. 144). The book also gives `شَيْئًا` as a `مَفْعُول مُطْلَق` with an adverbial/intensifying translation (p. 144). Exercise 10 is on p. 144; the recap is p. 145; Exercises 11–12 and the distinction from `مُبْتَدَأ`–`خَبَر` are on p. 146.
  - `مُبْتَدَأ`–`خَبَر` agree in ING, while `مَنْعُوت`–`نَعْت` agree in DING. The source contrasts the two analyses and includes Exercises 11–12 (p. 146).
- Part 2 — Demonstrative Phrases (pp. 147–152)
  - `اِسْمُ الْإِشَارَة` and `مُشَار إِلَيْهِ`; twelve forms are grouped into near/far and masculine/feminine singular, dual, and plural (p. 147).
  - The demonstratives are definite by nature and generally `مَبْنِي`; dual forms are `مُعْرَب` and decline like dual nouns. The pronoun comes before the noun (p. 148).
  - In a demonstrative phrase, the `مُشَار إِلَيْهِ` has `الـ`; the two agree in DING, although the demonstrative's i‘rāb change is not visible when it is `مَبْنِي`. The source distinguishes this phrase from `مُبْتَدَأ`–`خَبَر`: a following noun without `الـ` is `خَبَر`, even when it is a proper name (pp. 148, 151).
  - Preserve the source's singular-feminine demonstrative options for non-human plurals and broken human plurals (p. 148). Exercises 1–6 cover translation, selecting near/far forms, and whole-sentence application (pp. 149–152); p. 152 summarizes the DING and `الـ` requirements. Keep the rules together as one lesson.
- Part 3 — Conjunction Phrases (contents label; section heading “Conjunctive Phrases,” pp. 153–173)
  - A conjunctive phrase joins two or more words. Terms: `حَرْف عَطْف`, `مَعْطُوف عَلَيْهِ`, and `مَعْطُوف`; the `مَعْطُوف` matches the i‘rāb of the `مَعْطُوف عَلَيْهِ` (p. 153).
  - Initial conjunction meanings include `وَ` (and), `فَ` (then, immediate), `ثُمَّ` (then, delayed), and `أَوْ` (or) (p. 153). `إِمَّا ... وَإِمَّا` expresses “either ... or”; the second `إِمَّا` can be replaced with `أَوْ` (p. 156).
  - In coordination, `لَا` makes the second coordinated item negative; `وَلَا` and `لَا ... وَلَا` are used for “nor” and “neither ... nor” constructions (pp. 157–159).
  - After a negative sentence, `بَلْ` and `لَكِنْ` can make the second coordinated item affirmative (“rather/instead”); the source notes an optional `وَ` with `لَكِنْ` and translation guidance (pp. 160–161).
  - The recap compares affirmative/negative behavior across the particles (p. 162). Exercises 1–13 (pp. 154–163) include translation, antonym completion, and distinguishing the conjunction functions.
  - A phrase may contain multiple `مَعْطُوف` items; `وَ` precedes each in Arabic, while English normally uses “and” once before the final item (p. 164). If `مَعْطُوف عَلَيْهِ` and `مَعْطُوف` are separated by other sentence material, tarkīb marks the split with ellipses (p. 165). In intertwined coordination, corresponding pairs use matching letter labels (أ/ب; p. 166). Exercises 14–16 accompany these structures.
  - Exercises 17–18 (pp. 167–169) distinguish a coordinated word from a second object, second predicate, and second adjective, then practice multiple predicates/adjectives without `حَرْف عَطْف`.
  - `مَفْعُول مَعَهُ` and its distinction from coordinated `مَعْطُوف` (p. 170): both can follow `و`, but `مَفْعُول مَعَهُ` is `مَنْصُوب` and expresses simultaneity with the subject; `مَعْطُوف` follows the preceding word's i‘rāb and may describe actions at the same or separate times. Exercise 19 practices the distinction.
  - Conjunction between sentences (p. 171): separate sentence parsing, sentence-initial `وَ`, and Exercise 20. Follow-on notes cover an unexpressed repeated subject, shared meaning of a time/object element, and causal `فَ` translated “so” (p. 172; Exercise 21). Part summary is p. 173.
- Part 4 — Appositive Phrases (pp. 174–175)
  - `مُبْدَل مِنْهُ` and `بَدَل`: the second noun clarifies the first and matches its i‘rāb; the phrase can fill a main sentence position and is usually separated by a comma in English (p. 174; Exercise 1).
  - The recap contrasts agreement in DING for descriptive/demonstrative phrases with agreement only in i‘rāb for conjunctive/appositive phrases. It supplies a phrase-identification chart and Exercise 2 (p. 175).
- Part 5 — Possessive Phrases (pp. 176–195)
  - Core `مُضَاف`–`مُضَاف إِلَيْهِ` structure: the owned noun precedes the owner; the first has no `الـ` or tanwīn, the second is `مَجْرُور`, and definiteness follows the owner. Translation uses English possessive `'s` or “of”; the phrase can fill any main sentence position and its i‘rāb depends on that position (pp. 176–180; Exercises 1–4).
  - Nested idāfa (pp. 181–182): an intermediate noun is both `مُضَاف إِلَيْهِ` to the preceding noun and `مُضَاف` to the next. The nūn of dual and sound masculine plural is dropped in idāfa. Exercises 5–9 practice nested phrases, then changing the owner to dual/plural.
  - `الأَسْمَاءُ الْخَمْسَة` as `مُضَاف` (p. 183): the source's five listed forms use `وَاو`, `أَلِف`, and `يَاء` for case, with the pronunciation-easing changes shown. `فَم` may appear with its regular final `م` or in the special form with the case marker replacing it; Exercise 10 practices these forms.
  - Possessive-looking constructions with adjective meanings (pp. 184–195): `ذُو` and its forms, `مِثْل`, `غَيْر`, and `سِوَى`. The pages distinguish adjective use after a noun, direct sentence-slot use, comparison as `مَفْعُول مُطْلَق`, and `غَيْر` / `سِوَى` as exclusion or emphasis constructions. Preserve each word's own conditions and translation; do not collapse them into the basic idāfa rule. Exercises 11–20 and the part summary are included.
- Part 6 — Number Phrases (pp. 196–220) **(excluded from the current curriculum)**
  - Source-only review: p. 196 defines Number Phrases, distinguishes cardinal and ordinal numbers, and lists the six cardinal-number groups. Pages 197–216 detail cardinal forms: 1–2 as `نَعْت` with optional omission for emphasis; 3–10 with plural `مَعْدُود` as `مُضَاف إِلَيْهِ` and chiasmic gender concord; 11–19 with singular `تَمْيِيز` and separate 11–12 / 13–19 conditions; tens with sound masculine plural i‘rāb; tens joined to units; and 100/1,000 idāfa. The recap and Exercises 1–22 occur through p. 216. Supplementary `بِضْع` / `بِضْعَة` expresses “few/odd” (3–9), alone or with a ten, following the source's 3–10 concord pattern (p. 216). Pages 217–220 cover ordinal forms and Exercises 23–26.
  - Ordinal numbers and their use as `نَعْت` (pp. 217–220; all pages checked). The source covers 1–10, 11–19, 21–99, irregular first/sixth forms, gender and definiteness conditions, and uses cardinal forms for tens/hundreds/thousands without a unit. Exercises 23–26 and the summary are included. These rules and all Part 6 material remain outside the current active curriculum.
- **Part numbering boundary:** the supplied edition's Unit 3 Section 1 contents lists Parts 1–6 and no Part 7. Prepositional Phrase is Unit 3 Section 2 (pp. 241–295), and it also remains outside this current scope. Do not relabel Section 2 as Part 7.
- Supplement — Nested Phrases (pp. 221–229)
  - p. 221 nests a descriptive phrase within a demonstrative phrase, then combines idāfa, demonstrative, and conjunction phrases in a sentence.
  - Idāfa with a descriptive phrase (pp. 223–224): the idāfa pair remains together; the adjective's position distinguishes whether it describes the مُضَاف or مُضَاف إِلَيْهِ, with ambiguity resolved by context. The source notes both may be definite even though the مُضَاف has no `الـ`, and that a مُضَاف can be indefinite under a نَعْت.
  - Idāfa with a demonstrative phrase (pp. 225–226): the مُشَار إِلَيْهِ can function as the مُضَاف or مُضَاف إِلَيْهِ; when it is a name, the demonstrative follows it and cannot be fronted without changing the sentence structure.
  - Idāfa with an appositive phrase in names (pp. 227–228): `ابن` spelling differs according to whether the preceding name is the father; the alif is silent in both cases. The supplement also covers tanwīn pronunciation/spelling before `ابن`, age expressions with `ابن` / `بنت`, and the nisba yā’ as a name's نَعْت. Exercises 1–5 occur across pp. 222–228.
  - p. 229 summarizes combinations among نَعْت, إِشَارَة, عَطْف, بَدَل, and إِضَافَة. This is an integration reference after the component lessons, pending a scope decision; it should not create duplicate rule definitions.
- Completion i‘rāb table (pp. 230–233): adds `الاِسْمُ الْمَنْقُوص` and `الاِسْمُ الْمَقْصُور` as categories 8–9, completing the table alongside the six declinable word types and `الأَسْمَاءُ الْخَمْسَة`; p. 232 provides the full table. Connect to the Unit 1 i‘rāb foundation rather than duplicating it.
- Summary, key terms, and vocabulary (pp. 234–240): p. 234 terminology; pp. 235–236 conjunctions, days/months, and numbers; pp. 237–239 noun vocabulary; p. 240 verb vocabulary. The Section 1 lists include terms from out-of-scope Part 6 and need item-level comparison with existing site data before reuse.

**Current relationship:** `unit-3-phrases-mastery` contains the Introduction and Parts 1–5 (65 flashcards, 15 quizzes, 6 examples). `non-rational-plural-agreement` separately covers a rule also used in descriptive phrase agreement. Preserve the original Part 1–5 card IDs. Part 6 remains excluded. The Supplement's phrase integration and completion i‘rāb table are mapped as cross-topic references, not extra lessons, pending scope approval. Unit 3 Section 2 remains excluded. Exercise, vocabulary, card, quiz, and example matching is still pending item-by-item.

### Section 2 — Prepositional Phrase (printed pp. 241–295; excluded from the current curriculum)

- Introduction (pp. 242–245)
  - شبه الجملة structure and the two source categories: ظَرْف (noun prepositions) and حَرْف جَارّ (particle prepositions).
  - Common ظَرْف meanings and usage notes, plus pronunciation and spelling changes when particles join to following words (image-checked).
- Part 1 — شبه الجملة in a sentence (pp. 246–271)
  - Nominal-sentence positions: predicate, fronted predicate with delayed indefinite subject, predicate of ناقص verbs / مشبَّه بالفعل particles, possession meanings, and لَا لِنَفْيِ الْجِنْس (pp. 246–252; image-checked in sequence).
  - Verbal-sentence overview names nine slots: مَفْعُول بِهِ, نَائِب الْفَاعِل, مَفْعُول فِيهِ, مَفْعُول مُطْلَق, مَفْعُول لَهُ, تَمْيِيز, مُسْتَثْنَى, مَفْعُول مَعَهُ, and آلَة (p. 253; image-checked).
  - Applications of those slots to جارّ ومجرور and مُضَاف–مُضَاف إِلَيْهِ forms: indirect objects / prepositional verbs; passive deputy subject; time, place, and direction; description; reason/purpose; clarification; exclusion; accompaniment; tool/material (pp. 254–271; image-checked in sequence). These are contextual uses of established sentence slots, so the proposed course should link to the verbal-sentence lesson and explain only what is new about شبه الجملة. Exercise and tarkīb sequences need a separate item-level comparison with site data.
- Part 2 — شبه الجملة as a phrase (pp. 272–281; image-checked)
  - A شبه الجملة may function as نَعْت, مُضَاف إِلَيْهِ, بَدَل, or مَعْطُوف عَلَيْهِ (p. 272; image-checked). Teach these as phrase-level applications, with links to the corresponding base phrase lessons.
  - The opening نَعْت rule distinguishes phrase descriptions of nouns from sentence-slot uses (p. 272); continue source review before finalizing the detailed grouping.
  - Exercise 1 and pp. 274–275 distinguish phrase-level نَعْت from sentence-level مفعول فيه and describe a شبه الجملة as بدل; the source notes a common compact بدل analysis.
  - Page 276 covers شبه الجملة as معطوف, with a note that the coordinated phrases need not use the same preposition or ظَرْف. Exercise 4 occupies p. 277.
  - Pages 278–279 explain مضاف إليه غير صريح: a جار–مجرور can make a مضاف definite without الـ when its مضاف إليه is definite; شيْء, قليل, and كثير can serve as the مضاف in indefinite constructions. Exercise 3 practices these patterns.
  - Pages 280–281 provide the phrase-role recap and Exercises 5–6.
- Supplement — حَرْف صِلَة and i‘rāb (pp. 282–288; image-checked)
  - ب and مِن used as حَرْف صِلَة to add emphasis without their ordinary translation and without occupying a main sentence slot; من precedes an indefinite noun in a negative sentence and may occur in verbal or nominal sentences (pp. 282–285).
  - Apparent إِعْرَاب لَفْظِي versus inferred إِعْرَاب مَحَلِّي, including how حَرْف صِلَة governs ظاهر case while the underlying sentence slot controls محل and agreement (pp. 286–287).
  - Exercise 5 asks learners to translate and write tarkīb (p. 288).
- Summary, key terms, and vocabulary (pp. 289–295; image-checked): phrase agreement taxonomy, شبه الجملة's sentence/phrase roles, sentence summary, key terms, ظرف and حروف جارّ vocabularies, demonstratives as ظرف, and noun/verb vocabulary.

**Current relationship:** earlier Phrases source data contains prepositional examples carrying the legacy `part-8` ID, but these items are filtered out of the live lesson. They do not establish the correct structure of this edition's separate Section 2.

**Section 2 scope note:** this source material is recorded for audit and legacy-data reconciliation only; Section 2 is excluded from the current Phrases curriculum. The supplied contents lists it as a separate section, not Part 7. If the user later approves adding it, reuse the existing sentence-slot and phrase concepts rather than duplicating their definitions. Image review of all printed pages pp. 241–295 is complete; matching each exercise, term, and vocabulary item against the live site is still required.

## Unit 4 — Pronouns and Emphasis

### Section 1 — Personal Pronouns (printed pp. 296–350)

- Introduction (pp. 297–298; image-checked): pronouns replace nouns, are مبني, and are grouped by grammatical state (مرفوع / منصوب / مجرور) and person (متكلم / مخاطب / غائب). The publisher notes on p. 296 that tashkīl is intentionally omitted in some common or context-inferable cases; retain the printed form as the default source.
- Part 1 — Nominative Pronouns (pp. 299–325; image-checked)
  - Pronoun as مُبْتَدَأ (p. 299)
  - Pronoun as فَاعِل: hidden مستتر and attached بارز forms; explicit فاعل prevents an additional hidden pronoun, and a singular verb may precede an explicit plural فاعل (pp. 301–306).
  - Pronoun as اِسْم كَان / لَيْس and as نَائِب الْفَاعِل (pp. 307–309).
  - Attached subject-pronoun verb forms and their i‘rāb, including weak-letter cases and the distinction between نون الإعراب and نون النسوة (pp. 310–313).
  - مخاطب imperative and prohibition forms, لَامُ الأَمْر for absent subjects, لا النافية vs لا الناهية, and نُون التَّوْكِيد (pp. 314–325).
  - Exercises 1–27 fall in the checked part; map prompts to learning records only after item-level comparison.
- Part 2 — Accusative Pronouns (pp. 326–333; image-checked): attached ضمير المفعول به and ضمير اسم إنّ; detached forms preceded by إِيَّا; use as مفعول به ثان, مفعول به مقدّم for emphasis, after إِلَّا, and as معطوف. The source gives spelling/pronunciation notes and Exercises 1–8.
- Part 3 — Genitive Pronouns (pp. 334–339; image-checked): ضمير المضاف إليه and ضمير المجرور of a حرف جارّ; suffix attachment and changes to final ألف مقصورة in إِلَى / عَلَى; Exercises 1–5 and a pronoun overview table.
- Supplement — Additional Rules of Pronouns (p. 340; image-checked): addressee agreement on the ك suffix in demonstratives; كَذَٰلِكَ as comparison; pronoun خَبَر, emphatic خَبَر with ال, and ضَمِير الْفَصْل; reflexive نَفْس and reciprocal بَعْض constructions; delayed فَاعِل referring to a مفعول به مقدّم and its English translation order. Exercises 1–9 are represented across the supplement.
- Summary and key terms (p. 348), vocabulary (p. 349), and blank p. 350; all image-checked.

**Proposed overlap handling:** one authoritative home for pronoun forms, with the Jumla Ismiyyah and Jumla Fi‘liyya lessons referencing role-specific applications instead of duplicating the form tables. The publisher notes selective tashkīl from p. 296 onward; retain source spelling and do not infer missing marks without an authoritative fully vocalized reference. The complete Section 1, pp. 296–350, has image review. Matching lessons, exercises, terms, and vocabulary against current site records remains open.

### Section 2 — Interrogative Pronouns and Emphatic Phrases (printed pp. 351–416; image-checked)

- Part 1 — Interrogative Pronouns (pp. 352–382): interrogative particles (حَرْف الاستفهام) vs nouns (اِسْم الاستفهام); polar/non-polar forms and response particles; focus placement with أَ / أَمْ; noun forms مَنْ / مَا / مَاذَا / أَيْنَ / مَتَى / كَيْفَ / أَيَّانَ / كَمْ / أَيُّ and لِمَ / لِمَاذَا; their grammatical roles; rhetorical questions and restriction with إِلَّا; and the distinction between interrogative and rhetorical كَمْ. Exercises 1–31 and its summary are source-checked.
- Part 2 — Emphatic Phrases (pp. 383–412): تأكيد لفظي and تأكيد معنوي; emphasis with nouns, adjectives, verbs, particles, pronouns, and inclusive or non-inclusive quantifiers; `نفس` / `عين`, كِلا / كِلْتا, كُلّ, جَمِيع, أَجْمَع, بَعْض, سَائِر, and بَقِيَّة; further pronoun and verbal emphasis rules; Exercises 1–29 and summary tables. Exact rule conditions are recorded in the coverage ledger; live lesson matching is pending.
- Summary and key terms/vocabulary (pp. 413–415); p. 416 is blank.

## Unit 5 — Nested Clauses and Relative Constructions

### Section 1 — جُمْلَة صُغْرَى (printed pp. 417–472)

- Introduction (pp. 418–420): nested sentence positions; جملة صغرى / جملة كبرى; direct and relative-clause embedding; عائد.
- Part 1 — خَبَر as a clause (pp. 421–429; image-checked): nominal and verbal clause predicates, return pronouns, translation/tarkīb, anticipatory pronouns, and distinguishing a sentence-initial مُبْتَدَأ from a fronted slot using the following clause's عائد. Exercises 1–8 through p. 429.
- Part 2 — مَفْعُول بِهِ as a clause (pp. 430–432)
- Part 2 — مَفْعُول بِهِ as a clause (pp. 430–432; image-checked): direct quotations without أن after قال / يقول / سأل, and quotations introduced by أن التفسيرية with other verbs; quote may be a nominal or verbal sentence; source examples and Exercises 1–2.
- Part 3 — حَال as a clause (pp. 433–438; image-checked): nominal/verbal clause حال; present-tense simultaneous action; past clause preceded by واو حالية, often followed by قد, with prior-state or contrast readings. Exercises 1–5 and a summary table distinguish word, nominal clause, and verbal clause forms.
- Part 4 — مَعْطُوف as a clause (p. 439; image-checked): the coordinated clause joins a clause-level مُعْطُوف عَلَيْهِ; otherwise the sentences may remain independent rather than forming one slot. Exercise 1 asks students to distinguish these cases.
- Part 5 — بَدَل as a clause (p. 440; image-checked): the clause follows as بدل and is punctuated by a semicolon in the source example.
- Part 6 — مُضَاف إِلَيْهِ as a clause (pp. 441–458; image-checked): regular adverbs of time; special adverbs لَمَّا, كُلَّمَا, إِذْ, إِذَا, مُذْ, مُنْذُ, and حَيْثُ; their clause tense/translation; فاء رابطة; ما الصِّلَة; sudden-event constructions; and tanwīn العِوَض. The clause is usually مَفْعُول فِيهِ but can fill other slots. Exercise 1–15 and the summary table.
- Part 7 — نَعْت as a clause (pp. 459–469; pp. 459–465 image-checked): a clause can modify an indefinite مُنْعُوت; it has no Arabic relative pronoun but requires an عائد. English translation depends on the عائد's sentence slot (فاعل, مفعول به, genitive/idāfa, ظرف, or fronted خَبَر), with distinct translation procedures. Exercises 1–5 are checked; remaining rules/pages are pending.
- Summary (p. 470; end matter to verify)

### Section 2 — اسم موصول (printed pp. 473–496)

- Introduction — اسم موصول and صِلَة (pp. 474–483)
- Part 1 — اسم موصول in a sentence (pp. 484–485)
- Part 2 — اسم موصول in a phrase (pp. 486–490)
- Supplement — النَّكِرَة الْمَوْصُوفَة (pp. 491–494)
- Summary (p. 495)

### Section 3 — Relative Particles and صِلَة (printed pp. 497–560)

- Introduction (pp. 498–505)
- Part 1 — مُبْتَدَأ / مُبْتَدَأ مُؤَخَّر (pp. 506–508; image-checked): embedded clause as the subject, two English translation orders, and additional sentence patterns; Exercises 1–2.
- Part 2 — خَبَر (p. 509; image-checked): embedded clause as predicate; Exercise 1.
- Part 3 — فَاعِل (pp. 510–511; image-checked): embedded clause as subject/agent, with the governing verb masculine in the described construction; translations may use a gerund, infinitive, or anticipatory “it”; Exercise 1.
- Part 4 — مَفْعُول بِهِ (pp. 512–515; image-checked): embedded object clauses with أنْ and أنَّ, translation and tarkīb, the stated omission of باء with the embedded complement, and the distinction between أن التفسيرية and أن المصدرية; Exercises 1–3.
- Part 5 — مَفْعُول فِيهِ (pp. 516–521; image-checked): ما الظَّرْفِيَّة as a direct slot, alone or with ما دام, with tense following the main verb; أنْ with حتى as a non-explicit مجرور and the “until” translation. Exercises 1–5.
- Part 6 — مَفْعُول لَهُ (pp. 522–527; image-checked): كَيْ for purpose (“to” when the صِلَة subject is stated in the main sentence; otherwise “so that”); لِـ / لا around كَيْ; and أنْ clauses as direct or non-explicit purpose slots, including mood, omission, and negation conditions; Exercises 1–5.
- Part 7 — مَفْعُول مُطْلَق (p. 528; image-checked): relative clause with ما and the patterns مُضَاف–مُضَاف إِلَيْهِ using مثل, or جارّ–مجرور using كَـ; translations include “like,” “the way,” or “as”; Exercise 1.
- Part 8 — مُسْتَثْنَى (pp. 529–530; image-checked): أنْ after إلا means “except / unless,” with an often omitted حَال as the مستثنى منه; distinguish negative حَرْف حَصْر use of إلا, translated with “only” / “the only thing”; Exercises 1–2.
- Part 9 — مُضَاف إِلَيْهِ (pp. 531–533; image-checked): ظرف followed by أنْ or ما, including temporal adverbs and mood/tense patterns; Exercise 1 (16 items) and the summary of all nine sentence slots for relative-particle clauses.
- Supplement — Verbal Phrases (pp. 534–557; image-checked): five types are listed: مَصْدَر, اِسْم الْفَاعِل, الصِّفَة الْمُشَبَّهَة بِاسْم الْفَاعِل, اِسْم الْمَفْعُول, and اِسْم التَّفْضِيل. The مَصْدَر phrase has one essential مصدر slot plus non-essential مُضَاف إِلَيْهِ and مَنْصُوب or صَرِيح / غير صريح slots; the idāfa may express the doer, object, or time slot (pp. 535–540). اِسْم الْفَاعِل has an essential فاعل and non-essential مُضَاف إِلَيْهِ, مَنْصُوب, or غير صريح slots, and can fill sentence roles (pp. 541–547). الصِّفَة الْمُشَبَّهَة بِاسْم الْفَاعِل has adjective + فاعل slots, may form idāfa, and usually functions as خَبَر or نَعْت in the described constructions (pp. 548–550). اِسْم الْمَفْعُول uses نَائِب الْفَاعِل, with a masculine singular form when that slot is غير صريح (p. 551). اِسْم التَّفْضِيل covers gender/number forms, essential and optional slots, idāfa versus مِنْ comparative patterns, comparative/superlative translation, تَمْيِيز, and agreement with/without ال (pp. 552–557). Exercises 9–11 appear across pp. 551, 556, and 557.
- Summary and key terms (p. 558); vocabulary (pp. 559–560; image-checked).

## Unit 6 — Joining Sentences Together (printed pp. 561–611)

- Introduction — Joining Sentences Together (p. 562): distinguishes sentences filling grammatical slots within a larger sentence from independent sentences joined by their meaning.
- Part 1 — Vocative Expressions (pp. 563–567): نداء and جواب النداء; يا, ايها / ايتها, and اللهم; منادى as idāfa or non-idāfa; contextual omission of the vocative particle; and deletion of ياء المتكلم after a مُضَاف. Exercises 1–2 (pp. 564, 566); summary (p. 567).
- Part 2 — Oaths (pp. 568–570): قَسَم and جواب القسم; implied or explicit oath verb; the use of و / ب / ت; emphatic jawab patterns across affirmative/negative and past/present/future; distinction between واو القسم and واو العطف. Exercise 1 (pp. 569–570); summary (p. 570).
- Part 3 — Conditional Sentences (pp. 571–588)
  - Conditional types and أدوات الشرط (pp. 571–573): أسماء الشرط versus حروف الشرط; governing conditional nouns and إنْ versus non-governing لو / لولا.
  - Real conditionals (pp. 573–581): zero/general-truth and first conditional patterns; clause order; past clauses with present meaning; جزم and فاء رابطة; negative conditions/results; unless readings; reversed jawab/شرط order; and إذا (“when”) versus إنْ (“if”). Exercises 1–5 (pp. 575, 578–581).
  - Unreal conditionals and extended uses (pp. 582–588): second and third conditional patterns with لو / لولا; nominal clauses and لام الجواب; واو حالية with an omitted جواب الشرط; and لو for requests or wishes. Exercises 6–9 (pp. 584–587); summaries and examples continue through p. 588.
- Part 4 — Sentences after الأمر and النهي (pp. 589–592): جَوَاب الأمر as the result of a command; جَوَاب النهي with or without فاء, distinguishing the result of adhering to a prohibition from the result of not adhering, with the stated jussive/subjunctive effects and translations. Exercises 1–4 (pp. 589–592); summary (p. 592).
- Part 5 — جُمْلَة تَعْلِيلِيَّة (pp. 593–597): an independent sentence explaining a reason/cause, with no additional particle, فاء عطف / فاء سببية, or لعل. Exercises 1–4 (pp. 594–597); summary (p. 597).
- Part 6 — جُمْلَة اِسْتِدْرَاكِيَّة (pp. 598–600): an independent sentence correcting an expectation; لكن as حرف مشبه بالفعل or حرف عطف, with or without و. Exercises 1–2 (pp. 599–600); summary (p. 600).
- Unit 6 summary and key terms (p. 601); vocabulary (p. 602).
- Appendix (pp. 603–610): glossary and Arabic term index, useful for cross-reference checking but not a separate lesson sequence. Other Publications (p. 611).
- Separate reading-workbook items provide candidate application passages under `nahw-2026-u6-part-2` (explanatory), `-part-3` (corrective), `-part-4` (vocative), `-part-5` (oath), `-part-6` (conditional), and `-part-7` (result). The workbook's part numbers and labels differ from this book; preserve its IDs and link examples only after item-level verification. These passages are not substitutes for Unit 6 rule instruction.

## Reusable data architecture proposal (not implemented)

- Keep immutable existing lesson, example, flashcard, and quiz IDs.
- Add a stable `conceptId` only after the concept registry is teacher-reviewed. A concept can have one authoritative explanation and several contextual applications.
- Model the book hierarchy as `unit → section/topic → part → lesson/rule`, with each node carrying printed-page references and optional prerequisite IDs.
- Link existing cards/examples to concept IDs rather than duplicating them when a parent or sibling route aggregates study material.
- Keep application activity (practice context, translation, Tarkīb) separate from the authoritative rule statement, and show a reference to that rule.
- Preserve current browser storage IDs and migrate only if a later approved change requires it; no progress schema change is proposed here.

## Approval boundary

This is an interim source-mapped draft, not the complete curriculum proposal requested. Complete the page-image review and overlap classification first; then present the verified tree, exact current content mapping, missing material, and progress-preservation plan for explicit approval. Do not reorganize or publish from this draft.
