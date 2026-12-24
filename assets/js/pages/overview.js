/* =========================================================
   PAGE — OVERVIEW (mobile-first + سجل التغييرات)
========================================================= */

window.Pages.overview = function() {
  const newCount = leads.filter(l => l.status === 'new').length;
  const recentLogs = (window.changeLog || []).slice(0, 6);
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-6">
      <h1 class="text-xl md:text-2xl font-bold text-ink">نظرة عامة</h1>
      <p class="text-xs md:text-sm text-ink-tertiary mt-1">ملخص سريع لحالة الموقع والطلبات الواردة.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
      ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
      ${statCard('طلبات جديدة', newCount, 'bell', 'warning')}
      ${statCard('الخدمات', collections.services.length, 'wrench', 'success')}
      ${statCard('ملفات الوسائط', mediaFiles.length, 'image', 'primary')}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
      <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold text-ink">أحدث الطلبات</h3>
          <a href="#/leads" class="text-xs text-primary hover:underline">عرض الكل</a>
        </div>
        ${leads.length === 0 ? `<div class="text-center py-8 text-sm text-ink-quaternary">لا توجد طلبات بعد</div>` :
          `<div class="space-y-2 md:space-y-3">
            ${leads.slice(0, 4).map(l => {
              const src = leadSources[l.type] || { label: l.type, icon: 'help-circle' };
              return `<a href="#/leads" class="flex items-center gap-3 p-2 md:p-3 rounded-lg hover:bg-gray-50">
                <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
                <div class="flex-1 min-w-0">
                  <div class="text-sm font-medium text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
                  <div class="text-xs text-ink-tertiary truncate">${escapeHtml(src.label)} · ${escapeHtml(l.service || l.subject || '—')}</div>
                </div>
                <div class="text-[11px] text-ink-quaternary whitespace-nowrap hidden sm:block">${formatDateTime(l.createdAt)}</div>
              </a>`;
            }).join('')}
          </div>`}
      </div>

      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
        <h3 class="font-bold text-ink mb-4">روابط سريعة</h3>
        <div class="space-y-2">
          ${quickLink('#/leads', 'inbox', 'الطلبات الواردة')}
          ${quickLink('#/lead-statuses', 'tags', 'حالات الطلبات')}
          ${quickLink('#/home', 'file-text', 'محرر الصفحة الرئيسية')}
          ${quickLink('#/media', 'image', 'مكتبة الوسائط')}
          ${quickLink('#/settings', 'settings', 'إعدادات الموقع')}
        </div>
      </div>
    </div>

    <div class="mt-4 bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-bold text-ink">آخر التغييرات</h3>
        <a href="#/settings" class="text-xs text-primary hover:underline">السجل الكامل</a>
      </div>
      ${recentLogs.length === 0 ? `<div class="text-xs text-ink-quaternary py-4 text-center">لا توجد تغييرات مسجلة بعد</div>` :
        `<div class="divide-y divide-gray-100">
          ${recentLogs.map(l => `<div class="py-2.5 flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <span class="font-medium text-ink">${escapeHtml(l.action)}</span> — <span class="text-ink-secondary">${escapeHtml(l.itemName)}</span>
              <span class="text-ink-quaternary"> (${escapeHtml(l.entity)})</span>
            </div>
            <span class="text-[11px] text-ink-quaternary whitespace-nowrap">${formatDateTime(l.timestamp)}</span>
          </div>`).join('')}
        </div>`}
    </div>
  </div>`;
};


















// رwindow.Pages.overview = function(){
//   const newCount = leads.filter(l => l.status === 'new').length;
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink">نظرة عامة</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">ملخص سريع لحالة الموقع والطلبات الواردة.</p></div>

//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('طلبات جديدة', newCount, 'bell', 'warning')}
//       ${statCard('الخدمات', collections.services.length, 'wrench', 'success')}
//       ${statCard('ملفات الوسائط', mediaFiles.length, 'image', 'primary')}
//     </div>

//     <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
//       <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
//         <div class="flex items-center justify-between mb-4"><h3 class="font-bold text-ink">أحدث الطلبات</h3><a href="#/leads" class="text-xs text-primary hover:underline">عرض الكل</a></div>
//         <div class="space-y-2 md:space-y-3">
//           ${leads.slice(0,4).map(l => {
//             const src = leadSources[l.type];
//             return `<div class="flex items-center gap-3 p-2 md:p-3 rounded-lg hover:bg-gray-50">
//               <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//               <div class="flex-1 min-w-0">
//                 <div class="text-sm font-medium text-ink truncate">${escapeHtml(l.fullName||'—')}</div>
//                 <div class="text-xs text-ink-tertiary truncate">${src.label} · ${escapeHtml(l.service||l.subject||'—')}</div>
//               </div>
//               <div class="text-[11px] text-ink-quaternary whitespace-nowrap hidden sm:block">${formatDateTime(l.createdAt)}</div>
//             </div>`;
//           }).join('')}
//         </div>
//       </div>
//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
//         <h3 class="font-bold text-ink mb-4">روابط سريعة</h3>
//         <div class="space-y-2">
//           ${quickLink('#/leads', 'inbox', 'الطلبات الواردة')}
//           ${quickLink('#/home', 'file-text', 'محرر الصفحة الرئيسية')}
//           ${quickLink('#/media', 'image', 'مكتبة الوسائط')}
//           ${quickLink('#/settings', 'settings', 'إعدادات الموقع')}
//         </div>
//       </div>
//     </div>
//   </div>`;
// };



















// /* =========================================================
//    PAGE — OVERVIEW
// ========================================================= */

// window.Pages.overview = function(){
//   const newCount = leads.filter(l => l.status === 'new').length;
//   return `<div class="fade-in">
//     <div class="mb-6"><h1 class="text-2xl font-extrabold text-ink">نظرة عامة</h1><p class="text-sm text-ink-tertiary mt-1">ملخص سريع لحالة الموقع والطلبات الواردة.</p></div>
//     <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('طلبات جديدة', newCount, 'bell', 'warning')}
//       ${statCard('الخدمات', collections.services.length, 'wrench', 'success')}
//       ${statCard('ملفات الوسائط', mediaFiles.length, 'image', 'primary')}
//     </div>
//     <div class="grid lg:grid-cols-3 gap-4">
//       <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-card p-5">
//         <div class="flex items-center justify-between mb-4"><h3 class="font-bold text-ink">أحدث الطلبات</h3><a href="#/leads" class="text-xs text-primary hover:underline">عرض الكل</a></div>
//         <div class="space-y-3">
//           ${leads.slice(0,4).map(l => {
//             const src = leadSources[l.type];
//             return `<div class="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
//               <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//               <div class="flex-1 min-w-0"><div class="text-sm font-medium text-ink truncate">${escapeHtml(l.fullName||'—')}</div><div class="text-xs text-ink-tertiary truncate">${src.label} · ${escapeHtml(l.service||l.subject||'—')}</div></div>
//               <div class="text-[11px] text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</div>
//             </div>`;
//           }).join('')}
//         </div>
//       </div>
//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5">
//         <h3 class="font-bold text-ink mb-4">روابط سريعة</h3>
//         <div class="space-y-2">
//           ${quickLink('#/leads', 'inbox', 'الطلبات الواردة')}
//           ${quickLink('#/home', 'file-text', 'محرر الصفحة الرئيسية')}
//           ${quickLink('#/media', 'image', 'مكتبة الوسائط')}
//           ${quickLink('#/settings', 'settings', 'إعدادات الموقع')}
//         </div>
//       </div>
//     </div>
//   </div>`;
// };