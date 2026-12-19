import { slugifyId } from '../utils/text.js';

function ensureUniqueIds(items, prefix, fallbackFields) {
    const used = new Set();
    return items.map(item => {
        let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : '';
        if (!id) {
            const parts = fallbackFields.map(field => slugifyId(item[field] || '')).filter(Boolean);
            id = `${prefix}-${parts.join('-') || 'entry'}`;
        }
        if (used.has(id)) {
            let suffix = 2;
            while (used.has(`${id}-${suffix}`)) suffix += 1;
            id = `${id}-${suffix}`;
        }
        used.add(id);
        return item.id === id ? item : { ...item, id };
    });
}

function mergeTerminologyCards(baseCards, ruleCards) {
    // A shared Arabic label does not make two terminology records equivalent:
    // lessons can give it a different grammatical role, definition, example,
    // or source context. Keep each stable-ID record so loading the catalog
    // cannot silently discard source-backed lesson detail.
    return ensureUniqueIds([
        ...(baseCards || []).map(card => ({ ...card })),
        ...(ruleCards || []).map(card => ({ ...card }))
    ], 'term', ['category', 'english']);
}

function extractSourceScope(value) {
    const text = String(value || '');
    const match = text.match(/FSTU Arabic(?:\s*\([^)]*\))?[^.]*?\bpp?\.?\s*\d+[\d\s,–—-]*(?:\([^)]*\))?\.?/i);
    return match?.[0]?.trim() || '';
}

function createCurriculumSourceScopes(parts, lessonReferences = []) {
    const scopes = new Map();
    const byId = new Map((parts || []).map(part => [part.id, part]));
    const fallback = (lessonReferences || []).map(extractSourceScope).find(Boolean)
        || (lessonReferences || []).find(value => String(value || '').trim())
        || '';
    const visit = (part, inherited = fallback, path = new Set()) => {
        if (!part || path.has(part.id)) return;
        const nextPath = new Set(path).add(part.id);
        const own = extractSourceScope(part.sourceReference)
            || extractSourceScope(part.explanation)
            || extractSourceScope(part.summary);
        const scope = own || inherited;
        scopes.set(part.id, scope);
        (part.childPartIds || []).forEach(childId => visit(byId.get(childId), scope, nextPath));
    };
    (parts || []).filter(part => !(parts || []).some(candidate => (candidate.childPartIds || []).includes(part.id)))
        .forEach(part => visit(part));
    (parts || []).forEach(part => { if (!scopes.has(part.id)) visit(part); });
    return { scopes, fallback };
}

function addSourceScopes(items, scopes, fallback) {
    return (items || []).map(item => {
        if (item.sourceScopeReference) return item;
        const directCurrentEditionReference = /FSTU Arabic/i.test(item.sourceReference || '');
        const sourceScopeReference = directCurrentEditionReference
            ? item.sourceReference
            : scopes.get(item.curriculumPartId) || fallback;
        return sourceScopeReference ? { ...item, sourceScopeReference } : item;
    });
}

