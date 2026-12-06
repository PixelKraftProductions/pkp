(() => {
  const root = document.documentElement;
  const stored = localStorage.getItem('qrscan-theme');
  if (stored) root.dataset.theme = stored;
  const toggle = document.querySelector('[data-theme-toggle]');
  const setTheme = theme => { root.dataset.theme = theme; localStorage.setItem('qrscan-theme', theme); if (toggle) toggle.textContent = theme === 'dark' ? '☀' : '☾'; };
  if (toggle) { toggle.textContent = root.dataset.theme === 'dark' ? '☀' : '☾'; toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark')); }
  const menu = document.querySelector('[data-menu]'); const links = document.querySelector('[data-nav-links]');
  if (menu) menu.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('[data-faq]').forEach(item => item.querySelector('.faq-question').addEventListener('click', () => item.classList.toggle('open')));
  const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.querySelectorAll('[data-contact-form]').forEach(form => form.addEventListener('submit', e => { e.preventDefault(); const status = form.querySelector('[data-form-status]'); status.textContent = 'Please use the official PKP contact page to send this message.'; window.open('https://pixelkraftproductions.github.io/pkp/', '_blank', 'noopener'); }));
})();
