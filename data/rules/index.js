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
          "title": "Verbal Sentences",
          "arabicTitle": "الْجُمْلَةُ الْفِعْلِيَّةُ",
          "description": "Sentences beginning with a verb.",
          "lessonIds": ["verbal-sentence-slots"]
        },
        {
          "id": "nominal-sentences",
          "title": "Nominal Sentences",
          "arabicTitle": "الْجُمْلَةُ الِاسْمِيَّةُ",
          "description": "Mubtadaʾ, khabar, and related nominal-sentence rules."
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
          "id": "phrases-fragments",
          "title": "Phrases and Fragments",
          "arabicTitle": "الْعِبَارَاتُ وَأَشْبَاهُ الْجُمَلِ"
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
      "title": "Nominal Sentence Mastery",
      "arabicTitle": "جُمْلَة اِسْمِيَّة",
      "summary": "The nominal sentence on its own, with a فِعْل نَاقِص, and with إِنَّ, including the pronoun supplement.",
      "difficulty": "beginner",
      "tags": ["nahw", "nominal-sentence", "pronouns", "tarkib"],
      "catalogLabel": "Sentence forms and pronouns",
      "counts": { "examples": 13, "flashcards": 72, "quiz": 30 },
      "modulePath": "./lessons/nominal-sentence-mastery.js"
    },
    {
      "id": "unit-3-phrases-mastery",
      "subject": "nahw",
      "categoryId": "phrases-fragments",
      "title": "Unit 3: Phrases Mastery",
      "arabicTitle": "الْعِبَارَاتُ",
      "summary": "The phrase definition, five included phrase types, possessive constructions, and Part 8 prepositional phrases, with textbook examples and Tarkīb.",
      "difficulty": "beginner",
      "tags": ["nahw", "phrases", "tarkib", "unit-3"],
      "catalogLabel": "Unit 3 · Parts 1–5 and 8",
      "counts": { "examples": 7, "flashcards": 85, "quiz": 18 },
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
      "title": "Verbal Sentence Slots",
      "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ",
      "summary": "The essential and non-essential slots of a جملة فعلية, organized by DING.",
      "difficulty": "beginner",
      "tags": [
        "nahw",
        "sentence-slots",
        "tarkib"
      ],
      "catalogLabel": "Slot matrix",
      "counts": {
        "examples": 11,
        "flashcards": 83,
        "quiz": 0
      },
      "modulePath": "./lessons/verbal-sentence-slots.js"
    }
  ]
};
