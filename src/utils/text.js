const ARABIC_SCRIPT_RE = /\p{Script=Arabic}/u;
const ARABIC_DIACRITICS_RE = /[\u064B-\u065F\u0670\u0640]/g;

export function hasArabicScript(value) {
    return typeof value === 'string' && ARABIC_SCRIPT_RE.test(value);
}

export function stripArabicDiacritics(value) {
    if (typeof value !== 'string') return '';
    return value.normalize('NFC').replace(ARABIC_DIACRITICS_RE, '');
}

export function cleanRootLetter(value) {
    return stripArabicDiacritics(typeof value === 'string' ? value.trim() : '');
}

export function normalizeSearchQuery(value) {
    return typeof value === 'string' ? value.trim().toLocaleLowerCase() : '';
}

export function slugifyId(value) {
    return String(value || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48) || 'item';
}

export function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
