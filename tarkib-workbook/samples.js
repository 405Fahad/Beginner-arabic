/*
 * Review-only sample data transcribed from source pages in the 2026 Website PDF.
 * Proposed translations, full vowelization, and grammatical analyses are drafts.
 * This module is not imported by the public application.
 */
import { appendixSamples } from "./appendix-samples.js";

function makeShortAnalysis(entry) {
  const id = entry.id || `fstu-nahw-tarkib-2026-q${String(entry.number).padStart(3, "0")}`;
  const tokenSource = entry.sourceText || entry.learningText;
  const practiceTokens = entry.practiceTokens || String(tokenSource || "")
    .replace(/[﴿﴾ﷺ﷽«»“”(),،؛:!?؟.]/gu, " ")
    .split(/\s+/u)
    .filter(Boolean);
  return {
    id,
    number: entry.number ?? null,
    page: entry.page,
    location: entry.location,
    complexity: "Foundations",
    title: entry.title || entry.label || "Appendix selection",
    sourceText: entry.sourceText,
    sourceState: "Transcribed from the page image; review the source marks before release.",
    learningText: entry.learningText,
    learningState: "Proposed full vowelization · teacher review",
    translation: entry.translation,
    translationState: "Proposed translation · teacher review",
    practiceTokens,
    roleOptions: entry.roleOptions || [
      ["مبتدأ", "Subject of a nominal sentence", "sentence"],
      ["خبر", "Predicate of a nominal sentence", "sentence"],
      ["فاعل", "Doer / grammatical subject", "word"],
      ["نائب فاعل", "Deputy subject in a passive clause", "word"],
      ["مفعول به", "Direct object", "word"],
      ["اسم كان", "Noun of kāna", "word"],
      ["خبر كان", "Predicate of kāna", "word"],
      ["اسم إن", "Noun governed by inna", "word"],
      ["خبر إن", "Predicate of inna", "word"],
      ["نعت", "Adjective", "word"],
      ["حال", "Circumstantial accusative", "word"],
      ["ظرف", "Adverbial expression", "word"],
      ["مضاف", "First term of iḍāfah", "word"],
      ["مضاف إليه", "Second term of iḍāfah", "word"],
      ["اسم مجرور", "Genitive noun", "word"],
      ["معطوف", "Coordinated element", "word"],
      ["مستثنى", "Excepted noun", "word"],
      ["فعل ماضٍ", "Past verb", "form"],
      ["فعل مضارع", "Imperfect verb", "form"],
      ["فعل أمر", "Imperative verb", "form"],
      ["مصدر", "Verbal noun", "form"],
      ["اسم فاعل", "Active participle", "form"],
      ["اسم مفعول", "Passive participle", "form"],
      ["ضمير متصل", "Attached pronoun", "particle"],
      ["ضمير مستتر", "Implied pronoun", "particle"],
      ["حرف جر", "Preposition", "particle"],
      ["حرف عطف", "Conjunction", "particle"],
      ["حرف نفي", "Negation particle", "particle"],
      ["حرف شرط", "Conditional particle", "particle"],
      ["أداة استثناء", "Exception particle", "particle"],
      ["حرف نداء", "Vocative particle", "particle"]
    ].map(([key, en, group]) => ({ key, en, group })),
    notes: [
      "This model Tarkīb is supplemental; the workbook provides blank student answer grids, not an answer key.",
      ...(entry.notes || [])
    ],
    tree: {
      id: `${id}-root`,
      kind: "sentence",
      surface: entry.learningText,
      labelAr: entry.sentenceLabelAr,
      labelEn: entry.sentenceLabelEn,
      function: "Complete sentence",
      irab: "Proposed model analysis · teacher review required",
      depth: 0,
      reviewRequired: true,
      children: entry.roles.map(([surface, labelAr, labelEn, irab], index) => ({
        id: `${id}-token-${index + 1}`,
        kind: labelAr.startsWith("حَرْف") ? "particle" : labelAr.startsWith("ضَمِير") || labelAr.includes("التَّاءُ") ? "morpheme" : "word",
        surface,
        labelAr,
        labelEn,
        irab,
        depth: 1,
        reviewRequired: true
      }))
    }
  };
}

