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
    const toggleButtons = [...document.querySelectorAll('[data-theme-toggle], #theme-toggle')];
    let savedTheme = readSavedTheme();
    let activeTheme = savedTheme || (root.dataset.theme === 'light' ? 'light' : 'dark');

    function applyTheme(theme, persist = false) {
        activeTheme = theme === 'dark' ? 'dark' : 'light';
        root.dataset.theme = activeTheme;
        root.style.colorScheme = activeTheme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', activeTheme === 'dark' ? '#11110f' : '#f7f5ef');
        toggleButtons.forEach(button => {
            const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
            button.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
            button.setAttribute('title', `Switch to ${nextTheme} theme`);
            button.setAttribute('aria-pressed', String(activeTheme === 'dark'));
            const label = button.querySelector('[data-theme-toggle-label]')
                || (button.id === 'theme-toggle' ? document.getElementById('theme-toggle-label') : null);
            const icon = button.querySelector('i');
            if (label) label.textContent = activeTheme === 'dark' ? 'Light' : 'Dark';
            if (icon) icon.className = activeTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-regular fa-moon';
        });
        if (persist) {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
                savedTheme = activeTheme;
            } catch {
                // Keep the selected theme for the current page session when storage is blocked.
            }
        }
    }

    applyTheme(activeTheme);
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => applyTheme(activeTheme === 'dark' ? 'light' : 'dark', true));
    });

    return { getTheme: () => activeTheme, setTheme: applyTheme };
}
