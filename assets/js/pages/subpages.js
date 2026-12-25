/* =========================================================
   PAGES — SUBPAGES + COLLECTIONS (محرر كامل لكل نوع)
========================================================= */

function makeSubPageRenderer(key, title) {
  const seoKey = key;
  Pages[key] = function() {
    return `<div class="fade-in max-w-[1280px] mx-auto">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
        <div class="min-w-0"><h1 class="text-xl md:text-2xl font-bold text-ink">${title}</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة ومحتواها.</p></div>
        <div class="flex items-center gap-2 flex-wrap">
          <button onclick="openSeoEditor('${seoKey}')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="search" class="w-4 h-4"></i> SEO</button>
          <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
        </div>
      </div>
      <div id="blocks-${key}" class="space-y-3"></div>
    </div>`;
  };
  Pages[key + 'AfterMount'] = function() {
    const container = document.getElementById('blocks-' + key);
    if (!container) return;
    const blocks = pageBlocksMap[key] || [];
    if (blocks.length === 0) { container.innerHTML = renderEmptyState({ icon:'layers', title:'لا توجد أقسام', description:'لم يتم العثور على أقسام لهذه الصفحة.' }); refreshIcons(); return; }
    container.innerHTML = blocks.map((b, i) => {
      const schema = genericSchemas[b.id] || { desc:'' };
      const isPub = b.status === 'published';
      return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary cursor-pointer" onclick="openSubEditor('${key}','${b.id}')">
        <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon || 'layers'}" class="w-5 h-5"></i></div>
        <div class="flex-1 min-w-[140px]">
          <div class="flex items-center gap-2"><h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3><span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${isPub ? 'bg-success-50 text-success' : 'bg-warning-50 text-warning'}">${isPub ? 'منشور' : 'مسودة'}</span></div>
          <p class="text-xs md:text-sm text-ink-tertiary line-clamp-1" title="${escapeAttr(schema.desc)}">${schema.desc}</p>
        </div>
        <div class="flex items-center gap-1 flex-shrink-0 ms-auto" onclick="event.stopPropagation()">
          <button onclick="openDraftPreview('${b.id}','${key}')" class="touch-target w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="معاينة" aria-label="معاينة"><i data-lucide="eye" class="w-4 h-4"></i></button>
          <button onclick="toggleBlockPublish('${b.id}','${key}')" class="touch-target w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="نشر/مسودة" aria-label="نشر"><i data-lucide="${isPub ? 'eye-off' : 'send'}" class="w-4 h-4"></i></button>
          <button onclick="moveSubBlock('${key}', ${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
          <button onclick="moveSubBlock('${key}', ${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === blocks.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
        </div>
        <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center flex-shrink-0" onclick="event.stopPropagation(); openSubEditor('${key}','${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
      </div>`;
    }).join('');
    refreshIcons();
  };
}

function moveSubBlock(pageKey, idx, dir) {
  const blocks = pageBlocksMap[pageKey] || [];
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= blocks.length) return;
  [blocks[idx], blocks[newIdx]] = [blocks[newIdx], blocks[idx]];
  logChange('المحتوى', pageKey, 'إعادة ترتيب', '', '');
  scheduleSave();
  Pages[pageKey + 'AfterMount']();
}

makeSubPageRenderer('about', 'محتوى صفحة عن الشركة');
makeSubPageRenderer('services', 'محتوى صفحة الخدمات');
makeSubPageRenderer('projects', 'محتوى صفحة المشاريع');
makeSubPageRenderer('blog', 'محتوى صفحة المدونة');
makeSubPageRenderer('faq', 'محتوى صفحة الأسئلة الشائعة');
makeSubPageRenderer('contact', 'محتوى صفحة اتصل بنا');
makeSubPageRenderer('requestService', 'محتوى صفحة طلب خدمة');

/* ---- Collections: محرر كامل لكل نوع + صفحة إنشاء مخصصة ---- */
const COLLECTION_META = {
  services: { label:'الخدمات', singular:'خدمة', newTitle:'إضافة خدمة جديدة', icon:'wrench', desc:'عروض الخدمات: عنوان، وصف، صورة، أيقونة، SEO' },
  projects: { label:'المشاريع / القطاعات', singular:'مشروع', newTitle:'إضافة مشروع جديد', icon:'building-2', desc:'نماذج المشاريع والقطاعات' },
  brands: { label:'العلامات التجارية', singular:'علامة تجارية', newTitle:'إضافة علامة تجارية جديدة', icon:'award', desc:'العلامات التجارية: لوجو ورابط' },
  testimonials: { label:'آراء العملاء', singular:'رأي عميل', newTitle:'إضافة رأي عميل جديد', icon:'message-square-quote', desc:'شهادات العملاء: اسم، وظيفة، نص' },
};

Pages.collections = function() {
  const typeParam = new URLSearchParams((location.hash.split('?')[1] || '')).get('type');
  if (state.subId === 'new' && typeParam && collections[typeParam] && collectionSchemas[typeParam]) {
    return renderCollectionCreatePage(typeParam);
  }
  const types = [
    { key:'services', label:'الخدمات', icon:'wrench', desc:'عروض الخدمات: عنوان، وصف، صورة، أيقونة، SEO' },
    { key:'projects', label:'المشاريع / القطاعات', icon:'building-2', desc:'نماذج المشاريع والقطاعات' },
    { key:'brands', label:'العلامات التجارية', icon:'award', desc:'العلامات التجارية: لوجو ورابط' },
    { key:'testimonials', label:'آراء العملاء', icon:'message-square-quote', desc:'شهادات العملاء: اسم، وظيفة، نص' },
  ];
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-6">
      <h1 class="text-xl md:text-2xl font-bold text-ink">المجموعات</h1>
      <p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الخدمات والمشاريع والعلامات وآراء العملاء بكل الحقول.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
      ${types.map(t => {
        const list = collections[t.key] || [];
        const count = list.length;
        const pubCount = list.filter(x => x.published !== false).length;
        return `<a href="#/collections?type=${t.key}" class="block bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 hover:border-primary focus-visible:border-primary transition-colors">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${t.icon}" class="w-5 h-5"></i></div>
            <div class="flex-1 min-w-0">
              <div class="font-bold text-ink text-sm md:text-base">${t.label}</div>
              <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(t.desc)}</div>
              <div class="flex items-center gap-2 mt-2">
                <span class="ui-chip">${formatNumber(count)} عنصر</span>
                <span class="ui-chip ui-chip-success">${formatNumber(pubCount)} منشور</span>
              </div>
            </div>
            <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0 mt-1"></i>
          </div>
        </a>`;
      }).join('')}
    </div>
  </div>`;
};

/* URL-driven: /collections?type=services → open list directly · /collections/new?type=… → create page */
Pages.collectionsAfterMount = function() {
  const hash = location.hash.slice(1);
  const query = hash.split('?')[1] || '';
  const params = new URLSearchParams(query);
  const type = params.get('type');
  if (state.subId === 'new' && type && collections[type] && collectionSchemas[type]) {
    initCollectionCreatePage(type);
    return;
  }
  if (type && collections[type]) {
    openCollectionItemsList(type);
  }
};

/* ---- Collections list: بحث + تصفية + ترتيب + حذف + تعديل ---- */
window.__collectionList = { type: null, search: '', status: 'all' };

function openCollectionItemsList(type) {
  const meta = COLLECTION_META[type] || { label: type, singular: 'عنصر', icon: 'database' };
  window.__collectionList = { type, search: '', status: 'all' };
  document.getElementById('page').innerHTML = `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-4 mb-4 md:mb-5">
      <div class="min-w-0">
        <a href="#/collections" class="touch-target inline-flex items-center gap-1 text-xs text-ink-tertiary hover:text-primary mb-2 py-1">
          <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i> رجوع للمجموعات
        </a>
        <h1 class="text-xl md:text-2xl font-bold text-ink">${escapeHtml(meta.label)}</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">إضافة وتعديل وترتيب العناصر — كل الحقول قابلة للتحرير.</p>
        <div id="collectionCountChips" class="flex items-center gap-2 flex-wrap mt-2.5 text-[11px]"></div>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button type="button" onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 flex-shrink-0">
          <i data-lucide="save" class="w-4 h-4"></i> حفظ الكل
        </button>
        <a href="#/collections/new?type=${escapeAttr(type)}" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
          <i data-lucide="plus" class="w-4 h-4"></i> إضافة ${escapeHtml(meta.singular)}
        </a>
      </div>
    </div>
    <div class="ui-card p-3 md:p-4 mb-4">
      <div class="flex flex-col md:flex-row md:items-center gap-3">
        <div class="relative flex-1 min-w-0">
          <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary pointer-events-none" aria-hidden="true"><i data-lucide="search" class="w-4 h-4"></i></span>
          <input id="collectionSearchInput" type="search" oninput="setCollectionSearch(this.value)" value="" placeholder="ابحث بالعنوان أو الوصف..." aria-label="بحث في ${escapeAttr(meta.label)}" class="field-input pr-9">
        </div>
        <div class="flex items-center gap-1.5 flex-wrap" role="group" aria-label="تصفية حسب حالة النشر">
          <button type="button" onclick="setCollectionStatus('all')" data-col-status="all" class="touch-target px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-all bg-primary text-white border-primary" aria-pressed="true">الكل</button>
          <button type="button" onclick="setCollectionStatus('published')" data-col-status="published" class="touch-target px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-all bg-white text-ink-secondary border-gray-300 hover:border-primary" aria-pressed="false">منشور</button>
          <button type="button" onclick="setCollectionStatus('draft')" data-col-status="draft" class="touch-target px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-all bg-white text-ink-secondary border-gray-300 hover:border-primary" aria-pressed="false">مسودة</button>
        </div>
      </div>
    </div>
    <div id="collectionItemsList" class="space-y-3" aria-live="polite"></div>
  </div>`;
  renderCollectionItemsList(type);
  refreshIcons();
}

function setCollectionSearch(val) {
  window.__collectionList.search = val || '';
  renderCollectionItemsList(window.__collectionList.type);
}

function setCollectionStatus(status) {
  window.__collectionList.status = status;
  document.querySelectorAll('[data-col-status]').forEach(btn => {
    const active = btn.dataset.colStatus === status;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('bg-primary', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('border-primary', active);
    btn.classList.toggle('bg-white', !active);
    btn.classList.toggle('text-ink-secondary', !active);
    btn.classList.toggle('border-gray-300', !active);
  });
  renderCollectionItemsList(window.__collectionList.type);
}

function clearCollectionFilters() {
  window.__collectionList.search = '';
  window.__collectionList.status = 'all';
  const input = document.getElementById('collectionSearchInput');
  if (input) input.value = '';
  setCollectionStatus('all');
}

function collectionSearchText(item) {
  const vals = [];
  const walk = v => {
    if (typeof v === 'string') vals.push(v);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(item);
  return vals.join(' ').toLowerCase();
}

function getFilteredCollectionItems(type) {
  const { search, status } = window.__collectionList;
  const q = (search || '').trim().toLowerCase();
  let items = (collections[type] || []).map((item, idx) => ({ item, idx }));
  if (status === 'published') items = items.filter(x => x.item.published !== false);
  if (status === 'draft') items = items.filter(x => x.item.published === false);
  if (q) items = items.filter(({ item }) => collectionSearchText(item).includes(q));
  return items;
}

function renderCollectionItemsList(type) {
  const container = document.getElementById('collectionItemsList');
  if (!container) return;
  const meta = COLLECTION_META[type] || { singular: 'عنصر' };
  const all = collections[type] || [];
  const publishedCount = all.filter(x => x.published !== false).length;
  const draftCount = all.length - publishedCount;
  const chips = document.getElementById('collectionCountChips');
  if (chips) {
    chips.innerHTML = `<span class="ui-chip">${formatNumber(all.length)} ${escapeHtml(meta.singular)}</span>
      <span class="ui-chip ui-chip-success">${formatNumber(publishedCount)} منشور</span>
      ${draftCount ? `<span class="ui-chip ui-chip-warning">${formatNumber(draftCount)} مسودة</span>` : ''}`;
  }
  const items = getFilteredCollectionItems(type);
  if (all.length === 0) {
    container.innerHTML = renderEmptyState({
      icon: 'database',
      title: `لا توجد عناصر في ${meta.label || type} بعد`,
      description: 'ابدأ بإضافة أول عنصر — املأ البيانات ثم اضغط حفظ.',
      actionLabel: `إضافة ${meta.singular}`,
      onAction: `navigate('/collections/new?type=${type}')`,
    });
    refreshIcons();
    return;
  }
  if (items.length === 0) {
    container.innerHTML = renderEmptyState({
      icon: 'search-x',
      title: 'لا توجد نتائج مطابقة',
      description: 'جرّب كلمة بحث أخرى أو أزل التصفية لعرض جميع العناصر.',
      actionLabel: 'مسح البحث والتصفية',
      onAction: 'clearCollectionFilters()',
    });
    refreshIcons();
    return;
  }
  container.innerHTML = items.map(({ item, idx }) => {
    const titleAr = item.title?.ar || item.name?.ar || item.id;
    const titleEn = item.title?.en || item.name?.en || '';
    const sub = item.description?.ar || item.quote?.ar || '';
    const thumb = item.image || item.logo || '';
    const published = item.published !== false;
    const roleLine = item.role?.ar ? [item.role.ar, item.serviceTag?.ar].filter(Boolean).join(' — ') : '';
    const metaBits = [];
    if (type === 'projects' && item.sector) metaBits.push(`<span class="ui-chip">${escapeHtml(item.sector)}</span>`);
    if (type === 'services' && item.slug) metaBits.push(`<span class="text-[11px] text-ink-tertiary font-mono truncate max-w-[200px]" dir="ltr">/${escapeHtml(item.slug)}</span>`);
    if (type === 'brands' && item.website) metaBits.push(`<span class="text-[11px] text-ink-tertiary truncate max-w-[220px]" dir="ltr">${escapeHtml(item.website)}</span>`);
    return `<div class="ui-card p-3 md:p-4 flex flex-wrap items-center gap-3 hover:border-primary transition-colors cursor-pointer" onclick="openCollectionItemEditor('${type}','${escapeAttr(item.id)}')">
      <span class="w-7 h-7 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0" aria-hidden="true">${formatNumber(idx + 1)}</span>
      ${thumb ? `<div class="img-thumb">${imgTag(thumb, titleAr, '', titleAr)}</div>` : `<span class="w-12 h-12 rounded-lg bg-gray-50 border border-gray-200 text-ink-quaternary flex items-center justify-center flex-shrink-0" aria-hidden="true"><i data-lucide="${COLLECTION_META[type]?.icon || 'database'}" class="w-5 h-5"></i></span>`}
      <div class="flex-1 min-w-[160px]">
        <div class="flex items-center gap-2 flex-wrap">
          <h2 class="font-bold text-ink text-sm md:text-base min-w-0">
            <button type="button" onclick="event.stopPropagation(); openCollectionItemEditor('${type}','${escapeAttr(item.id)}')" class="touch-target text-start hover:text-primary focus-visible:underline">${escapeHtml(titleAr)}</button>
          </h2>
          <span class="ui-chip ${published ? 'ui-chip-success' : 'ui-chip-warning'}">${published ? 'منشور' : 'مسودة'}</span>
          ${metaBits.join('')}
        </div>
        ${titleEn ? `<div class="text-[11px] text-ink-tertiary mt-0.5 truncate" dir="ltr">${escapeHtml(titleEn)}</div>` : ''}
        ${roleLine ? `<div class="text-xs text-ink-secondary mt-0.5">${escapeHtml(roleLine)}</div>` : ''}
        ${sub ? `<p class="text-xs text-ink-tertiary line-clamp-2 mt-1" title="${escapeAttr(sub)}">${escapeHtml(sub)}</p>` : ''}
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 ms-auto" onclick="event.stopPropagation()">
        <button type="button" onclick="openCollectionItemEditor('${type}','${escapeAttr(item.id)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-primary-100 bg-primary-50 text-primary text-xs font-medium hover:bg-primary-100 flex items-center gap-1.5" aria-label="تعديل ${escapeAttr(titleAr)}"><i data-lucide="pencil" class="w-3.5 h-3.5"></i> تعديل</button>
        <button type="button" onclick="moveCollectionItem('${type}', ${idx}, -1)" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed" ${idx === 0 ? 'disabled' : ''} title="تحريك لأعلى" aria-label="تحريك ${escapeAttr(titleAr)} لأعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
        <button type="button" onclick="moveCollectionItem('${type}', ${idx}, 1)" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed" ${idx === all.length - 1 ? 'disabled' : ''} title="تحريك لأسفل" aria-label="تحريك ${escapeAttr(titleAr)} لأسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
        <button type="button" onclick="deleteCollectionItem('${type}','${escapeAttr(item.id)}')" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف ${escapeAttr(titleAr)}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>
    </div>`;
  }).join('');
  refreshIcons();
}

function openCollectionItemEditor(type, itemId) {
  const item = collections[type].find(x => x.id === itemId);
  if (!item) return;
  const schema = collectionSchemas[type];
  const title = item.title?.ar || item.name?.ar || itemId;
  openItemEditor({
    item,
    schema,
    title,
    subtitle: COLLECTION_META[type]?.label || type,
    onSave: () => {
      logChange('مجموعة', title, `تعديل ${type}`, '', '');
      saveAll();
      closeEditorDrawer(true);
      showToast(`تم حفظ «${title}»`, { actionLabel: 'عرض', onAction: () => renderCollectionItemsList(type) });
      renderCollectionItemsList(type);
    },
  });
}

/* Legacy alias: now routes to the dedicated create page instead of auto-creating an item */
function addCollectionItem(type) {
  navigate('/collections/new?type=' + encodeURIComponent(type));
}

function moveCollectionItem(type, idx, dir) {
  const arr = collections[type];
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= arr.length) return;
  [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
  saveAll();
  renderCollectionItemsList(type);
}

async function deleteCollectionItem(type, itemId) {
  const arr = collections[type];
  const idx = arr.findIndex(x => x.id === itemId);
  if (idx < 0) return;
  const item = arr[idx];
  const title = item.title?.ar || item.name?.ar || itemId;
  const ok = await confirmDialog({
    title: `حذف ${COLLECTION_META[type]?.singular || 'العنصر'}`,
    message: `سيتم حذف «${title}» نهائياً. هل تريد المتابعة؟`,
    confirmLabel: 'حذف',
    cancelLabel: 'إلغاء',
    danger: true,
  });
  if (!ok) return;
  arr.splice(idx, 1);
  saveAll();
  logChange('مجموعة', title, `حذف ${type}`, '', '');
  renderCollectionItemsList(type);
  showToast(`تم حذف «${title}»`);
}

/* =========================================================
   COLLECTION CREATE PAGE — #/collections/new?type=…
   نموذج مُولَّد من مخطط الحقول بأقسام + تحقق + حماية من فقدان التعديلات + معاينة حية
========================================================= */

window.__collectionDraft = null;

const COLLECTION_REQUIRED = {
  services: {
    'title.ar': 'أدخل عنوان الخدمة بالعربية',
    slug: 'أدخل رابط الخدمة (Slug)',
    'description.ar': 'أدخل وصف الخدمة بالعربية',
  },
  projects: {
    'title.ar': 'أدخل عنوان المشروع بالعربية',
    'description.ar': 'أدخل وصف المشروع بالعربية',
  },
  brands: {
    'title.ar': 'أدخل اسم العلامة التجارية بالعربية',
  },
  testimonials: {
    'name.ar': 'أدخل اسم العميل بالعربية',
    'quote.ar': 'أدخل نص الشهادة بالعربية',
  },
};

const COLLECTION_FIELD_EN = {
  title: 'Title', subtitle: 'Subtitle', description: 'Description',
  name: 'Name', role: 'Role', serviceTag: 'Service tag', quote: 'Testimonial',
  'seo.title': 'SEO title', 'seo.description': 'SEO description', 'seo.keywords': 'Keywords',
};

const COLLECTION_MAXLEN = {
  'seo.title': 60,
  'seo.description': 160,
};

const COLLECTION_SECTIONS = {
  services: [
    { icon:'file-text', title:'المعلومات الأساسية', desc:'عنوان الخدمة ورابطها ووصفها والأيقونة.', keys:['title', 'slug', 'description', 'icon'] },
    { icon:'image', title:'صورة الخدمة', desc:'صورة رئيسية تظهر في بطاقة الخدمة.', keys:['image'] },
    { icon:'settings', title:'إعدادات النشر', desc:'ترتيب الظهور وحالة النشر.', keys:['order', 'published'] },
    { icon:'search', title:'تحسين محركات البحث (SEO)', desc:'عنوان ووصف وكلمات مفتاحية لنتائج البحث — كلها اختيارية.', keys:['seo.title', 'seo.description', 'seo.keywords', 'seo.noindex'] },
  ],
  projects: [
    { icon:'file-text', title:'المعلومات الأساسية', desc:'عنوان المشروع والعنوان الفرعي والقطاع والوصف.', keys:['title', 'subtitle', 'sector', 'description'] },
    { icon:'image', title:'صورة المشروع', desc:'صورة رئيسية تظهر في بطاقة المشروع.', keys:['image'] },
    { icon:'settings', title:'إعدادات النشر', desc:'ترتيب الظهور وحالة النشر.', keys:['order', 'published'] },
    { icon:'search', title:'تحسين محركات البحث (SEO)', desc:'عنوان ووصف وكلمات مفتاحية لنتائج البحث — كلها اختيارية.', keys:['seo.title', 'seo.description', 'seo.keywords', 'seo.noindex'] },
  ],
  brands: [
    { icon:'award', title:'بيانات العلامة التجارية', desc:'اسم العلامة ورابط موقعها الرسمي.', keys:['title', 'website'] },
    { icon:'image', title:'لوجو العلامة', desc:'الشعار الذي يظهر في شريط العلامات.', keys:['logo'] },
    { icon:'settings', title:'إعدادات النشر', desc:'ترتيب الظهور وحالة النشر.', keys:['order', 'published'] },
  ],
  testimonials: [
    { icon:'message-square-quote', title:'بيانات العميل والشهادة', desc:'اسم العميل ووظيفته والخدمة المرتبطة ونص الشهادة.', keys:['name', 'role', 'serviceTag', 'quote'] },
    { icon:'settings', title:'إعدادات النشر', desc:'ترتيب الظهور وحالة النشر.', keys:['order', 'published'] },
  ],
};

function collectionBlankData(type) {
  const order = (collections[type]?.length || 0) + 1;
  if (type === 'services') {
    return {
      title: { ar: '', en: '' }, slug: '', description: { ar: '', en: '' }, image: '', icon: 'wrench',
      order, published: true,
      seo: { title: { ar: '', en: '' }, description: { ar: '', en: '' }, keywords: { ar: '', en: '' }, noindex: false },
    };
  }
  if (type === 'projects') {
    return {
      title: { ar: '', en: '' }, subtitle: { ar: '', en: '' }, sector: 'medical', description: { ar: '', en: '' },
      image: '', order, published: true,
      seo: { title: { ar: '', en: '' }, description: { ar: '', en: '' }, keywords: { ar: '', en: '' }, noindex: false },
    };
  }
  if (type === 'brands') {
    return { title: { ar: '', en: '' }, logo: '', website: '', order, published: true };
  }
  return {
    name: { ar: '', en: '' }, role: { ar: '', en: '' }, serviceTag: { ar: '', en: '' }, quote: { ar: '', en: '' },
    order, published: true,
  };
}

function collectionSlugify(val) {
  return String(val || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 80);
}

function collectionIsDirty() {
  const st = window.__collectionDraft;
  if (!st || !st.initial) return false;
  return JSON.stringify(st.data) !== JSON.stringify(st.initial);
}

function collectionSection(icon, title, desc, body) {
  return `<section class="ui-card p-4 md:p-6">
    <div class="flex items-start gap-3 mb-4">
      <span class="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0" aria-hidden="true"><i data-lucide="${icon}" class="w-4 h-4"></i></span>
      <div class="min-w-0">
        <h2 class="font-bold text-ink text-sm md:text-base">${escapeHtml(title)}</h2>
        ${desc ? `<p class="text-xs text-ink-tertiary mt-0.5 leading-relaxed">${escapeHtml(desc)}</p>` : ''}
      </div>
    </div>
    ${body}
  </section>`;
}

function renderCollectionCreatePage(type) {
  const meta = COLLECTION_META[type];
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-5">
      <a href="#/collections?type=${escapeAttr(type)}" onclick="collectionCancelLink(event)" class="touch-target inline-flex items-center gap-1 text-xs text-ink-tertiary hover:text-primary mb-2 py-1">
        <i data-lucide="chevron-right" class="w-4 h-4"></i> رجوع إلى ${escapeHtml(meta.label)}
      </a>
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="min-w-0">
          <h1 class="text-xl md:text-2xl font-bold text-ink">${escapeHtml(meta.newTitle)}</h1>
          <p class="text-xs md:text-sm text-ink-tertiary mt-1">املأ البيانات التالية ثم اضغط «حفظ». لا تتم إضافة أي عنصر قبل الحفظ.</p>
        </div>
      </div>
    </div>
    <div id="collectionFormRoot"></div>
  </div>`;
}

function initCollectionCreatePage(type) {
  const blank = collectionBlankData(type);
  window.__collectionDraft = {
    type,
    data: blank,
    initial: JSON.parse(JSON.stringify(blank)),
    errors: {},
    saving: false,
    slugTouched: false,
  };
  renderCollectionForm();
  window.__routeGuard = {
    active: true,
    fromHash: location.hash.slice(1),
    isDirty: () => collectionIsDirty(),
    confirm: () => confirmDialog({
      title: 'توجد تغييرات غير محفوظة',
      message: `هل تريد مغادرة صفحة إضافة ${COLLECTION_META[type]?.singular || 'العنصر'} وفقدان ما أدخلته؟`,
      confirmLabel: 'مغادرة بدون حفظ',
      cancelLabel: 'متابعة التعديل',
      danger: true,
    }),
  };
}

function collectionFieldHelp(type, key) {
  const map = {
    title: 'الاسم الرئيسي كما سيظهر في الموقع.',
    slug: 'الجزء الأخير من رابط صفحة الخدمة: حروف إنجليزية صغيرة وأرقام وشرطات فقط، ويجب ألا يتكرر مع خدمة أخرى. يتولّد تلقائياً من العنوان الإنجليزي ويمكنك تعديله.',
    description: 'وصف واضح يوضح تفاصيل الخدمة أو المشروع للزائر.',
    subtitle: 'سطر قصير تحت العنوان (مثال: منشأة طبية كبرى).',
    icon: 'اسم أيقونة من مكتبة Lucide (مثال: wind، wrench، snowflake).',
    image: 'المقاس المفضل 1600×900 بكسل. اختر صورة من المكتبة أو ارفع صورة جديدة (حتى 500KB).',
    logo: 'الشعار المفضل أن يكون بخلفية شفافة PNG. اختر من المكتبة أو ارفع صورة جديدة (حتى 500KB).',
    website: 'رابط الموقع الرسمي — يجب أن يبدأ بـ https:// (مثال: https://example.com).',
    order: 'رقم أصغر = يظهر أولاً. اتركه فارغاً لاستخدام الترتيب التالي تلقائياً.',
    sector: 'اختر قطاع المشروع: طبي، سكني، أو تجاري.',
    name: 'اسم العميل كما سيظهر بجانب الشهادة.',
    role: 'المسمى الوظيفي للعميل (مثال: مدير مشاريع).',
    serviceTag: 'الخدمة المرتبطة بالشهادة (مثال: تكييف مركزي) — اختياري.',
    quote: 'نص رأي العميل كما سيظهر في الموقع.',
    'seo.title': 'الحد الموصى به 60 حرفاً. إن تركته فارغاً نستخدم عنوان العنصر.',
    'seo.description': 'الحد الموصى به 160 حرفاً. إن تركته فارغاً نستخدم الوصف.',
    'seo.keywords': 'كلمات مفصولة بفواصل.',
  };
  return map[key] || '';
}

function collectionSwitchRow(path, checked, label, help) {
  const id = ffId('col', path);
  return `<div class="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 mb-4">
    <div class="min-w-0">
      <label for="${id}" class="text-sm font-medium text-ink cursor-pointer">${escapeHtml(label)}</label>
      <p class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(help)}</p>
    </div>
    <span class="ui-switch flex-shrink-0">
      <input type="checkbox" id="${id}" data-ff-path="${escapeAttr(path)}" ${checked ? 'checked' : ''}>
      <span class="ui-switch-track" aria-hidden="true"></span>
    </span>
  </div>`;
}

function collectionFieldControl(type, field, d, errors) {
  const key = field.key;
  const value = getByPath(d, key);
  const help = collectionFieldHelp(type, key);

  if (field.bilingual) {
    const arPath = key + '.ar';
    const enPath = key + '.en';
    const reqMsg = COLLECTION_REQUIRED[type]?.[arPath];
    const isTextarea = field.type === 'textarea';
    const rows = field.rows || (key === 'quote' ? 4 : (isTextarea ? 3 : undefined));
    const maxLength = COLLECTION_MAXLEN[key];
    const arVal = (value && typeof value === 'object' ? value.ar : '') || '';
    const enVal = (value && typeof value === 'object' ? value.en : '') || '';
    const arLabel = key === 'name' ? 'الاسم (عربي)' : (key === 'quote' ? 'نص الشهادة (عربي)' : (field.label + ' (عربي)'));
    const arPlaceholder = key === 'title' ? (type === 'services' ? 'مثال: صيانة وإصلاح الأعطال' : (type === 'projects' ? 'مثال: مستشفى الملك فهد — تكييف مركزي' : (type === 'brands' ? 'مثال: الزامل ZAMIL' : ''))) :
      (key === 'name' ? 'مثال: م. عبدالله القحطاني' : (key === 'quote' ? 'اكتب رأي العميل هنا...' : (key === 'description' ? 'وصف مختصر للخدمة أو المشروع...' : (key === 'role' ? 'مثال: مدير مشاريع' : (key === 'serviceTag' ? 'مثال: تكييف مركزي' : '')))));
    const enLabel = (COLLECTION_FIELD_EN[key] || field.label) + ' (English)';
    return `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
      ${ffInput({ prefix:'col', path: arPath, label: arLabel, lang:'ar', type: isTextarea ? 'textarea' : 'text', rows, value: arVal, required: !!reqMsg, optional: !reqMsg, maxLength, error: errors[arPath], help })}
      ${ffInput({ prefix:'col', path: enPath, label: enLabel, lang:'en', type: isTextarea ? 'textarea' : 'text', rows, value: enVal, optional: true, maxLength, error: errors[enPath], help: isTextarea || key.startsWith('seo.') ? '' : 'اختياري — النسخة الإنجليزية.' })}
    </div>`;
  }

  if (field.type === 'image') {
    return ffImagePickerField({
      prefix: 'col', path: key, label: field.label, value: value || '',
      error: errors[key], help,
      pickAction: `collectionPickImage('${key}')`,
      removeAction: `collectionRemoveImage('${key}')`,
    });
  }

  if (field.type === 'icon') {
    return ffInput({ prefix:'col', path: key, label: field.label, type:'icon', value: value || '', placeholder:'wind', error: errors[key], help, optional: true });
  }

  if (field.type === 'link') {
    return ffInput({ prefix:'col', path: key, label: field.label, type:'url', dir:'ltr', value: value || '', placeholder:'https://example.com', error: errors[key], help, optional: true });
  }

  if (field.type === 'number') {
    return ffInput({ prefix:'col', path: key, label: field.label, type:'number', min: 1, step: 1, value: value ?? '', error: errors[key], help, optional: true });
  }

  if (key === 'slug') {
    const reqMsg = COLLECTION_REQUIRED[type]?.slug;
    return ffInput({ prefix:'col', path: key, label: field.label, dir:'ltr', value: value || '', required: !!reqMsg, placeholder:'example-slug', error: errors[key], help });
  }

  if (key === 'sector') {
    return ffInput({ prefix:'col', path: key, label: field.label, type:'select', value: value || 'medical', error: errors[key], help, options: [
      { value:'medical', label:'طبي (medical)' },
      { value:'residential', label:'سكني (residential)' },
      { value:'commercial', label:'تجاري (commercial)' },
    ]});
  }

  return ffInput({ prefix:'col', path: key, label: field.label, value: value || '', error: errors[key], help, lang: key.startsWith('seo.') ? undefined : undefined });
}

function renderCollectionForm() {
  const root = document.getElementById('collectionFormRoot');
  const st = window.__collectionDraft;
  if (!root || !st) return;
  const { type, data: d } = st;
  const e = st.errors || {};
  const meta = COLLECTION_META[type];
  const schema = collectionSchemas[type];
  const sections = (COLLECTION_SECTIONS[type] || []).map(sec => {
    const body = sec.keys.map(key => {
      if (key === 'published') return collectionSwitchRow('published', d.published !== false, 'نشر على الموقع', 'عند الإيقاف يُحفظ العنصر كمسودة ولا يظهر للزوار.');
      if (key === 'seo.noindex') return collectionSwitchRow('seo.noindex', !!(d.seo && d.seo.noindex), 'منع الظهور في محركات البحث (noindex)', 'فعّل الخيار إذا كان العنصر غير جاهز للظهور في نتائج Google.');
      const field = schema.fields.find(f => f.key === key);
      if (!field) return '';
      return collectionFieldControl(type, field, d, e);
    }).join('');
    return collectionSection(sec.icon, sec.title, sec.desc, body);
  }).join('');

  root.innerHTML = `<form id="collectionCreateForm" novalidate>
    <div class="article-action-bar ui-card px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0" aria-live="polite">
        <span id="collectionDirtyNote" class="hidden items-center gap-1.5 text-xs font-medium text-warning whitespace-nowrap"><span class="w-2 h-2 rounded-full bg-warning inline-block"></span> تغييرات غير محفوظة</span>
        <span id="collectionCleanNote" class="inline-flex items-center gap-1.5 text-xs font-medium text-success"><i data-lucide="check-circle-2" class="w-4 h-4"></i> لم تُدخل بيانات بعد</span>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button type="button" onclick="cancelCollectionCreate()" id="collectionCancelBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary disabled:opacity-60">إلغاء</button>
        <button type="submit" id="collectionSaveBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-wait">
          <span class="btn-spinner hidden" aria-hidden="true"></span>
          <i data-lucide="save" class="w-4 h-4"></i>
          <span id="collectionSaveLabel">حفظ ${escapeHtml(meta.singular)}</span>
        </button>
      </div>
    </div>

    <div id="collectionErrorSummary">${ffErrorSummary(e)}</div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-8 space-y-4">${sections}</div>
      <aside class="lg:col-span-4">
        <div class="lg:sticky lg:top-24 space-y-4">
          <div id="collectionPreviewPane"></div>
          <div id="collectionChecklist"></div>
        </div>
      </aside>
    </div>
  </form>`;

  const form = document.getElementById('collectionCreateForm');
  ffBind(form, () => (window.__collectionDraft || {}).data || {}, (path, val) => {
    const cur = window.__collectionDraft;
    if (!cur) return;
    if (type === 'services') {
      if (path === 'slug') cur.slugTouched = true;
      if (path === 'title.en' && !cur.slugTouched) {
        const slug = collectionSlugify(val);
        cur.data.slug = slug;
        const slugInput = form.querySelector('[data-ff-path="slug"]');
        if (slugInput) slugInput.value = slug;
        delete cur.errors.slug;
        const el = form.querySelector('[data-ff-path="slug"]');
        if (el && el.getAttribute('aria-invalid') === 'true') {
          el.removeAttribute('aria-invalid');
          const errEl = document.getElementById(el.id + '-err');
          if (errEl) errEl.remove();
        }
      }
    }
    if (cur.errors) delete cur.errors[path];
    updateCollectionLiveRegions();
  });
  form.addEventListener('submit', evt => { evt.preventDefault(); saveCollectionCreate(); });
  updateCollectionLiveRegions();
  updateCollectionActionState();
  refreshIcons();
}

function updateCollectionActionState() {
  const st = window.__collectionDraft;
  if (!st) return;
  const saving = !!st.saving;
  const saveBtn = document.getElementById('collectionSaveBtn');
  const cancelBtn = document.getElementById('collectionCancelBtn');
  const saveLabel = document.getElementById('collectionSaveLabel');
  if (saveBtn) { saveBtn.disabled = saving; const sp = saveBtn.querySelector('.btn-spinner'); if (sp) sp.classList.toggle('hidden', !saving); }
  if (cancelBtn) cancelBtn.disabled = saving;
  if (saveLabel) saveLabel.textContent = saving ? 'جارٍ حفظ العنصر...' : `حفظ ${COLLECTION_META[st.type]?.singular || 'العنصر'}`;
  const live = document.querySelector('.article-action-bar [aria-live]');
  if (live) { if (saving) live.setAttribute('aria-busy', 'true'); else live.removeAttribute('aria-busy'); }
}

function renderCollectionPreviewCard(type, d) {
  const previewItem = Object.assign({ id: 'preview', published: d.published !== false }, d);
  return `<div class="ui-card p-3">
    <div class="flex items-center justify-between px-1 pb-2">
      <div class="text-xs font-bold text-ink-secondary flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i> المعاينة الحية</div>
      <span class="ui-chip ${d.published === false ? 'ui-chip-warning' : 'ui-chip-success'}">${d.published === false ? 'مسودة' : 'منشور'}</span>
    </div>
    ${renderItemPreview(previewItem, collectionSchemas[type], COLLECTION_META[type]?.singular || '')}
  </div>`;
}

function renderCollectionChecklist(type, d) {
  const req = COLLECTION_REQUIRED[type] || {};
  const items = Object.keys(req).map(path => ({
    ok: !!String(getByPath(d, path) ?? '').trim(),
    label: req[path].replace(/^أدخل /, ''),
  }));
  if (type === 'services') {
    const slug = String(d.slug || '').trim().toLowerCase();
    const okSlug = !!slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && !collections.services.some(x => String(x.slug || '').toLowerCase() === slug);
    items.push({ ok: okSlug, label: 'رابط (Slug) صحيح وغير مكرر' });
  }
  if (type !== 'testimonials') items.push({ ok: !!(d.image || d.logo), label: type === 'brands' ? 'لوجو العلامة (يُنصح به)' : 'الصورة (يُنصح بها)' });
  if (type === 'brands' && String(d.website || '').trim()) {
    items.push({ ok: /^https?:\/\/[^\s]+$/i.test(String(d.website).trim()), label: 'رابط الموقع صحيح' });
  }
  const done = items.filter(i => i.ok).length;
  return `<div class="ui-card p-4">
    <div class="flex items-center justify-between mb-3">
      <div class="text-xs font-bold text-ink-secondary flex items-center gap-1.5"><i data-lucide="list-checks" class="w-3.5 h-3.5"></i> جاهزية العنصر</div>
      <span class="text-[11px] text-ink-tertiary">${formatNumber(done)} / ${formatNumber(items.length)}</span>
    </div>
    <ul class="space-y-2.5">
      ${items.map(it => `<li class="flex items-start gap-2 text-xs ${it.ok ? 'text-ink' : 'text-ink-tertiary'}">
        <i data-lucide="${it.ok ? 'check-circle-2' : 'circle'}" class="w-4 h-4 flex-shrink-0 mt-0.5 ${it.ok ? 'text-success' : 'text-gray-300'}"></i>
        <span>${escapeHtml(it.label)}</span>
      </li>`).join('')}
    </ul>
  </div>`;
}

function updateCollectionLiveRegions() {
  const st = window.__collectionDraft;
  if (!st) return;
  const previewPane = document.getElementById('collectionPreviewPane');
  if (previewPane) previewPane.innerHTML = renderCollectionPreviewCard(st.type, st.data);
  const checklist = document.getElementById('collectionChecklist');
  if (checklist) checklist.innerHTML = renderCollectionChecklist(st.type, st.data);
  const summary = document.getElementById('collectionErrorSummary');
  if (summary) summary.innerHTML = ffErrorSummary(st.errors || {});
  const dirty = collectionIsDirty();
  const dn = document.getElementById('collectionDirtyNote');
  const cn = document.getElementById('collectionCleanNote');
  if (dn) { dn.classList.toggle('hidden', !dirty); dn.classList.toggle('inline-flex', dirty); }
  if (cn) { cn.classList.toggle('hidden', dirty); cn.classList.toggle('inline-flex', !dirty); }
  refreshIcons();
}

function validateCollectionDraft() {
  const st = window.__collectionDraft;
  const d = st.data;
  const errors = {};
  const req = COLLECTION_REQUIRED[st.type] || {};
  for (const path in req) {
    if (!String(getByPath(d, path) ?? '').trim()) errors[path] = req[path];
  }
  if (st.type === 'services') {
    const slug = String(d.slug || '').trim().toLowerCase();
    if (slug && !errors.slug) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = 'الرابط يقبل الحروف الإنجليزية الصغيرة والأرقام والشرطات فقط (مثال: vrf-systems)';
      else if ((collections.services || []).some(x => String(x.slug || '').toLowerCase() === slug)) errors.slug = 'هذا الرابط مستخدم في خدمة أخرى — اختر رابطاً مختلفاً';
    }
  }
  if (st.type === 'brands') {
    const site = String(d.website || '').trim();
    if (site && !/^https?:\/\/[^\s]+$/i.test(site)) errors.website = 'أدخل رابطاً صحيحاً يبدأ بـ https:// (مثال: https://example.com)';
  }
  const order = d.order;
  if (order !== '' && order !== null && order !== undefined && (!Number.isFinite(Number(order)) || Number(order) < 1)) {
    errors.order = 'الترتيب يجب أن يكون رقماً أكبر من أو يساوي 1';
  }
  return errors;
}

function collectionTrimDeep(v) {
  if (typeof v === 'string') return v.trim();
  if (Array.isArray(v)) return v.map(collectionTrimDeep);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k in v) o[k] = collectionTrimDeep(v[k]);
    return o;
  }
  return v;
}

async function saveCollectionCreate() {
  const st = window.__collectionDraft;
  if (!st || st.saving) return;
  const errors = validateCollectionDraft();
  st.errors = errors;
  if (Object.keys(errors).length) {
    renderCollectionForm();
    setTimeout(() => ffScrollToFirstError(document.getElementById('collectionCreateForm'), errors), 30);
    showToast('تعذّر الحفظ — راجع الحقول المطلوبة');
    return;
  }
  st.saving = true;
  updateCollectionActionState();
  await new Promise(resolve => setTimeout(resolve, 320));
  if (!window.__collectionDraft || window.__collectionDraft !== st) return;
  const type = st.type;
  const meta = COLLECTION_META[type];
  const d = collectionTrimDeep(JSON.parse(JSON.stringify(st.data)));
  const prefix = { services:'svc', projects:'prj', brands:'brd', testimonials:'tst' }[type] || 'itm';
  const id = prefix + '-' + Date.now();
  d.order = Number(d.order) || ((collections[type]?.length || 0) + 1);
  d.published = d.published !== false;
  if (type === 'services') d.slug = String(d.slug || '').toLowerCase();
  if (d.seo) {
    d.seo.noindex = !!d.seo.noindex;
    if (d.seo.title) { d.seo.title.ar = d.seo.title.ar || `${d.title?.ar || ''} | رانكو بيلد`; d.seo.title.en = d.seo.title.en || `${d.title?.en || d.title?.ar || ''} | RANKO BUILD`; }
    if (d.seo.description) { d.seo.description.ar = d.seo.description.ar || d.description?.ar || ''; d.seo.description.en = d.seo.description.en || d.description?.en || ''; }
  }
  const item = Object.assign({ id }, d);
  const title = d.title?.ar || d.name?.ar || id;
  collections[type].push(item);
  if (!saveAll()) {
    collections[type].pop();
    st.saving = false;
    updateCollectionActionState();
    showToast('تعذّر الحفظ — تحقق من مساحة التخزين في المتصفح');
    return;
  }
  logChange('مجموعة', title, `إضافة ${meta.singular || type}`, '', '');
  window.__routeGuard = null;
  window.__collectionDraft = null;
  showToast(`تمت إضافة «${title}» بنجاح`);
  navigate(`/collections?type=${type}`);
}

function collectionCancelLink(e) {
  if (e) e.preventDefault();
  cancelCollectionCreate();
}

async function cancelCollectionCreate() {
  const st = window.__collectionDraft;
  if (!st) { navigate('/collections'); return; }
  if (st.saving) return;
  const type = st.type;
  if (collectionIsDirty()) {
    const ok = await confirmDialog({
      title: 'التغييرات غير محفوظة',
      message: `هل تريد إلغاء إضافة ${COLLECTION_META[type]?.singular || 'العنصر'} وفقدان ما أدخلته؟`,
      confirmLabel: 'إلغاء الإضافة',
      cancelLabel: 'متابعة التعديل',
      danger: true,
    });
    if (!ok) return;
  }
  window.__routeGuard = null;
  window.__collectionDraft = null;
  navigate(`/collections?type=${type}`);
}

function collectionPickImage(path) {
  const st = window.__collectionDraft;
  if (!st) return;
  openImagePicker(null, st.data[path] || '', (url) => {
    const cur = window.__collectionDraft;
    if (!cur) return;
    cur.data[path] = url;
    delete cur.errors[path];
    renderCollectionForm();
    setTimeout(() => {
      const el = document.querySelector(`#collectionCreateForm [data-ff-path="${path}"]`);
      if (el) { try { el.scrollIntoView({ block: 'center' }); } catch (_) {} }
    }, 30);
  });
}

