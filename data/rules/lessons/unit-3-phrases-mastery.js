// Unit 3, selected portions only, transcribed from FSTU Nahw, pp. 64–75, 83–88.
// Parts 6 and 7 are intentionally excluded. Keep card IDs stable for saved progress.
const groups = [
  ["Introduction and phrase classification", [
    ["intro-definition", "Define a phrase as the textbook does.", "A phrase is two words joined together to take the place of a slot.", "جَاءَ الْوَلَدُ الصَّالِحُ — [the pious boy] came.", 64, "beginner"],
    ["intro-subslots", "In جَاءَ الْوَلَدُ الصَّالِحُ, what is the phrase doing?", "The slot of the فَاعِل consists of two sub-slots: الْوَلَدُ and الصَّالِحُ.", "The two words together mean “the pious boy.”", 64, "beginner"],
    ["intro-types", "What two phrase types does the book distinguish?", "A تَابِع phrase and a Non-تَابِع phrase.", "The distinction depends on the إِعْرَاب of the second word.", 64, "beginner"],
    ["intro-tabic", "What makes a phrase تَابِع?", "The إِعْرَاب of the second word matches the first.", "Descriptive, demonstrative, conjunction, and appositive phrases are listed as تَابِع phrases.", 64, "beginner"],
    ["intro-nontabic", "What makes a phrase Non-تَابِع?", "The second word has its own rule and does not have to match the first word’s إِعْرَاب.", "Possessive and prepositional phrases are listed as Non-تَابِع phrases.", 64, "beginner"],
    ["intro-first-irab", "How is the إِعْرَاب of a phrase’s first word determined?", "By the first word’s slot in the sentence.", "The phrase’s internal pattern does not decide the first word’s sentence slot.", 64, "intermediate"],
    ["intro-second-irab", "In a تَابِع phrase, how does the second word’s إِعْرَاب relate to the first?", "It matches the first word’s إِعْرَاب.", "A Non-تَابِع phrase instead follows its own stated rule.", 64, "intermediate"],
    ["intro-slot", "Can a phrase occupy a main sentence slot?", "Yes. The two words can together take the place of one slot.", "Do not count both words as separate main slots just because they have internal roles.", 64, "intermediate"]
  ]],
  ["Part 1: Descriptive Phrases", [
    ["desc-definition", "What is a descriptive phrase?", "One word, the adjective, describes another word, the noun.", "عَبْدٌ صَالِحٌ — pious servant.", 65, "beginner"],
    ["desc-manut", "What is the مَنْعُوْت?", "The noun being described.", "In عَبْدٌ صَالِحٌ, عَبْدٌ is the مَنْعُوْت.", 65, "beginner"],
    ["desc-naat", "What is the نَعْت?", "The adjective that describes the noun.", "In عَبْدٌ صَالِحٌ, صَالِحٌ is the نَعْت.", 65, "beginner"],
    ["desc-tabic", "Is the مَنْعُوْت–نَعْت construction تَابِع?", "Yes. The book classifies it as a تَابِع phrase.", "The نَعْت matches the مَنْعُوْت in إِعْرَاب.", 65, "beginner"],
    ["desc-ding", "In which characteristics must the نَعْت agree with the مَنْعُوْت?", "In all of DING: Definiteness, إِعْرَاب, Number, and Gender.", "The second three characteristics are required in addition to matching إِعْرَاب.", 65, "intermediate"],
    ["desc-d", "What does D stand for in DING when comparing a مَنْعُوْت and نَعْت?", "Definiteness.", "The book’s chart compares مَعْرِفَة and نَكِرَة.", 66, "beginner"],
    ["desc-i", "What does I stand for in DING?", "إِعْرَاب.", "The نَعْت matches the مَنْعُوْت in مَرْفُوع, مَنْصُوب, or مَجْرُور as applicable.", 66, "beginner"],
    ["desc-n", "What does N stand for in DING?", "Number: مُوَحَّد, مُثَنَّى, or مَجْمُوع.", "The adjective follows the noun’s number, subject to the book’s non-human plural rule.", 65, "beginner"],
    ["desc-g", "What does G stand for in DING?", "Gender: مُذَكَّر or مُؤَنَّث.", "The adjective follows the noun’s gender, subject to the non-human plural rule.", 65, "beginner"],
    ["desc-nonhuman", "How may a plural of non-human nouns be treated grammatically?", "As singular and feminine.", "The book names these جَمْعُ غَيْرِ الْعُقَلَاءِ and says a خَبَر, نَعْت, or فِعْل may be singular feminine.", 65, "advanced"],
    ["desc-translation", "How is a نَعْت–مَنْعُوْت phrase translated?", "Translate the نَعْت before the مَنْعُوْت.", "عَبْدٌ صَالِحٌ → “pious servant.”", 65, "intermediate"],
    ["desc-tarkib", "Tarkīb: label عَبْدٌ صَالِحٌ internally.", "عَبْدٌ: مَنْعُوْت; صَالِحٌ: نَعْت. Together they form one descriptive phrase.", "This internal phrase can then occupy one sentence slot.", 65, "intermediate"]
  ]],
  ["Part 2: Demonstrative Phrases", [
    ["dem-definition", "What is a demonstrative phrase?", "A phrase in which a demonstrative pronoun points to another word.", "هَذَا الرَّجُلُ — this man.", 67, "beginner"],
    ["dem-ism", "What is اِسْمُ الْإِشَارَة?", "The demonstrative pronoun.", "In هَذَا الرَّجُلُ, هَذَا is اِسْمُ الْإِشَارَة.", 67, "beginner"],
    ["dem-mushar", "What is مُشَار إِلَيْهِ?", "The thing being pointed at.", "In هَذَا الرَّجُلُ, الرَّجُلُ is مُشَار إِلَيْهِ.", 67, "beginner"],
    ["dem-twelve", "How many أَسْمَاءُ الْإِشَارَة are given in the textbook table?", "Twelve: six for things close and six for things far away.", "The forms are arranged by gender and number on p. 67.", 67, "beginner"],
    ["dem-near", "What term names the demonstratives used for things close?", "أَسْمَاءُ الْإِشَارَة لِلْقَرِيب.", "The table provides masculine and feminine singular, dual, and plural forms.", 67, "intermediate"],
    ["dem-far", "What term names the demonstratives used for things far away?", "أَسْمَاءُ الْإِشَارَة لِلْبَعِيد.", "The table provides masculine and feminine singular, dual, and plural forms.", 67, "intermediate"],
    ["dem-near-m", "Give the close masculine singular, dual, and plural forms.", "هَذَا، هَذَانِ، هَؤُلَاءِ — this, these, these.", "Forms shown in the textbook table. p. 67.", 67, "intermediate"],
    ["dem-near-f", "Give the close feminine singular, dual, and plural forms.", "هَذِهِ، هَاتَانِ، هَؤُلَاءِ — this, these, these.", "Forms shown in the textbook table. p. 67.", 67, "intermediate"],
    ["dem-far-m", "Give the far masculine singular, dual, and plural forms.", "ذَلِكَ، ذَانِكَ، أُولَئِكَ — that, those, those.", "Forms shown in the textbook table. p. 67.", 67, "intermediate"],
    ["dem-far-f", "Give the far feminine singular, dual, and plural forms.", "تِلْكَ، تَانِكَ، أُولَئِكَ — that, those, those.", "Forms shown in the textbook table. p. 67.", 67, "intermediate"],
    ["dem-rules", "What does the textbook say about أَسْمَاءُ الْإِشَارَة?", "They are مَعْرِفَة and مَبْنِي.", "These are the two listed rules for اِسْمُ الْإِشَارَة. p. 68.", 68, "intermediate"],
    ["dem-agreement", "What rules apply to the مُشَار إِلَيْهِ in a demonstrative phrase?", "It must have اَلْ; the phrase is تَابِع; and the two elements agree in the other three DING characteristics.", "هَذَا الْقُرْآنُ: هَذَا is اِسْمُ الْإِشَارَة; الْقُرْآنُ is مُشَار إِلَيْهِ. p. 68.", 68, "advanced"]
  ]],
  ["Part 3: Conjunction Phrases", [
    ["conj-definition", "What is a conjunctive phrase?", "A phrase in which a conjunction links two words.", "خَالِدٌ وَأَحْمَدُ — Khalid and Ahmad.", 69, "beginner"],
    ["conj-elements", "Name the three elements of the conjunctive phrase.", "مَعْطُوف عَلَيْهِ, حَرْفُ عَطْف, and مَعْطُوف.", "They occur as word before, conjunction, word after.", 69, "beginner"],
    ["conj-before", "What is مَعْطُوف عَلَيْهِ?", "The word before the حَرْفُ الْعَطْف.", "In خَالِدٌ وَأَحْمَدُ, خَالِدٌ is مَعْطُوف عَلَيْهِ.", 69, "beginner"],
    ["conj-particle", "What is حَرْفُ عَطْف?", "The conjunction particle linking the two words.", "In خَالِدٌ وَأَحْمَدُ, وَ is حَرْفُ عَطْف.", 69, "beginner"],
    ["conj-after", "What is مَعْطُوف?", "The word after the حَرْفُ الْعَطْف.", "In خَالِدٌ وَأَحْمَدُ, أَحْمَدُ is مَعْطُوف.", 69, "beginner"],
    ["conj-tabic", "How are مَعْطُوف and مَعْطُوف عَلَيْهِ related?", "They form a تَابِع phrase.", "The second element follows the first in إِعْرَاب.", 69, "intermediate"],
    ["conj-wa", "What does وَ mean in the textbook’s conjunction list?", "And.", "مُحَمَّدٌ وَأَحْمَدُ — Muhammad and Ahmad. p. 69.", 69, "beginner"],
    ["conj-fa", "What does فَ mean in the textbook’s conjunction list?", "Then, with an immediate sequence.", "The book contrasts it with ثُمَّ. p. 69.", 69, "intermediate"],
    ["conj-thumma", "What does ثُمَّ mean in the textbook’s conjunction list?", "Then, with a delayed sequence.", "الْعِلْمُ ثُمَّ الْعَمَلُ — knowledge then practice. p. 69.", 69, "intermediate"],
    ["conj-aw", "What does أَوْ mean?", "Or.", "مُؤْمِنٌ أَوْ كَافِرٌ — a believer or disbeliever. p. 69.", 69, "beginner"],
    ["conj-multiple", "How are multiple مَعْطُوف elements punctuated and translated?", "In Arabic, each is preceded by وَ. In English, “and” is used only before the last; earlier وَ elements become commas.", "جَاءَ خَالِدٌ وَأَحْمَدُ وَزَيْدٌ — Khalid, Ahmad and Zaid came. p. 70.", 70, "advanced"],
    ["conj-tarkib", "Tarkīb: label خَالِدٌ وَأَحْمَدُ internally.", "خَالِدٌ: مَعْطُوف عَلَيْهِ; وَ: حَرْفُ عَطْف; أَحْمَدُ: مَعْطُوف. Together, the phrase fills one slot.", "The example sentence جَاءَ خَالِدٌ وَأَحْمَدُ places the phrase in the فَاعِل slot. p. 70.", 70, "advanced"]
  ]],
  ["Part 4: Appositive Phrases", [
    ["app-definition", "What is an appositive phrase?", "The second noun gives more information regarding the first.", "الْأُسْتَاذُ أَحْمَدُ صَالِحٌ — The teacher, Ahmad, is pious. p. 71.", 71, "beginner"],
    ["app-mubdal", "What is مُبْدَل مِنْه?", "The word regarding which more information is being given.", "In الْأُسْتَاذُ أَحْمَدُ, الْأُسْتَاذُ is مُبْدَل مِنْه.", 71, "beginner"],
    ["app-badal", "What is بَدَل?", "The word that gives more information regarding the مُبْدَل مِنْه.", "In الْأُسْتَاذُ أَحْمَدُ, أَحْمَدُ is بَدَل.", 71, "beginner"],
    ["app-tabic", "What is the textbook’s rule for بَدَل and مُبْدَل مِنْه?", "They form a تَابِع phrase and agree in إِعْرَاب.", "The book labels الْأُسْتَاذُ / أَحْمَدُ this way. p. 71.", 71, "intermediate"],
    ["app-punctuation", "How is an appositive phrase usually punctuated in English?", "With commas.", "The textbook says it is usually punctuated with commas. p. 71.", 71, "beginner"],
    ["app-slot", "Which main sentence slots can an appositive phrase occupy?", "Any main slot of a sentence.", "The phrase keeps its internal roles while the complete phrase fills the sentence slot.", 71, "intermediate"],
    ["app-example", "In الْأُسْتَاذُ أَحْمَدُ صَالِحٌ, what does أَحْمَدُ identify?", "It gives more information regarding الْأُسْتَاذُ: the teacher is Ahmad.", "The English rendering is “The teacher, Ahmad, is pious.” p. 71.", 71, "intermediate"],
    ["app-irab", "If an appositive phrase is in a مَنْصُوب slot, what happens to the بَدَل?", "As a تَابِع, it matches the مُبْدَل مِنْه in إِعْرَاب.", "In the book’s example أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا, النَّبِيَّ is مُبْدَل مِنْه and مُحَمَّدًا is بَدَل. p. 71.", 71, "advanced"],
    ["app-tarkib", "Tarkīb: label النَّبِيَّ مُحَمَّدًا in أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا.", "النَّبِيَّ: مُبْدَل مِنْه; مُحَمَّدًا: بَدَل. The phrase occupies the مَفْعُول بِهِ slot.", "This preserves both the internal phrase roles and the phrase’s sentence slot. p. 71.", 71, "advanced"],
    ["app-phrase-vs-slot", "Does each noun in a بَدَل phrase become a separate sentence slot?", "No. The two nouns form a phrase; the phrase can occupy one main slot.", "The textbook’s general definition of phrase applies. pp. 64, 71.", 71, "advanced"]
  ]],
  ["Part 5: Possessive Phrases", [
    ["poss-definition", "What is a possessive phrase?", "One word shows possession or ownership of another.", "بَيْتُ الرَّجُلِ — the man’s house. p. 72.", 72, "beginner"],
    ["poss-mudaf", "What is مُضَاف?", "The possessed or owned item.", "In بَيْتُ الرَّجُلِ, بَيْتُ is مُضَاف.", 72, "beginner"],
    ["poss-mudaf-ilayh", "What is مُضَاف إِلَيْهِ?", "The possessor or owner.", "In بَيْتُ الرَّجُلِ, الرَّجُلِ is مُضَاف إِلَيْهِ.", 72, "beginner"],
    ["poss-al-tanwin", "What does the مُضَاف drop?", "It drops اَلْ and تَنْوِين.", "The textbook lists these as rule 1. p. 72.", 72, "intermediate"],
    ["poss-noon", "What happens to the ن of a dual or plural مُضَاف?", "It is dropped.", "The textbook lists this as rule 2. p. 72.", 72, "intermediate"],
    ["poss-nontabic", "Is a مُضَاف–مُضَاف إِلَيْهِ phrase تَابِع?", "No. It is Non-تَابِع; the مُضَاف إِلَيْهِ is مَجْرُور.", "The second word follows its own rule rather than matching the first. p. 72.", 72, "intermediate"],
    ["poss-translation", "When translating with English ’s, which element is translated first?", "The مُضَاف إِلَيْهِ, then the مُضَاف.", "“The man’s house”: man is translated before house. p. 72.", 72, "intermediate"],
    ["poss-of", "When translating with English “of,” which element is translated first?", "The مُضَاف, then the مُضَاف إِلَيْهِ.", "“The house of the man.” p. 72.", 72, "intermediate"],
    ["poss-definiteness", "What changes in translation depending on the مُضَاف إِلَيْهِ?", "Whether the possessor is مَعْرِفَة or نَكِرَة changes the English translation.", "بَيْتُ الرَّجُلِ: the man’s house; بَيْتُ رَجُلٍ: a man’s house. p. 72.", 72, "advanced"],
    ["poss-nested", "How are the middle words treated in a nested possessive phrase?", "Each middle word is مُضَاف إِلَيْهِ to the previous word and مُضَاف to the next; it is مَجْرُور and has neither اَلْ nor تَنْوِين.", "صَحَابَةُ رَسُولِ اللهِ — companion of Allah’s messenger. p. 73.", 73, "advanced"],
    ["poss-pronoun", "Can a مُضَاف إِلَيْهِ be a pronoun?", "Yes. The textbook lists attached possessive pronoun forms for singular, dual, and plural persons.", "Examples include رَبُّهُ (his Lord), رَبُّهَا (her Lord), رَبِّي (my Lord), and رَبُّنَا (our Lord). p. 74.", 74, "intermediate"]
  ]],
  ["Part 8: Prepositional Phrases", [
    ["prep-definition", "What is a prepositional phrase made of, and what is it called?", "A preposition and a noun; it is called شِبْهُ الْجُمْلَة.", "فِي الْمَسْجِدِ — in the masjid. p. 84.", 84, "beginner"],
    ["prep-types", "What are the two textbook types of prepositions?", "ظَرْف (noun prepositions) and حَرْف جَار (particle prepositions).", "Both can form a شِبْهُ الْجُمْلَة. p. 84.", 84, "beginner"],
    ["prep-zarf", "What is ظَرْف?", "A noun preposition.", "Examples include أَمَامَ (in front of), خَلْفَ (behind), and بَعْدَ (after). p. 84.", 84, "beginner"],
    ["prep-harf", "What is حَرْف جَار?", "A particle preposition.", "Examples include فِي (in), عَلَى (on), مِنْ (from), and إِلَى (to/towards). p. 84.", 84, "beginner"],
    ["prep-zarf-tarkib", "Tarkīb: analyze أَمَامَ الْمَسْجِدِ internally.", "أَمَامَ: ظَرْف labelled مُضَاف; الْمَسْجِدِ: مُضَاف إِلَيْهِ. Together: شِبْهُ الْجُمْلَة.", "In a sentence, the ظَرْف and its مُضَاف إِلَيْهِ occupy a مَفْعُول فِيهِ slot. p. 85–86.", 86, "advanced"],
    ["prep-harf-tarkib", "Tarkīb: analyze فِي الْمَسْجِدِ internally.", "فِي: حَرْف جَار (مَبْنِي); الْمَسْجِدِ: مَجْرُور. The pair is شِبْهُ الْجُمْلَة.", "The phrase has إِعْرَاب مَحَلِّي in the sentence. p. 85–86.", 86, "advanced"],
    ["prep-pronoun", "Can the مُضَاف إِلَيْهِ after a ظَرْف or the مَجْرُور after a حَرْف جَار be a pronoun?", "Yes. The textbook says these can occur as pronouns.", "عِنْدَهُ — by him; إِلَيْهِ — towards him. p. 85.", 85, "intermediate"],
    ["prep-pronoun-vowel", "What vowel adjustment does the book note for attached pronouns after a kasrah or ياء?", "The ضَمَّة on هُ, هُمَا, هُمْ, and هُنَّ changes to a كَسْرَة for easier pronunciation.", "The book illustrates فِيهِ، فِيهِمَا، فِيهِمْ، فِيهِنَّ. p. 85.", 85, "advanced"],
    ["prep-slots", "What sentence slot do a ظَرْف and its مُضَاف إِلَيْهِ occupy?", "مَفْعُول فِيهِ.", "صَلَّى الرَّجُلُ قَبْلَ الْفَجْرِ — the man prayed before Fajr. pp. 86.", 86, "intermediate"],
    ["prep-mahall", "How does a جَار–مَجْرُور phrase function in a sentence?", "The pair occupies the place of a مَنْصُوب slot; the حَرْف جَار is مَبْنِي, the following word is مَجْرُور, and the phrase has إِعْرَاب مَحَلِّي مَنْصُوب.", "فِي اللَّيْلِ in صَلَّى الرَّجُلُ فِي اللَّيْلِ. p. 86.", 86, "advanced"],
    ["prep-mutacalliq", "What label does Tarkīb use for a شِبْهُ الْجُمْلَة made of جَار–مَجْرُور?", "مُتَعَلِّق, with بِمَعْنَى الْـ added to show its function.", "The textbook gives مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ فِيهِ for فِي اللَّيْلِ. p. 87.", 87, "advanced"],
    ["prep-slot-meanings", "What functions can مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ فِيهِ express beyond a regular مَفْعُول فِيهِ?", "It can show the origin or starting point of an action, and its destination or ending point.", "مِنْ مَكَّةَ إِلَى الْمَدِينَةِ — from Makkah to Madinah. p. 87.", 87, "advanced"],
    ["prep-additional-slots", "Name the four additional شِبْهُ الْجُمْلَة slots in Part 8.", "آلَة (tool), مَادَّة (material), عِوَض (compensation), and مُفَضَّل عَلَيْهِ (object of comparison).", "Examples: بِالْقَلَمِ (with the pen), مِنْ تُرَابٍ (from clay), بِدِرْهَمٍ (for a dirham), مِنْ خَالِدٍ (than Khalid). p. 88.", 88, "advanced"],
    ["prep-literal", "Must a حَرْف جَار always be translated literally?", "No. The textbook says prepositions are translated to convey the intended meaning; the حرف used may be particular to the verb.", "آمَنَ النَّاسُ بِاللهِ means “The people believed in Allah,” not “believed with Allah.” p. 87.", 87, "advanced"],
    ["prep-kadh", "What function does كَذَلِكَ have in the Part 8 notes?", "It is used as a مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ الْمُطْلَق.", "The book gives كَذَلِكَ يَجْزِي اللهُ الْمُتَّقِينَ. p. 87.", 87, "advanced"],
    ["prep-object", "What does مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ بِهِ describe?", "A preposition used in a verb’s object-related construction; the preposition used is specific to the verb.", "The book gives أَحْسَنَ الْوَلَدُ إِلَى الْأَبِ and آمَنَ النَّاسُ بِاللهِ. p. 87.", 87, "advanced"],
    ["prep-object-second", "What does Part 8 say about مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ بِهِ الثَّانِي?", "Its حَرْف جَار is unique to each verb, as with the first object-related construction.", "The book explains that prepositions should convey the intended meaning, not always be translated literally. p. 87.", 87, "advanced"],
    ["prep-cause", "What two meanings can مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ لَهُ express?", "The cause of an action that occurred before the verb, or the goal of an action occurring after it.", "The examples include بِعِلْمِهِ (because of his knowledge) and لِلْحَجِّ (for Hajj). p. 87.", 87, "advanced"],
    ["prep-mansub-note", "What form does a regular مَفْعُول مُطْلَق or مَفْعُول لَهُ take according to the Part 8 note?", "It must be a مَصْدَر in the نَكِرَة form.", "The book says this is not necessary when it occurs as a شِبْهُ الْجُمْلَة. p. 87.", 87, "advanced"],
    ["prep-irab-types", "What is the difference between إِعْرَاب لَفْظِي and إِعْرَاب مَحَلِّي?", "إِعْرَاب لَفْظِي is the إِعْرَاب of the word itself; إِعْرَاب مَحَلِّي is the إِعْرَاب of its sentence slot.", "A مَبْنِي demonstrative may lack apparent word-level إِعْرَاب yet have a sentence-slot إِعْرَاب. p. 86.", 86, "advanced"]
  ]]
];

