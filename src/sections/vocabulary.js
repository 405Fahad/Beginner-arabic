import { byId, el, setMixedScriptText } from '../utils/dom.js';
import { normalizeSearchQuery } from '../utils/text.js';
import { createFlashcardSession } from '../components/flashcardSession.js';
import { renderGroupedList } from '../components/listRenderer.js';
import { transitionDOM } from '../utils/viewTransitions.js';

export function initVocabularySection({ contentRegistry, progressStore, analytics, isSectionActive }) {
    let data = null;
    let loadingPromise = null;
    let initialized = false;
    let activeCategories = new Set();
    let draftCategories = new Set();
    let listVisibleLimit = 80;
    let currentSubview = 'cards';

    const cardInner = byId('card-inner');
    const frontText = byId('front-text');
    const frontSubtext = byId('front-subtext');
    const frontCategory = byId('front-category');
    const backCategory = byId('back-category');
    const backArabic = byId('back-arabic');
    const backTranslit = byId('back-translit');
    const backExtra = byId('back-extra');
    const arabicFrontToggle = byId('arabic-front-toggle');
    const listSearchInput = byId('vocabulary-list-search');

    const session = createFlashcardSession({
        cardElement: byId('flashcard'),
        prevButton: byId('prev-btn'),
        nextButton: byId('next-btn'),
        knowButton: byId('know-btn'),
        reviewButton: byId('still-learning-btn'),
        shuffleButton: byId('shuffle-btn'),
        resetButton: byId('reset-btn'),
        speakerButton: byId('speaker-btn'),
        counterEl: byId('card-counter'),
        masteredEl: byId('mastered-count'),
        reviewEl: byId('learning-count'),
        progressFillEl: byId('study-progress-fill'),
        progressLabelEl: byId('study-progress-label'),
        initialArabicFront: progressStore.getPreferences().arabicFront,
        getDeckProgress: () => progressStore.getVocabularyDeckState(),
        getResumeCardId: () => progressStore.getPreferences().lastVocabularyCardId,
        onCurrentCardChange: cardId => progressStore.setVocabularyCardPosition(cardId),
        onMarkCard: (card, known) => {
            const eventParams = {
                module: 'vocabulary',
                deck_id: 'vocabulary',
                category: card.category,
                review_status: known ? 'known' : 'review'
            };
            analytics?.track('flashcard_reviewed', eventParams);
            analytics?.track('vocabulary_reviewed', eventParams);
            progressStore.markVocabularyCard(card.id, known ? 'known' : 'review', card.english);
        },
        onDeckCompleted: ({ cardCount }) => analytics?.track('flashcard_deck_completed', {
            module: 'vocabulary', deck_id: 'vocabulary', card_count: cardCount
        }),
        onResetCards: cards => {
            progressStore.resetVocabularyCards(cards.map(card => card.id));
        },
        isSessionActive: () => isSectionActive() && !byId('vocabulary-card-view').hidden,
        onRenderCard: ({ card, isComplete, isEmpty, isFlipped, arabicFront }) => {
            cardInner.classList.toggle('flipped', isFlipped);
            if (isEmpty || isComplete || !card) {
                const hasAny = !isEmpty;
                frontText.textContent = hasAny
                    ? (arabicFront ? 'أَحْسَنْتَ' : 'All cards mastered in this set! 🎉')
                    : 'No cards in this selection';
                frontText.classList.toggle('font-arabic', arabicFront && hasAny);
                frontText.dir = arabicFront && hasAny ? 'rtl' : 'ltr';
                frontSubtext.textContent = hasAny
                    ? 'Reset progress to study them again.'
                    : 'Choose a vocabulary category above.';
                backArabic.textContent = 'مُمْتَاز';
                backArabic.classList.add('font-arabic');
                backArabic.classList.remove('is-english');
                backArabic.dir = 'rtl';
                frontCategory.textContent = hasAny ? 'Set complete' : 'Vocabulary';
                backCategory.textContent = 'مُمْتَاز';
                backTranslit.textContent = 'Excellent work';
                backExtra.hidden = true;
                return;
            }

            frontCategory.textContent = card.category;
            frontText.textContent = arabicFront ? card.arabic : card.english;
            frontText.classList.toggle('font-arabic', arabicFront);
            frontText.dir = arabicFront ? 'rtl' : 'ltr';
            frontSubtext.textContent = arabicFront ? (card.translit || '') : (card.subtext || '');

            backCategory.textContent = card.category;
            backArabic.textContent = arabicFront ? card.english : card.arabic;
            backArabic.classList.toggle('is-english', arabicFront);
            backArabic.classList.toggle('font-arabic', !arabicFront);
            backArabic.dir = arabicFront ? 'ltr' : 'rtl';
            backTranslit.textContent = arabicFront ? (card.subtext || '') : (card.translit || '');
            setMixedScriptText(backExtra, card.extra || '');
            backExtra.hidden = !card.extra;
        }
    });

    function getActiveCards() {
        if (!data) return [];
        return data.cards.filter(card => activeCategories.has(card.category));
    }

    function updateDraftCount() {
        if (!data) return;
        const count = [...draftCategories].reduce((sum, cat) => sum + (data.counts.get(cat) || 0), 0);
        byId('category-draft-count').textContent = `${draftCategories.size} selected · ${count} cards`;
    }

    function renderCategoryPicker() {
        if (!data) return;
        const query = normalizeSearchQuery(byId('category-search').value);
        const matches = data.categories.filter(cat => cat.toLocaleLowerCase().includes(query));
        const list = byId('category-list');
        const fragment = document.createDocumentFragment();

        matches.forEach((category, index) => {
            const checkbox = el('input', {
                attrs: { type: 'checkbox', id: `category-option-${index}` },
                dataset: { category }
            });
            checkbox.checked = draftCategories.has(category);

            const row = el('label', { className: 'category-list-row' },
                checkbox,
                el('span', { className: 'category-list-copy' },
                    el('span', { className: 'category-list-name', text: category }),
                    el('span', {
                        className: 'category-list-arabic font-arabic',
                        text: data.categoryNames[category] || '',
                        attrs: { dir: 'rtl', lang: 'ar' }
                    })
                ),
                el('span', { className: 'category-list-count', text: `${data.counts.get(category) || 0} cards` })
            );
            fragment.append(row);
        });

        list.replaceChildren(fragment);
        byId('category-count').textContent = query
            ? `${matches.length} of ${data.categories.length} categories`
            : `${data.categories.length} categories`;
        byId('category-empty').hidden = matches.length > 0;
        updateDraftCount();
    }

    function updateCategoryPickerLabel() {
        if (!data) return;
        const cardCount = getActiveCards().length;
        const categoryCount = activeCategories.size;
        const label = categoryCount === data.categories.length
            ? 'All categories'
            : `${categoryCount} ${categoryCount === 1 ? 'category' : 'categories'}`;
        byId('category-selection-label').textContent = `${label} · ${cardCount} cards`;
        byId('vocabulary-total').textContent = `${cardCount} vocabulary cards`;
    }

    function closeCategoryPicker(returnFocus = true) {
        byId('category-picker').classList.add('hidden');
        byId('category-picker-toggle').setAttribute('aria-expanded', 'false');
        if (returnFocus) byId('category-picker-toggle').focus();
    }

    function toggleCategoryPicker() {
        const picker = byId('category-picker');
        if (picker.classList.contains('hidden')) {
            draftCategories = new Set(activeCategories);
            byId('category-search').value = '';
            renderCategoryPicker();
            picker.classList.remove('hidden');
            byId('category-picker-toggle').setAttribute('aria-expanded', 'true');
            byId('category-search').focus();
        } else {
            closeCategoryPicker();
        }
    }

    function setDraftCategories(categories) {
        draftCategories = new Set(categories);
        byId('category-validation').hidden = true;
        renderCategoryPicker();
    }

    function applyCategorySelection() {
        if (!data) return;
        if (draftCategories.size === 0) {
            byId('category-validation').hidden = false;
            return;
        }
        activeCategories = new Set(draftCategories);
        const allSelected = activeCategories.size === data.categories.length;
        progressStore.setPreference('vocabCategories', allSelected ? null : [...activeCategories]);
        listVisibleLimit = 80;
        updateCategoryPickerLabel();
        session.setCards(getActiveCards());
        if (currentSubview === 'list') renderMasterList();
        closeCategoryPicker();
    }

    function setVocabularySubview(view) {
        currentSubview = view;
        const showCards = view === 'cards';
        transitionDOM(() => {
            byId('vocabulary-card-view').hidden = !showCards;
            byId('vocabulary-list-view').hidden = showCards;
            byId('vocabulary-view-cards').classList.toggle('is-selected', showCards);
            byId('vocabulary-view-list').classList.toggle('is-selected', !showCards);
            byId('vocabulary-view-cards').setAttribute('aria-pressed', String(showCards));
            byId('vocabulary-view-list').setAttribute('aria-pressed', String(!showCards));
            if (!showCards && data) renderMasterList();
        }, { enabled: isSectionActive() });
    }

    function renderMasterList() {
        if (!data) return;
        const list = byId('terms-list');
        const query = listSearchInput ? normalizeSearchQuery(listSearchInput.value) : '';
        const cards = getActiveCards().filter(card => {
            if (!query) return true;
            const hay = `${card.english} ${card.arabic} ${card.translit || ''} ${card.subtext || ''} ${card.category}`.toLocaleLowerCase();
            return hay.includes(query);
        });

        const categories = data.categories.filter(cat => activeCategories.has(cat));
        const groups = categories
            .map(category => ({
                title: category,
                arabicTitle: data.categoryNames[category] || '',
                items: cards.filter(card => card.category === category)
            }))
            .filter(group => group.items.length > 0);

        byId('master-list-count').textContent = `${cards.length} words in ${groups.length} categories`;

        renderGroupedList(list, groups, {
            emptyMessage: 'No vocabulary entries match that search.',
            itemNoun: 'cards',
            pageSize: 80,
            visibleLimit: listVisibleLimit,
            onLoadMore: nextLimit => {
                listVisibleLimit = nextLimit;
                renderMasterList();
            },
            renderRow: card => el('article', { className: 'master-term-row' },
                el('div', { className: 'master-term-meaning' },
                    el('strong', { text: card.english }),
                    el('span', { text: card.subtext || '' })
                ),
                el('div', { className: 'master-term-arabic', attrs: { dir: 'rtl' } },
                    el('strong', { className: 'font-arabic', text: card.arabic, attrs: { lang: 'ar' } }),
                    el('span', { text: card.translit || '' })
                )
            )
        });
    }

    function bindStaticControls() {
        if (initialized) return;
        initialized = true;

        byId('category-picker-toggle').addEventListener('click', toggleCategoryPicker);
        byId('category-picker-close').addEventListener('click', () => closeCategoryPicker());
        byId('category-search').addEventListener('input', renderCategoryPicker);
        byId('category-select-all').addEventListener('click', () => data && setDraftCategories(data.categories));
        byId('category-clear-all').addEventListener('click', () => setDraftCategories([]));
        byId('category-apply').addEventListener('click', applyCategorySelection);
        byId('category-list').addEventListener('change', event => {
            const checkbox = event.target.closest('input[data-category]');
            if (!checkbox) return;
            if (checkbox.checked) draftCategories.add(checkbox.dataset.category);
            else draftCategories.delete(checkbox.dataset.category);
            updateDraftCount();
            byId('category-validation').hidden = true;
        });

        document.addEventListener('click', event => {
            const picker = byId('category-picker');
            if (!picker.classList.contains('hidden') && !event.target.closest('.category-browser')) {
                closeCategoryPicker(false);
            }
        });
        document.addEventListener('keydown', event => {
            const picker = byId('category-picker');
            if (event.key === 'Escape' && !picker.classList.contains('hidden')) {
                closeCategoryPicker();
            }
        });

        byId('vocabulary-view-cards').addEventListener('click', () => setVocabularySubview('cards'));
        byId('vocabulary-view-list').addEventListener('click', () => setVocabularySubview('list'));

        if (listSearchInput) {
            listSearchInput.addEventListener('input', () => {
                listVisibleLimit = 80;
                renderMasterList();
            });
        }

        if (arabicFrontToggle) {
            const initial = progressStore.getPreferences().arabicFront;
            arabicFrontToggle.checked = initial;
            arabicFrontToggle.setAttribute('aria-checked', String(initial));
            arabicFrontToggle.addEventListener('change', event => {
                const checked = event.target.checked;
                event.target.setAttribute('aria-checked', String(checked));
                progressStore.setPreference('arabicFront', checked);
                session.setArabicFront(checked);
            });
        }
    }

    async function ensureLoaded() {
        bindStaticControls();
        if (data) return data;
        if (!loadingPromise) {
            loadingPromise = contentRegistry.loadVocabulary().then(loaded => {
                data = loaded;
                const savedCats = progressStore.getPreferences().vocabCategories;
                const validSaved = Array.isArray(savedCats)
                    ? savedCats.filter(cat => data.categories.includes(cat))
                    : [];
                activeCategories = new Set(validSaved.length ? validSaved : data.categories);
                draftCategories = new Set(activeCategories);
                renderCategoryPicker();
                updateCategoryPickerLabel();
                session.setCards(getActiveCards());
                return loaded;
            }).catch(err => {
                loadingPromise = null;
                throw err;
            });
        }
        return loadingPromise;
    }

    progressStore.subscribe(() => {
        if (!data) return;
        const prefs = progressStore.getPreferences();
        if (arabicFrontToggle && arabicFrontToggle.checked !== prefs.arabicFront) {
            arabicFrontToggle.checked = prefs.arabicFront;
            arabicFrontToggle.setAttribute('aria-checked', String(prefs.arabicFront));
            session.setArabicFront(prefs.arabicFront);
        }
        session.rebuildDeck();
    });

    return {
        async onEnter(subRoute) {
            await ensureLoaded();
            if (typeof subRoute === 'string' && subRoute.startsWith('search:')) {
                activeCategories = new Set(data.categories);
                draftCategories = new Set(activeCategories);
                updateCategoryPickerLabel();
                listSearchInput.value = subRoute.slice(7);
                setVocabularySubview('list');
                renderMasterList();
            } else if (!subRoute) {
                const saved = progressStore.getPreferences().vocabCategories;
                const validSaved = Array.isArray(saved) ? saved.filter(category => data.categories.includes(category)) : [];
                activeCategories = new Set(validSaved.length ? validSaved : data.categories);
                draftCategories = new Set(activeCategories);
                renderCategoryPicker();
                updateCategoryPickerLabel();
                session.setCards(getActiveCards());
                listSearchInput.value = '';
                setVocabularySubview('cards');
            }
        }
    };
}
