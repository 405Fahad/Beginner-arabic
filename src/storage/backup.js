import {
    CURRENT_SCHEMA_VERSION,
    migrateProgressPayload,
    normalizeProgressState
} from './progressStore.js';

export const BACKUP_APP_ID = 'arabic-study-center';
export const BACKUP_FORMAT_VERSION = 1;

function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isStringArray(value) {
    return Array.isArray(value) && value.every(item => typeof item === 'string');
}

export function createBackupEnvelope(progressStore) {
    const progress = progressStore.getSnapshot();
    return {
        app: BACKUP_APP_ID,
        formatVersion: BACKUP_FORMAT_VERSION,
        schemaVersion: progress.schemaVersion,
        exportedAt: new Date().toISOString(),
        note: 'Manual local backup for Arabic Study Center. Progress does not sync automatically across browsers or devices.',
        progress
    };
}

export function serializeBackup(progressStore) {
    return JSON.stringify(createBackupEnvelope(progressStore), null, 2);
}

export function downloadProgressBackup(progressStore) {
    const json = serializeBackup(progressStore);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const stamp = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.href = url;
    link.download = `arabic-study-progress-${stamp}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function validateBackupText(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
        return { ok: false, error: 'The selected file is empty.' };
    }
    if (rawText.length > 5 * 1024 * 1024) {
        return { ok: false, error: 'The backup file is too large to be valid progress data.' };
    }

    let parsed;
    try {
        parsed = JSON.parse(rawText);
    } catch {
        return { ok: false, error: 'Invalid JSON file. Choose a previously exported progress backup.' };
    }

    if (!isPlainObject(parsed)) {
        return { ok: false, error: 'Backup root must be a JSON object.' };
    }

    let candidateProgress = parsed;
    let exportedAt = null;
    if ('progress' in parsed || 'app' in parsed) {
        if (parsed.app !== BACKUP_APP_ID) {
            return { ok: false, error: 'This JSON file does not belong to Arabic Study Center.' };
        }
        if (parsed.formatVersion !== undefined && (!Number.isInteger(parsed.formatVersion) || parsed.formatVersion < 1)) {
            return { ok: false, error: 'Unsupported backup format version.' };
        }
        if (!isPlainObject(parsed.progress)) {
            return { ok: false, error: 'Backup is missing its progress object.' };
        }
        candidateProgress = parsed.progress;
        exportedAt = typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null;
    }

    if (!Number.isInteger(candidateProgress.schemaVersion) || candidateProgress.schemaVersion < 1 || candidateProgress.schemaVersion > CURRENT_SCHEMA_VERSION) {
        return { ok: false, error: 'Unsupported or missing progress schemaVersion.' };
    }

    // Validate critical sections so arbitrary JSON objects are rejected.
    const hasKnownSection = ['vocabulary', 'terminology', 'rules', 'readingPractice', 'preferences', 'stats']
        .some(key => isPlainObject(candidateProgress[key]));
    if (!hasKnownSection) {
        return { ok: false, error: 'Backup does not contain recognized study progress sections.' };
    }

    if (candidateProgress.vocabulary !== undefined) {
        if (!isPlainObject(candidateProgress.vocabulary)) {
            return { ok: false, error: 'Invalid vocabulary progress section.' };
        }
        const { masteredIds, reviewIds } = candidateProgress.vocabulary;
        if ((masteredIds !== undefined && !isStringArray(masteredIds)) ||
            (reviewIds !== undefined && !isStringArray(reviewIds))) {
            return { ok: false, error: 'Vocabulary progress IDs must be arrays of strings.' };
        }
    }

    if (candidateProgress.terminology !== undefined) {
        if (!isPlainObject(candidateProgress.terminology)) {
            return { ok: false, error: 'Invalid terminology progress section.' };
        }
        const { masteredIds, reviewIds } = candidateProgress.terminology;
        if ((masteredIds !== undefined && !isStringArray(masteredIds)) ||
            (reviewIds !== undefined && !isStringArray(reviewIds))) {
            return { ok: false, error: 'Terminology progress IDs must be arrays of strings.' };
        }
    }

    if (candidateProgress.rules !== undefined) {
        if (!isPlainObject(candidateProgress.rules)) {
            return { ok: false, error: 'Invalid rules progress section.' };
        }
        const { completedLessonIds, quizzes } = candidateProgress.rules;
        if (completedLessonIds !== undefined && !isStringArray(completedLessonIds)) {
            return { ok: false, error: 'Completed lesson IDs must be an array of strings.' };
        }
        if (quizzes !== undefined) {
            if (!isPlainObject(quizzes)) {
                return { ok: false, error: 'Rules quizzes section must be an object.' };
            }
            for (const record of Object.values(quizzes)) {
                if (!isPlainObject(record) ||
                    typeof record.bestScore !== 'number' ||
                    typeof record.total !== 'number' ||
                    record.bestScore < 0 ||
                    record.total < 0) {
                    return { ok: false, error: 'Invalid quiz score entry inside backup.' };
                }
            }
        }
    }

    if (candidateProgress.readingPractice !== undefined && !isPlainObject(candidateProgress.readingPractice)) {
        return { ok: false, error: 'Invalid reading practice progress section.' };
    }

    const migrated = normalizeProgressState(migrateProgressPayload(candidateProgress));
    const summary = {
        exportedAt,
        vocabMastered: migrated.vocabulary.masteredIds.length,
        termMastered: migrated.terminology.masteredIds.length,
        completedLessons: migrated.rules.completedLessonIds.length,
        quizRecords: Object.keys(migrated.rules.quizzes).length,
        readingItems: Object.keys(migrated.readingPractice.items).length,
        readingBookmarks: migrated.readingPractice.bookmarks.length,
        studyDays: migrated.stats.studyDays.length
    };

    return { ok: true, progress: migrated, summary };
}

export function applyValidatedBackup(progressStore, validatedProgress, mode = 'merge') {
    if (mode === 'replace') {
        progressStore.replaceState(validatedProgress);
    } else {
        progressStore.mergeState(validatedProgress);
    }
}
