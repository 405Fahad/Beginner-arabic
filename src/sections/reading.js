import { READING_CURRICULUM, flattenReadingCurriculum, getAllReadingItems } from '../../data/readingWorkbook.js';

const REVIEW_STATUSES = new Set(['completed', 'needs-practice', 'difficult', 'mastered']);
const STUDIED_STATUSES = REVIEW_STATUSES;
const WORKBOOK_PDF_PATH = './assets/FSTU-Nahw-Workbook-2026.pdf';

function byId(id) {
    return document.getElementById(id);
}

function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function arabicParagraph(text, extraClass = '') {
    const paragraph = make('p', `reading-arabic font-arabic-reading${extraClass ? ` ${extraClass}` : ''}`, text);
    paragraph.lang = 'ar';
    paragraph.dir = 'rtl';
    return paragraph;
}

function appendDisclosure(parent, summaryText, child, className = '') {
    const details = make('details', `reading-content-disclosure${className ? ` ${className}` : ''}`);
    const summary = make('summary', '', summaryText);
    details.append(summary, child);
    parent.append(details);
    return details;
}

function renderContentRecord(record, fallbackNumber) {
    const card = make('article', `reading-content-record${record.type === 'withheld' ? ' is-withheld' : ''}`);
    const number = Number.isInteger(record.printedNumber) ? record.printedNumber : fallbackNumber;
    if (number) card.append(make('h4', 'reading-record-number', `Item ${number}`));

    if (record.type === 'withheld') {
        const message = make('p', '', record.message || 'This line is withheld until its review is complete.');
        card.append(message);
        if (record.sourcePdfPage) card.append(make('small', 'reading-withheld-reference', `See the original PDF, page ${record.sourcePdfPage}.`));
        return card;
    }

    if (record.type === 'prompt') {
        card.append(make('p', 'reading-content-label', 'Workbook prompt'));
        card.append(make('p', 'reading-exercise-prompt', record.prompt));
        if (record.suggestedArabicResponse) {
            const answer = make('div', 'reading-answer-content');
            answer.append(make('p', 'reading-content-label', 'Suggested Arabic response'));
            answer.append(arabicParagraph(record.suggestedArabicResponse));
            appendDisclosure(card, 'Show suggested Arabic response', answer, 'reading-answer-disclosure');
        }
        return card;
    }

    if (record.kind) card.append(make('p', 'reading-record-kind', record.kind));
    card.append(make('p', 'reading-content-label', 'Printed Arabic'));
    card.append(arabicParagraph(record.printedText || ''));
    if (record.attributionAsPrinted) {
        const attribution = make('div', 'reading-attribution');
        attribution.append(make('span', 'reading-content-label', 'Attribution printed in workbook'));
        const source = arabicParagraph(record.attributionAsPrinted, 'reading-attribution-arabic');
        attribution.append(source, make('small', '', 'Shown as printed; the attribution has not been independently authenticated.'));
        card.append(attribution);
    }

    const isEditorialCorrection = record.learningTextRelation === 'editorial-correction';
    const vowelled = make('div', `reading-vowelled-content${isEditorialCorrection ? ' is-editorial-correction' : ''}`);
    vowelled.append(make('p', 'reading-content-label', record.learningTextLabel || 'Fully vowelled learning text'));
    vowelled.append(arabicParagraph(record.fullyVowelledText || ''));
    if (record.learningTextNote) vowelled.append(make('small', 'reading-editorial-note', record.learningTextNote));
    if (record.sameAsPrinted) vowelled.append(make('small', 'reading-same-text-note', 'The workbook already prints this line with the same vowel marks.'));
    appendDisclosure(card, isEditorialCorrection ? 'Show corrected learning Arabic' : 'Show fully vowelled Arabic', vowelled, 'reading-vowelled-disclosure');

    const translation = make('div', 'reading-translation-content');
    translation.append(make('p', 'reading-content-label', 'English translation'));
    translation.append(make('p', 'reading-translation-text', record.translation || ''));
    appendDisclosure(card, 'Show English translation', translation, 'reading-translation-disclosure');
    return card;
}

function descendants(node) {
    if (node.type === 'item') return [node];
    return (node.children || []).flatMap(descendants);
}

