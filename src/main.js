import { byId } from './utils/dom.js';
import { createProgressStore } from './storage/progressStore.js';
import { createContentRegistry } from './data/contentRegistry.js';
import { createRouter, SUPPORTED_VIEWS } from './router.js';
import { initHomeSection } from './sections/home.js';
import { initVocabularySection } from './sections/vocabulary.js';
import { initTerminologySection } from './sections/terminology.js';
import { initRulesSection } from './sections/rules.js';
import { initSarfSection } from './sections/sarf.js';
import { initFeedbackSection } from './sections/feedback.js';
import { initResourcesSection } from './sections/resources.js';
import { initReadingSection } from './sections/reading.js';
import { initLandingSection } from './sections/landing.js';
import { initCustomSelects } from './components/customSelect.js';
import { bindAnalyticsConsent, createAnalytics } from './utils/analytics.js';
import { initThemeController } from './utils/theme.js';
import { initCommandPalette } from './components/commandPalette.js';

function showLoadError(view, error) {
    const banner = byId('app-error-banner');
    if (!banner) return;
    banner.textContent = `Could not load the ${view} section. Check your connection or local server and try again.`;
    banner.hidden = false;
    if (typeof console !== 'undefined' && console.error) {
        console.error(`[Arabic Study Center] Failed loading "${view}":`, error);
    }
}

function clearLoadError() {
    const banner = byId('app-error-banner');
    if (banner) {
        banner.hidden = true;
        banner.textContent = '';
    }
}

const VIEW_TITLES = {
    landing: 'Arabic Study Center', home: 'Study desk', vocabulary: 'Vocabulary', terminology: 'Terminology', rules: 'Rules',
    reading: 'Reading Practice', sarf: 'Sarf Tables', resources: 'Resources', feedback: 'Feedback & Requests'
};

function renderBreadcrumb(route) {
    const breadcrumb = byId('contextual-breadcrumb');
    if (!breadcrumb) return;
    if (route.view === 'home' || route.view === 'landing') {
        breadcrumb.hidden = true;
        breadcrumb.replaceChildren();
        document.title = route.view === 'landing'
            ? 'Arabic Study Center · Arabic, studied with structure'
            : 'Study desk · Arabic Study Center';
        return;
    }
    const home = document.createElement('a');
    home.href = '#home';
    home.textContent = 'Home';
    const separator = document.createElement('span');
    separator.className = 'breadcrumb-separator';
    separator.setAttribute('aria-hidden', 'true');
    separator.textContent = '/';
    const current = document.createElement('span');
    current.textContent = VIEW_TITLES[route.view] || 'Study';
    const nodes = [home, separator, current];
    if (route.subRoute?.startsWith('search:')) {
        current.removeAttribute('aria-current');
        const searchSeparator = separator.cloneNode(true);
        const searchLabel = document.createElement('span');
        searchLabel.textContent = 'Search results';
        nodes.push(searchSeparator, searchLabel);
    } else if (route.view === 'rules' && route.subRoute && !byId('rule-detail')?.hidden) {
        current.removeAttribute('aria-current');
        const title = byId('rule-title')?.textContent?.trim();
        if (title) {
            nodes.push(separator.cloneNode(true));
            const lesson = document.createElement('span');
            lesson.textContent = title;
            lesson.setAttribute('aria-current', 'page');
            nodes.push(lesson);
        }
    } else if (route.view === 'reading' && (route.subRoute === 'resume' || route.subRoute?.startsWith('item:')) && !byId('reading-workspace')?.hidden) {
        current.removeAttribute('aria-current');
        const title = byId('reading-current-title')?.textContent?.trim();
        if (title) {
            nodes.push(separator.cloneNode(true));
            const item = document.createElement('span');
            item.textContent = title;
            item.setAttribute('aria-current', 'page');
            nodes.push(item);
        }
    }
    current.setAttribute('aria-current', 'page');
    breadcrumb.replaceChildren(...nodes);
    breadcrumb.hidden = false;
    const contextTitle = route.view === 'rules' && !byId('rule-detail')?.hidden
        ? byId('rule-title')?.textContent?.trim()
        : route.view === 'reading' && !byId('reading-workspace')?.hidden
            ? byId('reading-current-title')?.textContent?.trim()
            : '';
    document.title = `${contextTitle || VIEW_TITLES[route.view]} · Arabic Study Center`;
}

function updateExploreNavigation(route) {
    document.querySelectorAll('.nav-more-item[data-open-view]').forEach(button => {
        const isCurrent = button.dataset.openView === route.view;
        button.classList.toggle('is-active', isCurrent);
        button.setAttribute('aria-current', isCurrent ? 'page' : 'false');
    });

    const isExploreDestination = ['terminology', 'sarf', 'resources', 'feedback'].includes(route.view);
    const exploreToggle = byId('mobile-more-toggle');
    exploreToggle?.classList.toggle('is-active', isExploreDestination);
    exploreToggle?.setAttribute('aria-current', isExploreDestination ? 'page' : 'false');
}

