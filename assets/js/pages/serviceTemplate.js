/* =========================================================
   PAGE — SERVICE TEMPLATE (قائمة 12 خدمة + محرر صفحة كل خدمة)
========================================================= */

Pages.serviceTemplate = function() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">صفحات الخدمات</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">تحرير محتوى صفحات الخدمات الـ 12 (هيرو، مقدمة، مميزات، SEO).</p>
      </div>
      <button onclick="saveNow('تم الحفظ')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
        <i data-lucide="save" class="w-4 h-4"></i> حفظ الكل
      </button>
    </div>
    <div id="serviceTemplateList" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"></div>
  </div>`;
};

Pages.serviceTemplateAfterMount = function() {
  const container = document.getElementById('serviceTemplateList');
  if (!container) return;
  container.innerHTML = collections.services.map(svc => {
    const page = ensureServicePage(svc.id);
    const published = svc.published !== false;
    return `<div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary cursor-pointer" onclick="openServicePageEditor('${svc.id}')">
      <div class="img-frame">
        ${imgTag(svc.image, svc.title?.ar, '', svc.title?.ar)}
      </div>
      <div class="p-3 md:p-4">
        <div class="flex items-start justify-between gap-2 mb-1">
          <h3 class="font-bold text-ink text-sm md:text-base line-clamp-1" title="${escapeAttr(svc.title?.ar || '')}">${escapeHtml(svc.title?.ar || svc.id)}</h3>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-medium flex-shrink-0 ${published ? 'bg-success-50 text-success' : 'bg-warning-50 text-warning'}">${published ? 'منشور' : 'مسودة'}</span>
        </div>
        <p class="text-xs text-ink-tertiary line-clamp-2" title="${escapeAttr(svc.description?.ar || '')}">${escapeHtml(svc.description?.ar || '')}</p>
        <div class="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
          <span class="text-[10px] text-ink-quaternary font-mono">/${escapeHtml(svc.slug || svc.id)}</span>
          <button onclick="event.stopPropagation(); openSeoEditorItem('service','${svc.id}')" class="touch-target ms-auto text-[10px] px-2 py-1 rounded border border-gray-200 hover:border-primary hover:text-primary text-ink-tertiary flex items-center gap-1" aria-label="SEO"><i data-lucide="search" class="w-3 h-3"></i> SEO</button>
          <button class="touch-target w-8 h-8 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تحرير"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');
  refreshIcons();
};

function openServicePageEditor(serviceId) {
  const svc = collections.services.find(s => s.id === serviceId);
  if (!svc) return;
  const page = ensureServicePage(serviceId);
  openItemEditor({
    item: page,
    schema: servicePageSchema,
    title: `صفحة: ${svc.title?.ar || serviceId}`,
    subtitle: `/${svc.slug || serviceId}`,
    onSave: () => {
      servicePages[serviceId] = page;
      logChange('صفحة خدمة', svc.title?.ar || serviceId, 'تعديل صفحة خدمة', '', '');
      saveAll();
      closeEditorDrawer(true);
      showToast(`تم حفظ صفحة «${svc.title?.ar}»`, { actionLabel: 'عرض', onAction: () => navigate('/service-template') });
    },
  });
}

function openSeoEditorItem(itemType, itemId) {
  // Opens SEO editor for the item (uses seo object of collection item)
  let item;
  if (itemType === 'service') item = collections.services.find(x => x.id === itemId);
  else if (itemType === 'project') item = collections.projects.find(x => x.id === itemId);
  else if (itemType === 'blog') item = blogPosts.find(x => x.id === itemId);
  if (!item) return;
  if (!item.seo) item.seo = { title:{ar:'',en:''}, description:{ar:'',en:''}, keywords:{ar:'',en:''}, noindex:false };
  // Reuse SEO editor modal by temporarily pointing pageSEO to item.seo
  const tempKey = '__temp__';
  // Deep-copy language maps so editing/discarding the modal never mutates the collection item.
  pageSEO[tempKey] = {
    ...item.seo,
    title: { ar: '', en: '', ...(item.seo.title || {}) },
    description: { ar: '', en: '', ...(item.seo.description || {}) },
    keywords: { ar: '', en: '', ...(item.seo.keywords || {}) },
    slug: item.slug || '',
    canonical: '',
    ogImage: item.image || item.cover || ''
  };
  window.__seoItemBackup = { item, tempKey };
  openSeoEditor(tempKey);
}

// Override SEO save to write back to item
const _originalSaveSeo = saveSeoEditor;
saveSeoEditor = function() {
  if (window.__seoItemBackup) {
    if (typeof validateSeoEditor === 'function' && !validateSeoEditor()) return;
    const { item, tempKey } = window.__seoItemBackup;
    const seo = pageSEO[tempKey];
    item.seo = {
      title: seo.title || {ar:'',en:''},
      description: seo.description || {ar:'',en:''},
      keywords: seo.keywords || {ar:'',en:''},
      noindex: seo.noindex || false,
    };
    if (seo.slug) item.slug = seo.slug;
    if (seo.ogImage && 'image' in item) item.image = seo.ogImage;
    if (seo.ogImage && 'cover' in item) item.cover = seo.ogImage;
    delete pageSEO[tempKey];
    window.__seoItemBackup = null;
    saveAll();
    closeSeoEditor(true);
    showToast('تم حفظ SEO', { actionLabel: 'عرض', onAction: () => navigate('/service-template') });
    if (Pages.serviceTemplateAfterMount) Pages.serviceTemplateAfterMount();
    return;
  }
  if (_originalSaveSeo) return _originalSaveSeo();
};