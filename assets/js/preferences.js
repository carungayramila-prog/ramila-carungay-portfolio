window.portfolioStorage = {
  get(key) {
    try {
      return localStorage.getItem('rjc-' + key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('rjc-' + key, value);
    } catch {
      // Preferences still work for the current page when storage is unavailable.
    }
  }
};

document.documentElement.dataset.theme = window.portfolioStorage.get('theme') === 'dark' ? 'dark' : 'light';
