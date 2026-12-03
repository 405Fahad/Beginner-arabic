import { el } from '../utils/dom.js';
import { hasArabicScript, stripArabicDiacritics } from '../utils/text.js';

/**
 * Reusable quiz renderer & grader for choice and short free-response items.
 * Supports stable question IDs, inline feedback, and score/attempt persistence.
 */
export function createQuizEngine({ formEl, resultEl, getPriorStats, onAttempt, onStart }) {
    let questions = [];
    let quizTitle = '';
    let hasStarted = false;

    function normalizeFreeAnswer(value) {
        return stripArabicDiacritics(String(value || ''))
            .replace(/[أإآٱ]/g, 'ا')
            .toLocaleLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, ' ')
            .trim()
            .replace(/\s+/g, ' ');
    }

    function renderPriorSummary() {
        if (!resultEl) return;
        const stats = getPriorStats ? getPriorStats() : null;
        if (stats && stats.attempts > 0) {
            const pct = stats.total ? Math.round((stats.bestScore / stats.total) * 100) : 0;
            resultEl.textContent = `Best score: ${stats.bestScore}/${stats.total} (${pct}%) · Attempts: ${stats.attempts}`;
            resultEl.classList.toggle('is-perfect', stats.total > 0 && stats.bestScore === stats.total);
            resultEl.hidden = false;
        } else {
            resultEl.textContent = '';
            resultEl.classList.remove('is-perfect');
        }
    }

    function render(nextQuestions, title = '') {
        questions = Array.isArray(nextQuestions) ? nextQuestions : [];
        quizTitle = title;
        hasStarted = false;
        const fragment = document.createDocumentFragment();

        if (!questions.length) {
            fragment.append(el('p', { className: 'empty-state', text: 'No quiz questions are available yet.' }));
            formEl.replaceChildren(fragment);
            if (resultEl) resultEl.textContent = '';
            return;
        }

        questions.forEach((question, index) => {
            const groupName = `quiz-question-${question.id || index}`;
            const fieldset = el('fieldset', {
                className: 'quiz-question',
                dataset: { questionId: question.id || String(index) }
            });
            fieldset.append(el('legend', { text: `${index + 1}. ${question.prompt}` }));

            if (question.type === 'text') {
                const input = el('input', {
                    className: 'quiz-text-answer',
                    attrs: {
                        type: 'text',
                        name: groupName,
                        required: 'required',
                        autocomplete: 'off',
                        autocapitalize: 'off',
                        spellcheck: 'false',
                        'aria-label': question.answerLabel || 'Type your answer'
                    }
                });
                input.lang = 'ar';
                input.dir = 'auto';
                fieldset.append(el('label', { className: 'quiz-text-answer-label' },
                    el('span', { text: question.answerLabel || 'Your answer' }), input));
            } else {
                (question.choices || []).forEach((choice, choiceIndex) => {
                    const radio = el('input', {
                        attrs: {
                            type: 'radio',
                            name: groupName,
                            value: choiceIndex,
                            required: 'required'
                        }
                    });
                    const text = el('span', { text: choice });
                    if (hasArabicScript(choice)) {
                        text.classList.add('font-arabic');
                        text.lang = 'ar';
                        text.dir = 'auto';
                    }
                    fieldset.append(el('label', {}, radio, text));
                });
            }

            const feedbackBox = el('p', { className: 'quiz-question-feedback', attrs: { hidden: 'hidden' } });
            fieldset.append(feedbackBox);
            fragment.append(fieldset);
        });

        const actions = el('div', { className: 'quiz-actions' },
            el('button', { className: 'primary-button', text: 'Check answers', attrs: { type: 'submit' } }),
            el('button', {
                className: 'secondary-button',
                text: 'Clear answers',
                attrs: { type: 'button', 'data-quiz-reset': 'true' }
            })
        );
        fragment.append(actions);
        formEl.replaceChildren(fragment);
        renderPriorSummary();
    }

    function markStarted() {
        if (hasStarted || !questions.length) return;
        hasStarted = true;
        if (onStart) onStart({ total: questions.length, title: quizTitle });
    }

    function resetAnswers() {
        formEl.reset();
        formEl.querySelectorAll('.quiz-question').forEach(fieldset => {
            fieldset.classList.remove('is-correct', 'is-incorrect');
            const fb = fieldset.querySelector('.quiz-question-feedback');
            if (fb) {
                fb.textContent = '';
                fb.hidden = true;
            }
        });
        renderPriorSummary();
    }

    function grade(event) {
        event.preventDefault();
        if (!questions.length) return;
        if (!formEl.reportValidity()) return;

        let score = 0;
        const fieldsets = formEl.querySelectorAll('.quiz-question');
        const answers = [];

        questions.forEach((question, index) => {
            const groupName = `quiz-question-${question.id || index}`;
            let selected;
            let correct;
            if (question.type === 'text') {
                selected = formEl.querySelector(`input[name="${CSS.escape(groupName)}"]`)?.value || '';
                const normalized = normalizeFreeAnswer(selected);
                const accepted = question.acceptedAnswers || [question.answerText || ''];
                correct = accepted.some(answer => normalizeFreeAnswer(answer) === normalized);
            } else {
                const checked = formEl.querySelector(`input[name="${CSS.escape(groupName)}"]:checked`);
                selected = checked ? Number(checked.value) : -1;
                correct = selected === question.answer;
            }
            if (correct) score += 1;
            answers.push({ questionId: question.id, selected, correct });

            const fieldset = fieldsets[index];
            if (fieldset) {
                fieldset.classList.toggle('is-correct', correct);
                fieldset.classList.toggle('is-incorrect', !correct);
                const fb = fieldset.querySelector('.quiz-question-feedback');
                if (fb) {
                    const prefix = correct ? 'Correct — ' : 'Review — ';
                    const answerText = question.type === 'text' && !correct && question.answerText
                        ? ` Answer: ${question.answerText}.`
                        : '';
                    fb.textContent = `${prefix}${question.feedback || ''}${answerText}`;
                    fb.hidden = false;
                }
            }
        });

        if (onAttempt) {
            onAttempt({ score, total: questions.length, answers, title: quizTitle });
        }

        if (resultEl) {
            const stats = getPriorStats ? getPriorStats() : null;
            const bestText = stats ? ` · Best: ${stats.bestScore}/${stats.total} (${stats.attempts} attempt${stats.attempts === 1 ? '' : 's'})` : '';
            resultEl.textContent = `You got ${score} of ${questions.length} correct${bestText}.`;
            resultEl.classList.toggle('is-perfect', score === questions.length);
            resultEl.hidden = false;
        }
    }

    formEl.addEventListener('submit', grade);
    formEl.addEventListener('change', markStarted);
    formEl.addEventListener('input', markStarted);
    formEl.addEventListener('click', event => {
        if (event.target.closest('[data-quiz-reset]')) {
            resetAnswers();
        }
    });

    return {
        render,
        resetAnswers
    };
}