function collectionRemoveImage(path) {
  const st = window.__collectionDraft;
  if (!st) return;
  st.data[path] = '';
  delete st.errors[path];
  renderCollectionForm();
}





















// /* =========================================================
//    PAGES — SUBPAGES + COLLECTIONS (بدون قالب الخدمة والمقال)
// ========================================================= */

// function makeSubPageRenderer(key, title) {
//   const seoKey = key;
//   Pages[key] = function() {
//     return `<div class="fade-in max-w-[1280px] mx-auto">
//       <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//         <div class="min-w-0">
//           <h1 class="text-xl md:text-2xl font-bold text-ink">${title}</h1>
//           <p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة ومحتواها.</p>
//         </div>
//         <div class="flex items-center gap-2 flex-wrap">
//           <button onclick="openSeoEditor('${seoKey}')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="search" class="w-4 h-4"></i> SEO</button>
//           <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//         </div>
//       </div>
//       <div id="blocks-${key}" class="space-y-3"></div>
//     </div>`;
//   };
//   Pages[key + 'AfterMount'] = function() {
//     const container = document.getElementById('blocks-' + key);
//     if (!container) return;
//     const blocks = pageBlocksMap[key] || [];
//     if (blocks.length === 0) {
//       container.innerHTML = renderEmptyState({ icon: 'layers', title: 'لا توجد أقسام', description: 'لم يتم العثور على أقسام لهذه الصفحة.' });
//       refreshIcons();
//       return;
//     }
//     container.innerHTML = blocks.map((b, i) => {
//       const schema = genericSchemas[b.id] || { desc: '' };
//       const isPub = b.status === 'published';
//       return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary cursor-pointer" onclick="openSubEditor('${key}','${b.id}')">
//         <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon || 'layers'}" class="w-5 h-5"></i></div>
//         <div class="flex-1 min-w-[140px]">
//           <div class="flex items-center gap-2"><h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3>
//             <span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${isPub ? 'bg-success-50 text-success' : 'bg-warning-50 text-warning'}">${isPub ? 'منشور' : 'مسودة'}</span>
//           </div>
//           <p class="text-xs md:text-sm text-ink-tertiary line-clamp-1" title="${escapeAttr(schema.desc)}">${schema.desc}</p>
//         </div>
//         <div class="flex items-center gap-1 flex-shrink-0 ms-auto" onclick="event.stopPropagation()">
//           <button onclick="openDraftPreview('${b.id}','${key}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="معاينة" aria-label="معاينة"><i data-lucide="eye" class="w-4 h-4"></i></button>
//           <button onclick="toggleBlockPublish('${b.id}','${key}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="نشر/مسودة" aria-label="نشر"><i data-lucide="${isPub ? 'eye-off' : 'send'}" class="w-4 h-4"></i></button>
//           <button onclick="moveSubBlock('${key}', ${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveSubBlock('${key}', ${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === blocks.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center flex-shrink-0" onclick="event.stopPropagation(); openSubEditor('${key}','${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>`;
//     }).join('');
//     refreshIcons();
//   };
// }

