/* =========================================================
   COMPONENTS — EDITOR FIELDS
   الصور: خانات ثابتة — تُغيَّر فقط من المكتبة أو رفع.
   ممنوع إضافة/حذف صور.
========================================================= */

function renderField(field, block, path) {
  const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
  const value = getByPath(block.data, path);
  const dataPath = `data.${path}` + (field.bilingual ? `.${lang}` : '');
  let badge = '';
  if (field.tab !== 'settings') {
    badge = field.bilingual
      ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-primary-50 text-primary font-medium">${lang === 'ar' ? 'ع' : 'EN'}</span>`
      : `<span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-ink-tertiary font-medium">مشترك</span>`;
  }
  const labelHtml = `<div class="flex items-center gap-2 text-sm font-medium text-ink mb-1.5">${field.label} ${badge}</div>`;
  const displayVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
  let control = '';

  if (field.type === 'text') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
  else if (field.type === 'textarea') control = `<textarea data-path="${dataPath}" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 resize-y">${escapeHtml(displayVal)}</textarea>`;
  else if (field.type === 'link') control = `<div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="link" class="w-3.5 h-3.5"></i></span><input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="https://..."></div>`;
  else if (field.type === 'number') control = `<input type="number" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
  else if (field.type === 'icon') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left font-mono focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="IconName">`;

  /* ===== SELECT (جديد) ===== */
  else if (field.type === 'select') {
    let options = field.options;
    if (field.optionsFrom === 'productCategories') {
      options = (typeof productCategories !== 'undefined' ? productCategories : []).map(c => ({
        value: c.id,
        label: c.name?.ar || c.id,
      }));
    }
    options = options || [];
    const selVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
    control = `<select data-path="${dataPath}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">${options.map(o => `<option value="${escapeAttr(o.value)}" ${selVal === o.value ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}</select>`;
  }

  else if (field.type === 'image') control = renderImageField(dataPath, displayVal);
  else if (field.type === 'imageList') control = renderImageList(block, path);
  else if (field.type === 'repeat') control = `<div class="space-y-3">${renderRepeat(field, block, path)}</div>`;
  else if (field.type === 'reference') control = renderReference(field, block, path);
  else if (field.type === 'projectTabs') control = renderProjectTabs(field, block, path);

  return `<div class="mb-4">${labelHtml}${control}</div>`;
}

/* ---- صورة واحدة: عرض + زر «تغيير الصورة» فقط ---- */
function renderImageField(dataPath, val) {
  return `<div class="flex items-center gap-3">
    <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
      ${val ? imgTag(val, '', 'w-full h-full object-cover') : `<i data-lucide="image" class="w-6 h-6 text-gray-400"></i>`}
    </div>
    <div class="flex-1 min-w-0 space-y-2">
      <input type="text" data-path="${dataPath}" value="${escapeAttr(val || '')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="assets/img/...">
      <button type="button" onclick="openImagePicker('${dataPath}', '${escapeAttr(val || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
    </div>
  </div>`;
}

/* ---- قائمة صور: خانات ثابتة — كل واحدة «تغيير الصورة» فقط ---- */
function renderImageList(block, path) {
  const items = getByPath(block.data, path) || [];
  const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
  return `<div class="space-y-3">
    ${items.map((item, i) => `
      <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
        <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
          ${item.url ? imgTag(item.url, '', 'w-full h-full object-cover') : `<i data-lucide="image" class="w-5 h-5 text-gray-400"></i>`}
        </div>
        <div class="flex-1 min-w-0 space-y-2">
          <div class="text-[11px] font-bold text-ink-tertiary">صورة ${i + 1}</div>
          <input type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url || '')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left" placeholder="assets/img/...">
          <input type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang] || '')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs" placeholder="نص بديل (${lang === 'ar' ? 'عربي' : 'English'})">
          <button type="button" onclick="openImagePicker('data.${path}.${i}.url', '${escapeAttr(item.url || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
        </div>
      </div>`).join('')}
  </div>`;
}

/* ---- Repeat with add/delete/reorder (للعناصر النصية فقط) ---- */
function renderRepeat(field, block, path) {
  const items = getByPath(block.data, path) || [];
  return `${items.map((item, i) => `
    <div class="rounded-lg border border-gray-200 p-3 md:p-4 space-y-3 bg-gray-50/60">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-ink-tertiary">${field.itemLabel || 'عنصر'} ${i + 1}</span>
        <div class="flex items-center gap-1">
          <button type="button" onclick="moveListItem('${path}', ${i}, -1)" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
          <button type="button" onclick="moveListItem('${path}', ${i}, 1)" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === items.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
          <button type="button" onclick="deleteListItem('${path}', ${i})" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        </div>
      </div>
      ${field.itemFields.map(f => renderField(f, block, `${path}.${i}.${f.key}`)).join('')}
    </div>`).join('')}
    <button type="button" onclick="addRepeatItem('${path}')" class="w-full h-11 md:h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
      <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة ${field.itemLabel || 'عنصر'}
    </button>`;
}

function findFieldInSchema(path) {
  const schema = DrawerState.schemasRef[DrawerState.current.blockId];
  if (!schema) return null;
  const parts = path.split('.');
  let field = schema.fields.find(f => f.key === parts[0]);
  for (let i = 1; i < parts.length; i++) {
    if (field && field.itemFields) field = field.itemFields.find(f => f.key === parts[i]);
  }
  return field;
}

function addRepeatItem(path) {
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  const field = findFieldInSchema(path);
  if (!field || !field.itemFields) return;
  const arr = getByPath(block.data, path) || [];
  const newItem = {};
  field.itemFields.forEach(f => {
    if (f.bilingual) newItem[f.key] = { ar: '', en: '' };
    else if (f.type === 'number') newItem[f.key] = 0;
    else newItem[f.key] = '';
  });
  arr.push(newItem);
  DrawerState.dirty = true;
  scheduleSave();
  renderEditorDrawer();
}

function moveListItem(path, idx, dir) {
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  const arr = getByPath(block.data, path);
  if (!arr) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= arr.length) return;
  [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
  DrawerState.dirty = true;
  scheduleSave();
  renderEditorDrawer();
}

function deleteListItem(path, idx) {
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  const arr = getByPath(block.data, path);
  if (!arr) return;
  arr.splice(idx, 1);
  DrawerState.dirty = true;
  scheduleSave();
  renderEditorDrawer();
}

/* ---- Reference picker ---- */
function renderReference(field, block, path) {
  const selected = getByPath(block.data, path) || [];
  const coll = collections[field.collection] || [];
  const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
  return `<div class="space-y-2">${coll.map(item => {
    const idx = selected.indexOf(item.id);
    const isSel = idx >= 0;
    return `<div class="flex items-center gap-3 p-2.5 rounded-lg border ${isSel ? 'border-primary bg-primary-50' : 'border-gray-200 bg-white'}">
      <input type="checkbox" ${isSel ? 'checked' : ''} data-ref-toggle="${field.key}" data-ref-item="${item.id}" class="w-4 h-4 accent-primary cursor-pointer">
      ${isSel ? `<span class="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">${idx + 1}</span>` : `<span class="w-5 h-5 rounded-full border border-gray-300 flex-shrink-0"></span>`}
      <span class="text-sm text-ink flex-1 truncate">${item.title?.[lang] || item.name?.[lang] || item.id}</span>
      <span class="text-[10px] text-ink-quaternary font-mono hidden sm:inline">${item.id}</span>
    </div>`;
  }).join('')}</div>`;
}

/* ---- Project Tabs ---- */
function renderProjectTabs(field, block, path) {
  const tabs = getByPath(block.data, path) || [];
  const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
  return `<div class="space-y-4">
    ${tabs.map((tab, ti) => `
      <div class="rounded-lg border border-gray-200 p-3 md:p-4 space-y-3 bg-gray-50/60">
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-ink-tertiary">تبويب ${ti + 1}</span>
          <span class="text-[10px] text-ink-quaternary font-mono">id: ${tab.id}</span>
          <button type="button" onclick="deleteProjectTab(${ti})" class="ms-auto touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف التبويب" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (عربي)</label><input type="text" data-path="data.${path}.${ti}.labelAr" value="${escapeAttr(tab.labelAr || '')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs"></div>
          <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (English)</label><input type="text" data-path="data.${path}.${ti}.labelEn" value="${escapeAttr(tab.labelEn || '')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left"></div>
        </div>
        <div>
          <label class="text-xs text-ink-secondary mb-1.5 block">المشاريع المعروضة + ترتيبها</label>
          <div class="space-y-1.5">
            ${collections.projects.map(p => {
              const idx = tab.projectIds.indexOf(p.id);
              const isSel = idx >= 0;
              return `<div class="flex items-center gap-2 p-2 rounded-md border ${isSel ? 'border-primary bg-primary-50' : 'border-gray-200 bg-white'}">
                <input type="checkbox" ${isSel ? 'checked' : ''} data-tab-toggle="${ti}" data-tab-item="${p.id}" class="w-4 h-4 accent-primary cursor-pointer">
                ${isSel ? `<span class="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">${idx + 1}</span>` : ''}
                <span class="text-xs text-ink truncate">${p.title?.[lang] || p.id}</span>
                <span class="text-[9px] text-ink-quaternary font-mono ms-auto hidden sm:inline">${p.id}</span>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>`).join('')}
    <button type="button" onclick="addProjectTab()" class="w-full h-11 md:h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
      <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة تبويب جديد
    </button>
  </div>`;
}

function addProjectTab() {
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block || !block.data.projectTabs) return;
  block.data.projectTabs.push({ id: 'tab-' + Date.now(), labelAr: 'تبويب جديد', labelEn: 'New tab', projectIds: [] });
  DrawerState.dirty = true;
  scheduleSave();
  renderEditorDrawer();
}

function deleteProjectTab(ti) {
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block || !block.data.projectTabs) return;
  block.data.projectTabs.splice(ti, 1);
  DrawerState.dirty = true;
  scheduleSave();
  renderEditorDrawer();
}



























// /* =========================================================
//    COMPONENTS — EDITOR FIELDS
// ========================================================= */

// function renderField(field, block, path) {
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   const value = getByPath(block.data, path);
//   const dataPath = `data.${path}` + (field.bilingual ? `.${lang}` : '');
//   let badge = '';
//   if (field.tab !== 'settings') {
//     badge = field.bilingual
//       ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-primary-50 text-primary font-medium">${lang === 'ar' ? 'ع' : 'EN'}</span>`
//       : `<span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-ink-tertiary font-medium">مشترك</span>`;
//   }
//   const labelHtml = `<div class="flex items-center gap-2 text-sm font-medium text-ink mb-1.5">${field.label} ${badge}</div>`;
//   const displayVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
//   let control = '';
//   if (field.type === 'text') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'textarea') control = `<textarea data-path="${dataPath}" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 resize-y">${escapeHtml(displayVal)}</textarea>`;
//   else if (field.type === 'link') control = `<div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="link" class="w-3.5 h-3.5"></i></span><input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="https://..."></div>`;
//   else if (field.type === 'number') control = `<input type="number" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'icon') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left font-mono focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="IconName">`;
//   else if (field.type === 'image') control = renderImageField(dataPath, displayVal);
//   else if (field.type === 'imageList') control = renderImageList(block, path);
//   else if (field.type === 'repeat') control = `<div class="space-y-3">${renderRepeat(field, block, path)}</div>`;
//   else if (field.type === 'reference') control = renderReference(field, block, path);
//   else if (field.type === 'projectTabs') control = renderProjectTabs(field, block, path);
//   return `<div class="mb-4">${labelHtml}${control}</div>`;
// }

// function renderImageField(dataPath, val) {
//   return `<div class="flex items-center gap-3">
//     <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
//       ${val ? `<img src="${escapeAttr(val)}" class="w-full h-full object-cover" alt="">` : `<i data-lucide="image" class="w-6 h-6 text-gray-400"></i>`}
//     </div>
//     <div class="flex-1 min-w-0 space-y-2">
//       <input type="text" data-path="${dataPath}" value="${escapeAttr(val || '')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="/images/...">
//       <button type="button" onclick="openImagePicker('${dataPath}', '${escapeAttr(val || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
//     </div>
//   </div>`;
// }

// function renderImageList(block, path) {
//   const items = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-3">
//     ${items.map((item, i) => `
//       <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
//         <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
//           ${item.url ? `<img src="${escapeAttr(item.url)}" class="w-full h-full object-cover" alt="">` : `<i data-lucide="image" class="w-5 h-5 text-gray-400"></i>`}
//         </div>
//         <div class="flex-1 min-w-0 space-y-2">
//           <div class="text-[11px] font-bold text-ink-tertiary">صورة ${i + 1}</div>
//           <input type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url || '')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left" placeholder="/images/...">
//           <input type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang] || '')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs" placeholder="نص بديل (${lang === 'ar' ? 'عربي' : 'English'})">
//           <button type="button" onclick="openImagePicker('data.${path}.${i}.url', '${escapeAttr(item.url || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
//         </div>
//       </div>`).join('')}
//   </div>`;
// }

// function renderRepeat(field, block, path) {
//   const items = getByPath(block.data, path) || [];
//   return `${items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-3 md:p-4 space-y-3 bg-gray-50/60">
//       <div class="flex items-center justify-between">
//         <span class="text-xs font-bold text-ink-tertiary">${field.itemLabel || 'عنصر'} ${i + 1}</span>
//         <div class="flex items-center gap-1">
//           <button type="button" onclick="moveListItem('${path}', ${i}, -1)" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button type="button" onclick="moveListItem('${path}', ${i}, 1)" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === items.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button type="button" onclick="deleteListItem('${path}', ${i})" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//       ${field.itemFields.map(f => renderField(f, block, `${path}.${i}.${f.key}`)).join('')}
//     </div>`).join('')}
//     <button type="button" onclick="addRepeatItem('${path}')" class="w-full h-11 md:h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة ${field.itemLabel || 'عنصر'}
//     </button>`;
// }

// function findFieldInSchema(path) {
//   const schema = DrawerState.schemasRef[DrawerState.current.blockId];
//   if (!schema) return null;
//   const parts = path.split('.');
//   let field = schema.fields.find(f => f.key === parts[0]);
//   for (let i = 1; i < parts.length; i++) {
//     if (field && field.itemFields) field = field.itemFields.find(f => f.key === parts[i]);
//   }
//   return field;
// }

// function addRepeatItem(path) {
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const field = findFieldInSchema(path);
//   if (!field || !field.itemFields) return;
//   const arr = getByPath(block.data, path) || [];
//   const newItem = {};
//   field.itemFields.forEach(f => {
//     if (f.bilingual) newItem[f.key] = { ar:'', en:'' };
//     else if (f.type === 'number') newItem[f.key] = 0;
//     else newItem[f.key] = '';
//   });
//   arr.push(newItem);
//   DrawerState.dirty = true;
//   scheduleSave();
//   renderEditorDrawer();
// }

// function moveListItem(path, idx, dir) {
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path);
//   if (!arr) return;
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   DrawerState.dirty = true;
//   scheduleSave();
//   renderEditorDrawer();
// }

