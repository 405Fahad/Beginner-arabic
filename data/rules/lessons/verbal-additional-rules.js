// FSTU Arabic, Unit 2 Section 2, Part 2. Explanations are paraphrased; selected
// worked examples are transcribed and cited, alongside course-authored practice.
// The source's numbered exercises are not copied.
const curriculumPartId = "additional-rules";

const examples = [
  {
    id: "verbal-additional-rules-ex-01",
    curriculumPartId,
    arabic: "سَيَزُورُ أَحْمَدُ الْمَكْتَبَةَ.",
    english: "Ahmad will visit the library.",
    page: 111,
    source: "New teaching example based on the future-particle rule.",
    breakdown: [
      { word: "سَـ", role: "حَرْفٌ", meaning: "particle indicating the near future" },
      { word: "يَزُورُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "visits" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-02",
    curriculumPartId,
    arabic: "سَوْفَ تَقْرَأُ مَرْيَمُ الرِّسَالَةَ.",
    english: "Maryam will read the letter.",
    page: 111,
    source: "New teaching example based on the future-particle rule.",
    breakdown: [
      { word: "سَوْفَ", role: "حَرْفٌ", meaning: "particle indicating the distant future" },
      { word: "تَقْرَأُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "reads" },
      { word: "مَرْيَمُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-03",
    curriculumPartId,
    arabic: "قَدْ يَصِلُ الْقِطَارُ مُبَكِّرًا.",
    english: "The train may arrive early.",
    page: 112,
    source: "New teaching example; read قَدْ with the tense and context of its verb.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفٌ", meaning: "verb particle; its reading depends on context" },
      { word: "يَصِلُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "arrives" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-04",
    curriculumPartId,
    arabic: "لَيَجْتَهِدَنَّ الطَّالِبُ.",
    english: "The student will most certainly strive.",
    page: 115,
    source: "New teaching example for emphatic lām and nūn, based on the formation sequence on p. 115; the lesson does not reproduce a source exercise.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis" },
      { word: "يَجْتَهِدَنَّ", role: "فِعْلٌ مُضَارِعٌ مُؤَكَّدٌ", meaning: "emphatic verb form" },
      { word: "الطَّالِبُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-05",
    curriculumPartId,
    arabic: "إِنَّمَا يَنْجَحُ الْمُثَابِرُ.",
    english: "Only the persistent student succeeds.",
    page: 124,
    source: "New teaching example for restriction with إِنَّمَا.",
    breakdown: [
      { word: "إِنَّمَا", role: "حَرْفُ حَصْرٍ", meaning: "restriction" },
      { word: "يَنْجَحُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "succeeds" },
      { word: "الْمُثَابِرُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-06", curriculumPartId,
    arabic: "قَدْ وَصَلَ الْبَاحِثُ.", english: "The researcher has indeed arrived.", page: 112,
    source: "Independently composed example of قَدْ with a past verb.",
    breakdown: [{ word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "emphatic particle" }, { word: "وَصَلَ", role: "فِعْلٌ مَاضٍ", meaning: "arrived" }]
  },
  {
    id: "verbal-additional-rules-ex-07", curriculumPartId,
    arabic: "لَيَحْفَظَنَّ الطَّالِبُ الدَّرْسَ.", english: "The student will most certainly memorize the lesson.", page: 115,
    source: "Independently composed example of emphatic لَام and نُونُ التَّأْكِيدِ.",
    breakdown: [{ word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis" }, { word: "يَحْفَظَنَّ", role: "فِعْلٌ مُضَارِعٌ مُؤَكَّدٌ", meaning: "future verb with nūn of emphasis" }]
  },
  {
    id: "verbal-additional-rules-ex-08", curriculumPartId,
    arabic: "الدَّرْسَ قَرَأَتْ مَرْيَمُ.", english: "It was the lesson that Maryam read.", page: 118,
    source: "Independently composed example of a fronted direct object; the cleft translation demonstrates the source's sentence-restructuring emphasis strategy.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, pp. 117–118.",
    breakdown: [{ word: "الدَّرْسَ", role: "مَفْعُولٌ بِهِ مُقَدَّمٌ", meaning: "fronted direct object for emphasis" }, { word: "قَرَأَتْ", role: "فِعْلٌ مَاضٍ", meaning: "past verb" }, { word: "مَرْيَمُ", role: "فَاعِلٌ", meaning: "subject" }]
  },
  {
    id: "verbal-additional-rules-ex-09", curriculumPartId,
    arabic: "مَا الْمُدِيرُ إِلَّا مُعَلِّمٌ.", english: "The director is only a teacher.", page: 119,
    source: "Independently composed nominal example of restriction; the خبر remains مَرْفُوع.",
    breakdown: [{ word: "مَا", role: "مَا الْمُشَبَّهَةُ بِلَيْسَ", meaning: "the source's ma resembling laysa" }, { word: "الْمُدِيرُ", role: "اِسْمُ مَا مَرْفُوعٌ", meaning: "subject of ما" }, { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction" }, { word: "مُعَلِّمٌ", role: "خَبَرُ مَا مَرْفُوعٌ", meaning: "predicate remains nominative in the source's pattern" }]
  },
  {
    id: "verbal-additional-rules-ex-10", curriculumPartId,
    arabic: "مَا حَضَرَ إِلَّا الْمُعَلِّمَةُ.", english: "Only the teacher attended.", page: 121,
    source: "Independently composed example of a delayed feminine فَاعِل after إِلَّا.",
    breakdown: [{ word: "حَضَرَ", role: "فِعْلٌ مَاضٍ مُذَكَّرٌ", meaning: "masculine verb, as in the source's condition" }, { word: "الْمُعَلِّمَةُ", role: "فَاعِلٌ مُؤَخَّرٌ", meaning: "delayed feminine subject" }]
  },
  {
    id: "verbal-additional-rules-ex-11", curriculumPartId,
    arabic: "إِنَّمَا يَسْتَرِيحُ الْمُسَافِرُ لَيْلًا.", english: "The traveler rests only at night.", page: 124,
    source: "Independently composed example with the emphasized adverb at the end.",
    breakdown: [{ word: "إِنَّمَا", role: "حَرْفُ حَصْرٍ غَيْرُ عَامِلٍ", meaning: "non-governing restriction particle" }, { word: "لَيْلًا", role: "مَفْعُولٌ فِيهِ", meaning: "time adverb; the restriction is conveyed by إِنَّمَا" }]
  },
  {
    id: "verbal-additional-rules-ex-12", curriculumPartId,
    arabic: "لَقَدْ سَمِعَ اللَّهُ.", english: "Indeed, Allah has heard.", page: 114,
    source: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 114. The lām adds extra emphasis and is not separately reflected in the translation.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 114.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "extra emphasis; not separately translated" },
      { word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "emphasis with the past verb" },
      { word: "سَمِعَ", role: "فِعْلٌ مَاضٍ", meaning: "heard" },
      { word: "اللَّهُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-13", curriculumPartId,
    arabic: "مَا كَذَبَ الْوَلَدُ قَطُّ", english: "The boy has never lied.", page: 116,
    source: "Printed past-negation example from the source's verb-emphasis summary; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116."
  },
  {
    id: "verbal-additional-rules-ex-14", curriculumPartId,
    arabic: "لَا يَعْبُدُ اللَّهَ إِلَّا مُؤْمِنٌ.", english: "Only a believer worships Allah.", page: 120,
    source: "Source example illustrating إِلَّا after the object, with the emphasized subject delayed after it.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 120.",
    breakdown: [
      { word: "لَا", role: "حَرْفُ نَفْيٍ", meaning: "negative particle" },
      { word: "يَعْبُدُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "worships" },
      { word: "اللَّهَ", role: "مَفْعُولٌ بِهِ", meaning: "object" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction / emphasis" },
      { word: "مُؤْمِنٌ", role: "فَاعِلٌ مُؤَخَّرٌ", meaning: "delayed subject; the point of emphasis" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-15", curriculumPartId,
    arabic: "جَاءَ الرِّجَالُ إِلَّا زَيْدًا.", english: "The men came except Zaid.", page: 121,
    source: "Source contrast example: affirmative sentence with a stated مُسْتَثْنًى مِنْهُ, so إِلَّا introduces exclusion.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 121."
  },
  {
    id: "verbal-additional-rules-ex-16", curriculumPartId,
    arabic: "مَا جَاءَ الرِّجَالُ إِلَّا زَيْدًا.", english: "The men did not come except Zaid.", page: 121,
    source: "Source contrast example: the negative sentence still states the group being excepted from.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 121."
  },
  {
    id: "verbal-additional-rules-ex-17", curriculumPartId,
    arabic: "مَا جَاءَ إِلَّا زَيْدٌ.", english: "Only Zaid came.", page: 121,
    source: "Source contrast example: no مُسْتَثْنًى مِنْهُ is stated; إِلَّا expresses restriction and زَيْدٌ retains its فَاعِل role.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 121."
  },
  {
    id: "verbal-additional-rules-ex-18", curriculumPartId,
    arabic: "إِنْ الرَّجُلُ إِلَّا قَائِمٌ.", english: "The man is surely standing.", page: 123,
    source: "Source nominal example of non-governing إِنْ النَّافِيَةُ followed by restrictive إِلَّا.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 123.",
    breakdown: [
      { word: "إِنْ", role: "حَرْفُ نَفْيٍ", meaning: "negative particle; non-governing" },
      { word: "الرَّجُلُ", role: "مُبْتَدَأٌ مَرْفُوعٌ", meaning: "subject" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction / emphasis" },
      { word: "قَائِمٌ", role: "خَبَرٌ مَرْفُوعٌ", meaning: "predicate; remains nominative" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-19", curriculumPartId,
    arabic: "إِنْ يَرْجُو الْمُؤْمِنُونَ إِلَّا الْجَنَّةَ.", english: "The believers hope only for Jannah.", page: 123,
    source: "Source verbal example of non-governing إِنْ النَّافِيَةُ followed by restrictive إِلَّا.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 123.",
    breakdown: [
      { word: "إِنْ", role: "حَرْفُ نَفْيٍ", meaning: "negative particle; non-governing" },
      { word: "يَرْجُو", role: "فِعْلٌ مُضَارِعٌ", meaning: "hopes" },
      { word: "الْمُؤْمِنُونَ", role: "فَاعِلٌ مَرْفُوعٌ", meaning: "subject" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction / emphasis" },
      { word: "الْجَنَّةَ", role: "مَفْعُولٌ بِهِ مَنْصُوبٌ", meaning: "object" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-20", curriculumPartId,
    arabic: "سَيَذْهَبُ زَيْدٌ", english: "Zaid will soon go.", page: 111,
    source: "Printed worked example for the near-future سَـ marker.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 111.",
    breakdown: [
      { word: "سَـ", role: "حَرْفٌ", meaning: "near-future marker; translated “soon”" },
      { word: "يَذْهَبُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "goes" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-21", curriculumPartId,
    arabic: "سَوْفَ يَذْهَبُ زَيْدٌ", english: "Zaid will go.", page: 111,
    source: "Printed worked example for the distant-future سَوْفَ marker, which the source says is best left untranslated.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 111.",
    breakdown: [
      { word: "سَوْفَ", role: "حَرْفٌ", meaning: "distant-future marker; not separately translated" },
      { word: "يَذْهَبُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "goes" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-22", curriculumPartId,
    arabic: "قَدْ ذَهَبَ زَيْدٌ", english: "Indeed, Zaid went.", page: 112,
    source: "Printed example for قَدْ before a past verb. The page also gives emphatic-do and has/have translation strategies.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 112.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "emphasis / verification" },
      { word: "ذَهَبَ", role: "فِعْلٌ مَاضٍ", meaning: "went" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-23", curriculumPartId,
    arabic: "قَدْ يَعْلَمُ اللَّهُ", english: "Indeed, Allah knows.", page: 112,
    source: "Printed context example for the emphatic reading of قَدْ before a present verb.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 112.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "emphasis in this context" },
      { word: "يَعْلَمُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "knows" },
      { word: "اللَّهُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-24", curriculumPartId,
    arabic: "قَدْ يَصْدُقُ الْكَذُوبُ", english: "Sometimes, a liar speaks the truth.", page: 112,
    source: "Printed context example for the sometimes reading of قَدْ before a present verb.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 112.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفُ تَقْلِيلٍ", meaning: "sometimes; occasional occurrence" },
      { word: "يَصْدُقُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "speaks the truth" },
      { word: "الْكَذُوبُ", role: "فَاعِلٌ", meaning: "liar" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-25", curriculumPartId,
    arabic: "قَدْ كَانَ مُحَمَّدٌ صَادِقًا", english: "Indeed, Muhammad was honest.", page: 113,
    source: "Printed example showing قَدْ before كَانَ, a ناقص verb.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 113.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "emphasis" },
      { word: "كَانَ", role: "فِعْلٌ نَاقِصٌ", meaning: "was" },
      { word: "مُحَمَّدٌ", role: "اِسْمُ كَانَ", meaning: "subject of كَانَ" },
      { word: "صَادِقًا", role: "خَبَرُ كَانَ", meaning: "predicate of كَانَ" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-26", curriculumPartId,
    arabic: "لَيَفْتَحُ الرَّجُلُ الْبَابَ", english: "Indeed, the man is opening the door.", page: 114,
    source: "Printed example for لَامُ الِابْتِدَاءِ before a present verb; the lām adds emphasis and is not separately reflected in the translation.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 114.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis; not separately translated" },
      { word: "يَفْتَحُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "is opening" },
      { word: "الرَّجُلُ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "الْبَابَ", role: "مَفْعُولٌ بِهِ", meaning: "object" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-27", curriculumPartId,
    arabic: "لَيَنْصُرَنَّ اللَّهُ الْمُسْلِمِينَ", english: "Allah will most definitely help the Muslims.", page: 115,
    source: "Printed construction example combining لَامُ الِابْتِدَاءِ with نُونُ التَّأْكِيدِ.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 115.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis prefix" },
      { word: "يَنْصُرَنَّ", role: "فِعْلٌ مُضَارِعٌ مُؤَكَّدٌ", meaning: "will most definitely help" },
      { word: "اللَّهُ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "الْمُسْلِمِينَ", role: "مَفْعُولٌ بِهِ", meaning: "object" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-28", curriculumPartId,
    arabic: "قَدْ صَدَقَ الْوَلَدُ", english: "The boy certainly spoke the truth.", page: 116,
    source: "Printed affirmative past example in the source's verb-emphasis summary; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "verification / emphasis" },
      { word: "صَدَقَ", role: "فِعْلٌ مَاضٍ", meaning: "spoke the truth" },
      { word: "الْوَلَدُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-29", curriculumPartId,
    arabic: "لَيَصْدُقُ الْوَلَدُ", english: "The boy certainly speaks the truth.", page: 116,
    source: "Printed present-tense lām example in the source's verb-emphasis summary; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis" },
      { word: "يَصْدُقُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "speaks the truth" },
      { word: "الْوَلَدُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-30", curriculumPartId,
    arabic: "لَيَصْدُقَنَّ الْوَلَدُ", english: "The boy will most certainly speak the truth.", page: 116,
    source: "Printed future-tense لَامُ الِابْتِدَاءِ plus نُونُ التَّأْكِيدِ example in the source's summary; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis prefix" },
      { word: "يَصْدُقَنَّ", role: "فِعْلٌ مُضَارِعٌ مُؤَكَّدٌ", meaning: "will most certainly speak the truth" },
      { word: "الْوَلَدُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-31", curriculumPartId,
    arabic: "لَنْ يَكْذِبَ الْوَلَدُ", english: "The boy will never lie.", page: 116,
    source: "Printed future-negation example in the source's verb-emphasis summary; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116.",
    breakdown: [
      { word: "لَنْ", role: "حَرْفُ نَفْيٍ", meaning: "emphatic future negation; governs the following verb" },
      { word: "يَكْذِبَ", role: "فِعْلٌ مُضَارِعٌ مَنْصُوبٌ", meaning: "lie" },
      { word: "الْوَلَدُ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-32", curriculumPartId,
    arabic: "لَنْ يَذْهَبَ زَيْدٌ", english: "Zaid will not go.", page: 116,
    source: "Printed sentence example introducing emphatic future negation with لَنْ.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116; repeated in the Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "لَنْ", role: "حَرْفُ نَفْيٍ", meaning: "emphatic future negation; governs the following verb" },
      { word: "يَذْهَبَ", role: "فِعْلٌ مُضَارِعٌ مَنْصُوبٌ", meaning: "go" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-33", curriculumPartId,
    arabic: "يَعْبُدُ الْمُسْلِمُونَ اللَّهَ", english: "The Muslims worship Allah.", page: 117,
    source: "Printed basic-order example introducing flexible word order and emphasis.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 117.",
    breakdown: [
      { word: "يَعْبُدُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "worship" },
      { word: "الْمُسْلِمُونَ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "اللَّهَ", role: "مَفْعُولٌ بِهِ", meaning: "object" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-34", curriculumPartId,
    arabic: "يَعْبُدُ اللَّهَ الْمُسْلِمُونَ", english: "The Muslims worship only Allah.", page: 117,
    source: "Printed order with the object before the subject; source translations place focus on Allah.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 117.",
    breakdown: [
      { word: "يَعْبُدُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "worship" },
      { word: "اللَّهَ", role: "مَفْعُولٌ بِهِ مُقَدَّمٌ", meaning: "fronted object; point of emphasis" },
      { word: "الْمُسْلِمُونَ", role: "فَاعِلٌ مُؤَخَّرٌ", meaning: "delayed subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-35", curriculumPartId,
    arabic: "اللَّهَ يَعْبُدُ الْمُسْلِمُونَ", english: "It is Allah whom the Muslims worship.", page: 117,
    source: "Printed fronted-object example. The source also gives “Muslims worship only Allah” as a translation strategy.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 117.",
    breakdown: [
      { word: "اللَّهَ", role: "مَفْعُولٌ بِهِ مُقَدَّمٌ", meaning: "fronted object; point of emphasis" },
      { word: "يَعْبُدُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "worship" },
      { word: "الْمُسْلِمُونَ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-36", curriculumPartId,
    arabic: "مَا مُحَمَّدٌ ﷺ إِلَّا رَسُولٌ", english: "Muhammad ﷺ is only a Messenger.", page: 119,
    source: "Printed nominal example for restriction with إِلَّا and مَا الْمُشَبَّهَةُ بِلَيْسَ.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 119.",
    breakdown: [
      { word: "مَا", role: "مَا الْمُشَبَّهَةُ بِلَيْسَ", meaning: "negative particle" },
      { word: "مُحَمَّدٌ", role: "اِسْمُ مَا مَرْفُوعٌ", meaning: "subject" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction; only" },
      { word: "رَسُولٌ", role: "خَبَرُ مَا مَرْفُوعٌ", meaning: "predicate remains nominative" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-37", curriculumPartId,
    arabic: "لَا يَعْبُدُ الْمُسْلِمُونَ أَحَدًا إِلَّا اللَّهَ", english: "The Muslims do not worship anyone except Allah.", page: 119,
    source: "Printed contrast example with the excepted-from word أَحَدًا stated; إِلَّا expresses exclusion.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 119.",
    breakdown: [
      { word: "لَا", role: "حَرْفُ نَفْيٍ", meaning: "negative particle" },
      { word: "يَعْبُدُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "worship" },
      { word: "الْمُسْلِمُونَ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "أَحَدًا", role: "مُسْتَثْنًى مِنْهُ", meaning: "stated group / excepted-from term" },
      { word: "إِلَّا", role: "حَرْفُ اسْتِثْنَاءٍ", meaning: "exclusion; except" },
      { word: "اللَّهَ", role: "مُسْتَثْنًى", meaning: "excluded item" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-38", curriculumPartId,
    arabic: "لَا يَعْبُدُ الْمُسْلِمُونَ إِلَّا اللَّهَ", english: "The Muslims worship only Allah.", page: 119,
    source: "Printed contrast example with no stated مُسْتَثْنًى مِنْهُ; إِلَّا expresses restriction.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 119.",
    breakdown: [
      { word: "لَا", role: "حَرْفُ نَفْيٍ", meaning: "negative particle" },
      { word: "يَعْبُدُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "worship" },
      { word: "الْمُسْلِمُونَ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction; only" },
      { word: "اللَّهَ", role: "مَفْعُولٌ بِهِ", meaning: "object; retains its sentence role" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-39", curriculumPartId,
    arabic: "إِنَّمَا الرَّجُلُ كَاذِبٌ", english: "The man is only a liar (also: The man is surely a liar).", page: 124,
    source: "Printed nominal example for إِنَّمَا; the source gives both “only” and “surely” readings.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 124.",
    breakdown: [
      { word: "إِنَّمَا", role: "حَرْفُ حَصْرٍ غَيْرُ عَامِلٍ", meaning: "non-governing restriction / emphasis" },
      { word: "الرَّجُلُ", role: "مُبْتَدَأٌ مَرْفُوعٌ", meaning: "subject" },
      { word: "كَاذِبٌ", role: "خَبَرٌ مَرْفُوعٌ", meaning: "predicate" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-40", curriculumPartId,
    arabic: "إِنَّمَا يَنَامُ الطِّفْلُ نَهَارًا", english: "Only the child sleeps during the day; the child sleeps only during the day.", page: 124,
    source: "Printed verbal example for إِنَّمَا; the source demonstrates different emphasis placements in translation.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 124.",
    breakdown: [
      { word: "إِنَّمَا", role: "حَرْفُ حَصْرٍ غَيْرُ عَامِلٍ", meaning: "non-governing restriction / emphasis" },
      { word: "يَنَامُ", role: "فِعْلٌ مُضَارِعٌ", meaning: "sleeps" },
      { word: "الطِّفْلُ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "نَهَارًا", role: "مَفْعُولٌ فِيهِ", meaning: "time adverb; the emphasized point can vary in English" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-41", curriculumPartId,
    arabic: "إِنَّ زَيْدًا قَائِمٌ", english: "Indeed, Zaid is standing.", page: 125,
    source: "Printed nominal example in the unit summary's sentence-emphasis chart; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنَّ", role: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", meaning: "emphasis particle; governing" },
      { word: "زَيْدًا", role: "اِسْمُ إِنَّ", meaning: "accusative subject" },
      { word: "قَائِمٌ", role: "خَبَرُ إِنَّ", meaning: "predicate" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-42", curriculumPartId,
    arabic: "لَزَيْدٌ قَائِمٌ", english: "Indeed, Zaid is standing.", page: 125,
    source: "Printed nominal example with لَامُ الِابْتِدَاءِ; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "non-governing emphasis" },
      { word: "زَيْدٌ", role: "مُبْتَدَأٌ مَرْفُوعٌ", meaning: "subject" },
      { word: "قَائِمٌ", role: "خَبَرٌ مَرْفُوعٌ", meaning: "predicate" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-43", curriculumPartId,
    arabic: "إِنَّ زَيْدًا لَقَائِمٌ", english: "Indeed, Zaid is standing.", page: 125,
    source: "Printed nominal example with اللَّامُ الْمُزَحْلَقَةُ on خَبَر إِنَّ; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنَّ", role: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", meaning: "emphasis particle; governing" },
      { word: "زَيْدًا", role: "اِسْمُ إِنَّ", meaning: "accusative subject" },
      { word: "لَـ", role: "اللَّامُ الْمُزَحْلَقَةُ", meaning: "non-governing emphasis" },
      { word: "قَائِمٌ", role: "خَبَرُ إِنَّ", meaning: "predicate" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-44", curriculumPartId,
    arabic: "قَدْ صَامَ زَيْدٌ", english: "Indeed, Zaid fasted.", page: 125,
    source: "Printed past-verb example in the unit summary's emphasis chart; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "قَدْ", role: "حَرْفُ تَحْقِيقٍ", meaning: "emphasis / verification" },
      { word: "صَامَ", role: "فِعْلٌ مَاضٍ", meaning: "fasted" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-45", curriculumPartId,
    arabic: "لَيَصُومَنَّ زَيْدٌ", english: "Zaid will most certainly fast.", page: 125,
    source: "Printed future-verb example in the unit summary's emphasis chart; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "لَـ", role: "لَامُ الِابْتِدَاءِ", meaning: "emphasis prefix" },
      { word: "يَصُومَنَّ", role: "فِعْلٌ مُضَارِعٌ مُؤَكَّدٌ", meaning: "will most certainly fast" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-46", curriculumPartId,
    arabic: "لَنْ يَصُومَ زَيْدٌ", english: "Zaid will not fast.", page: 125,
    source: "Printed negative-future example in the unit summary's emphasis chart; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "لَنْ", role: "حَرْفُ نَفْيٍ", meaning: "future negation; governs the following verb" },
      { word: "يَصُومَ", role: "فِعْلٌ مُضَارِعٌ مَنْصُوبٌ", meaning: "fast" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-47", curriculumPartId,
    arabic: "أَمْسِ صَامَ زَيْدٌ", english: "Yesterday, Zaid fasted.", page: 125,
    source: "Printed fronting example emphasizing the time element; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "أَمْسِ", role: "ظَرْفُ زَمَانٍ مُقَدَّمٌ", meaning: "fronted time adverb; emphasized" },
      { word: "صَامَ", role: "فِعْلٌ مَاضٍ", meaning: "fasted" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-48", curriculumPartId,
    arabic: "مَا صَامَ زَيْدٌ إِلَّا أَمْسِ", english: "Zaid fasted only yesterday.", page: 125,
    source: "Printed negative-restriction example focusing on a single sentence part; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "مَا", role: "حَرْفُ نَفْيٍ", meaning: "negative particle" },
      { word: "صَامَ", role: "فِعْلٌ مَاضٍ", meaning: "fasted" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction; only" },
      { word: "أَمْسِ", role: "ظَرْفُ زَمَانٍ", meaning: "time adverb; focus of restriction" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-49", curriculumPartId,
    arabic: "إِنَّمَا صَامَ زَيْدٌ أَمْسِ", english: "Zaid fasted only yesterday.", page: 125,
    source: "Printed إِنَّمَا example focusing on the final time expression; English gloss is course-provided.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنَّمَا", role: "حَرْفُ حَصْرٍ غَيْرُ عَامِلٍ", meaning: "non-governing restriction / emphasis" },
      { word: "صَامَ", role: "فِعْلٌ مَاضٍ", meaning: "fasted" },
      { word: "زَيْدٌ", role: "فَاعِلٌ", meaning: "subject" },
      { word: "أَمْسِ", role: "ظَرْفُ زَمَانٍ", meaning: "time adverb; final focus" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-50", curriculumPartId,
    arabic: "إِنَّمَا زَيْدٌ صَائِمٌ", english: "Zaid is only fasting (also: Zaid is surely fasting).", page: 125,
    source: "Printed nominal إِنَّمَا example; the English gloss is course-provided and reflects the source's two readings.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنَّمَا", role: "حَرْفُ حَصْرٍ غَيْرُ عَامِلٍ", meaning: "non-governing restriction / emphasis" },
      { word: "زَيْدٌ", role: "مُبْتَدَأٌ مَرْفُوعٌ", meaning: "subject" },
      { word: "صَائِمٌ", role: "خَبَرٌ مَرْفُوعٌ", meaning: "predicate" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-51", curriculumPartId,
    arabic: "إِنْ زَيْدٌ إِلَّا مَرِيضٌ", english: "Zaid is only sick.", page: 125,
    source: "Printed nominal restriction example in the Unit 2 Section 2 negative-particle summary.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنْ", role: "إِنْ النَّافِيَةُ", meaning: "negative particle; non-governing" },
      { word: "زَيْدٌ", role: "مُبْتَدَأٌ مَرْفُوعٌ", meaning: "subject" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction" },
      { word: "مَرِيضٌ", role: "خَبَرٌ مَرْفُوعٌ", meaning: "predicate" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-52", curriculumPartId,
    arabic: "إِنْ ذَهَبَ إِلَّا زَيْدٌ", english: "Only Zaid went.", page: 125,
    source: "Printed past verbal restriction example in the Unit 2 Section 2 negative-particle summary.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنْ", role: "إِنْ النَّافِيَةُ", meaning: "negative particle; non-governing" },
      { word: "ذَهَبَ", role: "فِعْلٌ مَاضٍ", meaning: "went" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction" },
      { word: "زَيْدٌ", role: "فَاعِلٌ مَرْفُوعٌ", meaning: "the only one who went" }
    ]
  },
  {
    id: "verbal-additional-rules-ex-53", curriculumPartId,
    arabic: "إِنْ يَذْهَبُ إِلَّا زَيْدٌ", english: "Only Zaid is going.", page: 125,
    source: "Printed present verbal restriction example in the Unit 2 Section 2 negative-particle summary.",
    sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Summary, p. 125.",
    breakdown: [
      { word: "إِنْ", role: "إِنْ النَّافِيَةُ", meaning: "negative particle; non-governing" },
      { word: "يَذْهَبُ", role: "فِعْلٌ مُضَارِعٌ مَرْفُوعٌ", meaning: "is going" },
      { word: "إِلَّا", role: "حَرْفُ حَصْرٍ", meaning: "restriction" },
      { word: "زَيْدٌ", role: "فَاعِلٌ مَرْفُوعٌ", meaning: "the only one going" }
    ]
  }
];

const flashcards = [
  ["Which two forms does the source use to introduce future meaning before a present verb?", "سَـ and سَوْفَ", "They precede a فِعْلٌ مُضَارِعٌ. (p. 111)"],
  ["What should guide the reading of قَدْ with a verb?", "The verb tense and the sentence context.", "With الْمَاضِي it can mark emphasis; with الْمُضَارِع its reading depends on context. (pp. 112–113)"],
  ["What does لَامُ الِابْتِدَاءِ contribute in the source's emphasis material?", "Emphasis; it does not itself change the sentence slot's iʿrāb.", "Distinguish emphasis from a governing particle. (p. 114)"],
  ["What is the function of نُونُ التَّأْكِيدِ?", "It adds emphasis to a verb in the forms described by the source.", "The source gives conditions and form changes; consult the lesson explanation before extending them. (pp. 115–116)"],
  ["What does لَنْ do in the future-meaning pattern?", "It negates the future action and makes the following الْمُضَارِع مَنْصُوبًا.", "The source says لَنْ gives emphatic future negation and renders the following present verb مَنْصُوبٌ. (p. 116)"],
  ["How can moving a sentence element to the beginning affect its meaning?", "It can place emphasis or focus on that element.", "Keep its grammatical role separate from its emphasized position. (pp. 117–118)"],
  ["What contrast does the source draw between exclusion and restriction with إِلَّا?", "Exclusion is used in affirmative sentences or when the excluded set is stated; a negative pattern without that set expresses restriction (“only”).", "Read the polarity and check whether مُسْتَثْنًى مِنْهُ is present. (pp. 119, 121)"],
  ["What does إِنَّمَا express in this section?", "Restriction or limitation: “only.”", "The source labels it حَرْفُ حَصْرٍ. (p. 124)"],
  ["What is the effect of إِنْ النَّافِيَةُ followed by إِلَّا in the described pattern?", "It restricts the statement, often translated with “only” or “surely,” without governing the following noun or verb.", "Do not confuse this إنْ with conditional إِنْ. (p. 123)"],
  ["What should you check when the فَاعِل is delayed in the source's additional patterns?", "The verb's position and the stated gender-agreement condition.", "When a feminine فَاعِل is delayed after إِلَّا, the source keeps the verb masculine. (pp. 120–121)"],
  ["How can قَدْ before الْمَاضِي be translated?", "With an emphatic reading such as “indeed/certainly,” “did,” or “has/have,” according to the sentence.", "The source gives several English options for this past pattern. (p. 112)"],
  ["What readings does the source give for قَدْ before الْمُضَارِع?", "It can mean “indeed/certainly” or “sometimes/maybe,” depending on context.", "The source names the latter use حَرْفُ تَقْلِيلٍ. (p. 112)"],
  ["What example does the source give for قَدْ before كَانَ?", "قَدْ كَانَ مُحَمَّدٌ صَادِقًا.", "This is the p. 113 example. لَقَدْ is a separate rule on p. 114."],
  ["What does لَامُ الِابْتِدَاءِ before الْمُضَارِع do in the source's pattern?", "It adds emphasis and gives the imperfect a present reading unless context indicates otherwise.", "This use is distinct from placing the lām before قَدْ. (p. 114)"],
  ["What sequence does the source give for adding نُونُ التَّأْكِيدِ to الْمُضَارِع?", "Place لَامُ الِابْتِدَاءِ before it, make the verb مَبْنِيًّا with fatḥa, and attach نُونُ التَّأْكِيدِ.", "The order of the changes is shown in the Unit 2 table. (p. 115)"],
  ["How does the source translate a verb with نُونُ التَّأْكِيدِ?", "With a strong future emphasis such as “will most certainly.”", "The source says this emphasized imperfect is translated in the future tense. (p. 115)"],
  ["Which three translation strategies does the source offer for a fronted sentence element?", "Emphasize it typographically, use “only,” or change the English sentence structure.", "Arabic fronting can carry emphasis while the word keeps its grammatical role. (p. 117)"],
  ["If a مَنْصُوب word begins the source's verbal sentence, does it become مُبْتَدَأ?", "No. It remains a fronted مَفْعُولٌ بِهِ; its position alone does not make it مُبْتَدَأ.", "The source explicitly distinguishes its position from its sentence role. (p. 118)"],
  ["In the source's negative restriction pattern with إِلَّا, what does omission of مُسْتَثْنًى مِنْهُ indicate?", "The construction is restriction, translated with “only,” rather than exclusion from a stated set.", "In this use, the following word keeps its sentence role instead of being labeled مُسْتَثْنًى. (p. 119)"],
  ["What happens to the verb when a feminine فَاعِل is delayed after إِلَّا in the source's example?", "The verb remains masculine.", "The source marks this as a specific agreement condition. (p. 121)"],
  ["What case does the source give for the خَبَر of مَا الْمُشَبَّهَةُ بِلَيْسِ before إِلَّا?", "مَرْفُوعٌ.", "The source notes this in its restriction example. (p. 119)"],
  ["How does إِنَّمَا behave in the source's sentence patterns?", "It is non-governing, can precede nominal or verbal sentences, and places the emphasized point at the end.", "The source translates it as “only” or “surely.” (p. 124)"],
  ["How does the source distinguish سَـ from سَوْفَ before الْمُضَارِع?", "سَـ marks the near future and is translated “soon”; سَوْفَ marks the distant future and is best left untranslated.", "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 111."],
  ["When لَامُ الِابْتِدَاءِ comes before قَدْ, how does the source handle it in translation?", "It adds extra emphasis but is not separately reflected in the translation.", "The source demonstrates this with لَقَدْ سَمِعَ اللَّهُ. FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 114."],
  ["How does the source mark emphatic negation of a past action?", "Use مَا with the past verb and قَطُّ (“never”).", "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116."],
  ["In the source's summary table, does قَطُّ pair with past or future negation?", "Past negation.", "The table contrasts مَا … قَطُّ for past negation with لَنْ for future negation. (p. 116)"],
  ["What is the grammatical role of مُؤْمِنٌ in لَا يَعْبُدُ اللَّهَ إِلَّا مُؤْمِنٌ?", "فَاعِلٌ مُؤَخَّرٌ (a delayed subject).", "The source places the emphasized فَاعِل after إِلَّا. (p. 120)"],
  ["When does the source treat إِلَّا as حَرْفُ حَصْرٍ rather than حَرْفُ الِاسْتِثْنَاءِ?", "In a negative sentence where no مُسْتَثْنًى مِنْهُ is stated; it then expresses “only.”", "With an affirmative sentence, or a negative sentence that states the excepted-from group, the source teaches exclusion. (pp. 119, 121)"]
].map(([question, answer, context], index) => ({
  id: `verbal-additional-rules-fc-${String(index + 1).padStart(2, "0")}`,
  curriculumPartId,
  category: "Part 2 — Additional Rules",
  tag: "Grammar Rule",
  question,
  answer,
  context,
  page: [111, 112, 114, 115, 116, 118, 119, 124, 123, 121, 112, 112, 113, 114, 115, 115, 117, 118, 119, 121, 119, 124, 111, 114, 116, 116, 120, 121][index],
  sourceReference: `FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. ${[111, 112, 114, 115, 116, 118, 119, 124, 123, 121, 112, 112, 113, 114, 115, 115, 117, 118, 119, 121, 119, 124, 111, 114, 116, 116, 120, 121][index]}.`
}));

const quiz = [
  {
    id: "verbal-additional-rules-q-01", curriculumPartId, prompt: "Which pair introduces future meaning before a present verb?",
    choices: ["سَـ / سَوْفَ", "إِلَّا / إِنَّمَا", "قَدْ / مَا"], answer: 0,
    feedback: "The source presents سَـ and سَوْفَ with the present verb. (p. 111)"
  },
  {
    id: "verbal-additional-rules-q-02", curriculumPartId, prompt: "What does نُونُ التَّأْكِيدِ do in the source's verb patterns?",
    choices: ["Adds emphasis to a verb", "Makes a noun genitive", "Marks a relative clause"], answer: 0,
    feedback: "Its attachment and forms have conditions described in this section. (pp. 115–116)"
  },
  {
    id: "verbal-additional-rules-q-03", curriculumPartId, prompt: "Which reading can إِنْ النَّافِيَةُ … إِلَّا express?",
    choices: ["Only / restriction", "A future affirmative", "A possessive phrase"], answer: 0,
    feedback: "The source distinguishes the negative-plus-exception pattern from a conditional إنْ. (p. 123)"
  },
  {
    id: "verbal-additional-rules-q-04", curriculumPartId, prompt: "What does إِنَّمَا mark in the described construction?",
    choices: ["Restriction", "A vocative", "An oath"], answer: 0,
    feedback: "The source identifies it as حَرْفُ حَصْرٍ. (p. 124)"
  },
  {
    id: "verbal-additional-rules-q-05", curriculumPartId, prompt: "If a sentence element is moved forward for emphasis, what must remain clear?",
    choices: ["Its grammatical role", "That it becomes a new word class", "That the verb is deleted"], answer: 0,
    feedback: "Emphasis and word order do not by themselves erase the element's role. (pp. 117–118)"
  },
  {
    id: "verbal-additional-rules-q-06", curriculumPartId, prompt: "Which English readings does the source give for قَدْ before a past verb?",
    choices: ["Indeed/certainly, did, or has/have (as context allows)", "Only a future meaning", "A command"], answer: 0,
    feedback: "The source lists multiple translations for قَدْ with الْمَاضِي. (p. 112)"
  },
  {
    id: "verbal-additional-rules-q-07", curriculumPartId, prompt: "What can قَدْ before a present verb express in the source?",
    choices: ["Emphasis or sometimes/maybe", "Past possession only", "A vocative"], answer: 0,
    feedback: "The source calls the sometimes/maybe use حَرْفُ تَقْلِيلٍ. (p. 112)"
  },
  {
    id: "verbal-additional-rules-q-08", curriculumPartId, prompt: "How does the source suggest translating a fronted element for emphasis?",
    choices: ["Use typography, “only,” or a restructured English sentence", "Always translate it as a subject", "Delete the element from English"], answer: 0,
    feedback: "The Arabic grammatical role remains distinct from the English emphasis strategy. (p. 117)"
  },
  {
    id: "verbal-additional-rules-q-09", curriculumPartId, prompt: "In a negative إِلَّا construction without a stated مُسْتَثْنًى مِنْهُ, what meaning does the source teach?",
    choices: ["Restriction (“only”)", "A regular affirmative exception", "A conditional clause"], answer: 0,
    feedback: "The source distinguishes restriction from exception by whether the excluded set is stated. (p. 119)"
  },
  {
    id: "verbal-additional-rules-q-10", curriculumPartId, prompt: "When a feminine فَاعِل is delayed after إِلَّا in the stated source pattern, what happens to the verb?",
    choices: ["It remains masculine", "It must become dual", "It becomes passive"], answer: 0,
    feedback: "This is a specific agreement note in the restriction examples. (p. 121)"
  },
  {
    id: "verbal-additional-rules-q-11", curriculumPartId, prompt: "After the source attaches نُونُ التَّأْكِيدِ to الْمُضَارِع, how is the verb classified?",
    choices: ["مَبْنِيٌّ عَلَى الْفَتْحِ", "مَجْرُورٌ بِالْكَسْرَةِ", "مَرْفُوعٌ بِالْوَاوِ"], answer: 0,
    feedback: "The source's formation sequence makes the emphatic imperfect مبنيًّا with fatḥa before attaching the nūn. (p. 115)"
  },
  {
    id: "verbal-additional-rules-q-12", curriculumPartId, prompt: "In the source's مَا الْمُشَبَّهَةُ بِلَيْسِ restriction example, what is the case of the خَبَر before إِلَّا?",
    choices: ["مَرْفُوعٌ", "مَنْصُوبٌ", "مَجْرُورٌ"], answer: 0,
    feedback: "The source explicitly notes that the خَبَر remains مَرْفُوعٌ in this pattern. (p. 119)"
  },
  {
    id: "verbal-additional-rules-q-13", curriculumPartId,
    prompt: "How does the source distinguish سَـ from سَوْفَ before الْمُضَارِع?",
    choices: ["سَـ marks the near future and is translated “soon”; سَوْفَ marks the distant future and is best left untranslated", "سَـ marks the distant future; سَوْفَ marks the near future", "Both are translated “indeed”"],
    answer: 0,
    feedback: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 111."
  },
  {
    id: "verbal-additional-rules-q-14", curriculumPartId,
    prompt: "When لَامُ الِابْتِدَاءِ comes before قَدْ, how does the source handle it in translation?",
    choices: ["It adds extra emphasis but is not separately reflected in the translation", "It changes the verb to the future tense", "It makes the following noun accusative"],
    answer: 0,
    feedback: "The source demonstrates this with لَقَدْ سَمِعَ اللَّهُ. FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 114."
  },
  {
    id: "verbal-additional-rules-q-15", curriculumPartId,
    prompt: "How does the p. 116 summary distinguish emphatic past negation from future negation?",
    choices: ["Past: مَا + الْمَاضِي + قَطُّ; future: لَنْ + الْمُضَارِع الْمَنْصُوب", "Past: لَنْ + الْمَاضِي; future: مَا + قَطُّ", "Past and future both use سَوْفَ"], answer: 0,
    feedback: "The summary pairs قَطُّ with past negation and shows لَنْ rendering the future verb مَنْصُوبًا. (p. 116)"
  },
  {
    id: "verbal-additional-rules-q-16", curriculumPartId,
    prompt: "In لَا يَعْبُدُ اللَّهَ إِلَّا مُؤْمِنٌ, what is مُؤْمِنٌ?",
    choices: ["فَاعِلٌ مُؤَخَّرٌ", "مُسْتَثْنًى", "مَفْعُولٌ بِهِ"], answer: 0,
    feedback: "The source identifies the delayed word after إِلَّا as the emphasized فَاعِل. (p. 120)"
  },
  {
    id: "verbal-additional-rules-q-17", curriculumPartId,
    prompt: "Which sentence expresses restriction because no مُسْتَثْنًى مِنْهُ is stated?",
    choices: ["مَا جَاءَ إِلَّا زَيْدٌ", "جَاءَ الرِّجَالُ إِلَّا زَيْدًا", "مَا جَاءَ الرِّجَالُ إِلَّا زَيْدًا"], answer: 0,
    feedback: "Without a stated group, the negative sentence uses إِلَّا for restriction: “Only Zaid came.” (p. 121)"
  }
];

const terminologyCards = [
  { id: "verbal-additional-rules-term-lam-ibtida", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Lām of initiation", arabic: "لَامُ الِابْتِدَاءِ", subtext: "Nahw Term", extra: "An emphasis particle discussed in the Unit 2 Section 2 additional rules. The p. 130 summary glosses it “a lām for emphasis.” See the source conditions before applying it.", tags: ["grammar-terms", "rules", "unit-2"] },
  { id: "verbal-additional-rules-term-nun-tawkid", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Nūn of emphasis", arabic: "نُونُ التَّأْكِيدِ", subtext: "Nahw Term", extra: "A nūn attached in the source's emphatic verb patterns; the p. 130 summary glosses it “a particle of emphasis.” The source distinguishes its forms and conditions.", tags: ["grammar-terms", "rules", "unit-2"] },
  { id: "verbal-additional-rules-term-harf-hasr", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Particle of restriction", arabic: "حَرْفُ حَصْرٍ", subtext: "Nahw Term", extra: "The p. 130 summary glosses this term “a particle of restriction.” The source uses this label for restrictive إِلَّا in a negative sentence without a stated مُسْتَثْنًى مِنْهُ, and for إِنَّمَا.", exampleArabic: "مَا جَاءَ إِلَّا زَيْدٌ", tags: ["grammar-terms", "rules", "unit-2"]},
  { id: "verbal-additional-rules-term-in-nafiyah", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Negative إِنْ", arabic: "إِنْ النَّافِيَةُ", subtext: "Nahw Term", extra: "The p. 130 summary glosses this term “a negative particle.” Distinguish the negative form from conditional إِنْ; with إِلَّا it participates in a restriction construction.", tags: ["grammar-terms", "rules", "unit-2"]},
  { id: "verbal-additional-rules-term-harf-tahqiq", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Particle of verification", arabic: "حَرْفُ تَحْقِيقٍ", subtext: "Nahw Term", extra: "The p. 130 summary glosses this term “a particle of emphasis.” The detailed rule labels قَدْ when it precedes a past verb and conveys verification or emphasis.", exampleArabic: "قَدْ وَصَلَ الْبَاحِثُ", tags: ["grammar-terms", "rules", "unit-2"]},
  { id: "verbal-additional-rules-term-harf-taqlil", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Particle indicating occasional occurrence", arabic: "حَرْفُ تَقْلِيلٍ", subtext: "Nahw Term", extra: "The source's label for the sometimes/maybe reading of قَدْ before a present verb.", exampleArabic: "قَدْ يَصِلُ الْقِطَارُ", tags: ["grammar-terms", "rules", "unit-2"]},
  { id: "verbal-additional-rules-term-fa-il-muakhkhar", category: "Unit 2 · Verbal Sentence Additional Rules", english: "Delayed subject", arabic: "فَاعِلٌ مُؤَخَّرٌ", subtext: "Nahw Term", extra: "The subject placed after إِلَّا as the emphasized point in the source's restriction pattern.", exampleArabic: "لَا يَعْبُدُ اللَّهَ إِلَّا مُؤْمِنٌ", tags: ["grammar-terms", "rules", "unit-2"]}
].map(term => {
  const termPages = {
    "verbal-additional-rules-term-lam-ibtida": "p. 114; Unit 2 Section 2 Summary, p. 130",
    "verbal-additional-rules-term-nun-tawkid": "pp. 115–116; Unit 2 Section 2 Summary, p. 130",
    "verbal-additional-rules-term-harf-hasr": "pp. 119, 121, 124; Unit 2 Section 2 Summary, p. 130",
    "verbal-additional-rules-term-in-nafiyah": "p. 123; Unit 2 Section 2 Summary, p. 130",
    "verbal-additional-rules-term-harf-tahqiq": "p. 112; Unit 2 Section 2 Summary, p. 130",
    "verbal-additional-rules-term-harf-taqlil": "p. 112",
    "verbal-additional-rules-term-fa-il-muakhkhar": "p. 120"
  };
  return {
    ...term,
    categoryArabic: "جُمْلَةٌ فِعْلِيَّةٌ",
    difficulty: "intermediate",
    sourceReference: `Concept mapping: FSTU Arabic, First Edition, Third Print (2024), Unit 2 Section 2 Part 2, ${termPages[term.id]}. This terminology card paraphrases the mapped rule; it is not a quotation.`
  };
});

export default {
  curriculumParts: [{
    id: curriculumPartId,
    title: "Part 2 — Additional Rules",
    summary: "Future markers, verb and sentence emphasis, restriction/exclusion, and the source's placement conditions.",
    explanation: "This follows Part 1 in Unit 2 Section 2. It covers near and distant future markers سَـ / سَوْفَ; the context-sensitive readings of قَدْ with past and present verbs, including حَرْفُ تَحْقِيقٍ and حَرْفُ تَقْلِيلٍ; لَامُ الِابْتِدَاءِ and the stated sequence for نُونُ التَّأْكِيدِ; focus through fronting; and restriction/exclusion with إِلَّا, إِنْ النَّافِيَةُ, and إِنَّمَا. The source's conditions for individual verb forms and sentence roles are retained in the cards and examples; cited pages remain the authority.",
    pages: "111–124"
  }],
  sourceReferences: ["FSTU Arabic, First Edition, Third Print (2024), Unit 2 Section 2, Part 2 — Additional Rules, printed pp. 111–124."],
  referenceTables: [
    {
      curriculumPartId,
      className: "slot-matrix",
      caption: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 121: distinguishing exclusion from emphasis with إِلَّا.",
      headers: ["Condition", "Source label", "Rule", "Printed example"],
      rows: [
        [{ arabic: "مُسْتَثْنًى مِنْهُ", english: "Affirmative; group mentioned" }, { arabic: "حَرْفُ اسْتِثْنَاءٍ", english: "Exclusion" }, "Except · governing · following word accusative", { arabic: "جَاءَ الرِّجَالُ إِلَّا زَيْدًا", english: "The men came except Zaid." }],
        [{ arabic: "مُسْتَثْنًى مِنْهُ", english: "Negative; group mentioned" }, { arabic: "حَرْفُ اسْتِثْنَاءٍ", english: "Exclusion" }, "Except · governing · following word accusative", { arabic: "مَا جَاءَ الرِّجَالُ إِلَّا زَيْدًا", english: "The men did not come except Zaid." }],
        [{ arabic: "مُسْتَثْنًى مِنْهُ", english: "Negative; group not mentioned" }, { arabic: "حَرْفُ حَصْرٍ", english: "Emphasis" }, "Only · non-governing · following word varies", { arabic: "مَا جَاءَ إِلَّا زَيْدٌ", english: "Only Zaid came." }]
      ]
    },
    {
      curriculumPartId,
      caption: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 121: a feminine فَاعِل after إِلَّا does not make the verb feminine in this pattern.",
      headers: ["Textbook marking", "Printed sentence", "Source note"],
      rows: [
        ["Correct", "مَا قَامَ إِلَّا فَاطِمَةُ", "The verb remains masculine when a feminine فَاعِل is the point of emphasis after إِلَّا."],
        ["Incorrect", "مَا قَامَتْ إِلَّا فَاطِمَةُ", "The source marks this feminine verb form as incorrect in the stated pattern."]
      ]
    }
  ],
  examples,
  flashcards,
  quiz,
  terminologyCards
};