// function moveSubBlock(pageKey, idx, dir) {
//   const blocks = pageBlocksMap[pageKey] || [];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= blocks.length) return;
//   [blocks[idx], blocks[newIdx]] = [blocks[newIdx], blocks[idx]];
//   logChange('المحتوى', pageKey, 'إعادة ترتيب أقسام', '', '');
//   scheduleSave();
//   Pages[pageKey + 'AfterMount']();
// }

// makeSubPageRenderer('about', 'محتوى صفحة عن الشركة');
// makeSubPageRenderer('services', 'محتوى صفحة الخدمات');
// makeSubPageRenderer('projects', 'محتوى صفحة المشاريع');
// makeSubPageRenderer('blog', 'محتوى صفحة المدونة');
// makeSubPageRenderer('faq', 'محتوى صفحة الأسئلة الشائعة');
// makeSubPageRenderer('contact', 'محتوى صفحة اتصل بنا');
// makeSubPageRenderer('requestService', 'محتوى صفحة طلب خدمة');

// /* ---- Collections: full CRUD ---- */
// Pages.collections = function() {
//   const types = [
//     { key:'services', label:'الخدمات', icon:'wrench' },
//     { key:'projects', label:'المشاريع', icon:'building-2' },
//     { key:'brands', label:'العلامات التجارية', icon:'award' },
//     { key:'testimonials', label:'آراء العملاء', icon:'message-square-quote' },
//   ];
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6">
//       <h1 class="text-xl md:text-2xl font-bold text-ink">المجموعات</h1>
//       <p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الخدمات، المشاريع، العلامات التجارية، وآراء العملاء.</p>
//     </div>
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
//       ${types.map(t => {
//         const count = (collections[t.key] || []).length;
//         return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 hover:border-primary cursor-pointer" onclick="openCollectionEditor('${t.key}')">
//           <div class="flex items-center gap-3">
//             <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${t.icon}" class="w-5 h-5"></i></div>
//             <div class="flex-1 min-w-0">
//               <div class="font-bold text-ink text-sm md:text-base">${t.label}</div>
//               <div class="text-xs text-ink-tertiary">${formatNumber(count)} عنصر</div>
//             </div>
//             <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0"></i>
//           </div>
//         </div>`;
//       }).join('')}
//     </div>
//   </div>`;
// };

