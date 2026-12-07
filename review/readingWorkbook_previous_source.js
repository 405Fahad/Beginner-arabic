const questionPageRanges = [
    [1, 5, 2], [6, 8, 3], [9, 13, 4], [14, 17, 5], [18, 22, 6], [23, 25, 7], [26, 26, 8],
    [27, 28, 9], [29, 30, 10], [31, 33, 11], [34, 35, 12], [36, 37, 13], [38, 39, 14],
    [40, 41, 15], [42, 43, 16], [44, 45, 17], [46, 47, 18], [48, 49, 19], [50, 51, 20],
    [52, 53, 21], [54, 55, 22], [56, 56, 23], [57, 58, 24], [59, 60, 25], [61, 61, 26],
    [62, 62, 27], [63, 64, 28], [65, 66, 29], [67, 68, 30], [69, 70, 31], [71, 72, 32],
    [73, 73, 33], [74, 74, 34], [75, 76, 35], [77, 78, 36], [79, 80, 37], [81, 82, 38],
    [83, 83, 39], [84, 84, 40], [85, 85, 41], [86, 86, 42], [87, 88, 43], [89, 90, 44],
    [91, 91, 45], [92, 92, 46], [93, 95, 47], [96, 97, 48], [98, 99, 49], [100, 101, 50],
    [102, 102, 51], [103, 104, 53], [105, 106, 54], [107, 107, 55], [108, 108, 56],
    [109, 110, 57], [111, 112, 58], [113, 114, 59], [115, 116, 60], [117, 118, 61],
    [119, 119, 62], [120, 120, 63], [121, 121, 64]
];

const questionPages = new Map();
questionPageRanges.forEach(([start, end, page]) => {
    for (let question = start; question <= end; question += 1) questionPages.set(question, page);
});

function makeQuestions(start, end) {
    return Array.from({ length: end - start + 1 }, (_, index) => {
        const number = start + index;
        return {
            id: `workbook-question-${String(number).padStart(3, '0')}`,
            type: 'item',
            number,
            printedPage: questionPages.get(number),
            title: `Question ${number}`,
            contentStatus: 'transcription-in-progress'
        };
    });
}

function makeGroup(id, title, printedPages, children = [], questions = null) {
    return { id, type: 'group', title, printedPages, children, questionRange: questions };
}

function questionGroup(id, title, printedPages, start, end) {
    return makeGroup(id, title, printedPages, makeQuestions(start, end), `${start}–${end}`);
}

const unit2 = makeGroup('unit-2', 'Unit 2', '2–8', [
    makeGroup('unit-2-section-1', 'Section 1', '2–4', [
        questionGroup('unit-2-section-1-exercises', 'Exercises', '2–3', 1, 8),
        questionGroup('unit-2-section-1-supplement', 'Supplement', '4', 9, 13)
    ]),
    questionGroup('unit-2-section-2', 'Section 2', '5–8', 14, 26)
]);

const unit3 = makeGroup('unit-3', 'Unit 3 — Phrases', '9–22', [
    questionGroup('unit-3-part-1', 'Part 1: Descriptive Phrases', '9', 27, 28),
    questionGroup('unit-3-part-2', 'Part 2: Demonstrative Phrases', '10', 29, 30),
    questionGroup('unit-3-part-3', 'Part 3: Conjunction Phrases', '11', 31, 33),
    questionGroup('unit-3-part-4', 'Part 4: Appositive Phrases', '12', 34, 35),
    questionGroup('unit-3-part-5', 'Part 5: Possessive Phrases', '13', 36, 37),
    questionGroup('unit-3-nested-phrases', 'Nested Phrases', '14–15', 38, 41),
    questionGroup('unit-3-part-6', 'Part 6: Emphatic Phrases', '16', 42, 43),
    questionGroup('unit-3-part-7', 'Part 7: Numeric Phrases', '17', 44, 45),
    questionGroup('unit-3-part-8', 'Part 8: Prepositional Phrase', '18–20', 46, 50),
    questionGroup('unit-3-supplement', 'Supplement', '20–22', 51, 54)
]);

