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

export function clearAndAppend(container, nodes) {
    const fragment = document.createDocumentFragment();
    nodes.forEach(node => fragment.append(node));
    container.replaceChildren(fragment);
}