function itemPageLabel(item) {
    if (item.printedPageRange) return `PDF pp. ${item.printedPageRange}`;
    if (item.printedPage) return `PDF p. ${item.printedPage}`;
    return 'Page reference unavailable';
}

export function initReadingSection({ progressStore }) {
    const overview = byId('reading-overview');
    const workspace = byId('reading-workspace');
    const overviewToc = byId('reading-overview-toc');
    const sidebarToc = byId('reading-sidebar-toc');
    const allItems = getAllReadingItems();
    const numberedQuestions = allItems.filter(item => Number.isInteger(item.number));
    const itemById = new Map(allItems.map(item => [item.id, item]));
    const pathByItemId = new Map();
    let selectedItem = null;
    let reviewMode = false;
    let readingContentModule = null;
    let readingContentPromise = null;

    function indexPaths(nodes, path = []) {
        nodes.forEach(node => {
            const nextPath = node.type === 'group' ? [...path, node] : path;
            if (node.type === 'item') pathByItemId.set(node.id, nextPath);
            if (node.children?.length) indexPaths(node.children, nextPath);
        });
    }
    indexPaths(READING_CURRICULUM);

    function progress() {
        return progressStore.getReadingPractice();
    }

    function statusesFor(node) {
        const saved = progress().items;
        return descendants(node).map(item => saved[item.id]?.status).filter(Boolean);
    }

    function reviewItems() {
        const saved = progress();
        return allItems.filter(item => REVIEW_STATUSES.has(saved.items[item.id]?.status) || saved.bookmarks.includes(item.id));
    }

    function currentSequence() {
        return reviewMode ? reviewItems() : allItems;
    }

    function makeItemButton(item) {
        const button = make('button', 'reading-toc-item');
        button.type = 'button';
        button.dataset.readingItem = item.id;
        button.classList.toggle('is-current', item.id === selectedItem?.id);
        const copy = make('span', 'reading-toc-item-copy');
        copy.append(make('strong', '', item.title));
        copy.append(make('small', '', itemPageLabel(item)));
        const status = progress().items[item.id]?.status;
        const mark = make('span', `reading-toc-status${status ? ` is-${status}` : ''}`);
        mark.setAttribute('aria-hidden', 'true');
        const isBookmarked = progress().bookmarks.includes(item.id);
        if (isBookmarked) {
            const bookmark = make('i', 'fa-solid fa-bookmark reading-toc-bookmark');
            bookmark.setAttribute('aria-label', 'Bookmarked');
            button.append(copy, bookmark, mark);
        } else button.append(copy, mark);
        button.addEventListener('click', () => openItem(item.id));
        return button;
    }

    function buildTreeNode(node, allowedIds = null, openGroupIds = new Set()) {
        if (node.type === 'item') {
            return allowedIds && !allowedIds.has(node.id) ? null : makeItemButton(node);
        }
        const children = (node.children || [])
            .map(child => buildTreeNode(child, allowedIds, openGroupIds))
            .filter(Boolean);
        if (allowedIds && !children.length) return null;

        const details = make('details', 'reading-toc-group');
        details.dataset.readingGroup = node.id;
        details.open = openGroupIds.has(node.id) || pathByItemId.get(selectedItem?.id)?.some(group => group.id === node.id) || false;
        const summary = make('summary', 'reading-toc-summary');
        const title = make('span', 'reading-toc-title', node.title);
        const items = descendants(node);
        const allStatuses = statusesFor(node);
        const marked = allStatuses.filter(Boolean).length;
        const complete = allStatuses.filter(status => status === 'completed' || status === 'mastered').length;
        const meta = node.printedPages ? `pp. ${node.printedPages}` : '';
        const progressText = items.length ? `${complete}/${items.length} complete` : meta || 'Section';
        summary.append(title, make('span', 'reading-toc-meta', progressText));
        if (marked > complete) summary.title = `${marked - complete} need further practice or review`;
        details.append(summary);
        if (node.reviewNote) details.append(make('p', 'reading-toc-note', node.reviewNote));
        if (node.children?.length) {
            const nested = make('div', 'reading-toc-children');
            children.forEach(child => nested.append(child));
            details.append(nested);
        }
        return details;
    }

    function renderTrees() {
        const activeItems = reviewMode ? reviewItems() : allItems;
        const allowed = reviewMode ? new Set(activeItems.map(item => item.id)) : null;
        [overviewToc, sidebarToc].forEach(tree => {
            const openGroupIds = new Set(Array.from(tree.querySelectorAll('.reading-toc-group[open]'))
                .map(group => group.dataset.readingGroup));
            tree.replaceChildren();
            const nodes = READING_CURRICULUM.map(node => buildTreeNode(node, allowed, openGroupIds)).filter(Boolean);
            nodes.forEach(node => tree.append(node));
            if (reviewMode && !activeItems.length) {
                tree.append(make('p', 'reading-empty-review', 'No marked or bookmarked exercises yet. Mark an exercise while reading, then return here to review it.'));
            }
        });
    }

    function renderOverview() {
        const saved = progress();
        const markedCount = numberedQuestions.filter(item => STUDIED_STATUSES.has(saved.items[item.id]?.status)).length;
        const completedCount = numberedQuestions.filter(item => ['completed', 'mastered'].includes(saved.items[item.id]?.status)).length;
        const percent = numberedQuestions.length ? Math.round(completedCount / numberedQuestions.length * 100) : 0;
        byId('reading-progress-label').textContent = `${completedCount} of ${numberedQuestions.length} exercises complete or mastered`;
        byId('reading-progress-percent').textContent = `${percent}%`;
        byId('reading-progress-fill').style.width = `${percent}%`;
        const last = itemById.get(saved.lastPositionId);
        byId('reading-resume-label').textContent = last
            ? `Last position: ${last.title} · ${itemPageLabel(last)} · ${markedCount} marked`
            : `${markedCount} exercises marked · your reading position is saved in this browser.`;
        const continueButton = byId('reading-continue');
        continueButton.replaceChildren();
        const icon = make('i', 'fa-solid fa-book-open');
        icon.setAttribute('aria-hidden', 'true');
        continueButton.append(icon, document.createTextNode(last ? 'Continue Reading' : 'Start Reading'));
        const reviewButton = byId('reading-review-toggle');
        reviewButton.setAttribute('aria-pressed', String(reviewMode));
        reviewButton.classList.toggle('is-selected', reviewMode);
        reviewButton.replaceChildren();
        const reviewIcon = make('i', 'fa-solid fa-rotate-left');
        reviewIcon.setAttribute('aria-hidden', 'true');
        reviewButton.append(reviewIcon, document.createTextNode(reviewMode ? `Reviewing ${reviewItems().length} items · Back to sequence` : 'Review marked exercises'));
        renderTrees();
    }

    function renderReconstructedContent(item) {
        const target = byId('reading-reconstructed-content');
        target.replaceChildren();
        if (!readingContentModule) {
            target.append(make('p', 'reading-content-loading', 'Loading page-checked workbook content…'));
            if (!readingContentPromise) {
                readingContentPromise = import('../../data/readingContent.js')
                    .then(module => {
                        readingContentModule = module;
                        if (selectedItem?.id === item.id) renderReconstructedContent(item);
                    })
                    .catch(() => {
                        if (selectedItem?.id === item.id) {
                            target.replaceChildren(make('div', 'reading-pending-content', 'The reconstructed content could not load. You can still open the original workbook PDF below.'));
                        }
                    });
            }
            return;
        }
        let data = null;
        let isExercise = false;
        if (Number.isInteger(item.number)) {
            data = readingContentModule.READING_EXERCISE_CONTENT[String(item.number)];
            isExercise = true;
        } else if (item.contentKey) {
            data = readingContentModule.READING_CONTENT_BY_KEY[item.contentKey]
                || readingContentModule.READING_VOCABULARY_CONTENT[item.contentKey]
                || null;
        }

        if (!data) {
            target.append(make('div', 'reading-pending-content', 'Reviewed reconstructed text is not available for this entry yet. Open the original workbook page below.'));
            return;
        }

        if (data.note) target.append(make('p', 'reading-task-note', data.note));
        if (isExercise && data.direction) target.append(make('p', 'reading-exercise-direction', data.direction));
        let displayedRecords = 0;
        const appendRecords = (parent, records) => {
            (records || []).forEach((record, index) => {
                parent.append(renderContentRecord(record, index + 1));
                displayedRecords += 1;
            });
        };

        if (Array.isArray(data.records)) appendRecords(target, data.records);
        (data.groups || []).forEach(group => {
            const section = make('section', 'reading-passage-group');
            if (group.title) section.append(make('h3', 'reading-passage-group-title', group.title));
            appendRecords(section, group.records);
            if (group.records?.length) target.append(section);
        });
        (data.unassignedGroups || []).forEach(group => {
            const section = make('section', 'reading-passage-group is-unassigned');
            section.append(make('h3', 'reading-passage-group-title', group.title || 'Unassigned printed passage'));
            if (group.note) section.append(make('p', 'reading-task-note', group.note));
            appendRecords(section, group.records);
            target.append(section);
        });
        if (data.tableStructure) {
            target.append(make('p', 'reading-task-note', 'This exercise uses a workbook table. Open the original PDF page below to preserve its printed columns and layout.'));
        }
        if (data.emptyNote) target.append(make('p', 'reading-pending-content', data.emptyNote));
        if (displayedRecords === 0 && !data.emptyNote && !data.note) {
            target.append(make('div', 'reading-pending-content', 'This item has no reviewed reconstructed lines yet. Open the original workbook page below.'));
        }
    }

    function setPressed(button, pressed) {
        button.setAttribute('aria-pressed', String(pressed));
        button.classList.toggle('is-selected', pressed);
    }

    function renderReader() {
        if (!selectedItem) return;
        const item = selectedItem;
        const path = pathByItemId.get(item.id) || [];
        byId('reading-breadcrumb').textContent = path.map(node => node.title).join(' / ');
        byId('reading-current-title').textContent = item.title;
        byId('reading-page-ref').textContent = itemPageLabel(item);
        byId('reading-workspace-position').textContent = item.number ? `Exercise ${item.number} of 96` : item.title;
        byId('reading-sequence-count').textContent = `${currentSequence().findIndex(entry => entry.id === item.id) + 1} / ${currentSequence().length}`;
        renderReconstructedContent(item);
        const page = item.printedPage || Number(String(item.printedPageRange || '').match(/\d+/)?.[0]);
        const viewer = byId('reading-pdf-viewer');
        const openPdf = byId('reading-open-pdf');
        const originalSource = byId('reading-original-source');
        const hasPage = Number.isInteger(page) && page >= 1 && page <= 43;
        originalSource.open = false;
        originalSource.hidden = !hasPage;
        viewer.removeAttribute('src');
        if (hasPage) {
            viewer.title = `${item.title}, PDF page ${page}`;
            const pageUrl = new URL(WORKBOOK_PDF_PATH, document.baseURI);
            pageUrl.hash = `page=${page}&zoom=page-width`;
            viewer.dataset.pageUrl = pageUrl.toString();
            viewer.dataset.page = String(page);
            byId('reading-original-summary').textContent = `Compare with the original workbook · PDF page ${page}`;
            openPdf.href = pageUrl.toString();
        } else {
            delete viewer.dataset.pageUrl;
            delete viewer.dataset.page;
            byId('reading-original-summary').textContent = 'Open the original workbook';
            openPdf.href = new URL(WORKBOOK_PDF_PATH, document.baseURI).toString();
        }

        const state = progress();
        const bookmarked = state.bookmarks.includes(item.id);
        const bookmarkButton = byId('reading-bookmark');
        setPressed(bookmarkButton, bookmarked);
        bookmarkButton.replaceChildren();
        const bookmarkIcon = make('i', bookmarked ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark');
        bookmarkIcon.setAttribute('aria-hidden', 'true');
        bookmarkButton.append(bookmarkIcon, document.createTextNode(bookmarked ? 'Bookmarked' : 'Bookmark'));
        const status = state.items[item.id]?.status;
        document.querySelectorAll('[data-reading-status]').forEach(button => {
            const active = button.dataset.readingStatus === status;
            button.setAttribute('aria-pressed', String(active));
            button.classList.toggle('is-selected', active);
        });
        byId('reading-clear-status').hidden = !status;
        const sequence = currentSequence();
        const index = sequence.findIndex(entry => entry.id === item.id);
        byId('reading-previous').disabled = index <= 0;
        byId('reading-next').disabled = index < 0 || index >= sequence.length - 1;
        renderTrees();
    }

    function openItem(itemId) {
        const item = itemById.get(itemId);
        if (!item) return;
        selectedItem = item;
        overview.hidden = true;
        workspace.hidden = false;
        progressStore.setReadingPosition(item.id);
        document.title = `${item.title} · Reading Practice | Arabic Study Center`;
        renderReader();
        workspace.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    function showContents() {
        workspace.hidden = true;
        overview.hidden = false;
        renderOverview();
        document.title = 'Reading Practice | Arabic Study Center';
        byId('reading-continue').focus();
    }

    function moveSequence(delta) {
        const sequence = currentSequence();
        const index = sequence.findIndex(item => item.id === selectedItem?.id);
        const next = sequence[index + delta];
        if (next) openItem(next.id);
    }

    byId('reading-continue').addEventListener('click', () => {
        const savedId = progress().lastPositionId;
        const first = reviewMode ? reviewItems()[0] : allItems[0];
        openItem(itemById.has(savedId) ? savedId : first?.id);
    });

    [byId('reading-review-toggle'), byId('reading-review-sidebar')].forEach(button => {
        button.addEventListener('click', () => {
            reviewMode = !reviewMode;
            if (workspace.hidden) renderOverview();
            else {
                if (!currentSequence().some(item => item.id === selectedItem?.id)) {
                    selectedItem = currentSequence()[0] || null;
                    if (selectedItem) openItem(selectedItem.id);
                    else showContents();
                }
                renderReader();
            }
        });
    });
    byId('reading-back-to-contents').addEventListener('click', showContents);
    byId('reading-original-source').addEventListener('toggle', event => {
        const details = event.currentTarget;
        const viewer = byId('reading-pdf-viewer');
        if (details.open && viewer.dataset.pageUrl) viewer.src = viewer.dataset.pageUrl;
        else if (!details.open) viewer.removeAttribute('src');
    });
    byId('reading-previous').addEventListener('click', () => moveSequence(-1));
    byId('reading-next').addEventListener('click', () => moveSequence(1));
    byId('reading-bookmark').addEventListener('click', () => {
        if (!selectedItem) return;
        progressStore.toggleReadingBookmark(selectedItem.id);
        renderReader();
        renderOverview();
    });
    document.querySelectorAll('[data-reading-status]').forEach(button => {
        button.addEventListener('click', () => {
            if (!selectedItem) return;
            const activeStatus = progress().items[selectedItem.id]?.status;
            const nextStatus = activeStatus === button.dataset.readingStatus ? null : button.dataset.readingStatus;
            progressStore.setReadingItemStatus(selectedItem.id, nextStatus, selectedItem.title);
            renderReader();
            renderOverview();
        });
    });
    byId('reading-clear-status').addEventListener('click', () => {
        if (!selectedItem) return;
        progressStore.setReadingItemStatus(selectedItem.id, null, selectedItem.title);
        renderReader();
        renderOverview();
    });
    byId('reading-fullscreen').addEventListener('click', async () => {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await workspace.requestFullscreen();
        } catch {
            workspace.classList.toggle('is-focus-mode');
        }
    });
    document.addEventListener('fullscreenchange', () => {
        byId('reading-fullscreen').setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
    });

    return {
        onEnter(subRoute) {
            overview.hidden = false;
            workspace.hidden = true;
            renderOverview();
            document.title = 'Reading Practice | Arabic Study Center';
            if (subRoute === 'resume') {
                const savedId = progress().lastPositionId;
                const first = reviewMode ? reviewItems()[0] : allItems[0];
                openItem(itemById.has(savedId) ? savedId : first?.id);
            } else if (typeof subRoute === 'string' && subRoute.startsWith('item:')) {
                const itemId = subRoute.slice(5);
                if (itemById.has(itemId)) openItem(itemId);
            }
        }
    };
}
