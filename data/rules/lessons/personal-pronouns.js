// FSTU Arabic (2024), Unit 4 Section 1, pp. 296–350.
// Teaching notes paraphrase the source. Forms shown here are short examples,
// not a replacement for the source's selectively vocalized tables.
const parts = [
  {
    id: "introduction",
    title: "Introduction — Personal Pronouns",
    arabicTitle: "الضَّمَائِرُ",
    summary: "Pronoun classes by grammatical state and person.",
    explanation: "A ضَمِيرٌ stands in place of a noun. The source treats pronouns as مَبْنِيَّةٌ and organizes them by grammatical state (مَرْفُوعٌ، مَنْصُوبٌ، مَجْرُورٌ) and by person (مُتَكَلِّمٌ، مُخَاطَبٌ، غَائِبٌ). The printed book intentionally leaves some predictable vowel marks unwritten; this lesson does not silently add them to quoted tables. Source: Unit 4 Section 1, pp. 297–298.",
    pages: "297–298"
  },
  {
    id: "part-1",
    title: "Part 1 — مَرْفُوعٌ Pronouns",
    arabicTitle: "الضَّمَائِرُ الْمَرْفُوعَةُ",
    summary: "Pronouns as مُبْتَدَأ, فَاعِل, اِسْم كَان, and نَائِب الْفَاعِل.",
    explanation: "The source applies nominative pronouns as مُبْتَدَأ, فَاعِل, اِسْم كَان / لَيْسَ, and نَائِب الْفَاعِل. A فَاعِل may be an attached pronoun or an understood ضَمِيرٌ مُسْتَتِرٌ. When an explicit noun is the فَاعِل, do not add another hidden subject; a singular verb may precede an explicit plural فَاعِل. The part also distinguishes the attached verb endings نُونُ الإِعْرَابِ and نُونُ النِّسْوَةِ, and covers command, prohibition, لَامُ الأَمْرِ, and نُونُ التَّوْكِيدِ. Source: pp. 299–325.",
    pages: "299–325"
  },
  {
    id: "part-2",
    title: "Part 2 — مَنْصُوبٌ Pronouns",
    arabicTitle: "الضَّمَائِرُ الْمَنْصُوبَةُ",
    summary: "Attached and detached pronouns in object and اِسْم إِنَّ roles.",
    explanation: "The source shows attached pronouns as مَفْعُول بِهِ and اِسْم إِنَّ, and detached forms preceded by إِيَّا. Context determines whether the object is a second object, is brought forward for emphasis, follows إِلَّا, or is coordinated. Keep these roles distinct from the pronoun's person and number. Source: pp. 326–333.",
    pages: "326–333"
  },
  {
    id: "part-3",
    title: "Part 3 — مَجْرُورٌ Pronouns",
    arabicTitle: "الضَّمَائِرُ الْمَجْرُورَةُ",
    summary: "Pronouns as مُضَاف إِلَيْهِ and after a حَرْف جَارّ.",
    explanation: "A genitive pronoun may be attached as مُضَاف إِلَيْهِ or to a حَرْف جَارّ. The source notes spelling changes when suffixes follow إِلَى and عَلَى, including the final ألف مقصورة. Source: pp. 334–339.",
    pages: "334–339"
  },
  {
    id: "supplement",
    title: "Supplement — Additional Pronoun Rules",
    arabicTitle: "قَوَاعِدُ إِضَافِيَّةٌ فِي الضَّمَائِرِ",
    summary: "Pronouns in demonstratives, predicates, emphasis, reflexive, and reciprocal constructions.",
    explanation: "The supplement applies pronouns in demonstratives and كَذَٰلِكَ, then covers emphatic predicates, ضَمِير الْفَصْل, reflexive نَفْس, reciprocal بَعْض, and a delayed فَاعِل whose attached pronoun refers to a preceding مَفْعُول بِهِ. Keep the Arabic roles distinct from natural English translation order. Source: pp. 340–347.",
    pages: "340–347"
  }
];

