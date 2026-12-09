import { READING_CURRICULUM, flattenReadingCurriculum, getAllReadingItems } from '../../data/readingWorkbook.js';
import { transitionDOM } from '../utils/viewTransitions.js';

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

function splitArabicClusters(text) {
    const clusters = [];
    for (const character of String(text || '')) {
        if (/\p{M}/u.test(character) && clusters.length) clusters[clusters.length - 1] += character;
        else clusters.push(character);
    }
    return clusters;
}

function foldArabicForAlignment(cluster) {
    const base = cluster.replace(/\p{M}/gu, '').normalize('NFKC');
    return base.replace(/[أإآٱٲٳ]/gu, 'ا').replace(/ى/gu, 'ي').replace(/ؤ/gu, 'و').replace(/ئ/gu, 'ي');
}

function applyHarakatToPrintedText(printedText, fullyVowelledText) {
    const original = splitArabicClusters(printedText);
    const vowelled = splitArabicClusters(fullyVowelledText);
    const originalLetters = original.map((cluster, index) => ({ cluster, index }))
        .filter(({ cluster }) => /\p{Script=Arabic}/u.test(cluster) && /\p{L}/u.test(cluster));
    const vowelledLetters = vowelled.map((cluster, index) => ({ cluster, index }))
        .filter(({ cluster }) => /\p{Script=Arabic}/u.test(cluster) && /\p{L}/u.test(cluster));
    const rows = originalLetters.length + 1;
    const columns = vowelledLetters.length + 1;
    const distance = Array.from({ length: rows }, () => new Uint16Array(columns));
    for (let row = 1; row < rows; row += 1) distance[row][0] = row;
    for (let column = 1; column < columns; column += 1) distance[0][column] = column;

    for (let row = 1; row < rows; row += 1) {
        const originalBase = foldArabicForAlignment(originalLetters[row - 1].cluster);
        for (let column = 1; column < columns; column += 1) {
            const vowelledBase = foldArabicForAlignment(vowelledLetters[column - 1].cluster);
            const substitutionCost = originalBase === vowelledBase ? 0 : 2;
            distance[row][column] = Math.min(
                distance[row - 1][column] + 1,
                distance[row][column - 1] + 1,
                distance[row - 1][column - 1] + substitutionCost
            );
        }
    }

    const aligned = new Map();
    let row = originalLetters.length;
    let column = vowelledLetters.length;
    while (row > 0 || column > 0) {
        if (row > 0 && column > 0) {
            const originalBase = foldArabicForAlignment(originalLetters[row - 1].cluster);
            const vowelledBase = foldArabicForAlignment(vowelledLetters[column - 1].cluster);
            if (originalBase === vowelledBase && distance[row][column] === distance[row - 1][column - 1]) {
                aligned.set(originalLetters[row - 1].index, vowelledLetters[column - 1].cluster);
                row -= 1;
                column -= 1;
                continue;
            }
            if (distance[row][column] === distance[row - 1][column - 1] + 2) {
                row -= 1;
                column -= 1;
                continue;
            }
        }
        if (row > 0 && distance[row][column] === distance[row - 1][column] + 1) row -= 1;
        else if (column > 0) column -= 1;
        else row -= 1;
    }

    return original.map((cluster, index) => {
        const alignedCluster = aligned.get(index);
        if (!alignedCluster) return cluster;
        const addedMarks = alignedCluster.match(/\p{M}+/gu)?.join('') || '';
        if (!addedMarks) return cluster;
        const existingMarks = cluster.match(/\p{M}+/gu)?.join('') || '';
        return `${cluster.replace(/\p{M}+/gu, '')}${addedMarks || existingMarks}`;
    }).join('');
}