const unit4 = makeGroup('unit-4', 'Unit 4', '22–46', [
    makeGroup('unit-4-section-1', 'Section 1', '22–38', [
        questionGroup('unit-4-section-1-part-1', 'Part 1: خَبَرٌ', '22–23', 55, 56),
        {
            ...makeGroup('unit-4-section-1-part-2', 'Part 2: مَفْعُولٌ بِهِ', '23', [], null),
            reviewNote: 'The heading appears after Question 56 and before Part 3; the printed flow does not clearly assign an exercise here.'
        },
        questionGroup('unit-4-section-1-part-3', 'Part 3: حَالٌ', '24–25', 57, 60),
        questionGroup('unit-4-section-1-part-4', 'Part 4: نَعْتٌ', '26', 61, 61),
        questionGroup('unit-4-section-1-part-5', 'Part 5: مَعْطُوفٌ', '27', 62, 62),
        questionGroup('unit-4-section-1-part-6', 'Part 6: مُضَافٌ إِلَيْهِ', '28–29', 63, 66),
        questionGroup('unit-4-section-1-supplement', 'Supplement: الظرف المستقر', '30–33', 67, 73),
        questionGroup('unit-4-section-1-verbal-phrase', 'Verbal Phrase', '34–38', 74, 82)
    ]),
    makeGroup('unit-4-section-2', 'Section 2', '39–46', [
        questionGroup('unit-4-section-2-part-1', 'Part 1', '39–46', 83, 92)
    ])
]);

const unit5 = questionGroup('unit-5', 'Unit 5: Questions', '47–51', 93, 102);
unit5.type = 'group';

const unit6 = makeGroup('unit-6', 'Unit 6', '52–64', [
    makeGroup('unit-6-part-1', 'Part 1: Parenetical Sentence', '52', [{
        id: 'unit-6-part-1-opening', type: 'item', title: 'Opening exercise', printedPage: 52,
        contentStatus: 'transcription-in-progress', unnumbered: true
    }]),
    questionGroup('unit-6-part-2', 'Part 2: Explanatory Sentence', '53–54', 103, 105),
    questionGroup('unit-6-part-3', 'Part 3: Corrective Sentence', '54–55', 106, 107),
    questionGroup('unit-6-part-4', 'Part 4: Oath Sentence', '56', 108, 108),
    questionGroup('unit-6-part-5', 'Part 5: Vocative Sentence', '57–58', 109, 111),
    questionGroup('unit-6-part-6', 'Part 6: Conditional Sentence', '58–62', 112, 119),
    questionGroup('unit-6-part-7', 'Part 7: Result Sentence', '63–64', 120, 121)
]);

const appendixReadings = makeGroup('appendix-numbered-readings', 'Numbered readings 1–29', '65–70',
    Array.from({ length: 29 }, (_, index) => ({
        id: `appendix-reading-${String(index + 1).padStart(2, '0')}`,
        type: 'item',
        number: index + 1,
        title: `Reading ${index + 1}`,
        printedPage: null,
        contentStatus: 'transcription-in-progress'
    })));
const appendix = makeGroup('appendix', 'Appendix', '65–70', [
    makeGroup('appendix-opening-quotes', 'Opening quotation group', '65'),
    appendixReadings
]);

export const READING_BOOK_SOURCE = {
    title: 'First Steps to Understanding — Nahw Tarkib Workbook',
    publisher: 'Al-Qalam Institute',
    updated: '2026-08-08',
    printedPageCount: 70,
    acknowledgment: 'Reading exercises from First Steps to Understanding: Nahw Tarkib Workbook, Al-Qalam Institute (2026–2027).'
};

export const READING_CURRICULUM = [unit2, unit3, unit4, unit5, unit6, appendix];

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