export function createContentRegistry(progressStore) {
    const cache = new Map();

    async function loadCached(key, loader) {
        if (!cache.has(key)) {
            const promise = Promise.resolve()
                .then(loader)
                .catch(error => {
                    cache.delete(key);
                    throw error;
                });
            cache.set(key, promise);
        }
        return cache.get(key);
    }

    return {
        loadManifest() {
            return loadCached('manifest', async () => {
                const mod = await import('../../data/manifest.js');
                return mod.default;
            });
        },

        loadVocabulary() {
            return loadCached('vocabulary', async () => {
                const [mod, sourceMod] = await Promise.all([
                    import('../../data/vocabulary.js'),
                    import('../../data/fstu-arabic-vocabulary.js')
                ]);
                const raw = mod.default;
                const source = sourceMod.default;
                const cards = ensureUniqueIds([...(raw.cards || []), ...(source.cards || [])], 'vocab', ['category', 'english']);
                const categories = [...new Set(cards.flatMap(card => card.categories || [card.category]))];
                const counts = new Map(
                    categories.map(category => [
                        category,
                        cards.filter(card => (card.categories || [card.category]).includes(category)).length
                    ])
                );
                if (progressStore) {
                    progressStore.resolveVocabularyCardAliases(raw.cardIdAliases, cards.map(card => card.id));
                    progressStore.resolveLegacyVocabularyKeys(cards);
                }
                return {
                    categoryNames: { ...(raw.categoryNames || {}), ...(source.categoryNames || {}) },
                    cards,
                    categories,
                    counts
                };
            });
        },

        loadTerminology() {
            return loadCached('terminology', async () => {
                const mod = await import('../../data/terminology.js');
                const raw = mod.default;
                const catalog = await this.loadRulesCatalog();
                const ruleTerminology = (await Promise.all(catalog.lessons.map(async lessonMeta => {
                    const lesson = await this.loadRuleLesson(lessonMeta.id);
                    return lesson?.terminologyCards || [];
                }))).flat();
                const cards = mergeTerminologyCards(raw.cards || [], ruleTerminology);
                if (progressStore) {
                    progressStore.resolveTerminologyCardAliases(raw.cardIdAliases, cards.map(card => card.id));
                }
                const categoryNames = { ...(raw.categoryNames || {}) };
                ruleTerminology.forEach(card => {
                    if (card.category && !categoryNames[card.category]) {
                        categoryNames[card.category] = card.categoryArabic || card.category;
                    }
                });
                return {
                    categoryNames,
                    cards
                };
            });
        },

        loadRulesCatalog() {
            return loadCached('rules-catalog', async () => {
                const mod = await import('../../data/rules/index.js');
                const raw = mod.default;
                return {
                    subjects: raw.subjects || [],
                    taxonomy: raw.taxonomy || [],
                    lessons: raw.lessons || []
                };
            });
        },

        async loadRuleLesson(lessonId) {
            const catalog = await this.loadRulesCatalog();
            const meta = catalog.lessons.find(lesson => lesson.id === lessonId);
            if (!meta) return null;

            return loadCached(`rule-lesson:${lessonId}`, async () => {
                const resolvedUrl = new URL(
                    meta.modulePath.replace(/^\.\//, ''),
                    new URL('../../data/rules/', import.meta.url)
                );
                const mod = await import(resolvedUrl.href);
                const lesson = mod.default;
                const { scopes, fallback } = createCurriculumSourceScopes(
                    lesson.curriculumParts || [], lesson.sourceReferences || []
                );
                return {
                    ...lesson,
                    flashcards: addSourceScopes(
                        ensureUniqueIds(lesson.flashcards || [], `${lesson.id}-fc`, ['question']), scopes, fallback
                    ),
                    quiz: addSourceScopes(
                        ensureUniqueIds(lesson.quiz || [], `${lesson.id}-q`, ['prompt']), scopes, fallback
                    ),
                    examples: addSourceScopes(lesson.examples || [], scopes, fallback),
                    terminologyCards: addSourceScopes(lesson.terminologyCards || [], scopes, fallback)
                };
            });
        },

        loadSarfEngine() {
            return loadCached('sarf-engine', () => {
                if (typeof window !== 'undefined' && window.sarfEngineData) {
                    return window.sarfEngineData;
                }
                return new Promise((resolve, reject) => {
                    const script = document.createElement('script');
                    script.src = './sarf-engine-data.js';
                    script.async = true;
                    script.onload = () => {
                        if (window.sarfEngineData) {
                            resolve(window.sarfEngineData);
                        } else {
                            reject(new Error('Sarf engine data loaded but window.sarfEngineData was missing.'));
                        }
                    };
                    script.onerror = () => {
                        reject(new Error('Unable to load sarf-engine-data.js.'));
                    };
                    document.head.append(script);
                });
            });
        }
    };
}