// function deleteListItem(path, idx) {
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path);
//   if (!arr) return;
//   arr.splice(idx, 1);
//   DrawerState.dirty = true;
//   scheduleSave();
//   renderEditorDrawer();
// }

// function renderReference(field, block, path) {
//   const selected = getByPath(block.data, path) || [];
//   const coll = collections[field.collection] || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-2">${coll.map(item => {
//     const idx = selected.indexOf(item.id);
//     const isSel = idx >= 0;
//     return `<div class="flex items-center gap-3 p-2.5 rounded-lg border ${isSel ? 'border-primary bg-primary-50' : 'border-gray-200 bg-white'}">
//       <input type="checkbox" ${isSel ? 'checked' : ''} data-ref-toggle="${field.key}" data-ref-item="${item.id}" class="w-4 h-4 accent-primary cursor-pointer">
//       ${isSel ? `<span class="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">${idx + 1}</span>` : `<span class="w-5 h-5 rounded-full border border-gray-300 flex-shrink-0"></span>`}
//       <span class="text-sm text-ink flex-1 truncate">${item.title[lang]}</span>
//       <span class="text-[10px] text-ink-quaternary font-mono hidden sm:inline">${item.id}</span>
//     </div>`;
//   }).join('')}</div>`;
// }

// function renderProjectTabs(field, block, path) {
//   const tabs = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-4">
//     ${tabs.map((tab, ti) => `
//       <div class="rounded-lg border border-gray-200 p-3 md:p-4 space-y-3 bg-gray-50/60">
//         <div class="flex items-center gap-2">
//           <span class="text-xs font-bold text-ink-tertiary">تبويب ${ti + 1}</span>
//           <span class="text-[10px] text-ink-quaternary font-mono">id: ${tab.id}</span>
//           <button type="button" onclick="deleteProjectTab(${ti})" class="ms-auto touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
//           <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (عربي)</label><input type="text" data-path="data.${path}.${ti}.labelAr" value="${escapeAttr(tab.labelAr || '')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs"></div>
//           <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (English)</label><input type="text" data-path="data.${path}.${ti}.labelEn" value="${escapeAttr(tab.labelEn || '')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left"></div>
//         </div>
//         <div>
//           <label class="text-xs text-ink-secondary mb-1.5 block">المشاريع المعروضة + ترتيبها</label>
//           <div class="space-y-1.5">
//             ${collections.projects.map(p => {
//               const idx = tab.projectIds.indexOf(p.id);
//               const isSel = idx >= 0;
//               return `<div class="flex items-center gap-2 p-2 rounded-md border ${isSel ? 'border-primary bg-primary-50' : 'border-gray-200 bg-white'}">
//                 <input type="checkbox" ${isSel ? 'checked' : ''} data-tab-toggle="${ti}" data-tab-item="${p.id}" class="w-4 h-4 accent-primary cursor-pointer">
//                 ${isSel ? `<span class="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">${idx + 1}</span>` : ''}
//                 <span class="text-xs text-ink truncate">${p.title[lang]}</span>
//                 <span class="text-[9px] text-ink-quaternary font-mono ms-auto hidden sm:inline">${p.id}</span>
//               </div>`;
//             }).join('')}
//           </div>
//         </div>
//       </div>`).join('')}
//     <button type="button" onclick="addProjectTab()" class="w-full h-11 md:h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة تبويب جديد
//     </button>
//   </div>`;
// }

