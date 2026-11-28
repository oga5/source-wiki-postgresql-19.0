(function() {
  const storageKey = 'source-wiki-theme';

  function storedTheme() {
    try {
      return localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark';
    } catch (_error) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    const selectedTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = selectedTheme;
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      const nextTheme = selectedTheme === 'dark' ? 'light' : 'dark';
      button.textContent = `${nextTheme === 'light' ? 'Light' : 'Dark'} theme`;
      button.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
      button.setAttribute('aria-pressed', String(selectedTheme === 'light'));
    });
    document.querySelectorAll('iframe').forEach((frame) => {
      try {
        frame.contentDocument.documentElement.dataset.theme = selectedTheme;
      } catch (_error) {
        // Each generated frame also loads this script and applies the stored theme.
      }
    });
  }

  applyTheme(storedTheme());

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(storedTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        try {
          localStorage.setItem(storageKey, nextTheme);
        } catch (_error) {
          // The current page still switches themes when storage is unavailable.
        }
        applyTheme(nextTheme);
      });
    });
    document.querySelectorAll('iframe').forEach((frame) => {
      frame.addEventListener('load', () => applyTheme(document.documentElement.dataset.theme));
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === storageKey) applyTheme(event.newValue);
  });
})();
