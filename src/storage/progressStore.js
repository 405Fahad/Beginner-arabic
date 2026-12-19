import { localDateKey } from '../utils/text.js';

export const PROGRESS_STORAGE_KEY = 'arabic-study-center:progress:v3';
export const PREVIOUS_PROGRESS_STORAGE_KEY = 'arabic-study-center:progress:v2';
export const LEGACY_MASTERY_KEY = 'arabic-grammar-mastered-v1';
export const CURRENT_SCHEMA_VERSION = 3;
const MAX_HISTORY_ENTRIES = 50;
const READING_STATUSES = new Set(['completed', 'needs-practice', 'difficult', 'mastered']);
const UNSAFE_OBJECT_KEYS = new Set(['__proto__', 'prototype', 'constructor']);

function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isSafeObjectKey(value) {
    return typeof value === 'string' && value.trim() && !UNSAFE_OBJECT_KEYS.has(value);
}

function uniqueStringList(value) {
    if (!Array.isArray(value)) return [];
    const seen = new Set();
    const out = [];
    for (const item of value) {
        if (typeof item === 'string' && item.trim() && !seen.has(item)) {
            seen.add(item);
            out.push(item);
        }
    }
    return out;
}

function nonNegativeInt(value, fallback = 0) {
    return Number.isInteger(value) && value >= 0 ? value : fallback;
}

export function createDefaultProgressState() {
    return {
        schemaVersion: CURRENT_SCHEMA_VERSION,
        updatedAt: null,
        preferences: {
            arabicFront: false,
            lastVisited: 'home',
            lastRuleId: null,
            lastRuleTabRoute: null,
            lastRuleTab: 'lesson',
            vocabCategories: null,
            termCategories: null,
            lastVocabularyCardId: null,
            lastTerminologyCardId: null
        },
        vocabulary: {
            masteredIds: [],
            reviewIds: [],
            legacyPendingKeys: []
        },
        terminology: {
            masteredIds: [],
            reviewIds: []
        },
        rules: {
            completedLessonIds: [],
            flashcards: {},
            quizzes: {}
        },
        readingPractice: {
            lastPositionId: null,
            scrollPositions: {},
            positions: {},
            numberedItems: {},
            items: {},
            bookmarks: [],
            preferences: { fontScale: 1, highlightAddedHarakat: false, vowelMode: 'original', appearance: 'night', readingMode: 'paginated', showTranslations: false }
        },
        stats: {
            studyDays: [],
            totalReviews: 0,
            totalQuizzes: 0,
            lastStudiedAt: null
        },
        history: []
    };
}

function normalizeDeckState(deck, keepPosition = false) {
    const safe = isPlainObject(deck) ? deck : {};
    const masteredIds = uniqueStringList(safe.masteredIds);
    const masteredSet = new Set(masteredIds);
    const reviewIds = uniqueStringList(safe.reviewIds).filter(id => !masteredSet.has(id));
    return {
        masteredIds,
        reviewIds,
        ...(keepPosition ? { currentCardId: typeof safe.currentCardId === 'string' ? safe.currentCardId : null } : {})
    };
}

function normalizeQuizRecord(record) {
    if (!isPlainObject(record)) return null;
    const total = nonNegativeInt(record.total, 0);
    const bestScore = Math.min(nonNegativeInt(record.bestScore, 0), total || Number.MAX_SAFE_INTEGER);
    const lastScore = Math.min(nonNegativeInt(record.lastScore, 0), total || Number.MAX_SAFE_INTEGER);
    const attempts = nonNegativeInt(record.attempts, 0);
    const lastAttemptAt = typeof record.lastAttemptAt === 'string' ? record.lastAttemptAt : null;
    return { bestScore, lastScore, total, attempts, lastAttemptAt };
}

function normalizeHistoryEntry(entry) {
    if (!isPlainObject(entry)) return null;
    if (typeof entry.type !== 'string' || typeof entry.at !== 'string') return null;
    return {
        type: entry.type,
        targetId: typeof entry.targetId === 'string' ? entry.targetId : '',
        label: typeof entry.label === 'string' ? entry.label : '',
        detail: typeof entry.detail === 'string' ? entry.detail : '',
        ...(typeof entry.routeId === 'string' ? { routeId: entry.routeId } : {}),
        at: entry.at
    };
}

