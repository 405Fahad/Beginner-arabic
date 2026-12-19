import * as expansion2024 from "./phrases-2024-expansion.js";
import * as fullBook from "./phrases-full-book-expansion.js";

// Phrases curriculum: FSTU Arabic (2024) content plus explicitly labeled legacy supplements.
// Keep existing card IDs stable for saved progress.
const sourceRanges = {
  "Introduction and phrase classification": "p. 136",
  "Part 1: Descriptive Phrases": "pp. 137–146",
  "Part 2: Demonstrative Phrases": "pp. 147–152",
  "Part 3: Conjunction Phrases": "pp. 153–173",
  "Part 4: Appositive Phrases": "pp. 174–175",
  "Part 5: Possessive Phrases": "pp. 176–195",
  "Part 6 — Number Phrases": "pp. 196–220",
  "Nested Phrases": "pp. 221–229",
  "Completion of the إِعْرَاب Chart": "pp. 230–233",
  "Section 2: Prepositional Phrases": "pp. 242–295"
};
const partSourceRanges = {
  introduction: "Introduction, p. 136",
  "part-1": "Part 1, pp. 137–146",
  "part-2": "Part 2, pp. 147–152",
  "part-3": "Part 3, pp. 153–173",
  "part-4": "Part 4, pp. 174–175",
  "part-5": "Part 5, pp. 176–195",
  "part-6": "Part 6, pp. 196–220",
  "part-6-1-2": "Part 6, pp. 197–198",
  "part-6-3-10": "Part 6, pp. 198–202",
  "part-6-11-19": "Part 6, pp. 203–205",
  "part-6-tens": "Part 6, pp. 206–208",
  "part-6-compounds": "Part 6, pp. 209–216",
  "part-6-ordinals": "Part 6, pp. 217–220",
  "supplement-nested-phrases": "Supplement, pp. 221–229",
  "supplement-irab": "Supplement, pp. 230–233",
  "section-2": "pp. 242–295",
  "s2-introduction": "Introduction, pp. 242–245",
  "s2-part-1": "Part 1, pp. 246–271",
  "s2-part-2": "Part 2, pp. 272–281",
  "s2-supplement": "Supplement and summary, pp. 282–295"
};
const currentEditionCitation = text => text
  .replace(/\s*\(?\bpp?\.\s*\d+(?:[–-]\d+)?\)?\.?/g, "")
  .replace(/\b(?:on|at)\s*$/i, "")
  .trim();