const flashcards = groups.flatMap(([category, rows]) => rows.map(([id, question, answer, context, page, difficulty]) => ({
  id: `unit3-phrase-${id}`, category, question, answer, context, page, difficulty,
  arabic: (context.match(/[\u0600-\u06ff][\u0600-\u06ff\sًٌٍَُِّْٰٓـ،؛؟. ﷺ]+/) || [""])[0].trim()
})));

const terminologyCards = [
  ["tabic", "Phrase Basics", "تَابِع Phrase", "تَابِع", "A phrase in which the إِعْرَاب of the second word matches the first.", 64],
  ["non-tabic", "Phrase Basics", "Non-تَابِع Phrase", "غَيْرُ تَابِع", "A phrase in which the second word has its own rule and need not match the first.", 64],
  ["manut", "Descriptive Phrases", "Noun being described", "مَنْعُوْت", "The noun in a descriptive phrase; it is described by the نَعْت.", 65],
  ["naat", "Descriptive Phrases", "Adjective", "نَعْت", "The adjective in a descriptive phrase; it describes the مَنْعُوْت.", 65],
  ["nonhuman", "Descriptive Phrases", "Plurals of non-human nouns", "جَمْعُ غَيْرِ الْعُقَلَاءِ", "The book says these may be grammatically treated as singular feminine.", 65],
  ["ism-ishara", "Demonstrative Phrases", "Demonstrative pronoun", "اِسْمُ الْإِشَارَة", "The word used to point to another word in a demonstrative phrase.", 67],
  ["mushar", "Demonstrative Phrases", "Thing being pointed at", "مُشَار إِلَيْهِ", "The word pointed to by the اِسْمُ الْإِشَارَة; it must have اَلْ.", 67],
  ["near", "Demonstrative Phrases", "Demonstratives for things close", "أَسْمَاءُ الْإِشَارَة لِلْقَرِيب", "The six near forms in the textbook’s demonstrative table.", 67],
  ["far", "Demonstrative Phrases", "Demonstratives for things far away", "أَسْمَاءُ الْإِشَارَة لِلْبَعِيد", "The six far forms in the textbook’s demonstrative table.", 67],
  ["ma-tuf-alayh", "Conjunction Phrases", "Word before the conjunction", "مَعْطُوف عَلَيْهِ", "The word before the حَرْفُ عَطْف.", 69],
  ["harf-atf", "Conjunction Phrases", "Conjunction", "حَرْفُ عَطْف", "The particle that links the مَعْطُوف عَلَيْهِ and مَعْطُوف.", 69],
  ["matuf", "Conjunction Phrases", "Word after the conjunction", "مَعْطُوف", "The word after the حَرْفُ عَطْف; it forms a تَابِع phrase with the first word.", 69],
  ["mubdal", "Appositive Phrases", "First noun in an appositive phrase", "مُبْدَل مِنْه", "The word regarding which more information is being given.", 71],
  ["badal", "Appositive Phrases", "Appositive noun", "بَدَل", "The word that gives more information regarding the مُبْدَل مِنْه.", 71],
  ["mudaf", "Possessive Phrases", "Possessed or owned item", "مُضَاف", "The first word of a possessive phrase; drops اَلْ and تَنْوِين.", 72],
  ["mudaf-ilayh", "Possessive Phrases", "Possessor or owner", "مُضَاف إِلَيْهِ", "The second word of a possessive phrase; it is مَجْرُور.", 72],
  ["zarf", "Prepositional Phrases · Part 8", "Noun preposition", "ظَرْف", "A noun preposition; with its مُضَاف إِلَيْهِ it forms شِبْهُ الْجُمْلَة.", 84],
  ["harf-jar", "Prepositional Phrases · Part 8", "Particle preposition", "حَرْف جَار", "A particle preposition; the following word is مَجْرُور.", 84],
  ["majrur", "Prepositional Phrases · Part 8", "Genitive", "مَجْرُور", "The state of a noun after a حَرْف جَار, and of a مُضَاف إِلَيْهِ.", 85],
  ["shibh", "Prepositional Phrases · Part 8", "Prepositional phrase", "شِبْهُ الْجُمْلَة", "The textbook’s name for a prepositional phrase.", 84],
  ["mutacalliq", "Prepositional Phrases · Part 8", "Related / attached in Tarkīb", "مُتَعَلِّق", "The Tarkīb label for a جَار–مَجْرُور شِبْهُ الْجُمْلَة, followed by بِمَعْنَى الْـ to show its function.", 87]
].map(([id, category, english, arabic, extra, page]) => ({
  id: `term-rules-unit3-${id}`, category, categoryArabic: "عِبَارَاتُ الْوَحْدَةِ الثَّالِثَةِ",
  english, arabic, extra: `${extra} (FSTU Nahw, p. ${page}.)`, tags: ["grammar-terms", "rules", "unit-3"], difficulty: "beginner"
}));

