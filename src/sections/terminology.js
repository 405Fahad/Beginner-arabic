import { byId, el } from '../utils/dom.js';
import { normalizeSearchQuery } from '../utils/text.js';
import { createFlashcardSession } from '../components/flashcardSession.js';
import { renderGroupedList } from '../components/listRenderer.js';

export function initTerminologySection({ contentRegistry, progressStore, isSectionActive }) {
    let data = null;
    let loadingPromise = null;
    let initialized = false;
    let activeTerms = [];
    let currentSubview = 'cards';

    const termCard = byId('term-card');
    const categorySelect = byId('term-category-filter');
    const searchInput = byId('term-search');

    const session = createFlashcardSession({
        cardElement: termCard,
        prevButton: byId('term-prev'),
        nextButton: byId('term-next'),
        knowButton: byId('term-know-btn'),
        reviewButton: byId('term-review-btn'),
        shuffleButton: byId('term-shuffle-btn'),
        resetButton: byId('term-reset-btn'),
        speakerButton: byId('term-speaker-btn'),
        counterEl: byId('term-card-counter'),
        masteredEl: byId('term-mastered-count'),
        reviewEl: byId('term-learning-count'),
        progressFillEl: byId('term-progress-fill'),
        progressLabelEl: byId('term-progress-label'),
        getDeckProgress: () => progressStore.getTerminologyDeckState(),
        onMarkCard: (card, known) => {
            progressStore.markTerminologyCard(card.id, known ? 'known' : 'review', card.english);
        },
        onResetCards: cards => {
            progressStore.resetTerminologyCards(cards.map(card => card.id));
        },
        isSessionActive: () => isSectionActive() && !byId('term-card-view').hidden,
        onRenderCard: ({ card, isComplete, isEmpty, isFlipped }) => {
            termCard.classList.toggle('is-flipped', isFlipped);
            if (isEmpty || isComplete || !card) {
                byId('term-card-category').textContent = isComplete ? 'Set complete' : 'No matching terms';
                byId('term-question').textContent = isComplete
                    ? 'All terms mastered in this filter!'
                    : 'Try another category or search.';
                byId('term-arabic').textContent = isComplete ? 'مُمْتَاز' : '';
                byId('term-definition').textContent = isComplete ? 'Reset progress to review these terms again.' : '';
                byId('term-example').textContent = '';
                byId('term-translit').textContent = '';
                return;
            }
            byId('term-card-category').textContent = card.category;
            byId('term-question').textContent = card.english;
            byId('term-arabic').textContent = card.arabic;
            byId('term-definition').textContent = card.extra || '';
            byId('term-example').textContent = card.exampleArabic || '';
            byId('term-translit').textContent = card.translit || '';
        }
    });

    function filterTerminology() {
        if (!data) return;
        const category = categorySelect.value;
        const query = normalizeSearchQuery(searchInput.value);
        activeTerms = data.cards.filter(card => {
            const categoryMatches = category === 'all' || card.category === category;
            const searchable = `${card.english} ${card.arabic} ${card.extra || ''} ${card.translit || ''}`.toLocaleLowerCase();
            return categoryMatches && (!query || searchable.includes(query));
        });
        byId('term-count').textContent = `${activeTerms.length} term${activeTerms.length === 1 ? '' : 's'}`;
        session.setCards(activeTerms);
        if (currentSubview === 'list') renderTerminologyList();
    }

    function setTerminologySubview(view) {
        currentSubview = view;
        const showCards = view === 'cards';
        byId('term-card-view').hidden = !showCards;
        byId('term-list-view').hidden = showCards;
        byId('term-view-cards').classList.toggle('is-selected', showCards);
        byId('term-view-list').classList.toggle('is-selected', !showCards);
        byId('term-view-cards').setAttribute('aria-pressed', String(showCards));
        byId('term-view-list').setAttribute('aria-pressed', String(!showCards));
        if (!showCards && data) renderTerminologyList();
    }

    function renderTerminologyList() {
        if (!data) return;
        const groups = Object.keys(data.categoryNames)
            .map(category => ({
                title: category,
                arabicTitle: data.categoryNames[category],
                items: activeTerms.filter(term => term.category === category)
            }))
            .filter(group => group.items.length > 0);

        renderGroupedList(byId('terminology-list'), groups, {
            emptyMessage: 'No terms match those filters.',
            itemNoun: 'terms',
            renderRow: term => el('article', { className: 'terminology-row' },
                el('div', {},
                    el('strong', { text: term.english }),
                    el('p', { text: term.extra || '' })
                ),
                el('strong', {
                    className: 'font-arabic terminology-row-arabic',
                    text: term.arabic,
                    attrs: { lang: 'ar', dir: 'rtl' }
                })
            )
        });
    }

    function bindControls() {
        if (initialized) return;
        initialized = true;
        categorySelect.addEventListener('change', filterTerminology);
        searchInput.addEventListener('input', filterTerminology);
        byId('term-view-cards').addEventListener('click', () => setTerminologySubview('cards'));
        byId('term-view-list').addEventListener('click', () => setTerminologySubview('list'));
    }

    async function ensureLoaded() {
        bindControls();
        if (data) return data;
        if (!loadingPromise) {
            loadingPromise = contentRegistry.loadTerminology().then(loaded => {
                data = loaded;
                Object.keys(data.categoryNames).forEach(category => {
                    categorySelect.append(el('option', {
                        text: `${category} · ${data.categoryNames[category]}`,
                        attrs: { value: category }
                    }));
                });
                filterTerminology();
                return loaded;
            }).catch(err => {
                loadingPromise = null;
                throw err;
            });
        }
        return loadingPromise;
    }

    progressStore.subscribe(() => {
        if (data) session.rebuildDeck();
    });

    return {
        async onEnter() {
            await ensureLoaded();
        }
    };
}