// function addProjectTab() {
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block || !block.data.projectTabs) return;
//   block.data.projectTabs.push({ id: 'tab-' + Date.now(), labelAr: 'تبويب جديد', labelEn: 'New tab', projectIds: [] });
//   DrawerState.dirty = true;
//   scheduleSave();
//   renderEditorDrawer();
// }







// function renderImageField(dataPath, val) {
//   return `<div class="flex items-center gap-3">
//     <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
//       ${val ? imgTag(val, '', 'w-full h-full object-cover') : `<i data-lucide="image" class="w-6 h-6 text-gray-400"></i>`}
//     </div>
//     <div class="flex-1 min-w-0 space-y-2">
//       <input type="text" data-path="${dataPath}" value="${escapeAttr(val || '')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="assets/img/...">
//       <button type="button" onclick="openImagePicker('${dataPath}', '${escapeAttr(val || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
//     </div>
//   </div>`;
// }

// function renderImageList(block, path) {
//   const items = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-3">
//     ${items.map((item, i) => `
//       <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
//         <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
//           ${item.url ? imgTag(item.url, '', 'w-full h-full object-cover') : `<i data-lucide="image" class="w-5 h-5 text-gray-400"></i>`}
//         </div>
//         <div class="flex-1 min-w-0 space-y-2">
//           <div class="text-[11px] font-bold text-ink-tertiary">صورة ${i + 1}</div>
//           <input type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url || '')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left" placeholder="assets/img/...">
//           <input type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang] || '')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs" placeholder="نص بديل (${lang === 'ar' ? 'عربي' : 'English'})">
//           <button type="button" onclick="openImagePicker('data.${path}.${i}.url', '${escapeAttr(item.url || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
//         </div>
//       </div>`).join('')}
//   </div>`;
// }











