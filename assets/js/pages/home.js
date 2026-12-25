window.Pages.home = function() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">محتوى الصفحة الرئيسية</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة الرئيسية ونصوصها بالعربية والإنجليزية.</p>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button onclick="openSeoEditor('home')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="search" class="w-4 h-4"></i> SEO</button>
        <button onclick="showToast('معاينة الموقع')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="external-link" class="w-4 h-4"></i> معاينة</button>
        <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
      ${statCard('الأقسام', homeBlocks.length, 'layers', 'primary')}
      ${statCard('الخدمات', collections.services.length, 'wrench', 'success')}
      ${statCard('المشاريع', collections.projects.length, 'building-2', 'primary')}
      ${statCard('العلامات التجارية', collections.brands.length, 'award', 'warning')}
    </div>

    <div class="flex items-center justify-between mb-3">
      <h2 class="text-sm font-bold text-ink-secondary">أقسام الصفحة (بالترتيب)</h2>
      <span class="text-xs text-ink-quaternary">اضغط للتحرير</span>
    </div>
    <div id="homeBlocksList" class="space-y-3"></div>
  </div>`;
};

function renderHomeBlocks() {
  const container = document.getElementById('homeBlocksList');
  if (!container) return;
  container.innerHTML = homeBlocks.map((b, i) => {
    const schema = homeSchemas[b.id] || { desc: '' };
    const isPub = b.status === 'published';
    const statusBadge = isPub
      ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-50 text-success text-[11px] font-medium flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>منشور</span>`
      : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-50 text-warning text-[11px] font-medium flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-warning"></span>مسودة</span>`;
    return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary hover:shadow-md cursor-pointer" onclick="openHomeEditor('${b.id}')">
      <button class="hidden md:inline-flex text-gray-300 cursor-grab" onclick="event.stopPropagation()" aria-label="سحب"><i data-lucide="grip-vertical" class="w-5 h-5"></i></button>
      <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon}" class="w-5 h-5"></i></div>
      <div class="flex-1 min-w-[140px]">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3>
          <span class="text-[11px] text-ink-quaternary font-mono">${b.anchor}</span>
        </div>
        <p class="text-xs md:text-sm text-ink-tertiary line-clamp-1" title="${escapeAttr(schema.desc)}">${schema.desc}</p>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0 ms-auto">
        ${statusBadge}
        <button onclick="event.stopPropagation(); openDraftPreview('${b.id}','home')" class="touch-target w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="معاينة القسم" aria-label="معاينة"><i data-lucide="eye" class="w-4 h-4"></i></button>
        <button onclick="event.stopPropagation(); toggleBlockPublish('${b.id}','home')" class="touch-target w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="${isPub ? 'تحويل لمسودة' : 'نشر'}" aria-label="نشر"><i data-lucide="${isPub ? 'eye-off' : 'send'}" class="w-4 h-4"></i></button>
        <label class="touch-target justify-center relative inline-flex items-center cursor-pointer" onclick="event.stopPropagation()">
          <input type="checkbox" class="sr-only peer" ${b.visible ? 'checked' : ''} onchange="toggleHomeBlockVisible('${b.id}', this.checked)" aria-label="إظهار القسم">
          <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
          <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
        </label>
        <div class="hidden md:flex flex-col gap-0.5" onclick="event.stopPropagation()">
          <button onclick="moveHomeBlock(${i}, -1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3 h-3"></i></button>
          <button onclick="moveHomeBlock(${i}, 1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === homeBlocks.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3 h-3"></i></button>
        </div>
        <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" onclick="event.stopPropagation(); openHomeEditor('${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
      </div>
    </div>`;
  }).join('');
  refreshIcons();
}

function toggleHomeBlockVisible(id, val) {
  const b = homeBlocks.find(x => x.id === id);
  if (b) { b.visible = val; logChange('الرئيسية', b.labelAr || id, 'إظهار/إخفاء', '', val ? 'ظاهر' : 'مخفي'); scheduleSave(); }
}

function toggleBlockPublish(id, source) {
  const arr = source === 'home' ? homeBlocks : (pageBlocksMap[source] || []);
  const b = arr.find(x => x.id === id);
  if (!b) return;
  const old = b.status || 'draft';
  b.status = old === 'published' ? 'draft' : 'published';
  if (b.status === 'published') b.publishedAt = new Date().toISOString();
  logChange('النشر', b.labelAr || id, b.status === 'published' ? 'نشر' : 'تحويل لمسودة', old, b.status);
  saveAll();
  showToast(b.status === 'published' ? `تم نشر «${b.labelAr}»` : `تم تحويل «${b.labelAr}» لمسودة`, { actionLabel: 'عرض', onAction: () => navigate('/home') });
  if (source === 'home') renderHomeBlocks(); else if (Pages[source + 'AfterMount']) Pages[source + 'AfterMount']();
}

function openDraftPreview(blockId, source) {
  const arr = source === 'home' ? homeBlocks : (pageBlocksMap[source] || []);
  const b = arr.find(x => x.id === blockId);
  if (!b) return;
  if (document.getElementById('draftPreviewModal')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[80] flex items-center justify-center p-4" id="draftPreviewModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="draftPreviewPanel" class="relative bg-white rounded-xl shadow-2xl max-w-xl w-full p-5 fade-in">
        <div class="flex items-center justify-between mb-4">
          <div>
            <div id="draftPreviewTitle" class="font-bold text-ink">معاينة — ${escapeHtml(b.labelAr || b.id)}</div>
            <div id="draftPreviewSub" class="text-xs text-ink-tertiary">الحالة: ${b.status === 'published' ? 'منشور' : 'مسودة'}</div>
          </div>
          <button id="draftPreviewCloseBtn" onclick="closeDraftPreview()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center flex-shrink-0" aria-label="إغلاق معاينة المسودة"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        ${renderBlockPreview(b)}
      </div>
    </div>`);
  refreshIcons();
  OverlayManager.open({
    id: 'draftPreviewModal',
    type: 'dialog',
    root: document.getElementById('draftPreviewModal'),
    panel: document.getElementById('draftPreviewPanel'),
    labelledBy: 'draftPreviewTitle',
    describedBy: 'draftPreviewSub',
    initialFocus: '#draftPreviewCloseBtn',
    dismissible: true,
    closeOnBackdrop: true,
    onClose: () => {
      const el = document.getElementById('draftPreviewModal');
      if (el) el.remove();
    }
  });
}