const terminologyCards = [
  ["introduction", "Pronouns", "Pronoun", "ضَمِيرٌ", "A word that stands in place of a noun. Source: pp. 297–298; also listed in the Unit 4 Section 1 summary key terms on p. 348, where its plural is printed as ج ضمائر."],
  ["introduction", "Pronouns", "First person", "مُتَكَلِّمٌ", "The person speaking. Source: p. 298; also listed in the Unit 4 Section 1 summary key terms on p. 348."],
  ["introduction", "Pronouns", "Second person", "مُخَاطَبٌ", "The person addressed. Source: p. 298; also listed in the Unit 4 Section 1 summary key terms on p. 348."],
  ["introduction", "Pronouns", "Third person", "غَائِبٌ", "The person or thing spoken about. Source: p. 298; also listed in the Unit 4 Section 1 summary key terms on p. 348."],
  ["part-1", "Nominative pronouns", "Attached pronoun", "ضَمِيرٌ بَارِزٌ مُتَّصِلٌ", "A pronoun joined to another word. Source: pp. 301–313."],
  ["part-1", "Nominative pronouns", "Hidden pronoun", "ضَمِيرٌ مُسْتَتِرٌ", "A subject pronoun understood in the verb construction. Source: pp. 301–306; also listed in the Unit 4 Section 1 summary key terms on p. 348."],
  ["part-1", "Nominative pronouns", "Visible pronoun", "ضَمِيرٌ بَارِزٌ", "A pronoun form that appears in the sentence. Source: pp. 301–313; the source's summary labels this a visible pronoun on p. 348."],
  ["part-1", "Nominative pronouns", "Verb subject", "فَاعِلٌ", "The subject/agent role in the verbal sentence. Source: pp. 301–306."],
  ["part-1", "Nominative pronouns", "Deputy subject", "نَائِبُ الْفَاعِلِ", "The nominative role shown with a passive verb. Source: pp. 308–309."],
  ["part-1", "Nominative pronouns", "Nun of feminine plural", "نُونُ النِّسْوَةِ", "The feminine-plural ending distinguished from نُونُ الإِعْرَابِ. Source: pp. 310–313; also listed among the Unit 4 Section 1 summary key terms on p. 348."],
  ["part-2", "Accusative pronouns", "Object pronoun", "ضَمِيرُ الْمَفْعُولِ بِهِ", "A pronoun in the direct-object role. Source: pp. 326–333."],
  ["part-2", "Accusative pronouns", "Detached object pronoun", "ضَمِيرٌ مُنْفَصِلٌ", "A separate form used with إِيَّا in the cited constructions. Source: pp. 328–331; also listed in the Unit 4 Section 1 summary key terms on p. 348."],
  ["part-2", "Accusative pronouns", "Second object", "مَفْعُولٌ بِهِ ثَانٍ", "The source's named second-object role. Source: p. 330."],
  ["part-3", "Genitive pronouns", "Possessive/genitive complement", "ضَمِيرُ الْمُضَافِ إِلَيْهِ", "A pronoun attached in the مُضَاف إِلَيْهِ role. Source: pp. 334–339."],
  ["part-3", "Genitive pronouns", "Pronoun after a preposition", "ضَمِيرُ الْمَجْرُورِ", "A pronoun attached to a حَرْف جَارّ. Source: pp. 334–339."],
  ["supplement", "Additional pronoun rules", "Pronoun of separation", "ضَمِيرُ الْفَصْلِ", "The source's named pronoun construction between sentence roles. Source: p. 342; the p. 348 summary describes it as a pronoun used to differentiate between خَبَر and نَعْت."],
  ["supplement", "Additional pronoun rules", "Reflexive self", "نَفْسٌ", "Used in the source's reflexive construction; distinguish this use from emphasis. Source: p. 344; listed as a reflexive pronoun in the Unit 4 Section 1 summary key terms on p. 348."],
  ["supplement", "Additional pronoun rules", "Reciprocal / some of", "بَعْضٌ + بَعْضًا", "Used in the source's reciprocal construction. Source: pp. 345–346; the Unit 4 Section 1 summary lists the paired forms بَعْضٌ + بَعْضًا on p. 348."]
].map(([curriculumPartId, category, english, arabic, extra], index) => ({
  id: `personal-pronouns-term-${String(index + 1).padStart(2, "0")}`,
  category: `Unit 4 · ${category}`,
  categoryArabic: parts.find(part => part.id === curriculumPartId)?.arabicTitle || "الضَّمَائِرُ",
  english,
  subtext: "Nahw Term",
  arabic,
  extra,
  tags: ["grammar-terms", "rules", "unit-4", "pronouns"],
  difficulty: "beginner"
}));

