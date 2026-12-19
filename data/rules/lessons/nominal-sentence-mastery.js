// Existing activity IDs and most page labels come from an earlier FSTU Nahw pagination.
// New-edition content below is cited against FSTU Arabic (2024); do not infer page offsets.
const nominalTermSources = {
  "term-rules-nominal-jumla-ismiyyah": "Unit 2 Section 1 Part 1, pp. 63–65",
  "term-rules-nominal-khabar-second": "Unit 2 Section 1 Part 1, p. 65",
  "term-rules-nominal-naqis": "Unit 2 Section 1 Part 2, pp. 66–73",
  "term-rules-nominal-kana": "Unit 2 Section 1 Part 2, pp. 66–70",
  "term-rules-nominal-laysa": "Unit 2 Section 1 Part 2, pp. 66–73",
  "term-rules-nominal-ism-kana": "Unit 2 Section 1 Part 2, pp. 66–70",
  "term-rules-nominal-khabar-kana": "Unit 2 Section 1 Part 2, pp. 66–70",
  "term-rules-nominal-ism-laysa": "Unit 2 Section 1 Part 2, pp. 66–73",
  "term-rules-nominal-khabar-laysa": "Unit 2 Section 1 Part 2, pp. 66–73",
  "term-rules-nominal-mushabbah": "Unit 2 Section 1 Part 2, pp. 71–77",
  "term-rules-nominal-inna": "Unit 2 Section 1 Part 2, pp. 71–77",
  "term-rules-nominal-ism-inna": "Unit 2 Section 1 Part 2, pp. 71–77",
  "term-rules-nominal-khabar-inna": "Unit 2 Section 1 Part 2, pp. 71–77",
  "term-nominal-ma-mushabbaha": "Unit 2 Section 1 Part 2, p. 72",
  "term-nominal-harf-nafy": "Unit 2 Section 1 Part 2, p. 68",
  "term-nominal-ism-ma": "Unit 2 Section 1 summary, p. 81",
  "term-nominal-khabar-ma": "Unit 2 Section 1 summary, p. 81"
};

const nominalSummaryTermIds = new Set([
  "term-rules-nominal-jumla-ismiyyah",
  "term-rules-nominal-naqis",
  "term-rules-nominal-kana",
  "term-rules-nominal-laysa",
  "term-rules-nominal-ism-kana",
  "term-rules-nominal-khabar-kana",
  "term-rules-nominal-ism-laysa",
  "term-rules-nominal-khabar-laysa",
  "term-rules-nominal-mushabbah",
  "term-rules-nominal-inna",
  "term-rules-nominal-ism-inna",
  "term-rules-nominal-khabar-inna",
  "term-nominal-ma-mushabbaha",
  "term-nominal-ism-ma",
  "term-nominal-khabar-ma",
  "term-nominal-lam-ibtida",
  "term-nominal-lam-muzahliqa"
]);

const nominalPartOneCurrentEditionCardIds = new Set([
  "own-definition",
  "own-mubtada-meaning",
  "own-khabar-meaning",
  "own-order",
  "own-irab",
  "own-definiteness",
  "own-ing",
  "own-ing-i",
  "own-ing-n",
  "own-ing-g",
  "own-identify-man",
  "own-identify-truthful",
  "own-translate-order",
  "own-is-are",
  "own-tarkib",
  "own-tarkib-definition"
]);

const withLegacySourceCitations = records => (records || []).map(record => {
  if (record.sourceReference || record.page === undefined || record.page === null) return record;
  return {
    ...record,
    sourceReference: `Earlier-edition citation: FSTU Nahw, printed p. ${record.page}.`
  };
});

const nominalCurrentEditionCardReferences = {
  "prefix-types": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "naqis-definition": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-renaming": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-subject-state": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-khabar-renaming": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-khabar-state": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-gender": "FSTU Arabic (2024), Unit 2 Section 1, p. 71.",
  "kana-translation": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-tarkib": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "laysa-translation": "FSTU Arabic (2024), Unit 2 Section 1, p. 70.",
  "laysa-tarkib": "FSTU Arabic (2024), Unit 2 Section 1, p. 70.",
  "kana-t-feminine": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "ma-mushabbaha": "FSTU Arabic (2024), Unit 2 Section 1, p. 72.",
  "mushabbaha-definition": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "inna-ism-state": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "inna-khabar-state": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "inna-tarkib": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "inna-translation": "FSTU Arabic (2024), Unit 2 Section 1, p. 74."
};

const nominalCurrentEditionQuizReferences = {
  "kana-form": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-rules": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "kana-gender": "FSTU Arabic (2024), Unit 2 Section 1, p. 71.",
  "laysa-meaning": "FSTU Arabic (2024), Unit 2 Section 1, p. 70.",
  "ma-laysa": "FSTU Arabic (2024), Unit 2 Section 1, p. 72.",
  "inna-form": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "inna-rule": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "inna-translation": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "laysa-roles": "FSTU Arabic (2024), Unit 2 Section 1, p. 70.",
  "identify-case": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "complete-kana": "FSTU Arabic (2024), Unit 2 Section 1, p. 67.",
  "correct-khabar": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "full-tarkib": "FSTU Arabic (2024), Unit 2 Section 1, p. 74.",
  "particle-governing-check": "FSTU Arabic (2024), Unit 2 Section 1, p. 74."
};

const addCurrentEditionConceptMappings = (records, references, getId = record => record.id) =>
  (records || []).map(record => {
    const citation = references[getId(record)];
    if (!citation) return record;
    const existing = record.sourceReference || "";
    return {
      ...record,
      sourceReference: `${existing}${existing ? " " : ""}Current-edition concept mapping: ${citation}`
    };
  });

