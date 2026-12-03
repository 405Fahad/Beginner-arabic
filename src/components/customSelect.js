import { el } from '../utils/dom.js';

const ARABIC_RE = /[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;

function enhance(select) {
    if (select.dataset.customSelect === 'true') return;
    select.dataset.customSelect = 'true';
    const wrapper = el('div', { className: 'pretty-select' });
    const trigger = el('button', {
        className: 'pretty-select-trigger',
        attrs: { type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false' }
    });
    const popup = el('div', { className: 'pretty-select-popup', attrs: { hidden: '' } });
    const options = el('div', { className: 'pretty-select-options', attrs: { role: 'listbox' } });
    popup.append(options);
    select.parentNode.insertBefore(wrapper, select);
    wrapper.append(select, trigger, popup);
    select.classList.add('pretty-select-native');

    function sync() {
        const selected = select.selectedOptions[0];
        trigger.replaceChildren();
        const label = el('span', { text: selected?.textContent || 'Choose…' });
        if (ARABIC_RE.test(label.textContent)) label.classList.add('pretty-select-arabic');
        trigger.append(label, el('i', { className: 'fa-solid fa-chevron-down', attrs: { 'aria-hidden': 'true' } }));
        options.replaceChildren(...[...select.options].map(option => {
            const item = el('button', {
                className: `pretty-select-option${option.selected ? ' is-selected' : ''}`,
                text: option.textContent,
                attrs: { type: 'button', role: 'option', 'aria-selected': String(option.selected), disabled: option.disabled }
            });
            if (ARABIC_RE.test(option.textContent)) item.classList.add('pretty-select-arabic');
            item.addEventListener('click', () => {
                select.value = option.value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                sync();
                close();
                trigger.focus();
            });
            return item;
        }));
    }
    function close() {
        popup.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
    }
    trigger.addEventListener('click', () => {
        const open = popup.hidden;
        document.querySelectorAll('.pretty-select-popup:not([hidden])').forEach(node => { node.hidden = true; });
        document.querySelectorAll('.pretty-select-trigger[aria-expanded="true"]').forEach(node => node.setAttribute('aria-expanded', 'false'));
        popup.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
    });
    trigger.addEventListener('keydown', event => {
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowDown' && popup.hidden) {
            event.preventDefault();
            popup.hidden = false;
            trigger.setAttribute('aria-expanded', 'true');
            options.querySelector('button:not(:disabled)')?.focus();
        }
    });
    options.addEventListener('keydown', event => {
        const buttons = [...options.querySelectorAll('button:not(:disabled)')];
        const index = buttons.indexOf(document.activeElement);
        if (event.key === 'Escape') { close(); trigger.focus(); }
        if (event.key === 'ArrowDown') { event.preventDefault(); buttons[Math.min(index + 1, buttons.length - 1)]?.focus(); }
        if (event.key === 'ArrowUp') { event.preventDefault(); buttons[Math.max(index - 1, 0)]?.focus(); }
    });
    document.addEventListener('click', event => { if (!wrapper.contains(event.target)) close(); });
    select.addEventListener('change', sync);
    new MutationObserver(sync).observe(select, { childList: true, subtree: true, attributes: true });
    sync();
}

export function initCustomSelects() {
    document.querySelectorAll('select').forEach(enhance);
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        if (node.matches?.('select')) enhance(node);
        node.querySelectorAll?.('select').forEach(enhance);
    }))).observe(document.body, { childList: true, subtree: true });
}
