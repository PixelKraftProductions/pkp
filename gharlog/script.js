(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-button');
  let saved = null;
  try { saved = localStorage.getItem('gharlog-site-theme'); } catch (_) {}
  root.dataset.theme = saved === 'night' ? 'night' : 'day';
  const paintThemeButton = () => {
    if (!themeButton) return;
    const night = root.dataset.theme === 'night';
    themeButton.textContent = night ? '☀' : '☾';
    themeButton.setAttribute('aria-label', night ? 'Switch to light theme' : 'Switch to dark theme');
  };
  paintThemeButton();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('gharlog-site-theme', root.dataset.theme); } catch (_) {}
    paintThemeButton();
  });

  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuButton.textContent = open ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) { menuButton.textContent = '☰'; menuButton.setAttribute('aria-label', 'Open navigation'); }
  }));

  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    reveal.forEach(element => observer.observe(element));
  } else reveal.forEach(element => element.classList.add('visible'));

  const search = document.querySelector('#faqSearch');
  if (search) {
    const items = [...document.querySelectorAll('[data-search]')];
    const empty = document.querySelector('.faq-no-results');
    const filter = () => {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      items.forEach(item => {
        const match = !query || item.textContent.toLocaleLowerCase().includes(query);
        item.hidden = !match;
        if (query && match) item.open = true;
        visible += Number(match);
      });
      document.querySelectorAll('.faq-group').forEach(group => {
        const hasItem = [...group.querySelectorAll('[data-search]')].some(item => !item.hidden);
        group.hidden = !hasItem;
      });
      if (empty) empty.hidden = visible !== 0;
    };
    search.addEventListener('input', filter);
    document.querySelector('#clearFaq')?.addEventListener('click', () => { search.value = ''; filter(); search.focus(); });
    document.addEventListener('keydown', event => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); search.focus(); }
      if (event.key === 'Escape' && document.activeElement === search) { search.value = ''; filter(); search.blur(); }
    });
  }
})();
