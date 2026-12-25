/* =========================================================
   COMPONENTS — SHELL (Collapsible Sidebar + RTL Breadcrumb + Global Search)
========================================================= */

function toggleSidebarCollapse() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  localStorage.setItem('ranko_sb_collapsed', state.sidebarCollapsed ? '1' : '0');
  onRoute();
}

function renderSidebarContent() {
  const collapsed = !!state.sidebarCollapsed;
  const newLeadsCount = leads.filter(l => l.status === 'new').length;
  return `
    <div class="h-14 md:h-16 flex items-center gap-3 px-4 md:px-5 border-b border-gray-200 flex-shrink-0">
      <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center shadow-sm flex-shrink-0"><i data-lucide="snowflake" class="w-5 h-5"></i></div>
      <div class="flex-1 min-w-0 sb-brand-text"><div class="font-bold text-ink leading-tight truncate">رانكو بيلد</div><div class="text-[11px] text-ink-quaternary tracking-wide truncate">RANKO BUILD · ADMIN</div></div>
      <button onclick="toggleMobileSidebar()" class="lg:hidden touch-target w-11 h-11 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق القائمة"><i data-lucide="x" class="w-5 h-5"></i></button>
    </div>
    <nav class="flex-1 min-h-0 overflow-y-auto p-3 space-y-1 pb-6">
      ${SIDEBAR_GROUPS.map(g => `
        <div class="text-[11px] font-bold text-ink-quaternary px-3 py-2 sb-group-title">${g.id}</div>
        ${g.items.map(r => {
          const meta = ROUTES[r];
          if (!meta) return '';
          const active = state.route === r;
          const badge = r === '/leads' ? (newLeadsCount || null) : (meta.badge || null);
          return `<a href="#${r}" ${active ? 'aria-current="page"' : ''} onclick="closeMobileSidebar()" title="${escapeAttr(meta.title)}" class="sb-link touch-target flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-primary-50 text-primary font-medium' : 'text-ink-secondary hover:bg-gray-50'}">
            <i data-lucide="${meta.icon}" class="w-[18px] h-[18px] flex-shrink-0"></i>
            <span class="flex-1 truncate sb-label">${meta.title}</span>
            ${badge ? `<span class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-medium bg-primary text-white flex-shrink-0 sb-label">${badge}</span>` : ''}
          </a>`;
        }).join('')}
      `).join('')}
    </nav>
    <div class="p-3 border-t border-gray-200 space-y-1 flex-shrink-0">
      <button onclick="toggleSidebarCollapse()" class="hidden lg:flex w-full items-center gap-3 px-3 py-2 rounded-lg text-xs text-ink-tertiary hover:bg-gray-50" aria-label="طي القائمة">
        <i data-lucide="${collapsed ? 'panel-right-open' : 'panel-right-close'}" class="w-[18px] h-[18px]"></i>
        <span class="sb-label">${collapsed ? 'توسيع القائمة' : 'طي القائمة'}</span>
      </button>
      <button onclick="handleLogout()" class="touch-target w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-error hover:bg-error-50">
        <i data-lucide="log-out" class="w-[18px] h-[18px]"></i><span class="sb-label">تسجيل الخروج</span>
      </button>
    </div>`;
}

function renderSidebar() {
  const collapsed = !!state.sidebarCollapsed;
  return `<aside class="${collapsed ? 'w-[68px] sidebar-collapsed' : 'w-64'} hidden lg:flex bg-white border-l border-gray-200 flex-col fixed inset-y-0 right-0 z-40 transition-all duration-200">${renderSidebarContent()}</aside>`;
}

function renderMobileSidebar() {
  return `<div id="mobileSidebar" class="fixed inset-0 z-50 hidden lg:hidden">
    <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" data-overlay-backdrop></div>
    <div id="mobileSidebarPanel" class="absolute inset-y-0 right-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 translate-x-full">
      <h2 id="mobileSidebarTitle" class="sr-only">قائمة التنقل</h2>
      ${renderSidebarContent()}
    </div>
  </div>`;
}

let _mobileSidebarHideTimer = null;

function syncMobileMenuTrigger(expanded) {
  const btn = document.getElementById('mobileMenuBtn');
  if (!btn) return;
  btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  btn.setAttribute('aria-label', expanded ? 'إغلاق القائمة' : 'فتح القائمة');
}

function toggleMobileSidebar() {
  if (window.OverlayManager && OverlayManager.isOpen('mobileSidebar')) {
    closeMobileSidebar();
    return;
  }
  const el = document.getElementById('mobileSidebar');
  const panel = document.getElementById('mobileSidebarPanel');
  if (!el || !panel) return;
  if (!window.OverlayManager) { el.classList.remove('hidden'); return; }
  if (_mobileSidebarHideTimer) { clearTimeout(_mobileSidebarHideTimer); _mobileSidebarHideTimer = null; }
  el.style.pointerEvents = '';
  el.classList.remove('hidden');
  const opened = OverlayManager.open({
    id: 'mobileSidebar',
    type: 'dialog',
    root: el,
    panel,
    labelledBy: 'mobileSidebarTitle',
    initialFocus: () => panel.querySelector('button[aria-label="إغلاق القائمة"]') || panel.querySelector('a[href], button'),
    dismissible: true,
    closeOnBackdrop: true,
    onClose: () => {
      syncMobileMenuTrigger(false);
      el.style.pointerEvents = 'none';
      panel.classList.add('translate-x-full');
      if (_mobileSidebarHideTimer) clearTimeout(_mobileSidebarHideTimer);
      _mobileSidebarHideTimer = setTimeout(() => {
        _mobileSidebarHideTimer = null;
        if (!OverlayManager.isOpen('mobileSidebar')) el.classList.add('hidden');
      }, 300);
    }
  });
  if (!opened) { el.classList.add('hidden'); return; }
  syncMobileMenuTrigger(true);
  requestAnimationFrame(() => {
    if (OverlayManager.isOpen('mobileSidebar')) panel.classList.remove('translate-x-full');
  });
  refreshIcons();
}

function closeMobileSidebar() {
  if (OverlayManager.isOpen('mobileSidebar')) {
    OverlayManager.close('mobileSidebar');
    return;
  }
  const el = document.getElementById('mobileSidebar');
  if (!el || el.classList.contains('hidden')) return;
  el.classList.add('hidden');
  const panel = document.getElementById('mobileSidebarPanel');
  if (panel) panel.classList.add('translate-x-full');
  syncMobileMenuTrigger(false);
}

function getSubRouteTitle() {
  if (!state.subId) return '';
  const map = {
    '/blog-template': { new: 'مقال جديد' },
    '/collections': { new: 'إضافة عنصر' },
  };
  return (map[state.route] && map[state.route][state.subId]) || '';
}

function renderTopbar() {
  const meta = ROUTES[state.route] || { title:'', group:'' };
  const subTitle = getSubRouteTitle();
  return `<header class="h-14 md:h-16 bg-white border-b border-gray-200 sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 gap-3">
    <div class="flex items-center gap-2 md:gap-3 min-w-0">
      <button id="mobileMenuBtn" onclick="toggleMobileSidebar()" class="lg:hidden touch-target w-11 h-11 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="فتح القائمة" aria-controls="mobileSidebar" aria-expanded="false" aria-haspopup="dialog"><i data-lucide="menu" class="w-5 h-5"></i></button>
      <nav class="flex items-center gap-1.5 text-sm min-w-0" aria-label="مسار التنقل">
        ${meta.group ? `<span class="text-ink-tertiary hidden md:inline text-xs">${meta.group}</span><i data-lucide="chevron-left" class="w-3.5 h-3.5 text-ink-quaternary hidden md:inline flex-shrink-0"></i>` : ''}
        ${subTitle
          ? `<a href="#${state.route}" class="touch-target inline-flex items-center font-medium text-ink-secondary hover:text-primary text-xs md:text-sm whitespace-nowrap">${meta.title}</a><i data-lucide="chevron-left" class="w-3.5 h-3.5 text-ink-quaternary flex-shrink-0"></i><span class="font-bold text-primary bg-primary-50 px-2.5 py-1 rounded-md truncate" aria-current="page">${subTitle}</span>`
          : `<span class="font-bold text-primary bg-primary-50 px-2.5 py-1 rounded-md truncate" aria-current="page">${meta.title}</span>`}
      </nav>
    </div>
    <button onclick="openGlobalSearch()" class="touch-target flex items-center gap-2 h-10 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:border-primary hover:bg-white text-xs text-ink-tertiary transition-all flex-shrink-0" aria-label="بحث عام">
      <i data-lucide="search" class="w-4 h-4"></i>
      <span class="hidden sm:inline">بحث سريع...</span>
      <kbd class="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-white border border-gray-200 rounded font-mono">/</kbd>
    </button>
  </header>`;
}

function refreshSidebar() {
  if (window.OverlayManager && OverlayManager.isOpen('mobileSidebar')) OverlayManager.close('mobileSidebar');
  const sb = document.querySelector('aside');
  if (sb) sb.outerHTML = renderSidebar();
  const ms = document.getElementById('mobileSidebar');
  if (ms) ms.outerHTML = renderMobileSidebar();
  const tb = document.querySelector('header');
  if (tb) tb.outerHTML = renderTopbar();
  refreshIcons();
}

/* ---- Global Search Modal ---- */
function openGlobalSearch() {
  if (document.getElementById('globalSearchModal')) return;
  if (window.OverlayManager && OverlayManager.getTop()) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[85] flex items-start justify-center p-4 pt-16" id="globalSearchModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="globalSearchPanel" role="document" class="relative bg-white rounded-xl shadow-2xl max-w-xl w-full overflow-hidden fade-in">
        <h2 id="globalSearchTitle" class="sr-only">البحث العام</h2>
        <div class="flex items-center gap-3 px-4 border-b border-gray-200">
          <i data-lucide="search" class="w-4 h-4 text-ink-quaternary"></i>
          <input id="globalSearchInput" type="text" oninput="runGlobalSearch(this.value)" placeholder="ابحث في الصفحات، الطلبات، الخدمات، الإعدادات..." aria-label="نص البحث" class="w-full h-12 bg-transparent text-sm focus:outline-none">
          <button type="button" onclick="closeGlobalSearch()" aria-label="إغلاق البحث العام" class="text-xs text-ink-quaternary hover:text-ink px-2 py-1 rounded border border-gray-200">Esc</button>
        </div>
        <div id="globalSearchResults" class="max-h-[60vh] overflow-y-auto p-2"></div>
      </div>
    </div>`);
  refreshIcons();
  runGlobalSearch('');
  OverlayManager.open({
    id: 'globalSearchModal',
    type: 'dialog',
    root: document.getElementById('globalSearchModal'),
    panel: document.getElementById('globalSearchPanel'),
    labelledBy: 'globalSearchTitle',
    initialFocus: () => document.getElementById('globalSearchInput'),
    dismissible: true,
    closeOnBackdrop: true,
    onClose: () => {
      const el = document.getElementById('globalSearchModal');
      if (el) el.remove();
    }
  });
}