// let _collectionType = null;

// function openCollectionEditor(type) {
//   if (document.getElementById('collectionDrawer')) return;
//   _collectionType = type;
//   const labels = { services:'الخدمات', projects:'المشاريع', brands:'العلامات التجارية', testimonials:'آراء العملاء' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="collectionDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeCollectionEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-2xl bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="database" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${labels[type]}</div><div class="text-[11px] text-ink-quaternary truncate">إضافة، تعديل، حذف، ترتيب</div></div>
//           </div>
//           <button onclick="closeCollectionEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6" id="collectionItemsList"></div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeCollectionEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveCollectionEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   renderCollectionItems();
// }

// function renderCollectionItems() {
//   const type = _collectionType;
//   const container = document.getElementById('collectionItemsList');
//   if (!container) return;
//   const items = collections[type] || [];
//   container.innerHTML = items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-3 md:p-4 mb-3 bg-white">
//       <div class="flex items-start gap-2 md:gap-3">
//         <span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-1">${i + 1}</span>
//         <div class="flex-1 min-w-0 space-y-2">
//           <input type="text" data-item-idx="${i}" data-item-field="title.ar" value="${escapeAttr(item.title?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 text-sm" placeholder="العنوان (عربي)">
//           <input type="text" data-item-idx="${i}" data-item-field="title.en" value="${escapeAttr(item.title?.en || '')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 text-sm text-left" placeholder="Title (English)">
//           ${type === 'testimonials' ? `<textarea data-item-idx="${i}" data-item-field="quote.ar" rows="2" class="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs" placeholder="نص الشهادة (عربي)">${escapeHtml(item.quote?.ar || '')}</textarea>
//           <textarea data-item-idx="${i}" data-item-field="quote.en" rows="2" dir="ltr" class="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs text-left" placeholder="Quote (English)">${escapeHtml(item.quote?.en || '')}</textarea>` : ''}
//           <div class="text-[10px] text-ink-quaternary font-mono">id: ${escapeHtml(item.id)}</div>
//         </div>
//         <div class="flex flex-col gap-1 flex-shrink-0">
//           <button onclick="moveCollectionItem(${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveCollectionItem(${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === items.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button onclick="deleteCollectionItem(${i})" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//     </div>
//   `).join('') + `
//     <button onclick="addCollectionItem()" class="w-full h-11 md:h-10 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-2">
//       <i data-lucide="plus" class="w-4 h-4"></i> إضافة عنصر
//     </button>`;
//   refreshIcons();
//   container.querySelectorAll('input,textarea').forEach(el => {
//     el.addEventListener('input', e => {
//       const idx = +e.target.dataset.itemIdx;
//       const field = e.target.dataset.itemField;
//       const [parent, child] = field.split('.');
//       const list = collections[type];
//       if (!list[idx][parent]) list[idx][parent] = { ar:'', en:'' };
//       list[idx][parent][child] = e.target.value;
//       scheduleSave();
//     });
//   });
// }