// function deleteProjectTab(ti) {
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block || !block.data.projectTabs) return;
//   block.data.projectTabs.splice(ti, 1);
//   DrawerState.dirty = true;
//   scheduleSave();
//   renderEditorDrawer();
// }




















// /* =========================================================
//    COMPONENTS — EDITOR FIELDS
//    الصور: خانات ثابتة — تُغيَّر فقط من المكتبة أو رفع.
//    ممنوع إضافة/حذف صور.
// ========================================================= */

// function renderField(field, block, path){
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   const value = getByPath(block.data, path);
//   const dataPath = `data.${path}` + (field.bilingual ? `.${lang}` : '');
//   let badge = '';
//   if (field.tab !== 'settings') {
//     badge = field.bilingual
//       ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-primary-50 text-primary font-medium">${lang==='ar'?'ع':'EN'}</span>`
//       : `<span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-ink-tertiary font-medium">مشترك</span>`;
//   }
//   const labelHtml = `<div class="flex items-center gap-2 text-sm font-medium text-ink mb-1.5">${field.label} ${badge}</div>`;
//   const displayVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
//   let control = '';
//   if (field.type === 'text') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'textarea') control = `<textarea data-path="${dataPath}" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 resize-y">${escapeHtml(displayVal)}</textarea>`;
//   else if (field.type === 'link') control = `<div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="link" class="w-3.5 h-3.5"></i></span><input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="https://..."></div>`;
//   else if (field.type === 'number') control = `<input type="number" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'icon') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left font-mono focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="IconName">`;
//   else if (field.type === 'image') control = renderImageField(dataPath, displayVal);
//   else if (field.type === 'imageList') control = renderImageList(block, path);
//   else if (field.type === 'repeat') control = `<div class="space-y-3">${renderRepeat(field, block, path)}</div>`;
//   else if (field.type === 'reference') control = renderReference(field, block, path);
//   else if (field.type === 'projectTabs') control = renderProjectTabs(field, block, path);
//   return `<div class="mb-4">${labelHtml}${control}</div>`;
// }

// /* ---- صورة واحدة: عرض + زر «تغيير الصورة» فقط ---- */
// function renderImageField(dataPath, val){
//   return `<div class="flex items-center gap-3">
//     <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
//       ${val ? `<img src="${escapeAttr(val)}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i data-lucide="image" class="w-6 h-6 text-gray-400"></i>`}
//     </div>
//     <div class="flex-1 min-w-0 space-y-2">
//       <input type="text" data-path="${dataPath}" value="${escapeAttr(val||'')}" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="/images/...">
//       <button type="button" onclick="openImagePicker('${dataPath}', '${escapeAttr(val||'')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
//     </div>
//   </div>`;
// }

