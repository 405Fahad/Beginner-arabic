import { stripArabicDiacritics } from '../utils/text.js';

const DATABASE_NAME = 'arabic-study-center-hans-wehr-local';
const DATABASE_VERSION = 1;
const MAX_HISTORY = 24;

let databasePromise;
let cachedEntriesPromise;

function normalizeArabic(value) {
    return stripArabicDiacritics(String(value || ''))
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ـ/g, '')
        .replace(/[^\p{Script=Arabic}]/gu, '');
}

function normalizeText(value) {
    return String(value || '').normalize('NFC').toLocaleLowerCase().trim();
}

function normalizeRoot(value) {
    if (Array.isArray(value)) return value.map(item => String(item || '')).join('');
    if (value && typeof value === 'object') return Object.values(value).map(item => String(item || '')).join('');
    return String(value || '');
}

function openDatabase() {
    if (!('indexedDB' in window)) return Promise.reject(new Error('This browser does not support local dictionary storage.'));
    if (!databasePromise) {
        databasePromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
            request.onupgradeneeded = () => {
                const database = request.result;
                if (!database.objectStoreNames.contains('entries')) {
                    const entries = database.createObjectStore('entries', { keyPath: 'id' });
                    entries.createIndex('arabicNormalized', 'arabicNormalized');
                    entries.createIndex('rootNormalized', 'rootNormalized');
                }
                if (!database.objectStoreNames.contains('meta')) database.createObjectStore('meta', { keyPath: 'key' });
                if (!database.objectStoreNames.contains('bookmarks')) database.createObjectStore('bookmarks', { keyPath: 'id' });
                if (!database.objectStoreNames.contains('history')) database.createObjectStore('history', { keyPath: 'id' });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error || new Error('Could not open local dictionary storage.'));
            request.onblocked = () => reject(new Error('Close other Arabic Study Center tabs before upgrading dictionary storage.'));
        }).catch(error => {
            databasePromise = null;
            throw error;
        });
    }
    return databasePromise;
}

function requestValue(request) {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('Dictionary storage request failed.'));
    });
}

function transactionDone(transaction) {
    return new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error || new Error('Dictionary storage transaction failed.'));
        transaction.onabort = () => reject(transaction.error || new Error('Dictionary storage transaction was cancelled.'));
    });
}

function englishTextFrom(record) {
    const candidates = [
        record.originalText, record.entryText, record.content_en, record.english,
        record.en, record.content, record.definition, record.meaning, record.translation
    ];
    return candidates.find(value => typeof value === 'string' && value.length > 0) || '';
}

function normalizeEntry(record, index, usedIds) {
    if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
    const headword = record.arabic ?? record.arabic_word ?? record.headword ?? record.lemma ?? record.word ?? record.ar ?? '';
    const originalText = englishTextFrom(record);
    if (typeof headword !== 'string' || !headword.trim() || !originalText) return null;

    const sourceId = String(record.id ?? record.number ?? index + 1);
    let id = sourceId;
    if (usedIds.has(id)) id = `${sourceId}#${index + 1}`;
    while (usedIds.has(id)) id = `${id}#`;
    usedIds.add(id);

    const transliteration = String(record.translit ?? record.transliteration ?? '');
    const root = normalizeRoot(record.root ?? record.root_letters ?? record.radicals ?? record.rootLetters);
    const verbForms = record.verbForms ?? record.verb_forms ?? record.verb_forms_data ?? record.forms ?? null;
    const derivedWords = record.derivedWords ?? record.derived_words ?? record.derived ?? record.derivatives ?? null;
    return {
        id,
        sourceId,
        sourceOrder: index,
        headword,
        transliteration,
        root,
        rootNormalized: normalizeArabic(root),
        arabicNormalized: normalizeArabic(headword),
        transliterationNormalized: normalizeText(transliteration),
        englishNormalized: normalizeText(originalText),
        structuredArabicNormalized: normalizeArabic(`${JSON.stringify(verbForms || '')} ${JSON.stringify(derivedWords || '')}`),
        structuredTextNormalized: normalizeText(`${JSON.stringify(verbForms || '')} ${JSON.stringify(derivedWords || '')}`),
        originalText,
        verbForms,
        derivedWords,
        formNumber: record.formNumber ?? record.form_number ?? null,
        printedEntryNumber: record.number ?? record.entryNumber ?? null,
        sourceReference: record.sourceReference ?? record.source_reference ?? null
    };
}

