/* =========================================================
   COMPONENTS — UI HELPERS
   statCard: بدون أيقونة → ضوضاء أقل
   empty/error: أوضح + CTA بارز
========================================================= */

/* ---- statCard — بدون أيقونة (هادئ) + دعم تلميح/رابط/نسخة مضغوطة ---- */
function statCard(label, value, _icon, _color, opts){
  const val = typeof value === 'number' ? formatNumber(value) : value;
  const o = opts || {};
  const inner = `<div class="stat-label text-xs md:text-sm font-medium text-ink-tertiary mb-1.5 line-clamp-1" title="${escapeAttr(label)}">${escapeHtml(label)}</div>
    <div class="stat-value text-2xl md:text-3xl font-bold text-ink leading-tight">${escapeHtml(String(val))}</div>
    ${o.hint ? `<div class="text-xs text-ink-tertiary mt-1.5 flex items-center gap-1.5">${o.hint}</div>` : ''}`;
  const cls = `stat-card block bg-white rounded-xl border border-gray-200 shadow-card ${o.compact ? 'stat-card-compact' : 'p-4 md:p-5'} ${o.href ? 'hover:border-primary hover:shadow-md transition-all focus-visible:border-primary' : ''}`;
  return o.href
    ? `<a href="${escapeAttr(o.href)}" class="${cls}">${inner}</a>`
    : `<div class="${cls}">${inner}</div>`;
}

/* ---- quickLink — أيقونة رمادية (مش زرقاء) + وصف اختياري ---- */
function quickLink(href, icon, label, desc){
  return `<a href="${href}" class="flex items-center gap-3 px-3 py-3 min-h-[44px] rounded-lg border border-gray-200 bg-white hover:border-primary hover:bg-primary-50/40 transition-all">
    <div class="w-9 h-9 rounded-lg bg-gray-100 text-ink-secondary flex items-center justify-center flex-shrink-0"><i data-lucide="${icon}" class="w-4 h-4"></i></div>
    <span class="flex-1 min-w-0">
      <span class="block text-sm font-medium text-ink leading-snug">${escapeHtml(label)}</span>
      ${desc ? `<span class="block text-[11px] text-ink-tertiary mt-0.5 line-clamp-1">${escapeHtml(desc)}</span>` : ''}
    </span>
    <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0"></i>
  </a>`;
}

/* ---- Small status chip helper (semantic colors, AA) ---- */
function statusChip(label, tone){
  const map = { success:'ui-chip-success', warning:'ui-chip-warning', error:'ui-chip-error', primary:'ui-chip-primary' };
  return `<span class="ui-chip ${map[tone] || ''}">${escapeHtml(label)}</span>`;
}

