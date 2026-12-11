import { byId, el } from '../utils/dom.js';
import {
    applyValidatedBackup,
    downloadProgressBackup,
    validateBackupText
} from '../storage/backup.js';

const VIEW_LABELS = {
    vocabulary: 'Vocabulary',
    terminology: 'Terminology',
    rules: 'Rules',
    reading: 'Reading Practice',
    sarf: 'Sarf Tables'
};

export function initHomeSection({ contentRegistry, progressStore, onNavigate }) {
    let pendingImport = null;

    const statsEl = byId('home-progress-stats');
    const resumeBtn = byId('home-resume-btn');
    const firstVisitEl = byId('home-first-visit');
    const storageNoticeEl = byId('home-storage-notice');
    const recentListEl = byId('home-recent-list');
    const recentEmptyEl = byId('home-recent-empty');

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
        const snapshot = progressStore.getSnapshot();
        if (firstVisitEl) {
            const hasStudyHistory = Boolean(
                (summary.lastVisited && summary.lastVisited !== 'home')
                || summary.vocabMastered
                || summary.termMastered
                || summary.completedLessons
                || snapshot.history?.length
            );
            firstVisitEl.hidden = hasStudyHistory;
        }
        if (statsEl) {
            const parts = [
                `${summary.vocabMastered} vocabulary cards mastered`,
                `${summary.termMastered} terms mastered`,
                `${summary.completedLessons} lesson${summary.completedLessons === 1 ? '' : 's'} completed`
            ];
            statsEl.textContent = parts.join(' · ');
        }

        if (resumeBtn) {
            const lastView = summary.lastVisited;
            if (lastView && lastView !== 'home' && VIEW_LABELS[lastView]) {
                const lastRuleTab = snapshot.preferences?.lastRuleTabRoute === summary.lastRuleId
                    ? snapshot.preferences.lastRuleTab
                    : 'lesson';
                const ruleActivity = lastView === 'rules' && lastRuleTab !== 'lesson'
                    ? ` · ${lastRuleTab === 'quiz' ? 'Quiz' : 'Flashcards'}`
                    : '';
                resumeBtn.hidden = false;
                resumeBtn.replaceChildren(
                    el('span', { text: `Continue ${VIEW_LABELS[lastView]}${ruleActivity}` }),
                    el('i', { className: 'fa-solid fa-arrow-right', attrs: { 'aria-hidden': 'true' } })
                );
                resumeBtn.dataset.resumeView = lastView;
                resumeBtn.dataset.resumeRule = summary.lastRuleId || '';
            } else {
                resumeBtn.hidden = true;
            }
        }
        renderRecentActivity(snapshot.history || []);

        if (storageNoticeEl) {
            const persistence = progressStore.getPersistenceStatus?.() || {};
            let warning = '';
            if (!summary.storageAvailable) {
                warning = 'Browser storage is unavailable. Progress will remain for this tab only.';
            } else if (persistence.readOnlyReason === 'future-schema') {
                warning = `Saved progress belongs to a newer site version (schema ${persistence.futureSchemaVersion}). This version will not overwrite it.`;
            } else if (persistence.readOnlyReason === 'corrupt-copy-failed') {
                warning = 'Saved progress could not be read and a recovery copy could not be created. The existing data is protected; new progress will not be saved.';
            } else if (persistence.hadCorruptedRead && persistence.recoveryCopySaved) {
                warning = 'Some saved progress needed repair. A recovery copy was kept in this browser, and new progress can be saved.';
            } else if (persistence.hadCorruptedRead) {
                warning = 'Some older saved progress could not be read. Its original browser data was left in place.';
            }
            storageNoticeEl.textContent = warning || 'Browser storage is available.';
            storageNoticeEl.hidden = !warning;
        }
    }

    function describeTime(value) {
        const date = new Date(value);
        if (!Number.isFinite(date.getTime())) return 'Recently';
        const minutes = Math.max(0, Math.round((Date.now() - date.getTime()) / 60000));
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} min ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hr${hours === 1 ? '' : 's'} ago`;
        const days = Math.floor(hours / 24);
        if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }

    function recentDestination(item) {
        if (item.type === 'vocabulary-card') return { view: 'vocabulary', subRoute: null, label: 'Vocabulary review' };
        if (item.type === 'terminology-card') return { view: 'terminology', subRoute: null, label: 'Terminology review' };
        if (item.type === 'reading-item') return { view: 'reading', subRoute: 'resume', label: 'Reading practice' };
        if (item.type === 'rule-quiz' || item.type === 'rule-lesson' || item.type === 'rule-card') {
            const routeId = item.routeId || (item.type === 'rule-card' ? item.targetId.match(/^(.*?)-fc-/)?.[1] : item.targetId);
            return { view: 'rules', subRoute: routeId || item.targetId, label: item.type === 'rule-quiz' ? 'Grammar quiz' : 'Grammar lesson' };
        }
        return { view: 'home', subRoute: null, label: 'Study activity' };
    }

    function renderRecentActivity(history) {
        if (!recentListEl || !recentEmptyEl) return;
        const unique = [];
        const seen = new Set();
        history.forEach(item => {
            const key = `${item.type}:${item.targetId}`;
            if (!seen.has(key)) {
                seen.add(key);
                unique.push(item);
            }
        });
        const items = unique.slice(0, 4);
        recentListEl.replaceChildren();
        recentEmptyEl.hidden = items.length > 0;
        items.forEach(item => {
            const destination = recentDestination(item);
            const button = el('button', { className: 'home-recent-item', attrs: { type: 'button' } });
            const icon = el('span', { className: 'home-recent-icon' }, el('i', {
                className: item.type.includes('quiz') ? 'fa-solid fa-list-check'
                    : item.type.includes('reading') ? 'fa-solid fa-book-open-reader'
                        : item.type.includes('rule') ? 'fa-solid fa-scroll'
                            : 'fa-solid fa-clone',
                attrs: { 'aria-hidden': 'true' }
            }));
            const copy = el('span', { className: 'home-recent-copy' },
                el('strong', { text: item.label || destination.label }),
                el('small', { text: `${destination.label}${item.detail ? ` · ${item.detail}` : ''}` })
            );
            const time = el('time', { className: 'home-recent-time', text: describeTime(item.at), attrs: { datetime: item.at } });
            button.append(icon, copy, time, el('i', { className: 'fa-solid fa-arrow-right home-recent-arrow', attrs: { 'aria-hidden': 'true' } }));
            button.addEventListener('click', () => onNavigate(destination.view, destination.subRoute));
            recentListEl.append(button);
        });
    }

    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            const targetView = resumeBtn.dataset.resumeView || 'home';
            const targetRule = resumeBtn.dataset.resumeRule || '';
            if (targetView === 'rules' && targetRule) {
                onNavigate('rules', targetRule);
            } else if (targetView === 'reading') {
                onNavigate('reading', 'resume');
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
            const saved = applyValidatedBackup(progressStore, pendingImport, 'merge');
            hideConfirmPanel();
            setBackupStatus(saved
                ? 'Backup merged with your current progress.'
                : 'The backup could not be saved to browser storage. Keep the backup file and resolve the storage issue before closing this tab.', !saved);
        });
    }

    if (replaceBtn) {
        replaceBtn.addEventListener('click', () => {
            if (!pendingImport) return;
            const saved = applyValidatedBackup(progressStore, pendingImport, 'replace');
            hideConfirmPanel();
            setBackupStatus(saved
                ? 'Current browser progress replaced with backup.'
                : 'The backup could not be saved to browser storage. Keep the backup file and resolve the storage issue before closing this tab.', !saved);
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

    return {
        onEnter() {
            renderStats();
        }
    };
}
