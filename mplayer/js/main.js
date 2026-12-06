const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#navigation');

const sunIcon = `<svg viewBox="0 0 24 24" fill="none"
stroke="currentColor" stroke-width="1.7"
stroke-linecap="round">
<circle cx="12" cy="12" r="4"/>
<path d="M12 2v2M12 20v2M2 12h2M20 12h2
M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>
</svg>`;

const moonIcon = `<svg viewBox="0 0 24 24" fill="none"
stroke="currentColor" stroke-width="1.7">
<path d="M20.9 13.35A9 9 0 0 1 10.65 3.1
A9 9 0 1 0 20.9 13.35Z"/>
</svg>`;

function updateThemeButton() {
    if (!themeButton) return;

    const dark = root.dataset.theme === 'dark';

    themeButton.innerHTML = dark ? sunIcon : moonIcon;

    themeButton.setAttribute(
        'aria-label',
        dark ? 'Switch to light mode' : 'Switch to dark mode'
    );
}

updateThemeButton();

themeButton?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark'
        ? 'light' : 'dark';

    root.dataset.theme = nextTheme;

    try {
        localStorage.setItem('mplayer-theme', nextTheme);
    } catch (error) {}

    updateThemeButton();
});

menuButton?.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(open));
});

navigation?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navigation.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        navigation?.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
    }
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    root.classList.add('js-enabled');

    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
}

document.querySelectorAll('.year').forEach(element => {
    element.textContent = new Date().getFullYear();
});
