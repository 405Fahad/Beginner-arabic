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
import { initCustomSelects } from './components/customSelect.js';
import { bindAnalyticsConsent, createAnalytics } from './utils/analytics.js';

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

function bootstrap() {
    initCustomSelects();
    const analytics = createAnalytics();
    analytics.initialize();
    bindAnalyticsConsent(analytics);
    const progressStore = createProgressStore();
    const contentRegistry = createContentRegistry(progressStore);
    let router = null;

    const sections = {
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
        sarf: initSarfSection({
            contentRegistry,
            analytics
        }),
        feedback: initFeedbackSection({ analytics }),
        resources: initResourcesSection()
    };

    router = createRouter({
        sections,
        progressStore,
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

    document.querySelectorAll('[data-open-view]').forEach(button => {
        button.addEventListener('click', () => {
            clearLoadError();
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

    router.syncFromHash();
}

bootstrap();
