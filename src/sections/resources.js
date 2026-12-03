import {
    RESOURCE_TYPES,
    RESOURCE_TYPE_EMPTY_STATES,
    SARF_AUDIO_RECORDINGS,
    SARF_GAMES_SOURCE
} from '../data/externalResources.js';

function makeElement(tag, className, text = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

function activityCount() {
    return SARF_GAMES_SOURCE.units.reduce((total, group) => total + group.games.length, 0);
}

function buildAudioCard(record) {
    const card = makeElement('article', 'resource-audio-card');
    const topLine = makeElement('div', 'resource-audio-topline');
    const icon = makeElement('span', 'resource-audio-icon');
    const iconGlyph = makeElement('i', 'fa-solid fa-headphones');
    iconGlyph.setAttribute('aria-hidden', 'true');
    icon.append(iconGlyph);
    topLine.append(icon, makeElement('span', 'resource-audio-unit', record.unit));

    const copy = makeElement('div', 'resource-audio-copy');
    const title = makeElement('h3', '', record.topic);
    if (record.arabic) {
        const arabicTitle = makeElement('span', 'font-arabic', record.arabic);
        arabicTitle.lang = 'ar';
        arabicTitle.dir = 'rtl';
        title.append(arabicTitle);
    }
    copy.append(title, makeElement('p', '', record.description));

    const link = makeElement('a', 'resource-audio-link', 'Open recordings');
    link.href = record.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const linkIcon = makeElement('i', 'fa-solid fa-arrow-up-right-from-square');
    linkIcon.setAttribute('aria-hidden', 'true');
    link.append(linkIcon);
    card.append(topLine, copy, link);
    return card;
}

export function initResourcesSection() {
    const groupsContainer = document.getElementById('resource-game-groups');
    const audioContainer = document.getElementById('resource-audio-groups');
    const audioSection = document.getElementById('resource-audio-section');
    const audioCount = document.getElementById('resource-audio-count');
    const searchInput = document.getElementById('resource-search');
    const resultCount = document.getElementById('resource-results-count');
    const unitFilters = document.getElementById('resource-game-filters');
    const emptyState = document.getElementById('resource-empty-state');
    const emptyTitle = document.getElementById('resource-empty-title');
    const emptyCopy = document.getElementById('resource-empty-copy');
    const countBadge = document.getElementById('sarf-games-count');
    if (!groupsContainer || !audioContainer || !searchInput || !emptyState) return {};

    let selectedType = 'all';
    let selectedUnit = 'all';
    let query = '';
    const totalActivities = activityCount();
    if (countBadge) countBadge.textContent = String(totalActivities);
    if (audioCount) audioCount.textContent = `${SARF_AUDIO_RECORDINGS.length} recording sets`;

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
        const matchesAudio = selectedType === 'all' || selectedType === 'audio';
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

        const matchingAudio = matchesAudio
            ? SARF_AUDIO_RECORDINGS.filter(record => {
                if (selectedUnit !== 'all' && record.unit !== selectedUnit) return false;
                if (!query) return true;
                return `${record.unit} ${record.topic} ${record.arabic} ${record.description} FSTU Sarf audio recordings`.toLocaleLowerCase().includes(query);
            })
            : [];

        groupsContainer.replaceChildren();
        matchingGroups.forEach((group, index) => {
            groupsContainer.append(buildTopic(group, group.matchingGames, index));
        });
        audioContainer.replaceChildren(...matchingAudio.map(buildAudioCard));

        const visibleActivities = matchingGroups.reduce((sum, group) => sum + group.matchingGames.length, 0);
        const isEmpty = matchingGroups.length === 0 && matchingAudio.length === 0;
        groupsContainer.hidden = matchingGroups.length === 0;
        if (audioSection) audioSection.hidden = matchingAudio.length === 0;
        emptyState.hidden = !isEmpty;
        if (unitFilters) {
            const availableUnits = selectedType === 'games'
                ? [...new Set(SARF_GAMES_SOURCE.units.map(group => group.unit))]
                : selectedType === 'audio'
                    ? [...new Set(SARF_AUDIO_RECORDINGS.map(record => record.unit))]
                    : [];
            unitFilters.hidden = !availableUnits.length;
            if (availableUnits.length) {
                const availableSelection = selectedUnit === 'all' || availableUnits.includes(selectedUnit)
                    ? selectedUnit
                    : 'all';
                selectedUnit = availableSelection;
                unitFilters.replaceChildren();
                unitFilters.append(makeElement('span', 'resource-unit-label', 'Unit:'));
                ['all', ...availableUnits].forEach(unit => {
                    const button = makeElement('button', `resource-unit-filter${unit === selectedUnit ? ' is-active' : ''}`, unit === 'all' ? 'All' : unit);
                    button.type = 'button';
                    button.dataset.resourceUnit = unit;
                    button.setAttribute('aria-pressed', String(unit === selectedUnit));
                    unitFilters.append(button);
                });
            }
        }

        if (unitFilters && !unitFilters.hidden) {
            unitFilters.setAttribute('aria-label', `Filter ${selectedType === 'audio' ? 'audio recordings' : 'Sarf games'} by unit`);
        }

        if (resultCount) {
            if (selectedType === 'audio') {
                resultCount.textContent = `${matchingAudio.length} recording ${matchingAudio.length === 1 ? 'set' : 'sets'}`;
            } else if (selectedType === 'games') {
                resultCount.textContent = `${visibleActivities} ${visibleActivities === 1 ? 'activity' : 'activities'} · ${matchingGroups.length} topics`;
            } else {
                resultCount.textContent = `${visibleActivities} game activities · ${matchingAudio.length} audio recording sets`;
            }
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
            selectedUnit = 'all';
            document.querySelectorAll('[data-resource-type]').forEach(item => {
                const isActive = item === button;
                item.classList.toggle('is-active', isActive);
                item.setAttribute('aria-pressed', String(isActive));
            });
            render();
        });
    });

    unitFilters?.addEventListener('click', event => {
        const button = event.target.closest('[data-resource-unit]');
        if (!button) return;
        selectedUnit = button.dataset.resourceUnit;
        render();
    });

    searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLocaleLowerCase();
        render();
    });

    render();
    return { onEnter: render };
}
