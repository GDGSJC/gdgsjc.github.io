(() => {
  'use strict';

  /* ========================================================================
     1. Color-Scheme Toggle (follows modern-web-guidance: dark-mode-toggle)
     ======================================================================== */
  const STORAGE_KEY = 'color-scheme';
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.getElementById('theme-toggle-btn');
  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (_) {
      return null;
    }
  }

  function getSystemScheme() {
    return darkMedia.matches ? 'dark' : 'light';
  }

  function getRenderedScheme() {
    return getStoredScheme() ?? getSystemScheme();
  }

  function applySchemeMeta(scheme) {
    if (!metaScheme) return;
    metaScheme.content = scheme ?? 'light dark';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
      const system = getSystemScheme();

      if (target === system) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        applySchemeMeta(null);
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, target);
        } catch (_) {}
        applySchemeMeta(target);
      }
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applySchemeMeta(getStoredScheme());
    }
  });

  /* ========================================================================
     2. Channel Category Filter
     ======================================================================== */
  const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
  const channelItems = Array.from(document.querySelectorAll('.channel-item'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      channelItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.hidden = !matches;
      });
    });
  });
})();
