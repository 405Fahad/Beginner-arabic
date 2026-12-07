const THEME_STORAGE_KEY = 'arabic-study-center:theme:v1';

function readSavedTheme() {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        return saved === 'dark' || saved === 'light' ? saved : null;
    } catch {
        return null;
    }
}

export function initThemeController() {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-toggle-label');
    const icon = button?.querySelector('i');
    const systemPreference = window.matchMedia('(prefers-color-scheme: dark)');
    let savedTheme = readSavedTheme();
    let activeTheme = root.dataset.theme === 'dark' ? 'dark' : 'light';

    function applyTheme(theme, persist = false) {
        activeTheme = theme === 'dark' ? 'dark' : 'light';
        root.dataset.theme = activeTheme;
        root.style.colorScheme = activeTheme;
        if (button) {
            const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
            button.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
            button.setAttribute('title', `Switch to ${nextTheme} theme`);
            button.setAttribute('aria-pressed', String(activeTheme === 'dark'));
        }
        if (label) label.textContent = activeTheme === 'dark' ? 'Light' : 'Dark';
        if (icon) icon.className = activeTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-regular fa-moon';
        if (persist) {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
                savedTheme = activeTheme;
            } catch {
                // The selected theme remains active for this page session.
            }
        }
    }

    applyTheme(activeTheme);
    button?.addEventListener('click', () => applyTheme(activeTheme === 'dark' ? 'light' : 'dark', true));
    const followSystemTheme = event => {
        if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
    };
    if (systemPreference.addEventListener) systemPreference.addEventListener('change', followSystemTheme);
    else systemPreference.addListener?.(followSystemTheme);

    return { getTheme: () => activeTheme, setTheme: applyTheme };
}