function closeGlobalSearch() {
  if (window.OverlayManager && OverlayManager.close('globalSearchModal')) return;
  const el = document.getElementById('globalSearchModal');
  if (el) el.remove();
}

function runGlobalSearch(q) {
  const box = document.getElementById('globalSearchResults');
  if (!box) return;
  const query = (q || '').trim().toLowerCase();
  const results = [];

  Object.entries(ROUTES).forEach(([r, m]) => {
    if (r === '/login') return;
    if (!query || m.title.toLowerCase().includes(query) || r.toLowerCase().includes(query)) {
      results.push({ type:'صفحة', title:m.title, sub:r, icon:m.icon, href:'#'+r });
    }
  });

  homeBlocks.forEach(b => {
    if (!query || (b.labelAr||'').toLowerCase().includes(query) || (b.labelEn||'').toLowerCase().includes(query)) {
      results.push({ type:'قسم بالرئيسية', title:b.labelAr, sub:b.labelEn, icon:b.icon, href:'#/home' });
    }
  });

  leads.forEach(l => {
    if (query && ((l.fullName||'').toLowerCase().includes(query) || (l.phone||'').includes(query) || (l.orderNumber||'').toLowerCase().includes(query))) {
      results.push({ type:'طلب', title:l.fullName || l.id, sub:l.orderNumber || l.phone || l.service || '', icon:'inbox', href:'#/leads' });
    }
  });

  storeOrders.forEach(o => {
    if (query && ((o.orderNumber||'').toLowerCase().includes(query) || (o.customerName||'').toLowerCase().includes(query))) {
      results.push({ type:'طلب متجر', title:o.customerName || o.id, sub:o.orderNumber || '', icon:'shopping-bag', href:'#/store-orders' });
    }
  });

  mediaFiles.forEach(m => {
    if (query && (m.name||'').toLowerCase().includes(query)) {
      results.push({ type:'وسائط', title:m.name, sub:m.url, icon:'image', href:'#/media' });
    }
  });

  const shown = results.slice(0, 20);
  if (shown.length === 0) {
    box.innerHTML = `<div class="text-center py-8 text-sm text-ink-quaternary">لا توجد نتائج مطابقة</div>`;
    return;
  }
  box.innerHTML = shown.map(item => `
    <a href="${item.href}" onclick="closeGlobalSearch()" class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50">
      <div class="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${item.icon}" class="w-4 h-4"></i></div>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-medium text-ink truncate">${escapeHtml(item.title)}</div>
        <div class="text-[11px] text-ink-quaternary truncate">${escapeHtml(item.sub || '')}</div>
      </div>
      <span class="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-ink-tertiary flex-shrink-0">${item.type}</span>
    </a>`).join('');
  refreshIcons();
}












