/* =========================================================
   COMPONENTS — EDITOR FIELDS
   الصور: خانات ثابتة — تُغيَّر فقط من المكتبة أو رفع.
   ممنوع إضافة/حذف صور.
========================================================= */

function _fdId(dataPath) {
  return 'f-' + String(dataPath).replace(/[^a-zA-Z0-9_-]/g, '-');
}

function _fieldAttrs(field, dataPath, lang, hasError, describedBy) {
  const attrs = [
    `id="${_fdId(dataPath)}"`,
    `data-path="${escapeAttr(dataPath)}"`,
    `class="field-input${field.type === 'textarea' ? (field.rows && field.rows >= 8 ? ' field-input-lg' : '') : ''}"`,
    hasError ? 'aria-invalid="true"' : '',
    describedBy ? `aria-describedby="${describedBy}"` : '',
    field.required ? 'required' : '',
  ];
  if (field.placeholder) attrs.push(`placeholder="${escapeAttr(field.placeholder)}"`);
  if (field.maxLength) attrs.push(`maxlength="${field.maxLength}"`);
  return attrs.filter(Boolean).join(' ');
}

function _fieldHelpAndError(field, errorKey) {
  const err = (DrawerState.errors || {})[errorKey] || '';
  const helpId = 'h-' + String(errorKey).replace(/[^a-zA-Z0-9_-]/g, '-');
  const errId = 'e-' + String(errorKey).replace(/[^a-zA-Z0-9_-]/g, '-');
  const help = field.help ? `<div class="field-help" id="${helpId}"><i data-lucide="info" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(field.help)}</span></div>` : '';
  const errHtml = err ? `<div class="field-error" id="${errId}" role="alert"><i data-lucide="alert-circle" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(err)}</span></div>` : '';
  return { err, help, errHtml, helpId, errId, describedBy: [field.help ? helpId : '', err ? errId : ''].filter(Boolean).join(' ') || null };
}

function _fieldLabel(field, dataPath, lang, badge, opts) {
  const o = opts || {};
  const label = o.labelOverride || field.label;
  const req = field.required
    ? `<span class="field-required" aria-hidden="true">*</span><span class="sr-only">(حقل مطلوب)</span>`
    : (o.showOptional ? `<span class="field-optional">اختياري</span>` : '');
  return `<label class="field-label" for="${_fdId(dataPath)}">${escapeHtml(label)} ${req} ${badge}</label>`;
}

function _bilingualBadge(lang, field) {
  if (field.tab === 'settings') return '';
  return field.bilingual
    ? `<span class="field-tag ${lang === 'ar' ? 'field-tag-ar' : 'field-tag-en'}">${lang === 'ar' ? 'ع' : 'EN'}</span>`
    : `<span class="field-tag field-tag-shared">مشترك</span>`;
}

function _renderControl(field, dataPath, displayVal, lang, opts) {
  const o = opts || {};
  const { describedBy, hasError } = o;
  const a = _fieldAttrs(field, dataPath, lang, hasError, describedBy);
  if (field.type === 'text') {
    const type = field.inputType || 'text';
    return `<input type="${type}" ${a} value="${escapeAttr(displayVal)}" autocomplete="off"${field.inputMode ? ` inputmode="${field.inputMode}"` : ''}${field.maxLength ? ` data-maxlength="${field.maxLength}"` : ''}>`;
  }
  if (field.type === 'textarea') {
    const dir = lang === 'en' ? ' dir="ltr"' : '';
    return `<textarea ${a} rows="${field.rows || 3}"${dir}>${escapeHtml(displayVal)}</textarea>`;
  }
  if (field.type === 'link') {
    return `<div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary pointer-events-none"><i data-lucide="link" class="w-3.5 h-3.5"></i></span><input type="text" ${a.replace('class="field-input', 'class="field-input pr-9')} dir="ltr" value="${escapeAttr(displayVal)}" inputmode="url" autocomplete="off" placeholder="${escapeAttr(field.placeholder || 'https://...')}"></div>`;
  }
  if (field.type === 'number') {
    return `<input type="number" ${a} value="${escapeAttr(displayVal)}"${field.min !== undefined ? ` min="${field.min}"` : ''}${field.max !== undefined ? ` max="${field.max}"` : ''} step="${field.step || 1}" inputmode="decimal">`;
  }
  if (field.type === 'icon') {
    const iconName = String(displayVal || '').trim();
    return `<div class="flex items-center gap-2">
      <span class="w-11 h-11 md:w-[42px] md:h-[42px] rounded-lg border border-gray-200 bg-gray-50 text-ink-secondary flex items-center justify-center flex-shrink-0" aria-hidden="true"><i data-lucide="${iconName || 'circle-help'}" class="w-5 h-5"></i></span>
      <input type="text" ${a} dir="ltr" value="${escapeAttr(displayVal)}" spellcheck="false" style="font-family:ui-monospace,monospace">
    </div>`;
  }
  if (field.type === 'boolean') {
    return `<label class="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 min-h-[44px] cursor-pointer">
      <input type="checkbox" id="${_fdId(dataPath)}" data-path="${escapeAttr(dataPath)}" ${displayVal ? 'checked' : ''} class="w-5 h-5 accent-primary cursor-pointer"${describedBy ? ` aria-describedby="${describedBy}"` : ''}>
      <span class="text-sm text-ink">${escapeHtml(field.onLabel || field.label || 'مفعّل')}</span>
    </label>`;
  }
  if (field.type === 'select') {
    let options = field.options;
    if (field.optionsFrom === 'productCategories') {
      options = (typeof productCategories !== 'undefined' ? productCategories : []).map(c => ({ value: c.id, label: c.name?.ar || c.id }));
    }
    options = options || [];
    const selVal = displayVal === null || displayVal === undefined ? '' : String(displayVal);
    return `<select ${a}>${options.map(op => `<option value="${escapeAttr(op.value)}" ${selVal === String(op.value) ? 'selected' : ''}>${escapeHtml(op.label)}</option>`).join('')}</select>`;
  }
  return '';
}

