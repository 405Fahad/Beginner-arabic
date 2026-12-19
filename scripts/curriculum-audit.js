/*
 * Read-only curriculum data audit for the static site.
 *
 * Run from the browser console while the local site is open:
 *   const { runCurriculumAudit } = await import(new URL('scripts/curriculum-audit.js', location.href));
 *   const report = await runCurriculumAudit();
 *
 * Findings are review candidates. This tool never changes curriculum records or progress.
 */

const loadDefault = async relativePath => (await import(new URL(relativePath, import.meta.url))).default;

const arabicMarks = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu;
export const normalizeArabic = value => String(value || '')
    .normalize('NFC')
    .replace(arabicMarks, '')
    .replace(/\s+/g, ' ')
    .trim();

const normalizePairText = value => String(value || '')
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const exactText = value => String(value || '').normalize('NFC').trim().replace(/\s+/g, ' ');
const auditStopWords = new Set('a an the and or but of to in on at by for from with as is are be it its this that these those which what how does do can may will source textbook book rule pattern form example use used following sentence word words'.split(' '));

function contentTokens(value) {
    return new Set(normalizePairText(normalizeArabic(value))
        .split(' ')
        .filter(token => token.length > 2 && !auditStopWords.has(token)));
}

function similarTextCandidates(records, threshold = 0.76) {
    const tokenized = records.map(record => ({ ...record, tokens: contentTokens(record.text) }))
        .filter(record => record.tokens.size >= 8);
    const candidates = [];
    for (let left = 0; left < tokenized.length; left += 1) {
        for (let right = left + 1; right < tokenized.length; right += 1) {
            const a = tokenized[left], b = tokenized[right];
            let intersection = 0;
            a.tokens.forEach(token => { if (b.tokens.has(token)) intersection += 1; });
            const score = intersection / (a.tokens.size + b.tokens.size - intersection);
            if (score >= threshold) candidates.push({ left: a.id, leftOwner: a.owner, right: b.id, rightOwner: b.owner, similarity: Number(score.toFixed(3)) });
        }
    }
    return candidates;
}

function groupBy(records, keyFor) {
    const groups = new Map();
    records.forEach(record => {
        const key = keyFor(record);
        if (!key) return;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(record);
    });
    return [...groups.values()].filter(group => group.length > 1);
}

function collectKnownTaxonomyIds(nodes, ids = new Set()) {
    (nodes || []).forEach(node => {
        if (node.id) ids.add(node.id);
        collectKnownTaxonomyIds(node.children || node.curriculumNodes || [], ids);
    });
    return ids;
}

function collectTaxonomyReferences(nodes, knownLessonIds, knownConceptIds, findings, counts, parent = 'root') {
    (nodes || []).forEach(node => {
        const owner = node.id || node.title || parent;
        for (const field of ['lessonIds', 'lessonId', 'curriculumLessonId']) {
            const values = Array.isArray(node[field]) ? node[field] : node[field] ? [node[field]] : [];
            values.forEach(id => { if (!knownLessonIds.has(id)) findings.push({ owner, field, missingId: id }); });
        }
        for (const [field, countName] of [['prerequisites', 'prerequisiteEdges'], ['prerequisiteIds', 'prerequisiteEdges'], ['relatedConceptIds', 'crossReferenceEdges'], ['relatedLessonIds', 'crossReferenceEdges']]) {
            const values = Array.isArray(node[field]) ? node[field] : node[field] ? [node[field]] : [];
            counts[countName] += values.length;
            values.forEach(id => {
                if (!knownConceptIds.has(id) && !knownLessonIds.has(id)) findings.push({ owner, field, missingId: id });
            });
        }
        const children = node.children || node.curriculumNodes || [];
        collectTaxonomyReferences(children, knownLessonIds, knownConceptIds, findings, counts, owner);
    });
}

