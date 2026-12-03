// Rules catalog index. Add new lesson metadata entries here and place lesson files in ./lessons/.
export default {
  "subjects": [
    {
      "id": "nahw",
      "english": "Syntax",
      "arabic": "النَّحْوُ"
    },
    {
      "id": "sarf",
      "english": "Morphology",
      "arabic": "الصَّرْفُ"
    }
  ],
  "taxonomy": [
    {
      "id": "nahw-sentence-types",
      "subject": "nahw",
      "title": "Sentence Types",
      "arabicTitle": "أَنْوَاعُ الْجُمَلِ",
      "description": "Study the two main sentence forms as separate lesson groups.",
      "children": [
        {
          "id": "verbal-sentences",
          "title": "Jumla Fi‘liyya",
          "arabicTitle": "الْجُمْلَةُ الْفِعْلِيَّةُ",
          "description": "The textbook’s Introduction, Parts 1–9, and Pronouns supplement, shown in book order.",
          "lessonIds": ["verbal-sentence-slots"],
          "curriculumLessonId": "verbal-sentence-slots",
          "curriculumNodes": [
            { "id": "introduction", "title": "Introduction", "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ", "summary": "Essential and non-essential slots, plus the PROSPECT mnemonic.", "cardCount": 5, "quizCount": 2 },
            { "id": "part-1", "title": "Part 1 — Subject", "arabicTitle": "الْفَاعِلُ", "summary": "فِعْل and فَاعِل, feminine agreement, word order, and translation.", "cardCount": 14, "quizCount": 3 },
            { "id": "part-2", "title": "Part 2 — Objects (Direct and Indirect)", "arabicTitle": "الْمَفْعُولُ بِهِ", "summary": "One or two objects, their مَنْصُوب status, order, and Tarkīb.", "cardCount": 11, "quizCount": 3 },
            { "id": "part-3", "title": "Part 3 — Deputy Subject", "arabicTitle": "نَائِبُ الْفَاعِلِ", "summary": "Passive forms and how a مَفْعُولٌ بِهِ becomes نَائِبُ الْفَاعِلِ.", "cardCount": 9, "quizCount": 3 },
            { "id": "part-4", "title": "Part 4 — Adverbs of Place and Time", "arabicTitle": "الْمَفْعُولُ فِيهِ", "summary": "Time and place information, sentence position, and translation.", "cardCount": 5, "quizCount": 2 },
            { "id": "part-5", "title": "Part 5 — Adverbs of Degree and Frequency", "arabicTitle": "الْمَفْعُولُ الْمُطْلَقُ", "summary": "Degree and frequency forms, including مَصْدَر patterns.", "cardCount": 14, "quizCount": 3 },
            { "id": "part-6", "title": "Part 6 — Adverbs of Reason", "arabicTitle": "الْمَفْعُولُ لَهُ", "summary": "Reason, its مَصْدَر form, and translation.", "cardCount": 5, "quizCount": 2 },
            { "id": "part-7", "title": "Part 7 — State", "arabicTitle": "الْحَالُ", "summary": "ذُو الْحَال and الْحَال, agreement, and Tarkīb.", "cardCount": 6, "quizCount": 2 },
            { "id": "part-8", "title": "Part 8 — Clarification", "arabicTitle": "التَّمْيِيزُ", "summary": "How تَمْيِيز resolves ambiguity and is used in sentences.", "cardCount": 6, "quizCount": 2 },
            { "id": "part-9", "title": "Part 9 — Exclusion", "arabicTitle": "الِاسْتِثْنَاءُ", "summary": "مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, and مُسْتَثْنًى.", "cardCount": 8, "quizCount": 2 },
            { "id": "supplement-pronouns", "title": "Supplement — Pronouns", "arabicTitle": "الضَّمَائِرُ", "summary": "Pronouns as subjects and objects, attached and separate forms, and translation notes.", "cardCount": 7, "quizCount": 3 }
          ]
        },
        {
          "id": "nominal-sentences",
          "title": "Jumla Ismiyyah",
          "arabicTitle": "الْجُمْلَةُ الِاسْمِيَّةُ",
          "description": "The textbook’s Part 1, Part 2, and Pronouns supplement, organized in book order.",
          "lessonIds": ["nominal-sentence-mastery"],
          "curriculumLessonId": "nominal-sentence-mastery",
          "curriculumNodes": [
            { "id": "part-1", "title": "Part 1 — Subject and Information", "arabicTitle": "الْمُبْتَدَأُ وَالْخَبَرُ", "summary": "The nominal sentence on its own: مُبْتَدَأ, خَبَر, ING agreement, translation, and a second خَبَر.", "cardCount": 21, "quizCount": 6 },
            { "id": "part-2", "title": "Part 2 — Prefixes", "arabicTitle": "النَّوَاسِخُ", "summary": "فِعْلٌ نَاقِصٌ (كَانَ and لَيْسَ) and حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ (إِنَّ), including their rules and Tarkīb.", "cardCount": 25, "quizCount": 18 },
            { "id": "supplement-pronouns", "title": "Supplement — Pronouns", "arabicTitle": "الضَّمَائِرُ", "summary": "Pronoun forms with مُبْتَدَأ, كَانَ / لَيْسَ, and إِنَّ, including ضَمِيرٌ بَارِزٌ and ضَمِيرٌ مُسْتَتِرٌ.", "cardCount": 26, "quizCount": 6 }
          ]
        }
      ]
    },
    {
      "id": "nahw-sentence-construction",
      "subject": "nahw",
      "title": "Sentence Construction",
      "arabicTitle": "بِنْيَةُ الْجُمْلَةِ",
      "children": [
        {
          "id": "phrases",
          "title": "Phrases",
          "arabicTitle": "الْعِبَارَاتُ",
          "description": "The phrase introduction and Parts 1–5, organized by the textbook’s part numbering.",
          "lessonIds": ["unit-3-phrases-mastery"],
          "curriculumLessonId": "unit-3-phrases-mastery",
          "curriculumNodes": [
            {
              "id": "introduction",
              "title": "Introduction: Phrases",
              "arabicTitle": "الْعِبَارَاتُ",
              "cardCategory": "Introduction and phrase classification",
              "summary": "Phrase definition, types, and sentence slots.",
              "cardCount": 8,
              "quizCount": 2
            },
            {
              "id": "part-1",
              "title": "Part 1 — Descriptive Phrases",
              "arabicTitle": "الْمَنْعُوتُ وَالنَّعْتُ",
              "cardCategory": "Part 1: Descriptive Phrases",
              "summary": "مَنْعُوْت and نَعْت, agreement, translation, and Tarkīb.",
              "cardCount": 12,
              "quizCount": 3
            },
            {
              "id": "part-2",
              "title": "Part 2 — Demonstrative Phrases",
              "arabicTitle": "اِسْمُ الْإِشَارَةِ",
              "cardCategory": "Part 2: Demonstrative Phrases",
              "summary": "اِسْمُ الْإِشَارَة, مُشَار إِلَيْهِ, forms, and rules.",
              "cardCount": 12,
              "quizCount": 3
            },
            {
              "id": "part-3",
              "title": "Part 3 — Conjunction Phrases",
              "arabicTitle": "حُرُوفُ الْعَطْفِ",
              "cardCategory": "Part 3: Conjunction Phrases",
              "summary": "Phrase elements, conjunction particles, and Tarkīb.",
              "cardCount": 12,
              "quizCount": 2
            },
            {
              "id": "part-4",
              "title": "Part 4 — Appositive Phrases",
              "arabicTitle": "الْبَدَلُ",
              "cardCategory": "Part 4: Appositive Phrases",
              "summary": "مُبْدَل مِنْه and بَدَل, agreement, and Tarkīb.",
              "cardCount": 10,
              "quizCount": 2
            },
            {
              "id": "part-5",
              "title": "Part 5 — Possessive Phrases",
              "arabicTitle": "الْمُضَافُ وَالْمُضَافُ إِلَيْهِ",
              "cardCategory": "Part 5: Possessive Phrases",
              "summary": "مُضَاف and مُضَاف إِلَيْهِ, rules, translation, and pronouns.",
              "cardCount": 11,
              "quizCount": 2
            }
          ]
        },
        {
          "id": "nested-sentences",
          "title": "Nested Sentences",
          "arabicTitle": "الْجُمَلُ الْمُتَدَاخِلَةُ"
        }
      ]
    },
    {
      "id": "nahw-agreement",
      "subject": "nahw",
      "title": "Agreement",
      "arabicTitle": "الْمُطَابَقَةُ",
      "children": [
        {
          "id": "plural-agreement",
          "title": "Non-rational Plural Agreement",
          "arabicTitle": "جَمْعُ غَيْرِ الْعَاقِلِ",
          "lessonIds": ["non-rational-plural-agreement"]
        }
      ]
    },
    {
      "id": "nahw-particles",
      "subject": "nahw",
      "title": "Particles and Governance",
      "arabicTitle": "الْحُرُوفُ وَالْعَوَامِلُ",
      "children": [
        {
          "id": "particle-effects",
          "title": "Particles and Grammatical Effects",
          "arabicTitle": "الْحُرُوفُ وَآثَارُهَا الْإِعْرَابِيَّةُ"
        }
      ]
    },
    {
      "id": "sarf-patterns",
      "subject": "sarf",
      "title": "Verb Forms and Patterns",
      "arabicTitle": "أَبْوَابُ الْفِعْلِ وَأَوْزَانُهُ",
      "children": [
        {
          "id": "basic-augmented-verbs",
          "title": "Basic and Augmented Verbs",
          "arabicTitle": "الْفِعْلُ الْمُجَرَّدُ وَالْمَزِيدُ"
        },
        {
          "id": "verb-chapters",
          "title": "Verb Chapters",
          "arabicTitle": "أَبْوَابُ الْفِعْلِ"
        }
      ]
    },
    {
      "id": "sarf-derived-nouns",
      "subject": "sarf",
      "title": "Derived Nouns",
      "arabicTitle": "الْمُشْتَقَّاتُ",
      "children": [
        {
          "id": "active-participles",
          "title": "Active Participle",
          "arabicTitle": "اسْمُ الْفَاعِلِ"
        },
        {
          "id": "passive-participles",
          "title": "Passive Participle",
          "arabicTitle": "اسْمُ الْمَفْعُولِ"
        }
      ]
    }
  ],
  "lessons": [
    {
      "id": "nominal-sentence-mastery",
      "subject": "nahw",
      "categoryId": "nominal-sentences",
      "title": "Jumla Ismiyyah",
      "arabicTitle": "جُمْلَة اِسْمِيَّة",
      "summary": "The textbook’s Part 1, Part 2, and Pronouns supplement, with focused rules, examples, flashcards, and quizzes.",
      "difficulty": "beginner",
      "tags": ["nahw", "nominal-sentence", "pronouns", "tarkib"],
      "catalogLabel": "Part 1 · Part 2 · Pronouns supplement",
      "counts": { "examples": 13, "flashcards": 72, "quiz": 30 },
      "modulePath": "./lessons/nominal-sentence-mastery.js"
    },
    {
      "id": "unit-3-phrases-mastery",
      "subject": "nahw",
      "categoryId": "phrases",
      "title": "Phrases",
      "arabicTitle": "الْعِبَارَاتُ",
      "summary": "The phrase introduction and Parts 1–5, with textbook rules, examples, flashcards, and Tarkīb.",
      "difficulty": "beginner",
      "tags": ["nahw", "phrases", "tarkib"],
      "catalogLabel": "Introduction · Parts 1–5",
      "counts": { "examples": 6, "flashcards": 65, "quiz": 15 },
      "modulePath": "./lessons/unit-3-phrases-mastery.js"
    },
    {
      "id": "non-rational-plural-agreement",
      "subject": "nahw",
      "categoryId": "plural-agreement",
      "title": "Non-rational plural agreement",
      "arabicTitle": "جَمْعُ غَيْرِ الْعَاقِلِ",
      "summary": "How non-human plural nouns commonly take feminine singular agreement.",
      "difficulty": "beginner",
      "tags": [
        "nahw",
        "agreement"
      ],
      "counts": {
        "examples": 3,
        "flashcards": 20,
        "quiz": 4
      },
      "modulePath": "./lessons/non-rational-plural-agreement.js"
    },
    {
      "id": "verbal-sentence-slots",
      "subject": "nahw",
      "categoryId": "verbal-sentences",
      "title": "Jumla Fi‘liyya",
      "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ",
      "summary": "The textbook’s Introduction, Parts 1–9, and Pronouns supplement, with focused rules, examples, cards, and practice.",
      "difficulty": "beginner",
      "tags": [
        "nahw",
        "sentence-slots",
        "tarkib"
      ],
      "catalogLabel": "Introduction · Parts 1–9 · Pronouns supplement",
      "counts": {
        "examples": 13,
        "flashcards": 90,
        "quiz": 27
      },
      "modulePath": "./lessons/verbal-sentence-slots.js"
    }
  ]
};