// /* ---- قائمة صور: خانات ثابتة — كل واحدة «تغيير الصورة» فقط ---- */
// function renderImageList(block, path){
//   const items = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-3">
//     ${items.map((item, i) => `
//       <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
//         <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
//           ${item.url ? `<img src="${escapeAttr(item.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i data-lucide="image" class="w-5 h-5 text-gray-400"></i>`}
//         </div>
//         <div class="flex-1 min-w-0 space-y-2">
//           <div class="text-[11px] font-bold text-ink-tertiary">صورة ${i+1}</div>
//           <input type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url||'')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left" placeholder="/images/...">
//           <input type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang]||'')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs" placeholder="نص بديل (${lang==='ar'?'عربي':'English'})">
//           <button type="button" onclick="openImagePicker('data.${path}.${i}.url', '${escapeAttr(item.url||'')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> تغيير الصورة</button>
//         </div>
//       </div>`).join('')}
//   </div>`;
// }

// /* ---- Repeat with add/delete/reorder (للعناصر النصية فقط) ---- */
// function renderRepeat(field, block, path){
//   const items = getByPath(block.data, path) || [];
//   return `${items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-3 md:p-4 space-y-3 bg-gray-50/60">
//       <div class="flex items-center justify-between">
//         <span class="text-xs font-bold text-ink-tertiary">${field.itemLabel || 'عنصر'} ${i+1}</span>
//         <div class="flex items-center gap-1">
//           <button type="button" onclick="moveListItem('${path}', ${i}, -1)" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button type="button" onclick="moveListItem('${path}', ${i}, 1)" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===items.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button type="button" onclick="deleteListItem('${path}', ${i})" class="touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//       ${field.itemFields.map(f => renderField(f, block, `${path}.${i}.${f.key}`)).join('')}
//     </div>`).join('')}
//     <button type="button" onclick="addRepeatItem('${path}')" class="w-full h-11 md:h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة ${field.itemLabel || 'عنصر'}
//     </button>`;
// }

// function findFieldInSchema(path){
//   const schema = DrawerState.schemasRef[DrawerState.current.blockId];
//   if (!schema) return null;
//   const parts = path.split('.');
//   let field = schema.fields.find(f => f.key === parts[0]);
//   for (let i = 1; i < parts.length; i++) {
//     if (field && field.itemFields) field = field.itemFields.find(f => f.key === parts[i]);
//   }
//   return field;
// }

// function addRepeatItem(path){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const field = findFieldInSchema(path);
//   if (!field || !field.itemFields) return;
//   const arr = getByPath(block.data, path) || [];
//   const newItem = {};
//   field.itemFields.forEach(f => {
//     if (f.bilingual) newItem[f.key] = { ar:'', en:'' };
//     else if (f.type === 'number') newItem[f.key] = 0;
//     else newItem[f.key] = '';
//   });
//   arr.push(newItem);
//   scheduleSave();
//   renderEditorDrawer();
// }

// function moveListItem(path, idx, dir){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path);
//   if (!arr) return;
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   scheduleSave();
//   renderEditorDrawer();
// }

// function deleteListItem(path, idx){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path);
//   if (!arr) return;
//   arr.splice(idx, 1);
//   scheduleSave();
//   renderEditorDrawer();
// }

// /* ---- Reference picker ---- */
// function renderReference(field, block, path){
//   const selected = getByPath(block.data, path) || [];
//   const coll = collections[field.collection] || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-2">${coll.map(item => {
//     const idx = selected.indexOf(item.id);
//     const isSel = idx >= 0;
//     return `<div class="flex items-center gap-3 p-2.5 rounded-lg border ${isSel?'border-primary bg-primary-50':'border-gray-200 bg-white'}">
//       <input type="checkbox" ${isSel?'checked':''} data-ref-toggle="${field.key}" data-ref-item="${item.id}" class="w-4 h-4 accent-primary cursor-pointer">
//       ${isSel ? `<span class="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">${idx+1}</span>` : `<span class="w-5 h-5 rounded-full border border-gray-300 flex-shrink-0"></span>`}
//       <span class="text-sm text-ink flex-1">${item.title[lang]}</span>
//       <span class="text-[10px] text-ink-quaternary font-mono">${item.id}</span>
//     </div>`;
//   }).join('')}</div>`;
// }

// /* ---- Project Tabs ---- */
// function renderProjectTabs(field, block, path){
//   const tabs = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-4">
//     ${tabs.map((tab, ti) => `
//       <div class="rounded-lg border border-gray-200 p-3 md:p-4 space-y-3 bg-gray-50/60">
//         <div class="flex items-center gap-2">
//           <span class="text-xs font-bold text-ink-tertiary">تبويب ${ti+1}</span>
//           <span class="text-[10px] text-ink-quaternary font-mono">id: ${tab.id}</span>
//           <button type="button" onclick="deleteProjectTab(${ti})" class="ms-auto touch-target w-10 h-10 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف التبويب" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
//           <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (عربي)</label><input type="text" data-path="data.${path}.${ti}.labelAr" value="${escapeAttr(tab.labelAr||'')}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs"></div>
//           <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (English)</label><input type="text" data-path="data.${path}.${ti}.labelEn" value="${escapeAttr(tab.labelEn||'')}" dir="ltr" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left"></div>
//         </div>
//         <div>
//           <label class="text-xs text-ink-secondary mb-1.5 block">المشاريع المعروضة + ترتيبها</label>
//           <div class="space-y-1.5">
//             ${collections.projects.map(p => {
//               const idx = tab.projectIds.indexOf(p.id);
//               const isSel = idx >= 0;
//               return `<div class="flex items-center gap-2 p-2 rounded-md border ${isSel?'border-primary bg-primary-50':'border-gray-200 bg-white'}">
//                 <input type="checkbox" ${isSel?'checked':''} data-tab-toggle="${ti}" data-tab-item="${p.id}" class="w-4 h-4 accent-primary cursor-pointer">
//                 ${isSel ? `<span class="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">${idx+1}</span>` : ''}
//                 <span class="text-xs text-ink">${p.title[lang]}</span>
//                 <span class="text-[9px] text-ink-quaternary font-mono ms-auto">${p.id}</span>
//               </div>`;
//             }).join('')}
//           </div>
//         </div>
//       </div>`).join('')}
//     <button type="button" onclick="addProjectTab()" class="w-full h-11 md:h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة تبويب جديد
//     </button>
//   </div>`;
// }

