// Slot names, rules, examples, and page references follow First Steps to Understanding Nahw.
const flashcardTopics = [
  // Introduction and the essential slots (pp. 46, 61)
  ["Sentence structure", "Beginner", "What is a جُمْلَةٌ فِعْلِيَّةٌ?", "A sentence that commences with a verb.", "The textbook defines it by its opening word. p. 46."],
  ["Sentence structure", "Beginner", "Which two elements are essential in every جُمْلَةٌ فِعْلِيَّةٌ?", "A verb and a subject or deputy subject.", "The other slots are non-essential. p. 46."],
  ["Sentence structure", "Beginner", "Are the other verbal-sentence slots essential?", "No. They are non-essential.", "A جُمْلَةٌ فِعْلِيَّةٌ must have a verb and a subject or deputy subject. p. 46."],
  ["Sentence structure", "Intermediate", "What does PROSPECT help students remember?", "The slots of a جُمْلَةٌ فِعْلِيَّةٌ.", "Place/time, Reason, Object, Subject, degree/frequency, Exclusion, Clarification, State. p. 46."],
  ["Sentence structure", "Intermediate", "In ذَهَبَ الرَّجُلُ, identify the essential slots.", "ذَهَبَ = فِعْل; الرَّجُلُ = فَاعِل.", "The verb and subject are the essential slots. p. 47."],

  // Verb and subject (p. 47)
  ["فعل and فاعل", "Beginner", "What is the فَاعِل?", "The one who carries out the action.", "Example: in ذَهَبَ الرَّجُلُ, الرَّجُلُ is the فَاعِل. p. 47."],
  ["فعل and فاعل", "Beginner", "What is the i‘rab of فَاعِل?", "مَرْفُوعٌ.", "The textbook’s rule for the subject. p. 47."],
  ["فعل and فاعل", "Beginner", "Where does the فَاعِل come in relation to the فِعْل?", "After the فِعْل.", "This is the textbook’s stated word order rule. p. 47."],
  ["فعل and فاعل", "Intermediate", "In ذَهَبَ الرَّجُلُ, what is the tarkīb of الرَّجُلُ?", "فَاعِلٌ مَرْفُوعٌ.", "The man performs the action and is the subject. p. 47."],
  ["فعل and فاعل", "Beginner", "How does the textbook say the فِعْل changes when its فَاعِل is feminine?", "Use the feminine verb form (صِيغَةُ الْغَائِبَةِ).", "Example: ذَهَبَتْ فَاطِمَةُ. p. 47."],
  ["فعل and فاعل", "Intermediate", "Complete the textbook example: ___ فَاطِمَةُ (Fatima went).", "ذَهَبَتْ فَاطِمَةُ.", "The feminine فَاعِل takes the feminine form of the verb. p. 47."],
  ["فعل and فاعل", "Intermediate", "What pronunciation adjustment is shown in ذَهَبَتِ الْبِنْتُ?", "The تْ is given a kasrah before الْـ for easier pronunciation.", "The textbook gives ذَهَبَتْ الْبِنْتُ → ذَهَبَتِ الْبِنْتُ. p. 47."],
  ["فعل and فاعل", "Beginner", "When the فَاعِل is dual or plural, what verb form does this textbook use?", "The verb remains in the singular form of الْغَائِب or الْغَائِبَة.", "The textbook examples keep the verb singular. p. 47."],
  ["فعل and فاعل", "Intermediate", "In مَا جَاءَ الرَّجُلُ, what is مَا called in tarkīb?", "حَرْفُ نَفْيٍ.", "The textbook says a negative particle is labeled حَرْفُ نَفْيٍ. p. 47."],
  ["فعل and فاعل", "Intermediate", "In a negative verbal sentence, what label is given to the negative particle?", "حَرْفُ نَفْيٍ.", "This is the tarkīb label specified by the textbook. p. 47."],
  ["فعل and فاعل", "Beginner", "In what order does the textbook translate فِعْل and فَاعِل?", "Translate the فَاعِل first, then the فِعْل.", "This is the translation note on p. 47."],
  ["فعل and فاعل", "Advanced", "Analyze ذَهَبَ الرَّجُلُ: give each word’s slot and the subject’s i‘rab.", "ذَهَبَ: فِعْل; الرَّجُلُ: فَاعِل مَرْفُوع.", "The فَاعِل performs the action, follows the verb, and is مَرْفُوع. p. 47."],
  ["فعل and فاعل", "Intermediate", "Which slot is obligatory alongside the verb in an active sentence: مفعول به or فاعل?", "فَاعِل.", "The essential slots are a verb and a subject or deputy subject. pp. 46–47."],
  ["فعل and فاعل", "Advanced", "The فَاعِل is feminine. What must happen to the verb form?", "It must be in its feminine form.", "This is the agreement rule stated in the textbook. p. 47."],

  // Objects (p. 48)
  ["مفعول به", "Beginner", "What is the مَفْعُولٌ بِهِ?", "The one upon whom the action is carried out.", "Textbook definition. p. 48."],
  ["مفعول به", "Beginner", "What is the i‘rab of مَفْعُولٌ بِهِ?", "مَنْصُوبٌ.", "Textbook rule. p. 48."],
  ["مفعول به", "Intermediate", "What is the normal position of مَفْعُولٌ بِهِ relative to فَاعِل?", "After the فَاعِل.", "The textbook says this order applies in Arabic and English. p. 48."],
  ["مفعول به", "Intermediate", "In سَمِعَ الرَّجُلُ الْقُرْآنَ, identify الْقُرْآنَ.", "مَفْعُولٌ بِهِ مَنْصُوبٌ.", "The Quran is what the man heard. p. 48."],
  ["مفعول به", "Beginner", "Can some verbs take two objects according to the textbook?", "Yes. Some verbs have a direct and an indirect object.", "The example is رَزَقَ اللهُ الرَّجُلَ مَالًا. p. 48."],
  ["مفعول به", "Intermediate", "In رَزَقَ اللهُ الرَّجُلَ مَالًا, what English role does الرَّجُلَ have in the study chart?", "Direct object.", "الرَّجُلَ is the first مَفْعُولٌ بِهِ in this chart’s mapping."],
  ["مفعول به", "Intermediate", "In رَزَقَ اللهُ الرَّجُلَ مَالًا, what is مَالًا in the study chart?", "مَفْعُولٌ بِهِ ثَانٍ; the indirect object.", "The second object follows the first مَفْعُولٌ بِهِ in the chart’s mapping."],
  ["مفعول به", "Beginner", "What is the i‘rab of مَفْعُولٌ بِهِ ثَانٍ?", "مَنْصُوبٌ.", "The textbook states this explicitly. p. 48."],
  ["مفعول به", "Intermediate", "Where does مَفْعُولٌ بِهِ ثَانٍ come relative to مَفْعُولٌ بِهِ?", "After مَفْعُولٌ بِهِ.", "This is the textbook’s stated order. p. 48."],
  ["مفعول به", "Advanced", "Give the study chart’s English object roles in رَزَقَ اللهُ الرَّجُلَ مَالًا.", "الرَّجُلَ = direct object; مَالًا = indirect object.", "The former is مَفْعُولٌ بِهِ; the latter is مَفْعُولٌ بِهِ ثَانٍ in this chart’s mapping."],
  ["مفعول به", "Advanced", "Tarkīb: سَمِعَ الرَّجُلُ الْقُرْآنَ.", "سَمِعَ: فِعْل; الرَّجُلُ: فَاعِل; الْقُرْآنَ: مَفْعُولٌ بِهِ.", "This follows the textbook’s own example and labels. p. 48."],

  // Deputy subject (p. 49)
  ["نائب الفاعل", "Beginner", "What is the نَائِبُ الْفَاعِلِ?", "The one upon whom the action is carried out in the passive sentence.", "Example: الْقُرْآنُ in سُمِعَ الْقُرْآنُ. p. 49."],
  ["نائب الفاعل", "Beginner", "What verb form is used with نَائِبُ الْفَاعِلِ?", "فِعْلٌ مَجْهُولٌ (passive verb).", "The textbook states the verb is passive. p. 49."],
  ["نائب الفاعل", "Intermediate", "When a sentence is changed to passive in the textbook’s pattern, what happens to فَاعِل?", "It is removed.", "The مَفْعُولٌ بِهِ then becomes نَائِبُ الْفَاعِلِ. p. 49."],
  ["نائب الفاعل", "Intermediate", "In the passive transformation, what happens to مَفْعُولٌ بِهِ?", "It becomes نَائِبُ الْفَاعِلِ.", "The textbook’s active/passive example is سَمِعَ الرَّجُلُ الْقُرْآنَ → سُمِعَ الْقُرْآنُ. p. 49."],
  ["نائب الفاعل", "Beginner", "What is the i‘rab of نَائِبُ الْفَاعِلِ?", "مَرْفُوعٌ.", "Textbook rule. p. 49."],
  ["نائب الفاعل", "Intermediate", "In سُمِعَ الْقُرْآنُ, identify the verb and الْقُرْآنُ.", "سُمِعَ: فِعْلٌ مَجْهُولٌ; الْقُرْآنُ: نَائِبُ الْفَاعِلِ مَرْفُوعٌ.", "The textbook’s passive example. p. 49."],
  ["نائب الفاعل", "Intermediate", "With what does the passive verb agree in gender?", "نَائِبُ الْفَاعِلِ.", "The textbook states gender agreement with نائب الفاعل. p. 49."],
  ["نائب الفاعل", "Advanced", "If an active verb has two objects, what happens to the first object in the passive?", "The first becomes نَائِبُ الْفَاعِلِ and is مَرْفُوعٌ.", "The second remains مَفْعُولٌ بِهِ and مَنْصُوبٌ. p. 49."],
  ["نائب الفاعل", "Advanced", "In رُزِقَ الرَّجُلُ مَالًا, identify the slots.", "رُزِقَ: فِعْلٌ مَجْهُولٌ; الرَّجُلُ: نَائِبُ الْفَاعِلِ; مَالًا: مَفْعُولٌ بِهِ.", "The textbook’s passive two-object example. p. 49."],

  // Adverbs of place and time (p. 50)
  ["مفعول فيه", "Beginner", "What extra information can an adverb give about the verb?", "Information about the time or place of the action.", "Textbook introduction to مَفْعُولٌ فِيهِ. p. 50."],
  ["مفعول فيه", "Beginner", "What is the i‘rab of مَفْعُولٌ فِيهِ?", "مَنْصُوبٌ.", "Textbook rule. p. 50."],
  ["مفعول فيه", "Intermediate", "Where may مَفْعُولٌ فِيهِ appear in the sentence?", "At the beginning or at the end.", "Both positions are explicitly allowed. p. 50."],
  ["مفعول فيه", "Intermediate", "In جَاءَ الضُّيُوفُ الْبَارِحَةَ, identify الْبَارِحَةَ.", "مَفْعُولٌ فِيهِ; an adverb of time.", "It means last night in the example. p. 50."],
  ["مفعول فيه", "Intermediate", "What words might English need to add when translating مَفْعُولٌ فِيهِ?", "Words such as “at,” “on,” or “in.”", "The textbook notes these may be needed in translation. p. 50."],

  // Degree and frequency (pp. 51–52)
  ["مفعول مطلق", "Beginner", "What does an adverb of degree show?", "The degree to which an action occurs.", "Textbook definition. p. 51."],
  ["مفعول مطلق", "Beginner", "What is the textbook’s term for the adverb of degree in صَبَرَ الرَّجُلُ صَبْرًا?", "مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ.", "صَبْرًا expresses “very” in the example. p. 51."],
  ["مفعول مطلق", "Beginner", "What is the i‘rab of مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ?", "مَنْصُوبٌ.", "Textbook rule. p. 51."],
  ["مفعول مطلق", "Beginner", "What form must مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ take according to this textbook?", "نَكِرَةٌ.", "Textbook rule. p. 51."],
  ["مفعول مطلق", "Intermediate", "What is the relationship between مُطْلَقٌ لِلتَّأْكِيدِ and the sentence verb?", "It is the مَصْدَر of that verb.", "Example: صَبَرَ / صَبْرًا. p. 51."],
  ["مفعول مطلق", "Advanced", "Where does مُطْلَقٌ لِلتَّأْكِيدِ usually occur?", "After فَاعِل, and after مَفْعُولٌ بِهِ if there is one.", "The textbook says “usually.” p. 51."],
  ["مفعول مطلق", "Intermediate", "How can مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ be translated?", "With “so,” “very,” or “extremely” before the verb translation.", "It is not translated as a مَصْدَر would normally be. p. 51."],
  ["مفعول مطلق", "Beginner", "What does an adverb of frequency show?", "How often the action occurs.", "Example: twice in جَلَسَ الْوَلَدُ جَلْسَتَيْنِ. p. 52."],
  ["مفعول مطلق", "Intermediate", "What is the textbook term for frequency expressed by a verbal noun pattern?", "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ.", "The textbook presents it as one form of frequency. p. 52."],
  ["مفعول مطلق", "Intermediate", "How may a specific مَصْدَر express frequency?", "It can be used to count occurrences; it is usually on the pattern فَعْلَة.", "The textbook gives singular, dual, and plural forms. p. 52."],
  ["مفعول مطلق", "Intermediate", "What dual and plural forms of فَعْلَة are mentioned for frequency?", "Its dual and plural forms.", "The textbook names the pattern فَعْلَة and its dual/plural. p. 52."],
  ["مفعول مطلق", "Beginner", "What other kind of word can express frequency besides a specific مَصْدَر?", "A special frequency word, such as مَرَّةٌ.", "The book shows مَرَّةٌ, مَرَّتَيْنِ, and مَرَّاتٍ. p. 52."],
  ["مفعول مطلق", "Intermediate", "In جَلَسَ الْوَلَدُ جَلْسَتَيْنِ, what does جَلْسَتَيْنِ mean?", "Twice; it expresses frequency.", "It is an example of مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ. p. 52."],

  // Reason (p. 53)
  ["مفعول له", "Beginner", "What does مَفْعُولٌ لَهُ express?", "The reason the subject carries out the verb.", "Textbook definition. p. 53."],
  ["مفعول له", "Beginner", "What is the i‘rab of مَفْعُولٌ لَهُ?", "مَنْصُوبٌ.", "Textbook rule. p. 53."],
  ["مفعول له", "Beginner", "What definiteness form does the textbook require for مَفْعُولٌ لَهُ?", "نَكِرَةٌ.", "Textbook rule. p. 53."],
  ["مفعول له", "Intermediate", "How is its مَصْدَر related to the sentence’s فِعْل?", "It is a مَصْدَر, but not the مَصْدَر of the sentence’s فِعْل.", "This distinguishes it from the textbook’s مُطْلَق example. p. 53."],
  ["مفعول له", "Intermediate", "In يَقْرَأُ الرَّجُلُ الْقُرْآنَ احْتِسَابًا, identify احْتِسَابًا.", "مَفْعُولٌ لَهُ مَنْصُوبٌ.", "It expresses the reason; the translation is “in hope of reward.” p. 53."],

  // State (p. 54)
  ["حال", "Beginner", "What are the two elements of حَال?", "ذُو الْحَال and الْحَال.", "ذُو الْحَال is the noun whose state is mentioned; الْحَال is that state. p. 54."],
  ["حال", "Beginner", "What is the i‘rab of حَال?", "مَنْصُوبٌ.", "Textbook rule. p. 54."],
  ["حال", "Beginner", "What form does a regular حَال take?", "نَكِرَةٌ.", "The textbook’s rule for a regular حَال. p. 54."],
  ["حال", "Intermediate", "With what does الْحَال agree?", "ذُو الْحَال in number and gender.", "The book demonstrates singular, dual, and plural; masculine and feminine. p. 54."],
  ["حال", "Intermediate", "In تَقْرَأُ الْبِنْتُ الْقُرْآنَ خَاشِعَةً, identify خَاشِعَةً.", "حَالٌ مِنَ الْفَاعِلِ.", "The girl is the ذُو الْحَال; the word describes her state. p. 54."],
  ["حال", "Advanced", "What Tarkīb phrase does the textbook add after حَال to identify its صاحب?", "مِنَ الـ…", "Example: حَالٌ مِنَ الْفَاعِلِ. p. 54."],

  // Clarification (p. 55)
  ["تمييز", "Beginner", "What is the purpose of تَمْيِيز?", "To help resolve an ambiguity.", "The textbook mentions ambiguity in weights, volume, measurements, distances, and numbers. p. 55."],
  ["تمييز", "Beginner", "What is the i‘rab of تَمْيِيز?", "مَنْصُوبٌ.", "Textbook rule. p. 55."],
  ["تمييز", "Beginner", "What form does تَمْيِيز take in the textbook’s regular examples?", "نَكِرَةٌ.", "The textbook’s note explains a شبه الجملة qualification separately. p. 55."],
  ["تمييز", "Intermediate", "Can a جُمْلَةٌ اسْمِيَّةٌ also contain تَمْيِيز?", "Yes.", "The book gives الْقَلْبُ مَمْلُوءٌ نُورًا. p. 55."],
  ["تمييز", "Intermediate", "In يَمْلَأُ الْإِيمَانُ الْقَلْبَ نُورًا, identify نُورًا.", "تَمْيِيزٌ مَنْصُوبٌ.", "It clarifies what the heart is filled with. p. 55."],
  ["تمييز", "Intermediate", "How may تَمْيِيز be translated?", "With “with,” “in,” or “of,” depending on the example.", "The textbook gives these translation options. p. 55."],

  // Exclusion (p. 56)
  ["استثناء", "Beginner", "What does اِسْتِثْنَاء do?", "It removes someone or something from what was mentioned before.", "Textbook definition. p. 56."],
  ["استثناء", "Beginner", "What are the three elements of اِسْتِثْنَاء?", "مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, and مُسْتَثْنًى.", "The textbook lists these three elements. p. 56."],
  ["استثناء", "Beginner", "Which word is the حَرْفُ الِاسْتِثْنَاءِ in the textbook lesson?", "إِلَّا.", "The book identifies إِلَّا as the particle of exclusion. p. 56."],
  ["استثناء", "Intermediate", "What is مُسْتَثْنًى مِنْهُ?", "The element from which the exclusion is taking place.", "Textbook definition. p. 56."],
  ["استثناء", "Intermediate", "What is مُسْتَثْنًى?", "The excluded word; in the example it follows إِلَّا.", "Textbook definition and example. p. 56."],
  ["استثناء", "Beginner", "What is the i‘rab of مُسْتَثْنًى in the construction taught here?", "مَنْصُوبٌ.", "The textbook’s stated rule. p. 56."],
  ["استثناء", "Intermediate", "In جَاءَ الطُّلَّابُ إِلَّا زَيْدًا, identify the three elements.", "الطُّلَّابُ: مُسْتَثْنًى مِنْهُ; إِلَّا: حَرْفُ الِاسْتِثْنَاءِ; زَيْدًا: مُسْتَثْنًى.", "Textbook example. p. 56."],
  ["استثناء", "Advanced", "Can a جُمْلَةٌ اسْمِيَّةٌ also have مُسْتَثْنًى?", "Yes.", "The textbook states this explicitly. p. 56."],
  ["مفعول مطلق", "Beginner", "What is the i‘rab of مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ (the frequency slot)?", "مَنْصُوبٌ.", "The i‘rāb row in the slot chart marks the frequency slot accusative. p. 52."]
];

