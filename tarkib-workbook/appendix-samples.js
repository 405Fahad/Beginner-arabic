/*
 * Appendix selections 11–35 transcribed from the user-supplied 2026 workbook.
 * The workbook leaves the Translation/Tarkīb grid blank. Translations below
 * are proposed, and the word cards are student-assigned practice, not a key.
 * Keep the embedded PDF page as the source of truth for printed orthography.
 */
const drafts = [
  {
    number: 11, page: 65, title: "A prayer for spouses and children",
    sourceText: "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    translation: "And those who pray, ‘Our Lord, grant us comfort in our spouses and children, and make us examples for the mindful.’"
  },
  {
    number: 12, page: 65, title: "A warning against speaking falsely about God",
    sourceText: "الْيَوْمَ تُجْزَوْنَ عَذَابَ الْهُونِ بِمَا كُنْتُمْ تَقُولُونَ عَلَى اللَّهِ غَيْرَ الْحَقِّ وَكُنْتُمْ عَنْ آيَاتِهِ تَسْتَكْبِرُونَ",
    translation: "Today you are repaid with the punishment of humiliation for speaking falsely about Allah and arrogantly rejecting His signs."
  },
  {
    number: 13, page: 65, title: "A saying about detachment",
    sourceText: "قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ ازْهَدْ فِي الدُّنْيَا يُحِبَّكَ اللَّهُ وَازْهَدْ فِيمَا فِي أَيْدِي النَّاسِ يُحِبَّكَ النَّاسُ",
    translation: "The Messenger of Allah said: ‘Be detached from this world and Allah will love you; be detached from what people possess and people will love you.’"
  },
  {
    number: 14, page: 66, title: "Two foundations compared",
    sourceText: "أَفَمَنْ أَسَّسَ بُنْيَانَهُ عَلَى تَقْوَى مِنَ اللَّهِ وَرِضْوَانٍ خَيْرٌ أَمْ مَنْ أَسَّسَ بُنْيَانَهُ عَلَى شَفَا جُرُفٍ هَارٍ فَانْهَارَ بِهِ فِي نَارِ جَهَنَّمَ",
    translation: "Is the one who builds on mindfulness of Allah and His good pleasure better, or the one who builds on the edge of a crumbling bank that collapses with him into Hellfire?"
  },
  {
    number: 15, page: 66, title: "The effects of intoxicants and gambling",
    sourceText: "إِنَّمَا يُرِيدُ الشَّيْطَانُ أَنْ يُوقِعَ بَيْنَكُمُ الْعَدَاوَةَ وَالْبَغْضَاءَ فِي الْخَمْرِ وَالْمَيْسِرِ وَيَصُدَّكُمْ عَنْ ذِكْرِ اللَّهِ وَعَنِ الصَّلَاةِ",
    translation: "Satan seeks to stir hostility and hatred among you through intoxicants and gambling, and to turn you away from remembering Allah and from prayer."
  },
  {
    number: 16, page: 66, title: "Steadfastness and the angels’ reassurance",
    sourceText: "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنْتُمْ تُوعَدُونَ",
    translation: "Those who say, ‘Our Lord is Allah,’ then remain steadfast, receive the angels’ reassurance: ‘Do not fear or grieve; rejoice in the Garden you were promised.’"
  },
  {
    number: 17, page: 66, title: "Do not despair of divine mercy",
    sourceText: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ",
    translation: "Say: ‘O My servants who have wronged themselves, do not despair of Allah’s mercy. Allah forgives all sins; He is the All-Forgiving, Most Merciful.’"
  },
  {
    number: 18, page: 66, title: "Concealing clear guidance",
    sourceText: "إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلْنَا مِنَ الْبَيِّنَاتِ وَالْهُدَى مِنْ بَعْدِ مَا بَيَّنَّاهُ لِلنَّاسِ فِي الْكِتَابِ أُولَئِكَ يَلْعَنُهُمُ اللَّهُ وَيَلْعَنُهُمُ اللَّاعِنُونَ",
    translation: "Those who conceal the clear proofs and guidance We sent down after We made them clear to people in the Book are cursed by Allah and by those who curse."
  },
  {
    number: 19, page: 66, title: "A prayer for gratitude and righteous company",
    sourceText: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ",
    translation: "My Lord, inspire me to give thanks for Your blessing upon me and my parents, to do what pleases You, and by Your mercy admit me among Your righteous servants."
  },
  {
    number: 20, page: 66, title: "A prayer for forgiveness and light",
    sourceText: "عَسَى رَبُّكُمْ أَنْ يُكَفِّرَ عَنْكُمْ سَيِّئَاتِكُمْ وَيُدْخِلَكُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ يَوْمَ لَا يُخْزِي اللَّهُ النَّبِيَّ وَالَّذِينَ آمَنُوا مَعَهُ",
    translation: "Perhaps your Lord will erase your misdeeds and admit you to gardens beneath which rivers flow, on the Day Allah will not disgrace the Prophet and those who believed with him."
  },
  {
    number: 21, page: 66, title: "Speak rightly and obey God and His Messenger",
    sourceText: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَقُولُوا قَوْلًا سَدِيدًا يُصْلِحْ لَكُمْ أَعْمَالَكُمْ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ وَمَنْ يُطِعِ اللَّهَ وَرَسُولَهُ فَقَدْ فَازَ فَوْزًا عَظِيمًا",
    translation: "Believers, be mindful of Allah and speak rightly; He will set your deeds right and forgive your sins. Whoever obeys Allah and His Messenger has achieved a great triumph."
  },
  {
    number: 22, page: 67, title: "Protect your families from the Fire",
    sourceText: "يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ عَلَيْهَا مَلَائِكَةٌ غِلَاظٌ شِدَادٌ لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ",
    translation: "Believers, protect yourselves and your families from a Fire fueled by people and stones, guarded by stern, powerful angels who do not disobey Allah and do as they are commanded."
  },
  {
    number: 23, page: 67, title: "Gardens and the greater pleasure",
    sourceText: "وَعَدَ اللَّهُ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَمَسَاكِنَ طَيِّبَةً فِي جَنَّاتِ عَدْنٍ وَرِضْوَانٌ مِنَ اللَّهِ أَكْبَرُ ذَلِكَ هُوَ الْفَوْزُ الْعَظِيمُ",
    translation: "Allah has promised believing men and women gardens with rivers beneath them, good dwellings in Gardens of Eden, and—greater still—His pleasure. That is the supreme triumph."
  },
  {
    number: 24, page: 67, title: "The creation of humanity and family ties",
    sourceText: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ مِنْ نَفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا",
    translation: "People, be mindful of your Lord, who created you from one soul and created its mate from it, then spread many men and women from the two. Be mindful of Allah, in whose name you ask one another, and of family ties. Allah is ever watchful over you."
  },
  {
    number: 25, page: 67, title: "Protect your families from the Fire · repeated selection",
    sourceText: "يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ عَلَيْهَا مَلَائِكَةٌ غِلَاظٌ شِدَادٌ لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ",
    translation: "Believers, protect yourselves and your families from a Fire fueled by people and stones, guarded by stern, powerful angels who do not disobey Allah and do as they are commanded."
  },
  {
    number: 26, page: 67, title: "The fly and the weakness of false objects of worship",
    sourceText: "يَا أَيُّهَا النَّاسُ ضُرِبَ مَثَلٌ فَاسْتَمِعُوا لَهُ إِنَّ الَّذِينَ تَدْعُونَ مِنْ دُونِ اللَّهِ لَنْ يَخْلُقُوا ذُبَابًا وَلَوِ اجْتَمَعُوا لَهُ وَإِنْ يَسْلُبْهُمُ الذُّبَابُ شَيْئًا لَا يَسْتَنْقِذُوهُ مِنْهُ ضَعُفَ الطَّالِبُ وَالْمَطْلُوبُ مَا قَدَرُوا اللَّهَ حَقَّ قَدْرِهِ إِنَّ اللَّهَ لَقَوِيٌّ عَزِيزٌ",
    translation: "People, an example is given, so listen: those you invoke besides Allah could not create a fly even if they joined together; if it took something from them, they could not recover it. Weak are the seeker and the sought. They have not valued Allah as He deserves; Allah is Strong and Mighty."
  },
  {
    number: 27, page: 67, title: "Patience, prayer, generosity, and peace",
    sourceText: "وَالَّذِينَ صَبَرُوا ابْتِغَاءَ وَجْهِ رَبِّهِمْ وَأَقَامُوا الصَّلَاةَ وَأَنْفَقُوا مِمَّا رَزَقْنَاهُمْ سِرًّا وَعَلَانِيَةً وَيَدْرَءُونَ بِالْحَسَنَةِ السَّيِّئَةَ أُولَئِكَ لَهُمْ عُقْبَى الدَّارِ جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا وَمَنْ صَلَحَ مِنْ آبَائِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ وَالْمَلَائِكَةُ يَدْخُلُونَ عَلَيْهِمْ مِنْ كُلِّ بَابٍ سَلَامٌ عَلَيْكُمْ بِمَا صَبَرْتُمْ فَنِعْمَ عُقْبَى الدَّارِ",
    translation: "Those who patiently seek their Lord’s pleasure, establish prayer, give from what We provided in secret and openly, and repel evil with good will have the best home: Gardens of Eden. They and their righteous families will enter, and the angels will greet them: ‘Peace be upon you for your patience.’"
  },
  {
    number: 28, page: 68, title: "Signs in creation",
    sourceText: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَالْفُلْكِ الَّتِي تَجْرِي فِي الْبَحْرِ بِمَا يَنْفَعُ النَّاسَ وَمَا أَنْزَلَ اللَّهُ مِنَ السَّمَاءِ مِنْ مَاءٍ فَأَحْيَا بِهِ الْأَرْضَ بَعْدَ مَوْتِهَا وَبَثَّ فِيهَا مِنْ كُلِّ دَابَّةٍ وَتَصْرِيفِ الرِّيَاحِ وَالسَّحَابِ الْمُسَخَّرِ بَيْنَ السَّمَاءِ وَالْأَرْضِ لَآيَاتٍ لِقَوْمٍ يَعْقِلُونَ",
    translation: "In the creation of the heavens and earth, the alternation of night and day, the ships that sail the sea for people’s benefit, the rain by which Allah revives the earth, the creatures spread across it, and the winds and clouds are signs for people who reason."
  },
  {
    number: 29, page: 68, title: "The testimony of hearing, sight, and skin",
    sourceText: "وَاذْكُرْ يَوْمَ يُحْشَرُ أَعْدَاءُ اللَّهِ إِلَى النَّارِ فَهُمْ يُوزَعُونَ حَتَّى إِذَا مَا جَاءُوهَا شَهِدَ عَلَيْهِمْ سَمْعُهُمْ وَأَبْصَارُهُمْ وَجُلُودُهُمْ بِمَا كَانُوا يَعْمَلُونَ وَقَالُوا لِجُلُودِهِمْ لِمَ شَهِدْتُمْ عَلَيْنَا قَالُوا أَنْطَقَنَا اللَّهُ الَّذِي أَنْطَقَ كُلَّ شَيْءٍ وَهُوَ خَلَقَكُمْ أَوَّلَ مَرَّةٍ وَإِلَيْهِ تُرْجَعُونَ وَمَا كُنْتُمْ تَسْتَتِرُونَ أَنْ يَشْهَدَ عَلَيْكُمْ سَمْعُكُمْ وَلَا أَبْصَارُكُمْ وَلَا جُلُودُكُمْ وَلَكِنْ ظَنَنْتُمْ أَنَّ اللَّهَ لَا يَعْلَمُ كَثِيرًا مِمَّا تَعْمَلُونَ وَذَلِكُمْ ظَنُّكُمُ الَّذِي ظَنَنْتُمْ بِرَبِّكُمْ أَرْدَاكُمْ فَأَصْبَحْتُمْ مِنَ الْخَاسِرِينَ",
    translation: "Recall the Day Allah’s enemies are gathered for the Fire. Their hearing, sight, and skins will testify to what they did. They will question their skins, which will answer that Allah made them speak. They had not hidden from their own senses; rather, they assumed Allah did not know much of what they did. That assumption ruined them, and they became losers."
  },
  {
    number: 30, page: 68, title: "The covenant with the children of Adam",
    sourceText: "أَلَمْ أَعْهَدْ إِلَيْكُمْ يَا بَنِي آدَمَ أَنْ لَا تَعْبُدُوا الشَّيْطَانَ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ وَأَنِ اعْبُدُونِي هَذَا صِرَاطٌ مُسْتَقِيمٌ وَلَقَدْ أَضَلَّ مِنْكُمْ جِبِلًّا كَثِيرًا أَفَلَمْ تَكُونُوا تَعْقِلُونَ هَذِهِ جَهَنَّمُ الَّتِي كُنْتُمْ تُوعَدُونَ اصْلَوْهَا الْيَوْمَ بِمَا كُنْتُمْ تَكْفُرُونَ الْيَوْمَ نَخْتِمُ عَلَى أَفْوَاهِهِمْ وَتُكَلِّمُنَا أَيْدِيهِمْ وَتَشْهَدُ أَرْجُلُهُمْ بِمَا كَانُوا يَكْسِبُونَ",
    translation: "Children of Adam, did I not command you not to worship Satan, your clear enemy, but to worship Me? This is a straight path. He led many of you astray. Is this not the Hell you were promised? Today their mouths will be sealed; their hands will speak to Us and their feet will testify to what they earned."
  },
  {
    number: 31, page: 68, title: "Hasten to forgiveness and Paradise",
    sourceText: "وَسَارِعُوا إِلَى مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ الَّذِينَ يُنْفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ وَمَنْ يَغْفِرُ الذُّنُوبَ إِلَّا اللَّهُ وَلَمْ يُصِرُّوا عَلَى مَا فَعَلُوا وَهُمْ يَعْلَمُونَ",
    translation: "Hasten to forgiveness from your Lord and a Garden as vast as the heavens and earth, prepared for the mindful: those who give in ease and hardship, restrain anger, forgive people, and, when they sin, remember Allah and seek forgiveness without persisting knowingly."
  },
  {
    number: 32, page: 69, title: "The good word and the bad word",
    sourceText: "أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ تُؤْتِي أُكُلَهَا كُلَّ حِينٍ بِإِذْنِ رَبِّهَا وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ لَعَلَّهُمْ يَتَذَكَّرُونَ وَمَثَلُ كَلِمَةٍ خَبِيثَةٍ كَشَجَرَةٍ خَبِيثَةٍ اجْتُثَّتْ مِنْ فَوْقِ الْأَرْضِ مَا لَهَا مِنْ قَرَارٍ يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ وَيُضِلُّ اللَّهُ الظَّالِمِينَ وَيَفْعَلُ اللَّهُ مَا يَشَاءُ",
    translation: "A good word is like a good tree, firmly rooted and reaching into the sky, yielding fruit by its Lord’s permission. A bad word is like a bad tree uprooted from the earth, with no stability. Allah makes the believers firm in this life and the Hereafter, leaves wrongdoers to stray, and does what He wills."
  },
  {
    number: 33, page: 69, title: "Remembrance, reflection, and supplication",
    sourceText: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَى جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ رَبَّنَا إِنَّكَ مَنْ تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ وَمَا لِلظَّالِمِينَ مِنْ أَنْصَارٍ رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ رَبَّنَا وَآتِنَا مَا وَعَدْتَنَا عَلَى رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
    translation: "In the creation of the heavens and earth and the alternation of night and day are signs for people of understanding, who remember Allah in every posture and reflect on creation. They pray: ‘Our Lord, You did not create this in vain; protect us from the Fire, forgive us, erase our sins, let us die among the righteous, fulfill Your promise, and do not disgrace us on the Day of Resurrection.’"
  },
  {
    number: 34, page: 69, title: "The qualities of successful believers",
    sourceText: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ وَالَّذِينَ هُمْ لِلزَّكَاةِ فَاعِلُونَ وَالَّذِينَ هُمْ لِفُرُوجِهِمْ حَافِظُونَ إِلَّا عَلَى أَزْوَاجِهِمْ أَوْ مَا مَلَكَتْ أَيْمَانُهُمْ فَإِنَّهُمْ غَيْرُ مَلُومِينَ فَمَنِ ابْتَغَى وَرَاءَ ذَلِكَ فَأُولَئِكَ هُمُ الْعَادُونَ وَالَّذِينَ هُمْ لِأَمَانَاتِهِمْ وَعَهْدِهِمْ رَاعُونَ وَالَّذِينَ هُمْ عَلَى صَلَوَاتِهِمْ يُحَافِظُونَ أُولَئِكَ هُمُ الْوَارِثُونَ الَّذِينَ يَرِثُونَ الْفِرْدَوْسَ هُمْ فِيهَا خَالِدُونَ",
    translation: "The believers have succeeded: they are humble in prayer, turn away from idle speech, give zakāh, guard their chastity except with their spouses, keep trusts and promises, and maintain their prayers. They will inherit Paradise and remain there."
  },
  {
    number: 35, page: 70, title: "The servants of the Most Merciful",
    sourceText: "وَعِبَادُ الرَّحْمَانِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا وَالَّذِينَ يَبِيتُونَ لِرَبِّهِمْ سُجَّدًا وَقِيَامًا وَالَّذِينَ يَقُولُونَ رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ إِنَّ عَذَابَهَا كَانَ غَرَامًا إِنَّهَا سَاءَتْ مُسْتَقَرًّا وَمُقَامًا وَالَّذِينَ إِذَا أَنْفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَلِكَ قَوَامًا وَالَّذِينَ لَا يَدْعُونَ مَعَ اللَّهِ إِلَهًا آخَرَ وَلَا يَقْتُلُونَ النَّفْسَ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ وَلَا يَزْنُونَ وَمَنْ يَفْعَلْ ذَلِكَ يَلْقَ أَثَامًا يُضَاعَفْ لَهُ الْعَذَابُ يَوْمَ الْقِيَامَةِ وَيَخْلُدْ فِيهِ مُهَانًا إِلَّا مَنْ تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ وَكَانَ اللَّهُ غَفُورًا رَحِيمًا وَمَنْ تَابَ وَعَمِلَ صَالِحًا فَإِنَّهُ يَتُوبُ إِلَى اللَّهِ مَتَابًا وَالَّذِينَ لَا يَشْهَدُونَ الزُّورَ وَإِذَا مَرُّوا بِاللَّغْوِ مَرُّوا كِرَامًا وَالَّذِينَ إِذَا ذُكِّرُوا بِآيَاتِ رَبِّهِمْ لَمْ يَخِرُّوا عَلَيْهَا صُمًّا وَعُمْيَانًا وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا أُولَئِكَ يُجْزَوْنَ الْغُرْفَةَ بِمَا صَبَرُوا وَيُلَقَّوْنَ فِيهَا تَحِيَّةً وَسَلَامًا خَالِدِينَ فِيهَا حَسُنَتْ مُسْتَقَرًّا وَمُقَامًا",
    translation: "The servants of the Most Merciful walk humbly, answer the ignorant peacefully, worship at night, seek refuge from Hell, spend with balance, avoid idolatry, murder, and adultery, repent and do good, avoid falsehood, respond thoughtfully to their Lord’s signs, and pray for righteous families. They will be rewarded with the highest Garden, where they will remain in peace."
  }
];

