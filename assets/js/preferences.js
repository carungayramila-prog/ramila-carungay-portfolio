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

const root = document.documentElement;
root.dataset.theme = window.portfolioStorage.get('theme') === 'light' ? 'light' : 'dark';
root.classList.toggle('sidebar-collapsed', window.portfolioStorage.get('sidebar-collapsed') === 'true');