// /* =========================================================
//    COMPONENTS — APP SHELL (SIDEBAR + MOBILE DRAWER + TOPBAR)
// ========================================================= */

// function renderSidebarContent(){
//   return `
//     <div class="h-14 md:h-16 flex items-center gap-3 px-4 md:px-5 border-b border-gray-200">
//       <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center shadow-sm flex-shrink-0"><i data-lucide="snowflake" class="w-5 h-5"></i></div>
//       <div class="flex-1 min-w-0"><div class="font-extrabold text-ink leading-tight truncate">رانكو بيلد</div><div class="text-[11px] text-ink-quaternary tracking-wide truncate">RANKO BUILD · ADMIN</div></div>
//       <button onclick="closeMobileSidebar()" class="lg:hidden touch-target w-11 h-11 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق القائمة"><i data-lucide="x" class="w-5 h-5"></i></button>
//     </div>
//     <nav class="flex-1 overflow-y-auto p-3 space-y-1">
//       ${SIDEBAR_GROUPS.map(g => `
//         <div class="text-[11px] font-bold text-ink-quaternary px-3 py-2">${g.id}</div>
//         ${g.items.map(r => {
//           const meta = ROUTES[r];
//           const active = state.route === r;
//           const badge = r === '/leads'
//             ? (leads.filter(l => l.status === 'new').length || null)
//             : (meta.badge || null);
//           return `<a href="#${r}" onclick="closeMobileSidebar()" class="touch-target flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-primary-50 text-primary font-medium' : 'text-ink-secondary hover:bg-gray-50'}">
//             <i data-lucide="${meta.icon}" class="w-[18px] h-[18px]"></i>
//             <span class="flex-1">${meta.title}</span>
//             ${badge ? `<span class="text-[10px] bg-primary text-white px-1.5 py-0.5 rounded">${badge}</span>` : ''}
//           </a>`;
//         }).join('')}
//       `).join('')}
//     </nav>
//     <div class="p-3 border-t border-gray-200">
//       <button onclick="handleLogout()" class="touch-target w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-error hover:bg-error-50">
//         <i data-lucide="log-out" class="w-[18px] h-[18px]"></i><span>تسجيل الخروج</span>
//       </button>
//     </div>`;
// }

