// Jumla Fi‘liyya content follows FSTU Nahw, UNIT 2 Section 2, pp. 46–61.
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
  ["مفعول به", "Intermediate", "In رَزَقَ اللهُ الرَّجُلَ مَالًا, which English role does the textbook assign to الرَّجُلَ?", "The indirect object; it is مَفْعُولٌ بِهِ.", "The textbook gives مَالًا as the direct object and مَفْعُولٌ بِهِ ثَانٍ. p. 48."],
  ["مفعول به", "Intermediate", "In رَزَقَ اللهُ الرَّجُلَ مَالًا, which English role does the textbook assign to مَالًا?", "The direct object; it is مَفْعُولٌ بِهِ ثَانٍ.", "The textbook gives الرَّجُلَ as the indirect object and مَفْعُولٌ بِهِ. p. 48."],
  ["مفعول به", "Beginner", "What is the i‘rab of مَفْعُولٌ بِهِ ثَانٍ?", "مَنْصُوبٌ.", "The textbook states this explicitly. p. 48."],
  ["مفعول به", "Intermediate", "Where does مَفْعُولٌ بِهِ ثَانٍ come relative to مَفْعُولٌ بِهِ?", "After مَفْعُولٌ بِهِ.", "This is the textbook’s stated order. p. 48."],
  ["مفعول به", "Advanced", "Give the textbook’s English object roles in رَزَقَ اللهُ الرَّجُلَ مَالًا.", "الرَّجُلَ = indirect object; مَالًا = direct object.", "The former is مَفْعُولٌ بِهِ; the latter is مَفْعُولٌ بِهِ ثَانٍ. p. 48."],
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
  ["مفعول مطلق", "Beginner", "What is the i‘rab of مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ (the frequency slot)?", "مَنْصُوبٌ.", "The i‘rāb row in the slot chart marks the frequency slot accusative. p. 52."],

  // Supplement: Pronouns (pp. 57–60)
  ["Supplement: Pronouns", "Beginner", "Which sentence elements can occur as pronouns in the supplement?", "فَاعِل, نَائِبُ الْفَاعِلِ, and مَفْعُولٌ بِهِ.", "The supplement presents pronoun forms for all three sentence elements. pp. 57–59."],
  ["Supplement: Pronouns", "Beginner", "What are the two descriptions used for pronouns shown with verbs?", "ضَمِيرٌ بَارِزٌ (apparent) and ضَمِيرٌ مُسْتَتِرٌ (hidden).", "The textbook distinguishes the apparent and hidden pronouns in its verb tables. p. 57."],
  ["Supplement: Pronouns", "Intermediate", "When a مَفْعُولٌ بِهِ pronoun is مُتَّصِل and the فَاعِل is an explicit noun, where does the pronoun appear?", "It attaches to the verb and therefore comes before the explicit فَاعِل.", "The textbook gives خَلَقَكَ اللهُ. p. 60."],
  ["Supplement: Pronouns", "Intermediate", "When the فَاعِل is a pronoun, which elements form one unit?", "The فِعْل, فَاعِل, and مَفْعُولٌ بِهِ.", "The textbook illustrates this with سَمِعْتُكَ. p. 60."],
  ["Supplement: Pronouns", "Beginner", "In an أَمْر or نَهْي, how is the addressee subject translated?", "The understood “you” is not stated in the translation.", "The textbook examples are اِجْلِسْ and لَا تَجْلِسْ. p. 60."],
  ["Supplement: Pronouns", "Intermediate", "What two forms can a مَفْعُولٌ بِهِ pronoun take?", "مُتَّصِل (attached) or مُنْفَصِل (separate).", "The supplement shows both forms in its object pronoun table. p. 59."],
  ["Supplement: Pronouns", "Beginner", "What optional words may be added when translating an أَمْر?", "Words such as “please” or “kindly.”", "The textbook adds “Please sit” as a natural translation note. p. 60."]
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
  difficulty,
  curriculumPartId: ({
    "Sentence structure": "introduction",
    "فعل and فاعل": "part-1",
    "مفعول به": "part-2",
    "نائب الفاعل": "part-3",
    "مفعول فيه": "part-4",
    "مفعول مطلق": "part-5",
    "مفعول له": "part-6",
    "حال": "part-7",
    "تمييز": "part-8",
    "استثناء": "part-9",
    "Supplement: Pronouns": "supplement-pronouns"
  })[category]
}));