function parseTextBlocks(text) {
    const marker = /^\[(\d+)\][ \t]*(.*)$/gm;
    const starts = [...text.matchAll(marker)];
    const records = [];
    starts.forEach((match, index) => {
        const blockStart = match.index;
        const bodyStart = blockStart + match[0].length;
        const blockEnd = starts[index + 1]?.index ?? text.length;
        const rawBody = text.slice(bodyStart, blockEnd).replace(/^\r?\n/, '');
        const header = match[2].trim();
        const transliterationMatch = header.match(/\s+\(([^()]*)\)\s*$/);
        const headword = transliterationMatch ? header.slice(0, transliterationMatch.index).trimEnd() : header;
        const transliteration = transliterationMatch?.[1] || '';
        const englishPrefix = rawBody.match(/^EN:[ \t]?/);
        const portuguesePrefix = rawBody.match(/^PT:[ \t]?/);
        if (portuguesePrefix && !englishPrefix) return;
        const originalText = englishPrefix ? rawBody.slice(englishPrefix[0].length) : rawBody;
        records.push({ id: match[1], number: match[1], arabic: headword, translit: transliteration, content: originalText, rawBlock: text.slice(blockStart, blockEnd) });
    });
    return records;
}

function parseYamlScalar(value) {
    const source = value.trim();
    if (!source) return '';
    if (source.startsWith('"')) {
        try { return JSON.parse(source); } catch { throw new Error('The YAML file has a malformed quoted value.'); }
    }
    if (source.startsWith("'")) {
        if (!source.endsWith("'")) throw new Error('The YAML file has an unterminated quoted value.');
        return source.slice(1, -1).replace(/''/g, "'");
    }
    if (source === 'null' || source === '~') return null;
    if (/^-?\d+$/.test(source)) return Number(source);
    return source;
}

