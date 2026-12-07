const exercisePageRanges = [
    [1, 6, 3], [7, 9, 4], [10, 14, 5], [15, 19, 8], [20, 25, 9], [26, 28, 10],
    [29, 33, 11], [34, 38, 12], [39, 43, 13], [44, 44, 14], [45, 47, 16],
    [48, 52, 17], [53, 55, 18], [56, 60, 19], [61, 64, 20], [65, 69, 21], [70, 70, 22],
    [71, 74, 23], [75, 78, 24], [79, 83, 25], [84, 87, 26], [88, 88, 27], [89, 89, 28],
    [90, 90, 30], [91, 91, 31], [92, 94, 40], [95, 95, 41], [96, 96, 43]
];
const exercisePages = new Map();
exercisePageRanges.forEach(([start, end, page]) => {
    for (let exercise = start; exercise <= end; exercise += 1) exercisePages.set(exercise, page);
});
const exercisePrintedPageRanges = new Map([
    [25, '9–10'], [43, '13–14'], [60, '19–20'], [90, '30–31'], [94, '40–41'], [95, '41–42']
]);

function makeExercises(start, end, prefix = 'Exercise') {
    return Array.from({ length: end - start + 1 }, (_, index) => {
        const number = start + index;
        return {
            id: `nahw-workbook-2026-exercise-${String(number).padStart(3, '0')}`,
            type: 'item',
            number,
            printedPage: exercisePages.get(number),
            ...(exercisePrintedPageRanges.has(number)
                ? { printedPageRange: exercisePrintedPageRanges.get(number) }
                : {}),
            title: `${prefix} ${number}`,
            contentStatus: 'transcription-in-progress'
        };
    });
}
function item(id, title, pageReference, contentType = 'passage', contentKey = null) {
    const pageFields = Number.isInteger(pageReference)
        ? { printedPage: pageReference }
        : { printedPageRange: pageReference };
    return { id, type: 'item', title, ...pageFields, contentType, contentStatus: 'transcription-in-progress', ...(contentKey ? { contentKey } : {}) };
}
function group(id, title, printedPages, children) {
    return { id, type: 'group', title, printedPages, children };
}
function exerciseGroup(id, title, printedPages, start, end, prefix) {
    return group(id, title, printedPages, makeExercises(start, end, prefix));
}