export function normalizeProgressState(raw) {
    const base = createDefaultProgressState();
    if (!isPlainObject(raw)) return base;

    const prefs = isPlainObject(raw.preferences) ? raw.preferences : {};
    base.preferences.arabicFront = Boolean(prefs.arabicFront);
    base.preferences.lastVisited = typeof prefs.lastVisited === 'string' ? prefs.lastVisited : 'home';
    base.preferences.lastRuleId = typeof prefs.lastRuleId === 'string' ? prefs.lastRuleId : null;
    base.preferences.lastRuleTabRoute = typeof prefs.lastRuleTabRoute === 'string' ? prefs.lastRuleTabRoute : null;
    base.preferences.lastRuleTab = ['lesson', 'flashcards', 'quiz'].includes(prefs.lastRuleTab) ? prefs.lastRuleTab : 'lesson';
    base.preferences.vocabCategories = Array.isArray(prefs.vocabCategories)
        ? uniqueStringList(prefs.vocabCategories)
        : null;
    base.preferences.termCategories = Array.isArray(prefs.termCategories)
        ? uniqueStringList(prefs.termCategories)
        : null;
    base.preferences.lastVocabularyCardId = typeof prefs.lastVocabularyCardId === 'string' ? prefs.lastVocabularyCardId : null;
    base.preferences.lastTerminologyCardId = typeof prefs.lastTerminologyCardId === 'string' ? prefs.lastTerminologyCardId : null;

    const vocabDeck = normalizeDeckState(raw.vocabulary);
    base.vocabulary.masteredIds = vocabDeck.masteredIds;
    base.vocabulary.reviewIds = vocabDeck.reviewIds;
    base.vocabulary.legacyPendingKeys = isPlainObject(raw.vocabulary)
        ? uniqueStringList(raw.vocabulary.legacyPendingKeys)
        : [];

    const termDeck = normalizeDeckState(raw.terminology);
    base.terminology.masteredIds = termDeck.masteredIds;
    base.terminology.reviewIds = termDeck.reviewIds;

    const rules = isPlainObject(raw.rules) ? raw.rules : {};
    base.rules.completedLessonIds = uniqueStringList(rules.completedLessonIds);

    if (isPlainObject(rules.flashcards)) {
        Object.entries(rules.flashcards).forEach(([lessonId, deck]) => {
            if (isSafeObjectKey(lessonId)) {
                base.rules.flashcards[lessonId] = normalizeDeckState(deck, true);
            }
        });
    }

    if (isPlainObject(rules.quizzes)) {
        Object.entries(rules.quizzes).forEach(([lessonId, record]) => {
            if (isSafeObjectKey(lessonId)) {
                const normalized = normalizeQuizRecord(record);
                if (normalized) base.rules.quizzes[lessonId] = normalized;
            }
        });
    }

    const reading = isPlainObject(raw.readingPractice) ? raw.readingPractice : {};
    base.readingPractice.lastPositionId = typeof reading.lastPositionId === 'string'
        ? reading.lastPositionId
        : null;
    if (isPlainObject(reading.scrollPositions)) {
        Object.entries(reading.scrollPositions).forEach(([itemId, scrollTop]) => {
            const value = Number(scrollTop);
            if (isSafeObjectKey(itemId) && Number.isFinite(value) && value >= 0) {
                base.readingPractice.scrollPositions[itemId] = Math.min(value, 100000);
            }
        });
    }
    if (isPlainObject(reading.positions)) {
        Object.entries(reading.positions).forEach(([itemId, position]) => {
            if (!isSafeObjectKey(itemId) || !isPlainObject(position)) return;
            const pageIndex = nonNegativeInt(position.pageIndex, 0);
            const scrollTop = Number(position.scrollTop);
            base.readingPractice.positions[itemId] = {
                recordKey: typeof position.recordKey === 'string' ? position.recordKey : '',
                pageIndex,
                recordPage: nonNegativeInt(position.recordPage, 0),
                scrollTop: Number.isFinite(scrollTop) && scrollTop >= 0 ? Math.min(scrollTop, 100000) : 0,
                updatedAt: typeof position.updatedAt === 'string' ? position.updatedAt : null
            };
        });
    }
    if (isPlainObject(reading.numberedItems)) {
        Object.entries(reading.numberedItems).forEach(([recordKey, record]) => {
            if (!isSafeObjectKey(recordKey) || !isPlainObject(record) || typeof record.completed !== 'boolean') return;
            base.readingPractice.numberedItems[recordKey] = {
                completed: record.completed,
                updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : null
            };
        });
    }
    base.readingPractice.bookmarks = uniqueStringList(reading.bookmarks);
    if (isPlainObject(reading.items)) {
        Object.entries(reading.items).forEach(([itemId, record]) => {
            if (!isSafeObjectKey(itemId) || !isPlainObject(record) || !READING_STATUSES.has(record.status)) return;
            base.readingPractice.items[itemId] = {
                status: record.status,
                updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : null
            };
        });
    }
    const readingPreferences = isPlainObject(reading.preferences) ? reading.preferences : {};
    const fontScale = Number(readingPreferences.fontScale);
    base.readingPractice.preferences.fontScale = Number.isFinite(fontScale)
        ? Math.max(0.85, Math.min(1.6, fontScale))
        : 1;
    base.readingPractice.preferences.highlightAddedHarakat = Boolean(readingPreferences.highlightAddedHarakat);
    base.readingPractice.preferences.vowelMode = readingPreferences.vowelMode === 'full' ? 'full' : 'original';
    base.readingPractice.preferences.appearance = ['paper', 'ivory', 'night'].includes(readingPreferences.appearance)
        ? readingPreferences.appearance
        : 'night';
    base.readingPractice.preferences.readingMode = readingPreferences.readingMode === 'continuous' ? 'continuous' : 'paginated';
    base.readingPractice.preferences.showTranslations = Boolean(readingPreferences.showTranslations);

    const stats = isPlainObject(raw.stats) ? raw.stats : {};
    base.stats.studyDays = uniqueStringList(stats.studyDays)
        .filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day))
        .sort();
    base.stats.totalReviews = nonNegativeInt(stats.totalReviews, 0);
    base.stats.totalQuizzes = nonNegativeInt(stats.totalQuizzes, 0);
    base.stats.lastStudiedAt = typeof stats.lastStudiedAt === 'string' ? stats.lastStudiedAt : null;

    if (Array.isArray(raw.history)) {
        base.history = raw.history
            .map(normalizeHistoryEntry)
            .filter(Boolean)
            .slice(0, MAX_HISTORY_ENTRIES);
    }

    base.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : null;
    base.schemaVersion = CURRENT_SCHEMA_VERSION;
    return base;
}

/**
 * Migrates older stored payloads (including v1 or legacy array format) to v3.
 */
export function migrateProgressPayload(parsed) {
    if (Array.isArray(parsed)) {
        const state = createDefaultProgressState();
        state.vocabulary.legacyPendingKeys = uniqueStringList(parsed);
        return state;
    }
    if (!isPlainObject(parsed)) {
        return createDefaultProgressState();
    }
    const version = parsed.schemaVersion ?? 1;
    if (version <= 1) {
        const state = normalizeProgressState(parsed);
        if (Array.isArray(parsed.mastered)) {
            state.vocabulary.legacyPendingKeys = uniqueStringList([
                ...state.vocabulary.legacyPendingKeys,
                ...parsed.mastered
            ]);
        }
        return state;
    }
    if (version === CURRENT_SCHEMA_VERSION) {
        return normalizeProgressState(parsed);
    }
    // Forward-safe fallback: normalize known fields without crashing.
    return normalizeProgressState(parsed);
}

function cloneState(state) {
    return JSON.parse(JSON.stringify(state));
}

function sameValue(first, second) {
    if (Object.is(first, second)) return true;
    if (Array.isArray(first) || Array.isArray(second)) {
        return Array.isArray(first) && Array.isArray(second)
            && first.length === second.length
            && first.every((value, index) => sameValue(value, second[index]));
    }
    if (isPlainObject(first) || isPlainObject(second)) {
        if (!isPlainObject(first) || !isPlainObject(second)) return false;
        const firstKeys = Object.keys(first).sort();
        const secondKeys = Object.keys(second).sort();
        return firstKeys.length === secondKeys.length
            && firstKeys.every((key, index) => key === secondKeys[index] && sameValue(first[key], second[key]));
    }
    return false;
}

function mergeSetChanges(baseValues, localValues, remoteValues) {
    const base = new Set(Array.isArray(baseValues) ? baseValues : []);
    const local = new Set(Array.isArray(localValues) ? localValues : []);
    const merged = new Set(Array.isArray(remoteValues) ? remoteValues : []);
    new Set([...base, ...local]).forEach(value => {
        const wasPresent = base.has(value);
        const isPresent = local.has(value);
        if (wasPresent === isPresent) return;
        if (isPresent) merged.add(value);
        else merged.delete(value);
    });
    return [...merged];
}

