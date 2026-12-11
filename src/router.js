import { byId } from './utils/dom.js';
import { transitionDOM } from './utils/viewTransitions.js';

export const SUPPORTED_VIEWS = [
    'landing', 'home', 'vocabulary', 'terminology', 'rules', 'reading', 'sarf', 'resources', 'feedback'
];

const LANDING_ROUTE = { view: 'landing', subRoute: null };

export function parseHashRoute(hashString) {
    const cleaned = String(hashString || '').replace(/^#/, '');
    if (!cleaned) return LANDING_ROUTE;

    const parts = cleaned.split('/');
    let view;
    let subRoute = null;
    try {
        view = decodeURIComponent(parts[0]);
        subRoute = parts[1] ? decodeURIComponent(parts.slice(1).join('/')) : null;
    } catch {
        return { view: null, subRoute: null };
    }
    if (!SUPPORTED_VIEWS.includes(view)) return { view: null, subRoute: null };
    return { view, subRoute };
}

export function createRouter({ sections, progressStore, onSectionError, onPageView, onRouteChange }) {
    let activeView = 'landing';
    let lastRoute = parseHashRoute(location.hash);
    if (!lastRoute.view) lastRoute = LANDING_ROUTE;
    let lastSyncedHash = location.hash;
    let navigationSequence = 0;
    let hasCommittedRoute = false;
    const scrollPositions = new Map();

    function routeHash(view, subRoute = null) {
        return subRoute ? `#${view}/${encodeURIComponent(subRoute)}` : `#${view}`;
    }

    function applyRoute(route) {
        activeView = route.view;
        document.documentElement.dataset.currentView = route.view;
        document.body.dataset.currentView = route.view;

        SUPPORTED_VIEWS.forEach(name => {
            const panel = byId(`mode-${name}`);
            const button = byId(`nav-${name}`);
            const isCurrent = name === route.view;
            if (panel) panel.hidden = !isCurrent;
            if (button) {
                button.classList.toggle('is-active', isCurrent);
                button.setAttribute('aria-current', isCurrent ? 'page' : 'false');
            }
        });

        if (onRouteChange) onRouteChange(route);
    }

    async function navigateTo(view, subRoute = null, {
        updateUrl = true,
        push = updateUrl,
        transition = true
    } = {}) {
        const targetView = SUPPORTED_VIEWS.includes(view) ? view : 'landing';
        const targetRoute = { view: targetView, subRoute: subRoute || null };
        const targetHash = routeHash(targetView, targetRoute.subRoute);
        const previousRoute = lastRoute;
        const previousHash = routeHash(previousRoute.view, previousRoute.subRoute);
        const requestId = ++navigationSequence;

        if (previousHash !== targetHash) scrollPositions.set(previousHash, window.scrollY);

        if (updateUrl && location.hash !== targetHash) {
            if (push) history.pushState(null, '', targetHash);
            else history.replaceState(null, '', targetHash);
        }
        lastSyncedHash = location.hash;

        let sectionError = null;
        const controller = sections[targetView];
        if (controller?.onEnter) {
            try {
                // Prepare hidden content while the current page remains usable. There is no
                // artificial loading pause; the new route appears as soon as it is ready.
                await controller.onEnter(targetRoute.subRoute, { previousRoute });
            } catch (error) {
                sectionError = error;
            }
        }
        if (requestId !== navigationSequence) return;

        const committedRoute = parseHashRoute(location.hash);
        const route = committedRoute.view ? committedRoute : targetRoute;
        const routeChanged = !hasCommittedRoute ||
            routeHash(lastRoute.view, lastRoute.subRoute) !== routeHash(route.view, route.subRoute);
        const update = () => applyRoute(route);
        if (sectionError && onSectionError) onSectionError(targetView, sectionError);
        transitionDOM(update, { enabled: transition });

        lastRoute = route;
        hasCommittedRoute = true;
        if (progressStore && !['landing', 'home', 'feedback', 'resources'].includes(route.view)) {
            progressStore.setLastVisited(route.view, route.view === 'rules' ? route.subRoute : null);
        }

        const restoreY = scrollPositions.get(routeHash(route.view, route.subRoute)) || 0;
        window.requestAnimationFrame(() => window.scrollTo({ top: restoreY, behavior: 'auto' }));
        if (routeChanged && onPageView) onPageView(route.view, route.subRoute);
    }

    function syncFromHash(force = false) {
        if (!force && location.hash === lastSyncedHash) return;
        lastSyncedHash = location.hash;
        const route = parseHashRoute(location.hash);
        // Non-route fragments (such as the accessible skip link) are native page anchors.
        if (!route.view) return;
        navigateTo(route.view, route.subRoute, { updateUrl: false, transition: !force });
    }

    function setHashSilently(nextHash, push = false) {
        if (location.hash === nextHash) return;
        if (push) history.pushState(null, '', nextHash);
        else history.replaceState(null, '', nextHash);
        lastSyncedHash = location.hash;
        const nextRoute = parseHashRoute(nextHash);
        if (!nextRoute.view) return;
        const routeChanged = routeHash(lastRoute.view, lastRoute.subRoute) !== routeHash(nextRoute.view, nextRoute.subRoute);
        lastRoute = nextRoute;
        hasCommittedRoute = true;
        if (onRouteChange) onRouteChange(nextRoute);
        if (routeChanged && onPageView) onPageView(nextRoute.view, nextRoute.subRoute);
    }

    return {
        getActiveView: () => activeView,
        navigateTo,
        syncFromHash,
        setHashSilently
    };
}