export default {
  id: "unit-3-phrases-mastery",
  subject: "nahw",
  title: "Unit 3: Phrases Mastery",
  arabicTitle: "الْعِبَارَاتُ",
  summary: "Study the textbook’s phrase definition, selected phrase types, rules, examples, and Tarkīb.",
  explanation: "FSTU Nahw defines a phrase as two words joined together to take the place of a slot. Its first word receives إِعْرَاب according to its sentence slot. In a تَابِع phrase, the second word matches the first in إِعْرَاب; in a Non-تَابِع phrase, the second word follows its own rule. This course includes the Introduction, Parts 1–5, and Part 8 only. Textbook Parts 6 and 7 are intentionally omitted; Part 8 retains its original number.",
  sourceReferences: ["FSTU Nahw, Unit 3: Introduction, p. 64; Part 1, pp. 65–66; Part 2, pp. 67–68; Part 3, pp. 69–70; Part 4, p. 71; Part 5, pp. 72–75; Part 8, pp. 83–88."],
  agreementTable: {
    caption: "All twelve أَسْمَاءُ الْإِشَارَة from the textbook table (FSTU Nahw, p. 67).",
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
      caption: "ظَرْف: noun prepositions listed by the textbook (FSTU Nahw, p. 84).",
      headers: ["English", "Arabic"],
      rows: [
        ["behind", "خَلْفَ"], ["by / at the time of / in the eyes of / according to", "عِنْدَ"],
        ["above", "فَوْقَ"], ["before / ago", "قَبْلَ"], ["with", "مَعَ"],
        ["in front of", "أَمَامَ"], ["after", "بَعْدَ"], ["between / amongst", "بَيْنَ"],
        ["under", "تَحْتَ"], ["around", "حَوْلَ"]
      ]
    },
    {
      caption: "حَرْف جَار: particle prepositions listed by the textbook (FSTU Nahw, p. 84).",
      headers: ["English", "Arabic"],
      rows: [
        ["for / belongs to / due to", "لِـ"], ["until / even", "حَتَّى"], ["regarding / from", "عَنْ"],
        ["like", "كَـ"], ["in", "فِي"], ["on", "عَلَى"], ["to / towards / until", "إِلَى"],
        ["from / because", "مِنْ"], ["with / because", "بِـ"]
      ]
    },
    {
      caption: "Phrase types included in this course and their internal relationships.",
      headers: ["Scope", "Phrase type", "Internal elements", "Phrase class"],
      rows: [
        ["Introduction", "Phrase", "Two words share one slot", "—"],
        ["Part 1", "Descriptive", "مَنْعُوْت – نَعْت", "تَابِع"],
        ["Part 2", "Demonstrative", "اِسْمُ الْإِشَارَة – مُشَار إِلَيْهِ", "تَابِع"],
        ["Part 3", "Conjunction", "مَعْطُوف عَلَيْهِ – حَرْفُ عَطْف – مَعْطُوف", "تَابِع"],
        ["Part 4", "Appositive", "مُبْدَل مِنْه – بَدَل", "تَابِع"],
        ["Part 5", "Possessive", "مُضَاف – مُضَاف إِلَيْهِ", "Non-تَابِع"],
        ["Part 8", "Prepositional", "ظَرْف or حَرْف جَار construction", "Non-تَابِع"]
      ]
    },
    {
      caption: "Possessive pronoun suffixes shown in the textbook (FSTU Nahw, p. 74).",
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
    { id: "u3-ex-descriptive", arabic: "يُصَلِّي الرَّجُلُ الصَّالِحُ وَقْتًا طَوِيلًا", english: "The pious man prays (salah) for a long time.", page: 66, breakdown: [
      { word: "يُصَلِّي", role: "فِعْل", meaning: "prays" }, { word: "الرَّجُلُ", role: "فَاعِل · مَنْعُوْت", meaning: "the man" }, { word: "الصَّالِحُ", role: "نَعْت", meaning: "pious" }, { word: "وَقْتًا", role: "مَفْعُول فِيهِ · مَنْعُوْت", meaning: "a time" }, { word: "طَوِيلًا", role: "نَعْت", meaning: "long" }
    ]},
    { id: "u3-ex-demonstrative", arabic: "صَامَتْ هَذِهِ الْبِنْتُ ذَلِكَ الْيَوْمَ", english: "This girl fasted on that day.", page: 68, breakdown: [
      { word: "صَامَتْ", role: "فِعْل", meaning: "fasted" }, { word: "هَذِهِ", role: "اِسْمُ الْإِشَارَة", meaning: "this" }, { word: "الْبِنْتُ", role: "مُشَار إِلَيْهِ · فَاعِل", meaning: "the girl" }, { word: "ذَلِكَ", role: "اِسْمُ الْإِشَارَة", meaning: "that" }, { word: "الْيَوْمَ", role: "مُشَار إِلَيْهِ · مَفْعُول فِيهِ", meaning: "the day" }
    ]},
    { id: "u3-ex-conjunction", arabic: "جَاءَ خَالِدٌ وَأَحْمَدُ", english: "Khalid and Ahmad came.", page: 70, breakdown: [
      { word: "جَاءَ", role: "فِعْل", meaning: "came" }, { word: "خَالِدٌ", role: "فَاعِل · مَعْطُوف عَلَيْهِ", meaning: "Khalid" }, { word: "وَ", role: "حَرْفُ عَطْف", meaning: "and" }, { word: "أَحْمَدُ", role: "مَعْطُوف · within فَاعِل", meaning: "Ahmad" }
    ]},
    { id: "u3-ex-appositive", arabic: "أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا", english: "Allah sent the Prophet Muhammad.", page: 71, breakdown: [
      { word: "أَرْسَلَ", role: "فِعْل", meaning: "sent" }, { word: "اللهُ", role: "فَاعِل", meaning: "Allah" }, { word: "النَّبِيَّ", role: "مَفْعُول بِهِ · مُبْدَل مِنْه", meaning: "the Prophet" }, { word: "مُحَمَّدًا", role: "بَدَل", meaning: "Muhammad" }
    ]},
    { id: "u3-ex-possessive", arabic: "صَامَ ابْنُ الرَّجُلِ يَوْمَ الْخَمِيسِ", english: "The man’s son fasted on Thursday.", page: 73, breakdown: [
      { word: "صَامَ", role: "فِعْل", meaning: "fasted" }, { word: "ابْنُ", role: "فَاعِل · مُضَاف", meaning: "son" }, { word: "الرَّجُلِ", role: "مُضَاف إِلَيْهِ", meaning: "the man" }, { word: "يَوْمَ", role: "مَفْعُول فِيهِ · مُضَاف", meaning: "day" }, { word: "الْخَمِيسِ", role: "مُضَاف إِلَيْهِ", meaning: "Thursday" }
    ]},
    { id: "u3-ex-zarf", arabic: "صَلَّى الرَّجُلُ قَبْلَ الْفَجْرِ", english: "The man performed salah before Fajr.", page: 86, breakdown: [
      { word: "صَلَّى", role: "فِعْل", meaning: "performed salah" }, { word: "الرَّجُلُ", role: "فَاعِل", meaning: "the man" }, { word: "قَبْلَ", role: "مَفْعُول فِيهِ · ظَرْف / مُضَاف", meaning: "before" }, { word: "الْفَجْرِ", role: "مُضَاف إِلَيْهِ", meaning: "Fajr" }
    ]},
    { id: "u3-ex-harf-jar", arabic: "صَلَّى الرَّجُلُ فِي اللَّيْلِ", english: "The man performed salah at night.", page: 86, breakdown: [
      { word: "صَلَّى", role: "فِعْل", meaning: "performed salah" }, { word: "الرَّجُلُ", role: "فَاعِل", meaning: "the man" }, { word: "فِي", role: "حَرْف جَار · مُتَعَلِّق بِمَعْنَى الْمَفْعُولِ فِيهِ", meaning: "in / at" }, { word: "اللَّيْلِ", role: "مَجْرُور", meaning: "the night" }
    ]}
  ],
  commonMistakes: [
    { id: "u3-mistake-tarkib", incorrect: "Counting both words in every phrase as separate main sentence slots.", correct: "Treat the complete phrase as one slot, then label the phrase’s internal words.", explanation: "A phrase is two words joined together to take the place of a slot. Its internal Tarkīb and its overall sentence function are distinct. (p. 64)" },
    { id: "u3-mistake-ding", incorrect: "A نَعْت agrees with its مَنْعُوْت only in إِعْرَاب.", correct: "The نَعْت agrees in all four DING characteristics.", explanation: "The book requires agreement in Definiteness, إِعْرَاب, Number, and Gender, with its stated treatment of non-human plurals. (pp. 65–66)" },
    { id: "u3-mistake-demonstrative", incorrect: "Treat هَذَا رَجُلٌ as one demonstrative phrase.", correct: "Treat هَذَا as its own slot when رَجُلٌ has no اَلْ and the meaning is not demonstrative.", explanation: "A مُشَار إِلَيْهِ in a demonstrative phrase must have اَلْ. Otherwise, when the meaning is not that of a demonstrative phrase, the اِسْمُ الْإِشَارَة is treated as its own slot. (p. 68)" },
    { id: "u3-mistake-possessive", incorrect: "الْبَيْتُ الرَّجُلِ for “the man’s house.”", correct: "بَيْتُ الرَّجُلِ.", explanation: "The مُضَاف drops اَلْ and تَنْوِين; the مُضَاف إِلَيْهِ is مَجْرُور. (p. 72)" },
    { id: "u3-mistake-preposition", incorrect: "فِي الْمَسْجِدُ.", correct: "فِي الْمَسْجِدِ.", explanation: "After a حَرْف جَار, the following word is مَجْرُور. (p. 86)" }
  ],
  terminologyCards,
  flashcards,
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
    { id: "u3-q11", prompt: "In an appositive phrase, what is the first noun called?", choices: ["مُبْدَل مِنْه", "بَدَل", "مُضَاف إِلَيْهِ"], answer: "مُبْدَل مِنْه", feedback: "It is the word regarding which more information is given (p. 71)." },
    { id: "u3-q12", prompt: "Which statement about an appositive phrase is in the book?", choices: ["It is usually punctuated with commas", "It must be inside parentheses", "It is always a subject"], answer: "It is usually punctuated with commas", feedback: "The appositive phrase can occupy any main slot (p. 71)." },
    { id: "u3-q13", prompt: "In بَيْتُ الرَّجُلِ, which word is مُضَاف إِلَيْهِ?", choices: ["بَيْتُ", "الرَّجُلِ", "Neither"], answer: "الرَّجُلِ", feedback: "The مُضَاف إِلَيْهِ is the possessor and is مَجْرُور (p. 72)." },
    { id: "u3-q14", prompt: "What does a مُضَاف drop?", choices: ["اَلْ and تَنْوِين", "Only its final vowel", "Its مُضَاف إِلَيْهِ"], answer: "اَلْ and تَنْوِين", feedback: "The book also says a dual or plural مُضَاف drops its ن (p. 72)." },
    { id: "u3-q15", prompt: "What is the textbook’s term for a prepositional phrase?", choices: ["شِبْهُ الْجُمْلَة", "جُمْلَة اِسْمِيَّة", "تَابِع"], answer: "شِبْهُ الْجُمْلَة", feedback: "Part 8 calls the prepositional phrase شِبْهُ الْجُمْلَة (p. 84)." },
    { id: "u3-q16", prompt: "What follows a حَرْف جَار?", choices: ["A مَجْرُور noun", "A مَرْفُوع verb", "A نَعْت only"], answer: "A مَجْرُور noun", feedback: "The preposition is مَبْنِي and the following word is مَجْرُور (p. 86)." },
    { id: "u3-q17", prompt: "What Tarkīb label is used for a جار–مجرور شِبْهُ الْجُمْلَة?", choices: ["مُتَعَلِّق", "مُبْدَل مِنْه", "مَعْطُوف عَلَيْهِ"], answer: "مُتَعَلِّق", feedback: "The function is added as بِمَعْنَى الْـ (p. 87)." },
    { id: "u3-q18", prompt: "Which course parts are included here?", choices: ["Introduction, Parts 1–5, and Part 8", "Parts 1–8", "Parts 1–5 only"], answer: "Introduction, Parts 1–5, and Part 8", feedback: "The selected scope omits Parts 6 and 7 and preserves the Part 8 number."}
  ].map(question => ({ ...question, answer: question.choices.indexOf(question.answer) }))
};
