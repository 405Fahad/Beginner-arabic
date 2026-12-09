import { prefersReducedMotion } from '../utils/viewTransitions.js';

export function initLandingSection({ contentRegistry }) {
    const previewCard = document.getElementById('landing-preview-card');
    const flipButton = document.getElementById('landing-preview-flip');
    const flipLabel = flipButton?.querySelector('span');
    const revealItems = [...document.querySelectorAll('[data-reveal]')];
    let samplePromise = null;

    function setPreviewCard(card) {
        if (!card || !previewCard) return;
        document.getElementById('landing-preview-arabic').textContent = card.arabic || '';
        document.getElementById('landing-preview-subtext').textContent = card.subtext || card.category || '';
        document.getElementById('landing-preview-english').textContent = card.english || '';
        document.getElementById('landing-preview-extra').textContent = card.extra || '';
        document.getElementById('landing-preview-position').textContent = `${card.category} · Vocabulary`;
        previewCard.setAttribute('aria-busy', 'false');
        previewCard.classList.add('is-ready');
        if (flipButton) flipButton.disabled = false;
    }

    function loadPreview() {
        if (!samplePromise) {
            samplePromise = contentRegistry.loadVocabulary()
                .then(data => {
                    const sample = data.cards.find(card => card.id === 'vocab-ism-al-isharah-near-this-masculine-singular')
                        || data.cards[0];
                    setPreviewCard(sample);
                    return sample;
                })
                .catch(() => {
                    if (previewCard) previewCard.setAttribute('aria-busy', 'false');
                    if (flipButton) flipButton.disabled = true;
                    return null;
                });
        }
        return samplePromise;
    }

    flipButton?.addEventListener('click', () => {
        const flipped = !previewCard.classList.contains('is-flipped');
        previewCard.classList.toggle('is-flipped', flipped);
        flipButton.setAttribute('aria-pressed', String(flipped));
        if (flipLabel) flipLabel.textContent = flipped ? 'Show Arabic' : 'Reveal meaning';
    });

    document.querySelectorAll('[data-landing-scroll]').forEach(button => {
        button.addEventListener('click', () => {
            const target = document.getElementById(button.dataset.landingScroll);
            target?.scrollIntoView({
                behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                block: 'start'
            });
        });
    });

    if ('IntersectionObserver' in window && !prefersReducedMotion()) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        revealItems.forEach(item => {
            item.classList.add('reveal-pending');
            observer.observe(item);
        });
    } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
    }

    // The landing page paints immediately; the preview's real card data fills in as it loads.
    loadPreview();

    return { onEnter() {} };
}
