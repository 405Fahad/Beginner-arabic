import { byId, el, setMixedScriptText } from '../utils/dom.js';
import { normalizeSearchQuery } from '../utils/text.js';
import { createFlashcardSession } from '../components/flashcardSession.js';
import { renderGroupedList } from '../components/listRenderer.js';
import { transitionDOM } from '../utils/viewTransitions.js';

export function initTerminologySection({ contentRegistry, progressStore, analytics, isSectionActive }) {
    let data = null;
    let loadingPromise = null;
    let initialized = false;
    let activeTerms = [];
    let activeCategories = new Set();
    let draftCategories = new Set();
    let currentSubview = 'cards';

    const termCard = byId('term-card');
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
        getResumeCardId: () => progressStore.getPreferences().lastTerminologyCardId,
        onCurrentCardChange: cardId => progressStore.setTerminologyCardPosition(cardId),
        onMarkCard: (card, known) => {
            const eventParams = {
                module: 'terminology',
                deck_id: 'terminology',
                category: card.category,
                review_status: known ? 'known' : 'review'
            };
            analytics?.track('flashcard_reviewed', eventParams);
            analytics?.track('terminology_reviewed', eventParams);
            progressStore.markTerminologyCard(card.id, known ? 'known' : 'review', card.english);
        },
        onDeckCompleted: ({ cardCount }) => analytics?.track('flashcard_deck_completed', {
            module: 'terminology', deck_id: 'terminology', card_count: cardCount
        }),
        onResetCards: cards => {
            progressStore.resetTerminologyCards(cards.map(card => card.id));
        },
        isSessionActive: () => isSectionActive() && !byId('term-card-view').hidden,
        onRenderCard: ({ card, isComplete, isEmpty, isFlipped }) => {
            byId('term-card-inner').classList.toggle('flipped', isFlipped);
            if (isEmpty || isComplete || !card) {
                byId('term-card-category').textContent = isComplete ? 'Set complete' : 'No matching terms';
                byId('term-card-back-category').textContent = isComplete ? 'Complete' : 'Answer';
                setMixedScriptText(byId('term-question'), isComplete
                    ? 'All terms mastered in this filter!'
                    : 'Try another category or search.');
                byId('term-arabic').textContent = isComplete ? 'مُمْتَاز' : '';
                setMixedScriptText(byId('term-definition'), isComplete ? 'Reset progress to review these terms again.' : '');
                byId('term-example').textContent = '';
                byId('term-source').textContent = '';
                byId('term-source').hidden = true;
                setMixedScriptText(byId('term-translit'), '');
                return;
            }
            byId('term-card-category').textContent = card.category;
            byId('term-card-back-category').textContent = card.category;
            setMixedScriptText(byId('term-question'), card.english);
            byId('term-arabic').textContent = card.arabic;
            setMixedScriptText(byId('term-definition'), card.extra || '');
            byId('term-example').textContent = card.exampleArabic || '';
            const sourceReference = card.sourceReference || card.sourceScopeReference || '';
            byId('term-source').textContent = sourceReference ? `Source scope: ${sourceReference}` : '';
            byId('term-source').hidden = !sourceReference;
            setMixedScriptText(byId('term-translit'), card.translit || '');
        }
    });

    function getActiveCategoryCount() {
        if (!data) return 0;
        return data.cards.filter(card => activeCategories.has(card.category)).length;
    }

    function updateDraftCount() {
        if (!data) return;
        const count = data.cards.filter(card => draftCategories.has(card.category)).length;
        byId('term-category-draft-count').textContent = `${draftCategories.size} selected · ${count} terms`;
    }

    function renderCategoryPicker() {
        if (!data) return;
        const query = normalizeSearchQuery(byId('term-category-search').value);
        const matches = data.categories.filter(category => category.toLocaleLowerCase().includes(query));
        const fragment = document.createDocumentFragment();

        matches.forEach((category, index) => {
            const checkbox = el('input', {
                attrs: { type: 'checkbox', id: `term-category-option-${index}` },
                dataset: { category }
            });
            checkbox.checked = draftCategories.has(category);
            fragment.append(el('label', { className: 'category-list-row' },
                checkbox,
                el('span', { className: 'category-list-copy' },
                    el('span', { className: 'category-list-name', text: category }),
                    el('span', {
                        className: 'category-list-arabic font-arabic',
                        text: data.categoryNames[category] || '',
                        attrs: { dir: 'rtl', lang: 'ar' }
                    })
                ),
                el('span', { className: 'category-list-count', text: `${data.counts.get(category) || 0} terms` })
            ));
        });

        byId('term-category-list').replaceChildren(fragment);
        byId('term-category-count').textContent = query
            ? `${matches.length} of ${data.categories.length} categories`
            : `${data.categories.length} categories`;
        byId('term-category-empty').hidden = matches.length > 0;
        updateDraftCount();
    }

    function updateCategoryPickerLabel() {
        if (!data) return;
        const categoryCount = activeCategories.size;
        const label = categoryCount === data.categories.length
            ? 'All categories'
            : `${categoryCount} ${categoryCount === 1 ? 'category' : 'categories'}`;
        byId('term-category-selection-label').textContent = `${label} · ${getActiveCategoryCount()} terms`;
    }

    function closeCategoryPicker(returnFocus = true) {
        byId('term-category-picker').classList.add('hidden');
        byId('term-category-picker-toggle').setAttribute('aria-expanded', 'false');
        if (returnFocus) byId('term-category-picker-toggle').focus();
    }

    function toggleCategoryPicker() {
        const picker = byId('term-category-picker');
        if (picker.classList.contains('hidden')) {
            draftCategories = new Set(activeCategories);
            byId('term-category-search').value = '';
            renderCategoryPicker();
            picker.classList.remove('hidden');
            byId('term-category-picker-toggle').setAttribute('aria-expanded', 'true');
            byId('term-category-search').focus();
        } else {
            closeCategoryPicker();
        }
    }

    function setDraftCategories(categories) {
        draftCategories = new Set(categories);
        byId('term-category-validation').hidden = true;
        renderCategoryPicker();
    }

    function applyCategorySelection() {
        if (!data) return;
        if (!draftCategories.size) {
            byId('term-category-validation').hidden = false;
            return;
        }
        activeCategories = new Set(draftCategories);
        const allSelected = activeCategories.size === data.categories.length;
        progressStore.setPreference('termCategories', allSelected ? null : [...activeCategories]);
        updateCategoryPickerLabel();
        filterTerminology();
        closeCategoryPicker();
    }

    function filterTerminology() {
        if (!data) return;
        const query = normalizeSearchQuery(searchInput.value);
        activeTerms = data.cards.filter(card => {
            const categoryMatches = activeCategories.has(card.category);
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
        transitionDOM(() => {
            byId('term-card-view').hidden = !showCards;
            byId('term-list-view').hidden = showCards;
            byId('term-view-cards').classList.toggle('is-selected', showCards);
            byId('term-view-list').classList.toggle('is-selected', !showCards);
            byId('term-view-cards').setAttribute('aria-pressed', String(showCards));
            byId('term-view-list').setAttribute('aria-pressed', String(!showCards));
            if (!showCards && data) renderTerminologyList();
        }, { enabled: isSectionActive() });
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
        byId('term-category-picker-toggle').addEventListener('click', toggleCategoryPicker);
        byId('term-category-picker-close').addEventListener('click', () => closeCategoryPicker());
        byId('term-category-search').addEventListener('input', renderCategoryPicker);
        byId('term-category-select-all').addEventListener('click', () => data && setDraftCategories(data.categories));
        byId('term-category-clear-all').addEventListener('click', () => setDraftCategories([]));
        byId('term-category-apply').addEventListener('click', applyCategorySelection);
        byId('term-category-list').addEventListener('change', event => {
            const checkbox = event.target.closest('input[data-category]');
            if (!checkbox) return;
            if (checkbox.checked) draftCategories.add(checkbox.dataset.category);
            else draftCategories.delete(checkbox.dataset.category);
            updateDraftCount();
            byId('term-category-validation').hidden = true;
        });
        document.addEventListener('click', event => {
            const picker = byId('term-category-picker');
            if (!picker.classList.contains('hidden') && !event.target.closest('.term-category-browser')) {
                closeCategoryPicker(false);
            }
        });
        document.addEventListener('keydown', event => {
            const picker = byId('term-category-picker');
            if (event.key === 'Escape' && !picker.classList.contains('hidden')) closeCategoryPicker();
        });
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
                data.categories = [...new Set(data.cards.map(card => card.category))];
                data.counts = new Map(data.categories.map(category => [
                    category,
                    data.cards.filter(card => card.category === category).length
                ]));
                const saved = progressStore.getPreferences().termCategories;
                const savedCategories = Array.isArray(saved)
                    ? saved.filter(category => data.categories.includes(category))
                    : [];
                activeCategories = new Set(savedCategories.length ? savedCategories : data.categories);
                renderCategoryPicker();
                updateCategoryPickerLabel();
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
        async onEnter(subRoute) {
            await ensureLoaded();
            if (typeof subRoute === 'string' && subRoute.startsWith('search:')) {
                activeCategories = new Set(data.categories);
                draftCategories = new Set(activeCategories);
                updateCategoryPickerLabel();
                searchInput.value = subRoute.slice(7);
                filterTerminology();
                setTerminologySubview('list');
            } else if (!subRoute) {
                const saved = progressStore.getPreferences().termCategories;
                const validSaved = Array.isArray(saved) ? saved.filter(category => data.categories.includes(category)) : [];
                activeCategories = new Set(validSaved.length ? validSaved : data.categories);
                draftCategories = new Set(activeCategories);
                renderCategoryPicker();
                updateCategoryPickerLabel();
                searchInput.value = '';
                filterTerminology();
                setTerminologySubview('cards');
            }
        }
    };
}
