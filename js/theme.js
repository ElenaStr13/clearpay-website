export function initTheme() {
    const themeToggle = document.querySelector('#theme-toggle');

    if (!themeToggle) return;

    const themeIcon = themeToggle.querySelector('span');
    const root = document.documentElement;

    // Apply selected theme
    function applyTheme(theme) {
        const isDark = theme === 'dark';

        root.setAttribute('data-theme', theme);

        themeIcon.textContent = isDark ? '☀' : '☾';

        themeToggle.setAttribute(
            'aria-pressed',
            String(isDark)
        );

        localStorage.setItem('clearpay-theme', theme);
    }

    // Load saved theme
    const savedTheme =
        localStorage.getItem('clearpay-theme') || 'light';

    applyTheme(savedTheme);

    // Toggle theme
    themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');

        const nextTheme =
            currentTheme === 'dark' ? 'light' : 'dark';

        applyTheme(nextTheme);
    });
}