function closeDraftPreview() {
  if (window.OverlayManager && OverlayManager.isOpen('draftPreviewModal')) {
    OverlayManager.close('draftPreviewModal');
    return;
  }
  const el = document.getElementById('draftPreviewModal');
  if (el) el.remove();
}

function moveHomeBlock(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= homeBlocks.length) return;
  [homeBlocks[idx], homeBlocks[newIdx]] = [homeBlocks[newIdx], homeBlocks[idx]];
  logChange('الرئيسية', 'ترتيب الأقسام', 'إعادة ترتيب', '', '');
  scheduleSave();
  renderHomeBlocks();
}

function openHomeEditor(blockId) {
  openEditorDrawer({
    blockId, blocks: homeBlocks, schemas: homeSchemas,
    onSave: () => { saveAll(); closeEditorDrawer(true); showToast('تم حفظ تغييرات القسم', { actionLabel: 'عرض', onAction: () => navigate('/home') }); },
  });
}

Pages.homeAfterMount = renderHomeBlocks;

function openSubEditor(pageKey, blockId) {
  const blocks = pageBlocksMap[pageKey] || [];
  openEditorDrawer({
    blockId, blocks, schemas: genericSchemas,
    onSave: () => { saveAll(); closeEditorDrawer(true); showToast('تم حفظ التغييرات', { actionLabel: 'عرض', onAction: () => navigate('/' + pageKey) }); },
  });
}















// /* =========================================================
//    PAGE — HOME EDITOR (mobile-first)
//    الإحصائيات حقيقية من الـ collections
//    + زر SEO
// ========================================================= */

