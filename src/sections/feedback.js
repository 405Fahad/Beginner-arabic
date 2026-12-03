import { FORMSPREE_ENDPOINT, isFormspreeConfigured } from '../config/feedback.js';

const ROUTE_LABELS = {
    home: 'Home',
    vocabulary: 'Vocabulary',
    terminology: 'Terminology',
    rules: 'Grammar Rules',
    sarf: 'Sarf Tables',
    feedback: 'Feedback & Requests'
};

function routeDetails(route) {
    if (!route || !ROUTE_LABELS[route.view] || route.view === 'feedback') return null;
    const label = route.view === 'rules' && route.subRoute
        ? `Grammar Rules (${route.subRoute})`
        : ROUTE_LABELS[route.view];
    const hash = route.view === 'rules' && route.subRoute
        ? `#rules/${encodeURIComponent(route.subRoute)}`
        : `#${route.view}`;
    return { label, hash };
}

export function initFeedbackSection({ analytics }) {
    const form = document.getElementById('feedback-form');
    const categoryField = document.getElementById('feedback-category');
    const sectionField = document.getElementById('feedback-section');
    const nameField = document.getElementById('feedback-name');
    const emailField = document.getElementById('feedback-email');
    const subjectField = document.getElementById('feedback-subject');
    const messageField = document.getElementById('feedback-message');
    const submittedAtField = document.getElementById('feedback-submitted-at');
    const sourcePageField = document.getElementById('feedback-source-page');
    const configNotice = document.getElementById('feedback-config-notice');
    const submitButton = document.getElementById('feedback-submit');
    const status = document.getElementById('feedback-status');
    const honeypot = form?.elements.namedItem('_gotcha');
    let isSubmitting = false;

    if (!form || !categoryField || !emailField || !messageField || !submitButton || !status) {
        return {};
    }

    if (configNotice) configNotice.hidden = isFormspreeConfigured();

    function track(name, category = '') {
        analytics?.track(name, category ? { category } : {});
    }

    function setStatus(message, isError = false) {
        status.textContent = message;
        status.classList.toggle('is-error', isError);
        status.hidden = !message;
        if (message) status.focus();
    }

    function clearFieldErrors() {
        form.querySelectorAll('[data-error-for]').forEach(error => { error.textContent = ''; });
        form.querySelectorAll('[aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
    }

    function clearFieldError(field) {
        field.removeAttribute('aria-invalid');
        const trigger = field.matches('select')
            ? field.closest('.pretty-select')?.querySelector('.pretty-select-trigger')
            : null;
        trigger?.removeAttribute('aria-invalid');
        const error = form.querySelector(`[data-error-for="${field.name}"]`);
        if (error) error.textContent = '';
    }

    function showFieldError(field, message) {
        field.setAttribute('aria-invalid', 'true');
        const customSelectTrigger = field.matches('select')
            ? field.closest('.pretty-select')?.querySelector('.pretty-select-trigger')
            : null;
        customSelectTrigger?.setAttribute('aria-invalid', 'true');
        const error = form.querySelector(`[data-error-for="${field.name}"]`);
        if (error) error.textContent = message;
    }

    function setSourcePage(previousRoute) {
        if (!sourcePageField) return;
        const details = routeDetails(previousRoute);
        if (details) {
            sourcePageField.value = `${window.location.origin}${window.location.pathname}${details.hash}`;
            sourcePageField.dataset.sourceLabel = details.label;
            return;
        }

        try {
            const referrer = document.referrer ? new URL(document.referrer) : null;
            if (referrer && referrer.origin === window.location.origin && referrer.hash) {
                const hashParts = referrer.hash.slice(1).split('/');
                const inferredRoute = { view: hashParts[0], subRoute: hashParts[1] || null };
                const referrerDetails = routeDetails(inferredRoute);
                if (referrerDetails) {
                    sourcePageField.value = `${window.location.origin}${referrer.pathname}${referrerDetails.hash}`;
                    sourcePageField.dataset.sourceLabel = referrerDetails.label;
                    return;
                }
            }
        } catch {
            // A referrer is optional metadata and must never block the feedback form.
        }
        sourcePageField.value = '';
        delete sourcePageField.dataset.sourceLabel;
    }

    function validate() {
        clearFieldErrors();
        let firstInvalid = null;
        if (!categoryField.value) {
            showFieldError(categoryField, 'Choose a submission category.');
            firstInvalid = categoryField;
        }
        if (emailField.value.trim() && !emailField.validity.valid) {
            showFieldError(emailField, 'Enter a valid email address, or leave this field blank.');
            firstInvalid ||= emailField;
        }
        if (!messageField.value.trim()) {
            showFieldError(messageField, 'Add a message before submitting.');
            firstInvalid ||= messageField;
        }
        if (firstInvalid) {
            setStatus('Please check the highlighted fields and try again.', true);
            track('feedback_submission_failed', categoryField.value);
            const focusTarget = firstInvalid.matches('select')
                ? firstInvalid.closest('.pretty-select')?.querySelector('.pretty-select-trigger') || firstInvalid
                : firstInvalid;
            focusTarget.focus();
            return false;
        }
        return true;
    }

    function setLoading(loading) {
        isSubmitting = loading;
        submitButton.disabled = loading;
        submitButton.setAttribute('aria-busy', String(loading));
        submitButton.querySelector('span').textContent = loading ? 'Sending…' : 'Send feedback';
        submitButton.querySelector('i').className = loading
            ? 'fa-solid fa-spinner fa-spin'
            : 'fa-regular fa-paper-plane';
    }

    async function submit(event) {
        event.preventDefault();
        if (isSubmitting || !validate()) return;

        const category = categoryField.value;
        track('feedback_submission_started', category);
        setStatus('');

        if (honeypot?.value) {
            setStatus('Your feedback could not be sent. Please try again.', true);
            track('feedback_submission_failed', category);
            return;
        }

        if (!isFormspreeConfigured()) {
            setStatus('Feedback delivery is not connected yet. Your message was not sent. Please try again later.', true);
            track('feedback_submission_failed', category);
            return;
        }

        setLoading(true);
        submittedAtField.value = new Date().toISOString();
        const payload = new FormData(form);
        const optionalFields = [
            ['name', nameField], ['email', emailField], ['subject', subjectField], ['related_section', sectionField]
        ];
        optionalFields.forEach(([key, field]) => {
            const value = field?.value.trim() || '';
            if (value) payload.set(key, value);
            else payload.delete(key);
        });

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: payload
            });
            if (!response.ok) {
                const message = response.status === 429
                    ? 'Formspree is receiving submissions too quickly. Please wait a moment and try again.'
                    : 'The form service could not accept your submission. Your message is still here; please try again.';
                setStatus(message, true);
                track('feedback_submission_failed', category);
                return;
            }

            form.reset();
            clearFieldErrors();
            track('feedback_submitted', category);
            setStatus('Thank you for taking the time to help improve the Arabic Study Center. Your feedback has been sent.');
        } catch {
            setStatus('We couldn’t reach the form service. Your message is still here; check your connection and try again.', true);
            track('feedback_submission_failed', category);
        } finally {
            setLoading(false);
        }
    }

    [categoryField, emailField, messageField].forEach(field => {
        field.addEventListener(field.matches('select') ? 'change' : 'input', () => clearFieldError(field));
    });
    form.addEventListener('submit', submit);

    return {
        onEnter(_subRoute, { previousRoute } = {}) {
            setSourcePage(previousRoute);
        }
    };
}