function parseSimpleYaml(text) {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const records = [];
    let current = null;
    for (let index = 0; index < lines.length; index += 1) {
        const line = lines[index];
        const item = line.match(/^\s*-\s+([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
        const field = line.match(/^\s+([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
        if (item) {
            if (current) records.push(current);
            current = {};
            current[item[1]] = parseYamlScalar(item[2]);
            continue;
        }
        if (field && current) {
            const [, key, rawValue] = field;
            if (rawValue.trim() === '|' || rawValue.trim() === '>') {
                const block = [];
                while (index + 1 < lines.length && /^\s{4,}\S/.test(lines[index + 1])) {
                    block.push(lines[index + 1].replace(/^\s{4}/, ''));
                    index += 1;
                }
                current[key] = block.join(rawValue.trim() === '>' ? ' ' : '\n');
            } else current[key] = parseYamlScalar(rawValue);
        } else if (line.trim() && !['---', '...'].includes(line.trim()) && !line.trimStart().startsWith('#') && !/^\s*-\s*$/.test(line)) {
            throw new Error('This YAML export uses nested structures. Import the matching TXT or JSON export instead.');
        }
    }
    if (current) records.push(current);
    return records;
}

export async function parseDictionaryFile(file) {
    const text = await file.text();
    const extension = String(file.name || '').split('.').pop().toLocaleLowerCase();
    let records;
    let metadata = {};
    if (extension === 'jsonl' || extension === 'ndjson') {
        records = text.split(/\r?\n/).filter(line => line.trim()).map((line, index) => {
            try { return JSON.parse(line); } catch { throw new Error(`Could not read JSON line ${index + 1}.`); }
        });
    } else if (extension === 'json') {
        let payload;
        try { payload = JSON.parse(text); } catch { throw new Error('This JSON file is not valid.'); }
        records = Array.isArray(payload) ? payload : payload?.entries ?? payload?.words ?? payload?.dictionary;
        metadata = payload?.metadata || {};
    } else if (extension === 'yaml' || extension === 'yml') records = parseSimpleYaml(text);
    else if (extension === 'txt') records = parseTextBlocks(text);
    else throw new Error('Choose a Hans Wehr TXT, JSON, JSONL, or simple YAML export.');

    if (!Array.isArray(records) || !records.length) throw new Error('No English dictionary entries were found in that file.');
    const usedIds = new Set();
    const entries = records.map((record, index) => normalizeEntry(record, index, usedIds)).filter(Boolean);
    if (!entries.length) throw new Error('The file has no rows with an Arabic headword and an English entry string.');
    return { entries, metadata };
}

export function createDictionaryStore() {
    async function getDatabaseMetadata() {
        const database = await openDatabase();
        const transaction = database.transaction('meta', 'readonly');
        const result = await requestValue(transaction.objectStore('meta').get('dataset'));
        await transactionDone(transaction);
        return result || null;
    }

    async function loadEntries() {
        if (!cachedEntriesPromise) {
            cachedEntriesPromise = openDatabase().then(async database => {
                const transaction = database.transaction('entries', 'readonly');
                const rows = await requestValue(transaction.objectStore('entries').getAll());
                await transactionDone(transaction);
                return rows.sort((first, second) => first.sourceOrder - second.sourceOrder);
            }).catch(error => {
                cachedEntriesPromise = null;
                throw error;
            });
        }
        return cachedEntriesPromise;
    }

    return {
        async metadata() {
            return getDatabaseMetadata();
        },
        async importFile(file, edition = '') {
            const { entries, metadata } = await parseDictionaryFile(file);
            const database = await openDatabase();
            const transaction = database.transaction(['entries', 'meta', 'bookmarks', 'history'], 'readwrite');
            const entryStore = transaction.objectStore('entries');
            entryStore.clear();
            entries.forEach(entry => entryStore.put(entry));
            transaction.objectStore('bookmarks').clear();
            transaction.objectStore('history').clear();
            transaction.objectStore('meta').put({
                key: 'dataset',
                fileName: file.name || 'Local dictionary file',
                source: String(metadata.source || metadata.sourceName || file.name || 'Local file'),
                edition: String(edition || metadata.edition || metadata.sourceEdition || ''),
                importedAt: new Date().toISOString(),
                entryCount: entries.length
            });
            await transactionDone(transaction);
            cachedEntriesPromise = Promise.resolve(entries);
            return { entryCount: entries.length, rootCount: new Set(entries.map(entry => entry.rootNormalized).filter(Boolean)).size };
        },
        async clear() {
            const database = await openDatabase();
            const transaction = database.transaction(['entries', 'meta', 'bookmarks', 'history'], 'readwrite');
            transaction.objectStore('entries').clear();
            transaction.objectStore('meta').clear();
            transaction.objectStore('bookmarks').clear();
            transaction.objectStore('history').clear();
            await transactionDone(transaction);
            cachedEntriesPromise = Promise.resolve([]);
        },
        async search(query, limit = 30) {
            const arabicQuery = normalizeArabic(query);
            const textQuery = normalizeText(query);
            if (!arabicQuery && !textQuery) return [];
            const entries = await loadEntries();
            const matches = [];
            entries.forEach(entry => {
                let score = 0;
                if (arabicQuery) {
                    if (entry.arabicNormalized === arabicQuery) score = 120;
                    else if (entry.rootNormalized === arabicQuery) score = 112;
                    else if (entry.arabicNormalized.startsWith(arabicQuery)) score = 92;
                    else if (entry.rootNormalized.startsWith(arabicQuery)) score = 86;
                    else if (entry.arabicNormalized.includes(arabicQuery)) score = 66;
                    else if (entry.rootNormalized.includes(arabicQuery)) score = 62;
                    else if (entry.structuredArabicNormalized.includes(arabicQuery)) score = 52;
                }
                if (!score && textQuery) {
                    if (entry.transliterationNormalized === textQuery) score = 110;
                    else if (entry.transliterationNormalized.startsWith(textQuery)) score = 88;
                    else if (entry.englishNormalized.includes(textQuery)) score = 48;
                    else if (entry.structuredTextNormalized.includes(textQuery)) score = 40;
                    else if (entry.transliterationNormalized.includes(textQuery)) score = 42;
                }
                if (score) matches.push({ ...entry, score });
            });
            return matches.sort((first, second) => second.score - first.score || first.sourceOrder - second.sourceOrder).slice(0, limit);
        },
        async getEntry(id) {
            return (await loadEntries()).find(entry => entry.id === String(id)) || null;
        },
        async allEntries() {
            return loadEntries();
        },
        async getRoots() {
            const roots = new Map();
            (await loadEntries()).forEach(entry => {
                if (entry.rootNormalized && !roots.has(entry.rootNormalized)) roots.set(entry.rootNormalized, entry.root);
            });
            return [...roots.entries()].map(([normalized, display]) => ({ normalized, display })).sort((first, second) => first.normalized.localeCompare(second.normalized, 'ar'));
        },
        async getEntriesForRoot(root) {
            const normalized = normalizeArabic(root);
            return (await loadEntries()).filter(entry => entry.rootNormalized === normalized);
        },
        async getEntriesForRootInitial(letter) {
            const initial = normalizeArabic(letter);
            return (await loadEntries()).filter(entry => entry.rootNormalized.startsWith(initial));
        },
        async toggleBookmark(id) {
            const database = await openDatabase();
            const transaction = database.transaction('bookmarks', 'readwrite');
            const store = transaction.objectStore('bookmarks');
            const current = await requestValue(store.get(String(id)));
            if (current) store.delete(String(id));
            else store.put({ id: String(id), updatedAt: new Date().toISOString() });
            await transactionDone(transaction);
            return !current;
        },
        async bookmarks() {
            const database = await openDatabase();
            const transaction = database.transaction(['bookmarks', 'entries'], 'readonly');
            const [bookmarks, entries] = await Promise.all([
                requestValue(transaction.objectStore('bookmarks').getAll()),
                requestValue(transaction.objectStore('entries').getAll())
            ]);
            await transactionDone(transaction);
            const entriesById = new Map(entries.map(entry => [entry.id, entry]));
            return bookmarks.map(bookmark => entriesById.get(bookmark.id)).filter(Boolean);
        },
        async rememberSearch(query) {
            const normalized = normalizeText(query);
            if (!normalized) return;
            const database = await openDatabase();
            const transaction = database.transaction('history', 'readwrite');
            const store = transaction.objectStore('history');
            const existing = await requestValue(store.get(normalized));
            store.put({ id: normalized, query: String(query).trim(), updatedAt: Date.now(), count: (existing?.count || 0) + 1 });
            await transactionDone(transaction);
            const history = await this.history();
            if (history.length > MAX_HISTORY) {
                const trim = database.transaction('history', 'readwrite');
                history.slice(MAX_HISTORY).forEach(item => trim.objectStore('history').delete(item.id));
                await transactionDone(trim);
            }
        },
        async history() {
            const database = await openDatabase();
            const transaction = database.transaction('history', 'readonly');
            const history = await requestValue(transaction.objectStore('history').getAll());
            await transactionDone(transaction);
            return history.sort((first, second) => second.updatedAt - first.updatedAt);
        }
    };
}
