/* =========================================================
   APP — BOOTSTRAP + KEYBOARD SHORTCUTS
========================================================= */

window.addEventListener('DOMContentLoaded', () => {
  loadAll();
  mountDrawerDom();
  if (!location.hash) location.hash = isLoggedIn() ? '/overview' : '/login';
  onRoute();
});

window.addEventListener('hashchange', onRoute);
window.addEventListener('beforeunload', flushPendingSave);
window.addEventListener('beforeunload', e => {
  const g = window.__routeGuard;
  if (g && g.active && typeof g.isDirty === 'function' && g.isDirty()) {
    e.preventDefault();
    e.returnValue = '';
    return '';
  }
});

/* Global Shortcuts (#18): Ctrl+S save, Esc close topmost overlay, / search */
document.addEventListener('keydown', e => {
  if (e.defaultPrevented) return;
  const tag = (e.target && e.target.tagName) || '';
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  const topOverlay = window.OverlayManager && OverlayManager.getTop ? OverlayManager.getTop() : null;

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (topOverlay) {
      // Only the editor drawer itself handles Ctrl+S; nested dialogs/confirm own the keyboard.
      if (topOverlay.id === 'drawer' && !topOverlay.pendingConfirm) saveDrawerChanges();
      return;
    }
    if (!document.getElementById('drawer')?.classList.contains('hidden')) {
      saveDrawerChanges();
    } else {
      saveNow('تم حفظ جميع التغييرات');
    }
    return;
  }

  if (e.key === 'Escape') {
    // OverlayManager's capture listener closes only the topmost dismissible overlay.
    if (topOverlay) {
      e.preventDefault();
      OverlayManager.handleEscape();
    }
    return;
  }

  if (e.key === '/' && !isTyping && !topOverlay) {
    e.preventDefault();
    openGlobalSearch();
  }
});











// /* =========================================================
//    APP — BOOTSTRAP
// ========================================================= */
// window.addEventListener('DOMContentLoaded', () => {
//   loadAll();
//   mountDrawerDom();
//   if (!location.hash) location.hash = isLoggedIn() ? '/overview' : '/login';
//   onRoute();
// });

// window.addEventListener('hashchange', onRoute);
// window.addEventListener('beforeunload', flushPendingSave);