function bootstrap() {
    initThemeController();
    initCustomSelects();
    const analytics = createAnalytics();
    analytics.initialize();
    bindAnalyticsConsent(analytics);
    const progressStore = createProgressStore();
    const contentRegistry = createContentRegistry(progressStore);
    let router = null;

    const sarfSection = initSarfSection({ contentRegistry, analytics });
    const sections = {
        landing: initLandingSection({ contentRegistry }),
        home: initHomeSection({
            contentRegistry,
            progressStore,
            onNavigate: (view, subRoute) => router.navigateTo(view, subRoute)
        }),
        vocabulary: initVocabularySection({
            contentRegistry,
            progressStore,
            analytics,
            isSectionActive: () => router.getActiveView() === 'vocabulary'
        }),
        terminology: initTerminologySection({
            contentRegistry,
            progressStore,
            analytics,
            isSectionActive: () => router.getActiveView() === 'terminology'
        }),
        rules: initRulesSection({
            contentRegistry,
            progressStore,
            analytics,
            isSectionActive: () => router.getActiveView() === 'rules',
            onRouteChange: (hash, push) => router.setHashSilently(hash, push)
        }),
        reading: initReadingSection({ progressStore }),
        sarf: sarfSection,
        feedback: initFeedbackSection({ analytics }),
        resources: initResourcesSection()
    };

    router = createRouter({
        sections,
        progressStore,
        onRouteChange: route => {
            const isLanding = route.view === 'landing';
            document.getElementById('public-header').hidden = !isLanding;
            document.getElementById('public-main').hidden = !isLanding;
            document.getElementById('public-footer').hidden = !isLanding;
            document.getElementById('app-header').hidden = isLanding;
            document.getElementById('main-content').hidden = isLanding;
            document.getElementById('app-footer').hidden = isLanding;
            document.getElementById('skip-link').href = isLanding ? '#public-main' : '#main-content';
            renderBreadcrumb(route);
            updateExploreNavigation(route);
            document.documentElement.removeAttribute('data-initial-view');
        },
        onPageView: (view, subRoute) => {
            analytics.trackPageView(view, subRoute);
            if (view === 'feedback') analytics.track('feedback_page_opened');
        },
        onSectionError: showLoadError
    });

    SUPPORTED_VIEWS.forEach(view => {
        const navBtn = byId(`nav-${view}`);
        if (navBtn) {
            navBtn.addEventListener('click', () => {
                clearLoadError();
                router.navigateTo(view);
            });
        }
    });

    const moreToggle = byId('mobile-more-toggle');
    const primaryNav = document.querySelector('.primary-nav');
    function closeMobileMore() {
        primaryNav?.classList.remove('is-more-open');
        moreToggle?.setAttribute('aria-expanded', 'false');
    }
    moreToggle?.addEventListener('click', () => {
        const open = !primaryNav?.classList.contains('is-more-open');
        primaryNav?.classList.toggle('is-more-open', open);
        moreToggle.setAttribute('aria-expanded', String(open));
    });
    SUPPORTED_VIEWS.forEach(view => byId(`nav-${view}`)?.addEventListener('click', closeMobileMore));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && primaryNav?.classList.contains('is-more-open')) {
            closeMobileMore();
            moreToggle?.focus();
        }
    });
    document.addEventListener('click', event => {
        if (primaryNav?.classList.contains('is-more-open') && !event.target.closest('.primary-nav')) closeMobileMore();
    });

    const tourDialog = byId('home-tour-dialog');
    const tourOpen = byId('home-tour-open');
    tourOpen?.addEventListener('click', () => tourDialog?.showModal());
    tourDialog?.querySelectorAll('[data-tour-close]').forEach(button => button.addEventListener('click', () => tourDialog.close()));
    tourDialog?.querySelector('[data-tour-start]')?.addEventListener('click', () => {
        tourDialog.close();
        router.navigateTo('rules');
    });
    tourDialog?.addEventListener('click', event => {
        if (event.target === tourDialog) tourDialog.close();
    });

    initCommandPalette({ contentRegistry, router });

    // The complete interactive Tarkīb workbook is hosted as a static page so
    // its large source and analysis modules do not affect the main study app.
    const tarkibWorkbookLink = byId('tarkib-workbook-link');
    if (tarkibWorkbookLink) {
        tarkibWorkbookLink.addEventListener('click', () => {
            closeMobileMore();
            location.assign(new URL('tarkib-workbook/', document.baseURI).href);
        });
    }

    document.querySelectorAll('[data-open-view]').forEach(button => {
        button.addEventListener('click', () => {
            clearLoadError();
            if (button.closest('.nav-more-panel')) closeMobileMore();
            router.navigateTo(button.dataset.openView);
        });
    });

    document.querySelectorAll('[data-view-link]').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            clearLoadError();
            router.navigateTo(link.dataset.viewLink);
        });
    });

    window.addEventListener('hashchange', () => {
        clearLoadError();
        router.syncFromHash();
    });
    window.addEventListener('popstate', () => {
        clearLoadError();
        router.syncFromHash();
    });

    router.syncFromHash(true);
}

bootstrap();
