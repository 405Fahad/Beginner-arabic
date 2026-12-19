// Grammar lesson module: Non-rational plural agreement
const sourceRuleBasis = "Rule basis: FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 1, p. 141. This is a lesson explanation or independently composed practice, not a claim that the wording/example is quoted from the textbook.";
const demonstrativeRuleBasis = `${sourceRuleBasis} Demonstrative agreement cross-reference: Unit 3 Section 1 Part 2, p. 148.`;

const withRuleBasis = (item, reference = sourceRuleBasis) => ({ ...item, sourceReference: item.sourceReference || reference });

export default {
  "id": "non-rational-plural-agreement",
  "subject": "nahw",
  "title": "Non-rational plural agreement",
  "arabicTitle": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
  "summary": "The common feminine singular treatment of non-human plurals, including a source-noted plural adjective option.",
  "explanation": "In FSTU Arabic (2024), non-human plurals may be treated as singular and feminine for خَبَر, نَعْت, and فِعْل agreement. The source also notes that a نَعْت may sometimes occur in the plural. The plural noun itself remains plural. Human broken plurals are a separate case: see Phrases Part 1 for their source-stated singular feminine or singular masculine options.",
  "sourceReferences": ["FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 1, pp. 141–142. The non-human rule and the human broken-plural rule remain distinct."],
  "agreementTable": {
    "headers": [
      "Non-human plural",
      "Feminine singular agreement",
      "Example"
    ],
    "rows": [
      [
        "كُتُبٌ — books",
        "جَدِيدَةٌ — new",
        "الْكُتُبُ الْجَدِيدَةُ"
      ],
      [
        "الْبُيُوتُ — houses",
        "كَبِيرَةٌ — large",
        "الْبُيُوتُ كَبِيرَةٌ"
      ],
      [
        "الْجِبَالُ — mountains",
        "عَالِيَةٌ — high",
        "الْجِبَالُ عَالِيَةٌ"
      ],
      [
        "الْأَقْلَامُ — pens",
        "طَوِيلَةٌ — long",
        "الْأَقْلَامُ طَوِيلَةٌ"
      ]
    ]
  },
  "examples": [
    {
      "id": "non-rational-plural-agreement-ex-1",
      "arabic": "هَذِهِ الْكُتُبُ الْجَدِيدَةُ",
      "english": "These new books.",
      "breakdown": [
        {
          "word": "هَذِهِ",
          "role": "Demonstrative (feminine singular)",
          "meaning": "these"
        },
        {
          "word": "الْكُتُبُ",
          "role": "Non-human plural noun",
          "meaning": "the books"
        },
        {
          "word": "الْجَدِيدَةُ",
          "role": "Feminine singular adjective",
          "meaning": "new"
        }
      ]
    },
    {
      "id": "non-rational-plural-agreement-ex-2",
      "arabic": "الْبُيُوتُ كَبِيرَةٌ",
      "english": "The houses are large.",
      "breakdown": [
        {
          "word": "الْبُيُوتُ",
          "role": "Non-human plural subject",
          "meaning": "the houses"
        },
        {
          "word": "كَبِيرَةٌ",
          "role": "Feminine singular predicate",
          "meaning": "large"
        }
      ]
    },
    {
      "id": "non-rational-plural-agreement-ex-3",
      "arabic": "هَذِهِ الْمَفَاتِيحُ صَغِيرَةٌ",
      "english": "These keys are small.",
      "breakdown": [
        {
          "word": "هَذِهِ",
          "role": "Feminine singular demonstrative",
          "meaning": "these"
        },
        {
          "word": "الْمَفَاتِيحُ",
          "role": "Non-human plural noun",
          "meaning": "the keys"
        },
        {
          "word": "صَغِيرَةٌ",
          "role": "Feminine singular adjective",
          "meaning": "small"
        }
      ]
    },
    {
      "id": "non-rational-plural-agreement-ex-fstu-141-rivers",
      "arabic": "الْأَنْهَارُ كَبِيرَةٌ",
      "english": "The rivers are big.",
      "breakdown": [
        { "word": "الْأَنْهَارُ", "role": "مُبْتَدَأٌ", "meaning": "Non-human plural subject; مَرْفُوعٌ" },
        { "word": "كَبِيرَةٌ", "role": "خَبَرٌ", "meaning": "Feminine singular predicate; مَرْفُوعٌ" }
      ],
      "sourceReference": "FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 1, p. 141. Printed teaching example and translation."
    },
    {
      "id": "non-rational-plural-agreement-ex-fstu-141-days",
      "arabic": "جَاءَتْ أَيَّامٌ مُبَارَكَةٌ",
      "english": "Blessed days have come.",
      "breakdown": [
        { "word": "جَاءَتْ", "role": "فِعْلٌ مَاضٍ", "meaning": "Feminine singular verb before a non-human plural فَاعِلٌ" },
        { "word": "أَيَّامٌ", "role": "فَاعِلٌ مُؤَخَّرٌ", "meaning": "Non-human plural subject; مَرْفُوعٌ" },
        { "word": "مُبَارَكَةٌ", "role": "نَعْتٌ", "meaning": "Feminine singular adjective; مَرْفُوعٌ" }
      ],
      "sourceReference": "FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 1, p. 141. Printed teaching example and translation."
    }
  ].map(example => withRuleBasis(example)),
  "commonMistakes": [
    {
      "id": "non-rational-plural-agreement-mistake-1",
      "incorrect": "الْبُيُوتُ كَبِيرُونَ",
      "correct": "الْبُيُوتُ كَبِيرَةٌ",
      "explanation": "The non-human plural الْبُيُوتُ commonly takes a feminine singular adjective: كَبِيرَةٌ."
    },
    {
      "id": "non-rational-plural-agreement-mistake-2",
      "incorrect": "هَؤُلَاءِ كُتُبٌ جَدِيدَةٌ",
      "correct": "هَذِهِ كُتُبٌ جَدِيدَةٌ",
      "explanation": "The lesson’s common agreement pattern uses the feminine singular demonstrative هَذِهِ with a non-human plural."
    }
  ].map(mistake => withRuleBasis(mistake)),
  "terminologyCards": [
    {
      "id": "term-rules-non-rational-plural",
      "category": "Non-rational plural agreement",
      "categoryArabic": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
      "english": "Non-rational plural",
      "subtext": "Nahw Term",
      "arabic": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
      "extra": "A plural noun referring to non-human things; this lesson describes its common feminine singular agreement pattern.",
      "exampleArabic": "هَذِهِ الْكُتُبُ الْجَدِيدَةُ",
      "tags": ["grammar-terms", "rules"],
      "difficulty": "beginner"
    }
  ].map(term => withRuleBasis(term)),
  "flashcards": [
    {
      "id": "non-rational-plural-agreement-fc-what-is",
      "question": "What is جمع غير العاقل?",
      "arabic": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
      "translit": "Jam'u Ghayr al-'Aaqil",
      "context": "Non-human plurals: plural nouns referring to things, objects or non-rational beings rather than humans. Examples: كُتُبٌ (books), سَيَّارَاتٌ (cars), جِبَالٌ (mountains).",
      "tag": "Grammar Rule"
    },
    {
      "id": "non-rational-plural-agreement-fc-how-does-generally-behave-in-agreement",
      "question": "How does جمع غير العاقل generally behave in agreement?",
      "arabic": "مُفْرَدٌ مُؤَنَّثٌ",
      "translit": "Mufrad Mu'annath",
      "context": "Non-human plurals commonly behave as feminine singular in grammatical agreement.",
      "tag": "Grammar Rule"
    },
    {
      "id": "non-rational-plural-agreement-fc-how-does-affect-adjective-agreement",
      "question": "How does جمع غير العاقل affect adjective agreement?",
      "arabic": "نَعْتٌ مُفْرَدٌ مُؤَنَّثٌ",
      "translit": "Na't Mufrad Mu'annath",
      "context": "Its adjective commonly takes feminine singular agreement. The source also notes that a نَعْت may sometimes occur in the plural: آيَاتٌ بَيِّنَةٌ / آيَاتٌ بَيِّنَاتٌ. See FSTU Arabic 2024, Unit 3 Section 1 Part 1, p. 141. Example: كُتُبٌ جَدِيدَةٌ — New books.",
      "tag": "Grammar Rule"
    },
    {
      "id": "non-rational-plural-agreement-fc-what-gender-and-number-is-commonly-used-",
      "question": "What gender and number is commonly used to describe جمع غير العاقل?",
      "arabic": "مُفْرَدٌ مُؤَنَّثٌ",
      "translit": "Mufrad Mu'annath",
      "context": "Feminine singular agreement. Example: بُيُوتٌ كَبِيرَةٌ — Large houses.",
      "tag": "Grammar Rule"
    },
    {
      "id": "non-rational-plural-agreement-fc-which-demonstrative-is-commonly-used-for",
      "question": "Which demonstrative is commonly used for جمع غير العاقل?",
      "arabic": "هَذِهِ",
      "translit": "Haadhihi",
      "context": "هَذِهِ is commonly used with non-human plurals because they are treated as feminine singular in agreement. Example: هَذِهِ كُتُبٌ — These are books.",
      "tag": "اسم الإشارة"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-these-are-new-cars",
      "question": "Translate: These are new cars.",
      "arabic": "هَذِهِ سَيَّارَاتٌ جَدِيدَةٌ",
      "translit": "Haadhihi Sayyaaraatun Jadeedah",
      "context": "هَذِهِ — feminine singular demonstrative. سَيَّارَاتٌ — cars. جَدِيدَةٌ — new, feminine singular.",
      "tag": "Translation"
    },
    {
      "id": "non-rational-plural-agreement-fc-why-is-used-with-instead-of",
      "question": "Why is هَذِهِ used with كُتُبٌ instead of هَؤُلَاءِ?",
      "arabic": "هَذِهِ كُتُبٌ",
      "translit": "Haadhihi Kutub",
      "context": "كُتُبٌ is a non-human plural, commonly treated as feminine singular in agreement. هَذِهِ is therefore used.",
      "tag": "اسم الإشارة"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-these-houses-are-large",
      "question": "Translate: These houses are large.",
      "arabic": "هَذِهِ الْبُيُوتُ كَبِيرَةٌ",
      "translit": "Haadhihi al-Buyootu Kabeerah",
      "context": "هَذِهِ — feminine singular demonstrative. الْبُيُوتُ — houses. كَبِيرَةٌ — large, feminine singular.",
      "tag": "Translation"
    },
    {
      "id": "non-rational-plural-agreement-fc-how-does-the-adjective-commonly-agree-wi",
      "question": "How does the adjective commonly agree with جمع غير العاقل?",
      "arabic": "الْجِبَالُ عَالِيَةٌ",
      "translit": "Al-Jibaalu 'Aaliyah",
      "context": "Non-human plurals commonly take feminine singular adjectives. الْجِبَالُ عَالِيَةٌ — The mountains are high.",
      "tag": "النعت"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-the-new-books",
      "question": "Translate: The new books.",
      "arabic": "الْكُتُبُ الْجَدِيدَةُ",
      "translit": "Al-Kutubu al-Jadeedah",
      "context": "الْكُتُبُ — books. الْجَدِيدَةُ — new, feminine singular adjective agreeing with the non-human plural.",
      "tag": "النعت"
    },
    {
      "id": "non-rational-plural-agreement-fc-identify-the-noun-and-adjective-agreemen",
      "question": "Identify the noun and adjective agreement: الْأَقْلَامُ طَوِيلَةٌ",
      "arabic": "الْأَقْلَامُ طَوِيلَةٌ",
      "translit": "Al-Aqlaamu Taweelah",
      "context": "الْأَقْلَامُ — non-human plural (pens). طَوِيلَةٌ — feminine singular adjective. The pens are long.",
      "tag": "النعت"
    },
    {
      "id": "non-rational-plural-agreement-fc-correct-the-adjective-agreement",
      "question": "Correct the adjective agreement: الْبُيُوتُ كَبِيرُونَ",
      "arabic": "الْبُيُوتُ كَبِيرَةٌ",
      "translit": "Al-Buyootu Kabeerah",
      "context": "Non-human plurals commonly take feminine singular adjectives. كَبِيرَةٌ is correct, not كَبِيرُونَ.",
      "tag": "Grammar Correction"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-the-doors-are-open",
      "question": "Translate: The doors are open.",
      "arabic": "الْأَبْوَابُ مَفْتُوحَةٌ",
      "translit": "Al-Abwaabu Maftoohah",
      "context": "الْأَبْوَابُ — doors. مَفْتُوحَةٌ — open, feminine singular. Non-human plural agreement.",
      "tag": "Translation"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-these-mountains-are-beautiful",
      "question": "Translate: These mountains are beautiful.",
      "arabic": "هَذِهِ الْجِبَالُ جَمِيلَةٌ",
      "translit": "Haadhihi al-Jibaalu Jameelah",
      "context": "هَذِهِ — feminine singular demonstrative. الْجِبَالُ — mountains. جَمِيلَةٌ — beautiful, feminine singular.",
      "tag": "Translation"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-the-trees-are-tall",
      "question": "Translate: The trees are tall.",
      "arabic": "الْأَشْجَارُ طَوِيلَةٌ",
      "translit": "Al-Ashjaaru Taweelah",
      "context": "الْأَشْجَارُ — trees. طَوِيلَةٌ — tall, feminine singular.",
      "tag": "Translation"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-these-rooms-are-clean",
      "question": "Translate: These rooms are clean.",
      "arabic": "هَذِهِ الْغُرَفُ نَظِيفَةٌ",
      "translit": "Haadhihi al-Ghurafu Nadhifah",
      "context": "هَذِهِ — feminine singular demonstrative. الْغُرَفُ — rooms. نَظِيفَةٌ — clean, feminine singular.",
      "tag": "Translation"
    },
    {
      "id": "non-rational-plural-agreement-fc-does-the-plural-pattern-change-the-agree",
      "question": "Does the plural pattern change the agreement rule for جمع غير العاقل?",
      "arabic": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
      "translit": "Jam'u Ghayr al-'Aaqil",
      "context": "No. Non-human plural agreement commonly follows feminine singular regardless of whether the plural is regular or broken.",
      "tag": "Grammar Rule"
    },
    {
      "id": "non-rational-plural-agreement-fc-why-is-feminine-singular-in",
      "question": "Why is جَدِيدَةٌ feminine singular in هَذِهِ كُتُبٌ جَدِيدَةٌ?",
      "arabic": "هَذِهِ كُتُبٌ جَدِيدَةٌ",
      "translit": "Haadhihi Kutubun Jadeedah",
      "context": "كُتُبٌ is a non-human plural. Its adjective commonly follows feminine singular agreement: جَدِيدَةٌ.",
      "tag": "Grammar Rule"
    },
    {
      "id": "non-rational-plural-agreement-fc-identify-the-agreement-in",
      "question": "Identify the agreement in: هَذِهِ الْمَفَاتِيحُ صَغِيرَةٌ",
      "arabic": "هَذِهِ الْمَفَاتِيحُ صَغِيرَةٌ",
      "translit": "Haadhihi al-Mafaateeh Saghirah",
      "context": "هَذِهِ — feminine singular demonstrative. الْمَفَاتِيحُ — keys, non-human plural. صَغِيرَةٌ — small, feminine singular. These keys are small.",
      "tag": "Grammar Application"
    },
    {
      "id": "non-rational-plural-agreement-fc-translate-the-windows-are-closed",
      "question": "Translate: The windows are closed.",
      "arabic": "النَّوَافِذُ مُغْلَقَةٌ",
      "translit": "An-Nawaafidhu Mughlaqah",
      "context": "النَّوَافِذُ — windows. مُغْلَقَةٌ — closed, feminine singular. Non-human plural agreement.",
      "tag": "Translation"
    }
  ].map(card => withRuleBasis(card, /demonstrative|هَذِهِ|هَؤُلَاءِ/iu.test(`${card.question} ${card.arabic} ${card.context}`)
    ? demonstrativeRuleBasis
    : sourceRuleBasis)),
  "quiz": [
    {
      "id": "non-rational-plural-agreement-q-choose-the-common-feminine-singular-demo",
      "prompt": "Choose the common feminine singular demonstrative used with a non-human plural.",
      "choices": [
        "هَذَا",
        "هَذِهِ",
        "هَؤُلَاءِ"
      ],
      "answer": 1,
      "feedback": "هَذِهِ is feminine singular and is commonly used with non-human plurals."
    },
    {
      "id": "non-rational-plural-agreement-q-complete-the-agreement-the-new-books",
      "prompt": "Complete the agreement: الْكُتُبُ ____ (the new books).",
      "choices": [
        "جَدِيدٌ",
        "جَدِيدَةٌ",
        "جَدِيدُونَ"
      ],
      "answer": 1,
      "feedback": "جَدِيدَةٌ is feminine singular, the common agreement form for a non-human plural."
    },
    {
      "id": "non-rational-plural-agreement-q-choose-the-common-adjective-agreement-th",
      "prompt": "Choose the common adjective agreement: الْجِبَالُ ____ (the mountains are high).",
      "choices": [
        "عَالٍ",
        "عَالِيَةٌ",
        "عَالُونَ"
      ],
      "answer": 1,
      "feedback": "عَالِيَةٌ is the feminine singular form."
    },
    {
      "id": "non-rational-plural-agreement-q-correct-the-agreement",
      "prompt": "Correct the agreement: الْبُيُوتُ كَبِيرُونَ",
      "choices": [
        "الْبُيُوتُ كَبِيرَةٌ",
        "الْبُيُوتُ كَبِيرَانِ",
        "الْبُيُوتُ كَبِيرُونَ"
      ],
      "answer": 0,
      "feedback": "Use كَبِيرَةٌ, the feminine singular form."
    }
  ].map(question => withRuleBasis(question, /demonstrative|هَذِهِ|هَؤُلَاءِ/iu.test(`${question.prompt} ${question.feedback}`)
    ? demonstrativeRuleBasis
    : sourceRuleBasis)),
  "difficulty": "beginner",
  "tags": [
    "nahw",
    "agreement"
  ]
};