function tokenize(text) {
  return text
    .replace(/[﴿﴾۞۩ﷺ﷽«»“”(),،؛:!?؟.٠-٩0-9]/gu, " ")
    .split(/\s+/u)
    .filter(Boolean);
}

const standaloneParticles = new Set(["وَ", "فَ", "بِ", "كَ", "لِ", "مِنْ", "إِلَى", "عَنْ", "فِي", "عَلَى", "إِنَّ", "أَنْ", "لَا", "لَمْ", "لَنْ", "مَا", "يَا", "إِلَّا"]);

export const appendixSamples = drafts.map(entry => {
  const id = `fstu-nahw-tarkib-2026-appendix-${String(entry.number).padStart(2, "0")}`;
  const tokens = tokenize(entry.sourceText);
  return {
    id,
    number: null,
    appendixNumber: entry.number,
    page: entry.page,
    location: entry.number <= 10 ? "Appendix · Opening Quotations" : "Appendix · Reading Selections",
    complexity: "Reading",
    title: entry.title,
    sourceText: entry.sourceText,
    sourceState: "Arabic passage transcribed from the printed selection · verify against the source page",
    learningText: entry.sourceText,
    learningState: "Proposed fully marked text · teacher review",
    translation: entry.translation,
    translationState: "Proposed translation · teacher review",
    practiceTokens: tokens,
    notes: [
      "The workbook gives a blank Tarkīb grid and no model answer. Use Practice to assign textbook roles to each source word; this passage cannot be auto-scored.",
      "Some particles are joined to written words in Arabic. The practice view preserves the printed token sequence; the attached morphology should be analyzed with the relevant textbook terminology.",
      "Compare the transcription and all vowel marks with the linked printed page before treating this as a source-verified edition."
    ],
    tree: {
      id: `${id}-root`,
      kind: "sentence",
      surface: entry.sourceText,
      labelAr: "نَصٌّ لِلتَّرْكِيبِ",
      labelEn: "Passage for student-built Tarkīb",
      function: "Appendix reading selection",
      irab: "The workbook does not provide a model parse. Use Practice to group words and assign their roles.",
      depth: 0,
      reviewRequired: true,
      children: tokens.map((surface, index) => ({
        id: `${id}-token-${index + 1}`,
        kind: standaloneParticles.has(surface) ? "particle" : "word",
        surface,
        labelAr: standaloneParticles.has(surface) ? "حَرْفٌ لِلتَّحْلِيلِ" : "كَلِمَةٌ لِلتَّحْلِيلِ",
        labelEn: "Unassigned source token · choose a textbook role in Practice",
        irab: "No keyed iʿrāb is printed in the workbook.",
        depth: 1,
        reviewRequired: true
      }))
    }
  };
});