export default {
  "id": "verbal-sentence-slots",
  "subject": "nahw",
  "title": "Jumla Fi‘liyya",
  "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ",
  "summary": "The textbook’s Introduction, Parts 1–9, and Pronouns supplement, with focused rules, examples, cards, and practice.",
  "explanation": "A جُمْلَةٌ فِعْلِيَّةٌ commences with a verb. The verb and a فَاعِل or نَائِبُ الْفَاعِلِ are essential; the other slots are non-essential. The textbook’s PROSPECT mnemonic recalls those slots. This course follows the Introduction, Parts 1–9, and the Pronouns supplement in book order.",
  "curriculumParts": [
    { "id": "introduction", "title": "Introduction", "summary": "Essential and non-essential slots, plus the PROSPECT mnemonic.", "explanation": "A جُمْلَةٌ فِعْلِيَّةٌ commences with a verb and must have a verb plus a فَاعِل or نَائِبُ الْفَاعِلِ. Other slots are non-essential. PROSPECT is the textbook’s mnemonic for the possible slots. (p. 46)" },
    { "id": "part-1", "title": "Part 1 — Subject", "summary": "فِعْل and فَاعِل, feminine agreement, word order, and translation.", "explanation": "The فَاعِل carries out the action, is مَرْفُوعٌ, and comes after the فِعْل. The textbook gives rules for feminine, dual, and plural subjects, negative particles, and translation order. (p. 47)" },
    { "id": "part-2", "title": "Part 2 — Objects (Direct and Indirect)", "summary": "One or two objects, their مَنْصُوب status, order, and Tarkīb.", "explanation": "A مَفْعُولٌ بِهِ is مَنْصُوبٌ and normally follows the فَاعِل. Some verbs take two objects; the textbook labels the second مَفْعُولٌ بِهِ ثَانٍ and describes its position and إِعْرَاب. (p. 48)" },
    { "id": "part-3", "title": "Part 3 — Deputy Subject", "summary": "Passive forms and how a مَفْعُولٌ بِهِ becomes نَائِبُ الْفَاعِلِ.", "explanation": "With a passive فِعْلٌ مَجْهُولٌ, the فَاعِل is removed and the first مَفْعُولٌ بِهِ becomes نَائِبُ الْفَاعِلِ مَرْفُوعٌ. The passive verb agrees with it in gender. (p. 49)" },
    { "id": "part-4", "title": "Part 4 — Adverbs of Place and Time", "summary": "Time and place information, sentence position, and translation.", "explanation": "A مَفْعُولٌ فِيهِ gives information about the time or place of the action. It is مَنْصُوبٌ and can appear at the beginning or end of the sentence. Translation may require words such as “at,” “on,” or “in.” (p. 50)" },
    { "id": "part-5", "title": "Part 5 — Adverbs of Degree and Frequency", "summary": "Degree and frequency forms, including مَصْدَر patterns.", "explanation": "The textbook distinguishes degree, مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ, from frequency, مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ. It explains their forms, إِعْرَاب, and translation. (pp. 51–52)" },
    { "id": "part-6", "title": "Part 6 — Adverbs of Reason", "summary": "Reason, its مَصْدَر form, and translation.", "explanation": "A مَفْعُولٌ لَهُ expresses the reason the subject carries out the verb. It is مَنْصُوبٌ, نَكِرَةٌ, and a مَصْدَر that is not the مَصْدَر of the sentence’s فِعْل. (p. 53)" },
    { "id": "part-7", "title": "Part 7 — State", "summary": "ذُو الْحَال and الْحَال, agreement, and Tarkīb.", "explanation": "A حَال describes the condition of a فَاعِل or مَفْعُولٌ بِهِ at the time of the verb. It is مَنْصُوبٌ and نَكِرَةٌ in the regular form, and agrees with ذُو الْحَال in number and gender. (p. 54)" },
    { "id": "part-8", "title": "Part 8 — Clarification", "summary": "How تَمْيِيز resolves ambiguity and is used in sentences.", "explanation": "تَمْيِيز helps resolve ambiguity and is مَنْصُوبٌ and نَكِرَةٌ in the regular examples. The textbook gives examples with measurements and with a جُمْلَةٌ اسْمِيَّةٌ. (p. 55)" },
    { "id": "part-9", "title": "Part 9 — Exclusion", "summary": "مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, and مُسْتَثْنًى.", "explanation": "اِسْتِثْنَاء removes an element from what was mentioned before. The textbook identifies مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, and مُسْتَثْنًى, and gives translation notes. (p. 56)" },
    { "id": "supplement-pronouns", "title": "Supplement — Pronouns", "summary": "Pronouns as subjects and objects, attached and separate forms, and translation notes.", "explanation": "The supplement presents pronouns as فَاعِل, نَائِبُ الْفَاعِلِ, and مَفْعُولٌ بِهِ. It distinguishes apparent and hidden pronouns, attached and separate object forms, and notes how pronouns are handled in Tarkīb and translation. (pp. 57–60)" }
  ],
  "sourceReferences": [
    "FSTU Nahw, UNIT 2 Section 2, Introduction, Parts 1–9, Pronouns supplement, and Summary, pp. 46–61.",
    "DING: UNIT 1, Part 1: Nouns, p. 9.",
    "Slot rules and Tarkib: UNIT 2 Section 2, Parts 1–9, pp. 47–56.",
    "The two-object English labels follow the textbook’s example on p. 48: الرَّجُلَ is the indirect object (مَفْعُولٌ بِهِ), and مَالًا is the direct object (مَفْعُولٌ بِهِ ثَانٍ)."
  ],
  "agreementTable": {
    "curriculumPartId": "introduction",
    "className": "slot-matrix",
    "direction": "rtl",
    "caption": "DING describes noun characteristics. A dash means that no slot-specific DING condition is listed here.",
    "headers": [
      { "english": "DING", "detail": "Noun characteristics" },
      { "arabic": "فِعْل", "english": "Verb" },
      { "arabic": "فَاعِل / نَائِبُ الْفَاعِل", "english": "Subject / Deputy Subject" },
      { "arabic": "مَفْعُولٌ بِهِ", "english": "Indirect Object" },
      { "arabic": "مَفْعُولٌ بِهِ ثَانٍ", "english": "Direct Object" },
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
  "referenceTables": [
    {
      "curriculumPartId": "supplement-pronouns",
      "caption": "Active verb forms with pronouns (FSTU Nahw, p. 57).",
      "headers": ["Person", "Past", "Present", "Imperative", "Prohibition"],
      "rows": [
        ["Third person masculine singular", "فَعَلَ", "يَفْعَلُ", "—", "—"],
        ["Third person masculine dual", "فَعَلَا", "يَفْعَلَانِ", "—", "—"],
        ["Third person masculine plural", "فَعَلُوا", "يَفْعَلُونَ", "—", "—"],
        ["Third person feminine singular", "فَعَلَتْ", "تَفْعَلُ", "—", "—"],
        ["Third person feminine dual", "فَعَلَتَا", "تَفْعَلَانِ", "—", "—"],
        ["Third person feminine plural", "فَعَلْنَ", "يَفْعَلْنَ", "—", "—"],
        ["Second person masculine singular", "فَعَلْتَ", "تَفْعَلُ", "اِفْعَلْ", "لَا تَفْعَلْ"],
        ["Second person masculine dual", "فَعَلْتُمَا", "تَفْعَلَانِ", "اِفْعَلَا", "لَا تَفْعَلَا"],
        ["Second person masculine plural", "فَعَلْتُمْ", "تَفْعَلُونَ", "اِفْعَلُوا", "لَا تَفْعَلُوا"],
        ["Second person feminine singular", "فَعَلْتِ", "تَفْعَلِينَ", "اِفْعَلِي", "لَا تَفْعَلِي"],
        ["Second person feminine dual", "فَعَلْتُمَا", "تَفْعَلَانِ", "اِفْعَلَا", "لَا تَفْعَلَا"],
        ["Second person feminine plural", "فَعَلْتُنَّ", "تَفْعَلْنَ", "اِفْعَلْنَ", "لَا تَفْعَلْنَ"],
        ["First person singular", "فَعَلْتُ", "أَفْعَلُ", "—", "—"],
        ["First person plural", "فَعَلْنَا", "نَفْعَلُ", "—", "—"]
      ]
    },
    {
      "curriculumPartId": "supplement-pronouns",
      "caption": "Passive verb forms with pronouns (FSTU Nahw, p. 58).",
      "headers": ["Person", "Past passive", "Present passive"],
      "rows": [
        ["Third person masculine singular", "فُعِلَ", "يُفْعَلُ"],
        ["Third person masculine dual", "فُعِلَا", "يُفْعَلَانِ"],
        ["Third person masculine plural", "فُعِلُوا", "يُفْعَلُونَ"],
        ["Third person feminine singular", "فُعِلَتْ", "تُفْعَلُ"],
        ["Third person feminine dual", "فُعِلَتَا", "تُفْعَلَانِ"],
        ["Third person feminine plural", "فُعِلْنَ", "يُفْعَلْنَ"],
        ["Second person masculine singular", "فُعِلْتَ", "تُفْعَلُ"],
        ["Second person masculine dual", "فُعِلْتُمَا", "تُفْعَلَانِ"],
        ["Second person masculine plural", "فُعِلْتُمْ", "تُفْعَلُونَ"],
        ["Second person feminine singular", "فُعِلْتِ", "تُفْعَلِينَ"],
        ["Second person feminine dual", "فُعِلْتُمَا", "تُفْعَلَانِ"],
        ["Second person feminine plural", "فُعِلْتُنَّ", "تُفْعَلْنَ"],
        ["First person singular", "فُعِلْتُ", "أُفْعَلُ"],
        ["First person plural", "فُعِلْنَا", "نُفْعَلُ"]
      ]
    },
    {
      "curriculumPartId": "supplement-pronouns",
      "caption": "مَفْعُولٌ بِهِ pronouns: attached and separate forms (FSTU Nahw, p. 59).",
      "headers": ["Person", "Attached example", "Separate form"],
      "rows": [
        ["Third person masculine singular", "سَمِعْتُهُ", "إِيَّاهُ"],
        ["Third person masculine dual", "سَمِعْتُهُمَا", "إِيَّاهُمَا"],
        ["Third person masculine plural", "سَمِعْتُهُمْ", "إِيَّاهُمْ"],
        ["Third person feminine singular", "سَمِعْتُهَا", "إِيَّاهَا"],
        ["Third person feminine dual", "سَمِعْتُهُمَا", "إِيَّاهُمَا"],
        ["Third person feminine plural", "سَمِعْتُهُنَّ", "إِيَّاهُنَّ"],
        ["Second person masculine singular", "سَمِعْتُكَ", "إِيَّاكَ"],
        ["Second person masculine dual", "سَمِعْتُكُمَا", "إِيَّاكُمَا"],
        ["Second person masculine plural", "سَمِعْتُكُمْ", "إِيَّاكُمْ"],
        ["Second person feminine singular", "سَمِعْتُكِ", "إِيَّاكِ"],
        ["Second person feminine dual", "سَمِعْتُكُمَا", "إِيَّاكُمَا"],
        ["Second person feminine plural", "سَمِعْتُكُنَّ", "إِيَّاكُنَّ"],
        ["First person singular", "سَمِعْتُنِي", "إِيَّايَ"],
        ["First person plural", "سَمِعْتُنَا", "إِيَّانَا"]
      ]
    }
  ],
  "examples": [
    {
      "id": "verbal-sentence-slots-ex-1",
      "curriculumPartId": "part-1",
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
      "curriculumPartId": "part-2",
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
      "curriculumPartId": "part-2",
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
      "curriculumPartId": "part-3",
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
      "curriculumPartId": "part-4",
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
      "curriculumPartId": "part-5",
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
      "curriculumPartId": "part-5",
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
      "curriculumPartId": "part-6",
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
      "curriculumPartId": "part-7",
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
      "curriculumPartId": "part-8",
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
      "curriculumPartId": "part-9",
      "arabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا",
      "english": "The students came except Zaid.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 9: Exclusion, p. 56.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "Verb" },
        { "word": "الطُّلَّابُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "إِلَّا", "role": "حَرْفُ الِاسْتِثْنَاءِ", "meaning": "Particle of exclusion" },
        { "word": "زَيْدًا", "role": "مُسْتَثْنًى مِنَ الْفَاعِلِ", "meaning": "Excluded from the subject" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-12",
      "curriculumPartId": "supplement-pronouns",
      "arabic": "خَلَقَكَ اللهُ",
      "english": "Allah created you.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Supplement: Pronouns, p. 60.",
      "breakdown": [
        { "word": "خَلَقَكَ", "role": "فِعْل · مَفْعُولٌ بِهِ مُتَّصِلٌ", "meaning": "created you" },
        { "word": "اللهُ", "role": "فَاعِل", "meaning": "Allah" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-13",
      "curriculumPartId": "supplement-pronouns",
      "arabic": "سَمِعْتُكَ",
      "english": "I heard you.",
      "source": "FSTU Nahw, UNIT 2 Section 2, Supplement: Pronouns, p. 60.",
      "breakdown": [
        { "word": "سَمِعْتُ", "role": "فِعْل · فَاعِل مُتَّصِلٌ", "meaning": "I heard" },
        { "word": "كَ", "role": "مَفْعُولٌ بِهِ مُتَّصِلٌ", "meaning": "you" }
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
  "quiz": [
    { "id": "vs-q1", "curriculumPartId": "introduction", "prompt": "What must every جُمْلَةٌ فِعْلِيَّةٌ contain?", "choices": ["A verb and a فَاعِل or نَائِبُ الْفَاعِلِ", "A verb and a مَفْعُولٌ بِهِ", "A verb and a حَال"], "answer": "A verb and a فَاعِل or نَائِبُ الْفَاعِلِ", "feedback": "These are the two essential elements in the Introduction (p. 46)." },
    { "id": "vs-q2", "curriculumPartId": "introduction", "prompt": "What does PROSPECT help students remember?", "choices": ["Possible verbal-sentence slots", "Verb conjugation endings only", "The DING characteristics"], "answer": "Possible verbal-sentence slots", "feedback": "PROSPECT names the non-essential slot groups in the Introduction (p. 46)." },
    { "id": "vs-q3", "curriculumPartId": "part-1", "prompt": "What is the إِعْرَاب of a فَاعِل?", "choices": ["مَرْفُوعٌ", "مَنْصُوبٌ", "مَجْرُورٌ"], "answer": "مَرْفُوعٌ", "feedback": "The textbook states the فَاعِل is مَرْفُوعٌ (p. 47)." },
    { "id": "vs-q4", "curriculumPartId": "part-1", "prompt": "If the فَاعِل is feminine, what form does the verb take?", "choices": ["The feminine form", "Always the masculine singular", "The passive form"], "answer": "The feminine form", "feedback": "The textbook gives ذَهَبَتْ فَاطِمَةُ (p. 47)." },
    { "id": "vs-q5", "curriculumPartId": "part-1", "prompt": "When the فَاعِل is dual or plural, what verb form does this textbook use?", "choices": ["Singular غَائِب or غَائِبَة", "Dual or plural verb endings", "Passive form"], "answer": "Singular غَائِب or غَائِبَة", "feedback": "The textbook examples keep the verb singular (p. 47)." },
    { "id": "vs-q6", "curriculumPartId": "part-2", "prompt": "What is the إِعْرَاب of مَفْعُولٌ بِهِ?", "choices": ["مَنْصُوبٌ", "مَرْفُوعٌ", "مَجْرُورٌ"], "answer": "مَنْصُوبٌ", "feedback": "The textbook states this rule for the object (p. 48)." },
    { "id": "vs-q7", "curriculumPartId": "part-2", "prompt": "In the normal order, where does مَفْعُولٌ بِهِ come?", "choices": ["After the فَاعِل", "Before the فِعْل", "Before the فَاعِل"], "answer": "After the فَاعِل", "feedback": "The textbook gives this order in Arabic and English (p. 48)." },
    { "id": "vs-q8", "curriculumPartId": "part-2", "prompt": "In رَزَقَ اللهُ الرَّجُلَ مَالًا, what is مَالًا in the textbook’s English role mapping?", "choices": ["Direct object; مَفْعُولٌ بِهِ ثَانٍ", "Indirect object; مَفْعُولٌ بِهِ", "فَاعِل"], "answer": "Direct object; مَفْعُولٌ بِهِ ثَانٍ", "feedback": "The textbook identifies الرَّجُلَ as indirect and مَالًا as direct (p. 48)." },
    { "id": "vs-q9", "curriculumPartId": "part-3", "prompt": "What verb form accompanies نَائِبُ الْفَاعِلِ?", "choices": ["فِعْلٌ مَجْهُولٌ", "فِعْلٌ مَعْلُومٌ only", "مَصْدَرٌ"], "answer": "فِعْلٌ مَجْهُولٌ", "feedback": "The deputy subject occurs with the passive verb form (p. 49)." },
    { "id": "vs-q10", "curriculumPartId": "part-3", "prompt": "In the textbook’s passive pattern, what happens to مَفْعُولٌ بِهِ?", "choices": ["It becomes نَائِبُ الْفَاعِلِ", "It becomes حَال", "It stays the فَاعِل"], "answer": "It becomes نَائِبُ الْفَاعِلِ", "feedback": "The original فَاعِل is removed and the object becomes deputy subject (p. 49)." },
    { "id": "vs-q11", "curriculumPartId": "part-3", "prompt": "What is the إِعْرَاب of نَائِبُ الْفَاعِلِ?", "choices": ["مَرْفُوعٌ", "مَنْصُوبٌ", "مَجْرُورٌ"], "answer": "مَرْفُوعٌ", "feedback": "The textbook states this rule (p. 49)." },
    { "id": "vs-q12", "curriculumPartId": "part-4", "prompt": "What information does a مَفْعُولٌ فِيهِ give?", "choices": ["Time or place of the action", "Reason for the action", "The state of the subject"], "answer": "Time or place of the action", "feedback": "Part 4 introduces time and place adverbs (p. 50)." },
    { "id": "vs-q13", "curriculumPartId": "part-4", "prompt": "Where may a مَفْعُولٌ فِيهِ appear?", "choices": ["At the beginning or end of the sentence", "Only after the object", "Only before the verb"], "answer": "At the beginning or end of the sentence", "feedback": "The textbook permits both positions (p. 50)." },
    { "id": "vs-q14", "curriculumPartId": "part-5", "prompt": "What form is مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ?", "choices": ["A نَكِرَة مَصْدَر of the sentence verb", "A definite noun", "A passive verb"], "answer": "A نَكِرَة مَصْدَر of the sentence verb", "feedback": "The textbook lists this form and its relationship to the verb (p. 51)." },
    { "id": "vs-q15", "curriculumPartId": "part-5", "prompt": "In جَلَسَ الْوَلَدُ جَلْسَتَيْنِ, what does جَلْسَتَيْنِ express?", "choices": ["Frequency: twice", "Degree: very", "Reason"], "answer": "Frequency: twice", "feedback": "It is مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ (p. 52)." },
    { "id": "vs-q16", "curriculumPartId": "part-5", "prompt": "What does the frequency part explain about a specific مَصْدَر?", "choices": ["It can count occurrences, commonly on the pattern فَعْلَة", "It must be مَعْرِفَة", "It replaces the فَاعِل"], "answer": "It can count occurrences, commonly on the pattern فَعْلَة", "feedback": "The textbook gives singular, dual, and plural forms (p. 52)." },
    { "id": "vs-q17", "curriculumPartId": "part-6", "prompt": "What does مَفْعُولٌ لَهُ express?", "choices": ["The reason the subject carries out the verb", "The time of the action", "The state of the object"], "answer": "The reason the subject carries out the verb", "feedback": "This is the textbook’s definition (p. 53)." },
    { "id": "vs-q18", "curriculumPartId": "part-6", "prompt": "What is the textbook’s regular form for مَفْعُولٌ لَهُ?", "choices": ["A نَكِرَة مَصْدَر that is not the sentence verb’s مَصْدَر", "A definite adjective", "The sentence’s فَاعِل"], "answer": "A نَكِرَة مَصْدَر that is not the sentence verb’s مَصْدَر", "feedback": "The textbook gives these form and source rules (p. 53)." },
    { "id": "vs-q19", "curriculumPartId": "part-7", "prompt": "What is the إِعْرَاب of a regular حَال?", "choices": ["مَنْصُوبٌ", "مَرْفُوعٌ", "مَجْرُورٌ"], "answer": "مَنْصُوبٌ", "feedback": "The textbook states the حَال is مَنْصُوبٌ (p. 54)." },
    { "id": "vs-q20", "curriculumPartId": "part-7", "prompt": "With what does الْحَال agree?", "choices": ["ذُو الْحَال in number and gender", "The فِعْل in number only", "The مَفْعُولٌ بِهِ in definiteness"], "answer": "ذُو الْحَال in number and gender", "feedback": "The textbook demonstrates singular, dual, plural, masculine, and feminine forms (p. 54)." },
    { "id": "vs-q21", "curriculumPartId": "part-8", "prompt": "What is the purpose of تَمْيِيز?", "choices": ["To resolve ambiguity", "To mark a passive verb", "To show frequency"], "answer": "To resolve ambiguity", "feedback": "The textbook gives examples involving measures and numbers (p. 55)." },
    { "id": "vs-q22", "curriculumPartId": "part-8", "prompt": "What is the regular form of تَمْيِيز in the textbook examples?", "choices": ["مَنْصُوبٌ and نَكِرَةٌ", "مَرْفُوعٌ and مَعْرِفَةٌ", "مَجْرُورٌ and مُثَنَّى"], "answer": "مَنْصُوبٌ and نَكِرَةٌ", "feedback": "The textbook gives these regular rules (p. 55)." },
    { "id": "vs-q23", "curriculumPartId": "part-9", "prompt": "Which three elements make up اِسْتِثْنَاء?", "choices": ["مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, مُسْتَثْنًى", "فِعْل, فَاعِل, مَفْعُولٌ بِهِ", "ذُو الْحَال, حَال, تَمْيِيز"], "answer": "مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, مُسْتَثْنًى", "feedback": "The textbook lists these three elements (p. 56)." },
    { "id": "vs-q24", "curriculumPartId": "part-9", "prompt": "Which word is the particle of exclusion in this lesson?", "choices": ["إِلَّا", "وَ", "مِنْ"], "answer": "إِلَّا", "feedback": "The textbook identifies إِلَّا as حَرْفُ الِاسْتِثْنَاءِ (p. 56)." },
    { "id": "vs-q25", "curriculumPartId": "supplement-pronouns", "prompt": "Which sentence elements does the pronoun supplement cover?", "choices": ["فَاعِل, نَائِبُ الْفَاعِلِ, and مَفْعُولٌ بِهِ", "حَال and تَمْيِيز only", "فِعْل only"], "answer": "فَاعِل, نَائِبُ الْفَاعِلِ, and مَفْعُولٌ بِهِ", "feedback": "The supplement provides pronoun tables for these three elements (pp. 57–59)." },
    { "id": "vs-q26", "curriculumPartId": "supplement-pronouns", "prompt": "What forms may a مَفْعُولٌ بِهِ pronoun take?", "choices": ["مُتَّصِل or مُنْفَصِل", "مَرْفُوع or مَجْرُور", "مُفْرَد or جُمْع only"], "answer": "مُتَّصِل or مُنْفَصِل", "feedback": "The textbook table shows attached and separate object pronoun forms (p. 59)." },
    { "id": "vs-q27", "curriculumPartId": "supplement-pronouns", "prompt": "When translating an أَمْر or نَهْي, is the understood “you” stated?", "choices": ["No; the addressee is understood", "Yes, it must always be stated", "Only with a separate object pronoun"], "answer": "No; the addressee is understood", "feedback": "The textbook says the addressee is understood from context (p. 60)." }
  ].map(question => ({ ...question, answer: question.choices.indexOf(question.answer) }))
};
