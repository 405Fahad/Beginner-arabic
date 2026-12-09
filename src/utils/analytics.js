const MEASUREMENT_ID = 'G-D93R79Q9L6';
const CONSENT_STORAGE_KEY = 'arabic-study-center:analytics-consent:v1';
const EVENT_PARAMETER_ALLOWLIST = new Set([
    'module', 'category', 'topic', 'deck_id', 'curriculum_part', 'review_status', 'question_count',
    'card_count', 'verb_type', 'form_id', 'table_type'
]);
const EVENT_NAME_ALLOWLIST = new Set([
    'page_view', 'flashcard_reviewed', 'flashcard_deck_completed', 'quiz_started', 'quiz_completed',
    'sarf_kabir_generated', 'sarf_saghir_generated', 'nahw_topic_opened', 'vocabulary_reviewed',
    'grammar_rule_reviewed', 'terminology_reviewed', 'tarkib_practiced', 'study_session_completed',
    'feedback_page_opened', 'feedback_submission_started'
]);
const STUDY_EVENTS = new Set([
    'flashcard_reviewed', 'flashcard_deck_completed', 'quiz_started', 'quiz_completed',
    'sarf_kabir_generated', 'sarf_saghir_generated', 'vocabulary_reviewed',
    'grammar_rule_reviewed', 'terminology_reviewed', 'tarkib_practiced'
]);

function isLocalEnvironment(locationRef) {
    if (!locationRef || locationRef.protocol === 'file:') return true;
    const hostname = String(locationRef.hostname || '').toLowerCase();
    return hostname === 'localhost'
        || hostname === '::1'
        || hostname === '[::1]'
        || /^127(?:\.\d{1,3}){3}$/.test(hostname)
        || hostname.endsWith('.localhost')
        || hostname.endsWith('.local');
}

function readConsent(storage) {
    try {
        const value = storage?.getItem(CONSENT_STORAGE_KEY);
        return value === 'granted' || value === 'denied' ? value : null;
    } catch {
        return null;
    }
}

function writeConsent(storage, value) {
    try {
        storage?.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
        // Analytics consent remains in memory for this page if storage is unavailable.
    }
}

function safeRoute(view, subRoute) {
    const supportedViews = new Set(['home', 'vocabulary', 'terminology', 'rules', 'reading', 'sarf', 'resources', 'feedback']);
    const safeView = supportedViews.has(view) ? view : 'home';
    const safeSubRoute = safeView === 'rules' && typeof subRoute === 'string'
        && /^[a-z0-9~-]{1,80}$/i.test(subRoute)
        ? subRoute.toLowerCase()
        : null;
    const route = safeSubRoute ? `/${safeView}/${safeSubRoute}` : `/${safeView}`;
    const viewTitles = {
        home: 'Home', vocabulary: 'Vocabulary', terminology: 'Terminology',
        rules: 'Rules', reading: 'Reading Practice', sarf: 'Sarf Tables', resources: 'External Resources', feedback: 'Feedback & Requests'
    };
    const title = safeSubRoute
        ? `Rules · ${safeSubRoute} | Arabic Study Center`
        : `${viewTitles[safeView]} | Arabic Study Center`;
    return { view: safeView, subRoute: safeSubRoute, route, title };
}