const baseQuizParts = {
  "u3-q1": "introduction", "u3-q2": "introduction",
  "u3-q3": "part-1", "u3-q4": "part-1", "u3-q5": "part-1",
  "u3-q6": "part-2", "u3-q7": "part-2", "u3-q8": "part-2",
  "u3-q9": "part-3", "u3-q10": "part-3",
  "u3-q11": "part-4", "u3-q12": "part-4",
  "u3-q13": "part-5", "u3-q14": "part-5", "u3-q18": "introduction"
};
const baseQuizPages = { "u3-q13": 176, "u3-q14": 176 };
const baseCardPages = {
  "app-definition": 174, "app-mubdal": 174, "app-badal": 174,
  "app-tabic": 174, "app-punctuation": 174, "app-slot": 174,
  "app-example": 174, "app-irab": 174, "app-tarkib": 174,
  "app-phrase-vs-slot": 174,
  "poss-definition": 176, "poss-mudaf": 176, "poss-mudaf-ilayh": 176,
  "poss-al-tanwin": 176, "poss-noon": 182, "poss-nontabic": 176,
  "poss-translation": 177, "poss-of": 177, "poss-definiteness": 177,
  "poss-nested": 181
};
const referenceForPart = partId => {
  const section = partId.startsWith("s2-") || partId === "section-2" ? "Section 2" : "Section 1";
  const detail = partSourceRanges[partId] || "pp. 135–240";
  return `FSTU Arabic, First Edition, Third Print (2024), Unit 3 ${section}, ${detail}.`;
};
const legacyExampleReferences = {
  "u3-ex-introduction": "FSTU Nahw, First Edition (August 2026), Unit 3 Introduction, p. 64. Supplemental legacy example; not FSTU Arabic (2024).",
  "u3-ex-descriptive": "FSTU Nahw, First Edition (August 2026), Unit 3 Part 1 — Descriptive Phrases, p. 66. Supplemental legacy example; not FSTU Arabic (2024).",
  "u3-ex-demonstrative": "FSTU Nahw, First Edition (August 2026), Unit 3 Part 2 — Demonstrative Phrases, p. 68. Supplemental legacy example; not FSTU Arabic (2024).",
  "u3-ex-conjunction": "FSTU Nahw, First Edition (August 2026), Unit 3 Part 3 — Conjunction Phrases, p. 70. Supplemental legacy example; not FSTU Arabic (2024).",
  "u3-ex-possessive": "FSTU Nahw, First Edition (August 2026), Unit 3 Part 5 — Possessive Phrases, p. 73. Supplemental legacy example; not FSTU Arabic (2024)."
};
const sourceForExample = example => {
  if (example.curriculumPartId === "s2-introduction") {
    return `FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 2, p. ${example.page}.`;
  }
  if (example.id === "u3-ex-appositive") {
    return "FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 4, p. 174.";
  }
  return legacyExampleReferences[example.id] || referenceForPart(example.curriculumPartId);
};
const groups = [
  ["Introduction and phrase classification", [
    ["intro-definition", "Define a phrase as the textbook does.", "A phrase is two words joined together to take the place of a slot.", "جَاءَ الْوَلَدُ الصَّالِحُ — [the pious boy] came.", "beginner"],
    ["intro-subslots", "In جَاءَ الْوَلَدُ الصَّالِحُ, what is the phrase doing?", "The slot of the فَاعِل consists of two sub-slots: الْوَلَدُ and الصَّالِحُ.", "The two words together mean “the pious boy.”", "beginner"],
    ["intro-types", "What two phrase types does the book distinguish?", "A تَابِع phrase and a Non-تَابِع phrase.", "The distinction depends on the إِعْرَاب of the second word.", "beginner"],
    ["intro-tabic", "What makes a phrase تَابِع?", "The إِعْرَاب of the second word matches the first.", "Descriptive, demonstrative, conjunction, and appositive phrases are listed as تَابِع phrases.", "beginner"],
    ["intro-nontabic", "What makes a phrase Non-تَابِع?", "The second word has its own rule and does not have to match the first word’s إِعْرَاب.", "Possessive and prepositional phrases are listed as Non-تَابِع phrases.", "beginner"],
    ["intro-first-irab", "How is the إِعْرَاب of a phrase’s first word determined?", "By the first word’s slot in the sentence.", "The phrase’s internal pattern does not decide the first word’s sentence slot.", "intermediate"],
    ["intro-second-irab", "In a تَابِع phrase, how does the second word’s إِعْرَاب relate to the first?", "It matches the first word’s إِعْرَاب.", "A Non-تَابِع phrase instead follows its own stated rule.", "intermediate"],
    ["intro-slot", "Can a phrase occupy a main sentence slot?", "Yes. The two words can together take the place of one slot.", "Do not count both words as separate main slots just because they have internal roles.", "intermediate"]
  ]],
  ["Part 1: Descriptive Phrases", [
    ["desc-definition", "What is a descriptive phrase?", "One word, the adjective, describes another word, the noun.", "عَبْدٌ صَالِحٌ — pious servant.", "beginner"],
    ["desc-manut", "What is the مَنْعُوْت?", "The noun being described.", "In عَبْدٌ صَالِحٌ, عَبْدٌ is the مَنْعُوْت.", "beginner"],
    ["desc-naat", "What is the نَعْت?", "The adjective that describes the noun.", "In عَبْدٌ صَالِحٌ, صَالِحٌ is the نَعْت.", "beginner"],
    ["desc-tabic", "Is the مَنْعُوْت–نَعْت construction تَابِع?", "Yes. The book classifies it as a تَابِع phrase.", "The نَعْت matches the مَنْعُوْت in إِعْرَاب.", "beginner"],
    ["desc-ding", "In which characteristics must the نَعْت agree with the مَنْعُوْت?", "In all of DING: Definiteness, إِعْرَاب, Number, and Gender.", "The second three characteristics are required in addition to matching إِعْرَاب.", "intermediate"],
    ["desc-d", "What does D stand for in DING when comparing a مَنْعُوْت and نَعْت?", "Definiteness.", "The book’s chart compares مَعْرِفَة and نَكِرَة.", "beginner"],
    ["desc-i", "What does I stand for in DING?", "إِعْرَاب.", "The نَعْت matches the مَنْعُوْت in مَرْفُوع, مَنْصُوب, or مَجْرُور as applicable.", "beginner"],
    ["desc-n", "What does N stand for in DING?", "Number: مُفْرَد, مُثَنَّى, or مَجْمُوع.", "The adjective follows the noun’s number, subject to the book’s non-human and broken-human plural rules.", "beginner"],
    ["desc-g", "What does G stand for in DING?", "Gender: مُذَكَّر or مُؤَنَّث.", "The adjective follows the noun’s gender, subject to the non-human plural rule.", "beginner"],
    ["desc-nonhuman", "How may a plural of non-human nouns be treated grammatically?", "As singular and feminine.", "The book names these جَمْعُ غَيْرِ الْعُقَلَاءِ and says a خَبَر, نَعْت, or فِعْل may be singular feminine.", "advanced"],
    ["desc-translation", "How is a نَعْت–مَنْعُوْت phrase usually translated, and what does the source note for a proper noun?", "Usually translate the نَعْت before the مَنْعُوت; when the مَنْعُوت is a proper noun, the نَعْت may be translated after it.", "Compare عَبْدٌ صَالِحٌ → “pious servant” with the proper-name example on p. 140.", "intermediate"],
    ["desc-tarkib", "Tarkīb: label عَبْدٌ صَالِحٌ internally.", "عَبْدٌ: مَنْعُوْت; صَالِحٌ: نَعْت. Together they form one descriptive phrase.", "This internal phrase can then occupy one sentence slot.", "intermediate"]
  ]],
  ["Part 2: Demonstrative Phrases", [
    ["dem-definition", "What is a demonstrative phrase?", "A phrase in which a demonstrative pronoun points to another word.", "هَذَا الرَّجُلُ — this man.", "beginner"],
    ["dem-ism", "What is اِسْمُ الْإِشَارَة?", "The demonstrative pronoun.", "In هَذَا الرَّجُلُ, هَذَا is اِسْمُ الْإِشَارَة.", "beginner"],
    ["dem-mushar", "What is مُشَار إِلَيْهِ?", "The thing being pointed at.", "In هَذَا الرَّجُلُ, الرَّجُلُ is مُشَار إِلَيْهِ.", "beginner"],
    ["dem-twelve", "How many أَسْمَاءُ الْإِشَارَة are given in the textbook table?", "Twelve: six for things close and six for things far away.", "The forms are arranged by gender and number on p. 67.", "beginner"],
    ["dem-near", "What term names the demonstratives used for things close?", "أَسْمَاءُ الْإِشَارَة لِلْقَرِيب.", "The table provides masculine and feminine singular, dual, and plural forms.", "intermediate"],
    ["dem-far", "What term names the demonstratives used for things far away?", "أَسْمَاءُ الْإِشَارَة لِلْبَعِيد.", "The table provides masculine and feminine singular, dual, and plural forms.", "intermediate"],
    ["dem-near-m", "Give the close masculine singular, dual, and plural forms.", "هَذَا، هَذَانِ، هَؤُلَاءِ — this, these, these.", "Forms shown in the textbook table. p. 67.", "intermediate"],
    ["dem-near-f", "Give the close feminine singular, dual, and plural forms.", "هَذِهِ، هَاتَانِ، هَؤُلَاءِ — this, these, these.", "Forms shown in the textbook table. p. 67.", "intermediate"],
    ["dem-far-m", "Give the far masculine singular, dual, and plural forms.", "ذَلِكَ، ذَانِكَ، أُولَئِكَ — that, those, those.", "Forms shown in the textbook table. p. 67.", "intermediate"],
    ["dem-far-f", "Give the far feminine singular, dual, and plural forms.", "تِلْكَ، تَانِكَ، أُولَئِكَ — that, those, those.", "Forms shown in the textbook table. p. 67.", "intermediate"],
    ["dem-rules", "What does the textbook say about أَسْمَاءُ الْإِشَارَة?", "They are مَعْرِفَة and generally مَبْنِي; the dual forms are مُعْرَب.", "The demonstrative dual forms decline like مُثَنَّى nouns. pp. 147–148.", "intermediate"],
    ["dem-agreement", "What rules apply to the مُشَار إِلَيْهِ in a demonstrative phrase?", "It must have الـ; the two elements agree in DING, though a مَبْنِي demonstrative does not visibly change its ending.", "هَذَا الْقُرْآنُ: هَذَا is اِسْمُ الْإِشَارَة; الْقُرْآنُ is مُشَار إِلَيْهِ. pp. 148, 151.", "advanced"]
  ]],
  ["Part 3: Conjunction Phrases", [
    ["conj-definition", "What is a conjunctive phrase?", "A phrase in which a conjunction links two words.", "خَالِدٌ وَأَحْمَدُ — Khalid and Ahmad.", "beginner"],
    ["conj-elements", "Name the three elements of the conjunctive phrase.", "مَعْطُوف عَلَيْهِ, حَرْفُ عَطْف, and مَعْطُوف.", "They occur as word before, conjunction, word after.", "beginner"],
    ["conj-before", "What is مَعْطُوف عَلَيْهِ?", "The word before the حَرْفُ الْعَطْف.", "In خَالِدٌ وَأَحْمَدُ, خَالِدٌ is مَعْطُوف عَلَيْهِ.", "beginner"],
    ["conj-particle", "What is حَرْفُ عَطْف?", "The conjunction particle linking the two words.", "In خَالِدٌ وَأَحْمَدُ, وَ is حَرْفُ عَطْف.", "beginner"],
    ["conj-after", "What is مَعْطُوف?", "The word after the حَرْفُ الْعَطْف.", "In خَالِدٌ وَأَحْمَدُ, أَحْمَدُ is مَعْطُوف.", "beginner"],
    ["conj-tabic", "How are مَعْطُوف and مَعْطُوف عَلَيْهِ related?", "They form a تَابِع phrase.", "The second element follows the first in إِعْرَاب.", "intermediate"],
    ["conj-wa", "What does وَ mean in the textbook’s conjunction list?", "And.", "مُحَمَّدٌ وَأَحْمَدُ — Muhammad and Ahmad. p. 69.", "beginner"],
    ["conj-fa", "What does فَ mean in the textbook’s conjunction list?", "Then, with an immediate sequence.", "The book contrasts it with ثُمَّ. p. 69.", "intermediate"],
    ["conj-thumma", "What does ثُمَّ mean in the textbook’s conjunction list?", "Then, with a delayed sequence.", "الْعِلْمُ ثُمَّ الْعَمَلُ — knowledge then practice. p. 69.", "intermediate"],
    ["conj-aw", "What does أَوْ mean?", "Or.", "مُؤْمِنٌ أَوْ كَافِرٌ — a believer or disbeliever. p. 69.", "beginner"],
    ["conj-multiple", "How are multiple مَعْطُوف elements punctuated and translated?", "In Arabic, each is preceded by وَ. In English, “and” is used only before the last; earlier وَ elements become commas.", "جَاءَ خَالِدٌ وَأَحْمَدُ وَزَيْدٌ — Khalid, Ahmad and Zaid came. p. 70.", "advanced"],
    ["conj-tarkib", "Tarkīb: label خَالِدٌ وَأَحْمَدُ internally.", "خَالِدٌ: مَعْطُوف عَلَيْهِ; وَ: حَرْفُ عَطْف; أَحْمَدُ: مَعْطُوف. Together, the phrase fills one slot.", "The example sentence جَاءَ خَالِدٌ وَأَحْمَدُ places the phrase in the فَاعِل slot. p. 70.", "advanced"]
  ]],
  ["Part 4: Appositive Phrases", [
    ["app-definition", "What is an appositive phrase?", "The second noun gives more information regarding the first.", "أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا — Allah sent the Prophet Muhammad. p. 174.", "beginner"],
    ["app-mubdal", "What is مُبْدَل مِنْه?", "The word regarding which more information is being given.", "In النَّبِيَّ مُحَمَّدًا, النَّبِيَّ is مُبْدَل مِنْه. p. 174.", "beginner"],
    ["app-badal", "What is بَدَل?", "The word that gives more information regarding the مُبْدَل مِنْه.", "In النَّبِيَّ مُحَمَّدًا, مُحَمَّدًا is بَدَل. p. 174.", "beginner"],
    ["app-tabic", "What is the textbook’s rule for بَدَل and مُبْدَل مِنْه?", "They form a تَابِع phrase and agree in إِعْرَاب.", "The book labels النَّبِيَّ / مُحَمَّدًا this way. p. 174.", "intermediate"],
    ["app-punctuation", "How is an appositive phrase usually punctuated in English?", "With commas.", "The textbook says it is usually punctuated with commas. p. 174.", "beginner"],
    ["app-slot", "Which main sentence slots can an appositive phrase occupy?", "Any main slot of a sentence.", "The phrase keeps its internal roles while the complete phrase fills the sentence slot.", "intermediate"],
    ["app-example", "In أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا, what does مُحَمَّدًا identify?", "It gives more information regarding النَّبِيَّ: the Prophet is Muhammad.", "The English rendering is “Allah sent the Prophet, Muhammad.” p. 174.", "intermediate"],
    ["app-irab", "If an appositive phrase is in a مَنْصُوب slot, what happens to the بَدَل?", "As a تَابِع, it matches the مُبْدَل مِنْه in إِعْرَاب.", "In the source's example أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا, النَّبِيَّ is مُبْدَل مِنْه and مُحَمَّدًا is بَدَل. p. 174.", "advanced"],
    ["app-tarkib", "Tarkīb: label النَّبِيَّ مُحَمَّدًا in أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا.", "النَّبِيَّ: مُبْدَل مِنْه; مُحَمَّدًا: بَدَل. The phrase occupies the مَفْعُول بِهِ slot.", "This preserves both the internal phrase roles and the phrase’s sentence slot. p. 174.", "advanced"],
    ["app-phrase-vs-slot", "Does each noun in a بَدَل phrase become a separate sentence slot?", "No. The two nouns form a phrase; the phrase can occupy one main slot.", "The source says an appositive phrase can occupy any main sentence slot. p. 174.", "advanced"]
  ]],
  ["Part 5: Possessive Phrases", [
    ["poss-definition", "What is a possessive phrase?", "One word shows possession or ownership of another.", "بَيْتُ الرَّجُلِ — the man’s house. p. 176.", "beginner"],
    ["poss-mudaf", "What is مُضَاف?", "The possessed or owned item.", "In بَيْتُ الرَّجُلِ, بَيْتُ is مُضَاف.", "beginner"],
    ["poss-mudaf-ilayh", "What is مُضَاف إِلَيْهِ?", "The possessor or owner.", "In بَيْتُ الرَّجُلِ, الرَّجُلِ is مُضَاف إِلَيْهِ.", "beginner"],
    ["poss-al-tanwin", "What does the مُضَاف drop?", "It drops اَلْ and تَنْوِين.", "The textbook lists these as rule 1. p. 176.", "intermediate"],
    ["poss-noon", "What happens to the ن of a dual or plural مُضَاف?", "It is dropped.", "The source notes this form of iḍāfa on p. 182.", "intermediate"],
    ["poss-nontabic", "Is a مُضَاف–مُضَاف إِلَيْهِ phrase تَابِع?", "No. It is Non-تَابِع; the مُضَاف إِلَيْهِ is مَجْرُور.", "The second word follows its own rule rather than matching the first. p. 176.", "intermediate"],
    ["poss-translation", "When translating with English ’s, which element is translated first?", "The مُضَاف إِلَيْهِ, then the مُضَاف.", "“The man’s house”: man is translated before house. p. 177.", "intermediate"],
    ["poss-of", "When translating with English “of,” which element is translated first?", "The مُضَاف, then the مُضَاف إِلَيْهِ.", "“The house of the man.” p. 177.", "intermediate"],
    ["poss-definiteness", "What changes in translation depending on the مُضَاف إِلَيْهِ?", "Whether the possessor is مَعْرِفَة or نَكِرَة changes the English translation.", "بَيْتُ الرَّجُلِ: the man’s house; بَيْتُ رَجُلٍ: a man’s house. p. 177.", "advanced"],
    ["poss-nested", "How are the middle words treated in a nested possessive phrase?", "Each middle word is مُضَاف إِلَيْهِ to the previous word and مُضَاف to the next; it is مَجْرُور and has neither اَلْ nor تَنْوِين.", "بَيْتُ أُمِّ صَدِيقِ حَامِدٍ — Hamid’s friend’s mother’s house. p. 181.", "advanced"],
    ["poss-pronoun", "Can a مُضَاف إِلَيْهِ be a pronoun?", "Yes. The earlier FSTU Nahw edition lists attached possessive pronoun forms for singular, dual, and plural persons.", "The suffix table is supplemental material from FSTU Nahw, First Edition (August 2026), Unit 3 Section 1 Part 5, p. 74; it is not presented in FSTU Arabic (2024).", "intermediate"]
  ]],
];