// function addProjectTab(){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block || !block.data.projectTabs) return;
//   block.data.projectTabs.push({ id: 'tab-' + Date.now(), labelAr: 'تبويب جديد', labelEn: 'New tab', projectIds: [] });
//   scheduleSave();
//   renderEditorDrawer();
// }

// function deleteProjectTab(ti){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block || !block.data.projectTabs) return;
//   block.data.projectTabs.splice(ti, 1);
//   scheduleSave();
//   renderEditorDrawer();
// }


















// /* =========================================================
//    COMPONENTS — EDITOR FIELDS (with full CRUD)
// ========================================================= */

// function renderField(field, block, path){
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   const value = getByPath(block.data, path);
//   const dataPath = `data.${path}` + (field.bilingual ? `.${lang}` : '');
//   let badge = '';
//   if (field.tab !== 'settings') {
//     badge = field.bilingual
//       ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-primary-50 text-primary font-medium">${lang==='ar'?'ع':'EN'}</span>`
//       : `<span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-ink-tertiary font-medium">مشترك</span>`;
//   }
//   const labelHtml = `<div class="flex items-center gap-2 text-sm font-medium text-ink mb-1.5">${field.label} ${badge}</div>`;
//   const displayVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
//   let control = '';
//   if (field.type === 'text') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'textarea') control = `<textarea data-path="${dataPath}" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 resize-y">${escapeHtml(displayVal)}</textarea>`;
//   else if (field.type === 'link') control = `<div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="link" class="w-3.5 h-3.5"></i></span><input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="https://..."></div>`;
//   else if (field.type === 'number') control = `<input type="number" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'icon') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left font-mono focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="IconName">`;
//   else if (field.type === 'image') control = renderImageField(dataPath, displayVal);
//   else if (field.type === 'imageList') control = renderImageList(block, path);
//   else if (field.type === 'repeat') control = `<div class="space-y-3">${renderRepeat(field, block, path)}</div>`;
//   else if (field.type === 'reference') control = renderReference(field, block, path);
//   else if (field.type === 'projectTabs') control = renderProjectTabs(field, block, path);
//   return `<div class="mb-4">${labelHtml}${control}</div>`;
// }

// function renderImageField(dataPath, val){
//   return `<div class="flex items-center gap-3">
//     <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
//       ${val ? `<img src="${escapeAttr(val)}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i data-lucide="image" class="w-6 h-6 text-gray-400"></i>`}
//     </div>
//     <div class="flex-1 space-y-2">
//       <input type="text" data-path="${dataPath}" value="${escapeAttr(val||'')}" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="/images/...">
//       <button type="button" onclick="showToast('اختر صورة من مكتبة الوسائط')" class="h-8 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="upload" class="w-3.5 h-3.5"></i> رفع صورة</button>
//     </div>
//   </div>`;
// }

// /* ---- Image List with add/delete/reorder ---- */
// function renderImageList(block, path){
//   const items = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-3">
//     ${items.map((item, i) => `
//       <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
//         <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
//           ${item.url ? `<img src="${escapeAttr(item.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i data-lucide="image" class="w-5 h-5 text-gray-400"></i>`}
//         </div>
//         <div class="flex-1 space-y-2">
//           <input type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url||'')}" dir="ltr" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left" placeholder="/images/...">
//           <input type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang]||'')}" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs" placeholder="نص بديل (${lang==='ar'?'عربي':'English'})">
//         </div>
//         <div class="flex flex-col gap-1">
//           <button type="button" onclick="moveListItem('${path}', ${i}, -1)" class="w-6 h-6 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''}><i data-lucide="chevron-up" class="w-3 h-3"></i></button>
//           <button type="button" onclick="moveListItem('${path}', ${i}, 1)" class="w-6 h-6 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===items.length-1?'disabled':''}><i data-lucide="chevron-down" class="w-3 h-3"></i></button>
//           <button type="button" onclick="deleteListItem('${path}', ${i})" class="w-6 h-6 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center"><i data-lucide="trash-2" class="w-3 h-3"></i></button>
//         </div>
//       </div>`).join('')}
//     <button type="button" onclick="addImageItem('${path}')" class="w-full h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة صورة
//     </button>
//   </div>`;
// }

// function addImageItem(path){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path) || [];
//   arr.push({ url:'', alt:{ ar:'', en:'' } });
//   scheduleSave();
//   renderEditorDrawer();
// }

// /* ---- Repeat with add/delete/reorder ---- */
// function renderRepeat(field, block, path){
//   const items = getByPath(block.data, path) || [];
//   return `${items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/60">
//       <div class="flex items-center justify-between">
//         <span class="text-xs font-bold text-ink-tertiary">${field.itemLabel || 'عنصر'} ${i+1}</span>
//         <div class="flex items-center gap-1">
//           <button type="button" onclick="moveListItem('${path}', ${i}, -1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''}><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
//           <button type="button" onclick="moveListItem('${path}', ${i}, 1)" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===items.length-1?'disabled':''}><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
//           <button type="button" onclick="deleteListItem('${path}', ${i})" class="w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//       </div>
//       ${field.itemFields.map(f => renderField(f, block, `${path}.${i}.${f.key}`)).join('')}
//     </div>`).join('')}
//     <button type="button" onclick="addRepeatItem('${path}')" class="w-full h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة ${field.itemLabel || 'عنصر'}
//     </button>`;
// }

