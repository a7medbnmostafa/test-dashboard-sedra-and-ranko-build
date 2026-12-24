/* =========================================================
   COMPONENTS — EDITOR DRAWER
   1440px: عمودين (فورم + معاينة حية وسجل تغييرات)
   + تحذير التغييرات غير المحفوظة + نشر/مسودة
========================================================= */

const DrawerState = {
  current: { blockId: null, tab: 'ar' },
  blocksRef: null, schemasRef: null, onSave: null, dirty: false
};

function mountDrawerDom() {
  if (document.getElementById('drawer')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="drawer" class="fixed inset-0 z-50 hidden">
      <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeEditorDrawer()"></div>
      <div id="drawerPanel" class="drawer-panel">
        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="pencil" class="w-4 h-4"></i></div>
            <div class="min-w-0"><div id="editorTitle" class="font-bold text-ink truncate">—</div><div id="editorSub" class="text-[11px] text-ink-quaternary font-mono truncate">—</div></div>
          </div>
          <div class="flex items-center gap-2">
            <button id="drawerPublishBtn" onclick="toggleCurrentBlockStatus()" class="touch-target h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary hidden sm:inline-flex items-center gap-1.5">نشر</button>
            <button onclick="closeEditorDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
        </div>
        <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
          <button class="editor-tab active px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="ar">العربية</button>
          <button class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="en">English</button>
          <button class="editor-tab px-3 md:px-4 py-3 text-xs md:text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap" data-tab="settings">إعدادات القسم</button>
        </div>

        <div class="flex-1 overflow-hidden">
          <div class="h-full overflow-y-auto">
            <div class="xl:grid xl:grid-cols-12 h-full">
              <div id="editorBody" class="xl:col-span-7 p-4 md:p-6 xl:border-l xl:border-gray-200"></div>
              <aside id="editorSide" class="hidden xl:block xl:col-span-5 p-6 bg-gray-50/60 overflow-y-auto space-y-5"></aside>
            </div>
          </div>
        </div>

        <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <button onclick="closeEditorDrawer()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
          <button onclick="saveDrawerChanges()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ التغييرات</button>
        </div>
      </div>
    </div>`);
  refreshIcons();
}

function openEditorDrawer({ blockId, blocks, schemas, onSave, item, schema, title, subtitle }) {
  DrawerState.dirty = false;

  if (item !== undefined && schema) {
    /* Single item mode — wrap as pseudo-block */
    const wrapper = {
      id: '_item_',
      labelAr: title || (item.title && item.title.ar) || (item.name && item.name.ar) || '_',
      labelEn: subtitle || (item.title && item.title.en) || (item.name && item.name.en) || '',
      anchor: '',
      data: item,
    };
    DrawerState.blocksRef = [wrapper];
    DrawerState.schemasRef = { '_item_': schema };
    DrawerState.current.blockId = '_item_';
    DrawerState.isSingleMode = true;
    DrawerState.onSave = onSave || (() => { saveAll(); closeEditorDrawer(true); showToast('تم الحفظ'); });
  } else {
    /* List mode */
    DrawerState.blocksRef = blocks;
    DrawerState.schemasRef = schemas;
    DrawerState.current.blockId = blockId;
    DrawerState.isSingleMode = false;
    DrawerState.onSave = onSave || (() => saveDrawerChanges());
  }

  DrawerState.current.tab = 'ar';
  document.getElementById('drawer').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  renderEditorDrawer();
  requestAnimationFrame(() => {
    document.getElementById('drawerPanel').classList.add('open');
    document.getElementById('drawerBackdrop').classList.add('open');
  });
}

function openItemEditor({ item, schema, title, subtitle, onSave }) {
  openEditorDrawer({ item, schema, title, subtitle, onSave });
}

async function closeEditorDrawer(force = false) {
  if (!force && DrawerState.dirty) {
    const ok = await confirmDialog({
      title: 'توجد تغييرات غير محفوظة',
      message: 'هل تريد إغلاق المحرر وفقدان التعديلات غير المحفوظة؟',
      confirmLabel: 'إغلاق بدون حفظ',
      cancelLabel: 'متابعة التعديل',
      danger: true,
    });
    if (!ok) return;
  }
  const d = document.getElementById('drawer');
  if (!d) return;
  DrawerState.dirty = false;
  document.getElementById('drawerPanel').classList.remove('open');
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => d.classList.add('hidden'), 300);
}

function saveDrawerChanges() {
  if (DrawerState.isSingleMode) {
    DrawerState.dirty = false;
    if (DrawerState.onSave) DrawerState.onSave();
    return;
  }
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  if (block) logChange('المحتوى', block.labelAr || block.id, 'تعديل قسم', '', 'تم الحفظ');
  DrawerState.dirty = false;
  if (DrawerState.onSave) DrawerState.onSave();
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

  document.querySelectorAll('.editor-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === DrawerState.current.tab));
  const isSettings = DrawerState.current.tab === 'settings';
  const fields = schema.fields.filter(f => (f.tab === 'settings') === isSettings);
  const banner = isSettings
    ? `<div class="mb-5 p-3 rounded-lg bg-primary-50 border border-primary-100 text-xs text-primary flex items-start gap-2"><i data-lucide="info" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>هذه الحقول مشتركة بين اللغتين.${!DrawerState.isSingleMode ? ' حالة القسم: <b>' + (block.status === 'published' ? 'منشور' : 'مسودة') + '</b>' + (block.publishedAt ? ' — آخر نشر: ' + formatDateTime(block.publishedAt) : '') : ''}</span></div>`
    : `<div class="mb-5 p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-ink-secondary flex items-start gap-2"><i data-lucide="languages" class="w-4 h-4 flex-shrink-0 mt-0.5"></i><span>الحقول ذات شارة <b class="text-primary">${DrawerState.current.tab === 'ar' ? 'ع' : 'EN'}</b> مكررة لكل لغة.</span></div>`;

  document.getElementById('editorBody').innerHTML = `<div class="fade-in">${banner}${fields.map(f => renderField(f, block, f.key)).join('')}</div>`;

  /* Side column: Live Preview + Change Log */
  const side = document.getElementById('editorSide');
  if (side) {
    const blockLogs = (window.changeLog || []).filter(l => l.itemName === (block.labelAr || block.id) || l.entity === 'المحتوى').slice(0, 8);
    side.innerHTML = `
      <div>
        <div class="text-xs font-bold text-ink-tertiary mb-2">المعاينة الحية</div>
        ${renderBlockPreview(block)}
      </div>
      <div>
        <div class="text-xs font-bold text-ink-tertiary mb-2">سجل التغييرات (آخر 8)</div>
        <div class="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
          ${blockLogs.length === 0 ? `<div class="p-4 text-xs text-ink-quaternary text-center">لا توجد تغييرات مسجلة بعد</div>` :
            blockLogs.map(l => `<div class="p-3 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="font-medium text-ink truncate">${escapeHtml(l.action)} — ${escapeHtml(l.itemName)}</span>
                <span class="text-[10px] text-ink-quaternary whitespace-nowrap">${formatDateTime(l.timestamp)}</span>
              </div>
              <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(l.entity)}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }
  refreshIcons();
}

/* Global listeners — dirty flag + auto-save */
document.addEventListener('input', e => {
  const el = e.target;
  if (!el.dataset || !el.dataset.path || !DrawerState.blocksRef) return;
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  setByPath(block, el.dataset.path, el.value);
  DrawerState.dirty = true;
  scheduleSave();
});

document.addEventListener('change', e => {
  const el = e.target;
  if (!DrawerState.blocksRef) return;
  const block = DrawerState.blocksRef.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;

  /* ===== SELECT + fallback for inputs (جديد) ===== */
  if (el.dataset && el.dataset.path && !el.dataset.refToggle && el.dataset.tabToggle === undefined) {
    setByPath(block, el.dataset.path, el.value);
    DrawerState.dirty = true;
    scheduleSave();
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
    scheduleSave();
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
    scheduleSave();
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