const flashcards = flashcardTopics.map(([category, difficulty, question, arabic, context], index) => ({
  id: `verbal-sentence-slots-fc-${String(index + 1).padStart(2, '0')}`,
  question: question.replace(/textbook/gi, 'lesson').replace(/\bbook\b/gi, 'lesson'),
  answer: arabic,
  context: context
    .replace(/\bpp?\.\s*\d+(?:[–-]\d+)?\.?/gi, '')
    .replace(/textbook/gi, 'lesson')
    .replace(/\bbook\b/gi, 'lesson')
    .replace(/\s+/g, ' ')
    .trim(),
  tag: `${category} · ${difficulty}`,
  category,
  difficulty
}));

export default {
  "id": "verbal-sentence-slots",
  "subject": "nahw",
  "title": "Verbal Sentence Slots",
  "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ",
  "summary": "The essential and non-essential slots of a جملة فعلية, organized by DING.",
  "explanation": "A جملة فعلية is a sentence which commences with a verb. Along with the verb, it can have up to a further nine slots. It must comprise a verb and a subject or deputy subject. These are its essential slots; the other slots are non-essential and are not necessary within the sentence. PROSPECT is a mnemonic for the slots: Place and time; Reason; Object (direct and indirect); Subject (and deputy subject); degree and frequency; Exclusion; Clarification; State.",
  "sourceReferences": [
    "First Steps to Understanding Nahw, UNIT 2 Section 2, Introduction and Summary, pp. 46 and 61.",
    "DING: UNIT 1, Part 1: Nouns, p. 9.",
    "Slot rules and Tarkib: UNIT 2 Section 2, Parts 1–9, pp. 47–56.",
    "The direct / indirect English labels for the two-object columns follow the learner's requested chart mapping. The textbook example on p. 48 assigns those English roles in the opposite order."
  ],
  "agreementTable": {
    "className": "slot-matrix",
    "direction": "rtl",
    "caption": "DING describes noun characteristics. A dash means that no slot-specific DING condition is listed here.",
    "headers": [
      { "english": "DING", "detail": "Noun characteristics" },
      { "arabic": "فِعْل", "english": "Verb" },
      { "arabic": "فَاعِل / نَائِبُ الْفَاعِل", "english": "Subject / Deputy Subject" },
      { "arabic": "مَفْعُولٌ بِهِ", "english": "Direct Object" },
      { "arabic": "مَفْعُولٌ بِهِ ثَانٍ", "english": "Indirect Object" },
      { "arabic": "مَفْعُولٌ فِيهِ", "english": "Adverb of Place / Time" },
      { "arabic": "مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ", "english": "Adverb of Degree" },
      { "arabic": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ", "english": "Adverb of Frequency" },
      { "arabic": "مَفْعُولٌ لَهُ", "english": "Adverb of Reason" },
      { "arabic": "حَال", "english": "State" },
      { "arabic": "تَمْيِيز", "english": "Clarification" },
      { "arabic": "اسْتِثْنَاء", "english": "Exclusion" }
    ],
    "rows": [
      [
        { "code": "D", "english": "Definite / Indefinite" },
        { "text": "—" }, { "text": "—" }, { "text": "—" }, { "text": "—" }, { "text": "—" },
        { "arabic": "نَكِرَة", "english": "Indefinite" }, { "text": "—" },
        { "arabic": "نَكِرَة", "english": "Indefinite" },
        { "arabic": "نَكِرَة", "english": "Indefinite" },
        { "arabic": "نَكِرَة", "english": "Indefinite" }, { "text": "—" }
      ],
      [
        { "code": "I", "english": "I‘rab" },
        { "text": "—" },
        { "arabic": "مَرْفُوع", "english": "Nominative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" },
        { "arabic": "مَنْصُوب", "english": "Accusative" }
      ],
      [
        { "code": "N", "english": "Number" },
        { "text": "—" },
        { "arabic": "مُفْرَد / مُثَنَّى / جَمْع", "english": "Singular / Dual / Plural", "detail": "For a dual or plural فَاعِل, the verb remains singular." },
        { "text": "—" }, { "text": "—" }, { "text": "—" }, { "text": "—" },
        { "arabic": "مُفْرَد / مُثَنَّى / جَمْع", "english": "Singular / Dual / Plural" },
        { "text": "—" },
        { "arabic": "ذُو الْحَال", "english": "Agrees with the noun whose state is described" },
        { "text": "—" }, { "text": "—" }
      ],
      [
        { "code": "G", "english": "Gender" },
        { "text": "—" },
        { "arabic": "مُذَكَّر / مُؤَنَّث", "english": "Masculine / Feminine", "detail": "The verb is feminine when فَاعِل is feminine; it agrees in gender with نَائِبُ الْفَاعِل." },
        { "text": "—" }, { "text": "—" }, { "text": "—" }, { "text": "—" }, { "text": "—" }, { "text": "—" },
        { "arabic": "ذُو الْحَال", "english": "Agrees with the noun whose state is described" },
        { "text": "—" }, { "text": "—" }
      ]
    ]
  },
  "examples": [
    {
      "id": "verbal-sentence-slots-ex-1",
      "arabic": "ذَهَبَ الرَّجُلُ",
      "english": "The man went.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 1: Subject, p. 47.",
      "breakdown": [
        { "word": "ذَهَبَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-2",
      "arabic": "سَمِعَ الرَّجُلُ الْقُرْآنَ",
      "english": "The man heard the Quran.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 2: Objects (Direct and Indirect), p. 48.",
      "breakdown": [
        { "word": "سَمِعَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْقُرْآنَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Object" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-3",
      "arabic": "رَزَقَ اللهُ الرَّجُلَ مَالًا",
      "english": "Allah gave the man wealth.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 2: Objects (Direct and Indirect), p. 48.",
      "breakdown": [
        { "word": "رَزَقَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "اللهُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الرَّجُلَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Indirect object" },
        { "word": "مَالًا", "role": "مَفْعُولٌ بِهِ ثَانٍ", "meaning": "Direct object" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-4",
      "arabic": "سُمِعَ الْقُرْآنُ",
      "english": "The Quran was heard.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 3: Deputy Subject, p. 49.",
      "breakdown": [
        { "word": "سُمِعَ", "role": "فِعْلٌ مَجْهُولٌ", "meaning": "Passive verb" },
        { "word": "الْقُرْآنُ", "role": "نَائِبُ الْفَاعِلِ", "meaning": "Deputy Subject" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-5",
      "arabic": "جَاءَ الضُّيُوفُ الْبَارِحَةَ",
      "english": "Last night, the guests came.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 4: Adverbs of Time and Place, p. 50.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الضُّيُوفُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْبَارِحَةَ", "role": "مَفْعُولٌ فِيهِ", "meaning": "Adverb of time" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-6",
      "arabic": "صَبَرَ الرَّجُلُ صَبْرًا",
      "english": "The man was very patient.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 5: Adverbs of Degree and Frequency, p. 51.",
      "breakdown": [
        { "word": "صَبَرَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "صَبْرًا", "role": "مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ", "meaning": "Adverb of degree" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-7",
      "arabic": "جَلَسَ الْوَلَدُ جَلْسَتَيْنِ",
      "english": "The boy sat twice.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 5: Adverbs of Degree and Frequency, p. 52.",
      "breakdown": [
        { "word": "جَلَسَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الْوَلَدُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "جَلْسَتَيْنِ", "role": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ", "meaning": "Adverb of frequency" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-8",
      "arabic": "يَقْرَأُ الرَّجُلُ الْقُرْآنَ احْتِسَابًا",
      "english": "The man reads the Quran in hope of reward.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 6: Adverbs of Reason, p. 53.",
      "breakdown": [
        { "word": "يَقْرَأُ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْقُرْآنَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Object" },
        { "word": "احْتِسَابًا", "role": "مَفْعُولٌ لَهُ", "meaning": "Adverb of reason" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-9",
      "arabic": "تَقْرَأُ الْبِنْتُ الْقُرْآنَ خَاشِعَةً",
      "english": "The girl reads the Quran humbly.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 7: State, p. 54.",
      "breakdown": [
        { "word": "تَقْرَأُ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الْبِنْتُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْقُرْآنَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Object" },
        { "word": "خَاشِعَةً", "role": "حَالٌ مِنَ الْفَاعِلِ", "meaning": "State of the subject" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-10",
      "arabic": "يَمْلَأُ الْإِيمَانُ الْقَلْبَ نُورًا",
      "english": "Iman fills the heart with light.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 8: Clarification, p. 55.",
      "breakdown": [
        { "word": "يَمْلَأُ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الْإِيمَانُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْقَلْبَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Object" },
        { "word": "نُورًا", "role": "تَمْيِيز", "meaning": "Clarification" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-11",
      "arabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا",
      "english": "The students came except Zaid.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 9: Exclusion, p. 56.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الطُّلَّابُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "إِلَّا", "role": "حَرْفُ الِاسْتِثْنَاءِ", "meaning": "Particle of exclusion" },
        { "word": "زَيْدًا", "role": "مُسْتَثْنًى مِنَ الْفَاعِلِ", "meaning": "Excluded from the subject" }
      ]
    }
  ],
  "commonMistakes": [],
  "terminologyCards": [
    { "id": "term-rules-verbal-jumla-filiyyah", "category": "Jumla Fi'liyyah", "english": "Verbal sentence", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "جُمْلَةٌ فِعْلِيَّةٌ", "extra": "A sentence which commences with a verb.", "exampleArabic": "ذَهَبَ الرَّجُلُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-feil", "category": "Jumla Fi'liyyah", "english": "Verb", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "فِعْل", "extra": "The verb that begins a verbal sentence.", "exampleArabic": "ذَهَبَ الرَّجُلُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-fail", "category": "Jumla Fi\'liyyah", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "english": "The doer of a verb", "subtext": "Nahw Term", "arabic": "فَاعِل", "extra": "The one who carries out the action; it is مَرْفُوعٌ.", "exampleArabic": "ذَهَبَ الرَّجُلُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-bihi", "category": "Jumla Fi\'liyyah", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "english": "Object of a verb", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ بِهِ", "extra": "The one upon whom the action is carried out; it is مَنْصُوبٌ.", "exampleArabic": "سَمِعَ الرَّجُلُ الْقُرْآنَ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-bihi-thani", "category": "Jumla Fi\'liyyah", "english": "Second object", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ بِهِ ثَانٍ", "extra": "The second object of a verb that takes two objects; it is مَنْصُوبٌ.", "exampleArabic": "رَزَقَ اللهُ الرَّجُلَ مَالًا", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-naib-al-fail", "category": "Jumla Fi\'liyyah", "english": "Deputy subject", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "نَائِبُ الْفَاعِلِ", "extra": "The one upon whom the action is carried out in a passive sentence; it is مَرْفُوعٌ.", "exampleArabic": "سُمِعَ الْقُرْآنُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-feil-majhul", "category": "Jumla Fi\'liyyah", "english": "Passive verb", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "فِعْلٌ مَجْهُولٌ", "extra": "The verb form used with نَائِبُ الْفَاعِلِ.", "exampleArabic": "سُمِعَ الْقُرْآنُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-fihi", "category": "Jumla Fi\'liyyah", "english": "Adverb of place or time", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ فِيهِ", "extra": "Gives information about the place or time of the action; it is مَنْصُوبٌ.", "exampleArabic": "جَاءَ الضُّيُوفُ الْبَارِحَةَ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mutlaq-tawkid", "category": "Jumla Fi\'liyyah", "english": "Adverb of degree", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ", "extra": "Shows the degree of an action; it is a نَكِرَةٌ مَصْدَرٌ of the sentence verb and is مَنْصُوبٌ.", "exampleArabic": "صَبَرَ الرَّجُلُ صَبْرًا", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mutlaq-adad", "category": "Jumla Fi\'liyyah", "english": "Adverb of frequency", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ", "extra": "Shows how often an action occurs.", "exampleArabic": "جَلَسَ الْوَلَدُ جَلْسَتَيْنِ", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-masdar", "category": "Jumla Fi\'liyyah", "english": "Verbal noun", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَصْدَرٌ", "extra": "A specific مَصْدَر can be used to express frequency; for degree it is the مَصْدَر of the sentence verb.", "exampleArabic": "صَبَرَ الرَّجُلُ صَبْرًا", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-lahu", "category": "Jumla Fi\'liyyah", "english": "Adverb of reason", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ لَهُ", "extra": "Shows the reason the subject carries out the verb; it is a نَكِرَةٌ مَصْدَرٌ, not the مصدر of the sentence verb, and is مَنْصُوبٌ.", "exampleArabic": "يَقْرَأُ الرَّجُلُ الْقُرْآنَ احْتِسَابًا", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-hal", "category": "Jumla Fi\'liyyah", "english": "State", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "حَالٌ", "extra": "Describes the condition of a فَاعِل or مَفْعُولٌ بِهِ at the time of the verb; it is مَنْصُوبٌ and نَكِرَةٌ in the regular form.", "exampleArabic": "تَقْرَأُ الْبِنْتُ الْقُرْآنَ خَاشِعَةً", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-dhu-al-hal", "category": "Jumla Fi\'liyyah", "english": "The noun whose state is described", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "ذُو الْحَالِ", "extra": "The noun whose condition is being mentioned in a حَال construction.", "exampleArabic": "تَقْرَأُ الْبِنْتُ الْقُرْآنَ خَاشِعَةً", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-tamyiz", "category": "Jumla Fi\'liyyah", "english": "Clarification", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "تَمْيِيزٌ", "extra": "Helps resolve an ambiguity; it is مَنْصُوبٌ and نَكِرَةٌ in the regular form.", "exampleArabic": "يَمْلَأُ الْإِيمَانُ الْقَلْبَ نُورًا", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-istithna", "category": "Jumla Fi\'liyyah", "english": "Exclusion", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "اِسْتِثْنَاءٌ", "extra": "Removes someone or something from what is mentioned in the previous statement.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mustathna-minhu", "category": "Jumla Fi\'liyyah", "english": "The element from which exclusion is made", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مُسْتَثْنًى مِنْهُ", "extra": "The element from which the exclusion is taking place.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-harf-al-istithna", "category": "Jumla Fi\'liyyah", "english": "Particle of exclusion", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "حَرْفُ الِاسْتِثْنَاءِ", "extra": "The particle إِلَّا in the exclusion structure.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mustathna", "category": "Jumla Fi\'liyyah", "english": "The excluded element", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مُسْتَثْنًى", "extra": "The excluded word after إِلَّا; it is مَنْصُوبٌ in the construction taught here.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-harf-nafy", "category": "Jumla Fi\'liyyah", "english": "Negative particle", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "حَرْفُ نَفْيٍ", "extra": "The tarkīb label used for the negative particle in a negative verbal sentence.", "exampleArabic": "مَا جَاءَ الرَّجُلُ", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] }
  ],
  flashcards,
  "quiz": []
};