function mergeObjectChanges(baseValue, localValue, remoteValue) {
    const base = isPlainObject(baseValue) ? baseValue : {};
    const local = isPlainObject(localValue) ? localValue : {};
    const merged = Object.assign(Object.create(null), isPlainObject(remoteValue) ? remoteValue : {});
    new Set([...Object.keys(base), ...Object.keys(local)]).forEach(key => {
        if (!isSafeObjectKey(key) || sameValue(local[key], base[key])) return;
        if (Object.prototype.hasOwnProperty.call(local, key)) merged[key] = local[key];
        else delete merged[key];
    });
    return merged;
}

function mergeDeckChanges(baseValue, localValue, remoteValue, keepPosition = false) {
    const base = isPlainObject(baseValue) ? baseValue : {};
    const local = isPlainObject(localValue) ? localValue : {};
    const remote = isPlainObject(remoteValue) ? remoteValue : {};
    const baseMastered = new Set(uniqueStringList(base.masteredIds));
    const localMastered = new Set(uniqueStringList(local.masteredIds));
    const baseReview = new Set(uniqueStringList(base.reviewIds));
    const localReview = new Set(uniqueStringList(local.reviewIds));
    const mastered = new Set(uniqueStringList(remote.masteredIds));
    const review = new Set(uniqueStringList(remote.reviewIds));
    const allIds = new Set([...baseMastered, ...localMastered, ...baseReview, ...localReview]);

    allIds.forEach(id => {
        const baseStatus = baseMastered.has(id) ? 'known' : baseReview.has(id) ? 'review' : 'unseen';
        const localStatus = localMastered.has(id) ? 'known' : localReview.has(id) ? 'review' : 'unseen';
        if (baseStatus === localStatus) return;
        mastered.delete(id);
        review.delete(id);
        if (localStatus === 'known') mastered.add(id);
        else if (localStatus === 'review') review.add(id);
    });

    const next = { masteredIds: [...mastered], reviewIds: [...review] };
    if (keepPosition) {
        next.currentCardId = local.currentCardId !== base.currentCardId
            ? (typeof local.currentCardId === 'string' ? local.currentCardId : null)
            : (typeof remote.currentCardId === 'string' ? remote.currentCardId : null);
    }
    return normalizeDeckState(next, keepPosition);
}

function mergeDeckMapChanges(baseValue, localValue, remoteValue) {
    const base = isPlainObject(baseValue) ? baseValue : {};
    const local = isPlainObject(localValue) ? localValue : {};
    const merged = Object.assign(Object.create(null), isPlainObject(remoteValue) ? remoteValue : {});
    Object.keys(base).concat(Object.keys(local)).forEach(key => {
        if (!isSafeObjectKey(key) || sameValue(local[key], base[key])) return;
        if (!Object.prototype.hasOwnProperty.call(local, key)) {
            delete merged[key];
            return;
        }
        const remoteDeck = merged[key];
        merged[key] = mergeDeckChanges(base[key], local[key], remoteDeck, true);
    });
    return merged;
}

function mergeQuizChanges(baseValue, localValue, remoteValue) {
    const base = isPlainObject(baseValue) ? baseValue : {};
    const local = isPlainObject(localValue) ? localValue : {};
    const merged = Object.assign(Object.create(null), isPlainObject(remoteValue) ? remoteValue : {});
    new Set([...Object.keys(base), ...Object.keys(local)]).forEach(key => {
        if (!isSafeObjectKey(key) || sameValue(local[key], base[key])) return;
        const localRecord = local[key];
        if (!localRecord) {
            delete merged[key];
            return;
        }
        const baseRecord = isPlainObject(base[key]) ? base[key] : { attempts: 0 };
        const remoteRecord = isPlainObject(merged[key]) ? merged[key] : { attempts: 0 };
        const localAttempts = nonNegativeInt(localRecord.attempts, 0);
        const baseAttempts = nonNegativeInt(baseRecord.attempts, 0);
        const remoteAttempts = nonNegativeInt(remoteRecord.attempts, 0);
        const useLocalLast = (localRecord.lastAttemptAt || '') > (remoteRecord.lastAttemptAt || '');
        merged[key] = {
            bestScore: Math.max(nonNegativeInt(localRecord.bestScore, 0), nonNegativeInt(remoteRecord.bestScore, 0)),
            lastScore: useLocalLast ? nonNegativeInt(localRecord.lastScore, 0) : nonNegativeInt(remoteRecord.lastScore, 0),
            total: Math.max(nonNegativeInt(localRecord.total, 0), nonNegativeInt(remoteRecord.total, 0)),
            attempts: baseAttempts + Math.max(0, localAttempts - baseAttempts) + Math.max(0, remoteAttempts - baseAttempts),
            lastAttemptAt: useLocalLast ? localRecord.lastAttemptAt : remoteRecord.lastAttemptAt || null
        };
    });
    return merged;
}

function mergeHistoryChanges(baseValue, localValue, remoteValue) {
    const baseKeys = new Set((Array.isArray(baseValue) ? baseValue : []).map(entry => JSON.stringify(entry)));
    const remoteEntries = Array.isArray(remoteValue) ? remoteValue : [];
    const entries = [...remoteEntries];
    const seen = new Set(remoteEntries.map(entry => JSON.stringify(entry)));
    (Array.isArray(localValue) ? localValue : []).forEach(entry => {
        const key = JSON.stringify(entry);
        if (!baseKeys.has(key) && !seen.has(key)) {
            seen.add(key);
            entries.push(entry);
        }
    });
    return entries.sort((first, second) => (second.at || '').localeCompare(first.at || '')).slice(0, MAX_HISTORY_ENTRIES);
}