const flashcards = [
  // جملة اسمية on its own (pp. 34–35)
  ["own-definition", "Nominal sentence on its own", "What is a جُمْلَة اِسْمِيَّة on its own made up of?", "Two slots: مُبْتَدَأ and خَبَر.", "جُمْلَة اِسْمِيَّة", 34, "beginner"],
  ["own-mubtada-meaning", "Nominal sentence on its own", "What is a مُبْتَدَأ?", "The subject: the thing you are talking about.", "الرَّجُلُ صَادِقٌ — الرَّجُلُ is the مُبْتَدَأ.", 34, "beginner"],
  ["own-khabar-meaning", "Nominal sentence on its own", "What is a خَبَر?", "The information regarding the مُبْتَدَأ.", "الرَّجُلُ صَادِقٌ — صَادِقٌ is the خَبَر.", 34, "beginner"],
  ["own-order", "Nominal sentence on its own", "Which comes first in the textbook’s basic جُمْلَة اِسْمِيَّة: مُبْتَدَأ or خَبَر?", "The مُبْتَدَأ is followed by the خَبَر.", "The man is truthful. (p. 34)", 34, "beginner"],
  ["own-irab", "Nominal sentence on its own", "What is the i‘rāb of both the مُبْتَدَأ and خَبَر in a sentence on its own?", "Both are مَرْفُوعٌ.", "الرَّجُلُ صَادِقٌ", 34, "beginner"],
  ["own-definiteness", "Nominal sentence on its own", "What definiteness pattern does the textbook give for مُبْتَدَأ and خَبَر?", "The مُبْتَدَأ is مَعْرِفَةٌ; the خَبَر is نَكِرَةٌ.", "الرَّجُلُ صَادِقٌ", 34, "beginner"],
  ["own-ing", "Nominal sentence on its own", "What does the textbook’s ING rule say the adjective خَبَر matches?", "The مُبْتَدَأ in i‘rāb, Number, and Gender. The 2024 source clarifies that a noun خَبَر need not match in number or gender.", "ING = I‘rāb, Number, Gender. FSTU Arabic (2024), pp. 63, 78.", 34, "intermediate"],
  ["own-ing-i", "Nominal sentence on its own", "In ING, what does I stand for?", "I‘rāb.", "The source's adjective-agreement grid gives I‘rāb, Number, and Gender. A noun predicate need not match number or gender (FSTU Arabic, 2024, p. 78). (p. 34)", 34, "beginner"],
  ["own-ing-n", "Nominal sentence on its own", "In ING, what does N stand for?", "Number.", "The source's adjective-agreement grid gives I‘rāb, Number, and Gender. A noun predicate need not match number or gender (FSTU Arabic, 2024, p. 78). (p. 34)", 34, "beginner"],
  ["own-ing-g", "Nominal sentence on its own", "In ING, what does G stand for?", "Gender.", "The source's adjective-agreement grid gives I‘rāb, Number, and Gender. A noun predicate need not match number or gender (FSTU Arabic, 2024, p. 78). (p. 34)", 34, "beginner"],
  ["own-identify-man", "Nominal sentence on its own", "In الرَّجُلُ صَادِقٌ, which word is the مُبْتَدَأ?", "الرَّجُلُ — the man.", "صَادِقٌ is the خَبَر. (p. 34)", 34, "beginner"],
  ["own-identify-truthful", "Nominal sentence on its own", "In الرَّجُلُ صَادِقٌ, which word is the خَبَر?", "صَادِقٌ — truthful.", "الرَّجُلُ is the مُبْتَدَأ. (p. 34)", 34, "beginner"],
  ["own-translate-order", "Nominal sentence on its own", "When translating, which is translated first: the مُبْتَدَأ or the خَبَر?", "Translate the مُبْتَدَأ first, followed by the خَبَر.", "The man is truthful. (p. 34)", 34, "intermediate"],
  ["own-is-are", "Nominal sentence on its own", "What should English translation add even though there is no Arabic equivalent in the example?", "Add “is” or “are” as needed.", "The book’s translations include “The man is truthful” and “The men are truthful.” (p. 34)", 34, "intermediate"],
  ["own-tarkib", "Nominal sentence on its own", "Tarkīb: identify the two roles in النَّبِيُّ صَادِقٌ.", "النَّبِيُّ: مُبْتَدَأ; صَادِقٌ: خَبَر.", "The book shows this Tarkīb on p. 35.", 35, "intermediate"],
  ["own-second-khabar", "Nominal sentence on its own", "Can a مُبْتَدَأ have a second خَبَر?", "Yes. The book calls it خَبَرٌ ثَانٍ.", "اللَّهُ غَفُورٌ رَحِيمٌ — غَفُورٌ is خَبَر; رَحِيمٌ is خَبَرٌ ثَانٍ. (p. 35)", 35, "intermediate"],
  ["own-second-khabar-translation", "Nominal sentence on its own", "When translating a second خَبَر, what word may be added in English?", "“And.”", "Allah is forgiving and merciful. (p. 35)", 35, "beginner"],
  ["own-tarkib-definition", "Nominal sentence on its own", "What does Tarkīb (Grammatical Analysis) do?", "It analyses a sentence word by word to determine each component’s meaning and grammatical function.", "The book labels the main sentence parts above the text. (p. 35)", 35, "intermediate"],
  ["own-definite-pronoun-khabar", "Nominal sentence on its own", "When the مُبْتَدَأ is a ضَمِير, can the خَبَر be مَعْرِفَة?", "Yes.", "هُوَ الْحَيُّ — “He is the ever-living.” (p. 40)", 40, "advanced"],
  ["own-pronoun-ism", "Nominal sentence on its own", "In أَنَا يُوسُفُ, identify the مُبْتَدَأ and خَبَر.", "أَنَا: مُبْتَدَأ (a ضَمِير); يُوسُفُ: خَبَر.", "“I am Yusuf.” (p. 40)", 40, "intermediate"],

  // جملة اسمية with a فِعْل نَاقِص (pp. 36, 41–42, 44)
  ["prefix-nasikha", "جُمْلَة اِسْمِيَّة with a prefix", "What is the plural of نَاسِخَةٌ?", "نَوَاسِخُ.", "A نَاسِخَةٌ can be added before a جُمْلَة اِسْمِيَّة. (p. 36)", 36, "intermediate"],
  ["prefix-types", "جُمْلَة اِسْمِيَّة with a prefix", "What two types of نَوَاسِخُ does Part 2 introduce?", "فِعْلٌ نَاقِصٌ and حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ.", "Part 2: Prefixes. (p. 36)", 36, "beginner"],
  ["naqis-definition", "With a فِعْل نَاقِص", "How does the book define a فِعْلٌ نَاقِصٌ?", "An auxiliary verb which precedes a جُمْلَة اِسْمِيَّة.", "كَانَ and لَيْسَ are examples in this lesson. (p. 36)", 36, "beginner"],
  ["kana-renaming", "With a فِعْل نَاقِص", "When a فِعْلٌ نَاقِصٌ precedes a جُمْلَة اِسْمِيَّة, what is the مُبْتَدَأ then called?", "The اِسْم of that فِعْلٌ نَاقِصٌ, e.g. اِسْمُ كَانَ or اِسْمُ لَيْسَ.", "It remains مَرْفُوعٌ. (p. 36)", 36, "intermediate"],
  ["kana-subject-state", "With a فِعْل نَاقِص", "What is the state of اِسْمُ كَانَ?", "مَرْفُوعٌ.", "The original مُبْتَدَأ remains مَرْفُوعٌ. (p. 36)", 36, "beginner"],
  ["kana-khabar-renaming", "With a فِعْل نَاقِص", "When a فِعْلٌ نَاقِصٌ precedes a جُمْلَة اِسْمِيَّة, what is the خَبَر then called?", "The خَبَر of that فِعْلٌ نَاقِصٌ, e.g. خَبَرُ كَانَ or خَبَرُ لَيْسَ.", "It becomes مَنْصُوبٌ. (p. 36)", 36, "intermediate"],
  ["kana-khabar-state", "With a فِعْل نَاقِص", "What is the state of خَبَرُ كَانَ and خَبَرُ لَيْسَ?", "مَنْصُوبٌ.", "The textbook’s rule for a فِعْلٌ نَاقِصٌ. (p. 36)", 36, "beginner"],
  ["kana-gender", "With a فِعْل نَاقِص", "What happens to the gender of a فِعْلٌ نَاقِصٌ?", "It changes to agree with its اِسْم.", "كَانَ زَيْدٌ مَرِيضًا; كَانَتْ فَاطِمَةُ صَائِمَةً. (p. 36)", 36, "intermediate"],
  ["kana-translation", "With a فِعْل نَاقِص", "How does كَانَ change and translate a جُمْلَة اِسْمِيَّة?", "It changes it to the past tense and is translated “was.”", "كَانَ زَيْدٌ مَرِيضًا — Zaid was ill. (p. 36)", 36, "beginner"],
  ["laysa-translation", "With a فِعْل نَاقِص", "How does لَيْسَ change and translate a جُمْلَة اِسْمِيَّة?", "It changes it into the present negative and is translated “is not.”", "لَيْسَ زَيْدٌ مَرِيضًا — Zaid is not ill. (p. 36)", 36, "beginner"],
  ["kana-tarkib", "With a فِعْل نَاقِص", "Tarkīb: analyse كَانَ زَيْدٌ مَرِيضًا.", "كَانَ: فِعْلٌ نَاقِصٌ; زَيْدٌ: اِسْمُ كَانَ مَرْفُوعٌ; مَرِيضًا: خَبَرُ كَانَ مَنْصُوبٌ.", "Textbook Tarkīb example. (p. 36)", 36, "advanced"],
  ["laysa-tarkib", "With a فِعْل نَاقِص", "Tarkīb: analyse لَيْسَ زَيْدٌ مَرِيضًا.", "لَيْسَ: فِعْلٌ نَاقِصٌ; زَيْدٌ: اِسْمُ لَيْسَ مَرْفُوعٌ; مَرِيضًا: خَبَرُ لَيْسَ مَنْصُوبٌ.", "The book presents this structure on p. 36.", 36, "advanced"],
  ["kana-t-feminine", "With a فِعْل نَاقِص", "Complete the textbook’s feminine example: كَانَتْ فَاطِمَةُ ___.", "صَائِمَةً.", "The فِعْلٌ نَاقِصٌ agrees in gender with its اِسْم. (p. 36)", 36, "intermediate"],
  ["ma-mushabbaha", "With a prefix", "What does مَا الْمُشَبَّهَةُ بِلَيْسَ do to a جُمْلَة اِسْمِيَّة?", "It makes the sentence negative and changes its خَبَر into the مَنْصُوبٌ state, like لَيْسَ.", "مَا زَيْدٌ مَرِيضًا — “Zaid is not ill.” (p. 37)", 37, "advanced"],
  ["mushabbaha-definition", "With a حَرْف مُشَبَّه بِالْفِعْل", "What is a حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ?", "A particle which precedes a جُمْلَة اِسْمِيَّة.", "إِنَّ is taught as this type. (p. 37)", 37, "beginner"],
  ["inna-ism-state", "With a حَرْف مُشَبَّه بِالْفِعْل", "What happens to the مُبْتَدَأ when إِنَّ precedes a جُمْلَة اِسْمِيَّة?", "It is called اِسْمُ إِنَّ and becomes مَنْصُوبٌ.", "Rule of إِنَّ. (p. 37)", 37, "intermediate"],
  ["inna-khabar-state", "With a حَرْف مُشَبَّه بِالْفِعْل", "What happens to the خَبَر when إِنَّ precedes a جُمْلَة اِسْمِيَّة?", "It is called خَبَرُ إِنَّ and remains مَرْفُوعٌ.", "Rule of إِنَّ. (p. 37)", 37, "intermediate"],
  ["inna-translation", "With a حَرْف مُشَبَّه بِالْفِعْل", "What emphasis does إِنَّ add, and how may it be translated?", "It creates emphasis: “indeed,” “surely,” or “certainly,” followed by a comma.", "إِنَّ اللَّهَ غَفُورٌ — Indeed, Allah is forgiving. (p. 37)", 37, "intermediate"],
  ["inna-tarkib", "With a حَرْف مُشَبَّه بِالْفِعْل", "Tarkīb: analyse إِنَّ اللَّهَ غَفُورٌ.", "إِنَّ: حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ; اللَّهَ: اِسْمُ إِنَّ مَنْصُوبٌ; غَفُورٌ: خَبَرُ إِنَّ مَرْفُوعٌ.", "Textbook Tarkīb example. (p. 37)", 37, "advanced"],

  // Supplement: Pronouns (pp. 38–43)
  ["pronoun-word", "Pronouns", "What is the Arabic word for pronoun?", "ضَمِيرٌ; its plural is ضَمَائِرُ.", "Supplement: Pronouns. (p. 38)", 38, "beginner"],
  ["ism-zahir", "Pronouns", "What is اِسْمٌ ظَاهِرٌ?", "A regular noun which is not a pronoun.", "A regular noun can be replaced by a ضَمِير. (p. 38)", 38, "beginner"],
  ["pronoun-mabni", "Pronouns", "What does the book say about ضَمَائِرُ and their endings?", "Pronouns are مَبْنِيٌّ: their endings do not change because of grammatical state.", "Separate pronouns are used for each grammatical state. (p. 38)", 38, "intermediate"],
  ["pronoun-three-states", "Pronouns", "Which three grammatical-state groups of pronoun does the book list?", "ضَمِيرٌ مَرْفُوعٌ, ضَمِيرٌ مَنْصُوبٌ, and ضَمِيرٌ مَجْرُورٌ.", "The book illustrates أَنَا, نِي, and ـِي. (p. 38)", 38, "intermediate"],
  ["pronoun-persons", "Pronouns", "What are the three persons named in the pronoun supplement?", "First person مُتَكَلِّم; second person مُخَاطَب; third person غَائِب.", "The speaking person, addressee, and person spoken about. (p. 38)", 38, "beginner"],
  ["pronoun-sigha", "Pronouns", "What does the book call each pronoun form?", "صِيغَةٌ; its plural is صِيَغٌ.", "Each represents a gender, number, and person. (p. 38)", 38, "intermediate"],
  ["pronoun-count", "Pronouns", "How many forms are in each of the book’s ضَمِير مَرْفُوع, مَنْصُوب, and مَجْرُور groups?", "Fourteen forms in each group.", "The forms represent different gender, number, and person. (p. 38)", 38, "intermediate"],
  ["pronoun-mubtada-huwa", "Pronouns", "Which ضَمِيرُ الْمُبْتَدَأ represents “He / It (masculine singular)”?", "هُوَ.", "The book uses هُوَ for a masculine noun and هِيَ for a feminine noun. (pp. 39–40)", 39, "beginner"],
  ["pronoun-mubtada-hiya", "Pronouns", "Which ضَمِيرُ الْمُبْتَدَأ represents “She / It (feminine singular)”?", "هِيَ.", "Arabic has no neutral gender; هِيَ is used for feminine nouns. (p. 40)", 39, "beginner"],
  ["pronoun-dual", "Pronouns", "Which form appears for “They” dual in the pronoun table?", "هُمَا.", "The book distinguishes masculine and feminine dual using the صِيغَة row. (p. 39)", 39, "intermediate"],
  ["pronoun-masculine-plural", "Pronouns", "Which third-person masculine plural pronoun means “They”?", "هُمْ.", "الْغَائِبُونَ in the table. (p. 39)", 39, "beginner"],
  ["pronoun-feminine-plural", "Pronouns", "Which third-person feminine plural pronoun means “They”?", "هُنَّ.", "الْغَائِبَاتُ in the table. (p. 39)", 39, "beginner"],
  ["pronoun-first-plural", "Pronouns", "Which pronoun means “We”?", "نَحْنُ.", "First person: الْمُتَكَلِّمُونَ. (p. 39)", 39, "beginner"],
  ["pronoun-singular-confusion", "Pronouns", "Why does the book use m/f, s/d/p labels in its pronoun tables?", "English “you” and “they” do not show number and gender by themselves.", "m = masculine, f = feminine, s = singular, d = dual, p = plural. (p. 40)", 40, "intermediate"],
  ["kana-bariz", "Pronouns", "What is ضَمِيرٌ بَارِزٌ for اِسْمُ كَانَ or اِسْمُ لَيْسَ?", "A pronoun visible at the end of the verb.", "Examples include كُنْتُ (تُ) and كَانَا (ا). (p. 42)", 42, "intermediate"],
  ["kana-mustatir", "Pronouns", "What is ضَمِيرٌ مُسْتَتِرٌ in the lesson on كَانَ and لَيْسَ?", "A pronoun without a visible form at the end; the book identifies الْغَائِب and الْغَائِبَة forms.", "كَانَ (هُوَ); كَانَتْ (هِيَ). (p. 42)", 42, "intermediate"],
  ["kana-pronoun-visible-subject", "Pronouns", "In كُنْتُ صَادِقًا, what does the ending تُ represent?", "A ضَمِيرٌ بَارِزٌ serving as اِسْمُ كَانَ.", "The book’s Tarkīb identifies كُنْتُ as a فِعْلٌ نَاقِصٌ and its attached subject pronoun. (p. 42)", 42, "advanced"],
  ["kana-pronoun-hidden-subject", "Pronouns", "In كَانَ صَادِقًا with no following مَرْفُوعٌ اِسْمٌ ظَاهِرٌ, what is the اِسْمُ كَانَ?", "A ضَمِيرٌ مُسْتَتِرٌ: هُوَ.", "The hidden ضَمِير is the اِسْمُ كَانَ. (p. 42)", 42, "advanced"],
  ["kana-pronoun-visible-rule", "Pronouns", "When do the textbook’s الْغَائِب and الْغَائِبَة forms of كَانَ / لَيْسَ take an اِسْم ظَاهِر?", "When followed by an اِسْمٌ ظَاهِرٌ in the مَرْفُوعٌ state; that noun is اِسْمُ كَانَ or اِسْمُ لَيْسَ.", "كَانَتْ هِنْدٌ صَادِقَةً. (p. 42)", 42, "advanced"],
  ["kana-pronoun-hidden-rule", "Pronouns", "If the الْغَائِب or الْغَائِبَة form is not followed by a مَرْفُوعٌ اِسْم ظَاهِر, what does it contain?", "A ضَمِيرٌ مُسْتَتِرٌ which is اِسْمُ كَانَ or اِسْمُ لَيْسَ.", "كَانَ صَادِقًا (هُوَ); كَانَتْ صَادِقَةً (هِيَ). (p. 42)", 42, "advanced"],
  ["inna-attached-pronoun", "Pronouns with إِنَّ", "How may a ضَمِير occur as اِسْمُ إِنَّ?", "Separately or attached to إِنَّ.", "The table on p. 43 shows both forms.", 43, "intermediate"],
  ["inna-attached-he", "Pronouns with إِنَّ", "What attached form of اِسْمُ إِنَّ corresponds to هُوَ?", "إِنَّهُ.", "The attached pronoun is ـهُ. (p. 43)", 43, "beginner"],
  ["inna-attached-you", "Pronouns with إِنَّ", "What attached form of اِسْمُ إِنَّ corresponds to أَنْتَ?", "إِنَّكَ.", "The attached pronoun is ـكَ. (p. 43)", 43, "beginner"],
  ["inna-attached-i", "Pronouns with إِنَّ", "What are the two forms shown for first-person singular with إِنَّ?", "إِنِّي / إِنَّنِي.", "The book notes both forms. (p. 43)", 43, "advanced"],
  ["inna-attached-we", "Pronouns with إِنَّ", "What form of اِسْمُ إِنَّ corresponds to نَحْنُ?", "إِنَّنَا.", "The attached pronoun is ـنَا. (p. 43)", 43, "beginner"],
  ["particle-mabni", "With a حَرْف مُشَبَّه بِالْفِعْل", "What state does UNIT 1 assign to all حُرُوفٌ?", "مَبْنِيٌّ: they remain unchanged in all circumstances.", "UNIT 1, Part 3: Particles. (p. 27)", 27, "intermediate"],
  ["particle-amil", "With a حَرْف مُشَبَّه بِالْفِعْل", "What does عَامِلٌ mean for a particle?", "A governing particle which causes the i‘rāb of the following word(s) to change.", "UNIT 1, Part 3: Particles. (p. 27)", 27, "intermediate"],
  ["particle-ghayr-amil", "With a حَرْف مُشَبَّه بِالْفِعْل", "What does غَيْرُ عَامِلٍ mean for a particle?", "A non-governing particle which does not cause the i‘rāb of following word(s) to change.", "UNIT 1, Part 3: Particles. (p. 27)", 27, "intermediate"],
  ["inna-governance", "With a حَرْف مُشَبَّه بِالْفِعْل", "Using the book’s definition of عَامِلٌ, what does إِنَّ change in the following nominal sentence?", "It makes the مُبْتَدَأ (now اِسْمُ إِنَّ) مَنْصُوبٌ; خَبَر remains مَرْفُوعٌ.", "UNIT 1 defines عَامِلٌ by i‘rāb change (p. 27); UNIT 2 gives إِنَّ’s rule (p. 37).", 37, "advanced"],
  ["summary-own", "Textbook summary", "In its own form, what definiteness and i‘rāb does the summary assign to مُبْتَدَأ?", "مَعْرِفَةٌ and مَرْفُوعٌ.", "The خَبَر is نَكِرَةٌ and مَرْفُوعٌ. (p. 44)", 44, "intermediate"],
  ["summary-kana", "Textbook summary", "In the summary, what i‘rāb belongs to اِسْمُ كَانَ and خَبَرُ كَانَ?", "اِسْمُ كَانَ is مَرْفُوعٌ; خَبَرُ كَانَ is مَنْصُوبٌ.", "The same states are shown for اِسْمُ لَيْسَ and خَبَرُ لَيْسَ. (p. 44)", 44, "intermediate"],
  ["summary-inna", "Textbook summary", "In the summary, what i‘rāb belongs to اِسْمُ إِنَّ and خَبَرُ إِنَّ?", "اِسْمُ إِنَّ is مَنْصُوبٌ; خَبَرُ إِنَّ is مَرْفُوعٌ.", "(p. 44)", 44, "intermediate"],
  ["summary-pronoun-visible-hidden", "Textbook summary", "How does the summary distinguish ضَمِيرٌ بَارِزٌ from ضَمِيرٌ مُسْتَتِرٌ?", "بَارِزٌ is visible at the end of كَانَ / لَيْسَ; مُسْتَتِرٌ is hidden within them.", "(p. 44)", 44, "intermediate"],

  // FSTU Arabic (2024), Unit 2 Section 1 — source-specific clarifications.
  ["source-mubtada-is-noun", "Nominal sentence on its own", "What grammatical word class does the source specify for مُبْتَدَأ?", "اِسْمٌ.", "FSTU Arabic (2024), Unit 2 Section 1, p. 63.", 63, "beginner"],
  ["source-ing-six-forms", "Nominal sentence on its own", "Which six number-and-gender combinations appear in the source’s خَبَر agreement grid?", "Masculine and feminine, each in the singular, dual, and plural.", "FSTU Arabic (2024), Unit 2 Section 1, pp. 63–64.", 64, "intermediate"],
  ["source-exercise-unmarked-endings", "Nominal sentence on its own", "What reading note does the source give for the final few items in Exercise 1?", "Their iʿrāb markings have been removed.", "FSTU Arabic (2024), Unit 2 Section 1, p. 63.", 63, "intermediate"],
  ["source-ma-kana", "With a فِعْل نَاقِص", "What does مَا كَانَ express in the source’s nominal-sentence patterns?", "Past negation: “was not” or “were not.”", "Keep it distinct from مَا الْمُشَبَّهَةُ بِلَيْسَ. FSTU Arabic (2024), p. 68.", 68, "intermediate"],
  ["source-yakun-future", "With a فِعْل نَاقِص", "What time reading does the source give for يَكُونُ / لَا يَكُونُ in this section?", "A future state; لَا يَكُونُ gives its negative counterpart.", "Use the source’s construction and context. FSTU Arabic (2024), pp. 69–70.", 70, "intermediate"],
  ["source-lam-ibtida-placement", "With a حَرْف مُشَبَّه بِالْفِعْل", "Where does لَامُ الِابْتِدَاءِ appear in the source’s emphasis patterns?", "At the beginning of the nominal sentence; it emphasizes without governing the following iʿrāb.", "FSTU Arabic (2024), pp. 74–76.", 75, "intermediate"],
  ["source-lam-ibtida-tarkib", "With a حَرْف مُشَبَّه بِالْفِعْل", "In لَزَيْدٌ صَادِقٌ, does لَامُ الِابْتِدَاءِ govern or become a main part in Tarkīb?", "No. It is emphatic, غَيْرُ عَامِلٍ, and is not one of the sentence’s main parts.", "The source’s worked example and Tarkīb. FSTU Arabic (2024), p. 75.", 75, "advanced"],
  ["source-lam-muzahliqa-placement", "With a حَرْف مُشَبَّه بِالْفِعْل", "Where does اللَّامُ الْمُزَحْلَقَة appear in the source’s إِنَّ pattern?", "On خَبَرُ إِنَّ, after إِنَّ and its اِسْم; it is emphatic and non-governing.", "FSTU Arabic (2024), pp. 76–77.", 77, "intermediate"],
  ["source-lam-muzahliqa-tarkib", "With a حَرْف مُشَبَّه بِالْفِعْل", "In إِنَّ زَيْدًا لَصَادِقٌ, what is the role of لَ, and does it change iʿrāb?", "It is اللَّامُ الْمُزَحْلَقَةُ: an emphatic, non-governing particle that is not a main sentence part.", "The source’s worked example and Tarkīb. FSTU Arabic (2024), p. 76.", 76, "advanced"],
  ["source-khabar-noun-vs-adjective", "With a حَرْف مُشَبَّه بِالْفِعْل", "When خَبَر is an adjective, what agreement does the source require with مُبْتَدَأ?", "Agreement in number and gender; a noun used as خَبَر does not have to match in those features.", "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78.", 78, "intermediate"],
  ["source-khabar-participle", "With a حَرْف مُشَبَّه بِالْفِعْل", "Which participle types may function as خَبَر in the source’s examples?", "اِسْمُ الْفَاعِلِ and اِسْمُ الْمَفْعُولِ, with the source’s stated active/passive and present-continuous or near-future readings.", "Use the Unit 1 derivative lesson for form; this card covers predicate use. FSTU Arabic (2024), p. 80.", 80, "advanced"],
  ["source-khabar-participle-voice", "With a حَرْف مُشَبَّه بِالْفِعْل", "What verb-voice meaning does each predicate participle carry in the source?", "اِسْمُ الْفَاعِلِ gives a فِعْلٌ مَعْلُومٌ meaning; اِسْمُ الْمَفْعُولِ gives a فِعْلٌ مَجْهُولٌ meaning.", "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80.", 80, "intermediate"],
  ["source-laysa-form", "With a فِعْل نَاقِص", "In which verb form does the source present لَيْسَ, even though it gives a present-negative meaning?", "As الْفِعْلُ الْمَاضِي; the source says it does not occur as الْمُضَارِعُ in this lesson.", "FSTU Arabic (2024), Unit 2 Section 1, p. 70.", 70, "intermediate"],
  ["source-kana-ta-before-al", "With a فِعْل نَاقِص", "What spelling change does the source show when a feminine فِعْل نَاقِص is followed by a word beginning with الـ?", "The ة is written as ت for pronunciation in the joined phrase.", "FSTU Arabic (2024), Unit 2 Section 1, p. 71.", 71, "intermediate"],
  ["source-lam-alif-with-al", "With a حَرْف مُشَبَّه بِالْفِعْل", "When لَامُ الِابْتِدَاءِ is followed by a word with الـ, which letter does the source omit in writing?", "The alif of الـ; the displayed joined form is لَلْوَلَدُ.", "FSTU Arabic (2024), Unit 2 Section 1, p. 75.", 75, "intermediate"]
].map(([id, rawCategory, question, answer, context, page, difficulty]) => {
  const category = id === "source-khabar-noun-vs-adjective" || id.startsWith("source-khabar-participle")
    ? "Predicate Forms"
    : rawCategory === "Nominal sentence on its own" || rawCategory === "Textbook summary" && id === "summary-own"
    ? "جُمْلَة اِسْمِيَّة on its Own"
    : rawCategory === "With a حَرْف مُشَبَّه بِالْفِعْل" || rawCategory === "Pronouns with إِنَّ" || id === "summary-inna"
      ? "جُمْلَة اِسْمِيَّة with a حَرْف مُشَبَّه بِالْفِعْل"
      : rawCategory === "Pronouns" || id === "summary-pronoun-visible-hidden"
        ? "Supplement: Pronouns"
        : id === "summary-kana"
          ? "جُمْلَة اِسْمِيَّة with a فِعْل نَاقِص"
          : "جُمْلَة اِسْمِيَّة with a فِعْل نَاقِص";
  return {
  id: `nominal-sentence-mastery-fc-${id}`,
  category,
  curriculumPartId: id.startsWith("source-mubtada") || id === "source-ing-six-forms" || id === "source-exercise-unmarked-endings" ? "part-1"
    : id.startsWith("source-") ? "part-2"
    : page === 44
    ? (id === "summary-own" ? "part-1" : id === "summary-pronoun-visible-hidden" ? "supplement-pronouns" : "part-2")
    : page >= 38 && page <= 43 ? "supplement-pronouns" : page === 27 || page >= 36 ? "part-2" : "part-1",
  question,
  answer,
  context,
  page,
  difficulty,
  tag: `${category} · ${difficulty}`,
  ...(id.startsWith("source-") ? { sourceReference: `FSTU Arabic, First Edition, Third Print (2024), Unit 2 Section 1, p. ${page}.` } : {})
  };
});