const flashcards = groups.flatMap(([category, rows]) => rows.map(([id, question, answer, context, difficulty]) => ({
  id: `unit3-phrase-${id}`, category, question, answer, context: currentEditionCitation(context), page: baseCardPages[id] || null, difficulty,
  arabic: (context.match(/[\u0600-\u06ff][\u0600-\u06ff\sًٌٍَُِّْٰٓـ،؛؟. ﷺ]+/) || [""])[0].trim(),
  sourceReference: id === "poss-pronoun"
    ? "FSTU Nahw, First Edition (August 2026), Unit 3 Section 1 Part 5, p. 74. Supplementary earlier-edition content, not part of FSTU Arabic (2024)."
    : baseCardPages[id]
      ? `FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1, p. ${baseCardPages[id]}.`
    : `FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1, ${category.replace(/^Part (\d+): /, "Part $1 — ")} (${sourceRanges[category]}).`,
  curriculumPartId: ({
    "Introduction and phrase classification": "introduction",
    "Part 1: Descriptive Phrases": "part-1",
    "Part 2: Demonstrative Phrases": "part-2",
    "Part 3: Conjunction Phrases": "part-3",
    "Part 4: Appositive Phrases": "part-4",
    "Part 5: Possessive Phrases": "part-5"
  })[category]
})));

