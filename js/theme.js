(function () {
    'use strict';

    const key = 'haze-theme';
    const root = document.documentElement;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let button;
    // 判断时区
    function autoTheme() {
        const hour = new Date().getHours();
        return hour >= 19 || hour < 7 ? 'dark' : 'light';
    }

    function currentTheme() {
        return localStorage.getItem(key) || autoTheme();
    }

    function setTheme(theme) {
        root.dataset.theme = theme;
        themeColor.content = theme === 'dark' ? '#102a2a' : '#edf6ef';
        document.dispatchEvent(new CustomEvent('haze:themechange', { detail: { theme } }));
    }

    function syncButton() {
        button.setAttribute('aria-checked', root.dataset.theme === 'dark');
    }

    function refreshAutoTheme() {
        if (!localStorage.getItem(key)) {
            setTheme(autoTheme());
            syncButton();
        }
    }

    function toggleTheme() {
        const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(key, theme);
        setTheme(theme);
        syncButton();
    }

    function scheduleThemeBoundary() {
        const now = new Date();
        const next = new Date(now);

        if (now.getHours() >= 19) {
            next.setDate(next.getDate() + 1);
            next.setHours(7, 0, 0, 0);
        } else if (now.getHours() >= 7) {
            next.setHours(19, 0, 0, 0);
        } else {
            next.setHours(7, 0, 0, 0);
        }

        setTimeout(function () {
            refreshAutoTheme();
            scheduleThemeBoundary();
        }, next - now + 250);
    }

    root.dataset.theme = currentTheme();
    themeColor.content = root.dataset.theme === 'dark' ? '#102a2a' : '#edf6ef';

    document.addEventListener('DOMContentLoaded', function () {
        button = document.getElementById('themeToggle');
        syncButton();
        button.addEventListener('click', toggleTheme);
        scheduleThemeBoundary();
    });
})();
