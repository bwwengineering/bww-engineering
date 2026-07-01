document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.getElementById('mobile-menu-button');
    const menuContent = document.getElementById('mobile-menu-content');

    if (menuButton && menuContent) {
        menuButton.addEventListener('click', () => {
            const expanded = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-expanded', String(!expanded));
            menuContent.classList.toggle('hidden');
        });

        menuContent.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                menuButton.setAttribute('aria-expanded', 'false');
                menuContent.classList.add('hidden');
            });
        });
    }

    const currentYear = document.getElementById('current-year');
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    document.querySelectorAll('select[aria-label="Language"]').forEach((selector) => {
        selector.addEventListener('change', (event) => {
            const selectedLanguage = event.target.value;
            localStorage.setItem('bww-language', selectedLanguage);
        });

        const savedLanguage = localStorage.getItem('bww-language');
        if (savedLanguage) {
            selector.value = savedLanguage;
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const id = anchor.getAttribute('href').slice(1);
            const target = id ? document.getElementById(id) : null;

            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
