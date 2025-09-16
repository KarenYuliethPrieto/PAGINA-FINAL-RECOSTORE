document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlTag = document.documentElement;

    function setTheme(theme) {
        if (theme === 'dark') {
            htmlTag.classList.add('dark-theme');
            htmlTag.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
            if (themeToggle) themeToggle.textContent = '☀️';
        } else {
            htmlTag.classList.remove('dark-theme');
            htmlTag.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
            if (themeToggle) themeToggle.textContent = '🌙';
        }
    }

    // Detectar preferencia guardada o del sistema
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            if (htmlTag.classList.contains('dark-theme')) {
                setTheme('light');
            } else {
                setTheme('dark');
            }
        });
    }
});