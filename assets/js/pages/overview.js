/* =========================================================
   PAGE — OVERVIEW
   مهمة أولاً: الطلبات الجديدة + المحتوى الذي يحتاج انتباه + سجل التغييرات
   متجاوب: بطاقات KPI مضغوطة 2×2 على الموبايل
========================================================= */

function getOverviewData() {
  const newLeads = leads.filter(l => l.status === 'new');
  const followUp = leads.filter(l => ['waiting', 'contacted', 'in-progress'].includes(l.status));
  const blogDrafts = blogPosts.filter(p => p.published === false);
  const serviceDrafts = (collections.services || []).filter(s => s.published === false);
  const projectDrafts = (collections.projects || []).filter(p => p.published === false);
  const blockDrafts = [
    ...homeBlocks.filter(b => b.status === 'draft').map(b => ({ label: b.labelAr || 'قسم', page: 'الرئيسية', href: '#/home' })),
    ...['about', 'services', 'projects', 'blog', 'faq', 'contact', 'requestService'].flatMap(k =>
      (pageBlocksMap[k] || []).filter(b => b.status === 'draft').map(b => ({ label: b.labelAr || 'قسم', page: k, href: '#/' + k }))
    ),
  ];
  const drafts = [
    ...blogDrafts.map(p => ({ label: p.title?.ar || 'مقال بدون عنوان', type: 'مقال', href: '#/blog-template' })),
    ...serviceDrafts.map(s => ({ label: s.title?.ar || 'خدمة', type: 'خدمة', href: '#/collections?type=services' })),
    ...projectDrafts.map(p => ({ label: p.title?.ar || 'مشروع', type: 'مشروع', href: '#/collections?type=projects' })),
    ...blockDrafts.map(b => ({ label: b.label, type: 'قسم صفحة — ' + b.page, href: b.href })),
  ];
  return { newLeads, followUp, drafts, blogPublished: blogPosts.filter(p => p.published !== false).length };
}

