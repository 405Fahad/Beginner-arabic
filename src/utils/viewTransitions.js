export function prefersReducedMotion() {
    return typeof window !== 'undefined'
        && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function transitionDOM(update, { enabled = true } = {}) {
    if (typeof update !== 'function') return null;
    const startTransition = typeof document !== 'undefined' ? document.startViewTransition : null;
    if (!enabled || !startTransition || prefersReducedMotion() || document.visibilityState === 'hidden') {
        update();
        return null;
    }

    document.documentElement.classList.add('supports-view-transitions');
    let applied = false;
    try {
        const transition = document.startViewTransition(() => {
            applied = true;
            update();
        });
        // A newer transition can interrupt an in-flight one; the newest update still wins.
        [transition.updateCallbackDone, transition.ready, transition.finished]
            .forEach(promise => promise?.catch(() => {}));
        return transition;
    } catch {
        if (!applied) update();
        return null;
    }
}