function arabicParagraph(text, extraClass = '', fullyVowelledText = text, showFullHarakat = false) {
    const paragraph = make('p', `reading-arabic font-arabic-reading${extraClass ? ` ${extraClass}` : ''}`);
    paragraph.dataset.readingArabic = 'true';
    paragraph.dataset.originalText = text || '';
    paragraph.dataset.fullText = applyHarakatToPrintedText(text || '', fullyVowelledText || text || '');
    paragraph.textContent = showFullHarakat ? paragraph.dataset.fullText : paragraph.dataset.originalText;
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

function renderContentRecord(record, fallbackNumber, { fullHarakat = false, revealTranslation = false } = {}) {
    const card = make('article', `reading-content-record${record.type === 'withheld' ? ' is-withheld' : ''}`);
    card.dataset.readingRecord = 'true';
    const number = record.printedLabel ?? record.printedNumber ?? record.printedLetter ?? null;
    if (number !== null && number !== undefined && String(number).trim()) {
        card.append(make('span', 'reading-record-number', String(number)));
    }

    if (record.type === 'withheld') {
        const message = make('p', '', record.message || 'This line is withheld until its review is complete.');
        card.append(message);
        if (record.sourcePdfPage) card.append(make('small', 'reading-withheld-reference', `See the original PDF, page ${record.sourcePdfPage}.`));
        return card;
    }

    if (record.type === 'prompt') {
        card.append(make('p', 'reading-exercise-prompt', record.prompt));
        if (record.suggestedArabicResponse) {
            const answer = make('div', 'reading-answer-content');
            answer.append(arabicParagraph(record.suggestedArabicResponse, '', record.suggestedArabicResponse, fullHarakat));
            appendDisclosure(card, 'Show suggested response', answer, 'reading-answer-disclosure');
        }
        return card;
    }

    if (record.kind) card.append(make('p', 'reading-record-kind', record.kind));
    card.append(arabicParagraph(record.printedText || '', '', record.fullyVowelledText || record.printedText || '', fullHarakat));
    if (record.attributionAsPrinted) {
        const attribution = make('div', 'reading-attribution');
        const source = arabicParagraph(record.attributionAsPrinted, 'reading-attribution-arabic');
        attribution.append(source, make('small', '', 'Shown as printed; not independently authenticated.'));
        card.append(attribution);
    }

    if (record.learningTextNote) card.append(make('small', 'reading-editorial-note', record.learningTextNote));
    if (record.translation) {
        const translation = make('div', 'reading-translation-content');
        translation.append(make('p', 'reading-translation-text', record.translation));
        const disclosure = appendDisclosure(card, 'Show translation', translation, 'reading-translation-disclosure');
        disclosure.dataset.readingTranslation = 'true';
        disclosure.open = revealTranslation;
        disclosure.querySelector('summary').setAttribute('aria-label', `Show or hide translation${number ? ` for item ${number}` : ''}`);
    }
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

function splitAtPrintedBoundaries(text) {
    const parts = String(text || '').split(/(?<=[،,;.!?؟۔؛])(\s+)/u);
    const chunks = [];
    for (let index = 0; index < parts.length; index += 2) {
        const chunk = `${parts[index] || ''}${parts[index + 1] || ''}`;
        if (chunk.trim()) chunks.push(chunk);
    }
    return chunks;
}

function splitRecordAtPrintedBoundaries(record) {
    if (record.type !== 'arabic' || !record.printedText || !record.translation || !record.fullyVowelledText) return [];
    const printed = splitAtPrintedBoundaries(record.printedText);
    const vowelled = splitAtPrintedBoundaries(record.fullyVowelledText);
    const translations = splitAtPrintedBoundaries(record.translation);
    if (printed.length < 2 || printed.length !== vowelled.length || printed.length !== translations.length) return [];
    return printed.map((printedText, index) => ({
        ...record,
        printedText,
        fullyVowelledText: vowelled[index],
        translation: translations[index]
    }));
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
    let pendingItem = null;
    let navigationRequest = 0;
    let pendingScrollRestoration = null;
    let reviewMode = false;
    let translationMode = progressStore.getReadingPractice().preferences.showTranslations;
    let readingMode = progressStore.getReadingPractice().preferences.readingMode || 'paginated';
    let readingContentModule = null;
    let readingContentPromise = null;
    let loadedContentItemId = null;
    let readingData = null;
    let readingUnits = [];
    let readingPages = [];
    let currentRecordKey = '';
    let currentRecordPage = 0;
    let currentSegmentIndex = 0;
    let scrollSaveTimer = null;
    let readingLocationSaveTimer = null;
    let repaginateTimer = null;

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

    function scrollToReadingPosition(top) {
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, top);
        root.style.scrollBehavior = previousBehavior;
    }

    function restoreItemScroll(item) {
        const restoration = pendingScrollRestoration;
        if (!item || !restoration || restoration.itemId !== item.id) return;
        setTimeout(() => {
            if (restoration.request !== navigationRequest || selectedItem?.id !== item.id || workspace.hidden) return;
            const pageTop = workspace.getBoundingClientRect().top + window.scrollY;
            const stickyHeight = document.body.classList.contains('reading-focus-mode')
                ? 0
                : document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
            scrollToReadingPosition(Math.max(0, pageTop + restoration.scrollTop - stickyHeight - 12));
        }, 0);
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
        if (item.id === selectedItem?.id) button.setAttribute('aria-current', 'location');
        const copy = make('span', 'reading-toc-item-copy');
        copy.append(make('strong', '', item.title));
        copy.append(make('small', '', itemPageLabel(item)));
        const status = progress().items[item.id]?.status;
        const mark = make('span', `reading-toc-status${status ? ` is-${status}` : ''}`);
        mark.setAttribute('aria-label', status ? `Status: ${status.replaceAll('-', ' ')}` : 'Unread');
        mark.title = status ? status.replaceAll('-', ' ') : 'Unread';
        const isBookmarked = progress().bookmarks.includes(item.id);
        if (isBookmarked) {
            const bookmark = make('i', 'fa-solid fa-bookmark reading-toc-bookmark');
            bookmark.setAttribute('aria-hidden', 'true');
            bookmark.title = 'Bookmarked';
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
        const complete = allStatuses.filter(status => status === 'completed' || status === 'mastered').length;
        const meta = node.printedPages ? `pp. ${node.printedPages}` : '';
        const progressText = items.length ? `${complete}/${items.length} complete` : meta || 'Section';
        summary.append(title, make('span', 'reading-toc-meta', progressText));
        if (allStatuses.filter(Boolean).length > complete) summary.title = `${allStatuses.filter(Boolean).length - complete} need further practice or review`;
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

    function buildReadingUnits(item, data) {
        const units = [];
        const occurrences = new Map();
        const appendRecords = (records, context = '', contextKey = 'main', printedNumbers = []) => {
            (records || []).forEach((record, index) => {
                const identityLabel = record.printedLabel ?? record.printedNumber ?? record.printedLetter ?? '';
                const mappedPrintedNumber = Array.isArray(printedNumbers) && printedNumbers.length === records.length
                    ? printedNumbers[index]
                    : undefined;
                const printedLabel = record.printedLabel ?? mappedPrintedNumber ?? record.printedNumber ?? record.printedLetter ?? '';
                const identity = `${contextKey}:${String(identityLabel || 'unmarked')}`;
                const occurrence = occurrences.get(identity) || 0;
                occurrences.set(identity, occurrence + 1);
                units.push({
                    key: `${item.id}::${identity}:${occurrence}`,
                    record,
                    printedLabel: String(printedLabel),
                    context,
                    isFirstInContext: Boolean(context) && index === 0,
                    index
                });
            });
        };
        if (Array.isArray(data.records)) appendRecords(data.records);
        (data.groups || []).forEach((group, index) => appendRecords(group.records, group.title || '', `group-${index}`, group.printedNumbers));
        (data.unassignedGroups || []).forEach((group, index) => appendRecords(group.records, group.title || '', `unassigned-${index}`, group.printedNumbers));
        return units;
    }

    function renderReadingUnit(unit, options) {
        const wrapper = make('section', 'reading-segment-unit');
        if (unit.isFirstInContext && unit.context) {
            wrapper.append(make('h3', 'reading-passage-group-title', unit.context));
        }
        const card = renderContentRecord(unit.record, null, options);
        card.dataset.readingRecordKey = unit.key;
        card.dataset.readingPrintedLabel = unit.printedLabel;
        wrapper.append(card);
        return wrapper;
    }

    function readingOptions() {
        const preferences = progress().preferences;
        return {
            fullHarakat: preferences.vowelMode === 'full',
            revealTranslation: translationMode
        };
    }

    function availablePageHeight() {
        const contentTop = Math.max(0, byId('reading-reconstructed-content').getBoundingClientRect().top);
        const viewportHeight = window.visualViewport?.height || window.innerHeight;
        return Math.max(230, Math.floor(Math.min(viewportHeight * 0.76, viewportHeight - contentTop - 28)));
    }

    function measureReadingUnit(host, unit, options, compact = false) {
        host.classList.toggle('is-compact', compact);
        host.replaceChildren(renderReadingUnit(unit, options));
        const height = Math.ceil(host.firstElementChild?.getBoundingClientRect().height || 0);
        host.classList.remove('is-compact');
        return height;
    }

    function makeReadingPages() {
        if (!readingUnits.length) return [{ units: [] }];
        if (readingMode === 'continuous') return [{ units: [...readingUnits], continuous: true }];

        const target = byId('reading-reconstructed-content');
        const host = make('div', 'reading-reconstructed-content reading-measure-host');
        const width = Math.max(240, target.getBoundingClientRect().width || target.clientWidth || 700);
        host.style.width = `${width}px`;
        host.style.gap = '27px';
        host.style.setProperty('--reading-font-scale', String(progress().preferences.fontScale || 1));
        byId('reading-content-stage').append(host);
        const limit = availablePageHeight();
        const options = readingOptions();
        const introduction = [];
        if (readingData?.note) introduction.push(make('p', 'reading-task-note', readingData.note));
        if (Number.isInteger(selectedItem?.number) && readingData?.direction) {
            introduction.push(make('p', 'reading-exercise-direction', readingData.direction));
        }
        let firstPageIntroductionHeight = 0;
        if (introduction.length) {
            host.replaceChildren(...introduction, make('div', 'reading-segment-page'));
            firstPageIntroductionHeight = Math.ceil(host.getBoundingClientRect().height);
        }
        host.replaceChildren();
        const pages = [];
        let currentUnits = [];
        let currentHeight = 0;
        let currentLimit = Math.max(180, limit - firstPageIntroductionHeight);
        const itemGap = window.matchMedia('(max-width: 700px)').matches ? 17 : 21;
        const flush = () => {
            if (currentUnits.length) {
                pages.push({ units: currentUnits, compact: currentUnits.length > 1 });
                currentLimit = limit;
            }
            currentUnits = [];
            currentHeight = 0;
        };

        readingUnits.forEach(unit => {
            const normalHeight = measureReadingUnit(host, unit, options);
            const compactHeight = measureReadingUnit(host, unit, options, true);
            if (currentUnits.length && currentHeight + itemGap + compactHeight > currentLimit) flush();
            if (normalHeight > currentLimit && unit.record.type === 'arabic') {
                const pieces = splitRecordAtPrintedBoundaries(unit.record);
                if (pieces.length > 1) {
                    flush();
                    const sentenceGroups = [];
                    let group = [];
                    let groupHeight = 0;
                    let groupLimit = currentLimit;
                    pieces.forEach((piece, index) => {
                        const pieceUnit = { ...unit, record: piece, isFirstInContext: unit.isFirstInContext && index === 0 };
                        const pieceHeight = measureReadingUnit(host, pieceUnit, options);
                        if (group.length && groupHeight + itemGap + pieceHeight > groupLimit) {
                            sentenceGroups.push(group);
                            group = [];
                            groupHeight = 0;
                            groupLimit = limit;
                        }
                        group.push(pieceUnit);
                        groupHeight += pieceHeight + (group.length > 1 ? itemGap : 0);
                    });
                    if (group.length) sentenceGroups.push(group);
                    sentenceGroups.forEach((sentenceGroup, index) => {
                        const mergedRecord = {
                            ...unit.record,
                            printedText: sentenceGroup.map(piece => piece.record.printedText).join(''),
                            fullyVowelledText: sentenceGroup.map(piece => piece.record.fullyVowelledText).join(''),
                            translation: sentenceGroup.map(piece => piece.record.translation).join('')
                        };
                        pages.push({
                            units: [{
                                ...unit,
                                record: mergedRecord,
                                isFirstInContext: unit.isFirstInContext && index === 0,
                                fragmentIndex: index + 1,
                                fragmentCount: sentenceGroups.length
                            }],
                            compact: false,
                            standalone: true
                        });
                        currentLimit = limit;
                    });
                    return;
                }
            }

            if (normalHeight > currentLimit) {
                flush();
                pages.push({ units: [unit], compact: false, standalone: true, overflow: true });
                currentLimit = limit;
                return;
            }
            currentUnits.push(unit);
            currentHeight += compactHeight + (currentUnits.length > 1 ? itemGap : 0);
        });
        flush();
        host.remove();
        return pages.length ? pages : [{ units: [...readingUnits] }];
    }

    function questionLabel(unit) {
        if (!unit) return 'Reading item';
        const label = unit.printedLabel || '—';
        return `${unit.context ? `${unit.context} · ` : ''}Question ${label}`;
    }

    function saveReadingLocation(scrollTop = 0) {
        if (!selectedItem || !currentRecordKey) return;
        progressStore.setReadingLocation(selectedItem.id, {
            recordKey: currentRecordKey,
            pageIndex: currentSegmentIndex,
            recordPage: currentRecordPage,
            scrollTop
        });
    }

    function renderNumberedNavigator() {
        const navigator = byId('reading-numbered-items');
        const details = byId('reading-numbered-navigator');
        const wasOpen = details.open;
        navigator.replaceChildren();
        const saved = progress().numberedItems || {};
        const uniqueUnits = [...new Map(readingUnits.map(unit => [unit.key, unit])).values()];
        let lastContext = '';
        uniqueUnits.forEach(unit => {
            const context = unit.context || '';
            if (context && context !== lastContext) {
                const heading = make('p', 'reading-numbered-group-label', context);
                navigator.append(heading);
            }
            const button = make('button', 'reading-numbered-item');
            button.type = 'button';
            button.dataset.readingRecordKey = unit.key;
            button.textContent = unit.printedLabel || '—';
            const label = questionLabel(unit);
            const completed = Boolean(saved[unit.key]?.completed);
            button.title = `${label}${completed ? ' · Complete' : ''}`;
            button.setAttribute('aria-label', `${label}${completed ? ', complete' : ', unread'}`);
            if (completed) button.classList.add('is-complete');
            if (unit.key === currentRecordKey) {
                button.classList.add('is-current');
                button.setAttribute('aria-current', 'location');
            }
            button.addEventListener('click', () => openNumberedItem(unit.key));
            navigator.append(button);
            lastContext = context;
        });
        details.open = wasOpen;
    }

    function updateReadingPaginationControls() {
        const uniqueUnits = [...new Map(readingUnits.map(unit => [unit.key, unit])).values()];
        const selectedUnit = uniqueUnits.find(unit => unit.key === currentRecordKey)
            || readingPages[currentSegmentIndex]?.units?.[0]
            || uniqueUnits[0];
        if (selectedUnit) currentRecordKey = selectedUnit.key;
        const progressState = progress();
        const completeCount = uniqueUnits.filter(unit => progressState.numberedItems?.[unit.key]?.completed).length;
        const exerciseProgressPercent = uniqueUnits.length ? Math.round(completeCount / uniqueUnits.length * 100) : 0;
        const label = selectedUnit ? questionLabel(selectedUnit) : 'No numbered items';
        byId('reading-numbered-current').textContent = label;
        byId('reading-numbered-items').setAttribute('aria-label', `${selectedItem?.title || 'Exercise'} numbered items`);
        byId('reading-exercise-progress-label').textContent = `${completeCount} / ${uniqueUnits.length} questions complete`;
        byId('reading-exercise-progress-track').setAttribute('aria-valuenow', String(exerciseProgressPercent));
        byId('reading-exercise-progress-fill').style.width = `${exerciseProgressPercent}%`;
        const completedButton = byId('reading-numbered-complete');
        const isQuestionComplete = Boolean(selectedUnit && progressState.numberedItems?.[selectedUnit.key]?.completed);
        completedButton.hidden = !selectedUnit;
        completedButton.setAttribute('aria-pressed', String(isQuestionComplete));
        completedButton.setAttribute('aria-label', isQuestionComplete ? 'Mark this numbered item unread' : 'Mark this numbered item complete');
        completedButton.title = isQuestionComplete ? 'Mark this numbered item unread' : 'Mark this numbered item complete';
        completedButton.querySelector('i').className = isQuestionComplete ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle-check';
        completedButton.classList.toggle('is-complete', isQuestionComplete);

        const page = readingPages[currentSegmentIndex] || { units: [] };
        const fragment = page.units.find(unit => unit.key === currentRecordKey && unit.fragmentCount > 1);
        const pageQuestionLabels = [...new Set(page.units.map(questionLabel))];
        let groupedLabel = questionLabel(selectedUnit);
        if (pageQuestionLabels.length > 1) {
            const sameContext = page.units.every(unit => unit.context === page.units[0]?.context);
            const numbers = [...new Set(page.units.map(unit => unit.printedLabel).filter(Boolean).map(Number))];
            const contiguousNumbers = sameContext && numbers.length === pageQuestionLabels.length
                && numbers.every(Number.isInteger)
                && numbers.every((number, index) => index === 0 || number === numbers[index - 1] + 1);
            groupedLabel = contiguousNumbers
                ? `Questions ${numbers[0]}–${numbers[numbers.length - 1]}`
                : `Questions ${pageQuestionLabels.join(', ')}`;
        }
        const pageDescription = fragment
            ? `${questionLabel(selectedUnit)} · Page ${fragment.fragmentIndex} of ${fragment.fragmentCount}`
            : pageQuestionLabels.length > 1
                ? `${groupedLabel} · Page ${currentSegmentIndex + 1} of ${readingPages.length}`
                : `${questionLabel(selectedUnit)} · Page ${currentSegmentIndex + 1} of ${readingPages.length}`;
        byId('reading-segment-position').textContent = pageDescription;
        const pageNav = byId('reading-segment-navigation');
        pageNav.hidden = readingMode === 'continuous' || readingPages.length < 2;
        byId('reading-segment-previous').disabled = currentSegmentIndex <= 0;
        byId('reading-segment-next').disabled = currentSegmentIndex >= readingPages.length - 1;
        document.querySelectorAll('[data-reading-mode]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.readingMode === readingMode));
        });
        renderNumberedNavigator();
    }

    function renderActiveReadingPage({ scrollTop = 0, scrollToRecord = false } = {}) {
        const target = byId('reading-reconstructed-content');
        target.replaceChildren();
        const page = readingPages[currentSegmentIndex] || { units: [] };
        const showIntroduction = readingMode === 'continuous' || currentSegmentIndex === 0;
        if (showIntroduction && readingData?.note) target.append(make('p', 'reading-task-note', readingData.note));
        if (showIntroduction && Number.isInteger(selectedItem?.number) && readingData?.direction) {
            target.append(make('p', 'reading-exercise-direction', readingData.direction));
        }
        const pageElement = make('div', 'reading-segment-page');
        pageElement.classList.toggle('is-continuous', readingMode === 'continuous');
        pageElement.classList.toggle('is-compact', readingMode === 'paginated' && Boolean(page.compact));
        const units = readingMode === 'continuous' ? readingUnits : page.units;
        units.forEach(unit => pageElement.append(renderReadingUnit(unit, readingOptions())));
        if (units.length) target.append(pageElement);
        if ((readingMode === 'continuous' || currentSegmentIndex === readingPages.length - 1) && readingData?.tableStructure) {
            target.append(make('p', 'reading-task-note', 'This exercise uses a workbook table. Open the original PDF page below to preserve its printed columns and layout.'));
        }
        if (readingData?.emptyNote) target.append(make('p', 'reading-pending-content', readingData.emptyNote));
        if (!readingUnits.length && !readingData?.emptyNote && !readingData?.note) {
            target.append(make('div', 'reading-pending-content', 'This item has no reviewed reconstructed lines yet. Open the original workbook page below.'));
        }
        target.style.setProperty('--reading-page-max-height', `${availablePageHeight()}px`);
        target.scrollTop = Math.max(0, scrollTop);
        pageElement.classList.add('is-entering');
        if (scrollToRecord && currentRecordKey) {
            requestAnimationFrame(() => target.querySelector(`[data-reading-record-key="${CSS.escape(currentRecordKey)}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
        }
        updateReadingPaginationControls();
    }

    function rebuildReadingPages({ preferredKey = currentRecordKey, preferredRecordPage = currentRecordPage, preferredPageIndex = currentSegmentIndex, scrollTop = 0, scrollToRecord = false } = {}) {
        if (!readingData || !selectedItem) return;
        readingPages = makeReadingPages();
        if (readingMode === 'continuous') {
            currentSegmentIndex = 0;
        } else {
            let index = readingPages.findIndex(page => page.units.some(unit => unit.key === preferredKey && (!preferredRecordPage || unit.fragmentIndex === preferredRecordPage)));
            if (index < 0 && preferredKey) index = readingPages.findIndex(page => page.units.some(unit => unit.key === preferredKey));
            if (index < 0) index = Math.max(0, Math.min(readingPages.length - 1, preferredPageIndex));
            currentSegmentIndex = index;
        }
        const page = readingPages[currentSegmentIndex];
        const matchingUnit = page?.units?.find(unit => unit.key === preferredKey)
            || page?.units?.[0]
            || readingUnits[0];
        currentRecordKey = matchingUnit?.key || '';
        currentRecordPage = matchingUnit?.fragmentIndex || 0;
        renderActiveReadingPage({ scrollTop, scrollToRecord });
        saveReadingLocation(scrollTop);
    }

    function renderReconstructedContent(item) {
        const target = byId('reading-reconstructed-content');
        if (loadedContentItemId === item.id) return;
        target.replaceChildren();
        if (!readingContentModule) {
            target.append(make('p', 'reading-content-loading', 'Loading page-checked workbook content…'));
            if (!readingContentPromise) {
                readingContentPromise = import('../../data/readingContent.js')
                    .then(module => {
                        readingContentModule = module;
                        if (selectedItem) {
                            loadedContentItemId = null;
                            renderReader();
                            restoreItemScroll(selectedItem);
                        }
                    })
                    .catch(() => {
                        if (selectedItem) target.replaceChildren(make('div', 'reading-pending-content', 'The reconstructed content could not load. You can still open the original workbook PDF below.'));
                    });
            }
            return;
        }
        let data = null;
        if (Number.isInteger(item.number)) {
            data = readingContentModule.READING_EXERCISE_CONTENT[String(item.number)];
        } else if (item.contentKey) {
            data = readingContentModule.READING_CONTENT_BY_KEY[item.contentKey]
                || readingContentModule.READING_VOCABULARY_CONTENT[item.contentKey]
                || null;
        }

        if (!data) {
            target.append(make('div', 'reading-pending-content', 'Reviewed reconstructed text is not available for this entry yet. Open the original workbook page below.'));
            loadedContentItemId = item.id;
            readingData = null;
            readingUnits = [];
            readingPages = [];
            return;
        }

        readingData = data;
        readingUnits = buildReadingUnits(item, data);
        loadedContentItemId = item.id;
        const savedLocation = progress().positions?.[item.id];
        const firstUnit = readingUnits[0];
        const savedKeyExists = readingUnits.some(unit => unit.key === savedLocation?.recordKey);
        const preferredKey = savedKeyExists ? savedLocation.recordKey : firstUnit?.key || '';
        rebuildReadingPages({
            preferredKey,
            preferredRecordPage: savedKeyExists ? savedLocation.recordPage : 0,
            preferredPageIndex: savedLocation?.pageIndex || 0,
            scrollTop: savedLocation?.scrollTop || 0
        });
    }

    function setPressed(button, pressed) {
        button.setAttribute('aria-pressed', String(pressed));
        button.classList.toggle('is-selected', pressed);
    }

    function syncReadingStickyOffset() {
        const headerHeight = document.body.classList.contains('reading-focus-mode')
            ? 0
            : document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
        const toolsHeight = byId('reading-tools').getBoundingClientRect().height || 53;
        byId('mode-reading').style.setProperty('--reading-toolbar-offset', `${headerHeight}px`);
        byId('mode-reading').style.setProperty('--reading-tools-height', `${toolsHeight}px`);
    }

    function renderReader() {
        if (!selectedItem) return;
        const item = selectedItem;
        const path = pathByItemId.get(item.id) || [];
        const preferences = progress().preferences;
        byId('reading-workspace').dataset.appearance = preferences.appearance || 'night';
        byId('reading-workspace').dataset.readingMode = readingMode;
        byId('reading-breadcrumb').textContent = path.map(node => node.title).join(' / ');
        byId('reading-current-title').textContent = item.title;
        byId('reading-page-ref').textContent = itemPageLabel(item);
        byId('reading-workspace-position').textContent = item.number
            ? `Exercise ${item.number} of ${numberedQuestions.length}`
            : item.title;
        byId('reading-sequence-count').textContent = `${currentSequence().findIndex(entry => entry.id === item.id) + 1} / ${currentSequence().length}`;
        const sequence = currentSequence();
        const sequenceIndex = sequence.findIndex(entry => entry.id === item.id);
        const savedExercises = progress().items;
        const completedExercises = numberedQuestions.filter(entry => ['completed', 'mastered'].includes(savedExercises[entry.id]?.status)).length;
        const textbookProgress = numberedQuestions.length ? Math.round(completedExercises / numberedQuestions.length * 100) : 0;
        const positionTrack = document.querySelector('.reading-position-track');
        positionTrack?.setAttribute('aria-valuenow', String(textbookProgress));
        positionTrack?.setAttribute('aria-valuetext', `${completedExercises} of ${numberedQuestions.length} exercises completed`);
        byId('reading-position-progress-fill').style.width = `${textbookProgress}%`;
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
        bookmarkButton.setAttribute('aria-label', bookmarked ? 'Remove bookmark from this passage' : 'Bookmark this passage');
        bookmarkButton.title = bookmarked ? 'Remove bookmark' : 'Bookmark this passage';
        bookmarkButton.querySelector('i').className = bookmarked ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark';
        const harakatButton = byId('reading-harakat-toggle');
        const fullHarakat = state.preferences.vowelMode === 'full';
        setPressed(harakatButton, fullHarakat);
        harakatButton.setAttribute('aria-label', fullHarakat ? 'Show original textbook vowelization' : 'Show full harakat');
        harakatButton.title = fullHarakat ? 'Show original textbook vowelization' : 'Show full harakat';
        const translationButton = byId('reading-translation-toggle');
        const translationDetails = [...byId('reading-reconstructed-content').querySelectorAll('[data-reading-translation]')];
        const translationsOpen = translationDetails.length > 0 && translationDetails.every(details => details.open);
        setPressed(translationButton, translationsOpen);
        translationButton.setAttribute('aria-label', translationsOpen ? 'Hide all translations' : 'Show all translations');
        translationButton.title = translationsOpen ? 'Hide all translations' : 'Show all translations';
        const fontScale = state.preferences.fontScale || 1;
        byId('reading-content-stage').style.setProperty('--reading-font-scale', fontScale);
        byId('reading-font-smaller').disabled = fontScale <= 0.85;
        byId('reading-font-larger').disabled = fontScale >= 1.6;
        document.querySelectorAll('[data-reading-appearance]').forEach(button => {
            const active = button.dataset.readingAppearance === (state.preferences.appearance || 'night');
            button.setAttribute('aria-pressed', String(active));
        });
        const tocToggle = byId('reading-toc-toggle');
        const tocOpen = !byId('reading-toc-panel').hidden;
        tocToggle.setAttribute('aria-expanded', String(tocOpen));
        tocToggle.setAttribute('aria-label', tocOpen ? 'Close table of contents' : 'Open table of contents');
        const focusToggle = byId('reading-focus-toggle');
        const focusActive = document.body.classList.contains('reading-focus-mode');
        setPressed(focusToggle, focusActive);
        focusToggle.setAttribute('aria-label', focusActive ? 'Exit focus mode' : 'Enter focus mode');
        focusToggle.title = focusActive ? 'Exit focus mode' : 'Focus mode';
        focusToggle.querySelector('.reading-control-label').textContent = focusActive ? 'Exit Focus' : 'Focus';
        byId('reading-review-sidebar').setAttribute('aria-pressed', String(reviewMode));
        byId('reading-review-sidebar').textContent = reviewMode ? 'Reviewing saved' : 'Review saved';
        const status = state.items[item.id]?.status;
        document.querySelectorAll('[data-reading-status]').forEach(button => {
            const active = button.dataset.readingStatus === status;
            button.setAttribute('aria-pressed', String(active));
            button.classList.toggle('is-selected', active);
        });
        byId('reading-clear-status').hidden = !status;
        byId('reading-previous').disabled = sequenceIndex <= 0;
        byId('reading-next').disabled = sequenceIndex < 0 || sequenceIndex >= sequence.length - 1;
        renderTrees();
        updateReadingPaginationControls();
    }

    function openItem(itemId) {
        const item = itemById.get(itemId);
        if (!item) return;
        pendingItem = item;
        const request = ++navigationRequest;
        const savedScroll = progress().scrollPositions?.[item.id] || 0;
        pendingScrollRestoration = { itemId: item.id, request, scrollTop: savedScroll };
        const updateReader = () => {
            if (request !== navigationRequest) return;
            selectedItem = item;
            pendingItem = null;
            overview.hidden = true;
            workspace.hidden = false;
            renderReader();
            syncReadingStickyOffset();
            restoreItemScroll(item);
        };
        transitionDOM(updateReader, { enabled: document.body.dataset.currentView === 'reading' });
        progressStore.setReadingPosition(item.id);
        document.title = `${item.title} · Reading Practice | Arabic Study Center`;
    }

    function showContents() {
        navigationRequest += 1;
        pendingItem = null;
        transitionDOM(() => {
            document.body.classList.remove('reading-focus-mode');
            syncReadingStickyOffset();
            workspace.hidden = true;
            overview.hidden = false;
            renderOverview();
        }, { enabled: document.body.dataset.currentView === 'reading' });
        document.title = 'Reading Practice | Arabic Study Center';
        byId('reading-continue').focus();
    }

    function moveSequence(delta) {
        const sequence = currentSequence();
        const baseItem = pendingItem || selectedItem;
        const index = sequence.findIndex(item => item.id === baseItem?.id);
        const next = sequence[index + delta];
        if (next) openItem(next.id);
    }

    function moveReadingSegment(delta) {
        if (readingMode === 'continuous') {
            const units = [...new Map(readingUnits.map(unit => [unit.key, unit])).values()];
            const index = units.findIndex(unit => unit.key === currentRecordKey);
            const next = units[index + delta];
            if (next) openNumberedItem(next.key);
            else if (delta > 0) moveSequence(1);
            else if (delta < 0) moveSequence(-1);
            return;
        }
        const nextIndex = currentSegmentIndex + delta;
        if (nextIndex < 0) {
            moveSequence(-1);
            return;
        }
        if (nextIndex >= readingPages.length) {
            moveSequence(1);
            return;
        }
        currentSegmentIndex = nextIndex;
        const units = readingPages[currentSegmentIndex]?.units || [];
        const activeUnit = delta > 0 ? units[0] : units[units.length - 1];
        currentRecordKey = activeUnit?.key || currentRecordKey;
        currentRecordPage = activeUnit?.fragmentIndex || 0;
        renderActiveReadingPage();
        saveReadingLocation();
    }

    function openNumberedItem(recordKey) {
        const unit = readingUnits.find(entry => entry.key === recordKey);
        if (!unit) return;
        currentRecordKey = recordKey;
        currentRecordPage = 0;
        if (readingMode === 'continuous') {
            currentSegmentIndex = 0;
            renderActiveReadingPage({ scrollToRecord: true });
        } else {
            const pageIndex = readingPages.findIndex(page => page.units.some(entry => entry.key === recordKey));
            currentSegmentIndex = Math.max(0, pageIndex);
            const firstOccurrence = readingPages[currentSegmentIndex]?.units.find(entry => entry.key === recordKey);
            currentRecordPage = firstOccurrence?.fragmentIndex || 0;
            renderActiveReadingPage();
        }
        byId('reading-numbered-navigator').open = false;
        saveReadingLocation();
    }

    function markCurrentNumberedItemComplete() {
        if (!currentRecordKey) return;
        const complete = !progress().numberedItems?.[currentRecordKey]?.completed;
        progressStore.setReadingNumberedItemStatus(currentRecordKey, complete);
        updateReadingPaginationControls();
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
    byId('reading-segment-previous').addEventListener('click', () => moveReadingSegment(-1));
    byId('reading-segment-next').addEventListener('click', () => moveReadingSegment(1));
    byId('reading-numbered-complete').addEventListener('click', markCurrentNumberedItemComplete);
    document.querySelectorAll('[data-reading-mode]').forEach(button => {
        button.addEventListener('click', () => {
            const mode = button.dataset.readingMode;
            if (!['paginated', 'continuous'].includes(mode) || mode === readingMode) return;
            const preferredKey = currentRecordKey;
            const preferredRecordPage = currentRecordPage;
            const preferredPageIndex = currentSegmentIndex;
            readingMode = mode;
            progressStore.setReadingPreference('readingMode', mode);
            byId('reading-workspace').dataset.readingMode = mode;
            rebuildReadingPages({ preferredKey, preferredRecordPage, preferredPageIndex });
        });
    });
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
    byId('reading-toc-toggle').addEventListener('click', () => {
        const panel = byId('reading-toc-panel');
        panel.hidden = !panel.hidden;
        workspace.classList.toggle('has-open-toc', !panel.hidden);
        byId('reading-toc-toggle').setAttribute('aria-expanded', String(!panel.hidden));
        if (!panel.hidden) {
            panel.querySelector('.reading-toc-item.is-current')?.scrollIntoView({ block: 'nearest' });
        }
    });
    const closeContents = () => {
        byId('reading-toc-panel').hidden = true;
        workspace.classList.remove('has-open-toc');
        byId('reading-toc-toggle').setAttribute('aria-expanded', 'false');
        byId('reading-toc-toggle').focus();
    };
    byId('reading-toc-close').addEventListener('click', closeContents);
    byId('reading-harakat-toggle').addEventListener('click', () => {
        if (!selectedItem) return;
        const mode = progress().preferences.vowelMode === 'full' ? 'original' : 'full';
        const scrollTop = byId('reading-reconstructed-content').scrollTop;
        progressStore.setReadingPreference('vowelMode', mode);
        byId('reading-reconstructed-content').querySelectorAll('[data-reading-arabic]').forEach(paragraph => {
            paragraph.textContent = mode === 'full' ? paragraph.dataset.fullText : paragraph.dataset.originalText;
        });
        setPressed(byId('reading-harakat-toggle'), mode === 'full');
        byId('reading-harakat-toggle').setAttribute('aria-label', mode === 'full' ? 'Show original textbook vowelization' : 'Show full harakat');
        byId('reading-harakat-toggle').title = mode === 'full' ? 'Show original textbook vowelization' : 'Show full harakat';
        rebuildReadingPages({ preferredKey: currentRecordKey, preferredRecordPage: currentRecordPage, preferredPageIndex: currentSegmentIndex, scrollTop });
    });
    byId('reading-translation-toggle').addEventListener('click', () => {
        const details = [...byId('reading-reconstructed-content').querySelectorAll('[data-reading-translation]')];
        translationMode = !(details.length && details.every(item => item.open));
        progressStore.setReadingPreference('showTranslations', translationMode);
        rebuildReadingPages({ preferredKey: currentRecordKey, preferredRecordPage: currentRecordPage, preferredPageIndex: currentSegmentIndex });
        const updatedDetails = [...byId('reading-reconstructed-content').querySelectorAll('[data-reading-translation]')];
        updatedDetails.forEach(item => { item.open = translationMode; });
        setPressed(byId('reading-translation-toggle'), translationMode && details.length > 0);
        byId('reading-translation-toggle').setAttribute('aria-label', translationMode ? 'Hide all translations' : 'Show all translations');
        byId('reading-translation-toggle').title = translationMode ? 'Hide all translations' : 'Show all translations';
    });
    byId('reading-reconstructed-content').addEventListener('toggle', event => {
        if (!event.target.matches('[data-reading-translation]')) return;
        const details = [...byId('reading-reconstructed-content').querySelectorAll('[data-reading-translation]')];
        const allOpen = details.length > 0 && details.every(item => item.open);
        setPressed(byId('reading-translation-toggle'), allOpen);
        byId('reading-translation-toggle').setAttribute('aria-label', allOpen ? 'Hide all translations' : 'Show all translations');
        byId('reading-translation-toggle').title = allOpen ? 'Hide all translations' : 'Show all translations';
        if (translationMode !== allOpen) {
            translationMode = allOpen;
            progressStore.setReadingPreference('showTranslations', allOpen);
        }
    }, true);
    const adjustFontSize = delta => {
        const current = progress().preferences.fontScale || 1;
        const next = Math.round(Math.max(0.85, Math.min(1.6, current + delta)) * 100) / 100;
        progressStore.setReadingPreference('fontScale', next);
        byId('reading-content-stage').style.setProperty('--reading-font-scale', next);
        byId('reading-font-smaller').disabled = next <= 0.85;
        byId('reading-font-larger').disabled = next >= 1.6;
        rebuildReadingPages({
            preferredKey: currentRecordKey,
            preferredRecordPage: currentRecordPage,
            preferredPageIndex: currentSegmentIndex,
            scrollTop: byId('reading-reconstructed-content').scrollTop
        });
    };
    byId('reading-font-smaller').addEventListener('click', () => adjustFontSize(-0.1));
    byId('reading-font-larger').addEventListener('click', () => adjustFontSize(0.1));
    document.querySelectorAll('[data-reading-appearance]').forEach(button => {
        button.addEventListener('click', () => {
            const appearance = button.dataset.readingAppearance;
            progressStore.setReadingPreference('appearance', appearance);
            workspace.dataset.appearance = appearance;
            document.querySelectorAll('[data-reading-appearance]').forEach(option => {
                option.setAttribute('aria-pressed', String(option === button));
            });
            button.closest('details')?.removeAttribute('open');
        });
    });
    byId('reading-focus-toggle').addEventListener('click', () => {
        const focus = !document.body.classList.contains('reading-focus-mode');
        document.body.classList.toggle('reading-focus-mode', focus);
        syncReadingStickyOffset();
        byId('reading-focus-toggle').setAttribute('aria-pressed', String(focus));
        byId('reading-focus-toggle').setAttribute('aria-label', focus ? 'Exit focus mode' : 'Enter focus mode');
        byId('reading-focus-toggle').title = focus ? 'Exit focus mode' : 'Focus mode';
        byId('reading-focus-toggle').querySelector('.reading-control-label').textContent = focus ? 'Exit Focus' : 'Focus';
        if (!focus) byId('reading-focus-toggle').focus();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            const target = event.target;
            const typing = target instanceof HTMLElement && (
                target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY|A)$/.test(target.tagName)
            );
            if (typing || !selectedItem || workspace.hidden || event.altKey || event.ctrlKey || event.metaKey) return;
            event.preventDefault();
            moveReadingSegment(event.key === 'ArrowRight' ? 1 : -1);
            return;
        }
        if (event.key !== 'Escape') return;
        if (document.body.classList.contains('reading-focus-mode')) {
            document.body.classList.remove('reading-focus-mode');
            syncReadingStickyOffset();
            setPressed(byId('reading-focus-toggle'), false);
            byId('reading-focus-toggle').setAttribute('aria-label', 'Enter focus mode');
            byId('reading-focus-toggle').querySelector('.reading-control-label').textContent = 'Focus';
            byId('reading-focus-toggle').focus();
        } else if (!byId('reading-toc-panel').hidden) {
            closeContents();
        }
    });

    let swipeStart = null;
    const readingStage = byId('reading-content-stage');
    readingStage.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'touch' && window.innerWidth > 900) return;
        if (event.target.closest('button, a, summary, details, iframe')) return;
        swipeStart = { x: event.clientX, y: event.clientY };
    }, { passive: true });
    readingStage.addEventListener('pointerup', event => {
        if (!swipeStart) return;
        const deltaX = event.clientX - swipeStart.x;
        const deltaY = event.clientY - swipeStart.y;
        swipeStart = null;
        if (Math.abs(deltaX) < 54 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
        moveReadingSegment(deltaX < 0 ? 1 : -1);
    }, { passive: true });
    readingStage.addEventListener('pointercancel', () => { swipeStart = null; }, { passive: true });

    const persistReadingScroll = () => {
        if (!selectedItem || workspace.hidden) return;
        const pageTop = workspace.getBoundingClientRect().top + window.scrollY;
        const stickyHeight = document.body.classList.contains('reading-focus-mode')
            ? 0
            : document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
        const scrollTop = Math.max(0, window.scrollY + stickyHeight + 12 - pageTop);
        if (readingLocationSaveTimer) clearTimeout(readingLocationSaveTimer);
        const itemId = selectedItem.id;
        scrollSaveTimer = setTimeout(() => progressStore.setReadingScrollPosition(itemId, scrollTop), 180);
        persistCurrentReadingLocation();
    };

    const persistCurrentReadingLocation = () => {
        if (!selectedItem || workspace.hidden || !currentRecordKey) return;
        if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
        const itemId = selectedItem.id;
        const position = {
            recordKey: currentRecordKey,
            pageIndex: currentSegmentIndex,
            recordPage: currentRecordPage,
            scrollTop: byId('reading-reconstructed-content').scrollTop
        };
        readingLocationSaveTimer = setTimeout(() => progressStore.setReadingLocation(itemId, position), 180);
    };

    const syncContinuousReadingLocation = () => {
        if (readingMode !== 'continuous' || workspace.hidden || !readingUnits.length) return;
        const stickyBottom = Math.max(
            byId('reading-tools').getBoundingClientRect().bottom,
            byId('reading-pagination-toolbar').getBoundingClientRect().bottom
        );
        const candidates = [...byId('reading-reconstructed-content').querySelectorAll('[data-reading-record-key]')];
        const visible = candidates.find(record => record.getBoundingClientRect().bottom > stickyBottom + 4);
        const key = visible?.dataset.readingRecordKey;
        if (!key || key === currentRecordKey) return;
        currentRecordKey = key;
        currentRecordPage = 0;
        updateReadingPaginationControls();
        persistCurrentReadingLocation();
    };

    const flushReadingScroll = () => {
        if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
        if (readingLocationSaveTimer) clearTimeout(readingLocationSaveTimer);
        if (!selectedItem || workspace.hidden) return;
        const pageTop = workspace.getBoundingClientRect().top + window.scrollY;
        const stickyHeight = document.body.classList.contains('reading-focus-mode')
            ? 0
            : document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
        progressStore.setReadingScrollPosition(selectedItem.id, Math.max(0, window.scrollY + stickyHeight + 12 - pageTop));
        if (currentRecordKey) {
            progressStore.setReadingLocation(selectedItem.id, {
                recordKey: currentRecordKey,
                pageIndex: currentSegmentIndex,
                recordPage: currentRecordPage,
                scrollTop: byId('reading-reconstructed-content').scrollTop
            });
        }
    };
    window.addEventListener('scroll', persistReadingScroll, { passive: true });
    window.addEventListener('scroll', syncContinuousReadingLocation, { passive: true });
    byId('reading-reconstructed-content').addEventListener('scroll', persistCurrentReadingLocation, { passive: true });
    window.addEventListener('pagehide', flushReadingScroll);
    window.addEventListener('resize', () => {
        syncReadingStickyOffset();
        if (repaginateTimer) clearTimeout(repaginateTimer);
        repaginateTimer = setTimeout(() => {
            if (!selectedItem || workspace.hidden || readingMode !== 'paginated' || !readingData) return;
            rebuildReadingPages({
                preferredKey: currentRecordKey,
                preferredRecordPage: currentRecordPage,
                preferredPageIndex: currentSegmentIndex,
                scrollTop: byId('reading-reconstructed-content').scrollTop
            });
        }, 120);
    }, { passive: true });
    window.addEventListener('hashchange', () => {
        let route = '';
        try { route = decodeURIComponent(location.hash.slice(1).split('/')[0]); } catch { /* Ignore malformed routes. */ }
        if (route !== 'reading' && document.body.classList.contains('reading-focus-mode')) {
            document.body.classList.remove('reading-focus-mode');
            syncReadingStickyOffset();
        }
    });

    return {
        onEnter(subRoute) {
            document.body.classList.remove('reading-focus-mode');
            syncReadingStickyOffset();
            byId('reading-toc-panel').hidden = true;
            workspace.classList.remove('has-open-toc');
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
