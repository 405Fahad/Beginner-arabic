// The first-edition activity IDs and page labels are retained for saved progress.
// New-edition source placement follows FSTU Arabic (2024), Unit 2 Section 2, pp. 83–134.
import additionalRules from "./verbal-additional-rules.js";

const flashcardTopics = [
  // Earlier-edition foundation (p. 46); the current 2024 introduction is mapped separately to p. 84.
  ["Sentence structure", "Beginner", "What is a جُمْلَةٌ فِعْلِيَّةٌ?", "A sentence that commences with a verb.", "The textbook defines it by its opening word. p. 46."],
  ["Sentence structure", "Beginner", "Which two elements are essential in every جُمْلَةٌ فِعْلِيَّةٌ?", "A verb and a subject or deputy subject.", "The other slots are non-essential. p. 46."],
  ["Sentence structure", "Beginner", "Are the other verbal-sentence slots essential?", "No. They are non-essential.", "A جُمْلَةٌ فِعْلِيَّةٌ must have a verb and a subject or deputy subject. p. 46."],
  ["Sentence structure", "Intermediate", "In the earlier FSTU Nahw mnemonic, what does PROSPECT help students remember?", "The slots of a جُمْلَةٌ فِعْلِيَّةٌ.", "Place/time, Reason, Object, Subject, degree/frequency, Exclusion, Clarification, State. p. 46."],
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
  ["Supplement: Pronouns", "Beginner", "What optional words may be added when translating an أَمْر?", "Words such as “please” or “kindly.”", "The textbook adds “Please sit” as a natural translation note. p. 60."],

  // 2024 source-specific applications within Part 1's existing slot topics.
  ["مفعول به", "Intermediate", "Which indefinite words does the source call out in negative-sentence translation?", "أَحَد and شَيْء.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 88–89.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 88–89."],
  ["مفعول فيه", "Intermediate", "What time meaning does the source give قَطُّ with a negative past verb?", "“Ever” in a negative past context, yielding a meaning such as “never.”", "Use the negative past pattern shown in FSTU Arabic (2024), p. 96.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96."],
  ["مفعول فيه", "Intermediate", "Can one sentence contain more than one time/place adverb, and may the sentence include كَانَ?", "Yes. The source shows multiple time/place adverbs, including a nominal sentence with a فِعْل نَاقِص.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 98.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 98."],
  ["مفعول مطلق", "Intermediate", "How does the source form frequency counts from some verbal nouns on فَعْلَة?", "It shows singular, dual, and plural forms to count the number of occurrences.", "The source also gives ordinary frequency nouns such as مَرَّة. FSTU Arabic (2024), p. 101.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101."],
  ["حال", "Intermediate", "What condition does the source attach to مَعًا in the حَال discussion?", "It discusses مَعًا when مَعَ is indefinite.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 104–105.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 104–105."],
  ["تمييز", "Intermediate", "Which other noun construction does the source use to demonstrate تَمْيِيز?", "اِسْمُ التَّفْضِيلِ.", "Keep the source's specific translation note with the example. FSTU Arabic (2024), pp. 106–107.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107."],
  // Source-specific stative/dynamic distinction and tense translation (p. 87).
  ["فعل and فاعل", "Beginner", "What do dynamic verbs show in the source's classification?", "The occurrence of an action.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87."],
  ["فعل and فاعل", "Beginner", "What do stative verbs show?", "A state; the source says they are usually verbs translated with “to be.”", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87."],
  ["فعل and فاعل", "Intermediate", "How does the source say to translate a stative verb?", "Use an auxiliary verb to show tense, followed by the state.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87."],
  ["فعل and فاعل", "Intermediate", "Which auxiliaries does the source list for translating a stative verb?", "is, was, and will be.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87."],
  ["فعل and فاعل", "Intermediate", "How does the source's stative-verb table render past, present, and future?", "Past: “was” or “became” + the state; present habitual/continuous: “is” + the state; future: “will be” + the state.", "The source gives both present readings and both past renderings. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87."],
  ["فعل and فاعل", "Intermediate", "What does the p. 85 note call the subject in a verbal sentence, and what is it called in a nominal sentence?", "فَاعِل in a verbal sentence and مُبْتَدَأ in a nominal sentence; both are called the subject in English.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85."],
  // Source-specific indefinite translation and two-object notes (pp. 89–91).
  ["مفعول به", "Intermediate", "In a negative sentence with an indefinite فَاعِل, how is the subject translated?", "Use “no” before the subject in English; the Arabic negative particle remains in Arabic but is not rendered as “not” in this pattern.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 89.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 89."],
  ["مفعول به", "Intermediate", "In a negative sentence with an indefinite مَفْعُولٌ بِهِ, how is the object translated?", "Use “any” before the object in English, and keep the negative meaning on the verb translation.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 89." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 89."],
  ["مفعول به", "Intermediate", "How does the source distinguish the two objects of a two-object verb?", "The first is مَفْعُولٌ بِهِ (indirect object); the second is مَفْعُولٌ بِهِ ثَانٍ (direct object), مَنْصُوبٌ and usually after the first.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90."],
  ["مفعول به", "Intermediate", "When does مَفْعُولٌ بِهِ ثَانٍ agree with مَفْعُولٌ بِهِ in gender and number?", "When it is an adjective; a noun second object does not have to agree.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90."],
  ["مفعول به", "Advanced", "Where may the object go when an Arabic verb translates as multiple English words?", "Between the English words that make up the verb translation.", "The source illustrates this with a “give … to drink” translation. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 91.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 91."],
  // Source-specific passive tarkīb and tense notes (pp. 93, 95).
  ["نائب الفاعل", "Intermediate", "In tarkīb, how should a passive verb be labeled, and what about an active verb?", "Label the passive verb as فِعْلٌ مَجْهُولٌ; the active form is the default and need not be labeled مَعْلُومٌ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93."],
  ["نائب الفاعل", "Intermediate", "How does the source translate passive verbs across its tense table?", "Past: “was heard”; present habitual: “is heard”; present continuous: “is being heard”; future: “will be heard.”", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93."],
  ["نائب الفاعل", "Advanced", "When a verb has two objects and becomes passive, what happens to each object?", "The first becomes a مَرْفُوعٌ نَائِبُ الْفَاعِلِ; the second remains مَفْعُولٌ بِهِ and مَنْصُوبٌ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95."],
  // Source-specific time/place translation notes (pp. 96–97).
  ["مفعول فيه", "Intermediate", "What English words may need to be added when translating a مَفْعُولٌ فِيهِ?", "Prepositions such as “at,” “on,” or “in,” depending on the context.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96."],
  ["مفعول فيه", "Beginner", "How does the source distinguish يَوْمٌ from الْيَوْمُ?", "يَوْمٌ means “day”; الْيَوْمُ means “today.”", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96."],
  ["مفعول فيه", "Intermediate", "What does أَحْيَانًا mean in the source's time-adverb note?", "“Sometimes”; it is the plural of حِينٌ (“time”).", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96."],
  // Source-specific degree/frequency and reason distinctions (pp. 99–103).
  ["مفعول مطلق", "Beginner", "How does FSTU Arabic (2024) classify adverbs of degree and frequency in this section?", "As مَفْعُولٌ مُطْلَقٌ; it is مَنْصُوبٌ and نَكِرَةٌ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99."],
  ["مفعول مطلق", "Intermediate", "What form is usually used for a مَفْعُولٌ مُطْلَقٌ that expresses degree?", "The مَصْدَر of the main verb, or the مَصْدَر of a synonym of that verb.", "The source gives both جُلُوسًا and قُعُودًا with جَلَسَ. FSTU Arabic (2024), p. 99.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99."],
  ["مفعول مطلق", "Intermediate", "Where does the degree مَفْعُولٌ مُطْلَقٌ usually occur in relation to the sentence slots?", "After فَاعِل and, when present, after مَفْعُولٌ بِهِ.", "The source says “usually.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99."],
  ["مفعول مطلق", "Intermediate", "How may a degree مَفْعُولٌ مُطْلَقٌ of a stative verb be translated?", "With an intensifier such as “so,” “very,” or “extremely.”", "The source's example is صَبَرَ يَعْقُوبُ عَلَيْهِ السَّلَامُ صَبْرًا. FSTU Arabic (2024), p. 99.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99."],
  ["مفعول مطلق", "Intermediate", "Does a degree مَفْعُولٌ مُطْلَقٌ of a dynamic verb always appear in English translation?", "No. Its translation varies, and sometimes it is not reflected in English.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99."],
  ["مفعول مطلق", "Intermediate", "What number pattern can a مَصْدَر use to express frequency?", "A form on فَعْلَة, with singular, dual, and plural forms to count occurrences.", "Examples include جَلْسَةٌ, جَلْسَتَانِ / جَلْسَتَيْنِ, and جَلْسَاتٌ / جَلْسَاتٍ. FSTU Arabic (2024), p. 101.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101."],
  ["مفعول مطلق", "Beginner", "What ordinary noun does the source commonly use to express frequency?", "مَرَّةٌ (plural: مَرَّاتٌ).", "Its number forms translate as “once,” “twice,” and “a few times.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101."],
  ["مفعول له", "Beginner", "What does a مَفْعُولٌ لَهُ express?", "The reason why the subject carries out the verb.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102."],
  ["مفعول له", "Intermediate", "How does the source describe the usual form and iʿrāb of a مَفْعُولٌ لَهُ?", "Usually a نَكِرَةٌ مَصْدَرٌ that is مَنْصُوبٌ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102."],
  ["مفعول له", "Beginner", "What English expressions can translate a مَفْعُولٌ لَهُ?", "“Because of,” “due to,” or “in” (as in “in hope of reward”).", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102."],
  ["مفعول له", "Intermediate", "How does the source distinguish the مَصْدَر in a مَفْعُولٌ لَهُ from one in a degree مَفْعُولٌ مُطْلَقٌ?", "The reason's مَصْدَر comes from another verb; the degree مَصْدَر comes from the main verb or its synonym.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 103.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 103."],
  // Source-specific state, clarification, and exclusion points (pp. 104–110).
  ["حال", "Beginner", "What does a حَال describe, and when does the described condition hold?", "The condition of the subject or object at the time of the verb.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104."],
  ["حال", "Intermediate", "How does the source usually translate a حَال into English?", "By adding “-ing” or “-ly” to the relevant verb or adjective.", "Its examples include riding, crying, quietly, and patiently. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104."],
  ["حال", "Intermediate", "Which derived forms may a حَال take in the source's rule?", "اِسْمُ الْفَاعِلِ or اِسْمُ الْمَفْعُولِ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104."],
  ["حال", "Beginner", "With what does a حَال agree in the source's table?", "The noun it describes, in number and gender.", "The table illustrates singular, dual, and plural forms for masculine and feminine nouns. FSTU Arabic (2024), p. 104.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104."],
  ["حال", "Intermediate", "What does مَعَ mean on its own, and how is مَعًا used when indefinite?", "مَعَ means “with”; indefinite مَعًا functions as a حَال and means “together,” “all together,” or “at the same time.”", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 105." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 105."],
  ["تمييز", "Beginner", "What does تَمْيِيزٌ do in a sentence?", "It clarifies an ambiguity.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106."],
  ["تمييز", "Beginner", "What are the source's regular form and iʿrāb for تَمْيِيزٌ?", "It is نَكِرَةٌ and مَنْصُوبٌ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106."],
  ["تمييز", "Intermediate", "What English words may translate a تَمْيِيزٌ?", "“With,” “in,” or “of,” depending on the construction.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106."],
  ["تمييز", "Intermediate", "May a جُمْلَةٌ اسْمِيَّةٌ contain a تَمْيِيزٌ?", "Yes. The source gives الْإِنَاءُ مَمْلُوءٌ مَاءً.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107."],
  ["تمييز", "Intermediate", "Which construction commonly takes a تَمْيِيزٌ, and what translation note does the source give?", "اِسْمُ التَّفْضِيلِ commonly takes one; the English translation may need adjustment.", "The source's example has أَكْثَرُ احْتِرَامًا. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107."],
  ["استثناء", "Beginner", "What is اِسْتِثْنَاءٌ according to the source?", "Removing someone or something from a judgement.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108."],
  ["استثناء", "Intermediate", "In the source's construction, what is إِلَّا and what is the word after it called?", "إِلَّا is حَرْفُ الِاسْتِثْنَاءِ; the following word is مُسْتَثْنًى and is مَنْصُوبٌ.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108."],
  ["استثناء", "Intermediate", "Which exclusion element must be stated in Tarkīb according to the source?", "مُسْتَثْنًى مِنْهُ, the element from which the exclusion is made.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108."],
  ["استثناء", "Intermediate", "May a جُمْلَةٌ اسْمِيَّةٌ also contain a مُسْتَثْنًى?", "Yes. The source gives a nominal sentence with مُسْتَثْنًى after إِلَّا.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108."],
  ["استثناء", "Advanced", "Which label does the source's Part 1 summary place after إِلَّا?", "مُسْتَثْنًى.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 110." , "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 110."],
  ["مفعول به", "Beginner", "In شَرِبَ الرَّجُلُ الْمَاءَ, what is the Tarkīb of الْمَاءَ?", "مَفْعُولٌ بِهِ مَنْصُوبٌ.", "The object follows the فَاعِل in this source example. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88."]
];

const currentTopicPages = {
  "Sentence structure": "Unit 2 Section 2 Introduction, p. 84",
  "فعل and فاعل": "Unit 2 Section 2 Part 1, pp. 85–87",
  "مفعول به": "Unit 2 Section 2 Part 1, pp. 88–92",
  "نائب الفاعل": "Unit 2 Section 2 Part 1, pp. 93–95",
  "مفعول فيه": "Unit 2 Section 2 Part 1, pp. 96–98",
  "مفعول مطلق": "Unit 2 Section 2 Part 1, pp. 99–101",
  "مفعول له": "Unit 2 Section 2 Part 1, pp. 102–103",
  "حال": "Unit 2 Section 2 Part 1, pp. 104–105",
  "تمييز": "Unit 2 Section 2 Part 1, pp. 106–107",
  "استثناء": "Unit 2 Section 2 Part 1, pp. 108–110"
};

const flashcards = flashcardTopics.map(([category, difficulty, question, arabic, context, sourceReference], index) => ({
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
  })[category],
  ...(sourceReference
    ? { sourceReference }
    : {
      sourceReference: `Earlier-edition citation: FSTU Nahw, Unit 2 Section 2${context.match(/\bpp?\.\s*([\d]+(?:\s*[–-]\s*[\d]+)?)/i)?.[1] ? `, p. ${context.match(/\bpp?\.\s*([\d]+(?:\s*[–-]\s*[\d]+)?)/i)[1]}` : " (page label not retained)"}.`,
      sourceScopeReference: category === "Supplement: Pronouns"
        ? "No directly corresponding role-specific supplement is in FSTU Arabic (2024). Unit 4 Section 1, pp. 296–350, is a forms cross-reference only."
        : category === "Sentence structure" && question.includes("PROSPECT")
          ? "Earlier-edition FSTU Nahw, Unit 2 Section 2, p. 46. FSTU Arabic (2024), p. 84, lists the essential and non-essential slots but does not use the PROSPECT mnemonic."
        : `Topic mapping only: FSTU Arabic, First Edition, Third Print (2024), ${currentTopicPages[category]}. This card's wording and example are retained/adapted practice, not claimed as a 2024 quotation.`
    })
}));

export default {
  "id": "verbal-sentence-slots",
  "subject": "nahw",
  "title": "Jumla Fi‘liyya",
  "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ",
  "summary": "The source's Introduction, sentence slots, additional rules, and pronoun supplement, with focused rules, examples, cards, and practice.",
  "explanation": "A جُمْلَةٌ فِعْلِيَّةٌ commences with a verb. The verb and a فَاعِل or نَائِبُ الْفَاعِلِ are essential; the other slots are non-essential. The course keeps Unit 2 Section 2 Part 1's nine slots and its separately numbered Part 2 — Additional Rules together, followed by the existing pronoun supplement.",
  "curriculumParts": [
    { "id": "introduction", "title": "Introduction", "summary": "Essential and non-essential slots, with the PROSPECT mnemonic retained from an earlier edition.", "explanation": "A جُمْلَةٌ فِعْلِيَّةٌ begins with a verb and requires a verb plus a فَاعِل or نَائِبُ الْفَاعِلِ. Other slots are non-essential. FSTU Arabic (2024) lists the eight non-essential slots on p. 84. The PROSPECT mnemonic is from the earlier FSTU Nahw edition, p. 46; the 2024 page does not use it." },
    { "id": "source-part-1", "title": "Part 1 — جُمْلَة فِعْلِيَّة", "summary": "The source's sentence slots organized as nine focused study topics.", "explanation": "The nine preserved topic IDs below are internal groupings of source Part 1, not textbook Parts 1–9. Studying this parent aggregates cards, examples, and quizzes across all nine topics while preserving each topic's existing IDs and progress. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 85–110.", "childPartIds": ["part-1", "part-2", "part-3", "part-4", "part-5", "part-6", "part-7", "part-8", "part-9"] },
    { "id": "part-1", "title": "Subject", "summary": "فِعْل and فَاعِل, feminine agreement, word order, and translation.", "explanation": "The source's first slot topic covers the فَاعِل, Arabic and English order, feminine agreement, pronunciation before الـ, and translation. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 85–87." },
    { "id": "part-2", "title": "Objects", "summary": "One or two objects, their مَنْصُوب status, order, and Tarkīb.", "explanation": "The source covers مَفْعُول بِهِ, two-object order, and negative-sentence translation with indefinite arguments, including أَحَد and شَيْء. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 88–92." },
    { "id": "part-3", "title": "Deputy Subject", "summary": "Passive forms, Tarkīb labels, and how objects change in passive sentences.", "explanation": "The source's passive rule covers the raised نَائِبُ الْفَاعِلِ, gender agreement, passive translation by tense, Tarkīb labels, and how the two objects behave in the passive. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 93–95." },
    { "id": "part-4", "title": "Time and Place", "summary": "Time and place information, sentence position, and translation.", "explanation": "A مَفْعُولٌ فِيهِ gives time or place information. The source also shows multiple time/place adverbs and قَطُّ with a negative past verb. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 96–98." },
    { "id": "part-5", "title": "Degree and Frequency", "summary": "Degree and frequency forms, including مَصْدَر patterns.", "explanation": "The source distinguishes degree from frequency, including verbal nouns on فَعْلَة counted in singular, dual, and plural and ordinary frequency nouns such as مَرَّة. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 99–101." },
    { "id": "part-6", "title": "Reason", "summary": "Reason, its مَصْدَر form, and translation.", "explanation": "A مَفْعُولٌ لَهُ expresses reason and is distinguished from مَفْعُول مُطْلَق by the source of its مَصْدَر. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 102–103." },
    { "id": "part-7", "title": "State", "summary": "ذُو الْحَال and الْحَال, agreement, and Tarkīb.", "explanation": "The source describes a حَال at the time of the action and notes مَعًا when مَعَ is indefinite. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 104–105." },
    { "id": "part-8", "title": "Clarification", "summary": "How تَمْيِيز resolves ambiguity and is used in sentences.", "explanation": "The source treats تَمْيِيز with measurements, a nominal sentence, and اِسْمُ التَّفْضِيلِ, with construction-specific translation. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107." },
    { "id": "part-9", "title": "Exclusion", "summary": "مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, and مُسْتَثْنًى.", "explanation": "The source's Part 1 presents the three exclusion elements and إِلَّا. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 108–109." },
    { "id": "supplement-pronouns", "title": "Earlier-edition supplement — Pronouns", "summary": "Retained pronoun-role activities, attached and separate forms, and translation notes from the earlier FSTU Nahw edition.", "explanation": "This retained supplement is from an earlier FSTU Nahw edition (pp. 57–60); FSTU Arabic (2024) does not include it as a separate Unit 2 Section 2 supplement. Its subject and object pronoun forms can be cross-checked in Rules → Personal Pronouns, Unit 4 Section 1, Parts 1–3 (pp. 296–350). That is a forms reference, not a claim that the 2024 book repeats these role-specific rules or activities." },
    ...additionalRules.curriculumParts
  ],
  "sourceReferences": [
    "FSTU Arabic, First Edition, Third Print (2024), Unit 2 Section 2: Introduction p. 84, source Part 1 pp. 85–110, source Part 2 pp. 111–124; summary and vocabulary pp. 125–134.",
    "DING noun foundations: Unit 1, Part 1, pp. 17–31.",
    "Existing topic groups are pedagogical groupings under the source's single Part 1; their old FSTU Nahw page fields are not 2024 pagination. Exact item-by-item mappings remain in the manual review queue.",
    "The two-object English labels are retained from the earlier lesson data; verify them against the 2024 example on pp. 90–92 before treating the example wording as edition-specific.",
    ...additionalRules.sourceReferences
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
      "curriculumPartId": "source-part-1",
      "caption": "Source summary chart; FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 110.",
      "headers": ["Source slot group", "Arabic term", "Textbook label", "Source classifications / translation cues"],
      "rows": [
        ["Verb", "فِعْل", "Verb", "مَاضٍ / مُضَارِعٌ · مَعْلُوم / مَجْهُول; agrees with فَاعِل or نَائِبُ الْفَاعِل in gender"],
        ["مَرْفُوعٌ slots", "فَاعِل", "Subject", ""],
        ["مَرْفُوعٌ slots", "نَائِبُ الْفَاعِل", "Deputy Subject", ""],
        ["مَنْصُوبٌ slots", "مَفْعُول بِهِ", "Object", ""],
        ["مَنْصُوبٌ slots", "مَفْعُول بِهِ ثَانٍ", "Object", ""],
        ["مَنْصُوبٌ slots", "مَفْعُول فِيهِ", "Adverb of Time/Place", ""],
        ["مَنْصُوبٌ slots", "مَفْعُول مُطْلَق", "Adverb of Degree/Frequency", "مَصْدَرٌ · نَكِرَةٌ; very, extremely, x times"],
        ["مَنْصُوبٌ slots", "مَفْعُول لَهُ", "Adverb of Reason", "مَصْدَرٌ · نَكِرَةٌ; because of, due to"],
        ["مَنْصُوبٌ slots", "حَال", "State", "نَكِرَةٌ; -ing, -ly"],
        ["مَنْصُوبٌ slots", "تَمْيِيز", "Clarification", "نَكِرَةٌ; with, in, etc."],
        ["مَنْصُوبٌ slots", "مُسْتَثْنَى", "Exclusion", "After إِلَّا; except"]
      ]
    },
    {
      "curriculumPartId": "supplement-pronouns",
      "caption": "Legacy FSTU Nahw active verb forms with pronouns (earlier edition, p. 57). For 2024 source-ordered pronoun tables, see Rules → Personal Pronouns, Parts 1–3.",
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
      "caption": "Legacy FSTU Nahw passive verb forms with pronouns (earlier edition, p. 58). For 2024 source-ordered pronoun tables, see Rules → Personal Pronouns, Parts 1–3.",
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
      "caption": "Legacy FSTU Nahw مَفْعُولٌ بِهِ pronouns: attached and separate forms (earlier edition, p. 59). For 2024 source-ordered pronoun tables, see Rules → Personal Pronouns, Parts 1–3.",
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
    },
    ...additionalRules.referenceTables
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
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 3: Deputy Subject, p. 49. The same `سُمِعَ الْقُرْآنُ` example and “The Quran was heard” translation appear in FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93.",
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
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 4: Adverbs of Time and Place, p. 50. The same Arabic example appears in FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96, alongside its final-position translation.",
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
      "source": "FSTU Nahw, UNIT 2 Section 2, Part 5: Adverbs of Degree and Frequency, p. 52; the same frequency example appears in FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.",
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
    },
    {
      "id": "verbal-sentence-slots-ex-14",
      "curriculumPartId": "part-1",
      "arabic": "دَخَلَ الطَّالِبُ الْفَصْلَ",
      "english": "The student entered the classroom.",
      "source": "Course-created illustration of a dynamic action verb, using the p. 85 vocabulary entry دَخَلَ. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 85, 87.",
      "breakdown": [
        { "word": "دَخَلَ", "role": "فِعْل", "meaning": "Dynamic action verb" },
        { "word": "الطَّالِبُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْفَصْلَ", "role": "مَفْعُولٌ فِيهِ", "meaning": "Place of the action" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-15",
      "curriculumPartId": "part-1",
      "arabic": "رَضِيَ الْمُعَلِّمُ بِالطَّالِبِ",
      "english": "The teacher was happy with the student.",
      "source": "Course-created illustration of a stative verb using the p. 87 vocabulary entry رَضِيَ، يَرْضَى. The auxiliary “was” expresses past tense before the state “happy.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.",
      "breakdown": [
        { "word": "رَضِيَ", "role": "فِعْل", "meaning": "Stative verb: was happy" },
        { "word": "الْمُعَلِّمُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "بِ", "role": "حَرْفُ جَرٍّ", "meaning": "with" },
        { "word": "الطَّالِبِ", "role": "اِسْمٌ مَجْرُورٌ", "meaning": "the student" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-16",
      "curriculumPartId": "part-1",
      "arabic": "يَرْضَى الْمُعَلِّمُ بِالطَّالِبِ",
      "english": "The teacher is happy with the student.",
      "source": "Course-created illustration of the source's present-tense stative translation using the p. 87 vocabulary entry رَضِيَ، يَرْضَى. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.",
      "breakdown": [
        { "word": "يَرْضَى", "role": "فِعْل", "meaning": "Stative verb: is happy" },
        { "word": "الْمُعَلِّمُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "بِ", "role": "حَرْفُ جَرٍّ", "meaning": "with" },
        { "word": "الطَّالِبِ", "role": "اِسْمٌ مَجْرُورٌ", "meaning": "the student" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-17",
      "curriculumPartId": "part-2",
      "arabic": "مَا حَضَرَ مُعَلِّمٌ",
      "english": "No teacher came.",
      "source": "Course-created example of the p. 89 translation pattern for a negative verbal sentence with an indefinite فَاعِل. The Arabic negative particle remains; English uses “no” before the subject.",
      "breakdown": [
        { "word": "مَا", "role": "حَرْفُ نَفْيٍ", "meaning": "Negative particle" },
        { "word": "حَضَرَ", "role": "فِعْل", "meaning": "came / attended" },
        { "word": "مُعَلِّمٌ", "role": "فَاعِل", "meaning": "teacher (indefinite)" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-18",
      "curriculumPartId": "part-2",
      "arabic": "مَا شَرِبَ الطَّالِبُ مَاءً",
      "english": "The student did not drink any water.",
      "source": "Course-created example of the p. 89 translation pattern for a negative verbal sentence with an indefinite مَفْعُولٌ بِهِ. “Any” modifies the object, while the negative meaning remains in English.",
      "breakdown": [
        { "word": "مَا", "role": "حَرْفُ نَفْيٍ", "meaning": "Negative particle" },
        { "word": "شَرِبَ", "role": "فِعْل", "meaning": "drank" },
        { "word": "الطَّالِبُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "مَاءً", "role": "مَفْعُولٌ بِهِ", "meaning": "Object: any water" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-19",
      "curriculumPartId": "part-2",
      "arabic": "جَعَلَ الْمُعَلِّمُ الطَّالِبَةَ نَشِيطَةً",
      "english": "The teacher made the student active.",
      "source": "Course-created illustration of the p. 90 rule that an adjectival مَفْعُولٌ بِهِ ثَانٍ agrees in gender and number with مَفْعُولٌ بِهِ.",
      "breakdown": [
        { "word": "جَعَلَ", "role": "فِعْل", "meaning": "made" },
        { "word": "الْمُعَلِّمُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الطَّالِبَةَ", "role": "مَفْعُولٌ بِهِ", "meaning": "First object" },
        { "word": "نَشِيطَةً", "role": "مَفْعُولٌ بِهِ ثَانٍ", "meaning": "Second object; adjective agreeing in gender and number" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-20",
      "curriculumPartId": "part-2",
      "arabic": "سَقَى أَحْمَدُ فَاطِمَةَ مَاءً",
      "english": "Ahmad gave Fatima water to drink.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 91. The source marks “Ahmad gave Fatima water to drink” as the preferred placement of the object between the English words “gave” and “to drink,” and rejects “Ahmad gave to drink Fatima water.”",
      "breakdown": [
        { "word": "سَقَى", "role": "فِعْل", "meaning": "gave to drink" },
        { "word": "أَحْمَدُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "فَاطِمَةَ", "role": "مَفْعُولٌ بِهِ", "meaning": "First object" },
        { "word": "مَاءً", "role": "مَفْعُولٌ بِهِ ثَانٍ", "meaning": "Second object" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-46",
      "curriculumPartId": "part-2",
      "arabic": "جَعَلَ اللَّهُ مُحَمَّدًا ﷺ نَبِيًّا",
      "english": "Allah made Muhammad ﷺ a prophet.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90.",
      "breakdown": [
        { "word": "جَعَلَ", "role": "فِعْلٌ مَاضٍ", "meaning": "made" },
        { "word": "اللَّهُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "Allah · subject" },
        { "word": "مُحَمَّدًا ﷺ", "role": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "meaning": "Muhammad ﷺ · first object" },
        { "word": "نَبِيًّا", "role": "مَفْعُولٌ بِهِ ثَانٍ مَنْصُوبٌ", "meaning": "a prophet · second object" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-47",
      "curriculumPartId": "part-2",
      "arabic": "أَنْذَرَ الرَّسُولُ النَّاسَ الْعَذَابَ",
      "english": "The Prophet warned the people of/about the punishment.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90.",
      "breakdown": [
        { "word": "أَنْذَرَ", "role": "فِعْلٌ مَاضٍ", "meaning": "warned" },
        { "word": "الرَّسُولُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "the Prophet · subject" },
        { "word": "النَّاسَ", "role": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "meaning": "the people · first object" },
        { "word": "الْعَذَابَ", "role": "مَفْعُولٌ بِهِ ثَانٍ مَنْصُوبٌ", "meaning": "the punishment · second object" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-48",
      "curriculumPartId": "part-2",
      "arabic": "جَعَلَ اللَّهُ الشَّمْسَ كَبِيرَةً",
      "english": "Allah made the sun big.",
      "source": "Arabic example: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90. The English gloss is course-provided because the source presents this example in an agreement chart without a translation.",
      "breakdown": [
        { "word": "جَعَلَ", "role": "فِعْلٌ مَاضٍ", "meaning": "made" },
        { "word": "اللَّهُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "Allah · subject" },
        { "word": "الشَّمْسَ", "role": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "meaning": "the sun · first object" },
        { "word": "كَبِيرَةً", "role": "مَفْعُولٌ بِهِ ثَانٍ مَنْصُوبٌ · صِفَةٌ", "meaning": "big · adjective agreeing with the first object in feminine singular" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-49",
      "curriculumPartId": "part-2",
      "arabic": "جَعَلَ اللَّهُ الشَّمْسَ ضِيَاءً",
      "english": "Allah made the sun a light.",
      "source": "Arabic example: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90. The English gloss is course-provided because the source presents this example in an agreement chart without a translation.",
      "breakdown": [
        { "word": "جَعَلَ", "role": "فِعْلٌ مَاضٍ", "meaning": "made" },
        { "word": "اللَّهُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "Allah · subject" },
        { "word": "الشَّمْسَ", "role": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "meaning": "the sun · first object" },
        { "word": "ضِيَاءً", "role": "مَفْعُولٌ بِهِ ثَانٍ مَنْصُوبٌ · اِسْمٌ", "meaning": "a light · noun second object, not required to match the first object's gender or number" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-50",
      "curriculumPartId": "part-3",
      "arabic": "أُعْطِيَ زَيْدٌ مَالًا",
      "english": "Zaid was given wealth.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95.",
      "breakdown": [
        { "word": "أُعْطِيَ", "role": "فِعْلٌ مَاضٍ مَجْهُولٌ", "meaning": "was given · passive past verb" },
        { "word": "زَيْدٌ", "role": "نَائِبُ الْفَاعِلِ مَرْفُوعٌ", "meaning": "Zaid · deputy subject" },
        { "word": "مَالًا", "role": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "meaning": "wealth · second object remains accusative" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-51",
      "curriculumPartId": "part-4",
      "arabic": "صَلَّى الرَّجُلُ لَيْلًا",
      "english": "The man prayed at night.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.",
      "breakdown": [
        { "word": "صَلَّى", "role": "فِعْلٌ مَاضٍ", "meaning": "prayed" },
        { "word": "الرَّجُلُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "the man · subject" },
        { "word": "لَيْلًا", "role": "مَفْعُولٌ فِيهِ مَنْصُوبٌ", "meaning": "at night · time adverb; English adds “at”" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-52",
      "curriculumPartId": "part-4",
      "arabic": "مَا عَبَدَ الْأَنْبِيَاءُ صَنَمًا قَطُّ",
      "english": "The prophets did not ever worship an idol.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.",
      "breakdown": [
        { "word": "مَا", "role": "حَرْفُ نَفْيٍ", "meaning": "negative particle" },
        { "word": "عَبَدَ", "role": "فِعْلٌ مَاضٍ", "meaning": "worshipped" },
        { "word": "الْأَنْبِيَاءُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "the prophets · subject" },
        { "word": "صَنَمًا", "role": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "meaning": "an idol · object" },
        { "word": "قَطُّ", "role": "مَفْعُولٌ فِيهِ", "meaning": "ever · time adverb used with a negative past verb" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-53",
      "curriculumPartId": "part-4",
      "arabic": "الْيَوْمَ قَرَأَتْ فَاطِمَةُ سَاعَةً",
      "english": "Today, Fatima read for an hour.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 98.",
      "breakdown": [
        { "word": "الْيَوْمَ", "role": "مَفْعُولٌ فِيهِ مَنْصُوبٌ", "meaning": "today · time adverb" },
        { "word": "قَرَأَتْ", "role": "فِعْلٌ مَاضٍ", "meaning": "read" },
        { "word": "فَاطِمَةُ", "role": "فَاعِلٌ مَرْفُوعٌ", "meaning": "Fatima · subject" },
        { "word": "سَاعَةً", "role": "مَفْعُولٌ فِيهِ مَنْصُوبٌ", "meaning": "for an hour · time adverb" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-54",
      "curriculumPartId": "part-4",
      "arabic": "كَانَ زَيْدٌ مَرِيضًا الْبَارِحَةَ",
      "english": "Zaid was sick last night.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 98.",
      "breakdown": [
        { "word": "كَانَ", "role": "فِعْلٌ نَاقِصٌ", "meaning": "was · incomplete verb" },
        { "word": "زَيْدٌ", "role": "اِسْمُ كَانَ مَرْفُوعٌ", "meaning": "Zaid · subject of kāna" },
        { "word": "مَرِيضًا", "role": "خَبَرُ كَانَ مَنْصُوبٌ", "meaning": "sick · predicate of kāna" },
        { "word": "الْبَارِحَةَ", "role": "مَفْعُولٌ فِيهِ مَنْصُوبٌ", "meaning": "last night · time adverb" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-21",
      "curriculumPartId": "part-3",
      "arabic": "أُعْطِيَ الطَّالِبُ كِتَابًا",
      "english": "The student was given a book.",
      "source": "Course-created illustration of the passive transformation for a verb with two objects described in FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95.",
      "breakdown": [
        { "word": "أُعْطِيَ", "role": "فِعْلٌ مَجْهُولٌ", "meaning": "Passive verb" },
        { "word": "الطَّالِبُ", "role": "نَائِبُ الْفَاعِلِ", "meaning": "First object promoted to deputy subject" },
        { "word": "كِتَابًا", "role": "مَفْعُولٌ بِهِ", "meaning": "Second object, still accusative" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-22",
      "curriculumPartId": "part-4",
      "arabic": "دَرَسَ الطَّالِبُ لَيْلًا",
      "english": "The student studied at night.",
      "source": "Course-created illustration of adding a natural English preposition when translating a time مَفْعُولٌ فِيهِ, following FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.",
      "breakdown": [
        { "word": "دَرَسَ", "role": "فِعْل", "meaning": "studied" },
        { "word": "الطَّالِبُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "لَيْلًا", "role": "مَفْعُولٌ فِيهِ", "meaning": "Time; translated with “at”" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-23",
      "curriculumPartId": "part-4",
      "arabic": "الْيَوْمَ يَزُورُ الطَّالِبُ الْمَكْتَبَةَ",
      "english": "Today, the student visits the library.",
      "source": "Course-created example of the source's note that الْيَوْمُ means “today” while يَوْمٌ means “day.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.",
      "breakdown": [
        { "word": "الْيَوْمَ", "role": "مَفْعُولٌ فِيهِ", "meaning": "Time: today" },
        { "word": "يَزُورُ", "role": "فِعْل", "meaning": "visits" },
        { "word": "الطَّالِبُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْمَكْتَبَةَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Object" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-24",
      "curriculumPartId": "part-4",
      "arabic": "يَزُورُ الْأَصْدِقَاءُ الْمَدِينَةَ أَحْيَانًا",
      "english": "The friends visit the city sometimes.",
      "source": "Course-created illustration of أَحْيَانًا as a time adverb translated “sometimes,” based on FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.",
      "breakdown": [
        { "word": "يَزُورُ", "role": "فِعْل", "meaning": "visit" },
        { "word": "الْأَصْدِقَاءُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "الْمَدِينَةَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Object" },
        { "word": "أَحْيَانًا", "role": "مَفْعُولٌ فِيهِ", "meaning": "Time: sometimes" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-25",
      "curriculumPartId": "part-5",
      "arabic": "جَلَسَ الرَّجُلُ قُعُودًا",
      "english": "The man sat down.",
      "source": "Source example demonstrating that a dynamic-verb مَفْعُولٌ مُطْلَقٌ may be a synonym of the main verb and need not be reflected in English translation. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.",
      "breakdown": [
        { "word": "جَلَسَ", "role": "فِعْل", "meaning": "sat" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "قُعُودًا", "role": "مَفْعُولٌ مُطْلَقٌ", "meaning": "Synonymous verbal noun; not separately rendered" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-26",
      "curriculumPartId": "part-5",
      "arabic": "جَلَسَ الْوَلَدُ جَلْسَةً",
      "english": "The boy sat once.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.",
      "breakdown": [
        { "word": "جَلَسَ", "role": "فِعْل", "meaning": "sat" },
        { "word": "الْوَلَدُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "جَلْسَةً", "role": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ", "meaning": "One occurrence" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-27",
      "curriculumPartId": "part-5",
      "arabic": "جَلَسَ الْوَلَدُ جَلْسَاتٍ",
      "english": "The boy sat a few times.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.",
      "breakdown": [
        { "word": "جَلَسَ", "role": "فِعْل", "meaning": "sat" },
        { "word": "الْوَلَدُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "جَلْسَاتٍ", "role": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ", "meaning": "A few occurrences" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-28",
      "curriculumPartId": "part-6",
      "arabic": "يَصُومُ الرَّجُلُ احْتِسَابًا",
      "english": "The man fasts in hope of reward.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102.",
      "breakdown": [
        { "word": "يَصُومُ", "role": "فِعْل", "meaning": "fasts" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "احْتِسَابًا", "role": "مَفْعُولٌ لَهُ", "meaning": "Reason: in hope of reward" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-29",
      "curriculumPartId": "part-6",
      "arabic": "صَبَرَ يَعْقُوبُ عَلَيْهِ السَّلَامُ رَغْبَةً",
      "english": "Yaqub was patient in hope.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 103. The source contrasts this reason مَصْدَر with the main-verb مَصْدَر صَبْرًا.",
      "breakdown": [
        { "word": "صَبَرَ", "role": "فِعْل", "meaning": "was patient" },
        { "word": "يَعْقُوبُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "عَلَيْهِ السَّلَامُ", "role": "Honorific phrase", "meaning": "peace be upon him" },
        { "word": "رَغْبَةً", "role": "مَفْعُولٌ لَهُ", "meaning": "Reason: in hope" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-30",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَ الرَّجُلُ رَاكِبًا",
      "english": "The man came riding.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "came" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "رَاكِبًا", "role": "حَالٌ مِنَ الْفَاعِلِ", "meaning": "State of the subject: riding" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-31",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَ الضُّيُوفُ مَعًا",
      "english": "The guests came together.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 105.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "came" },
        { "word": "الضُّيُوفُ", "role": "فَاعِل", "meaning": "Subject" },
        { "word": "مَعًا", "role": "حَالٌ", "meaning": "together" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-32",
      "curriculumPartId": "part-8",
      "arabic": "الْإِنَاءُ مَمْلُوءٌ مَاءً",
      "english": "The container is filled with water.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107.",
      "breakdown": [
        { "word": "الْإِنَاءُ", "role": "مُبْتَدَأٌ", "meaning": "Subject" },
        { "word": "مَمْلُوءٌ", "role": "خَبَرٌ", "meaning": "Predicate" },
        { "word": "مَاءً", "role": "تَمْيِيزٌ", "meaning": "Clarification: with water" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-33",
      "curriculumPartId": "part-8",
      "arabic": "الطُّلَّابُ أَكْثَرُ احْتِرَامًا",
      "english": "The students are most respectful.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107; the English rendering follows the source's note that a تَمْيِيزٌ with اِسْمُ التَّفْضِيلِ may require translation adjustment.",
      "breakdown": [
        { "word": "الطُّلَّابُ", "role": "مُبْتَدَأٌ", "meaning": "Subject" },
        { "word": "أَكْثَرُ", "role": "خَبَرٌ · اِسْمُ التَّفْضِيلِ", "meaning": "most" },
        { "word": "احْتِرَامًا", "role": "تَمْيِيزٌ", "meaning": "respectful / in respect" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-37",
      "curriculumPartId": "part-8",
      "arabic": "زَادَ اللَّهُ النَّبِيَّ ﷺ عِلْمًا",
      "english": "Allah increased the Prophet ﷺ in knowledge.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106.",
      "breakdown": [
        { "word": "زَادَ", "role": "فِعْل", "meaning": "increased" },
        { "word": "اللَّهُ", "role": "فَاعِل", "meaning": "Allah" },
        { "word": "النَّبِيَّ ﷺ", "role": "مَفْعُولٌ بِهِ", "meaning": "the Prophet; object" },
        { "word": "عِلْمًا", "role": "تَمْيِيزٌ", "meaning": "in knowledge; clarification" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-34",
      "curriculumPartId": "part-9",
      "arabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا",
      "english": "The students came except Zaid.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "came" },
        { "word": "الطُّلَّابُ", "role": "فَاعِل", "meaning": "The group from which the exclusion is made" },
        { "word": "إِلَّا", "role": "حَرْفُ الِاسْتِثْنَاءِ", "meaning": "except" },
        { "word": "زَيْدًا", "role": "مُسْتَثْنًى مِنَ الْفَاعِلِ", "meaning": "excluded person; accusative" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-35",
      "curriculumPartId": "part-9",
      "arabic": "الطُّلَّابُ مُجْتَهِدُونَ إِلَّا زَيْدًا",
      "english": "The students are hardworking except Zaid.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.",
      "breakdown": [
        { "word": "الطُّلَّابُ", "role": "مُبْتَدَأٌ", "meaning": "The group from which the exclusion is made" },
        { "word": "مُجْتَهِدُونَ", "role": "خَبَرٌ", "meaning": "hardworking" },
        { "word": "إِلَّا", "role": "حَرْفُ الِاسْتِثْنَاءِ", "meaning": "except" },
        { "word": "زَيْدًا", "role": "مُسْتَثْنًى مِنَ الْمُبْتَدَإِ", "meaning": "excluded person; accusative" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-36",
      "curriculumPartId": "part-2",
      "arabic": "شَرِبَ الرَّجُلُ الْمَاءَ",
      "english": "The man drank the water.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88.",
      "breakdown": [
        { "word": "شَرِبَ", "role": "فِعْل", "meaning": "Verb: drank" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "Subject: the man" },
        { "word": "الْمَاءَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Direct object: the water" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-38",
      "curriculumPartId": "part-5",
      "arabic": "صَبَرَ يَعْقُوبُ عَلَيْهِ السَّلَامُ صَبْرًا",
      "english": "Yaqub was very patient.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 99 and 103; p. 103 repeats the sentence to contrast degree with reason.",
      "breakdown": [
        { "word": "صَبَرَ", "role": "فِعْل", "meaning": "was patient" },
        { "word": "يَعْقُوبُ", "role": "فَاعِل", "meaning": "Yaqub" },
        { "word": "عَلَيْهِ السَّلَامُ", "role": "Honorific phrase", "meaning": "peace be upon him" },
        { "word": "صَبْرًا", "role": "مَفْعُولٌ مُطْلَقٌ", "meaning": "Degree: very patient" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-39",
      "curriculumPartId": "part-5",
      "arabic": "غَابَتِ الْمُعَلِّمَةُ مَرَّتَيْنِ",
      "english": "The teacher was absent twice.",
      "source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.",
      "breakdown": [
        { "word": "غَابَتِ", "role": "فِعْل", "meaning": "was absent" },
        { "word": "الْمُعَلِّمَةُ", "role": "فَاعِل", "meaning": "The teacher" },
        { "word": "مَرَّتَيْنِ", "role": "مَفْعُولٌ مُطْلَقٌ", "meaning": "Frequency noun: twice" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-40",
      "curriculumPartId": "part-5",
      "arabic": "جَلَسَ الرَّجُلُ جُلُوسًا",
      "english": "The man sat down.",
      "source": "Arabic teaching example: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99. This course-provided English gloss follows the source's note that this مَفْعُولٌ مُطْلَقٌ may not be separately reflected in English.",
      "breakdown": [
        { "word": "جَلَسَ", "role": "فِعْل", "meaning": "sat" },
        { "word": "الرَّجُلُ", "role": "فَاعِل", "meaning": "The man" },
        { "word": "جُلُوسًا", "role": "مَفْعُولٌ مُطْلَقٌ", "meaning": "Emphasis; verbal noun from the main verb" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-41",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَ الرَّجُلَانِ رَاكِبَيْنِ",
      "english": "The two men came riding.",
      "source": "Arabic form: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104. The English rendering is course-provided.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "came" },
        { "word": "الرَّجُلَانِ", "role": "فَاعِلٌ مُثَنَّى", "meaning": "the two men" },
        { "word": "رَاكِبَيْنِ", "role": "حَالٌ مُثَنَّى مُذَكَّرٌ", "meaning": "riding; dual masculine state" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-42",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَ الرِّجَالُ رَاكِبِينَ",
      "english": "The men came riding.",
      "source": "Arabic form: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104. The English rendering is course-provided.",
      "breakdown": [
        { "word": "جَاءَ", "role": "فِعْل", "meaning": "came" },
        { "word": "الرِّجَالُ", "role": "فَاعِلٌ جَمْعٌ مُذَكَّرٌ", "meaning": "the men" },
        { "word": "رَاكِبِينَ", "role": "حَالٌ جَمْعٌ مُذَكَّرٌ", "meaning": "riding; masculine plural state" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-43",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَتِ الْمَرْأَةُ رَاكِبَةً",
      "english": "The woman came riding.",
      "source": "Arabic form: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104. The English rendering is course-provided.",
      "breakdown": [
        { "word": "جَاءَتِ", "role": "فِعْلٌ مُؤَنَّثٌ", "meaning": "came" },
        { "word": "الْمَرْأَةُ", "role": "فَاعِلٌ مُفْرَدٌ مُؤَنَّثٌ", "meaning": "the woman" },
        { "word": "رَاكِبَةً", "role": "حَالٌ مُفْرَدٌ مُؤَنَّثٌ", "meaning": "riding; feminine singular state" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-44",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَتِ الْمَرْأَتَانِ رَاكِبَتَيْنِ",
      "english": "The two women came riding.",
      "source": "Arabic form: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104. The English rendering is course-provided.",
      "breakdown": [
        { "word": "جَاءَتِ", "role": "فِعْلٌ مُؤَنَّثٌ", "meaning": "came" },
        { "word": "الْمَرْأَتَانِ", "role": "فَاعِلٌ مُثَنَّى مُؤَنَّثٌ", "meaning": "the two women" },
        { "word": "رَاكِبَتَيْنِ", "role": "حَالٌ مُثَنَّى مُؤَنَّثٌ", "meaning": "riding; dual feminine state" }
      ]
    },
    {
      "id": "verbal-sentence-slots-ex-45",
      "curriculumPartId": "part-7",
      "arabic": "جَاءَتِ النِّسَاءُ رَاكِبَاتٍ",
      "english": "The women came riding.",
      "source": "Arabic form: FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104. The English rendering is course-provided.",
      "breakdown": [
        { "word": "جَاءَتِ", "role": "فِعْلٌ مُؤَنَّثٌ", "meaning": "came" },
        { "word": "النِّسَاءُ", "role": "فَاعِلٌ جَمْعٌ مُؤَنَّثٌ", "meaning": "the women" },
        { "word": "رَاكِبَاتٍ", "role": "حَالٌ جَمْعٌ مُؤَنَّثٌ", "meaning": "riding; feminine plural state" }
      ]
    },
    ...additionalRules.examples
  ],
  "commonMistakes": [],
  "terminologyCards": [
    { "id": "term-rules-verbal-jumla-filiyyah", "category": "Jumla Fi'liyyah", "english": "Verbal sentence", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "جُمْلَةٌ فِعْلِيَّةٌ", "extra": "A sentence which commences with a verb.", "exampleArabic": "ذَهَبَ الرَّجُلُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-feil", "category": "Jumla Fi'liyyah", "english": "Verb", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "فِعْل", "extra": "The verb that begins a verbal sentence.", "exampleArabic": "ذَهَبَ الرَّجُلُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-fail", "category": "Jumla Fi\'liyyah", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "english": "The doer of a verb", "subtext": "Nahw Term", "arabic": "فَاعِل", "extra": "The one who carries out the action; it is مَرْفُوعٌ.", "exampleArabic": "ذَهَبَ الرَّجُلُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-bihi", "category": "Jumla Fi\'liyyah", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "english": "Object of a verb", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ بِهِ", "extra": "The one upon whom the action is carried out; it is مَنْصُوبٌ.", "exampleArabic": "شَرِبَ الرَّجُلُ الْمَاءَ", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88; summary key-term list, p. 130.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-bihi-thani", "category": "Jumla Fi\'liyyah", "english": "Second object", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ بِهِ ثَانٍ", "extra": "The second object of a verb that takes two objects; it is مَنْصُوبٌ.", "exampleArabic": "رَزَقَ اللهُ الرَّجُلَ مَالًا", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-naib-al-fail", "category": "Jumla Fi\'liyyah", "english": "Deputy subject", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "نَائِبُ الْفَاعِلِ", "extra": "The one upon whom the action is carried out in a passive sentence; it is مَرْفُوعٌ.", "exampleArabic": "سُمِعَ الْقُرْآنُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-feil-majhul", "category": "Jumla Fi\'liyyah", "english": "Passive verb", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "فِعْلٌ مَجْهُولٌ", "extra": "The verb form used with نَائِبُ الْفَاعِلِ.", "exampleArabic": "سُمِعَ الْقُرْآنُ", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-fihi", "category": "Jumla Fi\'liyyah", "english": "Adverb of place or time", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ فِيهِ", "extra": "Gives information about the place or time of the action; it is مَنْصُوبٌ.", "exampleArabic": "جَاءَ الضُّيُوفُ الْبَارِحَةَ", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 96–98.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mutlaq-tawkid", "category": "Jumla Fi\'liyyah", "english": "Adverb of degree", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ مُطْلَقٌ لِلتَّأْكِيدِ", "extra": "The earlier-edition subtype for degree: a نَكِرَةٌ مَصْدَرٌ from the main verb or its synonym, مَنْصُوبٌ. The 2024 source uses the broader term مَفْعُولٌ مُطْلَقٌ.", "exampleArabic": "صَبَرَ الرَّجُلُ صَبْرًا", "sourceReference": "Earlier-edition citation: FSTU Nahw, Unit 2 Section 2, Part 5, p. 51.", "sourceScopeReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99, covers degree examples under the general label مَفْعُولٌ مُطْلَقٌ; the subtype label is retained from the earlier edition.", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mutlaq-adad", "category": "Jumla Fi\'liyyah", "english": "Adverb of frequency", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ", "extra": "The earlier-edition subtype for frequency. The 2024 source discusses counted مَصْدَر forms on فَعْلَة and the common noun مَرَّةٌ (plural مَرَّاتٌ) under the broader term مَفْعُولٌ مُطْلَقٌ.", "exampleArabic": "جَلَسَ الْوَلَدُ جَلْسَتَيْنِ", "sourceReference": "Earlier-edition citation: FSTU Nahw, Unit 2 Section 2, Part 5, p. 52.", "sourceScopeReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101, teaches frequency forms under the general term; the subtype label is retained from the earlier edition.", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mutlaq-2024", "category": "Jumla Fi\'liyyah", "english": "Adverb of degree or frequency", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ مُطْلَقٌ", "extra": "FSTU Arabic (2024) uses this general term for degree and frequency adverbs; it is مَنْصُوبٌ and نَكِرَةٌ. Degree may use the main verb's مَصْدَر or its synonym; frequency may be counted with a form on فَعْلَة or expressed with مَرَّةٌ.", "exampleArabic": "جَلَسَ الْوَلَدُ جَلْسَتَيْنِ", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 99–101.", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-masdar", "category": "Jumla Fi\'liyyah", "english": "Verbal noun", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَصْدَرٌ", "extra": "For degree, it is usually the main verb's مَصْدَر or that of its synonym. A مَفْعُولٌ لَهُ uses a مَصْدَر from another verb; some فَعْلَة forms count frequency.", "exampleArabic": "صَبَرَ الرَّجُلُ صَبْرًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 99, 101, 103.", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mafool-lahu", "category": "Jumla Fi\'liyyah", "english": "Adverb of reason", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مَفْعُولٌ لَهُ", "extra": "Shows the reason the subject carries out the verb; it is usually a نَكِرَةٌ مَصْدَرٌ from another verb, not the main sentence verb, and is مَنْصُوبٌ.", "exampleArabic": "يَقْرَأُ الرَّجُلُ الْقُرْآنَ احْتِسَابًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 102–103.", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-hal", "category": "Jumla Fi\'liyyah", "english": "State", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "حَالٌ", "extra": "Describes the subject's or object's condition at the time of the verb; it is مَنْصُوبٌ and نَكِرَةٌ in the regular form, and may occur as اِسْمُ الْفَاعِلِ or اِسْمُ الْمَفْعُولِ.", "exampleArabic": "جَاءَ الرَّجُلُ رَاكِبًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-dhu-al-hal", "category": "Jumla Fi\'liyyah", "english": "The noun whose state is described", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "ذُو الْحَالِ", "extra": "The noun whose condition is being mentioned in a حَال construction.", "exampleArabic": "تَقْرَأُ الْبِنْتُ الْقُرْآنَ خَاشِعَةً", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-tamyiz", "category": "Jumla Fi\'liyyah", "english": "Clarification", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "تَمْيِيزٌ", "extra": "Clarifies ambiguity; it is مَنْصُوبٌ and نَكِرَةٌ in the regular form. It can occur with اِسْمُ التَّفْضِيلِ or in a جُمْلَةٌ اسْمِيَّةٌ.", "exampleArabic": "الْإِنَاءُ مَمْلُوءٌ مَاءً", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-istithna", "category": "Jumla Fi\'liyyah", "english": "Exclusion", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "اِسْتِثْنَاءٌ", "extra": "Removes someone or something from a judgement. In this construction إِلَّا is the حَرْفُ الِاسْتِثْنَاءِ, and the following مُسْتَثْنًى is مَنْصُوبٌ.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 108–110.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mustathna-minhu", "category": "Jumla Fi\'liyyah", "english": "The element from which exclusion is made", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مُسْتَثْنًى مِنْهُ", "extra": "The element from which the exclusion is taking place; the source says it must be named in Tarkīb.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-harf-al-istithna", "category": "Jumla Fi\'liyyah", "english": "Particle of exclusion", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "حَرْفُ الِاسْتِثْنَاءِ", "extra": "إِلَّا is the particle of exclusion in the source's construction.", "exampleArabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-mustathna", "category": "Jumla Fi\'liyyah", "english": "The excluded element", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "مُسْتَثْنًى", "extra": "The excluded word after إِلَّا; it is مَنْصُوبٌ in the construction taught here. A nominal sentence may also contain one.", "exampleArabic": "الطُّلَّابُ مُجْتَهِدُونَ إِلَّا زَيْدًا", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 108, 110.", "difficulty": "beginner", "tags": ["grammar-terms", "rules"] },
    { "id": "term-rules-verbal-harf-nafy", "category": "Jumla Fi\'liyyah", "english": "Negative particle", "categoryArabic": "جُمْلَةٌ فِعْلِيَّةٌ", "subtext": "Nahw Term", "arabic": "حَرْفُ نَفْيٍ", "extra": "The tarkīb label used for the negative particle in a negative verbal sentence.", "exampleArabic": "مَا جَاءَ الرَّجُلُ", "difficulty": "intermediate", "tags": ["grammar-terms", "rules"] },
    ...additionalRules.terminologyCards
  ].map(term => term.sourceReference ? term : ({
    ...term,
    sourceReference: "Concept mapping: FSTU Arabic, First Edition, Third Print (2024), Unit 2 Section 2 summary key-term list, p. 130. The definition/example here is a contextual paraphrase, not a quotation."
  })),
  flashcards: [...flashcards, ...additionalRules.flashcards],
  "quiz": [
    { "id": "vs-q1", "curriculumPartId": "introduction", "prompt": "What must every جُمْلَةٌ فِعْلِيَّةٌ contain?", "choices": ["A verb and a فَاعِل or نَائِبُ الْفَاعِلِ", "A verb and a مَفْعُولٌ بِهِ", "A verb and a حَال"], "answer": "A verb and a فَاعِل or نَائِبُ الْفَاعِلِ", "feedback": "These are the two essential elements in the Introduction (p. 46)." },
    { "id": "vs-q2", "curriculumPartId": "introduction", "prompt": "In the earlier FSTU Nahw mnemonic, what does PROSPECT help students remember?", "choices": ["Possible verbal-sentence slots", "Verb conjugation endings only", "The DING characteristics"], "answer": "Possible verbal-sentence slots", "feedback": "This mnemonic is from the earlier FSTU Nahw edition, p. 46; FSTU Arabic (2024), p. 84, presents the slot overview without PROSPECT." },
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
    { "id": "vs-q25", "curriculumPartId": "supplement-pronouns", "prompt": "In the retained earlier-edition pronoun supplement, which sentence elements are practiced?", "choices": ["فَاعِل, نَائِبُ الْفَاعِلِ, and مَفْعُولٌ بِهِ", "حَال and تَمْيِيز only", "فِعْل only"], "answer": "فَاعِل, نَائِبُ الْفَاعِلِ, and مَفْعُولٌ بِهِ", "feedback": "These activities are from the earlier FSTU Nahw edition, pp. 57–59. The 2024 book's Unit 4 Section 1 tables are a related forms reference, not this same supplement.", "sourceReference": "Earlier FSTU Nahw edition, pp. 57–59. FSTU Arabic (2024), Unit 4 Section 1, pp. 296–350, is linked only as a related forms reference; it does not reproduce this Unit 2 Section 2 supplement." },
    { "id": "vs-q26", "curriculumPartId": "supplement-pronouns", "prompt": "In the retained earlier-edition supplement, what forms may a مَفْعُولٌ بِهِ pronoun take?", "choices": ["مُتَّصِل or مُنْفَصِل", "مَرْفُوع or مَجْرُور", "مُفْرَد or جُمْع only"], "answer": "مُتَّصِل or مُنْفَصِل", "feedback": "This attached/separate object-pronoun table is from the earlier FSTU Nahw edition, p. 59. See the 2024 Unit 4 Section 1 tables for a related forms reference.", "sourceReference": "Earlier FSTU Nahw edition, p. 59. FSTU Arabic (2024), Unit 4 Section 1, pp. 296–350, is linked only as a related forms reference." },
    { "id": "vs-q27", "curriculumPartId": "supplement-pronouns", "prompt": "According to the retained earlier-edition note, is the understood “you” stated when translating an أَمْر or نَهْي?", "choices": ["No; the addressee is understood", "Yes, it must always be stated", "Only with a separate object pronoun"], "answer": "No; the addressee is understood", "feedback": "This note is from the earlier FSTU Nahw edition, p. 60; it is not attributed to FSTU Arabic (2024).", "sourceReference": "Earlier FSTU Nahw edition, p. 60. No equivalent addressee note is asserted for FSTU Arabic (2024)." },
    { "id": "vs-source-q-01", "curriculumPartId": "part-2", "prompt": "Which indefinite words does the source specifically discuss in negative-sentence translation?", "choices": ["أَحَد and شَيْء", "كُلّ and جَمِيع", "مَنْ and أَيْنَ"], "answer": "أَحَد and شَيْء", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 88–89.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 88–89." },
    { "id": "vs-source-q-02", "curriculumPartId": "part-4", "prompt": "How does the source use قَطُّ with a negative past verb?", "choices": ["For an “ever” meaning in a negative-past context", "To mark a future action", "To introduce the subject"], "answer": "For an “ever” meaning in a negative-past context", "feedback": "Natural English may render the complete negative as “never.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." },
    { "id": "vs-source-q-03", "curriculumPartId": "part-5", "prompt": "What can number forms of some verbal nouns on فَعْلَة express in the source?", "choices": ["How many times an action occurs", "The gender of the فَاعِل", "The tense of a verb"], "answer": "How many times an action occurs", "feedback": "The source also gives مَرَّة as an ordinary frequency noun. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101." },
    { "id": "vs-source-q-04", "curriculumPartId": "part-7", "prompt": "What condition does the source note for مَعًا in its حَال discussion?", "choices": ["It discusses مَعًا when مَعَ is indefinite", "مَعًا must always be definite", "مَعًا replaces the فَاعِل"], "answer": "It discusses مَعًا when مَعَ is indefinite", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 104–105.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 104–105." },
    { "id": "vs-source-q-05", "curriculumPartId": "part-8", "prompt": "Which construction does the source include in its تَمْيِيز examples?", "choices": ["اِسْمُ التَّفْضِيلِ", "حَرْفُ النِّدَاءِ", "مُضَاف إِلَيْهِ"], "answer": "اِسْمُ التَّفْضِيلِ", "feedback": "Keep the example’s specific translation note with the construction. FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107." },
    { "id": "vs-source-q-06", "curriculumPartId": "part-1", "prompt": "What is the difference between dynamic and stative verbs in the source's classification?", "choices": ["Dynamic verbs show an action; stative verbs show a state", "Dynamic verbs show a state; stative verbs show an action", "Both labels mean a passive verb"], "answer": "Dynamic verbs show an action; stative verbs show a state", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87." },
    { "id": "vs-source-q-07", "curriculumPartId": "part-1", "prompt": "How does the source recommend translating a stative verb?", "choices": ["An auxiliary that shows tense followed by the state", "A direct object followed by a past verb", "The Arabic subject only"], "answer": "An auxiliary that shows tense followed by the state", "feedback": "The listed auxiliaries are “is,” “was,” and “will be.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87." },
    { "id": "vs-source-q-08", "curriculumPartId": "part-1", "prompt": "Which set matches the source's stative translation table?", "choices": ["Past: was/became; present: is; future: will be", "Past: will be; present: was; future: is", "Past, present, and future all use “is”"], "answer": "Past: was/became; present: is; future: will be", "feedback": "The table also shows “present habitual” and “present continuous” readings. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 87." },
    { "id": "vs-source-q-09", "curriculumPartId": "part-2", "prompt": "How does the source translate a negative sentence with an indefinite فَاعِل?", "choices": ["Use “no” before the subject in English", "Use “any” before the subject", "Translate the negative particle as “not” and use “a”"], "answer": "Use “no” before the subject in English", "feedback": "The Arabic negative particle remains in Arabic; the source's English pattern uses “no” before the subject. p. 89.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 89." },
    { "id": "vs-source-q-10", "curriculumPartId": "part-2", "prompt": "How does the source translate a negative sentence with an indefinite مَفْعُولٌ بِهِ?", "choices": ["Use “any” before the object and retain the negative meaning", "Use “no” before the subject and remove the negative meaning", "Use “a” before the object"], "answer": "Use “any” before the object and retain the negative meaning", "feedback": "The source adds “any” to the object translation and keeps the negative particle with the verb. p. 89.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 89." },
    { "id": "vs-source-q-11", "curriculumPartId": "part-2", "prompt": "When must a second object agree in gender and number with the first object, according to the source?", "choices": ["When the second object is an adjective", "Whenever the second object is a noun", "Only when the verb is passive"], "answer": "When the second object is an adjective", "feedback": "A noun second object does not have to agree. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90." },
    { "id": "vs-source-q-12", "curriculumPartId": "part-2", "prompt": "When an Arabic verb translates as multiple English words, where does the source place the object?", "choices": ["Between the English words that form the verb translation", "Always before the English subject", "After the entire English sentence"], "answer": "Between the English words that form the verb translation", "feedback": "For example, translate “to give to drink” as “give [object] water to drink.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 91.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 91." },
    { "id": "vs-source-q-13", "curriculumPartId": "part-3", "prompt": "In a passive tarkīb, how does the source say to label the verb?", "choices": ["فِعْلٌ مَجْهُولٌ", "مَفْعُولٌ بِهِ", "فِعْلٌ مَعْلُومٌ is required for every active verb"], "answer": "فِعْلٌ مَجْهُولٌ", "feedback": "The active form is the default and does not need the extra label مَعْلُومٌ. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93." },
    { "id": "vs-source-q-14", "curriculumPartId": "part-3", "prompt": "In a passive sentence with a verb that takes two objects, what happens to the second object?", "choices": ["It remains مَفْعُولٌ بِهِ and مَنْصُوبٌ", "It becomes the نَائِبُ الْفَاعِلِ", "It becomes مَرْفُوعٌ and is removed"], "answer": "It remains مَفْعُولٌ بِهِ and مَنْصُوبٌ", "feedback": "The first object becomes نَائِبُ الْفَاعِلِ. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95." },
    { "id": "vs-source-q-15", "curriculumPartId": "part-4", "prompt": "What kind of English words may be added when translating a مَفْعُولٌ فِيهِ?", "choices": ["Prepositions such as “at,” “on,” or “in”", "Only the subject pronoun", "A passive auxiliary in every case"], "answer": "Prepositions such as “at,” “on,” or “in”", "feedback": "Choose the preposition that fits the time or place phrase. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." },
    { "id": "vs-source-q-16", "curriculumPartId": "part-4", "prompt": "How does the source distinguish يَوْمٌ and الْيَوْمُ?", "choices": ["يَوْمٌ means “day”; الْيَوْمُ means “today”", "Both mean “tomorrow”", "يَوْمٌ means “sometimes”; الْيَوْمُ means “always”"], "answer": "يَوْمٌ means “day”; الْيَوْمُ means “today”", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." },
    { "id": "vs-source-q-17", "curriculumPartId": "part-4", "prompt": "What does أَحْيَانًا mean in the source's time-adverb note?", "choices": ["Sometimes", "Yesterday", "At night"], "answer": "Sometimes", "feedback": "It is given as the plural of حِينٌ (“time”). FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96." },
    { "id": "vs-source-q-18", "curriculumPartId": "part-5", "prompt": "Which grammatical description matches the source's degree and frequency adverbs?", "choices": ["مَفْعُولٌ مُطْلَقٌ that is مَنْصُوبٌ and نَكِرَةٌ", "مَفْعُولٌ بِهِ that is مَرْفُوعٌ and مَعْرِفَةٌ", "مُضَافٌ إِلَيْهِ that is مَجْرُورٌ"], "answer": "مَفْعُولٌ مُطْلَقٌ that is مَنْصُوبٌ and نَكِرَةٌ", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99." },
    { "id": "vs-source-q-19", "curriculumPartId": "part-5", "prompt": "Which verbal noun may express degree in the source's example جَلَسَ الرَّجُلُ …?", "choices": ["A مَصْدَر of جَلَسَ or its synonym", "A noun from an unrelated verb only", "A particle of negation"], "answer": "A مَصْدَر of جَلَسَ or its synonym", "feedback": "The source gives جُلُوسًا and قُعُودًا. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99." },
    { "id": "vs-source-q-20", "curriculumPartId": "part-5", "prompt": "What may happen to a degree مَفْعُولٌ مُطْلَقٌ of a dynamic verb in English translation?", "choices": ["Its translation can vary or be omitted", "It must always become “very”", "It must become a passive auxiliary"], "answer": "Its translation can vary or be omitted", "feedback": "The source contrasts dynamic verbs with the stative-verb intensifiers. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99." },
    { "id": "vs-source-q-21", "curriculumPartId": "part-5", "prompt": "What number meanings does the source illustrate with the فَعْلَة pattern?", "choices": ["Once, twice, and a few times", "Yesterday, today, and tomorrow", "One person, two people, and many people"], "answer": "Once, twice, and a few times", "feedback": "The source shows singular, dual, and plural counted forms. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101." },
    { "id": "vs-source-q-22", "curriculumPartId": "part-5", "prompt": "What common frequency noun does the source give besides a counted verbal noun?", "choices": ["مَرَّةٌ (plural مَرَّاتٌ)", "مَكَانٌ (plural أَمْكِنَةٌ)", "مَعًا"], "answer": "مَرَّةٌ (plural مَرَّاتٌ)", "feedback": "It is translated in the source's example as “once” and in its plural example as “a few times.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101." },
    { "id": "vs-source-q-23", "curriculumPartId": "part-6", "prompt": "What does a مَفْعُولٌ لَهُ identify, and how may it be translated?", "choices": ["The reason for an action; “because of,” “due to,” or “in”", "The location of an action; “under” only", "The number of repetitions; “twice” only"], "answer": "The reason for an action; “because of,” “due to,” or “in”", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102." },
    { "id": "vs-source-q-24", "curriculumPartId": "part-6", "prompt": "What is the source's usual description of a مَفْعُولٌ لَهُ?", "choices": ["A مَنْصُوبٌ, نَكِرَةٌ مَصْدَرٌ", "A مَرْفُوعٌ adjective", "A definite preposition"], "answer": "A مَنْصُوبٌ, نَكِرَةٌ مَصْدَرٌ", "feedback": "The source says “usually.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102." },
    { "id": "vs-source-q-25", "curriculumPartId": "part-6", "prompt": "How does the source distinguish the مَصْدَر of a مَفْعُولٍ لَهُ from that of a degree مَفْعُولٍ مُطْلَقٍ?", "choices": ["The former comes from another verb; the latter comes from the main verb or its synonym", "Both always come from the main verb", "The former is a finite verb and the latter a particle"], "answer": "The former comes from another verb; the latter comes from the main verb or its synonym", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 103.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 103." },
    { "id": "vs-source-q-26", "curriculumPartId": "part-7", "prompt": "How is a حَال usually rendered in English, and what may its form be?", "choices": ["With -ing or -ly; as اِسْمُ الْفَاعِلِ or اِسْمُ الْمَفْعُولِ", "With “because”; always as a particle", "With “twice”; always as a مَصْدَر"], "answer": "With -ing or -ly; as اِسْمُ الْفَاعِلِ or اِسْمُ الْمَفْعُولِ", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104." },
    { "id": "vs-source-q-27", "curriculumPartId": "part-7", "prompt": "With what does a حَال agree in the source's rule table?", "choices": ["The described noun in number and gender", "The verb in definiteness only", "The object in tense"], "answer": "The described noun in number and gender", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104." },
    { "id": "vs-source-q-28", "curriculumPartId": "part-7", "prompt": "When does مَعًا function as a حَال, and what can it mean?", "choices": ["When مَعَ is indefinite; “together,” “all together,” or “at the same time”", "When مَعَ is definite; “except”", "Only after a passive verb; “because of”"], "answer": "When مَعَ is indefinite; “together,” “all together,” or “at the same time”", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 105.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 105." },
    { "id": "vs-source-q-29", "curriculumPartId": "part-8", "prompt": "What are the regular form and iʿrāb of تَمْيِيزٌ in this section?", "choices": ["نَكِرَةٌ and مَنْصُوبٌ", "مَعْرِفَةٌ and مَرْفُوعٌ", "مَجْرُورٌ and مُثَنَّى"], "answer": "نَكِرَةٌ and مَنْصُوبٌ", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106." },
    { "id": "vs-source-q-30", "curriculumPartId": "part-8", "prompt": "Which two uses of تَمْيِيزٌ does the source show?", "choices": ["After اِسْمُ التَّفْضِيلِ and in a جُمْلَةٌ اسْمِيَّةٌ", "Only after a preposition", "Only with a passive subject"], "answer": "After اِسْمُ التَّفْضِيلِ and in a جُمْلَةٌ اسْمِيَّةٌ", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 106–107." },
    { "id": "vs-source-q-31", "curriculumPartId": "part-8", "prompt": "What does the source caution when translating a تَمْيِيزٌ with اِسْمُ التَّفْضِيلِ?", "choices": ["The English translation may need adjustment", "The Arabic sentence must become passive", "The تَمْيِيزٌ is omitted from Tarkīb"], "answer": "The English translation may need adjustment", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 107." },
    { "id": "vs-source-q-32", "curriculumPartId": "part-9", "prompt": "What is اِسْتِثْنَاءٌ, and which particle does this section teach?", "choices": ["Removing someone or something from a judgement; إِلَّا", "Showing the state at the time of an action; مَعًا", "Clarifying ambiguity; مِنْ"], "answer": "Removing someone or something from a judgement; إِلَّا", "feedback": "إِلَّا is the حَرْفُ الِاسْتِثْنَاءِ. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." },
    { "id": "vs-source-q-33", "curriculumPartId": "part-9", "prompt": "What label and iʿrāb does the source give the word after إِلَّا?", "choices": ["مُسْتَثْنًى, مَنْصُوبٌ", "مُسْتَثْنًى مِنْهُ, مَرْفُوعٌ", "حَرْفُ الِاسْتِثْنَاءِ, مَجْرُورٌ"], "answer": "مُسْتَثْنًى, مَنْصُوبٌ", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." },
    { "id": "vs-source-q-34", "curriculumPartId": "part-9", "prompt": "Which further source note applies to Tarkīb or a nominal sentence with exclusion?", "choices": ["Name مُسْتَثْنًى مِنْهُ in Tarkīb; a nominal sentence may also contain مُسْتَثْنًى", "Omit مُسْتَثْنًى مِنْهُ; nominal sentences cannot use exclusion", "Only the verb is named in Tarkīb"], "answer": "Name مُسْتَثْنًى مِنْهُ in Tarkīb; a nominal sentence may also contain مُسْتَثْنًى", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 108." },
    { "id": "vs-source-q-35", "curriculumPartId": "part-2", "prompt": "In the source's شَرِبَ الرَّجُلُ الْمَاءَ example, what is الْمَاءَ?", "choices": ["مَفْعُولٌ بِهِ مَنْصُوبٌ", "فَاعِلٌ مَرْفُوعٌ", "فِعْلٌ مَاضٍ"], "answer": "مَفْعُولٌ بِهِ مَنْصُوبٌ", "feedback": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88." },
    { "id": "vs-source-q-36", "curriculumPartId": "part-4", "prompt": "What meaning does the p. 97 time vocabulary list give for بَعْدُ?", "choices": ["Yet, until now", "Always, ever", "Yesterday"], "answer": "Yet, until now", "feedback": "The source marks بَعْدُ as مَبْنِيّ. FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 97.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 97." },
    { "id": "vs-source-q-37", "curriculumPartId": "part-1", "prompt": "On p. 85, what Arabic terms label the subject in a verbal sentence and a nominal sentence?", "choices": ["فَاعِل in a verbal sentence; مُبْتَدَأ in a nominal sentence", "مُبْتَدَأ in a verbal sentence; فَاعِل in a nominal sentence", "Both are called خَبَر"], "answer": "فَاعِل in a verbal sentence; مُبْتَدَأ in a nominal sentence", "feedback": "The source notes that English calls both roles “subject.” FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85.", "sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85." }
  ].map(question => ({ ...question, answer: question.choices.indexOf(question.answer) })).concat(additionalRules.quiz)
};