// function addCollectionItem() {
//   const type = _collectionType;
//   const prefix = { services:'svc', projects:'prj', brands:'brd', testimonials:'tst' }[type] || 'itm';
//   collections[type].push({ id: prefix + '-' + Date.now(), title: { ar:'', en:'' }, ...(type === 'testimonials' ? { quote:{ ar:'', en:'' } } : {}) });
//   scheduleSave();
//   renderCollectionItems();
// }

// async function deleteCollectionItem(idx) {
//   const type = _collectionType;
//   const item = collections[type][idx];
//   const ok = await confirmDialog({ title:'حذف العنصر', message:`حذف "${item.title?.ar || item.id}"؟`, confirmLabel:'حذف' });
//   if (!ok) return;
//   collections[type].splice(idx, 1);
//   scheduleSave();
//   renderCollectionItems();
// }

// function moveCollectionItem(idx, dir) {
//   const type = _collectionType;
//   const arr = collections[type];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   scheduleSave();
//   renderCollectionItems();
// }

// function saveCollectionEditor() {
//   if (saveAll()) { showToast('تم الحفظ', { actionLabel: 'عرض', onAction: () => navigate('/collections') }); closeCollectionEditor(); }
// }

// function closeCollectionEditor() {
//   const el = document.getElementById('collectionDrawer');
//   if (el) el.remove();
//   _collectionType = null;
// }

