// function findFieldInSchema(path){
//   const schema = DrawerState.schemasRef[DrawerState.current.blockId];
//   if (!schema) return null;
//   const parts = path.split('.');
//   let field = schema.fields.find(f => f.key === parts[0]);
//   for (let i = 1; i < parts.length; i++) {
//     if (field && field.itemFields) field = field.itemFields.find(f => f.key === parts[i]);
//   }
//   return field;
// }

// function addRepeatItem(path){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const field = findFieldInSchema(path);
//   if (!field || !field.itemFields) return;
//   const arr = getByPath(block.data, path) || [];
//   const newItem = {};
//   field.itemFields.forEach(f => {
//     if (f.bilingual) newItem[f.key] = { ar:'', en:'' };
//     else if (f.type === 'number') newItem[f.key] = 0;
//     else newItem[f.key] = '';
//   });
//   arr.push(newItem);
//   scheduleSave();
//   renderEditorDrawer();
// }

// /* ---- Shared list ops (used by both repeat and imageList) ---- */
// function moveListItem(path, idx, dir){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path);
//   if (!arr) return;
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= arr.length) return;
//   [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
//   scheduleSave();
//   renderEditorDrawer();
// }

// function deleteListItem(path, idx){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const arr = getByPath(block.data, path);
//   if (!arr) return;
//   arr.splice(idx, 1);
//   scheduleSave();
//   renderEditorDrawer();
// }

// /* ---- Reference picker ---- */
// function renderReference(field, block, path){
//   const selected = getByPath(block.data, path) || [];
//   const coll = collections[field.collection] || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-2">${coll.map(item => {
//     const idx = selected.indexOf(item.id);
//     const isSel = idx >= 0;
//     return `<div class="flex items-center gap-3 p-2.5 rounded-lg border ${isSel?'border-primary bg-primary-50':'border-gray-200 bg-white'}">
//       <input type="checkbox" ${isSel?'checked':''} data-ref-toggle="${field.key}" data-ref-item="${item.id}" class="w-4 h-4 accent-primary cursor-pointer">
//       ${isSel ? `<span class="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">${idx+1}</span>` : `<span class="w-5 h-5 rounded-full border border-gray-300 flex-shrink-0"></span>`}
//       <span class="text-sm text-ink flex-1">${item.title[lang]}</span>
//       <span class="text-[10px] text-ink-quaternary font-mono">${item.id}</span>
//     </div>`;
//   }).join('')}</div>`;
// }

// /* ---- Project Tabs with add/delete tab ---- */
// function renderProjectTabs(field, block, path){
//   const tabs = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-4">
//     ${tabs.map((tab, ti) => `
//       <div class="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/60">
//         <div class="flex items-center gap-2">
//           <span class="text-xs font-bold text-ink-tertiary">تبويب ${ti+1}</span>
//           <span class="text-[10px] text-ink-quaternary font-mono">id: ${tab.id}</span>
//           <button type="button" onclick="deleteProjectTab(${ti})" class="ms-auto w-7 h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف التبويب"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//         </div>
//         <div class="grid grid-cols-2 gap-3">
//           <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (عربي)</label><input type="text" data-path="data.${path}.${ti}.labelAr" value="${escapeAttr(tab.labelAr||'')}" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs"></div>
//           <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (English)</label><input type="text" data-path="data.${path}.${ti}.labelEn" value="${escapeAttr(tab.labelEn||'')}" dir="ltr" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left"></div>
//         </div>
//         <div>
//           <label class="text-xs text-ink-secondary mb-1.5 block">المشاريع المعروضة + ترتيبها</label>
//           <div class="space-y-1.5">
//             ${collections.projects.map(p => {
//               const idx = tab.projectIds.indexOf(p.id);
//               const isSel = idx >= 0;
//               return `<div class="flex items-center gap-2 p-2 rounded-md border ${isSel?'border-primary bg-primary-50':'border-gray-200 bg-white'}">
//                 <input type="checkbox" ${isSel?'checked':''} data-tab-toggle="${ti}" data-tab-item="${p.id}" class="w-4 h-4 accent-primary cursor-pointer">
//                 ${isSel ? `<span class="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">${idx+1}</span>` : ''}
//                 <span class="text-xs text-ink">${p.title[lang]}</span>
//                 <span class="text-[9px] text-ink-quaternary font-mono ms-auto">${p.id}</span>
//               </div>`;
//             }).join('')}
//           </div>
//         </div>
//       </div>`).join('')}
//     <button type="button" onclick="addProjectTab()" class="w-full h-9 rounded-lg border border-dashed border-gray-300 text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5">
//       <i data-lucide="plus" class="w-3.5 h-3.5"></i> إضافة تبويب جديد
//     </button>
//   </div>`;
// }

// function addProjectTab(){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block || !block.data.projectTabs) return;
//   block.data.projectTabs.push({ id: 'tab-' + Date.now(), labelAr: 'تبويب جديد', labelEn: 'New tab', projectIds: [] });
//   scheduleSave();
//   renderEditorDrawer();
// }

// function deleteProjectTab(ti){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block || !block.data.projectTabs) return;
//   block.data.projectTabs.splice(ti, 1);
//   scheduleSave();
//   renderEditorDrawer();
// }















// /* =========================================================
//    COMPONENTS — EDITOR FIELDS
// ========================================================= */

