/* ============================================================================
   TEMA — Terang / Gelap / Otomatis (kertas naskah selalu tetap putih)
   ============================================================================ */
const Theme = {
  mode: 'auto',
  init() {
    this.mode = Store.get('simtu_theme') || 'auto';
    this.apply(this.mode, true);
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (this.mode === 'auto') this.apply('auto', true);
      });
    } catch (e) {}
  },
  isDark(mode) {
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  },
  apply(mode, silent) {
    this.mode = ['light', 'dark', 'auto'].includes(mode) ? mode : 'auto';
    Store.set('simtu_theme', this.mode);
    const dark = this.isDark(this.mode);
    document.documentElement.classList.toggle('dark', dark);
    const icon = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/></svg>';
    document.querySelectorAll('[data-theme-toggle]').forEach(b => {
      b.innerHTML = icon;
      b.title = 'Tema: ' + (this.mode === 'auto' ? 'Otomatis' : (dark ? 'Gelap' : 'Terang'));
    });
    document.querySelectorAll('[data-theme-opt]').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-theme-opt') === this.mode);
    });
    if (!silent && typeof showToast === 'function') {
      showToast('Tema diubah ke: ' + (this.mode === 'auto' ? 'Otomatis' : (dark ? 'Mode Gelap' : 'Mode Terang')));
    }
  },
  cycle() {
    const dark = document.documentElement.classList.contains('dark');
    this.apply(dark ? 'light' : 'dark');
  }
};
