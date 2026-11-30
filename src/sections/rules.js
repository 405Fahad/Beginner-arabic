import { byId, el } from '../utils/dom.js';
import { normalizeSearchQuery } from '../utils/text.js';
import { createFlashcardSession } from '../components/flashcardSession.js';
import { createQuizEngine } from '../components/quizEngine.js';

export function initRulesSection({ contentRegistry, progressStore, isSectionActive, onRouteChange }) {
    let catalog = null;
    let activeRule = null;
    let catalogPromise = null;
    let initialized = false;

    const subjectSelect = byId('rules-subject-filter');
    const searchInput = byId('rules-search');
    const completeToggleBtn = byId('rule-complete-toggle');

    const flashcardSession = createFlashcardSession({
        cardElement: byId('rule-flashcard'),
        prevButton: byId('rule-card-prev'),
        nextButton: byId('rule-card-next'),
        knowButton: byId('rule-card-know'),
        reviewButton: byId('rule-card-review'),
        shuffleButton: byId('rule-card-shuffle'),
        resetButton: byId('rule-card-reset'),
        counterEl: byId('rule-card-counter'),
        masteredEl: byId('rule-card-mastered'),
        reviewEl: byId('rule-card-learning'),
        progressFillEl: byId('rule-card-progress-fill'),
        progressLabelEl: byId('rule-card-progress-label'),
        getDeckProgress: () => activeRule
            ? progressStore.getRuleDeckState(activeRule.id)
            : { masteredIds: [], reviewIds: [] },
        onMarkCard: (card, known) => {
            if (!activeRule) return;
            progressStore.markRuleCard(activeRule.id, card.id, known ? 'known' : 'review', card.question);
        },
        onResetCards: cards => {
            if (!activeRule) return;
            progressStore.resetRuleCards(activeRule.id, cards.map(card => card.id));
        },
        isSessionActive: () => isSectionActive() && Boolean(activeRule) && !byId('lesson-panel-flashcards').hidden,
        onRenderCard: ({ card, isComplete, isEmpty, isFlipped }) => {
            const cardEl = byId('rule-flashcard');
            const answerEl = byId('rule-card-answer');
            cardEl.classList.toggle('is-flipped', isFlipped);

            if (isEmpty || isComplete || !card) {
                byId('rule-card-tag').textContent = isComplete ? 'Lesson complete' : 'Rule practice';
                byId('rule-card-question').textContent = isComplete
                    ? 'All flashcards mastered in this lesson!'
                    : 'No flashcards available in this lesson.';
                byId('rule-card-arabic').textContent = isComplete ? 'مُمْتَاز' : '';
                byId('rule-card-context').textContent = isComplete ? 'Reset lesson flashcards to review them again.' : '';
                answerEl.hidden = !isComplete;
                return;
            }

            byId('rule-card-tag').textContent = card.tag || 'Rule practice';
            byId('rule-card-question').textContent = card.question;
            byId('rule-card-arabic').textContent = card.arabic || '';
            byId('rule-card-context').textContent = [card.translit, card.context].filter(Boolean).join(' · ');
            answerEl.hidden = !isFlipped;
        }
    });

    const quizEngine = createQuizEngine({
        formEl: byId('rule-quiz-form'),
        resultEl: byId('rule-quiz-result'),
        getPriorStats: () => activeRule ? progressStore.getRuleQuizStats(activeRule.id) : null,
        onAttempt: ({ score, total }) => {
            if (!activeRule) return;
            progressStore.recordRuleQuizAttempt(activeRule.id, score, total, activeRule.title);
            renderCatalog();
        }
    });

    function subjectFor(id) {
        return catalog?.subjects.find(subject => subject.id === id) || { english: id, arabic: '' };
    }

    function updateCompletionButton() {
        if (!completeToggleBtn || !activeRule) return;
        const completed = progressStore.isRuleCompleted(activeRule.id);
        completeToggleBtn.classList.toggle('is-completed', completed);
        completeToggleBtn.setAttribute('aria-pressed', String(completed));
        completeToggleBtn.textContent = completed ? '✓ Lesson completed' : 'Mark lesson complete';
    }

    function renderCatalog() {
        if (!catalog) return;
        const subjectFilter = subjectSelect.value;
        const query = normalizeSearchQuery(searchInput.value);
        const matches = catalog.lessons.filter(lesson => {
            const subjectMatches = subjectFilter === 'all' || lesson.subject === subjectFilter;
            const subject = subjectFor(lesson.subject);
            const text = `${lesson.title} ${lesson.arabicTitle} ${lesson.summary} ${subject.english}`.toLocaleLowerCase();
            return subjectMatches && (!query || text.includes(query));
        });

        const list = byId('rules-list');
        const fragment = document.createDocumentFragment();
        byId('rules-count').textContent = `${matches.length} lesson${matches.length === 1 ? '' : 's'}`;
        byId('rules-empty').hidden = matches.length > 0;

        matches.forEach(lesson => {
            const subject = subjectFor(lesson.subject);
            const completed = progressStore.isRuleCompleted(lesson.id);
            const quizStats = progressStore.getRuleQuizStats(lesson.id);

            const statusParts = [];
            if (completed) statusParts.push('Completed');
            if (quizStats) statusParts.push(`Quiz best: ${quizStats.bestScore}/${quizStats.total}`);

            const card = el('button', {
                className: `rule-catalog-card${completed ? ' is-completed' : ''}`,
                attrs: { type: 'button' }
            },
                el('span', {
                    className: 'rule-card-subject',
                    text: `${subject.english} · ${subject.arabic}${statusParts.length ? ` · ${statusParts.join(' · ')}` : ''}`
                }),
                el('strong', {
                    className: 'font-arabic',
                    text: lesson.arabicTitle,
                    attrs: { lang: 'ar', dir: 'rtl' }
                }),
                el('strong', { text: lesson.title }),
                el('span', { text: lesson.summary }),
                el('span', {
                    className: 'rule-card-activities',
                    text: `${lesson.counts.examples} examples · ${lesson.counts.flashcards} flashcards · ${lesson.counts.quiz} quiz questions`
                })
            );
            card.addEventListener('click', () => openRule(lesson.id));
            fragment.append(card);
        });

        list.replaceChildren(fragment);
    }

    function switchLessonTab(tab) {
        ['lesson', 'flashcards', 'quiz'].forEach(name => {
            const selected = name === tab;
            byId(`lesson-panel-${name}`).hidden = !selected;
            const button = document.querySelector(`[data-lesson-tab="${name}"]`);
            if (button) {
                button.classList.toggle('is-selected', selected);
                button.setAttribute('aria-selected', String(selected));
            }
        });
    }

    function renderAgreementTable(tableData) {
        const container = byId('rule-agreement-table');
        if (!tableData) {
            container.replaceChildren();
            return;
        }
        const headRow = el('tr', {},
            ...(tableData.headers || []).map(label => el('th', { text: label, attrs: { scope: 'col' } }))
        );
        const rows = (tableData.rows || []).map(row => el('tr', {},
            ...row.map((value, index) => {
                const isLast = index === row.length - 1;
                return el('td', {
                    className: isLast ? 'font-arabic' : '',
                    text: value,
                    attrs: { lang: isLast ? 'ar' : undefined, dir: 'auto' }
                });
            })
        ));
        container.replaceChildren(
            el('table', { className: 'lesson-table' },
                el('thead', {}, headRow),
                el('tbody', {}, ...rows)
            )
        );
    }

    function renderRuleExamples(examples = []) {
        const container = byId('rule-examples');
        const fragment = document.createDocumentFragment();
        examples.forEach(example => {
            const breakdownRows = (example.breakdown || []).map(part => el('div', {},
                el('dt', { className: 'font-arabic', text: part.word, attrs: { lang: 'ar', dir: 'rtl' } }),
                el('dd', { text: `${part.role} · ${part.meaning}` })
            ));
            fragment.append(
                el('article', { className: 'lesson-example' },
                    el('p', {
                        className: 'lesson-example-arabic font-arabic',
                        text: example.arabic,
                        attrs: { lang: 'ar', dir: 'rtl' }
                    }),
                    el('p', { className: 'lesson-example-translation', text: example.english }),
                    el('dl', { className: 'lesson-breakdown' }, ...breakdownRows)
                )
            );
        });
        container.replaceChildren(fragment);
    }

    function renderRuleMistakes(mistakes = []) {
        const container = byId('rule-mistakes');
        const fragment = document.createDocumentFragment();
        mistakes.forEach(mistake => {
            fragment.append(
                el('article', { className: 'mistake-card' },
                    el('p', {
                        className: 'mistake-incorrect font-arabic',
                        text: mistake.incorrect,
                        attrs: { lang: 'ar', dir: 'rtl' }
                    }),
                    el('p', {
                        className: 'mistake-correct font-arabic',
                        text: mistake.correct,
                        attrs: { lang: 'ar', dir: 'rtl' }
                    }),
                    el('p', { text: mistake.explanation })
                )
            );
        });
        container.replaceChildren(fragment);
    }

    async function openRule(id, updateUrl = true) {
        await ensureCatalogLoaded();
        const lesson = await contentRegistry.loadRuleLesson(id);
        if (!lesson) {
            closeRule(false);
            return;
        }
        activeRule = lesson;
        byId('rules-catalog').hidden = true;
        byId('rule-detail').hidden = false;

        const subject = subjectFor(lesson.subject);
        byId('rule-title').textContent = lesson.title;
        byId('rule-subject-label').textContent = `${subject.english} · ${subject.arabic}`;
        byId('rule-summary').textContent = lesson.summary;
        byId('rule-explanation').textContent = lesson.explanation;
        renderAgreementTable(lesson.agreementTable);
        renderRuleExamples(lesson.examples);
        renderRuleMistakes(lesson.commonMistakes);
        updateCompletionButton();
        flashcardSession.setCards(lesson.flashcards || []);
        quizEngine.render(lesson.quiz || [], lesson.title);
        switchLessonTab('lesson');
        progressStore.setLastVisited('rules', id);

        if (updateUrl && onRouteChange) {
            onRouteChange(`#rules/${encodeURIComponent(id)}`, true);
        }
    }

    function closeRule(updateUrl = true) {
        activeRule = null;
        byId('rule-detail').hidden = true;
        byId('rules-catalog').hidden = false;
        renderCatalog();
        if (updateUrl && onRouteChange) {
            onRouteChange('#rules', false);
        }
    }

    function bindControls() {
        if (initialized) return;
        initialized = true;
        subjectSelect.addEventListener('change', renderCatalog);
        searchInput.addEventListener('input', renderCatalog);
        byId('rules-back').addEventListener('click', () => closeRule(true));
        document.querySelectorAll('[data-lesson-tab]').forEach(button => {
            button.addEventListener('click', () => switchLessonTab(button.dataset.lessonTab));
        });
        if (completeToggleBtn) {
            completeToggleBtn.addEventListener('click', () => {
                if (!activeRule) return;
                const next = !progressStore.isRuleCompleted(activeRule.id);
                progressStore.setRuleCompleted(activeRule.id, next, activeRule.title);
                updateCompletionButton();
                renderCatalog();
            });
        }
    }

    async function ensureCatalogLoaded() {
        bindControls();
        if (catalog) return catalog;
        if (!catalogPromise) {
            catalogPromise = contentRegistry.loadRulesCatalog().then(loaded => {
                catalog = loaded;
                loaded.subjects.forEach(subject => {
                    subjectSelect.append(el('option', {
                        text: `${subject.english} · ${subject.arabic}`,
                        attrs: { value: subject.id }
                    }));
                });
                renderCatalog();
                return loaded;
            }).catch(err => {
                catalogPromise = null;
                throw err;
            });
        }
        return catalogPromise;
    }

    progressStore.subscribe(() => {
        if (catalog) renderCatalog();
        if (activeRule) {
            updateCompletionButton();
            flashcardSession.rebuildDeck();
        }
    });

    return {
        async onEnter(lessonId) {
            await ensureCatalogLoaded();
            if (lessonId) {
                await openRule(lessonId, false);
            } else {
                closeRule(false);
            }
        }
    };
}
