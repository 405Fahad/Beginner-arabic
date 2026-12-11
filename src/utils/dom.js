export function byId(id) {
    return document.getElementById(id);
}

export function el(tag, options = {}, ...children) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = options.text;
    if (options.attrs) {
        Object.entries(options.attrs).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                node.setAttribute(key, String(value));
            }
        });
    }
    if (options.dataset) {
        Object.entries(options.dataset).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                node.dataset[key] = String(value);
            }
        });
    }
    children.flat().forEach(child => {
        if (child !== undefined && child !== null) node.append(child);
    });
    return node;
}

const ARABIC_CHARACTERS = '\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
const ARABIC_RUN_RE = new RegExp(`([${ARABIC_CHARACTERS}]+(?:[\\s\\u00A0]+[${ARABIC_CHARACTERS}]+)*)`, 'g');
const ARABIC_CHAR_RE = new RegExp(`[${ARABIC_CHARACTERS}]`);
const ARABIC_LETTER_RE = /[\u0621-\u063A\u0641-\u064A\u066E-\u06D3\u06FA-\u06FC\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFC]/;

export function setMixedScriptText(container, value) {
    const text = String(value || '');
    if (!container.hasAttribute('dir')) {
        const firstStrongCharacter = [...text].find(character => /[A-Za-z]/.test(character) || ARABIC_LETTER_RE.test(character));
        container.dir = firstStrongCharacter && ARABIC_LETTER_RE.test(firstStrongCharacter) ? 'rtl' : 'ltr';
    }
    const parts = text.split(ARABIC_RUN_RE);
    container.replaceChildren(...parts.filter(Boolean).map(part => {
        if (!ARABIC_CHAR_RE.test(part)) {
            return document.createTextNode(part);
        }
        return el('span', {
            className: 'font-arabic arabic-answer-fragment',
            text: part,
            attrs: { lang: 'ar', dir: 'rtl' }
        });
    }));
}

export function clearAndAppend(container, nodes) {
    const fragment = document.createDocumentFragment();
    nodes.forEach(node => fragment.append(node));
    container.replaceChildren(fragment);
}
