import { RESOURCE_TYPES, RESOURCE_TYPE_EMPTY_STATES, SARF_GAMES_SOURCE } from '../data/externalResources.js';

function makeElement(tag, className, text = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

function activityCount() {
    return SARF_GAMES_SOURCE.units.reduce((total, group) => total + group.games.length, 0);
}

export function initResourcesSection() {
    const groupsContainer = document.getElementById('resource-game-groups');
    const searchInput = document.getElementById('resource-search');
    const resultCount = document.getElementById('resource-results-count');
    const unitFilters = document.getElementById('resource-game-filters');
    const emptyState = document.getElementById('resource-empty-state');
    const emptyTitle = document.getElementById('resource-empty-title');
    const emptyCopy = document.getElementById('resource-empty-copy');
    const countBadge = document.getElementById('sarf-games-count');
    const directoryLink = document.getElementById('sarf-games-directory-link');
    const instructionsLink = document.getElementById('sarf-games-instructions-link');
    if (!groupsContainer || !searchInput || !emptyState) return {};

    let selectedType = 'all';
    let selectedUnit = 'all';
    let query = '';
    const totalActivities = activityCount();
    if (countBadge) countBadge.textContent = String(totalActivities);
    if (directoryLink) directoryLink.href = SARF_GAMES_SOURCE.sourceUrl;
    if (instructionsLink) instructionsLink.href = SARF_GAMES_SOURCE.instructionsUrl;

    function buildTopic(group, games, index) {
        const details = makeElement('details', 'resource-topic-card');
        if (index === 0) details.open = true;

        const summary = makeElement('summary', 'resource-topic-summary');
        const number = makeElement('span', 'resource-topic-number', String(index + 1).padStart(2, '0'));
        const copy = makeElement('span', 'resource-topic-copy');
        const titleLine = makeElement('span', 'resource-topic-title-line');
        titleLine.append(makeElement('strong', '', group.topic));
        titleLine.append(makeElement('span', 'resource-topic-arabic font-arabic', group.arabic));
        copy.append(titleLine);
        copy.append(makeElement('span', 'resource-topic-meta', `${group.unit} · ${games.length} practice ${games.length === 1 ? 'activity' : 'activities'}`));
        const chevron = makeElement('i', 'fa-solid fa-chevron-down resource-topic-chevron');
        chevron.setAttribute('aria-hidden', 'true');
        summary.append(number, copy, chevron);
        details.append(summary);

        const activityList = makeElement('div', 'resource-activity-list');
        games.forEach(game => {
            const link = makeElement('a', 'resource-activity-link');
            link.href = game.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            const gameIcon = makeElement('span', 'resource-game-icon');
            const icon = makeElement('i', 'fa-solid fa-play');
            icon.setAttribute('aria-hidden', 'true');
            gameIcon.append(icon);
            const gameCopy = makeElement('span', 'resource-activity-copy');
            gameCopy.append(makeElement('strong', '', game.title));
            gameCopy.append(makeElement('span', '', game.description));
            const externalIcon = makeElement('i', 'fa-solid fa-arrow-up-right-from-square resource-external-icon');
            externalIcon.setAttribute('aria-hidden', 'true');
            link.append(gameIcon, gameCopy, externalIcon);
            activityList.append(link);
        });
        details.append(activityList);
        return details;
    }

    function render() {
        const matchesGames = selectedType === 'all' || selectedType === 'games';
        const matchingGroups = matchesGames
            ? SARF_GAMES_SOURCE.units
                .filter(group => selectedUnit === 'all' || group.unit === selectedUnit)
                .map(group => {
                    const groupText = `${group.unit} ${group.topic} ${group.arabic} ${SARF_GAMES_SOURCE.title} ${SARF_GAMES_SOURCE.provider}`.toLocaleLowerCase();
                    const matchingGames = group.games.filter(game => {
                        if (!query || groupText.includes(query)) return true;
                        return `${game.title} ${game.description}`.toLocaleLowerCase().includes(query);
                    });
                    return { ...group, matchingGames };
                })
                .filter(group => group.matchingGames.length > 0)
            : [];

        groupsContainer.replaceChildren();
        matchingGroups.forEach((group, index) => {
            groupsContainer.append(buildTopic(group, group.matchingGames, index));
        });

        const visibleActivities = matchingGroups.reduce((sum, group) => sum + group.matchingGames.length, 0);
        const isEmpty = matchingGroups.length === 0;
        groupsContainer.hidden = isEmpty;
        emptyState.hidden = !isEmpty;
        if (unitFilters) unitFilters.hidden = !matchesGames;

        if (resultCount) {
            resultCount.textContent = query || selectedUnit !== 'all'
                ? `${visibleActivities} ${visibleActivities === 1 ? 'activity' : 'activities'}`
                : `${visibleActivities} activities · ${matchingGroups.length} topics`;
        }

        if (isEmpty) {
            const typeInfo = RESOURCE_TYPES.find(type => type.id === selectedType);
            emptyTitle.textContent = query
                ? 'No matching resources'
                : `${typeInfo?.label || 'Resources'} are coming soon`;
            emptyCopy.textContent = query
                ? 'Try a different word, topic, or unit.'
                : RESOURCE_TYPE_EMPTY_STATES[selectedType]
                    || 'There are no resources in this collection yet. Try another type or suggest one for the library.';
        }
    }

    document.querySelectorAll('[data-resource-type]').forEach(button => {
        button.addEventListener('click', () => {
            selectedType = button.dataset.resourceType;
            document.querySelectorAll('[data-resource-type]').forEach(item => {
                const isActive = item === button;
                item.classList.toggle('is-active', isActive);
                item.setAttribute('aria-pressed', String(isActive));
            });
            render();
        });
    });

    document.querySelectorAll('[data-resource-unit]').forEach(button => {
        button.addEventListener('click', () => {
            selectedUnit = button.dataset.resourceUnit;
            document.querySelectorAll('[data-resource-unit]').forEach(item => {
                const isActive = item === button;
                item.classList.toggle('is-active', isActive);
                item.setAttribute('aria-pressed', String(isActive));
            });
            render();
        });
    });

    searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLocaleLowerCase();
        render();
    });

    render();
    return { onEnter: render };
}
