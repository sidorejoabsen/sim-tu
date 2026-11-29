/* ============================================================================
   BOOT SIM-TU PUSKESMAS v3.0 — Tema, ResizeObserver, Shortcuts, Auth.boot()
   ============================================================================ */
(function () {
  function debounce(fn, ms) { let t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }
  function onViewportChange() {
    setMobileWorkspaceView(mobileWorkspaceView);
    fitPaper();
  }
  function init() {
    Theme.init();
    window.addEventListener('resize', debounce(onViewportChange, 110));
    window.addEventListener('orientationchange', () => setTimeout(onViewportChange, 240));
    try {
      const w = $('paper-scroll-wrapper');
      if (w && 'ResizeObserver' in window) new ResizeObserver(debounce(fitPaper, 60)).observe(w);
    } catch (e) {}

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && Auth.loggedIn && activeMainTab === 'editor') {
        e.preventDefault();
        saveToAgenda();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p' && Auth.loggedIn && activeMainTab === 'editor') {
        e.preventDefault();
        triggerPrintDocument();
      }
    });

    let lastErrToast = 0;
    const notifyUnexpected = (m) => {
      console.error('Unexpected:', m);
      if (Date.now() - lastErrToast > 15000 && typeof showToast === 'function') {
        lastErrToast = Date.now();
        showToast('Terjadi kendala tak terduga. Jika tampilan tidak normal, muat ulang halaman.');
      }
    };
    window.addEventListener('unhandledrejection', (e) => { if (e.reason && e.reason.name === 'AbortError') return; notifyUnexpected(e.reason); });
    window.addEventListener('error', (e) => { if (e && /ResizeObserver/.test(e.message || '')) return; notifyUnexpected(e && e.message); });
    // Service Worker: aplikasi tetap bisa dibuka saat sinyal buruk/offline (jaringan diutamakan, cache sebagai cadangan)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      const regSw = () => navigator.serviceWorker.register('./sw.js').catch(() => {});
      if (document.readyState === 'complete') regSw(); else window.addEventListener('load', regSw);
    }
    setTimeout(() => { if (!window.tailwind) { const n = $('css-warn'); if (n) n.classList.remove('hidden'); } }, 4500);
    Auth.boot();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
