import { byId } from '../utils/dom.js';
import {
    applyValidatedBackup,
    downloadProgressBackup,
    validateBackupText
} from '../storage/backup.js';

const VIEW_LABELS = {
    vocabulary: 'Vocabulary',
    terminology: 'Terminology',
    rules: 'Rules',
    sarf: 'Sarf Tables'
};

export function initHomeSection({ contentRegistry, progressStore, onNavigate }) {
    let pendingImport = null;

    const vocabCountEl = byId('home-vocabulary-count');
    const termCountEl = byId('home-terminology-count');
    const rulesCountEl = byId('home-rules-count');
    const statsEl = byId('home-progress-stats');
    const resumeBtn = byId('home-resume-btn');
    const storageNoticeEl = byId('home-storage-notice');

    const exportBtn = byId('backup-export-btn');
    const importBtn = byId('backup-import-btn');
    const importInput = byId('backup-import-input');
    const backupStatusEl = byId('backup-status');
    const confirmPanel = byId('backup-confirm-panel');
    const confirmSummaryEl = byId('backup-confirm-summary');
    const mergeBtn = byId('backup-merge-btn');
    const replaceBtn = byId('backup-replace-btn');
    const cancelBtn = byId('backup-cancel-btn');

    function setBackupStatus(message, isError = false) {
        if (!backupStatusEl) return;
        backupStatusEl.textContent = message;
        backupStatusEl.classList.toggle('is-error', isError);
        backupStatusEl.hidden = !message;
    }

    function hideConfirmPanel() {
        pendingImport = null;
        if (confirmPanel) confirmPanel.hidden = true;
        if (importInput) importInput.value = '';
    }

    function renderStats() {
        const summary = progressStore.getSummary();
        if (statsEl) {
            const parts = [
                `${summary.vocabMastered} vocab mastered`,
                `${summary.termMastered} terms mastered`,
                `${summary.completedLessons} lesson${summary.completedLessons === 1 ? '' : 's'} completed`
            ];
            if (summary.streakDays > 0) {
                parts.push(`${summary.streakDays}-day streak`);
            }
            statsEl.textContent = parts.join(' · ');
        }

        if (resumeBtn) {
            const lastView = summary.lastVisited;
            if (lastView && lastView !== 'home' && VIEW_LABELS[lastView]) {
                resumeBtn.hidden = false;
                resumeBtn.textContent = `Resume ${VIEW_LABELS[lastView]}`;
                resumeBtn.dataset.resumeView = lastView;
                resumeBtn.dataset.resumeRule = summary.lastRuleId || '';
            } else {
                resumeBtn.hidden = true;
            }
        }

        if (storageNoticeEl) {
            storageNoticeEl.hidden = summary.storageAvailable;
        }
    }

    async function loadSummaryCounts() {
        try {
            const manifest = await contentRegistry.loadManifest();
            if (vocabCountEl) {
                vocabCountEl.textContent = `${manifest.vocabulary.cardCount} cards across ${manifest.vocabulary.categoryCount} categories`;
            }
            if (termCountEl) {
                termCountEl.textContent = `${manifest.terminology.cardCount} terms in ${manifest.terminology.groupCount} groups`;
            }
            if (rulesCountEl) {
                const count = manifest.rules.lessonCount;
                rulesCountEl.textContent = `${count} structured lesson${count === 1 ? '' : 's'}`;
            }
        } catch {
            // Keep default static text if manifest fails to load.
        }
    }

    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            const targetView = resumeBtn.dataset.resumeView || 'home';
            const targetRule = resumeBtn.dataset.resumeRule || '';
            if (targetView === 'rules' && targetRule) {
                onNavigate('rules', targetRule);
            } else {
                onNavigate(targetView);
            }
        });
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            downloadProgressBackup(progressStore);
            hideConfirmPanel();
            setBackupStatus('Progress backup downloaded as a JSON file.');
        });
    }

    if (importBtn && importInput) {
        importBtn.addEventListener('click', () => {
            setBackupStatus('');
            importInput.click();
        });

        importInput.addEventListener('change', async () => {
            const file = importInput.files?.[0];
            if (!file) return;
            try {
                const text = await file.text();
                const validation = validateBackupText(text);
                if (!validation.ok) {
                    hideConfirmPanel();
                    setBackupStatus(validation.error, true);
                    return;
                }
                pendingImport = validation.progress;
                const { summary } = validation;
                const exportedLabel = summary.exportedAt
                    ? `Exported ${new Date(summary.exportedAt).toLocaleDateString()}. `
                    : '';
                if (confirmSummaryEl) {
                    confirmSummaryEl.textContent =
                        `${exportedLabel}Contains ${summary.vocabMastered} vocabulary mastered, ` +
                        `${summary.termMastered} terminology mastered, ${summary.completedLessons} completed lessons, ` +
                        `and ${summary.quizRecords} quiz record${summary.quizRecords === 1 ? '' : 's'}. ` +
                        `Choose whether to merge with or replace your current browser progress.`;
                }
                if (confirmPanel) confirmPanel.hidden = false;
                setBackupStatus('');
            } catch {
                hideConfirmPanel();
                setBackupStatus('Could not read the selected file.', true);
            }
        });
    }

    if (mergeBtn) {
        mergeBtn.addEventListener('click', () => {
            if (!pendingImport) return;
            applyValidatedBackup(progressStore, pendingImport, 'merge');
            hideConfirmPanel();
            setBackupStatus('Backup merged with your current progress.');
        });
    }

    if (replaceBtn) {
        replaceBtn.addEventListener('click', () => {
            if (!pendingImport) return;
            applyValidatedBackup(progressStore, pendingImport, 'replace');
            hideConfirmPanel();
            setBackupStatus('Current browser progress replaced with backup.');
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            hideConfirmPanel();
            setBackupStatus('Import cancelled. Existing progress was not changed.');
        });
    }

    progressStore.subscribe(renderStats);
    renderStats();
    loadSummaryCounts();

    return {
        onEnter() {
            renderStats();
        }
    };
}