const terminologyCards = [
  ["tabic", "Phrase Basics", "تَابِع Phrase", "تَابِع", "A phrase in which the إِعْرَاب of the second word matches the first."],
  ["non-tabic", "Phrase Basics", "Non-تَابِع Phrase", "غَيْرُ تَابِع", "A phrase in which the second word has its own rule and need not match the first."],
  ["manut", "Descriptive Phrases", "Noun being described", "مَنْعُوت", "The noun in a descriptive phrase; it is described by the نَعْت."],
  ["naat", "Descriptive Phrases", "Adjective", "نَعْت", "The adjective in a descriptive phrase; it describes the مَنْعُوت."],
  ["nonhuman", "Descriptive Phrases", "Plurals of non-human nouns", "جَمْعُ غَيْرِ الْعُقَلَاءِ", "These may be treated grammatically as singular feminine; the source also notes a plural نَعْت option."],
  ["ism-ishara", "Demonstrative Phrases", "Demonstrative pronoun", "اِسْمُ الْإِشَارَة", "The word used to point to another word in a demonstrative phrase."],
  ["mushar", "Demonstrative Phrases", "Thing being pointed at", "مُشَار إِلَيْهِ", "The word pointed to by اِسْمُ الْإِشَارَة; in this phrase pattern it has الـ."],
  ["near", "Demonstrative Phrases", "Demonstratives for things close", "أَسْمَاءُ الْإِشَارَة لِلْقَرِيب", "The six near forms in the textbook’s demonstrative table."],
  ["far", "Demonstrative Phrases", "Demonstratives for things far away", "أَسْمَاءُ الْإِشَارَة لِلْبَعِيد", "The six far forms in the textbook’s demonstrative table."],
  ["ma-tuf-alayh", "Conjunction Phrases", "Word before the conjunction", "مَعْطُوف عَلَيْهِ", "The word before the حَرْفُ عَطْف."],
  ["harf-atf", "Conjunction Phrases", "Conjunction", "حَرْفُ عَطْف", "The particle that links the مَعْطُوف عَلَيْهِ and مَعْطُوف."],
  ["matuf", "Conjunction Phrases", "Word after the conjunction", "مَعْطُوف", "The word after the حَرْفُ عَطْف; it forms a تَابِع phrase with the first word."],
  ["mubdal", "Appositive Phrases", "First noun in an appositive phrase", "مُبْدَل مِنْه", "The word regarding which more information is being given."],
  ["badal", "Appositive Phrases", "Appositive noun", "بَدَل", "The word that gives more information regarding the مُبْدَل مِنْه."],
  ["mudaf", "Possessive Phrases", "Possessed or owned item", "مُضَاف", "The first word of a possessive phrase; drops الـ and تَنْوِين."],
  ["mudaf-ilayh", "Possessive Phrases", "Possessor or owner", "مُضَاف إِلَيْهِ", "The second word of a possessive phrase; it is مَجْرُور."],
].map(([id, category, english, arabic, extra]) => ({
  id: `term-rules-unit3-${id}`, category, categoryArabic: "الْعِبَارَاتُ",
  english, arabic,
  extra: `${extra} (${({
    "Phrase Basics": "FSTU Arabic 2024, Unit 3 Section 1 Introduction, p. 136",
    "Descriptive Phrases": "FSTU Arabic 2024, Unit 3 Section 1 Part 1, pp. 137–146",
    "Demonstrative Phrases": "FSTU Arabic 2024, Unit 3 Section 1 Part 2, pp. 147–152",
    "Conjunction Phrases": "FSTU Arabic 2024, Unit 3 Section 1 Part 3, pp. 153–173",
    "Appositive Phrases": "FSTU Arabic 2024, Unit 3 Section 1 Part 4, pp. 174–175",
    "Possessive Phrases": "FSTU Arabic 2024, Unit 3 Section 1 Part 5, pp. 176–195"
  })[category]}.)`,
  sourceReference: `FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1, ${category}.`,
  tags: ["grammar-terms", "rules", "phrases", "fstu-arabic-2024"], difficulty: "beginner"
}));

