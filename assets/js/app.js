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

/* Global Shortcuts (#18): Ctrl+S save, Esc close, / search */
document.addEventListener('keydown', e => {
  const tag = (e.target && e.target.tagName) || '';
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (!document.getElementById('drawer')?.classList.contains('hidden')) {
      saveDrawerChanges();
    } else {
      saveNow('تم حفظ جميع التغييرات');
    }
    return;
  }

  if (e.key === 'Escape') {
    const modals = ['globalSearchModal','imagePickerModal','seoEditorModal','statusEditorModal','mediaDrawer','addLeadDrawer','leadDrawer','collectionDrawer','statusDrawer','draftPreviewModal'];
    for (const id of modals) {
      const el = document.getElementById(id);
      if (el) { el.remove(); return; }
    }
    const drawer = document.getElementById('drawer');
    if (drawer && !drawer.classList.contains('hidden')) { closeEditorDrawer(); return; }
    return;
  }

  if (e.key === '/' && !isTyping) {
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