function mergeConcurrentState(baseState, localState, remoteState) {
    const base = normalizeProgressState(baseState);
    const local = normalizeProgressState(localState);
    const remote = normalizeProgressState(remoteState);
    const lastStudiedAt = [local.stats.lastStudiedAt, remote.stats.lastStudiedAt].filter(Boolean).sort().pop() || null;
    const mergedReadingPreferences = mergeObjectChanges(
        base.readingPractice.preferences,
        local.readingPractice.preferences,
        remote.readingPractice.preferences
    );

    return normalizeProgressState({
        ...remote,
        updatedAt: [local.updatedAt, remote.updatedAt].filter(Boolean).sort().pop() || null,
        preferences: mergeObjectChanges(base.preferences, local.preferences, remote.preferences),
        vocabulary: {
            ...remote.vocabulary,
            ...mergeDeckChanges(base.vocabulary, local.vocabulary, remote.vocabulary),
            legacyPendingKeys: mergeSetChanges(
                base.vocabulary.legacyPendingKeys,
                local.vocabulary.legacyPendingKeys,
                remote.vocabulary.legacyPendingKeys
            )
        },
        terminology: {
            ...remote.terminology,
            ...mergeDeckChanges(base.terminology, local.terminology, remote.terminology)
        },
        rules: {
            ...remote.rules,
            completedLessonIds: mergeSetChanges(
                base.rules.completedLessonIds,
                local.rules.completedLessonIds,
                remote.rules.completedLessonIds
            ),
            flashcards: mergeDeckMapChanges(base.rules.flashcards, local.rules.flashcards, remote.rules.flashcards),
            quizzes: mergeQuizChanges(base.rules.quizzes, local.rules.quizzes, remote.rules.quizzes)
        },
        readingPractice: {
            ...remote.readingPractice,
            lastPositionId: local.readingPractice.lastPositionId !== base.readingPractice.lastPositionId
                ? local.readingPractice.lastPositionId
                : remote.readingPractice.lastPositionId,
            scrollPositions: mergeObjectChanges(
                base.readingPractice.scrollPositions,
                local.readingPractice.scrollPositions,
                remote.readingPractice.scrollPositions
            ),
            positions: mergeObjectChanges(base.readingPractice.positions, local.readingPractice.positions, remote.readingPractice.positions),
            numberedItems: mergeObjectChanges(
                base.readingPractice.numberedItems,
                local.readingPractice.numberedItems,
                remote.readingPractice.numberedItems
            ),
            items: mergeObjectChanges(base.readingPractice.items, local.readingPractice.items, remote.readingPractice.items),
            bookmarks: mergeSetChanges(
                base.readingPractice.bookmarks,
                local.readingPractice.bookmarks,
                remote.readingPractice.bookmarks
            ),
            preferences: mergedReadingPreferences
        },
        stats: {
            ...remote.stats,
            studyDays: mergeSetChanges(base.stats.studyDays, local.stats.studyDays, remote.stats.studyDays).sort(),
            totalReviews: Math.max(0, remote.stats.totalReviews + (local.stats.totalReviews - base.stats.totalReviews)),
            totalQuizzes: Math.max(0, remote.stats.totalQuizzes + (local.stats.totalQuizzes - base.stats.totalQuizzes)),
            lastStudiedAt
        },
        history: mergeHistoryChanges(base.history, local.history, remote.history)
    });
}

function resolveBrowserStorage() {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return null;
        const probeKey = '__arabic_study_probe__';
        window.localStorage.setItem(probeKey, '1');
        window.localStorage.removeItem(probeKey);
        return window.localStorage;
    } catch {
        return null;
    }
}

export function legacyVocabularyCardKey(card) {
    return `${card.category}::${card.english}::${card.arabic}`;
}