// /* =========================================================
//    PAGES — SUBPAGES (mobile-first) + COLLECTIONS CRUD
//    + زر SEO في رأس كل صفحة
// ========================================================= */

// function makeSubPageRenderer(key, title){
//   const seoKey = key; // 'about' | 'services' | 'projects' | 'blog' | 'faq' | 'contact' | 'requestService'
//   Pages[key] = function(){
//     return `<div class="fade-in max-w-[1280px] mx-auto">
//       <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//         <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">${title}</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة ومحتواها.</p></div>
//         <div class="flex items-center gap-2 flex-wrap">
//           <button onclick="openSeoEditor('${seoKey}')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="search" class="w-4 h-4"></i> SEO</button>
//           <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//         </div>
//       </div>
//       <div id="blocks-${key}" class="space-y-3"></div>
//     </div>`;
//   };
//   Pages[key + 'AfterMount'] = function(){
//     const container = document.getElementById('blocks-' + key);
//     if (!container) return;
//     const blocks = pageBlocksMap[key] || [];
//     container.innerHTML = blocks.map((b, i) => {
//       const schema = genericSchemas[b.id] || { desc:'' };
//       return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary cursor-pointer" onclick="openSubEditor('${key}','${b.id}')">
//         <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon||'layers'}" class="w-5 h-5"></i></div>
//         <div class="flex-1 min-w-[140px]"><h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3><p class="text-xs md:text-sm text-ink-tertiary truncate">${schema.desc}</p></div>
//         <div class="hidden md:flex items-center gap-1 flex-shrink-0" onclick="event.stopPropagation()">
//           <button onclick="moveSubBlock('${key}', ${i}, -1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveSubBlock('${key}', ${i}, 1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===blocks.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center flex-shrink-0" onclick="event.stopPropagation(); openSubEditor('${key}','${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>`;
//     }).join('');
//     refreshIcons();
//   };
// }

// function moveSubBlock(pageKey, idx, dir){
//   const blocks = pageBlocksMap[pageKey] || [];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= blocks.length) return;
//   [blocks[idx], blocks[newIdx]] = [blocks[newIdx], blocks[idx]];
//   scheduleSave();
//   Pages[pageKey + 'AfterMount']();
// }

// makeSubPageRenderer('about', 'محتوى صفحة عن الشركة');
// makeSubPageRenderer('services', 'محتوى صفحة الخدمات');
// makeSubPageRenderer('projects', 'محتوى صفحة المشاريع');
// makeSubPageRenderer('blog', 'محتوى صفحة المدونة');
// makeSubPageRenderer('faq', 'محتوى صفحة الأسئلة الشائعة');
// makeSubPageRenderer('contact', 'محتوى صفحة اتصل بنا');
// makeSubPageRenderer('requestService', 'محتوى صفحة طلب خدمة');

// /* ---- Templates placeholders ---- */
// Pages.serviceTemplate = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink mb-2">قالب صفحة الخدمة (12 خدمة)</h1><p class="text-xs md:text-sm text-ink-tertiary">هذا القالب يُطبَّق على جميع صفحات الخدمات.</p></div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل الخدمات من قسم المجموعات ← الخدمات.</div></div>
//   </div>`;
// };

// Pages.blogTemplate = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink mb-2">قالب المقال (8 مقالات)</h1><p class="text-xs md:text-sm text-ink-tertiary">هذا القالب يُطبَّق على جميع المقالات.</p></div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل المقالات من قسم المجموعات ← المقالات.</div></div>
//   </div>`;
// };

// /* ---- Collections: full CRUD ---- */
// Pages.collections = function(){
//   const types = [
//     { key:'services', label:'الخدمات', icon:'wrench' },
//     { key:'projects', label:'المشاريع', icon:'building-2' },
//     { key:'brands', label:'العلامات التجارية', icon:'award' },
//     { key:'testimonials', label:'آراء العملاء', icon:'message-square-quote' },
//   ];
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink">المجموعات</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الخدمات، المشاريع، العلامات التجارية، وآراء العملاء.</p></div>
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
//       ${types.map(t => {
//         const count = (collections[t.key] || []).length;
//         return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 hover:border-primary cursor-pointer" onclick="openCollectionEditor('${t.key}')">
//           <div class="flex items-center gap-3">
//             <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${t.icon}" class="w-5 h-5"></i></div>
//             <div class="flex-1 min-w-0"><div class="font-bold text-ink text-sm md:text-base">${t.label}</div><div class="text-xs text-ink-tertiary">${count} عنصر</div></div>
//             <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0"></i>
//           </div>
//         </div>`;
//       }).join('')}
//     </div>
//   </div>`;
// };

// let _collectionType = null;

// function openCollectionEditor(type){
//   if (document.getElementById('collectionDrawer')) return;
//   _collectionType = type;
//   const labels = { services:'الخدمات', projects:'المشاريع', brands:'العلامات التجارية', testimonials:'آراء العملاء' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="collectionDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeCollectionEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-2xl bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="database" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${labels[type]}</div><div class="text-[11px] text-ink-quaternary truncate">إضافة، تعديل، حذف، ترتيب</div></div>
//           </div>
//           <button onclick="closeCollectionEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6" id="collectionItemsList"></div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeCollectionEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveCollectionEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   renderCollectionItems();
// }

// function renderCollectionItems(){
//   const type = _collectionType;
//   const container = document.getElementById('collectionItemsList');
//   if (!container) return;
//   const items = collections[type] || [];
//   container.innerHTML = items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-3 md:p-4 mb-3 bg-white">
//       <div class="flex items-start gap-2 md:gap-3">
//         <span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-1">${i+1}</span>
//         <div class="flex-1 min-w-0 space-y-2">
//           <input type="text" data-item-idx="${i}" data-item-field="title.ar" value="${escapeAttr(item.title?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 text-sm" placeholder="العنوان (عربي)">
//           <input type="text" data-item-idx="${i}" data-item-field="title.en" value="${escapeAttr(item.title?.en || '')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 text-sm text-left" placeholder="Title (English)">
//           <div class="text-[10px] text-ink-quaternary font-mono">id: ${escapeHtml(item.id)}</div>
//         </div>
//         <div class="flex flex-col gap-1 flex-shrink-0">
//           <button onclick="moveCollectionItem(${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveCollectionItem(${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===items.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button onclick="deleteCollectionItem(${i})" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//     </div>
//   `).join('') + `
//     <button onclick="addCollectionItem()" class="w-full h-11 md:h-10 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-2">
//       <i data-lucide="plus" class="w-4 h-4"></i> إضافة عنصر
//     </button>`;
//   refreshIcons();
//   container.querySelectorAll('input').forEach(el => {
//     el.addEventListener('input', e => {
//       const idx = +e.target.dataset.itemIdx;
//       const field = e.target.dataset.itemField;
//       const [parent, child] = field.split('.');
//       const list = collections[type];
//       if (!list[idx].title) list[idx].title = { ar:'', en:'' };
//       list[idx][parent][child] = e.target.value;
//       scheduleSave();
//     });
//   });
// }