const flashcards = [
  ["introduction", "What two systems does the source use to organize personal pronouns?", "Grammatical state (مَرْفُوعٌ / مَنْصُوبٌ / مَجْرُورٌ) and person (مُتَكَلِّمٌ / مُخَاطَبٌ / غَائِبٌ).", "The categories describe different features; do not treat them as one list.", 298],
  ["introduction", "How does the source classify the grammatical construction of pronouns?", "مَبْنِيَّةٌ.", "The source introduces this as a shared pronoun property.", 297],
  ["part-1", "Name four nominative roles in which the source places pronouns.", "مُبْتَدَأ, فَاعِل, اِسْم كَان / لَيْسَ, and نَائِب الْفَاعِل.", "The role in the sentence determines the construction being analyzed.", 299],
  ["part-1", "What is the difference between ضَمِيرٌ مُسْتَتِرٌ and ضَمِيرٌ بَارِزٌ?", "مُسْتَتِرٌ is understood; بَارِزٌ is present as an explicit form.", "The source applies both to subject analysis.", 301],
  ["part-1", "If an explicit noun follows the verb as فَاعِل, should you add a second hidden فَاعِل?", "No. The explicit فَاعِل fills that subject role.", "The source warns against analyzing both for the same verb.", 305],
  ["part-1", "What agreement pattern does the source show when a verb precedes an explicit plural فَاعِل?", "The verb may be singular before the explicit plural فَاعِل.", "Use the order and example context given in the source.", 306],
  ["part-1", "Which two نُون forms does the source distinguish in attached verb endings?", "نُونُ الإِعْرَابِ and نُونُ النِّسْوَةِ.", "Do not identify them by appearance alone; check the verb form.", 313],
  ["part-1", "Which two forms of لَا are contrasted in the pronoun supplement?", "لَا النَّافِيَةُ and لَا النَّاهِيَةُ.", "One negates; the other prohibits in the source's examples.", 318],
  ["part-2", "What are two source-taught roles for attached مَنْصُوبٌ pronouns?", "مَفْعُول بِهِ and اِسْم إِنَّ.", "Same pronoun attachment can have different grammatical roles.", 326],
  ["part-2", "What pattern does the source use for detached object-pronoun forms?", "إِيَّا followed by the pronoun suffix/form.", "The detached pronoun can be fronted in the source's examples.", 328],
  ["part-2", "Name two contexts where the source shows an object pronoun brought forward or positioned distinctly.", "For emphasis, and after إِلَّا; the source also shows it as a second object or coordinated element.", "Do not infer that all such examples have the same emphasis or slot.", 330],
  ["part-3", "What are the two genitive constructions in the source's pronoun section?", "Pronoun as مُضَاف إِلَيْهِ and pronoun governed by a حَرْف جَارّ.", "Both are genitive, but their relationship to the preceding word differs.", 334],
  ["part-3", "What spelling detail does the source note when a suffix follows إِلَى or عَلَى?", "The final ألف مقصورة changes in the written joined form.", "Consult the printed form; do not mechanically append a suffix to the standalone spelling.", 338],
  ["supplement", "What person feature does the suffix ك in demonstratives reflect?", "Agreement with the addressee in the source's form.", "This is the supplement's address-specific note.", 340],
  ["supplement", "What two uses of نَفْس should students keep distinct?", "Reflexive use and emphasis use.", "The source illustrates reflexive نَفْس here; Unit 4 Section 2 treats emphasis constructions.", 344],
  ["supplement", "What sentence-order issue does the source connect with a delayed فَاعِل?", "An earlier مَفْعُول بِهِ may be translated after the delayed فَاعِل in natural English order.", "Keep Arabic grammatical analysis separate from English word order.", 347],
  ["part-1", "What role can a nominative pronoun fill before its predicate in the source's first pronoun example?", "مُبْتَدَأ.", "The predicate follows while the pronoun remains the sentence subject.", 299],
  ["part-1", "How is a pronoun attached to a passive verb analyzed in this part?", "As نَائِبُ الْفَاعِلِ when it fills the source's passive-subject role.", "Distinguish the passive verb from an active verb with فَاعِل.", 308],
  ["part-1", "What does the source distinguish about the ending نُونُ النِّسْوَةِ?", "It marks the feminine plural subject and is not نُونُ الإِعْرَابِ.", "Identify the conjugation before labeling a visible nūn.", 312],
  ["part-1", "In the source's prohibition construction, what does لَا النَّاهِيَةُ do?", "It prohibits the addressee and the following المضارع is treated in the source's jussive pattern.", "This is distinct from لَا النَّافِيَةُ, which states a negation.", 318],
  ["part-1", "What audience does لَامُ الْأَمْرِ address in the source's contrast with an ordinary imperative?", "An absent/third-person subject.", "The book contrasts it with direct مخاطب command forms.", 320],
  ["part-1", "Which source feature adds emphasis to a verb in the command/prohibition material?", "نُونُ التَّوْكِيدِ.", "Keep its emphatic role distinct from نُونُ النِّسْوَةِ and نُونُ الإِعْرَابِ.", 323],
  ["part-1", "When an attached subject ending changes a verb's written form, what should you consult?", "The source's conjugation and weak-letter table for that specific verb form.", "Do not mechanically apply the standalone verb spelling after attaching a pronoun.", 311],
  ["part-2", "What does the source's detached إِيَّا pattern allow the writer to do with an object pronoun?", "Write the object pronoun as a separate form rather than attaching it to the verb.", "The surrounding sentence still determines its role and emphasis.", 329],
  ["part-2", "How can an object pronoun appear in a source example with إِلَّا?", "As a detached مَنْصُوبٌ pronoun after إِلَّا.", "Do not mistake this construction for an attached suffix.", 331],
  ["part-2", "What should be checked before labeling a pronoun after إِنَّ?", "Whether it is the particle's اِسْم, which is مَنْصُوبٌ in the source's construction.", "Its person/number form and its grammatical role are different questions.", 327],
  ["part-2", "Can a مَنْصُوبٌ pronoun be coordinated with another element in the source's examples?", "Yes; the source includes a pronoun as مَعْطُوف.", "The conjunction does not change the pronoun's role in the larger construction.", 332],
  ["part-3", "What grammatical relationship does a suffix on a noun show in كِتَابُهُ?", "The pronoun is مُضَاف إِلَيْهِ.", "A suffix can mark possession/genitive relation without being a preposition object.", 334],
  ["part-3", "What grammatical relationship does a suffix on إِلَى or عَلَى show?", "The attached pronoun is مَجْرُورٌ by the preposition.", "This is distinct from a suffix attached to a noun as مُضَاف إِلَيْهِ.", 337],
  ["supplement", "What agreement detail does the source give for the suffix ك in أَسْمَاءُ الْإِشَارَةِ?", "Its form changes with the person addressed.", "The demonstrative stem and the addressee suffix serve different functions.", 340],
  ["supplement", "What comparison expression does the source identify in كَذَٰلِكَ?", "A comparison meaning such as “like that.”", "Read it as the source's comparison construction, not as a new personal-pronoun paradigm.", 340],
  ["supplement", "What is one role of a pronoun between sentence positions in the source's supplement?", "ضَمِيرُ الْفَصْلِ separates the roles named in the construction.", "Use the source's example to distinguish it from a subject or object pronoun.", 342],
  ["supplement", "How does the source distinguish reflexive بَعْض constructions from an ordinary pronoun suffix?", "بَعْض can express a reciprocal relationship between members of a group.", "The meaning is relational; do not translate it as a simple possessive suffix.", 345],
  ["supplement", "In the p. 340 verbal example, what role does كَذَٰلِكَ fill?", "مَفْعُولٌ مُطْلَقٌ.", "The source gives this role for كَذَٰلِكَ in a جُمْلَةٌ فِعْلِيَّةٌ.", 340],
  ["supplement", "In the p. 340 nominal example, what role does كَذَٰلِكَ fill?", "خَبَرٌ مُقَدَّمٌ.", "The source gives this role for كَذَٰلِكَ in a جُمْلَةٌ اسْمِيَّةٌ.", 340],
  ["supplement", "What does the source's adjective-with-al example هُمُ الصَّالِحُونَ demonstrate?", "ال on the predicate can add emphasis after a pronoun.", "The source explains that a pronoun cannot be a مَنْعُوتٌ, so the predicate is not mistaken for a نَعْت.", 341],
  ["supplement", "In أُولَٰئِكَ هُمُ الْفَاسِقُونَ, what is the role of هُمُ according to the source?", "ضَمِيرُ الْفَصْلِ; it is not labeled as a main sentence part in tarkīb.", "The source uses it to distinguish the خَبَر from a نَعْت and to add emphasis.", 342],
  ["supplement", "How should ابْتَلَى إِبْرَاهِيمَ رَبُّهُ be translated following the source's delayed-فاعل note?", "Ibrahim's Lord tested him.", "The pronoun attached to رَبُّ refers back to the earlier مَفْعُولٌ بِهِ إِبْرَاهِيمَ.", 347],
  ["supplement", "When the first بَعْض in a construction is not the فَاعِل, what translation does the source recommend?", "Some and other(s).", "The source illustrates the non-reciprocal reading on p. 346.", 346]
].map(([curriculumPartId, question, answer, context, page], index) => ({
  id: `personal-pronouns-fc-${String(index + 1).padStart(2, "0")}`,
  curriculumPartId, question, answer, context, page,
  category: parts.find(part => part.id === curriculumPartId)?.title,
  tag: "Grammar Rule"
}));