// function renderSidebar(){
//   return `<aside class="hidden lg:flex w-64 bg-white border-l border-gray-200 flex-col fixed inset-y-0 right-0 z-40">${renderSidebarContent()}</aside>`;
// }

// function renderMobileSidebar(){
//   return `<div id="mobileSidebar" class="fixed inset-0 z-50 hidden lg:hidden">
//     <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeMobileSidebar()"></div>
//     <div id="mobileSidebarPanel" class="absolute inset-y-0 right-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 translate-x-full">${renderSidebarContent()}</div>
//   </div>`;
// }

// function toggleMobileSidebar(){
//   const el = document.getElementById('mobileSidebar');
//   if (!el) return;
//   el.classList.remove('hidden');
//   document.body.style.overflow = 'hidden';
//   requestAnimationFrame(() => {
//     document.getElementById('mobileSidebarPanel').classList.remove('translate-x-full');
//   });
//   refreshIcons();
// }

// function closeMobileSidebar(){
//   const el = document.getElementById('mobileSidebar');
//   if (!el || el.classList.contains('hidden')) return;
//   document.getElementById('mobileSidebarPanel').classList.add('translate-x-full');
//   document.body.style.overflow = '';
//   setTimeout(() => el.classList.add('hidden'), 300);
// }

// function renderTopbar(){
//   const meta = ROUTES[state.route] || { title:'', group:'' };
//   return `<header class="h-14 md:h-16 bg-white border-b border-gray-200 sticky top-0 z-30 flex items-center justify-between px-4 md:px-6">
//     <div class="flex items-center gap-2 md:gap-3 min-w-0">
//       <button onclick="toggleMobileSidebar()" class="lg:hidden touch-target w-11 h-11 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="فتح القائمة"><i data-lucide="menu" class="w-5 h-5"></i></button>
//       <div class="flex items-center gap-2 text-sm min-w-0">
//         ${meta.group ? `<span class="text-ink-tertiary hidden md:inline">${meta.group}</span><i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary hidden md:inline"></i>` : ''}
//         <span class="font-medium text-ink truncate">${meta.title}</span>
//       </div>
//     </div>
//   </header>`;
// }

