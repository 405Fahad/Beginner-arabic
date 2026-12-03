export function initFeedbackSection({ analytics }) {
    const formFrame = document.getElementById('feedback-google-form');
    let started = false;

    // Google Forms is cross-origin, so the parent page cannot read form values or
    // reliably observe the embedded form's success and validation states.
    formFrame?.addEventListener('focus', () => {
        if (started) return;
        started = true;
        analytics?.track('feedback_submission_started');
    });

    return {
        onEnter() {
            started = false;
        }
    };
}
