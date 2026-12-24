/* =========================================================
   STORE — AUTH + GLOBAL STATE + CHANGE LOG
========================================================= */

function isLoggedIn() { return localStorage.getItem(APP_CONFIG.STORAGE_KEY) === '1'; }
function setLoggedIn(flag) {
  if (flag) localStorage.setItem(APP_CONFIG.STORAGE_KEY, '1');
  else localStorage.removeItem(APP_CONFIG.STORAGE_KEY);
}

window.state = {
  route: '/login',
  sidebarCollapsed: localStorage.getItem('ranko_sb_collapsed') === '1',
};
window.Pages = window.Pages || {};

function saveNow(msg) {
  logChange('عام', 'لوحة التحكم', 'حفظ شامل', '', '');
  return saveAllWithToast(msg || 'تم الحفظ');
}

/* ---- Change Log ---- */
function logChange(entity, itemName, action, oldValue, newValue) {
  if (!window.changeLog) window.changeLog = [];
  window.changeLog.unshift({
    id: 'log-' + Date.now() + '-' + Math.floor(Math.random()*1000),
    timestamp: new Date().toISOString(),
    entity: entity || 'عام',
    itemName: itemName || '',
    action: action || 'تعديل',
    oldValue: String(oldValue ?? '').slice(0, 120),
    newValue: String(newValue ?? '').slice(0, 120),
  });
  if (window.changeLog.length > 300) window.changeLog.length = 300;
  scheduleSave();
}











// /* =========================================================
//    STORE — AUTH + GLOBAL STATE
// ========================================================= */

// function isLoggedIn() { return localStorage.getItem(APP_CONFIG.STORAGE_KEY) === '1'; }
// function setLoggedIn(flag) {
//   if (flag) localStorage.setItem(APP_CONFIG.STORAGE_KEY, '1');
//   else localStorage.removeItem(APP_CONFIG.STORAGE_KEY);
// }
// function isLoggedIn() { return localStorage.getItem(APP_CONFIG.STORAGE_KEY) === '1'; }
// function setLoggedIn(flag) {
//   if (flag) localStorage.setItem(APP_CONFIG.STORAGE_KEY, '1');
//   else localStorage.removeItem(APP_CONFIG.STORAGE_KEY);
// }

// window.state = { route: '/login' };
// window.Pages = window.Pages || {};

// /* Shortcut: used by page header "حفظ" buttons */
// function saveNow(msg) {
//   return saveAllWithToast(msg || 'تم الحفظ');
// }

// window.state = { route: '/login' };

// /* Registry for page renderers — populated by assets/js/pages/*.js */
// window.Pages = window.Pages || {};