// function refreshSidebar(){
//   const sb = document.querySelector('aside');
//   if (sb) sb.outerHTML = renderSidebar();
//   const ms = document.getElementById('mobileSidebar');
//   if (ms) ms.outerHTML = renderMobileSidebar();
//   refreshIcons();
// }

















// function renderSidebar(){
//   return `<aside class="hidden lg:flex w-64 bg-white border-l border-gray-200 flex-col fixed inset-y-0 right-0 z-40">
//     <div class="h-16 flex items-center gap-3 px-5 border-b border-gray-200">
//       <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center shadow-sm"><i data-lucide="snowflake" class="w-5 h-5"></i></div>
//       <div><div class="font-extrabold text-ink leading-tight">رانكو بيلد</div><div class="text-[11px] text-ink-quaternary tracking-wide">RANKO BUILD · ADMIN</div></div>
//     </div>
//     <nav class="flex-1 overflow-y-auto p-3 space-y-1">
//       ${SIDEBAR_GROUPS.map(g => `
//         <div class="text-[11px] font-bold text-ink-quaternary px-3 py-2">${g.id}</div>
//         ${g.items.map(r => {
//           const meta = ROUTES[r];
//           const active = state.route === r;
//           const badge = r === '/leads' ? (leads.filter(l => l.status === 'new').length || null) : (meta.badge || null);
//           return `<a href="#${r}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-primary-50 text-primary font-medium' : 'text-ink-secondary hover:bg-gray-50'}">
//             <i data-lucide="${meta.icon}" class="w-[18px] h-[18px]"></i>
//             <span class="flex-1">${meta.title}</span>
//             ${badge ? `<span class="text-[10px] bg-primary text-white px-1.5 py-0.5 rounded">${badge}</span>` : ''}
//           </a>`;
//         }).join('')}
//       `).join('')}
//     </nav>
//     <div class="p-3 border-t border-gray-200">
//       <button onclick="handleLogout()" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-error hover:bg-error-50">
//         <i data-lucide="log-out" class="w-[18px] h-[18px]"></i><span>تسجيل الخروج</span>
//       </button>
//     </div>
//   </aside>`;
// }

