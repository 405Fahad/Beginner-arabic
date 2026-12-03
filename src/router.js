import { byId } from './utils/dom.js';

export const SUPPORTED_VIEWS = ['home', 'vocabulary', 'terminology', 'rules', 'sarf', 'resources', 'feedback'];

export function parseHashRoute(hashString) {
    const cleaned = String(hashString || '').replace(/^#/, '');
    if (!cleaned) return { view: 'home', subRoute: null };
    const parts = cleaned.split('/');
    let view = parts[0];
    let subRoute = null;
    try {
        view = decodeURIComponent(view);
        subRoute = parts[1] ? decodeURIComponent(parts[1]) : null;
    } catch {
        return { view: 'home', subRoute: null };
    }
    if (!SUPPORTED_VIEWS.includes(view)) {
        return { view: 'home', subRoute: null };
    }
    return { view, subRoute };
}

export function createRouter({ sections, progressStore, onSectionError, onPageView }) {
    let activeView = 'home';
    let lastRoute = parseHashRoute(location.hash);

    async function navigateTo(view, subRoute = null, { updateUrl = true, push = false } = {}) {
        const previousRoute = lastRoute;
        const targetView = SUPPORTED_VIEWS.includes(view) ? view : 'home';
        activeView = targetView;

        SUPPORTED_VIEWS.forEach(name => {
            const panel = byId(`mode-${name}`);
            const button = byId(`nav-${name}`);
            const isCurrent = name === targetView;
            if (panel) panel.hidden = !isCurrent;
            if (button) {
                button.classList.toggle('is-active', isCurrent);
                button.setAttribute('aria-current', isCurrent ? 'page' : 'false');
            }
        });

        if (updateUrl) {
            const nextHash = subRoute && targetView === 'rules'
                ? `#${targetView}/${encodeURIComponent(subRoute)}`
                : `#${targetView}`;
            if (location.hash !== nextHash) {
                if (push) history.pushState(null, '', nextHash);
                else history.replaceState(null, '', nextHash);
            }
        }

        if (progressStore && targetView !== 'home' && targetView !== 'feedback' && targetView !== 'resources') {
            progressStore.setLastVisited(targetView, targetView === 'rules' ? subRoute : null);
        }

        const controller = sections[targetView];
        if (controller?.onEnter) {
            try {
                await controller.onEnter(subRoute, { previousRoute });
            } catch (error) {
                if (onSectionError) onSectionError(targetView, error);
            }
        }
        const activeRoute = parseHashRoute(location.hash);
        lastRoute = activeRoute;
        if (onPageView) onPageView(activeRoute.view, activeRoute.subRoute);
    }

    function syncFromHash() {
        const { view, subRoute } = parseHashRoute(location.hash);
        navigateTo(view, subRoute, { updateUrl: false });
    }

    function setHashSilently(nextHash, push = false) {
        if (location.hash === nextHash) return;
        if (push) history.pushState(null, '', nextHash);
        else history.replaceState(null, '', nextHash);
        const nextRoute = parseHashRoute(nextHash);
        lastRoute = nextRoute;
        if (onPageView) onPageView(nextRoute.view, nextRoute.subRoute);
    }

    return {
        getActiveView: () => activeView,
        navigateTo,
        syncFromHash,
        setHashSilently
    };
}