export default {
  id: "unit-3-phrases-mastery",
  subject: "nahw",
  title: "Phrases",
  arabicTitle: "الْعِبَارَاتُ",
  summary: "Study every part and supplement in Unit 3 Section 1, then continue into the separate Section 2 on prepositional phrases.",
  explanation: "FSTU Arabic defines a phrase as two words joined together to take the place of a slot. Its first word receives إِعْرَاب according to its sentence slot. In a تَابِع phrase, the second word matches the first in إِعْرَاب; in a Non-تَابِع phrase, the second word follows its own rule. This course follows Section 1 Introduction and Parts 1–6, its supplements, and the separate Section 2. Unit 3 Section 1 has no Part 7 in this edition.",
  curriculumParts: [
    { id: "introduction", title: "Introduction: Phrases", summary: "Phrase definition, types, and sentence slots.", explanation: "A phrase is two words joined together to take the place of a slot. The first word’s إِعْرَاب depends on its sentence slot. In a تَابِع phrase, the second word matches the first; a Non-تَابِع phrase follows its own rule. (FSTU Arabic, p. 136)" },
    { id: "part-1", title: "Part 1 — Descriptive Phrases", summary: "مَنْعُوت and نَعْت, agreement, omitted nouns, and contextual uses.", explanation: "A descriptive phrase contains a مَنْعُوت and a نَعْت, which agree in DING. This part also distinguishes non-human plurals from human broken plurals, notes that a نَعْت may occur in the plural for a non-human plural, explains when an omitted مَنْعُوت is represented by its نَعْت, and applies descriptive forms to مَفْعُول مُطْلَق. The source distinguishes this DING pattern from مُبْتَدَأ–خَبَر agreement (ING). For the shared agreement foundations, see the separate plural-agreement lesson. (FSTU Arabic, pp. 137–146)" },
    { id: "part-2", title: "Part 2 — Demonstrative Phrases", summary: "اِسْمُ الْإِشَارَة, مُشَار إِلَيْهِ, declension, order, and agreement.", explanation: "The اِسْمُ الْإِشَارَة precedes the noun. Demonstratives are مَعْرِفَة and generally مَبْنِي; the dual forms are مُعْرَب. A مُشَار إِلَيْهِ has الـ and agrees with its demonstrative in DING, with the source's plural-agreement applications. When the following word lacks الـ, the source distinguishes خَبَر—including a proper name such as زَيْدٌ—from a مُشَار إِلَيْهِ. (FSTU Arabic, pp. 147–152)" },
    { id: "part-3", title: "Part 3 — Conjunction Phrases", summary: "Word, phrase, and sentence coordination; polarity and iʿrāb distinctions.", explanation: "The مَعْطُوف follows the iʿrāb of its مَعْطُوف عَلَيْهِ. This part adds إِمَّا, negative and corrective conjunction patterns, multiple/separated/intertwined coordination, and contrasts with a second object, second خَبَر, multiple نَعْت, and مَفْعُول مَعَهُ. The source treats sentence-level connections separately from word-level phrases and notes a consequence use of فَـ. (FSTU Arabic, pp. 153–173)" },
    { id: "part-4", title: "Part 4 — Appositive Phrases", summary: "مُبْدَل مِنْه and بَدَل, agreement, and Tarkīb.", explanation: "The بَدَل gives more information about the مُبْدَل مِنْه. They form a تَابِع phrase and agree in إِعْرَاب. The textbook notes English comma punctuation, that the phrase can occupy any main sentence slot, and that appositive agreement follows iʿrāb rather than the DING comparison used for descriptive and demonstrative phrases. (FSTU Arabic, pp. 174–175)" },
    { id: "part-5", title: "Part 5 — Possessive Phrases", summary: "Core and nested idāfa, الأَسْمَاءُ الْخَمْسَة, and adjective-like uses.", explanation: "The مُضَاف drops الـ and تَنْوِين; a dual or plural مُضَاف drops ن, and the مُضَاف إِلَيْهِ is مَجْرُور. This part adds the source's special forms for الأَسْمَاءُ الْخَمْسَة and فَم, then the full masculine/feminine paradigm and adjectival/direct-slot uses of ذُو. On p. 179, the source shows a comparative مَفْعُول مُطْلَق phrase with a مُضَاف مَصْدَر, commonly on the pattern فِعْلَة. مِثْل can be a نَعْت when it agrees in إِعْرَاب with a preceding نَكِرَة; it is a direct sentence slot when no نَكِرَة precedes it or when a preceding نَكِرَة does not agree with it in إِعْرَاب; it can also be مَفْعُول مُطْلَق. The source gives أَمْثَال when its مَنْعُوت is plural. غَيْر can mean a negative prefix with an adjectival complement or “other than” with a noun complement; سِوَى's complement is a noun. Their direct-slot, exclusion, and حَصْر uses remain distinct. (FSTU Arabic, pp. 176–195)" },
    ...fullBook.curriculumParts.map(part => ({
      ...part,
      explanation: part.id === "part-6" ? "Numbers follow different counted-noun and gender patterns by group. Study 1–2, 3–10, 11–19, tens, compound numbers, and ordinals in separate mini-lessons while keeping the textbook's original Part 6 numbering. (FSTU Arabic, pp. 196–220)" : part.summary,
      ...(part.id === "s2-introduction" ? { explanation: "The source calls this a Prepositional Phrase and classifies شبه الجملة by whether its head is a ظَرْف noun or a حَرْف جَار particle. The ظَرْف is مُضَاف to its following noun; a particle governs a مَجْرُور noun. The source also gives twelve ظَرْف forms, nine particles, and their attachment/pronunciation notes. (FSTU Arabic, pp. 242–245)" } : {})
    }))
  ],
  sourceReferences: ["FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Introduction and Parts 1–6 (pp. 135–220), Nested Phrases and completion of the إِعْرَاب chart (pp. 221–240), and Section 2 Prepositional Phrases (pp. 241–295). Explanations are paraphrased; teaching examples are source-checked or independently composed; source exercise sets are not reproduced."],
  agreementTable: {
    curriculumPartId: "part-2",
    caption: "The twelve near and far أَسْمَاءُ الْإِشَارَة forms from FSTU Arabic (2024), p. 147.",
    headers: ["Gender and number", "Close", "Far", "Meaning"],
    rows: [
      ["Masculine singular", "هَذَا", "ذَلِكَ", "this / that"],
      ["Masculine dual", "هَذَانِ", "ذَانِكَ", "these / those"],
      ["Masculine plural", "هَؤُلَاءِ", "أُولَئِكَ", "these / those"],
      ["Feminine singular", "هَذِهِ", "تِلْكَ", "this / that"],
      ["Feminine dual", "هَاتَانِ", "تَانِكَ", "these / those"],
      ["Feminine plural", "هَؤُلَاءِ", "أُولَئِكَ", "these / those"]
    ]
  },
  referenceTables: [
    {
      curriculumPartId: "part-1",
      caption: "Study summary paraphrased from FSTU Arabic (2024), pp. 141–142. The non-human plural adjective option is occasional; it does not replace the common feminine singular pattern.",
      headers: ["Plural class", "Agreement described by the source", "Roles and notes"],
      rows: [
        ["Human plurals", "DING: definiteness, iʿrāb, number, and gender.", "The p. 142 recap contrasts this with the non-human plural pattern."],
        ["Non-human plurals", "Commonly singular feminine agreement.", "Applies to predicate, adjective, or verb; a plural adjective may also appear sometimes (p. 141)."],
        ["Human broken plurals", "Singular masculine or singular feminine agreement.", "Applies to predicate, adjective, or verb; see the four p. 142 verb examples below."]
      ]
    },
    {
      curriculumPartId: "part-3",
      caption: "FSTU Arabic (2024), p. 162 recap: compare the coordinated items by connector and polarity. Arabic examples follow the printed chart.",
      headers: ["Meaning", "Printed example", "First item", "Second item"],
      rows: [
        ["and", "جَاءَ زَيْدٌ وَخَالِدٌ", "Affirmative", "Affirmative"],
        ["then", "جَاءَ زَيْدٌ فَخَالِدٌ", "Affirmative", "Affirmative"],
        ["then", "جَاءَ زَيْدٌ ثُمَّ خَالِدٌ", "Affirmative", "Affirmative"],
        ["either … or", "جَاءَ زَيْدٌ أَوْ خَالِدٌ", "Affirmative", "Affirmative"],
        ["either … or", "جَاءَ إِمَّا زَيْدٌ وَإِمَّا خَالِدٌ", "Affirmative", "Affirmative"],
        ["not", "جَاءَ زَيْدٌ لَا خَالِدٌ", "Affirmative", "Negative"],
        ["neither … nor", "مَا جَاءَ زَيْدٌ وَلَا خَالِدٌ", "Negative", "Negative"],
        ["neither … nor", "زَيْدٌ لَا قَائِمٌ وَلَا جَالِسٌ", "Negative", "Negative"],
        ["rather, but", "مَا جَاءَ زَيْدٌ بَلْ خَالِدٌ", "Negative", "Affirmative"],
        ["rather, but", "مَا جَاءَ زَيْدٌ لَكِنْ خَالِدٌ", "Negative", "Affirmative"]
      ]
    },
    {
      curriculumPartId: "part-3",
      caption: "FSTU Arabic (2024), p. 173 Part 3 summary chart.",
      headers: ["Summary item", "Source description"],
      rows: [
        ["حَرْفُ عَطْف", "Conjunction: وَ، فَ، ثُمَّ، أَوْ، إِمَّا، لَا، وَلَا، بَلْ، لَكِنْ"],
        ["مَعْطُوف عَلَيْهِ", "The word before the conjunction"],
        ["مَعْطُوف", "The word after the conjunction; multiple مَعْطُوف agree in iʿrāb"],
        ["مَفْعُول مَعَهُ", "Simultaneously with the subject; مَنْصُوب"],
        ["Separated", "مَعْطُوف عَلَيْهِ and مَعْطُوف"],
        ["Second forms", "خَبَرٌ ثَانٍ and نَعْتٌ ثَانٍ"]
      ]
    },
    {
      curriculumPartId: "part-4",
      caption: "Phrase-identification chart from FSTU Arabic (2024), p. 175. Classify the phrase by its internal cue.",
      headers: ["Diagnostic cue", "Phrase type", "Internal roles"],
      rows: [
        ["Contains a حَرْفُ عَطْف", "Conjunctive phrase", "مَعْطُوف عَلَيْهِ، مَعْطُوف"],
        ["First word is اِسْمُ الْإِشَارَة", "Demonstrative phrase", "اِسْمُ الْإِشَارَة، مُشَار إِلَيْهِ"],
        ["Second word is an adjective", "Descriptive phrase", "مَنْعُوت، نَعْت"],
        ["Second word is a noun", "Appositive phrase", "مُبْدَل مِنْهُ، بَدَل"]
      ]
    },
    {
      curriculumPartId: "part-5",
      caption: "The FSTU Arabic (2024) p. 180 recap groups مَفْعُول مُطْلَق by the form of its مَصْدَر.",
      headers: ["مَصْدَر construction", "Use in the source recap"],
      rows: [
        ["مَصْدَرٌ on its own", "Emphasis"],
        ["مَصْدَرٌ with a نَعْتٌ", "Description of the verb"],
        ["مَصْدَرٌ with a مُضَاف إِلَيْهِ", "Comparison"]
      ]
    },
    {
      curriculumPartId: "part-5",
      caption: "الأَسْمَاءُ الْخَمْسَة as مُضَاف: the source's case-marker table and أَبُو بَكْرٍ forms (FSTU Arabic, 2024, p. 183). The regular ḍamma, fatḥa, and kasra are replaced for easier pronunciation.",
      headers: ["Case", "Marker", "Example with أَب"],
      rows: [
        ["مَرْفُوعٌ · nominative", "وَاو", "أَبُو بَكْرٍ"],
        ["مَنْصُوبٌ · accusative", "أَلِف", "أَبَا بَكْرٍ"],
        ["مَجْرُورٌ · genitive", "يَاء", "أَبِي بَكْرٍ"]
      ]
    },
    {
      curriculumPartId: "part-5",
      caption: "The two forms of فَم in idāfa, from FSTU Arabic (2024), p. 183.",
      headers: ["Case", "Regular form", "Special five-noun form"],
      rows: [
        ["مَرْفُوعٌ · nominative", "فَمُ خَالِدٍ", "فُو خَالِدٍ"],
        ["مَنْصُوبٌ · accusative", "فَمَ خَالِدٍ", "فَا خَالِدٍ"],
        ["مَجْرُورٌ · genitive", "فَمِ خَالِدٍ", "فِي خَالِدٍ"]
      ]
    },
    {
      curriculumPartId: "part-5",
      caption: "The masculine and feminine forms of ذُو across singular, dual, and plural, transcribed from FSTU Arabic (2024), p. 184. Note: The و in أُولُوا and أُولَات is written but not pronounced.",
      headers: ["Gender", "Number / form", "مَرْفُوعٌ", "مَنْصُوبٌ", "مَجْرُورٌ"],
      rows: [
        ["Masculine", "Singular", "ذُو", "ذَا", "ذِي"],
        ["Masculine", "Dual", "ذَوَا", "ذَوَيْ", "ذَوَيْ"],
        ["Masculine", "Plural · ذَوُو / ذَوِي", "ذَوُو", "ذَوِي", "ذَوِي"],
        ["Masculine", "Plural · أُولُو / أُولِي", "أُولُو", "أُولِي", "أُولِي"],
        ["Feminine", "Singular", "ذَاتٌ", "ذَاتًا", "ذَاتٍ"],
        ["Feminine", "Dual", "ذَوَاتَا", "ذَوَاتَيْ", "ذَوَاتَيْ"],
        ["Feminine", "Plural · ذَوَاتُ / ذَوَاتِ", "ذَوَاتُ", "ذَوَاتِ", "ذَوَاتِ"],
        ["Feminine", "Plural · أُولَاتُ / أُولَاتِ", "أُولَاتُ", "أُولَاتِ", "أُولَاتِ"]
      ]
    },
    {
      curriculumPartId: "s2-introduction",
      caption: "ظَرْف: the twelve noun prepositions listed by FSTU Arabic (2024), p. 242.",
      headers: ["English", "Arabic"],
      rows: [
        ["during / in between", "خِلَالَ"], ["behind", "خَلْفَ"], ["by / at the time of / in the eyes of / according to", "عِنْدَ"],
        ["above", "فَوْقَ"], ["before / ago", "قَبْلَ"], ["with", "مَعَ"],
        ["during", "أَثْنَاءَ"], ["in front of", "أَمَامَ"], ["after", "بَعْدَ"],
        ["between / amongst", "بَيْنَ"], ["under", "تَحْتَ"], ["around", "حَوْلَ"]
      ]
    },
    {
      curriculumPartId: "s2-introduction",
      caption: "حَرْف جَار: the nine particle prepositions listed by FSTU Arabic (2024), p. 242.",
      headers: ["English", "Arabic"],
      rows: [
        ["for / belongs to", "لِـ"], ["until / even", "حَتَّى"], ["regarding / from", "عَنْ"],
        ["like", "كَـ"], ["in", "فِي"], ["on", "عَلَى"], ["to / towards / until", "إِلَى"],
        ["from", "مِنْ"], ["with", "بِـ"]
      ]
    },
    {
      curriculumPartId: "introduction",
      caption: "Unit 3 phrase types and their internal relationships in FSTU Arabic (2024).",
      headers: ["Scope", "Phrase type", "Internal elements", "Phrase class"],
      rows: [
        ["Introduction", "Phrase", "Two words share one slot", "—"],
        ["Part 1", "Descriptive", "مَنْعُوْت – نَعْت", "تَابِع"],
        ["Part 2", "Demonstrative", "اِسْمُ الْإِشَارَة – مُشَار إِلَيْهِ", "تَابِع"],
        ["Part 3", "Conjunction", "مَعْطُوف عَلَيْهِ – حَرْفُ عَطْف – مَعْطُوف", "تَابِع"],
        ["Part 4", "Appositive", "مُبْدَل مِنْه – بَدَل", "تَابِع"],
        ["Part 5", "Possessive", "مُضَاف – مُضَاف إِلَيْهِ", "Non-تَابِع"],
        ["Part 6", "Number", "عَدَد – مَعْدُود", "Patterns vary by number group"],
        ["Section 2", "Prepositional", "ظَرْف or حَرْف جَار + complement", "شِبْهُ الْجُمْلَةِ"]
      ]
    },
    {
      curriculumPartId: "part-5",
      caption: "Possessive pronoun suffixes, FSTU Nahw, First Edition (August 2026), Unit 3 Section 1 Part 5, p. 74. This supplemental table is not in FSTU Arabic (2024).",
      headers: ["Person / number", "Suffix", "Example with رَبّ", "English"],
      rows: [
        ["Third person masculine singular", "ـهُ", "رَبُّهُ", "his"], ["Third person dual", "ـهُمَا", "رَبُّهُمَا", "their (dual)"],
        ["Third person masculine plural", "ـهُمْ", "رَبُّهُمْ", "their (masculine plural)"], ["Third person feminine singular", "ـهَا", "رَبُّهَا", "her"],
        ["Third person feminine plural", "ـهُنَّ", "رَبُّهُنَّ", "their (feminine plural)"], ["Second person masculine singular", "ـكَ", "رَبُّكَ", "your"],
        ["Second person dual", "ـكُمَا", "رَبُّكُمَا", "your (dual)"], ["Second person masculine plural", "ـكُمْ", "رَبُّكُمْ", "your (masculine plural)"],
        ["Second person feminine singular", "ـكِ", "رَبُّكِ", "your"], ["Second person feminine plural", "ـكُنَّ", "رَبُّكُنَّ", "your (feminine plural)"],
        ["First person singular", "ـي", "رَبِّي", "my"], ["First person plural", "ـنَا", "رَبُّنَا", "our"]
      ]
    }
  ],
  examples: [
    { id: "u3-ex-introduction", curriculumPartId: "introduction", arabic: "جَاءَ الْوَلَدُ الصَّالِحُ", english: "[The pious boy] came.", page: 64, breakdown: [
      { word: "جَاءَ", role: "فِعْل", meaning: "came" }, { word: "الْوَلَدُ", role: "First sub-slot of the فَاعِل", meaning: "the boy" }, { word: "الصَّالِحُ", role: "Second sub-slot of the فَاعِل", meaning: "pious" }
    ]},
    { id: "u3-ex-descriptive", curriculumPartId: "part-1", arabic: "يُصَلِّي الرَّجُلُ الصَّالِحُ وَقْتًا طَوِيلًا", english: "The pious man prays (salah) for a long time.", page: 66, breakdown: [
      { word: "يُصَلِّي", role: "فِعْل", meaning: "prays" }, { word: "الرَّجُلُ", role: "فَاعِل · مَنْعُوْت", meaning: "the man" }, { word: "الصَّالِحُ", role: "نَعْت", meaning: "pious" }, { word: "وَقْتًا", role: "مَفْعُول فِيهِ · مَنْعُوْت", meaning: "a time" }, { word: "طَوِيلًا", role: "نَعْت", meaning: "long" }
    ]},
    { id: "u3-ex-demonstrative", curriculumPartId: "part-2", arabic: "صَامَتْ هَذِهِ الْبِنْتُ ذَلِكَ الْيَوْمَ", english: "This girl fasted on that day.", page: 68, breakdown: [
      { word: "صَامَتْ", role: "فِعْل", meaning: "fasted" }, { word: "هَذِهِ", role: "اِسْمُ الْإِشَارَة", meaning: "this" }, { word: "الْبِنْتُ", role: "مُشَار إِلَيْهِ · فَاعِل", meaning: "the girl" }, { word: "ذَلِكَ", role: "اِسْمُ الْإِشَارَة", meaning: "that" }, { word: "الْيَوْمَ", role: "مُشَار إِلَيْهِ · مَفْعُول فِيهِ", meaning: "the day" }
    ]},
    { id: "u3-ex-conjunction", curriculumPartId: "part-3", arabic: "جَاءَ خَالِدٌ وَأَحْمَدُ", english: "Khalid and Ahmad came.", page: 70, breakdown: [
      { word: "جَاءَ", role: "فِعْل", meaning: "came" }, { word: "خَالِدٌ", role: "فَاعِل · مَعْطُوف عَلَيْهِ", meaning: "Khalid" }, { word: "وَ", role: "حَرْفُ عَطْف", meaning: "and" }, { word: "أَحْمَدُ", role: "مَعْطُوف · within فَاعِل", meaning: "Ahmad" }
    ]},
    { id: "u3-ex-appositive", curriculumPartId: "part-4", arabic: "أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا ﷺ", english: "Allah sent the Prophet, Muhammad ﷺ.", page: 174, breakdown: [
      { word: "أَرْسَلَ", role: "فِعْل", meaning: "sent" }, { word: "اللهُ", role: "فَاعِل", meaning: "Allah" }, { word: "النَّبِيَّ", role: "مَفْعُول بِهِ · مُبْدَل مِنْه", meaning: "the Prophet" }, { word: "مُحَمَّدًا", role: "بَدَل", meaning: "Muhammad" }
    ]},
    { id: "u3-ex-possessive", curriculumPartId: "part-5", arabic: "صَامَ ابْنُ الرَّجُلِ يَوْمَ الْخَمِيسِ", english: "The man’s son fasted on Thursday.", page: 73, breakdown: [
      { word: "صَامَ", role: "فِعْل", meaning: "fasted" }, { word: "ابْنُ", role: "فَاعِل · مُضَاف", meaning: "son" }, { word: "الرَّجُلِ", role: "مُضَاف إِلَيْهِ", meaning: "the man" }, { word: "يَوْمَ", role: "مَفْعُول فِيهِ · مُضَاف", meaning: "day" }, { word: "الْخَمِيسِ", role: "مُضَاف إِلَيْهِ", meaning: "Thursday" }
    ]},
    { id: "u3-ex-zarf", curriculumPartId: "s2-introduction", arabic: "صَلَّى الرَّجُلُ قَبْلَ الْفَجْرِ", english: "The man performed salah before Fajr.", page: 243, breakdown: [
      { word: "صَلَّى", role: "فِعْل", meaning: "performed salah" }, { word: "الرَّجُلُ", role: "فَاعِل", meaning: "the man" }, { word: "قَبْلَ", role: "مَفْعُول فِيهِ · ظَرْف / مُضَاف", meaning: "before" }, { word: "الْفَجْرِ", role: "مُضَاف إِلَيْهِ", meaning: "Fajr" }
    ]},
    { id: "u3-ex-harf-jar", curriculumPartId: "s2-introduction", arabic: "صَلَّى الرَّجُلُ فِي اللَّيْلِ", english: "The man performed salah at night.", page: 244, breakdown: [
      { word: "صَلَّى", role: "فِعْل", meaning: "performed salah" }, { word: "الرَّجُلُ", role: "فَاعِل", meaning: "the man" }, { word: "فِي", role: "حَرْف جَار · مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ فِيهِ", meaning: "in / at" }, { word: "اللَّيْلِ", role: "مَجْرُور", meaning: "the night" }
    ]}
  ].map(example => ({
    ...example,
    // Keep current-edition page navigation only where the example is printed in 2024.
    page: example.curriculumPartId === "s2-introduction" || example.id === "u3-ex-appositive" ? example.page : null,
    sourceReference: sourceForExample(example)
  })).concat(expansion2024.examples, fullBook.examples),
  commonMistakes: [
    { id: "u3-mistake-tarkib", curriculumPartId: "introduction", incorrect: "Counting both words in every phrase as separate main sentence slots.", correct: "Treat the complete phrase as one slot, then label the phrase’s internal words.", explanation: "A phrase is two words joined together to take the place of a slot. Its internal Tarkīb and its overall sentence function are distinct. (FSTU Arabic 2024, Unit 3 Section 1 Introduction, p. 136.)" },
    { id: "u3-mistake-ding", curriculumPartId: "part-1", incorrect: "A نَعْت agrees with its مَنْعُوت only in إِعْرَاب.", correct: "The نَعْت agrees in all four DING characteristics, with the source's stated plural-agreement options.", explanation: "The book requires agreement in Definiteness, إِعْرَاب, Number, and Gender, with separate notes for non-human and human broken plurals. (FSTU Arabic 2024, Unit 3 Section 1 Part 1, pp. 137–146.)" },
    { id: "u3-mistake-demonstrative", curriculumPartId: "part-2", incorrect: "Treat هَذَا زَيْدٌ as one demonstrative phrase.", correct: "Parse هَذَا as مُبْتَدَأ and زَيْدٌ as خَبَر.", explanation: "The مُشَار إِلَيْهِ in a demonstrative phrase has الـ; a following proper name without الـ is خَبَر in the source's example. (FSTU Arabic 2024, Unit 3 Section 1 Part 2, p. 151.)" },
    { id: "u3-mistake-possessive", curriculumPartId: "part-5", incorrect: "الْبَيْتُ الرَّجُلِ for “the man’s house.”", correct: "بَيْتُ الرَّجُلِ.", explanation: "The مُضَاف drops الـ and تَنْوِين; the مُضَاف إِلَيْهِ is مَجْرُور. (FSTU Arabic 2024, Unit 3 Section 1 Part 5, pp. 176–180.)" },
    { id: "u3-mistake-preposition", curriculumPartId: "s2-introduction", incorrect: "فِي الْمَسْجِدُ.", correct: "فِي الْمَسْجِدِ.", explanation: "After a حَرْف جَار, the following noun is مَجْرُور. (FSTU Arabic 2024, Unit 3 Section 2 Introduction, pp. 242–244.)" }
  ],
  terminologyCards: [...terminologyCards, ...expansion2024.terminologyCards, ...fullBook.terminologyCards],
  flashcards: [...flashcards, ...expansion2024.flashcards, ...fullBook.flashcards],
  quiz: [
    { id: "u3-q1", prompt: "According to the book, a phrase is…", choices: ["Two words joined to take the place of a slot", "Any two words in a sentence", "A word followed by a particle"], answer: "Two words joined to take the place of a slot", feedback: "This is the textbook definition (p. 64)." },
    { id: "u3-q2", prompt: "Which statement defines a تَابِع phrase?", choices: ["The second word’s إِعْرَاب matches the first", "The second word is always مَجْرُور", "The first word is always مَعْرِفَة"], answer: "The second word’s إِعْرَاب matches the first", feedback: "The book contrasts تَابِع with Non-تَابِع phrases (p. 64)." },
    { id: "u3-q3", prompt: "In عَبْدٌ صَالِحٌ, identify the نَعْت.", choices: ["عَبْدٌ", "صَالِحٌ", "Both words"], answer: "صَالِحٌ", feedback: "صَالِحٌ describes عَبْدٌ (p. 65)." },
    { id: "u3-q4", prompt: "What does DING include for descriptive phrase agreement?", choices: ["Definiteness, إِعْرَاب, Number, Gender", "Direction, إِعْرَاب, Noun, Gender", "Definiteness, Inflection, Negation, Gender"], answer: "Definiteness, إِعْرَاب, Number, Gender", feedback: "The textbook compares مَنْعُوْت and نَعْت in all four characteristics (p. 66)." },
    { id: "u3-q5", prompt: "How may non-human plurals be treated in agreement?", choices: ["Singular feminine", "Dual masculine", "Plural masculine only"], answer: "Singular feminine", feedback: "The book states this for جَمْعُ غَيْرِ الْعُقَلَاءِ (p. 65)." },
    { id: "u3-q6", prompt: "In هَذَا الرَّجُلُ, what is الرَّجُلُ?", choices: ["مُشَار إِلَيْهِ", "اِسْمُ الْإِشَارَة", "حَرْفُ عَطْف"], answer: "مُشَار إِلَيْهِ", feedback: "هَذَا is اِسْمُ الْإِشَارَة; الرَّجُلُ is what is pointed at (p. 67)." },
    { id: "u3-q7", prompt: "Which form is the close feminine dual demonstrative in the table?", choices: ["هَاتَانِ", "تَانِكَ", "هَؤُلَاءِ"], answer: "هَاتَانِ", feedback: "The close feminine dual form is هَاتَانِ (p. 67)." },
    { id: "u3-q8", prompt: "What must the مُشَار إِلَيْهِ have?", choices: ["اَلْ", "تَنْوِين", "A conjunction"], answer: "اَلْ", feedback: "This is rule 1 for the مُشَار إِلَيْهِ (p. 68)." },
    { id: "u3-q9", prompt: "In خَالِدٌ وَأَحْمَدُ, وَ is…", choices: ["حَرْفُ عَطْف", "مَعْطُوف عَلَيْهِ", "مَعْطُوف"], answer: "حَرْفُ عَطْف", feedback: "It links the two words (p. 69)." },
    { id: "u3-q10", prompt: "What does ثُمَّ express in the textbook’s list?", choices: ["Then, delayed", "Then, immediate", "Or"], answer: "Then, delayed", feedback: "The book contrasts ثُمَّ with immediate فَ (p. 69)." },
    { id: "u3-q11", prompt: "In an appositive phrase, what is the first noun called?", choices: ["مُبْدَل مِنْه", "بَدَل", "مُضَاف إِلَيْهِ"], answer: "مُبْدَل مِنْه", feedback: "It is the word regarding which more information is given (p. 174)." },
    { id: "u3-q12", prompt: "Which statement about an appositive phrase is in the book?", choices: ["It is usually punctuated with commas", "It must be inside parentheses", "It is always a subject"], answer: "It is usually punctuated with commas", feedback: "The source notes the comma punctuation and that the phrase can occupy any main slot (p. 174)." },
    { id: "u3-q13", prompt: "In بَيْتُ الرَّجُلِ, which word is مُضَاف إِلَيْهِ?", choices: ["بَيْتُ", "الرَّجُلِ", "Neither"], answer: "الرَّجُلِ", feedback: "The مُضَاف إِلَيْهِ is the possessor and is مَجْرُور (p. 176)." },
    { id: "u3-q14", prompt: "What does a مُضَاف drop?", choices: ["اَلْ and تَنْوِين", "Only its final vowel", "Its مُضَاف إِلَيْهِ"], answer: "اَلْ and تَنْوِين", feedback: "The book also says a dual or plural مُضَاف drops its ن (p. 176)." },
    { id: "u3-q18", prompt: "Which content is included in the Phrases course?", choices: ["Section 1 Introduction and Parts 1–6, its supplements, and separate Section 2", "Only the Introduction and Parts 1–5", "Parts 1–8, with Sections 1 and 2 combined"], answer: "Section 1 Introduction and Parts 1–6, its supplements, and separate Section 2", feedback: "Unit 3 Section 1 has Parts 1–6; the nested-phrase and completion iʿrāb material is in its supplement, and Prepositional Phrases are a separate Section 2. The source lists no Part 7 in Section 1."}
  ].map(question => {
    const curriculumPartId = baseQuizParts[question.id];
    return {
      ...question,
      answer: question.choices.indexOf(question.answer),
      feedback: `${currentEditionCitation(question.feedback)} (${question.id === "u3-q18" ? "FSTU Arabic, First Edition, Third Print (2024), Unit 3 Sections 1–2, pp. 135–295" : baseQuizPages[question.id] ? `FSTU Arabic 2024, p. ${baseQuizPages[question.id]}` : referenceForPart(curriculumPartId)})`,
      sourceReference: question.id === "u3-q18" ? "FSTU Arabic, First Edition, Third Print (2024), Unit 3 Sections 1–2, pp. 135–295." : baseQuizPages[question.id] ? `FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1, p. ${baseQuizPages[question.id]}.` : referenceForPart(curriculumPartId),
      curriculumPartId
    };
  }).concat(expansion2024.quiz, fullBook.quiz)
};
