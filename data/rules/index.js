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
      "id": "nahw-word-foundations",
      "subject": "nahw",
      "title": "Word Foundations",
      "arabicTitle": "الْكَلِمَةُ",
      "description": "Start with the textbook's word classes, then study noun, verb, particle, and derived-form foundations.",
      "children": [
        {
          "id": "word-foundations",
          "title": "Words",
          "arabicTitle": "الْكَلِمَةُ",
          "description": "FSTU Arabic, Unit 1: the Introduction, Parts 1–3, and derived-forms supplement.",
          "lessonIds": ["word-foundations"],
          "curriculumLessonId": "word-foundations",
          "curriculumNodes": [
            { "id": "introduction", "title": "Introduction — Words", "arabicTitle": "الْكَلِمَةُ", "summary": "The three word classes: اِسْمٌ, فِعْلٌ, and حَرْفٌ.", "cardCount": 7, "quizCount": 3, "exampleCount": 1 },
            { "id": "part-1", "title": "Part 1 — Nouns", "arabicTitle": "الْأَسْمَاءُ", "summary": "DING, the full noun-ending chart, and the source's listed غَيْرُ مُنْصَرِف classes and exceptions.", "cardCount": 31, "quizCount": 24, "exampleCount": 6 },
            { "id": "part-2", "title": "Part 2 — Verbs", "arabicTitle": "الْأَفْعَالُ", "summary": "VoTING, tense, iʿrāb, polarity, gender, voice, and the source's weak-letter changes.", "cardCount": 28, "quizCount": 20, "exampleCount": 13 },
            { "id": "part-3", "title": "Part 3 — Particles", "arabicTitle": "الْحُرُوفُ", "summary": "Fixed endings and the distinction between governing and non-governing particles.", "cardCount": 5, "quizCount": 2, "exampleCount": 4 },
            { "id": "supplement-derived-nouns", "title": "Supplement — Derived Forms and Related Nouns", "arabicTitle": "الْمُشْتَقَّاتُ", "summary": "Source formation patterns, adjective and noun uses, and اِسْمُ التَّفْضِيلِ.", "cardCount": 21, "quizCount": 13, "exampleCount": 12 }
          ]
        }
      ]
    },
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
          "description": "The textbook’s Introduction, its grouped Part 1 sentence-slot topics, Part 2 — Additional Rules, and the linked Pronouns supplement.",
          "lessonIds": ["verbal-sentence-slots"],
          "curriculumLessonId": "verbal-sentence-slots",
          "curriculumNodes": [
            { "id": "introduction", "title": "Introduction", "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ", "summary": "Essential and non-essential slots, plus the PROSPECT mnemonic.", "cardCount": 5, "quizCount": 2 },
            {
              "id": "source-part-1", "title": "Part 1 — جُمْلَة فِعْلِيَّة", "arabicTitle": "جُمْلَةٌ فِعْلِيَّةٌ",
              "summary": "The nine sentence-slot topics inside the source’s single Part 1.", "cardCount": 127, "quizCount": 58,
              "children": [
                { "id": "part-1", "title": "Subject", "arabicTitle": "الْفَاعِلُ", "summary": "فِعْل and فَاعِل, feminine agreement, word order, dynamic and stative verbs, and translation.", "cardCount": 19, "quizCount": 6 },
                { "id": "part-2", "title": "Objects", "arabicTitle": "الْمَفْعُولُ بِهِ", "summary": "One or two objects, negative-sentence translation, adjective agreement, and English word order.", "cardCount": 18, "quizCount": 9 },
                { "id": "part-3", "title": "Deputy Subject", "arabicTitle": "نَائِبُ الْفَاعِلِ", "summary": "Passive forms, Tarkīb labels, and two-object passive sentences.", "cardCount": 12, "quizCount": 5 },
                { "id": "part-4", "title": "Time and Place", "arabicTitle": "الْمَفْعُولُ فِيهِ", "summary": "Time and place information, translation choices, and time-adverb distinctions.", "cardCount": 10, "quizCount": 7 },
                { "id": "part-5", "title": "Degree and Frequency", "arabicTitle": "الْمَفْعُولُ الْمُطْلَقُ", "summary": "Degree and frequency forms, including counted مَصْدَر patterns.", "cardCount": 22, "quizCount": 9 },
                { "id": "part-6", "title": "Reason", "arabicTitle": "الْمَفْعُولُ لَهُ", "summary": "Reason, its مَصْدَر form, and translation.", "cardCount": 9, "quizCount": 5 },
                { "id": "part-7", "title": "State", "arabicTitle": "الْحَالُ", "summary": "ذُو الْحَال and الْحَال, agreement, translation, and مَعًا.", "cardCount": 12, "quizCount": 6 },
                { "id": "part-8", "title": "Clarification", "arabicTitle": "التَّمْيِيزُ", "summary": "How تَمْيِيز resolves ambiguity, including nominal and اِسْمُ التَّفْضِيلِ uses.", "cardCount": 12, "quizCount": 6 },
                { "id": "part-9", "title": "Exclusion", "arabicTitle": "الِاسْتِثْنَاءُ", "summary": "مُسْتَثْنًى مِنْهُ, حَرْفُ الِاسْتِثْنَاءِ, the excluded word, and nominal examples.", "cardCount": 13, "quizCount": 5 }
              ]
            },
            { "id": "additional-rules", "title": "Part 2 — Additional Rules", "arabicTitle": "قَوَاعِدُ إِضَافِيَّةٌ", "summary": "Near and distant future markers; context-sensitive قَدْ; verb emphasis; focused word order; past and future negation; and restriction/exclusion with إِلَّا, إِنْ, and إِنَّمَا.", "cardCount": 28, "quizCount": 17, "exampleCount": 53 },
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
            { "id": "part-1", "title": "Part 1 — Nominal Sentences", "arabicTitle": "الْجُمْلَةُ الِاسْمِيَّةُ", "summary": "مُبْتَدَأ, خَبَر, the six-form agreement grid, translation, and Tarkīb.", "cardCount": 24, "quizCount": 8 },
            { "id": "part-2", "title": "Part 2 — Additional Rules", "arabicTitle": "قَوَاعِدُ إِضَافِيَّةٌ", "summary": "كَانَ / لَيْسَ, negation, feminine joining, إِنَّ, emphasis-lām spelling, and predicate forms.", "cardCount": 37, "quizCount": 28 },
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
          "description": "Unit 3 Section 1 Introduction and Parts 1–6, its supplements, and the separately numbered Section 2 Prepositional Phrases.",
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
              "quizCount": 3
            },
            {
              "id": "part-1",
              "title": "Part 1 — Descriptive Phrases",
              "arabicTitle": "الْمَنْعُوتُ وَالنَّعْتُ",
              "cardCategory": "Part 1: Descriptive Phrases",
              "summary": "مَنْعُوت and نَعْت, plural agreement options, omitted nouns, and contextual uses.",
              "cardCount": 21,
              "quizCount": 9
            },
            {
              "id": "part-2",
              "title": "Part 2 — Demonstrative Phrases",
              "arabicTitle": "اِسْمُ الْإِشَارَةِ",
              "cardCategory": "Part 2: Demonstrative Phrases",
              "summary": "Forms, declension, word order, DING, and the خَبَر distinction.",
              "cardCount": 18,
              "quizCount": 7
            },
            {
              "id": "part-3",
              "title": "Part 3 — Conjunction Phrases",
              "arabicTitle": "حُرُوفُ الْعَطْفِ",
              "cardCategory": "Part 3: Conjunction Phrases",
              "summary": "Coordination, polarity, tarkīb distinctions, and sentence connections.",
              "cardCount": 24,
              "quizCount": 13
            },
            {
              "id": "part-4",
              "title": "Part 4 — Appositive Phrases",
              "arabicTitle": "الْبَدَلُ",
              "cardCategory": "Part 4: Appositive Phrases",
              "summary": "مُبْدَل مِنْه and بَدَل, agreement, and the phrase-type recap.",
              "cardCount": 11,
              "quizCount": 4
            },
            {
              "id": "part-5",
              "title": "Part 5 — Possessive Phrases",
              "arabicTitle": "الْمُضَافُ وَالْمُضَافُ إِلَيْهِ",
              "cardCategory": "Part 5: Possessive Phrases",
              "summary": "Core and nested idāfa, special noun forms, and related uses.",
              "cardCount": 34,
              "quizCount": 19
            },
            {
              "id": "part-6",
              "title": "Part 6 — Number Phrases",
              "arabicTitle": "الْعَدَدُ وَالْمَعْدُودُ",
              "summary": "Cardinal and ordinal numbers, counted-noun patterns, agreement, and number phrases in sentence slots.",
              "cardCount": 40,
              "quizCount": 11,
              "children": [
                { "id": "part-6-1-2", "title": "Numbers 1–2", "arabicTitle": "الْعَدَدَانِ ١ وَ٢", "summary": "Agreement and the optional use of one and two.", "cardCount": 5, "quizCount": 1 },
                { "id": "part-6-3-10", "title": "Numbers 3–10", "arabicTitle": "الْأَعْدَادُ ٣–١٠", "summary": "Chiastic gender agreement and the genitive plural counted noun.", "cardCount": 8, "quizCount": 2 },
                { "id": "part-6-11-19", "title": "Numbers 11–19", "arabicTitle": "الْأَعْدَادُ ١١–١٩", "summary": "Singular accusative تَمْيِيز and the distinct agreement of the unit and ten components.", "cardCount": 6, "quizCount": 2 },
                { "id": "part-6-tens", "title": "Tens: 20–90", "arabicTitle": "الْعُقُودُ ٢٠–٩٠", "summary": "Sound masculine plural declension and a singular accusative counted noun.", "cardCount": 5, "quizCount": 2 },
                { "id": "part-6-compounds", "title": "Compound Numbers and Hundreds", "arabicTitle": "الْأَعْدَادُ الْمُرَكَّبَةُ وَالْمِئَاتُ", "summary": "Units with tens, 100 and 1,000, approximation, and the source's بِضْع notes.", "cardCount": 8, "quizCount": 2 },
                { "id": "part-6-ordinals", "title": "Ordinal Numbers", "arabicTitle": "الْأَعْدَادُ التَّرْتِيبِيَّةُ", "summary": "Ordinal forms 1–99, agreement, definiteness, and larger-number forms.", "cardCount": 8, "quizCount": 2 }
              ]
            },
            {
              "id": "supplement-nested-phrases",
              "title": "Supplement — Nested Phrases",
              "arabicTitle": "الْعِبَارَاتُ الْمُتَدَاخِلَةُ",
              "summary": "Combining iḍāfa with descriptive, demonstrative, conjunctive, and appositive phrases.",
              "cardCount": 9,
              "quizCount": 2
            },
            {
              "id": "supplement-irab",
              "title": "Supplement — Completion of the إِعْرَاب Chart",
              "arabicTitle": "إِكْمَالُ جَدْوَلِ الْإِعْرَابِ",
              "summary": "The source's final noun-ending categories: اسم منقوص and اسم مقصور.",
              "cardCount": 3,
              "quizCount": 2
            },
            {
              "id": "section-2",
              "title": "Section 2 — Prepositional Phrases",
              "arabicTitle": "شِبْهُ الْجُمْلَةِ",
              "summary": "The phrase introduction, sentence and phrase roles, and حَرْف صِلَة supplement.",
              "cardCount": 70,
              "quizCount": 24,
              "children": [
                { "id": "s2-introduction", "title": "Introduction: Prepositional Phrases", "arabicTitle": "شِبْهُ الْجُمْلَةِ", "summary": "Twelve ظَرْف nouns, nine حُرُوفُ جَرّ, phrase construction, spelling notes, and demonstratives used as ظَرْف.", "cardCount": 14, "quizCount": 4 },
                { "id": "s2-part-1", "title": "Part 1 — شبه الجملة in a Sentence", "arabicTitle": "شِبْهُ الْجُمْلَةِ فِي الْجُمْلَةِ", "summary": "Nominal positions, prepositional verbs, and all nine enumerated verbal sentence slots with source-specific restrictions and translations.", "cardCount": 39, "quizCount": 14 },
                { "id": "s2-part-2", "title": "Part 2 — شبه الجملة as a Phrase", "arabicTitle": "شِبْهُ الْجُمْلَةِ فِي الْعِبَارَةِ", "summary": "شبه الجملة as نَعْت, مُضَاف إِلَيْهِ, بَدَل, or مَعْطُوف عَلَيْهِ.", "cardCount": 9, "quizCount": 3 },
                { "id": "s2-supplement", "title": "Supplement — حَرْف صِلَة and إِعْرَاب", "arabicTitle": "حَرْفُ الصِّلَةِ وَالْإِعْرَابُ", "summary": "Emphatic ب and مِن, apparent and inferred case, and the source's section summaries and key terms.", "cardCount": 8, "quizCount": 3 }
              ]
            }
          ]
        },
        {
          "id": "nested-sentences",
          "title": "Nested Sentences",
          "arabicTitle": "الْجُمَلُ الْمُتَدَاخِلَةُ",
          "description": "Unit 5 clauses, relative constructions, and source-ordered sentence roles.",
          "lessonIds": ["nested-clauses"],
          "curriculumLessonId": "nested-clauses",
          "curriculumNodes": [
            { "id": "introduction", "title": "Introduction — Nested Clauses", "arabicTitle": "الْجُمْلَةُ الصُّغْرَى وَالْجُمْلَةُ الْكُبْرَى", "summary": "Clause embedding and the عَائِد." },
            { "id": "s1-part-1", "title": "Section 1 · Part 1 — Clause as خَبَر", "arabicTitle": "الْخَبَرُ جُمْلَةٌ", "summary": "Nominal and verbal clauses as predicate." },
            { "id": "s1-part-2", "title": "Section 1 · Part 2 — Clause as مَفْعُول بِهِ", "arabicTitle": "الْمَفْعُولُ بِهِ جُمْلَةٌ", "summary": "Quoted and explanatory clauses as object." },
            { "id": "s1-part-3", "title": "Section 1 · Part 3 — Clause as حَال", "arabicTitle": "الْحَالُ جُمْلَةٌ", "summary": "A clause describing the state accompanying the action." },
            { "id": "s1-part-4", "title": "Section 1 · Part 4 — Clause as مَعْطُوف", "arabicTitle": "الْمَعْطُوفُ جُمْلَةٌ", "summary": "A coordinated clause versus independent sentences." },
            { "id": "s1-part-5", "title": "Section 1 · Part 5 — Clause as بَدَل", "arabicTitle": "الْبَدَلُ جُمْلَةٌ", "summary": "A clause clarifying the preceding clause." },
            { "id": "s1-part-6", "title": "Section 1 · Part 6 — Clause as مُضَاف إِلَيْهِ", "arabicTitle": "الْمُضَافُ إِلَيْهِ جُمْلَةٌ", "summary": "Temporal expressions and attached clauses." },
            { "id": "s1-part-7", "title": "Section 1 · Part 7 — Clause as نَعْت", "arabicTitle": "النَّعْتُ جُمْلَةٌ", "summary": "A descriptive clause with an عَائِد." },
            { "id": "s2-introduction", "title": "Section 2 · Introduction — Relative Nouns", "arabicTitle": "الِاسْمُ الْمَوْصُولُ وَالصِّلَةُ", "summary": "Relative forms and their صِلَة." },
            { "id": "s2-part-1", "title": "Section 2 · Part 1 — Relative Noun in a Sentence", "arabicTitle": "الِاسْمُ الْمَوْصُولُ فِي الْجُمْلَةِ", "summary": "Relative construction in a sentence." },
            { "id": "s2-part-2", "title": "Section 2 · Part 2 — Relative Noun in a Phrase", "arabicTitle": "الِاسْمُ الْمَوْصُولُ فِي الْعِبَارَةِ", "summary": "Relative construction in a phrase." },
            { "id": "s2-supplement", "title": "Section 2 · Supplement — النَّكِرَة الْمَوْصُوفَة", "arabicTitle": "النَّكِرَةُ الْمَوْصُوفَةُ", "summary": "The descriptive indefinite with مَنْ and مَا." },
            { "id": "s3-introduction", "title": "Section 3 · Introduction — Relative Particles", "arabicTitle": "الْحُرُوفُ الْمَصْدَرِيَّةُ وَالصِّلَةُ", "summary": "Relative particles and their clauses." },
            { "id": "s3-part-1", "title": "Section 3 · Part 1 — Clause as مُبْتَدَأ", "arabicTitle": "الْمُبْتَدَأُ جُمْلَةٌ", "summary": "A source-forming clause as subject." },
            { "id": "s3-part-2", "title": "Section 3 · Part 2 — Clause as خَبَر", "arabicTitle": "الْخَبَرُ جُمْلَةٌ مَصْدَرِيَّةٌ", "summary": "A source-forming clause as predicate." },
            { "id": "s3-part-3", "title": "Section 3 · Part 3 — Clause as فَاعِل", "arabicTitle": "الْفَاعِلُ جُمْلَةٌ", "summary": "A source-forming clause as agent/subject." },
            { "id": "s3-part-4", "title": "Section 3 · Part 4 — Clause as مَفْعُول بِهِ", "arabicTitle": "الْمَفْعُولُ بِهِ جُمْلَةٌ مَصْدَرِيَّةٌ", "summary": "A source-forming clause as object." },
            { "id": "s3-part-5", "title": "Section 3 · Part 5 — Clause as مَفْعُول فِيهِ", "arabicTitle": "الْمَفْعُولُ فِيهِ جُمْلَةٌ", "summary": "Time and adverbial clause roles." },
            { "id": "s3-part-6", "title": "Section 3 · Part 6 — Clause as مَفْعُول لَهُ", "arabicTitle": "الْمَفْعُولُ لَهُ جُمْلَةٌ", "summary": "Purpose clauses and their stated conditions." },
            { "id": "s3-part-7", "title": "Section 3 · Part 7 — Clause as مَفْعُول مُطْلَق", "arabicTitle": "الْمَفْعُولُ الْمُطْلَقُ جُمْلَةٌ", "summary": "Manner and comparison constructions." },
            { "id": "s3-part-8", "title": "Section 3 · Part 8 — Clause as مُسْتَثْنَى", "arabicTitle": "الْمُسْتَثْنَى جُمْلَةٌ", "summary": "Exception versus restriction with إِلَّا." },
            { "id": "s3-part-9", "title": "Section 3 · Part 9 — Clause as مُضَاف إِلَيْهِ", "arabicTitle": "الْمُضَافُ إِلَيْهِ جُمْلَةٌ مَصْدَرِيَّةٌ", "summary": "A clause as a temporal genitive complement." },
            { "id": "s3-supplement", "title": "Section 3 · Supplement — Verbal Phrases", "arabicTitle": "الْعِبَارَاتُ الْفِعْلِيَّةُ", "summary": "Five verbal phrase heads and their slot patterns." }
          ]
        },
        {
          "id": "joining-sentences",
          "title": "Joining Sentences Together",
          "arabicTitle": "وَصْلُ الْجُمَلِ",
          "description": "The source's six numbered parts on calls, oaths, conditionals, command and prohibition responses, reasons, and corrections.",
          "lessonIds": ["joining-sentences"],
          "curriculumLessonId": "joining-sentences",
          "curriculumNodes": [
            { "id": "part-1", "title": "Part 1 — Vocative Expressions", "arabicTitle": "النِّدَاءُ", "summary": "Vocative particles, أَيُّهَا / أَيَّتُهَا, اللَّهُمَّ, particle omission, and the مُنَادَى.", "cardCount": 8, "quizCount": 4 },
            { "id": "part-2", "title": "Part 2 — Oaths", "arabicTitle": "الْقَسَمُ", "summary": "قَسَمٌ, affirmative and negative oath answers across tenses, nominal جواب patterns, oath particles, and the emphatic لَا أُقْسِمُ construction.", "cardCount": 10, "quizCount": 7 },
            { "id": "part-3", "title": "Part 3 — Conditional Sentences", "arabicTitle": "جُمَلُ الشَّرْطِ", "summary": "Governing and non-governing markers, real and unreal patterns, result-clause forms, clause order, لَوْ / لَوْلَا nominal patterns, and extended uses.", "cardCount": 26, "quizCount": 18 },
            { "id": "part-4", "title": "Part 4 — Sentences after الأمر and النهي", "arabicTitle": "جَوَابُ الْأَمْرِ وَالنَّهْيِ", "summary": "The different meanings and verb states in responses to commands and prohibitions.", "cardCount": 4, "quizCount": 2 },
            { "id": "part-5", "title": "Part 5 — جُمْلَةٌ تَعْلِيلِيَّةٌ", "arabicTitle": "جُمْلَةٌ تَعْلِيلِيَّةٌ", "summary": "Sentence patterns that state a reason, with or without a connector.", "cardCount": 4, "quizCount": 2 },
            { "id": "part-6", "title": "Part 6 — جُمْلَةٌ اِسْتِدْرَاكِيَّةٌ", "arabicTitle": "جُمْلَةٌ اِسْتِدْرَاكِيَّةٌ", "summary": "Corrective statements and the distinct functions of لَكِنَّ and لَكِنْ.", "cardCount": 4, "quizCount": 2 }
          ]
        }
      ]
    },
    {
      "id": "nahw-pronouns-emphasis",
      "subject": "nahw",
      "title": "Pronouns and Emphasis",
      "arabicTitle": "الضَّمَائِرُ وَالتَّوْكِيدُ",
      "description": "Study pronoun roles, questions, and emphasis in the source's Unit 4 sequence.",
      "children": [
        {
          "id": "personal-pronouns",
          "title": "Personal Pronouns",
          "arabicTitle": "الضَّمَائِرُ",
      "description": "The nominative, accusative, and genitive sections with the pronoun supplement and its source examples on pp. 340–347.",
          "lessonIds": ["personal-pronouns"],
          "curriculumLessonId": "personal-pronouns",
          "curriculumNodes": [
            { "id": "introduction", "title": "Introduction — Personal Pronouns", "arabicTitle": "الضَّمَائِرُ", "summary": "Person and grammatical-state classifications." },
            { "id": "part-1", "title": "Part 1 — مَرْفُوعٌ Pronouns", "arabicTitle": "الضَّمَائِرُ الْمَرْفُوعَةُ", "summary": "Pronouns as مُبْتَدَأ, فَاعِل, اِسْم كَان, and نَائِب الْفَاعِل." },
            { "id": "part-2", "title": "Part 2 — مَنْصُوبٌ Pronouns", "arabicTitle": "الضَّمَائِرُ الْمَنْصُوبَةُ", "summary": "Attached and detached object forms and اِسْم إِنَّ." },
            { "id": "part-3", "title": "Part 3 — مَجْرُورٌ Pronouns", "arabicTitle": "الضَّمَائِرُ الْمَجْرُورَةُ", "summary": "Pronouns as مُضَاف إِلَيْهِ or governed by a preposition." },
            { "id": "supplement", "title": "Supplement — Additional Pronoun Rules", "arabicTitle": "قَوَاعِدُ إِضَافِيَّةٌ فِي الضَّمَائِرِ", "summary": "Pronoun predicates, separation, reflexive and reciprocal constructions." }
          ]
        },
        {
          "id": "interrogatives-emphasis",
          "title": "Interrogatives and Emphasis",
          "arabicTitle": "الِاسْتِفْهَامُ وَالتَّوْكِيدُ",
          "description": "Question forms and roles, followed by the source's two emphasis types.",
          "lessonIds": ["interrogatives-emphasis"],
          "curriculumLessonId": "interrogatives-emphasis",
          "curriculumNodes": [
            { "id": "part-1", "title": "Part 1 — Interrogative Pronouns", "arabicTitle": "أَسْمَاءُ الِاسْتِفْهَامِ", "summary": "The eight source-listed interrogative noun entries, separate why forms, question/answer particles, focus, grammatical roles, and rhetorical questions.", "cardCount": 25, "quizCount": 17, "exampleCount": 18 },
            { "id": "part-2", "title": "Part 2 — Emphatic Phrases", "arabicTitle": "التَّوَابِعُ: التَّوْكِيدُ", "summary": "تَأْكِيد لَفْظِي and تَأْكِيد مَعْنَوِي with source-specific quantifier, pronoun, and verb conditions.", "cardCount": 35, "quizCount": 26, "exampleCount": 19 }
          ]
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
          "arabicTitle": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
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
      "id": "personal-pronouns",
      "subject": "nahw",
      "categoryId": "personal-pronouns",
      "title": "Personal Pronouns",
      "arabicTitle": "الضَّمَائِرُ",
      "summary": "Unit 4 Section 1: pronoun classes and nominative, accusative, genitive, and supplementary constructions.",
      "difficulty": "beginner",
      "tags": ["nahw", "pronouns", "unit-4"],
      "catalogLabel": "Introduction · Parts 1–3 · Supplement",
      "counts": { "examples": 22, "flashcards": 39, "quiz": 21 },
      "modulePath": "./lessons/personal-pronouns.js"
    },
    {
      "id": "interrogatives-emphasis",
      "subject": "nahw",
      "categoryId": "interrogatives-emphasis",
      "title": "Interrogatives and Emphasis",
      "arabicTitle": "الِاسْتِفْهَامُ وَالتَّوْكِيدُ",
      "summary": "Unit 4 Section 2: question forms and roles, followed by the source's two emphasis types.",
      "difficulty": "beginner",
      "tags": ["nahw", "interrogatives", "emphasis", "unit-4"],
      "catalogLabel": "Part 1 · Part 2",
          "counts": { "examples": 37, "flashcards": 60, "quiz": 43 },
      "modulePath": "./lessons/interrogatives-emphasis.js"
    },
    {
      "id": "nested-clauses",
      "subject": "nahw",
      "categoryId": "nested-sentences",
      "title": "Nested Clauses and Relative Constructions",
      "arabicTitle": "الْجُمَلُ الْمُتَدَاخِلَةُ وَالْمَوْصُولَاتُ",
      "summary": "Unit 5 Sections 1–3: embedded clauses, relative nouns and particles, and verbal phrases.",
      "difficulty": "intermediate",
      "tags": ["nahw", "clauses", "relative-constructions", "unit-5"],
      "catalogLabel": "Sections 1–3 · Verbal Phrases",
      "counts": { "examples": 16, "flashcards": 54, "quiz": 28 },
      "modulePath": "./lessons/nested-clauses.js"
    },
    {
      "id": "word-foundations",
      "subject": "nahw",
      "categoryId": "word-foundations",
      "title": "Words",
      "arabicTitle": "الْكَلِمَةُ",
      "summary": "The source's Introduction, Parts 1–3, and derived-forms supplement, with concise explanations and scoped practice.",
      "difficulty": "beginner",
      "tags": ["nahw", "word-classes", "unit-1", "foundations"],
      "catalogLabel": "Introduction · Parts 1–3 · Supplement",
      "counts": { "examples": 36, "flashcards": 94, "quiz": 64 },
      "modulePath": "./lessons/word-foundations.js"
    },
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
      "counts": { "examples": 26, "flashcards": 87, "quiz": 42 },
      "modulePath": "./lessons/nominal-sentence-mastery.js"
    },
    {
      "id": "unit-3-phrases-mastery",
      "subject": "nahw",
      "categoryId": "phrases",
      "title": "Phrases",
      "arabicTitle": "الْعِبَارَاتُ",
      "summary": "All Unit 3 phrase material from Section 1 Parts 1–6 and supplements through the separate Section 2 Prepositional Phrases.",
      "difficulty": "beginner",
      "tags": ["nahw", "phrases", "tarkib"],
      "catalogLabel": "Section 1 · Parts 1–6 · Supplements · Section 2",
      "counts": { "examples": 116, "flashcards": 238, "quiz": 94 },
      "modulePath": "./lessons/unit-3-phrases-mastery.js"
    },
    {
      "id": "non-rational-plural-agreement",
      "subject": "nahw",
      "categoryId": "plural-agreement",
      "title": "Non-rational plural agreement",
      "arabicTitle": "جَمْعُ غَيْرِ الْعُقَلَاءِ",
      "summary": "How non-human plural nouns commonly take feminine singular agreement.",
      "difficulty": "beginner",
      "tags": [
        "nahw",
        "agreement"
      ],
      "counts": {
        "examples": 5,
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
      "summary": "The textbook’s Introduction, Part 1 sentence-slot topics, Part 2 — Additional Rules, and linked Pronouns supplement, with focused practice.",
      "difficulty": "beginner",
      "tags": [
        "nahw",
        "sentence-slots",
        "tarkib"
      ],
      "catalogLabel": "Introduction · Part 1 slot topics · Part 2 Additional Rules · Pronouns supplement",
      "counts": {
        "examples": 107,
        "flashcards": 168,
        "quiz": 81
      },
      "modulePath": "./lessons/verbal-sentence-slots.js"
    },
    {
      "id": "joining-sentences",
      "subject": "nahw",
      "categoryId": "joining-sentences",
      "title": "Joining Sentences Together",
      "arabicTitle": "وَصْلُ الْجُمَلِ",
      "summary": "The six source-numbered parts on vocatives, oaths, real and unreal conditionals, sentence responses, reasons, and corrections.",
      "difficulty": "beginner",
      "tags": ["nahw", "sentence-construction", "conditionals", "unit-6"],
      "catalogLabel": "Parts 1–6 · FSTU Arabic",
      "counts": { "examples": 40, "flashcards": 56, "quiz": 35 },
      "modulePath": "./lessons/joining-sentences.js"
    }
  ]
};
