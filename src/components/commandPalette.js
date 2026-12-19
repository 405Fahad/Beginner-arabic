import { el } from '../utils/dom.js';
import { stripArabicDiacritics } from '../utils/text.js';
import { getAllReadingItems } from '../../data/readingWorkbook.js';

const STATIC_DESTINATIONS = [
    { title: 'Grammar lessons', detail: 'Nahw rules, lesson examples, flashcards, and quizzes', view: 'rules', keywords: 'nahw syntax quiz exam examination test' },
    { title: 'Vocabulary dictionary', detail: 'Search the categorized word list and flashcards', view: 'vocabulary', subRoute: 'search:', keywords: 'dictionary lookup words meanings' },
    { title: 'Terminology', detail: 'Nahw and Sarf terms with Arabic definitions', view: 'terminology', keywords: 'grammar terms sarf morphology' },
    { title: 'Reading practice', detail: 'Continue in the FSTU Nahw Workbook', view: 'reading', keywords: 'book reading workbook exercise' },
    { title: 'Sarf tables', detail: 'Generate verb conjugation tables', view: 'sarf', keywords: 'morphology conjugation verbs' },
    { title: 'External resources', detail: 'Audio recordings, games, and practice links', view: 'resources', keywords: 'games audio links websites' },
    { title: 'Feedback & requests', detail: 'Suggest learning content or report an issue', view: 'feedback', keywords: 'help suggestion bug contact' },
    { title: 'Display and progress settings', detail: 'Change the theme or manage a progress backup', view: 'home', action: 'settings', keywords: 'settings dark mode light mode backup export import' }
];

function searchable(value) {
    return stripArabicDiacritics(String(value || ''))
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ـ/g, '')
        .toLocaleLowerCase();
}

function matchScore(entry, query) {
    const title = searchable(entry.title);
    const arabic = searchable(entry.arabic);
    const all = searchable(`${entry.title} ${entry.arabic || ''} ${entry.detail || ''} ${entry.category || ''} ${entry.transliteration || ''} ${entry.keywords || ''}`);
    if (!all.includes(query)) return -1;
    if (title === query) return 110;
    if (arabic === query) return entry.searchType === 'curriculum-lesson' ? 105 : 95;
    if (title.startsWith(query)) return 80;
    if (arabic.startsWith(query)) return 75;
    if (title.includes(query)) return 65;
    return 25;
}