// window.Pages.home = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">محتوى الصفحة الرئيسية</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة الرئيسية ونصوصها بالعربية والإنجليزية.</p></div>
//       <div class="flex items-center gap-2 flex-wrap">
//         <button onclick="openSeoEditor('home')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="search" class="w-4 h-4"></i> SEO</button>
//         <button onclick="showToast('معاينة الموقع')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="external-link" class="w-4 h-4"></i> معاينة</button>
//         <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//     </div>
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('الأقسام', homeBlocks.length, 'layers', 'primary')}
//       ${statCard('الخدمات', collections.services.length, 'wrench', 'success')}
//       ${statCard('المشاريع', collections.projects.length, 'building-2', 'primary')}
//       ${statCard('العلامات التجارية', collections.brands.length, 'award', 'warning')}
//     </div>
//     <div class="flex items-center justify-between mb-3"><h2 class="text-sm font-bold text-ink-secondary">أقسام الصفحة (بالترتيب)</h2><span class="text-xs text-ink-quaternary">اضغط للتحرير</span></div>
//     <div id="homeBlocksList" class="space-y-3"></div>
//   </div>`;
// };

// function renderHomeBlocks(){
//   const container = document.getElementById('homeBlocksList');
//   if (!container) return;
//   container.innerHTML = homeBlocks.map((b, i) => {
//     const schema = homeSchemas[b.id] || { desc:'' };
//     const statusBadge = b.status === 'published'
//       ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-50 text-success text-[11px] font-medium flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>منشور</span>`
//       : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-50 text-warning text-[11px] font-medium flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-warning"></span>مسودة</span>`;
//     return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary hover:shadow-md cursor-pointer" onclick="openHomeEditor('${b.id}')">
//       <button class="hidden md:inline-flex text-gray-300 cursor-grab" onclick="event.stopPropagation()" aria-label="سحب"><i data-lucide="grip-vertical" class="w-5 h-5"></i></button>
//       <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon}" class="w-5 h-5"></i></div>
//       <div class="flex-1 min-w-[140px]">
//         <div class="flex items-center gap-2 flex-wrap"><h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3><span class="text-[11px] text-ink-quaternary font-mono">${b.anchor}</span><span class="text-[11px] text-ink-quaternary hidden sm:inline">· ${b.labelEn}</span></div>
//         <p class="text-xs md:text-sm text-ink-tertiary truncate">${schema.desc}</p>
//       </div>
//       <div class="flex items-center gap-2 flex-shrink-0 ms-auto">
//         ${statusBadge}
//         <label class="relative inline-flex items-center cursor-pointer" onclick="event.stopPropagation()">
//           <input type="checkbox" class="sr-only peer" ${b.visible?'checked':''} onchange="toggleHomeBlockVisible('${b.id}', this.checked)">
//           <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
//           <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
//         </label>
//         <div class="hidden md:flex flex-col gap-0.5" onclick="event.stopPropagation()">
//           <button onclick="moveHomeBlock(${i}, -1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3 h-3"></i></button>
//           <button onclick="moveHomeBlock(${i}, 1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===homeBlocks.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3 h-3"></i></button>
//         </div>
//         <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" onclick="event.stopPropagation(); openHomeEditor('${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>
//     </div>`;
//   }).join('');
//   refreshIcons();
// }

// function toggleHomeBlockVisible(id, val){
//   const b = homeBlocks.find(x => x.id === id);
//   if (b) { b.visible = val; scheduleSave(); }
// }

// function moveHomeBlock(idx, dir){
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= homeBlocks.length) return;
//   [homeBlocks[idx], homeBlocks[newIdx]] = [homeBlocks[newIdx], homeBlocks[idx]];
//   scheduleSave();
//   renderHomeBlocks();
// }

// function openHomeEditor(blockId){
//   openEditorDrawer({
//     blockId, blocks: homeBlocks, schemas: homeSchemas,
//     onSave: () => { saveAll(); closeEditorDrawer(); showToast('تم حفظ تغييرات القسم'); },
//   });
// }

// Pages.homeAfterMount = renderHomeBlocks;

// function openSubEditor(pageKey, blockId){
//   const blocks = pageBlocksMap[pageKey] || [];
//   openEditorDrawer({
//     blockId, blocks, schemas: genericSchemas,
//     onSave: () => { saveAll(); closeEditorDrawer(); showToast('تم حفظ التغييرات'); },
//   });
// }











// /* =========================================================
//    PAGE — HOME EDITOR (mobile-first)
// ========================================================= */