export const samples = [
  ...[
    {
      number: 2, page: 2, location: "Unit 2 · Section 1", title: "Kāna with a nominal sentence",
      sourceText: "كَان محمد ﷺ صَادِقا",
      learningText: "كَانَ مُحَمَّدٌ ﷺ صَادِقًا",
      translation: "Muḥammad ﷺ was truthful.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["مُحَمَّدٌ", "اِسْمُ كَانَ", "Name of kāna", "مَرْفُوعٌ"],
        ["صَادِقًا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"]
      ],
      notes: ["The honorific ﷺ is retained exactly and is not a grammatical word in the sentence."]
    },
    {
      number: 3, page: 2, location: "Unit 2 · Section 1", title: "Laysa with a nominal sentence",
      sourceText: "لَيْس الرَّسول كَاذِبا",
      learningText: "لَيْسَ الرَّسُولُ كَاذِبًا",
      translation: "The Messenger is not a liar.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["لَيْسَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ جَامِدٌ"],
        ["الرَّسُولُ", "اِسْمُ لَيْسَ", "Name of laysa", "مَرْفُوعٌ"],
        ["كَاذِبًا", "خَبَرُ لَيْسَ", "Predicate of laysa", "مَنْصُوبٌ"]
      ]
    },
    {
      number: 4, page: 2, location: "Unit 2 · Section 1", title: "Inna and its two nouns",
      sourceText: "إِن الشَّيْطَان عَدُو",
      learningText: "إِنَّ الشَّيْطَانَ عَدُوٌّ",
      translation: "Indeed, Satan is an enemy.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Nominal sentence governed by inna",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["الشَّيْطَانَ", "اِسْمُ إِنَّ", "Noun of inna", "مَنْصُوبٌ"],
        ["عَدُوٌّ", "خَبَرُ إِنَّ", "Predicate of inna", "مَرْفُوعٌ"]
      ]
    },
    {
      number: 5, page: 2, location: "Unit 2 · Section 1", title: "Kāna with paired description",
      sourceText: "كَان الله عَزِيزا حَكِيْما",
      learningText: "كَانَ اللَّهُ عَزِيزًا حَكِيمًا",
      translation: "Allah is Mighty and Wise.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ"],
        ["اللَّهُ", "اِسْمُ كَانَ", "Name of kāna", "مَرْفُوعٌ"],
        ["عَزِيزًا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"],
        ["حَكِيمًا", "خَبَرٌ ثَانٍ / نَعْتٌ", "Second predicate / adjective", "Two syntactic readings are possible; instructor review required."]
      ],
      notes: ["The workbook gives no answer key for the relation between عَزِيزًا and حَكِيمًا; the displayed alternatives are intentionally flagged for teacher review."]
    },
    {
      number: 6, page: 3, location: "Unit 2 · Section 1", title: "Add kāna to a nominal sentence",
      sourceText: "كَانَ محمد ﷺ مُبَشِّر",
      learningText: "كَانَ مُحَمَّدٌ ﷺ مُبَشِّرًا",
      translation: "Muḥammad ﷺ was a bearer of good news.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["مُحَمَّدٌ", "اِسْمُ كَانَ", "Name of kāna", "مَرْفُوعٌ"],
        ["مُبَشِّرًا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"]
      ],
      notes: ["The printed prompt supplies كَانَ and asks students to vowelize, translate, and write the Tarkīb.", "The honorific ﷺ is retained and excluded from the syntactic token breakdown."]
    },
    {
      number: 7, page: 3, location: "Unit 2 · Section 1", title: "Inna with a nominal sentence",
      sourceText: "إِنَّ الْعَذاب شَديد",
      learningText: "إِنَّ الْعَذَابَ شَدِيدٌ",
      translation: "Indeed, the punishment is severe.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Nominal sentence governed by inna",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["الْعَذَابَ", "اِسْمُ إِنَّ", "Noun of inna", "مَنْصُوبٌ"],
        ["شَدِيدٌ", "خَبَرُ إِنَّ", "Predicate of inna", "مَرْفُوعٌ"]
      ]
    },
    {
      number: 8, page: 3, location: "Unit 2 · Section 1", title: "Negation with mā",
      sourceText: "مَا الطَّالِب حاضِر",
      learningText: "مَا الطَّالِبُ حَاضِرٌ",
      translation: "The student is not present.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْفِيَّةٌ", sentenceLabelEn: "Negated nominal sentence",
      roles: [
        ["مَا", "حَرْفُ نَفْيٍ غَيْرُ عَامِلٍ", "Non-governing negation particle", "لَا يَعْمَلُ فِي الْمُبْتَدَإِ وَالْخَبَرِ هُنَا"],
        ["الطَّالِبُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"],
        ["حَاضِرٌ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"]
      ]
    },
    {
      number: 9, page: 4, location: "Unit 2 · Supplement", title: "Demonstrative pronoun as subject",
      sourceText: "هُوَ الْعَلِيم",
      learningText: "هُوَ الْعَلِيمُ",
      translation: "He is the All-Knowing.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Nominal sentence",
      roles: [
        ["هُوَ", "ضَمِيرٌ مُنْفَصِلٌ فِي مَحَلِّ رَفْعٍ مُبْتَدَأٌ", "Independent pronoun functioning as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["الْعَلِيمُ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"]
      ]
    },
    {
      number: 10, page: 4, location: "Unit 2 · Supplement", title: "Kāna with an attached subject pronoun",
      sourceText: "كُنـ ـتَ صَادِقا",
      learningText: "كُنْتَ صَادِقًا",
      translation: "You (masculine singular) were truthful.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["كُنْتَ", "كَانَ + تَاءُ الْفَاعِلِ / اِسْمُ كَانَ", "Kāna with attached pronoun as its noun", "التَّاءُ ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ رَفْعٍ اِسْمُ كَانَ"],
        ["صَادِقًا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"]
      ],
      notes: ["The source separates the letters visually across its answer grid; the word is normalized as كُنْتَ for reading."]
    },
    {
      number: 11, page: 4, location: "Unit 2 · Supplement", title: "Laysa with a feminine attached subject pronoun",
      sourceText: "لسـ ـتِ ظالِمَة",
      learningText: "لَسْتِ ظَالِمَةً",
      translation: "You (feminine singular) are not unjust.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["لَسْتِ", "لَيْسَ + تَاءُ الْفَاعِلِ / اِسْمُ لَيْسَ", "Laysa with attached pronoun as its noun", "التَّاءُ ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ رَفْعٍ اِسْمُ لَيْسَ"],
        ["ظَالِمَةً", "خَبَرُ لَيْسَ", "Predicate of laysa", "مَنْصُوبٌ"]
      ],
      notes: ["The source splits لَسْتِ across the answer grid; the word is normalized as لَسْتِ for reading."]
    },
    {
      number: 12, page: 4, location: "Unit 2 · Supplement", title: "Kāna with an understood subject",
      sourceText: "كان مُحْسِنا",
      learningText: "كَانَ مُحْسِنًا",
      translation: "He was kind / doing good.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ"],
        ["(هُوَ)", "ضَمِيرٌ مُسْتَتِرٌ فِي مَحَلِّ رَفْعٍ اِسْمُ كَانَ", "Implied pronoun as the noun of kāna", "مُقَدَّرٌ؛ الْفَاعِلُ غَيْرُ مَذْكُورٍ فِي النَّصِّ"],
        ["مُحْسِنًا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"]
      ],
      notes: ["The subject is not written in the source. The proposed reading supplies an understood هو; confirm this treatment against the course's conventions."]
    },
    {
      number: 13, page: 4, location: "Unit 2 · Supplement", title: "Inna with an attached pronoun",
      sourceText: "إِنـ ـهُ الْحَق",
      learningText: "إِنَّهُ الْحَقُّ",
      translation: "Indeed, it is the truth.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Nominal sentence governed by inna",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["ـهُ", "ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ نَصْبٍ اِسْمُ إِنَّ", "Attached pronoun as the noun of inna", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["الْحَقُّ", "خَبَرُ إِنَّ", "Predicate of inna", "مَرْفُوعٌ"]
      ],
      notes: ["The source splits إِنَّهُ across the answer grid; it is joined here as one written word without changing its wording."]
    }
  ].map(makeShortAnalysis),
  ...[
    {
      id: "fstu-nahw-tarkib-2026-appendix-01", number: null, page: 65, location: "Appendix · Opening Quotations", title: "The religion is sincere counsel",
      sourceText: "الدّين النّصيحة", learningText: "الدِّينُ النَّصِيحَةُ", translation: "The religion is sincere counsel.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Nominal sentence",
      roles: [["الدِّينُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["النَّصِيحَةُ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-02", number: null, page: 65, location: "Appendix · Opening Quotations", title: "Gatherings are a trust",
      sourceText: "المجالس بالأمانة", learningText: "الْمَجَالِسُ بِالْأَمَانَةِ", translation: "Gatherings are a trust.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَخَبَرٌ شِبْهُ جُمْلَةٍ", sentenceLabelEn: "Nominal sentence with prepositional predicate",
      roles: [["الْمَجَالِسُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["الْأَمَانَةِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ بِالْبَاءِ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-03", number: null, page: 65, location: "Appendix · Opening Quotations", title: "Supplication is the essence of worship",
      sourceText: "الدعاء مخ العبادة", learningText: "الدُّعَاءُ مُخُّ الْعِبَادَةِ", translation: "Supplication is the essence of worship.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَإِضَافَةٌ", sentenceLabelEn: "Nominal sentence with iḍāfah",
      roles: [["الدُّعَاءُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["مُخُّ", "خَبَرٌ وَمُضَافٌ", "Predicate and first term of iḍāfah", "مَرْفُوعٌ"], ["الْعِبَادَةِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-04", number: null, page: 65, location: "Appendix · Opening Quotations", title: "A person is with the one they love",
      sourceText: "المرء مع من أحب", learningText: "الْمَرْءُ مَعَ مَنْ أَحَبَّ", translation: "A person is with the one they love.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَجُمْلَةٌ مَوْصُولَةٌ", sentenceLabelEn: "Nominal sentence with a relative clause",
      roles: [["الْمَرْءُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["مَعَ", "ظَرْفٌ وَمُضَافٌ", "Adverb and first term of iḍāfah", "مَنْصُوبٌ"], ["مَنْ", "اِسْمٌ مَوْصُولٌ", "Relative pronoun", "فِي مَحَلِّ جَرٍّ بِالْإِضَافَةِ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["أَحَبَّ", "فِعْلٌ مَاضٍ وَفَاعِلٌ مُسْتَتِرٌ", "Past verb with implied subject", "صِلَةُ مَنْ عَلَى الْوَجْهِ الْمُقْتَرَحِ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-05", number: null, page: 65, location: "Appendix · Opening Quotations", title: "Modesty is a branch of faith",
      sourceText: "الحياء شعبة من الإيمان", learningText: "الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ", translation: "Modesty is a branch of faith.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Nominal sentence",
      roles: [["الْحَيَاءُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["شُعْبَةٌ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"], ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["الْإِيمَانِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-06", number: null, page: 65, location: "Appendix · Opening Quotations", title: "Love of a thing blinds and deafens",
      sourceText: "حبّك الشيء يعمي ويصمّ", learningText: "حُبُّكَ الشَّيْءَ يُعْمِي وَيُصِمُّ", translation: "Love of a thing blinds and deafens.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَخَبَرٌ فِعْلِيٌّ", sentenceLabelEn: "Nominal sentence with a verbal predicate",
      roles: [["حُبُّكَ", "مُبْتَدَأٌ وَإِضَافَةٌ", "Subject with possessive pronoun", "حُبُّ مَرْفُوعٌ؛ كَ مُضَافٌ إِلَيْهِ"], ["الشَّيْءَ", "مَفْعُولٌ بِهِ لِلْمَصْدَرِ", "Object of the verbal noun", "مَنْصُوبٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["يُعْمِي", "فِعْلٌ مُضَارِعٌ", "Imperfect verb", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["وَ", "حَرْفُ عَطْفٍ", "Conjunction", "لَا مَحَلَّ لَهُ"], ["يُصِمُّ", "فِعْلٌ مُضَارِعٌ مَعْطُوفٌ", "Coordinated imperfect verb", "مَرْفُوعٌ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-07", number: null, page: 65, location: "Appendix · Opening Quotations", title: "The one who repents from sin is like one without sin",
      sourceText: "التائب من الذنب كمن لا ذنب له", learningText: "التَّائِبُ مِنَ الذَّنْبِ كَمَنْ لَا ذَنْبَ لَهُ", translation: "The one who repents from sin is like one who has no sin.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَتَشْبِيهٌ", sentenceLabelEn: "Nominal sentence with comparison",
      roles: [["التَّائِبُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["الذَّنْبِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"], ["كَـ", "حَرْفُ جَرٍّ لِلتَّشْبِيهِ", "Comparative preposition", "لَا مَحَلَّ لَهُ"], ["مَنْ", "اِسْمٌ مَوْصُولٌ", "Relative pronoun", "مَحَلُّهُ الْجَرُّ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["لَا", "حَرْفُ نَفْيٍ لِلْجِنْسِ", "Absolute negation particle", "يَعْمَلُ عَمَلَ إِنَّ"], ["ذَنْبَ", "اِسْمُ لَا وَمُضَافٌ", "Noun of lā and first term of iḍāfah", "مَبْنِيٌّ عَلَى الْفَتْحِ"], ["لَهُ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "خَبَرُ لَا عَلَى الْوَجْهِ الْمُقْتَرَحِ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-08", number: null, page: 65, location: "Appendix · Opening Quotations", title: "Each person is responsible for their flock",
      sourceText: "كلّكم راعٍ وكلّكم مسؤول عن رعيته", learningText: "كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ", translation: "Each of you is a shepherd, and each of you is responsible for their flock.", sentenceLabelAr: "جُمْلَتَانِ اسْمِيَّتَانِ مَعْطُوفَتَانِ", sentenceLabelEn: "Two coordinated nominal sentences",
      roles: [["كُلُّكُمْ", "مُبْتَدَأٌ وَإِضَافَةٌ", "Subject with attached pronoun", "مَرْفُوعٌ"], ["رَاعٍ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"], ["وَ", "حَرْفُ عَطْفٍ", "Conjunction", "لَا مَحَلَّ لَهُ"], ["كُلُّكُمْ", "مُبْتَدَأٌ وَإِضَافَةٌ", "Second subject with attached pronoun", "مَرْفُوعٌ"], ["مَسْؤُولٌ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"], ["عَنْ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["رَعِيَّتِهِ", "اِسْمٌ مَجْرُورٌ وَإِضَافَةٌ", "Genitive noun with iḍāfah", "هِ مُضَافٌ إِلَيْهِ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-09", number: null, page: 65, location: "Appendix · Opening Quotations", title: "The major sins",
      sourceText: "الكبائر الإشراك بالله وعقوق الوالدين، وقتل النفس، واليمين الغموس", learningText: "الْكَبَائِرُ الْإِشْرَاكُ بِاللَّهِ وَعُقُوقُ الْوَالِدَيْنِ وَقَتْلُ النَّفْسِ وَالْيَمِينُ الْغَمُوسُ", translation: "The major sins are associating partners with Allah, mistreating one's parents, killing a person, and a false oath.", sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَخَبَرٌ مُفَصَّلٌ", sentenceLabelEn: "Nominal sentence with an enumerated predicate",
      roles: [["الْكَبَائِرُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["الْإِشْرَاكُ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"], ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["اللَّهِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"], ["وَ", "حَرْفُ عَطْفٍ", "Conjunction", "لَا مَحَلَّ لَهُ"], ["عُقُوقُ", "مَعْطُوفٌ وَمُضَافٌ", "Coordinated noun and first term of iḍāfah", "مَرْفُوعٌ"], ["الْوَالِدَيْنِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ بِالْيَاءِ"], ["وَ قَتْلُ", "مَعْطُوفٌ وَمُضَافٌ", "Coordinated noun and first term of iḍāfah", "مَرْفُوعٌ"], ["النَّفْسِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"], ["وَ الْيَمِينُ", "مَعْطُوفٌ", "Coordinated item", "مَرْفُوعٌ"], ["الْغَمُوسُ", "نَعْتٌ", "Adjective", "مَرْفُوعٌ"]]
    },
    {
      id: "fstu-nahw-tarkib-2026-appendix-10", number: null, page: 65, location: "Appendix · Opening Quotations", title: "The prudent and the heedless",
      sourceText: "الكيّس من دان نفسه، وعمل لما بعد الموت، والعاجز من أتبع نفسه هواها، وتمنى على الله", learningText: "الْكَيِّسُ مَنْ دَانَ نَفْسَهُ وَعَمِلَ لِمَا بَعْدَ الْمَوْتِ وَالْعَاجِزُ مَنْ أَتْبَعَ نَفْسَهُ هَوَاهَا وَتَمَنَّى عَلَى اللَّهِ", translation: "The prudent person holds themselves accountable and works for what comes after death; the helpless person follows their desires and merely hopes upon Allah.", sentenceLabelAr: "جُمْلَتَانِ اسْمِيَّتَانِ وَصِلَتَانِ", sentenceLabelEn: "Two nominal clauses with relative clauses",
      roles: [["الْكَيِّسُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"], ["مَنْ", "اِسْمٌ مَوْصُولٌ", "Relative pronoun", "خَبَرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["دَانَ", "فِعْلٌ مَاضٍ", "Past verb", "صِلَةُ مَنْ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["نَفْسَهُ", "مَفْعُولٌ بِهِ وَإِضَافَةٌ", "Object with attached possessive pronoun", "هِ مُضَافٌ إِلَيْهِ"], ["وَ عَمِلَ", "عَطْفٌ وَفِعْلٌ مَاضٍ", "Coordination and past verb", "فَاعِلُهُ مُسْتَتِرٌ"], ["لِـ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["مَا", "اِسْمٌ مَوْصُولٌ", "Relative pronoun", "مَجْرُورٌ بِاللَّامِ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["بَعْدَ الْمَوْتِ", "ظَرْفٌ وَإِضَافَةٌ", "Adverbial phrase with iḍāfah", "بَعْدَ مَنْصُوبٌ وَهُوَ مُضَافٌ؛ الْمَوْتِ مُضَافٌ إِلَيْهِ"], ["وَ الْعَاجِزُ", "عَطْفٌ وَمُبْتَدَأٌ", "Coordination and second subject", "مَرْفُوعٌ"], ["مَنْ", "اِسْمٌ مَوْصُولٌ", "Relative pronoun", "خَبَرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["أَتْبَعَ", "فِعْلٌ مَاضٍ", "Past verb", "صِلَةُ مَنْ عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["نَفْسَهُ", "مَفْعُولٌ بِهِ وَإِضَافَةٌ", "Object with attached possessive pronoun", "هِ مُضَافٌ إِلَيْهِ"], ["هَوَاهَا", "مَفْعُولٌ ثَانٍ وَإِضَافَةٌ", "Second object with attached possessive pronoun", "عَلَى الْوَجْهِ الْمُقْتَرَحِ"], ["وَ تَمَنَّى", "عَطْفٌ وَفِعْلٌ مَاضٍ", "Coordination and past verb", "فَاعِلٌ مُسْتَتِرٌ"], ["عَلَى", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ"], ["اللَّهِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"]]
    }
  ].map(makeShortAnalysis),
  ...[{
    id: "fstu-nahw-tarkib-2026-unit6-opening",
    page: 52,
    location: "Unit 6 · Part 1: Parenetical Sentence",
    title: "Unnumbered opening exercise",
    sourceText: "الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَآمَنُوا بِمَا نُزِّلَ عَلَى مُحَمَّدٍ وَهُوَ الْحَقُّ مِنْ رَبِّهِمْ كَفَّرَ عَنْهُمْ سَيِّئَاتِهِمْ وَأَصْلَحَ بَالَهُمْ",
    learningText: "الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَآمَنُوا بِمَا نُزِّلَ عَلَى مُحَمَّدٍ وَهُوَ الْحَقُّ مِنْ رَبِّهِمْ كَفَّرَ عَنْهُمْ سَيِّئَاتِهِمْ وَأَصْلَحَ بَالَهُمْ",
    translation: "Those who believe, do righteous deeds, and believe in what was sent down to Muhammad—and it is the truth from their Lord—He will remove their misdeeds and set their condition right.",
    sentenceLabelAr: "مَوْصُولٌ وَصِلَةٌ وَجُمْلَةٌ اسْمِيَّةٌ وَجَوَابٌ",
    sentenceLabelEn: "Relative construction, nominal clause, and predicate clause",
    roles: [
      ["الَّذِينَ", "اِسْمٌ مَوْصُولٌ جَمْعٌ", "Plural relative pronoun", "مَبْنِيٌّ؛ وَالْمُبْتَدَأُ وَصِلَتُهُ وَالْخَبَرُ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
      ["آمَنُوا", "فِعْلٌ مَاضٍ وَوَاوُ الْجَمَاعَةِ", "Past verb with plural subject", "فِي صِلَةِ الْمَوْصُولِ"],
      ["وَ عَمِلُوا", "عَطْفٌ وَفِعْلٌ مَاضٍ", "Coordination and past verb", "وَاوُ الْعَطْفِ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ"],
      ["الصَّالِحَاتِ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ بِالْكَسْرَةِ نِيَابَةً عَنِ الْفَتْحَةِ"],
      ["وَ آمَنُوا", "عَطْفٌ وَفِعْلٌ مَاضٍ", "Coordination and past verb", "وَاوُ الْعَطْفِ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ"],
      ["بِمَا", "جَارٌّ وَاسْمٌ مَوْصُولٌ", "Preposition and relative pronoun", "مَا فِي مَحَلِّ جَرٍّ"],
      ["نُزِّلَ", "فِعْلٌ مَاضٍ مَبْنِيٌّ لِلْمَجْهُولِ", "Passive past verb", "جُمْلَةٌ صِلَةٌ لِمَا"],
      ["عَلَى", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
      ["مُحَمَّدٍ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ بِعَلَى"],
      ["وَ هُوَ", "عَطْفٌ وَضَمِيرٌ مُنْفَصِلٌ", "Coordination and independent pronoun", "هُوَ مُبْتَدَأٌ"],
      ["الْحَقُّ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"],
      ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
      ["رَبِّهِمْ", "اِسْمٌ مَجْرُورٌ وَإِضَافَةٌ", "Genitive noun with iḍāfah", "رَبِّ مَجْرُورٌ وَهُوَ مُضَافٌ؛ هِمْ مُضَافٌ إِلَيْهِ"],
      ["كَفَّرَ", "فِعْلٌ مَاضٍ", "Past verb", "فَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ عَلَى التَّحْلِيلِ الْمُقْتَرَحِ"],
      ["عَنْهُمْ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "الْهَاءُ وَالْمِيمُ ضَمِيرٌ مُتَّصِلٌ"],
      ["سَيِّئَاتِهِمْ", "مَفْعُولٌ بِهِ وَإِضَافَةٌ", "Direct object with iḍāfah", "مَنْصُوبٌ؛ هِمْ مُضَافٌ إِلَيْهِ"],
      ["وَ أَصْلَحَ", "عَطْفٌ وَفِعْلٌ مَاضٍ", "Coordination and past verb", "الْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
      ["بَالَهُمْ", "مَفْعُولٌ بِهِ وَإِضَافَةٌ", "Direct object with iḍāfah", "مَنْصُوبٌ؛ هِمْ مُضَافٌ إِلَيْهِ"]
    ],
    notes: ["The workbook prints the heading ‘Paren(et)ical Sentence’ and a blank translation/Tarkīb grid. This is a proposed analysis; the relationship of the opening relative construction to the following predicate requires teacher review."]
  }].map(makeShortAnalysis),
  ...[
    {
      number: 14, page: 5, location: "Unit 2 · Section 2", title: "Intransitive verb and its subject",
      sourceText: "جَاء النَّاس",
      learningText: "جَاءَ النَّاسُ",
      translation: "The people came.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["جَاءَ", "فِعْلٌ مَاضٍ لَازِمٌ", "Intransitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["النَّاسُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"]
      ], notes: ["Question 14 introduces the verb-centered sentence practice sequence on source p. 5."]
    },
    {
      number: 15, page: 5, location: "Unit 2 · Section 2", title: "Transitive verb with a direct object",
      sourceText: "خَلَقَ الله السماء",
      learningText: "خَلَقَ اللَّهُ السَّمَاءَ",
      translation: "Allah created the heaven.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["خَلَقَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ", "Transitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["اللَّهُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["السَّمَاءَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"]
      ]
    },
    {
      number: 16, page: 5, location: "Unit 2 · Section 2", title: "Transitive verb with two objects",
      sourceText: "اتَّخَذَ المُشْرِكُون الصَّنَم إِلَه",
      learningText: "اتَّخَذَ الْمُشْرِكُونَ الصَّنَمَ إِلَهًا",
      translation: "The polytheists took the idol as a god.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["اتَّخَذَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["الْمُشْرِكُونَ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ بِالْوَاوِ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ"],
        ["الصَّنَمَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["إِلَهًا", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"]
      ]
    },
    {
      number: 17, page: 5, location: "Unit 2 · Section 2", title: "Passive verb with a deputy subject",
      sourceText: "جُعِل الْكَعْبَة قِبْلَة",
      learningText: "جُعِلَتِ الْكَعْبَةُ قِبْلَةً",
      translation: "The Kaʿbah was made a direction of prayer.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مَبْنِيَّةٌ لِلْمَجْهُولِ", sentenceLabelEn: "Passive verbal sentence",
      roles: [
        ["جُعِلَتْ", "فِعْلٌ مَاضٍ مَبْنِيٌّ لِلْمَجْهُولِ", "Passive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ؛ وَالتَّاءُ لِلتَّأْنِيثِ"],
        ["الْكَعْبَةُ", "نَائِبُ فَاعِلٍ", "Deputy subject", "مَرْفُوعٌ"],
        ["قِبْلَةً", "مَفْعُولٌ بِهِ ثَانٍ / خَبَرٌ", "Second object / predicate complement", "The source exercise leaves this relation for student analysis; teacher review required."]
      ], notes: ["The source prints the passive verb and its sentence without full vowelization. The feminine verb agreement and the complement's label are proposed; verify against the workbook's lesson method."]
    },
    {
      number: 18, page: 6, location: "Unit 2 · Section 2", title: "Teaching verb with two objects and time",
      sourceText: "يُعَلِّم (to teach) الْأُمّ الْأَوْلَاد الْقُرْآن لَيْلًا",
      learningText: "تُعَلِّمُ الْأُمُّ الْأَوْلَادَ الْقُرْآنَ لَيْلًا",
      translation: "The mother teaches the children the Qur’an at night.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["تُعَلِّمُ", "فِعْلٌ مُضَارِعٌ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Imperfect verb taking two objects", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["الْأُمُّ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الْأَوْلَادَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["لَيْلًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"]
      ], notes: ["The prompt prints the dictionary form يعلّم (to teach). The displayed تُعَلِّمُ agrees with the feminine subject الْأُمُّ; confirm this is the expected agreement in this exercise."]
    },
    {
      number: 19, page: 6, location: "Unit 2 · Section 2", title: "Form II verb and cognate accusative",
      sourceText: "نَزَّلَ اللهُ الْقُرْآن تَنْزِيلًا",
      learningText: "نَزَّلَ اللَّهُ الْقُرْآنَ تَنْزِيلًا",
      translation: "Allah sent down the Qur’an in a sending down.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["نَزَّلَ", "فِعْلٌ مَاضٍ عَلَى وَزْنِ فَعَّلَ", "Form II past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["اللَّهُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["تَنْزِيلًا", "مَفْعُولٌ مُطْلَقٌ", "Cognate accusative", "مَنْصُوبٌ؛ مِنْ لَفْظِ الْفِعْلِ"]
      ], notes: ["The English rendering of the cognate accusative is explanatory, not a word-for-word translation."]
    },
    {
      number: 20, page: 6, location: "Unit 2 · Section 2", title: "Verb with a dual cognate accusative",
      sourceText: "هَاجَرَ جَعْفَرٌ هِجْرَتَيْن",
      learningText: "هَاجَرَ جَعْفَرٌ هِجْرَتَيْنِ",
      translation: "Jaʿfar migrated twice.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["هَاجَرَ", "فِعْلٌ مَاضٍ لَازِمٌ", "Intransitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["جَعْفَرٌ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["هِجْرَتَيْنِ", "مَفْعُولٌ مُطْلَقٌ مُبَيِّنٌ لِلْعَدَدِ", "Cognate accusative indicating number", "مَنْصُوبٌ بِالْيَاءِ لِأَنَّهُ مُثَنًّى"]
      ]
    },
    {
      number: 21, page: 6, location: "Unit 2 · Section 2", title: "Purpose and counted verbal noun",
      sourceText: "سَجَدَت فاطِمَة سَجْدَتَيْن شُكْرًا",
      learningText: "سَجَدَتْ فَاطِمَةُ سَجْدَتَيْنِ شُكْرًا",
      translation: "Fāṭimah prostrated twice in gratitude.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["سَجَدَتْ", "فِعْلٌ مَاضٍ لَازِمٌ", "Intransitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ؛ وَالتَّاءُ لِلتَّأْنِيثِ"],
        ["فَاطِمَةُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["سَجْدَتَيْنِ", "مَفْعُولٌ مُطْلَقٌ مُبَيِّنٌ لِلْعَدَدِ", "Cognate accusative indicating number", "مَنْصُوبٌ بِالْيَاءِ لِأَنَّهُ مُثَنًّى"],
        ["شُكْرًا", "مَفْعُولٌ لِأَجْلِهِ", "Object of purpose", "مَنْصُوبٌ؛ يُبَيِّنُ سَبَبَ السُّجُودِ"]
      ]
    },
    {
      number: 22, page: 6, location: "Unit 2 · Section 2", title: "Verb with time and circumstantial phrase",
      sourceText: "يَخْطُب الْإِمَام الْجُمُعَة قائِمًا غَدًا",
      learningText: "يَخْطُبُ الْإِمَامُ الْجُمُعَةَ قَائِمًا غَدًا",
      translation: "The imam delivers the Friday sermon standing tomorrow.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["يَخْطُبُ", "فِعْلٌ مُضَارِعٌ", "Imperfect verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["الْإِمَامُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الْجُمُعَةَ", "مَفْعُولٌ بِهِ / ظَرْفُ زَمَانٍ", "Direct object / time expression", "Ambiguous without the workbook's intended vocabulary note; teacher review required."],
        ["قَائِمًا", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ؛ صَاحِبُ الْحَالِ الْإِمَامُ عَلَى الْأَظْهَرِ"],
        ["غَدًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"]
      ], notes: ["The source labels this item Vocab. The workbook does not clarify whether الْجُمُعَةَ is the object ‘Friday prayer/sermon’ or a time expression; both are flagged here rather than silently choosing."]
    },
    {
      number: 23, page: 7, location: "Unit 2 · Section 2", title: "Increase with a specification",
      sourceText: "زَاد (to increase) يَزِيدُ الله الْمُؤْمِنِين إِيمَانًا",
      learningText: "يَزِيدُ اللَّهُ الْمُؤْمِنِينَ إِيمَانًا",
      translation: "Allah increases the believers in faith.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["يَزِيدُ", "فِعْلٌ مُضَارِعٌ", "Imperfect verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["اللَّهُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الْمُؤْمِنِينَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ بِالْيَاءِ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ"],
        ["إِيمَانًا", "تَمْيِيزٌ / مَفْعُولٌ مُطْلَقٌ", "Specification / cognate accusative", "The intended label needs review against the workbook's convention."]
      ], notes: ["The source gives زَادَ with the gloss ‘to increase’ as a cue, then prints يَزِيدُ. The role of إِيمَانًا is shown with alternatives for instructor confirmation."]
    },
    {
      number: 24, page: 7, location: "Unit 2 · Section 2", title: "Fill with feminine plural subject",
      sourceText: "مَلَأَ (to fill) الْمُؤْمِنَات الْمِيزَان حَسَنَات",
      learningText: "مَلَأَتِ الْمُؤْمِنَاتُ الْمِيزَانَ حَسَنَاتٍ",
      translation: "The believing women filled the scale with good deeds.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["مَلَأَتْ", "فِعْلٌ مَاضٍ مُتَعَدٍّ", "Transitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ؛ وَالتَّاءُ لِلتَّأْنِيثِ"],
        ["الْمُؤْمِنَاتُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["الْمِيزَانَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["حَسَنَاتٍ", "تَمْيِيزٌ / مَفْعُولٌ ثَانٍ", "Specification / second object", "The workbook's intended analysis is not supplied; teacher review required."]
      ], notes: ["The prompt gives مَلَأَ (to fill) and explicitly glosses الْمِيزَان as ‘scale’ and مَوَازِين as its plural. Feminine agreement and the final complement's role are proposed."]
    },
    {
      number: 25, page: 7, location: "Unit 2 · Section 2", title: "Exception with illā",
      sourceText: "يَغْفِر الله الذُّنُوب إِلَّا الشِّرْك",
      learningText: "يَغْفِرُ اللَّهُ الذُّنُوبَ إِلَّا الشِّرْكَ",
      translation: "Allah forgives sins except shirk (associating partners with Him).",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مُوجَبَةٌ مُسْتَثْنًى مِنْهَا مَذْكُورٌ", sentenceLabelEn: "Affirmative verbal sentence with an explicit excepted-from noun",
      roles: [
        ["يَغْفِرُ", "فِعْلٌ مُضَارِعٌ", "Imperfect verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["اللَّهُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الذُّنُوبَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["الشِّرْكَ", "مُسْتَثْنًى", "Excepted noun", "مَنْصُوبٌ عَلَى الِاسْتِثْنَاءِ التَّامِّ الْمُوجَبِ"]
      ], notes: ["The page image prints no negation before يَغْفِرُ. That wording is preserved as printed; the unusual statement is flagged for the instructor to verify against the intended source text before any public answer key."]
    },
    {
      number: 26, page: 8, location: "Unit 2 · Section 2", title: "Expanded teaching sentence with several complements",
      sourceText: "عَلَّمَ الْمُدَرِّسُ الطُّلَّابَ الْمَسَائِلَ صَبَاحًا مُجْتَهِدًا احْتِسَابًا إِلَّا مَسْأَلَةً",
      learningText: "عَلَّمَ الْمُدَرِّسُ الطُّلَّابَ الْمَسَائِلَ صَبَاحًا مُجْتَهِدًا احْتِسَابًا إِلَّا مَسْأَلَةً",
      translation: "The teacher taught the students the problems in the morning, diligently and seeking reward, except for one problem.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مُوَسَّعَةٌ", sentenceLabelEn: "Expanded verbal sentence",
      roles: [
        ["عَلَّمَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["الْمُدَرِّسُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الطُّلَّابَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["الْمَسَائِلَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["صَبَاحًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["مُجْتَهِدًا", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ؛ صَاحِبُهُ الْمُدَرِّسُ عَلَى الْأَظْهَرِ"],
        ["احْتِسَابًا", "مَفْعُولٌ لِأَجْلِهِ", "Object of purpose", "مَنْصُوبٌ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["مَسْأَلَةً", "مُسْتَثْنًى", "Excepted noun", "مَنْصُوبٌ عَلَى الِاسْتِثْنَاءِ التَّامِّ الْمُوجَبِ"]
      ], notes: ["The roles of both objects and the referent of مُجْتَهِدًا are proposed from the printed sequence. Confirm the intended meaning and analysis before publication."]
    }
  ].map(makeShortAnalysis),
  ...[
    {
      number: 27, page: 9, location: "Unit 3 · Part 1: Descriptive Phrases", title: "Descriptive phrases with two objects",
      sourceText: "أَنْذَر النَّبِي القَوْم الضَّالِّين العَذَاب الشَّدِيد",
      learningText: "أَنْذَرَ النَّبِيُّ الْقَوْمَ الضَّالِّينَ الْعَذَابَ الشَّدِيدَ",
      translation: "The Prophet warned the misguided people of the severe punishment.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["أَنْذَرَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["النَّبِيُّ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الْقَوْمَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["الضَّالِّينَ", "نَعْتٌ لِلْقَوْمِ", "Adjective modifying al-qawm", "مَنْصُوبٌ بِالْيَاءِ؛ جَمْعُ مُذَكَّرٍ سَالِمٌ"],
        ["الْعَذَابَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["الشَّدِيدَ", "نَعْتٌ لِلْعَذَابِ", "Adjective modifying al-ʿadhāb", "مَنْصُوبٌ"]
      ]
    },
    {
      number: 28, page: 9, location: "Unit 3 · Part 1: Descriptive Phrases", title: "Adjectives with an exception phrase",
      sourceText: "اليوم حضرت الطالبات المجتهدات الدرس الطويل إلا طالبتين مريضتين",
      learningText: "الْيَوْمَ حَضَرَتِ الطَّالِبَاتُ الْمُجْتَهِدَاتُ الدَّرْسَ الطَّوِيلَ إِلَّا طَالِبَتَيْنِ مَرِيضَتَيْنِ",
      translation: "Today, the diligent students attended the long lesson, except for two sick students.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مُقَدَّمٌ فِيهَا الظَّرْفُ", sentenceLabelEn: "Verbal sentence with a fronted adverbial",
      roles: [
        ["الْيَوْمَ", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["حَضَرَتْ", "فِعْلٌ مَاضٍ لَازِمٌ", "Intransitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ؛ وَالتَّاءُ لِلتَّأْنِيثِ"],
        ["الطَّالِبَاتُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["الْمُجْتَهِدَاتُ", "نَعْتٌ لِلطَّالِبَاتِ", "Adjective modifying al-ṭālibāt", "مَرْفُوعٌ"],
        ["الدَّرْسَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["الطَّوِيلَ", "نَعْتٌ لِلدَّرْسِ", "Adjective modifying al-dars", "مَنْصُوبٌ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["طَالِبَتَيْنِ", "مُسْتَثْنًى", "Excepted noun", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"],
        ["مَرِيضَتَيْنِ", "نَعْتٌ لِطَالِبَتَيْنِ", "Adjective modifying ṭālibatayn", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"]
      ]
    },
    {
      number: 29, page: 10, location: "Unit 3 · Part 2: Demonstrative Phrases", title: "Demonstratives as objects and time expression",
      sourceText: "نصرت هذهِ الْبِنْت ذلك الجَدّ تلك اللَّيْلَة",
      learningText: "نَصَرْتُ هَذِهِ الْبِنْتَ ذَلِكَ الْجَدَّ تِلْكَ اللَّيْلَةَ",
      translation: "I helped this girl, that grandfather, that night.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["نَصَرْتُ", "فِعْلٌ مَاضٍ + تَاءُ الْفَاعِلِ", "Past verb with attached subject pronoun", "التَّاءُ ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ رَفْعٍ فَاعِلٌ"],
        ["هَذِهِ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبٍ", "Demonstrative functioning as an object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ"],
        ["الْبِنْتَ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive to the demonstrative", "مَنْصُوبٌ؛ التَّعْيِينُ بَيْنَ الْوَجْهَيْنِ عَلَى مَنْهَجِ الْكِتَابِ"],
        ["ذَلِكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبٍ", "Demonstrative functioning as an object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ"],
        ["الْجَدَّ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive to the demonstrative", "مَنْصُوبٌ؛ التَّعْيِينُ بَيْنَ الْوَجْهَيْنِ عَلَى مَنْهَجِ الْكِتَابِ"],
        ["تِلْكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبِ الظَّرْفِيَّةِ", "Demonstrative functioning in a time expression", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ ظَرْفُ زَمَانٍ"],
        ["اللَّيْلَةَ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the time", "مَنْصُوبٌ؛ وَالْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"]
      ], notes: ["The printed verb نصرت is not fully vowelized; نَصَرْتُ (I helped) is a proposed reading. The final demonstrative phrase may be analyzed as a time expression or as an object depending on the intended sentence; review required."]
    },
    {
      number: 30, page: 10, location: "Unit 3 · Part 2: Demonstrative Phrases", title: "Demonstratives with two objects and circumstantial phrases",
      sourceText: "اليوم أعطى هؤلاء الرجال أولئك الفقراء ذلك الطعام محتسبين متواضعين",
      learningText: "الْيَوْمَ أَعْطَى هَؤُلَاءِ الرِّجَالُ أُولَئِكَ الْفُقَرَاءَ ذَلِكَ الطَّعَامَ مُحْتَسِبِينَ مُتَوَاضِعِينَ",
      translation: "Today, these men gave those poor people that food, seeking reward and humbly.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["الْيَوْمَ", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["أَعْطَى", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ الْمُقَدَّرِ عَلَى الْأَلِفِ"],
        ["هَؤُلَاءِ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ رَفْعٍ فَاعِلٌ", "Demonstrative functioning as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["الرِّجَالُ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ هَؤُلَاءِ", "Appositive specifying the demonstrative", "مَرْفُوعٌ؛ الْوَجْهَانِ يَحْتَاجَانِ مُرَاجَعَةً"],
        ["أُولَئِكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ أَوَّلُ", "Demonstrative as first object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["الْفُقَرَاءَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ أُولَئِكَ", "Appositive specifying the demonstrative", "مَنْصُوبٌ"],
        ["ذَلِكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ ثَانٍ", "Demonstrative as second object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["الطَّعَامَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ ذَلِكَ", "Appositive specifying the demonstrative", "مَنْصُوبٌ"],
        ["مُحْتَسِبِينَ", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ بِالْيَاءِ؛ صَاحِبُ الْحَالِ أَقْرَبُ مَذْكُورٍ لَا يَتَّضِحُ بِغَيْرِ سِيَاقٍ"],
        ["مُتَوَاضِعِينَ", "حَالٌ ثَانِيَةٌ", "Second circumstantial accusative", "مَنْصُوبٌ بِالْيَاءِ"]
      ], notes: ["The source's short gloss متواضع (humble) is supplied separately from the sentence. The displayed plural ending is an editorial proposal based on the plural subject; confirm the workbook's intended vocalization and whether both ḥāl phrases describe the subject."]
    },
    {
      number: 31, page: 11, location: "Unit 3 · Part 3: Conjunction Phrases", title: "Inna with coordinated nouns",
      sourceText: "إِنَّ الطَّالِبَيْن و الطَّالِبَات أَوْلَاد مُجْتَهِدُون",
      learningText: "إِنَّ الطَّالِبَيْنِ وَالطَّالِبَاتِ أَوْلَادٌ مُجْتَهِدُونَ",
      translation: "Indeed, the two male students and the female students are diligent children.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Nominal sentence governed by inna",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["الطَّالِبَيْنِ", "اِسْمُ إِنَّ", "Noun of inna", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الطَّالِبَاتِ", "مَعْطُوفٌ عَلَى اسْمِ إِنَّ", "Coordinated noun", "مَنْصُوبٌ بِالْكَسْرَةِ نِيَابَةً عَنِ الْفَتْحَةِ"],
        ["أَوْلَادٌ", "خَبَرُ إِنَّ", "Predicate of inna", "مَرْفُوعٌ"],
        ["مُجْتَهِدُونَ", "نَعْتٌ لِأَوْلَادٍ", "Adjective modifying awlād", "مَرْفُوعٌ بِالْوَاوِ؛ جَمْعُ مُذَكَّرٍ سَالِمٌ"]
      ], notes: ["The source gives no vowel marks on the case endings. The adjective's agreement with the non-rational plural أَوْلَادٌ needs confirmation against the exact teaching convention in this workbook."]
    },
    {
      number: 32, page: 11, location: "Unit 3 · Part 3: Conjunction Phrases", title: "Coordinated subjects and exception",
      sourceText: "صَلَّى الْمُسْلِمُون و الْمُسْلِمَات العِشَاء و التَّرَاوِيح خَاشِعِينَ إِلَّا الضُّعَفَاء و الْمُسَافِرِين",
      learningText: "صَلَّى الْمُسْلِمُونَ وَالْمُسْلِمَاتُ الْعِشَاءَ وَالتَّرَاوِيحَ خَاشِعِينَ إِلَّا الضُّعَفَاءَ وَالْمُسَافِرِينَ",
      translation: "The Muslim men and women prayed the ʿIshāʾ and Tarāwīḥ prayers humbly, except for the weak and the travelers.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["صَلَّى", "فِعْلٌ مَاضٍ", "Past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ الْمُقَدَّرِ عَلَى الْأَلِفِ"],
        ["الْمُسْلِمُونَ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ بِالْوَاوِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْمُسْلِمَاتُ", "مَعْطُوفٌ عَلَى الْفَاعِلِ", "Coordinated subject", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["الْعِشَاءَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["التَّرَاوِيحَ", "مَعْطُوفٌ عَلَى الْعِشَاءِ", "Coordinated direct object", "مَنْصُوبٌ"],
        ["خَاشِعِينَ", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ بِالْيَاءِ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["الضُّعَفَاءَ", "مُسْتَثْنًى", "Excepted noun", "مَنْصُوبٌ عَلَى الِاسْتِثْنَاءِ التَّامِّ الْمُوجَبِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْمُسَافِرِينَ", "مَعْطُوفٌ عَلَى الْمُسْتَثْنَى", "Coordinated excepted noun", "مَنْصُوبٌ بِالْيَاءِ"]
      ], notes: ["The source wording and order are retained. The implied relationship of the excepted group and the intended referent of خَاشِعِينَ need instructor review."]
    },
    {
      number: 33, page: 11, location: "Unit 3 · Part 3: Conjunction Phrases", title: "Coordinated subjects, objects, and time expressions",
      sourceText: "يقرأ الأستاذ و الطالب القرآن و الحديث و الفقه ليلا و نهارا متواضعين و متأدبين",
      learningText: "يَقْرَأُ الْأُسْتَاذُ وَالطَّالِبُ الْقُرْآنَ وَالْحَدِيثَ وَالْفِقْهَ لَيْلًا وَنَهَارًا مُتَوَاضِعَيْنِ وَمُتَأَدِّبَيْنِ",
      translation: "The teacher and the student read the Qur’an, Hadith, and fiqh by night and by day, humbly and courteously.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["يَقْرَأُ", "فِعْلٌ مُضَارِعٌ", "Imperfect verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["الْأُسْتَاذُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الطَّالِبُ", "مَعْطُوفٌ عَلَى الْفَاعِلِ", "Coordinated subject", "مَرْفُوعٌ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْحَدِيثَ", "مَعْطُوفٌ عَلَى الْقُرْآنِ", "Coordinated direct object", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْفِقْهَ", "مَعْطُوفٌ عَلَى الْقُرْآنِ", "Coordinated direct object", "مَنْصُوبٌ"],
        ["لَيْلًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["نَهَارًا", "مَعْطُوفٌ عَلَى لَيْلًا", "Coordinated time expression", "مَنْصُوبٌ"],
        ["مُتَوَاضِعَيْنِ", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ بِالْيَاءِ؛ الْمُثَنَّى مُمَكَّنٌ لِلطَّالِبِ وَالْأُسْتَاذِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["مُتَأَدِّبَيْنِ", "مَعْطُوفٌ عَلَى الْحَالِ", "Coordinated circumstantial accusative", "مَنْصُوبٌ بِالْيَاءِ"]
      ], notes: ["The source spells the final words without full case endings; dual vowelization is proposed because the sentence coordinates two people. Confirm whether the workbook intends dual or plural ḥāl forms."]
    },
    {
      number: 34, page: 12, location: "Unit 3 · Part 4: Appositive Phrases", title: "Kāna with appositive names",
      sourceText: "كان النبي إبراهيم عليه السلام نبيا صادقا",
      learningText: "كَانَ النَّبِيُّ إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ نَبِيًّا صَادِقًا",
      translation: "The Prophet Abraham, peace be upon him, was a truthful prophet.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ", sentenceLabelEn: "Verbal sentence with a nāsikh",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ"],
        ["النَّبِيُّ", "اِسْمُ كَانَ", "Name of kāna", "مَرْفُوعٌ"],
        ["إِبْرَاهِيمُ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنَ النَّبِيِّ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهَانِ يَحْتَاجَانِ مُرَاجَعَةً"],
        ["عَلَيْهِ السَّلَامُ", "جُمْلَةُ دُعَاءٍ اِعْتِرَاضِيَّةٌ", "Supplicatory parenthetical phrase", "Outside the core sentence syntax; source formula retained."],
        ["نَبِيًّا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"],
        ["صَادِقًا", "نَعْتٌ لِنَبِيًّا", "Adjective modifying nabiyyan", "مَنْصُوبٌ"]
      ], notes: ["The honorific phrase is retained from the printed source and treated as parenthetical; confirm the curriculum's terminology for it."]
    },
    {
      number: 35, page: 12, location: "Unit 3 · Part 4: Appositive Phrases", title: "Appositive names with a teaching verb",
      sourceText: "يُعَلِّم الأستاذ أحمد الطالب عثمان القرآن الفرقان ليلا و نهارا احتسابا",
      learningText: "يُعَلِّمُ الْأُسْتَاذُ أَحْمَدُ الطَّالِبَ عُثْمَانَ الْقُرْآنَ وَالْفُرْقَانَ لَيْلًا وَنَهَارًا احْتِسَابًا",
      translation: "Teacher Aḥmad teaches student ʿUthmān the Qur’an and the Criterion, night and day, seeking reward.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["يُعَلِّمُ", "فِعْلٌ مُضَارِعٌ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Imperfect verb taking two objects", "مَرْفُوعٌ"],
        ["الْأُسْتَاذُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["أَحْمَدُ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنَ الْأُسْتَاذِ", "Appositive name", "مَرْفُوعٌ"],
        ["الطَّالِبَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["عُثْمَانَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنَ الطَّالِبِ", "Appositive name", "مَنْصُوبٌ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْفُرْقَانَ", "مَعْطُوفٌ عَلَى الْقُرْآنِ", "Coordinated second object", "مَنْصُوبٌ"],
        ["لَيْلًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["نَهَارًا", "مَعْطُوفٌ عَلَى لَيْلًا", "Coordinated time expression", "مَنْصُوبٌ"],
        ["احْتِسَابًا", "مَفْعُولٌ لِأَجْلِهِ", "Object of purpose", "مَنْصُوبٌ"]
      ], notes: ["The repeated personal names are interpreted as appositives to الأستاذ and الطالب respectively; verify whether the workbook expects بدل or عطف بيان."]
    },
    {
      number: 36, page: 13, location: "Unit 3 · Part 5: Possessive Phrases", title: "Possessive phrases inside two objects",
      sourceText: "أَنْذَر رسول الله ﷺ كفار مكة عذاب الله",
      learningText: "أَنْذَرَ رَسُولُ اللَّهِ ﷺ كُفَّارَ مَكَّةَ عَذَابَ اللَّهِ",
      translation: "The Messenger of Allah ﷺ warned the disbelievers of Makkah of Allah’s punishment.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["أَنْذَرَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["رَسُولُ", "فَاعِلٌ وَمُضَافٌ", "Doer and first term of iḍāfah", "مَرْفُوعٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["كُفَّارَ", "مَفْعُولٌ بِهِ أَوَّلُ وَمُضَافٌ", "First object and first term of iḍāfah", "مَنْصُوبٌ"],
        ["مَكَّةَ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"],
        ["عَذَابَ", "مَفْعُولٌ بِهِ ثَانٍ وَمُضَافٌ", "Second object and first term of iḍāfah", "مَنْصُوبٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The honorific ﷺ is retained and excluded from the syntax. The source's case endings are not fully printed; this is a proposed reading."]
    },
    {
      number: 37, page: 13, location: "Unit 3 · Part 5: Possessive Phrases", title: "Possessive phrases as subject and object",
      sourceText: "سمع معلم المدرسة طالب الفصل",
      learningText: "سَمِعَ مُعَلِّمُ الْمَدْرَسَةِ طَالِبَ الْفَصْلِ",
      translation: "The teacher of the school heard the student of the class.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["سَمِعَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ", "Transitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["مُعَلِّمُ", "فَاعِلٌ وَمُضَافٌ", "Doer and first term of iḍāfah", "مَرْفُوعٌ"],
        ["الْمَدْرَسَةِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["طَالِبَ", "مَفْعُولٌ بِهِ وَمُضَافٌ", "Direct object and first term of iḍāfah", "مَنْصُوبٌ"],
        ["الْفَصْلِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ]
    }
  ].map(makeShortAnalysis),
  ...[
    {
      number: 38, page: 14, location: "Unit 3 · Nested Phrases", title: "Kāna with nested personal names and iḍāfah",
      sourceText: "كان الصِّدِّيق أَبو بَكْر بن أبي قُحَافَة خليفة رسول الله ﷺ",
      learningText: "كَانَ الصِّدِّيقُ أَبُو بَكْرِ بْنُ أَبِي قُحَافَةَ رَضِيَ اللَّهُ عَنْهُ خَلِيفَةَ رَسُولِ اللَّهِ ﷺ",
      translation: "Abū Bakr al-Ṣiddīq, son of Abū Quḥāfah, may Allah be pleased with him, was the successor of the Messenger of Allah ﷺ.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ وَفِيهَا إِضَافَةٌ", sentenceLabelEn: "Nāsikh verbal sentence with nested iḍāfah",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ"],
        ["الصِّدِّيقُ", "اِسْمُ كَانَ", "Name of kāna", "مَرْفُوعٌ"],
        ["أَبُو", "بَدَلٌ / عَطْفُ بَيَانٍ وَمُضَافٌ", "Appositive and first term of iḍāfah", "مَرْفُوعٌ بِالْوَاوِ؛ مِنَ الْأَسْمَاءِ الْخَمْسَةِ"],
        ["بَكْرٍ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["بْنُ", "نَعْتٌ لِأَبِي بَكْرٍ وَمُضَافٌ", "Lineage modifier and first term of iḍāfah", "مَرْفُوعٌ؛ الْوَجْهُ مَحَلُّ مُرَاجَعَةٍ"],
        ["أَبِي", "مُضَافٌ إِلَيْهِ وَمُضَافٌ", "Second term and first term of nested iḍāfah", "مَجْرُورٌ بِالْيَاءِ؛ مِنَ الْأَسْمَاءِ الْخَمْسَةِ"],
        ["قُحَافَةَ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"],
        ["رَضِيَ اللَّهُ عَنْهُ", "جُمْلَةُ دُعَاءٍ اِعْتِرَاضِيَّةٌ", "Parenthetical supplication", "هِيَ جُمْلَةٌ فِعْلِيَّةٌ دُعَائِيَّةٌ؛ التَّفْصِيلُ خَارِجٌ عَنْ الْجُمْلَةِ الْأَصْلِيَّةِ"],
        ["خَلِيفَةَ", "خَبَرُ كَانَ وَمُضَافٌ", "Predicate of kāna and first term of iḍāfah", "مَنْصُوبٌ"],
        ["رَسُولِ", "مُضَافٌ إِلَيْهِ وَمُضَافٌ", "Second term and first term of nested iḍāfah", "مَجْرُورٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The source prints the ﷺ formula after قحافة and after رسول الله. It is retained where shown; this model places رَضِيَ اللَّهُ عَنْهُ after the lineage phrase as the visually read formula. Verify exact formula placement against the page image before release."]
    },
    {
      number: 39, page: 14, location: "Unit 3 · Nested Phrases", title: "Teaching sentence with appositive names and nested iḍāfah",
      sourceText: "عَلَّم صديقنا أحمد ابنه أحمد و بنتيه فاطمة و مريم كتاب الله القُرْآن",
      learningText: "عَلَّمَ صَدِيقُنَا أَحْمَدُ ابْنَهُ أَحْمَدَ وَبِنْتَيْهِ فَاطِمَةَ وَمَرْيَمَ كِتَابَ اللَّهِ الْقُرْآنَ",
      translation: "Our friend Aḥmad taught his son Aḥmad and his two daughters, Fāṭimah and Maryam, the Book of Allah, the Qur’an.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ مَفْعُولَيْنِ وَإِضَافَاتٍ", sentenceLabelEn: "Verbal sentence with two objects and nested iḍāfah",
      roles: [
        ["عَلَّمَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["صَدِيقُنَا", "فَاعِلٌ وَمُضَافٌ + ضَمِيرٍ مُتَّصِلٍ", "Doer with attached possessive pronoun", "صَدِيقُ مَرْفُوعٌ وَنَا فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["أَحْمَدُ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ صَدِيقِنَا", "Appositive specifying ṣadīqunā", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["ابْنَهُ", "مَفْعُولٌ بِهِ أَوَّلُ وَمُضَافٌ", "First object and first term of iḍāfah", "مَنْصُوبٌ؛ هُوَ ضَمِيرٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["أَحْمَدَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنَ الْهَاءِ", "Appositive name", "مَنْصُوبٌ عَلَى الْوَجْهَيْنِ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["بِنْتَيْهِ", "مَعْطُوفٌ عَلَى ابْنَهُ وَمُضَافٌ", "Coordinated first object and first term of iḍāfah", "مَنْصُوبٌ بِالْيَاءِ؛ هِ ضَمِيرٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["فَاطِمَةَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنَ الْهَاءِ", "Appositive name", "مَنْصُوبٌ عَلَى الْوَجْهَيْنِ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["مَرْيَمَ", "مَعْطُوفٌ عَلَى فَاطِمَةَ", "Coordinated appositive name", "مَنْصُوبٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"],
        ["كِتَابَ", "مَفْعُولٌ بِهِ ثَانٍ وَمُضَافٌ", "Second object and first term of iḍāfah", "مَنْصُوبٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["الْقُرْآنَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ كِتَابِ اللَّهِ", "Appositive naming the Book", "مَنْصُوبٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"]
      ], notes: ["The source scan reads بِنْتَيْهِ (his two daughters); vowel endings and the two-object grouping are proposed. The appositive labels are left open between بدل and عطف بيان for course-method review."]
    },
    {
      number: 40, page: 15, location: "Unit 3 · Nested Phrases", title: "Warning sentence with layered iḍāfah and adjectives",
      sourceText: "أَنْذَرَ رسول الله الصادق محمد ﷺ قَوْمه الْكَافرين قُرَيْشا عَذاب الله الشديد عَذاب جهنَّمَ",
      learningText: "أَنْذَرَ رَسُولُ اللَّهِ الصَّادِقُ مُحَمَّدٌ ﷺ قَوْمَهُ الْكَافِرِينَ قُرَيْشًا عَذَابَ اللَّهِ الشَّدِيدَ عَذَابَ جَهَنَّمَ",
      translation: "The truthful Messenger of Allah, Muḥammad ﷺ, warned his disbelieving people of Quraysh of Allah’s severe punishment—the punishment of Hell.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ مَفْعُولَيْنِ وَتَوَابِعَ", sentenceLabelEn: "Verbal sentence with two objects and modifiers",
      roles: [
        ["أَنْذَرَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["رَسُولُ", "فَاعِلٌ وَمُضَافٌ", "Doer and first term of iḍāfah", "مَرْفُوعٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["الصَّادِقُ", "نَعْتٌ لِرَسُولِ اللَّهِ", "Adjective modifying the messenger", "مَرْفُوعٌ"],
        ["مُحَمَّدٌ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["قَوْمَهُ", "مَفْعُولٌ بِهِ أَوَّلُ وَمُضَافٌ", "First object and first term of iḍāfah", "مَنْصُوبٌ؛ هُ ضَمِيرٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["الْكَافِرِينَ", "نَعْتٌ لِقَوْمِهِ", "Adjective modifying qawm", "مَنْصُوبٌ بِالْيَاءِ"],
        ["قُرَيْشًا", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ قَوْمِهِ", "Appositive specifying the people", "مَنْصُوبٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["عَذَابَ", "مَفْعُولٌ بِهِ ثَانٍ وَمُضَافٌ", "Second object and first term of iḍāfah", "مَنْصُوبٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["الشَّدِيدَ", "نَعْتٌ لِعَذَابِ اللَّهِ", "Adjective modifying the punishment", "مَنْصُوبٌ"],
        ["عَذَابَ", "بَدَلٌ / عَطْفُ بَيَانٍ وَمُضَافٌ", "Appositive and first term of iḍāfah", "مَنْصُوبٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["جَهَنَّمَ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ بِالْفَتْحَةِ عَلَى الْمَشْهُورِ"]
      ], notes: ["The attached pronoun in قَوْمَهُ and nested noun phrases are represented explicitly. Some proper-name relations may be بدل or عطف بيان; the book supplies no answer key, so review remains required."]
    },
    {
      number: 41, page: 15, location: "Unit 3 · Nested Phrases", title: "Teaching sentence with demonstratives, time, and exception",
      sourceText: "عَلَّمَ الشيخ أحمد أولئك الأولاد الصغار القرآن والسنة ليلا ونهارا ذلك الشهر إلا الوالدين المريضين",
      learningText: "عَلَّمَ الشَّيْخُ أَحْمَدُ أُولَئِكَ الْأَوْلَادَ الصِّغَارَ الْقُرْآنَ وَالسُّنَّةَ لَيْلًا وَنَهَارًا ذَلِكَ الشَّهْرَ إِلَّا الْوَالِدَيْنِ الْمَرِيضَيْنِ",
      translation: "Shaykh Aḥmad taught those young boys the Qur’an and Sunnah night and day that month, except for the two sick parents.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مُوَسَّعَةٌ", sentenceLabelEn: "Expanded verbal sentence",
      roles: [
        ["عَلَّمَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Past verb taking two objects", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["الشَّيْخُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["أَحْمَدُ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنَ الشَّيْخِ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["أُولَئِكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ أَوَّلُ", "Demonstrative as first object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["الْأَوْلَادَ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the demonstrative", "مَنْصُوبٌ"],
        ["الصِّغَارَ", "نَعْتٌ لِلْأَوْلَادِ", "Adjective modifying the boys", "مَنْصُوبٌ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["السُّنَّةَ", "مَعْطُوفٌ عَلَى الْقُرْآنِ", "Coordinated second object", "مَنْصُوبٌ"],
        ["لَيْلًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["نَهَارًا", "مَعْطُوفٌ عَلَى لَيْلًا", "Coordinated time expression", "مَنْصُوبٌ"],
        ["ذَلِكَ الشَّهْرَ", "ظَرْفُ زَمَانٍ وَبَيَانُهُ", "Time expression with demonstrative", "The role of the demonstrative phrase needs confirmation; source has no case marks."],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["الْوَالِدَيْنِ", "مُسْتَثْنًى", "Excepted noun", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"],
        ["الْمَرِيضَيْنِ", "نَعْتٌ لِلْوَالِدَيْنِ", "Adjective modifying the two parents", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"]
      ], notes: ["The source includes the phrase إِلَّا الْوَالِدَيْنِ الْمَرِيضَيْنِ even though it is semantically unexpected after the lesson recipients. It is preserved exactly and flagged for source/instructor confirmation."]
    },
    {
      number: 42, page: 16, location: "Unit 3 · Part 6: Emphatic Phrases", title: "Emphasis with nafs and repeated purpose words",
      sourceText: "تُعَلِّم الأم نفسها أولادها القرآن و الحديث و الفقه كل سبت احتسابا احتسابا",
      learningText: "تُعَلِّمُ الْأُمُّ نَفْسَهَا أَوْلَادَهَا الْقُرْآنَ وَالْحَدِيثَ وَالْفِقْهَ كُلَّ سَبْتٍ احْتِسَابًا احْتِسَابًا",
      translation: "The mother herself teaches her children the Qur’an, Hadith, and fiqh every Saturday, seeking reward, seeking reward.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["تُعَلِّمُ", "فِعْلٌ مُضَارِعٌ مُتَعَدٍّ", "Imperfect transitive verb", "مَرْفُوعٌ"],
        ["الْأُمُّ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["نَفْسَهَا", "تَوْكِيدٌ مَعْنَوِيٌّ وَمُضَافٌ", "Emphatic noun with attached pronoun", "مَنْصُوبٌ عَلَى أَنَّهُ مَفْعُولٌ بِهِ أَوَّلُ أَوْ تَابِعٌ؟ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["أَوْلَادَهَا", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ وَهَا مُضَافٌ إِلَيْهِ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ ثَانٍ / مَفْعُولٌ مُطْلَقٌ؟", "Second object / cognate expression", "The sentence's argument structure needs teacher confirmation."],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْحَدِيثَ", "مَعْطُوفٌ", "Coordinated complement", "مَنْصُوبٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْفِقْهَ", "مَعْطُوفٌ", "Coordinated complement", "مَنْصُوبٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["كُلَّ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ"],
        ["سَبْتٍ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["احْتِسَابًا", "مَفْعُولٌ لِأَجْلِهِ", "Object of purpose", "مَنْصُوبٌ"],
        ["احْتِسَابًا", "مَفْعُولٌ لِأَجْلِهِ مُكَرَّرٌ فِي الْمَصْدَرِ", "Repeated object of purpose", "Repeated exactly as printed; check whether this duplication is intentional."]
      ], notes: ["The source prints احتسابا twice in succession; both occurrences are retained, not deduplicated. The syntactic role of نَفْسَهَا and the number of objects expected after تُعَلِّمُ require instructor confirmation."]
    },
    {
      number: 43, page: 16, location: "Unit 3 · Part 6: Emphatic Phrases", title: "Multiple emphatic phrases and an exception",
      sourceText: "يُعَلِّم شيخنا جعفر تينك البنتين الصغيرتين كلتيهما القرآن والسنة كليهما أيام الأسبوع كلها إلا يوم الجمعة",
      learningText: "يُعَلِّمُ شَيْخُنَا جَعْفَرٌ تَيْنِكَ الْبِنْتَيْنِ الصَّغِيرَتَيْنِ كِلْتَيْهِمَا الْقُرْآنَ وَالسُّنَّةَ كِلَيْهِمَا أَيَّامَ الْأُسْبُوعِ كُلَّهَا إِلَّا يَوْمَ الْجُمُعَةِ",
      translation: "Our shaykh Jaʿfar teaches those two little girls, both of them, the Qur’an and Sunnah, both of them, all the days of the week, except Friday.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مُوَسَّعَةٌ", sentenceLabelEn: "Expanded verbal sentence",
      roles: [
        ["يُعَلِّمُ", "فِعْلٌ مُضَارِعٌ مُتَعَدٍّ إِلَى مَفْعُولَيْنِ", "Imperfect verb taking two objects", "مَرْفُوعٌ"],
        ["شَيْخُنَا", "فَاعِلٌ وَمُضَافٌ", "Doer and first term of iḍāfah", "مَرْفُوعٌ وَنَا فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["جَعْفَرٌ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["تَيْنِكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ أَوَّلُ", "Demonstrative as first object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["الْبِنْتَيْنِ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ تَيْنِكَ", "Appositive specifying the demonstrative", "مَنْصُوبٌ بِالْيَاءِ"],
        ["الصَّغِيرَتَيْنِ", "نَعْتٌ لِلْبِنْتَيْنِ", "Adjective modifying the two girls", "مَنْصُوبٌ بِالْيَاءِ"],
        ["كِلْتَيْهِمَا", "تَوْكِيدٌ مَعْنَوِيٌّ وَمُضَافٌ", "Dual emphatic noun with attached pronoun", "مَنْصُوبٌ بِالْيَاءِ؛ هُمَا فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["الْقُرْآنَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["السُّنَّةَ", "مَعْطُوفٌ عَلَى الْقُرْآنِ", "Coordinated second object", "مَنْصُوبٌ"],
        ["كِلَيْهِمَا", "تَوْكِيدٌ مَعْنَوِيٌّ", "Dual emphatic noun", "The attachment target of this emphasis is unclear; teacher review required."],
        ["أَيَّامَ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ"],
        ["الْأُسْبُوعِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["كُلَّهَا", "تَوْكِيدٌ مَعْنَوِيٌّ وَمُضَافٌ", "Emphatic noun with attached pronoun", "مَنْصُوبٌ عَلَى الظَّرْفِيَّةِ؛ هَا مُضَافٌ إِلَيْهِ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["يَوْمَ", "مُسْتَثْنًى وَمُضَافٌ", "Excepted noun and first term of iḍāfah", "مَنْصُوبٌ"],
        ["الْجُمُعَةِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The source gives several attached emphatic forms and their antecedents are not all unambiguous from the blank exercise alone. The proposed targets are shown as draft; exact attachment and the first dual demonstrative spelling need instructor review."]
    },
    {
      number: 44, page: 17, location: "Unit 3 · Part 7: Numeric Phrases", title: "Large number with coordinated numeral components",
      sourceText: "صَلَّى أَلْف مُسْلِم و مائة مسلمة صلاة التراويح ثلاثين ليلة",
      learningText: "صَلَّى أَلْفُ مُسْلِمٍ وَمِائَةُ مُسْلِمَةٍ صَلَاةَ التَّرَاوِيحِ ثَلَاثِينَ لَيْلَةً",
      translation: "One thousand Muslim men and one hundred Muslim women prayed the Tarāwīḥ prayer for thirty nights.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ أَعْدَادٍ وَإِضَافَةٍ", sentenceLabelEn: "Verbal sentence with numerals and iḍāfah",
      roles: [
        ["صَلَّى", "فِعْلٌ مَاضٍ لَازِمٌ", "Intransitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ الْمُقَدَّرِ عَلَى الْأَلِفِ"],
        ["أَلْفُ", "فَاعِلٌ وَمُضَافٌ", "Doer and first term of iḍāfah", "مَرْفُوعٌ"],
        ["مُسْلِمٍ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["مِائَةُ", "مَعْطُوفٌ عَلَى أَلْفٍ وَمُضَافٌ", "Coordinated numeral and first term of iḍāfah", "مَرْفُوعٌ"],
        ["مُسْلِمَةٍ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["صَلَاةَ", "مَفْعُولٌ مُطْلَقٌ / مَفْعُولٌ بِهِ", "Cognate accusative / direct object", "The relationship to صَلَّى needs instructor review."],
        ["التَّرَاوِيحِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["ثَلَاثِينَ", "ظَرْفُ زَمَانٍ / مَفْعُولٌ مُطْلَقٌ عَدَدِيٌّ", "Time expression / counted verbal noun", "مَنْصُوبٌ بِالْيَاءِ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["لَيْلَةً", "تَمْيِيزُ الْعَدَدِ", "Numeral specification", "مَنْصُوبٌ"]
      ], notes: ["The plural/numeral forms are retained from the printed exercise. The intended role for صَلَاةَ and ثَلَاثِينَ cannot be resolved from the blank answer grid alone; review required."]
    },
    {
      number: 45, page: 17, location: "Unit 3 · Part 7: Numeric Phrases", title: "Number, dual subject, and weekly time phrase",
      sourceText: "قرأت طالبة واحدة و أختها كلتاهما تسع صفحات ليالي الأسبوع كلها إلا يوم السبت",
      learningText: "قَرَأَتْ طَالِبَةٌ وَاحِدَةٌ وَأُخْتُهَا كِلْتَاهُمَا تِسْعَ صَفَحَاتٍ لَيَالِيَ الْأُسْبُوعِ كُلَّهَا إِلَّا يَوْمَ السَّبْتِ",
      translation: "One female student and her sister, both of them, read nine pages every night of the week except Saturday.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ عَدَدٍ وَتَوْكِيدٍ وَاسْتِثْنَاءٍ", sentenceLabelEn: "Verbal sentence with a numeral, emphasis, and exception",
      roles: [
        ["قَرَأَتْ", "فِعْلٌ مَاضٍ", "Past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ؛ وَالتَّاءُ لِلتَّأْنِيثِ"],
        ["طَالِبَةٌ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["وَاحِدَةٌ", "نَعْتٌ لِطَالِبَةٍ", "Adjective specifying one student", "مَرْفُوعٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["أُخْتُهَا", "مَعْطُوفٌ عَلَى الْفَاعِلِ وَمُضَافٌ", "Coordinated subject and first term of iḍāfah", "مَرْفُوعٌ؛ هَا ضَمِيرٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["كِلْتَاهُمَا", "تَوْكِيدٌ مَعْنَوِيٌّ", "Dual emphatic noun", "مَرْفُوعٌ بِالْأَلِفِ؛ هُمَا مُضَافٌ إِلَيْهِ"],
        ["تِسْعَ", "مَفْعُولٌ بِهِ وَمُضَافٌ", "Direct object and numeral", "مَنْصُوبٌ"],
        ["صَفَحَاتٍ", "مَعْدُودٌ / تَمْيِيزُ الْعَدَدِ", "Counted noun / numeral specification", "مَجْرُورٌ بِالْكَسْرَةِ"],
        ["لَيَالِيَ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ؛ مَمْنُوعٌ مِنَ الصَّرْفِ"],
        ["الْأُسْبُوعِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["كُلَّهَا", "تَوْكِيدٌ مَعْنَوِيٌّ وَمُضَافٌ", "Emphatic noun with attached pronoun", "مَنْصُوبٌ عَلَى الظَّرْفِيَّةِ؛ هَا مُضَافٌ إِلَيْهِ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["يَوْمَ", "مُسْتَثْنًى وَمُضَافٌ", "Excepted noun and first term of iḍāfah", "مَنْصُوبٌ"],
        ["السَّبْتِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The source omits case marks. The time role of ليالي and attachment of كلّها are presented as a model; confirm the book's treatment of number and the emphatic phrase."]
    },
    {
      number: 46, page: 18, location: "Unit 3 · Part 8: Prepositional Phrase", title: "Imperative with layered prepositional and time phrases",
      sourceText: "استغفروا الله ربكم من ذنوبكم كلها كل يوم و ليلة مائة مرة",
      learningText: "اسْتَغْفِرُوا اللَّهَ رَبَّكُمْ مِنْ ذُنُوبِكُمْ كُلِّهَا كُلَّ يَوْمٍ وَلَيْلَةٍ مِائَةَ مَرَّةٍ",
      translation: "Seek forgiveness from Allah, your Lord, for all your sins, every day and night, one hundred times.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ أَمْرِيَّةٌ", sentenceLabelEn: "Imperative verbal sentence",
      roles: [
        ["اسْتَغْفِرُوا", "فِعْلُ أَمْرٍ + وَاوُ الْجَمَاعَةِ", "Imperative verb with plural subject pronoun", "مَبْنِيٌّ عَلَى حَذْفِ النُّونِ؛ الْوَاوُ فَاعِلٌ"],
        ["اللَّهَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["رَبَّكُمْ", "بَدَلٌ / عَطْفُ بَيَانٍ وَمُضَافٌ", "Appositive name and first term of iḍāfah", "مَنْصُوبٌ؛ كُمْ ضَمِيرٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ"],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["ذُنُوبِكُمْ", "اِسْمٌ مَجْرُورٌ وَمُضَافٌ", "Genitive noun and first term of iḍāfah", "مَجْرُورٌ؛ كُمْ مُضَافٌ إِلَيْهِ"],
        ["كُلِّهَا", "تَوْكِيدٌ مَعْنَوِيٌّ وَمُضَافٌ", "Emphatic noun with attached pronoun", "مَجْرُورٌ تَابِعٌ لِلْمُضَافِ إِلَيْهِ؛ هَا مُضَافٌ إِلَيْهِ"],
        ["كُلَّ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ"],
        ["يَوْمٍ", "مُضَافٌ إِلَيْهِ وَمُضَافٌ", "Second term and first term of nested iḍāfah", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["لَيْلَةٍ", "مَعْطُوفٌ عَلَى يَوْمٍ", "Coordinated term of time", "مَجْرُورٌ"],
        ["مِائَةَ", "ظَرْفٌ عَدَدِيٌّ / مَفْعُولٌ مُطْلَقٌ", "Numerical time expression / counted verbal noun", "مَنْصُوبٌ؛ تَعْلِيقُهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["مَرَّةٍ", "تَمْيِيزٌ / مُضَافٌ إِلَيْهِ", "Count specification / genitive complement", "The intended construction needs review against the printed marks."]
      ], notes: ["The workbook's source grid leaves all case endings open. The exact attachment of مِائَةَ مَرَّةٍ and the role of كُلِّهَا are proposed analyses, not source answer-key material."]
    },
    {
      number: 47, page: 18, location: "Unit 3 · Part 8: Prepositional Phrase", title: "Passive resurrection sentence with prepositional phrases",
      sourceText: "يبعث الناس كلهم المسلمون و الكافرون و المشركون يوم القيامة من قبورهم للحساب",
      learningText: "يُبْعَثُ النَّاسُ كُلُّهُمُ الْمُسْلِمُونَ وَالْكَافِرُونَ وَالْمُشْرِكُونَ يَوْمَ الْقِيَامَةِ مِنْ قُبُورِهِمْ لِلْحِسَابِ",
      translation: "All people—the Muslims, disbelievers, and polytheists—will be resurrected from their graves on the Day of Resurrection for the reckoning.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مَبْنِيَّةٌ لِلْمَجْهُولِ", sentenceLabelEn: "Passive verbal sentence",
      roles: [
        ["يُبْعَثُ", "فِعْلٌ مُضَارِعٌ مَبْنِيٌّ لِلْمَجْهُولِ", "Passive imperfect verb", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["النَّاسُ", "نَائِبُ فَاعِلٍ", "Deputy subject", "مَرْفُوعٌ"],
        ["كُلُّهُمْ", "تَوْكِيدٌ مَعْنَوِيٌّ", "Emphatic noun", "مَرْفُوعٌ تَابِعٌ لِلنَّاسِ؛ هُمْ مُضَافٌ إِلَيْهِ"],
        ["الْمُسْلِمُونَ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive group label", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْكَافِرُونَ", "مَعْطُوفٌ", "Coordinated group label", "مَرْفُوعٌ بِالْوَاوِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْمُشْرِكُونَ", "مَعْطُوفٌ", "Coordinated group label", "مَرْفُوعٌ بِالْوَاوِ"],
        ["يَوْمَ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ"],
        ["الْقِيَامَةِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["قُبُورِهِمْ", "اِسْمٌ مَجْرُورٌ وَمُضَافٌ", "Genitive noun and first term of iḍāfah", "مَجْرُورٌ؛ هُمْ مُضَافٌ إِلَيْهِ"],
        ["لِـ", "حَرْفُ جَرٍّ وَتَعْلِيلٍ", "Preposition of purpose", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْحِسَابِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"]
      ], notes: ["The source does not mark the voice on يبعث. The passive vowelization يُبْعَثُ is proposed from the sentence meaning and context; confirm this reading before release."]
    },
    {
      number: 48, page: 19, location: "Unit 3 · Part 8: Prepositional Phrase", title: "Coordinated subjects with emphasis and a means phrase",
      sourceText: "ملأ هذا الرجل الصالح و تلك المرأة الصالحة كلاهما ميزانهم بالعمل الصالح",
      learningText: "مَلَأَ هَذَا الرَّجُلُ الصَّالِحُ وَتِلْكَ الْمَرْأَةُ الصَّالِحَةُ كِلَاهُمَا مِيزَانَهُمْ بِالْعَمَلِ الصَّالِحِ",
      translation: "This righteous man and that righteous woman, both of them, filled their scale through righteous deeds.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ فَاعِلٍ مَعْطُوفٍ", sentenceLabelEn: "Verbal sentence with coordinated subjects",
      roles: [
        ["مَلَأَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ", "Transitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["هَذَا", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ رَفْعٍ فَاعِلٌ", "Demonstrative functioning as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["الرَّجُلُ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the demonstrative", "مَرْفُوعٌ"],
        ["الصَّالِحُ", "نَعْتٌ لِلرَّجُلِ", "Adjective modifying al-rajul", "مَرْفُوعٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["تِلْكَ", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ رَفْعٍ", "Demonstrative in coordinated subject phrase", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["الْمَرْأَةُ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the demonstrative", "مَرْفُوعٌ"],
        ["الصَّالِحَةُ", "نَعْتٌ لِلْمَرْأَةِ", "Adjective modifying al-marʾah", "مَرْفُوعٌ"],
        ["كِلَاهُمَا", "تَوْكِيدٌ مَعْنَوِيٌّ", "Dual emphatic noun", "مَرْفُوعٌ بِالْأَلِفِ؛ هُمَا مُضَافٌ إِلَيْهِ"],
        ["مِيزَانَهُمْ", "مَفْعُولٌ بِهِ وَمُضَافٌ", "Direct object and first term of iḍāfah", "مَنْصُوبٌ؛ هُمْ مُضَافٌ إِلَيْهِ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْعَمَلِ", "اِسْمٌ مَجْرُورٌ وَمُضَافٌ", "Genitive noun and first term of iḍāfah", "مَجْرُورٌ"],
        ["الصَّالِحِ", "نَعْتٌ لِلْعَمَلِ", "Adjective modifying al-ʿamal", "مَجْرُورٌ"]
      ], notes: ["The antecedent of the attached pronoun in ميزانهم is printed with a masculine plural suffix even though the subject is two people. It is preserved as printed; review the intended reading and plural referent."]
    },
    {
      number: 49, page: 19, location: "Unit 3 · Part 8: Prepositional Phrase", title: "Appositive phrase with place, time, and manner",
      sourceText: "يطوف ضيوف الرحمن الحجاج الكرام ببيت الله الكعبة ليلا و نهارا بالخشوع و التواضع",
      learningText: "يَطُوفُ ضُيُوفُ الرَّحْمَنِ الْحُجَّاجُ الْكِرَامُ بِبَيْتِ اللَّهِ الْكَعْبَةِ لَيْلًا وَنَهَارًا بِالْخُشُوعِ وَالتَّوَاضُعِ",
      translation: "The honored pilgrims, guests of the Most Merciful, circumambulate the House of Allah—the Kaʿbah—night and day with humility and modesty.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ إِضَافَةٍ وَجَارٍّ وَمَجْرُورٍ", sentenceLabelEn: "Verbal sentence with iḍāfah and prepositional phrases",
      roles: [
        ["يَطُوفُ", "فِعْلٌ مُضَارِعٌ لَازِمٌ", "Intransitive imperfect verb", "مَرْفُوعٌ"],
        ["ضُيُوفُ", "فَاعِلٌ وَمُضَافٌ", "Doer and first term of iḍāfah", "مَرْفُوعٌ"],
        ["الرَّحْمَنِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["الْحُجَّاجُ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the guests", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["الْكِرَامُ", "نَعْتٌ لِلْحُجَّاجِ", "Adjective modifying the pilgrims", "مَرْفُوعٌ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["بَيْتِ", "اِسْمٌ مَجْرُورٌ وَمُضَافٌ", "Genitive noun and first term of iḍāfah", "مَجْرُورٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["الْكَعْبَةِ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ بَيْتِ اللَّهِ", "Appositive name in the genitive phrase", "مَجْرُورٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["لَيْلًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["نَهَارًا", "مَعْطُوفٌ عَلَى لَيْلًا", "Coordinated time expression", "مَنْصُوبٌ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْخُشُوعِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["التَّوَاضُعِ", "مَعْطُوفٌ عَلَى الْخُشُوعِ", "Coordinated genitive noun", "مَجْرُورٌ"]
      ], notes: ["The relationship between الْكَعْبَةِ and بَيْتِ اللَّهِ is modeled as an appositive inside the genitive phrase; confirm the expected label in the book's method."]
    },
    {
      number: 50, page: 20, location: "Unit 3 · Part 8: Prepositional Phrase", title: "Passive verb with a prepositional phrase and time",
      sourceText: "يحشر بجهنم يوم القيامة",
      learningText: "يُحْشَرُ بِجَهَنَّمَ يَوْمَ الْقِيَامَةِ",
      translation: "He will be gathered in Hell on the Day of Resurrection.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مَبْنِيَّةٌ لِلْمَجْهُولِ", sentenceLabelEn: "Passive verbal sentence",
      roles: [
        ["يُحْشَرُ", "فِعْلٌ مُضَارِعٌ مَبْنِيٌّ لِلْمَجْهُولِ", "Passive imperfect verb", "مَرْفُوعٌ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["جَهَنَّمَ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"],
        ["يَوْمَ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ"],
        ["الْقِيَامَةِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The source has no vowel marks or stated subject. Passive voice is a proposed reading; the referent of the omitted نائب الفاعل is not supplied in this isolated phrase."]
    },
    {
      number: 51, page: 20, location: "Unit 3 · Supplement", title: "Feeding verb with a possessive phrase and instrument",
      sourceText: "يطعم هذا الشاب الصالح أمه العجوز بيده",
      learningText: "يُطْعِمُ هَذَا الشَّابُّ الصَّالِحُ أُمَّهُ الْعَجُوزَ بِيَدِهِ",
      translation: "This righteous young man feeds his elderly mother with his hand.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["يُطْعِمُ", "فِعْلٌ مُضَارِعٌ مُتَعَدٍّ", "Imperfect transitive verb", "مَرْفُوعٌ"],
        ["هَذَا", "اِسْمُ إِشَارَةٍ فِي مَحَلِّ رَفْعٍ فَاعِلٌ", "Demonstrative functioning as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["الشَّابُّ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the demonstrative", "مَرْفُوعٌ"],
        ["الصَّالِحُ", "نَعْتٌ لِلشَّابِّ", "Adjective modifying al-shābb", "مَرْفُوعٌ"],
        ["أُمَّهُ", "مَفْعُولٌ بِهِ وَمُضَافٌ", "Direct object and first term of iḍāfah", "مَنْصُوبٌ؛ هُ مُضَافٌ إِلَيْهِ"],
        ["الْعَجُوزَ", "نَعْتٌ لِلْأُمِّ", "Adjective modifying the mother", "مَنْصُوبٌ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["يَدِهِ", "اِسْمٌ مَجْرُورٌ وَمُضَافٌ", "Genitive noun and first term of iḍāfah", "مَجْرُورٌ؛ هِ مُضَافٌ إِلَيْهِ"]
      ]
    },
    {
      number: 52, page: 21, location: "Unit 3 · Supplement", title: "Creation sentence with appositives and prepositional phrases",
      sourceText: "خلق الله ربنا أبا البشر آدم عليه السلام من طين وعدونا إبليس من نار",
      learningText: "خَلَقَ اللَّهُ رَبُّنَا أَبَا الْبَشَرِ آدَمَ عَلَيْهِ السَّلَامُ مِنْ طِينٍ وَعَدُوَّنَا إِبْلِيسَ مِنْ نَارٍ",
      translation: "Our Lord Allah created Adam, the father of humanity, from clay, and our enemy Iblīs from fire.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ وَفِيهَا إِضَافَةٌ", sentenceLabelEn: "Verbal sentence with coordination and iḍāfah",
      roles: [
        ["خَلَقَ", "فِعْلٌ مَاضٍ مُتَعَدٍّ", "Transitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["اللَّهُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["رَبُّنَا", "بَدَلٌ / عَطْفُ بَيَانٍ وَمُضَافٌ", "Appositive and first term of iḍāfah", "مَرْفُوعٌ؛ نَا مُضَافٌ إِلَيْهِ"],
        ["أَبَا", "بَدَلٌ / عَطْفُ بَيَانٍ وَمُضَافٌ", "Appositive and first term of iḍāfah", "مَنْصُوبٌ بِالْأَلِفِ؛ مِنَ الْأَسْمَاءِ الْخَمْسَةِ"],
        ["الْبَشَرِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["آدَمَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ أَبِي الْبَشَرِ", "Appositive name", "مَنْصُوبٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["عَلَيْهِ السَّلَامُ", "جُمْلَةُ دُعَاءٍ اِعْتِرَاضِيَّةٌ", "Parenthetical supplicatory phrase", "خَارِجَ الْجُمْلَةِ الْأَصْلِيَّةِ"],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["طِينٍ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["عَدُوَّنَا", "مَعْطُوفٌ وَمُضَافٌ", "Coordinated noun and first term of iḍāfah", "مَنْصُوبٌ؛ نَا مُضَافٌ إِلَيْهِ"],
        ["إِبْلِيسَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ عَدُوِّنَا", "Appositive name", "مَنْصُوبٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["نَارٍ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"]
      ], notes: ["The two prepositional phrases are associated with the two coordinated created beings in the proposed translation. The exact attachment and appositive labels require instructor review."]
    },
    {
      number: 53, page: 21, location: "Unit 3 · Supplement", title: "Purchase metaphor with source and exchange phrases",
      sourceText: "اشترى الله من المؤمنين و المؤمنات أنفسهم بالجنة و المغفرة",
      learningText: "اشْتَرَى اللَّهُ مِنَ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ أَنْفُسَهُمْ بِالْجَنَّةِ وَالْمَغْفِرَةِ",
      translation: "Allah has purchased from the believing men and women their selves in exchange for Paradise and forgiveness.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ جَارٍّ وَمَجْرُورٍ", sentenceLabelEn: "Verbal sentence with prepositional phrases",
      roles: [
        ["اشْتَرَى", "فِعْلٌ مَاضٍ", "Past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ الْمُقَدَّرِ عَلَى الْأَلِفِ"],
        ["اللَّهُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْمُؤْمِنِينَ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ بِالْيَاءِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْمُؤْمِنَاتِ", "مَعْطُوفٌ عَلَى الْمُؤْمِنِينَ", "Coordinated genitive noun", "مَجْرُورٌ بِالْكَسْرَةِ"],
        ["أَنْفُسَهُمْ", "مَفْعُولٌ بِهِ وَمُضَافٌ", "Direct object and first term of iḍāfah", "مَنْصُوبٌ؛ هُمْ مُضَافٌ إِلَيْهِ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْجَنَّةِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْمَغْفِرَةِ", "مَعْطُوفٌ عَلَى الْجَنَّةِ", "Coordinated genitive noun", "مَجْرُورٌ"]
      ], notes: ["The semantic role of the بِـ phrase is interpreted as exchange/price; the workbook does not provide a gloss or solution, so this attachment is a model for review."]
    },
    {
      number: 55, page: 22, location: "Unit 4 · Section 1 · Part 1: Khabar", title: "Nominal sentence with two embedded predicate clauses",
      sourceText: "حبيبنا محمد ﷺ أبوه عبد الله بن عبد المطلب و أمه آمنة بنت وهب",
      learningText: "حَبِيبُنَا مُحَمَّدٌ ﷺ أَبُوهُ عَبْدُ اللَّهِ بْنُ عَبْدِ الْمُطَّلِبِ وَأُمُّهُ آمِنَةُ بِنْتُ وَهْبٍ",
      translation: "Our beloved Muḥammad ﷺ—his father was ʿAbd Allāh ibn ʿAbd al-Muṭṭalib, and his mother was Āminah bint Wahb.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَخَبَرُهَا جُمْلَتَانِ اسْمِيَّتَانِ", sentenceLabelEn: "Nominal sentence with two nominal predicate clauses",
      roles: [
        ["حَبِيبُنَا", "مُبْتَدَأٌ وَمُضَافٌ", "Subject and first term of iḍāfah", "مَرْفُوعٌ؛ نَا مُضَافٌ إِلَيْهِ"],
        ["مُحَمَّدٌ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["أَبُوهُ عَبْدُ اللَّهِ بْنُ عَبْدِ الْمُطَّلِبِ", "جُمْلَةٌ اسْمِيَّةٌ فِي مَحَلِّ رَفْعٍ خَبَرٌ", "Nominal sentence functioning as predicate", "أَبُوهُ مُبْتَدَأٌ؛ عَبْدُ اللَّهِ خَبَرٌ وَسِلْسِلَةُ إِضَافَةٍ"],
        ["وَأُمُّهُ آمِنَةُ بِنْتُ وَهْبٍ", "جُمْلَةٌ اسْمِيَّةٌ مَعْطُوفَةٌ", "Coordinated nominal sentence", "أُمُّهُ مُبْتَدَأٌ؛ آمِنَةُ خَبَرٌ؛ بِنْتُ وَهْبٍ تَابِعٌ وَإِضَافَةٌ"]
      ], notes: ["The embedded names and iḍāfah chains are kept grouped here to avoid assigning unsupported case labels to every interior word. This is a draft overview; expand the groups into token-level subtrees after instructor review.", "The honorific ﷺ is retained from the source and not parsed as a sentence constituent."]
    },
    {
      number: 56, page: 23, location: "Unit 4 · Section 1 · Part 1: Khabar", title: "Kāna with a verbal sentence as predicate",
      sourceText: "كان نبينا محمد ﷺ يحسن إلى الضعفاء و الفقراء إحسانا",
      learningText: "كَانَ نَبِيُّنَا مُحَمَّدٌ ﷺ يُحْسِنُ إِلَى الضُّعَفَاءِ وَالْفُقَرَاءِ إِحْسَانًا",
      translation: "Our Prophet Muḥammad ﷺ used to show kindness to the weak and the poor.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ خَبَرُهَا جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Kāna sentence with a verbal-clause predicate",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ"],
        ["نَبِيُّنَا", "اِسْمُ كَانَ وَمُضَافٌ", "Name of kāna and first term of iḍāfah", "مَرْفُوعٌ؛ نَا مُضَافٌ إِلَيْهِ"],
        ["مُحَمَّدٌ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["يُحْسِنُ إِلَى الضُّعَفَاءِ وَالْفُقَرَاءِ إِحْسَانًا", "جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ نَصْبٍ خَبَرُ كَانَ", "Verbal clause functioning as predicate of kāna", "يُحْسِنُ فِعْلٌ؛ فَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ؛ إِلَى جَارٌّ وَمَجْرُورٌ؛ إِحْسَانًا مَفْعُولٌ مُطْلَقٌ"]
      ], notes: ["The clause is grouped because the source exercise targets the predicate function; a later pass should expand its individual particles and words into nested nodes.", "The honorific ﷺ is preserved and excluded from the grammatical sentence."]
    },
    {
      number: 59, page: 25, location: "Unit 4 · Section 1 · Part 3: Ḥāl", title: "Two nominal sentences with circumstantial and time expressions",
      sourceText: "هم يكفرون بالله و اليوم الآخر مستكبرين و هو خلقهم أول مرة",
      learningText: "هُمْ يَكْفُرُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ مُسْتَكْبِرِينَ وَهُوَ خَلَقَهُمْ أَوَّلَ مَرَّةٍ",
      translation: "They disbelieve in Allah and the Last Day arrogantly, while He created them the first time.",
      sentenceLabelAr: "جُمْلَتَانِ اسْمِيَّتَانِ مَعْطُوفَةٌ إِحْدَاهُمَا عَلَى الْأُخْرَى", sentenceLabelEn: "Two coordinated nominal sentences",
      roles: [
        ["هُمْ", "ضَمِيرٌ مُنْفَصِلٌ فِي مَحَلِّ رَفْعٍ مُبْتَدَأٌ", "Independent pronoun as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["يَكْفُرُونَ", "فِعْلٌ مُضَارِعٌ وَفَاعِلُهُ وَاوُ الْجَمَاعَةِ", "Imperfect verb with plural subject", "مَرْفُوعٌ بِثُبُوتِ النُّونِ؛ الْجُمْلَةُ خَبَرُ هُمْ"],
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["اللَّهِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْيَوْمِ", "مَعْطُوفٌ وَمُضَافٌ", "Coordinated noun and first term of iḍāfah", "مَجْرُورٌ"],
        ["الْآخِرِ", "نَعْتٌ لِلْيَوْمِ", "Adjective modifying al-yawm", "مَجْرُورٌ"],
        ["مُسْتَكْبِرِينَ", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ بِالْيَاءِ؛ صَاحِبُ الْحَالِ الْوَاوُ عَلَى الْأَظْهَرِ"],
        ["وَ", "حَرْفُ عَطْفٍ / اسْتِئْنَافٍ", "Conjunction / resumption particle", "The clause relationship needs source-method review."],
        ["هُوَ", "مُبْتَدَأٌ", "Subject of a nominal sentence", "مَرْفُوعٌ مَحَلًّا"],
        ["خَلَقَهُمْ", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرٌ وَمَفْعُولٌ بِهِ", "Verbal clause as predicate; attached object pronoun", "خَلَقَ فِعْلٌ؛ هُمْ مَفْعُولٌ بِهِ"],
        ["أَوَّلَ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Adverbial of time and first term of iḍāfah", "مَنْصُوبٌ"],
        ["مَرَّةٍ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The source leaves the voice and the connection between the two clauses unmarked. The first clause is parsed as a nominal sentence with a verbal khabar; review the ḥāl attachment and conjunction reading."]
    },
    {
      number: 60, page: 25, location: "Unit 4 · Section 1 · Part 3: Ḥāl", title: "Inna and ka-anna clauses with future negation",
      sourceText: "إِن هؤلاء الغافلين يعصون الله كأنهم يعيشون دائما و لن يموتوا أبدا",
      learningText: "إِنَّ هَؤُلَاءِ الْغَافِلِينَ يَعْصُونَ اللَّهَ كَأَنَّهُمْ يَعِيشُونَ دَائِمًا وَلَنْ يَمُوتُوا أَبَدًا",
      translation: "Indeed, these heedless people disobey Allah as though they live forever and will never die.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ تَضَمَّنَتْ جُمَلًا فِعْلِيَّةً", sentenceLabelEn: "Inna sentence containing verbal clauses",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["هَؤُلَاءِ", "اِسْمُ إِنَّ", "Noun of inna", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["الْغَافِلِينَ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the demonstrative", "مَنْصُوبٌ بِالْيَاءِ"],
        ["يَعْصُونَ اللَّهَ", "جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ رَفْعٍ خَبَرُ إِنَّ", "Verbal clause as predicate of inna", "يَعْصُونَ فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ اللَّهَ مَفْعُولٌ بِهِ"],
        ["كَأَنَّ", "حَرْفُ تَشْبِيهٍ وَنَصْبٍ", "Resemblance and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["هُمْ", "ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ نَصْبٍ اِسْمُ كَأَنَّ", "Attached pronoun as noun of ka-anna", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["يَعِيشُونَ دَائِمًا", "جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ رَفْعٍ خَبَرُ كَأَنَّ", "Verbal clause as predicate of ka-anna", "يَعِيشُونَ فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ دَائِمًا حَالٌ/ظَرْفٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["لَنْ", "حَرْفُ نَفْيٍ وَنَصْبٍ وَاسْتِقْبَالٍ", "Future negation and subjunctive particle", "يَنْصِبُ الْفِعْلَ الْمُضَارِعَ"],
        ["يَمُوتُوا", "فِعْلٌ مُضَارِعٌ مَنْصُوبٌ", "Subjunctive imperfect verb", "مَنْصُوبٌ بِحَذْفِ النُّونِ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ"],
        ["أَبَدًا", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"]
      ], notes: ["The verb marks and word order are proposed from the visible sentence. The attachment of كَأَنَّ to the first clause and classification of دَائِمًا need course review."]
    },
    {
      number: 61, page: 26, location: "Unit 4 · Section 1 · Part 4: Naʿt", title: "Supplication with coordinated relative clauses",
      sourceText: "إني أعوذ بك من علم لا ينفع و من نفس لا تشبع و من قلب لا يخشع و من دعوة لا تسمع",
      learningText: "إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ وَمِنْ نَفْسٍ لَا تَشْبَعُ وَمِنْ قَلْبٍ لَا يَخْشَعُ وَمِنْ دَعْوَةٍ لَا تُسْمَعُ",
      translation: "Indeed, I seek refuge in You from knowledge that does not benefit, from a self that is not satisfied, from a heart that is not humble, and from a supplication that is not heard.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ وَفِيهَا جُمَلٌ وَصْفِيَّةٌ", sentenceLabelEn: "Inna sentence with descriptive clauses",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["يَاءُ الْمُتَكَلِّمِ", "ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ نَصْبٍ اِسْمُ إِنَّ", "First-person attached pronoun as noun of inna", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["أَعُوذُ بِكَ", "جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ رَفْعٍ خَبَرُ إِنَّ", "Verbal clause as predicate of inna", "أَعُوذُ فِعْلٌ وَفَاعِلُهُ أَنَا؛ بِكَ جَارٌّ وَمَجْرُورٌ"],
        ["مِنْ عِلْمٍ", "حَرْفُ جَرٍّ وَاسْمٌ مَجْرُورٌ", "Preposition and genitive noun", "الْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِأَعُوذُ"],
        ["لَا يَنْفَعُ", "جُمْلَةٌ فِعْلِيَّةٌ صِفَةٌ لِعِلْمٍ", "Verbal clause modifying ʿilm", "لَا نَافِيَةٌ؛ يَنْفَعُ مُضَارِعٌ؛ فَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ"],
        ["وَمِنْ نَفْسٍ لَا تَشْبَعُ", "جَارٌّ وَمَجْرُورٌ وَجُمْلَةٌ وَصْفِيَّةٌ", "Coordinated prepositional phrase with descriptive clause", "تَتَّبِعُ نَظِيرَهَا فِي الْبِنْيَةِ"],
        ["وَمِنْ قَلْبٍ لَا يَخْشَعُ", "جَارٌّ وَمَجْرُورٌ وَجُمْلَةٌ وَصْفِيَّةٌ", "Coordinated prepositional phrase with descriptive clause", "تَتَّبِعُ نَظِيرَهَا فِي الْبِنْيَةِ"],
        ["وَمِنْ دَعْوَةٍ لَا تُسْمَعُ", "جَارٌّ وَمَجْرُورٌ وَجُمْلَةٌ وَصْفِيَّةٌ", "Coordinated prepositional phrase with descriptive clause", "تُسْمَعُ مُضَارِعٌ مَبْنِيٌّ لِلْمَجْهُولِ؛ الْجُمْلَةُ صِفَةٌ لِدَعْوَةٍ"]
      ], notes: ["The workbook uses this long practice sentence to combine prepositional phrases and modifiers. Repeated clause groups are kept intact here; expand into individual particles and words after the teacher confirms the intended scope."]
    },
    {
      number: 62, page: 27, location: "Unit 4 · Section 1 · Part 5: Maʿṭūf", title: "Inna sentence with coordinated verbal predicates",
      sourceText: "إن المشركين يسجدون للأصنام و يعبدونها و قد نحتوها بأيديهم",
      learningText: "إِنَّ الْمُشْرِكِينَ يَسْجُدُونَ لِلْأَصْنَامِ وَيَعْبُدُونَهَا وَقَدْ نَحَتُوهَا بِأَيْدِيهِمْ",
      translation: "Indeed, the polytheists prostrate to idols, worship them, and have carved them with their own hands.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ وَخَبَرُهَا جُمَلٌ فِعْلِيَّةٌ", sentenceLabelEn: "Inna sentence with coordinated verbal predicates",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["الْمُشْرِكِينَ", "اِسْمُ إِنَّ", "Noun of inna", "مَنْصُوبٌ بِالْيَاءِ"],
        ["يَسْجُدُونَ لِلْأَصْنَامِ", "جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ رَفْعٍ خَبَرُ إِنَّ", "Verbal clause functioning as predicate", "يَسْجُدُونَ فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ لِلْأَصْنَامِ جَارٌّ وَمَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["يَعْبُدُونَهَا", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "يَعْبُدُونَ فِعْلٌ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ؛ هَا مَفْعُولٌ بِهِ"],
        ["وَ", "حَرْفُ عَطْفٍ / اسْتِئْنَافٍ", "Conjunction / resumption particle", "رَبْطُ الْجُمْلَةِ يَحْتَاجُ مُرَاجَعَةً"],
        ["قَدْ نَحَتُوهَا بِأَيْدِيهِمْ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "قَدْ حَرْفٌ؛ نَحَتُوا فِعْلٌ وَفَاعِلٌ؛ هَا مَفْعُولٌ بِهِ؛ بِأَيْدِيهِمْ جَارٌّ وَمَجْرُورٌ"]
      ], notes: ["The question tests conjunctions within a long sentence. Repeated internal clause elements are grouped here; break them into individual word nodes after the textbook's expected clause-level labels are reviewed."]
    },
    {
      number: 63, page: 28, location: "Unit 4 · Section 1 · Part 6: Muḍāf ilayh", title: "Birth narrative with nested time and place phrases",
      sourceText: "ولدت آمنة بنت وهب محمدا ﷺ سنة هاجم أبرهة مكة مع الفيل و قد مات أبوه قبل ذلك بيثرب و هو يرجع من الشام إلى مكة",
      learningText: "وَلَدَتْ آمِنَةُ بِنْتُ وَهْبٍ مُحَمَّدًا ﷺ سَنَةَ هَاجَمَ أَبْرَهَةُ مَكَّةَ مَعَ الْفِيلِ وَقَدْ مَاتَ أَبُوهُ قَبْلَ ذَلِكَ بِيَثْرِبَ وَهُوَ يَرْجِعُ مِنَ الشَّامِ إِلَى مَكَّةَ",
      translation: "Āminah bint Wahb gave birth to Muḥammad ﷺ in the year Abraha attacked Makkah with the elephant; his father had died before that in Yathrib while returning from Syria to Makkah.",
      sentenceLabelAr: "جُمْلَاتٌ فِعْلِيَّةٌ مُتَعَاطِفَةٌ وَظُرُوفٌ مُرَكَّبَةٌ", sentenceLabelEn: "Coordinated verbal clauses with nested adverbials",
      roles: [
        ["وَلَدَتْ", "فِعْلٌ مَاضٍ وَتَاءُ التَّأْنِيثِ", "Past verb with feminine marker", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["آمِنَةُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["بِنْتُ وَهْبٍ", "بَدَلٌ / نَعْتٌ وَإِضَافَةٌ", "Lineage phrase and iḍāfah", "بِنْتُ تَابِعٌ مَرْفُوعٌ؛ وَهْبٍ مُضَافٌ إِلَيْهِ"],
        ["مُحَمَّدًا", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["سَنَةَ هَاجَمَ أَبْرَهَةُ مَكَّةَ مَعَ الْفِيلِ", "ظَرْفُ زَمَانٍ وَجُمْلَةٌ فِي الْإِضَافَةِ", "Time expression containing a verbal clause", "سَنَةَ ظَرْفٌ وَمُضَافٌ؛ تَفْصِيلُ جُمْلَةِ هَاجَمَ مَحَلُّ مُرَاجَعَةٍ"],
        ["وَقَدْ مَاتَ أَبُوهُ قَبْلَ ذَلِكَ بِيَثْرِبَ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ مَعَ ظُرُوفٍ", "Coordinated verbal clause with time and place", "مَاتَ فِعْلٌ؛ أَبُوهُ فَاعِلٌ؛ قَبْلَ ظَرْفٌ؛ بِيَثْرِبَ جَارٌّ وَمَجْرُورٌ"],
        ["وَهُوَ يَرْجِعُ مِنَ الشَّامِ إِلَى مَكَّةَ", "جُمْلَةٌ اسْمِيَّةٌ وَخَبَرُهَا جُمْلَةٌ فِعْلِيَّةٌ", "Nominal clause with a verbal predicate", "هُوَ مُبْتَدَأٌ؛ يَرْجِعُ خَبَرٌ؛ مِنَ الشَّامِ وَإِلَى مَكَّةَ جَارٌّ وَمَجْرُورٌ"]
      ], notes: ["This source item has several nested clauses and depends on case endings the exercise asks the student to supply. The group-level breakdown is a scaffold, not a complete per-token answer; verify exact spelling, phrase boundaries, and syntactic attachments before release.", "The honorific ﷺ remains in the source sequence and is not parsed."]
    },
    {
      number: 64, page: 28, location: "Unit 4 · Section 1 · Part 6: Muḍāf ilayh", title: "Emotional response with time and circumstance clauses",
      sourceText: "فرح الأب فرحا شديدا لما رأى ابنه جالسا في الصف الأول خلف الإمام و قد سبقه إلى المسجد",
      learningText: "فَرِحَ الْأَبُ فَرَحًا شَدِيدًا لَمَّا رَأَى ابْنَهُ جَالِسًا فِي الصَّفِّ الْأَوَّلِ خَلْفَ الْإِمَامِ وَقَدْ سَبَقَهُ إِلَى الْمَسْجِدِ",
      translation: "The father was very happy when he saw his son sitting in the first row behind the imam, having arrived at the mosque before him.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ تَتَضَمَّنُ جُمْلَةً زَمَنِيَّةً وَحَالًا", sentenceLabelEn: "Verbal sentence containing a temporal clause and ḥāl",
      roles: [
        ["فَرِحَ", "فِعْلٌ مَاضٍ لَازِمٌ", "Intransitive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["الْأَبُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["فَرَحًا", "مَفْعُولٌ مُطْلَقٌ", "Cognate accusative", "مَنْصُوبٌ"],
        ["شَدِيدًا", "نَعْتٌ لِفَرَحًا", "Adjective modifying faraḥan", "مَنْصُوبٌ"],
        ["لَمَّا رَأَى ابْنَهُ", "ظَرْفٌ وَجُمْلَةٌ فِعْلِيَّةٌ", "Temporal expression and verbal clause", "رَأَى فِعْلٌ؛ فَاعِلُهُ مُسْتَتِرٌ؛ ابْنَهُ مَفْعُولٌ بِهِ وَمُضَافٌ"],
        ["جَالِسًا", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ؛ صَاحِبُ الْحَالِ ابْنُهُ"],
        ["فِي الصَّفِّ الْأَوَّلِ", "جَارٌّ وَمَجْرُورٌ وَنَعْتٌ", "Prepositional phrase with adjective", "فِي حَرْفُ جَرٍّ؛ الصَّفِّ اسْمٌ مَجْرُورٌ وَمُضَافٌ؛ الْأَوَّلِ مُضَافٌ إِلَيْهِ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["خَلْفَ الْإِمَامِ", "ظَرْفُ مَكَانٍ وَإِضَافَةٌ", "Place expression and iḍāfah", "خَلْفَ ظَرْفٌ وَمُضَافٌ؛ الْإِمَامِ مُضَافٌ إِلَيْهِ"],
        ["وَقَدْ سَبَقَهُ إِلَى الْمَسْجِدِ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "سَبَقَ فِعْلٌ؛ فَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ؛ هُ مَفْعُولٌ بِهِ؛ إِلَى الْمَسْجِدِ جَارٌّ وَمَجْرُورٌ"]
      ], notes: ["The final clause's subject and the exact attachment of the temporal clause need review. Roles are grouped where the source has nested syntax; a per-word expansion remains to be reviewed."]
    },
    {
      number: 65, page: 29, location: "Unit 4 · Section 1 · Part 6: Muḍāf ilayh", title: "Conditional-style Qur’anic clause with coordinated verbs",
      sourceText: "إذا فعلوا فاحشة أو ظلموا أنفسهم ذكروا الله فاستغفروا لذنوبهم",
      learningText: "إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ",
      translation: "When they commit an immoral deed or wrong themselves, they remember Allah and seek forgiveness for their sins.",
      sentenceLabelAr: "أُسْلُوبٌ شَرْطِيٌّ بِإِذَا وَجُمَلٌ فِعْلِيَّةٌ", sentenceLabelEn: "Conditional-style construction with idhā",
      roles: [
        ["إِذَا", "ظَرْفٌ لِمَا يُسْتَقْبَلُ مُتَضَمِّنٌ مَعْنَى الشَّرْطِ", "Future time expression carrying conditional meaning", "مَبْنِيٌّ"],
        ["فَعَلُوا", "فِعْلٌ مَاضٍ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ", "Past verb with plural subject", "مَبْنِيٌّ عَلَى الضَّمِّ"],
        ["فَاحِشَةً", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["أَوْ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["ظَلَمُوا أَنْفُسَهُمْ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "ظَلَمُوا فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ أَنْفُسَهُمْ مَفْعُولٌ بِهِ وَمُضَافٌ"],
        ["ذَكَرُوا اللَّهَ", "جَوَابُ إِذَا", "Response clause", "ذَكَرُوا فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ اللَّهَ مَفْعُولٌ بِهِ"],
        ["فَـ", "حَرْفُ عَطْفٍ / تَعْقِيبٍ", "Conjunction / sequence particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["اسْتَغْفَرُوا", "فِعْلٌ مَاضٍ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ", "Past verb with plural subject", "مَبْنِيٌّ عَلَى الضَّمِّ"],
        ["لِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["ذُنُوبِهِمْ", "اِسْمٌ مَجْرُورٌ وَمُضَافٌ", "Genitive noun and first term of iḍāfah", "مَجْرُورٌ؛ هِمْ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The source uses Qur’anic framing marks around the clause. The cited Arabic is transcribed from the printed line; verify its full vocalization and exact orthography directly against the scan before presenting it as a teaching text."]
    },
    {
      number: 66, page: 29, location: "Unit 4 · Section 1 · Part 6: Muḍāf ilayh", title: "Seeing a passive participle phrase with time and place",
      sourceText: "ترى المجرمين يومئذ مقرنين في الأصفاد",
      learningText: "تَرَى الْمُجْرِمِينَ يَوْمَئِذٍ مُقَرَّنِينَ فِي الْأَصْفَادِ",
      translation: "You will see the criminals that Day chained in shackles.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["تَرَى", "فِعْلٌ مُضَارِعٌ مُتَعَدٍّ", "Imperfect transitive verb", "مَرْفُوعٌ بِالضَّمَّةِ الْمُقَدَّرَةِ"],
        ["الْمُجْرِمِينَ", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ بِالْيَاءِ"],
        ["يَوْمَئِذٍ", "ظَرْفُ زَمَانٍ وَإِضَافَةٌ", "Time expression with iḍāfah", "مَنْصُوبٌ؛ إِذٍ مُضَافٌ إِلَيْهِ"],
        ["مُقَرَّنِينَ", "مَفْعُولٌ بِهِ ثَانٍ / حَالٌ", "Second object / circumstantial accusative", "The role depends on how ترى is taught here; review required."],
        ["فِي", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْأَصْفَادِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"]
      ], notes: ["The source is a Qur’anic excerpt. The case and role of مُقَرَّنِينَ require the workbook's intended treatment; verify the transcription and vocalization against the printed verse before release."]
    },
    {
      number: 67, page: 30, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Qul clause with inna and emphatic kull",
      sourceText: "قل إن الأمر كله لله",
      learningText: "قُلْ إِنَّ الْأَمْرَ كُلَّهُ لِلَّهِ",
      translation: "Say: Indeed, the whole matter belongs to Allah.",
      sentenceLabelAr: "مَقُولُ الْقَوْلِ جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Quoted nominal sentence governed by inna",
      roles: [
        ["قُلْ", "فِعْلُ أَمْرٍ وَفَاعِلُهُ مُسْتَتِرٌ", "Imperative verb with implied subject", "الْفَاعِلُ أَنْتَ"],
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["الْأَمْرَ", "اِسْمُ إِنَّ", "Noun of inna", "مَنْصُوبٌ"],
        ["كُلَّهُ", "تَوْكِيدٌ مَعْنَوِيٌّ وَمُضَافٌ", "Emphatic noun with attached pronoun", "مَنْصُوبٌ تَابِعٌ لِلْأَمْرِ؛ هُ مُضَافٌ إِلَيْهِ"],
        ["لِلَّهِ", "جَارٌّ وَمَجْرُورٌ فِي مَحَلِّ رَفْعٍ خَبَرُ إِنَّ", "Prepositional predicate of inna", "اللَّامُ حَرْفُ جَرٍّ؛ اللَّهِ اسْمٌ مَجْرُورٌ"]
      ], notes: ["The source frames this expression as an example of al-ẓarf al-mustaqarr; the prepositional phrase is shown as the predicate in the proposed parse."]
    },
    {
      number: 68, page: 30, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Inna with a preposed prepositional predicate",
      sourceText: "إن في كتاب الله و سنة رسوله ﷺ و سنة أصحابه هدى و نورا مبينا",
      learningText: "إِنَّ فِي كِتَابِ اللَّهِ وَسُنَّةِ رَسُولِهِ ﷺ وَسُنَّةِ أَصْحَابِهِ هُدًى وَنُورًا مُبِينًا",
      translation: "Indeed, in the Book of Allah, the Sunnah of His Messenger ﷺ, and the Sunnah of his Companions are guidance and clear light.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ خَبَرُهَا مُقَدَّمٌ", sentenceLabelEn: "Inna sentence with a preposed predicate",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["فِي", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["كِتَابِ اللَّهِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "مُتَعَلِّقٌ بِالْخَبَرِ الْمُقَدَّمِ"],
        ["وَسُنَّةِ رَسُولِهِ", "مَعْطُوفٌ مَجْرُورٌ وَإِضَافَةٌ", "Coordinated genitive iḍāfah", "سُنَّةِ مَعْطُوفٌ؛ رَسُولِ مُضَافٌ إِلَيْهِ؛ هِ مُضَافٌ إِلَيْهِ"],
        ["وَسُنَّةِ أَصْحَابِهِ", "مَعْطُوفٌ مَجْرُورٌ وَإِضَافَةٌ", "Coordinated genitive iḍāfah", "تَتْبَعُ مَا قَبْلَهَا"],
        ["هُدًى", "اِسْمُ إِنَّ مُؤَخَّرٌ", "Postposed noun of inna", "مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["نُورًا", "مَعْطُوفٌ عَلَى هُدًى", "Coordinated noun of inna", "مَنْصُوبٌ"],
        ["مُبِينًا", "نَعْتٌ لِنُورًا", "Adjective modifying nūran", "مَنْصُوبٌ"]
      ], notes: ["The source's word order and the plural prepositional phrase are retained. The role and agreement of هُدًى and نُورًا, and the exact boundaries of the preposed khabar, need review against the exercise's intended model.", "The honorific ﷺ is retained and excluded from syntax."]
    },
    {
      number: 69, page: 31, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Conditional time expression and two inna clauses",
      sourceText: "إذا أصابت المسلمين مصيبة قالوا إنا لله و إنا إليه راجعون",
      learningText: "إِذَا أَصَابَتِ الْمُسْلِمِينَ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
      translation: "When a calamity befalls the Muslims, they say: Indeed, we belong to Allah, and indeed, to Him we return.",
      sentenceLabelAr: "ظَرْفٌ شَرْطِيٌّ وَجَوَابُهُ جُمْلَتَانِ اسْمِيَّتَانِ", sentenceLabelEn: "Conditional time expression with quoted nominal clauses",
      roles: [
        ["إِذَا", "ظَرْفٌ مُتَضَمِّنٌ مَعْنَى الشَّرْطِ", "Time expression carrying conditional meaning", "مَبْنِيٌّ"],
        ["أَصَابَتِ", "فِعْلٌ مَاضٍ وَتَاءُ التَّأْنِيثِ", "Past verb with feminine marker", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["الْمُسْلِمِينَ", "مَفْعُولٌ بِهِ مُقَدَّمٌ", "Preposed direct object", "مَنْصُوبٌ بِالْيَاءِ"],
        ["مُصِيبَةٌ", "فَاعِلٌ مُؤَخَّرٌ", "Postposed subject", "مَرْفُوعٌ"],
        ["قَالُوا", "جَوَابُ إِذَا", "Response clause", "قَالُوا فِعْلٌ مَاضٍ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ"],
        ["إِنَّا لِلَّهِ", "جُمْلَةٌ اسْمِيَّةٌ مَقُولُ الْقَوْلِ", "First quoted nominal clause", "إِنَّ وَنَا اسْمُهَا؛ لِلَّهِ خَبَرُهَا الْمُقَدَّمُ"],
        ["وَإِنَّا إِلَيْهِ رَاجِعُونَ", "جُمْلَةٌ اسْمِيَّةٌ مَعْطُوفَةٌ", "Coordinated nominal clause", "إِلَيْهِ خَبَرٌ مُقَدَّمٌ؛ رَاجِعُونَ اسْمٌ مُؤَخَّرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"]
      ], notes: ["This wording corresponds to a well-known Qur’anic phrase; verify every letter and mark against the workbook scan before public use. The word order and case labels are still draft."]
    },
    {
      number: 70, page: 31, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Lā of genus negation with a lineage phrase",
      sourceText: "لا نبي بعد رسولنا محمد بن عبد الله ﷺ",
      learningText: "لَا نَبِيَّ بَعْدَ رَسُولِنَا مُحَمَّدِ بْنِ عَبْدِ اللَّهِ ﷺ",
      translation: "There is no prophet after our Messenger Muḥammad ibn ʿAbd Allāh ﷺ.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْفِيَّةٌ بِلَا النَّافِيَةِ لِلْجِنْسِ", sentenceLabelEn: "Nominal sentence with lā of genus negation",
      roles: [
        ["لَا", "لَا النَّافِيَةُ لِلْجِنْسِ", "Lā of genus negation", "تَعْمَلُ عَمَلَ إِنَّ"],
        ["نَبِيَّ", "اِسْمُ لَا", "Noun of lā", "مَبْنِيٌّ عَلَى الْفَتْحِ فِي مَحَلِّ نَصْبٍ"],
        ["بَعْدَ", "ظَرْفُ زَمَانٍ وَمُضَافٌ", "Time expression and first term of iḍāfah", "مَنْصُوبٌ وَهُوَ خَبَرُ لَا"],
        ["رَسُولِنَا", "مُضَافٌ إِلَيْهِ وَمُضَافٌ", "Second term and first term of iḍāfah", "مَجْرُورٌ؛ نَا مُضَافٌ إِلَيْهِ"],
        ["مُحَمَّدِ", "بَدَلٌ / عَطْفُ بَيَانٍ وَمُضَافٌ", "Appositive name and first term of lineage iḍāfah", "مَجْرُورٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["بْنِ", "نَعْتٌ وَمُضَافٌ", "Lineage modifier and first term of iḍāfah", "مَجْرُورٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["عَبْدِ اللَّهِ", "إِضَافَةٌ", "Nested iḍāfah", "عَبْدِ مُضَافٌ؛ اللَّهِ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The honorific ﷺ is retained. The role of بَعْدَ as the predicate of lā follows a common analysis; verify it against the source lesson's terminology."]
    },
    {
      number: 71, page: 32, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Request with coordinated prepositional phrases",
      sourceText: "نسأل الله العافية في الدين و الدنيا",
      learningText: "نَسْأَلُ اللَّهَ الْعَافِيَةَ فِي الدِّينِ وَالدُّنْيَا",
      translation: "We ask Allah for well-being in religion and in this world.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Verbal sentence",
      roles: [
        ["نَسْأَلُ", "فِعْلٌ مُضَارِعٌ وَفَاعِلُهُ نَحْنُ", "Imperfect verb with implied first-person plural subject", "مَرْفُوعٌ"],
        ["اللَّهَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["الْعَافِيَةَ", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["فِي", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الدِّينِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الدُّنْيَا", "مَعْطُوفٌ عَلَى الدِّينِ", "Coordinated genitive noun", "مَجْرُورٌ بِكَسْرَةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ"]
      ], notes: ["The source exercises the noun phrase after فِي. The assignment of two objects to نَسْأَلُ should be checked against the workbook's transitivity convention."]
    },
    {
      number: 72, page: 32, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Temporal clause with destination and purpose phrases",
      sourceText: "لما ذهبت إلى مكة للعمرة سألت الله بيتا في الجنة",
      learningText: "لَمَّا ذَهَبْتُ إِلَى مَكَّةَ لِلْعُمْرَةِ سَأَلْتُ اللَّهَ بَيْتًا فِي الْجَنَّةِ",
      translation: "When I went to Makkah for ʿUmrah, I asked Allah for a house in Paradise.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ تَتَضَمَّنُ ظَرْفًا وَجَوَابَهُ", sentenceLabelEn: "Verbal sentence containing a temporal clause and response",
      roles: [
        ["لَمَّا", "ظَرْفُ زَمَانٍ", "Temporal expression", "مَبْنِيٌّ"],
        ["ذَهَبْتُ", "فِعْلٌ مَاضٍ وَتَاءُ الْفَاعِلِ", "Past verb with attached first-person subject", "التَّاءُ فَاعِلٌ"],
        ["إِلَى", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["مَكَّةَ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"],
        ["لِـ", "حَرْفُ جَرٍّ وَتَعْلِيلٍ", "Preposition indicating purpose", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْعُمْرَةِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"],
        ["سَأَلْتُ", "جَوَابُ لَمَّا وَتَاءُ الْفَاعِلِ", "Response verb with attached first-person subject", "مَبْنِيٌّ عَلَى السُّكُونِ"],
        ["اللَّهَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object", "مَنْصُوبٌ"],
        ["بَيْتًا", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object", "مَنْصُوبٌ"],
        ["فِي", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الْجَنَّةِ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ"]
      ], notes: ["The source does not fully vocalize the subject suffix in ذهبت and سألت. First-person singular is proposed from the English gloss; confirm before release."]
    },
    {
      number: 73, page: 33, location: "Unit 4 · Section 1 · Supplement: al-Ẓarf al-Mustaqarr", title: "Relational phrases of place",
      sourceText: "الرجل من مكة مع الرجل الذي من قباء و رجل من المدينة",
      learningText: "الرَّجُلُ مِنْ مَكَّةَ مَعَ الرَّجُلِ الَّذِي مِنْ قُبَاءٍ وَرَجُلٌ مِنَ الْمَدِينَةِ",
      translation: "The man from Makkah is with the man who is from Qubāʾ and a man from Madinah.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَخَبَرُهَا ظُرُوفٌ مُسْتَقِرَّةٌ", sentenceLabelEn: "Nominal sentence with relational prepositional phrases",
      roles: [
        ["الرَّجُلُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"],
        ["مِنْ مَكَّةَ", "جَارٌّ وَمَجْرُورٌ خَبَرٌ مُسْتَقِرٌّ", "Relational prepositional predicate", "مِنْ حَرْفُ جَرٍّ؛ مَكَّةَ اسْمٌ مَجْرُورٌ بِالْفَتْحَةِ"],
        ["مَعَ الرَّجُلِ", "ظَرْفٌ وَإِضَافَةٌ", "Adverbial relation and iḍāfah", "مَعَ خَبَرٌ مُحْتَمَلٌ وَمُضَافٌ؛ الرَّجُلِ مُضَافٌ إِلَيْهِ"],
        ["الَّذِي مِنْ قُبَاءٍ", "اِسْمٌ مَوْصُولٌ وَصِلَةٌ", "Relative pronoun with clause", "صِلَةُ الْمَوْصُولِ جَارٌّ وَمَجْرُورٌ"],
        ["وَرَجُلٌ مِنَ الْمَدِينَةِ", "جُمْلَةٌ مَعْطُوفَةٌ / اِسْتِئْنَافِيَّةٌ", "Coordinated or resumed nominal phrase", "الرَّبْطُ وَالْخَبَرُ الْمَحْذُوفُ غَيْرُ مُبَيَّنَيْنِ فِي النَّصِّ"]
      ], notes: ["The source is an intentionally fragmentary phrase exercise. The final وَرَجُلٌ may begin a second clause with an omitted predicate; the source does not supply that predicate. Do not infer or add it without teacher confirmation."]
    },
    {
      number: 74, page: 34, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Commands expressed through two coordinated verbs",
      sourceText: "إن الله يأمركم بإقامة الصلاة و إيتاء الزكاة و ينهاكم عن الإشراك بالله و أكل أموال الناس بالباطل",
      learningText: "إِنَّ اللَّهَ يَأْمُرُكُمْ بِإِقَامَةِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ وَيَنْهَاكُمْ عَنِ الْإِشْرَاكِ بِاللَّهِ وَأَكْلِ أَمْوَالِ النَّاسِ بِالْبَاطِلِ",
      translation: "Indeed, Allah commands you to establish prayer and give zakāh, and forbids you from associating partners with Allah and consuming people’s wealth wrongfully.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ خَبَرُهَا جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Inna sentence with a coordinated verbal predicate",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["اللَّهَ", "اِسْمُ إِنَّ", "Noun of inna", "مَنْصُوبٌ"],
        ["يَأْمُرُكُمْ", "فِعْلٌ مُضَارِعٌ وَمَفْعُولٌ بِهِ", "Imperfect verb with attached object pronoun", "مَرْفُوعٌ؛ كُمْ مَفْعُولٌ بِهِ"],
        ["بِإِقَامَةِ الصَّلَاةِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "بِـ حَرْفُ جَرٍّ؛ إِقَامَةِ مَجْرُورٌ وَمُضَافٌ؛ الصَّلَاةِ مُضَافٌ إِلَيْهِ"],
        ["وَإِيتَاءِ الزَّكَاةِ", "مَعْطُوفٌ مَجْرُورٌ وَإِضَافَةٌ", "Coordinated genitive iḍāfah", "إِيتَاءِ مَعْطُوفٌ عَلَى إِقَامَةِ؛ الزَّكَاةِ مُضَافٌ إِلَيْهِ"],
        ["وَيَنْهَاكُمْ", "فِعْلٌ مُضَارِعٌ مَعْطُوفٌ وَمَفْعُولٌ بِهِ", "Coordinated imperfect verb with object pronoun", "يَنْهَى فِعْلٌ مَرْفُوعٌ؛ كُمْ مَفْعُولٌ بِهِ"],
        ["عَنِ الْإِشْرَاكِ", "حَرْفُ جَرٍّ وَمَجْرُورٌ", "Preposition and genitive verbal noun", "مُتَعَلِّقٌ بِيَنْهَى"],
        ["بِاللَّهِ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِالْإِشْرَاكِ"],
        ["وَأَكْلِ أَمْوَالِ النَّاسِ", "مَعْطُوفٌ مَجْرُورٌ وَإِضَافَةٌ", "Coordinated genitive iḍāfah", "أَكْلِ مَعْطُوفٌ عَلَى الْإِشْرَاكِ؛ أَمْوَالِ وَالنَّاسِ مُضَافٌ إِلَيْهِ مُتَسَلْسِلٌ"],
        ["بِالْبَاطِلِ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِالْأَكْلِ"]
      ], notes: ["The source is a standalone practice sentence. Several attachments are grouped as nested phrases; expand them into a fully nested tree after review."]
    },
    {
      number: 75, page: 35, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Passive prohibition with coordinated prepositional phrases",
      sourceText: "نهي المسلمون و المسلمات عن الشرك بالله و عقوق الوالدين و شرب الخمر أم الخبائث",
      learningText: "نُهِيَ الْمُسْلِمُونَ وَالْمُسْلِمَاتُ عَنِ الشِّرْكِ بِاللَّهِ وَعُقُوقِ الْوَالِدَيْنِ وَشُرْبِ الْخَمْرِ أُمِّ الْخَبَائِثِ",
      translation: "Muslim men and women were forbidden from associating partners with Allah, mistreating parents, and drinking wine, the mother of evils.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مَبْنِيَّةٌ لِلْمَجْهُولِ", sentenceLabelEn: "Passive verbal sentence",
      roles: [
        ["نُهِيَ", "فِعْلٌ مَاضٍ مَبْنِيٌّ لِلْمَجْهُولِ", "Passive past verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["الْمُسْلِمُونَ", "نَائِبُ فَاعِلٍ", "Deputy subject", "مَرْفُوعٌ بِالْوَاوِ"],
        ["وَ", "حَرْفُ عَطْفٍ", "Conjunction particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["الْمُسْلِمَاتُ", "مَعْطُوفٌ عَلَى نَائِبِ الْفَاعِلِ", "Coordinated deputy subject", "مَرْفُوعٌ بِالضَّمَّةِ"],
        ["عَنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["الشِّرْكِ بِاللَّهِ", "اِسْمٌ مَجْرُورٌ وَإِضَافَةٌ/جَارٌّ وَمَجْرُورٌ", "Genitive verbal noun with dependent phrase", "الشِّرْكِ مَجْرُورٌ؛ بِاللَّهِ جَارٌّ وَمَجْرُورٌ"],
        ["وَعُقُوقِ الْوَالِدَيْنِ", "مَعْطُوفٌ مَجْرُورٌ وَإِضَافَةٌ", "Coordinated genitive iḍāfah", "عُقُوقِ مَعْطُوفٌ؛ الْوَالِدَيْنِ مُضَافٌ إِلَيْهِ"],
        ["وَشُرْبِ الْخَمْرِ", "مَعْطُوفٌ مَجْرُورٌ وَإِضَافَةٌ", "Coordinated genitive iḍāfah", "شُرْبِ مَعْطُوفٌ؛ الْخَمْرِ مُضَافٌ إِلَيْهِ"],
        ["أُمِّ الْخَبَائِثِ", "بَدَلٌ / عَطْفُ بَيَانٍ وَإِضَافَةٌ", "Appositive phrase and iḍāfah", "أُمِّ تَابِعٌ لِلْخَمْرِ عَلَى الْوَجْهِ الْمُقْتَرَحِ؛ الْخَبَائِثِ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The source prints نهي without vowels, so passive نُهِيَ and the resulting نائب الفاعل are proposed. Confirm the source wording and intended voice before release."]
    },
    {
      number: 76, page: 35, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Motion verb with multiple circumstances and purpose",
      sourceText: "يذهب الشيخ الضيف إلى المسجد ماشيا على قدميه خاشعا لربه ابتغاء رحمة ربه و ثوابه",
      learningText: "يَذْهَبُ الشَّيْخُ الضَّيْفُ إِلَى الْمَسْجِدِ مَاشِيًا عَلَى قَدَمَيْهِ خَاشِعًا لِرَبِّهِ ابْتِغَاءَ رَحْمَةِ رَبِّهِ وَثَوَابِهِ",
      translation: "The guest shaykh goes to the mosque walking on his feet, humbly toward his Lord, seeking his Lord’s mercy and reward.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ ذَاتُ أَحْوَالٍ وَمَفْعُولٍ لِأَجْلِهِ", sentenceLabelEn: "Verbal sentence with ḥāl phrases and an object of purpose",
      roles: [
        ["يَذْهَبُ", "فِعْلٌ مُضَارِعٌ لَازِمٌ", "Intransitive imperfect verb", "مَرْفُوعٌ"],
        ["الشَّيْخُ", "فَاعِلٌ", "Doer / subject of the verb", "مَرْفُوعٌ"],
        ["الضَّيْفُ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive noun", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["إِلَى الْمَسْجِدِ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِيَذْهَبُ"],
        ["مَاشِيًا", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ؛ صَاحِبُ الْحَالِ الشَّيْخُ"],
        ["عَلَى قَدَمَيْهِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with dual noun", "قَدَمَيْهِ مُثَنًّى مَجْرُورٌ بِالْيَاءِ؛ هِ مُضَافٌ إِلَيْهِ"],
        ["خَاشِعًا", "حَالٌ ثَانِيَةٌ", "Second circumstantial accusative", "مَنْصُوبٌ"],
        ["لِرَبِّهِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "مُتَعَلِّقٌ بِخَاشِعًا عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["ابْتِغَاءَ", "مَفْعُولٌ لِأَجْلِهِ وَمُضَافٌ", "Object of purpose and first term of iḍāfah", "مَنْصُوبٌ"],
        ["رَحْمَةِ رَبِّهِ", "إِضَافَةٌ مُتَسَلْسِلَةٌ", "Nested iḍāfah", "رَحْمَةِ مُضَافٌ إِلَيْهِ لِابْتِغَاءَ وَمُضَافٌ؛ رَبِّهِ مُضَافٌ إِلَيْهِ"],
        ["وَثَوَابِهِ", "مَعْطُوفٌ مَجْرُورٌ وَمُضَافٌ", "Coordinated genitive noun and iḍāfah", "مَعْطُوفٌ عَلَى رَحْمَةِ؛ هِ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The exact referent of the attached pronouns and whether الضيف is an adjective or appositive are proposed. Confirm the instructor's intended distinctions."]
    },
    {
      number: 77, page: 36, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Inna with layered adjectival and circumstantial predicates",
      sourceText: "إن المدينة المنورة محبوب صاحبها عظيم فضلها طيب ترابها منعم ظلالها مرجو الموت بها",
      learningText: "إِنَّ الْمَدِينَةَ الْمُنَوَّرَةَ مَحْبُوبٌ صَاحِبُهَا عَظِيمٌ فَضْلُهَا طَيِّبٌ تُرَابُهَا مُنْعَمٌ ظِلَالُهَا مَرْجُوٌّ الْمَوْتُ بِهَا",
      translation: "Indeed, the illuminated city is beloved, its virtue is great, its soil is good, its shade is abundant, and death there is hoped for.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ تَتْبَعُهَا جُمَلٌ وَصْفِيَّةٌ", sentenceLabelEn: "Inna sentence followed by descriptive nominal clauses",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["الْمَدِينَةَ الْمُنَوَّرَةَ", "اِسْمُ إِنَّ وَنَعْتٌ", "Noun of inna with adjective", "الْمَدِينَةَ مَنْصُوبٌ؛ الْمُنَوَّرَةَ نَعْتٌ مَنْصُوبٌ"],
        ["مَحْبُوبٌ صَاحِبُهَا", "خَبَرٌ وَجُمْلَةٌ اسْمِيَّةٌ", "Predicate with nominal clause", "The relation between محبوب and صاحبها needs source-method review."],
        ["عَظِيمٌ فَضْلُهَا", "جُمْلَةٌ اسْمِيَّةٌ وَصْفِيَّةٌ", "Descriptive nominal clause", "عَظِيمٌ خَبَرٌ مُقَدَّمٌ؛ فَضْلُهَا مُبْتَدَأٌ مُؤَخَّرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["طَيِّبٌ تُرَابُهَا", "جُمْلَةٌ اسْمِيَّةٌ وَصْفِيَّةٌ", "Descriptive nominal clause", "طَيِّبٌ خَبَرٌ مُقَدَّمٌ؛ تُرَابُهَا مُبْتَدَأٌ مُؤَخَّرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["مُنْعَمٌ ظِلَالُهَا", "جُمْلَةٌ اسْمِيَّةٌ وَصْفِيَّةٌ", "Descriptive nominal clause", "مُنْعَمٌ خَبَرٌ مُقَدَّمٌ؛ ظِلَالُهَا مُبْتَدَأٌ مُؤَخَّرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["مَرْجُوٌّ الْمَوْتُ بِهَا", "جُمْلَةٌ اسْمِيَّةٌ وَصْفِيَّةٌ", "Descriptive nominal clause", "مَرْجُوٌّ خَبَرٌ مُقَدَّمٌ؛ الْمَوْتُ مُبْتَدَأٌ مُؤَخَّرٌ؛ بِهَا مُتَعَلِّقٌ بِمَرْجُوٍّ"]
      ], notes: ["This sentence contains several compressed nominal clauses. The page's source text is retained, but the case endings and boundaries are difficult to infer from the blank grid alone. Treat every clause relationship here as a draft and obtain instructor review."]
    },
    {
      number: 78, page: 36, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Kāna with coordinated adjectival predicates",
      sourceText: "كان حبيبنا و حبيب ربنا محمد ﷺ دائم الفكر طويل الصمت شديد الحياء",
      learningText: "كَانَ حَبِيبُنَا وَحَبِيبُ رَبِّنَا مُحَمَّدٌ ﷺ دَائِمَ الْفِكْرِ طَوِيلَ الصَّمْتِ شَدِيدَ الْحَيَاءِ",
      translation: "Our beloved and the beloved of our Lord, Muḥammad ﷺ, was constant in thought, long in silence, and strong in modesty.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَاسِخَةٌ وَخَبَرٌ مُرَكَّبٌ", sentenceLabelEn: "Kāna sentence with coordinated predicate phrases",
      roles: [
        ["كَانَ", "فِعْلٌ مَاضٍ نَاسِخٌ", "Past nāsikh verb", "فِعْلٌ نَاقِصٌ"],
        ["حَبِيبُنَا", "اِسْمُ كَانَ وَمُضَافٌ", "Name of kāna and first term of iḍāfah", "مَرْفُوعٌ؛ نَا مُضَافٌ إِلَيْهِ"],
        ["وَحَبِيبُ رَبِّنَا", "مَعْطُوفٌ مَرْفُوعٌ وَإِضَافَةٌ", "Coordinated name with nested iḍāfah", "حَبِيبُ مَعْطُوفٌ؛ رَبِّنَا مُضَافٌ إِلَيْهِ"],
        ["مُحَمَّدٌ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive name", "مَرْفُوعٌ؛ الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["دَائِمُ الْفِكْرِ", "خَبَرُ كَانَ وَإِضَافَةٌ", "Predicate of kāna with iḍāfah", "دَائِمُ مَرْفُوعٌ وَمُضَافٌ؛ الْفِكْرِ مُضَافٌ إِلَيْهِ"],
        ["طَوِيلُ الصَّمْتِ", "خَبَرٌ ثَانٍ / نَعْتٌ وَإِضَافَةٌ", "Second predicate / adjective with iḍāfah", "The relation among the predicates needs review."],
        ["شَدِيدُ الْحَيَاءِ", "خَبَرٌ ثَالِثٌ / نَعْتٌ وَإِضَافَةٌ", "Third predicate / adjective with iḍāfah", "The relation among the predicates needs review."]
      ], notes: ["The honorific ﷺ is preserved. The source prints a sequence of descriptive phrases but does not mark whether these are coordinated khabar phrases or modifiers; review required."]
    },
    {
      number: 79, page: 37, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Nominal sentence with an iḍāfah predicate",
      sourceText: "الكتاب النافع خير جليس",
      learningText: "الْكِتَابُ النَّافِعُ خَيْرُ جَلِيسٍ",
      translation: "A beneficial book is the best companion.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Nominal sentence",
      roles: [
        ["الْكِتَابُ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ"],
        ["النَّافِعُ", "نَعْتٌ لِلْكِتَابِ", "Adjective modifying al-kitāb", "مَرْفُوعٌ"],
        ["خَيْرُ", "خَبَرٌ وَمُضَافٌ", "Predicate and first term of iḍāfah", "مَرْفُوعٌ"],
        ["جَلِيسٍ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ]
    },
    {
      number: 80, page: 37, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Reported speech with nested nominal predicate",
      sourceText: "قال إبليس لله أنا مستكبر خير من آدم",
      learningText: "قَالَ إِبْلِيسُ لِلَّهِ: أَنَا مُسْتَكْبِرٌ خَيْرٌ مِنْ آدَمَ",
      translation: "Iblīs said to Allah, “I am arrogant, better than Adam.”",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ وَمَقُولُ الْقَوْلِ جُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Verbal reporting clause with a quoted nominal sentence",
      roles: [
        ["قَالَ", "فِعْلٌ مَاضٍ", "Past reporting verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["إِبْلِيسُ", "فَاعِلٌ", "Speaker / subject", "مَرْفُوعٌ"],
        ["لِلَّهِ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "The phrase’s attachment to قَالَ is source-method dependent."],
        ["أَنَا", "مُبْتَدَأٌ", "Subject of the quoted nominal sentence", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["مُسْتَكْبِرٌ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"],
        ["خَيْرٌ", "خَبَرٌ ثَانٍ / نَعْتٌ", "Second predicate / adjective", "The intended relation is ambiguous in the source; review required."],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["آدَمَ", "اِسْمٌ مَجْرُورٌ", "Genitive noun", "مَجْرُورٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"]
      ], notes: ["The source omits punctuation and case marks. This translation and the word لله are transcribed from the scan; the quoted content and case relations require teacher review before it is treated as an answer key."]
    },
    {
      number: 81, page: 37, location: "Unit 4 · Section 1 · Verbal Phrase", title: "Comparative nominal sentence with verbal-noun phrases",
      sourceText: "قراءة الكتاب مرتين أنفع من قراءة كتابين",
      learningText: "قِرَاءَةُ الْكِتَابِ مَرَّتَيْنِ أَنْفَعُ مِنْ قِرَاءَةِ كِتَابَيْنِ",
      translation: "Reading a book twice is more beneficial than reading two books.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ ذَاتُ إِضَافَةٍ وَتَفْضِيلٍ", sentenceLabelEn: "Nominal sentence with iḍāfah and comparison",
      roles: [
        ["قِرَاءَةُ", "مُبْتَدَأٌ وَمَصْدَرٌ وَمُضَافٌ", "Verbal noun as subject and first term of iḍāfah", "مَرْفُوعٌ"],
        ["الْكِتَابِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"],
        ["مَرَّتَيْنِ", "ظَرْفٌ عَدَدِيٌّ", "Adverbial indicating number of repetitions", "مَنْصُوبٌ بِالْيَاءِ"],
        ["أَنْفَعُ", "خَبَرٌ وَاسْمُ تَفْضِيلٍ", "Predicate and elative adjective", "مَرْفُوعٌ"],
        ["مِنْ", "حَرْفُ جَرٍّ", "Preposition of comparison", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["قِرَاءَةِ", "اِسْمٌ مَجْرُورٌ وَمَصْدَرٌ وَمُضَافٌ", "Genitive verbal noun and first term of iḍāfah", "مَجْرُورٌ"],
        ["كِتَابَيْنِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ بِالْيَاءِ؛ مُثَنًّى"]
      ], notes: ["The case and role of مَرَّتَيْنِ are proposed; verify whether the textbook labels this as a time adverbial or another numeral phrase."]
    },
    {
      number: 83, page: 39, location: "Unit 4 · Section 2 · Part 1", title: "Qul with a preposed relational phrase",
      sourceText: "قُلْ مَا عِنْدَ اللَّهِ خَيْرٌ مِنَ اللَّهْوِ وَمِنَ التِّجَارَةِ",
      learningText: "قُلْ مَا عِنْدَ اللَّهِ خَيْرٌ مِنَ اللَّهْوِ وَمِنَ التِّجَارَةِ",
      translation: "Say: What is with Allah is better than amusement and trade.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ وَمَقُولُ الْقَوْلِ جُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Imperative reporting clause with a nominal quote",
      roles: [
        ["قُلْ", "فِعْلُ أَمْرٍ وَفَاعِلُهُ مُسْتَتِرٌ", "Imperative verb with implied subject", "الْفَاعِلُ أَنْتَ"],
        ["مَا", "اِسْمٌ مَوْصُولٌ مُبْتَدَأٌ", "Relative pronoun functioning as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["عِنْدَ اللَّهِ", "ظَرْفٌ وَإِضَافَةٌ", "Adverbial relation with iḍāfah", "عِنْدَ خَبَرٌ مُقَدَّمٌ مُحْتَمَلٌ وَمُضَافٌ؛ اللَّهِ مُضَافٌ إِلَيْهِ"],
        ["خَيْرٌ", "خَبَرٌ مُؤَخَّرٌ", "Postposed predicate", "مَرْفُوعٌ"],
        ["مِنَ اللَّهْوِ", "حَرْفُ جَرٍّ وَاسْمٌ مَجْرُورٌ", "Prepositional comparison phrase", "مُتَعَلِّقٌ بِخَيْرٍ"],
        ["وَمِنَ التِّجَارَةِ", "جَارٌّ وَمَجْرُورٌ مَعْطُوفٌ", "Coordinated prepositional phrase", "مَعْطُوفٌ عَلَى الْجَارِّ وَالْمَجْرُورِ الْأَوَّلِ"]
      ], notes: ["The workbook's printed marks are retained as closely as readable from the scan. The phrase ما عند الله and the relation of خير need review against the original page and the lesson's analysis conventions."]
    },
    {
      number: 84, page: 40, location: "Unit 4 · Section 2 · Part 1", title: "Inna with a preposed prepositional predicate and embedded clause",
      sourceText: "إِنَّ فِي اخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَمَا خَلَقَ اللَّهُ فِي السَّمَاوَاتِ وَالْأَرْضِ لَآيَاتٍ لِقَوْمٍ يَتَّقُونَ",
      learningText: "إِنَّ فِي اخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَمَا خَلَقَ اللَّهُ فِي السَّمَاوَاتِ وَالْأَرْضِ لَآيَاتٍ لِقَوْمٍ يَتَّقُونَ",
      translation: "Indeed, in the alternation of night and day and what Allah created in the heavens and earth are signs for people who are mindful.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ ذَاتُ خَبَرٍ مُقَدَّمٍ", sentenceLabelEn: "Inna sentence with preposed predicate",
      roles: [
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["فِي اخْتِلَافِ اللَّيْلِ وَالنَّهَارِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "خَبَرٌ مُقَدَّمٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["وَمَا خَلَقَ اللَّهُ فِي السَّمَاوَاتِ وَالْأَرْضِ", "جُمْلَةٌ مَوْصُولَةٌ مَعْطُوفَةٌ", "Coordinated relative clause", "مَا اِسْمٌ مَوْصُولٌ؛ خَلَقَ فِعْلٌ؛ اللَّهُ فَاعِلٌ؛ فِي السَّمَاوَاتِ وَالْأَرْضِ جَارٌّ وَمَجْرُورٌ"],
        ["لَآيَاتٍ", "اِسْمُ إِنَّ مُؤَخَّرٌ", "Postposed noun of inna", "مَنْصُوبٌ بِالْكَسْرَةِ لِأَنَّهُ جَمْعُ مُؤَنَّثٍ سَالِمٌ"],
        ["لِقَوْمٍ يَتَّقُونَ", "جَارٌّ وَمَجْرُورٌ وَجُمْلَةٌ وَصْفِيَّةٌ", "Prepositional phrase with descriptive clause", "قَوْمٍ مَجْرُورٌ؛ يَتَّقُونَ صِفَةٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"]
      ], notes: ["The source is a Qur’anic exercise and retains its printed fully marked wording. The relationship between the two preposed elements and the delayed noun needs an instructor to confirm the workbook's exact analysis."]
    },
    {
      number: 85, page: 41, location: "Unit 4 · Section 2 · Part 1", title: "Relative clause with coordinated verbal predicates",
      sourceText: "هُوَ الَّذِي بَعَثَ فِي الْأُمِّيِّينَ رَسُولًا مِنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ",
      learningText: "هُوَ الَّذِي بَعَثَ فِي الْأُمِّيِّينَ رَسُولًا مِنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ",
      translation: "He is the One who sent among the unlettered a messenger from among them, reciting His signs to them, purifying them, and teaching them the Book and wisdom.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَصِلَةُ مَوْصُولٍ وَجُمَلٌ مَعْطُوفَةٌ", sentenceLabelEn: "Nominal sentence with relative and coordinated clauses",
      roles: [
        ["هُوَ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ مَحَلًّا"],
        ["الَّذِي", "خَبَرٌ / اِسْمٌ مَوْصُولٌ تَابِعٌ", "Predicate / relative pronoun", "The book's intended relationship needs review."],
        ["بَعَثَ فِي الْأُمِّيِّينَ رَسُولًا مِنْهُمْ", "صِلَةُ الْمَوْصُولِ", "Relative clause", "بَعَثَ فِعْلٌ؛ فَاعِلُهُ مُسْتَتِرٌ؛ رَسُولًا مَفْعُولٌ بِهِ"],
        ["يَتْلُو عَلَيْهِمْ آيَاتِهِ", "جُمْلَةٌ فِعْلِيَّةٌ صِفَةٌ لِرَسُولًا", "Verbal clause describing the messenger", "يَتْلُو فِعْلٌ وَفَاعِلُهُ مُسْتَتِرٌ؛ عَلَيْهِمْ جَارٌّ؛ آيَاتِ مَفْعُولٌ بِهِ"],
        ["وَيُزَكِّيهِمْ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "يُزَكِّي فِعْلٌ؛ هِمْ مَفْعُولٌ بِهِ"],
        ["وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ بِمَفْعُولَيْنِ", "Coordinated verbal clause with two objects", "هُمْ مَفْعُولٌ أَوَّلُ؛ الْكِتَابَ مَفْعُولٌ ثَانٍ؛ الْحِكْمَةَ مَعْطُوفَةٌ"]
      ], notes: ["Qur’anic source phrase. This model groups embedded clauses to make the sentence hierarchy visible; individual internal words need a later token-level review."]
    },
    {
      number: 86, page: 42, location: "Unit 4 · Section 2 · Part 1", title: "Demonstrative subject with relative clauses and coordinated predicates",
      sourceText: "ذَلِكَ الْكِتَابُ هُدًى لِلْمُتَّقِينَ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
      learningText: "ذَلِكَ الْكِتَابُ هُدًى لِلْمُتَّقِينَ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
      translation: "That is the Book, guidance for the mindful, who believe in the unseen, establish prayer, and spend from what We have provided them.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَصِلَةٌ مَوْصُولَةٌ", sentenceLabelEn: "Nominal sentence followed by a relative clause",
      roles: [
        ["ذَلِكَ", "مُبْتَدَأٌ / اِسْمُ إِشَارَةٍ", "Demonstrative subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["الْكِتَابُ", "بَدَلٌ / عَطْفُ بَيَانٍ", "Appositive specifying the demonstrative", "مَرْفُوعٌ"],
        ["هُدًى لِلْمُتَّقِينَ", "خَبَرٌ وَجَارٌّ وَمَجْرُورٌ", "Predicate with prepositional phrase", "هُدًى خَبَرٌ؛ لِلْمُتَّقِينَ مُتَعَلِّقٌ بِهِ"],
        ["الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ", "اِسْمٌ مَوْصُولٌ وَصِلَةٌ", "Relative pronoun and clause", "الَّذِينَ تَابِعٌ لِلْمُتَّقِينَ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["وَيُقِيمُونَ الصَّلَاةَ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "يُقِيمُونَ فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ الصَّلَاةَ مَفْعُولٌ بِهِ"],
        ["وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ", "جُمْلَةٌ فِعْلِيَّةٌ وَجَارٌّ وَمَجْرُورٌ مُقَدَّمٌ", "Verbal clause with a fronted prepositional phrase", "رَزَقْنَاهُمْ صِلَةٌ لِمَا؛ يُنْفِقُونَ فِعْلٌ وَفَاعِلٌ"]
      ], notes: ["Qur’anic source phrase. The source words are preserved; details such as whether هُدًى is a predicate and the scope of الَّذِينَ need review against the workbook's solution method."]
    },
    {
      number: 87, page: 43, location: "Unit 4 · Section 2 · Part 2", title: "Imperative glad tidings with a relative clause",
      sourceText: "بَشِّرِ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أَنَّ لَهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ",
      learningText: "بَشِّرِ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أَنَّ لَهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ",
      translation: "Give glad tidings to those who believe and do righteous deeds that they will have gardens beneath which rivers flow.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ أَمْرِيَّةٌ وَمَقُولٌ مُؤَوَّلٌ", sentenceLabelEn: "Imperative sentence with an interpreted clause complement",
      roles: [
        ["بَشِّرْ", "فِعْلُ أَمْرٍ وَفَاعِلُهُ مُسْتَتِرٌ", "Imperative verb with implied subject", "الْفَاعِلُ أَنْتَ"],
        ["الَّذِينَ", "اِسْمٌ مَوْصُولٌ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ", "Relative pronoun as direct object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["آمَنُوا وَعَمِلُوا الصَّالِحَاتِ", "صِلَةُ الْمَوْصُولِ", "Relative clause", "جُمْلَتَانِ فِعْلِيَّتَانِ مَعْطُوفَتَانِ"],
        ["أَنَّ لَهُمْ جَنَّاتٍ", "مَصْدَرٌ مُؤَوَّلٌ وَجُمْلَةٌ مَنْسُوخَةٌ", "Interpreted clause complement", "لَهُمْ خَبَرٌ مُقَدَّمٌ؛ جَنَّاتٍ اسْمُ أَنَّ مُؤَخَّرٌ"],
        ["تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ", "جُمْلَةٌ فِعْلِيَّةٌ صِفَةٌ لِجَنَّاتٍ", "Verbal clause modifying gardens", "تَجْرِي فِعْلٌ؛ الْأَنْهَارُ فَاعِلٌ مُؤَخَّرٌ؛ مِنْ تَحْتِهَا جَارٌّ وَمَجْرُورٌ"]
      ], notes: ["Qur’anic source text. Keep its printed word order and vowelization; this clause-level model requires review before being used as an answer key."]
    },
    {
      number: 88, page: 43, location: "Unit 4 · Section 2 · Part 2", title: "Prohibition with an interpreted clause and two objects",
      sourceText: "لَا يَأْمُرَكُمْ أَنْ تَتَّخِذُوا الْمَلَائِكَةَ وَالنَّبِيِّينَ أَرْبَابًا",
      learningText: "لَا يَأْمُرَكُمْ أَنْ تَتَّخِذُوا الْمَلَائِكَةَ وَالنَّبِيِّينَ أَرْبَابًا",
      translation: "He would not command you to take the angels and prophets as lords.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ مَنْفِيَّةٌ وَمَصْدَرٌ مُؤَوَّلٌ", sentenceLabelEn: "Negated verbal sentence with an interpreted clause",
      roles: [
        ["لَا", "حَرْفُ نَفْيٍ", "Negation particle", "لَا النَّافِيَةُ"],
        ["يَأْمُرَكُمْ", "فِعْلٌ مُضَارِعٌ وَمَفْعُولٌ بِهِ", "Imperfect verb with attached object", "The source prints the verb form; verify its mood and governing context."],
        ["أَنْ تَتَّخِذُوا", "مَصْدَرٌ مُؤَوَّلٌ", "Interpreted verbal noun", "أَنْ نَاصِبَةٌ؛ تَتَّخِذُوا مَنْصُوبٌ بِحَذْفِ النُّونِ"],
        ["الْمَلَائِكَةَ", "مَفْعُولٌ بِهِ أَوَّلُ", "First direct object of take", "مَنْصُوبٌ"],
        ["وَالنَّبِيِّينَ", "مَعْطُوفٌ عَلَى الْمَفْعُولِ الْأَوَّلِ", "Coordinated first object", "مَنْصُوبٌ بِالْيَاءِ"],
        ["أَرْبَابًا", "مَفْعُولٌ بِهِ ثَانٍ", "Second direct object / complement", "مَنْصُوبٌ"]
      ], notes: ["The source excerpt is Qur’anic and begins with لا يأمركم. The finite verb's mood depends on the surrounding verse construction; verify the exact printed marks rather than treating this isolated clause as complete context."]
    },
    {
      number: 89, page: 44, location: "Unit 4 · Section 2 · Part 2", title: "Min with an interpreted verbal noun",
      sourceText: "مِنَ الْعِلْمِ أَنْ تَقُولَ لَا أَدْرِي",
      learningText: "مِنَ الْعِلْمِ أَنْ تَقُولَ لَا أَدْرِي",
      translation: "Part of knowledge is to say, “I do not know.”",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ خَبَرُهَا مُقَدَّمٌ", sentenceLabelEn: "Nominal sentence with a preposed predicate",
      roles: [
        ["مِنَ الْعِلْمِ", "جَارٌّ وَمَجْرُورٌ خَبَرٌ مُقَدَّمٌ", "Prepositional predicate", "مِنْ حَرْفُ جَرٍّ؛ الْعِلْمِ مَجْرُورٌ"],
        ["أَنْ تَقُولَ", "مَصْدَرٌ مُؤَوَّلٌ مُبْتَدَأٌ مُؤَخَّرٌ", "Interpreted verbal noun as postposed subject", "أَنْ نَاصِبَةٌ؛ تَقُولَ مَنْصُوبٌ"],
        ["لَا أَدْرِي", "مَقُولُ الْقَوْلِ", "Quoted response", "لَا نَافِيَةٌ؛ أَدْرِي فِعْلٌ وَفَاعِلُهُ أَنَا"]
      ], notes: ["The source line lacks a leading context marker; the sentence is preserved as a standalone expression. The analysis of مِنَ الْعِلْمِ as a predicate is a proposed reading."]
    },
    {
      number: 90, page: 44, location: "Unit 4 · Section 2 · Part 2", title: "Temporal clause, purpose clause, and negation",
      sourceText: "رَدَدْنَاهُ إِلَى أُمِّهِ كَيْ تَقَرَّ عَيْنُهَا وَلَا تَحْزَنَ وَلِتَعْلَمَ أَنَّ وَعْدَ اللَّهِ حَقٌّ",
      learningText: "رَدَدْنَاهُ إِلَى أُمِّهِ كَيْ تَقَرَّ عَيْنُهَا وَلَا تَحْزَنَ وَلِتَعْلَمَ أَنَّ وَعْدَ اللَّهِ حَقٌّ",
      translation: "We returned him to his mother so that her eye might be comforted, she would not grieve, and she would know that Allah’s promise is true.",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ تَتَضَمَّنُ جُمَلَ تَعْلِيلٍ وَغَايَةٍ", sentenceLabelEn: "Verbal sentence containing purpose clauses",
      roles: [
        ["رَدَدْنَاهُ", "فِعْلٌ مَاضٍ وَفَاعِلٌ وَمَفْعُولٌ بِهِ", "Past verb with subject and object suffix", "نَا فَاعِلٌ؛ هُ مَفْعُولٌ بِهِ"],
        ["إِلَى أُمِّهِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "مُتَعَلِّقٌ بِرَدَدْنَا"],
        ["كَيْ تَقَرَّ عَيْنُهَا", "حَرْفُ تَعْلِيلٍ وَجُمْلَةٌ مَنْصُوبَةٌ", "Purpose clause", "كَيْ نَاصِبَةٌ؛ تَقَرَّ مَنْصُوبٌ؛ عَيْنُهَا فَاعِلٌ"],
        ["وَلَا تَحْزَنَ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated purpose clause", "لَا نَافِيَةٌ؛ تَحْزَنَ مَنْصُوبٌ تَبَعًا لِلْعَطْفِ عَلَى الْوَجْهِ الْمُقْتَرَحِ"],
        ["وَلِتَعْلَمَ", "لَامُ التَّعْلِيلِ وَفِعْلٌ مُضَارِعٌ", "Purpose lām with subjunctive verb", "تَعْلَمَ مَنْصُوبٌ بِأَنْ مُضْمَرَةٍ"],
        ["أَنَّ وَعْدَ اللَّهِ حَقٌّ", "جُمْلَةٌ مَقُولَةٌ وَمَنْسُوخَةٌ", "Quoted inna clause", "وَعْدَ اسْمُ أَنَّ وَمُضَافٌ؛ حَقٌّ خَبَرُهَا"]
      ], notes: ["The source quote is Qur’anic. Clause boundaries and mood on the coordinated verbs should be verified directly against the source and an instructor's reading."]
    },
    {
      number: 91, page: 45, location: "Unit 4 · Section 2 · Part 2", title: "Relative clause with coordinated result clauses",
      sourceText: "هُوَ الَّذِي يُنَزِّلُ الْغَيْثَ مِنْ بَعْدِ مَا قَنَطُوا وَيَنْشُرُ رَحْمَتَهُ",
      learningText: "هُوَ الَّذِي يُنَزِّلُ الْغَيْثَ مِنْ بَعْدِ مَا قَنَطُوا وَيَنْشُرُ رَحْمَتَهُ",
      translation: "He is the One who sends down rain after they had despaired and spreads His mercy.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ وَصِلَةُ مَوْصُولٍ", sentenceLabelEn: "Nominal sentence with a relative clause",
      roles: [
        ["هُوَ", "مُبْتَدَأٌ", "Subject", "مَرْفُوعٌ مَحَلًّا"],
        ["الَّذِي", "خَبَرٌ / اِسْمٌ مَوْصُولٌ", "Predicate / relative pronoun", "الْوَجْهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["يُنَزِّلُ الْغَيْثَ", "صِلَةُ الْمَوْصُولِ", "Relative clause", "يُنَزِّلُ فِعْلٌ؛ فَاعِلُهُ مُسْتَتِرٌ؛ الْغَيْثَ مَفْعُولٌ بِهِ"],
        ["مِنْ بَعْدِ مَا قَنَطُوا", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with temporal clause", "بَعْدِ مُضَافٌ؛ مَا مَصْدَرِيَّةٌ/مَوْصُولَةٌ؛ قَنَطُوا جُمْلَةٌ"],
        ["وَيَنْشُرُ رَحْمَتَهُ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "يَنْشُرُ فِعْلٌ؛ فَاعِلُهُ مُسْتَتِرٌ؛ رَحْمَتَهُ مَفْعُولٌ بِهِ وَمُضَافٌ"]
      ], notes: ["Qur’anic source phrase. The initial word هو and الَّذِي can be related in more than one textbook-style way; the proposed hierarchy needs review."]
    },
    {
      number: 92, page: 46, location: "Unit 4 · Section 2 · Part 2", title: "Relative pronoun with a cognate accusative and clause",
      sourceText: "الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ",
      learningText: "الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ",
      translation: "Those to whom We gave the Book recognize it just as they recognize their own sons.",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ مَوْصُولَةٌ وَصِلَتُهَا جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Relative nominal phrase with a verbal clause",
      roles: [
        ["الَّذِينَ", "مُبْتَدَأٌ / اِسْمٌ مَوْصُولٌ", "Relative pronoun as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["آتَيْنَاهُمُ الْكِتَابَ", "صِلَةُ الْمَوْصُولِ", "Relative clause", "آتَيْنَا فِعْلٌ وَنَا فَاعِلٌ؛ هُمْ مَفْعُولٌ أَوَّلُ؛ الْكِتَابَ مَفْعُولٌ ثَانٍ"],
        ["يَعْرِفُونَهُ", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرٌ", "Verbal clause as predicate", "يَعْرِفُونَ فِعْلٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ؛ هُ مَفْعُولٌ بِهِ"],
        ["كَمَا", "حَرْفُ تَشْبِيهٍ وَمَصْدَرِيَّةٍ", "Comparison particle", "تَعْلِيقُهَا يَرْجِعُ إِلَى الْفِعْلِ قَبْلَهَا"],
        ["يَعْرِفُونَ أَبْنَاءَهُمْ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ / صِلَةٌ", "Comparative verbal clause", "أَبْنَاءَهُمْ مَفْعُولٌ بِهِ وَمُضَافٌ؛ هُمْ مُضَافٌ إِلَيْهِ"]
      ], notes: ["Qur’anic source phrase. The workbook's printed marks are preserved from the source where legible; the clause boundary at the final كَمَا construction needs instructor confirmation."]
    },
    {
      number: 93, page: 47, location: "Unit 5 · Questions", title: "Interrogative object phrase",
      sourceText: "مَا تَعْبُدُونَ",
      learningText: "مَا تَعْبُدُونَ",
      translation: "What do you worship?",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ اسْتِفْهَامِيَّةٌ", sentenceLabelEn: "Interrogative verbal clause",
      roles: [
        ["مَا", "اِسْمُ اسْتِفْهَامٍ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ", "Interrogative pronoun as direct object", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ"],
        ["تَعْبُدُونَ", "فِعْلٌ مُضَارِعٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ", "Imperfect verb with plural subject", "مَرْفُوعٌ بِثُبُوتِ النُّونِ"]
      ], notes: ["The source prints only this phrase. Its interrogative reading depends on the surrounding lesson context; no missing sentence content is supplied."]
    },
    {
      number: 94, page: 47, location: "Unit 5 · Questions", title: "Interrogative time expression with iḍāfah",
      sourceText: "مَتَى نَصْرُ اللَّهِ",
      learningText: "مَتَى نَصْرُ اللَّهِ",
      translation: "When will Allah’s help come?",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ اسْتِفْهَامِيَّةٌ", sentenceLabelEn: "Interrogative nominal sentence",
      roles: [
        ["مَتَى", "اِسْمُ اسْتِفْهَامٍ وَظَرْفُ زَمَانٍ", "Interrogative time expression", "مَبْنِيٌّ فِي مَحَلِّ نَصْبٍ خَبَرٌ مُقَدَّمٌ"],
        ["نَصْرُ", "مُبْتَدَأٌ وَمُضَافٌ", "Subject and first term of iḍāfah", "مَرْفُوعٌ"],
        ["اللَّهِ", "مُضَافٌ إِلَيْهِ", "Second term of iḍāfah", "مَجْرُورٌ"]
      ], notes: ["The phrase is printed without a larger clause. The translation is contextual and does not add any Arabic words."]
    },
    {
      number: 95, page: 47, location: "Unit 5 · Questions", title: "Interrogative manner with a transitive verb",
      sourceText: "كَيْفَ تُحْيِي الْمَوْتَى",
      learningText: "كَيْفَ تُحْيِي الْمَوْتَى",
      translation: "How do You give life to the dead?",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ اسْتِفْهَامِيَّةٌ", sentenceLabelEn: "Interrogative verbal clause",
      roles: [
        ["كَيْفَ", "اِسْمُ اسْتِفْهَامٍ فِي مَحَلِّ نَصْبٍ حَالٌ", "Interrogative adverb of manner", "مَبْنِيٌّ"],
        ["تُحْيِي", "فِعْلٌ مُضَارِعٌ وَفَاعِلُهُ مُسْتَتِرٌ", "Imperfect verb with implied subject", "مَرْفُوعٌ؛ الْفَاعِلُ أَنْتَ عَلَى الْوَجْهِ الْمُخَاطَبِ"],
        ["الْمَوْتَى", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى الْأَلِفِ الْمَقْصُورَةِ"]
      ], notes: ["The subject of تُحْيِي is interpreted as second-person singular from the isolated prompt; the larger source context may instead be addressed to Allah."]
    },
    {
      number: 96, page: 48, location: "Unit 5 · Questions", title: "Interrogative relative pronoun with coordinated objects",
      sourceText: "مَنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَسَخَّرَ الشَّمْسَ وَالْقَمَرَ",
      learningText: "مَنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَسَخَّرَ الشَّمْسَ وَالْقَمَرَ",
      translation: "Who created the heavens and the earth and subjected the sun and the moon?",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ اسْتِفْهَامِيَّةٌ خَبَرُهَا جُمْلَتَانِ فِعْلِيَّتَانِ", sentenceLabelEn: "Interrogative nominal construction with coordinated verbal predicates",
      roles: [
        ["مَنْ", "اِسْمُ اسْتِفْهَامٍ مُبْتَدَأٌ", "Interrogative pronoun as subject", "مَبْنِيٌّ فِي مَحَلِّ رَفْعٍ"],
        ["خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرٌ", "Verbal clause as predicate", "خَلَقَ فِعْلٌ وَفَاعِلُهُ مُسْتَتِرٌ؛ السَّمَاوَاتِ مَفْعُولٌ بِهِ؛ الْأَرْضَ مَعْطُوفٌ"],
        ["وَسَخَّرَ الشَّمْسَ وَالْقَمَرَ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "سَخَّرَ فِعْلٌ وَفَاعِلُهُ مُسْتَتِرٌ؛ الشَّمْسَ مَفْعُولٌ بِهِ؛ الْقَمَرَ مَعْطُوفٌ"]
      ], notes: ["The exercise prints a Qur’anic-style question. Verb subjects and case vowels are proposed where the source does not supply them."]
    },
    {
      number: 97, page: 48, location: "Unit 5 · Questions", title: "Interrogative comparison with relative clauses",
      sourceText: "هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ",
      learningText: "هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ",
      translation: "Are those who know equal to those who do not know?",
      sentenceLabelAr: "أُسْلُوبٌ اسْتِفْهَامِيٌّ وَصِلَتَا مَوْصُولٍ", sentenceLabelEn: "Interrogative construction with two relative clauses",
      roles: [
        ["هَلْ", "حَرْفُ اسْتِفْهَامٍ", "Interrogative particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["يَسْتَوِي", "فِعْلٌ مُضَارِعٌ", "Imperfect verb", "مَرْفُوعٌ؛ فَاعِلُهُ الَّذِينَ الْأُولَى"],
        ["الَّذِينَ يَعْلَمُونَ", "فَاعِلٌ وَصِلَةُ مَوْصُولٍ", "Subject and its relative clause", "الَّذِينَ فَاعِلٌ؛ يَعْلَمُونَ صِلَةٌ"],
        ["وَالَّذِينَ لَا يَعْلَمُونَ", "مَعْطُوفٌ وَصِلَةُ مَوْصُولٍ", "Coordinated subject and relative clause", "الَّذِينَ مَعْطُوفٌ؛ لَا نَافِيَةٌ؛ يَعْلَمُونَ صِلَةٌ"]
      ], notes: ["The source is a familiar Qur’anic question. The predicate is expressed by the verb يَسْتَوِي; the relative phrase subjects are grouped with their clauses."]
    },
    {
      number: 98, page: 49, location: "Unit 5 · Questions", title: "Interrogative negation with coordinated body-part objects",
      sourceText: "أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ وَلِسَانًا وَشَفَتَيْنِ",
      learningText: "أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ وَلِسَانًا وَشَفَتَيْنِ",
      translation: "Did We not give him two eyes, a tongue, and two lips?",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ اسْتِفْهَامِيَّةٌ مَنْفِيَّةٌ", sentenceLabelEn: "Interrogative negative verbal sentence",
      roles: [
        ["أَ", "هَمْزَةُ اسْتِفْهَامٍ", "Interrogative hamzah", "لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ"],
        ["لَمْ", "حَرْفُ نَفْيٍ وَجَزْمٍ", "Negation and jussive particle", "يَجْزِمُ الْمُضَارِعَ"],
        ["نَجْعَلْ", "فِعْلٌ مُضَارِعٌ مَجْزُومٌ وَفَاعِلُهُ نَحْنُ", "Jussive imperfect verb with first-person plural subject", "مَجْزُومٌ بِالسُّكُونِ"],
        ["لَهُ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِنَجْعَلْ"],
        ["عَيْنَيْنِ", "مَفْعُولٌ بِهِ أَوَّلُ / اسْمٌ مَنْصُوبٌ", "First direct object", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"],
        ["وَلِسَانًا", "مَعْطُوفٌ", "Coordinated direct object", "مَنْصُوبٌ"],
        ["وَشَفَتَيْنِ", "مَعْطُوفٌ", "Coordinated direct object", "مَنْصُوبٌ بِالْيَاءِ؛ مُثَنًّى"]
      ], notes: ["The source includes Qur’anic framing marks. The verb جعل may take a complement beyond direct-object labeling in the workbook's intended analysis; review required."]
    },
    {
      number: 99, page: 49, location: "Unit 5 · Questions", title: "Interrogative dual address and exception-style refrain",
      sourceText: "بِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
      learningText: "بِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
      translation: "So which of your Lord’s favors will you both deny?",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ اسْتِفْهَامِيَّةٌ", sentenceLabelEn: "Interrogative verbal sentence",
      roles: [
        ["بِـ", "حَرْفُ جَرٍّ", "Preposition", "يَجُرُّ الِاسْمَ بَعْدَهُ"],
        ["أَيِّ", "اِسْمُ اسْتِفْهَامٍ مَجْرُورٌ وَمُضَافٌ", "Interrogative noun and first term of iḍāfah", "مَجْرُورٌ بِالْبَاءِ"],
        ["آلَاءِ", "مُضَافٌ إِلَيْهِ وَمُضَافٌ", "Second term and first term of iḍāfah", "مَجْرُورٌ"],
        ["رَبِّكُمَا", "مُضَافٌ إِلَيْهِ وَمُضَافٌ", "Nested iḍāfah with dual attached pronoun", "رَبِّ مُضَافٌ إِلَيْهِ؛ كُمَا ضَمِيرٌ مُضَافٌ إِلَيْهِ"],
        ["تُكَذِّبَانِ", "فِعْلٌ مُضَارِعٌ مَرْفُوعٌ وَأَلِفُ الِاثْنَيْنِ فَاعِلٌ", "Imperfect verb with dual subject", "مَرْفُوعٌ بِثُبُوتِ النُّونِ"]
      ], notes: ["This source refrain addresses two people and is reproduced from the page. The interrogative phrase's exact syntactic position is left for review."]
    },
    {
      number: 100, page: 50, location: "Unit 5 · Questions", title: "Hamzah question with comparison and coordination",
      sourceText: "أَأَرْبَابٌ مُتَفَرِّقُونَ خَيْرٌ أَمِ اللَّهُ الْوَاحِدُ الْقَهَّارُ",
      learningText: "أَأَرْبَابٌ مُتَفَرِّقُونَ خَيْرٌ أَمِ اللَّهُ الْوَاحِدُ الْقَهَّارُ",
      translation: "Are many separate lords better, or Allah, the One, the Prevailing?",
      sentenceLabelAr: "جُمْلَةٌ اسْمِيَّةٌ اسْتِفْهَامِيَّةٌ وَمُقَابَلَةٌ", sentenceLabelEn: "Interrogative nominal sentence with alternatives",
      roles: [
        ["أَ", "هَمْزَةُ اسْتِفْهَامٍ", "Interrogative hamzah", "لَا مَحَلَّ لَهَا مِنَ الْإِعْرَابِ"],
        ["أَرْبَابٌ", "مُبْتَدَأٌ", "Subject of the first alternative", "مَرْفُوعٌ"],
        ["مُتَفَرِّقُونَ", "نَعْتٌ لِأَرْبَابٍ", "Adjective modifying arbāb", "مَرْفُوعٌ بِالْوَاوِ"],
        ["خَيْرٌ", "خَبَرٌ", "Predicate", "مَرْفُوعٌ"],
        ["أَمْ", "حَرْفُ عَطْفٍ لِلْمُعَادَلَةِ", "Alternative conjunction", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["اللَّهُ", "مُبْتَدَأٌ لِلْبَدِيلِ الثَّانِي", "Subject of the second alternative", "مَرْفُوعٌ"],
        ["الْوَاحِدُ", "نَعْتٌ لِلَّهِ", "Adjective modifying Allah", "مَرْفُوعٌ"],
        ["الْقَهَّارُ", "نَعْتٌ ثَانٍ لِلَّهِ", "Second adjective modifying Allah", "مَرْفُوعٌ"]
      ], notes: ["The Qur’anic wording is preserved from the scan. The second alternative may omit a repeated predicate; do not add it to the Arabic source."]
    },
    {
      number: 101, page: 50, location: "Unit 5 · Questions", title: "Reported question with negated relative clause",
      sourceText: "قَالَ إِبْرَاهِيمُ لِأَبِيهِ آزَرَ أَتَعْبُدُ مَا لَا يَسْمَعُ وَلَا يُبْصِرُ",
      learningText: "قَالَ إِبْرَاهِيمُ لِأَبِيهِ آزَرَ أَتَعْبُدُ مَا لَا يَسْمَعُ وَلَا يُبْصِرُ",
      translation: "Abraham said to his father Āzar: Do you worship what neither hears nor sees?",
      sentenceLabelAr: "جُمْلَةٌ فِعْلِيَّةٌ وَمَقُولُ الْقَوْلِ اسْتِفْهَامٌ", sentenceLabelEn: "Reporting clause with an interrogative quotation",
      roles: [
        ["قَالَ", "فِعْلٌ مَاضٍ", "Past reporting verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["إِبْرَاهِيمُ", "فَاعِلٌ", "Speaker / subject", "مَرْفُوعٌ"],
        ["لِأَبِيهِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "أَبِيهِ اسْمٌ مَجْرُورٌ بِالْيَاءِ؛ هِ مُضَافٌ إِلَيْهِ"],
        ["آزَرَ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ أَبِيهِ", "Appositive name", "مَجْرُورٌ بِالْفَتْحَةِ لِلْمَنْعِ مِنَ الصَّرْفِ"],
        ["أَتَعْبُدُ", "هَمْزَةُ اسْتِفْهَامٍ وَفِعْلٌ مُضَارِعٌ", "Interrogative hamzah with imperfect verb", "تَعْبُدُ مَرْفُوعٌ وَفَاعِلُهُ أَنْتَ"],
        ["مَا", "اِسْمٌ مَوْصُولٌ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ", "Relative pronoun as object", "مَبْنِيٌّ"],
        ["لَا يَسْمَعُ وَلَا يُبْصِرُ", "صِلَةُ الْمَوْصُولِ", "Relative clause", "لَا نَافِيَةٌ؛ فِعْلَانِ مُضَارِعَانِ؛ فَاعِلُهُمَا ضَمِيرٌ مُسْتَتِرٌ"]
      ], notes: ["The source gives a Qur’anic quotation. The page image does not supply all case marks in the exercise line; this is a proposed teaching vowelization."]
    },
    {
      number: 102, page: 51, location: "Unit 5 · Questions", title: "Conditional time clauses with coordinated passive verbs",
      sourceText: "إِذَا بَرِقَ الْبَصَرُ وَخَسَفَ الْقَمَرُ وَجُمِعَ الشَّمْسُ وَالْقَمَرُ يَقُولُ الْإِنْسَانُ يَوْمَئِذٍ أَيْنَ الْمَفَرُّ",
      learningText: "إِذَا بَرِقَ الْبَصَرُ وَخَسَفَ الْقَمَرُ وَجُمِعَ الشَّمْسُ وَالْقَمَرُ يَقُولُ الْإِنْسَانُ يَوْمَئِذٍ أَيْنَ الْمَفَرُّ",
      translation: "When sight is dazzled, the moon is eclipsed, and the sun and moon are joined, a person will say: Where is the escape?",
      sentenceLabelAr: "ظَرْفٌ شَرْطِيٌّ وَجَوَابُهُ جُمْلَةٌ فِعْلِيَّةٌ", sentenceLabelEn: "Conditional time expression with a verbal response",
      roles: [
        ["إِذَا", "ظَرْفٌ مُتَضَمِّنٌ مَعْنَى الشَّرْطِ", "Time expression carrying conditional meaning", "مَبْنِيٌّ"],
        ["بَرِقَ الْبَصَرُ", "جُمْلَةٌ فِعْلِيَّةٌ", "Verbal clause", "بَرِقَ فِعْلٌ؛ الْبَصَرُ فَاعِلٌ"],
        ["وَخَسَفَ الْقَمَرُ", "جُمْلَةٌ فِعْلِيَّةٌ مَعْطُوفَةٌ", "Coordinated verbal clause", "خَسَفَ فِعْلٌ؛ الْقَمَرُ فَاعِلٌ"],
        ["وَجُمِعَ الشَّمْسُ وَالْقَمَرُ", "جُمْلَةٌ فِعْلِيَّةٌ مَبْنِيَّةٌ لِلْمَجْهُولِ", "Coordinated passive verbal clause", "جُمِعَ فِعْلٌ؛ الشَّمْسُ نَائِبُ فَاعِلٍ؛ الْقَمَرُ مَعْطُوفٌ"],
        ["يَقُولُ الْإِنْسَانُ", "جَوَابُ إِذَا", "Response clause", "يَقُولُ فِعْلٌ؛ الْإِنْسَانُ فَاعِلٌ"],
        ["يَوْمَئِذٍ", "ظَرْفُ زَمَانٍ", "Adverbial of time", "مَنْصُوبٌ"],
        ["أَيْنَ الْمَفَرُّ", "اِسْتِفْهَامٌ وَمُبْتَدَأٌ", "Interrogative predicate with noun", "أَيْنَ خَبَرٌ مُقَدَّمٌ؛ الْمَفَرُّ مُبْتَدَأٌ مُؤَخَّرٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ"]
      ], notes: ["The source is Qur’anic and retains its verse markers in the PDF. Verify each printed mark and the voice of the coordinated clauses against the image before release."]
    },
    {
      number: 103, page: 53, location: "Unit 6 · Part 2: Explanatory Sentence", title: "Coordinated imperatives with a purpose clause",
      sourceText: "ارْكَعُوا وَاسْجُدُوا وَاعْبُدُوا رَبَّكُمْ وَافْعَلُوا الْخَيْرَ لَعَلَّكُمْ تُفْلِحُونَ",
      learningText: "ارْكَعُوا وَاسْجُدُوا وَاعْبُدُوا رَبَّكُمْ وَافْعَلُوا الْخَيْرَ لَعَلَّكُمْ تُفْلِحُونَ",
      translation: "Bow, prostrate, worship your Lord, and do good so that you may succeed.",
      sentenceLabelAr: "جُمَلٌ فِعْلِيَّةٌ أَمْرِيَّةٌ مَعْطُوفَةٌ", sentenceLabelEn: "Coordinated imperative clauses",
      roles: [
        ["ارْكَعُوا", "فِعْلُ أَمْرٍ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ", "Imperative with plural subject", "مَبْنِيٌّ عَلَى حَذْفِ النُّونِ"],
        ["وَاسْجُدُوا", "فِعْلُ أَمْرٍ مَعْطُوفٌ", "Coordinated imperative", "الْوَاوُ حَرْفُ عَطْفٍ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ"],
        ["وَاعْبُدُوا رَبَّكُمْ", "فِعْلُ أَمْرٍ مَعْطُوفٌ وَمَفْعُولٌ بِهِ", "Coordinated imperative with direct object", "رَبَّ مَفْعُولٌ بِهِ وَمُضَافٌ؛ كُمْ مُضَافٌ إِلَيْهِ"],
        ["وَافْعَلُوا الْخَيْرَ", "فِعْلُ أَمْرٍ مَعْطُوفٌ وَمَفْعُولٌ بِهِ", "Coordinated imperative with direct object", "الْخَيْرَ مَفْعُولٌ بِهِ"],
        ["لَعَلَّكُمْ تُفْلِحُونَ", "جُمْلَةٌ مَنْسُوخَةٌ لِلتَّرَجِّي وَالتَّعْلِيلِ", "Laʿalla clause expressing hope/purpose", "كُمْ اسْمُ لَعَلَّ؛ تُفْلِحُونَ خَبَرُهَا"]
      ], notes: ["The source is a Qur’anic quotation. The purpose relation of لَعَلَّ is explained in the translation; keep the Arabic wording exactly as printed."]
    },
    {
      number: 104, page: 53, location: "Unit 6 · Part 2: Explanatory Sentence", title: "Negative imperative followed by an explanatory inna clause",
      sourceText: "وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
      learningText: "وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
      translation: "Do not follow the footsteps of Satan; indeed, he is a clear enemy to you.",
      sentenceLabelAr: "نَهْيٌ وَجُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ تَعْلِيلِيَّةٌ", sentenceLabelEn: "Prohibition followed by an explanatory inna clause",
      roles: [
        ["وَلَا", "وَاوُ اسْتِئْنَافٍ وَلَا النَّاهِيَةُ", "Resumption and prohibitive particle", "لَا تَجْزِمُ الْمُضَارِعَ"],
        ["تَتَّبِعُوا", "فِعْلٌ مُضَارِعٌ مَجْزُومٌ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ", "Jussive imperfect with plural subject", "مَجْزُومٌ بِحَذْفِ النُّونِ"],
        ["خُطُوَاتِ الشَّيْطَانِ", "مَفْعُولٌ بِهِ وَإِضَافَةٌ", "Direct object with iḍāfah", "خُطُوَاتِ مَفْعُولٌ بِهِ؛ الشَّيْطَانِ مُضَافٌ إِلَيْهِ"],
        ["إِنَّهُ", "حَرْفُ تَوْكِيدٍ وَضَمِيرٌ مُتَّصِلٌ اسْمُهَا", "Inna with attached pronoun as its noun", "هُ فِي مَحَلِّ نَصْبٍ"],
        ["لَكُمْ", "جَارٌّ وَمَجْرُورٌ خَبَرٌ مُقَدَّمٌ", "Prepositional predicate", "اللَّامُ حَرْفُ جَرٍّ؛ كُمْ اسْمٌ مَجْرُورٌ"],
        ["عَدُوٌّ", "خَبَرُ إِنَّ مُؤَخَّرٌ", "Postposed predicate of inna", "مَرْفُوعٌ"],
        ["مُبِينٌ", "نَعْتٌ لِعَدُوٍّ", "Adjective modifying ʿaduww", "مَرْفُوعٌ"]
      ], notes: ["The printed excerpt is from a Qur’anic source. The clause-to-clause explanatory relation is from the unit heading; no additional wording is introduced."]
    },
    {
      number: 105, page: 54, location: "Unit 6 · Part 2: Explanatory Sentence", title: "Imperative with an explanatory inna clause",
      sourceText: "تَشَبَّهُوا بِالْكِرَامِ إِنَّ التَّشَبُّهَ بِالْكِرَامِ فَلَاحٌ",
      learningText: "تَشَبَّهُوا بِالْكِرَامِ إِنَّ التَّشَبُّهَ بِالْكِرَامِ فَلَاحٌ",
      translation: "Emulate the noble; indeed, emulating the noble is success.",
      sentenceLabelAr: "فِعْلُ أَمْرٍ وَجُمْلَةٌ تَعْلِيلِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Imperative followed by an explanatory inna clause",
      roles: [
        ["تَشَبَّهُوا", "فِعْلُ أَمْرٍ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ", "Imperative with plural subject", "مَبْنِيٌّ عَلَى حَذْفِ النُّونِ"],
        ["بِالْكِرَامِ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِتَشَبَّهُوا"],
        ["إِنَّ", "حَرْفُ تَوْكِيدٍ وَنَصْبٍ", "Emphasis and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["التَّشَبُّهَ", "اِسْمُ إِنَّ وَمَصْدَرٌ", "Noun of inna and verbal noun", "مَنْصُوبٌ"],
        ["بِالْكِرَامِ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِالتَّشَبُّهِ"],
        ["فَلَاحٌ", "خَبَرُ إِنَّ", "Predicate of inna", "مَرْفُوعٌ"]
      ], notes: ["The source scan gives the phrase as a maxim; its Arabic is transcribed from the image and should be checked against the original marks before publication."]
    },
    {
      number: 106, page: 54, location: "Unit 6 · Part 3: Corrective Sentence", title: "Contrastive correction with fronted objects and delayed subjects",
      sourceText: "لَنْ يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَكِنْ يَنَالُهُ التَّقْوَى مِنْكُمْ",
      learningText: "لَنْ يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَكِنْ يَنَالُهُ التَّقْوَى مِنْكُمْ",
      translation: "Neither their meat nor their blood reaches Allah, but your mindfulness reaches Him.",
      sentenceLabelAr: "جُمْلَتَانِ فِعْلِيَّتَانِ بَيْنَهُمَا اسْتِدْرَاكٌ", sentenceLabelEn: "Two verbal clauses joined by correction",
      roles: [
        ["لَنْ", "حَرْفُ نَفْيٍ وَنَصْبٍ وَاسْتِقْبَالٍ", "Future negation and subjunctive particle", "يَنْصِبُ الْمُضَارِعَ"],
        ["يَنَالَ", "فِعْلٌ مُضَارِعٌ مَنْصُوبٌ", "Subjunctive imperfect verb", "مَنْصُوبٌ بِلَنْ"],
        ["اللَّهَ", "مَفْعُولٌ بِهِ مُقَدَّمٌ", "Preposed direct object", "مَنْصُوبٌ"],
        ["لُحُومُهَا", "فَاعِلٌ مُؤَخَّرٌ وَمُضَافٌ", "Postposed subject and first term of iḍāfah", "مَرْفُوعٌ؛ هَا مُضَافٌ إِلَيْهِ"],
        ["وَلَا دِمَاؤُهَا", "مَعْطُوفٌ عَلَى الْفَاعِلِ", "Coordinated postposed subject", "دِمَاؤُهَا مَرْفُوعٌ"],
        ["وَلَكِنْ", "حَرْفُ اسْتِدْرَاكٍ", "Corrective/contrastive particle", "لَا يَعْمَلُ فِي مَا بَعْدَهُ هُنَا"],
        ["يَنَالُهُ", "فِعْلٌ مُضَارِعٌ وَمَفْعُولٌ بِهِ", "Imperfect verb with attached object pronoun", "مَرْفُوعٌ؛ هُ مَفْعُولٌ بِهِ"],
        ["التَّقْوَى", "فَاعِلٌ مُؤَخَّرٌ", "Postposed subject", "مَرْفُوعٌ بِضَمَّةٍ مُقَدَّرَةٍ"],
        ["مِنْكُمْ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِيَنَالُ عَلَى الْوَجْهِ الْمُقْتَرَحِ"]
      ], notes: ["The source is Qur’anic and the subject/object order is nonstandard for beginners; preserve it exactly. The translation explains the pronoun in يَنَالُهُ as referring to Allah."]
    },
    {
      number: 107, page: 55, location: "Unit 6 · Part 3: Corrective Sentence", title: "Inna clause with a coordinated butānna correction",
      sourceText: "إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ",
      learningText: "إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ",
      translation: "Indeed, you do not guide whom you love, but Allah guides whom He wills.",
      sentenceLabelAr: "جُمْلَةٌ مَنْسُوخَةٌ وَجُمْلَةٌ تَصْحِيحِيَّةٌ", sentenceLabelEn: "Inna clause followed by a corrective clause",
      roles: [
        ["إِنَّكَ", "حَرْفُ تَوْكِيدٍ وَكَافُ الْخِطَابِ اسْمُهَا", "Inna with attached pronoun as its noun", "الْكَافُ فِي مَحَلِّ نَصْبٍ"],
        ["لَا تَهْدِي مَنْ أَحْبَبْتَ", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرُ إِنَّ", "Verbal clause as predicate of inna", "لَا نَافِيَةٌ؛ تَهْدِي فِعْلٌ؛ مَنْ مَفْعُولٌ بِهِ؛ أَحْبَبْتَ صِلَةٌ"],
        ["وَلَكِنَّ", "حَرْفُ اسْتِدْرَاكٍ وَنَصْبٍ", "Corrective and accusative particle", "يَنْصِبُ الِاسْمَ وَيَرْفَعُ الْخَبَرَ"],
        ["اللَّهَ", "اِسْمُ لَكِنَّ", "Noun of lākinna", "مَنْصُوبٌ"],
        ["يَهْدِي مَنْ يَشَاءُ", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرُ لَكِنَّ", "Verbal clause as predicate", "يَهْدِي فِعْلٌ؛ مَنْ مَفْعُولٌ بِهِ؛ يَشَاءُ صِلَةٌ"]
      ], notes: ["The quoted source is Qur’anic. Verify the source's exact hamzah and vowel marks and the relative-clause attachment against the page image."]
    },
    {
      number: 108, page: 56, location: "Unit 6 · Part 4: Oath Sentence", title: "Oath construction with exception and coordinated relative clauses",
      sourceText: "وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
      learningText: "وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
      translation: "By time, indeed mankind is in loss, except those who believe, do righteous deeds, urge one another to truth, and urge one another to patience.",
      sentenceLabelAr: "قَسَمٌ وَجَوَابُهُ جُمْلَةٌ اسْمِيَّةٌ مَنْسُوخَةٌ", sentenceLabelEn: "Oath with a nominal answer clause",
      roles: [
        ["وَالْعَصْرِ", "وَاوُ الْقَسَمِ وَاسْمٌ مَجْرُورٌ", "Oath particle and genitive noun", "الْوَاوُ حَرْفُ جَرٍّ وَقَسَمٍ؛ الْعَصْرِ مَجْرُورٌ"],
        ["إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ", "جَوَابُ الْقَسَمِ وَجُمْلَةٌ مَنْسُوخَةٌ", "Oath response and inna clause", "اللَّامُ مُزَحْلَقَةٌ؛ فِي خُسْرٍ خَبَرٌ"],
        ["إِلَّا", "أَدَاةُ اسْتِثْنَاءٍ", "Exception particle", "حَرْفُ اسْتِثْنَاءٍ"],
        ["الَّذِينَ", "مُسْتَثْنًى / اِسْمٌ مَوْصُولٌ", "Excepted relative pronoun", "مَبْنِيٌّ؛ مَحَلُّهُ يَحْتَاجُ مُرَاجَعَةً"],
        ["آمَنُوا وَعَمِلُوا الصَّالِحَاتِ", "صِلَةُ الْمَوْصُولِ", "Relative clause", "فِعْلَانِ مَاضِيَانِ مَعْطُوفَانِ"],
        ["وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", "جُمْلَتَانِ فِعْلِيَّتَانِ مَعْطُوفَتَانِ", "Two coordinated verbal clauses", "كُلُّ فِعْلٍ لَهُ وَاوُ الْجَمَاعَةِ فَاعِلًا وَجَارٌّ وَمَجْرُورٌ"]
      ], notes: ["This is Qur’anic text with verse markers visible in the workbook. The excepted group and exact oath response analysis must be verified against the unit's stated method."]
    },
    {
      number: 109, page: 57, location: "Unit 6 · Part 5: Vocative Sentence", title: "Reported speech with vocative and imperative",
      sourceText: "فَقَالَ (شُعَيْبٌ) يَا قَوْمِ اعْبُدُوا اللَّهَ وَارْجُوا الْيَوْمَ الْآخِرَ",
      learningText: "فَقَالَ شُعَيْبٌ: يَا قَوْمِ اعْبُدُوا اللَّهَ وَارْجُوا الْيَوْمَ الْآخِرَ",
      translation: "So Shuʿayb said: O my people, worship Allah and hope for the Last Day.",
      sentenceLabelAr: "قَوْلٌ مَحْكِيٌّ يَشْتَمِلُ عَلَى نِدَاءٍ وَأَمْرٍ", sentenceLabelEn: "Reported speech containing a vocative and imperatives",
      roles: [
        ["فَـ", "حَرْفُ عَطْفٍ / تَعْقِيبٍ", "Conjunction / sequence particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["قَالَ", "فِعْلٌ مَاضٍ", "Past reporting verb", "مَبْنِيٌّ عَلَى الْفَتْحِ"],
        ["شُعَيْبٌ", "فَاعِلٌ", "Speaker / subject", "مَرْفُوعٌ"],
        ["يَا", "حَرْفُ نِدَاءٍ", "Vocative particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["قَوْمِ", "مُنَادًى مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ الْمَحْذُوفَةِ", "Vocative with omitted possessive pronoun", "مَنْصُوبٌ؛ الْيَاءُ مُقَدَّرَةٌ"],
        ["اعْبُدُوا اللَّهَ", "فِعْلُ أَمْرٍ وَمَفْعُولٌ بِهِ", "Imperative with direct object", "وَاوُ الْجَمَاعَةِ فَاعِلٌ؛ اللَّهَ مَفْعُولٌ بِهِ"],
        ["وَارْجُوا الْيَوْمَ الْآخِرَ", "فِعْلُ أَمْرٍ مَعْطُوفٌ وَمَفْعُولٌ", "Coordinated imperative and object", "ارْجُوا فِعْلٌ؛ الْيَوْمَ مَفْعُولٌ/ظَرْفٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ؛ الْآخِرَ نَعْتٌ"]
      ], notes: ["The name in parentheses is an editorial speaker label in the workbook; it is retained as source metadata, not as spoken Arabic. Confirm the case assigned to the vocative phrase and الْيَوْمَ الْآخِرَ."]
    },
    {
      number: 110, page: 57, location: "Unit 6 · Part 5: Vocative Sentence", title: "Vocative addressed to the tranquil soul",
      sourceText: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَى رَبِّكِ رَاضِيَةً مَرْضِيَّةً",
      learningText: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَى رَبِّكِ رَاضِيَةً مَرْضِيَّةً",
      translation: "O tranquil soul, return to your Lord, pleased and pleasing.",
      sentenceLabelAr: "أُسْلُوبُ نِدَاءٍ وَجُمْلَةٌ فِعْلِيَّةٌ أَمْرِيَّةٌ", sentenceLabelEn: "Vocative followed by an imperative clause",
      roles: [
        ["يَا", "حَرْفُ نِدَاءٍ", "Vocative particle", "لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ"],
        ["أَيَّتُهَا", "مُنَادًى وَهَا لِلتَّنْبِيهِ", "Vocative form with attention particle", "أَيَّةُ مَبْنِيَّةٌ عَلَى الضَّمِّ فِي مَحَلِّ نَصْبٍ"],
        ["النَّفْسُ", "بَدَلٌ / عَطْفُ بَيَانٍ مِنْ أَيَّةَ", "Appositive specifying the vocative", "مَرْفُوعٌ"],
        ["الْمُطْمَئِنَّةُ", "نَعْتٌ لِلنَّفْسِ", "Adjective modifying al-nafs", "مَرْفُوعٌ"],
        ["ارْجِعِي", "فِعْلُ أَمْرٍ وَيَاءُ الْمُخَاطَبَةِ فَاعِلٌ", "Imperative addressed to a feminine singular", "مَبْنِيٌّ عَلَى حَذْفِ النُّونِ"],
        ["إِلَى رَبِّكِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "رَبِّ اسْمٌ مَجْرُورٌ؛ كِ مُضَافٌ إِلَيْهِ"],
        ["رَاضِيَةً", "حَالٌ", "Circumstantial accusative", "مَنْصُوبٌ؛ صَاحِبَتُهَا النَّفْسُ"],
        ["مَرْضِيَّةً", "حَالٌ مَعْطُوفٌ", "Coordinated circumstantial accusative", "مَنْصُوبٌ"]
      ], notes: ["Qur’anic source text. The vocative spelling and syntactic labels should be checked against the workbook's exact terminology."]
    },
    {
      number: 111, page: 58, location: "Unit 6 · Part 5: Vocative Sentence", title: "Supplication with vocative and coordinated imperatives",
      sourceText: "قُلْ رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
      learningText: "قُلْ رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
      translation: "Say: My Lord, forgive and have mercy; You are the best of those who show mercy.",
      sentenceLabelAr: "أَمْرٌ وَنِدَاءٌ وَدُعَاءٌ وَجُمْلَةٌ اسْمِيَّةٌ", sentenceLabelEn: "Imperative, vocative supplication, and nominal clause",
      roles: [
        ["قُلْ", "فِعْلُ أَمْرٍ وَفَاعِلُهُ مُسْتَتِرٌ", "Imperative verb with implied subject", "الْفَاعِلُ أَنْتَ"],
        ["رَبِّ", "مُنَادًى مُضَافٌ إِلَى يَاءِ الْمُتَكَلِّمِ الْمَحْذُوفَةِ", "Vocative with omitted possessive pronoun", "مَنْصُوبٌ عَلَى النِّدَاءِ؛ الْيَاءُ مُقَدَّرَةٌ"],
        ["اغْفِرْ وَارْحَمْ", "فِعْلَا أَمْرٍ مَعْطُوفَانِ", "Two coordinated imperatives", "الْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ أَنْتَ"],
        ["وَأَنْتَ خَيْرُ الرَّاحِمِينَ", "جُمْلَةٌ اسْمِيَّةٌ", "Nominal sentence", "أَنْتَ مُبْتَدَأٌ؛ خَيْرُ خَبَرٌ وَمُضَافٌ؛ الرَّاحِمِينَ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The source's prayer text is preserved. The vocative case is supplied as a proposed teaching form; confirm the workbook convention for a deleted yāʾ of possession."]
    },
    {
      number: 112, page: 58, location: "Unit 6 · Part 6: Conditional Sentence", title: "Two conditional clauses with coordinated results",
      sourceText: "مَنْ يُرِدِ اللَّهُ أَنْ يَهْدِيَهُ يَشْرَحْ صَدْرَهُ لِلْإِسْلَامِ وَمَنْ يُرِدْ أَنْ يُضِلَّهُ يَجْعَلْ صَدْرَهُ ضَيِّقًا",
      learningText: "مَنْ يُرِدِ اللَّهُ أَنْ يَهْدِيَهُ يَشْرَحْ صَدْرَهُ لِلْإِسْلَامِ وَمَنْ يُرِدْ أَنْ يُضِلَّهُ يَجْعَلْ صَدْرَهُ ضَيِّقًا",
      translation: "Whoever Allah wills to guide, He opens his chest to Islam; and whoever He wills to misguide, He makes his chest constricted.",
      sentenceLabelAr: "جُمْلَتَانِ شَرْطِيَّتَانِ", sentenceLabelEn: "Two conditional constructions",
      roles: [
        ["مَنْ يُرِدِ اللَّهُ أَنْ يَهْدِيَهُ", "جُمْلَةُ الشَّرْطِ الْأُولَى", "First conditional clause", "مَنْ اِسْمُ شَرْطٍ؛ يُرِدْ فِعْلٌ مَجْزُومٌ؛ اللَّهُ فَاعِلٌ؛ أَنْ يَهْدِيَهُ مَصْدَرٌ مُؤَوَّلٌ"],
        ["يَشْرَحْ صَدْرَهُ لِلْإِسْلَامِ", "جَوَابُ الشَّرْطِ الْأَوَّلِ", "First conditional response", "يَشْرَحْ مَجْزُومٌ؛ صَدْرَهُ مَفْعُولٌ بِهِ وَإِضَافَةٌ؛ لِلْإِسْلَامِ جَارٌّ"],
        ["وَمَنْ يُرِدْ أَنْ يُضِلَّهُ", "جُمْلَةُ الشَّرْطِ الثَّانِيَةِ", "Second conditional clause", "الْوَاوُ حَرْفُ عَطْفٍ؛ مَنْ شَرْطِيَّةٌ؛ يُرِدْ مَجْزُومٌ؛ أَنْ يُضِلَّهُ مَصْدَرٌ مُؤَوَّلٌ"],
        ["يَجْعَلْ صَدْرَهُ ضَيِّقًا", "جَوَابُ الشَّرْطِ الثَّانِي", "Second conditional response", "يَجْعَلْ مَجْزُومٌ؛ صَدْرَهُ مَفْعُولٌ أَوَّلُ؛ ضَيِّقًا مَفْعُولٌ ثَانٍ"]
      ], notes: ["This Qur’anic sentence contains an irregular-looking jussive vowel connection in يُرِدِ اللَّهُ caused by the following hamzat al-waṣl; the printed marks should be checked exactly. The groups are clause-level scaffolds."]
    },
    {
      number: 113, page: 59, location: "Unit 6 · Part 6: Conditional Sentence", title: "Vocative followed by a conditional result sequence",
      sourceText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تَتَّقُوا اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا وَيُكَفِّرْ عَنْكُمْ سَيِّئَاتِكُمْ وَيَغْفِرْ لَكُمْ",
      learningText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تَتَّقُوا اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا وَيُكَفِّرْ عَنْكُمْ سَيِّئَاتِكُمْ وَيَغْفِرْ لَكُمْ",
      translation: "O you who believe, if you are mindful of Allah, He will grant you discernment, erase your misdeeds, and forgive you.",
      sentenceLabelAr: "نِدَاءٌ وَجُمْلَةٌ شَرْطِيَّةٌ", sentenceLabelEn: "Vocative followed by a conditional construction",
      roles: [
        ["يَا أَيُّهَا الَّذِينَ آمَنُوا", "أُسْلُوبُ نِدَاءٍ وَصِلَةٌ", "Vocative construction with relative clause", "أَيُّهَا مُنَادًى؛ الَّذِينَ تَابِعٌ؛ آمَنُوا صِلَةٌ"],
        ["إِنْ", "حَرْفُ شَرْطٍ جَازِمٌ", "Conditional and jussive particle", "يَجْزِمُ فِعْلَيْنِ"],
        ["تَتَّقُوا اللَّهَ", "فِعْلُ الشَّرْطِ", "Conditional verb clause", "تَتَّقُوا مَجْزُومٌ بِحَذْفِ النُّونِ؛ اللَّهَ مَفْعُولٌ بِهِ"],
        ["يَجْعَلْ لَكُمْ فُرْقَانًا", "جَوَابُ الشَّرْطِ", "Conditional response", "يَجْعَلْ مَجْزُومٌ؛ لَكُمْ خَبَرٌ مُقَدَّمٌ؛ فُرْقَانًا مَفْعُولٌ ثَانٍ"],
        ["وَيُكَفِّرْ عَنْكُمْ سَيِّئَاتِكُمْ", "فِعْلٌ مَعْطُوفٌ فِي جَوَابِ الشَّرْطِ", "Coordinated result verb", "مَجْزُومٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ؛ عَنْكُمْ جَارٌّ؛ سَيِّئَاتِكُمْ مَفْعُولٌ بِهِ"],
        ["وَيَغْفِرْ لَكُمْ", "فِعْلٌ مَعْطُوفٌ فِي جَوَابِ الشَّرْطِ", "Coordinated result verb", "مَجْزُومٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ؛ لَكُمْ جَارٌّ وَمَجْرُورٌ"]
      ], notes: ["The source line is a Qur’anic excerpt. The mood of the two coordinated verbs after the conditional response and the exact predicate/object analysis of يَجْعَلْ need review."]
    },
    {
      number: 114, page: 59, location: "Unit 6 · Part 6: Conditional Sentence", title: "General conditional with omitted source text marker",
      sourceText: "مَا تُنْفِقُوا ... فِي سَبِيلِ اللَّهِ يُوَفَّ إِلَيْكُمْ وَأَنْتُمْ لَا تُظْلَمُونَ",
      learningText: "مَا تُنْفِقُوا ... فِي سَبِيلِ اللَّهِ يُوَفَّ إِلَيْكُمْ وَأَنْتُمْ لَا تُظْلَمُونَ",
      translation: "Whatever you spend … in Allah’s way will be repaid to you, and you will not be wronged.",
      sentenceLabelAr: "شَرْطٌ بِمَا وَجَوَابٌ مَبْنِيٌّ لِلْمَجْهُولِ", sentenceLabelEn: "Conditional construction with a passive response",
      roles: [
        ["مَا", "اِسْمُ شَرْطٍ جَازِمٌ", "Conditional pronoun", "مَبْنِيٌّ"],
        ["تُنْفِقُوا", "فِعْلُ الشَّرْطِ", "Conditional verb", "مَجْزُومٌ بِحَذْفِ النُّونِ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ"],
        ["…", "حَذْفٌ فِي النَّصِّ الْمَطْبُوعِ", "Printed omission marker", "Retained exactly; omitted source words are not reconstructed."],
        ["فِي سَبِيلِ اللَّهِ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "مُتَعَلِّقٌ بِتُنْفِقُوا"],
        ["يُوَفَّ إِلَيْكُمْ", "جَوَابُ الشَّرْطِ مَبْنِيٌّ لِلْمَجْهُولِ", "Passive conditional response", "يُوَفَّ مَجْزُومٌ بِحَذْفِ حَرْفِ الْعِلَّةِ؛ إِلَيْكُمْ جَارٌّ"],
        ["وَأَنْتُمْ لَا تُظْلَمُونَ", "جُمْلَةٌ اسْمِيَّةٌ مُعْتَرِضَةٌ", "Parenthetical nominal clause", "أَنْتُمْ مُبْتَدَأٌ؛ لَا نَافِيَةٌ؛ تُظْلَمُونَ خَبَرٌ فِعْلِيٌّ مَرْفُوعٌ"]
      ], notes: ["The printed ellipsis is preserved and its omitted text is not reconstructed. The passive jussive form needs source-marker review."]
    },
    {
      number: 115, page: 60, location: "Unit 6 · Part 6: Conditional Sentence", title: "Conditional clause with an imperative response",
      sourceText: "قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي",
      learningText: "قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي",
      translation: "Say: If you love Allah, then follow me.",
      sentenceLabelAr: "أَمْرٌ يَتَضَمَّنُ جُمْلَةً شَرْطِيَّةً", sentenceLabelEn: "Imperative containing a conditional construction",
      roles: [
        ["قُلْ", "فِعْلُ أَمْرٍ وَفَاعِلُهُ مُسْتَتِرٌ", "Imperative reporting verb", "الْفَاعِلُ أَنْتَ"],
        ["إِنْ", "حَرْفُ شَرْطٍ جَازِمٌ", "Conditional and jussive particle", "يَجْزِمُ فِعْلَيْنِ"],
        ["كُنْتُمْ", "فِعْلُ الشَّرْطِ وَاسْمُ كَانَ", "Conditional kāna with subject pronoun", "كُنْتُمْ مَاضٍ فِي مَحَلِّ جَزْمٍ؛ تُمْ اسْمُ كَانَ"],
        ["تُحِبُّونَ اللَّهَ", "جُمْلَةٌ فِعْلِيَّةٌ خَبَرُ كَانَ", "Verbal predicate of kāna", "تُحِبُّونَ فِعْلٌ مَرْفُوعٌ؛ اللَّهَ مَفْعُولٌ بِهِ"],
        ["فَـ", "فَاءُ جَوَابِ الشَّرْطِ", "Conditional response fāʾ", "تَرْبِطُ الْجَوَابَ"],
        ["اتَّبِعُونِي", "فِعْلُ أَمْرٍ وَوَاوُ الْجَمَاعَةِ فَاعِلٌ وَيَاءُ الْمَفْعُولِ", "Imperative with subject and object pronouns", "وَاوُ الْجَمَاعَةِ فَاعِلٌ؛ نِي مَفْعُولٌ بِهِ"]
      ], notes: ["The verb كان in a conditional clause is interpreted in the past and is considered in the conditional structure; confirm the course's exact parsing convention."]
    },
    {
      number: 116, page: 60, location: "Unit 6 · Part 6: Conditional Sentence", title: "Lawlā conditional with a passive response",
      sourceText: "وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانْفَضُّوا مِنْ حَوْلِكَ",
      learningText: "وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانْفَضُّوا مِنْ حَوْلِكَ",
      translation: "Had you been harsh and hard-hearted, they would have dispersed from around you.",
      sentenceLabelAr: "أُسْلُوبٌ شَرْطِيٌّ بِاللَّوْ وَجَوَابٌ مُقْتَرِنٌ بِاللَّامِ", sentenceLabelEn: "Law conditional with a lām-marked response",
      roles: [
        ["وَلَوْ", "وَاوٌ وَحَرْفُ شَرْطٍ غَيْرُ جَازِمٍ", "Conjunction and non-jussive conditional particle", "لَوْ حَرْفٌ"],
        ["كُنْتَ", "كَانَ وَتَاءُ الْمُخَاطَبِ اسْمُهَا", "Kāna with attached subject pronoun", "تَاءُ الْمُخَاطَبِ فِي مَحَلِّ رَفْعٍ"],
        ["فَظًّا", "خَبَرُ كَانَ", "Predicate of kāna", "مَنْصُوبٌ"],
        ["غَلِيظَ الْقَلْبِ", "نَعْتٌ وَإِضَافَةٌ", "Adjective with iḍāfah", "غَلِيظَ نَعْتٌ مَنْصُوبٌ؛ الْقَلْبِ مُضَافٌ إِلَيْهِ"],
        ["لَانْفَضُّوا", "جَوَابُ لَوْ مُقْتَرِنٌ بِاللَّامِ", "Response to law with lām", "انْفَضُّوا فِعْلٌ مَاضٍ؛ وَاوُ الْجَمَاعَةِ فَاعِلٌ"],
        ["مِنْ حَوْلِكَ", "جَارٌّ وَمَجْرُورٌ وَإِضَافَةٌ", "Prepositional phrase with iḍāfah", "حَوْلِ مُضَافٌ؛ كَ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The phrase is a Qur’anic conditional example. The non-jussive nature of لَوْ and the response lām are shown as a clause-level model."]
    },
    {
      number: 117, page: 61, location: "Unit 6 · Part 6: Conditional Sentence", title: "Conditional wish with emphasis on the whole population",
      sourceText: "وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَنْ فِي الْأَرْضِ كُلُّهُمْ",
      learningText: "وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَنْ فِي الْأَرْضِ كُلُّهُمْ",
      translation: "Had your Lord willed, everyone on earth would have believed.",
      sentenceLabelAr: "جُمْلَةٌ شَرْطِيَّةٌ بِاللَّوْ", sentenceLabelEn: "Law conditional sentence",
      roles: [
        ["وَلَوْ", "وَاوٌ وَحَرْفُ شَرْطٍ غَيْرُ جَازِمٍ", "Conjunction and non-jussive conditional particle", "لَوْ حَرْفٌ"],
        ["شَاءَ رَبُّكَ", "جُمْلَةُ الشَّرْطِ", "Conditional clause", "شَاءَ فِعْلٌ؛ رَبُّ فَاعِلٌ وَمُضَافٌ؛ كَ مُضَافٌ إِلَيْهِ"],
        ["لَآمَنَ", "جَوَابُ لَوْ مُقْتَرِنٌ بِاللَّامِ", "Response to law with lām", "آمَنَ فِعْلٌ مَاضٍ"],
        ["مَنْ فِي الْأَرْضِ", "فَاعِلٌ وَصِلَةٌ", "Subject with a relative clause", "مَنْ اِسْمٌ مَوْصُولٌ؛ فِي الْأَرْضِ صِلَةٌ"],
        ["كُلُّهُمْ", "تَوْكِيدٌ مَعْنَوِيٌّ", "Emphatic noun", "مَرْفُوعٌ تَابِعٌ لِمَنْ؛ هُمْ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The Qur’anic source phrase is retained. The exact case of the relative pronoun and its place in the response should be confirmed against the workbook's method."]
    },
    {
      number: 118, page: 61, location: "Unit 6 · Part 6: Conditional Sentence", title: "An-law conditional with two coordinated results",
      sourceText: "وَلَوْ أَنَّ أَهْلَ الْكِتَابِ آمَنُوا وَاتَّقَوْا لَكَفَّرْنَا عَنْهُمْ سَيِّئَاتِهِمْ وَلَأَدْخَلْنَاهُمْ جَنَّاتِ النَّعِيمِ",
      learningText: "وَلَوْ أَنَّ أَهْلَ الْكِتَابِ آمَنُوا وَاتَّقَوْا لَكَفَّرْنَا عَنْهُمْ سَيِّئَاتِهِمْ وَلَأَدْخَلْنَاهُمْ جَنَّاتِ النَّعِيمِ",
      translation: "If the People of the Book had believed and been mindful, We would have absolved them of their misdeeds and admitted them to Gardens of Bliss.",
      sentenceLabelAr: "شَرْطٌ بِأَنْ مَصْدَرِيَّةٍ وَجَوَابَانِ مَعْطُوفَانِ", sentenceLabelEn: "Conditional with an interpreted clause and two coordinated responses",
      roles: [
        ["وَلَوْ", "حَرْفُ شَرْطٍ غَيْرُ جَازِمٍ", "Non-jussive conditional particle", "لَوْ حَرْفٌ"],
        ["أَنَّ أَهْلَ الْكِتَابِ آمَنُوا وَاتَّقَوْا", "مَصْدَرٌ مُؤَوَّلٌ فِي مَحَلِّ رَفْعٍ فَاعِلٌ لِفِعْلٍ مَحْذُوفٍ", "Interpreted clause in conditional construction", "The syntactic reconstruction of the omitted element needs review."],
        ["لَكَفَّرْنَا عَنْهُمْ سَيِّئَاتِهِمْ", "جَوَابُ الشَّرْطِ", "Conditional response", "كَفَّرْنَا فِعْلٌ وَنَا فَاعِلٌ؛ عَنْهُمْ جَارٌّ؛ سَيِّئَاتِهِمْ مَفْعُولٌ بِهِ"],
        ["وَلَأَدْخَلْنَاهُمْ جَنَّاتِ النَّعِيمِ", "جَوَابٌ مَعْطُوفٌ وَإِضَافَةٌ", "Coordinated response with iḍāfah", "أَدْخَلْنَا فِعْلٌ وَنَا فَاعِلٌ؛ هُمْ مَفْعُولٌ أَوَّلُ؛ جَنَّاتِ مَفْعُولٌ ثَانٍ وَمُضَافٌ؛ النَّعِيمِ مُضَافٌ إِلَيْهِ"]
      ], notes: ["The source is Qur’anic. The opening conditional's omitted or interpreted syntactic element is difficult to determine from this isolated excerpt; this analysis is explicitly provisional."]
    },
    {
      number: 119, page: 62, location: "Unit 6 · Part 6: Conditional Sentence", title: "Lawlā conditional with passive response and relative clause",
      sourceText: "وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ لَهُدِّمَتْ صَوَامِعُ وَبِيَعٌ وَصَلَوَاتٌ وَمَسَاجِدُ يُذْكَرُ فِيهَا اسْمُ اللَّهِ كَثِيرًا",
      learningText: "وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ لَهُدِّمَتْ صَوَامِعُ وَبِيَعٌ وَصَلَوَاتٌ وَمَسَاجِدُ يُذْكَرُ فِيهَا اسْمُ اللَّهِ كَثِيرًا",
      translation: "Were it not that Allah repels some people by means of others, monasteries, churches, synagogues, and mosques in which Allah’s name is often mentioned would have been destroyed.",
      sentenceLabelAr: "شَرْطٌ بِاللَّوْلَا وَجَوَابٌ مَبْنِيٌّ لِلْمَجْهُولِ", sentenceLabelEn: "Lawlā conditional with a passive response",
      roles: [
        ["وَلَوْلَا", "وَاوٌ وَحَرْفُ امْتِنَاعٍ لِوُجُودٍ", "Conjunction and lawlā particle", "حَرْفٌ غَيْرُ جَازِمٍ"],
        ["دَفْعُ اللَّهِ", "مُبْتَدَأٌ وَإِضَافَةٌ", "Subject of lawlā with iḍāfah", "دَفْعُ مُبْتَدَأٌ وَمُضَافٌ؛ اللَّهِ مُضَافٌ إِلَيْهِ"],
        ["النَّاسَ بَعْضَهُمْ", "مَفْعُولٌ بِهِ وَتَوْكِيدٌ/بَدَلٌ", "Direct object with partitive expression", "النَّاسَ مَفْعُولٌ بِهِ؛ بَعْضَهُمْ بَدَلٌ مُحْتَمَلٌ"],
        ["بِبَعْضٍ", "جَارٌّ وَمَجْرُورٌ", "Prepositional phrase", "مُتَعَلِّقٌ بِدَفْعِ"],
        ["لَهُدِّمَتْ", "جَوَابُ لَوْلَا مَبْنِيٌّ لِلْمَجْهُولِ", "Passive response to lawlā", "اللَّامُ لَامُ الْجَوَابِ؛ هُدِّمَتْ فِعْلٌ مَاضٍ"],
        ["صَوَامِعُ وَبِيَعٌ وَصَلَوَاتٌ وَمَسَاجِدُ", "نَائِبُ فَاعِلٍ وَمَعْطُوفَاتٌ", "Deputy subject and coordinated nouns", "صَوَامِعُ نَائِبُ فَاعِلٍ؛ الْبَاقِي مَعْطُوفٌ"],
        ["يُذْكَرُ فِيهَا اسْمُ اللَّهِ كَثِيرًا", "جُمْلَةٌ فِعْلِيَّةٌ صِفَةٌ لِمَسَاجِدَ", "Passive verbal clause modifying mosques", "يُذْكَرُ فِعْلٌ؛ اسْمُ اللَّهِ نَائِبُ فَاعِلٍ؛ فِيهَا جَارٌّ؛ كَثِيرًا نَائِبٌ عَنِ الْمَصْدَرِ/حَالٌ"]
      ], notes: ["This Qur’anic verse is long and structurally dense. The source phrase is preserved; role of بَعْضَهُمْ and the final adverb require instructor review."]
    },
    {
      number: 120, page: 63, location: "Unit 6 · Part 7: Result Sentence", title: "Conditional result with coordinated benefits",
      sourceText: "قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ وَاللَّهُ غَفُورٌ رَحِيمٌ",
      learningText: "قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ وَاللَّهُ غَفُورٌ رَحِيمٌ",
      translation: "Say: If you love Allah, follow me; Allah will love you, forgive you your sins, and Allah is forgiving and merciful.",
      sentenceLabelAr: "شَرْطٌ وَجَوَابُهُ يَتْبَعُهُ جَوَابٌ وَنَتِيجَةٌ", sentenceLabelEn: "Conditional construction followed by its result clauses",
      roles: [
        ["قُلْ", "فِعْلُ أَمْرٍ", "Imperative reporting verb", "فَاعِلُهُ أَنْتَ"],
        ["إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ", "جُمْلَةُ الشَّرْطِ", "Conditional clause", "إِنْ جَازِمَةٌ؛ كُنْتُمْ فِعْلٌ وَاسْمُهُ؛ تُحِبُّونَ خَبَرٌ"],
        ["فَاتَّبِعُونِي", "جَوَابُ الشَّرْطِ", "Conditional response", "الْفَاءُ رَابِطَةٌ؛ اتَّبِعُوا فِعْلُ أَمْرٍ؛ نِي مَفْعُولٌ بِهِ"],
        ["يُحْبِبْكُمُ اللَّهُ", "جُمْلَةُ نَتِيجَةٍ", "Result clause", "يُحْبِبْ فِعْلٌ مَجْزُومٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ؛ كُمْ مَفْعُولٌ بِهِ؛ اللَّهُ فَاعِلٌ"],
        ["وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ", "جُمْلَةٌ مَعْطُوفَةٌ", "Coordinated result clause", "يَغْفِرْ مَجْزُومٌ عَلَى الْوَجْهِ الْمُقْتَرَحِ؛ لَكُمْ جَارٌّ؛ ذُنُوبَكُمْ مَفْعُولٌ بِهِ وَإِضَافَةٌ"],
        ["وَاللَّهُ غَفُورٌ رَحِيمٌ", "جُمْلَةٌ اسْمِيَّةٌ اِسْتِئْنَافِيَّةٌ", "Resumed nominal sentence", "اللَّهُ مُبْتَدَأٌ؛ غَفُورٌ خَبَرٌ؛ رَحِيمٌ نَعْتٌ/خَبَرٌ ثَانٍ"]
      ], notes: ["The source sequence contains coordinated results after the imperative. Their exact jussive or indicative status should be checked against the printed marks and class treatment."]
    },
    {
      number: 121, page: 64, location: "Unit 6 · Part 7: Result Sentence", title: "Prohibition with a result clause",
      sourceText: "لَا تَدْعُ مَعَ اللَّهِ إِلَهًا آخَرَ فَتَكُونَ مِنَ الْمُعَذَّبِينَ",
      learningText: "لَا تَدْعُ مَعَ اللَّهِ إِلَهًا آخَرَ فَتَكُونَ مِنَ الْمُعَذَّبِينَ",
      translation: "Do not call upon another deity along with Allah, or you will be among those punished.",
      sentenceLabelAr: "نَهْيٌ وَجَوَابُهُ/نَتِيجَتُهُ بِالْفَاءِ", sentenceLabelEn: "Prohibition followed by a result clause with fāʾ",
      roles: [
        ["لَا", "لَا النَّاهِيَةُ", "Prohibitive particle", "تَجْزِمُ الْمُضَارِعَ"],
        ["تَدْعُ", "فِعْلٌ مُضَارِعٌ مَجْزُومٌ", "Jussive imperfect verb", "مَجْزُومٌ بِحَذْفِ حَرْفِ الْعِلَّةِ؛ فَاعِلُهُ أَنْتَ"],
        ["مَعَ اللَّهِ", "ظَرْفٌ وَإِضَافَةٌ", "Adverbial relation with iḍāfah", "مَعَ ظَرْفٌ وَمُضَافٌ؛ اللَّهِ مُضَافٌ إِلَيْهِ"],
        ["إِلَهًا", "مَفْعُولٌ بِهِ", "Direct object", "مَنْصُوبٌ"],
        ["آخَرَ", "نَعْتٌ لِإِلَهًا", "Adjective modifying ilāhan", "مَنْصُوبٌ"],
        ["فَـ", "فَاءُ السَّبَبِيَّةِ / النَّتِيجَةِ", "Result fāʾ", "تَرْبِطُ الْجَوَابَ بِالنَّهْيِ"],
        ["تَكُونَ", "فِعْلٌ مُضَارِعٌ مَنْصُوبٌ", "Subjunctive imperfect verb", "مَنْصُوبٌ بِأَنْ مُضْمَرَةٍ بَعْدَ فَاءِ السَّبَبِيَّةِ"],
        ["مِنَ الْمُعَذَّبِينَ", "جَارٌّ وَمَجْرُورٌ خَبَرُ تَكُونَ", "Prepositional predicate of takūna", "مِنْ حَرْفُ جَرٍّ؛ الْمُعَذَّبِينَ مَجْرُورٌ بِالْيَاءِ"]
      ], notes: ["The source is a Qur’anic phrase. The result relation after فَـ and mood of تَكُونَ are a model interpretation; review against the lesson's terminology."]
    }
  ].map(makeShortAnalysis),
  {
    id: "fstu-nahw-tarkib-2026-q001",
    number: 1,
    page: 2,
    location: "Unit 2 · Section 1",
    complexity: "Foundations",
    title: "Short nominal sentence",
    sourceText: "الرَّب رحيم",
    sourceState: "Source wording checked visually; exact printed-mark inventory pending.",
    learningText: "الرَّبُّ رَحِيمٌ",
    learningState: "Proposed full vowelization · teacher review",
    translation: "The Lord is Merciful.",
    translationState: "Proposed translation · teacher review",
    notes: [
      "The source prints partial vowelization. The original form remains available independently from this proposed learning form.",
      "The roles and endings shown here are a starter model and need review against the workbook's intended method."
    ],
    tree: {
      id: "q001-root",
      kind: "sentence",
      surface: "الرَّبُّ رَحِيمٌ",
      labelAr: "جُمْلَةٌ اسْمِيَّةٌ",
      labelEn: "Nominal sentence",
      function: "Complete sentence",
      irab: "The two main components are مَرْفُوعٌ.",
      depth: 0,
      children: [
        {
          id: "q001-mubtada",
          kind: "word",
          surface: "الرَّبُّ",
          labelAr: "مُبْتَدَأٌ",
          labelEn: "Subject",
          irab: "مَرْفُوعٌ",
          depth: 1
        },
        {
          id: "q001-khabar",
          kind: "word",
          surface: "رَحِيمٌ",
          labelAr: "خَبَرٌ",
          labelEn: "Predicate",
          irab: "مَرْفُوعٌ",
          depth: 1
        }
      ]
    }
  },
  {
    id: "fstu-nahw-tarkib-2026-q054",
    number: 54,
    page: 22,
    location: "Unit 3 · Supplement",
    complexity: "Intermediate",
    title: "Several phrase types in one sentence",
    sourceText: "يعلم المعلم الصالح هؤلاء الأولاد كلهم كتاب الله القرآن والحديث يوم الجمعة ثلاث ساعات في المسجد قبل الصلاة",
    sourceState: "Wording checked on the page image; source marks not yet inventoried character by character.",
    learningText: "يُعَلِّمُ الْمُعَلِّمُ الصَّالِحُ هَؤُلَاءِ الْأَوْلَادَ كُلَّهُمْ كِتَابَ اللَّهِ الْقُرْآنَ وَالْحَدِيثَ يَوْمَ الْجُمُعَةِ ثَلَاثَ سَاعَاتٍ فِي الْمَسْجِدِ قَبْلَ الصَّلَاةِ",
    learningState: "Proposed full vowelization · teacher review",
    translation: "The righteous teacher teaches all these boys the Book of Allah—the Qur’an and Hadith—for three hours on Friday in the mosque before prayer.",
    translationState: "Proposed translation · teacher review",
    notes: [
      "The source's printed word الأولاد is retained as read from the page image.",
      "The two-object analysis of يُعَلِّمُ, the relationship of الْقُرْآنَ to كِتَابَ اللَّهِ, and the attachment of the final time expressions need instructor confirmation."
    ],
    tree: {
      id: "q054-root",
      kind: "sentence",
      surface: "يُعَلِّمُ ... قَبْلَ الصَّلَاةِ",
      labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
      labelEn: "Verbal sentence",
      function: "Complete sentence",
      irab: "Phrase-level and word-level roles are shown separately.",
      depth: 0,
      children: [
        {
          id: "q054-verb",
          kind: "word",
          surface: "يُعَلِّمُ",
          labelAr: "فِعْلٌ مُضَارِعٌ",
          labelEn: "Imperfect verb",
          irab: "مَرْفُوعٌ",
          depth: 1
        },
        {
          id: "q054-subject",
          kind: "phrase",
          surface: "الْمُعَلِّمُ الصَّالِحُ",
          labelAr: "فَاعِلٌ + نَعْتٌ",
          labelEn: "Subject with modifier",
          function: "فاعل",
          irab: "The noun and its modifier stay grouped.",
          depth: 1,
          children: [
            {
              id: "q054-teacher",
              kind: "word",
              surface: "الْمُعَلِّمُ",
              labelAr: "فَاعِلٌ",
              labelEn: "Doer",
              irab: "مَرْفُوعٌ",
              depth: 2
            },
            {
              id: "q054-salih",
              kind: "word",
              surface: "الصَّالِحُ",
              labelAr: "نَعْتٌ",
              labelEn: "Modifier",
              irab: "Follows الْمُعَلِّمُ.",
              depth: 2
            }
          ]
        },
        {
          id: "q054-first-object",
          kind: "phrase",
          surface: "هَؤُلَاءِ الْأَوْلَادَ كُلَّهُمْ",
          labelAr: "مَفْعُولٌ بِهِ",
          labelEn: "Object group",
          function: "Proposed first object of يُعَلِّمُ",
          irab: "The role of كُلَّهُمْ is shown as an internal phrase relation.",
          depth: 1,
          children: [
            {
              id: "q054-demo",
              kind: "word",
              surface: "هَؤُلَاءِ",
              labelAr: "اِسْمُ إِشَارَةٍ",
              labelEn: "Demonstrative",
              irab: "Its detailed relation needs source-method review.",
              depth: 2
            },
            {
              id: "q054-children",
              kind: "phrase",
              surface: "الْأَوْلَادَ كُلَّهُمْ",
              labelAr: "مُشَارٌ إِلَيْهِ + تَوْكِيدٌ",
              labelEn: "Indicated noun with emphasis",
              function: "Proposed internal grouping",
              irab: "Teacher review required.",
              depth: 2,
              children: [
                {
                  id: "q054-awlad",
                  kind: "word",
                  surface: "الْأَوْلَادَ",
                  labelAr: "اِسْمٌ",
                  labelEn: "Noun",
                  irab: "Proposed مَنْصُوبٌ",
                  depth: 3
                },
                {
                  id: "q054-kullahum",
                  kind: "word",
                  surface: "كُلَّهُمْ",
                  labelAr: "تَوْكِيدٌ مَعْنَوِيٌّ + ضَمِيرٌ مُتَّصِلٌ",
                  labelEn: "Emphatic noun with attached pronoun",
                  irab: "Teacher review required.",
                  depth: 3,
                  children: [
                    {
                      id: "q054-kull",
                      kind: "word",
                      surface: "كُلَّ",
                      labelAr: "تَوْكِيدٌ مَعْنَوِيٌّ + مُضَافٌ",
                      labelEn: "Emphatic noun; first term of iḍāfah",
                      irab: "The relation and case follow the emphasized word; review with the workbook method.",
                      depth: 4,
                      reviewRequired: true
                    },
                    {
                      id: "q054-hum",
                      kind: "morpheme",
                      surface: "هُمْ",
                      labelAr: "ضَمِيرٌ مُتَّصِلٌ · مُضَافٌ إِلَيْهِ",
                      labelEn: "Attached pronoun · second term of iḍāfah",
                      irab: "فِي مَحَلِّ جَرٍّ.",
                      depth: 4
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "q054-material",
          kind: "phrase",
          surface: "كِتَابَ اللَّهِ الْقُرْآنَ وَالْحَدِيثَ",
          labelAr: "مَفْعُولٌ بِهِ",
          labelEn: "Object group",
          function: "Proposed second object of يُعَلِّمُ",
          irab: "Idāfah and the relation of الْقُرْآنَ need instructor confirmation.",
          depth: 1,
          children: [
            {
              id: "q054-idafah",
              kind: "phrase",
              surface: "كِتَابَ اللَّهِ",
              labelAr: "إِضَافَةٌ",
              labelEn: "Possessive construction",
              function: "Object head + possessor",
              irab: "كِتَابَ is proposed مَنْصُوبٌ; اللَّهِ is proposed مَجْرُورٌ.",
              depth: 2,
              children: [
                {
                  id: "q054-kitab",
                  kind: "word",
                  surface: "كِتَابَ",
                  labelAr: "مُضَافٌ",
                  labelEn: "First term",
                  irab: "Proposed مَنْصُوبٌ",
                  depth: 3
                },
                {
                  id: "q054-allah",
                  kind: "word",
                  surface: "اللَّهِ",
                  labelAr: "مُضَافٌ إِلَيْهِ",
                  labelEn: "Second term",
                  irab: "Proposed مَجْرُورٌ",
                  depth: 3
                }
              ]
            },
            {
              id: "q054-quran",
              kind: "word",
              surface: "الْقُرْآنَ",
              labelAr: "بَدَلٌ / عَطْفُ بَيَانٍ؟",
              labelEn: "Appositive relation · review",
              irab: "More than one analysis may be possible; not decided in this prototype.",
              depth: 2,
              reviewRequired: true
            },
            {
              id: "q054-hadith",
              kind: "phrase",
              surface: "وَالْحَدِيثَ",
              labelAr: "حَرْفُ عَطْفٍ + مَعْطُوفٌ",
              labelEn: "Conjunction particle and coordinated noun",
              irab: "Proposed coordination and case follow الْقُرْآنَ; confirm the larger phrase analysis.",
              depth: 2,
              children: [
                {
                  id: "q054-wa-hadith",
                  kind: "particle",
                  surface: "وَ",
                  labelAr: "حَرْفُ عَطْفٍ",
                  labelEn: "Conjunction particle",
                  depth: 3
                },
                {
                  id: "q054-hadith-noun",
                  kind: "word",
                  surface: "الْحَدِيثَ",
                  labelAr: "مَعْطُوفٌ",
                  labelEn: "Coordinated noun",
                  irab: "Proposed مَنْصُوبٌ تبعًا للعنصر المعطوف عليه.",
                  depth: 3,
                  reviewRequired: true
                }
              ]
            }
          ]
        },
        {
          id: "q054-time",
          kind: "phrase",
          surface: "يَوْمَ الْجُمُعَةِ",
          labelAr: "ظَرْفُ زَمَانٍ + إِضَافَةٌ",
          labelEn: "Time expression",
          function: "Proposed time circumstance",
          irab: "Teacher review required.",
          depth: 1,
          children: [
            {
              id: "q054-yawm",
              kind: "word",
              surface: "يَوْمَ",
              labelAr: "ظَرْفُ زَمَانٍ",
              labelEn: "Time adverb",
              irab: "Proposed مَنْصُوبٌ",
              depth: 2
            },
            {
              id: "q054-jumua",
              kind: "word",
              surface: "الْجُمُعَةِ",
              labelAr: "مُضَافٌ إِلَيْهِ",
              labelEn: "Second term",
              irab: "Proposed مَجْرُورٌ",
              depth: 2
            }
          ]
        },
        {
          id: "q054-duration",
          kind: "phrase",
          surface: "ثَلَاثَ سَاعَاتٍ",
          labelAr: "عَدَدٌ + مَعْدُودٌ",
          labelEn: "Number phrase",
          function: "Duration",
          irab: "Placement and case need instructor confirmation.",
          depth: 1,
          reviewRequired: true,
          children: [
            {
              id: "q054-thalath",
              kind: "word",
              surface: "ثَلَاثَ",
              labelAr: "عَدَدٌ · مُضَافٌ",
              labelEn: "Number · first term of iḍāfah",
              irab: "Proposed مَنْصُوبٌ as a duration expression; review its attachment.",
              depth: 2,
              reviewRequired: true
            },
            {
              id: "q054-saat",
              kind: "word",
              surface: "سَاعَاتٍ",
              labelAr: "مَعْدُودٌ / تَمْيِيزُ الْعَدَدِ",
              labelEn: "Counted noun · number specification",
              irab: "Proposed مَجْرُورٌ as the counted noun for 3–10; verify against the assigned lesson.",
              depth: 2,
              reviewRequired: true
            }
          ]
        },
        {
          id: "q054-place",
          kind: "phrase",
          surface: "فِي الْمَسْجِدِ",
          labelAr: "جَارٌّ وَمَجْرُورٌ",
          labelEn: "Prepositional phrase",
          function: "Place",
          irab: "The phrase relation to the verb needs review.",
          depth: 1,
          children: [
            {
              id: "q054-fi",
              kind: "particle",
              surface: "فِي",
              labelAr: "حَرْفُ جَرٍّ",
              labelEn: "Preposition",
              depth: 2
            },
            {
              id: "q054-masjid",
              kind: "word",
              surface: "الْمَسْجِدِ",
              labelAr: "اِسْمٌ مَجْرُورٌ",
              labelEn: "Noun governed by the preposition",
              irab: "مَجْرُورٌ بِفِي.",
              depth: 2
            }
          ]
        },
        {
          id: "q054-before",
          kind: "phrase",
          surface: "قَبْلَ الصَّلَاةِ",
          labelAr: "ظَرْفٌ + إِضَافَةٌ",
          labelEn: "Before prayer",
          function: "Proposed time circumstance",
          irab: "قَبْلَ is proposed منصوبٌ; الصَّلَاةِ is proposed مَجْرُورٌ.",
          depth: 1,
          children: [
            {
              id: "q054-qabl",
              kind: "word",
              surface: "قَبْلَ",
              labelAr: "ظَرْفُ زَمَانٍ · مُضَافٌ",
              labelEn: "Time adverb · first term of iḍāfah",
              irab: "Proposed مَنْصُوبٌ; confirm the construction in context.",
              depth: 2,
              reviewRequired: true
            },
            {
              id: "q054-salah",
              kind: "word",
              surface: "الصَّلَاةِ",
              labelAr: "مُضَافٌ إِلَيْهِ",
              labelEn: "Second term of iḍāfah",
              irab: "Proposed مَجْرُورٌ.",
              depth: 2,
              reviewRequired: true
            }
          ]
        }
      ]
    }
  },
  {
    id: "fstu-nahw-tarkib-2026-q057",
    number: 57,
    page: 24,
    location: "Unit 4 · Section 1 · Part 3: حَالٌ",
    complexity: "Intermediate",
    title: "A حال expressed by a word and a clause",
    sourceText: "يجلس الناس قبل الصلاة يوم الجمعة ذاكرين ينتظرون الإمام",
    sourceState: "Wording checked visually; exact printed-mark inventory pending.",
    learningText: "يَجْلِسُ النَّاسُ قَبْلَ الصَّلَاةِ يَوْمَ الْجُمُعَةِ ذَاكِرِينَ يَنْتَظِرُونَ الْإِمَامَ",
    learningState: "Proposed full vowelization · teacher review",
    translation: "The people sit before the Friday prayer, remembering as they wait for the imam.",
    translationState: "Proposed translation · teacher review",
    notes: [
      "This is the source's actual Question 57. The sentence in the white design reference is illustrative and is not printed in this question.",
      "The proposed analysis treats ذاكرين and ينتظرون الإمام as circumstantial descriptions; confirm the exact relation and wording with the course instructor."
    ],
    practiceTokens: ["يجلس", "الناس", "قبل", "الصلاة", "يوم", "الجمعة", "ذاكرين", "ينتظرون", "الإمام"],
    expectedGroups: {
      "يجلس": "فعل مضارع",
      "الناس": "فاعل",
      "قبل": "ظرف زمان منصوب وهو مضاف",
      "الصلاة": "مضاف إليه",
      "يوم": "ظرف زمان منصوب وهو مضاف",
      "الجمعة": "مضاف إليه",
      "ذاكرين": "حال",
      "ينتظرون": "فعل مضارع وواو الجماعة",
      "ينتظرون الإمام": "جملة فعلية في محل نصب حال",
      "الإمام": "مفعول به"
    },
    roleOptions: [
      { key: "جملة فعلية في محل نصب حال", en: "Verbal sentence functioning as ḥāl", group: "sentence" },
      { key: "فعل مضارع وواو الجماعة", en: "Imperfect verb with attached plural subject pronoun", group: "form" },
      { key: "فعل مضارع", en: "Imperfect verb", group: "form" },
      { key: "فاعل", en: "Doer of the action", group: "word" },
      { key: "مفعول به", en: "Direct object", group: "word" },
      { key: "حال", en: "Circumstance or state", group: "word" },
      { key: "مضاف إليه", en: "Second term in an iḍāfah construction", group: "word" },
      { key: "ظرف زمان منصوب وهو مضاف", en: "Accusative adverb of time; first term of an iḍāfah", group: "word" }
    ],
    tree: {
      id: "q057-root",
      kind: "sentence",
      surface: "يَجْلِسُ النَّاسُ ...",
      labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
      labelEn: "Verbal sentence",
      function: "Complete sentence",
      irab: "It contains time expressions and circumstantial descriptions.",
      depth: 0,
      children: [
        {
          id: "q057-main",
          kind: "phrase",
          surface: "يَجْلِسُ النَّاسُ",
          labelAr: "فِعْلٌ وَفَاعِلٌ",
          labelEn: "Verb and doer",
          function: "Main clause",
          depth: 1,
          children: [
            {
              id: "q057-yajlis",
              kind: "word",
              surface: "يَجْلِسُ",
              labelAr: "فِعْلٌ مُضَارِعٌ",
              labelEn: "Imperfect verb",
              irab: "مَرْفُوعٌ",
              depth: 2
            },
            {
              id: "q057-nas",
              kind: "word",
              surface: "النَّاسُ",
              labelAr: "فَاعِلٌ",
              labelEn: "Doer",
              irab: "مَرْفُوعٌ",
              depth: 2
            }
          ]
        },
        {
          id: "q057-time",
          kind: "phrase",
          surface: "قَبْلَ الصَّلَاةِ",
          labelAr: "ظَرْفٌ + إِضَافَةٌ",
          labelEn: "Time phrase",
          function: "Before the prayer",
          irab: "قَبْلَ is proposed as ظرف زمان منصوب.",
          depth: 1,
          children: [
            {
              id: "q057-qabla",
              kind: "word",
              surface: "قَبْلَ",
              labelAr: "ظَرْفُ زَمَانٍ · مُضَافٌ",
              labelEn: "Time adverb · first term of iḍāfah",
              irab: "مَنْصُوبٌ.",
              depth: 2
            },
            {
              id: "q057-salah",
              kind: "word",
              surface: "الصَّلَاةِ",
              labelAr: "مُضَافٌ إِلَيْهِ",
              labelEn: "Second term of iḍāfah",
              irab: "مَجْرُورٌ.",
              depth: 2
            }
          ]
        },
        {
          id: "q057-day",
          kind: "phrase",
          surface: "يَوْمَ الْجُمُعَةِ",
          labelAr: "ظَرْفٌ + إِضَافَةٌ",
          labelEn: "Time phrase",
          function: "On Friday",
          irab: "يَوْمَ is proposed as ظرف زمان منصوب.",
          depth: 1,
          children: [
            {
              id: "q057-yawm",
              kind: "word",
              surface: "يَوْمَ",
              labelAr: "ظَرْفُ زَمَانٍ · مُضَافٌ",
              labelEn: "Time adverb · first term of iḍāfah",
              irab: "مَنْصُوبٌ.",
              depth: 2
            },
            {
              id: "q057-jumua",
              kind: "word",
              surface: "الْجُمُعَةِ",
              labelAr: "مُضَافٌ إِلَيْهِ",
              labelEn: "Second term of iḍāfah",
              irab: "مَجْرُورٌ.",
              depth: 2
            }
          ]
        },
        {
          id: "q057-dhakirin",
          kind: "word",
          surface: "ذَاكِرِينَ",
          labelAr: "حَالٌ",
          labelEn: "Circumstantial word",
          function: "Describes النَّاسُ",
          irab: "مَنْصُوبٌ",
          depth: 1
        },
        {
          id: "q057-waiting",
          kind: "sentence",
          surface: "يَنْتَظِرُونَ الْإِمَامَ",
          labelAr: "جُمْلَةٌ فِعْلِيَّةٌ فِي مَحَلِّ نَصْبٍ حَالٌ",
          labelEn: "Verbal clause functioning as حال",
          function: "Second proposed circumstantial clause; subject is the plural و in يَنْتَظِرُونَ.",
          depth: 1,
          children: [
            {
              id: "q057-yantazirun",
              kind: "word",
              surface: "يَنْتَظِرُونَ",
          labelAr: "فِعْلٌ مُضَارِعٌ + وَاوُ الْجَمَاعَةِ + نُونُ الرَّفْعِ",
          labelEn: "Imperfect verb with attached subject and its رفع marker",
          irab: "مَرْفُوعٌ بِثُبُوتِ النُّونِ؛ وَاوُ الْجَمَاعَةِ فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
          depth: 2,
          children: [
            {
              id: "q057-yantazir-verb",
              kind: "word",
              surface: "يَنْتَظِرُ",
              labelAr: "فِعْلٌ مُضَارِعٌ",
              labelEn: "Imperfect verb",
              depth: 3
            },
            {
              id: "q057-yantazir-waw",
              kind: "morpheme",
                          surface: "و",
              labelAr: "وَاوُ الْجَمَاعَةِ · ضَمِيرٌ مُتَّصِلٌ",
              labelEn: "Plural subject pronoun attached to the verb",
              irab: "فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
              depth: 3
            },
            {
              id: "q057-yantazir-nun",
              kind: "morpheme",
              surface: "نَ",
              labelAr: "نُونُ الرَّفْعِ · عَلَامَةُ رَفْعِ الْأَفْعَالِ الْخَمْسَةِ",
              labelEn: "Nūn marking the indicative form of the five verbs",
              depth: 3
            }
          ]
            },
            {
              id: "q057-imam",
              kind: "word",
              surface: "الْإِمَامَ",
              labelAr: "مَفْعُولٌ بِهِ",
              labelEn: "Object",
              irab: "مَنْصُوبٌ",
              depth: 2
            }
          ]
        }
      ]
    }
  },
  {
    id: "fstu-nahw-tarkib-2026-q058",
    number: 58,
    page: 24,
    location: "Unit 4 · Section 1 · Part 3: حَالٌ",
    complexity: "Advanced",
    title: "An embedded nominal sentence and coordinated clauses",
    sourceText: "قلت لهم: إنكم تعقون آباءكم وأمهاتكم كبارا وقد ربوكم صغارا",
    sourceState: "Wording checked visually; exact printed-mark inventory pending.",
    learningText: "قُلْتُ لَهُمْ: إِنَّكُمْ تَعُقُّونَ آبَاءَكُمْ وَأُمَّهَاتِكُمْ كِبَارًا وَقَدْ رَبَّوْكُمْ صِغَارًا",
    learningState: "Proposed full vowelization · teacher review",
    translation: "I said to them, “You disobey your fathers and mothers when they are old, even though they raised you when you were young.”",
    translationState: "Proposed translation · teacher review",
    notes: [
      "The complete predicate structure under إِنَّ is modeled recursively instead of treating كل word as a sentence-level child.",
      "The placement of كبارا and صغارا and the exact relation between the two predicate clauses need teacher review."
    ],
    tree: {
      id: "q058-root",
      kind: "sentence",
      surface: "قُلْتُ لَهُمْ: ...",
      labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
      labelEn: "Verbal sentence",
      function: "The speaker introduces a quoted statement.",
      depth: 0,
      children: [
        {
          id: "q058-saying",
          kind: "phrase",
          surface: "قُلْتُ لَهُمْ",
          labelAr: "فِعْلٌ + فَاعِلٌ + جَارٌّ وَمَجْرُورٌ",
          labelEn: "Saying clause",
          function: "Main clause",
          depth: 1,
          children: [
            {
              id: "q058-qultu",
              kind: "word",
              surface: "قُلْتُ",
              labelAr: "فِعْلٌ مَاضٍ + تَاءُ الْفَاعِلِ",
              labelEn: "Past verb with attached subject",
              irab: "The tāʾ is the subject.",
              depth: 2,
              children: [
                {
                  id: "q058-qultu-verb",
                  kind: "word",
                  surface: "قُلْ",
                  labelAr: "فِعْلٌ مَاضٍ",
                  labelEn: "Past verb",
                  depth: 3
                },
                {
                  id: "q058-ta-mutakallim",
                  kind: "morpheme",
                  surface: "تُ",
                  labelAr: "تَاءُ الْفَاعِلِ · ضَمِيرٌ مُتَّصِلٌ",
                  labelEn: "First-person subject pronoun attached to the verb",
                  irab: "فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
                  depth: 3
                }
              ]
            },
            {
              id: "q058-lahum",
              kind: "phrase",
              surface: "لَهُمْ",
              labelAr: "جَارٌّ وَمَجْرُورٌ",
              labelEn: "Prepositional phrase",
              function: "Recipient",
              depth: 2,
              children: [
                {
                  id: "q058-lam",
                  kind: "particle",
                  surface: "لِـ",
                  labelAr: "حَرْفُ جَرٍّ",
                  labelEn: "Preposition",
                  depth: 3
                },
                {
                  id: "q058-hum",
                  kind: "morpheme",
                  surface: "هُمْ",
                  labelAr: "ضَمِيرٌ مُتَّصِلٌ · اِسْمٌ مَجْرُورٌ",
                  labelEn: "Attached pronoun governed by the preposition",
                  irab: "فِي مَحَلِّ جَرٍّ بِاللَّامِ.",
                  depth: 3
                }
              ]
            }
          ]
        },
        {
          id: "q058-quote",
          kind: "sentence",
          surface: "إِنَّكُمْ تَعُقُّونَ ... وَقَدْ رَبَّوْكُمْ",
          labelAr: "مَقُولُ الْقَوْلِ",
          labelEn: "Quoted statement",
          function: "Embedded nominal sentence beginning with إِنَّ",
          irab: "Its internal predicate relationships are nested below.",
          depth: 1,
          children: [
            {
              id: "q058-inna",
              kind: "phrase",
              surface: "إِنَّكُمْ",
              labelAr: "حَرْفٌ نَاسِخٌ + اِسْمُ إِنَّ",
              labelEn: "Particle and its noun",
              function: "Opens the quoted nominal sentence",
              irab: "كُمْ ضَمِيرٌ مُتَّصِلٌ فِي مَحَلِّ نَصْبٍ.",
              depth: 2,
              children: [
                {
                  id: "q058-inna-particle",
                  kind: "particle",
                  surface: "إِنَّ",
                  labelAr: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ · حَرْفٌ نَاسِخٌ",
                  labelEn: "Inna particle",
                  depth: 3
                },
                {
                  id: "q058-inna-kum",
                  kind: "morpheme",
                  surface: "كُمْ",
                  labelAr: "ضَمِيرٌ مُتَّصِلٌ · اِسْمُ إِنَّ",
                  labelEn: "Attached pronoun · noun of إِنَّ",
                  irab: "فِي مَحَلِّ نَصْبٍ.",
                  depth: 3
                }
              ]
            },
            {
              id: "q058-predicate",
              kind: "sentence",
              surface: "تَعُقُّونَ آبَاءَكُمْ وَأُمَّهَاتِكُمْ كِبَارًا",
              labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
              labelEn: "Verbal clause",
              function: "Proposed خَبَرُ إِنَّ",
              irab: "The whole clause is analyzed as a predicate, not just its verb.",
              depth: 2,
              children: [
                {
                  id: "q058-verb",
                  kind: "word",
                  surface: "تَعُقُّونَ",
                  labelAr: "فِعْلٌ مُضَارِعٌ + وَاوُ الْجَمَاعَةِ",
                  labelEn: "Imperfect verb with subject",
                  irab: "ثُبُوتُ النُّونِ؛ الْوَاوُ فَاعِلٌ.",
                  depth: 3,
                  children: [
                    {
                      id: "q058-taqu-verb",
                      kind: "word",
                      surface: "تَعُقُّ",
                      labelAr: "فِعْلٌ مُضَارِعٌ",
                      labelEn: "Imperfect verb",
                      depth: 4
                    },
                    {
                      id: "q058-taqu-waw",
                      kind: "morpheme",
                      surface: "وَ",
                      labelAr: "وَاوُ الْجَمَاعَةِ · ضَمِيرٌ مُتَّصِلٌ",
                      labelEn: "Plural subject pronoun attached to the verb",
                      irab: "فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
                      depth: 4
                    },
                    {
                      id: "q058-taqu-nun",
                      kind: "morpheme",
                      surface: "نَ",
                      labelAr: "نُونُ الرَّفْعِ · عَلَامَةُ رَفْعِ الْأَفْعَالِ الْخَمْسَةِ",
                      labelEn: "Nūn marking the indicative form of the five verbs",
                      depth: 4
                    }
                  ]
                },
                {
                  id: "q058-objects",
                  kind: "phrase",
                  surface: "آبَاءَكُمْ وَأُمَّهَاتِكُمْ",
                  labelAr: "مَفْعُولٌ بِهِ + مَعْطُوفٌ",
                  labelEn: "Two coordinated objects",
                  function: "The people being disobeyed",
                  irab: "Both nouns are proposed as منصوبٌ.",
                  depth: 3,
                  reviewRequired: true,
                  children: [
                    {
                      id: "q058-abaa-kum",
                      kind: "word",
                      surface: "آبَاءَكُمْ",
                      labelAr: "مَفْعُولٌ بِهِ · مُضَافٌ + ضَمِيرٌ مُتَّصِلٌ",
                      labelEn: "Direct object with possessive pronoun",
                      irab: "آبَاءَ مَنْصُوبٌ وَهُوَ مُضَافٌ؛ كُمْ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ.",
                      depth: 4,
                      reviewRequired: true,
                      children: [
                        {
                          id: "q058-abaa",
                          kind: "word",
                          surface: "آبَاءَ",
                          labelAr: "مَفْعُولٌ بِهِ · مُضَافٌ",
                          labelEn: "Direct object · first term of iḍāfah",
                          irab: "مَنْصُوبٌ وَهُوَ مُضَافٌ.",
                          depth: 5
                        },
                        {
                          id: "q058-abaa-kum-suffix",
                          kind: "morpheme",
                          surface: "كُمْ",
                          labelAr: "ضَمِيرٌ مُتَّصِلٌ · مُضَافٌ إِلَيْهِ",
                          labelEn: "Attached pronoun · second term of iḍāfah",
                          irab: "فِي مَحَلِّ جَرٍّ.",
                          depth: 5
                        }
                      ]
                    },
                    {
                      id: "q058-wa-ammahat",
                      kind: "phrase",
                      surface: "وَأُمَّهَاتِكُمْ",
                      labelAr: "حَرْفُ عَطْفٍ + مَعْطُوفٌ",
                      labelEn: "Conjunction and coordinated noun phrase",
                      depth: 4,
                      reviewRequired: true,
                      children: [
                        {
                          id: "q058-wa-ammahat-particle",
                          kind: "particle",
                          surface: "وَ",
                          labelAr: "حَرْفُ عَطْفٍ",
                          labelEn: "Conjunction particle",
                          depth: 5
                        },
                        {
                          id: "q058-ummahat",
                          kind: "word",
                          surface: "أُمَّهَاتِكُمْ",
                          labelAr: "مَعْطُوفٌ · مُضَافٌ + ضَمِيرٌ مُتَّصِلٌ",
                          labelEn: "Coordinated noun with possessive pronoun",
                          irab: "مَنْصُوبٌ بِالْكَسْرَةِ نِيَابَةً عَنِ الْفَتْحَةِ؛ وَهُوَ مُضَافٌ، وَكُمْ مُضَافٌ إِلَيْهِ.",
                          depth: 5,
                          reviewRequired: true,
                          children: [
                            {
                              id: "q058-ummahat-noun",
                              kind: "word",
                              surface: "أُمَّهَاتِ",
                              labelAr: "مَعْطُوفٌ · مُضَافٌ",
                              labelEn: "Coordinated noun · first term of iḍāfah",
                              irab: "Proposed مَنْصُوبٌ بِالْكَسْرَةِ؛ compare the source's rule for the sound feminine plural.",
                              depth: 6,
                              reviewRequired: true
                            },
                            {
                              id: "q058-ummahat-kum-suffix",
                              kind: "morpheme",
                              surface: "كُمْ",
                              labelAr: "ضَمِيرٌ مُتَّصِلٌ · مُضَافٌ إِلَيْهِ",
                              labelEn: "Attached pronoun · second term of iḍāfah",
                              irab: "فِي مَحَلِّ جَرٍّ.",
                              depth: 6
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  id: "q058-kibaran",
                  kind: "word",
                  surface: "كِبَارًا",
                  labelAr: "حَالٌ",
                  labelEn: "Circumstantial word",
                  function: "Proposed to describe the parents",
                  irab: "مَنْصُوبٌ · confirm صاحب الحال.",
                  depth: 3
                }
              ]
            },
            {
              id: "q058-second",
              kind: "sentence",
              surface: "وَقَدْ رَبَّوْكُمْ صِغَارًا",
              labelAr: "جُمْلَةٌ مَعْطُوفَةٌ",
              labelEn: "Coordinated verbal clause",
              function: "Proposed coordinated predicate clause",
              depth: 2,
              children: [
                {
                  id: "q058-second-wa",
                  kind: "particle",
                  surface: "وَ",
                  labelAr: "حَرْفُ عَطْفٍ",
                  labelEn: "Conjunction particle",
                  depth: 3
                },
                {
                  id: "q058-qad",
                  kind: "particle",
                  surface: "قَدْ",
                  labelAr: "حَرْفُ تَحْقِيقٍ",
                  labelEn: "Particle of verification before a past verb",
                  depth: 3
                },
                {
                  id: "q058-rabbaw",
                  kind: "word",
                  surface: "رَبَّوْكُمْ",
                  labelAr: "فِعْلٌ مَاضٍ + وَاوُ الْجَمَاعَةِ + ضَمِيرٌ مُتَّصِلٌ",
                  labelEn: "Past verb with attached subject and object pronouns",
                  irab: "الْوَاوُ فَاعِلٌ، وَكُمْ فِي مَحَلِّ نَصْبٍ مَفْعُولٌ بِهِ.",
                  depth: 3,
                  children: [
                    {
                      id: "q058-rabbaw-verb",
                      kind: "word",
                      surface: "رَبَّوْ",
                      labelAr: "فِعْلٌ مَاضٍ",
                      labelEn: "Past verb",
                      depth: 4
                    },
                    {
                      id: "q058-rabbaw-waw",
                      kind: "morpheme",
                      surface: "وْ",
                      labelAr: "وَاوُ الْجَمَاعَةِ · ضَمِيرٌ مُتَّصِلٌ",
                      labelEn: "Plural subject pronoun attached to the verb",
                      irab: "فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
                      depth: 4
                    },
                    {
                      id: "q058-rabbaw-kum",
                      kind: "morpheme",
                      surface: "كُمْ",
                      labelAr: "ضَمِيرٌ مُتَّصِلٌ · مَفْعُولٌ بِهِ",
                      labelEn: "Attached direct object pronoun",
                      irab: "فِي مَحَلِّ نَصْبٍ.",
                      depth: 4
                    }
                  ]
                },
                {
                  id: "q058-sigharan",
                  kind: "word",
                  surface: "صِغَارًا",
                  labelAr: "حَالٌ",
                  labelEn: "Circumstantial word",
                  function: "Proposed to describe كُمْ",
                  irab: "مَنْصُوبٌ · confirm صاحب الحال.",
                  depth: 3
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    id: "fstu-nahw-tarkib-2026-q082",
    number: 82,
    page: 38,
    location: "Unit 4 · Section 1 · Verbal Phrase",
    complexity: "Intricate",
    title: "Temporal clause, circumstantial sentence, and relative clause",
    sourceText: "لما ذهبت إلى مكة دعوت الله وأنا طائف: إني أتوب إليك وأسألك علما ينفعني",
    sourceState: "Wording checked visually; exact printed-mark inventory pending.",
    learningText: "لَمَّا ذَهَبْتُ إِلَى مَكَّةَ دَعَوْتُ اللَّهَ وَأَنَا طَائِفٌ: إِنِّي أَتُوبُ إِلَيْكَ وَأَسْأَلُكَ عِلْمًا يَنْفَعُنِي",
    learningState: "Proposed full vowelization · teacher review",
    translation: "When I went to Makkah, I called upon Allah while making tawaf: I repent to You and ask You for knowledge that benefits me.",
    translationState: "Proposed translation · teacher review",
    notes: [
      "This is the highest-complexity prototype candidate. The semantic quotation boundary and the exact syntactic relation of the request to دَعَوْتُ اللَّهَ need instructor confirmation.",
      "The relative clause يَنْفَعُنِي is nested inside عِلْمًا and should not be flattened into a sibling of the main sentence.",
      "The diagram distinguishes the discourse group “content of the supplication” from syntactic grammatical roles."
    ],
    tree: {
      id: "q082-root",
      kind: "sentence",
      surface: "لَمَّا ... دَعَوْتُ اللَّهَ ...",
      labelAr: "تَرْكِيبٌ مُرَكَّبٌ",
      labelEn: "Nested construction",
      function: "A temporal clause frames the main action.",
      irab: "Clause boundaries and phrase roles are kept separate.",
      depth: 0,
      children: [
        {
          id: "q082-temporal",
          kind: "sentence",
          surface: "لَمَّا ذَهَبْتُ إِلَى مَكَّةَ",
          labelAr: "جُمْلَةٌ زَمَنِيَّةٌ",
          labelEn: "Temporal clause",
          function: "When I went to Makkah",
          irab: "Exact clause classification needs textbook-method review.",
          depth: 1,
          children: [
            {
              id: "q082-lamma",
              kind: "particle",
              surface: "لَمَّا",
              labelAr: "أَدَاةٌ زَمَنِيَّةٌ",
              labelEn: "Temporal marker",
              irab: "Its precise category and wording should be checked against the course terminology.",
              depth: 2,
              reviewRequired: true
            },
            {
              id: "q082-dhahab",
              kind: "sentence",
              surface: "ذَهَبْتُ إِلَى مَكَّةَ",
              labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
              labelEn: "Verbal clause",
              function: "The event introduced by لَمَّا",
              depth: 2,
              children: [
                {
                  id: "q082-verb",
                  kind: "word",
                  surface: "ذَهَبْتُ",
                  labelAr: "فِعْلٌ مَاضٍ + فَاعِلٌ",
                  labelEn: "Past verb with subject",
                  irab: "تُ is the subject pronoun.",
                  depth: 3,
                  children: [
                    {
                      id: "q082-dhahab-base",
                      kind: "word",
                      surface: "ذَهَبَ",
                      labelAr: "فِعْلٌ مَاضٍ",
                      labelEn: "Past verb",
                      irab: "مَبْنِيٌّ عَلَى السُّكُونِ عِنْدَ اتِّصَالِهِ بِتَاءِ الْفَاعِلِ.",
                      depth: 4
                    },
                    {
                      id: "q082-dhahab-ta",
                      kind: "morpheme",
                      surface: "تُ",
                      labelAr: "تَاءُ الْفَاعِلِ · ضَمِيرٌ مُتَّصِلٌ",
                      labelEn: "Attached first-person subject pronoun",
                      irab: "فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
                      depth: 4
                    }
                  ]
                },
                {
                  id: "q082-makkah",
                  kind: "phrase",
                  surface: "إِلَى مَكَّةَ",
                  labelAr: "جَارٌّ وَمَجْرُورٌ",
                  labelEn: "Prepositional phrase",
                  function: "Destination",
                  irab: "مَكَّةَ is a diptote; case needs review in context.",
                  depth: 3,
                  reviewRequired: true,
                  children: [
                    {
                      id: "q082-ila-makkah-preposition",
                      kind: "particle",
                      surface: "إِلَى",
                      labelAr: "حَرْفُ جَرٍّ",
                      labelEn: "Preposition",
                      depth: 4
                    },
                    {
                      id: "q082-makkah-noun",
                      kind: "word",
                      surface: "مَكَّةَ",
                      labelAr: "اِسْمٌ مَجْرُورٌ",
                      labelEn: "Proper noun governed by the preposition",
                      irab: "Its case sign needs review with the workbook's ممنوع من الصرف rule.",
                      depth: 4,
                      reviewRequired: true
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "q082-main",
          kind: "sentence",
          surface: "دَعَوْتُ اللَّهَ",
          labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
          labelEn: "Main verbal clause",
          function: "I called upon Allah",
          depth: 1,
          children: [
            {
              id: "q082-daaw",
              kind: "word",
              surface: "دَعَوْتُ",
              labelAr: "فِعْلٌ مَاضٍ + فَاعِلٌ",
              labelEn: "Past verb with subject",
              irab: "تُ is the subject pronoun.",
              depth: 2,
              children: [
                {
                  id: "q082-daaw-base",
                  kind: "word",
                          surface: "دَعَوْ",
                  labelAr: "فِعْلٌ مَاضٍ",
                  labelEn: "Past verb",
                  irab: "مَبْنِيٌّ عَلَى السُّكُونِ لِاتِّصَالِهِ بِتَاءِ الْفَاعِلِ.",
                  depth: 3
                },
                {
                  id: "q082-daaw-ta",
                  kind: "morpheme",
                  surface: "تُ",
                  labelAr: "تَاءُ الْفَاعِلِ · ضَمِيرٌ مُتَّصِلٌ",
                  labelEn: "Attached first-person subject pronoun",
                  irab: "فِي مَحَلِّ رَفْعٍ فَاعِلٌ.",
                  depth: 3
                }
              ]
            },
            {
              id: "q082-allah",
              kind: "word",
              surface: "اللَّهَ",
              labelAr: "مَفْعُولٌ بِهِ",
              labelEn: "Object",
              irab: "مَنْصُوبٌ",
              depth: 2
            }
          ]
        },
        {
          id: "q082-hal",
          kind: "sentence",
          surface: "وَأَنَا طَائِفٌ",
          labelAr: "جُمْلَةٌ اسْمِيَّةٌ فِي مَحَلِّ نَصْبٍ حَالٌ",
          labelEn: "Nominal sentence functioning as حال",
          function: "I was making tawaf",
          irab: "The sentence as a whole occupies the حال position.",
          depth: 1,
          children: [
            {
              id: "q082-wa-hal",
              kind: "particle",
              surface: "وَ",
              labelAr: "وَاوُ الْحَالِ",
              labelEn: "Circumstantial wāw",
              irab: "The sentence relation should be confirmed against the workbook's terminology.",
              depth: 2,
              reviewRequired: true
            },
            {
              id: "q082-ana",
              kind: "word",
              surface: "أَنَا",
              labelAr: "مُبْتَدَأٌ",
              labelEn: "Subject",
              irab: "مَرْفُوعٌ",
              depth: 2
            },
            {
              id: "q082-taif",
              kind: "word",
              surface: "طَائِفٌ",
              labelAr: "خَبَرٌ",
              labelEn: "Predicate",
              irab: "مَرْفُوعٌ",
              depth: 2
            }
          ]
        },
        {
          id: "q082-supplication",
          kind: "sentence",
          surface: "إِنِّي أَتُوبُ إِلَيْكَ وَأَسْأَلُكَ عِلْمًا يَنْفَعُنِي",
          labelAr: "مَضْمُونُ الدُّعَاءِ",
          labelEn: "Content of the supplication",
          function: "Discourse content after the colon; not assigned an unsupported sentence role.",
          depth: 1,
          children: [
            {
              id: "q082-inni",
              kind: "phrase",
              surface: "إِنِّي",
              labelAr: "إِنَّ + اِسْمُهَا",
              labelEn: "Particle and its noun",
              function: "Opens an emphasized nominal sentence",
              irab: "ي is ضمير متصل في محل نصب.",
              depth: 2,
              children: [
                {
                  id: "q082-inna-particle",
                  kind: "particle",
                  surface: "إِنَّ",
                  labelAr: "إِنَّ · حَرْفٌ نَاسِخٌ",
                  labelEn: "Inna particle",
                  depth: 3
                },
                {
                  id: "q082-inni-ya",
                  kind: "morpheme",
                  surface: "ي",
                  labelAr: "يَاءُ الْمُتَكَلِّمِ · اِسْمُ إِنَّ",
                  labelEn: "Attached first-person pronoun · noun of إِنَّ",
                  irab: "فِي مَحَلِّ نَصْبٍ.",
                  depth: 3
                }
              ]
            },
            {
              id: "q082-predicate",
              kind: "sentence",
              surface: "أَتُوبُ إِلَيْكَ وَأَسْأَلُكَ عِلْمًا ...",
              labelAr: "جُمْلَةٌ فِعْلِيَّةٌ",
              labelEn: "Verbal clause",
              function: "Proposed خَبَرُ إِنَّ",
              irab: "The coordinated predicates remain a clause-level group.",
              depth: 2,
              children: [
                {
                  id: "q082-atub",
                  kind: "sentence",
                  surface: "أَتُوبُ إِلَيْكَ",
                  labelAr: "فِعْلٌ + فَاعِلٌ مُسْتَتِرٌ + جَارٌّ وَمَجْرُورٌ",
                  labelEn: "First verbal predicate",
                  function: "The subject is an implied أنا.",
                  depth: 3,
                  children: [
                    {
                      id: "q082-atub-verb",
                      kind: "word",
                      surface: "أَتُوبُ",
                      labelAr: "فِعْلٌ مُضَارِعٌ",
                      labelEn: "Imperfect verb",
                      irab: "مَرْفُوعٌ؛ فَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ أَنَا.",
                      depth: 4,
                      children: [
                        {
                          id: "q082-atub-subject",
                          kind: "implicit",
                          surface: "أَنَا",
                          labelAr: "ضَمِيرٌ مُسْتَتِرٌ · فَاعِلٌ",
                          labelEn: "Implied subject pronoun",
                          irab: "مَحَلُّهُ الرَّفْعُ فَاعِلًا.",
                          depth: 5
                        }
                      ]
                    },
                    {
                      id: "q082-ilaika",
                      kind: "phrase",
                      surface: "إِلَيْكَ",
                      labelAr: "جَارٌّ وَمَجْرُورٌ",
                      labelEn: "Prepositional phrase",
                      depth: 4,
                      children: [
                        {
                          id: "q082-ilaika-ila",
                          kind: "particle",
                          surface: "إِلَى",
                          labelAr: "حَرْفُ جَرٍّ",
                          labelEn: "Preposition",
                          depth: 5
                        },
                        {
                          id: "q082-ilaika-ka",
                          kind: "morpheme",
                          surface: "كَ",
                          labelAr: "ضَمِيرٌ مُتَّصِلٌ · اِسْمٌ مَجْرُورٌ",
                          labelEn: "Attached second-person pronoun governed by إِلَى",
                          irab: "فِي مَحَلِّ جَرٍّ.",
                          depth: 5
                        }
                      ]
                    }
                  ]
                },
                {
                  id: "q082-ask",
                  kind: "sentence",
                  surface: "وَأَسْأَلُكَ عِلْمًا",
                  labelAr: "جُمْلَةٌ مَعْطُوفَةٌ",
                  labelEn: "Coordinated verbal clause",
                  function: "I ask You for knowledge",
                  depth: 3,
                  children: [
                    {
                      id: "q082-ask-wa",
                      kind: "particle",
                      surface: "وَ",
                      labelAr: "حَرْفُ عَطْفٍ",
                      labelEn: "Conjunction particle",
                      depth: 4
                    },
                    {
                      id: "q082-ask-verb",
                      kind: "word",
                      surface: "أَسْأَلُ",
                      labelAr: "فِعْلٌ مُضَارِعٌ",
                      labelEn: "Imperfect verb",
                      irab: "مَرْفُوعٌ؛ فَاعِلُهُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ أَنَا.",
                      depth: 4,
                      children: [
                        {
                          id: "q082-ask-subject",
                          kind: "implicit",
                          surface: "أَنَا",
                          labelAr: "ضَمِيرٌ مُسْتَتِرٌ · فَاعِلٌ",
                          labelEn: "Implied subject pronoun",
                          irab: "مَحَلُّهُ الرَّفْعُ فَاعِلًا.",
                          depth: 5
                        }
                      ]
                    },
                    {
                      id: "q082-ask-ka",
                      kind: "morpheme",
                      surface: "كَ",
                      labelAr: "ضَمِيرٌ مُتَّصِلٌ · مَفْعُولٌ بِهِ",
                      labelEn: "Attached second-person object pronoun",
                      irab: "فِي مَحَلِّ نَصْبٍ.",
                      depth: 4
                    },
                    {
                      id: "q082-alman",
                      kind: "word",
                      surface: "عِلْمًا",
                      labelAr: "مَفْعُولٌ بِهِ",
                      labelEn: "Object",
                      irab: "مَنْصُوبٌ",
                      depth: 4,
                      reviewRequired: true
                    },
                    {
                      id: "q082-relative",
                      kind: "sentence",
                      surface: "يَنْفَعُنِي",
                      labelAr: "جُمْلَةٌ فِعْلِيَّةٌ نَعْتٌ لِـ عِلْمًا",
                      labelEn: "Verbal relative clause modifying عِلْمًا",
                      function: "That benefits me",
                      irab: "The whole clause modifies the indefinite noun.",
                      depth: 4,
                      children: [
                        {
                          id: "q082-yanfa",
                          kind: "word",
                          surface: "يَنْفَعُ",
                          labelAr: "فِعْلٌ مُضَارِعٌ",
                          labelEn: "Imperfect verb",
                          irab: "The implied subject refers to عِلْمًا; confirm its formulation against the course method.",
                          depth: 5,
                          reviewRequired: true,
                          children: [
                            {
                              id: "q082-yanfa-subject",
                              kind: "implicit",
                              surface: "هُوَ",
                              labelAr: "ضَمِيرٌ مُسْتَتِرٌ · فَاعِلٌ",
                              labelEn: "Implied subject referring to عِلْمًا",
                              irab: "مَحَلُّهُ الرَّفْعُ فَاعِلًا.",
                              depth: 6,
                              reviewRequired: true
                            }
                          ]
                        },
                        {
                          id: "q082-ni",
                          kind: "phrase",
                          surface: "نِي",
                          labelAr: "نُونُ الْوِقَايَةِ + يَاءُ الْمُتَكَلِّمِ",
                          labelEn: "Protective nūn and attached first-person pronoun",
                          depth: 5,
                          children: [
                            {
                              id: "q082-ni-nun",
                              kind: "morpheme",
                              surface: "نِ",
                              labelAr: "نُونُ الْوِقَايَةِ",
                              labelEn: "Protective nūn",
                              depth: 6
                            },
                            {
                              id: "q082-ni-ya",
                              kind: "morpheme",
                              surface: "ي",
                              labelAr: "يَاءُ الْمُتَكَلِّمِ · مَفْعُولٌ بِهِ",
                              labelEn: "Attached first-person object pronoun",
                              irab: "فِي مَحَلِّ نَصْبٍ.",
                              depth: 6
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  ...appendixSamples
];
