/* =========================================================
   COMPONENTS — SMALL UI HELPERS + STATES + PREVIEW
========================================================= */

function statCard(label, value, icon, color='primary'){
  const val = typeof value === 'number' ? formatNumber(value) : value;
  return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
    <div class="flex items-center justify-between">
      <span class="text-xs text-ink-tertiary line-clamp-1" title="${escapeAttr(label)}">${label}</span>
      <i data-lucide="${icon}" class="w-4 h-4 text-${color} flex-shrink-0"></i>
    </div>
    <div class="text-2xl font-bold text-ink mt-2">${val}</div>
  </div>`;
}

function quickLink(href, icon, label){
  return `<a href="${href}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-primary hover:bg-primary-50/40 transition-all">
    <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${icon}" class="w-4 h-4"></i></div>
    <span class="text-sm font-medium text-ink flex-1 line-clamp-1">${label}</span>
    <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i>
  </a>`;
}

function renderSkeleton(type='cards'){
  if (type === 'table') {
    return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 space-y-3">
      ${[1,2,3,4,5].map(() => `<div class="flex items-center gap-3"><div class="skeleton w-10 h-10 flex-shrink-0"></div><div class="flex-1 space-y-2"><div class="skeleton h-4 w-1/3"></div><div class="skeleton h-3 w-1/2"></div></div><div class="skeleton h-6 w-16"></div></div>`).join('')}
    </div>`;
  }
  return `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
    ${[1,2,3,4].map(() => `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 space-y-3"><div class="skeleton h-3 w-24"></div><div class="skeleton h-7 w-16"></div></div>`).join('')}
  </div>`;
}

function renderEmptyState({ icon='inbox', title='لا توجد بيانات', description='لم يتم العثور على عناصر لعرضها.', actionLabel, onAction } = {}) {
  return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-8 md:p-12 text-center">
    <div class="w-14 h-14 rounded-2xl bg-gray-100 text-ink-quaternary flex items-center justify-center mx-auto mb-4"><i data-lucide="${icon}" class="w-7 h-7"></i></div>
    <h3 class="font-bold text-ink text-base mb-1">${escapeHtml(title)}</h3>
    <p class="text-sm text-ink-tertiary max-w-md mx-auto">${escapeHtml(description)}</p>
    ${actionLabel ? `<button onclick="${onAction || ''}" class="mt-5 touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 inline-flex items-center gap-2"><i data-lucide="plus" class="w-4 h-4"></i> ${escapeHtml(actionLabel)}</button>` : ''}
  </div>`;
}

function renderErrorState({ title='حدث خطأ', description='تعذر تحميل البيانات.', onRetry } = {}) {
  return `<div class="bg-white rounded-xl border border-error-100 shadow-card p-8 md:p-12 text-center">
    <div class="w-14 h-14 rounded-2xl bg-error-50 text-error flex items-center justify-center mx-auto mb-4"><i data-lucide="alert-triangle" class="w-7 h-7"></i></div>
    <h3 class="font-bold text-ink text-base mb-1">${escapeHtml(title)}</h3>
    <p class="text-sm text-ink-tertiary max-w-md mx-auto">${escapeHtml(description)}</p>
    ${onRetry ? `<button onclick="${onRetry}" class="mt-5 touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary inline-flex items-center gap-2"><i data-lucide="rotate-ccw" class="w-4 h-4"></i> إعادة المحاولة</button>` : ''}
  </div>`;
}

function renderBlockPreview(block) {
  if (!block) return '';
  const d = block.data || {};
  const ar = v => (typeof v === 'string' ? v : (v && v.ar) || '');
  if (block.id === 'hero') {
    return `<div class="rounded-xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 text-white p-5">
      <div class="text-[11px] opacity-80 mb-1">${escapeHtml(ar(d.eyebrow))}</div>
      <div class="text-lg font-bold leading-snug mb-3">${escapeHtml(ar(d.heading))}</div>
      <div class="flex flex-wrap gap-2 text-xs">
        <span class="px-3 py-1.5 rounded-lg bg-white text-primary font-medium">${escapeHtml(ar(d.ctaLabel))}</span>
        <span class="px-3 py-1.5 rounded-lg bg-white/15 border border-white/30">${escapeHtml(ar(d.secondaryCtaLabel))}</span>
      </div>
    </div>`;
  }
  if (block.id === 'about') {
    return `<div class="rounded-xl border border-gray-200 bg-white p-4 space-y-2">
      <div class="font-bold text-ink">${escapeHtml(ar(d.heading))}</div>
      <div class="text-xs text-ink-secondary line-clamp-3">${escapeHtml(ar(d.paragraph))}</div>
      <div class="grid grid-cols-2 gap-2 pt-2">
        ${(d.stats || []).slice(0,4).map(s => `<div class="p-2 rounded-lg bg-gray-50 text-center"><div class="font-bold text-primary text-sm">${formatNumber(s.value)}${escapeHtml(s.suffix||'')}</div><div class="text-[10px] text-ink-tertiary line-clamp-1">${escapeHtml(ar(s.label))}</div></div>`).join('')}
      </div>
    </div>`;
  }
  return `<div class="rounded-xl border border-gray-200 bg-white p-4 space-y-2">
    <div class="text-xs text-ink-quaternary">معاينة سريعة — ${escapeHtml(block.labelAr || '')}</div>
    <div class="font-bold text-ink">${escapeHtml(ar(d.heading) || block.labelAr || '')}</div>
    <div class="text-xs text-ink-secondary line-clamp-2">${escapeHtml(ar(d.description) || ar(d.paragraph) || '')}</div>
  </div>`;
}





















// /* =========================================================
//    COMPONENTS — SMALL UI HELPERS
// ========================================================= */

// function statCard(label, value, icon, color='primary'){
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4"><div class="flex items-center justify-between"><span class="text-xs text-ink-tertiary">${label}</span><i data-lucide="${icon}" class="w-4 h-4 text-${color}"></i></div><div class="text-2xl font-bold text-ink mt-2">${value}</div></div>`;
// }

// function quickLink(href, icon, label){
//   return `<a href="${href}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-primary hover:bg-primary-50/40 transition-all"><div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${icon}" class="w-4 h-4"></i></div><span class="text-sm font-medium text-ink flex-1">${label}</span><i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i></a>`;
// }











// /* =========================================================
//    COMPONENTS — SMALL UI HELPERS
// ========================================================= */

// function statCard(label, value, icon, color='primary'){
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4"><div class="flex items-center justify-between"><span class="text-xs text-ink-tertiary">${label}</span><i data-lucide="${icon}" class="w-4 h-4 text-${color}"></i></div><div class="text-2xl font-extrabold text-ink mt-2">${value}</div></div>`;
// }

// function quickLink(href, icon, label){
//   return `<a href="${href}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-primary hover:bg-primary-50/40 transition-all"><div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${icon}" class="w-4 h-4"></i></div><span class="text-sm font-medium text-ink flex-1">${label}</span><i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i></a>`;
// }