// window.Pages.home = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">محتوى الصفحة الرئيسية</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة الرئيسية ونصوصها بالعربية والإنجليزية.</p></div>
//       <div class="flex items-center gap-2 flex-wrap">
//         <button onclick="showToast('معاينة الموقع')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="external-link" class="w-4 h-4"></i> معاينة</button>
//         <button onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//     </div>
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('الأقسام', homeBlocks.length, 'layers', 'primary')}
//       ${statCard('الخانات', '60', 'text-cursor-input', 'primary')}
//       ${statCard('ثنائية اللغة', '43', 'languages', 'primary')}
//       ${statCard('آخر تحديث', 'اليوم', 'clock', 'primary')}
//     </div>
//     <div class="flex items-center justify-between mb-3"><h2 class="text-sm font-bold text-ink-secondary">أقسام الصفحة (بالترتيب)</h2><span class="text-xs text-ink-quaternary">اضغط للتحرير</span></div>
//     <div id="homeBlocksList" class="space-y-3"></div>
//   </div>`;
// };

// function renderHomeBlocks(){
//   const container = document.getElementById('homeBlocksList');
//   if (!container) return;
//   container.innerHTML = homeBlocks.map((b, i) => {
//     const schema = homeSchemas[b.id] || { desc:'' };
//     const statusBadge = b.status === 'published'
//       ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-50 text-success text-[11px] font-medium flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>منشور</span>`
//       : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-50 text-warning text-[11px] font-medium flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-warning"></span>مسودة</span>`;
//     return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-2 md:gap-4 hover:border-primary hover:shadow-md cursor-pointer" onclick="openHomeEditor('${b.id}')">
//       <button class="hidden md:inline-flex text-gray-300 cursor-grab" onclick="event.stopPropagation()" aria-label="سحب"><i data-lucide="grip-vertical" class="w-5 h-5"></i></button>
//       <div class="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon}" class="w-5 h-5"></i></div>
//       <div class="flex-1 min-w-[140px]">
//         <div class="flex items-center gap-2 flex-wrap"><h3 class="font-bold text-ink text-sm md:text-base">${b.labelAr}</h3><span class="text-[11px] text-ink-quaternary font-mono">${b.anchor}</span><span class="text-[11px] text-ink-quaternary hidden sm:inline">· ${b.labelEn}</span></div>
//         <p class="text-xs md:text-sm text-ink-tertiary truncate">${schema.desc}</p>
//       </div>
//       <div class="flex items-center gap-2 flex-shrink-0 ms-auto">
//         ${statusBadge}
//         <label class="relative inline-flex items-center cursor-pointer" onclick="event.stopPropagation()">
//           <input type="checkbox" class="sr-only peer" ${b.visible?'checked':''} onchange="toggleHomeBlockVisible('${b.id}', this.checked)">
//           <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
//           <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
//         </label>
//         <div class="hidden md:flex flex-col gap-0.5" onclick="event.stopPropagation()">
//           <button onclick="moveHomeBlock(${i}, -1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3 h-3"></i></button>
//           <button onclick="moveHomeBlock(${i}, 1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===homeBlocks.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3 h-3"></i></button>
//         </div>
//         <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" onclick="event.stopPropagation(); openHomeEditor('${b.id}')" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>
//     </div>`;
//   }).join('');
//   refreshIcons();
// }

// function toggleHomeBlockVisible(id, val){
//   const b = homeBlocks.find(x => x.id === id);
//   if (b) { b.visible = val; scheduleSave(); }
// }

// function moveHomeBlock(idx, dir){
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= homeBlocks.length) return;
//   [homeBlocks[idx], homeBlocks[newIdx]] = [homeBlocks[newIdx], homeBlocks[idx]];
//   scheduleSave();
//   renderHomeBlocks();
// }

// function openHomeEditor(blockId){
//   openEditorDrawer({
//     blockId, blocks: homeBlocks, schemas: homeSchemas,
//     onSave: () => { saveAll(); closeEditorDrawer(); showToast('تم حفظ تغييرات القسم'); },
//   });
// }

// Pages.homeAfterMount = renderHomeBlocks;

// function openSubEditor(pageKey, blockId){
//   const blocks = pageBlocksMap[pageKey] || [];
//   openEditorDrawer({
//     blockId, blocks, schemas: genericSchemas,
//     onSave: () => { saveAll(); closeEditorDrawer(); showToast('تم حفظ التغييرات'); },
//   });
// }












