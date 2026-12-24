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
          <button onclick="openDraftPreview('${b.id}','${key}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="معاينة" aria-label="معاينة"><i data-lucide="eye" class="w-4 h-4"></i></button>
          <button onclick="toggleBlockPublish('${b.id}','${key}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="نشر/مسودة" aria-label="نشر"><i data-lucide="${isPub ? 'eye-off' : 'send'}" class="w-4 h-4"></i></button>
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

/* ---- Collections: محرر كامل لكل نوع ---- */
Pages.collections = function() {
  const types = [
    { key:'services', label:'الخدمات', icon:'wrench', desc:'12 خدمة — عنوان، وصف، صورة، أيقونة، SEO' },
    { key:'projects', label:'المشاريع / القطاعات', icon:'building-2', desc:'6 عناصر — قطاع طبي وسكني' },
    { key:'brands', label:'العلامات التجارية', icon:'award', desc:'6 علامات — لوجو ورابط' },
    { key:'testimonials', label:'آراء العملاء', icon:'message-square-quote', desc:'5 شهادات — اسم، وظيفة، نص' },
  ];
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-6">
      <h1 class="text-xl md:text-2xl font-bold text-ink">المجموعات</h1>
      <p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الخدمات والمشاريع والعلامات وآراء العملاء بكل الحقول.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
      ${types.map(t => {
        const count = (collections[t.key] || []).length;
        return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 hover:border-primary cursor-pointer" onclick="navigate('/collections?type=${t.key}')">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${t.icon}" class="w-5 h-5"></i></div>
            <div class="flex-1 min-w-0">
              <div class="font-bold text-ink text-sm md:text-base">${t.label}</div>
              <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(t.desc)}</div>
              <div class="text-xs text-ink-quaternary mt-1">${formatNumber(count)} عنصر</div>
            </div>
            <i data-lucide="chevron-left" class="w-4 h-4 text-ink-quaternary flex-shrink-0 mt-1"></i>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
};

/* URL-driven: /collections?type=services → open list directly */
Pages.collectionsAfterMount = function() {
  const hash = location.hash.slice(1);
  const query = hash.split('?')[1] || '';
  const params = new URLSearchParams(query);
  const type = params.get('type');
  if (type && collections[type]) {
    openCollectionItemsList(type);
  }
};

function openCollectionItemsList(type) {
  const labels = { services:'الخدمات', projects:'المشاريع', brands:'العلامات التجارية', testimonials:'آراء العملاء' };
  const schemas = collectionSchemas;
  const label = labels[type] || type;
  document.getElementById('page').innerHTML = `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <button onclick="navigate('/collections')" class="text-xs text-ink-tertiary hover:text-primary flex items-center gap-1 mb-2"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i> رجوع للمجموعات</button>
        <h1 class="text-xl md:text-2xl font-bold text-ink">${label}</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">إضافة، تعديل، حذف، ترتيب — كل الحقول قابلة للتحرير.</p>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button onclick="addCollectionItem('${type}')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> عنصر جديد</button>
      </div>
    </div>
    <div id="collectionItemsList" class="space-y-3"></div>
  </div>`;
  renderCollectionItemsList(type);
  refreshIcons();
}

function renderCollectionItemsList(type) {
  const container = document.getElementById('collectionItemsList');
  if (!container) return;
  const items = collections[type] || [];
  const schemas = collectionSchemas;
  if (items.length === 0) {
    container.innerHTML = renderEmptyState({ icon:'database', title:'لا توجد عناصر', description:`لم تتم إضافة أي عناصر في ${type} بعد.`, actionLabel:'إضافة عنصر', onAction:`addCollectionItem('${type}')` });
    refreshIcons(); return;
  }
  container.innerHTML = items.map((item, i) => {
    const titleAr = item.title?.ar || item.name?.ar || item.id;
    const titleEn = item.title?.en || item.name?.en || '';
    const sub = item.description?.ar || item.quote?.ar || item.slug || '';
    const thumb = item.image || item.logo || '';
    const published = item.published !== false;
    return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-3 hover:border-primary cursor-pointer" onclick="openCollectionItemEditor('${type}','${item.id}')">
      <span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">${i + 1}</span>
      ${thumb ? `<div class="img-thumb">${imgTag(thumb, titleAr, '', titleAr)}</div>` : ''}
      <div class="flex-1 min-w-[140px]">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="font-bold text-ink text-sm md:text-base line-clamp-1" title="${escapeAttr(titleAr)}">${escapeHtml(titleAr)}</h3>
          ${'published' in item ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${published ? 'bg-success-50 text-success' : 'bg-warning-50 text-warning'}">${published ? 'منشور' : 'مسودة'}</span>` : ''}
        </div>
        ${sub ? `<p class="text-xs text-ink-tertiary line-clamp-1 mt-0.5" title="${escapeAttr(sub)}">${escapeHtml(sub)}</p>` : ''}
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 ms-auto" onclick="event.stopPropagation()">
        <button onclick="moveCollectionItem('${type}', ${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
        <button onclick="moveCollectionItem('${type}', ${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === items.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
        <button onclick="deleteCollectionItem('${type}','${item.id}')" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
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
    subtitle: type,
    onSave: () => {
      // published field
      if ('order' in item || schema.fields.some(f => f.key === 'order')) { /* fine */ }
      logChange('مجموعة', title, `تعديل ${type}`, '', '');
      saveAll();
      closeEditorDrawer(true);
      showToast(`تم حفظ «${title}»`, { actionLabel: 'عرض', onAction: () => renderCollectionItemsList(type) });
      renderCollectionItemsList(type);
    },
  });
}

function addCollectionItem(type) {
  const prefix = { services:'svc', projects:'prj', brands:'brd', testimonials:'tst' }[type] || 'itm';
  const id = prefix + '-' + Date.now();
  let newItem;
  if (type === 'services') {
    newItem = { id, title:{ar:'خدمة جديدة',en:'New Service'}, slug:'service-'+Date.now(), order:collections.services.length+1, published:false,
      description:{ar:'',en:''}, image:'', icon:'wrench',
      seo:{title:{ar:'',en:''},description:{ar:'',en:''},keywords:{ar:'',en:''},noindex:false} };
  } else if (type === 'projects') {
    newItem = { id, title:{ar:'مشروع جديد',en:'New Project'}, subtitle:{ar:'',en:''}, sector:'medical', order:collections.projects.length+1, published:false,
      image:'', description:{ar:'',en:''},
      seo:{title:{ar:'',en:''},description:{ar:'',en:''},keywords:{ar:'',en:''},noindex:false} };
  } else if (type === 'brands') {
    newItem = { id, title:{ar:'علامة جديدة',en:'New Brand'}, logo:'', website:'', order:collections.brands.length+1, published:false };
  } else if (type === 'testimonials') {
    newItem = { id, order:collections.testimonials.length+1, published:false,
      name:{ar:'',en:''}, role:{ar:'',en:''}, serviceTag:{ar:'',en:''}, quote:{ar:'',en:''} };
  }
  collections[type].push(newItem);
  saveAll();
  logChange('مجموعة', newItem.title?.ar || newItem.name?.ar || id, `إضافة ${type}`, '', '');
  renderCollectionItemsList(type);
  showToast('تمت إضافة العنصر');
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
  const ok = await confirmDialog({ title:'حذف العنصر', message:`حذف "${title}"؟`, confirmLabel:'حذف' });
  if (!ok) return;
  arr.splice(idx, 1);
  saveAll();
  logChange('مجموعة', title, `حذف ${type}`, '', '');
  renderCollectionItemsList(type);
  showToast(`تم حذف «${title}»`);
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