// function renderTopbar(){
//   const meta = ROUTES[state.route] || { title:'', group:'' };
//   return `<header class="h-16 bg-white border-b border-gray-200 sticky top-0 z-30 flex items-center justify-between px-6">
//     <div class="flex items-center gap-2 text-sm">
//       ${meta.group ? `<span class="text-ink-tertiary">${meta.group}</span><i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i>` : ''}
//       <span class="font-medium text-ink">${meta.title}</span>
//     </div>
//   </header>`;
// }

// function refreshSidebar(){
//   const sb = document.querySelector('aside');
//   if (sb) { sb.outerHTML = renderSidebar(); refreshIcons(); }
// }






// /* =========================================================
//    COMPONENTS — APP SHELL (SIDEBAR + TOPBAR)
// ========================================================= */

// function renderSidebar(){
//   return `<aside class="hidden lg:flex w-64 bg-white border-l border-gray-200 flex-col fixed inset-y-0 right-0 z-40">
//     <div class="h-16 flex items-center gap-3 px-5 border-b border-gray-200">
//       <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center shadow-sm"><i data-lucide="snowflake" class="w-5 h-5"></i></div>
//       <div><div class="font-extrabold text-ink leading-tight">رانكو بيلد</div><div class="text-[11px] text-ink-quaternary tracking-wide">RANKO BUILD · ADMIN</div></div>
//     </div>
//     <nav class="flex-1 overflow-y-auto p-3 space-y-1">
//       ${SIDEBAR_GROUPS.map(g => `
//         <div class="text-[11px] font-bold text-ink-quaternary px-3 py-2">${g.id}</div>
//         ${g.items.map(r => {
//           const meta = ROUTES[r];
//           const active = state.route === r;
//           return `<a href="#${r}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-primary-50 text-primary font-medium' : 'text-ink-secondary hover:bg-gray-50'}">
//             <i data-lucide="${meta.icon}" class="w-[18px] h-[18px]"></i>
//             <span class="flex-1">${meta.title}</span>
//             ${meta.badge ? `<span class="text-[10px] bg-primary text-white px-1.5 py-0.5 rounded">${meta.badge}</span>` : ''}
//           </a>`;
//         }).join('')}
//       `).join('')}
//     </nav>
//     <div class="p-3 border-t border-gray-200">
//       <button onclick="handleLogout()" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-error hover:bg-error-50">
//         <i data-lucide="log-out" class="w-[18px] h-[18px]"></i><span>تسجيل الخروج</span>
//       </button>
//     </div>
//   </aside>`;
// }

// function renderTopbar(){
//   const meta = ROUTES[state.route] || { title:'', group:'' };
//   return `<header class="h-16 bg-white border-b border-gray-200 sticky top-0 z-30 flex items-center justify-between px-6">
//     <div class="flex items-center gap-2 text-sm">
//       ${meta.group ? `<span class="text-ink-tertiary">${meta.group}</span><i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i>` : ''}
//       <span class="font-medium text-ink">${meta.title}</span>
//     </div>
//   </header>`;
// }