// window.Pages.home = function(){
//   return `<div class="fade-in max-w-[1200px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">محتوى الصفحة الرئيسية</h1><p class="text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة الرئيسية ونصوصها بالعربية والإنجليزية.</p></div>
//       <div class="flex items-center gap-2">
//         <button onclick="showToast('معاينة الموقع')" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="external-link" class="w-4 h-4"></i> معاينة</button>
//         <button onclick="saveNow('تم حفظ جميع التغييرات')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//     </div>
//     <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       ${statCard('الأقسام', homeBlocks.length, 'layers', 'primary')}
//       ${statCard('الخانات', '60', 'text-cursor-input', 'primary')}
//       ${statCard('ثنائية اللغة', '43', 'languages', 'primary')}
//       ${statCard('آخر تحديث', 'اليوم', 'clock', 'primary')}
//     </div>
//     <div class="flex items-center justify-between mb-3"><h2 class="text-sm font-bold text-ink-secondary">أقسام الصفحة (بالترتيب)</h2><span class="text-xs text-ink-quaternary">اضغط للتحرير</span></div>
//     <div id="homeBlocksList" class="space-y-3"></div>
//   </div>`;
// };

// function renderHomeBlocks(){
//   const container = document.getElementById('homeBlocksList');
//   if (!container) return;
//   container.innerHTML = homeBlocks.map((b, i) => {
//     const schema = homeSchemas[b.id] || { desc:'' };
//     const statusBadge = b.status === 'published'
//       ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-50 text-success text-[11px] font-medium"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>منشور</span>`
//       : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-50 text-warning text-[11px] font-medium"><span class="w-1.5 h-1.5 rounded-full bg-warning"></span>مسودة</span>`;
//     return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card p-4 flex items-center gap-4 hover:border-primary hover:shadow-md cursor-pointer" onclick="openHomeEditor('${b.id}')">
//       <button class="text-gray-300 cursor-grab" onclick="event.stopPropagation()"><i data-lucide="grip-vertical" class="w-5 h-5"></i></button>
//       <div class="w-11 h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon}" class="w-5 h-5"></i></div>
//       <div class="flex-1 min-w-0">
//         <div class="flex items-center gap-2 flex-wrap"><h3 class="font-bold text-ink">${b.labelAr}</h3><span class="text-[11px] text-ink-quaternary font-mono">${b.anchor}</span><span class="text-[11px] text-ink-quaternary">· ${b.labelEn}</span></div>
//         <p class="text-sm text-ink-tertiary truncate">${schema.desc}</p>
//       </div>
//       <div class="flex items-center gap-2 flex-shrink-0">
//         ${statusBadge}
//         <label class="relative inline-flex items-center cursor-pointer" onclick="event.stopPropagation()">
//           <input type="checkbox" class="sr-only peer" ${b.visible?'checked':''} onchange="toggleHomeBlockVisible('${b.id}', this.checked)">
//           <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
//           <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
//         </label>
//         <div class="flex flex-col gap-0.5" onclick="event.stopPropagation()">
//           <button onclick="moveHomeBlock(${i}, -1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''}><i data-lucide="chevron-up" class="w-3 h-3"></i></button>
//           <button onclick="moveHomeBlock(${i}, 1)" class="w-7 h-5 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===homeBlocks.length-1?'disabled':''}><i data-lucide="chevron-down" class="w-3 h-3"></i></button>
//         </div>
//         <button class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" onclick="event.stopPropagation(); openHomeEditor('${b.id}')"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>
//     </div>`;
//   }).join('');
//   refreshIcons();
// }

// function toggleHomeBlockVisible(id, val){
//   const b = homeBlocks.find(x => x.id === id);
//   if (b) { b.visible = val; scheduleSave(); }
// }

// function moveHomeBlock(idx, dir){
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= homeBlocks.length) return;
//   [homeBlocks[idx], homeBlocks[newIdx]] = [homeBlocks[newIdx], homeBlocks[idx]];
//   scheduleSave();
//   renderHomeBlocks();
// }

// function openHomeEditor(blockId){
//   openEditorDrawer({
//     blockId, blocks: homeBlocks, schemas: homeSchemas,
//     onSave: () => { saveAll(); closeEditorDrawer(); showToast('تم حفظ تغييرات القسم'); },
//   });
// }

// Pages.homeAfterMount = renderHomeBlocks;

// /* Used by subpage renderer */
// function openSubEditor(pageKey, blockId){
//   const blocks = pageBlocksMap[pageKey] || [];
//   openEditorDrawer({
//     blockId, blocks, schemas: genericSchemas,
//     onSave: () => { saveAll(); closeEditorDrawer(); showToast('تم حفظ التغييرات'); },
//   });
// }



















