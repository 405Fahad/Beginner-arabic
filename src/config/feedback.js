/**
 * Create a Formspree form and replace this placeholder with its public endpoint:
 * https://formspree.io/f/FORM_ID
 * Set the recipient email in the Formspree dashboard, not in this public file.
 */
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID';

export function isFormspreeConfigured() {
    return /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+$/.test(FORMSPREE_ENDPOINT);
}