const quiz = [
  { id: "form-own", prompt: "Which description matches جُمْلَة اِسْمِيَّة on its own?", choices: ["Two slots: مُبْتَدَأ and خَبَر", "A verb followed by a فَاعِل", "A particle followed by a verb"], answer: 0, feedback: "The textbook describes the basic form as مُبْتَدَأ followed by خَبَر. (p. 34)", page: 34 },
  { id: "own-state", prompt: "In a basic nominal sentence, what is the i‘rāb of مُبْتَدَأ and خَبَر?", choices: ["Both مَرْفُوعٌ", "Both مَنْصُوبٌ", "مُبْتَدَأ مَرْفُوعٌ; خَبَر مَجْرُورٌ"], answer: 0, feedback: "Both are مَرْفُوعٌ. (p. 34)", page: 34 },
  { id: "own-match", prompt: "In the textbook’s adjective-agreement grid, خَبَر matches مُبْتَدَأ in…", choices: ["I‘rāb, Number, and Gender", "Person, tense, and voice", "Definiteness, case, and word order"], answer: 0, feedback: "The source's noun-predicate rule clarifies that a noun خَبَر need not match in number or gender (FSTU Arabic, 2024, p. 78). ING means I‘rāb, Number, and Gender. (p. 34)", page: 34 },
  { id: "own-role", prompt: "In النَّبِيُّ صَادِقٌ, which word is the خَبَر?", choices: ["النَّبِيُّ", "صَادِقٌ", "Both words"], answer: 1, feedback: "النَّبِيُّ is مُبْتَدَأ; صَادِقٌ is خَبَر. (p. 35)", page: 35 },
  { id: "second-khabar", prompt: "In اللَّهُ غَفُورٌ رَحِيمٌ, what is رَحِيمٌ called in the Tarkīb shown?", choices: ["خَبَرٌ ثَانٍ", "اِسْمُ كَانَ", "اِسْمٌ ظَاهِرٌ"], answer: 0, feedback: "The book labels رَحِيمٌ as خَبَرٌ ثَانٍ. (p. 35)", page: 35 },
  { id: "kana-form", prompt: "كَانَ changes the basic nominal sentence to which tense?", choices: ["Past", "Future", "Command"], answer: 0, feedback: "كَانَ is translated “was.” (p. 36)", page: 36 },
  { id: "kana-rules", prompt: "Choose the correct states after كَانَ: زَيْدٌ مَرِيضًا.", choices: ["زَيْدٌ: اِسْمُ كَانَ مَرْفُوعٌ; مَرِيضًا: خَبَرُ كَانَ مَنْصُوبٌ", "زَيْدٌ: مَنْصُوبٌ; مَرِيضًا: مَرْفُوعٌ", "Both are مَرْفُوعٌ"], answer: 0, feedback: "The original مُبْتَدَأ remains مَرْفُوعٌ; خَبَر becomes مَنْصُوبٌ. (p. 36)", page: 36 },
  { id: "kana-gender", prompt: "Why does the textbook use كَانَتْ فَاطِمَةُ?", choices: ["The فِعْلٌ نَاقِصٌ agrees in gender with its اِسْم", "The خَبَر is feminine, so the اِسْم changes", "Every nominal sentence must start with كَانَتْ"], answer: 0, feedback: "The gender of the فِعْلٌ نَاقِصٌ agrees with its اِسْم. (p. 36)", page: 36 },
  { id: "laysa-meaning", prompt: "How is لَيْسَ translated in this lesson?", choices: ["Is / are not", "Was / were", "Indeed"], answer: 0, feedback: "The book says لَيْسَ makes the sentence present negative. (p. 36)", page: 36 },
  { id: "ma-laysa", prompt: "What does مَا الْمُشَبَّهَةُ بِلَيْسَ do?", choices: ["Negates and makes خَبَر مَنْصُوبٌ", "Adds emphasis and makes اِسْم مَنْصُوبٌ", "Changes the sentence to past"], answer: 0, feedback: "It resembles لَيْسَ in rule and translation. (p. 37)", page: 37 },
  { id: "inna-form", prompt: "Which is the textbook’s حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ example?", choices: ["إِنَّ", "كَانَ", "هُوَ"], answer: 0, feedback: "Part 2 presents إِنَّ under this prefix type. (p. 37)", page: 37 },
  { id: "inna-rule", prompt: "Choose the correct analysis of إِنَّ اللَّهَ غَفُورٌ.", choices: ["اللَّهَ اِسْمُ إِنَّ مَنْصُوبٌ; غَفُورٌ خَبَرُ إِنَّ مَرْفُوعٌ", "اللَّهَ خَبَرُ إِنَّ مَرْفُوعٌ; غَفُورٌ اِسْمُ إِنَّ مَنْصُوبٌ", "Both words مَنْصُوبٌ"], answer: 0, feedback: "إِنَّ makes the مُبْتَدَأ مَنْصُوبٌ and the خَبَر remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "inna-translation", prompt: "Which translation can express the emphasis of إِنَّ?", choices: ["Indeed, surely, or certainly", "Was", "Is not"], answer: 0, feedback: "The book gives these emphasis translations. (p. 37)", page: 37 },
  { id: "pronoun-person", prompt: "Which Arabic term does the book use for the addressee (second person)?", choices: ["مُخَاطَب", "غَائِب", "مُتَكَلِّم"], answer: 0, feedback: "مُخَاطَب is the person being spoken to. (p. 38)", page: 38 },
  { id: "pronoun-state", prompt: "What happens to the endings of ضَمَائِرُ when their grammatical state changes?", choices: ["Their endings do not change; separate pronouns are used", "They always become مَنْصُوبٌ", "They take tanwīn"], answer: 0, feedback: "The book describes pronouns as مَبْنِيٌّ. (p. 38)", page: 38 },
  { id: "bariz", prompt: "A ضَمِيرٌ بَارِزٌ in the كَانَ / لَيْسَ section is…", choices: ["Visible at the end of the verb", "Hidden and not pronounced", "An اِسْمٌ ظَاهِرٌ"], answer: 0, feedback: "That is the definition given in the pronoun supplement. (p. 42)", page: 42 },
  { id: "mustatir", prompt: "If كَانَ is not followed by a مَرْفُوعٌ اِسْمٌ ظَاهِرٌ, what may serve as its اِسْم?", choices: ["A ضَمِيرٌ مُسْتَتِرٌ (هُوَ)", "A second خَبَر", "A ضَمِيرٌ مَجْرُورٌ"], answer: 0, feedback: "The hidden pronoun is the اِسْمُ كَانَ. (p. 42)", page: 42 },
  { id: "inna-attached", prompt: "Which attached form is listed for first-person plural with إِنَّ?", choices: ["إِنَّنَا", "إِنَّكَ", "إِنَّهُ"], answer: 0, feedback: "إِنَّنَا corresponds to “We.” (p. 43)", page: 43 },
  { id: "summary-states", curriculumPartId: "part-2", prompt: "Which pair of states is correct according to the summary?", choices: ["اِسْمُ إِنَّ مَنْصُوبٌ; خَبَرُ إِنَّ مَرْفُوعٌ", "اِسْمُ إِنَّ مَرْفُوعٌ; خَبَرُ إِنَّ مَنْصُوبٌ", "Both مَجْرُورٌ"], answer: 0, feedback: "The earlier-edition p. 44 summary gives these states; FSTU Arabic (2024) repeats them in its Unit 2 Section 1 Part 1 Summary, p. 81.", page: 44, sourceReference: "Current-edition summary cross-reference: FSTU Arabic (2024), Unit 2 Section 1 Part 1 Summary, p. 81." },
  { id: "classify-forms", curriculumPartId: "part-2", prompt: "Which sequence correctly classifies the three textbook sentence forms?", choices: ["الرَّجُلُ صَادِقٌ: on its own · كَانَ زَيْدٌ مَرِيضًا: with a فِعْل نَاقِص · إِنَّ اللَّهَ غَفُورٌ: with a حَرْف مُشَبَّه بِالْفِعْل", "All three are with a فِعْل نَاقِص", "Only إِنَّ اللَّهَ غَفُورٌ is a جُمْلَة اِسْمِيَّة"], answer: 0, feedback: "The earlier-edition summary gives these three forms; FSTU Arabic (2024) summarizes the same structures in Unit 2 Section 1 Part 1 Summary, p. 81.", page: 44, sourceReference: "Current-edition summary cross-reference: FSTU Arabic (2024), Unit 2 Section 1 Part 1 Summary, p. 81." },
  { id: "laysa-roles", prompt: "In لَيْسَ زَيْدٌ مَرِيضًا, which analysis is correct?", choices: ["زَيْدٌ is اِسْمُ لَيْسَ; مَرِيضًا is خَبَرُ لَيْسَ", "زَيْدٌ is خَبَرُ لَيْسَ; مَرِيضًا is اِسْمُ لَيْسَ", "Both are اِسْمُ لَيْسَ"], answer: 0, feedback: "The original مُبْتَدَأ is called اِسْمُ لَيْسَ; خَبَر becomes خَبَرُ لَيْسَ. (p. 36)", page: 36 },
  { id: "identify-case", prompt: "In كَانَ زَيْدٌ مَرِيضًا, which word is مَنْصُوبٌ?", choices: ["مَرِيضًا", "زَيْدٌ", "كَانَ"], answer: 0, feedback: "مَرِيضًا is خَبَرُ كَانَ and becomes مَنْصُوبٌ. (p. 36)", page: 36 },
  { id: "complete-kana", prompt: "Complete the textbook sentence: كَانَ زَيْدٌ ___.", choices: ["مَرِيضًا", "مَرِيضٌ", "مَرِيضٍ"], answer: 0, feedback: "خَبَرُ كَانَ is مَنْصُوبٌ: مَرِيضًا. (p. 36)", page: 36 },
  { id: "correct-khabar", prompt: "Choose the corrected form: إِنَّ اللَّهُ غَفُورٌ.", choices: ["إِنَّ اللَّهَ غَفُورٌ", "إِنَّ اللَّهِ غَفُورًا", "إِنَّ اللَّهُ غَفُورًا"], answer: 0, feedback: "إِنَّ makes اِسْمُ إِنَّ مَنْصُوبٌ; خَبَرُ إِنَّ remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "pronoun-mapping", prompt: "In كَانَ صَادِقًا, with no following مَرْفُوعٌ اِسْمٌ ظَاهِرٌ, how is its اِسْم identified?", choices: ["ضَمِيرٌ مُسْتَتِرٌ (هُوَ)", "ضَمِيرٌ بَارِزٌ (تُ)", "خَبَرٌ ثَانٍ"], answer: 0, feedback: "The hidden pronoun is the اِسْمُ كَانَ. (p. 42)", page: 42 },
  { id: "full-tarkib", prompt: "Choose the full Tarkīb of إِنَّ اللَّهَ غَفُورٌ.", choices: ["إِنَّ: حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ; اللَّهَ: اِسْمُ إِنَّ مَنْصُوبٌ; غَفُورٌ: خَبَرُ إِنَّ مَرْفُوعٌ", "إِنَّ: فِعْلٌ نَاقِصٌ; اللَّهَ: اِسْمُ كَانَ; غَفُورٌ: خَبَرُ كَانَ", "اللَّهَ: مُبْتَدَأ مَرْفُوعٌ; غَفُورٌ: خَبَر مَنْصُوبٌ"], answer: 0, feedback: "This follows the book’s Tarkīb labels and states for إِنَّ. (p. 37)", page: 37 },
  { id: "particle-governing-check", prompt: "Which statement applies the book’s particle definition to إِنَّ?", choices: ["It is عَامِلٌ in this construction because it changes اِسْمُ إِنَّ to مَنْصُوبٌ", "It is غَيْرُ عَامِلٍ because no i‘rāb changes", "It is a فِعْلٌ نَاقِصٌ"], answer: 0, feedback: "The particle lesson defines عَامِلٌ by a change in following i‘rāb; the إِنَّ rule changes its اِسْم. (pp. 27, 37)", page: 37 },
  { id: "tarkib-free-own", type: "text", prompt: "Blank Tarkīb: enter the role and state of each word in الرَّجُلُ صَادِقٌ, in order.", answerLabel: "Your Tarkīb (Arabic labels)", answerText: "مُبْتَدَأ مَرْفُوعٌ؛ خَبَر مَرْفُوعٌ", acceptedAnswers: ["مبتدأ مرفوع خبر مرفوع", "mubtada marfoo khabar marfoo"], feedback: "The مُبْتَدَأ comes first; both it and خَبَر are مَرْفُوعٌ. (p. 34)", page: 34 },
  { id: "tarkib-free-kana", type: "text", prompt: "Blank Tarkīb: enter the role and state of each word in كَانَ زَيْدٌ مَرِيضًا, in order.", answerLabel: "Your Tarkīb (Arabic labels)", answerText: "فِعْلٌ نَاقِصٌ؛ اِسْمُ كَانَ مَرْفُوعٌ؛ خَبَرُ كَانَ مَنْصُوبٌ", acceptedAnswers: ["فعل ناقص اسم كان مرفوع خبر كان منصوب"], feedback: "The original مُبْتَدَأ remains مَرْفُوعٌ; خَبَر becomes مَنْصُوبٌ. (p. 36)", page: 36 },
  { id: "tarkib-free-inna", type: "text", prompt: "Blank Tarkīb: enter the role and state of each part in إِنَّ اللَّهَ غَفُورٌ, in order.", answerLabel: "Your Tarkīb (Arabic labels)", answerText: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ؛ اِسْمُ إِنَّ مَنْصُوبٌ؛ خَبَرُ إِنَّ مَرْفُوعٌ", acceptedAnswers: ["حرف مشبه بالفعل اسم ان منصوب خبر ان مرفوع", "حرف مشبه بالفعل اسم إن منصوب خبر إن مرفوع"], feedback: "إِنَّ makes its اِسْم مَنْصُوبٌ; خَبَرُ إِنَّ remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "source-mubtada-category", curriculumPartId: "part-1", prompt: "Which word class must مُبْتَدَأ belong to in the source’s basic rule?", choices: ["اِسْمٌ", "فِعْلٌ", "حَرْفٌ"], answer: 0, feedback: "FSTU Arabic (2024), Unit 2 Section 1, p. 63." , sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 63." },
  { id: "source-exercise-unmarked-endings", curriculumPartId: "part-1", prompt: "What is different about the last few items in the source’s Exercise 1?", choices: ["Their iʿrāb markings are removed", "They use only verbs", "They switch to a new sentence type"], answer: 0, feedback: "The printed note says the iʿrāb has been removed from the last few questions. FSTU Arabic (2024), Unit 2 Section 1, p. 63.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 63." },
  { id: "source-ma-kana", curriculumPartId: "part-2", prompt: "Which pattern does the source use for past negation with كَانَ?", choices: ["مَا كَانَ", "إِنَّ", "لَامُ الِابْتِدَاءِ"], answer: 0, feedback: "The source distinguishes this from مَا الْمُشَبَّهَةُ بِلَيْسَ. FSTU Arabic (2024), p. 68.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 68." },
  { id: "source-lam-placement", curriculumPartId: "part-2", prompt: "Which statement distinguishes the source’s two emphasis lām forms?", choices: ["لَامُ الِابْتِدَاءِ begins the nominal sentence; اللَّامُ الْمُزَحْلَقَة occurs with خَبَرُ إِنَّ", "Both change the following noun to مَنْصُوب", "Both replace إِنَّ"], answer: 0, feedback: "The source gives them different placements and treats them as non-governing emphasis forms. FSTU Arabic (2024), pp. 74–77.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, pp. 74–77." },
  { id: "source-khabar-forms", curriculumPartId: "part-2", prompt: "Which statement matches the source’s distinction among خَبَر forms?", choices: ["An adjective agrees in number and gender; a noun need not; participles have their stated readings", "Every خَبَر must be a feminine singular adjective", "A participle cannot function as خَبَر"], answer: 0, feedback: "FSTU Arabic (2024), Unit 2 Section 1, pp. 78–80.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, pp. 78–80." },
  { id: "source-khabar-summary-qualification", curriculumPartId: "part-2", prompt: "Read the p. 81 ING summary with the p. 78 noun-predicate rule. Which statement preserves both?", choices: ["The agreement grid describes adjective خَبَر; noun خَبَر remains مَرْفُوعٌ but need not match number or gender", "Every noun خَبَر must match مُبْتَدَأ in number and gender", "A noun خَبَر is مَنْصُوبٌ when it differs in gender"], answer: 0, feedback: "Read together, FSTU Arabic (2024), Unit 2 Section 1 Part 1 Summary, p. 81, and Part 2, p. 78, distinguish the adjective-agreement pattern from a noun predicate. This is a cross-reference, not a quotation.", sourceReference: "Cross-reference: FSTU Arabic (2024), Unit 2 Section 1 Part 1 Summary, p. 81, read with Part 2, p. 78." },
  { id: "source-khabar-active-participle-readings", curriculumPartId: "part-2", prompt: "According to the p. 80 table, how can the active participle شَارِبٌ be translated when used as خَبَر?", choices: ["Drinking / going to drink", "Being drunk / will be drunk", "Drank / had drunk"], answer: 0, feedback: "The source gives the active participle present-continuous and near-future readings. FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80." },
  { id: "source-khabar-passive-participle-readings", curriculumPartId: "part-2", prompt: "According to the p. 80 table, how can the passive participle مَشْرُوبٌ be translated when used as خَبَر?", choices: ["Being drunk / will be drunk", "Drinking / going to drink", "Drank / had drunk"], answer: 0, feedback: "The source gives the passive participle present-continuous and near-future readings. FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80." },
  { id: "source-khabar-participle-voice", curriculumPartId: "part-2", prompt: "Which voice relationship matches the source's predicate-participle rule?", choices: ["اِسْمُ الْفَاعِلِ conveys فِعْلٌ مَعْلُومٌ; اِسْمُ الْمَفْعُولِ conveys فِعْلٌ مَجْهُولٌ", "اِسْمُ الْفَاعِلِ conveys فِعْلٌ مَجْهُولٌ; اِسْمُ الْمَفْعُولِ conveys فِعْلٌ مَعْلُومٌ", "Both participles convey only past-tense meanings"], answer: 0, feedback: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80." },
  { id: "source-laysa-form", curriculumPartId: "part-2", prompt: "Which form does the source say لَيْسَ occurs in, although its meaning is present negative?", choices: ["الْفِعْلُ الْمَاضِي", "الْفِعْلُ الْمُضَارِعُ", "فِعْلُ الْأَمْرِ"], answer: 0, feedback: "The source explicitly says لَيْسَ occurs as الْفِعْلُ الْمَاضِي, not الْمُضَارِعُ. FSTU Arabic (2024), p. 70.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 70." },
  { id: "source-kana-ta-before-al", curriculumPartId: "part-2", prompt: "How does the source write the feminine ending of a فِعْل نَاقِص before a following word beginning with الـ?", choices: ["As ت for pronunciation", "It is removed", "It changes to ي"], answer: 0, feedback: "The source illustrates the joined pronunciation with كَانَتِ الْبِنْتُ. FSTU Arabic (2024), p. 71.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 71." },
  { id: "source-lam-alif-with-al", curriculumPartId: "part-2", prompt: "With لَامُ الِابْتِدَاءِ before a word beginning with الـ, which spelling matches the source note?", choices: ["لَلْوَلَدُ", "لَاَلْوَلَدُ", "لَوَلَدُ"], answer: 0, feedback: "The alif in الـ is omitted in the joined written form. FSTU Arabic (2024), Unit 2 Section 1, p. 75.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 75." }
].map(question => ({
  ...question,
  curriculumPartId: question.curriculumPartId || (question.page >= 38 && question.page <= 43 ? "supplement-pronouns"
    : question.page <= 35 ? "part-1" : "part-2"),
  feedback: `${question.feedback}`
}));

const examples = [
  { id: "nominal-ex-2024-tarkib-dual", curriculumPartId: "part-1", arabic: "النَّبِيَّانِ صَادِقَانِ", english: "The two prophets are truthful.", page: 64, sourceReference: "Arabic Tarkīb example: FSTU Arabic (2024), Unit 2 Section 1 Part 1, p. 64. English translation is provided by the course.", breakdown: [{ word: "النَّبِيَّانِ", role: "مُبْتَدَأ", meaning: "Subject · dual · مَرْفُوعٌ" }, { word: "صَادِقَانِ", role: "خَبَر", meaning: "Information · dual agreement · مَرْفُوعٌ" }] },
  { id: "nominal-ex-2024-lam-ibtida", curriculumPartId: "part-2", arabic: "لَزَيْدٌ صَادِقٌ", english: "Zaid is truthful.", englishEmphasis: "is", page: 75, sourceReference: "Worked example and Tarkīb: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 75. The source underlines “is” to show emphasis.", breakdown: [{ word: "لَ", role: "لَامُ الِابْتِدَاءِ", meaning: "Emphatic, غَيْرُ عَامِلٍ; not a main sentence part" }, { word: "زَيْدٌ", role: "مُبْتَدَأ", meaning: "مَرْفُوعٌ" }, { word: "صَادِقٌ", role: "خَبَر", meaning: "مَرْفُوعٌ" }] },
  { id: "nominal-ex-2024-lam-muzahliqa", curriculumPartId: "part-2", arabic: "إِنَّ زَيْدًا لَصَادِقٌ", english: "Indeed, Zaid is truthful.", englishEmphasis: "is", page: 76, sourceReference: "Worked example and Tarkīb: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 76. The source underlines “is” to show emphasis.", breakdown: [{ word: "إِنَّ", role: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", meaning: "Emphasis particle; governing" }, { word: "زَيْدًا", role: "اِسْمُ إِنَّ", meaning: "مَنْصُوبٌ" }, { word: "لَ", role: "اللَّامُ الْمُزَحْلَقَةُ", meaning: "Emphatic, غَيْرُ عَامِلٍ; not a main sentence part" }, { word: "صَادِقٌ", role: "خَبَرُ إِنَّ", meaning: "مَرْفُوعٌ" }] },
  { id: "nominal-ex-2024-khabar-noun-dual", curriculumPartId: "part-2", arabic: "الْحَرْفُ قِسْمَانِ", english: "Harf is two types.", page: 78, sourceReference: "Exact Arabic example and printed English translation: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78.", breakdown: [{ word: "الْحَرْفُ", role: "مُبْتَدَأ", meaning: "Harf · singular · مَرْفُوعٌ" }, { word: "قِسْمَانِ", role: "خَبَرٌ اِسْمٌ", meaning: "Two types · dual noun predicate; it need not agree in number with the singular مُبْتَدَأ" }] },
  { id: "nominal-ex-2024-khabar-noun-gender", curriculumPartId: "part-2", arabic: "الصِّدْقُ نَجَاةٌ", english: "Truth is salvation.", page: 78, sourceReference: "Exact Arabic example and printed English translation: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78.", breakdown: [{ word: "الصِّدْقُ", role: "مُبْتَدَأ", meaning: "Truth · masculine singular · مَرْفُوعٌ" }, { word: "نَجَاةٌ", role: "خَبَرٌ اِسْمٌ", meaning: "Salvation · feminine singular noun predicate; it need not agree in gender with the masculine مُبْتَدَأ" }] },
  { id: "nominal-ex-2024-khabar-noun", curriculumPartId: "part-2", arabic: "الأَوْلَادُ نِعْمَةٌ", english: "Children are a blessing.", page: 78, sourceReference: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78. English translation is provided by the course.", breakdown: [{ word: "الأَوْلَادُ", role: "مُبْتَدَأ", meaning: "The children · masculine plural · مَرْفُوعٌ" }, { word: "نِعْمَةٌ", role: "خَبَرٌ اِسْمٌ", meaning: "A blessing · noun predicate; number and gender agreement is not required" }] },
  { id: "nominal-ex-2024-khabar-adjective", curriculumPartId: "part-2", arabic: "الأَوْلَادُ صَالِحُونَ", english: "The children are righteous.", page: 78, sourceReference: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78. English translation is provided by the course.", breakdown: [{ word: "الأَوْلَادُ", role: "مُبْتَدَأ", meaning: "The children · masculine plural · مَرْفُوعٌ" }, { word: "صَالِحُونَ", role: "خَبَرٌ صِفَةٌ", meaning: "Righteous · adjective predicate agrees in number and gender" }] },
  { id: "nominal-ex-2024-khabar-active-participle", curriculumPartId: "part-2", arabic: "الطَّالِبُ شَارِبٌ", english: "The student is drinking / is going to drink.", page: 80, sourceReference: "Course-created illustration of the predicate-participle rule in FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80. English translations follow the source's present-continuous / near-future readings.", breakdown: [{ word: "الطَّالِبُ", role: "مُبْتَدَأ", meaning: "The student · مَرْفُوعٌ" }, { word: "شَارِبٌ", role: "خَبَرٌ · اِسْمُ الْفَاعِلِ", meaning: "Active participle predicate · present continuous or near future" }] },
  { id: "nominal-ex-2024-khabar-passive-participle", curriculumPartId: "part-2", arabic: "الْعَصِيرُ مَشْرُوبٌ", english: "The juice is being drunk / will be drunk.", page: 80, sourceReference: "Course-created illustration of the predicate-participle rule in FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80. English translations follow the source's present-continuous / near-future readings.", breakdown: [{ word: "الْعَصِيرُ", role: "مُبْتَدَأ", meaning: "The juice · مَرْفُوعٌ" }, { word: "مَشْرُوبٌ", role: "خَبَرٌ · اِسْمُ الْمَفْعُولِ", meaning: "Passive participle predicate · present continuous or near future" }] },
  { id: "nominal-ex-man", arabic: "الرَّجُلُ صَادِقٌ", english: "The man is truthful.", page: 34, breakdown: [{ word: "الرَّجُلُ", role: "مُبْتَدَأ", meaning: "Subject · مَعْرِفَةٌ · مَرْفُوعٌ" }, { word: "صَادِقٌ", role: "خَبَر", meaning: "Information · نَكِرَةٌ · مَرْفُوعٌ" }] },
  { id: "nominal-ex-plural", arabic: "الرِّجَالُ صَادِقُونَ", english: "The men are truthful.", page: 34, breakdown: [{ word: "الرِّجَالُ", role: "مُبْتَدَأ", meaning: "Subject · مَرْفُوعٌ" }, { word: "صَادِقُونَ", role: "خَبَر", meaning: "Information · matches in number and gender" }] },
  { id: "nominal-ex-singular", arabic: "الرَّجُلُ صَادِقٌ", english: "The man is truthful. Textbook Tarkīb labels.", page: 35, breakdown: [{ word: "الرَّجُلُ", role: "مُبْتَدَأ", meaning: "مَعْرِفَةٌ · مَرْفُوعٌ" }, { word: "صَادِقٌ", role: "خَبَر", meaning: "نَكِرَةٌ · مَرْفُوعٌ" }] },
  { id: "nominal-ex-second-khabar", arabic: "اللَّهُ غَفُورٌ رَحِيمٌ", english: "Allah is forgiving and merciful.", page: 35, breakdown: [{ word: "اللَّهُ", role: "مُبْتَدَأ", meaning: "مَرْفُوعٌ" }, { word: "غَفُورٌ", role: "خَبَر", meaning: "مَرْفُوعٌ" }, { word: "رَحِيمٌ", role: "خَبَرٌ ثَانٍ", meaning: "Second information · مَرْفُوعٌ" }] },
  { id: "nominal-ex-kana", arabic: "كَانَ زَيْدٌ مَرِيضًا", english: "Zaid was ill.", page: 36, sourceReference: "Earlier-edition citation: FSTU Nahw, printed p. 36. Current-edition example and printed translation: FSTU Arabic (2024), Unit 2 Section 1, p. 67.", breakdown: [{ word: "كَانَ", role: "فِعْلٌ نَاقِصٌ", meaning: "Changes the nominal sentence to past" }, { word: "زَيْدٌ", role: "اِسْمُ كَانَ", meaning: "مَعْرِفَةٌ · مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ كَانَ", meaning: "نَكِرَةٌ · مَنْصُوبٌ" }] },
  { id: "nominal-ex-kana-fem", arabic: "كَانَتْ فَاطِمَةُ صَائِمَةً", english: "Fatimah was fasting.", page: 36, sourceReference: "Earlier-edition citation: FSTU Nahw, printed p. 36. Exact Arabic example: FSTU Arabic (2024), Unit 2 Section 1, p. 67; English translation is course-provided.", breakdown: [{ word: "كَانَتْ", role: "فِعْلٌ نَاقِصٌ", meaning: "Feminine form agrees with its اِسْم" }, { word: "فَاطِمَةُ", role: "اِسْمُ كَانَ", meaning: "مَرْفُوعٌ" }, { word: "صَائِمَةً", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-kana-girl-before-al", arabic: "كَانَتِ الْبِنْتُ نَشِيطَةً", english: "The girl was active.", page: 71, sourceReference: "FSTU Arabic (2024), Unit 2 Section 1, p. 71.", breakdown: [{ word: "كَانَتِ", role: "فِعْلٌ نَاقِصٌ", meaning: "The source writes the feminine ending ت before a following word with الـ for pronunciation" }, { word: "الْبِنْتُ", role: "اِسْمُ كَانَ", meaning: "مَرْفُوعٌ" }, { word: "نَشِيطَةً", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-laysa", arabic: "لَيْسَ زَيْدٌ مَرِيضًا", english: "Zaid is not ill.", page: 70, sourceReference: "Stable example ID retained. FSTU Arabic (2024), Unit 2 Section 1, p. 70 gives the exact example and translation “Zaid is not ill”; Unit 2 Section 2 Summary, p. 125 repeats it with “Zaid is not sick.”", breakdown: [{ word: "لَيْسَ", role: "فِعْلٌ نَاقِصٌ", meaning: "Present negative" }, { word: "زَيْدٌ", role: "اِسْمُ لَيْسَ", meaning: "مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ لَيْسَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-ma", arabic: "مَا زَيْدٌ مَرِيضًا", english: "Zaid is not ill.", page: 72, sourceReference: "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 72; repeated with the gloss “Zaid is not sick” in Unit 2 Section 2 Summary, p. 125.", breakdown: [{ word: "مَا", role: "مَا الْمُشَبَّهَةُ بِلَيْسَ", meaning: "Negating particle" }, { word: "زَيْدٌ", role: "اِسْمُ مَا", meaning: "مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ مَا", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-summary-la-yakun", curriculumPartId: "part-2", arabic: "لَا يَكُونُ زَيْدٌ مَرِيضًا", english: "Zaid will not be sick.", page: 125, source: "Printed future-negative nominal pattern in the section summary.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.", breakdown: [{ word: "لَا", role: "حَرْفُ نَفْيٍ", meaning: "future negation in this summary pattern" }, { word: "يَكُونُ", role: "فِعْلٌ نَاقِصٌ", meaning: "will be" }, { word: "زَيْدٌ", role: "اِسْمُ يَكُونُ", meaning: "مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ يَكُونَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-summary-ma-kana", curriculumPartId: "part-2", arabic: "مَا كَانَ زَيْدٌ مَرِيضًا", english: "Zaid was not sick.", page: 125, source: "Printed past-negative nominal pattern in the section summary.", sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.", breakdown: [{ word: "مَا", role: "حَرْفُ نَفْيٍ", meaning: "negative particle" }, { word: "كَانَ", role: "فِعْلٌ نَاقِصٌ", meaning: "was" }, { word: "زَيْدٌ", role: "اِسْمُ كَانَ", meaning: "مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-2024-inna-zayd", curriculumPartId: "part-2", arabic: "إِنَّ زَيْدًا صَادِقٌ", english: "Indeed, Zaid is truthful.", page: 74, sourceReference: "Exact Arabic example, source translation, rule, and Tarkīb: FSTU Arabic (2024), Unit 2 Section 1, p. 74.", breakdown: [{ word: "إِنَّ", role: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", meaning: "Creates emphasis; governing particle" }, { word: "زَيْدًا", role: "اِسْمُ إِنَّ", meaning: "مَنْصُوبٌ" }, { word: "صَادِقٌ", role: "خَبَرُ إِنَّ", meaning: "مَرْفُوعٌ" }] },
  { id: "nominal-ex-inna", arabic: "إِنَّ اللَّهَ غَفُورٌ", english: "Indeed, Allah is forgiving.", page: 37, breakdown: [{ word: "إِنَّ", role: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", meaning: "Adds emphasis" }, { word: "اللَّهَ", role: "اِسْمُ إِنَّ", meaning: "مَنْصُوبٌ" }, { word: "غَفُورٌ", role: "خَبَرُ إِنَّ", meaning: "مَرْفُوعٌ" }] },
  { id: "nominal-ex-huwa", arabic: "هُوَ الْحَيُّ", english: "He is the ever-living.", page: 40, breakdown: [{ word: "هُوَ", role: "مُبْتَدَأ", meaning: "ضَمِيرٌ مَرْفُوعٌ" }, { word: "الْحَيُّ", role: "خَبَر", meaning: "مَعْرِفَةٌ is permitted as خَبَر when مُبْتَدَأ is a ضَمِير" }] },
  { id: "nominal-ex-ana", arabic: "أَنَا يُوسُفُ", english: "I am Yusuf.", page: 40, breakdown: [{ word: "أَنَا", role: "مُبْتَدَأ", meaning: "ضَمِيرٌ" }, { word: "يُوسُفُ", role: "خَبَر", meaning: "مَعْرِفَةٌ" }] },
  { id: "nominal-ex-kana-hidden", arabic: "كَانَ صَادِقًا", english: "He was truthful.", page: 42, breakdown: [{ word: "كَانَ", role: "فِعْلٌ نَاقِصٌ", meaning: "Its اِسْم is ضَمِيرٌ مُسْتَتِرٌ (هُوَ) when no مَرْفُوعٌ اِسْمٌ ظَاهِرٌ follows" }, { word: "صَادِقًا", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-kana-bariz", arabic: "كُنْتُ صَادِقًا", english: "I was truthful.", page: 42, breakdown: [{ word: "كُنْتُ", role: "فِعْلٌ نَاقِصٌ + ضَمِيرٌ بَارِزٌ", meaning: "تُ is اِسْمُ كَانَ" }, { word: "صَادِقًا", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] }
].map(example => ({ ...example, curriculumPartId: example.curriculumPartId || (example.page >= 38 ? "supplement-pronouns" : example.page <= 35 ? "part-1" : "part-2") }));

const commonMistakes = [
  { id: "nominal-mistake-khabar-state", incorrect: "كَانَ زَيْدٌ مَرِيضٌ", correct: "كَانَ زَيْدٌ مَرِيضًا", explanation: "With a فِعْلٌ نَاقِصٌ, خَبَرُ كَانَ is مَنْصُوبٌ. The book’s example is on p. 36.", page: 36 },
  { id: "nominal-mistake-inna-state", incorrect: "إِنَّ اللَّهُ غَفُورٌ", correct: "إِنَّ اللَّهَ غَفُورٌ", explanation: "With إِنَّ, اِسْمُ إِنَّ is مَنْصُوبٌ and خَبَرُ إِنَّ remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "nominal-mistake-kana-gender", incorrect: "كَانَ فَاطِمَةُ صَائِمَةً", correct: "كَانَتْ فَاطِمَةُ صَائِمَةً", explanation: "The gender of a فِعْلٌ نَاقِصٌ agrees with its اِسْم. The textbook gives كَانَتْ فَاطِمَةُ صَائِمَةً. (p. 36)", page: 36 }
].map(mistake => ({ ...mistake, curriculumPartId: "part-2" }));

export default {
  id: "nominal-sentence-mastery",
  subject: "nahw",
  title: "Jumla Ismiyyah",
  arabicTitle: "جُمْلَة اِسْمِيَّة",
  summary: "The 2024 textbook’s Part 1 and Additional Rules, with linked role-specific pronoun practice.",
  explanation: "UNIT 2, Section 1: Sentences. On its own, a جُمْلَة اِسْمِيَّة has two slots: مُبْتَدَأ (the subject / thing being discussed) followed by خَبَر (information about it). Both are مَرْفُوعٌ; مُبْتَدَأ is مَعْرِفَةٌ and خَبَر is نَكِرَةٌ; the adjective-agreement pattern follows I‘rāb, Number, and Gender (ING), while the source clarifies that a noun خَبَر need not agree in number or gender. A second خَبَر is possible. When a فِعْلٌ نَاقِصٌ such as كَانَ or لَيْسَ precedes it, the مُبْتَدَأ becomes its اِسْم and stays مَرْفُوعٌ, while خَبَر becomes its خَبَر and is مَنْصُوبٌ; the verb’s gender agrees with its اِسْم. كَانَ gives past meaning (“was”); لَيْسَ makes the present negative (“is/are not”). مَا الْمُشَبَّهَةُ بِلَيْسَ follows the same rule and translation as لَيْسَ. When إِنَّ, a حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ, precedes the sentence, the مُبْتَدَأ becomes اِسْمُ إِنَّ and مَنْصُوبٌ; خَبَر becomes خَبَرُ إِنَّ and stays مَرْفُوعٌ. إِنَّ adds emphasis (“indeed,” “surely,” or “certainly”). The pronoun supplement covers the book’s pronoun forms, ضَمِير بَارِز / مُسْتَتِر for كَانَ and لَيْسَ, and attached or separate ضَمِير forms with إِنَّ.",
  curriculumParts: [
    { id: "part-1", title: "Part 1 — Nominal Sentences", summary: "مُبْتَدَأ, خَبَر, the source’s six-form agreement grid, translation, and Tarkīb.", explanation: "The source identifies مُبْتَدَأ as a noun and presents adjective-predicate agreement across masculine/feminine singular, dual, and plural forms. Part 2 clarifies that a noun خَبَر need not agree in number or gender (p. 78). Study the two sentence slots, iʿrāb, definiteness, translation, and Tarkīb together. FSTU Arabic (2024), Unit 2 Section 1 Part 1, pp. 63–65." },
    { id: "part-2", title: "Part 2 — Additional Rules", summary: "كَانَ / لَيْسَ, إِنَّ, negation, emphasis-lām spelling, feminine joining, and noun/adjective/participle خَبَر.", explanation: "The source’s second part covers auxiliary and negative patterns, emphasis particles and their distinct placement, the spelling notes for a feminine فِعْل نَاقِص before الـ and for لَامُ الِابْتِدَاءِ before الـ, and خَبَر as noun, adjective, or participle. Keep participle formation linked to Unit 1 rather than repeating its morphology. Source discrepancy to keep in view: the Unit 2 Section 2 summary diagram on p. 127 labels the خَبَر of كَانَ-patterns مَرْفُوعٌ, while the detailed Unit 2 Section 1 summary on p. 81 and the lessons/examples state it is مَنْصُوبٌ. This lesson follows the detailed rule and examples; the diagram's intended reading still needs confirmation from a teacher or source editor. FSTU Arabic (2024), Unit 2 Section 1 Part 2, pp. 66–80; related summaries pp. 81 and 127." },
    { id: "supplement-pronouns", title: "Earlier-edition pronoun applications", summary: "Retained role-specific practice for pronouns in nominal-sentence constructions.", explanation: "These activities and tables are retained from an earlier FSTU Nahw edition. FSTU Arabic (2024) covers the nominal sentence in Unit 2 Section 1 and has separate pronoun tables in Unit 4 Section 1, but it does not present this same pronoun supplement. Use Unit 4 only to cross-check the shared pronoun forms; this is not a source citation for the retained role-specific activities." }
  ],
  sourceReferences: ["FSTU Arabic, First Edition, Third Print (2024): Unit 2 Section 1, Part 1 pp. 63–65 and Part 2 pp. 66–80, with the Part 1 Summary on p. 81; Unit 4 Section 1 pronoun applications pp. 296–340. Existing cards and examples retain stable IDs, but their earlier-edition page fields are not asserted as 2024 pagination; new 2024-linked additions have explicit source references. The numbered-exercise skill crosswalk is documented in CURRICULUM_MAP.md; full semantic validation of every activity and teacher review remain open."],
  terminologyCards: [
    { id: "term-rules-nominal-jumla-ismiyyah", category: "Jumla Ismiyyah", categoryArabic: "جُمْلَة اِسْمِيَّة", english: "Nominal sentence", arabic: "جُمْلَة اِسْمِيَّة", extra: "The textbook says it is made up of two slots: مُبْتَدَأ and خَبَر.", exampleArabic: "الرَّجُلُ صَادِقٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-second", category: "Jumla Ismiyyah", categoryArabic: "جُمْلَة اِسْمِيَّة", english: "Second information", arabic: "خَبَرٌ ثَانٍ", extra: "A second خَبَر may follow the مُبْتَدَأ; “and” can be added in translation.", exampleArabic: "اللَّهُ غَفُورٌ رَحِيمٌ", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-naqis", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Auxiliary verb", arabic: "فِعْلٌ نَاقِصٌ", extra: "An auxiliary verb which precedes a جُمْلَة اِسْمِيَّة.", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-kana", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Was", arabic: "كَانَ", extra: "كَانَ changes a جُمْلَة اِسْمِيَّة to the past tense and is translated “was.”", exampleArabic: "كَانَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-laysa", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Is / are not", arabic: "لَيْسَ", extra: "لَيْسَ changes a جُمْلَة اِسْمِيَّة into the present negative.", exampleArabic: "لَيْسَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-kana", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Subject of كَانَ", arabic: "اِسْمُ كَانَ", extra: "The original مُبْتَدَأ is called اِسْمُ كَانَ and remains مَرْفُوعٌ.", exampleArabic: "كَانَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-kana", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Information of كَانَ", arabic: "خَبَرُ كَانَ", extra: "The original خَبَر is called خَبَرُ كَانَ and becomes مَنْصُوبٌ.", exampleArabic: "كَانَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-laysa", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Subject of لَيْسَ", arabic: "اِسْمُ لَيْسَ", extra: "The original مُبْتَدَأ is called اِسْمُ لَيْسَ and remains مَرْفُوعٌ.", exampleArabic: "لَيْسَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-laysa", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Information of لَيْسَ", arabic: "خَبَرُ لَيْسَ", extra: "The original خَبَر is called خَبَرُ لَيْسَ and becomes مَنْصُوبٌ.", exampleArabic: "لَيْسَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-mushabbah", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Particle which resembles a verb", arabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", extra: "A particle which precedes a جُمْلَة اِسْمِيَّة.", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-inna", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Indeed", arabic: "إِنَّ", extra: "إِنَّ adds emphasis and is translated “indeed,” “surely,” or “certainly.”", exampleArabic: "إِنَّ اللَّهَ غَفُورٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-inna", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Subject of إِنَّ", arabic: "اِسْمُ إِنَّ", extra: "The original مُبْتَدَأ becomes اِسْمُ إِنَّ and is مَنْصُوبٌ.", exampleArabic: "إِنَّ اللَّهَ غَفُورٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-inna", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Information of إِنَّ", arabic: "خَبَرُ إِنَّ", extra: "The original خَبَر becomes خَبَرُ إِنَّ and remains مَرْفُوعٌ.", exampleArabic: "إِنَّ اللَّهَ غَفُورٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-dameer", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Pronoun", arabic: "ضَمِيرٌ", extra: "The plural is ضَمَائِرُ; a pronoun can replace an اِسْمٌ ظَاهِرٌ.", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-zahir", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Regular noun (not a pronoun)", arabic: "اِسْمٌ ظَاهِرٌ", extra: "A regular noun which can be replaced by a ضَمِيرٌ.", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-dameer-bariz", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Visible pronoun", arabic: "ضَمِيرٌ بَارِزٌ", extra: "A pronoun visible at the end of كَانَ or لَيْسَ.", exampleArabic: "كُنْتُ", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-dameer-mustatir", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Hidden pronoun", arabic: "ضَمِيرٌ مُسْتَتِرٌ", extra: "A pronoun without a visible form at the end of كَانَ or لَيْسَ.", exampleArabic: "كَانَ (هُوَ)", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-nominal-lam-ibtida", category: "Jumla Ismiyyah · Emphasis", categoryArabic: "قَوَاعِدُ إِضَافِيَّةٌ", english: "Lām of initiation", arabic: "لَامُ الِابْتِدَاءِ", extra: "A non-governing emphasis lām in the source’s nominal-sentence patterns. When it precedes a word with الـ, the alif of the article is omitted in writing. FSTU Arabic (2024), pp. 74–76.", difficulty: "intermediate", tags: ["grammar-terms", "rules", "unit-2"] },
    { id: "term-nominal-lam-muzahliqa", category: "Jumla Ismiyyah · Emphasis", categoryArabic: "قَوَاعِدُ إِضَافِيَّةٌ", english: "Lām moved into the predicate", arabic: "اللَّامُ الْمُزَحْلَقَةُ", extra: "A non-governing emphasis lām used with خَبَرُ إِنَّ. FSTU Arabic (2024), pp. 76–77.", difficulty: "intermediate", tags: ["grammar-terms", "rules", "unit-2"] },
    { id: "term-nominal-ma-mushabbaha", category: "Jumla Ismiyyah · Negation", categoryArabic: "أَدَوَاتُ النَّفْيِ", english: "Mā resembling laysa", arabic: "مَا الْمُشَبَّهَةُ بِلَيْسَ", extra: "The source names the negative particle that resembles لَيْسَ and uses it with a nominal sentence.", difficulty: "advanced", tags: ["grammar-terms", "rules", "unit-2"] },
    { id: "term-nominal-harf-nafy", category: "Jumla Ismiyyah · Negation", categoryArabic: "أَدَوَاتُ النَّفْيِ", english: "Negative particle", arabic: "حَرْفُ نَفْيٍ", extra: "The Tarkīb label the source assigns to مَا in the pattern مَا كَانَ.", difficulty: "intermediate", tags: ["grammar-terms", "rules", "unit-2"] },
    { id: "term-nominal-ism-ma", category: "Jumla Ismiyyah · Negation", categoryArabic: "أَدَوَاتُ النَّفْيِ", english: "Subject of mā", arabic: "اِسْمُ مَا", extra: "The source summary groups this subject role with اِسْمُ كَانَ and اِسْمُ لَيْسَ; it is مَرْفُوعٌ. FSTU Arabic (2024), Unit 2 Section 1 summary, p. 81.", difficulty: "intermediate", tags: ["grammar-terms", "rules", "unit-2"] },
    { id: "term-nominal-khabar-ma", category: "Jumla Ismiyyah · Negation", categoryArabic: "أَدَوَاتُ النَّفْيِ", english: "Information of mā", arabic: "خَبَرُ مَا", extra: "The source summary groups this predicate role with خَبَرُ كَانَ and خَبَرُ لَيْسَ; it is مَنْصُوبٌ. FSTU Arabic (2024), Unit 2 Section 1 summary, p. 81.", difficulty: "intermediate", tags: ["grammar-terms", "rules", "unit-2"] }
  ].map(term => {
    if (term.id === "term-rules-nominal-dameer-bariz" || term.id === "term-rules-nominal-dameer-mustatir") {
      return {
        ...term,
        sourceReference: "Earlier-edition source: FSTU Nahw, Unit 2 Section 1 pronoun supplement, p. 42. FSTU Arabic (2024) has a later pronoun forms section, but is not the source for this retained role-specific term record."
      };
    }
    if (term.id === "term-rules-nominal-dameer" || term.id === "term-rules-nominal-ism-zahir") {
      return {
        ...term,
        sourceReference: "Earlier-edition source: FSTU Nahw, Unit 2 Section 1 pronoun supplement, p. 38. FSTU Arabic (2024) has a later pronoun forms section, but is not the source for this retained role-specific term record."
      };
    }
    const scope = nominalTermSources[term.id]
      || (term.id === "term-nominal-lam-ibtida" ? "Unit 2 Section 1 Part 2, pp. 74–76" : "Unit 2 Section 1 Part 2, pp. 76–77");
    return {
      ...term,
      sourceReference: `Concept mapping: FSTU Arabic, First Edition, Third Print (2024), ${scope}.${nominalSummaryTermIds.has(term.id) ? " Summary occurrence: Unit 2 Section 1, p. 81." : ""} This terminology card paraphrases the mapped rule; it is not a quotation.`
    };
  }),
  agreementTable: {
    curriculumPartId: "supplement-pronouns",
    className: "nominal-pronoun-table",
    caption: "Legacy FSTU Nahw composite table (earlier edition, pp. 39, 41, 43), combining مُبْتَدَأ, اِسْمُ كَانَ / لَيْسَ, and اِسْمُ إِنَّ roles. For the 2024 source-ordered tables, see Rules → Personal Pronouns, Parts 1–3.",
    headers: ["صِيغَة / Person", "ضَمِيرُ الْمُبْتَدَأ", "كَانَ / لَيْسَ + ضَمِير", "ضَمِيرُ اِسْمِ إِنَّ (attached)"],
    rows: [
      ["الْغَائِبُ · m/s", "هُوَ", "كَانَ (هُوَ) / لَيْسَ (هُوَ)", "ـهُ → إِنَّهُ"],
      ["الْغَائِبَانِ · m/d", "هُمَا", "كَانَا (ا) / لَيْسَا (ا)", "ـهُمَا → إِنَّهُمَا"],
      ["الْغَائِبُونَ · m/p", "هُمْ", "كَانُوا (و) / لَيْسُوا (و)", "ـهُمْ → إِنَّهُمْ"],
      ["الْغَائِبَةُ · f/s", "هِيَ", "كَانَتْ (هِيَ) / لَيْسَتْ (هِيَ)", "ـهَا → إِنَّهَا"],
      ["الْغَائِبَتَانِ · f/d", "هُمَا", "كَانَتَا (ا) / لَيْسَتَا (ا)", "ـهُمَا → إِنَّهُمَا"],
      ["الْغَائِبَاتُ · f/p", "هُنَّ", "كُنَّ (نَّ) / لَسْنَ (نَ)", "ـهُنَّ → إِنَّهُنَّ"],
      ["الْمُخَاطَبُ · m/s", "أَنْتَ", "كُنْتَ (تَ) / لَسْتَ (تَ)", "ـكَ → إِنَّكَ"],
      ["الْمُخَاطَبَانِ · m/d", "أَنْتُمَا", "كُنْتُمَا (تُمَا) / لَسْتُمَا (تُمَا)", "ـكُمَا → إِنَّكُمَا"],
      ["الْمُخَاطَبُونَ · m/p", "أَنْتُمْ", "كُنْتُمْ (تُمْ) / لَسْتُمْ (تُمْ)", "ـكُمْ → إِنَّكُمْ"],
      ["الْمُخَاطَبَةُ · f/s", "أَنْتِ", "كُنْتِ (تِ) / لَسْتِ (تِ)", "ـكِ → إِنَّكِ"],
      ["الْمُخَاطَبَتَانِ · f/d", "أَنْتُمَا", "كُنْتُمَا (تُمَا) / لَسْتُمَا (تُمَا)", "ـكُمَا → إِنَّكُمَا"],
      ["الْمُخَاطَبَاتُ · f/p", "أَنْتُنَّ", "كُنْتُنَّ (تُنَّ) / لَسْتُنَّ (تُنَّ)", "ـكُنَّ → إِنَّكُنَّ"],
      ["الْمُتَكَلِّمُ · s", "أَنَا", "كُنْتُ (تُ) / لَسْتُ (تُ)", "ـنِي → إِنِّي / إِنَّنِي"],
      ["الْمُتَكَلِّمُونَ · p", "نَحْنُ", "كُنَّا (نَا) / لَسْنَا (نَا)", "ـنَا → إِنَّنَا"]
    ]
  },
  referenceTables: [{
    curriculumPartId: "part-1",
    className: "nominal-agreement-table",
    caption: "Adjective-predicate agreement across the six masculine/feminine number forms, FSTU Arabic (2024), Unit 2 Section 1 Part 1, p. 63.",
    headers: ["Gender and number", "مُبْتَدَأ", "خَبَر"],
    rows: [
      ["Masculine · singular", "الرَّجُلُ", "صَادِقٌ"],
      ["Masculine · dual", "الرَّجُلَانِ", "صَادِقَانِ"],
      ["Masculine · plural", "الرِّجَالُ", "صَادِقُونَ"],
      ["Feminine · singular", "الأُخْتُ", "صَادِقَةٌ"],
      ["Feminine · dual", "الأُخْتَانِ", "صَادِقَتَانِ"],
      ["Feminine · plural", "الأَخَوَاتُ", "صَادِقَاتٌ"]
    ]
  }, {
    curriculumPartId: "part-2",
    className: "nominal-participle-predicate-table",
    caption: "Predicate participles and their present-continuous / near-future readings. FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 80.",
    headers: ["Predicate type", "Present continuous", "Near future", "Source form"],
    rows: [
      ["اِسْمُ الْفَاعِلِ", "…ing · drinking", "going to … · going to drink", "شَارِبٌ"],
      ["اِسْمُ الْمَفْعُولِ", "being … · being drunk", "will be … · will be drunk", "مَشْرُوبٌ"]
    ]
  }],
  examples: withLegacySourceCitations(examples),
  commonMistakes,
  flashcards: addCurrentEditionConceptMappings(withLegacySourceCitations(flashcards).map(card => {
    const sourceId = card.id.replace("nominal-sentence-mastery-fc-", "");
    if (!nominalPartOneCurrentEditionCardIds.has(sourceId)) return card;
    return {
      ...card,
      sourceReference: `${card.sourceReference} Current-edition concept mapping: FSTU Arabic (2024), Unit 2 Section 1 Part 1, p. 63.`
    };
  }), nominalCurrentEditionCardReferences, card => card.id.replace("nominal-sentence-mastery-fc-", "")),
  quiz: addCurrentEditionConceptMappings(withLegacySourceCitations(quiz), nominalCurrentEditionQuizReferences)
};