function renderField(field, block, path) {
  const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
  const value = getByPath(block.data, path);
  const isSettings = field.tab === 'settings';

  /* Settings-tab bilingual fields: render AR + EN side by side (fixes unreachable EN copy) */
  if (isSettings && field.bilingual && (field.type === 'text' || field.type === 'textarea' || field.type === 'link')) {
    const pair = renderBilingualPair(field, block, path);
    return `<div class="mb-4">${pair}</div>`;
  }

  const dataPath = `data.${path}` + (field.bilingual ? `.${lang}` : '');
  const displayVal = field.bilingual ? (value?.[lang] ?? '') : (value ?? '');
  const errKey = path + (field.bilingual ? `.${lang}` : '');
  const fe = _fieldHelpAndError(field, errKey);
  const badge = _bilingualBadge(lang, field);
  const labelHtml = field.type === 'boolean' ? '' : _fieldLabel(field, dataPath, lang, badge);

  let control = '';
  if (field.type === 'repeat') control = `<div class="space-y-3">${renderRepeat(field, block, path)}</div>`;
  else if (field.type === 'reference') control = renderReference(field, block, path);
  else if (field.type === 'projectTabs') control = renderProjectTabs(field, block, path);
  else if (field.type === 'imageList') control = renderImageList(block, path);
  else if (field.type === 'image') control = renderImageField(dataPath, displayVal, field, fe.describedBy, fe.err) + fe.errHtml;
  else if (field.type === 'select') {
    let options = field.options;
    if (field.optionsFrom === 'productCategories') {
      options = (typeof productCategories !== 'undefined' ? productCategories : []).map(c => ({ value: c.id, label: c.name?.ar || c.id }));
    }
    options = options || [];
    const selVal = displayVal === null || displayVal === undefined ? '' : String(displayVal);
    const placeholderOpt = field.placeholder ? `<option value="" ${selVal === '' ? 'selected' : ''} disabled>${escapeHtml(field.placeholder)}</option>` : '';
    control = `<select ${_fieldAttrs(field, dataPath, lang, !!fe.err, fe.describedBy)}>${placeholderOpt}${options.map(o => `<option value="${escapeAttr(o.value)}" ${selVal === String(o.value) ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}</select>` + fe.errHtml;
  } else if (field.type === 'boolean') {
    control = _renderControl(field, dataPath, displayVal, lang, { describedBy: fe.describedBy, hasError: !!fe.err }) + fe.errHtml;
  } else {
    control = _renderControl(field, dataPath, displayVal, lang, { describedBy: fe.describedBy, hasError: !!fe.err }) + fe.errHtml;
  }

  return `<div class="mb-4" data-field-key="${escapeAttr(path)}">${labelHtml}${control}${fe.help}</div>`;
}

/* Bilingual pair used for settings-tab bilingual fields */
function renderBilingualPair(field, block, path) {
  const value = getByPath(block.data, path);
  const errBase = path;
  const cols = ['ar', 'en'].map(lang => {
    const dp = `data.${path}.${lang}`;
    const val = typeof value === 'string' ? (lang === 'ar' ? value : '') : (value?.[lang] ?? '');
    const errKey = `${errBase}.${lang}`;
    const fe = _fieldHelpAndError(field, errKey);
    const badge = `<span class="field-tag ${lang === 'ar' ? 'field-tag-ar' : 'field-tag-en'}">${lang === 'ar' ? 'ع' : 'EN'}</span>`;
    const label = `<label class="field-label" for="${_fdId(dp)}">${escapeHtml(field.label)} ${badge}${field.required && lang === 'ar' ? ' <span class="field-required" aria-hidden="true">*</span>' : ''}</label>`;
    let ctrl;
    if (field.type === 'textarea') {
      ctrl = `<textarea ${_fieldAttrs(field, dp, lang, !!fe.err, fe.describedBy)} rows="${field.rows || 2}"${lang === 'en' ? ' dir="ltr"' : ''}>${escapeHtml(val)}</textarea>`;
    } else if (field.type === 'link') {
      ctrl = `<input type="text" ${_fieldAttrs(field, dp, lang, !!fe.err, fe.describedBy)} dir="ltr" value="${escapeAttr(val)}" inputmode="url">`;
    } else {
      ctrl = `<input type="text" ${_fieldAttrs(field, dp, lang, !!fe.err, fe.describedBy)}${lang === 'en' ? ' dir="ltr"' : ''} value="${escapeAttr(val)}">`;
    }
    return `<div class="min-w-0">${label}${ctrl}${fe.errHtml}</div>`;
  }).join('');
  const helpId = 'h-' + String(path).replace(/[^a-zA-Z0-9_-]/g, '-');
  const help = field.help ? `<div class="field-help" id="${helpId}"><i data-lucide="info" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(field.help)}</span></div>` : '';
  return `<div class="mb-1" data-field-key="${escapeAttr(path)}">
    <div class="field-label !mb-2">${escapeHtml(field.label)} <span class="field-tag field-tag-shared">عربي / English</span>${field.required ? '<span class="field-required" aria-hidden="true">*</span>' : ''}</div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${cols}</div>
    ${help}
  </div>`;
}

/* ---- صورة واحدة: عرض + اختيار/تغيير + إزالة ---- */
function renderImageField(dataPath, val, field, describedBy, err) {
  const f = field || {};
  return `<div class="rounded-xl border ${err ? 'border-error' : 'border-gray-200'} bg-gray-50/60 p-3">
    <div class="flex items-start gap-3">
      <div class="w-24 h-24 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
        ${val ? imgTag(val, '', 'w-full h-full object-cover') : `<div class="text-center text-ink-tertiary"><i data-lucide="image" class="w-6 h-6 mx-auto mb-1"></i><span class="text-[10px]">لا توجد صورة</span></div>`}
      </div>
      <div class="flex-1 min-w-0 space-y-2">
        <label class="sr-only" for="${_fdId(dataPath)}">${escapeHtml(f.label || 'مسار الصورة')}</label>
        <input type="text" id="${_fdId(dataPath)}" data-path="${escapeAttr(dataPath)}" value="${escapeAttr(val || '')}" dir="ltr" class="field-input" placeholder="${escapeAttr(f.placeholder || 'assets/img/...')}"${describedBy ? ` aria-describedby="${describedBy}"` : ''}${err ? ' aria-invalid="true"' : ''}>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" onclick="openImagePicker('${escapeAttr(dataPath)}', '${escapeAttr(val || '')}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> ${val ? 'تغيير الصورة' : 'اختيار صورة'}</button>
          ${val ? `<button type="button" onclick="clearDrawerImage('${escapeAttr(dataPath)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-error hover:bg-error-50 flex items-center gap-1.5"><i data-lucide="x" class="w-3.5 h-3.5"></i> إزالة</button>` : ''}
        </div>
      </div>
    </div>
  </div>`;
}

function clearDrawerImage(dataPath) {
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  setByPath(block, dataPath, '');
  DrawerState.dirty = true;
  scheduleSave();
  renderEditorDrawer();
}

/* ---- قائمة صور: خانات ثابتة — كل واحدة «تغيير الصورة» فقط ---- */
function renderImageList(block, path) {
  const items = getByPath(block.data, path) || [];
  const lang = DrawerState.current.tab === 'en' ? 'en' : 'ar';
  if (!items.length) {
    return `<div class="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-center text-xs text-ink-tertiary">لا توجد صور. ${DrawerState.isSingleMode ? '' : 'أضف عنصراً أولاً.'}</div>`;
  }
  return `<div class="space-y-3">
    ${items.map((item, i) => `
      <div class="flex items-start gap-3 rounded-lg border border-gray-200 p-3 bg-gray-50/60">
        <div class="w-16 h-16 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
          ${item.url ? imgTag(item.url, '', 'w-full h-full object-cover') : `<i data-lucide="image" class="w-5 h-5 text-ink-tertiary"></i>`}
        </div>
        <div class="flex-1 min-w-0 space-y-2">
          <div class="text-[11px] font-bold text-ink-tertiary">صورة ${i + 1}${i === 0 ? ' — الرئيسية' : ''}</div>
          <label class="sr-only" for="img-${i}-url">رابط الصورة ${i + 1}</label>
          <input id="img-${i}-url" type="text" data-path="data.${path}.${i}.url" value="${escapeAttr(item.url || '')}" dir="ltr" class="field-input !min-h-[36px] md:!min-h-[34px] !text-xs !py-1.5" placeholder="assets/img/...">
          <label class="sr-only" for="img-${i}-alt">النص البديل ${i + 1}</label>
          <input id="img-${i}-alt" type="text" data-path="data.${path}.${i}.alt.${lang}" value="${escapeAttr(item.alt?.[lang] || '')}" class="field-input !min-h-[36px] md:!min-h-[34px] !text-xs !py-1.5" placeholder="نص بديل (${lang === 'ar' ? 'عربي' : 'English'})">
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