window.Pages.overview = function() {
  const { newLeads, followUp, drafts, blogPublished } = getOverviewData();
  const recentLogs = (window.changeLog || []).slice(0, 6);
  const isFirstRun = (window.changeLog || []).length === 0;
  const recentLeads = leads.slice(0, 4);
  const attentionCount = newLeads.length + drafts.length;

  const sourceIcon = l => (leadSources[l.type] || { icon: 'help-circle' }).icon;
  const sourceLabel = l => (leadSources[l.type] || { label: l.type }).label;

  const statTiles = [
    { label: 'طلبات جديدة', value: newLeads.length, hint: 'من إجمالي ' + formatNumber(leads.length) + ' طلب', href: '#/leads', tone: newLeads.length ? 'primary' : 'muted' },
    { label: 'قيد المتابعة', value: followUp.length, hint: 'بانتظار تواصل أو تنفيذ', href: '#/leads', tone: 'muted' },
    { label: 'مسودات المحتوى', value: drafts.length, hint: drafts.length ? 'جاهزة للمراجعة والنشر' : 'لا توجد مسودات معلّقة', href: '#/blog-template', tone: drafts.length ? 'warning' : 'muted' },
    { label: 'مقالات منشورة', value: blogPublished, hint: 'من إجمالي ' + formatNumber(blogPosts.length) + ' مقال', href: '#/blog-template', tone: 'muted' },
  ];

  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="overview-hero rounded-2xl p-4 md:p-6 mb-4 md:mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">نظرة عامة</h1>
        <p class="text-sm text-ink-secondary mt-1">أهلاً بك. هذه أهم المهام والطلبات التي تحتاج انتباهك الآن.</p>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <a href="#/blog-template/new" class="touch-target h-11 md:h-10 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm">
          <i data-lucide="plus" class="w-4 h-4"></i> مقال جديد
        </a>
        <a href="#/leads" class="touch-target h-11 md:h-10 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2">
          <i data-lucide="inbox" class="w-4 h-4"></i> مراجعة الطلبات
          ${newLeads.length ? `<span class="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full bg-primary text-white text-[11px] font-bold">${formatNumber(newLeads.length)}</span>` : ''}
        </a>
      </div>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-5">
      ${statTiles.map(t => statCard(t.label, t.value, null, null, { compact: true, href: t.href, hint: escapeHtml(t.hint) })).join('')}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-5">
      <div class="lg:col-span-2 ui-card p-4 md:p-5">
        <div class="flex items-center justify-between gap-3 mb-3">
          <h2 class="font-bold text-ink flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="list-checks" class="w-4 h-4"></i></span>
            يحتاج انتباهك
          </h2>
          ${attentionCount ? `<span class="ui-chip ui-chip-warning">${formatNumber(attentionCount)} عنصر</span>` : `<span class="ui-chip ui-chip-success">كل شيء تحت السيطرة</span>`}
        </div>

        ${attentionCount === 0 ? `
          <div class="rounded-xl border border-gray-200 bg-gray-50 p-5 text-center">
            <div class="w-12 h-12 rounded-full bg-success-50 text-success flex items-center justify-center mx-auto mb-2"><i data-lucide="check" class="w-6 h-6"></i></div>
            <div class="font-bold text-ink text-sm">لا توجد طلبات جديدة ولا مسودات معلّقة</div>
            <p class="text-xs text-ink-tertiary mt-1">كل الطلبات تحت المتابعة وكل المحتوى منشور. يمكنك إضافة مقال جديد أو تحديث الصفحات.</p>
          </div>` : `
          <div class="space-y-2">
            ${newLeads.slice(0, 3).map(l => `
              <div class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3">
                <span class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${sourceIcon(l)}" class="w-4 h-4"></i></span>
                <div class="flex-1 min-w-0">
                  <div class="text-sm font-medium text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
                  <div class="text-xs text-ink-tertiary truncate">${escapeHtml(l.service || l.subject || sourceLabel(l))} · ${formatDateTime(l.createdAt)}</div>
                </div>
                <span class="hidden sm:inline-flex ui-chip ui-chip-warning flex-shrink-0">جديد</span>
                <button type="button" onclick="openLeadDrawer('${escapeAttr(l.id)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-primary hover:border-primary hover:bg-primary-50 flex items-center gap-1.5 flex-shrink-0">
                  <i data-lucide="eye" class="w-4 h-4"></i> فتح الطلب
                </button>
              </div>`).join('')}
            ${newLeads.length > 3 ? `<a href="#/leads" class="touch-target block text-center text-xs font-medium text-primary hover:underline py-2">و ${formatNumber(newLeads.length - 3)} طلبات جديدة أخرى — عرض الكل</a>` : ''}

            ${drafts.length ? `
              <div class="pt-2 mt-2 border-t border-gray-100">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-bold text-ink-secondary">مسودات بحاجة إلى مراجعة</span>
                  <span class="text-[11px] text-ink-tertiary">${formatNumber(drafts.length)} مسودة</span>
                </div>
                <ul class="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white overflow-hidden">
                  ${drafts.slice(0, 4).map(dr => `
                    <li>
                      <a href="${dr.href}" class="touch-target flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors">
                        <span class="w-7 h-7 rounded-md bg-warning-50 text-warning flex items-center justify-center flex-shrink-0"><i data-lucide="file-pen-line" class="w-3.5 h-3.5"></i></span>
                        <span class="flex-1 min-w-0">
                          <span class="block text-sm text-ink truncate">${escapeHtml(dr.label)}</span>
                          <span class="block text-[11px] text-ink-tertiary">${escapeHtml(dr.type)}</span>
                        </span>
                        <span class="text-xs text-primary font-medium flex-shrink-0">مراجعة</span>
                        <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0"></i>
                      </a>
                    </li>`).join('')}
                </ul>
                ${drafts.length > 4 ? `<div class="text-center text-[11px] text-ink-tertiary mt-2">و ${formatNumber(drafts.length - 4)} مسودات أخرى</div>` : ''}
              </div>` : ''}
          </div>`}
      </div>

      <div class="ui-card p-4 md:p-5">
        <h2 class="font-bold text-ink mb-3">إجراءات سريعة</h2>
        <div class="space-y-2">
          ${quickLink('#/blog-template/new', 'file-plus', 'مقال جديد', 'إنشاء مقال ومراجعته قبل النشر')}
          ${quickLink('#/leads', 'inbox', 'الطلبات الواردة', `${formatNumber(newLeads.length)} طلب جديد بانتظار المتابعة`)}
          ${quickLink('#/home', 'file-text', 'محرر الصفحة الرئيسية', 'تعديل أقسام الصفحة ونصوصها')}
          ${quickLink('#/collections/new?type=services', 'wrench', 'إضافة خدمة', 'إضافة عنصر جديد للمجموعات')}
          ${quickLink('#/media', 'image', 'مكتبة الوسائط', `${formatNumber(mediaFiles.length)} ملف`)}
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
      <div class="lg:col-span-2 ui-card p-4 md:p-5">
        <div class="flex items-center justify-between gap-3 mb-2">
          <h2 class="font-bold text-ink">أحدث الطلبات</h2>
          <a href="#/leads" class="touch-target inline-flex items-center text-xs text-primary hover:underline font-medium py-2 px-1">عرض الكل</a>
        </div>
        ${leads.length === 0 ? `
          <div class="text-center py-8">
            <div class="w-12 h-12 rounded-full bg-gray-100 text-ink-tertiary flex items-center justify-center mx-auto mb-2"><i data-lucide="inbox" class="w-5 h-5"></i></div>
            <div class="text-sm font-medium text-ink">لا توجد طلبات بعد</div>
            <p class="text-xs text-ink-tertiary mt-1">ستظهر هنا الطلبات الواردة من نماذج الموقع.</p>
          </div>` : `
          <div>
            ${recentLeads.map((l, idx) => {
              const st = leadStatuses.find(s => s.id === l.status);
              return `<div class="${idx > 0 ? 'border-t border-gray-100' : ''} flex items-center gap-3 py-3">
                <div class="w-10 h-10 rounded-lg bg-gray-100 text-ink-secondary flex items-center justify-center flex-shrink-0"><i data-lucide="${sourceIcon(l)}" class="w-4 h-4"></i></div>
                <div class="flex-1 min-w-0">
                  <div class="text-sm font-medium text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
                  <div class="text-xs text-ink-tertiary truncate">${escapeHtml(sourceLabel(l))} · ${escapeHtml(l.service || l.subject || '—')}</div>
                </div>
                <div class="hidden sm:block text-[11px] text-ink-tertiary whitespace-nowrap">${formatDateTime(l.createdAt)}</div>
                ${st ? renderStatusBadge(st, { size: 'xs' }) : ''}
                <button type="button" onclick="openLeadDrawer('${escapeAttr(l.id)}')" class="touch-target icon-action w-10 h-10 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center flex-shrink-0" aria-label="فتح الطلب ${escapeAttr(l.fullName || '')}" title="فتح الطلب"><i data-lucide="eye" class="w-4 h-4"></i></button>
              </div>`;
            }).join('')}
          </div>`}
      </div>

      <div class="ui-card p-4 md:p-5">
        ${isFirstRun ? `
          <h2 class="font-bold text-ink mb-1">ابدأ من هنا</h2>
          <p class="text-xs text-ink-tertiary mb-3">خطوات سريعة للانطلاق باللوحة. تختفي هذه القائمة بعد أول حفظ.</p>
          <ol class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full ${newLeads.length ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'} text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">${newLeads.length ? '1' : '✓'}</span>
              <div class="flex-1 min-w-0">
                <a href="#/leads" class="touch-target flex items-center text-sm font-medium text-ink hover:text-primary">راجع الطلبات الجديدة</a>
                <span class="text-xs text-ink-tertiary">${newLeads.length ? formatNumber(newLeads.length) + ' طلب بانتظار الرد' : 'لا توجد طلبات جديدة حالياً'}</span>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
              <div class="flex-1 min-w-0">
                <a href="#/blog-template/new" class="touch-target flex items-center text-sm font-medium text-ink hover:text-primary">اكتب أول مقال</a>
                <span class="text-xs text-ink-tertiary">استخدم صفحة المقال الجديد ثم انشره</span>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
              <div class="flex-1 min-w-0">
                <a href="#/settings" class="touch-target flex items-center text-sm font-medium text-ink hover:text-primary">تأكد من بيانات التواصل</a>
                <span class="text-xs text-ink-tertiary">الهاتف، الواتساب، السوشيال</span>
              </div>
            </li>
          </ol>` : `
          <div class="flex items-center justify-between mb-3 gap-2">
            <h2 class="font-bold text-ink">آخر التغييرات</h2>
            <a href="#/settings" class="touch-target inline-flex items-center text-xs text-primary hover:underline font-medium py-2 px-1">السجل الكامل</a>
          </div>
          ${recentLogs.length === 0 ? `<div class="text-xs text-ink-tertiary py-4 text-center">لا توجد تغييرات مسجلة بعد</div>` :
            `<div class="divide-y divide-gray-100">
              ${recentLogs.map(l => `<div class="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div class="min-w-0">
                  <span class="font-medium text-ink">${escapeHtml(l.action)}</span> <span class="text-ink-secondary">— ${escapeHtml(l.itemName)}</span>
                  <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(l.entity)}</div>
                </div>
                <span class="text-[11px] text-ink-tertiary whitespace-nowrap flex-shrink-0">${formatDateTime(l.timestamp)}</span>
              </div>`).join('')}
            </div>`}`}
      </div>
    </div>
  </div>`;
};

















// /* =========================================================
//    PAGE — OVERVIEW (mobile-first + سجل التغييرات)
// ========================================================= */

// window.Pages.overview = function() {
//   const newCount = leads.filter(l => l.status === 'new').length;
//   const recentLogs = (window.changeLog || []).slice(0, 6);
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6">
//       <h1 class="text-xl md:text-2xl font-bold text-ink">نظرة عامة</h1>
//       <p class="text-xs md:text-sm text-ink-tertiary mt-1">ملخص سريع لحالة الموقع والطلبات الواردة.</p>
//     </div>

//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('طلبات جديدة', newCount, 'bell', 'warning')}
//       ${statCard('الخدمات', collections.services.length, 'wrench', 'success')}
//       ${statCard('ملفات الوسائط', mediaFiles.length, 'image', 'primary')}
//     </div>

//     <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
//       <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
//         <div class="flex items-center justify-between mb-4">
//           <h3 class="font-bold text-ink">أحدث الطلبات</h3>
//           <a href="#/leads" class="text-xs text-primary hover:underline">عرض الكل</a>
//         </div>
//         ${leads.length === 0 ? `<div class="text-center py-8 text-sm text-ink-quaternary">لا توجد طلبات بعد</div>` :
//           `<div class="space-y-2 md:space-y-3">
//             ${leads.slice(0, 4).map(l => {
//               const src = leadSources[l.type] || { label: l.type, icon: 'help-circle' };
//               return `<a href="#/leads" class="flex items-center gap-3 p-2 md:p-3 rounded-lg hover:bg-gray-50">
//                 <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//                 <div class="flex-1 min-w-0">
//                   <div class="text-sm font-medium text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
//                   <div class="text-xs text-ink-tertiary truncate">${escapeHtml(src.label)} · ${escapeHtml(l.service || l.subject || '—')}</div>
//                 </div>
//                 <div class="text-[11px] text-ink-quaternary whitespace-nowrap hidden sm:block">${formatDateTime(l.createdAt)}</div>
//               </a>`;
//             }).join('')}
//           </div>`}
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
//         <h3 class="font-bold text-ink mb-4">روابط سريعة</h3>
//         <div class="space-y-2">
//           ${quickLink('#/leads', 'inbox', 'الطلبات الواردة')}
//           ${quickLink('#/lead-statuses', 'tags', 'حالات الطلبات')}
//           ${quickLink('#/home', 'file-text', 'محرر الصفحة الرئيسية')}
//           ${quickLink('#/media', 'image', 'مكتبة الوسائط')}
//           ${quickLink('#/settings', 'settings', 'إعدادات الموقع')}
//         </div>
//       </div>
//     </div>

//     <div class="mt-4 bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5">
//       <div class="flex items-center justify-between mb-3">
//         <h3 class="font-bold text-ink">آخر التغييرات</h3>
//         <a href="#/settings" class="text-xs text-primary hover:underline">السجل الكامل</a>
//       </div>
//       ${recentLogs.length === 0 ? `<div class="text-xs text-ink-quaternary py-4 text-center">لا توجد تغييرات مسجلة بعد</div>` :
//         `<div class="divide-y divide-gray-100">
//           ${recentLogs.map(l => `<div class="py-2.5 flex items-center justify-between gap-3 text-xs">
//             <div class="min-w-0">
//               <span class="font-medium text-ink">${escapeHtml(l.action)}</span> — <span class="text-ink-secondary">${escapeHtml(l.itemName)}</span>
//               <span class="text-ink-quaternary"> (${escapeHtml(l.entity)})</span>
//             </div>
//             <span class="text-[11px] text-ink-quaternary whitespace-nowrap">${formatDateTime(l.timestamp)}</span>
//           </div>`).join('')}
//         </div>`}
//     </div>
//   </div>`;
// };


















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