// function addCollectionItem(){
//   const type = _collectionType;
//   const prefix = { services:'svc', projects:'prj', brands:'brd', testimonials:'tst' }[type] || 'itm';
//   collections[type].push({ id: prefix + '-' + Date.now(), title: { ar:'', en:'' } });
//   scheduleSave();
//   renderCollectionItems();
// }

// async function deleteCollectionItem(idx){
//   const type = _collectionType;
//   const item = collections[type][idx];
//   const ok = await confirmDialog({ title: 'حذف العنصر', message: `حذف "${item.title?.ar || item.id}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   collections[type].splice(idx, 1);
//   scheduleSave();
//   renderCollectionItems();
// }

// function moveCollectionItem(idx, dir){
//   const type = _collectionType;
//   const arr = collections[type];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   scheduleSave();
//   renderCollectionItems();
// }

// function saveCollectionEditor(){
//   if (saveAll()) { showToast('تم الحفظ'); closeCollectionEditor(); }
// }

// function closeCollectionEditor(){
//   const el = document.getElementById('collectionDrawer');
//   if (el) el.remove();
//   _collectionType = null;
// }
















// /* =========================================================
//    PAGES — SUBPAGES (mobile-first) + COLLECTIONS CRUD
// ========================================================= */

// function makeSubPageRenderer(key, title){
//   Pages[key] = function(){
//     return `<div class="fade-in max-w-[1280px] mx-auto">
//       <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//         <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">${title}</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة ومحتواها.</p></div>
//         <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//       <div id="blocks-${key}" class="space-y-3"></div>
//     </div>`;
//   };
//   Pages[key + 'AfterMount'] = function(){
//     const container = document.getElementById('blocks-' + key);
//     if (!container) return;
//     const blocks = pageBlocksMap[key] || [];
//     container.innerHTML = blocks.map((b, i) => {
//       const schema = genericSchemas[b.id] || { desc:'' };
//       return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary cursor-pointer" onclick="openSubEditor('${key}','${b.id}')">
//         <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon||'layers'}" class="w-5 h-5"></i></div>
//         <div class="flex-1 min-w-[140px]"><h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3><p class="text-xs md:text-sm text-ink-tertiary truncate">${schema.desc}</p></div>
//         <div class="hidden md:flex items-center gap-1 flex-shrink-0" onclick="event.stopPropagation()">
//           <button onclick="moveSubBlock('${key}', ${i}, -1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveSubBlock('${key}', ${i}, 1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===blocks.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center flex-shrink-0" onclick="event.stopPropagation(); openSubEditor('${key}','${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>`;
//     }).join('');
//     refreshIcons();
//   };
// }

// function moveSubBlock(pageKey, idx, dir){
//   const blocks = pageBlocksMap[pageKey] || [];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= blocks.length) return;
//   [blocks[idx], blocks[newIdx]] = [blocks[newIdx], blocks[idx]];
//   scheduleSave();
//   Pages[pageKey + 'AfterMount']();
// }

// makeSubPageRenderer('about', 'محتوى صفحة عن الشركة');
// makeSubPageRenderer('services', 'محتوى صفحة الخدمات');
// makeSubPageRenderer('projects', 'محتوى صفحة المشاريع');
// makeSubPageRenderer('blog', 'محتوى صفحة المدونة');
// makeSubPageRenderer('faq', 'محتوى صفحة الأسئلة الشائعة');
// makeSubPageRenderer('contact', 'محتوى صفحة اتصل بنا');
// makeSubPageRenderer('requestService', 'محتوى صفحة طلب خدمة');

// /* ---- Templates placeholders ---- */
// Pages.serviceTemplate = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink mb-2">قالب صفحة الخدمة (12 خدمة)</h1><p class="text-xs md:text-sm text-ink-tertiary">هذا القالب يُطبَّق على جميع صفحات الخدمات.</p></div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل الخدمات من قسم المجموعات ← الخدمات.</div></div>
//   </div>`;
// };

// Pages.blogTemplate = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink mb-2">قالب المقال (8 مقالات)</h1><p class="text-xs md:text-sm text-ink-tertiary">هذا القالب يُطبَّق على جميع المقالات.</p></div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل المقالات من قسم المجموعات ← المقالات.</div></div>
//   </div>`;
// };

// /* ---- Collections: full CRUD ---- */
// Pages.collections = function(){
//   const types = [
//     { key:'services', label:'الخدمات', icon:'wrench' },
//     { key:'projects', label:'المشاريع', icon:'building-2' },
//     { key:'brands', label:'العلامات التجارية', icon:'award' },
//     { key:'testimonials', label:'آراء العملاء', icon:'message-square-quote' },
//   ];
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="mb-4 md:mb-6"><h1 class="text-xl md:text-2xl font-extrabold text-ink">المجموعات</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الخدمات، المشاريع، العلامات التجارية، وآراء العملاء.</p></div>
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
//       ${types.map(t => {
//         const count = (collections[t.key] || []).length;
//         return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 hover:border-primary cursor-pointer" onclick="openCollectionEditor('${t.key}')">
//           <div class="flex items-center gap-3">
//             <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${t.icon}" class="w-5 h-5"></i></div>
//             <div class="flex-1 min-w-0"><div class="font-bold text-ink text-sm md:text-base">${t.label}</div><div class="text-xs text-ink-tertiary">${count} عنصر</div></div>
//             <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0"></i>
//           </div>
//         </div>`;
//       }).join('')}
//     </div>
//   </div>`;
// };

// let _collectionType = null;

// function openCollectionEditor(type){
//   if (document.getElementById('collectionDrawer')) return;
//   _collectionType = type;
//   const labels = { services:'الخدمات', projects:'المشاريع', brands:'العلامات التجارية', testimonials:'آراء العملاء' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="collectionDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeCollectionEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-2xl bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="database" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${labels[type]}</div><div class="text-[11px] text-ink-quaternary truncate">إضافة، تعديل، حذف، ترتيب</div></div>
//           </div>
//           <button onclick="closeCollectionEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6" id="collectionItemsList"></div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeCollectionEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveCollectionEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   renderCollectionItems();
// }

// function renderCollectionItems(){
//   const type = _collectionType;
//   const container = document.getElementById('collectionItemsList');
//   if (!container) return;
//   const items = collections[type] || [];
//   container.innerHTML = items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-3 md:p-4 mb-3 bg-white">
//       <div class="flex items-start gap-2 md:gap-3">
//         <span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-1">${i+1}</span>
//         <div class="flex-1 min-w-0 space-y-2">
//           <input type="text" data-item-idx="${i}" data-item-field="title.ar" value="${escapeAttr(item.title?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 text-sm" placeholder="العنوان (عربي)">
//           <input type="text" data-item-idx="${i}" data-item-field="title.en" value="${escapeAttr(item.title?.en || '')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 text-sm text-left" placeholder="Title (English)">
//           <div class="text-[10px] text-ink-quaternary font-mono">id: ${escapeHtml(item.id)}</div>
//         </div>
//         <div class="flex flex-col gap-1 flex-shrink-0">
//           <button onclick="moveCollectionItem(${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveCollectionItem(${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===items.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button onclick="deleteCollectionItem(${i})" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//     </div>
//   `).join('') + `
//     <button onclick="addCollectionItem()" class="w-full h-11 md:h-10 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-2">
//       <i data-lucide="plus" class="w-4 h-4"></i> إضافة عنصر
//     </button>`;
//   refreshIcons();
//   container.querySelectorAll('input').forEach(el => {
//     el.addEventListener('input', e => {
//       const idx = +e.target.dataset.itemIdx;
//       const field = e.target.dataset.itemField;
//       const [parent, child] = field.split('.');
//       const list = collections[type];
//       if (!list[idx].title) list[idx].title = { ar:'', en:'' };
//       list[idx][parent][child] = e.target.value;
//       scheduleSave();
//     });
//   });
// }

// function addCollectionItem(){
//   const type = _collectionType;
//   const prefix = { services:'svc', projects:'prj', brands:'brd', testimonials:'tst' }[type] || 'itm';
//   collections[type].push({ id: prefix + '-' + Date.now(), title: { ar:'', en:'' } });
//   scheduleSave();
//   renderCollectionItems();
// }

// async function deleteCollectionItem(idx){
//   const type = _collectionType;
//   const item = collections[type][idx];
//   const ok = await confirmDialog({ title: 'حذف العنصر', message: `حذف "${item.title?.ar || item.id}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   collections[type].splice(idx, 1);
//   scheduleSave();
//   renderCollectionItems();
// }

// function moveCollectionItem(idx, dir){
//   const type = _collectionType;
//   const arr = collections[type];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   scheduleSave();
//   renderCollectionItems();
// }

// function saveCollectionEditor(){
//   if (saveAll()) { showToast('تم الحفظ'); closeCollectionEditor(); }
// }

// function closeCollectionEditor(){
//   const el = document.getElementById('collectionDrawer');
//   if (el) el.remove();
//   _collectionType = null;
// }












// function makeSubPageRenderer(key, title){
//   Pages[key] = function(){
//     return `<div class="fade-in max-w-[1200px] mx-auto">
//       <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//         <div><h1 class="text-2xl font-extrabold text-ink">${title}</h1><p class="text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة ومحتواها.</p></div>
//         <button onclick="saveNow('تم حفظ جميع التغييرات')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//       <div id="blocks-${key}" class="space-y-3"></div>
//     </div>`;
//   };
//   Pages[key + 'AfterMount'] = function(){
//     const container = document.getElementById('blocks-' + key);
//     if (!container) return;
//     const blocks = pageBlocksMap[key] || [];
//     container.innerHTML = blocks.map((b, i) => {
//       const schema = genericSchemas[b.id] || { desc:'' };
//       return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 flex items-center gap-4 hover:border-primary cursor-pointer" onclick="openSubEditor('${key}','${b.id}')">
//         <div class="w-11 h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon||'layers'}" class="w-5 h-5"></i></div>
//         <div class="flex-1 min-w-0"><h3 class="font-bold text-ink">${b.labelAr}</h3><p class="text-sm text-ink-tertiary truncate">${schema.desc}</p></div>
//         <div class="flex items-center gap-1 flex-shrink-0" onclick="event.stopPropagation()">
//           <button onclick="moveSubBlock('${key}', ${i}, -1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''}><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveSubBlock('${key}', ${i}, 1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===blocks.length-1?'disabled':''}><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <button class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" onclick="event.stopPropagation(); openSubEditor('${key}','${b.id}')"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>`;
//     }).join('');
//     refreshIcons();
//   };
// }

