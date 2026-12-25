/* =========================================================
   COMPONENTS — EDITOR DRAWER
   1440px: عمودين (فورم + معاينة حية وسجل تغييرات)
   + تحذير التغييرات غير المحفوظة + نشر/مسودة
========================================================= */

const DrawerState = {
  current: { blockId: null, tab: 'ar' },
  blocksRef: null, schemasRef: null, onSave: null, validate: null, dirty: false, errors: {}, saving: false, isSingleMode: false, originalItem: null
};

function mountDrawerDom() {
  if (document.getElementById('drawer')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="drawer" class="fixed inset-0 z-50 hidden">
      <div id="drawerBackdrop" class="drawer-backdrop" data-overlay-backdrop></div>
      <div id="drawerPanel" class="drawer-panel">
        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="pencil" class="w-4 h-4"></i></div>
            <div class="min-w-0"><div id="editorTitle" class="font-bold text-ink truncate">—</div><div id="editorSub" class="text-[11px] text-ink-quaternary font-mono truncate">—</div></div>
          </div>
          <div class="flex items-center gap-2">
            <button id="drawerPublishBtn" onclick="toggleCurrentBlockStatus()" class="touch-target h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary hidden sm:inline-flex items-center gap-1.5">نشر</button>
            <button id="drawerCloseBtn" onclick="closeEditorDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق المحرر"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
        </div>
        <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto" role="tablist" aria-label="أقسام المحرر">
          <button type="button" role="tab" aria-selected="true" class="editor-tab active px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="ar">العربية</button>
          <button type="button" role="tab" aria-selected="false" class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="en">English</button>
          <button type="button" role="tab" aria-selected="false" class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="settings">إعدادات القسم</button>
        </div>

        <div class="flex-1 overflow-hidden">
          <div class="h-full overflow-y-auto" id="editorScroll">
            <div class="xl:grid xl:grid-cols-12 h-full">
              <div id="editorBody" class="xl:col-span-7 p-4 md:p-6 xl:border-l xl:border-gray-200" tabindex="-1"></div>
              <aside id="editorSide" class="hidden xl:block xl:col-span-5 p-6 bg-gray-50/60 overflow-y-auto space-y-5"></aside>
            </div>
          </div>
        </div>

        <div class="min-h-16 py-2.5 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span id="drawerDirtyNote" class="hidden items-center gap-1.5 text-xs font-medium text-warning whitespace-nowrap"><span class="w-2 h-2 rounded-full bg-warning inline-block"></span> تغييرات غير محفوظة</span>
            <span id="drawerSaveHint" class="hidden lg:inline-flex items-center gap-1 text-[11px] text-ink-tertiary whitespace-nowrap"><kbd class="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded font-mono text-[10px]">Ctrl</kbd>+<kbd class="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded font-mono text-[10px]">S</kbd> للحفظ</span>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <button type="button" id="drawerCancelBtn" onclick="closeEditorDrawer()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
            <button type="button" id="drawerSaveBtn" onclick="saveDrawerChanges()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-wait">
              <span id="drawerSaveSpinner" class="btn-spinner hidden" aria-hidden="true"></span>
              <i data-lucide="save" id="drawerSaveIcon" class="w-4 h-4"></i>
              <span id="drawerSaveLabel">حفظ التغييرات</span>
            </button>
          </div>
        </div>
      </div>
    </div>`);
  refreshIcons();
}

function _drawerClone(v) {
  try { return JSON.parse(JSON.stringify(v)); } catch (_) { return v; }
}

function _drawerDisplayTitle(item, title) {
  return title || (item && ((item.title && (item.title.ar || item.title.en)) || (item.name && (item.name.ar || item.name.en)))) || '_';
}

function openEditorDrawer({ blockId, blocks, schemas, onSave, item, schema, title, subtitle, validate }) {
  mountDrawerDom();
  DrawerState.dirty = false;
  DrawerState.errors = {};
  DrawerState.saving = false;
  DrawerState.originalItem = null;
  DrawerState.validate = null;

  if (item !== undefined && schema) {
    /* Single-item working-copy mode: edits stay on a clone until explicit save */
    const wrapper = {
      id: '_item_',
      labelAr: _drawerDisplayTitle(item, title),
      labelEn: subtitle || (item.title && item.title.en) || (item.name && item.name.en) || '',
      anchor: '',
      data: _drawerClone(item),
    };
    DrawerState.blocksRef = [wrapper];
    DrawerState.schemasRef = { '_item_': schema };
    DrawerState.current.blockId = '_item_';
    DrawerState.isSingleMode = true;
    DrawerState.originalItem = item;
    DrawerState.validate = typeof validate === 'function' ? validate : null;
    DrawerState.onSave = onSave || (() => {
      _applyWorkingCopyToOriginal();
      if (saveAll() === false) { showToast('تعذّر الحفظ — تحقق من مساحة التخزين في المتصفح'); return; }
      closeEditorDrawer(true);
      showToast('تم حفظ التغييرات');
    });
  } else {
    /* List/block mode */
    DrawerState.blocksRef = blocks;
    DrawerState.schemasRef = schemas;
    DrawerState.current.blockId = blockId;
    DrawerState.isSingleMode = false;
    DrawerState.onSave = onSave || (() => { saveAll(); });
  }

  DrawerState.current.tab = 'ar';

  const root = document.getElementById('drawer');
  const panel = document.getElementById('drawerPanel');
  const backdrop = document.getElementById('drawerBackdrop');
  if (!root) return;
  root.style.pointerEvents = '';
  root.classList.remove('hidden');
  renderEditorDrawer();
  updateDrawerFooter();

  const finishClose = () => _finishEditorDrawerClose();
  if (window.OverlayManager) {
    OverlayManager.open({
      id: 'drawer',
      type: 'dialog',
      root,
      panel,
      labelledBy: 'editorTitle',
      describedBy: 'editorSub',
      initialFocus: () => document.querySelector('#editorBody input:not([type="hidden"]):not([disabled]), #editorBody textarea:not([disabled]), #editorBody select:not([disabled]), #editorBody button:not([disabled]), #drawerCloseBtn'),
      isDirty: () => !!DrawerState.dirty,
      dismissible: true,
      closeOnBackdrop: true,
      unsaved: {
        title: 'توجد تغييرات غير محفوظة',
        message: 'هل تريد إغلاق المحرر وفقدان التعديلات غير المحفوظة؟',
        confirmLabel: 'إغلاق بدون حفظ',
        cancelLabel: 'متابعة التعديل',
      },
      onClose: finishClose,
    });
  }
  requestAnimationFrame(() => {
    if (panel) panel.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
  });
}

function openItemEditor({ item, schema, title, subtitle, onSave, validate }) {
  openEditorDrawer({ item, schema, title, subtitle, onSave, validate });
}

function updateDrawerFooter() {
  const note = document.getElementById('drawerDirtyNote');
  if (note) {
    note.classList.toggle('hidden', !DrawerState.dirty);
    note.classList.toggle('inline-flex', !!DrawerState.dirty);
  }
  const btn = document.getElementById('drawerSaveBtn');
  const spinner = document.getElementById('drawerSaveSpinner');
  const icon = document.getElementById('drawerSaveIcon');
  const label = document.getElementById('drawerSaveLabel');
  const cancel = document.getElementById('drawerCancelBtn');
  if (btn) btn.disabled = !!DrawerState.saving;
  if (spinner) spinner.classList.toggle('hidden', !DrawerState.saving);
  if (icon) icon.classList.toggle('hidden', !!DrawerState.saving);
  if (label) label.textContent = DrawerState.saving ? 'جارٍ الحفظ...' : (DrawerState.isSingleMode ? 'حفظ التغييرات' : 'حفظ التغييرات');
  if (cancel) cancel.disabled = !!DrawerState.saving;
}

let _drawerHideTimer = null;

function closeEditorDrawer(force = false) {
  if (!window.OverlayManager || !OverlayManager.isOpen('drawer')) {
    _finishEditorDrawerClose();
    return;
  }
  if (force) OverlayManager.close('drawer');
  else OverlayManager.requestClose('drawer');
}

function _finishEditorDrawerClose() {
  DrawerState.dirty = false;
  DrawerState.errors = {};
  DrawerState.saving = false;
  DrawerState.originalItem = null;
  DrawerState.validate = null;
  const d = document.getElementById('drawer');
  if (!d) return;
  d.style.pointerEvents = 'none';
  const panel = document.getElementById('drawerPanel');
  const backdrop = document.getElementById('drawerBackdrop');
  if (panel) panel.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  updateDrawerFooter();
  if (_drawerHideTimer) clearTimeout(_drawerHideTimer);
  _drawerHideTimer = setTimeout(() => {
    _drawerHideTimer = null;
    if (!OverlayManager.isOpen('drawer')) d.classList.add('hidden');
  }, 300);
}

/* ---------- Validation ---------- */
function _isEmptyVal(v) {
  return v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
}

function validateDrawerItem() {
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  const schema = DrawerState.schemasRef?.[DrawerState.current.blockId];
  const errors = {};
  if (!block || !schema) return errors;
  const data = block.data || {};
  const langName = l => (l === 'ar' ? 'العربية' : 'الإنجليزية');

  const checkValue = (field, value, errKey) => {
    if (_isEmptyVal(value) || errors[errKey]) return;
    const str = String(value).trim();
    if (field.type === 'number') {
      const num = Number(str);
      if (Number.isNaN(num)) { errors[errKey] = `«${field.label}» يجب أن يكون رقماً`; return; }
      if (field.min !== undefined && num < field.min) { errors[errKey] = `«${field.label}» يجب ألا يقل عن ${field.min}`; return; }
      if (field.max !== undefined && num > field.max) { errors[errKey] = `«${field.label}» يجب ألا يزيد عن ${field.max}`; return; }
    }
    if (field.inputType === 'email' || /(^|\.)email$/.test(field.key)) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) { errors[errKey] = 'صيغة البريد الإلكتروني غير صحيحة'; return; }
    }
    if (field.inputType === 'date' || /At$/.test(field.key) && field.type === 'text') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(str) || Number.isNaN(new Date(str + 'T00:00:00').getTime())) { errors[errKey] = 'أدخل تاريخاً صحيحاً بصيغة YYYY-MM-DD'; return; }
    }
    if (field.type === 'link' || /(^|\.)(website|mapUrl)$/.test(field.key)) {
      const pat = field.pattern || '^(https?:\\/\\/|\\/|#|mailto:|tel:)';
      if (!new RegExp(pat).test(str)) { errors[errKey] = field.patternMessage || 'أدخل رابطاً صحيحاً يبدأ بـ https://'; return; }
    } else if (field.key === 'slug' || /\.slug$/.test(field.key)) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(str)) { errors[errKey] = 'الرابط (Slug) يقبل الحروف الإنجليزية الصغيرة والأرقام والشرطات فقط'; return; }
      if (field.pattern && !new RegExp(field.pattern).test(str)) { errors[errKey] = field.patternMessage || 'صيغة الحقل غير صحيحة'; return; }
    } else if (field.pattern) {
      if (!new RegExp(field.pattern).test(str)) { errors[errKey] = field.patternMessage || 'صيغة الحقل غير صحيحة'; }
    }
  };

  (schema.fields || []).forEach(field => {
    if (field.type === 'repeat' || field.type === 'imageList' || field.type === 'reference' || field.type === 'projectTabs' || field.type === 'image' || field.type === 'boolean') return;
    const val = getByPath(data, field.key);
    if (field.bilingual) {
      const get = l => (val && typeof val === 'object' ? val[l] : (l === 'ar' ? val : ''));
      if (field.required) {
        if (field.requireBoth) {
          ['ar', 'en'].forEach(l => {
            if (_isEmptyVal(get(l))) errors[`${field.key}.${l}`] = field.requiredMessage || `«${field.label}» مطلوب باللغة ${langName(l)}`;
          });
        } else if (_isEmptyVal(get('ar')) && _isEmptyVal(get('en'))) {
          errors[`${field.key}.ar`] = field.requiredMessage || `«${field.label}» مطلوب`;
        }
      }
      ['ar', 'en'].forEach(l => checkValue(field, get(l), `${field.key}.${l}`));
    } else {
      if (field.required && _isEmptyVal(val)) errors[field.key] = field.requiredMessage || `«${field.label}» مطلوب`;
      checkValue(field, val, field.key);
    }
  });

  if (typeof DrawerState.validate === 'function') {
    try {
      const custom = DrawerState.validate(data) || {};
      Object.keys(custom).forEach(k => { if (!errors[k] && custom[k]) errors[k] = custom[k]; });
    } catch (err) { console.error('Drawer validate error:', err); }
  }
  return errors;
}

function focusFirstDrawerError(errors) {
  const keys = Object.keys(errors || {});
  if (!keys.length) return;
  const firstKey = keys[0];
  const schema = DrawerState.schemasRef?.[DrawerState.current.blockId];
  const field = schema?.fields?.find(f => firstKey === f.key || firstKey.startsWith(f.key + '.'));
  let tab = null;
  if (field) {
    if (field.tab === 'settings') tab = 'settings';
    else if (firstKey.endsWith('.en')) tab = 'en';
    else if (field.bilingual) tab = 'ar';
  }
  if (tab && DrawerState.current.tab !== tab) {
    DrawerState.current.tab = tab;
    renderEditorDrawer();
  }
  const input = document.getElementById(_fdId('data.' + firstKey)) || document.querySelector('#editorBody [aria-invalid="true"]');
  if (input) {
    try { input.scrollIntoView({ block: 'center' }); } catch (_) {}
    try { input.focus({ preventScroll: true }); } catch (_) {}
  }
}

function _normalizeNumericFields(data) {
  const schema = DrawerState.schemasRef?.[DrawerState.current.blockId];
  if (!schema) return;
  const walk = (fields, base) => {
    (fields || []).forEach(f => {
      const p = base ? `${base}.${f.key}` : f.key;
      if (f.type === 'repeat' && f.itemFields) {
        const arr = getByPath(data, p) || [];
        arr.forEach((_, i) => walk(f.itemFields, `${p}.${i}`));
      } else if (f.type === 'number') {
        const v = getByPath(data, p);
        if (typeof v === 'string' && v.trim() !== '' && !Number.isNaN(Number(v))) setByPath(data, p, Number(v));
      }
    });
  };
  walk(schema.fields, '');
}

function _applyWorkingCopyToOriginal() {
  const original = DrawerState.originalItem;
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  if (!original || !block || !block.data) return;
  Object.keys(original).forEach(k => { if (!(k in block.data)) delete original[k]; });
  Object.assign(original, block.data);
}

/* ---------- Dirty state + live preview ---------- */
let _drawerPreviewTimer = null;
function _scheduleDrawerPreview() {
  if (_drawerPreviewTimer) clearTimeout(_drawerPreviewTimer);
  _drawerPreviewTimer = setTimeout(() => {
    _drawerPreviewTimer = null;
    const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
    const schema = DrawerState.schemasRef?.[DrawerState.current.blockId];
    if (block && schema && document.getElementById('drawer') && !document.getElementById('drawer').classList.contains('hidden')) {
      renderEditorSide(block, schema);
      refreshIcons();
    }
  }, 160);
}

function renderEditorSide(block, schema) {
  const side = document.getElementById('editorSide');
  if (!side) return;
  const itemLogs = (window.changeLog || []).filter(l => l.itemName === (block.labelAr || block.id) || l.entity === 'المحتوى').slice(0, 8);
  side.innerHTML = `
    <div>
      <div class="text-xs font-bold text-ink-secondary mb-2 flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i> المعاينة الحية</div>
      ${DrawerState.isSingleMode ? renderItemPreview(block.data, schema, block.labelAr) : renderBlockPreview(block)}
    </div>
    <div>
      <div class="text-xs font-bold text-ink-secondary mb-2">سجل التغييرات (آخر 8)</div>
      <div class="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
        ${itemLogs.length === 0 ? `<div class="p-4 text-xs text-ink-tertiary text-center">لا توجد تغييرات مسجلة بعد</div>` :
          itemLogs.map(l => `<div class="p-3 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="font-medium text-ink truncate">${escapeHtml(l.action)} — ${escapeHtml(l.itemName)}</span>
              <span class="text-[10px] text-ink-tertiary whitespace-nowrap">${formatDateTime(l.timestamp)}</span>
            </div>
            <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(l.entity)}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

function saveDrawerChanges() {
  if (DrawerState.saving) return;
  if (DrawerState.isSingleMode) {
    const errors = validateDrawerItem();
    DrawerState.errors = errors;
    if (Object.keys(errors).length) {
      renderEditorDrawer();
      focusFirstDrawerError(errors);
      showToast('تعذّر الحفظ — راجع الحقول المطلوبة');
      return;
    }
    DrawerState.saving = true;
    updateDrawerFooter();
    setTimeout(() => {
      try {
        const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
        if (block) _normalizeNumericFields(block.data);
        _applyWorkingCopyToOriginal();
        DrawerState.dirty = false;
        DrawerState.errors = {};
        if (DrawerState.onSave) DrawerState.onSave();
      } finally {
        DrawerState.saving = false;
        updateDrawerFooter();
      }
    }, 240);
    return;
  }
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  if (block) logChange('المحتوى', block.labelAr || block.id, 'تعديل قسم', '', 'تم الحفظ');
  DrawerState.dirty = false;
  DrawerState.errors = {};
  if (DrawerState.onSave) DrawerState.onSave();
  updateDrawerFooter();
  refreshSidebar();
}

function toggleCurrentBlockStatus() {
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  const oldStatus = block.status || 'draft';
  block.status = oldStatus === 'published' ? 'draft' : 'published';
  if (block.status === 'published') block.publishedAt = new Date().toISOString();
  logChange('النشر', block.labelAr || block.id, block.status === 'published' ? 'نشر' : 'تحويل لمسودة', oldStatus, block.status);
  saveAll();
  renderEditorDrawer();
  showToast(block.status === 'published' ? 'تم نشر القسم' : 'تم تحويل القسم إلى مسودة');
}

function renderDrawerFields(fields, block) {
  let html = '';
  let lastGroup = null;
  fields.forEach(f => {
    if (f.group && f.group !== lastGroup) {
      html += `<div class="field-section ${lastGroup !== null ? '!mt-7' : ''}"><i data-lucide="${f.groupIcon || 'list'}"></i> ${escapeHtml(f.group)}</div>`;
      lastGroup = f.group;
    } else if (!f.group) {
      lastGroup = null;
    }
    html += renderField(f, block, f.key);
  });
  return html;
}

function renderEditorDrawer() {
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  const schema = DrawerState.schemasRef?.[DrawerState.current.blockId];
  if (!block || !schema) return;

  document.getElementById('editorTitle').textContent = block.labelAr || block.id;
  document.getElementById('editorSub').textContent = `${block.labelEn || ''}${block.anchor ? ' · ' + block.anchor : ''}`;

  const pubBtn = document.getElementById('drawerPublishBtn');
  if (pubBtn) {
    if (DrawerState.isSingleMode) {
      pubBtn.classList.add('hidden');
    } else {
      pubBtn.classList.remove('hidden');
      pubBtn.textContent = block.status === 'published' ? 'منشور — تحويل لمسودة' : 'مسودة — نشر الآن';
    }
  }

  document.querySelectorAll('.editor-tab').forEach(t => {
    const active = t.dataset.tab === DrawerState.current.tab;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  const isSettings = DrawerState.current.tab === 'settings';
  const fields = schema.fields.filter(f => (f.tab === 'settings') === isSettings);
  const errList = Object.entries(DrawerState.errors || {});
  const summary = errList.length
    ? `<div class="form-error-summary" role="alert" data-error-summary>
        <div class="flex items-start gap-2">
          <i data-lucide="alert-triangle" class="w-4 h-4 flex-shrink-0 mt-0.5"></i>
          <div><strong class="font-bold block">تعذّر الحفظ — راجع الحقول التالية (${formatNumber(errList.length)}):</strong>
          <ul>${errList.map(([k, m]) => `<li>${escapeHtml(m)}</li>`).join('')}</ul></div>
        </div>
      </div>`
    : '';
  const banner = isSettings
    ? `<div class="mb-5 p-3 rounded-lg bg-primary-50 border border-primary-100 text-xs text-primary flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>هذه الحقول مشتركة بين اللغتين — والحقول ثنائية اللغة تظهر هنا بالعربية والإنجليزية معاً.${!DrawerState.isSingleMode ? ' حالة القسم: <b>' + (block.status === 'published' ? 'منشور' : 'مسودة') + '</b>' + (block.publishedAt ? ' — آخر نشر: ' + formatDateTime(block.publishedAt) : '') : ''}</span></div>`
    : `<div class="mb-5 p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-ink-secondary flex items-start gap-2"><i data-lucide="languages" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>الحقول ذات شارة <b class="text-primary">${DrawerState.current.tab === 'ar' ? 'ع' : 'EN'}</b> تُكتب لكل لغة على حدة. الحقول الموسومة <b>مشترك</b> تظهر في اللغتين. ${DrawerState.isSingleMode ? 'التعديلات لا تُطبَّق إلا بعد الضغط على «حفظ التغييرات».' : ''}</span></div>`;

  const body = document.getElementById('editorBody');
  const prevScroll = document.getElementById('editorScroll')?.scrollTop || 0;
  body.innerHTML = `<div class="fade-in">${summary}${banner}${renderDrawerFields(fields, block)}</div>`;
  const scroller = document.getElementById('editorScroll');
  if (scroller && !summary) scroller.scrollTop = prevScroll;

  renderEditorSide(block, schema);
  refreshIcons();
  updateDrawerFooter();
}

function _onDrawerFieldEdit(el) {
  if (!el.dataset || !el.dataset.path || !DrawerState.blocksRef) return false;
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return false;
  const val = el.type === 'checkbox' ? el.checked : el.value;
  setByPath(block, el.dataset.path, val);
  DrawerState.dirty = true;
  if (DrawerState.errors) {
    const errKey = String(el.dataset.path).replace(/^data\./, '');
    delete DrawerState.errors[errKey];
  }
  if (!DrawerState.isSingleMode) scheduleSave();
  updateDrawerFooter();
  _scheduleDrawerPreview();
  return true;
}

/* Global listeners — dirty flag + auto-save */
document.addEventListener('input', e => {
  const el = e.target;
  if (el.type === 'checkbox' || el.tagName === 'SELECT') return; // handled on change
  _onDrawerFieldEdit(el);
});

document.addEventListener('change', e => {
  const el = e.target;
  if (!DrawerState.blocksRef) return;
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;

  /* ===== SELECT + fallback for inputs (جديد) ===== */
  if (el.dataset && el.dataset.path && !el.dataset.refToggle && el.dataset.tabToggle === undefined) {
    _onDrawerFieldEdit(el);
    return;
  }

  if (el.dataset && el.dataset.refToggle) {
    const key = el.dataset.refToggle, itemId = el.dataset.refItem;
    const arr = block.data[key] || [];
    const idx = arr.indexOf(itemId);
    if (el.checked && idx < 0) arr.push(itemId);
    if (!el.checked && idx >= 0) arr.splice(idx, 1);
    block.data[key] = arr;
    DrawerState.dirty = true;
    if (!DrawerState.isSingleMode) scheduleSave();
    renderEditorDrawer();
    return;
  }

  if (el.dataset && el.dataset.tabToggle !== undefined) {
    const ti = Number(el.dataset.tabToggle), pid = el.dataset.tabItem;
    const arr = block.data.projectTabs[ti].projectIds;
    const idx = arr.indexOf(pid);
    if (el.checked && idx < 0) arr.push(pid);
    if (!el.checked && idx >= 0) arr.splice(idx, 1);
    DrawerState.dirty = true;
    if (!DrawerState.isSingleMode) scheduleSave();
    renderEditorDrawer();
    return;
  }
});

document.addEventListener('click', e => {
  const tabBtn = e.target.closest('.editor-tab');
  if (tabBtn && document.getElementById('drawer') && !document.getElementById('drawer').classList.contains('hidden')) {
    DrawerState.current.tab = tabBtn.dataset.tab;
    renderEditorDrawer();
  }
});
























// /* =========================================================
//    COMPONENTS — EDITOR DRAWER
//    1440px: عمودين (فورم + معاينة حية وسجل تغييرات)
//    + تحذير التغييرات غير المحفوظة + نشر/مسودة
// ========================================================= */

// const DrawerState = {
//   current: { blockId: null, tab: 'ar' },
//   blocksRef: null, schemasRef: null, onSave: null, dirty: false
// };

// function mountDrawerDom() {
//   if (document.getElementById('drawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div id="drawer" class="fixed inset-0 z-50 hidden">
//       <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeEditorDrawer()"></div>
//       <div id="drawerPanel" class="drawer-panel">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="pencil" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div id="editorTitle" class="font-bold text-ink truncate">—</div><div id="editorSub" class="text-[11px] text-ink-quaternary font-mono truncate">—</div></div>
//           </div>
//           <div class="flex items-center gap-2">
//             <button id="drawerPublishBtn" onclick="toggleCurrentBlockStatus()" class="touch-target h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary hidden sm:inline-flex items-center gap-1.5">نشر</button>
//             <button onclick="closeEditorDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//           </div>
//         </div>
//         <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
//           <button class="editor-tab active px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="ar">العربية</button>
//           <button class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="en">English</button>
//           <button class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="settings">إعدادات القسم</button>
//         </div>

//         <div class="flex-1 overflow-hidden">
//           <div class="h-full overflow-y-auto">
//             <div class="xl:grid xl:grid-cols-12 h-full">
//               <div id="editorBody" class="xl:col-span-7 p-4 md:p-6 xl:border-l xl:border-gray-200"></div>
//               <aside id="editorSide" class="hidden xl:block xl:col-span-5 p-6 bg-gray-50/60 overflow-y-auto space-y-5"></aside>
//             </div>
//           </div>
//         </div>

//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeEditorDrawer()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
//           <button onclick="saveDrawerChanges()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openEditorDrawer({ blockId, blocks, schemas, onSave }) {
//   DrawerState.current.blockId = blockId;
//   DrawerState.current.tab = 'ar';
//   DrawerState.blocksRef = blocks;
//   DrawerState.schemasRef = schemas;
//   DrawerState.dirty = false;
//   DrawerState.onSave = onSave || (() => saveDrawerChanges());
//   document.getElementById('drawer').classList.remove('hidden');
//   document.body.style.overflow = 'hidden';
//   renderEditorDrawer();
//   requestAnimationFrame(() => {
//     document.getElementById('drawerPanel').classList.add('open');
//     document.getElementById('drawerBackdrop').classList.add('open');
//   });
// }

// async function closeEditorDrawer(force = false) {
//   if (!force && DrawerState.dirty) {
//     const ok = await confirmDialog({
//       title: 'توجد تغييرات غير محفوظة',
//       message: 'هل تريد إغلاق المحرر وفقدان التعديلات غير المحفوظة؟',
//       confirmLabel: 'إغلاق بدون حفظ',
//       cancelLabel: 'متابعة التعديل',
//       danger: true,
//     });
//     if (!ok) return;
//   }
//   const d = document.getElementById('drawer');
//   if (!d) return;
//   DrawerState.dirty = false;
//   document.getElementById('drawerPanel').classList.remove('open');
//   document.getElementById('drawerBackdrop').classList.remove('open');
//   document.body.style.overflow = '';
//   setTimeout(() => d.classList.add('hidden'), 300);
// }

// function saveDrawerChanges() {
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   if (block) logChange('المحتوى', block.labelAr || block.id, 'تعديل قسم', '', 'تم الحفظ');
//   DrawerState.dirty = false;
//   if (DrawerState.onSave) DrawerState.onSave();
//   refreshSidebar();
// }

// function toggleCurrentBlockStatus() {
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const oldStatus = block.status || 'draft';
//   block.status = oldStatus === 'published' ? 'draft' : 'published';
//   if (block.status === 'published') block.publishedAt = new Date().toISOString();
//   logChange('النشر', block.labelAr || block.id, block.status === 'published' ? 'نشر' : 'تحويل لمسودة', oldStatus, block.status);
//   saveAll();
//   renderEditorDrawer();
//   showToast(block.status === 'published' ? 'تم نشر القسم' : 'تم تحويل القسم إلى مسودة');
// }

// function renderEditorDrawer() {
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   const schema = DrawerState.schemasRef?.[DrawerState.current.blockId];
//   if (!block || !schema) return;

//   document.getElementById('editorTitle').textContent = block.labelAr || block.id;
//   document.getElementById('editorSub').textContent = `${block.labelEn || ''} · ${block.anchor || ''}`;
//   const pubBtn = document.getElementById('drawerPublishBtn');
//   if (pubBtn) {
//     pubBtn.textContent = block.status === 'published' ? 'منشور — تحويل لمسودة' : 'مسودة — نشر الآن';
//   }

//   document.querySelectorAll('.editor-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === DrawerState.current.tab));
//   const isSettings = DrawerState.current.tab === 'settings';
//   const fields = schema.fields.filter(f => (f.tab === 'settings') === isSettings);
//   const banner = isSettings
//     ? `<div class="mb-5 p-3 rounded-lg bg-primary-50 border border-primary-100 text-xs text-primary flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>هذه الحقول مشتركة بين اللغتين. حالة القسم: <b>${block.status === 'published' ? 'منشور' : 'مسودة'}</b>${block.publishedAt ? ' — آخر نشر: ' + formatDateTime(block.publishedAt) : ''}</span></div>`
//     : `<div class="mb-5 p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-ink-secondary flex items-start gap-2"><i data-lucide="languages" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>الحقول ذات شارة <b class="text-primary">${DrawerState.current.tab === 'ar' ? 'ع' : 'EN'}</b> مكررة لكل لغة.</span></div>`;

//   document.getElementById('editorBody').innerHTML = `<div class="fade-in">${banner}${fields.map(f => renderField(f, block, f.key)).join('')}</div>`;

//   // Side column: Live Preview + Change Log (#8, #12)
//   const side = document.getElementById('editorSide');
//   if (side) {
//     const blockLogs = (window.changeLog || []).filter(l => l.itemName === (block.labelAr || block.id) || l.entity === 'المحتوى').slice(0, 8);
//     side.innerHTML = `
//       <div>
//         <div class="text-xs font-bold text-ink-tertiary mb-2">المعاينة الحية</div>
//         ${renderBlockPreview(block)}
//       </div>
//       <div>
//         <div class="text-xs font-bold text-ink-tertiary mb-2">سجل التغييرات (آخر 8)</div>
//         <div class="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
//           ${blockLogs.length === 0 ? `<div class="p-4 text-xs text-ink-quaternary text-center">لا توجد تغييرات مسجلة بعد</div>` :
//             blockLogs.map(l => `<div class="p-3 text-xs">
//               <div class="flex items-center justify-between gap-2">
//                 <span class="font-medium text-ink truncate">${escapeHtml(l.action)} — ${escapeHtml(l.itemName)}</span>
//                 <span class="text-[10px] text-ink-quaternary whitespace-nowrap">${formatDateTime(l.timestamp)}</span>
//               </div>
//               <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(l.entity)}</div>
//             </div>`).join('')}
//         </div>
//       </div>`;
//   }
//   refreshIcons();
// }

// /* Global listeners — dirty flag */
// document.addEventListener('input', e => {
//   const el = e.target;
//   if (!el.dataset || !el.dataset.path || !DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   setByPath(block, el.dataset.path, el.value);
//   DrawerState.dirty = true;
//   scheduleSave();
// });

// document.addEventListener('change', e => {
//   const el = e.target;
//   if (!DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   if (el.dataset && el.dataset.refToggle) {
//     const key = el.dataset.refToggle, itemId = el.dataset.refItem;
//     const arr = block.data[key] || [];
//     const idx = arr.indexOf(itemId);
//     if (el.checked && idx < 0) arr.push(itemId);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     block.data[key] = arr;
//     DrawerState.dirty = true;
//     scheduleSave();
//     renderEditorDrawer();
//     return;
//   }
//   if (el.dataset && el.dataset.tabToggle !== undefined) {
//     const ti = Number(el.dataset.tabToggle), pid = el.dataset.tabItem;
//     const arr = block.data.projectTabs[ti].projectIds;
//     const idx = arr.indexOf(pid);
//     if (el.checked && idx < 0) arr.push(pid);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     DrawerState.dirty = true;
//     scheduleSave();
//     renderEditorDrawer();
//     return;
//   }
// });



// function openEditorDrawer({ blockId, blocks, schemas, onSave, item, schema, title, subtitle }) {
//   DrawerState.dirty = false;

//   if (item !== undefined && schema) {
//     // Single item mode — wrap as a pseudo-block
//     const wrapper = {
//       id: '_item_',
//       labelAr: title || (item.title && item.title.ar) || (item.name && item.name.ar) || '_',
//       labelEn: subtitle || (item.title && item.title.en) || (item.name && item.name.en) || '',
//       anchor: '',
//       data: item,
//     };
//     DrawerState.blocksRef = [wrapper];
//     DrawerState.schemasRef = { '_item_': schema };
//     DrawerState.current.blockId = '_item_';
//     DrawerState.isSingleMode = true;
//     DrawerState.onSave = onSave || (() => { saveAll(); closeEditorDrawer(true); showToast('تم الحفظ'); });
//   } else {
//     // List mode (existing)
//     DrawerState.blocksRef = blocks;
//     DrawerState.schemasRef = schemas;
//     DrawerState.current.blockId = blockId;
//     DrawerState.isSingleMode = false;
//     DrawerState.onSave = onSave || (() => saveDrawerChanges());
//   }

//   DrawerState.current.tab = 'ar';
//   document.getElementById('drawer').classList.remove('hidden');
//   document.body.style.overflow = 'hidden';
//   renderEditorDrawer();
//   requestAnimationFrame(() => {
//     document.getElementById('drawerPanel').classList.add('open');
//     document.getElementById('drawerBackdrop').classList.add('open');
//   });
// }

// function openItemEditor({ item, schema, title, subtitle, onSave }) {
//   openEditorDrawer({ item, schema, title, subtitle, onSave });
// }



// document.addEventListener('click', e => {
//   const tabBtn = e.target.closest('.editor-tab');
//   if (tabBtn && document.getElementById('drawer') && !document.getElementById('drawer').classList.contains('hidden')) {
//     DrawerState.current.tab = tabBtn.dataset.tab;
//     renderEditorDrawer();
//   }
// });















// /* =========================================================
//    COMPONENTS — EDITOR DRAWER (mobile-first)
// ========================================================= */

// const DrawerState = { current:{ blockId:null, tab:'ar' }, blocksRef:null, schemasRef:null, onSave:null };

// function mountDrawerDom(){
//   if (document.getElementById('drawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div id="drawer" class="fixed inset-0 z-50 hidden">
//       <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeEditorDrawer()"></div>
//       <div id="drawerPanel" class="drawer-panel">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="pencil" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div id="editorTitle" class="font-bold text-ink truncate">—</div><div id="editorSub" class="text-[11px] text-ink-quaternary font-mono truncate">—</div></div>
//           </div>
//           <button onclick="closeEditorDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
//           <button class="editor-tab active px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="ar">العربية</button>
//           <button class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="en">English</button>
//           <button class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="settings">إعدادات القسم</button>
//         </div>
//         <div id="editorBody" class="flex-1 overflow-y-auto p-4 md:p-6"></div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeEditorDrawer()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
//           <button onclick="DrawerState.onSave && DrawerState.onSave()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openEditorDrawer({ blockId, blocks, schemas, onSave }){
//   DrawerState.current.blockId = blockId;
//   DrawerState.current.tab = 'ar';
//   DrawerState.blocksRef = blocks;
//   DrawerState.schemasRef = schemas;
//   DrawerState.onSave = onSave || (() => { saveAll(); closeEditorDrawer(); showToast('تم حفظ التغييرات'); });
//   document.getElementById('drawer').classList.remove('hidden');
//   document.body.style.overflow = 'hidden';
//   renderEditorDrawer();
//   requestAnimationFrame(() => {
//     document.getElementById('drawerPanel').classList.add('open');
//     document.getElementById('drawerBackdrop').classList.add('open');
//   });
// }

// function closeEditorDrawer(){
//   const d = document.getElementById('drawer');
//   if (!d) return;
//   document.getElementById('drawerPanel').classList.remove('open');
//   document.getElementById('drawerBackdrop').classList.remove('open');
//   document.body.style.overflow = '';
//   setTimeout(() => d.classList.add('hidden'), 300);
// }

// function renderEditorDrawer(){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   const schema = DrawerState.schemasRef[DrawerState.current.blockId];
//   if (!block || !schema) return;
//   document.getElementById('editorTitle').textContent = block.labelAr;
//   document.getElementById('editorSub').textContent = `${block.labelEn || ''} · ${block.anchor || ''}`;
//   document.querySelectorAll('.editor-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === DrawerState.current.tab));
//   const isSettings = DrawerState.current.tab === 'settings';
//   const fields = schema.fields.filter(f => (f.tab === 'settings') === isSettings);
//   const banner = isSettings
//     ? `<div class="mb-5 p-3 rounded-lg bg-primary-50 border border-primary-100 text-xs text-primary flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>هذه الحقول مشتركة بين اللغتين.</span></div>`
//     : `<div class="mb-5 p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-ink-secondary flex items-start gap-2"><i data-lucide="languages" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>الحقول ذات شارة <b class="text-primary">${DrawerState.current.tab === 'ar' ? 'ع' : 'EN'}</b> مكررة لكل لغة.</span></div>`;
//   document.getElementById('editorBody').innerHTML = `<div class="fade-in">${banner}${fields.map(f => renderField(f, block, f.key)).join('')}</div>`;
//   refreshIcons();
// }

// /* global listeners — auto-save on every change */
// document.addEventListener('input', e => {
//   const el = e.target;
//   if (!el.dataset || !el.dataset.path || !DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   setByPath(block, el.dataset.path, el.value);
//   scheduleSave();
// });

// document.addEventListener('change', e => {
//   const el = e.target;
//   if (!DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   if (el.dataset && el.dataset.refToggle) {
//     const key = el.dataset.refToggle, itemId = el.dataset.refItem;
//     const arr = block.data[key] || [];
//     const idx = arr.indexOf(itemId);
//     if (el.checked && idx < 0) arr.push(itemId);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     block.data[key] = arr;
//     scheduleSave();
//     renderEditorDrawer();
//     return;
//   }
//   if (el.dataset && el.dataset.tabToggle !== undefined) {
//     const ti = Number(el.dataset.tabToggle), pid = el.dataset.tabItem;
//     const arr = block.data.projectTabs[ti].projectIds;
//     const idx = arr.indexOf(pid);
//     if (el.checked && idx < 0) arr.push(pid);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     scheduleSave();
//     renderEditorDrawer();
//     return;
//   }
// });

// document.addEventListener('click', e => {
//   const tabBtn = e.target.closest('.editor-tab');
//   if (tabBtn && document.getElementById('drawer') && !document.getElementById('drawer').classList.contains('hidden')) {
//     DrawerState.current.tab = tabBtn.dataset.tab;
//     renderEditorDrawer();
//   }
// });













// const DrawerState = { current:{ blockId:null, tab:'ar' }, blocksRef:null, schemasRef:null, onSave:null };

// function mountDrawerDom(){
//   if (document.getElementById('drawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div id="drawer" class="fixed inset-0 z-50 hidden">
//       <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeEditorDrawer()"></div>
//       <div id="drawerPanel" class="drawer-panel">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="pencil" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div id="editorTitle" class="font-bold text-ink truncate">—</div><div id="editorSub" class="text-[11px] text-ink-quaternary font-mono truncate">—</div></div>
//           </div>
//           <button onclick="closeEditorDrawer()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex items-center gap-1 px-6 border-b border-gray-200 bg-white flex-shrink-0">
//           <button class="editor-tab active px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink" data-tab="ar">العربية</button>
//           <button class="editor-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink" data-tab="en">English</button>
//           <button class="editor-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink" data-tab="settings">إعدادات القسم</button>
//         </div>
//         <div id="editorBody" class="flex-1 overflow-y-auto p-6"></div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <button onclick="closeEditorDrawer()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
//           <button onclick="DrawerState.onSave && DrawerState.onSave()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openEditorDrawer({ blockId, blocks, schemas, onSave }){
//   DrawerState.current.blockId = blockId;
//   DrawerState.current.tab = 'ar';
//   DrawerState.blocksRef = blocks;
//   DrawerState.schemasRef = schemas;
//   DrawerState.onSave = onSave || (() => { saveAll(); closeEditorDrawer(); showToast('تم حفظ التغييرات'); });
//   document.getElementById('drawer').classList.remove('hidden');
//   document.body.style.overflow = 'hidden';
//   renderEditorDrawer();
//   requestAnimationFrame(() => {
//     document.getElementById('drawerPanel').classList.add('open');
//     document.getElementById('drawerBackdrop').classList.add('open');
//   });
// }

// function closeEditorDrawer(){
//   const d = document.getElementById('drawer');
//   if (!d) return;
//   document.getElementById('drawerPanel').classList.remove('open');
//   document.getElementById('drawerBackdrop').classList.remove('open');
//   document.body.style.overflow = '';
//   setTimeout(() => d.classList.add('hidden'), 300);
// }

// function renderEditorDrawer(){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   const schema = DrawerState.schemasRef[DrawerState.current.blockId];
//   if (!block || !schema) return;
//   document.getElementById('editorTitle').textContent = block.labelAr;
//   document.getElementById('editorSub').textContent = `${block.labelEn || ''} · ${block.anchor || ''}`;
//   document.querySelectorAll('.editor-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === DrawerState.current.tab));
//   const isSettings = DrawerState.current.tab === 'settings';
//   const fields = schema.fields.filter(f => (f.tab === 'settings') === isSettings);
//   const banner = isSettings
//     ? `<div class="mb-5 p-3 rounded-lg bg-primary-50 border border-primary-100 text-xs text-primary flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>هذه الحقول مشتركة بين اللغتين.</span></div>`
//     : `<div class="mb-5 p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-ink-secondary flex items-start gap-2"><i data-lucide="languages" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>الحقول ذات شارة <b class="text-primary">${DrawerState.current.tab === 'ar' ? 'ع' : 'EN'}</b> مكررة لكل لغة.</span></div>`;
//   document.getElementById('editorBody').innerHTML = `<div class="fade-in">${banner}${fields.map(f => renderField(f, block, f.key)).join('')}</div>`;
//   refreshIcons();
// }

// /* global listeners — auto-save on every change */
// document.addEventListener('input', e => {
//   const el = e.target;
//   if (!el.dataset || !el.dataset.path || !DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   setByPath(block, el.dataset.path, el.value);
//   scheduleSave();
// });

// document.addEventListener('change', e => {
//   const el = e.target;
//   if (!DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   if (el.dataset && el.dataset.refToggle) {
//     const key = el.dataset.refToggle, itemId = el.dataset.refItem;
//     const arr = block.data[key] || [];
//     const idx = arr.indexOf(itemId);
//     if (el.checked && idx < 0) arr.push(itemId);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     block.data[key] = arr;
//     scheduleSave();
//     renderEditorDrawer();
//     return;
//   }
//   if (el.dataset && el.dataset.tabToggle !== undefined) {
//     const ti = Number(el.dataset.tabToggle), pid = el.dataset.tabItem;
//     const arr = block.data.projectTabs[ti].projectIds;
//     const idx = arr.indexOf(pid);
//     if (el.checked && idx < 0) arr.push(pid);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     scheduleSave();
//     renderEditorDrawer();
//     return;
//   }
// });

// document.addEventListener('click', e => {
//   const tabBtn = e.target.closest('.editor-tab');
//   if (tabBtn && document.getElementById('drawer') && !document.getElementById('drawer').classList.contains('hidden')) {
//     DrawerState.current.tab = tabBtn.dataset.tab;
//     renderEditorDrawer();
//   }
// });






// /* =========================================================
//    COMPONENTS — EDITOR DRAWER
// ========================================================= */

// const DrawerState = { current:{ blockId:null, tab:'ar' }, blocksRef:null, schemasRef:null, onSave:null };

// function mountDrawerDom(){
//   if (document.getElementById('drawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div id="drawer" class="fixed inset-0 z-50 hidden">
//       <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeEditorDrawer()"></div>
//       <div id="drawerPanel" class="drawer-panel">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="pencil" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div id="editorTitle" class="font-bold text-ink truncate">—</div><div id="editorSub" class="text-[11px] text-ink-quaternary font-mono truncate">—</div></div>
//           </div>
//           <button onclick="closeEditorDrawer()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex items-center gap-1 px-6 border-b border-gray-200 bg-white flex-shrink-0">
//           <button class="editor-tab active px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink" data-tab="ar">العربية</button>
//           <button class="editor-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink" data-tab="en">English</button>
//           <button class="editor-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink" data-tab="settings">إعدادات القسم</button>
//         </div>
//         <div id="editorBody" class="flex-1 overflow-y-auto p-6"></div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <button onclick="closeEditorDrawer()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
//           <button onclick="DrawerState.onSave && DrawerState.onSave()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openEditorDrawer({ blockId, blocks, schemas, onSave }){
//   DrawerState.current.blockId = blockId;
//   DrawerState.current.tab = 'ar';
//   DrawerState.blocksRef = blocks;
//   DrawerState.schemasRef = schemas;
//   DrawerState.onSave = onSave || (() => showToast('تم حفظ التغييرات'));
//   document.getElementById('drawer').classList.remove('hidden');
//   document.body.style.overflow = 'hidden';
//   renderEditorDrawer();
//   requestAnimationFrame(() => {
//     document.getElementById('drawerPanel').classList.add('open');
//     document.getElementById('drawerBackdrop').classList.add('open');
//   });
// }

// function closeEditorDrawer(){
//   const d = document.getElementById('drawer');
//   if (!d) return;
//   document.getElementById('drawerPanel').classList.remove('open');
//   document.getElementById('drawerBackdrop').classList.remove('open');
//   document.body.style.overflow = '';
//   setTimeout(() => d.classList.add('hidden'), 300);
// }

// function renderEditorDrawer(){
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   const schema = DrawerState.schemasRef[DrawerState.current.blockId];
//   if (!block || !schema) return;
//   document.getElementById('editorTitle').textContent = block.labelAr;
//   document.getElementById('editorSub').textContent = `${block.labelEn || ''} · ${block.anchor || ''}`;
//   document.querySelectorAll('.editor-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === DrawerState.current.tab));
//   const isSettings = DrawerState.current.tab === 'settings';
//   const fields = schema.fields.filter(f => (f.tab === 'settings') === isSettings);
//   const banner = isSettings
//     ? `<div class="mb-5 p-3 rounded-lg bg-primary-50 border border-primary-100 text-xs text-primary flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>هذه الحقول مشتركة بين اللغتين.</span></div>`
//     : `<div class="mb-5 p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-ink-secondary flex items-start gap-2"><i data-lucide="languages" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>الحقول ذات شارة <b class="text-primary">${DrawerState.current.tab === 'ar' ? 'ع' : 'EN'}</b> مكررة لكل لغة.</span></div>`;
//   document.getElementById('editorBody').innerHTML = `<div class="fade-in">${banner}${fields.map(f => renderField(f, block, f.key)).join('')}</div>`;
//   refreshIcons();
// }

// /* Drawer global events */
// document.addEventListener('input', e => {
//   const el = e.target;
//   if (!el.dataset || !el.dataset.path || !DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   setByPath(block, el.dataset.path, el.value);
// });

// document.addEventListener('change', e => {
//   const el = e.target;
//   if (!DrawerState.blocksRef) return;
//   const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   if (el.dataset && el.dataset.refToggle) {
//     const key = el.dataset.refToggle, itemId = el.dataset.refItem;
//     const arr = block.data[key] || [];
//     const idx = arr.indexOf(itemId);
//     if (el.checked && idx < 0) arr.push(itemId);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     block.data[key] = arr;
//     renderEditorDrawer();
//     return;
//   }
//   if (el.dataset && el.dataset.tabToggle !== undefined) {
//     const ti = Number(el.dataset.tabToggle), pid = el.dataset.tabItem;
//     const arr = block.data.projectTabs[ti].projectIds;
//     const idx = arr.indexOf(pid);
//     if (el.checked && idx < 0) arr.push(pid);
//     if (!el.checked && idx >= 0) arr.splice(idx, 1);
//     renderEditorDrawer();
//     return;
//   }
// });

// document.addEventListener('click', e => {
//   const tabBtn = e.target.closest('.editor-tab');
//   if (tabBtn && document.getElementById('drawer') && !document.getElementById('drawer').classList.contains('hidden')) {
//     DrawerState.current.tab = tabBtn.dataset.tab;
//     renderEditorDrawer();
//   }
// });