window.__routeGuard = null;
let _lastRenderedHash = null;

function navigate(route) {
  if (location.hash === '#' + route) { if (window.onRoute) window.onRoute(); return; }
  location.hash = route;
}

function onRoute() {
  const rawHash = location.hash.slice(1) || '/overview';
  const guard = window.__routeGuard;
  /* Dirty-state protection for pages with unsaved changes (create pages / settings) */
  if (guard && guard.active && guard.fromHash && _lastRenderedHash === guard.fromHash && rawHash !== guard.fromHash) {
    let isDirty = true;
    try { if (typeof guard.isDirty === 'function') isDirty = !!guard.isDirty(); } catch (_) { isDirty = true; }
    if (isDirty) {
      if (guard._checking) return;
      guard._checking = true;
      const finish = ok => {
        guard._checking = false;
        if (ok) {
          window.__routeGuard = null;
          _lastRenderedHash = null;
          onRoute();
        } else {
          try { history.replaceState(null, '', '#' + guard.fromHash); } catch (_) { location.hash = guard.fromHash; }
        }
      };
      let res;
      try {
        res = typeof guard.confirm === 'function'
          ? guard.confirm()
          : confirmDialog({
              title: 'توجد تغييرات غير محفوظة',
              message: 'هل تريد مغادرة الصفحة وفقدان التعديلات غير المحفوظة؟',
              confirmLabel: 'مغادرة بدون حفظ',
              cancelLabel: 'متابعة التعديل',
              danger: true,
            });
      } catch (_) { res = false; }
      Promise.resolve(res).then(finish, () => finish(false));
      return;
    }
    window.__routeGuard = null;
  }

  const hash = rawHash;
  const route = hash.split('?')[0];
  if (!isLoggedIn() && route !== '/login') { window.__routeGuard = null; location.hash = '/login'; return; }
  if (isLoggedIn() && route === '/login') { location.hash = '/overview'; return; }

  // Parse base + sub-route
  const parts = route.split('/').filter(Boolean);
  const baseRoute = '/' + (parts[0] || '');
  const subId = parts[1] || null;

  state.route = baseRoute;
  state.subId = subId;
  _lastRenderedHash = rawHash;

  const app = document.getElementById('app');
  if (baseRoute === '/login') { app.innerHTML = Pages.login(); refreshIcons(); return; }

  const meta = ROUTES[baseRoute];
  if (!meta) { location.hash = '/overview'; return; }

  const collapsed = !!state.sidebarCollapsed;
  app.innerHTML = `<div class="flex min-h-screen">
    ${renderSidebar()}${renderMobileSidebar()}
    <div class="flex-1 ${collapsed ? 'lg:mr-[68px]' : 'lg:mr-64'} min-w-0">
      ${renderTopbar()}
      <main id="page" class="p-4 md:p-6"></main>
    </div>
  </div>`;

  const pageEl = document.getElementById('page');
  const renderer = Pages[meta.page];
  if (typeof renderer !== 'function') {
    pageEl.innerHTML = renderErrorState({ title:'تعذر تحميل الصفحة', description:`لم يتم العثور على معالج "${meta.page}".`, onRetry:'onRoute()' });
    refreshIcons(); return;
  }

  pageEl.innerHTML = renderSkeleton(meta.page === 'leads' || meta.page === 'leadStatuses' ? 'table' : 'cards');
  refreshIcons();

  setTimeout(() => {
    try {
      pageEl.innerHTML = renderer();
      if (Pages[meta.page + 'AfterMount']) Pages[meta.page + 'AfterMount']();
      refreshIcons();
    } catch (err) {
      console.error('Page render error:', err);
      pageEl.innerHTML = renderErrorState({ title:'حدث خطأ غير متوقع', description: err && err.message ? err.message : 'يرجى إعادة المحاولة.', onRetry:'onRoute()' });
      refreshIcons();
    }
  }, 120);
}

function handleLogout() { setLoggedIn(false); navigate('/login'); }










// /* =========================================================
//    ROUTER — NAVIGATE + ROUTE HANDLING + SKELETON/ERROR
// ========================================================= */

// function navigate(route) {
//   if (location.hash === '#' + route) { if (window.onRoute) window.onRoute(); return; }
//   location.hash = route;
// }

// function onRoute() {
//   const hash = location.hash.slice(1) || '/overview';
//   const route = hash.split('?')[0];
//   if (!isLoggedIn() && route !== '/login') { location.hash = '/login'; return; }
//   if (isLoggedIn() && route === '/login') { location.hash = '/overview'; return; }
//   state.route = route;

//   const app = document.getElementById('app');
//   if (route === '/login') {
//     app.innerHTML = Pages.login();
//     refreshIcons();
//     return;
//   }