const examples = [
  { id: "personal-pronouns-ex-01", curriculumPartId: "part-1", arabic: "هُوَ طَالِبٌ.", english: "He is a student.", page: 299, breakdown: [{ word: "هُوَ", role: "مُبْتَدَأٌ (pronoun)", meaning: "he" }, { word: "طَالِبٌ", role: "خَبَرٌ", meaning: "a student" }] },
  { id: "personal-pronouns-ex-02", curriculumPartId: "part-1", arabic: "كَتَبْتُ الدَّرْسَ.", english: "I wrote the lesson.", page: 310, breakdown: [{ word: "كَتَبْتُ", role: "فِعْلٌ + ضَمِيرُ فَاعِلٍ", meaning: "I wrote" }, { word: "الدَّرْسَ", role: "مَفْعُولٌ بِهِ", meaning: "the lesson" }] },
  { id: "personal-pronouns-ex-03", curriculumPartId: "part-1", arabic: "كَتَبَ الطُّلَّابُ.", english: "The students wrote.", page: 306, breakdown: [{ word: "كَتَبَ", role: "فِعْلٌ", meaning: "wrote" }, { word: "الطُّلَّابُ", role: "فَاعِلٌ ظَاهِرٌ", meaning: "the students" }] },
  { id: "personal-pronouns-ex-04", curriculumPartId: "part-2", arabic: "سَمِعْتُهُ.", english: "I heard him.", page: 326, breakdown: [{ word: "سَمِعْتُ", role: "فِعْلٌ + فَاعِلٌ", meaning: "I heard" }, { word: "ـهُ", role: "ضَمِيرُ الْمَفْعُولِ بِهِ", meaning: "him" }] },
  { id: "personal-pronouns-ex-05", curriculumPartId: "part-2", arabic: "إِيَّاهُ أُكْرِمُ.", english: "Him, I honor.", page: 329, breakdown: [{ word: "إِيَّاهُ", role: "ضَمِيرٌ مُنْفَصِلٌ مَنْصُوبٌ", meaning: "him" }, { word: "أُكْرِمُ", role: "فِعْلٌ", meaning: "I honor" }] },
  { id: "personal-pronouns-ex-06", curriculumPartId: "part-3", arabic: "كِتَابُهُ جَدِيدٌ.", english: "His book is new.", page: 334, breakdown: [{ word: "كِتَابُ", role: "مُضَافٌ", meaning: "book" }, { word: "ـهُ", role: "ضَمِيرُ مُضَافٍ إِلَيْهِ", meaning: "his" }, { word: "جَدِيدٌ", role: "خَبَرٌ", meaning: "new" }] },
  { id: "personal-pronouns-ex-07", curriculumPartId: "part-3", arabic: "إِلَيْهِ.", english: "To him.", page: 337, breakdown: [{ word: "إِلَى", role: "حَرْفُ جَرٍّ", meaning: "to" }, { word: "ـهِ", role: "ضَمِيرٌ مَجْرُورٌ", meaning: "him" }] },
  { id: "personal-pronouns-ex-08", curriculumPartId: "supplement", arabic: "نَفْسِي.", english: "Myself.", page: 340, breakdown: [{ word: "نَفْسُ", role: "تَعْبِيرٌ انْعِكَاسِيٌّ", meaning: "self" }, { word: "ـي", role: "ضَمِيرُ مُضَافٍ إِلَيْهِ", meaning: "my" }] },
  { id: "personal-pronouns-ex-09", curriculumPartId: "part-1", arabic: "لَا تَكْتُبُوا.", english: "Do not write.", page: 318, source: "Teaching example of the source's prohibition contrast.", breakdown: [{ word: "لَا", role: "لَا النَّاهِيَةُ", meaning: "do not" }, { word: "تَكْتُبُوا", role: "فِعْلٌ مُضَارِعٌ لِلْمُخَاطَبِ", meaning: "you write" }] },
  { id: "personal-pronouns-ex-10", curriculumPartId: "part-1", arabic: "لِيَكْتُبُوا.", english: "Let them write.", page: 320, source: "Teaching example contrasting a direct command with the source's lām-of-command form.", breakdown: [{ word: "لِـ", role: "لَامُ الْأَمْرِ", meaning: "let" }, { word: "يَكْتُبُوا", role: "فِعْلٌ مُضَارِعٌ لِلْغَائِبِ", meaning: "they write" }] },
  { id: "personal-pronouns-ex-11", curriculumPartId: "part-3", arabic: "عَلَيْهِمْ.", english: "Upon them.", page: 337, source: "Teaching example of the genitive pronoun attached to a preposition.", breakdown: [{ word: "عَلَى", role: "حَرْفُ جَرٍّ", meaning: "upon" }, { word: "ـهِمْ", role: "ضَمِيرٌ مَجْرُورٌ", meaning: "them" }] },
  { id: "personal-pronouns-ex-12", curriculumPartId: "supplement", arabic: "كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَى", english: "Likewise, Allah will resurrect the dead.", page: 340, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 340. The source labels كَذَٰلِكَ مَفْعُولٌ مُطْلَقٌ in this verbal sentence.", breakdown: [{ word: "كَذَٰلِكَ", role: "مَفْعُولٌ مُطْلَقٌ", meaning: "likewise" }, { word: "يُحْيِي", role: "فِعْلٌ مُضَارِعٌ", meaning: "resurrects" }, { word: "اللَّهُ", role: "فَاعِلٌ", meaning: "Allah" }, { word: "الْمَوْتَى", role: "مَفْعُولٌ بِهِ", meaning: "the dead" }] },
  { id: "personal-pronouns-ex-13", curriculumPartId: "supplement", arabic: "كَذَٰلِكَ جَزَاءُ الْكَافِرِينَ", english: "The recompense of the disbelievers will be like that.", page: 340, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 340. The source labels كَذَٰلِكَ خَبَرٌ مُقَدَّمٌ in this nominal sentence; the remaining word-level analysis is course-provided.", breakdown: [{ word: "كَذَٰلِكَ", role: "خَبَرٌ مُقَدَّمٌ", meaning: "like that" }, { word: "جَزَاءُ", role: "مُبْتَدَأٌ مُؤَخَّرٌ", meaning: "recompense" }, { word: "الْكَافِرِينَ", role: "مُضَافٌ إِلَيْهِ", meaning: "of the disbelievers" }] },
  { id: "personal-pronouns-ex-14", curriculumPartId: "supplement", arabic: "الرَّجُلُ الصَّالِحُ", english: "The man is pious. / the pious man", page: 341, sourceReference: "Exact Arabic example and English gloss alternatives: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 341.", breakdown: [{ word: "الرَّجُلُ", role: "مُبْتَدَأٌ", meaning: "the man" }, { word: "الصَّالِحُ", role: "خَبَرٌ / نَعْتٌ by context", meaning: "pious / the pious" }] },
  { id: "personal-pronouns-ex-15", curriculumPartId: "supplement", arabic: "هُمُ الصَّالِحُونَ", english: "They are the pious ones. / It is they who are the pious.", page: 341, sourceReference: "Exact Arabic example and English translations: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 341. The source presents ال on the predicate as emphatic; the role labels are course-provided.", breakdown: [{ word: "هُمُ", role: "مُبْتَدَأٌ", meaning: "they" }, { word: "الصَّالِحُونَ", role: "خَبَرٌ مُؤَكَّدٌ بِالـ", meaning: "the pious ones" }] },
  { id: "personal-pronouns-ex-16", curriculumPartId: "supplement", arabic: "أُولَٰئِكَ هُمُ الْفَاسِقُونَ", english: "They are the ones who are transgressors. / It is these (people) who are the transgressors.", page: 342, sourceReference: "Exact Arabic example and English translation alternatives: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 342. The source identifies هُمُ as ضَمِيرُ الْفَصْلِ and says it is not labeled as a main tarkīb part.", breakdown: [{ word: "أُولَٰئِكَ", role: "مُبْتَدَأٌ", meaning: "those" }, { word: "هُمُ", role: "ضَمِيرُ الْفَصْلِ", meaning: "emphatic separator" }, { word: "الْفَاسِقُونَ", role: "خَبَرٌ", meaning: "the transgressors" }] },
  { id: "personal-pronouns-ex-17", curriculumPartId: "supplement", arabic: "الْإِسْلَامُ هُوَ دِينِي", english: "Islam is my religion.", page: 342, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 342. The source presents هُوَ as an added ضَمِيرُ الْفَصْلِ for emphasis; the role labels are course-provided.", breakdown: [{ word: "الْإِسْلَامُ", role: "مُبْتَدَأٌ", meaning: "Islam" }, { word: "هُوَ", role: "ضَمِيرُ الْفَصْلِ", meaning: "emphatic separator" }, { word: "دِينِي", role: "خَبَرٌ", meaning: "my religion" }] },
  { id: "personal-pronouns-ex-18", curriculumPartId: "supplement", arabic: "رَأَى الرَّجُلُ نَفْسَهُ", english: "The man saw himself.", page: 344, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 344.", breakdown: [{ word: "رَأَى", role: "فِعْلٌ", meaning: "saw" }, { word: "الرَّجُلُ", role: "فَاعِلٌ", meaning: "the man" }, { word: "نَفْسَهُ", role: "مَفْعُولٌ بِهِ · تَعْبِيرٌ انْعِكَاسِيٌّ", meaning: "himself" }] },
  { id: "personal-pronouns-ex-19", curriculumPartId: "supplement", arabic: "رَأَى الرَّجُلَانِ أَنْفُسَهُمَا", english: "The two men saw themselves.", page: 344, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 344.", breakdown: [{ word: "رَأَى", role: "فِعْلٌ", meaning: "saw" }, { word: "الرَّجُلَانِ", role: "فَاعِلٌ", meaning: "the two men" }, { word: "أَنْفُسَهُمَا", role: "مَفْعُولٌ بِهِ · تَعْبِيرٌ انْعِكَاسِيٌّ", meaning: "themselves" }] },
  { id: "personal-pronouns-ex-20", curriculumPartId: "supplement", arabic: "رَأَى الرِّجَالُ أَنْفُسَهُمْ", english: "The men saw themselves.", page: 344, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 344.", breakdown: [{ word: "رَأَى", role: "فِعْلٌ", meaning: "saw" }, { word: "الرِّجَالُ", role: "فَاعِلٌ", meaning: "the men" }, { word: "أَنْفُسَهُمْ", role: "مَفْعُولٌ بِهِ · تَعْبِيرٌ انْعِكَاسِيٌّ", meaning: "themselves" }] },
  { id: "personal-pronouns-ex-21", curriculumPartId: "supplement", arabic: "رَفَعَ اللهُ بَعْضَكُمْ فَوْقَ بَعْضٍ", english: "Allah elevated some of you over others.", page: 346, sourceReference: "Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 346. The source uses it to show the reading some/others when the first بَعْض is not فَاعِل.", breakdown: [{ word: "رَفَعَ", role: "فِعْلٌ", meaning: "elevated" }, { word: "اللهُ", role: "فَاعِلٌ", meaning: "Allah" }, { word: "بَعْضَكُمْ", role: "مَفْعُولٌ بِهِ", meaning: "some of you" }, { word: "فَوْقَ بَعْضٍ", role: "ظَرْفٌ + مُضَافٌ إِلَيْهِ", meaning: "over others" }] },
  { id: "personal-pronouns-ex-22", curriculumPartId: "supplement", arabic: "ابْتَلَى إِبْرَاهِيمَ رَبُّهُ", english: "Ibrahim's Lord tested him.", page: 347, sourceReference: "Exact Arabic example and corrected English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 347. The source marks “His Lord tested Ibrahim” as the incorrect reading and “Ibrahim's Lord tested him” as correct; the role labels are course-provided.", breakdown: [{ word: "ابْتَلَى", role: "فِعْلٌ", meaning: "tested" }, { word: "إِبْرَاهِيمَ", role: "مَفْعُولٌ بِهِ مُقَدَّمٌ", meaning: "him (Ibrahim)" }, { word: "رَبُّهُ", role: "فَاعِلٌ مُؤَخَّرٌ + ضَمِيرٌ عَائِدٌ", meaning: "his Lord" }] }
];

const quiz = [
  ["introduction", "Which pair belongs to the source's person classification?", ["مُتَكَلِّم / مُخَاطَب", "مَرْفُوع / مَنْصُوب", "فَاعِل / مَفْعُول"], "مُتَكَلِّم / مُخَاطَب", "Person and grammatical state are separate classifications."],
  ["part-1", "In كَتَبَ الطُّلَّابُ, what fills the فَاعِل role?", ["كَتَبَ", "الطُّلَّابُ", "A second hidden subject"], "الطُّلَّابُ", "An explicit فَاعِل means you should not add another hidden one."],
  ["part-1", "Which pronoun is understood rather than written as a separate form?", ["ضَمِيرٌ مُسْتَتِرٌ", "ضَمِيرٌ مُنْفَصِلٌ", "ضَمِيرُ الْمَجْرُورِ"], "ضَمِيرٌ مُسْتَتِرٌ", "The source uses this term for a hidden subject pronoun."],
  ["part-1", "Which source distinction is correct?", ["نُونُ النِّسْوَةِ differs from نُونُ الإِعْرَابِ", "Both nūns are always the same marker", "Neither appears with verbs"], "نُونُ النِّسْوَةِ differs from نُونُ الإِعْرَابِ", "The source treats the endings separately."],
  ["part-2", "Which form begins the source's detached object-pronoun pattern?", ["إِيَّا", "هُنَاكَ", "مَنْ"], "إِيَّا", "The pronoun form follows إِيَّا."],
  ["part-3", "In كِتَابُهُ, what is the role of ـهُ?", ["مُضَاف إِلَيْهِ", "فَاعِل", "خَبَر"], "مُضَاف إِلَيْهِ", "It is attached to the noun in a genitive relationship."],
  ["supplement", "Which pair names the source's two constructions with نَفْس?", ["Reflexive and emphatic", "Interrogative and conditional", "Nominative and passive"], "Reflexive and emphatic", "Keep the roles distinct even when the same word appears."],
  ["supplement", "Does Arabic grammatical analysis always follow natural English word order?", ["No; a delayed فَاعِل can change the natural English order", "Yes, the word order must always match", "Only in genitive phrases"], "No; a delayed فَاعِل can change the natural English order", "The source notes translation order for the construction."],
  ["part-1", "Which two roles are nominative in the source's Unit 4 framework?", ["فَاعِل and نَائِب الْفَاعِل", "مَفْعُول بِهِ and اِسْم إِنَّ", "مُضَاف إِلَيْهِ and مَجْرُور"], "فَاعِل and نَائِب الْفَاعِل", "This is a role classification, separate from person."],
  ["part-2", "An attached pronoun after إِنَّ can function as what?", ["اِسْم إِنَّ", "مُضَاف إِلَيْهِ", "فَاعِل"], "اِسْم إِنَّ", "The source includes attached pronouns in this role."],
  ["part-3", "A pronoun attached to عَلَى in the source's suffix table is what kind?", ["مَجْرُورٌ", "مَرْفُوعٌ", "مَنْصُوبٌ"], "مَجْرُورٌ", "The source separately notes the spelling change to the base form."],
  ["supplement", "كَذَٰلِكَ is presented in the supplement with what meaning?", ["Comparison", "Prohibition", "Oath"], "Comparison", "This is one of the source's additional pronoun constructions."],
  ["part-1", "Which form is the source's direct-address command category?", ["فِعْلُ الْأَمْرِ for the مخاطب", "لَامُ الْأَمْرِ for an absent subject", "لَا النَّافِيَةُ"], "فِعْلُ الْأَمْرِ for the مخاطب", "The book treats لَامُ الْأَمْرِ separately for absent subjects."],
  ["part-1", "Which construction is a prohibition rather than a plain statement of negation?", ["لَا النَّاهِيَةُ", "لَا النَّافِيَةُ", "لَنْ"], "لَا النَّاهِيَةُ", "The source distinguishes the two functions and their following verb patterns."],
  ["part-1", "A pronoun suffix on a passive verb can fill which nominative role?", ["نَائِبُ الْفَاعِلِ", "مَفْعُولٌ بِهِ", "مُضَافٌ إِلَيْهِ"], "نَائِبُ الْفَاعِلِ", "The verb's voice determines the subject-role label."],
  ["part-2", "Which source construction places an object pronoun after إِلَّا?", ["Detached accusative pronoun", "Genitive suffix after a noun", "Nominative hidden pronoun"], "Detached accusative pronoun", "Follow the source's role and placement example."],
  ["part-3", "A pronoun suffix on a noun and one on a preposition are both genitive, but what differs?", ["Their relation to the host word", "Their person classification", "Whether they are pronouns"], "Their relation to the host word", "The source distinguishes مُضَاف إِلَيْهِ from a pronoun governed by حَرْف جَارّ."],
  ["supplement", "Which source term names the emphatic separator pronoun?", ["ضَمِيرُ الْفَصْلِ", "ضَمِيرُ الْمَفْعُولِ بِهِ", "ضَمِيرٌ مُسْتَتِرٌ"], "ضَمِيرُ الْفَصْلِ", "It is a construction-specific use described in the supplement."],
  ["supplement", "What does the source's demonstrative suffix ك reflect?", ["The person addressed", "The speaker's gender only", "The case of the demonstrative"], "The person addressed", "This is address agreement in the supplement."],
  ["supplement", "In كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَى, what role does كَذَٰلِكَ fill?", ["مَفْعُولٌ مُطْلَقٌ", "خَبَرٌ مُقَدَّمٌ", "مُضَافٌ إِلَيْهِ"], "مَفْعُولٌ مُطْلَقٌ", "The source explicitly identifies this role in the verbal example on p. 340."],
  ["supplement", "In كَذَٰلِكَ جَزَاءُ الْكَافِرِينَ, what role does كَذَٰلِكَ fill?", ["خَبَرٌ مُقَدَّمٌ", "مَفْعُولٌ مُطْلَقٌ", "فَاعِلٌ"], "خَبَرٌ مُقَدَّمٌ", "The source explicitly identifies this role in the nominal example on p. 340."]
].map(([curriculumPartId, prompt, choices, answer, feedback], index) => ({
  id: `personal-pronouns-q-${String(index + 1).padStart(2, "0")}`,
  curriculumPartId, prompt, choices, answer, feedback
}));

export default {
  id: "personal-pronouns",
  subject: "nahw",
  title: "Personal Pronouns",
  arabicTitle: "الضَّمَائِرُ",
  summary: "Unit 4 Section 1: pronoun classes, nominative, accusative, and genitive roles, plus the source's additional pronoun constructions.",
  explanation: "This course provides one source-ordered home for the Unit 4 personal-pronoun material. The older sentence lessons retain their role-specific explanations and stable activity IDs; this course teaches the shared pronoun framework and links those applications rather than deleting or duplicating them.",
  sourceReferences: ["FSTU Arabic, First Edition, Third Print (2024), Unit 4 Section 1, Introduction, Parts 1–3, Supplement, printed pp. 296–350. The source intentionally omits some predictable tashkīl; quoted forms are not silently reconstructed."],
  curriculumParts: parts,
  referenceTables: [
    {
      curriculumPartId: "part-1",
      caption: "The source’s pronouns as مُبْتَدَأ (FSTU Arabic, Unit 4 Section 1, p. 299). Forms and vowel marks follow the printed table.",
      headers: ["English", "ضَمِيرُ الْمُبْتَدَأ", "صِيغَة"],
      rows: [
        ["He / It", "هُوَ", "الْغَائِبُ"],
        ["They (m/d)", "هُمَا", "الْغَائِبَانِ"],
        ["They (m/p)", "هُمْ", "الْغَائِبُونَ"],
        ["She / It", "هِيَ", "الْغَائِبَةُ"],
        ["They (f/d)", "هُمَا", "الْغَائِبَتَانِ"],
        ["They (f/p)", "هُنَّ", "الْغَائِبَاتُ"],
        ["You (m/s)", "أَنْتَ", "الْمُخَاطَبُ"],
        ["You (m/d)", "أَنْتُمَا", "الْمُخَاطَبَانِ"],
        ["You (m/p)", "أَنْتُمْ", "الْمُخَاطَبُونَ"],
        ["You (f/s)", "أَنْتِ", "الْمُخَاطَبَةُ"],
        ["You (f/d)", "أَنْتُمَا", "الْمُخَاطَبَتَانِ"],
        ["You (f/p)", "أَنْتُنَّ", "الْمُخَاطَبَاتُ"],
        ["I", "أَنَا", "الْمُتَكَلِّمُ"],
        ["We", "نَحْنُ", "الْمُتَكَلِّمُونَ"]
      ]
    },
    {
      curriculumPartId: "part-2",
      caption: "The source’s individual, attached-object, and اِسْمُ إِنَّ pronoun forms (FSTU Arabic, Unit 4 Section 1, p. 326). Forms and vowel marks follow the printed table.",
      headers: ["English", "Pronoun as اِسْمُ إِنَّ", "Pronoun as مَفْعُولٌ بِهِ", "Individual Form", "صِيغَة"],
      rows: [
        ["He / Him", "إِنَّهُ", "سَمِعْتُهُ", "هُ", "الْغَائِبُ"],
        ["They / Them (m/d)", "إِنَّهُمَا", "سَمِعْتُهُمَا", "هُمَا", "الْغَائِبَانِ"],
        ["They / Them (m/p)", "إِنَّهُمْ", "سَمِعْتُهُمْ", "هُمْ", "الْغَائِبُونَ"],
        ["She / Her", "إِنَّهَا", "سَمِعْتُهَا", "هَا", "الْغَائِبَةُ"],
        ["They / Them (f/d)", "إِنَّهُمَا", "سَمِعْتُهُمَا", "هُمَا", "الْغَائِبَتَانِ"],
        ["They / Them (f/p)", "إِنَّهُنَّ", "سَمِعْتُهُنَّ", "هُنَّ", "الْغَائِبَاتُ"],
        ["You (m/s)", "إِنَّكَ", "سَمِعْتُكَ", "كَ", "الْمُخَاطَبُ"],
        ["You (m/d)", "إِنَّكُمَا", "سَمِعْتُكُمَا", "كُمَا", "الْمُخَاطَبَانِ"],
        ["You (m/p)", "إِنَّكُمْ", "سَمِعْتُكُمْ", "كُمْ", "الْمُخَاطَبُونَ"],
        ["You (f/s)", "إِنَّكِ", "سَمِعْتُكِ", "كِ", "الْمُخَاطَبَةُ"],
        ["You (f/d)", "إِنَّكُمَا", "سَمِعْتُكُمَا", "كُمَا", "الْمُخَاطَبَتَانِ"],
        ["You (f/p)", "إِنَّكُنَّ", "سَمِعْتُكُنَّ", "كُنَّ", "الْمُخَاطَبَاتُ"],
        ["I / Me", "إِنِّي", "سَمِعْتُنِي", "نِي", "الْمُتَكَلِّمُ"],
        ["We / Us", "إِنَّنَا", "سَمِعْتُنَا", "نَا", "الْمُتَكَلِّمُونَ"]
      ]
    },
    {
      curriculumPartId: "part-3",
      caption: "The source’s individual, genitive-after-preposition, and مُضَاف إِلَيْهِ pronoun forms (FSTU Arabic, Unit 4 Section 1, p. 334). Forms and vowel marks follow the printed table.",
      headers: ["English", "Pronoun as مَجْرُور", "Pronoun as مُضَافٍ إِلَيْهِ", "Individual Form", "صِيغَة"],
      rows: [
        ["His / Him", "لَهُ", "رَبُّهُ", "هُ", "الْغَائِبُ"],
        ["Their / Them (m/d)", "لَهُمَا", "رَبُّهُمَا", "هُمَا", "الْغَائِبَانِ"],
        ["Their / Them (m/p)", "لَهُمْ", "رَبُّهُمْ", "هُمْ", "الْغَائِبُونَ"],
        ["Hers / Her", "لَهَا", "رَبُّهَا", "هَا", "الْغَائِبَةُ"],
        ["Their / Them (f/d)", "لَهُمَا", "رَبُّهُمَا", "هُمَا", "الْغَائِبَتَانِ"],
        ["Their / Them (f/p)", "لَهُنَّ", "رَبُّهُنَّ", "هُنَّ", "الْغَائِبَاتُ"],
        ["Your (m/s)", "لَكَ", "رَبُّكَ", "كَ", "الْمُخَاطَبُ"],
        ["Your (m/d)", "لَكُمَا", "رَبُّكُمَا", "كُمَا", "الْمُخَاطَبَانِ"],
        ["Your (m/p)", "لَكُمْ", "رَبُّكُمْ", "كُمْ", "الْمُخَاطَبُونَ"],
        ["Your (f/s)", "لَكِ", "رَبُّكِ", "كِ", "الْمُخَاطَبَةُ"],
        ["Your (f/d)", "لَكُمَا", "رَبُّكُمَا", "كُمَا", "الْمُخَاطَبَتَانِ"],
        ["Your (f/p)", "لَكُنَّ", "رَبُّكُنَّ", "كُنَّ", "الْمُخَاطَبَاتُ"],
        ["My / Me", "لِي / لِيَ", "رَبِّي", "ي", "الْمُتَكَلِّمُ"],
        ["Our / Us", "لَنَا", "رَبُّنَا", "نَا", "الْمُتَكَلِّمُونَ"]
      ]
    },
    {
      curriculumPartId: "supplement",
      caption: "The source’s reciprocal بَعْض construction and word-by-word English mapping (FSTU Arabic, Unit 4 Section 1 Supplement, p. 345).",
      headers: ["Arabic form", "Printed role / pattern", "English mapping"],
      rows: [
        ["نَصَرَ", "فِعْلٌ", "helped"],
        ["بَعْضُ", "فَاعِلٌ · مُضَافٌ", "each …"],
        ["الْأَوْلَادِ", "مُضَافٌ إِلَيْهِ", "the children"],
        ["بَعْضًا", "مَفْعُولٌ بِهِ · نَكِرَةٌ", "… other"]
      ]
    }
  ],
  terminologyCards,
  examples,
  flashcards,
  quiz
};