// /* =========================================================
//    PAGE — HOME EDITOR
// ========================================================= */

// window.Pages.home = function(){
//   return `<div class="fade-in max-w-[1200px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">محتوى الصفحة الرئيسية</h1><p class="text-sm text-ink-tertiary mt-1">تحكم في أقسام الصفحة الرئيسية ونصوصها بالعربية والإنجليزية.</p></div>
//       <div class="flex items-center gap-2">
//         <button onclick="showToast('معاينة الموقع')" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="external-link" class="w-4 h-4"></i> معاينة</button>
//         <button onclick="showToast('تم حفظ جميع التغييرات')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//       </div>
//     </div>
//     <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       ${statCard('الأقسام', homeBlocks.length, 'layers', 'primary')}
//       ${statCard('الخانات', '60', 'text-cursor-input', 'primary')}
//       ${statCard('ثنائية اللغة', '43', 'languages', 'primary')}
//       ${statCard('آخر تحديث', 'اليوم', 'clock', 'primary')}
//     </div>
//     <div class="flex items-center justify-between mb-3"><h2 class="text-sm font-bold text-ink-secondary">أقسام الصفحة (بالترتيب)</h2><span class="text-xs text-ink-quaternary">اضغط للتحرير</span></div>
//     <div id="homeBlocksList" class="space-y-3"></div>
//   </div>`;
// };

// function renderHomeBlocks(){
//   const container = document.getElementById('homeBlocksList');
//   if (!container) return;
//   container.innerHTML = homeBlocks.map(b => {
//     const schema = homeSchemas[b.id] || { desc:'' };
//     const statusBadge = b.status === 'published'
//       ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-50 text-success text-[11px] font-medium"><span class="w-1.5 h-1.5 rounded-full bg-success"></span>منشور</span>`
//       : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-50 text-warning text-[11px] font-medium"><span class="w-1.5 h-1.5 rounded-full bg-warning"></span>مسودة</span>`;
//     return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card p-4 flex items-center gap-4 hover:border-primary hover:shadow-md cursor-pointer" onclick="openHomeEditor('${b.id}')">
//       <button class="text-gray-300 cursor-grab" onclick="event.stopPropagation()"><i data-lucide="grip-vertical" class="w-5 h-5"></i></button>
//       <div class="w-11 h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${b.icon}" class="w-5 h-5"></i></div>
//       <div class="flex-1 min-w-0">
//         <div class="flex items-center gap-2 flex-wrap"><h3 class="font-bold text-ink">${b.labelAr}</h3><span class="text-[11px] text-ink-quaternary font-mono">${b.anchor}</span><span class="text-[11px] text-ink-quaternary">· ${b.labelEn}</span></div>
//         <p class="text-sm text-ink-tertiary truncate">${schema.desc}</p>
//       </div>
//       <div class="flex items-center gap-3 flex-shrink-0">
//         ${statusBadge}
//         <label class="relative inline-flex items-center cursor-pointer" onclick="event.stopPropagation()">
//           <input type="checkbox" class="sr-only peer" ${b.visible?'checked':''} onchange="toggleHomeBlockVisible('${b.id}', this.checked)">
//           <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
//           <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
//         </label>
//         <button class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" onclick="event.stopPropagation(); openHomeEditor('${b.id}')"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//       </div>
//     </div>`;
//   }).join('');
//   refreshIcons();
// }

// function toggleHomeBlockVisible(id, val){ const b = homeBlocks.find(x => x.id === id); if (b) b.visible = val; }

// function openHomeEditor(blockId){
//   openEditorDrawer({ blockId, blocks: homeBlocks, schemas: homeSchemas, onSave: () => { closeEditorDrawer(); showToast('تم حفظ تغييرات القسم'); } });
// }

// Pages.homeAfterMount = renderHomeBlocks;

// /* ---- Subpages editor (used by both home.js and subpages.js) ---- */
// function openSubEditor(pageKey, blockId){
//   const blocks = pageBlocksMap[pageKey] || [];
//   openEditorDrawer({ blockId, blocks, schemas: genericSchemas, onSave: () => { closeEditorDrawer(); showToast('تم حفظ التغييرات'); } });
// }