// function moveSubBlock(pageKey, idx, dir){
//   const blocks = pageBlocksMap[pageKey] || [];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= blocks.length) return;
//   [blocks[idx], blocks[newIdx]] = [blocks[newIdx], blocks[idx]];
//   scheduleSave();
//   Pages[pageKey + 'AfterMount']();
// }

// makeSubPageRenderer('about', 'محتوى صفحة عن الشركة');
// makeSubPageRenderer('services', 'محتوى صفحة الخدمات');
// makeSubPageRenderer('projects', 'محتوى صفحة المشاريع');
// makeSubPageRenderer('blog', 'محتوى صفحة المدونة');
// makeSubPageRenderer('faq', 'محتوى صفحة الأسئلة الشائعة');
// makeSubPageRenderer('contact', 'محتوى صفحة اتصل بنا');
// makeSubPageRenderer('requestService', 'محتوى صفحة طلب خدمة');

// /* ---- Templates placeholders ---- */
// Pages.serviceTemplate = function(){
//   return `<div class="fade-in"><h1 class="text-2xl font-extrabold mb-2">قالب صفحة الخدمة (12 خدمة)</h1><p class="text-sm text-ink-tertiary mb-6">هذا القالب يُطبَّق على جميع صفحات الخدمات.</p><div class="bg-white rounded-xl border border-gray-200 shadow-card p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل الخدمات من قسم المجموعات ← الخدمات.</div></div></div>`;
// };
// Pages.blogTemplate = function(){
//   return `<div class="fade-in"><h1 class="text-2xl font-extrabold mb-2">قالب المقال (8 مقالات)</h1><p class="text-sm text-ink-tertiary mb-6">هذا القالب يُطبَّق على جميع المقالات.</p><div class="bg-white rounded-xl border border-gray-200 shadow-card p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل المقالات من قسم المجموعات ← المقالات.</div></div></div>`;
// };

// /* ---- Collections: full CRUD ---- */
// Pages.collections = function(){
//   const types = [
//     { key:'services', label:'الخدمات', icon:'wrench' },
//     { key:'projects', label:'المشاريع', icon:'building-2' },
//     { key:'brands', label:'العلامات التجارية', icon:'award' },
//     { key:'testimonials', label:'آراء العملاء', icon:'message-square-quote' },
//   ];
//   return `<div class="fade-in">
//     <div class="mb-6"><h1 class="text-2xl font-extrabold text-ink">المجموعات</h1><p class="text-sm text-ink-tertiary mt-1">إدارة الخدمات، المشاريع، العلامات التجارية، وآراء العملاء.</p></div>
//     <div class="grid md:grid-cols-2 gap-4">
//       ${types.map(t => {
//         const count = (collections[t.key] || []).length;
//         return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 hover:border-primary cursor-pointer" onclick="openCollectionEditor('${t.key}')">
//           <div class="flex items-center gap-3">
//             <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="${t.icon}" class="w-5 h-5"></i></div>
//             <div class="flex-1"><div class="font-bold text-ink">${t.label}</div><div class="text-xs text-ink-tertiary">${count} عنصر</div></div>
//             <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary"></i>
//           </div>
//         </div>`;
//       }).join('')}
//     </div>
//   </div>`;
// };

// let _collectionType = null;

// function openCollectionEditor(type){
//   if (document.getElementById('collectionDrawer')) return;
//   _collectionType = type;
//   const labels = { services:'الخدمات', projects:'المشاريع', brands:'العلامات التجارية', testimonials:'آراء العملاء' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="collectionDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeCollectionEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-2xl bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="database" class="w-4 h-4"></i></div>
//             <div><div class="font-bold text-ink">${labels[type]}</div><div class="text-[11px] text-ink-quaternary">إضافة، تعديل، حذف، ترتيب</div></div>
//           </div>
//           <button onclick="closeCollectionEditor()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-6" id="collectionItemsList"></div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <button onclick="closeCollectionEditor()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveCollectionEditor()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   renderCollectionItems();
// }

// function renderCollectionItems(){
//   const type = _collectionType;
//   const container = document.getElementById('collectionItemsList');
//   if (!container) return;
//   const items = collections[type] || [];
//   container.innerHTML = items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-4 mb-3 bg-white">
//       <div class="flex items-start gap-3">
//         <span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-1">${i+1}</span>
//         <div class="flex-1 space-y-2">
//           <input type="text" data-item-idx="${i}" data-item-field="title.ar" value="${escapeAttr(item.title?.ar || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 text-sm" placeholder="العنوان (عربي)">
//           <input type="text" data-item-idx="${i}" data-item-field="title.en" value="${escapeAttr(item.title?.en || '')}" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 text-sm text-left" placeholder="Title (English)">
//           <div class="text-[10px] text-ink-quaternary font-mono">id: ${escapeHtml(item.id)}</div>
//         </div>
//         <div class="flex flex-col gap-1">
//           <button onclick="moveCollectionItem(${i}, -1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''}><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button onclick="moveCollectionItem(${i}, 1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===items.length-1?'disabled':''}><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button onclick="deleteCollectionItem(${i})" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//     </div>
//   `).join('') + `
//     <button onclick="addCollectionItem()" class="w-full h-10 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-2">
//       <i data-lucide="plus" class="w-4 h-4"></i> إضافة عنصر
//     </button>`;
//   refreshIcons();
//   container.querySelectorAll('input').forEach(el => {
//     el.addEventListener('input', e => {
//       const idx = +e.target.dataset.itemIdx;
//       const field = e.target.dataset.itemField;
//       const [parent, child] = field.split('.');
//       const list = collections[type];
//       if (!list[idx].title) list[idx].title = { ar:'', en:'' };
//       list[idx][parent][child] = e.target.value;
//       scheduleSave();
//     });
//   });
// }

// function addCollectionItem(){
//   const type = _collectionType;
//   const prefix = { services:'svc', projects:'prj', brands:'brd', testimonials:'tst' }[type] || 'itm';
//   collections[type].push({ id: prefix + '-' + Date.now(), title: { ar:'', en:'' } });
//   scheduleSave();
//   renderCollectionItems();
// }

// async function deleteCollectionItem(idx){
//   const type = _collectionType;
//   const item = collections[type][idx];
//   const ok = await confirmDialog({ title: 'حذف العنصر', message: `حذف "${item.title?.ar || item.id}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   collections[type].splice(idx, 1);
//   scheduleSave();
//   renderCollectionItems();
// }

// function moveCollectionItem(idx, dir){
//   const type = _collectionType;
//   const arr = collections[type];
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   scheduleSave();
//   renderCollectionItems();
// }

// function saveCollectionEditor(){
//   if (saveAll()) { showToast('تم الحفظ'); closeCollectionEditor(); }
// }

// function closeCollectionEditor(){
//   const el = document.getElementById('collectionDrawer');
//   if (el) el.remove();
//   _collectionType = null;
// }


















// /* =========================================================
//    PAGE — SUBPAGES (about / services / projects / blog / faq / contact / requestService)
// ========================================================= */

// function makeSubPageRenderer(key, title){
//   Pages[key] = function(){
//     const blocks = pageBlocksMap[key] || [];
//     return `<div class="fade-in max-w-[1200px] mx-auto">
//       <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//         <div><h1 class="text-2xl font-extrabold text-ink">${title}</h1><p class="text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة ومحتواها.</p></div>
//         <button onclick="showToast('تم حفظ جميع التغييرات')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//       <div id="blocks-${key}" class="space-y-3"></div>
//     </div>`;
//   };
//   Pages[key + 'AfterMount'] = function(){
//     const container = document.getElementById('blocks-' + key);
//     if (!container) return;
//     const blocks = pageBlocksMap[key] || [];
//     container.innerHTML = blocks.map(b => {
//       const schema = genericSchemas[b.id] || { desc:'' };
//       return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 flex items-center gap-4 hover:border-primary cursor-pointer" onclick="openSubEditor('${key}','${b.id}')">
//         <div class="w-11 h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon||'layers'}" class="w-5 h-5"></i></div>
//         <div class="flex-1 min-w-0"><h3 class="font-bold text-ink">${b.labelAr}</h3><p class="text-sm text-ink-tertiary truncate">${schema.desc}</p></div>
//         <button class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>`;
//     }).join('');
//     refreshIcons();
//   };
// }

// makeSubPageRenderer('about', 'محتوى صفحة عن الشركة');
// makeSubPageRenderer('services', 'محتوى صفحة الخدمات');
// makeSubPageRenderer('projects', 'محتوى صفحة المشاريع');
// makeSubPageRenderer('blog', 'محتوى صفحة المدونة');
// makeSubPageRenderer('faq', 'محتوى صفحة الأسئلة الشائعة');
// makeSubPageRenderer('contact', 'محتوى صفحة اتصل بنا');
// makeSubPageRenderer('requestService', 'محتوى صفحة طلب خدمة');

// /* ---- Templates + Collections placeholders ---- */
// Pages.serviceTemplate = function(){
//   return `<div class="fade-in"><h1 class="text-2xl font-extrabold mb-2">قالب صفحة الخدمة (12 خدمة)</h1><p class="text-sm text-ink-tertiary mb-6">هذا القالب يُطبَّق على جميع صفحات الخدمات.</p><div class="bg-white rounded-xl border border-gray-200 shadow-card p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل الخدمات من قسم المجموعات ← الخدمات (12).</div></div></div>`;
// };

// Pages.blogTemplate = function(){
//   return `<div class="fade-in"><h1 class="text-2xl font-extrabold mb-2">قالب المقال (8 مقالات)</h1><p class="text-sm text-ink-tertiary mb-6">هذا القالب يُطبَّق على جميع المقالات.</p><div class="bg-white rounded-xl border border-gray-200 shadow-card p-6"><div class="text-sm text-ink-secondary">إدارة تفاصيل المقالات من قسم المجموعات ← المقالات (8).</div></div></div>`;
// };

// Pages.collections = function(){
//   return `<div class="fade-in"><h1 class="text-2xl font-extrabold mb-2">المجموعات</h1><p class="text-sm text-ink-tertiary mb-6">إدارة الخدمات، القطاعات، الأسئلة، الآراء، والعلامات التجارية.</p><div class="grid md:grid-cols-2 gap-4">${Object.entries(collections).map(([k,v]) => `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-5"><h3 class="font-bold text-ink mb-2">${k}</h3><div class="text-sm text-ink-tertiary">${v.length} عنصر</div></div>`).join('')}</div></div>`;
// };