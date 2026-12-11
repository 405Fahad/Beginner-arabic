import { byId, el } from '../utils/dom.js';
import { createDictionaryStore } from '../dictionary/store.js';
import { cleanRootLetter } from '../utils/text.js';

const ARABIC_RE = /[\p{Script=Arabic}]/u;
function textValue(value) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string' || typeof value === 'number') return String(value);
    try { return JSON.stringify(value, null, 2); } catch { return String(value); }
}

function makeEntryButton(entry, onSelect, detail = '') {
    const button = el('button', { className: 'dictionary-result', attrs: { type: 'button' } },
        el('span', { className: 'dictionary-result-arabic font-arabic', text: entry.headword, attrs: { lang: 'ar', dir: 'rtl' } }),
        el('span', { className: 'dictionary-result-copy' },
            el('strong', { text: entry.transliteration || 'Original transliteration not supplied' }),
            el('small', { text: detail || (entry.root ? `Root · ${entry.root}` : 'Root not supplied in this source') })
        ),
        el('i', { className: 'fa-solid fa-arrow-up-right-from-square', attrs: { 'aria-hidden': 'true' } })
    );
    button.addEventListener('click', () => onSelect(entry));
    return button;
}

function structuredList(container, value, emptyText) {
    container.replaceChildren();
    if (!value || (Array.isArray(value) && !value.length)) {
        container.append(el('p', { className: 'dictionary-tab-empty', text: emptyText }));
        return;
    }
    const pre = el('pre', { className: 'dictionary-original-text', text: textValue(value) });
    container.append(pre);
}

