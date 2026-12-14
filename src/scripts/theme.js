// Used by the early head script and both desktop/mobile appearance pickers.
(() => {
  if (window.MapStateTheme) {
    window.MapStateTheme.restore();
    return;
  }
  const storageKey = 'MapState-theme';
  const valid = new Set(['auto', 'light', 'dark', 'earth']);
  const parse = (value) => valid.has(value) ? value : 'light';
  const system = window.matchMedia('(prefers-color-scheme: light)');
  const read = () => {
    try {
      // Migrate a visitor's existing Starlight preference on first use.
      return parse(localStorage.getItem(storageKey) ?? localStorage.getItem('starlight-theme'));
    } catch { return 'light'; }
  };
  let preference = read();
  function sync() {
    document.querySelectorAll('MapState-theme-select').forEach((picker) => {
      picker.dataset.choice = preference;
      const select = picker.querySelector('select');
      if (select) select.value = preference;
    });
  }
  function apply(value, persist = false) {
    preference = parse(value);
    // Keep Starlight's code blocks and other components on a supported theme.
    const resolved = preference === 'auto' ? (system.matches ? 'light' : 'dark') :
      preference === 'earth' ? 'dark' : preference;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.appearance = preference;
    document.documentElement.style.colorScheme = resolved;
    if (persist) {
      try { localStorage.setItem(storageKey, preference); } catch { /* Still works for this visit. */ }
    }
    sync();
  }
  window.MapStateTheme = { restore: () => apply(read()) };
  window.StarlightThemeProvider = { updatePickers: sync };
  apply(preference);
  document.addEventListener('change', (event) => {
    const select = event.target;
    if (select instanceof HTMLSelectElement && select.closest('MapState-theme-select')) {
      apply(select.value, true);
    }
  });
  system.addEventListener('change', () => {
    if (preference === 'auto') apply('auto');
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) apply(read());
  });
  document.addEventListener('astro:after-swap', () => apply(preference));
})();
