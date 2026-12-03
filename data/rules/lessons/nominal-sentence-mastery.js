// UNIT 2, Section 1 content transcribed and structured from FSTU Nahw, pp. 33–44.
// Keep card IDs stable when extending this lesson; content is intentionally kept in this one file.
const flashcards = [
  // جملة اسمية on its own (pp. 34–35)
  ["own-definition", "Nominal sentence on its own", "What is a جُمْلَة اِسْمِيَّة on its own made up of?", "Two slots: مُبْتَدَأ and خَبَر.", "جُمْلَة اِسْمِيَّة", 34, "beginner"],
  ["own-mubtada-meaning", "Nominal sentence on its own", "What is a مُبْتَدَأ?", "The subject: the thing you are talking about.", "الرَّجُلُ صَادِقٌ — الرَّجُلُ is the مُبْتَدَأ.", 34, "beginner"],
  ["own-khabar-meaning", "Nominal sentence on its own", "What is a خَبَر?", "The information regarding the مُبْتَدَأ.", "الرَّجُلُ صَادِقٌ — صَادِقٌ is the خَبَر.", 34, "beginner"],
  ["own-order", "Nominal sentence on its own", "Which comes first in the textbook’s basic جُمْلَة اِسْمِيَّة: مُبْتَدَأ or خَبَر?", "The مُبْتَدَأ is followed by the خَبَر.", "The man is truthful. (p. 34)", 34, "beginner"],
  ["own-irab", "Nominal sentence on its own", "What is the i‘rāb of both the مُبْتَدَأ and خَبَر in a sentence on its own?", "Both are مَرْفُوعٌ.", "الرَّجُلُ صَادِقٌ", 34, "beginner"],
  ["own-definiteness", "Nominal sentence on its own", "What definiteness pattern does the textbook give for مُبْتَدَأ and خَبَر?", "The مُبْتَدَأ is مَعْرِفَةٌ; the خَبَر is نَكِرَةٌ.", "الرَّجُلُ صَادِقٌ", 34, "beginner"],
  ["own-ing", "Nominal sentence on its own", "What does the textbook’s ING rule say the خَبَر matches?", "The مُبْتَدَأ in i‘rāb, Number, and Gender.", "ING = I‘rāb, Number, Gender. (p. 34)", 34, "intermediate"],
  ["own-ing-i", "Nominal sentence on its own", "In ING, what does I stand for?", "I‘rāb.", "The خَبَر matches the مُبْتَدَأ in I‘rāb, Number, and Gender. (p. 34)", 34, "beginner"],
  ["own-ing-n", "Nominal sentence on its own", "In ING, what does N stand for?", "Number.", "The خَبَر matches the مُبْتَدَأ in I‘rāb, Number, and Gender. (p. 34)", 34, "beginner"],
  ["own-ing-g", "Nominal sentence on its own", "In ING, what does G stand for?", "Gender.", "The خَبَر matches the مُبْتَدَأ in I‘rāb, Number, and Gender. (p. 34)", 34, "beginner"],
  ["own-identify-man", "Nominal sentence on its own", "In الرَّجُلُ صَادِقٌ, which word is the مُبْتَدَأ?", "الرَّجُلُ — the man.", "صَادِقٌ is the خَبَر. (p. 34)", 34, "beginner"],
  ["own-identify-truthful", "Nominal sentence on its own", "In الرَّجُلُ صَادِقٌ, which word is the خَبَر?", "صَادِقٌ — truthful.", "الرَّجُلُ is the مُبْتَدَأ. (p. 34)", 34, "beginner"],
  ["own-translate-order", "Nominal sentence on its own", "When translating, which is translated first: the مُبْتَدَأ or the خَبَر?", "Translate the مُبْتَدَأ first, followed by the خَبَر.", "The man is truthful. (p. 34)", 34, "intermediate"],
  ["own-is-are", "Nominal sentence on its own", "What should English translation add even though there is no Arabic equivalent in the example?", "Add “is” or “are” as needed.", "The book’s translations include “The man is truthful” and “The men are truthful.” (p. 34)", 34, "intermediate"],
  ["own-tarkib", "Nominal sentence on its own", "Tarkīb: identify the two roles in النَّبِيُّ صَادِقٌ.", "النَّبِيُّ: مُبْتَدَأ; صَادِقٌ: خَبَر.", "The book shows this Tarkīb on p. 35.", 35, "intermediate"],
  ["own-second-khabar", "Nominal sentence on its own", "Can a مُبْتَدَأ have a second خَبَر?", "Yes. The book calls it خَبَرٌ ثَانٍ.", "اللَّهُ غَفُورٌ رَحِيمٌ — غَفُورٌ is خَبَر; رَحِيمٌ is خَبَرٌ ثَانٍ. (p. 35)", 35, "intermediate"],
  ["own-second-khabar-translation", "Nominal sentence on its own", "When translating a second خَبَر, what word may be added in English?", "“And.”", "Allah is forgiving and merciful. (p. 35)", 35, "beginner"],
  ["own-tarkib-definition", "Nominal sentence on its own", "What does Tarkīb (Grammatical Analysis) do?", "It analyses a sentence word by word to determine each component’s meaning and grammatical function.", "The book labels the main sentence parts above the text. (p. 35)", 35, "intermediate"],
  ["own-definite-pronoun-khabar", "Nominal sentence on its own", "When the مُبْتَدَأ is a ضَمِير, can the خَبَر be مَعْرِفَة?", "Yes.", "هُوَ الْحَيُّ — “He is the ever-living.” (p. 40)", 40, "advanced"],
  ["own-pronoun-ism", "Nominal sentence on its own", "In أَنَا يُوسُفُ, identify the مُبْتَدَأ and خَبَر.", "أَنَا: مُبْتَدَأ (a ضَمِير); يُوسُفُ: خَبَر.", "“I am Yusuf.” (p. 40)", 40, "intermediate"],

  // جملة اسمية with a فِعْل نَاقِص (pp. 36, 41–42, 44)
  ["prefix-nasikha", "جُمْلَة اِسْمِيَّة with a prefix", "What is the plural of نَاسِخَةٌ?", "نَوَاسِخُ.", "A نَاسِخَةٌ can be added before a جُمْلَة اِسْمِيَّة. (p. 36)", 36, "intermediate"],
  ["prefix-types", "جُمْلَة اِسْمِيَّة with a prefix", "What two types of نَوَاسِخُ does Part 2 introduce?", "فِعْلٌ نَاقِصٌ and حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ.", "Part 2: Prefixes. (p. 36)", 36, "beginner"],
  ["naqis-definition", "With a فِعْل نَاقِص", "How does the book define a فِعْلٌ نَاقِصٌ?", "An auxiliary verb which precedes a جُمْلَة اِسْمِيَّة.", "كَانَ and لَيْسَ are examples in this lesson. (p. 36)", 36, "beginner"],
  ["kana-renaming", "With a فِعْل نَاقِص", "When a فِعْلٌ نَاقِصٌ precedes a جُمْلَة اِسْمِيَّة, what is the مُبْتَدَأ then called?", "The اِسْم of that فِعْلٌ نَاقِصٌ, e.g. اِسْمُ كَانَ or اِسْمُ لَيْسَ.", "It remains مَرْفُوعٌ. (p. 36)", 36, "intermediate"],
  ["kana-subject-state", "With a فِعْل نَاقِص", "What is the state of اِسْمُ كَانَ?", "مَرْفُوعٌ.", "The original مُبْتَدَأ remains مَرْفُوعٌ. (p. 36)", 36, "beginner"],
  ["kana-khabar-renaming", "With a فِعْل نَاقِص", "When a فِعْلٌ نَاقِصٌ precedes a جُمْلَة اِسْمِيَّة, what is the خَبَر then called?", "The خَبَر of that فِعْلٌ نَاقِصٌ, e.g. خَبَرُ كَانَ or خَبَرُ لَيْسَ.", "It becomes مَنْصُوبٌ. (p. 36)", 36, "intermediate"],
  ["kana-khabar-state", "With a فِعْل نَاقِص", "What is the state of خَبَرُ كَانَ and خَبَرُ لَيْسَ?", "مَنْصُوبٌ.", "The textbook’s rule for a فِعْلٌ نَاقِصٌ. (p. 36)", 36, "beginner"],
  ["kana-gender", "With a فِعْل نَاقِص", "What happens to the gender of a فِعْلٌ نَاقِصٌ?", "It changes to agree with its اِسْم.", "كَانَ زَيْدٌ مَرِيضًا; كَانَتْ فَاطِمَةُ صَائِمَةً. (p. 36)", 36, "intermediate"],
  ["kana-translation", "With a فِعْل نَاقِص", "How does كَانَ change and translate a جُمْلَة اِسْمِيَّة?", "It changes it to the past tense and is translated “was.”", "كَانَ زَيْدٌ مَرِيضًا — Zaid was ill. (p. 36)", 36, "beginner"],
  ["laysa-translation", "With a فِعْل نَاقِص", "How does لَيْسَ change and translate a جُمْلَة اِسْمِيَّة?", "It changes it into the present negative and is translated “is not.”", "لَيْسَ زَيْدٌ مَرِيضًا — Zaid is not ill. (p. 36)", 36, "beginner"],
  ["kana-tarkib", "With a فِعْل نَاقِص", "Tarkīb: analyse كَانَ زَيْدٌ مَرِيضًا.", "كَانَ: فِعْلٌ نَاقِصٌ; زَيْدٌ: اِسْمُ كَانَ مَرْفُوعٌ; مَرِيضًا: خَبَرُ كَانَ مَنْصُوبٌ.", "Textbook Tarkīb example. (p. 36)", 36, "advanced"],
  ["laysa-tarkib", "With a فِعْل نَاقِص", "Tarkīb: analyse لَيْسَ زَيْدٌ مَرِيضًا.", "لَيْسَ: فِعْلٌ نَاقِصٌ; زَيْدٌ: اِسْمُ لَيْسَ مَرْفُوعٌ; مَرِيضًا: خَبَرُ لَيْسَ مَنْصُوبٌ.", "The book presents this structure on p. 36.", 36, "advanced"],
  ["kana-t-feminine", "With a فِعْل نَاقِص", "Complete the textbook’s feminine example: كَانَتْ فَاطِمَةُ ___.", "صَائِمَةً.", "The فِعْلٌ نَاقِصٌ agrees in gender with its اِسْم. (p. 36)", 36, "intermediate"],
  ["ma-mushabbaha", "With a prefix", "What does مَا الْمُشَبَّهَةُ بِلَيْسَ do to a جُمْلَة اِسْمِيَّة?", "It makes the sentence negative and changes its خَبَر into the مَنْصُوبٌ state, like لَيْسَ.", "مَا زَيْدٌ مَرِيضًا — “Zaid is not ill.” (p. 37)", 37, "advanced"],
  ["mushabbaha-definition", "With a حَرْف مُشَبَّه بِالْفِعْل", "What is a حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ?", "A particle which precedes a جُمْلَة اِسْمِيَّة.", "إِنَّ is taught as this type. (p. 37)", 37, "beginner"],
  ["inna-ism-state", "With a حَرْف مُشَبَّه بِالْفِعْل", "What happens to the مُبْتَدَأ when إِنَّ precedes a جُمْلَة اِسْمِيَّة?", "It is called اِسْمُ إِنَّ and becomes مَنْصُوبٌ.", "Rule of إِنَّ. (p. 37)", 37, "intermediate"],
  ["inna-khabar-state", "With a حَرْف مُشَبَّه بِالْفِعْل", "What happens to the خَبَر when إِنَّ precedes a جُمْلَة اِسْمِيَّة?", "It is called خَبَرُ إِنَّ and remains مَرْفُوعٌ.", "Rule of إِنَّ. (p. 37)", 37, "intermediate"],
  ["inna-translation", "With a حَرْف مُشَبَّه بِالْفِعْل", "What emphasis does إِنَّ add, and how may it be translated?", "It creates emphasis: “indeed,” “surely,” or “certainly,” followed by a comma.", "إِنَّ اللَّهَ غَفُورٌ — Indeed, Allah is forgiving. (p. 37)", 37, "intermediate"],
  ["inna-tarkib", "With a حَرْف مُشَبَّه بِالْفِعْل", "Tarkīb: analyse إِنَّ اللَّهَ غَفُورٌ.", "إِنَّ: حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ; اللَّهَ: اِسْمُ إِنَّ مَنْصُوبٌ; غَفُورٌ: خَبَرُ إِنَّ مَرْفُوعٌ.", "Textbook Tarkīb example. (p. 37)", 37, "advanced"],

  // Supplement: Pronouns (pp. 38–43)
  ["pronoun-word", "Pronouns", "What is the Arabic word for pronoun?", "ضَمِيرٌ; its plural is ضَمَائِرُ.", "Supplement: Pronouns. (p. 38)", 38, "beginner"],
  ["ism-zahir", "Pronouns", "What is اِسْمٌ ظَاهِرٌ?", "A regular noun which is not a pronoun.", "A regular noun can be replaced by a ضَمِير. (p. 38)", 38, "beginner"],
  ["pronoun-mabni", "Pronouns", "What does the book say about ضَمَائِرُ and their endings?", "Pronouns are مَبْنِيٌّ: their endings do not change because of grammatical state.", "Separate pronouns are used for each grammatical state. (p. 38)", 38, "intermediate"],
  ["pronoun-three-states", "Pronouns", "Which three grammatical-state groups of pronoun does the book list?", "ضَمِيرٌ مَرْفُوعٌ, ضَمِيرٌ مَنْصُوبٌ, and ضَمِيرٌ مَجْرُورٌ.", "The book illustrates أَنَا, نِي, and ـِي. (p. 38)", 38, "intermediate"],
  ["pronoun-persons", "Pronouns", "What are the three persons named in the pronoun supplement?", "First person مُتَكَلِّم; second person مُخَاطَب; third person غَائِب.", "The speaking person, addressee, and person spoken about. (p. 38)", 38, "beginner"],
  ["pronoun-sigha", "Pronouns", "What does the book call each pronoun form?", "صِيغَةٌ; its plural is صِيَغٌ.", "Each represents a gender, number, and person. (p. 38)", 38, "intermediate"],
  ["pronoun-count", "Pronouns", "How many forms are in each of the book’s ضَمِير مَرْفُوع, مَنْصُوب, and مَجْرُور groups?", "Fourteen forms in each group.", "The forms represent different gender, number, and person. (p. 38)", 38, "intermediate"],
  ["pronoun-mubtada-huwa", "Pronouns", "Which ضَمِيرُ الْمُبْتَدَأ represents “He / It (masculine singular)”?", "هُوَ.", "The book uses هُوَ for a masculine noun and هِيَ for a feminine noun. (pp. 39–40)", 39, "beginner"],
  ["pronoun-mubtada-hiya", "Pronouns", "Which ضَمِيرُ الْمُبْتَدَأ represents “She / It (feminine singular)”?", "هِيَ.", "Arabic has no neutral gender; هِيَ is used for feminine nouns. (p. 40)", 39, "beginner"],
  ["pronoun-dual", "Pronouns", "Which form appears for “They” dual in the pronoun table?", "هُمَا.", "The book distinguishes masculine and feminine dual using the صِيغَة row. (p. 39)", 39, "intermediate"],
  ["pronoun-masculine-plural", "Pronouns", "Which third-person masculine plural pronoun means “They”?", "هُمْ.", "الْغَائِبُونَ in the table. (p. 39)", 39, "beginner"],
  ["pronoun-feminine-plural", "Pronouns", "Which third-person feminine plural pronoun means “They”?", "هُنَّ.", "الْغَائِبَاتُ in the table. (p. 39)", 39, "beginner"],
  ["pronoun-first-plural", "Pronouns", "Which pronoun means “We”?", "نَحْنُ.", "First person: الْمُتَكَلِّمُونَ. (p. 39)", 39, "beginner"],
  ["pronoun-singular-confusion", "Pronouns", "Why does the book use m/f, s/d/p labels in its pronoun tables?", "English “you” and “they” do not show number and gender by themselves.", "m = masculine, f = feminine, s = singular, d = dual, p = plural. (p. 40)", 40, "intermediate"],
  ["kana-bariz", "Pronouns", "What is ضَمِيرٌ بَارِزٌ for اِسْمُ كَانَ or اِسْمُ لَيْسَ?", "A pronoun visible at the end of the verb.", "Examples include كُنْتُ (تُ) and كَانَا (ا). (p. 42)", 42, "intermediate"],
  ["kana-mustatir", "Pronouns", "What is ضَمِيرٌ مُسْتَتِرٌ in the lesson on كَانَ and لَيْسَ?", "A pronoun without a visible form at the end; the book identifies الْغَائِب and الْغَائِبَة forms.", "كَانَ (هُوَ); كَانَتْ (هِيَ). (p. 42)", 42, "intermediate"],
  ["kana-pronoun-visible-subject", "Pronouns", "In كُنْتُ صَادِقًا, what does the ending تُ represent?", "A ضَمِيرٌ بَارِزٌ serving as اِسْمُ كَانَ.", "The book’s Tarkīb identifies كُنْتُ as a فِعْلٌ نَاقِصٌ and its attached subject pronoun. (p. 42)", 42, "advanced"],
  ["kana-pronoun-hidden-subject", "Pronouns", "In كَانَ صَادِقًا with no following مَرْفُوعٌ اِسْمٌ ظَاهِرٌ, what is the اِسْمُ كَانَ?", "A ضَمِيرٌ مُسْتَتِرٌ: هُوَ.", "The hidden ضَمِير is the اِسْمُ كَانَ. (p. 42)", 42, "advanced"],
  ["kana-pronoun-visible-rule", "Pronouns", "When do the textbook’s الْغَائِب and الْغَائِبَة forms of كَانَ / لَيْسَ take an اِسْم ظَاهِر?", "When followed by an اِسْمٌ ظَاهِرٌ in the مَرْفُوعٌ state; that noun is اِسْمُ كَانَ or اِسْمُ لَيْسَ.", "كَانَتْ هِنْدٌ صَادِقَةً. (p. 42)", 42, "advanced"],
  ["kana-pronoun-hidden-rule", "Pronouns", "If the الْغَائِب or الْغَائِبَة form is not followed by a مَرْفُوعٌ اِسْم ظَاهِر, what does it contain?", "A ضَمِيرٌ مُسْتَتِرٌ which is اِسْمُ كَانَ or اِسْمُ لَيْسَ.", "كَانَ صَادِقًا (هُوَ); كَانَتْ صَادِقَةً (هِيَ). (p. 42)", 42, "advanced"],
  ["inna-attached-pronoun", "Pronouns with إِنَّ", "How may a ضَمِير occur as اِسْمُ إِنَّ?", "Separately or attached to إِنَّ.", "The table on p. 43 shows both forms.", 43, "intermediate"],
  ["inna-attached-he", "Pronouns with إِنَّ", "What attached form of اِسْمُ إِنَّ corresponds to هُوَ?", "إِنَّهُ.", "The attached pronoun is ـهُ. (p. 43)", 43, "beginner"],
  ["inna-attached-you", "Pronouns with إِنَّ", "What attached form of اِسْمُ إِنَّ corresponds to أَنْتَ?", "إِنَّكَ.", "The attached pronoun is ـكَ. (p. 43)", 43, "beginner"],
  ["inna-attached-i", "Pronouns with إِنَّ", "What are the two forms shown for first-person singular with إِنَّ?", "إِنِّي / إِنَّنِي.", "The book notes both forms. (p. 43)", 43, "advanced"],
  ["inna-attached-we", "Pronouns with إِنَّ", "What form of اِسْمُ إِنَّ corresponds to نَحْنُ?", "إِنَّنَا.", "The attached pronoun is ـنَا. (p. 43)", 43, "beginner"],
  ["particle-mabni", "With a حَرْف مُشَبَّه بِالْفِعْل", "What state does UNIT 1 assign to all حُرُوفٌ?", "مَبْنِيٌّ: they remain unchanged in all circumstances.", "UNIT 1, Part 3: Particles. (p. 27)", 27, "intermediate"],
  ["particle-amil", "With a حَرْف مُشَبَّه بِالْفِعْل", "What does عَامِلٌ mean for a particle?", "A governing particle which causes the i‘rāb of the following word(s) to change.", "UNIT 1, Part 3: Particles. (p. 27)", 27, "intermediate"],
  ["particle-ghayr-amil", "With a حَرْف مُشَبَّه بِالْفِعْل", "What does غَيْرُ عَامِلٍ mean for a particle?", "A non-governing particle which does not cause the i‘rāb of following word(s) to change.", "UNIT 1, Part 3: Particles. (p. 27)", 27, "intermediate"],
  ["inna-governance", "With a حَرْف مُشَبَّه بِالْفِعْل", "Using the book’s definition of عَامِلٌ, what does إِنَّ change in the following nominal sentence?", "It makes the مُبْتَدَأ (now اِسْمُ إِنَّ) مَنْصُوبٌ; خَبَر remains مَرْفُوعٌ.", "UNIT 1 defines عَامِلٌ by i‘rāb change (p. 27); UNIT 2 gives إِنَّ’s rule (p. 37).", 37, "advanced"],
  ["summary-own", "Textbook summary", "In its own form, what definiteness and i‘rāb does the summary assign to مُبْتَدَأ?", "مَعْرِفَةٌ and مَرْفُوعٌ.", "The خَبَر is نَكِرَةٌ and مَرْفُوعٌ. (p. 44)", 44, "intermediate"],
  ["summary-kana", "Textbook summary", "In the summary, what i‘rāb belongs to اِسْمُ كَانَ and خَبَرُ كَانَ?", "اِسْمُ كَانَ is مَرْفُوعٌ; خَبَرُ كَانَ is مَنْصُوبٌ.", "The same states are shown for اِسْمُ لَيْسَ and خَبَرُ لَيْسَ. (p. 44)", 44, "intermediate"],
  ["summary-inna", "Textbook summary", "In the summary, what i‘rāb belongs to اِسْمُ إِنَّ and خَبَرُ إِنَّ?", "اِسْمُ إِنَّ is مَنْصُوبٌ; خَبَرُ إِنَّ is مَرْفُوعٌ.", "(p. 44)", 44, "intermediate"],
  ["summary-pronoun-visible-hidden", "Textbook summary", "How does the summary distinguish ضَمِيرٌ بَارِزٌ from ضَمِيرٌ مُسْتَتِرٌ?", "بَارِزٌ is visible at the end of كَانَ / لَيْسَ; مُسْتَتِرٌ is hidden within them.", "(p. 44)", 44, "intermediate"]
].map(([id, rawCategory, question, answer, context, page, difficulty]) => {
  const category = rawCategory === "Nominal sentence on its own" || rawCategory === "Textbook summary" && id === "summary-own"
    ? "جُمْلَة اِسْمِيَّة on its Own"
    : rawCategory === "With a حَرْف مُشَبَّه بِالْفِعْل" || rawCategory === "Pronouns with إِنَّ" || id === "summary-inna"
      ? "جُمْلَة اِسْمِيَّة with a حَرْف مُشَبَّه بِالْفِعْل"
      : rawCategory === "Pronouns" || id === "summary-pronoun-visible-hidden"
        ? "Supplement: Pronouns"
        : id === "summary-kana"
          ? "جُمْلَة اِسْمِيَّة with a فِعْل نَاقِص"
          : "جُمْلَة اِسْمِيَّة with a فِعْل نَاقِص";
  return {
  id: `nominal-sentence-mastery-fc-${id}`,
  category,
  curriculumPartId: page === 44
    ? (id === "summary-own" ? "part-1" : id === "summary-pronoun-visible-hidden" ? "supplement-pronouns" : "part-2")
    : page >= 38 && page <= 43 ? "supplement-pronouns" : page === 27 || page >= 36 ? "part-2" : "part-1",
  question,
  answer,
  context,
  page,
  difficulty,
  tag: `${category} · ${difficulty}`
  };
});

