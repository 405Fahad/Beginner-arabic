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
                const mod = await import('../../data/vocabulary.js');
                const raw = mod.default;
                const cards = ensureUniqueIds(raw.cards || [], 'vocab', ['category', 'english']);
                const categories = [...new Set(cards.map(card => card.category))];
                const counts = new Map(
                    categories.map(category => [
                        category,
                        cards.filter(card => card.category === category).length
                    ])
                );
                if (progressStore) {
                    progressStore.resolveLegacyVocabularyKeys(cards);
                }
                return {
                    categoryNames: raw.categoryNames || {},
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
                const cards = ensureUniqueIds(raw.cards || [], 'term', ['category', 'english']);
                return {
                    categoryNames: raw.categoryNames || {},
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
                return {
                    ...lesson,
                    flashcards: ensureUniqueIds(lesson.flashcards || [], `${lesson.id}-fc`, ['question']),
                    quiz: ensureUniqueIds(lesson.quiz || [], `${lesson.id}-q`, ['prompt'])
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