export function initDictionarySection({ sarfTools, onOpenEntry }) {
    const store = createDictionaryStore();
    const panel = byId('mode-dictionary');
    const searchForm = byId('dictionary-search-form');
    const searchInput = byId('dictionary-search-input');
    const suggestions = byId('dictionary-suggestions');
    const searchStatus = byId('dictionary-search-status');
    const entryView = byId('dictionary-entry');
    const emptyView = byId('dictionary-empty');
    const importForm = byId('dictionary-import-form');
    const fileInput = byId('dictionary-file');
    const editionInput = byId('dictionary-edition');
    const importStatus = byId('dictionary-import-status');
    const datasetStatus = byId('dictionary-dataset-status');
    const browseRoots = byId('dictionary-root-list');
    const historyList = byId('dictionary-history-list');
    const bookmarkList = byId('dictionary-bookmark-list');
    const sourceLabel = byId('dictionary-source-label');
    const quickDialog = byId('dictionary-quick-dialog');
    const quickContent = byId('dictionary-quick-content');
    const quickStatus = byId('dictionary-quick-status');
    const selectionButton = byId('dictionary-selection-lookup');
    const tabButtons = [...document.querySelectorAll('[data-dictionary-tab]')];
    const tabPanels = [...document.querySelectorAll('[data-dictionary-panel]')];

    if (!panel || !searchForm || !searchInput || !entryView || !emptyView) return { onEnter() {}, searchGlobal: async () => [], lookup() {} };

    let activeEntry = null;
    let localEntries = [];
    let lookupReturnFocus = null;
    let suggestionSequence = 0;
    let bookmarkStateSequence = 0;
    let activeTab = 'hans-wehr';
    let sarfPatterns = null;
    let datasetLoaded = false;
    let rootBrowseLoaded = false;

    function setTab(tabName) {
        activeTab = tabName;
        tabButtons.forEach(button => {
            const selected = button.dataset.dictionaryTab === tabName;
            button.setAttribute('aria-selected', String(selected));
            button.tabIndex = selected ? 0 : -1;
        });
        tabPanels.forEach(content => { content.hidden = content.dataset.dictionaryPanel !== tabName; });
        byId('dictionary-sarf-controls').hidden = !tabName.startsWith('sarf-');
        if (tabName === 'sarf-kabir' || tabName === 'sarf-sagheer') renderSarfTab(tabName);
    }

    function setDatasetStatus(metadata) {
        if (!metadata) {
            byId('dictionary-import-panel').open = true;
            datasetStatus.textContent = 'No dictionary file has been imported on this device.';
            sourceLabel.textContent = 'Local import required';
            return;
        }
        byId('dictionary-import-panel').open = false;
        const edition = metadata.edition || 'Edition not stated';
        datasetStatus.textContent = `${metadata.entryCount.toLocaleString()} entries · ${metadata.source || 'Local file'} · ${edition}. Imported ${new Date(metadata.importedAt).toLocaleDateString()}.`;
        sourceLabel.textContent = edition;
    }

    function showEmpty(message = 'Import a dictionary file on this device to begin.') {
        activeEntry = null;
        entryView.hidden = true;
        emptyView.hidden = false;
        emptyView.querySelector('[data-dictionary-empty-message]').textContent = message;
    }

    function setStructuredEntry(entry) {
        const rootEl = byId('dictionary-entry-root');
        const headwordEl = byId('dictionary-entry-headword');
        const translitEl = byId('dictionary-entry-transliteration');
        rootEl.textContent = entry.root || 'Root not supplied';
        rootEl.classList.toggle('is-unavailable', !entry.root);
        headwordEl.textContent = entry.headword;
        translitEl.textContent = entry.transliteration || 'Original transliteration not supplied';
        byId('dictionary-entry-number').textContent = entry.printedEntryNumber ? `Entry ${entry.printedEntryNumber}` : `Source ID ${entry.sourceId}`;
        byId('dictionary-original-text').textContent = entry.originalText;
        byId('dictionary-original-text').setAttribute('lang', 'en');
        byId('dictionary-original-text').dir = 'auto';
        byId('dictionary-bookmark-toggle').setAttribute('aria-pressed', 'false');
        byId('dictionary-bookmark-toggle').innerHTML = '<i class="fa-regular fa-bookmark" aria-hidden="true"></i><span>Bookmark</span>';
        byId('dictionary-source-note').textContent = entry.sourceReference
            ? `Source reference supplied with this file: ${entry.sourceReference}`
            : 'The imported file does not identify a print page or source location for this entry.';
        structuredList(byId('dictionary-verb-form-data'), entry.verbForms, 'This import does not include separately structured verb-form data. The unaltered entry remains available in Hans Wehr.');
        structuredList(byId('dictionary-derived-word-data'), entry.derivedWords, 'This import does not include separately structured derivative data. The unaltered entry remains available in Hans Wehr.');
        entryView.hidden = false;
        emptyView.hidden = true;
        updateBookmarkState(entry.id);
        setTab('hans-wehr');
        renderRootControls(entry);
    }

    function paintBookmarkButton(saved) {
        const button = byId('dictionary-bookmark-toggle');
        button.setAttribute('aria-pressed', String(saved));
        button.innerHTML = saved
            ? '<i class="fa-solid fa-bookmark" aria-hidden="true"></i><span>Bookmarked</span>'
            : '<i class="fa-regular fa-bookmark" aria-hidden="true"></i><span>Bookmark</span>';
    }

    async function updateBookmarkState(id) {
        const sequence = ++bookmarkStateSequence;
        let bookmarks;
        try { bookmarks = await store.bookmarks(); }
        catch { return; }
        if (sequence !== bookmarkStateSequence || !activeEntry || activeEntry.id !== id) return;
        const saved = bookmarks.some(entry => entry.id === id);
        paintBookmarkButton(saved);
    }

    async function renderRootControls(entry) {
        let roots;
        try { roots = await store.getRoots(); }
        catch { byId('dictionary-root-navigation').hidden = true; return; }
        const rootIndex = roots.findIndex(root => root.normalized === entry.rootNormalized);
        const rootNav = byId('dictionary-root-navigation');
        const previous = byId('dictionary-root-previous');
        const next = byId('dictionary-root-next');
        if (entry.root && rootIndex >= 0) {
            rootNav.hidden = false;
            byId('dictionary-root-position').textContent = `${rootIndex + 1} / ${roots.length} roots`;
            previous.disabled = rootIndex === 0;
            next.disabled = rootIndex === roots.length - 1;
            previous.onclick = () => openRoot(roots[rootIndex - 1]);
            next.onclick = () => openRoot(roots[rootIndex + 1]);
        } else {
            rootNav.hidden = true;
        }
    }

    async function openRoot(root) {
        if (!root) return;
        const entries = await store.getEntriesForRoot(root.display);
        if (entries[0]) showEntry(entries[0]);
    }

    async function refreshSavedLists() {
        if (!historyList || !bookmarkList) return;
        let history;
        let bookmarks;
        try { [history, bookmarks] = await Promise.all([store.history(), store.bookmarks()]); }
        catch {
            historyList.replaceChildren(el('p', { className: 'dictionary-aside-empty', text: 'Local browser storage is unavailable.' }));
            bookmarkList.replaceChildren(el('p', { className: 'dictionary-aside-empty', text: 'Local browser storage is unavailable.' }));
            return;
        }
        historyList.replaceChildren();
        history.slice(0, 8).forEach(item => {
            const button = el('button', { className: 'dictionary-history-item', text: item.query });
            button.type = 'button';
            button.addEventListener('click', () => submitSearch(item.query));
            historyList.append(button);
        });
        if (!history.length) historyList.append(el('p', { className: 'dictionary-aside-empty', text: 'Search history stays on this device.' }));
        bookmarkList.replaceChildren();
        bookmarks.forEach(entry => bookmarkList.append(makeEntryButton(entry, showEntry, 'Bookmarked entry')));
        if (!bookmarks.length) bookmarkList.append(el('p', { className: 'dictionary-aside-empty', text: 'Your saved entries will appear here.' }));
    }

    async function renderRoots() {
        if (rootBrowseLoaded) return;
        let roots;
        try { roots = await store.getRoots(); }
        catch { browseRoots.replaceChildren(el('p', { className: 'dictionary-aside-empty', text: 'Local browser storage is unavailable.' })); return; }
        if (!roots.length) {
            rootBrowseLoaded = true;
            browseRoots.replaceChildren();
            browseRoots.append(el('p', { className: 'dictionary-aside-empty', text: 'Root browsing is available when the imported source provides root fields.' }));
            return;
        }
        const initials = [...new Set(roots.map(root => Array.from(root.normalized)[0]).filter(Boolean))];
        const letterList = el('div', { className: 'dictionary-root-letter-list', attrs: { role: 'group', 'aria-label': 'Choose a root initial' } });
        const rootList = el('div', { className: 'dictionary-root-list-content' });
        const chooseLetter = letter => {
            letterList.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.textContent === letter)));
            const rootsForLetter = roots.filter(root => Array.from(root.normalized)[0] === letter);
            rootList.replaceChildren(...rootsForLetter.map(root => {
                const button = el('button', { className: 'dictionary-root-chip font-arabic', text: root.display, attrs: { type: 'button', lang: 'ar', dir: 'rtl' } });
                button.addEventListener('click', () => openRoot(root));
                return button;
            }));
        };
        initials.forEach(letter => {
            const button = el('button', { className: 'dictionary-root-letter font-arabic', text: letter, attrs: { type: 'button', lang: 'ar', dir: 'rtl', 'aria-pressed': 'false' } });
            button.addEventListener('click', () => chooseLetter(letter));
            letterList.append(button);
        });
        rootBrowseLoaded = true;
        browseRoots.replaceChildren(letterList, rootList);
        chooseLetter(initials[0]);
    }

    async function refreshDataset() {
        try {
            const metadata = await store.metadata();
            setDatasetStatus(metadata);
            // The local file is indexed only after it has been imported into IndexedDB.
            localEntries = metadata ? await store.allEntries() : [];
            datasetLoaded = true;
            rootBrowseLoaded = false;
            browseRoots.replaceChildren();
            await refreshSavedLists();
            if (!metadata) showEmpty();
        } catch (error) {
            datasetLoaded = true;
            localEntries = [];
            setDatasetStatus(null);
            importStatus.textContent = error.message || 'Local dictionary storage is unavailable in this browser.';
            showEmpty('This browser could not open local dictionary storage. Your other study tools remain available.');
        }
    }

    async function showEntry(entry, { keepSuggestions = false } = {}) {
        activeEntry = entry;
        setStructuredEntry(entry);
        if (searchInput.value !== entry.headword) searchInput.value = entry.headword;
        if (!keepSuggestions) {
            suggestions.replaceChildren();
            suggestions.hidden = true;
            searchStatus.textContent = `Showing original entry · ${entry.headword}`;
        }
        await refreshSavedLists();
    }

    async function showSuggestions(query, target = suggestions) {
        const sequence = ++suggestionSequence;
        target.replaceChildren();
        let matches;
        try { matches = await store.search(query, 8); }
        catch {
            if (target === suggestions) {
                target.hidden = false;
                target.append(el('p', { className: 'dictionary-no-results', text: 'Local dictionary storage is unavailable in this browser.' }));
            }
            return [];
        }
        if (sequence !== suggestionSequence) return matches;
        if (!matches.length) {
            if (target === suggestions) {
                target.hidden = false;
                target.append(el('p', { className: 'dictionary-no-results', text: 'No exact or indexed match in the local file. Try the root, Arabic headword, transliteration, or an English word.' }));
            }
            return matches;
        }
        matches.forEach(entry => target.append(makeEntryButton(entry, target === quickContent ? entry => showQuickEntry(entry) : showEntry)));
        if (target === suggestions) target.hidden = false;
        return matches;
    }

    async function submitSearch(query) {
        const value = String(query || '').trim();
        if (!value) return;
        searchInput.value = value;
        let matches;
        try {
            await store.rememberSearch(value);
            matches = await store.search(value, 8);
        } catch {
            suggestions.hidden = false;
            suggestions.replaceChildren(el('p', { className: 'dictionary-no-results', text: 'Local dictionary storage is unavailable in this browser.' }));
            searchStatus.textContent = 'Could not search the local file.';
            return;
        }
        suggestions.replaceChildren();
        if (matches.length) {
            matches.forEach(entry => suggestions.append(makeEntryButton(entry, showEntry)));
            suggestions.hidden = false;
            await showEntry(matches[0], { keepSuggestions: true });
            searchStatus.textContent = `${matches.length} local match${matches.length === 1 ? '' : 'es'} · select a suggestion to change entries.`;
        } else {
            suggestions.hidden = false;
            suggestions.append(el('p', { className: 'dictionary-no-results', text: 'No match was found in the imported local file. Check spelling or try a root, transliteration, or English definition word.' }));
            searchStatus.textContent = 'No local match found.';
        }
        await refreshSavedLists();
    }

    async function renderSarfTab(tabName) {
        const output = byId(tabName === 'sarf-kabir' ? 'dictionary-sarf-kabir-output' : 'dictionary-sarf-sagheer-output');
        const typeSelect = byId('dictionary-sarf-type');
        const patternSelect = byId('dictionary-sarf-pattern');
        const rootInput = byId('dictionary-sarf-root');
        if (!sarfTools || !output || !typeSelect || !patternSelect || !rootInput) return;
        if (!sarfPatterns) {
            try {
                sarfPatterns = await sarfTools.patterns();
                const typeGroups = new Map();
                sarfPatterns.forEach(pattern => {
                    if (!typeGroups.has(pattern.typeId)) typeGroups.set(pattern.typeId, { name: pattern.type?.transliterated || pattern.typeId, patterns: [] });
                    typeGroups.get(pattern.typeId).patterns.push(pattern);
                });
                [...typeGroups.entries()].forEach(([value, group]) => typeSelect.add(new Option(group.name, value)));
                typeSelect.addEventListener('change', populateSarfPatterns);
                populateSarfPatterns();
            } catch (error) {
                output.textContent = 'The Sarf generator is unavailable right now.';
                return;
            }
        }
        const root = activeEntry?.root || '';
        rootInput.value = root;
        byId('dictionary-sarf-generate').onclick = async () => {
            const letters = Array.from(cleanRootLetter(rootInput.value).replace(/\s/g, ''));
            const result = await sarfTools.renderForRoot({
                rootLetters: letters,
                typeId: typeSelect.value,
                formId: patternSelect.value,
                tableType: tabName === 'sarf-kabir' ? 'kabir' : 'saghir',
                target: output
            });
            if (!result.ok) output.textContent = result.error;
        };
        byId('dictionary-sarf-generate').textContent = tabName === 'sarf-kabir' ? 'Generate Sarf Kabir' : 'Generate Sarf Sagheer';
        output.replaceChildren();
    }

    function populateSarfPatterns() {
        if (!sarfPatterns) return;
        const typeId = byId('dictionary-sarf-type').value;
        const options = sarfPatterns.filter(item => item.typeId === typeId)
            .map(item => new Option(`${item.form?.number ?? ''} · ${item.title || item.form?.transliterated || ''}`, item.formId));
        byId('dictionary-sarf-pattern').replaceChildren(...options);
    }

    async function showQuickEntry(entry) {
        quickContent.replaceChildren();
        byId('dictionary-quick-title').textContent = entry.transliteration || entry.headword;
        const header = el('div', { className: 'dictionary-quick-entry-heading' },
            el('span', { className: 'dictionary-quick-root font-arabic', text: entry.root || 'Root not supplied', attrs: { lang: 'ar', dir: 'rtl' } }),
            el('span', { className: 'dictionary-quick-word font-arabic', text: entry.headword, attrs: { lang: 'ar', dir: 'rtl' } }),
            el('span', { text: entry.transliteration })
        );
        const excerpt = entry.originalText.length > 440 ? `${entry.originalText.slice(0, 440)}…` : entry.originalText;
        const text = el('pre', { className: 'dictionary-quick-definition', text: excerpt });
        const openButton = el('button', { className: 'primary-button', text: 'Open complete original entry', attrs: { type: 'button' } });
        openButton.addEventListener('click', () => {
            quickDialog.close();
            onOpenEntry?.(entry.id);
        });
        quickContent.append(header, text, openButton);
        quickStatus.textContent = 'Local dictionary result. The entry text is shown exactly as supplied by the imported file.';
    }

    async function lookup(query, { focus = null } = {}) {
        const value = String(query || '').trim().slice(0, 100);
        if (!value || !quickDialog) return;
        lookupReturnFocus = focus || document.activeElement;
        quickContent.replaceChildren();
        if (!datasetLoaded) await refreshDataset();
        if (!localEntries.length) {
            quickStatus.textContent = 'Import a dictionary file on this device to use contextual lookup.';
        } else {
            quickStatus.textContent = `Searching this device for “${value}”…`;
            const matches = await showSuggestions(value, quickContent);
            if (!matches.length) quickContent.replaceChildren(el('p', { className: 'dictionary-no-results', text: 'No local dictionary match. Try a root or another word from the passage.' }));
            else if (matches.length === 1) await showQuickEntry(matches[0]);
            else quickStatus.textContent = `${matches.length} possible local entries. Select one to see its source text.`;
        }
        quickDialog.showModal();
    }

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim();
        if (!query) {
            suggestions.replaceChildren();
            suggestions.hidden = true;
            searchStatus.textContent = 'Search the local source by Arabic, root, transliteration, or English definition.';
            return;
        }
        showSuggestions(query).then(matches => {
            if (matches?.length) searchStatus.textContent = `${matches.length} local suggestion${matches.length === 1 ? '' : 's'}.`;
        });
    });
    searchForm.addEventListener('submit', event => { event.preventDefault(); submitSearch(searchInput.value); });
    byId('dictionary-search-clear').addEventListener('click', () => {
        searchInput.value = '';
        suggestions.replaceChildren();
        suggestions.hidden = true;
        showEmpty();
        searchStatus.textContent = 'Search the local source by Arabic, root, transliteration, or English definition.';
        searchInput.focus();
    });
    importForm.addEventListener('submit', async event => {
        event.preventDefault();
        const file = fileInput.files?.[0];
        if (!file) {
            importStatus.textContent = 'Choose a local dictionary file first.';
            return;
        }
        const button = importForm.querySelector('[type="submit"]');
        button.disabled = true;
        importStatus.textContent = 'Reading and indexing this file on your device…';
        try {
            const result = await store.importFile(file, editionInput.value);
            importStatus.textContent = `Imported ${result.entryCount.toLocaleString()} entries and ${result.rootCount.toLocaleString()} supplied roots. The local dataset has been replaced.`;
            searchInput.value = '';
            await refreshDataset();
            showEmpty('Your local dictionary is ready. Search by Arabic headword, supplied root, transliteration, or English definition.');
        } catch (error) {
            importStatus.textContent = error.message || 'The local file could not be imported. No success was recorded.';
        } finally {
            button.disabled = false;
        }
    });
    byId('dictionary-clear-local').addEventListener('click', async () => {
        await store.clear();
        localEntries = [];
        importStatus.textContent = 'The dictionary copy, bookmarks, and search history were removed from this device.';
        await refreshDataset();
    });
    byId('dictionary-bookmark-toggle').addEventListener('click', async () => {
        if (!activeEntry) return;
        const entryId = activeEntry.id;
        const desiredState = byId('dictionary-bookmark-toggle').getAttribute('aria-pressed') !== 'true';
        bookmarkStateSequence += 1;
        paintBookmarkButton(desiredState);
        let saved;
        try { saved = await store.toggleBookmark(entryId); }
        catch {
            if (activeEntry?.id === entryId) paintBookmarkButton(!desiredState);
            importStatus.textContent = 'Could not save this bookmark in browser storage.';
            return;
        }
        bookmarkStateSequence += 1;
        if (activeEntry?.id === entryId) paintBookmarkButton(saved);
        await refreshSavedLists();
    });
    byId('dictionary-root-browse-toggle').addEventListener('click', event => {
        const expanded = event.currentTarget.getAttribute('aria-expanded') === 'true';
        event.currentTarget.setAttribute('aria-expanded', String(!expanded));
        browseRoots.hidden = expanded;
        if (!expanded) renderRoots();
    });
    tabButtons.forEach((button, index) => {
        button.addEventListener('click', () => setTab(button.dataset.dictionaryTab));
        button.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            const next = (index + (event.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length;
            tabButtons[next].focus();
            setTab(tabButtons[next].dataset.dictionaryTab);
        });
    });
    byId('dictionary-quick-close').addEventListener('click', () => quickDialog.close());
    quickDialog.addEventListener('click', event => { if (event.target === quickDialog) quickDialog.close(); });
    quickDialog.addEventListener('close', () => lookupReturnFocus?.focus?.({ preventScroll: true }));
    document.addEventListener('pointerup', event => {
        if (event.target.closest('#dictionary-quick-dialog, #dictionary-selection-lookup, input, textarea, select, button, a')) return;
        window.setTimeout(() => {
            const selection = window.getSelection()?.toString().trim();
            if (!selection || selection.length > 100 || !/[\p{L}]/u.test(selection)) {
                selectionButton.hidden = true;
                return;
            }
            const range = window.getSelection().getRangeAt(0);
            const rect = range.getBoundingClientRect();
            selectionButton.hidden = false;
            selectionButton.style.left = `${Math.min(Math.max(12, rect.left + rect.width / 2), window.innerWidth - 168)}px`;
            selectionButton.style.top = `${Math.max(12, rect.top - 46)}px`;
            selectionButton.dataset.query = selection;
        }, 0);
    });
    document.addEventListener('pointerdown', event => {
        if (!event.target.closest('#dictionary-selection-lookup')) selectionButton.hidden = true;
    });
    selectionButton.addEventListener('click', () => lookup(selectionButton.dataset.query, { focus: selectionButton }));

    return {
        async onEnter(subRoute) {
            await refreshDataset();
            if (subRoute?.startsWith('entry:')) {
                try {
                    const entry = await store.getEntry(subRoute.slice('entry:'.length));
                    if (entry) await showEntry(entry);
                    else showEmpty('That entry is not in the dictionary file currently imported on this device.');
                } catch { showEmpty('Local dictionary storage is unavailable in this browser.'); }
            } else if (subRoute?.startsWith('search:')) {
                const query = subRoute.slice('search:'.length);
                searchInput.value = query;
                await submitSearch(query);
            }
        },
        async searchGlobal(query) {
            try {
                if (!datasetLoaded) await refreshDataset();
                if (!localEntries.length) return [];
            } catch { return []; }
            let matches;
            try { matches = await store.search(query, 6); }
            catch { return []; }
            return matches.map(entry => ({
                title: entry.transliteration || entry.headword,
                arabic: entry.headword,
                detail: entry.root ? `Hans Wehr · root ${entry.root}` : 'Hans Wehr · local imported source',
                view: 'dictionary',
                subRoute: `entry:${entry.id}`,
                icon: 'fa-book',
                score: entry.score
            }));
        },
        async lookup(query, options) { return lookup(query, options); }
    };
}