/* ---- Skeleton ---- */
function renderSkeleton(type='cards'){
  if (type === 'table') {
    return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 space-y-3">
      ${[1,2,3,4,5].map(() => `<div class="flex items-center gap-3"><div class="skeleton w-10 h-10 flex-shrink-0"></div><div class="flex-1 space-y-2"><div class="skeleton h-4 w-1/3"></div><div class="skeleton h-3 w-1/2"></div></div><div class="skeleton h-6 w-16"></div></div>`).join('')}
    </div>`;
  }
  return `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
    ${[1,2,3,4].map(() => `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-3"><div class="skeleton h-3 w-24"></div><div class="skeleton h-8 w-20"></div></div>`).join('')}
  </div>`;
}

/* ---- Empty State — أكبر وأبرز ---- */
function renderEmptyState({ icon='inbox', title='لا توجد بيانات', description='لم يتم العثور على عناصر لعرضها.', actionLabel, onAction } = {}) {
  return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-10 md:p-16 text-center">
    <div class="w-20 h-20 rounded-2xl bg-primary-50 text-primary flex items-center justify-center mx-auto mb-5">
      <i data-lucide="${icon}" class="w-10 h-10"></i>
    </div>
    <h3 class="font-bold text-ink text-xl mb-2">${escapeHtml(title)}</h3>
    <p class="text-sm md:text-base text-ink-tertiary max-w-lg mx-auto leading-relaxed">${escapeHtml(description)}</p>
    ${actionLabel ? `<button onclick="${onAction || ''}" class="touch-target mt-6 h-11 md:h-10 px-5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 inline-flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> ${escapeHtml(actionLabel)}</button>` : ''}
  </div>`;
}

/* ---- Error State ---- */
function renderErrorState({ title='حدث خطأ', description='تعذر تحميل البيانات.', onRetry } = {}) {
  return `<div class="bg-white rounded-xl border border-error-100 shadow-card p-10 md:p-16 text-center">
    <div class="w-20 h-20 rounded-2xl bg-error-50 text-error flex items-center justify-center mx-auto mb-5">
      <i data-lucide="alert-triangle" class="w-10 h-10"></i>
    </div>
    <h3 class="font-bold text-ink text-xl mb-2">${escapeHtml(title)}</h3>
    <p class="text-sm md:text-base text-ink-tertiary max-w-lg mx-auto leading-relaxed">${escapeHtml(description)}</p>
    ${onRetry ? `<button onclick="${onRetry}" class="touch-target mt-6 h-11 md:h-10 px-5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary inline-flex items-center gap-2"><i data-lucide="rotate-ccw" class="w-4 h-4"></i> إعادة المحاولة</button>` : ''}
  </div>`;
}

/* ---- Block Preview (Drawer side) ---- */
function renderBlockPreview(block) {
  if (!block) return '';
  const d = block.data || {};
  const ar = v => (typeof v === 'string' ? v : (v && v.ar) || '');
  if (block.id === 'hero') {
    return `<div class="rounded-xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 text-white p-5">
      <div class="text-[11px] text-white mb-1">${escapeHtml(ar(d.eyebrow))}</div>
      <div class="text-lg font-bold leading-snug mb-3">${escapeHtml(ar(d.heading))}</div>
      <div class="flex flex-wrap gap-2 text-xs">
        <span class="px-3 py-1.5 rounded-lg bg-white text-primary font-medium">${escapeHtml(ar(d.ctaLabel))}</span>
        <span class="px-3 py-1.5 rounded-lg bg-primary-700 border border-white/40">${escapeHtml(ar(d.secondaryCtaLabel))}</span>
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

/* ---- Item Preview (single-item drawer: article / product / service page / collection item) ---- */
function renderItemPreview(item, schema, fallbackTitle){
  if (!item) return '';
  const ar = v => (typeof v === 'string' ? v : (v && v.ar) || '');
  const en = v => (typeof v === 'string' ? v : (v && v.en) || '');
  const title = ar(item.title) || ar(item.name) || ar(item.heroTitle) || fallbackTitle || '—';
  const previewBadge = `<div class="text-[11px] text-ink-tertiary flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i> معاينة مباشرة — تظهر التعديلات قبل الحفظ</div>`;

  /* Product */
  if (item.price !== undefined && (item.name || item.sku)) {
    const img = item.images?.[0]?.url || '';
    const stock = typeof item.stock === 'number' ? item.stock : 0;
    return `<div class="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div class="aspect-[4/3] bg-gray-100">${imgTag(img, title, 'w-full h-full object-cover', title)}</div>
      <div class="p-4 space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <div class="font-bold text-ink text-sm">${escapeHtml(title)}</div>
          <span class="ui-chip ${stock > 0 ? 'ui-chip-success' : 'ui-chip-error'}">${stock > 0 ? 'متوفر' : 'نفدت الكمية'}</span>
        </div>
        <div class="font-bold text-primary">${formatNumber(item.price || 0)} ${escapeHtml((typeof storeSettings !== 'undefined' && storeSettings.currency) || 'SAR')}</div>
        <div class="text-xs text-ink-secondary line-clamp-3">${escapeHtml(ar(item.shortDesc) || 'لا يوجد وصف قصير بعد.')}</div>
        <div class="pt-2">${previewBadge}</div>
      </div>
    </div>`;
  }

  /* Service page */
  if (item.heroTitle || item.introTitle) {
    const img = item.heroImage || '';
    const featCount = Array.isArray(item.features) ? item.features.length : 0;
    return `<div class="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div class="aspect-[16/9] bg-gray-100">${imgTag(img, title, 'w-full h-full object-cover', title)}</div>
      <div class="p-4 space-y-2">
        <div class="font-bold text-ink">${escapeHtml(ar(item.heroTitle) || title)}</div>
        <div class="text-xs text-ink-secondary line-clamp-3">${escapeHtml(ar(item.heroDesc) || '')}</div>
        <div class="text-[11px] text-ink-tertiary">${featCount ? formatNumber(featCount) + ' ميزة مضافة' : 'لا توجد مميزات مضافة'}</div>
        <div class="pt-2 border-t border-gray-100">${previewBadge}</div>
      </div>
    </div>`;
  }

  /* Article */
  if (item.content || item.excerpt) {
    const cover = item.cover || '';
    const body = ar(item.content) || '';
    return `<div class="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div class="aspect-[16/9] bg-gray-100">${imgTag(cover, title, 'w-full h-full object-cover', title || 'صورة الغلاف')}</div>
      <div class="p-4 space-y-2">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="ui-chip ui-chip-primary">${item.published === false ? 'مسودة' : 'منشور'}</span>
          ${ar(item.category) ? `<span class="ui-chip">${escapeHtml(ar(item.category))}</span>` : ''}
        </div>
        <div class="font-bold text-ink leading-snug">${escapeHtml(title)}</div>
        ${ar(item.excerpt) ? `<div class="text-xs text-ink-secondary line-clamp-2">${escapeHtml(ar(item.excerpt))}</div>` : ''}
        <div class="text-[11px] text-ink-tertiary flex flex-wrap gap-x-3 gap-y-1">
          ${ar(item.author) ? `<span>${escapeHtml(ar(item.author))}</span>` : ''}
          ${item.publishedAt ? `<span dir="ltr">${escapeHtml(item.publishedAt)}</span>` : ''}
          ${item.slug ? `<span class="font-mono" dir="ltr">/${escapeHtml(item.slug)}</span>` : ''}
        </div>
        <div class="text-xs text-ink-secondary pt-2 border-t border-gray-100 whitespace-pre-line line-clamp-6">${escapeHtml(body) || '<span class="text-ink-quaternary">لم يُكتب المحتوى بعد.</span>'}</div>
        <div class="pt-2">${previewBadge}</div>
      </div>
    </div>`;
  }

  /* Generic collection item (services / projects / brands / testimonials / categories) */
  const media = item.image || item.logo || '';
  const sub = ar(item.description) || ar(item.quote) || ar(item.subtitle) || '';
  const role = ar(item.role) || [ar(item.name), ar(item.serviceTag)].filter(Boolean).join(' — ');
  return `<div class="rounded-xl border border-gray-200 bg-white overflow-hidden">
    ${media ? `<div class="aspect-[16/9] bg-gray-100">${imgTag(media, title, 'w-full h-full object-cover', title)}</div>` : ''}
    <div class="p-4 space-y-2">
      <div class="flex items-center gap-2 flex-wrap">
        ${'published' in item ? `<span class="ui-chip ${item.published === false ? 'ui-chip-warning' : 'ui-chip-success'}">${item.published === false ? 'مسودة' : 'منشور'}</span>` : ''}
        ${item.sector ? `<span class="ui-chip">${escapeHtml(item.sector)}</span>` : ''}
      </div>
      <div class="font-bold text-ink">${escapeHtml(title)}</div>
      ${en(item.title) || en(item.name) ? `<div class="text-xs text-ink-tertiary" dir="ltr">${escapeHtml(en(item.title) || en(item.name))}</div>` : ''}
      ${role ? `<div class="text-xs text-ink-secondary">${escapeHtml(role)}</div>` : ''}
      ${sub ? `<div class="text-xs text-ink-secondary line-clamp-5 whitespace-pre-line">${escapeHtml(sub)}</div>` : ''}
      ${item.website ? `<div class="text-[11px] text-primary truncate" dir="ltr">${escapeHtml(item.website)}</div>` : ''}
      <div class="pt-2 border-t border-gray-100">${previewBadge}</div>
    </div>
  </div>`;
}



















// /* =========================================================
//    COMPONENTS — SMALL UI HELPERS + STATES + PREVIEW
// ========================================================= */

// function statCard(label, value, icon, color='primary'){
//   const val = typeof value === 'number' ? formatNumber(value) : value;
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//     <div class="flex items-center justify-between">
//       <span class="text-xs text-ink-tertiary line-clamp-1" title="${escapeAttr(label)}">${label}</span>
//       <i data-lucide="${icon}" class="w-4 h-4 text-${color} flex-shrink-0"></i>
//     </div>
//     <div class="text-2xl font-bold text-ink mt-2">${val}</div>
//   </div>`;
// }

// function quickLink(href, icon, label){
//   return `<a href="${href}" class="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-primary hover:bg-primary-50/40 transition-all">
//     <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${icon}" class="w-4 h-4"></i></div>
//     <span class="text-sm font-medium text-ink flex-1 line-clamp-1">${label}</span>
//     <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i>
//   </a>`;
// }

// function renderSkeleton(type='cards'){
//   if (type === 'table') {
//     return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 space-y-3">
//       ${[1,2,3,4,5].map(() => `<div class="flex items-center gap-3"><div class="skeleton w-10 h-10 flex-shrink-0"></div><div class="flex-1 space-y-2"><div class="skeleton h-4 w-1/3"></div><div class="skeleton h-3 w-1/2"></div></div><div class="skeleton h-6 w-16"></div></div>`).join('')}
//     </div>`;
//   }
//   return `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
//     ${[1,2,3,4].map(() => `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 space-y-3"><div class="skeleton h-3 w-24"></div><div class="skeleton h-7 w-16"></div></div>`).join('')}
//   </div>`;
// }

// function renderEmptyState({ icon='inbox', title='لا توجد بيانات', description='لم يتم العثور على عناصر لعرضها.', actionLabel, onAction } = {}) {
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-8 md:p-12 text-center">
//     <div class="w-14 h-14 rounded-2xl bg-gray-100 text-ink-quaternary flex items-center justify-center mx-auto mb-4"><i data-lucide="${icon}" class="w-7 h-7"></i></div>
//     <h3 class="font-bold text-ink text-base mb-1">${escapeHtml(title)}</h3>
//     <p class="text-sm text-ink-tertiary max-w-md mx-auto">${escapeHtml(description)}</p>
//     ${actionLabel ? `<button onclick="${onAction || ''}" class="mt-5 touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 inline-flex items-center gap-2"><i data-lucide="plus" class="w-4 h-4"></i> ${escapeHtml(actionLabel)}</button>` : ''}
//   </div>`;
// }

// function renderErrorState({ title='حدث خطأ', description='تعذر تحميل البيانات.', onRetry } = {}) {
//   return `<div class="bg-white rounded-xl border border-error-100 shadow-card p-8 md:p-12 text-center">
//     <div class="w-14 h-14 rounded-2xl bg-error-50 text-error flex items-center justify-center mx-auto mb-4"><i data-lucide="alert-triangle" class="w-7 h-7"></i></div>
//     <h3 class="font-bold text-ink text-base mb-1">${escapeHtml(title)}</h3>
//     <p class="text-sm text-ink-tertiary max-w-md mx-auto">${escapeHtml(description)}</p>
//     ${onRetry ? `<button onclick="${onRetry}" class="mt-5 touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary inline-flex items-center gap-2"><i data-lucide="rotate-ccw" class="w-4 h-4"></i> إعادة المحاولة</button>` : ''}
//   </div>`;
// }

// function renderBlockPreview(block) {
//   if (!block) return '';
//   const d = block.data || {};
//   const ar = v => (typeof v === 'string' ? v : (v && v.ar) || '');
//   if (block.id === 'hero') {
//     return `<div class="rounded-xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 text-white p-5">
//       <div class="text-[11px] opacity-80 mb-1">${escapeHtml(ar(d.eyebrow))}</div>
//       <div class="text-lg font-bold leading-snug mb-3">${escapeHtml(ar(d.heading))}</div>
//       <div class="flex flex-wrap gap-2 text-xs">
//         <span class="px-3 py-1.5 rounded-lg bg-white text-primary font-medium">${escapeHtml(ar(d.ctaLabel))}</span>
//         <span class="px-3 py-1.5 rounded-lg bg-white/15 border border-white/30">${escapeHtml(ar(d.secondaryCtaLabel))}</span>
//       </div>
//     </div>`;
//   }
//   if (block.id === 'about') {
//     return `<div class="rounded-xl border border-gray-200 bg-white p-4 space-y-2">
//       <div class="font-bold text-ink">${escapeHtml(ar(d.heading))}</div>
//       <div class="text-xs text-ink-secondary line-clamp-3">${escapeHtml(ar(d.paragraph))}</div>
//       <div class="grid grid-cols-2 gap-2 pt-2">
//         ${(d.stats || []).slice(0,4).map(s => `<div class="p-2 rounded-lg bg-gray-50 text-center"><div class="font-bold text-primary text-sm">${formatNumber(s.value)}${escapeHtml(s.suffix||'')}</div><div class="text-[10px] text-ink-tertiary line-clamp-1">${escapeHtml(ar(s.label))}</div></div>`).join('')}
//       </div>
//     </div>`;
//   }
//   return `<div class="rounded-xl border border-gray-200 bg-white p-4 space-y-2">
//     <div class="text-xs text-ink-quaternary">معاينة سريعة — ${escapeHtml(block.labelAr || '')}</div>
//     <div class="font-bold text-ink">${escapeHtml(ar(d.heading) || block.labelAr || '')}</div>
//     <div class="text-xs text-ink-secondary line-clamp-2">${escapeHtml(ar(d.description) || ar(d.paragraph) || '')}</div>
//   </div>`;
// }





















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