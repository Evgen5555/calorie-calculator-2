(function () {
    const KEY = 'nutricalc-theme';
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    function resolveDark(saved) {
        if (saved === 'dark') return true;
        if (saved === 'light') return false;
        return prefersDark.matches;
    }

    function apply(saved) {
        const useDark = resolveDark(saved);
        document.body.classList.toggle('dark-theme', useDark);

        const toggleBtn = document.getElementById('theme-toggle');
        if (toggleBtn) toggleBtn.setAttribute('aria-pressed', useDark ? 'true' : 'false');

        document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
            const mode = btn.getAttribute('data-theme-set');
            const active = mode === 'dark' ? useDark : !useDark;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            btn.classList.toggle('is-active', active);
        });
    }

    apply(localStorage.getItem(KEY));

    document.getElementById('theme-toggle')?.addEventListener('click', function () {
        const next = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        localStorage.setItem(KEY, next);
        apply(next);
    });

    document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const mode = btn.getAttribute('data-theme-set');
            if (mode === 'light' || mode === 'dark') {
                localStorage.setItem(KEY, mode);
                apply(mode);
            }
        });
    });

    prefersDark.addEventListener('change', function () {
        if (!localStorage.getItem(KEY)) apply(null);
    });
})();