const unit2Section1 = group('nahw-2026-unit-2-section-1', 'Section 1', '3–7', [
    exerciseGroup('nahw-2026-u2-s1-part-1', 'Part 1: Sentences', '3', 1, 2, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s1-part-2', 'Part 2: Prefixes', '3', 3, 6, 'Exercise'),
    exerciseGroup('nahw-2026-u2-pronouns', 'Supplement: Pronouns', '4–5', 7, 13, 'Exercise'),
    exerciseGroup('nahw-2026-u2-hadith', 'Hadith', '5', 14, 14, 'Exercise'),
    group('nahw-2026-u2-vocabulary', 'Vocabulary', '6–7', [
        item('nahw-2026-u2-vocab-nouns', 'Vocabulary: Nouns', 6, 'word-list', 'u2-vocab-nouns'),
        item('nahw-2026-u2-vocab-hadith', 'Vocabulary: Hadith', 6, 'word-list', 'u2-vocab-hadith')
    ])
]);
const unit2Section2 = group('nahw-2026-unit-2-section-2', 'Section 2', '8–15', [
    exerciseGroup('nahw-2026-u2-s2-part-2', 'Part 2: Subject', '8', 15, 17, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-3', 'Part 3: Object', '8–9', 18, 23, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-4', 'Part 4: Deputy Subject', '9–10', 24, 27, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-5', 'Part 5: Adverb of Time and Place', '10–11', 28, 29, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-6', 'Part 6: Adverbs of Degree and Frequency', '11', 30, 33, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-7', 'Part 7: Adverbs of Reason', '12', 34, 35, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-8', 'Part 8: Clarification', '12', 36, 37, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-9', 'Part 9: State', '12–13', 38, 39, 'Exercise'),
    exerciseGroup('nahw-2026-u2-s2-part-10', 'Part 10: Exemption', '13–14', 40, 44, 'Exercise'),
    group('nahw-2026-u2-vocabulary-verbs', 'Vocabulary', '14–15', [
        item('nahw-2026-u2-vocab-verbs', 'Vocabulary: Verbs', 14, 'word-list', 'u2-vocab-verbs'),
        item('nahw-2026-u2-vocab-adverbs', 'Vocabulary: Adverbs', 15, 'word-list', 'u2-vocab-adverbs')
    ])
]);
const unit2 = group('nahw-2026-unit-2', 'Unit 2', '3–15', [unit2Section1, unit2Section2]);

const unit3 = group('nahw-2026-unit-3', 'Unit 3', '16–22', [
    exerciseGroup('nahw-2026-u3-part-1', 'Part 1: Prepositional Phrase', '16–17', 45, 48, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-2', 'Part 2: Possessive Phrases', '17–18', 49, 52, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-3', 'Part 3: Conjunction Phrases', '18–19', 53, 56, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-4', 'Part 4: Descriptive Phrases', '19', 57, 60, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-5', 'Part 5: Appositive Phrases', '20', 61, 64, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-6-demonstrative', 'Part 6: Demonstrative Phrases', '21', 65, 66, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-6-emphatic', 'Part 6: Emphatic Phrases', '21', 67, 67, 'Exercise'),
    exerciseGroup('nahw-2026-u3-part-7', 'Part 7: Numeric Phrases', '21–22', 68, 70, 'Exercise')
]);

const unit4 = group('nahw-2026-unit-4', 'Unit 4', '23–31', [
    group('nahw-2026-u4-section-1', 'Section 1: Directly Nested Sentences', '23–28', [
        exerciseGroup('nahw-2026-u4-s1-part-1', 'Part 1: The جملة صغرى as a خَبَر', '23', 71, 74, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-part-2', 'Part 2: The جملة صغرى as a مَفْعُولٌ بِهِ', '24', 75, 75, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-part-3', 'Part 3: The جملة صغرى as a حَالٌ', '24', 76, 78, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-part-4', 'Part 4: The جملة صغرى as a نَعْتٌ', '25', 79, 80, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-part-5', 'Part 5: The جملة صغرى as a مَعْطُوفٌ', '25', 81, 83, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-part-6', 'Part 6: The جملة صغرى as a مُضَافٌ إِلَيْهِ', '26', 84, 86, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-supplement', 'Supplement: Part 1: Al-Zarf Al-Mustaqarr', '26–27', 87, 88, 'Exercise'),
        exerciseGroup('nahw-2026-u4-s1-part-2-verbal', 'Part 2: Verbal Phrase', '27–28', 89, 89, 'Exercise')
    ]),
    group('nahw-2026-u4-section-2', 'Section 2: Indirectly Nested Sentences', '29–31', [
        group('nahw-2026-u4-s2-part-1', 'Part 1: الْأَسْمَاءُ الْمَوْصُولَةُ', '29', [
            item('nahw-2026-u4-s2-part-1-reading', 'Reading examples', 29, 'passage', 'u4-page29')
        ]),
        group('nahw-2026-u4-s2-part-2', 'Part 2: الْحُرُوفُ الْمَوْصُولَةُ', '30–31', [
            exerciseGroup('nahw-2026-u4-s2-part-2-ex-90', 'Exercise 90', '30', 90, 90, 'Exercise'),
            exerciseGroup('nahw-2026-u4-s2-part-2-ex-91', 'Exercise 91', '31', 91, 91, 'Exercise')
        ])
    ])
]);

const unit5 = group('nahw-2026-unit-5', 'Unit 5', '32', [item('nahw-2026-unit-5-reading', 'Reading passage', 32, 'passage', 'u5-page32')]);
const unit6 = group('nahw-2026-unit-6', 'Unit 6', '33–37', [
    item('nahw-2026-u6-part-1', 'Part 1', 33, 'passage', 'u6-part-1'),
    item('nahw-2026-u6-part-2', 'Part 2: Explanatory Sentence', 33, 'passage', 'u6-part-2'),
    item('nahw-2026-u6-part-3', 'Part 3: Corrective Sentence', 33, 'passage', 'u6-part-3'),
    item('nahw-2026-u6-part-4', 'Part 4: Vocative Sentence', 33, 'passage', 'u6-part-4'),
    item('nahw-2026-u6-part-5', 'Part 5: Oath Sentence', 33, 'passage', 'u6-part-5'),
    item('nahw-2026-u6-part-6', 'Part 6: Conditional Sentence', 34, 'passage', 'u6-part-6'),
    item('nahw-2026-u6-part-7', 'Part 7: Result Sentence', 37, 'passage', 'u6-part-7')
]);
const unit7 = group('nahw-2026-unit-7', 'Unit 7', '38–39', [
    item('nahw-2026-unit-7-reading', 'Reading passages', '38–39', 'passage', 'u7-reading'),
    group('nahw-2026-unit-7-miscellaneous', 'Miscellaneous', '40–43', [
        exerciseGroup('nahw-2026-u7-ex-92', 'Exercise 92: Practice', '40', 92, 92, 'Exercise'),
        exerciseGroup('nahw-2026-u7-ex-93', 'Exercise 93: Practice', '40', 93, 93, 'Exercise'),
        exerciseGroup('nahw-2026-u7-ex-94', 'Exercise 94: Quran', '40–41', 94, 94, 'Exercise'),
        exerciseGroup('nahw-2026-u7-ex-95', 'Exercise 95: Hadith', '41–42', 95, 95, 'Exercise'),
        exerciseGroup('nahw-2026-u7-ex-96', 'Exercise 96: Hadith', '43', 96, 96, 'Exercise')
    ])
]);
const additionalPages = group('nahw-2026-additional-reading-pages', 'Additional Reading Pages (placement pending)', '28, 30', [
    item('nahw-2026-page-28-unassigned', 'Continuation on PDF page 28', 28, 'passage', 'page28-unassigned'),
    item('nahw-2026-page-30-unassigned', 'Unassigned example on PDF page 30', 30, 'passage', 'page30-unassigned')
]);
const frontMatter = group('nahw-2026-front-matter', 'Workbook Cover and Publication Information', '1–2', [
    item('nahw-2026-front-matter-cover', 'Workbook cover', 1, 'front-matter', 'front-matter-cover'),
    item('nahw-2026-front-matter-publication', 'Publication information', 2, 'front-matter', 'front-matter-publication')
]);

export const READING_BOOK_SOURCE = {
    title: 'First Steps to Understanding — Nahw Workbook',
    author: 'Mawlana Hashim Mohamed',
    publisher: 'Al-Qalam Institute',
    edition: 'First Edition, 2026',
    updated: '2026-11-17',
    pdfPageCount: 43,
    acknowledgment: 'Sequence and page references from First Steps to Understanding: Nahw Workbook, first edition, 2026.'
};
export const READING_CURRICULUM = [frontMatter, unit2, unit3, unit4, unit5, unit6, unit7, additionalPages];

export function flattenReadingCurriculum(nodes = READING_CURRICULUM, result = []) {
    nodes.forEach(node => {
        result.push(node);
        if (node.children?.length) flattenReadingCurriculum(node.children, result);
    });
    return result;
}
export function getAllReadingItems() {
    return flattenReadingCurriculum().filter(node => node.type === 'item');
}