function getSourceScopeReferences(lesson) {
    const parts = lesson.curriculumParts || [];
    const byId = new Map(parts.map(part => [part.id, part]));
    const scopes = new Map();
    const extract = value => {
        const text = String(value || '');
        const match = text.match(/FSTU Arabic(?:\s*\([^)]*\))?[^.]*?\bpp?\.?\s*\d+[\d\s,–—-]*(?:\([^)]*\))?\.?/i);
        return match?.[0]?.trim() || '';
    };
    const references = lesson.sourceReferences || [];
    const fallback = references.map(extract).find(Boolean) || references.find(Boolean) || '';
    const visit = (part, inherited = fallback, path = new Set()) => {
        if (!part || path.has(part.id)) return;
        const nextPath = new Set(path).add(part.id);
        const own = extract(part.sourceReference) || extract(part.explanation) || extract(part.summary);
        const scope = own || inherited;
        scopes.set(part.id, scope);
        (part.childPartIds || []).forEach(id => visit(byId.get(id), scope, nextPath));
    };
    parts.filter(part => !parts.some(candidate => (candidate.childPartIds || []).includes(part.id)))
        .forEach(part => visit(part));
    parts.forEach(part => { if (!scopes.has(part.id)) visit(part); });
    return { scopes, fallback };
}