//   const meta = ROUTES[route];
//   if (!meta) { location.hash = '/overview'; return; }

//   const collapsed = !!state.sidebarCollapsed;
//   app.innerHTML = `<div class="flex min-h-screen">
//     ${renderSidebar()}${renderMobileSidebar()}
//     <div class="flex-1 ${collapsed ? 'lg:mr-[68px]' : 'lg:mr-64'} min-w-0">
//       ${renderTopbar()}
//       <main id="page" class="p-4 md:p-6"></main>
//     </div>
//   </div>`;

//   const pageEl = document.getElementById('page');
//   const renderer = Pages[meta.page];

//   if (typeof renderer !== 'function') {
//     pageEl.innerHTML = renderErrorState({
//       title: 'تعذر تحميل الصفحة',
//       description: `لم يتم العثور على معالج الصفحة "${meta.page}".`,
//       onRetry: 'onRoute()',
//     });
//     refreshIcons();
//     return;
//   }

//   // Skeleton while mounting (#7)
//   pageEl.innerHTML = renderSkeleton(meta.page === 'leads' || meta.page === 'leadStatuses' ? 'table' : 'cards');
//   refreshIcons();

//   setTimeout(() => {
//     try {
//       pageEl.innerHTML = renderer();
//       if (Pages[meta.page + 'AfterMount']) Pages[meta.page + 'AfterMount']();
//       refreshIcons();
//     } catch (err) {
//       console.error('Page render error:', err);
//       pageEl.innerHTML = renderErrorState({
//         title: 'حدث خطأ غير متوقع',
//         description: err && err.message ? err.message : 'يرجى إعادة المحاولة.',
//         onRetry: 'onRoute()',
//       });
//       refreshIcons();
//     }
//   }, 120);
// }

// function handleLogout() {
//   setLoggedIn(false);
//   navigate('/login');
// }
















// /* =========================================================
//    ROUTER — NAVIGATE + ROUTE HANDLING
// ========================================================= */
// function navigate(route){
//   if (location.hash === '#' + route) { if (window.onRoute) window.onRoute(); return; }
//   location.hash = route;
// }

// function onRoute(){
//   const hash = location.hash.slice(1) || '/overview';
//   const route = hash.split('?')[0];
//   if (!isLoggedIn() && route !== '/login') { location.hash = '/login'; return; }
//   if (isLoggedIn() && route === '/login') { location.hash = '/overview'; return; }
//   state.route = route;
//   const app = document.getElementById('app');
//   if (route === '/login') { app.innerHTML = Pages.login(); refreshIcons(); return; }
//   const meta = ROUTES[route];
//   if (!meta) { location.hash = '/overview'; return; }
//   app.innerHTML = `<div class="flex min-h-screen">${renderSidebar()}${renderMobileSidebar()}<div class="flex-1 lg:mr-64 min-w-0">${renderTopbar()}<main id="page" class="p-4 md:p-6"></main></div></div>`;
//   const pageEl = document.getElementById('page');
//   pageEl.innerHTML = Pages[meta.page] ? Pages[meta.page]() : `<div class="text-center text-ink-quaternary py-20">الصفحة غير موجودة</div>`;
//   if (Pages[meta.page + 'AfterMount']) Pages[meta.page + 'AfterMount']();
//   refreshIcons();
// }

// function handleLogout(){ setLoggedIn(false); navigate('/login'); }


















// function navigate(route){
//   if (location.hash === '#' + route) {
//     if (window.onRoute) window.onRoute();
//     return;
//   }
//   location.hash = route;
// }

// function onRoute(){
//   const hash = location.hash.slice(1) || '/overview';
//   const route = hash.split('?')[0];
//   if (!isLoggedIn() && route !== '/login') { location.hash = '/login'; return; }
//   if (isLoggedIn() && route === '/login') { location.hash = '/overview'; return; }
//   state.route = route;
//   const app = document.getElementById('app');
//   if (route === '/login') {
//     app.innerHTML = Pages.login();
//     refreshIcons();
//     return;
//   }
//   const meta = ROUTES[route];
//   if (!meta) { location.hash = '/overview'; return; }
//   app.innerHTML = `<div class="flex min-h-screen">${renderSidebar()}<div class="flex-1 lg:mr-64 min-w-0">${renderTopbar()}<main id="page" class="p-6"></main></div></div>`;
//   const pageEl = document.getElementById('page');
//   pageEl.innerHTML = Pages[meta.page] ? Pages[meta.page]() : `<div class="text-center text-ink-quaternary py-20">الصفحة غير موجودة</div>`;
//   if (Pages[meta.page + 'AfterMount']) Pages[meta.page + 'AfterMount']();
//   refreshIcons();
// }

// function handleLogout(){ setLoggedIn(false); navigate('/login'); }