function routeFromHash(hash) {
    const parts = String(hash || '').replace(/^#/, '').split('/');
    let view = parts[0] || 'home';
    let subRoute = parts[1] || null;
    try {
        view = decodeURIComponent(view);
        subRoute = subRoute ? decodeURIComponent(subRoute) : null;
    } catch {
        return safeRoute('home', null);
    }
    return safeRoute(view, subRoute);
}

function sanitizeParameters(parameters) {
    const safe = {};
    Object.entries(parameters || {}).forEach(([key, value]) => {
        if (!EVENT_PARAMETER_ALLOWLIST.has(key)) return;
        if (typeof value === 'string' && value.length > 0 && value.length <= 100) {
            safe[key] = value;
        } else if (Number.isInteger(value) && value >= 0 && value <= 10000) {
            safe[key] = value;
        }
    });
    return safe;
}

export function createAnalytics(windowRef = typeof window !== 'undefined' ? window : null) {
    const localEnvironment = isLocalEnvironment(windowRef?.location);
    const storage = (() => {
        try { return windowRef?.localStorage || null; } catch { return null; }
    })();
    let consent = localEnvironment ? 'denied' : readConsent(storage);
    let initialized = false;
    let currentRoute = routeFromHash(windowRef?.location?.hash);
    let lastPageViewKey = null;
    let studyActivity = false;
    let lastActivityModule = null;
    let sessionCompleted = false;

    function pageLocation(route = currentRoute) {
        const origin = windowRef?.location?.origin || '';
        const pathname = windowRef?.location?.pathname || '/';
        return `${origin}${pathname}#${route.route.slice(1)}`;
    }

    function enqueue(...args) {
        try {
            if (typeof windowRef?.gtag === 'function') windowRef.gtag(...args);
        } catch {
            // A blocked or unavailable analytics script must not affect the study app.
        }
    }

    function initialize() {
        if (initialized || localEnvironment || consent !== 'granted' || !windowRef?.document) return;
        initialized = true;

        windowRef.dataLayer = windowRef.dataLayer || [];
        windowRef.gtag = windowRef.gtag || function gtag() {
            windowRef.dataLayer.push(arguments);
        };
        enqueue('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        enqueue('consent', 'update', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        enqueue('js', new Date());
        enqueue('config', MEASUREMENT_ID, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: pageLocation(),
            page_title: currentRoute.title
        });

        const scriptId = 'google-analytics-gtag';
        if (!windowRef.document.getElementById(scriptId)) {
            const script = windowRef.document.createElement('script');
            script.id = scriptId;
            script.async = true;
            script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
            script.onerror = () => {
                // The queued dataLayer calls are inert if the network blocks this script.
            };
            windowRef.document.head.append(script);
        }
    }

    function track(eventName, parameters = {}) {
        if (!EVENT_NAME_ALLOWLIST.has(eventName) || localEnvironment || consent !== 'granted') return false;
        initialize();
        const safe = sanitizeParameters(parameters);
        enqueue('event', eventName, {
            ...safe,
            page_location: pageLocation(),
            page_title: currentRoute.title
        });
        if (STUDY_EVENTS.has(eventName)) {
            studyActivity = true;
            if (typeof safe.module === 'string') lastActivityModule = safe.module;
        }
        return true;
    }

    function trackPageView(view, subRoute = null) {
        currentRoute = safeRoute(view, subRoute);
        if (localEnvironment || consent !== 'granted') return false;
        const key = `${currentRoute.route}|${pageLocation(currentRoute)}`;
        if (key === lastPageViewKey) return false;
        initialize();
        lastPageViewKey = key;
        enqueue('event', 'page_view', {
            page_title: currentRoute.title,
            page_location: pageLocation(currentRoute),
            module: currentRoute.view,
            ...(currentRoute.subRoute ? { topic: currentRoute.subRoute } : {}),
            page_referrer: windowRef?.document?.referrer
                ? (() => {
                    try { return new URL(windowRef.document.referrer).origin; } catch { return ''; }
                })()
                : ''
        });
        return true;
    }

    function setConsent(nextConsent) {
        if (localEnvironment) return;
        consent = nextConsent === 'granted' ? 'granted' : 'denied';
        writeConsent(storage, consent);
        if (consent === 'granted') {
            sessionCompleted = false;
            initialize();
            if (currentRoute) trackPageView(currentRoute.view, currentRoute.subRoute);
            return;
        }
        studyActivity = false;
        lastActivityModule = null;
        sessionCompleted = true;
        if (initialized) {
            enqueue('consent', 'update', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
        }
        lastPageViewKey = null;
    }

    function completeStudySession() {
        if (!studyActivity || sessionCompleted || consent !== 'granted' || localEnvironment) return;
        sessionCompleted = true;
        const parameters = lastActivityModule ? { module: lastActivityModule } : {};
        track('study_session_completed', parameters);
    }

    if (!localEnvironment && windowRef?.addEventListener) {
        windowRef.addEventListener('pagehide', completeStudySession);
    }

    return {
        initialize,
        track,
        trackPageView,
        setConsent,
        getConsent: () => consent,
        isAvailable: () => !localEnvironment,
        getMeasurementId: () => MEASUREMENT_ID
    };
}

export function bindAnalyticsConsent(analytics, documentRef = typeof document !== 'undefined' ? document : null) {
    if (!documentRef) return;
    const panel = documentRef.getElementById('analytics-consent');
    const settingsButton = documentRef.getElementById('analytics-settings');
    const message = documentRef.getElementById('analytics-consent-message');
    const acceptButton = documentRef.getElementById('analytics-consent-accept');
    const rejectButton = documentRef.getElementById('analytics-consent-reject');
    if (!panel || !settingsButton || !acceptButton || !rejectButton) return;

    if (!analytics.isAvailable()) {
        settingsButton.hidden = true;
        panel.hidden = true;
        return;
    }

    function openPanel({ focus = false } = {}) {
        if (message) {
            message.textContent = analytics.getConsent() === 'granted'
                ? 'Analytics is on. Page views and feature usage are shared; study answers, scores, search terms, root letters, and progress records are not.'
                : 'Optional analytics shares page views and feature usage to help improve the site. Study answers, scores, search terms, root letters, and progress records are not sent.';
        }
        panel.hidden = false;
        if (focus) acceptButton.focus();
    }

    settingsButton.addEventListener('click', () => openPanel({ focus: true }));
    acceptButton.addEventListener('click', () => {
        analytics.setConsent('granted');
        panel.hidden = true;
    });
    rejectButton.addEventListener('click', () => {
        analytics.setConsent('denied');
        panel.hidden = true;
    });

    if (analytics.getConsent() === null) openPanel();
}
