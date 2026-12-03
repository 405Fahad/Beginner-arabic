export const RESOURCE_TYPES = [
    { id: 'all', label: 'All resources' },
    { id: 'games', label: 'Games' },
    { id: 'audio', label: 'Audio' },
    { id: 'textbooks', label: 'Textbooks' },
    { id: 'drill-books', label: 'Drill books' },
    { id: 'practice-sites', label: 'Practice sites' }
];

export const SARF_GAMES_SOURCE = {
    title: 'FSTU Sarf Games',
    provider: 'Al-Qalam Institute',
    description: 'Interactive Wordwall practice for recognizing forms, working through conjugation tables, and translating common Sarf patterns.',
    units: [
        {
            unit: 'Unit 1',
            topic: 'Introduction',
            arabic: 'مُقَدِّمَة',
            games: [
                { title: 'Game 1', description: 'Recognize the ṣīghah (verb forms).', url: 'https://wordwall.net/resource/20941574/1-recognising-the-%D8%B5%D9%8A%D8%BA' },
                { title: 'Game 2', description: 'Practice recognizing the ṣīghah (verb forms).', url: 'https://wordwall.net/resource/20941682/2-recognising-the-%D8%B5%D9%8A%D8%BA' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Al-Māḍī · The Past Tense',
            arabic: 'الْمَاضِي',
            games: [
                { title: 'Game 1', description: 'Recognize the first six forms.', url: 'https://wordwall.net/resource/16892511' },
                { title: 'Game 2', description: 'Recognize the remaining eight forms.', url: 'https://wordwall.net/resource/16892523' },
                { title: 'Game 3', description: 'Practice the complete conjugation table.', url: 'https://wordwall.net/resource/16892738' },
                { title: 'Game 4', description: 'Recognize the endings of the past tense.', url: 'https://wordwall.net/resource/20999110/arabic-morphology/4-recognising-the-endings-of-%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A' },
                { title: 'Game 5', description: 'Translate past-tense forms.', url: 'https://wordwall.net/resource/20999352/arabic-morphology/5-translating-%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Al-Muḍāriʿ · The Present Tense',
            arabic: 'الْمُضَارِع',
            games: [
                { title: 'Game 1', description: 'Recognize the first six forms.', url: 'https://wordwall.net/resource/16892865/sarf/1-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%B1%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85-%D8%A7%D9%84%D8%BA%D8%A7%D8%A6%D8%A8' },
                { title: 'Game 2', description: 'Recognize the remaining eight forms.', url: 'https://wordwall.net/resource/16892873/sarf/2-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%B1%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8-%D9%88%D8%A7%D9%84%D9%85%D8%AA%D9%83%D9%84%D9%85' },
                { title: 'Game 3', description: 'Practice the complete conjugation table.', url: 'https://wordwall.net/resource/16893058/sarf/3-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%B1%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85' },
                { title: 'Game 4', description: 'Recognize present-tense endings.', url: 'https://wordwall.net/resource/21348435' },
                { title: 'Game 5', description: 'Translate present-tense forms.', url: 'https://wordwall.net/resource/21057817' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Al-Abwāb · Verb Patterns',
            arabic: 'الأَبْوَاب',
            games: [
                { title: 'Game 1', description: 'Recognize the verb patterns.', url: 'https://www.wordwall.net/resource/22769753' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Al-Majhūl · The Passive Voice',
            arabic: 'الْمَجْهُول',
            games: [
                { title: 'Game 1', description: 'Recognize the first six forms of the passive past.', url: 'https://wordwall.net/resource/16893085/sarf/1-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A-%D8%A7%D9%84%D9%85%D8%AC%D9%87%D9%88%D9%84-%D8%A7%D9%84%D8%BA%D8%A7%D8%A6%D8%A8' },
                { title: 'Game 2', description: 'Recognize the remaining eight forms of the passive past.', url: 'https://wordwall.net/resource/16893088/sarf/2-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A-%D8%A7%D9%84%D9%85%D8%AC%D9%87%D9%88%D9%84-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8-%D9%88%D8%A7%D9%84%D9%85%D8%AA%D9%83%D9%84%D9%85' },
                { title: 'Game 3', description: 'Practice the complete passive-past table.', url: 'https://wordwall.net/resource/16893092/sarf/3-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%A7%D8%B6%D9%8A-%D8%A7%D9%84%D9%85%D8%AC%D9%87%D9%88%D9%84' },
                { title: 'Game 4', description: 'Translate passive-past forms.', url: 'https://wordwall.net/resource/21111447' },
                { title: 'Game 5', description: 'Recognize the first six forms of the passive present.', url: 'https://wordwall.net/resource/16893284/sarf/1-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%B1%D8%B9-%D8%A7%D9%84%D9%85%D8%AC%D9%87%D9%88%D9%84-%D8%A7%D9%84%D8%BA%D8%A7%D8%A6%D8%A8' },
                { title: 'Game 6', description: 'Recognize the remaining eight forms of the passive present.', url: 'https://wordwall.net/resource/16893286/sarf/2-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%B1%D8%B9-%D8%A7%D9%84%D9%85%D8%AC%D9%87%D9%88%D9%84-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8-%D9%88%D8%A7%D9%84%D9%85%D8%AA%D9%83%D9%84%D9%85' },
                { title: 'Game 7', description: 'Practice the complete passive-present table.', url: 'https://wordwall.net/resource/16893496/sarf/3-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%B1%D8%B9-%D8%A7%D9%84%D9%85%D8%AC%D9%87%D9%88%D9%84' },
                { title: 'Game 8', description: 'Translate passive-present forms.', url: 'https://wordwall.net/resource/21058288' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Al-Amr · The Command',
            arabic: 'الأَمْر',
            games: [
                { title: 'Game 1', description: 'Recognize the first three command forms.', url: 'https://wordwall.net/resource/16893668/sarf/1-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D8%A3%D9%85%D8%B1-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8' },
                { title: 'Game 2', description: 'Recognize the remaining three command forms.', url: 'https://wordwall.net/resource/16893723/sarf/2-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D8%A3%D9%85%D8%B1-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8%D8%A9' },
                { title: 'Game 3', description: 'Practice the complete command table.', url: 'https://wordwall.net/resource/16893787/sarf/3-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D8%A3%D9%85%D8%B1' },
                { title: 'Game 4', description: 'Translate command forms.', url: 'https://wordwall.net/resource/21111893' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Al-Nahy · The Prohibition',
            arabic: 'النَّهْي',
            games: [
                { title: 'Game 1', description: 'Recognize the first three prohibition forms.', url: 'https://wordwall.net/resource/16893839/sarf/1-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%86%D9%87%D9%8A-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8' },
                { title: 'Game 2', description: 'Recognize the remaining three prohibition forms.', url: 'https://wordwall.net/resource/16893883/sarf/2-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%86%D9%87%D9%8A-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8%D8%A9' },
                { title: 'Game 3', description: 'Practice the complete prohibition table.', url: 'https://wordwall.net/resource/16893883/sarf/2-%D9%81%D8%AA%D8%AD-%D9%8A%D9%81%D8%AA%D8%AD-%D8%A7%D9%84%D9%86%D9%87%D9%8A-%D8%A7%D9%84%D9%85%D8%AE%D8%A7%D8%B7%D8%A8%D8%A9' },
                { title: 'Game 4', description: 'Translate prohibition forms.', url: 'https://wordwall.net/resource/21225511' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Ism al-Fāʿil · Active Participle',
            arabic: 'اسْمُ الْفَاعِل',
            games: [
                { title: 'Game 1', description: 'Recognize the first three active-participle forms.', url: 'https://wordwall.net/resource/16894007' },
                { title: 'Game 2', description: 'Recognize the remaining three forms.', url: 'https://wordwall.net/resource/16894003' },
                { title: 'Game 3', description: 'Practice the complete active-participle table.', url: 'https://wordwall.net/resource/16893984' },
                { title: 'Game 4', description: 'Translate active-participle forms.', url: 'https://wordwall.net/resource/21225714' }
            ]
        },
        {
            unit: 'Unit 1',
            topic: 'Ism al-Mafʿūl · Passive Participle',
            arabic: 'اسْمُ الْمَفْعُول',
            games: [
                { title: 'Game 1', description: 'Recognize the first three passive-participle forms.', url: 'https://wordwall.net/resource/16894103' },
                { title: 'Game 2', description: 'Recognize the remaining three forms.', url: 'https://wordwall.net/resource/16894098' },
                { title: 'Game 3', description: 'Practice the complete passive-participle table.', url: 'https://wordwall.net/resource/16894102' },
                { title: 'Game 4', description: 'Translate passive-participle forms.', url: 'https://wordwall.net/resource/21226192' }
            ]
        },
        {
            unit: 'Unit 2',
            topic: 'Mazīd Fīh · Derived Forms',
            arabic: 'مَزِيدٌ فِيه',
            games: [
                { title: 'Game 1', description: 'Identify Forms II, III, and IV.', url: 'https://wordwall.net/resource/22162150' },
                { title: 'Game 2', description: 'Identify Forms V, VI, and VII.', url: 'https://wordwall.net/resource/22905177' },
                { title: 'Game 3', description: 'Identify Forms VIII, X, and quadriliteral forms.', url: 'https://wordwall.net/resource/22977415' },
                { title: 'Game 4', description: 'Review the derived verb patterns together.', url: 'https://wordwall.net/resource/23184478' }
            ]
        }
    ]
};

export const SARF_AUDIO_RECORDINGS = [
    {
        unit: 'Unit 1',
        topic: 'Al-Mujarrad · Basic Forms',
        arabic: 'الْمُجَرَّد',
        description: 'Past and present forms, the six basic patterns, passive forms, commands, prohibitions, participles, and conjugation tables.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-1'
    },
    {
        unit: 'Unit 2',
        topic: 'Al-Mazīd Fīh · Derived Forms',
        arabic: 'الْمَزِيدُ فِيه',
        description: 'Recitations for the derived verb patterns, from Form II through the quadriliteral pattern.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-2'
    },
    {
        unit: 'Unit 3',
        topic: 'Al-Mahmūz · Hamzated Verbs',
        arabic: 'الْمَهْمُوز',
        description: 'Practice reciting hamzated verbs across basic and derived patterns.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-3'
    },
    {
        unit: 'Unit 4 · Section 1',
        topic: 'Al-Mithāl al-Wāwī · Initial Wāw',
        arabic: 'الْمِثَالُ الْوَاوِيّ',
        description: 'Recitations for verbs with an initial wāw, including selected derived patterns.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-4-section-1'
    },
    {
        unit: 'Unit 4 · Section 2',
        topic: 'Al-Mithāl al-Yāʾī · Initial Yāʾ',
        arabic: 'الْمِثَالُ الْيَائِيّ',
        description: 'Recitations for verbs with an initial yāʾ and related derived patterns.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-4-section-2'
    },
    {
        unit: 'Unit 5',
        topic: 'Al-Ajwaf · Hollow Verbs',
        arabic: 'الأَجْوَف',
        description: 'Practice conjugation recitations for hollow verbs and their patterns.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-5'
    },
    {
        unit: 'Unit 6',
        topic: 'Al-Nāqiṣ · Weak-Final Verbs',
        arabic: 'النَّاقِص',
        description: 'Recite weak-final verbs and selected derived patterns.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-6'
    },
    {
        unit: 'Unit 7',
        topic: 'Lafīf · Combined Weak Letters',
        arabic: 'اللَّفِيف',
        description: 'Practice lafīf maq­rūn and lafīf mafrūq patterns.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-7'
    },
    {
        unit: 'Unit 8',
        topic: 'Al-Muḍāʿaf · Doubled Roots',
        arabic: 'الْمُضَاعَف',
        description: 'Recitations for doubled-root verbs and their derived forms.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-8'
    },
    {
        unit: 'Unit 9',
        topic: 'Unit 9 Recordings',
        arabic: '',
        description: 'Open the FSTU Sarf audio recordings page for Unit 9.',
        url: 'https://www.alqalaminstitute.org/resources/sarf-resources/fstu-sarf-resources/unit-9'
    }
];

export const SARF_AUDIO_VIDEOS = {
    'Unit 1': [
        ['tNccgjNx2-c', 'الْمَاضِي · Past tense'], ['I3u9hCw72n0', 'الْمُضَارِع · Present tense'],
        ['uLXlkMVKOvE', 'فَتَحَ يَفْتَحُ'], ['Em-23oflalc', 'سَمِعَ يَسْمَعُ'], ['SAX6dp8SnbI', 'ضَرَبَ يَضْرِبُ'],
        ['j0dqU6N_YDA', 'نَصَرَ يَنْصُرُ'], ['oZjsiOmxDys', 'كَرُمَ يَكْرُمُ'], ['nGvqCUmTK0o', 'حَسِبَ يَحْسِبُ'],
        ['p7-wIR27pcQ', 'الْمَاضِي الْمَجْهُول · Passive past'], ['0rK7q18bwWg', 'الْمُضَارِع الْمَجْهُول · Passive present'],
        ['h6Jn0dOqD4I', 'الأَمْر · Command'], ['aoPVP68H5O8', 'النَّهْي · Prohibition'],
        ['qWi0N1uDvWs', 'اسْمُ الْفَاعِل · Active participle'], ['IlZFN7vKZU8', 'اسْمُ الْمَفْعُول · Passive participle'],
        ['M_Ys5O3Xmnk', 'التَّصْرِيفُ الصَّغِير · Small conjugation'], ['AF8hR4G0Ugs', 'التَّصْرِيفُ الْكَبِير · Large conjugation']
    ],
    'Unit 2': [
        ['bw1f_FtPqVs', 'باب تفعيل · Form II'], ['LObdtBnbS98', 'باب مفاعلة · Form III'], ['7VCtmAF4A90', 'باب إفعال · Form IV'],
        ['1ErT7-tKvEg', 'باب تفعل · Form V'], ['93cIxlQNWx4', 'باب تفاعل · Form VI'], ['c7ks5Mx0AWM', 'باب انفعال · Form VII'],
        ['5CX5BOxy6Vc', 'باب افتعال · Form VIII'], ['eCjAOrvPC3M', 'باب استفعال · Form X'], ['oLYs_3nRERI', 'باب فعللة · Quadriliteral form']
    ],
    'Unit 3': [
        ['XJvL4SkEfV4', 'فَتَحَ يَفْتَحُ'], ['jEnC3y8vedk', 'سَمِعَ يَسْمَعُ'], ['gtK9zpiVMS8', 'ضَرَبَ يَضْرِبُ'], ['xJEHJMUhcCY', 'نَصَرَ يَنْصُرُ'],
        ['wau0OUTutlk', 'باب تفعيل · Form II'], ['GbYAscRvGgQ', 'باب مفاعلة · Form III'], ['ydaI2Pc7HHc', 'باب إفعال · Form IV'],
        ['qqq_S4g3VDI', 'باب تفعل · Form V'], ['fZSenxyl7bw', 'باب تفاعل · Form VI'], ['Pmk_HAKhQF8', 'باب افتعال · Form VIII'], ['K1VK_Vp9chQ', 'باب استفعال · Form X']
    ],
    'Unit 4 · Section 1': [
        ['4mXpvjilUpQ', 'فَتَحَ يَفْتَحُ'], ['DQeHomofL8k', 'سَمِعَ يَسْمَعُ'], ['N1z03jiL2Qg', 'ضَرَبَ يَضْرِبُ'], ['ngkV99enjiE', 'حَسِبَ يَحْسِبُ'],
        ['uc0hevug0WA', 'باب تفعيل · Form II'], ['Raj7gMShw-I', 'باب مفاعلة · Form III'], ['RLmLu15U6V8', 'باب إفعال · Form IV'],
        ['TsPdXBmWL7c', 'باب تفعل · Form V'], ['3VLfpbLolFA', 'باب تفاعل · Form VI'], ['28c15PC9T64', 'باب افتعال · Form VIII'], ['UzWsMNfbZr0', 'باب استفعال · Form X']
    ],
    'Unit 4 · Section 2': [
        ['XbxOVkL0M_E', 'فَتَحَ يَفْتَحُ'], ['AfldP7Lq8Bw', 'سَمِعَ يَسْمَعُ'], ['QQBBm1C1wK0', 'ضَرَبَ يَضْرِبُ'],
        ['ffMPuVSCKhA', 'باب تفعيل · Form II'], ['06-BS0SOHQU', 'باب مفاعلة · Form III'], ['rnPKQArRYgg', 'باب إفعال · Form IV'],
        ['JQoLW8H4egE', 'باب تفعل · Form V'], ['jo1-DAtz0Hg', 'باب تفاعل · Form VI'], ['QJG4K9MJdFw', 'باب استفعال · Form X']
    ],
    'Unit 5': [
        ['s0-PL8P6S5w', 'سَمِعَ يَسْمَعُ'], ['AIDktiUA7s8', 'ضَرَبَ يَضْرِبُ'], ['R_7P4UKKtZ4', 'نَصَرَ يَنْصُرُ'],
        ['VKO9azrVl_s', 'باب تفعيل · Form II'], ['Eo3eAoqvj5c', 'باب مفاعلة · Form III'], ['iAmRgb-gylY', 'باب إفعال · Form IV'],
        ['BhheC9Ua18A', 'باب تفعل · Form V'], ['tpoVBzqvS_E', 'باب تفاعل · Form VI'], ['jinZ1StpbGg', 'باب انفعال · Form VII'],
        ['iH_pKaHw3ng', 'باب افتعال · Form VIII'], ['E8IIw7U-rSY', 'باب استفعال · Form X']
    ],
    'Unit 6': [
        ['588k90fW7WA', 'فَتَحَ يَفْتَحُ'], ['Av64Ax2emgs', 'سَمِعَ يَسْمَعُ'], ['niSCPR1xeOQ', 'ضَرَبَ يَضْرِبُ'], ['azwb0lX78Xs', 'نَصَرَ يَنْصُرُ'],
        ['iZsndfWR6jc', 'باب تفعيل · Form II'], ['ieTvJYdRNqs', 'باب مفاعلة · Form III'], ['AfWe6SI0fwg', 'باب إفعال · Form IV'],
        ['u-W1pcHzaCY', 'باب تفعل · Form V'], ['JzbR5xxBC-8', 'باب تفاعل · Form VI'], ['bpaGKsj5aJ4', 'باب انفعال · Form VII'],
        ['qs2i0Uzqhls', 'باب افتعال · Form VIII'], ['g_85erFi2iA', 'باب استفعال · Form X']
    ],
    'Unit 7': [
        ['LB42GwotnX4', 'سَمِعَ يَسْمَعُ'], ['lzcoVPZrmo8', 'ضَرَبَ يَضْرِبُ · مفروق'], ['CG8VeacBm-4', 'ضَرَبَ يَضْرِبُ · مقرون'], ['EF-hO4BKka0', 'حَسِبَ يَحْسِبُ'],
        ['0CFOSZh1vYQ', 'باب تفعيل · Form II'], ['ILpFjcuPkYQ', 'باب مفاعلة · Form III'], ['LhTZloh7t9Y', 'باب إفعال · Form IV'],
        ['JY7dnH2PehM', 'باب تفعل · مفروق'], ['NKHX9WG5FDI', 'باب تفعل · مقرون'], ['Q_B80hp9zi8', 'باب تفاعل · Form VI'],
        ['Vz1Ie7dCkms', 'باب انفعال · Form VII'], ['sPi05b7L_9E', 'باب افتعال · Form VIII'], ['VOfOZ_tZho0', 'باب استفعال · Form X']
    ],
    'Unit 8': [
        ['15adp4CzWVI', 'سَمِعَ يَسْمَعُ'], ['C7TRvbqliJ0', 'ضَرَبَ يَضْرِبُ'], ['OM-niv-GPzE', 'نَصَرَ يَنْصُرُ'],
        ['OoHt_c2jJWw', 'باب تفعيل · Form II'], ['4m29diPfDMw', 'باب مفاعلة · Form III'], ['d5Qiu2N4uyw', 'باب إفعال · Form IV'],
        ['sbTAR12QSjY', 'باب تفعل · Form V'], ['gMtvgomTYvY', 'باب تفاعل · Form VI'], ['ZEsQk9LqR2c', 'باب انفعال · Form VII'],
        ['a8-SwE_CIkA', 'باب افتعال · Form VIII'], ['QIuydHHCHVE', 'باب افعلال · Form IX'], ['_PDFBsV8HMI', 'باب استفعال · Form X']
    ],
    'Unit 9': [
        ['BAY2GQrGE-o', 'ضَرَبَ يَضْرِبُ · Practice 1'], ['yniDOhRDEiM', 'سَمِعَ يَسْمَعُ'], ['8zufzYKzkfo', 'ضَرَبَ يَضْرِبُ · Practice 2'],
        ['6W0VzUHz0_w', 'نَصَرَ يَنْصُرُ'], ['LA9BbMfHxaA', 'فَتَحَ يَفْتَحُ'], ['aDyug1Ae43E', 'ضَرَبَ يَضْرِبُ · Practice 3'],
        ['RTz6CtK7e9c', 'نَصَرَ يَنْصُرُ · Practice 2'], ['xaCSPIVYLyc', 'ضَرَبَ يَضْرِبُ · Practice 4'], ['ETA6loGlj4I', 'المركّب · Complete Unit']
    ]
};

export const RESOURCE_TYPE_EMPTY_STATES = {
    textbooks: 'Textbooks and reference links will be organized here.',
    'drill-books': 'Printable and digital drill books will be added here.',
    'practice-sites': 'More practice websites and interactive tools will be added here.'
};
