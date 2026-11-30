import { el } from '../utils/dom.js';

/**
 * Renders grouped reference lists efficiently using DocumentFragment and incremental chunking
 * so large collections stay responsive on desktop and mobile devices.
 */
export function renderGroupedList(container, groups, {
    emptyMessage = 'No matching items.',
    itemNoun = 'items',
    pageSize = 90,
    visibleLimit = Infinity,
    onLoadMore,
    renderRow
}) {
    if (!groups.length) {
        container.replaceChildren(el('p', { className: 'empty-state', text: emptyMessage }));
        return;
    }

    const fragment = document.createDocumentFragment();
    let renderedCount = 0;
    let totalItems = 0;

    for (const group of groups) {
        totalItems += group.items.length;
    }

    for (const group of groups) {
        if (renderedCount >= visibleLimit) break;
        const remainingBudget = visibleLimit - renderedCount;
        const slice = Number.isFinite(remainingBudget) ? group.items.slice(0, remainingBudget) : group.items;
        if (!slice.length) continue;

        const section = el('section', { className: 'master-category' });
        const copyChildren = [el('h3', { text: group.title })];
        if (group.arabicTitle) {
            copyChildren.push(el('p', {
                className: 'font-arabic',
                text: group.arabicTitle,
                attrs: { lang: 'ar', dir: 'rtl' }
            }));
        }
        const heading = el('header', { className: 'master-category-header' },
            el('div', {}, ...copyChildren),
            el('span', { text: `${group.items.length} ${itemNoun}` })
        );

        const rows = el('div', { className: 'master-category-rows' });
        slice.forEach(item => rows.append(renderRow(item)));
        renderedCount += slice.length;

        section.append(heading, rows);
        fragment.append(section);
    }

    if (renderedCount < totalItems && onLoadMore) {
        const remaining = totalItems - renderedCount;
        const nextIncrement = Math.min(pageSize, remaining);
        const bar = el('div', { className: 'list-pagination-bar' },
            el('span', { text: `Showing ${renderedCount} of ${totalItems} ${itemNoun}` }),
            el('div', { className: 'list-pagination-actions' },
                el('button', {
                    className: 'secondary-button',
                    text: `Show ${nextIncrement} more`,
                    attrs: { type: 'button', 'data-list-more': 'step' }
                }),
                el('button', {
                    className: 'secondary-button',
                    text: 'Show all',
                    attrs: { type: 'button', 'data-list-more': 'all' }
                })
            )
        );
        bar.addEventListener('click', event => {
            const btn = event.target.closest('[data-list-more]');
            if (!btn) return;
            onLoadMore(btn.dataset.listMore === 'all' ? Infinity : visibleLimit + pageSize);
        });
        fragment.append(bar);
    }

    container.replaceChildren(fragment);
}
