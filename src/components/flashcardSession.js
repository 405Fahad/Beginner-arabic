import { speakArabic } from '../utils/speech.js';

/**
 * Reusable flashcard study session engine shared across Vocabulary, Terminology, and Rules.
 * Handles deck state, flip state, keyboard & touch swipe controls, shuffle, reset, and progress sync.
 */
export function createFlashcardSession(options) {
    const {
        cardElement,
        prevButton,
        nextButton,
        knowButton,
        reviewButton,
        shuffleButton,
        resetButton,
        speakerButton,
        counterEl,
        masteredEl,
        reviewEl,
        progressFillEl,
        progressLabelEl,
        getDeckProgress,
        onMarkCard,
        onResetCards,
        onDeckCompleted,
        onRenderCard,
        getArabicText = card => card?.arabic || '',
        isSessionActive = () => true
    } = options;

    let allCards = [];
    let activeDeck = [];
    let currentIndex = 0;
    let isFlipped = false;
    let arabicFront = Boolean(options.initialArabicFront);
    let touchStartX = null;
    let touchStartY = null;
    let lastRenderedCardId = null;

    function getProgressSets() {
        const state = getDeckProgress ? getDeckProgress() : { masteredIds: [], reviewIds: [] };
        return {
            masteredSet: new Set(state.masteredIds || []),
            reviewSet: new Set(state.reviewIds || [])
        };
    }

    function syncProgressIndicators() {
        const { masteredSet, reviewSet } = getProgressSets();
        const masteredCount = allCards.filter(card => masteredSet.has(card.id)).length;
        const remainingCount = activeDeck.length;
        const markedReviewCount = activeDeck.filter(card => reviewSet.has(card.id)).length;
        const percent = allCards.length ? Math.round((masteredCount / allCards.length) * 100) : 0;

        if (masteredEl) masteredEl.textContent = String(masteredCount);
        if (reviewEl) reviewEl.textContent = String(remainingCount);
        if (progressFillEl) progressFillEl.style.width = `${percent}%`;
        if (progressLabelEl) progressLabelEl.textContent = `${percent}% mastered`;
        const progressContainer = progressFillEl?.closest('[role="progressbar"]');
        if (progressContainer) {
            progressContainer.setAttribute('aria-valuenow', String(percent));
            progressContainer.setAttribute('aria-valuetext', `${percent}% mastered`);
        }
        if (counterEl) {
            if (!allCards.length) counterEl.textContent = '0 cards';
            else if (!activeDeck.length) counterEl.textContent = 'Complete';
            else counterEl.textContent = `Card ${currentIndex + 1} of ${activeDeck.length}`;
        }

        return { masteredCount, remainingCount, markedReviewCount, percent };
    }

    function render() {
        const metrics = syncProgressIndicators();
        const card = activeDeck[currentIndex] || null;
        if (onRenderCard) {
            onRenderCard({
                card,
                index: currentIndex,
                total: activeDeck.length,
                allCardsCount: allCards.length,
                isComplete: allCards.length > 0 && activeDeck.length === 0,
                isEmpty: allCards.length === 0,
                isFlipped,
                arabicFront,
                ...metrics
            });
        }
        if (card?.id !== lastRenderedCardId) {
            lastRenderedCardId = card?.id || null;
            options.onCurrentCardChange?.(lastRenderedCardId);
        }
    }

    function restoreCurrentIndex() {
        const savedId = options.getResumeCardId?.();
        const savedIndex = savedId ? activeDeck.findIndex(card => card.id === savedId) : -1;
        currentIndex = savedIndex >= 0 ? savedIndex : 0;
    }

    function rebuildDeck() {
        const { masteredSet } = getProgressSets();
        activeDeck = allCards.filter(card => !masteredSet.has(card.id));
        restoreCurrentIndex();
        isFlipped = false;
        render();
    }

    function setCards(cards) {
        allCards = Array.isArray(cards) ? [...cards] : [];
        rebuildDeck();
    }

    function flip(forceState) {
        if (!activeDeck.length) return;
        isFlipped = typeof forceState === 'boolean' ? forceState : !isFlipped;
        render();
    }

    function navigate(direction) {
        if (!activeDeck.length) return;
        isFlipped = false;
        currentIndex = (currentIndex + direction + activeDeck.length) % activeDeck.length;
        render();
    }

    function mark(known) {
        if (!activeDeck.length) return;
        const current = activeDeck[currentIndex];
        if (onMarkCard) {
            onMarkCard(current, known);
        }
        if (known) {
            activeDeck = activeDeck.filter(card => card.id !== current.id);
        } else {
            const [moved] = activeDeck.splice(currentIndex, 1);
            activeDeck.push(moved);
        }
        currentIndex = activeDeck.length ? currentIndex % activeDeck.length : 0;
        isFlipped = false;
        render();
        if (known && activeDeck.length === 0 && onDeckCompleted) {
            onDeckCompleted({ cardCount: allCards.length, lastCard: current });
        }
    }

    function shuffle() {
        for (let i = activeDeck.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [activeDeck[i], activeDeck[j]] = [activeDeck[j], activeDeck[i]];
        }
        currentIndex = 0;
        isFlipped = false;
        render();
    }

    function reset() {
        if (onResetCards && allCards.length) {
            onResetCards(allCards);
        }
        rebuildDeck();
    }

    function setArabicFront(enabled) {
        arabicFront = Boolean(enabled);
        isFlipped = false;
        render();
    }

    function speakCurrent() {
        const current = activeDeck[currentIndex];
        if (!current) return false;
        return speakArabic(getArabicText(current));
    }

    function bindEvents() {
        if (cardElement) {
            cardElement.addEventListener('click', () => flip());
            cardElement.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    flip();
                }
            });
            cardElement.addEventListener('touchstart', event => {
                if (event.touches.length !== 1) return;
                touchStartX = event.touches[0].clientX;
                touchStartY = event.touches[0].clientY;
            }, { passive: true });
            cardElement.addEventListener('touchend', event => {
                if (touchStartX === null || event.changedTouches.length !== 1) return;
                const dx = event.changedTouches[0].clientX - touchStartX;
                const dy = event.changedTouches[0].clientY - touchStartY;
                touchStartX = null;
                touchStartY = null;
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                    navigate(dx < 0 ? 1 : -1);
                }
            }, { passive: true });
        }

        if (prevButton) prevButton.addEventListener('click', () => navigate(-1));
        if (nextButton) nextButton.addEventListener('click', () => navigate(1));
        if (knowButton) knowButton.addEventListener('click', () => mark(true));
        if (reviewButton) reviewButton.addEventListener('click', () => mark(false));
        if (shuffleButton) shuffleButton.addEventListener('click', () => shuffle());
        if (resetButton) resetButton.addEventListener('click', () => reset());
        if (speakerButton) speakerButton.addEventListener('click', () => speakCurrent());

        document.addEventListener('keydown', event => {
            if (!isSessionActive()) return;
            if (event.target.closest('button, input, textarea, select, [contenteditable="true"]')) return;
            if (event.key === 'ArrowRight') navigate(1);
            else if (event.key === 'ArrowLeft') navigate(-1);
        });
    }

    bindEvents();

    return {
        setCards,
        rebuildDeck,
        flip,
        navigate,
        mark,
        shuffle,
        reset,
        setArabicFront,
        speakCurrent,
        render,
        getCurrentCard: () => activeDeck[currentIndex] || null
    };
}
