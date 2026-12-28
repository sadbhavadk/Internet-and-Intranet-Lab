(function () {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  const filePage = location.protocol === 'file:';
  const urlTheme = filePage ? new URL(location.href).searchParams.get('theme') : null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch (_) {}
  if (urlTheme === 'dark' || urlTheme === 'light') saved = urlTheme;
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }
  applyTheme(saved === 'dark' || saved === 'light' ? saved : preference.matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    function updateLocalLinks() {
      if (!filePage) return;
      document.querySelectorAll('a[href]').forEach(function (link) {
        const url = new URL(link.href, location.href);
        if (url.protocol === 'file:' && url.pathname.endsWith('.html')) {
          url.searchParams.set('theme', root.dataset.theme);
          link.href = url.href;
        }
      });
    }
    updateLocalLinks();
    applyTheme(root.dataset.theme);
    toggle.addEventListener('click', function () {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(saved);
      updateLocalLinks();
      try { localStorage.setItem('portfolio-theme', saved); } catch (_) {}
    });
  });
  preference.addEventListener('change', function (event) {
    if (saved !== 'dark' && saved !== 'light') applyTheme(event.matches ? 'dark' : 'light');
  });
})();
