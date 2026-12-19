import { byId, el, setMixedScriptText } from '../utils/dom.js';
import { normalizeSearchQuery } from '../utils/text.js';
import { createFlashcardSession } from '../components/flashcardSession.js';
import { createQuizEngine } from '../components/quizEngine.js';
import { renderGroupedList } from '../components/listRenderer.js';
import { transitionDOM } from '../utils/viewTransitions.js';

export function initRulesSection({ contentRegistry, progressStore, analytics, isSectionActive, onRouteChange }) {
    let catalog = null;
    let activeRule = null;
    let catalogPromise = null;
    let initialized = false;
    let catalogView = 'lessons';
    let lessonsWithCards = null;
    let masterListLoad = null;
    let masterListRenderVersion = 0;

    const subjectSelect = byId('rules-subject-filter');
    const searchInput = byId('rules-search');
    const completeToggleBtn = byId('rule-complete-toggle');
    const cardCategoryControl = byId('rule-card-category-control');
    const cardCategorySelect = byId('rule-card-category-filter');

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
        getResumeCardId: () => activeRule ? progressStore.getRuleCardPosition(activeRule.id) : null,
        onCurrentCardChange: cardId => {
            if (activeRule) progressStore.setRuleCardPosition(activeRule.id, cardId);
        },
        onMarkCard: (card, known) => {
            if (!activeRule) return;
            const eventParams = {
                module: activeRule.subject || 'nahw',
                deck_id: activeRule.id,
                topic: activeRule.curriculumPartId || activeRule.id,
                ...(activeRule.curriculumPartId ? { curriculum_part: activeRule.curriculumPartId } : {}),
                category: card.category || card.tag || 'rule',
                review_status: known ? 'known' : 'review'
            };
            analytics?.track('flashcard_reviewed', eventParams);
            analytics?.track('grammar_rule_reviewed', eventParams);
            const routeId = `${activeRule.id}${activeRule.curriculumPartId ? `~${activeRule.curriculumPartId}` : ''}`;
            progressStore.markRuleCard(activeRule.id, card.id, known ? 'known' : 'review', card.question, routeId);
        },
        onDeckCompleted: ({ cardCount }) => {
            if (!activeRule) return;
            analytics?.track('flashcard_deck_completed', {
                module: activeRule.subject || 'nahw',
                deck_id: activeRule.id,
                topic: activeRule.curriculumPartId || activeRule.id,
                ...(activeRule.curriculumPartId ? { curriculum_part: activeRule.curriculumPartId } : {}),
                card_count: cardCount
            });
        },
        onResetCards: cards => {
            if (!activeRule) return;
            progressStore.resetRuleCards(activeRule.id, cards.map(card => card.id));
        },
        isSessionActive: () => isSectionActive() && Boolean(activeRule) && !byId('lesson-panel-flashcards').hidden,
        onRenderCard: ({ card, isComplete, isEmpty, isFlipped }) => {
            byId('rule-card-inner').classList.toggle('flipped', isFlipped);

            if (isEmpty || isComplete || !card) {
                byId('rule-card-tag').textContent = isComplete ? 'Lesson complete' : 'Rule practice';
                byId('rule-card-back-tag').textContent = isComplete ? 'Complete' : 'Answer';
                setMixedScriptText(byId('rule-card-question'), isComplete
                    ? 'All flashcards mastered in this lesson!'
                    : 'No flashcards available in this lesson.');
                byId('rule-card-arabic').textContent = isComplete ? 'مُمْتَاز' : '';
                byId('rule-card-arabic').hidden = !isComplete;
                byId('rule-card-answer-text').textContent = '';
                byId('rule-card-answer-text').hidden = true;
                setMixedScriptText(byId('rule-card-context'), isComplete ? 'Reset lesson flashcards to review them again.' : '');
                return;
            }

            byId('rule-card-tag').textContent = card.tag || 'Rule practice';
            byId('rule-card-back-tag').textContent = 'Answer';
            setMixedScriptText(byId('rule-card-question'), card.question);
            setMixedScriptText(byId('rule-card-answer-text'), card.answer || '');
            byId('rule-card-arabic').textContent = card.arabic || '';
            byId('rule-card-arabic').hidden = !card.arabic;
            setMixedScriptText(byId('rule-card-context'), [card.translit, card.context, card.sourceReference || card.sourceScopeReference || (card.page ? `p. ${card.page}` : '')].filter(Boolean).join(' · '));
        }
    });

    const quizEngine = createQuizEngine({
        formEl: byId('rule-quiz-form'),
        resultEl: byId('rule-quiz-result'),
        getPriorStats: () => activeRule ? progressStore.getRuleQuizStats(activeRule.quizProgressId || activeRule.id) : null,
        onStart: ({ total }) => {
            if (!activeRule) return;
            analytics?.track('quiz_started', {
                module: activeRule.subject || 'nahw',
                topic: activeRule.curriculumPartId || activeRule.id,
                deck_id: activeRule.id,
                ...(activeRule.curriculumPartId ? { curriculum_part: activeRule.curriculumPartId } : {}),
                question_count: total
            });
        },
        onAttempt: ({ score, total }) => {
            if (!activeRule) return;
            const eventParams = {
                module: activeRule.subject || 'nahw',
                topic: activeRule.curriculumPartId || activeRule.id,
                deck_id: activeRule.id,
                ...(activeRule.curriculumPartId ? { curriculum_part: activeRule.curriculumPartId } : {}),
                question_count: total
            };
            analytics?.track('quiz_completed', eventParams);
            const tarkibQuestionCount = (activeRule.quiz || []).filter(question =>
                /tark[iī]b|تركيب/i.test(question.prompt || '')
            ).length;
            if (tarkibQuestionCount) {
                analytics?.track('tarkib_practiced', {
                    module: activeRule.subject || 'nahw',
                    topic: activeRule.id,
                    deck_id: activeRule.id,
                    question_count: tarkibQuestionCount
                });
            }
            progressStore.recordRuleQuizAttempt(activeRule.quizProgressId || activeRule.id, score, total, activeRule.title);
            renderCatalog();
        }
    });

    function subjectFor(id) {
        return catalog?.subjects.find(subject => subject.id === id) || { english: id, arabic: '' };
    }

    function updateCompletionButton() {
        if (!completeToggleBtn || !activeRule) return;
        const completed = progressStore.isRuleCompleted(activeRule.completionProgressId || activeRule.id);
        completeToggleBtn.classList.toggle('is-completed', completed);
        completeToggleBtn.setAttribute('aria-pressed', String(completed));
        completeToggleBtn.textContent = completed ? '✓ Section completed' : 'Mark section complete';
    }

    function loadRuleFlashcards(lesson) {
        const cards = lesson.flashcards || [];
        const categories = [...new Set(cards.map(card => card.category).filter(Boolean))];
        cardCategorySelect.replaceChildren(el('option', {
            text: 'All study groups',
            attrs: { value: 'all' }
        }));
        categories.forEach(category => cardCategorySelect.append(el('option', {
            text: category,
            attrs: { value: category }
        })));
        cardCategoryControl.hidden = categories.length < 2;
        flashcardSession.setCards(cards);
    }

    function filterRuleFlashcards() {
        if (!activeRule) return;
        const category = cardCategorySelect.value;
        const cards = activeRule.flashcards || [];
        flashcardSession.setCards(category === 'all'
            ? cards
            : cards.filter(card => card.category === category));
    }

    function renderCatalog() {
        if (!catalog) return;
        const subjectFilter = subjectSelect.value;
        const query = normalizeSearchQuery(searchInput.value);
        const matches = catalog.lessons.filter(lesson => {
            const subjectMatches = subjectFilter === 'all' || lesson.subject === subjectFilter;
            const subject = subjectFor(lesson.subject);
            const text = `${lesson.title} ${lesson.arabicTitle} ${lesson.summary} ${subject.english} ${(lesson.tags || []).join(' ')}`.toLocaleLowerCase();
            const cardTextMatches = catalogView === 'master-list' && lessonsWithCards?.some(loaded => loaded.id === lesson.id
                && loaded.flashcards?.some(card => `${card.question} ${card.answer || ''} ${card.arabic || ''} ${card.context || ''} ${card.tag || ''} ${card.category || ''}`.toLocaleLowerCase().includes(query)));
            return subjectMatches && (!query || text.includes(query) || (catalogView === 'master-list' && (!lessonsWithCards || cardTextMatches)));
        });

        const list = byId('rules-list');
        byId('rules-count').textContent = `${matches.length} lesson${matches.length === 1 ? '' : 's'}`;
        byId('rules-empty').hidden = catalogView === 'master-list' || matches.length > 0;
        list.hidden = catalogView !== 'lessons';
        byId('rules-master-list').hidden = catalogView !== 'master-list';
        if (catalogView === 'master-list') renderRulesMasterList(matches, query);

        const lessonsForCategory = node => {
            const ids = new Set(node.lessonIds || []);
            const lessons = matches.filter(lesson => lesson.categoryId === node.id || ids.has(lesson.id));
            (node.children || []).forEach(child => lessonsForCategory(child).forEach(lesson => lessons.push(lesson)));
            return [...new Map(lessons.map(lesson => [lesson.id, lesson])).values()];
        };

        function renderLessonCard(lesson) {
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
                    text: [
                        lesson.catalogLabel,
                        lesson.counts.examples && `${lesson.counts.examples} examples`,
                        lesson.counts.flashcards && `${lesson.counts.flashcards} flashcards`,
                        lesson.counts.quiz && `${lesson.counts.quiz} quiz questions`
                    ].filter(Boolean).join(' · ')
                })
            );
            card.addEventListener('click', () => openRule(lesson.id));
            return card;
        }

        function renderCategory(node) {
            const nodeLessons = lessonsForCategory(node);
            if (query && nodeLessons.length === 0) return null;

            if (node.curriculumLessonId) {
                const lesson = nodeLessons.find(item => item.id === node.curriculumLessonId);
                return lesson ? renderCurriculumCategory(node, lesson) : null;
            }

            const summary = el('summary', { className: 'rule-category-summary' },
                el('span', { className: 'rule-category-title', text: node.title }),
                el('span', { className: 'font-arabic rule-category-arabic', text: node.arabicTitle, attrs: { lang: 'ar', dir: 'rtl' } }),
                el('span', {
                    className: `rule-category-count${nodeLessons.length ? '' : ' is-unavailable'}`,
                    text: nodeLessons.length ? `${nodeLessons.length} lesson${nodeLessons.length === 1 ? '' : 's'}` : 'Not available yet'
                })
            );
            const details = el('details', {
                className: node.children?.length ? 'rule-category-group' : 'rule-topic-category',
            }, summary);
            if (node.description) details.append(el('p', { className: 'rule-category-description', text: node.description }));

            if (node.children?.length) {
                const children = node.children.map(renderCategory).filter(Boolean);
                details.append(...children);
            } else if (nodeLessons.length) {
                details.append(el('div', { className: 'rules-grid' }, ...nodeLessons.map(renderLessonCard)));
            } else {
                details.append(el('p', { className: 'rule-category-empty', text: 'There are no lessons available in this section yet.' }));
            }
            return details;
        }

        const taxonomy = catalog.taxonomy || [];
        const roots = taxonomy.filter(node => subjectFilter === 'all' || node.subject === subjectFilter);
        const renderedRoots = roots.map(renderCategory).filter(Boolean);
        if (taxonomy.length) {
            list.replaceChildren(...renderedRoots);
        } else {
            list.replaceChildren(...matches.map(renderLessonCard));
        }

    }

    function renderCurriculumCategory(node, lesson) {
        const totalCardCount = (node.curriculumNodes || []).reduce((total, part) => total + (part.cardCount || 0), 0);
        const summary = el('summary', { className: 'rule-category-summary curriculum-summary' },
            el('span', { className: 'rule-category-title', text: node.title }),
            el('span', { className: 'font-arabic rule-category-arabic', text: node.arabicTitle, attrs: { lang: 'ar', dir: 'rtl' } }),
            el('span', { className: 'curriculum-progress', text: `${totalCardCount} flashcards` })
        );
        const details = el('details', { className: 'rule-category-group curriculum-root' }, summary);
        if (node.description) details.append(el('p', { className: 'rule-category-description', text: node.description }));

        const actions = el('div', { className: 'curriculum-actions' },
            el('button', {
                className: 'curriculum-study-button',
                text: `Study all ${node.title}`,
                attrs: { type: 'button' }
            })
        );
        actions.querySelector('button').addEventListener('click', () => openRule(lesson.id, true));
        details.append(actions);

        const renderPart = part => {
            const partSummary = el('summary', { className: 'curriculum-part-summary' },
                el('span', { className: 'curriculum-part-title', text: part.title }),
                el('span', { className: 'font-arabic curriculum-part-arabic', text: part.arabicTitle, attrs: { lang: 'ar', dir: 'rtl' } }),
                el('span', { className: 'curriculum-progress', text: `${part.cardCount} cards · ${part.quizCount} questions` })
            );
            const partDetails = el('details', {
                className: `curriculum-part${part.children?.length ? ' curriculum-part-group' : ''}`,
                dataset: { curriculumPartId: part.id }
            }, partSummary);
            partDetails.append(el('p', { className: 'curriculum-part-description', text: part.summary || '' }));
            const button = el('button', {
                className: 'curriculum-study-button',
                text: `Study ${part.children?.length ? 'all ' : ''}${part.title}`,
                attrs: { type: 'button' }
            });
            button.addEventListener('click', () => openRule(lesson.id, true, part.id));
            partDetails.append(el('div', { className: 'curriculum-actions' }, button));
            if (part.children?.length) partDetails.append(...part.children.map(renderPart));
            partDetails.addEventListener('toggle', () => {
                if (partDetails.open) updateCurriculumProgress(partDetails.querySelector('.curriculum-progress'), lesson.id, part.id);
            });
            return partDetails;
        };
        const nodes = (node.curriculumNodes || []).map(renderPart);
        details.append(...nodes);
        details.addEventListener('toggle', () => {
            if (details.open) updateCurriculumProgress(summary.querySelector('.curriculum-progress'), lesson.id);
        });
        return details;
    }

    function updateCurriculumProgress(target, lessonId, curriculumPartId = null) {
        if (!target) return;
        contentRegistry.loadRuleLesson(lessonId).then(lesson => {
            if (!lesson) return;
            const scopeIds = curriculumPartId ? getCurriculumScopeIds(lesson, curriculumPartId) : null;
            const cards = (lesson.flashcards || []).filter(card => !scopeIds || scopeIds.includes(card.curriculumPartId));
            const mastered = new Set(progressStore.getRuleDeckState(lessonId).masteredIds);
            const count = cards.filter(card => mastered.has(card.id)).length;
            target.textContent = `${count}/${cards.length} mastered · ${cards.length} cards`;
        }).catch(() => {});
    }

    function getCurriculumScopeIds(lesson, curriculumPartId) {
        const root = (lesson.curriculumParts || []).find(part => part.id === curriculumPartId);
        if (!root) return [];
        const result = [];
        const seen = new Set();
        const visit = part => {
            if (!part || seen.has(part.id)) return;
            seen.add(part.id);
            // Parent studies include any material attached directly to the
            // parent as well as material belonging to its descendants.
            result.push(part.id);
            const childIds = Array.isArray(part.childPartIds) ? part.childPartIds : [];
            childIds.forEach(childId => {
                const child = (lesson.curriculumParts || []).find(item => item.id === childId);
                if (child) visit(child);
            });
        };
        visit(root);
        return result;
    }

    async function renderRulesMasterList(matchingLessons, query) {
        const container = byId('rules-master-list');
        const version = ++masterListRenderVersion;
        if (!lessonsWithCards) {
            if (!masterListLoad) {
                container.replaceChildren(el('p', { className: 'empty-state', text: 'Loading all Rules flashcards…' }));
                masterListLoad = Promise.all(catalog.lessons.map(async meta => {
                    const lesson = await contentRegistry.loadRuleLesson(meta.id);
                    return lesson ? { ...lesson, subject: meta.subject } : null;
                })).then(lessons => { lessonsWithCards = lessons.filter(Boolean); });
            }
            try {
                await masterListLoad;
            } catch (error) {
                masterListLoad = null;
                container.replaceChildren(el('p', { className: 'empty-state', text: 'Could not load the Rules flashcards. Please try again.' }));
                return;
            }
        }
        if (version !== masterListRenderVersion || catalogView !== 'master-list') return;

        const matchingIds = new Set(matchingLessons.map(lesson => lesson.id));
        const lessons = lessonsWithCards.filter(lesson => matchingIds.has(lesson.id));
        const groups = lessons.map(lesson => {
            const cards = (lesson.flashcards || []).filter(card => {
                if (!query) return true;
                const searchable = `${lesson.title} ${lesson.arabicTitle} ${lesson.summary} ${card.question} ${card.answer || ''} ${card.arabic || ''} ${card.context || ''} ${card.tag || ''} ${card.category || ''}`.toLocaleLowerCase();
                return searchable.includes(query);
            });
            return { title: lesson.title, arabicTitle: lesson.arabicTitle, items: cards.map(card => ({ ...card, lessonTitle: lesson.title })) };
        }).filter(group => group.items.length);
        const total = groups.reduce((sum, group) => sum + group.items.length, 0);
        byId('rules-count').textContent = `${total} flashcard${total === 1 ? '' : 's'}`;
        byId('rules-empty').hidden = true;
        renderGroupedList(container, groups, {
            emptyMessage: 'No Rules flashcards match those filters.',
            itemNoun: 'flashcards',
            renderRow: card => el('article', { className: 'rules-master-card' },
                el('div', { className: 'rules-master-card-heading' },
                    el('span', { className: 'rules-master-card-tag', text: card.category || card.tag || 'Rule practice' }),
                    card.sourceReference || card.sourceScopeReference || card.page
                        ? el('span', { className: 'rules-master-card-page', text: card.sourceReference || card.sourceScopeReference || `p. ${card.page}` })
                        : null
                ),
                el('h4', { text: card.question || 'Flashcard' }),
                card.arabic ? el('p', { className: 'font-arabic rules-master-arabic', text: card.arabic, attrs: { lang: 'ar', dir: 'rtl' } }) : null,
                el('p', { className: 'rules-master-answer', text: card.answer || '' }),
                card.context ? el('p', { className: 'rules-master-context', text: card.context }) : null
            )
        });
    }

    function setCatalogView(view) {
        catalogView = view;
        const lessonsView = view === 'lessons';
        byId('rules-view-lessons').classList.toggle('is-selected', lessonsView);
        byId('rules-view-master-list').classList.toggle('is-selected', !lessonsView);
        byId('rules-view-lessons').setAttribute('aria-pressed', String(lessonsView));
        byId('rules-view-master-list').setAttribute('aria-pressed', String(!lessonsView));
        renderCatalog();
    }

    function switchLessonTab(tab) {
        const availableTabs = ['lesson', 'flashcards', 'quiz'].filter(name => name === 'lesson'
            || (name === 'flashcards' && Boolean(activeRule?.flashcards?.length))
            || (name === 'quiz' && Boolean(activeRule?.quiz?.length)));
        const selectedTab = availableTabs.includes(tab) ? tab : 'lesson';
        const updateTab = () => {
            ['lesson', 'flashcards', 'quiz'].forEach(name => {
                const hasContent = availableTabs.includes(name);
                const selected = name === selectedTab && hasContent;
                byId(`lesson-panel-${name}`).hidden = !hasContent || !selected;
                const button = document.querySelector(`[data-lesson-tab="${name}"]`);
                if (button) {
                    button.hidden = !hasContent;
                    button.classList.toggle('is-selected', selected);
                    button.setAttribute('aria-selected', String(selected));
                }
            });
        };
        transitionDOM(updateTab, { enabled: isSectionActive() });
        if (activeRule) {
            const routeId = `${activeRule.id}${activeRule.curriculumPartId ? `~${activeRule.curriculumPartId}` : ''}`;
            progressStore.setRuleTab(routeId, selectedTab);
        }
    }

    function renderAgreementTable(tableData, additionalTables = []) {
        const container = byId('rule-agreement-table');
        const tables = [tableData, ...additionalTables].filter(Boolean);
        container.closest('.lesson-section').hidden = tables.length === 0;
        if (!tables.length) {
            container.replaceChildren();
            return;
        }
        const renderedTables = tables.map(data => {
            const table = el('table', {
                className: `lesson-table ${data.className || ''}`.trim(),
                attrs: { dir: data.direction || 'ltr' }
            });
            if (data.caption) table.append(el('caption', { className: 'lesson-table-caption', text: data.caption }));
            const headRow = el('tr', {}, ...(data.headers || []).map(label => {
                const cell = el('th', { attrs: { scope: 'col' } });
                appendTableValue(cell, label);
                return cell;
            }));
            const rows = (data.rows || []).map(row => el('tr', {},
                ...row.map((value, index) => {
                    const isLegacyArabicCell = typeof value === 'string' && index === row.length - 1;
                    const cell = el('td', {
                        className: isLegacyArabicCell ? 'font-arabic' : '',
                        attrs: { lang: isLegacyArabicCell ? 'ar' : undefined, dir: isLegacyArabicCell ? 'rtl' : 'auto' }
                    });
                    appendTableValue(cell, value);
                    return cell;
                })
            ));
            table.append(el('thead', {}, headRow), el('tbody', {}, ...rows));
            return table;
        });
        container.replaceChildren(...renderedTables);
    }

    function appendTableValue(cell, value) {
        if (typeof value === 'string') {
            cell.textContent = value;
            if (/[\u0600-\u06ff]/i.test(value)) {
                cell.classList.add('font-arabic');
                cell.lang = 'ar';
                cell.dir = 'auto';
            }
            return;
        }
        if (!value || typeof value !== 'object') return;
        if (value.code) cell.append(el('strong', { className: 'slot-matrix-code', text: value.code }));
        if (value.arabic) {
            cell.append(el('span', {
                className: 'font-arabic slot-matrix-arabic',
                text: value.arabic,
                attrs: { lang: 'ar', dir: 'rtl' }
            }));
        }
        if (value.english) {
            cell.append(el('span', {
                className: value.code ? 'slot-matrix-detail' : 'slot-matrix-english',
                text: value.english
            }));
        }
        if (value.detail) cell.append(el('span', { className: 'slot-matrix-detail', text: value.detail }));
        if (value.text) cell.append(el('span', { className: 'slot-matrix-text', text: value.text }));
    }

    function renderRuleExamples(examples = []) {
        const container = byId('rule-examples');
        container.closest('.lesson-section').hidden = examples.length === 0;
        const fragment = document.createDocumentFragment();
        examples.forEach(example => {
            const breakdownRows = (example.breakdown || []).map(part => el('div', {},
                el('dt', { className: 'font-arabic', text: part.word, attrs: { lang: 'ar', dir: 'rtl' } }),
                el('dd', { text: `${part.role} · ${part.meaning}` })
            ));
            const translation = el('p', { className: 'lesson-example-translation' });
            const translationText = String(example.english || '');
            const emphasizedText = String(example.englishEmphasis || '');
            const emphasisIndex = emphasizedText ? translationText.indexOf(emphasizedText) : -1;
            if (emphasisIndex >= 0) {
                translation.append(
                    document.createTextNode(translationText.slice(0, emphasisIndex)),
                    el('u', { className: 'lesson-example-emphasis', text: emphasizedText }),
                    document.createTextNode(translationText.slice(emphasisIndex + emphasizedText.length))
                );
            } else {
                translation.textContent = translationText;
            }
            const article = el('article', { className: 'lesson-example' },
                el('p', {
                    className: 'lesson-example-arabic font-arabic',
                    text: example.arabic,
                    attrs: { lang: 'ar', dir: 'rtl' }
                }),
                translation
            );
            if (example.sourceReference || example.sourceScopeReference) article.append(el('p', { className: 'lesson-example-source', text: example.sourceReference || example.sourceScopeReference }));
            else if (example.page) article.append(el('p', { className: 'lesson-example-source', text: `Textbook p. ${example.page}` }));
            article.append(el('dl', { className: 'lesson-breakdown' }, ...breakdownRows));
            fragment.append(article);
        });
        container.replaceChildren(fragment);
    }

    function renderRuleMistakes(mistakes = []) {
        const container = byId('rule-mistakes');
        container.closest('.lesson-section').hidden = mistakes.length === 0;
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

    async function openRule(id, updateUrl = true, curriculumPartId = null) {
        await ensureCatalogLoaded();
        const lesson = await contentRegistry.loadRuleLesson(id);
        if (!lesson) {
            closeRule(false);
            return;
        }
        const part = curriculumPartId
            ? (lesson.curriculumParts || []).find(item => item.id === curriculumPartId)
            : null;
        if (curriculumPartId && !part) {
            closeRule(false);
            return;
        }
        const scopedPartIds = part ? getCurriculumScopeIds(lesson, curriculumPartId) : null;
        activeRule = part ? {
            ...lesson,
            title: part.title,
            summary: part.summary,
            explanation: part.explanation || part.summary,
            curriculumPartId,
            completionProgressId: `${lesson.id}::${curriculumPartId}`,
            quizProgressId: `${lesson.id}::${curriculumPartId}`,
            agreementTable: scopedPartIds.includes(lesson.agreementTable?.curriculumPartId) ? lesson.agreementTable : null,
            referenceTables: (lesson.referenceTables || []).filter(table => scopedPartIds.includes(table.curriculumPartId)),
            examples: (lesson.examples || []).filter(example => scopedPartIds.includes(example.curriculumPartId)),
            commonMistakes: (lesson.commonMistakes || []).filter(mistake => scopedPartIds.includes(mistake.curriculumPartId)),
            flashcards: (lesson.flashcards || []).filter(card => scopedPartIds.includes(card.curriculumPartId)),
            quiz: (lesson.quiz || []).filter(question => scopedPartIds.includes(question.curriculumPartId))
        } : lesson;
        if (lesson.subject === 'nahw') {
            analytics?.track('nahw_topic_opened', {
                module: 'nahw', topic: curriculumPartId || lesson.id, deck_id: lesson.id,
                ...(curriculumPartId ? { curriculum_part: curriculumPartId } : {})
            });
        }
        byId('rules-catalog').hidden = true;
        byId('rule-detail').hidden = false;

        const subject = subjectFor(lesson.subject);
        byId('rule-title').textContent = activeRule.title;
        byId('rule-subject-label').textContent = `${subject.english} · ${subject.arabic}`;
        byId('rule-summary').textContent = activeRule.summary;
        byId('rule-explanation').textContent = activeRule.explanation;
        const tables = [activeRule.agreementTable, ...(activeRule.referenceTables || [])].filter(Boolean);
        renderAgreementTable(tables[0], tables.slice(1));
        renderRuleExamples(activeRule.examples);
        renderRuleMistakes(activeRule.commonMistakes);
        updateCompletionButton();
        loadRuleFlashcards(activeRule);
        quizEngine.render(activeRule.quiz || [], activeRule.title);
        const routeId = `${id}${curriculumPartId ? `~${curriculumPartId}` : ''}`;
        progressStore.setLastVisited('rules', routeId);
        switchLessonTab(progressStore.getRuleTab(routeId));

        if (updateUrl && onRouteChange) {
            const routeId = curriculumPartId ? `${id}~${curriculumPartId}` : id;
            onRouteChange(`#rules/${encodeURIComponent(routeId)}`, true);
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
        byId('rules-view-lessons').addEventListener('click', () => setCatalogView('lessons'));
        byId('rules-view-master-list').addEventListener('click', () => setCatalogView('master-list'));
        byId('rules-back').addEventListener('click', () => closeRule(true));
        cardCategorySelect.addEventListener('change', filterRuleFlashcards);
        document.querySelectorAll('[data-lesson-tab]').forEach(button => {
            button.addEventListener('click', () => switchLessonTab(button.dataset.lessonTab));
        });
        if (completeToggleBtn) {
            completeToggleBtn.addEventListener('click', () => {
                if (!activeRule) return;
                const completionId = activeRule.completionProgressId || activeRule.id;
                const next = !progressStore.isRuleCompleted(completionId);
                progressStore.setRuleCompleted(completionId, next, activeRule.title);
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
                const [id, curriculumPartId] = lessonId.split('~', 2);
                await openRule(id, false, curriculumPartId || null);
            } else {
                closeRule(false);
            }
        }
    };
}