const quiz = [
  { id: "form-own", prompt: "Which description matches جُمْلَة اِسْمِيَّة on its own?", choices: ["Two slots: مُبْتَدَأ and خَبَر", "A verb followed by a فَاعِل", "A particle followed by a verb"], answer: 0, feedback: "The textbook describes the basic form as مُبْتَدَأ followed by خَبَر. (p. 34)", page: 34 },
  { id: "own-state", prompt: "In a basic nominal sentence, what is the i‘rāb of مُبْتَدَأ and خَبَر?", choices: ["Both مَرْفُوعٌ", "Both مَنْصُوبٌ", "مُبْتَدَأ مَرْفُوعٌ; خَبَر مَجْرُورٌ"], answer: 0, feedback: "Both are مَرْفُوعٌ. (p. 34)", page: 34 },
  { id: "own-match", prompt: "The textbook’s ING rule says خَبَر matches مُبْتَدَأ in…", choices: ["I‘rāb, Number, and Gender", "Person, tense, and voice", "Definiteness, case, and word order"], answer: 0, feedback: "ING means I‘rāb, Number, and Gender. (p. 34)", page: 34 },
  { id: "own-role", prompt: "In النَّبِيُّ صَادِقٌ, which word is the خَبَر?", choices: ["النَّبِيُّ", "صَادِقٌ", "Both words"], answer: 1, feedback: "النَّبِيُّ is مُبْتَدَأ; صَادِقٌ is خَبَر. (p. 35)", page: 35 },
  { id: "second-khabar", prompt: "In اللَّهُ غَفُورٌ رَحِيمٌ, what is رَحِيمٌ called in the Tarkīb shown?", choices: ["خَبَرٌ ثَانٍ", "اِسْمُ كَانَ", "اِسْمٌ ظَاهِرٌ"], answer: 0, feedback: "The book labels رَحِيمٌ as خَبَرٌ ثَانٍ. (p. 35)", page: 35 },
  { id: "kana-form", prompt: "كَانَ changes the basic nominal sentence to which tense?", choices: ["Past", "Future", "Command"], answer: 0, feedback: "كَانَ is translated “was.” (p. 36)", page: 36 },
  { id: "kana-rules", prompt: "Choose the correct states after كَانَ: زَيْدٌ مَرِيضًا.", choices: ["زَيْدٌ: اِسْمُ كَانَ مَرْفُوعٌ; مَرِيضًا: خَبَرُ كَانَ مَنْصُوبٌ", "زَيْدٌ: مَنْصُوبٌ; مَرِيضًا: مَرْفُوعٌ", "Both are مَرْفُوعٌ"], answer: 0, feedback: "The original مُبْتَدَأ remains مَرْفُوعٌ; خَبَر becomes مَنْصُوبٌ. (p. 36)", page: 36 },
  { id: "kana-gender", prompt: "Why does the textbook use كَانَتْ فَاطِمَةُ?", choices: ["The فِعْلٌ نَاقِصٌ agrees in gender with its اِسْم", "The خَبَر is feminine, so the اِسْم changes", "Every nominal sentence must start with كَانَتْ"], answer: 0, feedback: "The gender of the فِعْلٌ نَاقِصٌ agrees with its اِسْم. (p. 36)", page: 36 },
  { id: "laysa-meaning", prompt: "How is لَيْسَ translated in this lesson?", choices: ["Is / are not", "Was / were", "Indeed"], answer: 0, feedback: "The book says لَيْسَ makes the sentence present negative. (p. 36)", page: 36 },
  { id: "ma-laysa", prompt: "What does مَا الْمُشَبَّهَةُ بِلَيْسَ do?", choices: ["Negates and makes خَبَر مَنْصُوبٌ", "Adds emphasis and makes اِسْم مَنْصُوبٌ", "Changes the sentence to past"], answer: 0, feedback: "It resembles لَيْسَ in rule and translation. (p. 37)", page: 37 },
  { id: "inna-form", prompt: "Which is the textbook’s حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ example?", choices: ["إِنَّ", "كَانَ", "هُوَ"], answer: 0, feedback: "Part 2 presents إِنَّ under this prefix type. (p. 37)", page: 37 },
  { id: "inna-rule", prompt: "Choose the correct analysis of إِنَّ اللَّهَ غَفُورٌ.", choices: ["اللَّهَ اِسْمُ إِنَّ مَنْصُوبٌ; غَفُورٌ خَبَرُ إِنَّ مَرْفُوعٌ", "اللَّهَ خَبَرُ إِنَّ مَرْفُوعٌ; غَفُورٌ اِسْمُ إِنَّ مَنْصُوبٌ", "Both words مَنْصُوبٌ"], answer: 0, feedback: "إِنَّ makes the مُبْتَدَأ مَنْصُوبٌ and the خَبَر remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "inna-translation", prompt: "Which translation can express the emphasis of إِنَّ?", choices: ["Indeed, surely, or certainly", "Was", "Is not"], answer: 0, feedback: "The book gives these emphasis translations. (p. 37)", page: 37 },
  { id: "pronoun-person", prompt: "Which Arabic term does the book use for the addressee (second person)?", choices: ["مُخَاطَب", "غَائِب", "مُتَكَلِّم"], answer: 0, feedback: "مُخَاطَب is the person being spoken to. (p. 38)", page: 38 },
  { id: "pronoun-state", prompt: "What happens to the endings of ضَمَائِرُ when their grammatical state changes?", choices: ["Their endings do not change; separate pronouns are used", "They always become مَنْصُوبٌ", "They take tanwīn"], answer: 0, feedback: "The book describes pronouns as مَبْنِيٌّ. (p. 38)", page: 38 },
  { id: "bariz", prompt: "A ضَمِيرٌ بَارِزٌ in the كَانَ / لَيْسَ section is…", choices: ["Visible at the end of the verb", "Hidden and not pronounced", "An اِسْمٌ ظَاهِرٌ"], answer: 0, feedback: "That is the definition given in the pronoun supplement. (p. 42)", page: 42 },
  { id: "mustatir", prompt: "If كَانَ is not followed by a مَرْفُوعٌ اِسْمٌ ظَاهِرٌ, what may serve as its اِسْم?", choices: ["A ضَمِيرٌ مُسْتَتِرٌ (هُوَ)", "A second خَبَر", "A ضَمِيرٌ مَجْرُورٌ"], answer: 0, feedback: "The hidden pronoun is the اِسْمُ كَانَ. (p. 42)", page: 42 },
  { id: "inna-attached", prompt: "Which attached form is listed for first-person plural with إِنَّ?", choices: ["إِنَّنَا", "إِنَّكَ", "إِنَّهُ"], answer: 0, feedback: "إِنَّنَا corresponds to “We.” (p. 43)", page: 43 },
  { id: "summary-states", prompt: "Which pair of states is correct according to the summary?", choices: ["اِسْمُ إِنَّ مَنْصُوبٌ; خَبَرُ إِنَّ مَرْفُوعٌ", "اِسْمُ إِنَّ مَرْفُوعٌ; خَبَرُ إِنَّ مَنْصُوبٌ", "Both مَجْرُورٌ"], answer: 0, feedback: "The summary gives اِسْمُ إِنَّ as مَنْصُوبٌ and خَبَرُ إِنَّ as مَرْفُوعٌ. (p. 44)", page: 44 },
  { id: "classify-forms", prompt: "Which sequence correctly classifies the three textbook sentence forms?", choices: ["الرَّجُلُ صَادِقٌ: on its own · كَانَ زَيْدٌ مَرِيضًا: with a فِعْل نَاقِص · إِنَّ اللَّهَ غَفُورٌ: with a حَرْف مُشَبَّه بِالْفِعْل", "All three are with a فِعْل نَاقِص", "Only إِنَّ اللَّهَ غَفُورٌ is a جُمْلَة اِسْمِيَّة"], answer: 0, feedback: "These are the three sentence forms summarized by the lesson. (pp. 34, 36–37, 44)", page: 44 },
  { id: "laysa-roles", prompt: "In لَيْسَ زَيْدٌ مَرِيضًا, which analysis is correct?", choices: ["زَيْدٌ is اِسْمُ لَيْسَ; مَرِيضًا is خَبَرُ لَيْسَ", "زَيْدٌ is خَبَرُ لَيْسَ; مَرِيضًا is اِسْمُ لَيْسَ", "Both are اِسْمُ لَيْسَ"], answer: 0, feedback: "The original مُبْتَدَأ is called اِسْمُ لَيْسَ; خَبَر becomes خَبَرُ لَيْسَ. (p. 36)", page: 36 },
  { id: "identify-case", prompt: "In كَانَ زَيْدٌ مَرِيضًا, which word is مَنْصُوبٌ?", choices: ["مَرِيضًا", "زَيْدٌ", "كَانَ"], answer: 0, feedback: "مَرِيضًا is خَبَرُ كَانَ and becomes مَنْصُوبٌ. (p. 36)", page: 36 },
  { id: "complete-kana", prompt: "Complete the textbook sentence: كَانَ زَيْدٌ ___.", choices: ["مَرِيضًا", "مَرِيضٌ", "مَرِيضٍ"], answer: 0, feedback: "خَبَرُ كَانَ is مَنْصُوبٌ: مَرِيضًا. (p. 36)", page: 36 },
  { id: "correct-khabar", prompt: "Choose the corrected form: إِنَّ اللَّهُ غَفُورٌ.", choices: ["إِنَّ اللَّهَ غَفُورٌ", "إِنَّ اللَّهِ غَفُورًا", "إِنَّ اللَّهُ غَفُورًا"], answer: 0, feedback: "إِنَّ makes اِسْمُ إِنَّ مَنْصُوبٌ; خَبَرُ إِنَّ remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "pronoun-mapping", prompt: "In كَانَ صَادِقًا, with no following مَرْفُوعٌ اِسْمٌ ظَاهِرٌ, how is its اِسْم identified?", choices: ["ضَمِيرٌ مُسْتَتِرٌ (هُوَ)", "ضَمِيرٌ بَارِزٌ (تُ)", "خَبَرٌ ثَانٍ"], answer: 0, feedback: "The hidden pronoun is the اِسْمُ كَانَ. (p. 42)", page: 42 },
  { id: "full-tarkib", prompt: "Choose the full Tarkīb of إِنَّ اللَّهَ غَفُورٌ.", choices: ["إِنَّ: حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ; اللَّهَ: اِسْمُ إِنَّ مَنْصُوبٌ; غَفُورٌ: خَبَرُ إِنَّ مَرْفُوعٌ", "إِنَّ: فِعْلٌ نَاقِصٌ; اللَّهَ: اِسْمُ كَانَ; غَفُورٌ: خَبَرُ كَانَ", "اللَّهَ: مُبْتَدَأ مَرْفُوعٌ; غَفُورٌ: خَبَر مَنْصُوبٌ"], answer: 0, feedback: "This follows the book’s Tarkīb labels and states for إِنَّ. (p. 37)", page: 37 },
  { id: "particle-governing-check", prompt: "Which statement applies the book’s particle definition to إِنَّ?", choices: ["It is عَامِلٌ in this construction because it changes اِسْمُ إِنَّ to مَنْصُوبٌ", "It is غَيْرُ عَامِلٍ because no i‘rāb changes", "It is a فِعْلٌ نَاقِصٌ"], answer: 0, feedback: "The particle lesson defines عَامِلٌ by a change in following i‘rāb; the إِنَّ rule changes its اِسْم. (pp. 27, 37)", page: 37 },
  { id: "tarkib-free-own", type: "text", prompt: "Blank Tarkīb: enter the role and state of each word in الرَّجُلُ صَادِقٌ, in order.", answerLabel: "Your Tarkīb (Arabic labels)", answerText: "مُبْتَدَأ مَرْفُوعٌ؛ خَبَر مَرْفُوعٌ", acceptedAnswers: ["مبتدأ مرفوع خبر مرفوع", "مبتدأ مرفوع خبر مرفوع", "mubtada marfoo khabar marfoo"], feedback: "The مُبْتَدَأ comes first; both it and خَبَر are مَرْفُوعٌ. (p. 34)", page: 34 },
  { id: "tarkib-free-kana", type: "text", prompt: "Blank Tarkīb: enter the role and state of each word in كَانَ زَيْدٌ مَرِيضًا, in order.", answerLabel: "Your Tarkīb (Arabic labels)", answerText: "فِعْلٌ نَاقِصٌ؛ اِسْمُ كَانَ مَرْفُوعٌ؛ خَبَرُ كَانَ مَنْصُوبٌ", acceptedAnswers: ["فعل ناقص اسم كان مرفوع خبر كان منصوب", "فعل ناقص اسم كان مرفوع خبر كان منصوب"], feedback: "The original مُبْتَدَأ remains مَرْفُوعٌ; خَبَر becomes مَنْصُوبٌ. (p. 36)", page: 36 },
  { id: "tarkib-free-inna", type: "text", prompt: "Blank Tarkīb: enter the role and state of each part in إِنَّ اللَّهَ غَفُورٌ, in order.", answerLabel: "Your Tarkīb (Arabic labels)", answerText: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ؛ اِسْمُ إِنَّ مَنْصُوبٌ؛ خَبَرُ إِنَّ مَرْفُوعٌ", acceptedAnswers: ["حرف مشبه بالفعل اسم ان منصوب خبر ان مرفوع", "حرف مشبه بالفعل اسم إن منصوب خبر إن مرفوع"], feedback: "إِنَّ makes its اِسْم مَنْصُوبٌ; خَبَرُ إِنَّ remains مَرْفُوعٌ. (p. 37)", page: 37 }
].map(question => ({
  ...question,
  curriculumPartId: question.page >= 38 && question.page <= 43 ? "supplement-pronouns"
    : question.page <= 35 ? "part-1" : "part-2",
  feedback: `${question.feedback}`
}));

const examples = [
  { id: "nominal-ex-man", arabic: "الرَّجُلُ صَادِقٌ", english: "The man is truthful.", page: 34, breakdown: [{ word: "الرَّجُلُ", role: "مُبْتَدَأ", meaning: "Subject · مَعْرِفَةٌ · مَرْفُوعٌ" }, { word: "صَادِقٌ", role: "خَبَر", meaning: "Information · نَكِرَةٌ · مَرْفُوعٌ" }] },
  { id: "nominal-ex-plural", arabic: "الرِّجَالُ صَادِقُونَ", english: "The men are truthful.", page: 34, breakdown: [{ word: "الرِّجَالُ", role: "مُبْتَدَأ", meaning: "Subject · مَرْفُوعٌ" }, { word: "صَادِقُونَ", role: "خَبَر", meaning: "Information · matches in number and gender" }] },
  { id: "nominal-ex-singular", arabic: "الرَّجُلُ صَادِقٌ", english: "The man is truthful. Textbook Tarkīb labels.", page: 35, breakdown: [{ word: "الرَّجُلُ", role: "مُبْتَدَأ", meaning: "مَعْرِفَةٌ · مَرْفُوعٌ" }, { word: "صَادِقٌ", role: "خَبَر", meaning: "نَكِرَةٌ · مَرْفُوعٌ" }] },
  { id: "nominal-ex-second-khabar", arabic: "اللَّهُ غَفُورٌ رَحِيمٌ", english: "Allah is forgiving and merciful.", page: 35, breakdown: [{ word: "اللَّهُ", role: "مُبْتَدَأ", meaning: "مَرْفُوعٌ" }, { word: "غَفُورٌ", role: "خَبَر", meaning: "مَرْفُوعٌ" }, { word: "رَحِيمٌ", role: "خَبَرٌ ثَانٍ", meaning: "Second information · مَرْفُوعٌ" }] },
  { id: "nominal-ex-kana", arabic: "كَانَ زَيْدٌ مَرِيضًا", english: "Zaid was ill.", page: 36, breakdown: [{ word: "كَانَ", role: "فِعْلٌ نَاقِصٌ", meaning: "Changes the nominal sentence to past" }, { word: "زَيْدٌ", role: "اِسْمُ كَانَ", meaning: "مَعْرِفَةٌ · مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ كَانَ", meaning: "نَكِرَةٌ · مَنْصُوبٌ" }] },
  { id: "nominal-ex-kana-fem", arabic: "كَانَتْ فَاطِمَةُ صَائِمَةً", english: "Fatimah was fasting.", page: 36, breakdown: [{ word: "كَانَتْ", role: "فِعْلٌ نَاقِصٌ", meaning: "Feminine form agrees with its اِسْم" }, { word: "فَاطِمَةُ", role: "اِسْمُ كَانَ", meaning: "مَرْفُوعٌ" }, { word: "صَائِمَةً", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-laysa", arabic: "لَيْسَ زَيْدٌ مَرِيضًا", english: "Zaid is not ill.", page: 36, breakdown: [{ word: "لَيْسَ", role: "فِعْلٌ نَاقِصٌ", meaning: "Present negative" }, { word: "زَيْدٌ", role: "اِسْمُ لَيْسَ", meaning: "مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ لَيْسَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-ma", arabic: "مَا زَيْدٌ مَرِيضًا", english: "Zaid is not ill.", page: 37, breakdown: [{ word: "مَا", role: "مَا الْمُشَبَّهَةُ بِلَيْسَ", meaning: "Negating particle" }, { word: "زَيْدٌ", role: "اِسْمُ مَا", meaning: "مَرْفُوعٌ" }, { word: "مَرِيضًا", role: "خَبَرُ مَا", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-inna", arabic: "إِنَّ اللَّهَ غَفُورٌ", english: "Indeed, Allah is forgiving.", page: 37, breakdown: [{ word: "إِنَّ", role: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", meaning: "Adds emphasis" }, { word: "اللَّهَ", role: "اِسْمُ إِنَّ", meaning: "مَنْصُوبٌ" }, { word: "غَفُورٌ", role: "خَبَرُ إِنَّ", meaning: "مَرْفُوعٌ" }] },
  { id: "nominal-ex-huwa", arabic: "هُوَ الْحَيُّ", english: "He is the ever-living.", page: 40, breakdown: [{ word: "هُوَ", role: "مُبْتَدَأ", meaning: "ضَمِيرٌ مَرْفُوعٌ" }, { word: "الْحَيُّ", role: "خَبَر", meaning: "مَعْرِفَةٌ is permitted as خَبَر when مُبْتَدَأ is a ضَمِير" }] },
  { id: "nominal-ex-ana", arabic: "أَنَا يُوسُفُ", english: "I am Yusuf.", page: 40, breakdown: [{ word: "أَنَا", role: "مُبْتَدَأ", meaning: "ضَمِيرٌ" }, { word: "يُوسُفُ", role: "خَبَر", meaning: "مَعْرِفَةٌ" }] },
  { id: "nominal-ex-kana-hidden", arabic: "كَانَ صَادِقًا", english: "He was truthful.", page: 42, breakdown: [{ word: "كَانَ", role: "فِعْلٌ نَاقِصٌ", meaning: "Its اِسْم is ضَمِيرٌ مُسْتَتِرٌ (هُوَ) when no مَرْفُوعٌ اِسْمٌ ظَاهِرٌ follows" }, { word: "صَادِقًا", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] },
  { id: "nominal-ex-kana-bariz", arabic: "كُنْتُ صَادِقًا", english: "I was truthful.", page: 42, breakdown: [{ word: "كُنْتُ", role: "فِعْلٌ نَاقِصٌ + ضَمِيرٌ بَارِزٌ", meaning: "تُ is اِسْمُ كَانَ" }, { word: "صَادِقًا", role: "خَبَرُ كَانَ", meaning: "مَنْصُوبٌ" }] }
].map(example => ({ ...example, curriculumPartId: example.page >= 38 ? "supplement-pronouns" : example.page <= 35 ? "part-1" : "part-2" }));

const commonMistakes = [
  { id: "nominal-mistake-khabar-state", incorrect: "كَانَ زَيْدٌ مَرِيضٌ", correct: "كَانَ زَيْدٌ مَرِيضًا", explanation: "With a فِعْلٌ نَاقِصٌ, خَبَرُ كَانَ is مَنْصُوبٌ. The book’s example is on p. 36.", page: 36 },
  { id: "nominal-mistake-inna-state", incorrect: "إِنَّ اللَّهُ غَفُورٌ", correct: "إِنَّ اللَّهَ غَفُورٌ", explanation: "With إِنَّ, اِسْمُ إِنَّ is مَنْصُوبٌ and خَبَرُ إِنَّ remains مَرْفُوعٌ. (p. 37)", page: 37 },
  { id: "nominal-mistake-kana-gender", incorrect: "كَانَ فَاطِمَةُ صَائِمَةً", correct: "كَانَتْ فَاطِمَةُ صَائِمَةً", explanation: "The gender of a فِعْلٌ نَاقِصٌ agrees with its اِسْم. The textbook gives كَانَتْ فَاطِمَةُ صَائِمَةً. (p. 36)", page: 36 }
].map(mistake => ({ ...mistake, curriculumPartId: "part-2" }));

export default {
  id: "nominal-sentence-mastery",
  subject: "nahw",
  title: "Jumla Ismiyyah",
  arabicTitle: "جُمْلَة اِسْمِيَّة",
  summary: "The textbook’s Part 1, Part 2, and Pronouns supplement, with focused rules, examples, flashcards, Tarkīb, and quizzes.",
  explanation: "UNIT 2, Section 1: Sentences. On its own, a جُمْلَة اِسْمِيَّة has two slots: مُبْتَدَأ (the subject / thing being discussed) followed by خَبَر (information about it). Both are مَرْفُوعٌ; مُبْتَدَأ is مَعْرِفَةٌ and خَبَر is نَكِرَةٌ; خَبَر matches مُبْتَدَأ in I‘rāb, Number, and Gender (ING). A second خَبَر is possible. When a فِعْلٌ نَاقِصٌ such as كَانَ or لَيْسَ precedes it, the مُبْتَدَأ becomes its اِسْم and stays مَرْفُوعٌ, while خَبَر becomes its خَبَر and is مَنْصُوبٌ; the verb’s gender agrees with its اِسْم. كَانَ gives past meaning (“was”); لَيْسَ makes the present negative (“is/are not”). مَا الْمُشَبَّهَةُ بِلَيْسَ follows the same rule and translation as لَيْسَ. When إِنَّ, a حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ, precedes the sentence, the مُبْتَدَأ becomes اِسْمُ إِنَّ and مَنْصُوبٌ; خَبَر becomes خَبَرُ إِنَّ and stays مَرْفُوعٌ. إِنَّ adds emphasis (“indeed,” “surely,” or “certainly”). The pronoun supplement covers the book’s pronoun forms, ضَمِير بَارِز / مُسْتَتِر for كَانَ and لَيْسَ, and attached or separate ضَمِير forms with إِنَّ.",
  curriculumParts: [
    { id: "part-1", title: "Part 1 — Subject and Information", summary: "The nominal sentence on its own: مُبْتَدَأ, خَبَر, ING agreement, translation, and a second خَبَر.", explanation: "A جُمْلَة اِسْمِيَّة on its own has مُبْتَدَأ followed by خَبَر. The textbook’s rules cover their i‘rāb, definiteness, ING matching, translation, Tarkīb, and a possible second خَبَر. (pp. 34–35)" },
    { id: "part-2", title: "Part 2 — Prefixes", summary: "فِعْلٌ نَاقِصٌ and حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ, including their rules and Tarkīb.", explanation: "The textbook presents two types of نَوَاسِخُ: a فِعْلٌ نَاقِصٌ, including كَانَ and لَيْسَ, and a حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ, including إِنَّ. مَا الْمُشَبَّهَةُ بِلَيْسَ is also covered. (pp. 36–37; supporting particle terminology p. 27)" },
    { id: "supplement-pronouns", title: "Supplement — Pronouns", summary: "Pronouns with مُبْتَدَأ, كَانَ / لَيْسَ, and إِنَّ, including apparent and hidden pronouns.", explanation: "The supplement reviews pronoun forms and their use as مُبْتَدَأ, the اِسْم of كَانَ / لَيْسَ, and the اِسْم of إِنَّ. It covers ضَمِيرٌ بَارِزٌ and ضَمِيرٌ مُسْتَتِرٌ and the textbook’s translations and tables. (pp. 38–43)" }
  ],
  sourceReferences: ["FSTU Nahw, UNIT 2 Section 1: Sentences, Part 1, Part 2, Pronouns supplement, and Summary, pp. 33–44. The relevant UNIT 1, Part 3: Particles terminology is on p. 27; مَا الْمُشَبَّهَةُ بِلَيْسَ is treated on p. 37."],
  terminologyCards: [
    { id: "term-rules-nominal-jumla-ismiyyah", category: "Jumla Ismiyyah", categoryArabic: "جُمْلَة اِسْمِيَّة", english: "Nominal sentence", arabic: "جُمْلَة اِسْمِيَّة", extra: "The textbook says it is made up of two slots: مُبْتَدَأ and خَبَر.", exampleArabic: "الرَّجُلُ صَادِقٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-mubtada", category: "Jumla Ismiyyah", categoryArabic: "جُمْلَة اِسْمِيَّة", english: "Subject", arabic: "مُبْتَدَأ", extra: "The thing you are talking about; in the sentence on its own it is مَعْرِفَةٌ and مَرْفُوعٌ.", exampleArabic: "الرَّجُلُ صَادِقٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar", category: "Jumla Ismiyyah", categoryArabic: "جُمْلَة اِسْمِيَّة", english: "Information", arabic: "خَبَر", extra: "The information regarding the مُبْتَدَأ; in a sentence on its own it is نَكِرَةٌ and مَرْفُوعٌ.", exampleArabic: "الرَّجُلُ صَادِقٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-second", category: "Jumla Ismiyyah", categoryArabic: "جُمْلَة اِسْمِيَّة", english: "Second information", arabic: "خَبَرٌ ثَانٍ", extra: "A second خَبَر may follow the مُبْتَدَأ; “and” can be added in translation.", exampleArabic: "اللَّهُ غَفُورٌ رَحِيمٌ", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-naqis", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Auxiliary verb", arabic: "فِعْلٌ نَاقِصٌ", extra: "An auxiliary verb which precedes a جُمْلَة اِسْمِيَّة.", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-kana", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Was", arabic: "كَانَ", extra: "كَانَ changes a جُمْلَة اِسْمِيَّة to the past tense and is translated “was.”", exampleArabic: "كَانَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-laysa", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Is / are not", arabic: "لَيْسَ", extra: "لَيْسَ changes a جُمْلَة اِسْمِيَّة into the present negative.", exampleArabic: "لَيْسَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-kana", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Subject of كَانَ", arabic: "اِسْمُ كَانَ", extra: "The original مُبْتَدَأ is called اِسْمُ كَانَ and remains مَرْفُوعٌ.", exampleArabic: "كَانَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-kana", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Information of كَانَ", arabic: "خَبَرُ كَانَ", extra: "The original خَبَر is called خَبَرُ كَانَ and becomes مَنْصُوبٌ.", exampleArabic: "كَانَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-laysa", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Subject of لَيْسَ", arabic: "اِسْمُ لَيْسَ", extra: "The original مُبْتَدَأ is called اِسْمُ لَيْسَ and remains مَرْفُوعٌ.", exampleArabic: "لَيْسَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-laysa", category: "Jumla Ismiyyah with a فِعْل نَاقِص", categoryArabic: "فِعْلٌ نَاقِصٌ", english: "Information of لَيْسَ", arabic: "خَبَرُ لَيْسَ", extra: "The original خَبَر is called خَبَرُ لَيْسَ and becomes مَنْصُوبٌ.", exampleArabic: "لَيْسَ زَيْدٌ مَرِيضًا", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-mushabbah", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Particle which resembles a verb", arabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", extra: "A particle which precedes a جُمْلَة اِسْمِيَّة.", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-inna", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Indeed", arabic: "إِنَّ", extra: "إِنَّ adds emphasis and is translated “indeed,” “surely,” or “certainly.”", exampleArabic: "إِنَّ اللَّهَ غَفُورٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-inna", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Subject of إِنَّ", arabic: "اِسْمُ إِنَّ", extra: "The original مُبْتَدَأ becomes اِسْمُ إِنَّ and is مَنْصُوبٌ.", exampleArabic: "إِنَّ اللَّهَ غَفُورٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-khabar-inna", category: "Jumla Ismiyyah with a حَرْف مُشَبَّه بِالْفِعْل", categoryArabic: "حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", english: "Information of إِنَّ", arabic: "خَبَرُ إِنَّ", extra: "The original خَبَر becomes خَبَرُ إِنَّ and remains مَرْفُوعٌ.", exampleArabic: "إِنَّ اللَّهَ غَفُورٌ", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-dameer", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Pronoun", arabic: "ضَمِيرٌ", extra: "The plural is ضَمَائِرُ; a pronoun can replace an اِسْمٌ ظَاهِرٌ.", difficulty: "beginner", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-ism-zahir", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Regular noun (not a pronoun)", arabic: "اِسْمٌ ظَاهِرٌ", extra: "A regular noun which can be replaced by a ضَمِيرٌ.", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-dameer-bariz", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Visible pronoun", arabic: "ضَمِيرٌ بَارِزٌ", extra: "A pronoun visible at the end of كَانَ or لَيْسَ.", exampleArabic: "كُنْتُ", difficulty: "intermediate", tags: ["grammar-terms", "rules"] },
    { id: "term-rules-nominal-dameer-mustatir", category: "Supplement: Pronouns", categoryArabic: "ضَمِيرٌ", english: "Hidden pronoun", arabic: "ضَمِيرٌ مُسْتَتِرٌ", extra: "A pronoun without a visible form at the end of كَانَ or لَيْسَ.", exampleArabic: "كَانَ (هُوَ)", difficulty: "intermediate", tags: ["grammar-terms", "rules"] }
  ],
  agreementTable: {
    curriculumPartId: "supplement-pronouns",
    className: "nominal-pronoun-table",
    caption: "Pronoun forms shown in the textbook for مُبْتَدَأ, اِسْمُ كَانَ / لَيْسَ, and اِسْمُ إِنَّ (pp. 39, 41, 43). The book’s alternate layouts are represented by the same listed forms.",
    headers: ["صِيغَة / Person", "ضَمِيرُ الْمُبْتَدَأ", "كَانَ / لَيْسَ + ضَمِير", "ضَمِيرُ اِسْمِ إِنَّ (attached)"],
    rows: [
      ["الْغَائِبُ · m/s", "هُوَ", "كَانَ (هُوَ) / لَيْسَ (هُوَ)", "ـهُ → إِنَّهُ"],
      ["الْغَائِبَانِ · m/d", "هُمَا", "كَانَا (ا) / لَيْسَا (ا)", "ـهُمَا → إِنَّهُمَا"],
      ["الْغَائِبُونَ · m/p", "هُمْ", "كَانُوا (و) / لَيْسُوا (و)", "ـهُمْ → إِنَّهُمْ"],
      ["الْغَائِبَةُ · f/s", "هِيَ", "كَانَتْ (هِيَ) / لَيْسَتْ (هِيَ)", "ـهَا → إِنَّهَا"],
      ["الْغَائِبَتَانِ · f/d", "هُمَا", "كَانَتَا (ا) / لَيْسَتَا (ا)", "ـهُمَا → إِنَّهُمَا"],
      ["الْغَائِبَاتُ · f/p", "هُنَّ", "كُنَّ (نَّ) / لَسْنَ (نَ)", "ـهُنَّ → إِنَّهُنَّ"],
      ["الْمُخَاطَبُ · m/s", "أَنْتَ", "كُنْتَ (تَ) / لَسْتَ (تَ)", "ـكَ → إِنَّكَ"],
      ["الْمُخَاطَبَانِ · m/d", "أَنْتُمَا", "كُنْتُمَا (تُمَا) / لَسْتُمَا (تُمَا)", "ـكُمَا → إِنَّكُمَا"],
      ["الْمُخَاطَبُونَ · m/p", "أَنْتُمْ", "كُنْتُمْ (تُمْ) / لَسْتُمْ (تُمْ)", "ـكُمْ → إِنَّكُمْ"],
      ["الْمُخَاطَبَةُ · f/s", "أَنْتِ", "كُنْتِ (تِ) / لَسْتِ (تِ)", "ـكِ → إِنَّكِ"],
      ["الْمُخَاطَبَتَانِ · f/d", "أَنْتُمَا", "كُنْتُمَا (تُمَا) / لَسْتُمَا (تُمَا)", "ـكُمَا → إِنَّكُمَا"],
      ["الْمُخَاطَبَاتُ · f/p", "أَنْتُنَّ", "كُنْتُنَّ (تُنَّ) / لَسْتُنَّ (تُنَّ)", "ـكُنَّ → إِنَّكُنَّ"],
      ["الْمُتَكَلِّمُ · s", "أَنَا", "كُنْتُ (تُ) / لَسْتُ (تُ)", "ـنِي → إِنِّي / إِنَّنِي"],
      ["الْمُتَكَلِّمُونَ · p", "نَحْنُ", "كُنَّا (نَا) / لَسْنَا (نَا)", "ـنَا → إِنَّنَا"]
    ]
  },
  examples,
  commonMistakes,
  flashcards,
  quiz
};