export function initCommandPalette({ contentRegistry, router }) {
    const dialog = document.getElementById('command-dialog');
    const input = document.getElementById('command-search-input');
    const resultsEl = document.getElementById('command-search-results');
    const statusEl = document.getElementById('command-search-status');
    const opener = document.getElementById('command-open');
    if (!dialog || !input || !resultsEl || !statusEl || !opener) return { open() {} };

    let previousFocus = null;
    let indexPromise = null;
    let resultItems = [];
    let activeIndex = -1;
    let searchVersion = 0;

    function close() {
        if (!dialog.open) return;
        dialog.close();
        previousFocus?.focus?.();
    }

    function makeRouteItem(entry, isStatic = false) {
        return {
            title: entry.title,
            arabic: entry.arabic || '',
            detail: entry.detail || entry.category || '',
            view: entry.view,
            subRoute: entry.subRoute || null,
            action: entry.action || '',
            icon: entry.icon || (entry.view === 'rules' ? 'fa-scroll'
                : entry.view === 'vocabulary' ? 'fa-clone'
                    : entry.view === 'terminology' ? 'fa-book-open'
                        : entry.view === 'reading' ? 'fa-book-open-reader'
                            : entry.view === 'sarf' ? 'fa-table-cells-large'
                                : entry.view === 'resources' ? 'fa-arrow-up-right-from-square'
                                    : 'fa-arrow-right'),
            score: isStatic ? 0 : undefined
        };
    }

    function render(items, query) {
        resultItems = items.slice(0, 12);
        activeIndex = resultItems.length ? 0 : -1;
        const fragment = document.createDocumentFragment();
        resultItems.forEach((item, position) => {
            const button = el('button', {
                className: `command-result${position === activeIndex ? ' is-active' : ''}`,
                attrs: { type: 'button', id: `command-result-${position}`, role: 'option', 'aria-selected': String(position === activeIndex), tabindex: '-1' }
            });
            const icon = el('span', { className: 'command-result-icon' }, el('i', {
                className: `fa-solid ${item.icon}`,
                attrs: { 'aria-hidden': 'true' }
            }));
            const copy = el('span', { className: 'command-result-copy' },
                el('strong', { text: item.title }),
                el('small', { text: [item.arabic, item.detail].filter(Boolean).join(' · ') })
            );
            button.append(icon, copy, el('i', {
                className: 'fa-solid fa-arrow-turn-down command-result-enter',
                attrs: { 'aria-hidden': 'true' }
            }));
            button.addEventListener('mouseenter', () => setActive(position));
            button.addEventListener('click', () => activate(item));
            fragment.append(button);
        });
        resultsEl.replaceChildren(fragment);
        statusEl.textContent = resultItems.length
            ? `${resultItems.length} result${resultItems.length === 1 ? '' : 's'}${query ? ` for “${query}”` : ''}`
            : (query ? `No results for “${query}”. Try another spelling or search in Arabic.` : 'Type to search lessons, terminology, and vocabulary.');
        input.setAttribute('aria-activedescendant', resultItems.length ? `command-result-${activeIndex}` : '');
    }

    function setActive(position) {
        if (!resultItems.length) return;
        activeIndex = (position + resultItems.length) % resultItems.length;
        resultsEl.querySelectorAll('.command-result').forEach((button, index) => {
            const active = index === activeIndex;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-selected', String(active));
        });
        input.setAttribute('aria-activedescendant', `command-result-${activeIndex}`);
        resultsEl.children[activeIndex]?.scrollIntoView?.({ block: 'nearest' });
    }

    function activate(item) {
        close();
        if (item.action === 'settings') {
            router.navigateTo('home').then(() => document.getElementById('theme-toggle')?.focus());
            return;
        }
        router.navigateTo(item.view || 'home', item.subRoute || null).then(() => {
            const view = item.view || 'home';
            const target = view === 'rules' && item.subRoute
                ? document.getElementById('rule-title')
                : view === 'reading' && (item.subRoute === 'resume' || item.subRoute?.startsWith('item:'))
                    ? document.getElementById('reading-current-title')
                    : document.querySelector(`#mode-${view} h1`);
            if (target) {
                target.tabIndex = -1;
                target.focus({ preventScroll: true });
            }
        });
    }

    function ensureIndex() {
        if (!indexPromise) {
            indexPromise = Promise.allSettled([
                contentRegistry.loadVocabulary(),
                contentRegistry.loadTerminology(),
                contentRegistry.loadRulesCatalog()
            ]).then(([vocabResult, termResult, rulesResult]) => {
                const entries = [];
                if (vocabResult.status === 'fulfilled') {
                    vocabResult.value.cards.forEach(card => entries.push({
                        title: card.english,
                        arabic: card.arabic,
                        transliteration: card.translit,
                        category: card.category,
                        detail: `Vocabulary · ${card.category}`,
                        view: 'vocabulary',
                        subRoute: `search:${card.english}`,
                        icon: 'fa-clone'
                    }));
                }
                if (termResult.status === 'fulfilled') {
                    termResult.value.cards.forEach(term => entries.push({
                        title: term.english,
                        arabic: term.arabic,
                        transliteration: term.translit,
                        category: term.category,
                        detail: `Terminology · ${term.category}`,
                        view: 'terminology',
                        subRoute: `search:${term.english}`,
                        icon: 'fa-book-open'
                    }));
                }
                if (rulesResult.status === 'fulfilled') {
                    rulesResult.value.lessons.forEach(lesson => entries.push({
                        title: lesson.title,
                        arabic: lesson.arabicTitle,
                        detail: `${lesson.summary || 'Grammar lesson'} · Quiz and flashcards`,
                        view: 'rules',
                        subRoute: lesson.id,
                        icon: 'fa-scroll'
                    }));
                    const lessonById = new Map(rulesResult.value.lessons.map(lesson => [lesson.id, lesson]));
                    const visitCurriculumNodes = (nodes, lessonId, parent = '') => {
                        (nodes || []).forEach(miniLesson => {
                            const context = [parent, miniLesson.title].filter(Boolean).join(' · ');
                            entries.push({
                                title: miniLesson.title,
                                arabic: miniLesson.arabicTitle,
                                detail: `${context} · ${miniLesson.summary || 'Lesson and practice'}`,
                                view: 'rules',
                                subRoute: `${lessonId}~${miniLesson.id}`,
                                icon: 'fa-scroll',
                                searchType: 'curriculum-lesson',
                                keywords: 'grammar rules lesson flashcards quiz'
                            });
                            visitCurriculumNodes(miniLesson.children, lessonId, context);
                        });
                    };
                    const visitTaxonomy = (nodes, parent = '') => {
                        (nodes || []).forEach(node => {
                            const context = [parent, node.title].filter(Boolean).join(' · ');
                            if (node.curriculumLessonId && Array.isArray(node.curriculumNodes)) {
                                visitCurriculumNodes(node.curriculumNodes, node.curriculumLessonId, context);
                            }
                            (node.lessonIds || []).forEach(id => {
                                const lesson = lessonById.get(id);
                                if (lesson && !node.curriculumLessonId) entries.push({
                                    title: lesson.title,
                                    arabic: lesson.arabicTitle,
                                    detail: `${context} · ${lesson.summary || 'Lesson and practice'}`,
                                    view: 'rules',
                                    subRoute: lesson.id,
                                    icon: 'fa-scroll'
                                });
                            });
                            visitTaxonomy(node.children, context);
                        });
                    };
                    visitTaxonomy(rulesResult.value.taxonomy);
                }
                getAllReadingItems().forEach(item => entries.push({
                    title: item.title,
                    detail: `Reading Practice · ${item.printedPage ? `page ${item.printedPage}` : item.printedPageRange ? `pages ${item.printedPageRange}` : 'Workbook'}`,
                    view: 'reading',
                    subRoute: `item:${item.id}`,
                    icon: 'fa-book-open-reader'
                }));
                return entries;
            }).catch(() => []);
        }
        return indexPromise;
    }

    async function search(value, version) {
        const query = searchable(value.trim());
        if (!query) {
            render(STATIC_DESTINATIONS.map(entry => makeRouteItem(entry, true)).slice(0, 5), '');
            return;
        }
        resultItems = [];
        activeIndex = -1;
        resultsEl.replaceChildren();
        input.removeAttribute('aria-activedescendant');
        statusEl.textContent = 'Searching lessons and study lists…';
        const index = await ensureIndex();
        if (version !== searchVersion) return;
        const staticMatches = STATIC_DESTINATIONS
            .map(entry => ({ ...makeRouteItem(entry, true), score: matchScore(entry, query) }))
            .filter(entry => entry.score >= 0);
        const contentMatches = index
            .map(entry => ({ ...entry, score: matchScore(entry, query) }))
            .filter(entry => entry.score >= 0);
        const unique = new Map();
        [...contentMatches, ...staticMatches].forEach(entry => {
            const key = `${entry.view}:${entry.subRoute || ''}:${searchable(entry.title)}`;
            if (!unique.has(key) || unique.get(key).score < entry.score) unique.set(key, entry);
        });
        const matches = [...unique.values()].sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
        render(matches, value.trim());
    }

    function open() {
        if (dialog.open) {
            input.focus();
            return;
        }
        previousFocus = document.activeElement;
        input.value = '';
        dialog.showModal();
        render(STATIC_DESTINATIONS.slice(0, 5).map(entry => makeRouteItem(entry, true)), '');
        window.requestAnimationFrame(() => input.focus());
    }

    opener.addEventListener('click', open);
    document.querySelectorAll('[data-command-open]').forEach(button => button.addEventListener('click', open));
    document.querySelectorAll('[data-command-close]').forEach(button => button.addEventListener('click', close));
    dialog.addEventListener('click', event => {
        if (event.target === dialog) close();
    });
    input.addEventListener('input', () => {
        const version = ++searchVersion;
        search(input.value, version);
    });
    input.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActive(activeIndex + 1);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActive(activeIndex - 1);
        } else if (event.key === 'Enter' && activeIndex >= 0) {
            event.preventDefault();
            activate(resultItems[activeIndex]);
        }
    });
    document.addEventListener('keydown', event => {
        const isEditable = event.target instanceof HTMLElement
            && (event.target.matches('input, textarea, select, [contenteditable="true"]') || event.target.closest('[contenteditable="true"]'));
        const commandShortcut = (event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === 'k';
        const slashShortcut = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditable;
        if (commandShortcut || slashShortcut) {
            event.preventDefault();
            open();
        }
    });

    return { open, close };
}