export function computeStudyStreak(studyDays, referenceDate = new Date()) {
    if (!Array.isArray(studyDays) || !studyDays.length) return 0;
    const daySet = new Set(studyDays);
    const cursor = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
    const todayKey = localDateKey(cursor);
    if (!daySet.has(todayKey)) {
        cursor.setDate(cursor.getDate() - 1);
        if (!daySet.has(localDateKey(cursor))) return 0;
    }
    let streak = 0;
    while (daySet.has(localDateKey(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
}

export function createProgressStore(customStorage) {
    const storage = customStorage !== undefined ? customStorage : resolveBrowserStorage();
    let storageAvailable = Boolean(storage);
    let lastSerialized = null;
    let hadCorruptedRead = false;
    let recoveryCopySaved = false;
    let recoveryCopyKey = null;
    let futureSchemaVersion = null;
    let persistenceBlockedReason = null;
    const listeners = new Set();

    function preserveCorruptedPayload(rawValue) {
        if (!storage || typeof rawValue !== 'string') return false;
        const stamp = new Date().toISOString().replace(/[:.]/g, '-');
        const prefix = `${PROGRESS_STORAGE_KEY}:recovery:${stamp}`;
        try {
            let candidate = prefix;
            let suffix = 2;
            while (storage.getItem(candidate) !== null) {
                candidate = `${prefix}-${suffix}`;
                suffix += 1;
            }
            storage.setItem(candidate, rawValue);
            recoveryCopyKey = candidate;
            recoveryCopySaved = true;
            return true;
        } catch {
            return false;
        }
    }

    function readStoredPayload(rawValue) {
        const parsed = JSON.parse(rawValue);
        const version = isPlainObject(parsed) ? parsed.schemaVersion ?? 1 : 1;
        if (Number.isInteger(version) && version > CURRENT_SCHEMA_VERSION) {
            futureSchemaVersion = version;
            persistenceBlockedReason = 'future-schema';
            return normalizeProgressState(parsed);
        }

        const migrated = migrateProgressPayload(parsed);
        if (version === CURRENT_SCHEMA_VERSION && !sameValue(parsed, migrated)) {
            hadCorruptedRead = true;
            if (!preserveCorruptedPayload(rawValue)) persistenceBlockedReason = 'corrupt-copy-failed';
        }
        return migrated;
    }

    function loadInitialState() {
        if (!storage) return createDefaultProgressState();
        let rawCurrent = null;
        try {
            rawCurrent = storage.getItem(PROGRESS_STORAGE_KEY);
            if (rawCurrent !== null) {
                lastSerialized = rawCurrent;
                return readStoredPayload(rawCurrent);
            }
        } catch {
            hadCorruptedRead = true;
            if (typeof rawCurrent === 'string') {
                if (!preserveCorruptedPayload(rawCurrent)) persistenceBlockedReason = 'corrupt-copy-failed';
                lastSerialized = rawCurrent;
            } else {
                storageAvailable = false;
                persistenceBlockedReason = 'storage-read-failed';
            }
        }

        // Upgrade the previous versioned store without deleting its saved data.
        try {
            const rawPrevious = storage.getItem(PREVIOUS_PROGRESS_STORAGE_KEY);
            if (rawPrevious !== null) return migrateProgressPayload(JSON.parse(rawPrevious));
        } catch {
            hadCorruptedRead = true;
        }

        // No v2/v3 data yet: check the legacy mastery key without deleting it.
        try {
            const rawLegacy = storage.getItem(LEGACY_MASTERY_KEY);
            if (rawLegacy !== null) {
                const parsedLegacy = JSON.parse(rawLegacy);
                const state = createDefaultProgressState();
                state.vocabulary.legacyPendingKeys = uniqueStringList(parsedLegacy);
                return state;
            }
        } catch {
            // Ignore malformed legacy storage and start clean in memory.
            hadCorruptedRead = true;
        }
        return createDefaultProgressState();
    }

    let state = loadInitialState();
    let baselineState = cloneState(state);

    function notify() {
        listeners.forEach(listener => {
            try {
                listener(state);
            } catch {
                // Keep store resilient against subscriber errors.
            }
        });
    }

    function persist(force = false) {
        if (!storage) {
            storageAvailable = false;
            return false;
        }
        if (persistenceBlockedReason) return false;
        try {
            const latestSerialized = storage.getItem(PROGRESS_STORAGE_KEY);
            if (!force && latestSerialized !== lastSerialized) {
                let remoteState = createDefaultProgressState();
                if (latestSerialized !== null) {
                    try {
                        remoteState = readStoredPayload(latestSerialized);
                    } catch {
                        hadCorruptedRead = true;
                        if (!preserveCorruptedPayload(latestSerialized)) {
                            persistenceBlockedReason = 'corrupt-copy-failed';
                            return false;
                        }
                    }
                }
                if (persistenceBlockedReason) return false;
                state = mergeConcurrentState(baselineState, state, remoteState);
                baselineState = cloneState(remoteState);
                lastSerialized = latestSerialized;
            }

            const candidate = JSON.stringify(state);
            if (!force && candidate === lastSerialized) {
                baselineState = cloneState(state);
                storageAvailable = true;
                return true;
            }
            storage.setItem(PROGRESS_STORAGE_KEY, candidate);
            lastSerialized = candidate;
            baselineState = cloneState(state);
            storageAvailable = true;
            return true;
        } catch {
            storageAvailable = false;
            return false;
        }
    }

    function syncExternalStorage(event) {
        if (customStorage !== undefined || !storage || !event) return;
        if (event.key !== PROGRESS_STORAGE_KEY && event.key !== null) return;
        try {
            if (event.storageArea && event.storageArea !== storage) return;
            const remoteState = event.newValue === null
                ? createDefaultProgressState()
                : readStoredPayload(event.newValue);
            if (persistenceBlockedReason) {
                notify();
                return;
            }
            state = mergeConcurrentState(baselineState, state, remoteState);
            baselineState = cloneState(remoteState);
            lastSerialized = event.newValue;
            persist();
            notify();
        } catch {
            hadCorruptedRead = true;
            notify();
        }
    }

    if (customStorage === undefined && storage && typeof window !== 'undefined' && window.addEventListener) {
        window.addEventListener('storage', syncExternalStorage);
    }

function touchActivity(type, targetId, label, detail = '', routeId = null) {
        const now = new Date();
        const iso = now.toISOString();
        const today = localDateKey(now);
        if (!state.stats.studyDays.includes(today)) {
            state.stats.studyDays = [...state.stats.studyDays, today].sort();
        }
        state.stats.lastStudiedAt = iso;
        state.updatedAt = iso;
        if (type) {
            state.history = [
            { type, targetId, label, detail, at: iso, ...(routeId ? { routeId } : {}) },
                ...state.history
            ].slice(0, MAX_HISTORY_ENTRIES);
        }
    }

    function updateDeckCard(deck, cardId, status, activityMeta) {
        if (!cardId) return;
        const mastered = new Set(deck.masteredIds);
        const review = new Set(deck.reviewIds);
        const alreadySame =
            (status === 'known' && mastered.has(cardId) && !review.has(cardId)) ||
            (status === 'review' && review.has(cardId) && !mastered.has(cardId)) ||
            (status === 'unseen' && !mastered.has(cardId) && !review.has(cardId));

        if (status === 'known') {
            mastered.add(cardId);
            review.delete(cardId);
        } else if (status === 'review') {
            review.add(cardId);
            mastered.delete(cardId);
        } else {
            mastered.delete(cardId);
            review.delete(cardId);
        }

        deck.masteredIds = [...mastered];
        deck.reviewIds = [...review];
        if (status === 'known' || status === 'review') {
            state.stats.totalReviews += 1;
            touchActivity(activityMeta.type, cardId, activityMeta.label, status, activityMeta.routeId || null);
        } else if (!alreadySame) {
            state.updatedAt = new Date().toISOString();
        }
        persist();
        notify();
    }

    function resetDeckIds(deck, cardIds) {
        if (!Array.isArray(cardIds) || !cardIds.length) return;
        const removeSet = new Set(cardIds);
        const nextMastered = deck.masteredIds.filter(id => !removeSet.has(id));
        const nextReview = deck.reviewIds.filter(id => !removeSet.has(id));
        if (nextMastered.length === deck.masteredIds.length && nextReview.length === deck.reviewIds.length) {
            return;
        }
        deck.masteredIds = nextMastered;
        deck.reviewIds = nextReview;
        state.updatedAt = new Date().toISOString();
        persist();
        notify();
    }

    function ensureRuleDeck(lessonId) {
        if (!state.rules.flashcards[lessonId]) {
            state.rules.flashcards[lessonId] = { masteredIds: [], reviewIds: [], currentCardId: null };
        }
        return state.rules.flashcards[lessonId];
    }

    return {
        isStorageAvailable: () => storageAvailable,
        hadCorruptedInitialRead: () => hadCorruptedRead,
        getPersistenceStatus: () => ({
            available: storageAvailable,
            readOnlyReason: persistenceBlockedReason,
            futureSchemaVersion,
            hadCorruptedRead,
            recoveryCopySaved,
            recoveryCopyKey
        }),
        getSnapshot: () => JSON.parse(JSON.stringify(state)),
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },

        getPreferences: () => ({ ...state.preferences }),
        setPreference(key, value) {
            if (!(key in state.preferences)) return;
            const prev = JSON.stringify(state.preferences[key]);
            const next = JSON.stringify(value);
            if (prev === next) return;
            state.preferences[key] = value;
            state.updatedAt = new Date().toISOString();
            persist();
            notify();
        },
        setLastVisited(view, ruleId = null) {
            if (state.preferences.lastVisited === view && state.preferences.lastRuleId === ruleId) return;
            state.preferences.lastVisited = view;
            state.preferences.lastRuleId = ruleId;
            state.updatedAt = new Date().toISOString();
            persist();
        },
        getRuleTab(routeId) {
            return state.preferences.lastRuleTabRoute === routeId ? state.preferences.lastRuleTab : 'lesson';
        },
        setRuleTab(routeId, tab) {
            if (typeof routeId !== 'string' || !routeId || !['lesson', 'flashcards', 'quiz'].includes(tab)) return;
            if (state.preferences.lastRuleTabRoute === routeId && state.preferences.lastRuleTab === tab) return;
            state.preferences.lastRuleTabRoute = routeId;
            state.preferences.lastRuleTab = tab;
            state.updatedAt = new Date().toISOString();
            persist();
        },
        setVocabularyCardPosition(cardId) {
            const next = typeof cardId === 'string' && cardId ? cardId : null;
            if (state.preferences.lastVocabularyCardId === next) return;
            state.preferences.lastVocabularyCardId = next;
            state.updatedAt = new Date().toISOString();
            persist();
        },
        setTerminologyCardPosition(cardId) {
            const next = typeof cardId === 'string' && cardId ? cardId : null;
            if (state.preferences.lastTerminologyCardId === next) return;
            state.preferences.lastTerminologyCardId = next;
            state.updatedAt = new Date().toISOString();
            persist();
        },

        getReadingPractice: () => JSON.parse(JSON.stringify(state.readingPractice)),
        setReadingPosition(itemId) {
            if (typeof itemId !== 'string' || !itemId.trim() || state.readingPractice.lastPositionId === itemId) return;
            state.readingPractice.lastPositionId = itemId;
            state.updatedAt = new Date().toISOString();
            persist();
            notify();
        },
        setReadingScrollPosition(itemId, scrollTop) {
            const value = Number(scrollTop);
            if (typeof itemId !== 'string' || !itemId.trim() || !Number.isFinite(value) || value < 0) return;
            const normalized = Math.min(value, 100000);
            if (Math.abs((state.readingPractice.scrollPositions[itemId] || 0) - normalized) < 4) return;
            state.readingPractice.scrollPositions[itemId] = normalized;
            state.updatedAt = new Date().toISOString();
            persist();
        },
        setReadingLocation(itemId, position) {
            if (typeof itemId !== 'string' || !itemId.trim() || !isPlainObject(position)) return;
            const next = {
                recordKey: typeof position.recordKey === 'string' ? position.recordKey : '',
                pageIndex: nonNegativeInt(position.pageIndex, 0),
                recordPage: nonNegativeInt(position.recordPage, 0),
                scrollTop: Math.min(Math.max(0, Number(position.scrollTop) || 0), 100000),
                updatedAt: new Date().toISOString()
            };
            const current = state.readingPractice.positions[itemId];
            if (current && current.recordKey === next.recordKey && current.pageIndex === next.pageIndex
                && current.recordPage === next.recordPage
                && Math.abs(current.scrollTop - next.scrollTop) < 4) return;
            state.readingPractice.positions[itemId] = next;
            state.updatedAt = next.updatedAt;
            persist();
        },
        setReadingNumberedItemStatus(recordKey, completed) {
            if (typeof recordKey !== 'string' || !recordKey.trim()) return;
            if (completed) {
                state.readingPractice.numberedItems[recordKey] = { completed: true, updatedAt: new Date().toISOString() };
            } else {
                delete state.readingPractice.numberedItems[recordKey];
            }
            state.updatedAt = new Date().toISOString();
            persist();
            notify();
        },
        setReadingItemStatus(itemId, status, label = '') {
            if (typeof itemId !== 'string' || !itemId.trim()) return;
            if (status !== null && !READING_STATUSES.has(status)) return;
            if (status === null) delete state.readingPractice.items[itemId];
            else state.readingPractice.items[itemId] = { status, updatedAt: new Date().toISOString() };
            if (status) touchActivity('reading-item', itemId, label || itemId, status);
            else state.updatedAt = new Date().toISOString();
            persist();
            notify();
        },
        toggleReadingBookmark(itemId) {
            if (typeof itemId !== 'string' || !itemId.trim()) return false;
            const bookmarks = new Set(state.readingPractice.bookmarks);
            const isBookmarked = bookmarks.has(itemId);
            if (isBookmarked) bookmarks.delete(itemId);
            else bookmarks.add(itemId);
            state.readingPractice.bookmarks = [...bookmarks];
            state.updatedAt = new Date().toISOString();
            persist();
            notify();
            return !isBookmarked;
        },
        setReadingPreference(key, value) {
            if (key === 'fontScale') {
                const scale = Number(value);
                if (!Number.isFinite(scale)) return;
                state.readingPractice.preferences.fontScale = Math.max(0.85, Math.min(1.6, scale));
            } else if (key === 'highlightAddedHarakat') {
                state.readingPractice.preferences.highlightAddedHarakat = Boolean(value);
            } else if (key === 'vowelMode') {
                if (!['original', 'full'].includes(value)) return;
                state.readingPractice.preferences.vowelMode = value;
            } else if (key === 'appearance') {
                if (!['paper', 'ivory', 'night'].includes(value)) return;
                state.readingPractice.preferences.appearance = value;
            } else if (key === 'readingMode') {
                if (!['paginated', 'continuous'].includes(value)) return;
                state.readingPractice.preferences.readingMode = value;
            } else if (key === 'showTranslations') {
                state.readingPractice.preferences.showTranslations = Boolean(value);
            } else return;
            state.updatedAt = new Date().toISOString();
            persist();
            notify();
        },

        // Vocabulary
        getVocabularyDeckState: () => ({
            masteredIds: [...state.vocabulary.masteredIds],
            reviewIds: [...state.vocabulary.reviewIds]
        }),
        markVocabularyCard(cardId, status, label = '') {
            updateDeckCard(state.vocabulary, cardId, status, { type: 'vocabulary-card', label });
        },
        resetVocabularyCards(cardIds) {
            resetDeckIds(state.vocabulary, cardIds);
        },
        resolveVocabularyCardAliases(aliases, validCardIds) {
            if (!isPlainObject(aliases)) return 0;
            const validIds = new Set(uniqueStringList(validCardIds));
            const aliasMap = new Map(Object.entries(aliases).filter(([alias, canonical]) =>
                isSafeObjectKey(alias)
                && isSafeObjectKey(canonical)
                && !validIds.has(alias)
                && validIds.has(canonical)
            ));
            if (!aliasMap.size) return 0;

            const resolveId = id => aliasMap.get(id) || id;
            const before = JSON.stringify({
                masteredIds: state.vocabulary.masteredIds,
                reviewIds: state.vocabulary.reviewIds,
                lastVocabularyCardId: state.preferences.lastVocabularyCardId,
                history: state.history
            });
            const mastered = new Set(state.vocabulary.masteredIds.map(resolveId));
            const review = new Set(state.vocabulary.reviewIds.map(resolveId));
            review.forEach(id => { if (mastered.has(id)) review.delete(id); });
            state.vocabulary.masteredIds = [...mastered];
            state.vocabulary.reviewIds = [...review];
            state.preferences.lastVocabularyCardId = resolveId(state.preferences.lastVocabularyCardId);
            state.history = state.history.map(entry => entry.type === 'vocabulary-card'
                ? { ...entry, targetId: resolveId(entry.targetId) }
                : entry);

            const after = JSON.stringify({
                masteredIds: state.vocabulary.masteredIds,
                reviewIds: state.vocabulary.reviewIds,
                lastVocabularyCardId: state.preferences.lastVocabularyCardId,
                history: state.history
            });
            if (before !== after) {
                state.updatedAt = new Date().toISOString();
                persist();
                notify();
                return aliasMap.size;
            }
            return 0;
        },
        resolveLegacyVocabularyKeys(cards) {
            const pending = state.vocabulary.legacyPendingKeys;
            if (!pending.length || !Array.isArray(cards) || !cards.length) return 0;
            const byLegacyKey = new Map();
            cards.forEach(card => {
                const key = legacyVocabularyCardKey(card);
                if (!byLegacyKey.has(key)) byLegacyKey.set(key, []);
                byLegacyKey.get(key).push(card.id);
            });
            const mastered = new Set(state.vocabulary.masteredIds);
            const remaining = [];
            let migratedCount = 0;
            pending.forEach(key => {
                const matchedIds = byLegacyKey.get(key);
                if (matchedIds && matchedIds.length) {
                    matchedIds.forEach(id => {
                        if (!mastered.has(id)) {
                            mastered.add(id);
                            migratedCount += 1;
                        }
                    });
                } else {
                    remaining.push(key);
                }
            });
            if (migratedCount > 0 || remaining.length !== pending.length) {
                state.vocabulary.masteredIds = [...mastered];
                state.vocabulary.legacyPendingKeys = remaining;
                state.updatedAt = new Date().toISOString();
                persist();
                notify();
            }
            return migratedCount;
        },

        // Terminology
        getTerminologyDeckState: () => ({
            masteredIds: [...state.terminology.masteredIds],
            reviewIds: [...state.terminology.reviewIds]
        }),
        markTerminologyCard(cardId, status, label = '') {
            updateDeckCard(state.terminology, cardId, status, { type: 'terminology-card', label });
        },
        resetTerminologyCards(cardIds) {
            resetDeckIds(state.terminology, cardIds);
        },
        resolveTerminologyCardAliases(aliases, validCardIds) {
            if (!isPlainObject(aliases)) return 0;
            const validIds = new Set(uniqueStringList(validCardIds));
            const aliasMap = new Map(Object.entries(aliases).filter(([alias, canonical]) =>
                isSafeObjectKey(alias)
                && isSafeObjectKey(canonical)
                && !validIds.has(alias)
                && validIds.has(canonical)
            ));
            if (!aliasMap.size) return 0;

            const resolveId = id => aliasMap.get(id) || id;
            const before = JSON.stringify({
                masteredIds: state.terminology.masteredIds,
                reviewIds: state.terminology.reviewIds,
                lastTerminologyCardId: state.preferences.lastTerminologyCardId,
                history: state.history
            });
            const mastered = new Set(state.terminology.masteredIds.map(resolveId));
            const review = new Set(state.terminology.reviewIds.map(resolveId));
            review.forEach(id => { if (mastered.has(id)) review.delete(id); });
            state.terminology.masteredIds = [...mastered];
            state.terminology.reviewIds = [...review];
            state.preferences.lastTerminologyCardId = resolveId(state.preferences.lastTerminologyCardId);
            state.history = state.history.map(entry => entry.type === 'terminology-card'
                ? { ...entry, targetId: resolveId(entry.targetId) }
                : entry);

            const after = JSON.stringify({
                masteredIds: state.terminology.masteredIds,
                reviewIds: state.terminology.reviewIds,
                lastTerminologyCardId: state.preferences.lastTerminologyCardId,
                history: state.history
            });
            if (before !== after) {
                state.updatedAt = new Date().toISOString();
                persist();
                notify();
                return aliasMap.size;
            }
            return 0;
        },

        // Rules lessons, flashcards, quizzes
        isRuleCompleted(lessonId) {
            return state.rules.completedLessonIds.includes(lessonId);
        },
        setRuleCompleted(lessonId, completed = true, label = '') {
            const set = new Set(state.rules.completedLessonIds);
            const has = set.has(lessonId);
            if (completed === has) return;
            if (completed) {
                set.add(lessonId);
                touchActivity('rule-lesson', lessonId, label || lessonId, 'completed');
            } else {
                set.delete(lessonId);
                state.updatedAt = new Date().toISOString();
            }
            state.rules.completedLessonIds = [...set];
            persist();
            notify();
        },
        getRuleDeckState(lessonId) {
            const deck = state.rules.flashcards[lessonId];
            return deck
                ? { masteredIds: [...deck.masteredIds], reviewIds: [...deck.reviewIds] }
                : { masteredIds: [], reviewIds: [] };
        },
        getRuleCardPosition(lessonId) {
            return state.rules.flashcards[lessonId]?.currentCardId || null;
        },
        setRuleCardPosition(lessonId, cardId) {
            if (!lessonId) return;
            const deck = ensureRuleDeck(lessonId);
            const next = typeof cardId === 'string' && cardId ? cardId : null;
            if (deck.currentCardId === next) return;
            deck.currentCardId = next;
            state.updatedAt = new Date().toISOString();
            persist();
        },
        markRuleCard(lessonId, cardId, status, label = '', routeId = lessonId) {
            const deck = ensureRuleDeck(lessonId);
            updateDeckCard(deck, cardId, status, { type: 'rule-card', label, routeId });
        },
        resetRuleCards(lessonId, cardIds) {
            const deck = ensureRuleDeck(lessonId);
            resetDeckIds(deck, cardIds);
        },
        getRuleQuizStats(lessonId) {
            const record = state.rules.quizzes[lessonId];
            return record ? { ...record } : null;
        },
        recordRuleQuizAttempt(lessonId, score, total, label = '') {
            const safeTotal = nonNegativeInt(total, 0);
            const safeScore = Math.min(nonNegativeInt(score, 0), safeTotal);
            const prev = state.rules.quizzes[lessonId];
            const nowIso = new Date().toISOString();
            state.rules.quizzes[lessonId] = {
                bestScore: prev ? Math.max(prev.bestScore, safeScore) : safeScore,
                lastScore: safeScore,
                total: safeTotal,
                attempts: (prev?.attempts || 0) + 1,
                lastAttemptAt: nowIso
            };
            state.stats.totalQuizzes += 1;
            touchActivity('rule-quiz', lessonId, label || lessonId, `${safeScore}/${safeTotal}`);
            persist();
            notify();
        },

        // Summary & stats
        getSummary() {
            return {
                vocabMastered: state.vocabulary.masteredIds.length,
                vocabReview: state.vocabulary.reviewIds.length,
                legacyPending: state.vocabulary.legacyPendingKeys.length,
                termMastered: state.terminology.masteredIds.length,
                termReview: state.terminology.reviewIds.length,
                completedLessons: state.rules.completedLessonIds.length,
                quizzesTaken: Object.keys(state.rules.quizzes).length,
                totalReviews: state.stats.totalReviews,
                totalQuizzes: state.stats.totalQuizzes,
                streakDays: computeStudyStreak(state.stats.studyDays),
                lastVisited: state.preferences.lastVisited,
                lastRuleId: state.preferences.lastRuleId,
                lastStudiedAt: state.stats.lastStudiedAt,
                storageAvailable,
                readOnly: Boolean(persistenceBlockedReason)
            };
        },

        // Replace / merge support for backup recovery
        replaceState(nextState) {
            if (persistenceBlockedReason) return false;
            state = normalizeProgressState(nextState);
            state.updatedAt = new Date().toISOString();
            const saved = persist(true);
            notify();
            return saved;
        },
        mergeState(incomingRaw) {
            if (persistenceBlockedReason) return false;
            const incoming = normalizeProgressState(incomingRaw);
            const mergeUnique = (a, b) => [...new Set([...a, ...b])];

            const mergedVocabMastered = mergeUnique(state.vocabulary.masteredIds, incoming.vocabulary.masteredIds);
            const vocabMasteredSet = new Set(mergedVocabMastered);
            const mergedVocabReview = mergeUnique(state.vocabulary.reviewIds, incoming.vocabulary.reviewIds)
                .filter(id => !vocabMasteredSet.has(id));

            const mergedTermMastered = mergeUnique(state.terminology.masteredIds, incoming.terminology.masteredIds);
            const termMasteredSet = new Set(mergedTermMastered);
            const mergedTermReview = mergeUnique(state.terminology.reviewIds, incoming.terminology.reviewIds)
                .filter(id => !termMasteredSet.has(id));

            const mergedRuleDecks = { ...state.rules.flashcards };
            Object.entries(incoming.rules.flashcards).forEach(([lessonId, inDeck]) => {
                const cur = mergedRuleDecks[lessonId] || { masteredIds: [], reviewIds: [] };
                const m = mergeUnique(cur.masteredIds, inDeck.masteredIds);
                const mSet = new Set(m);
                const r = mergeUnique(cur.reviewIds, inDeck.reviewIds).filter(id => !mSet.has(id));
                mergedRuleDecks[lessonId] = {
                    masteredIds: m,
                    reviewIds: r,
                    currentCardId: cur.currentCardId || inDeck.currentCardId || null
                };
            });

            const mergedQuizzes = { ...state.rules.quizzes };
            Object.entries(incoming.rules.quizzes).forEach(([lessonId, inQuiz]) => {
                const cur = mergedQuizzes[lessonId];
                if (!cur) {
                    mergedQuizzes[lessonId] = { ...inQuiz };
                } else {
                    const useIncomingLast = inQuiz.lastAttemptAt && (!cur.lastAttemptAt || inQuiz.lastAttemptAt > cur.lastAttemptAt);
                    mergedQuizzes[lessonId] = {
                        bestScore: Math.max(cur.bestScore, inQuiz.bestScore),
                        lastScore: useIncomingLast ? inQuiz.lastScore : cur.lastScore,
                        total: Math.max(cur.total, inQuiz.total),
                        attempts: Math.max(cur.attempts, inQuiz.attempts),
                        lastAttemptAt: useIncomingLast ? inQuiz.lastAttemptAt : cur.lastAttemptAt
                    };
                }
            });

            const mergedReadingItems = { ...state.readingPractice.items };
            Object.entries(incoming.readingPractice.items).forEach(([itemId, record]) => {
                const current = mergedReadingItems[itemId];
                if (!current || (record.updatedAt || '') > (current.updatedAt || '')) {
                    mergedReadingItems[itemId] = { ...record };
                }
            });
            const mergedReadingPositions = { ...state.readingPractice.positions };
            Object.entries(incoming.readingPractice.positions).forEach(([itemId, position]) => {
                const current = mergedReadingPositions[itemId];
                if (!current || (position.updatedAt || '') > (current.updatedAt || '')) {
                    mergedReadingPositions[itemId] = { ...position };
                }
            });
            const mergedNumberedItems = { ...state.readingPractice.numberedItems };
            Object.entries(incoming.readingPractice.numberedItems).forEach(([recordKey, record]) => {
                const current = mergedNumberedItems[recordKey];
                if (!current || (record.updatedAt || '') > (current.updatedAt || '')) {
                    mergedNumberedItems[recordKey] = { ...record };
                }
            });
            const incomingReadingIsNewer = (incoming.updatedAt || '') > (state.updatedAt || '');
            const mergedReadingPosition = incomingReadingIsNewer && incoming.readingPractice.lastPositionId
                ? incoming.readingPractice.lastPositionId
                : state.readingPractice.lastPositionId || incoming.readingPractice.lastPositionId;

            state = normalizeProgressState({
                ...state,
                vocabulary: {
                    masteredIds: mergedVocabMastered,
                    reviewIds: mergedVocabReview,
                    legacyPendingKeys: mergeUnique(state.vocabulary.legacyPendingKeys, incoming.vocabulary.legacyPendingKeys)
                },
                terminology: {
                    masteredIds: mergedTermMastered,
                    reviewIds: mergedTermReview
                },
                rules: {
                    completedLessonIds: mergeUnique(state.rules.completedLessonIds, incoming.rules.completedLessonIds),
                    flashcards: mergedRuleDecks,
                    quizzes: mergedQuizzes
                },
                preferences: {
                    ...state.preferences,
                    lastRuleTabRoute: state.preferences.lastRuleTabRoute || incoming.preferences.lastRuleTabRoute,
                    lastRuleTab: state.preferences.lastRuleTabRoute ? state.preferences.lastRuleTab : incoming.preferences.lastRuleTab,
                    lastVocabularyCardId: state.preferences.lastVocabularyCardId || incoming.preferences.lastVocabularyCardId,
                    lastTerminologyCardId: state.preferences.lastTerminologyCardId || incoming.preferences.lastTerminologyCardId
                },
                readingPractice: {
                    lastPositionId: mergedReadingPosition,
                    scrollPositions: { ...state.readingPractice.scrollPositions, ...incoming.readingPractice.scrollPositions },
                    positions: mergedReadingPositions,
                    numberedItems: mergedNumberedItems,
                    items: mergedReadingItems,
                    bookmarks: mergeUnique(state.readingPractice.bookmarks, incoming.readingPractice.bookmarks),
                    preferences: incomingReadingIsNewer
                        ? { ...incoming.readingPractice.preferences }
                        : { ...state.readingPractice.preferences }
                },
                stats: {
                    studyDays: mergeUnique(state.stats.studyDays, incoming.stats.studyDays).sort(),
                    totalReviews: Math.max(state.stats.totalReviews, incoming.stats.totalReviews),
                    totalQuizzes: Math.max(state.stats.totalQuizzes, incoming.stats.totalQuizzes),
                    lastStudiedAt: [state.stats.lastStudiedAt, incoming.stats.lastStudiedAt].filter(Boolean).sort().pop() || null
                },
                history: mergeHistoryChanges([], [...state.history, ...incoming.history], [])
            });
            state.updatedAt = new Date().toISOString();
            const saved = persist();
            notify();
            return saved;
        }
    };
}