// function renderField(field, block, path){
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   const value = getByPath(block.data, path);
//   const dataPath = `data.${path}` + (field.bilingual ? `.${lang}` : '');
//   let badge = '';
//   if (field.tab !== 'settings') {
//     badge = field.bilingual
//       ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-primary-50 text-primary font-medium">${lang==='ar'?'ع':'EN'}</span>`
//       : `<span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-ink-tertiary font-medium">مشترك</span>`;
//   }
//   const labelHtml = `<div class="flex items-center gap-2 text-sm font-medium text-ink mb-1.5">${field.label} ${badge}</div>`;
//   const displayVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
//   let control = '';
//   if (field.type === 'text') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'textarea') control = `<textarea data-path="${dataPath}" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 resize-y">${escapeHtml(displayVal)}</textarea>`;
//   else if (field.type === 'link') control = `<div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="link" class="w-3.5 h-3.5"></i></span><input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="https://..."></div>`;
//   else if (field.type === 'number') control = `<input type="number" data-path="${dataPath}" value="${escapeAttr(displayVal)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">`;
//   else if (field.type === 'icon') control = `<input type="text" data-path="${dataPath}" value="${escapeAttr(displayVal)}" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left font-mono focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="IconName">`;
//   else if (field.type === 'image') control = renderImageField(dataPath, displayVal);
//   else if (field.type === 'imageList') control = renderImageList(block, path);
//   else if (field.type === 'repeat') control = `<div class="space-y-3">${renderRepeat(field, block, path)}</div>`;
//   else if (field.type === 'reference') control = renderReference(field, block, path);
//   else if (field.type === 'projectTabs') control = renderProjectTabs(field, block, path);
//   return `<div class="mb-4">${labelHtml}${control}</div>`;
// }

// function renderImageField(dataPath, val){
//   return `<div class="flex items-center gap-3">
//     <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
//       ${val ? `<img src="${escapeAttr(val)}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i data-lucide="image" class="w-6 h-6 text-gray-400"></i>`}
//     </div>
//     <div class="flex-1 space-y-2">
//       <input type="text" data-path="${dataPath}" value="${escapeAttr(val||'')}" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="/images/...">
//       <button type="button" onclick="showToast('اختر صورة من مكتبة الوسائط')" class="h-8 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="upload" class="w-3.5 h-3.5"></i> رفع صورة</button>
//     </div>
//   </div>`;
// }

// function renderImageList(block, path){
//   const items = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-3">${items.map((item, i) => `
//     <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
//       <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
//         ${item.url ? `<img src="${escapeAttr(item.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">` : `<i data-lucide="image" class="w-5 h-5 text-gray-400"></i>`}
//       </div>
//       <div class="flex-1 space-y-2">
//         <input type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url||'')}" dir="ltr" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left" placeholder="/images/...">
//         <input type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang]||'')}" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs" placeholder="نص بديل (${lang==='ar'?'عربي':'English'})">
//       </div>
//       <span class="text-[10px] font-bold text-ink-quaternary mt-1">${i+1}</span>
//     </div>`).join('')}</div>`;
// }

// function renderRepeat(field, block, path){
//   const items = getByPath(block.data, path) || [];
//   return items.map((item, i) => `
//     <div class="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/60">
//       <div class="flex items-center justify-between"><span class="text-xs font-bold text-ink-tertiary">${field.itemLabel || 'عنصر'} ${i+1}</span><span class="text-[10px] text-ink-quaternary font-mono">#${i+1}</span></div>
//       ${field.itemFields.map(f => renderField(f, block, `${path}.${i}.${f.key}`)).join('')}
//     </div>`).join('');
// }

// function renderReference(field, block, path){
//   const selected = getByPath(block.data, path) || [];
//   const coll = collections[field.collection] || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-2">${coll.map(item => {
//     const idx = selected.indexOf(item.id);
//     const isSel = idx >= 0;
//     return `<div class="flex items-center gap-3 p-2.5 rounded-lg border ${isSel?'border-primary bg-primary-50':'border-gray-200 bg-white'}">
//       <input type="checkbox" ${isSel?'checked':''} data-ref-toggle="${field.key}" data-ref-item="${item.id}" class="w-4 h-4 accent-primary cursor-pointer">
//       ${isSel ? `<span class="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">${idx+1}</span>` : `<span class="w-5 h-5 rounded-full border border-gray-300 flex-shrink-0"></span>`}
//       <span class="text-sm text-ink flex-1">${item.title[lang]}</span>
//       <span class="text-[10px] text-ink-quaternary font-mono">${item.id}</span>
//     </div>`;
//   }).join('')}</div>`;
// }

// function renderProjectTabs(field, block, path){
//   const tabs = getByPath(block.data, path) || [];
//   const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
//   return `<div class="space-y-4">${tabs.map((tab, ti) => `
//     <div class="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/60">
//       <div class="flex items-center gap-2"><span class="text-xs font-bold text-ink-tertiary">تبويب ${ti+1}</span><span class="text-[10px] text-ink-quaternary font-mono">id: ${tab.id}</span></div>
//       <div class="grid grid-cols-2 gap-3">
//         <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (عربي)</label><input type="text" data-path="data.${path}.${ti}.labelAr" value="${escapeAttr(tab.labelAr||'')}" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs"></div>
//         <div><label class="text-xs text-ink-secondary mb-1 block">الاسم (English)</label><input type="text" data-path="data.${path}.${ti}.labelEn" value="${escapeAttr(tab.labelEn||'')}" dir="ltr" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 bg-white text-xs text-left"></div>
//       </div>
//       <div>
//         <label class="text-xs text-ink-secondary mb-1.5 block">المشاريع المعروضة + ترتيبها</label>
//         <div class="space-y-1.5">
//           ${collections.projects.map(p => {
//             const idx = tab.projectIds.indexOf(p.id);
//             const isSel = idx >= 0;
//             return `<div class="flex items-center gap-2 p-2 rounded-md border ${isSel?'border-primary bg-primary-50':'border-gray-200 bg-white'}">
//               <input type="checkbox" ${isSel?'checked':''} data-tab-toggle="${ti}" data-tab-item="${p.id}" class="w-4 h-4 accent-primary cursor-pointer">
//               ${isSel ? `<span class="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">${idx+1}</span>` : ''}
//               <span class="text-xs text-ink">${p.title[lang]}</span>
//               <span class="text-[9px] text-ink-quaternary font-mono ms-auto">${p.id}</span>
//             </div>`;
//           }).join('')}
//         </div>
//       </div>
//     </div>`).join('')}</div>`;
// }