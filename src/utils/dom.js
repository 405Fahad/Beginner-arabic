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

const ARABIC_RUN_RE = /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)/g;

export function setMixedScriptText(container, value) {
    const parts = String(value || '').split(ARABIC_RUN_RE);
    container.replaceChildren(...parts.filter(Boolean).map(part => {
        if (!/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(part)) {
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