/** Load the local curriculum and return non-destructive integrity findings. */
export async function runCurriculumAudit() {
    const [baseVocabulary, sourceVocabulary, terminology, rules] = await Promise.all([
        loadDefault('../data/vocabulary.js'),
        loadDefault('../data/fstu-arabic-vocabulary.js'),
        loadDefault('../data/terminology.js'),
        loadDefault('../data/rules/index.js')
    ]);
    const vocabularyCards = [
        ...(baseVocabulary.cards || []),
        ...(sourceVocabulary.cards || [])
    ];
    const vocabulary = {
        ...baseVocabulary,
        categoryNames: { ...(baseVocabulary.categoryNames || {}), ...(sourceVocabulary.categoryNames || {}) },
        cards: vocabularyCards,
        categories: [...new Set(vocabularyCards.map(card => card.category).filter(Boolean))]
    };

    const lessons = await Promise.all((rules.lessons || []).map(async meta => {
        const path = meta.modulePath.replace(/^\.\//, '');
        const data = await loadDefault(`../data/rules/${path}`);
        return { meta, data };
    }));

    const activityRecords = [];
    const termRecords = [];
    let lessonTerminologyCount = 0;
    const vocabularyRecords = [];
    const examples = [];
    const unassignedActivities = [];
    const brokenPartReferences = [];
    const duplicateRuleExplanations = [];
    const ruleDescriptions = [];
    const exerciseReferences = [];
    const missingTranslations = [];
    const missingIdentifiers = [];
    const missingSourceCitations = [];
    const malformedSourceCitations = [];
    const missingSourceScopes = [];
    const knownLessonIds = new Set(lessons.map(({ meta }) => meta.id));

    for (const card of vocabulary.cards || []) {
        const record = {
            id: card.id,
            kind: 'vocabulary',
            owner: card.category || 'Vocabulary',
            arabic: card.arabic,
            english: card.english,
            sourceReference: card.sourceReference || ''
        };
        if (!String(card.id || '').trim()) missingIdentifiers.push({ kind: 'vocabulary', owner: record.owner });
        vocabularyRecords.push(record);
        activityRecords.push(record);
        if (!String(card.arabic || '').trim() || !String(card.english || '').trim()) missingTranslations.push({ id: card.id, kind: 'vocabulary' });
    }

    for (const term of terminology.cards || []) {
        const record = {
            id: term.id,
            kind: 'base terminology',
            owner: term.category || 'Terminology',
            arabic: term.arabic,
            english: term.english,
            sourceReference: term.sourceReference || ''
        };
        if (!String(term.id || '').trim()) missingIdentifiers.push({ kind: 'base terminology', owner: record.owner });
        termRecords.push(record);
        activityRecords.push(record);
        if (!String(term.arabic || '').trim() || !String(term.english || '').trim()) missingTranslations.push({ id: term.id, kind: 'base terminology' });
    }

    for (const { meta, data: lesson } of lessons) {
        const parts = lesson.curriculumParts || [];
        const partIds = new Set(parts.map(part => part.id));
        const { scopes: sourceScopes, fallback: lessonSourceScope } = getSourceScopeReferences(lesson);
        const addItems = (items, kind, { isBilingual = false, requiresPartScope = false } = {}) => (items || []).forEach(item => {
            if (!String(item.id || '').trim()) missingIdentifiers.push({ kind, owner: lesson.title || meta.id });
            const record = {
                id: item.id || '(missing id)', kind, owner: lesson.title || meta.id,
                curriculumPartId: item.curriculumPartId || '',
                sourceReference: item.sourceReference || item.source || item.sourceRef || '',
                sourceScopeReference: item.sourceReference || item.sourceScopeReference
                    || sourceScopes.get(item.curriculumPartId) || lessonSourceScope,
                arabic: item.arabic,
                english: item.english,
                question: item.question,
                answer: item.answer,
                citationText: [item.sourceReference, item.source, item.sourceRef, item.sourcePages, item.page, item.context, item.feedback, item.extra]
                    .filter(value => value !== undefined && value !== null).join(' ')
            };
            if (!record.sourceScopeReference) missingSourceScopes.push({ id: record.id, kind, owner: record.owner });
            activityRecords.push(record);
            if (kind === 'lesson terminology') {
                termRecords.push(record);
                lessonTerminologyCount += 1;
            }
            if (kind === 'example') examples.push(record);
            if (isBilingual && (!String(item.arabic || '').trim() || !String(item.english || '').trim())) {
                missingTranslations.push({ id: record.id, kind, owner: record.owner });
            }
            if (requiresPartScope && parts.length && !item.curriculumPartId) {
                unassignedActivities.push({ id: record.id, kind, owner: record.owner });
            } else if (requiresPartScope && item.curriculumPartId && parts.length && !partIds.has(item.curriculumPartId)) {
                brokenPartReferences.push({ id: record.id, kind, owner: record.owner, partId: item.curriculumPartId });
            }
            if (item.sourceExerciseRef || item.sourceExerciseNumber !== undefined || item.exerciseNumber !== undefined) {
                exerciseReferences.push({ id: record.id, owner: record.owner, reference: item.sourceExerciseRef || item.sourceExerciseNumber || item.exerciseNumber });
            }
            const hasCitation = item.sourceReference !== undefined || item.page !== undefined || item.pages !== undefined || item.sourcePages !== undefined
                || /(?:FSTU|\bpp?\.?\s*\d|\bpage\s+\d)/i.test(record.citationText);
            const directCitation = String(item.sourceReference || item.source || item.sourceRef || '').trim();
            if (/\bFSTU Arabic\b/i.test(directCitation) && /\bpp?\.\s*$/i.test(directCitation)) {
                malformedSourceCitations.push({ id: record.id, kind, owner: record.owner, sourceReference: directCitation });
            }
            if (['rule flashcard', 'example', 'lesson terminology'].includes(kind) && !hasCitation) {
                missingSourceCitations.push({ id: record.id, kind, owner: record.owner });
            }
        });

        addItems(lesson.terminologyCards, 'lesson terminology', { isBilingual: true });
        addItems(lesson.flashcards, 'rule flashcard', { requiresPartScope: true });
        addItems(lesson.quiz, 'quiz', { requiresPartScope: true });
        addItems(lesson.examples, 'example', { isBilingual: true, requiresPartScope: true });

        const explanations = parts
            .filter(part => String(part.explanation || '').trim())
            .map(part => ({ id: part.id, owner: lesson.title || meta.id, text: normalizePairText(part.explanation) }));
        duplicateRuleExplanations.push(...groupBy(explanations, record => record.text)
            .map(group => group.map(({ id, owner }) => ({ id, owner }))));
        ruleDescriptions.push(...parts
            .filter(part => String(part.explanation || '').trim())
            .map(part => ({ id: `${meta.id}:${part.id}`, owner: lesson.title || meta.id, text: part.explanation })));
    }

    const allIds = groupBy(activityRecords.filter(record => record.id && record.id !== '(missing id)'), record => record.id)
        .map(group => group.map(({ id, kind, owner }) => ({ id, kind, owner })));
    const exactCardPairs = groupBy(activityRecords.filter(record => record.question && record.answer), record =>
        `${exactText(record.question)}\u0000${exactText(record.answer)}`)
        .map(group => group.map(({ id, kind, owner }) => ({ id, kind, owner })));
    const normalizedArabicEnglishPairs = groupBy(termRecords.concat(vocabularyRecords).filter(record => record.arabic && record.english), record =>
        `${normalizeArabic(record.arabic)}\u0000${normalizePairText(record.english)}`)
        .map(group => group.map(({ id, kind, owner, arabic, english, sourceReference, sourceScopeReference }) => ({
            id, kind, owner, arabic, english, sourceReference: sourceReference || '', sourceScopeReference: sourceScopeReference || ''
        })));
    const terminologyMeaningConflicts = groupBy(termRecords.filter(record => record.arabic && record.english), record => normalizeArabic(record.arabic))
        .filter(group => new Set(group.map(record => normalizePairText(record.english))).size > 1)
        .map(group => group.map(({ id, kind, owner, arabic, english, sourceReference, sourceScopeReference }) => ({
            id, kind, owner, arabic, english, sourceReference: sourceReference || '', sourceScopeReference: sourceScopeReference || ''
        })));

    const knownTaxonomyIds = collectKnownTaxonomyIds(rules.taxonomy);
    const brokenTaxonomyReferences = [];
    const taxonomyEdgeCounts = { prerequisiteEdges: 0, crossReferenceEdges: 0 };
    collectTaxonomyReferences(rules.taxonomy, knownLessonIds, knownTaxonomyIds, brokenTaxonomyReferences, taxonomyEdgeCounts);

    return {
        generatedAt: new Date().toISOString(),
        readOnly: true,
        counts: {
            lessons: lessons.length,
            vocabulary: vocabularyRecords.length,
            sourceVocabulary: (sourceVocabulary.cards || []).length,
            baseTerminology: (terminology.cards || []).length,
            lessonTerminology: lessonTerminologyCount,
            ruleFlashcards: activityRecords.filter(record => record.kind === 'rule flashcard').length,
            quizzes: activityRecords.filter(record => record.kind === 'quiz').length,
            examples: examples.length,
            explicitSourceExerciseReferences: exerciseReferences.length,
            ruleRecordsMissingSourceScope: missingSourceScopes.length
        },
        findings: {
            duplicateIdGroups: allIds,
            missingIdentifiers,
            exactFlashcardPairGroups: exactCardPairs,
            normalizedArabicEnglishCandidateGroups: normalizedArabicEnglishPairs,
            terminologyMeaningConflicts,
            duplicateRuleExplanationGroups: duplicateRuleExplanations,
            similarRuleTextCandidates: similarTextCandidates(ruleDescriptions),
            missingArabicOrEnglish: missingTranslations,
            missingPartAssignment: unassignedActivities,
            invalidPartReferences: brokenPartReferences,
            invalidTaxonomyReferences: brokenTaxonomyReferences,
            missingItemLevelSourceCitation: missingSourceCitations,
            malformedSourceCitation: malformedSourceCitations,
            missingSourceScopeReference: missingSourceScopes,
            explicitSourceExerciseReferences: exerciseReferences
        },
        coverage: {
            structuredPrerequisiteEdges: taxonomyEdgeCounts.prerequisiteEdges,
            structuredCrossReferenceEdges: taxonomyEdgeCounts.crossReferenceEdges,
            structuredSourceExerciseReferences: exerciseReferences.length,
            similarRuleTextJaccardThreshold: 0.76,
            arabicVisualOrdering: 'Covered by the separate real-browser RTL regression; this data audit cannot establish visual order.',
            linguisticContradictions: 'Candidates require comparison with the textbook and teacher review.'
        },
        limitations: [
            'Normalized Arabic/English matches are candidates; inspect diacritics, meanings, examples, category, and source before merging.',
            'A source citation on a lesson or part may cover an item whose own record has no page field; missing-item citations need contextual review.',
            'No structured exercise-number or prerequisite references currently exist; zero references does not mean full textbook exercise coverage.',
            'Exact repeated explanations and bilingual pair matches are signals only; semantic rule identity, exercise numbering, linguistic correctness, and contradictions require source-aware review.'
        ]
    };
}
