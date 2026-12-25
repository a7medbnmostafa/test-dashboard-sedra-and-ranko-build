/* =========================================================
   PAGE — MEDIA LIBRARY (Drag&Drop + Progress + Usage + imgTag)
========================================================= */

Pages.media = function() {
  window.__mediaFilter = window.__mediaFilter || { q:'', usage:'all' };
  const f = window.__mediaFilter;
  const items = mediaFiles.filter(m => {
    if (f.q && !(m.name || '').toLowerCase().includes(f.q.toLowerCase()) && !(m.alt?.ar || '').toLowerCase().includes(f.q.toLowerCase())) return false;
    if (f.usage !== 'all') {
      const used = findImageUsages(m.url).length > 0;
      if (f.usage === 'used' && !used) return false;
      if (f.usage === 'unused' && used) return false;
    }
    return true;
  });

  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">مكتبة الوسائط</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(mediaFiles.length)} ملف — ${formatNumber(items.length)} ظاهر</p>
      </div>
      <button onclick="openAddMedia()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> إضافة وسائط</button>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4 md:mb-6">
      <div class="relative mb-3">
        <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
        <input id="mediaSearch" type="text" value="${escapeAttr(f.q)}" oninput="window.__mediaFilter.q=this.value; rerenderMedia()" placeholder="بحث بالاسم أو alt..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
      </div>
      <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
        <span class="text-xs text-ink-tertiary">الاستخدام:</span>
        <button onclick="window.__mediaFilter.usage='all'; rerenderMedia()" class="pill ${f.usage === 'all' ? 'active' : ''}">الكل</button>
        <button onclick="window.__mediaFilter.usage='used'; rerenderMedia()" class="pill ${f.usage === 'used' ? 'active' : ''}">مستخدمة</button>
        <button onclick="window.__mediaFilter.usage='unused'; rerenderMedia()" class="pill ${f.usage === 'unused' ? 'active' : ''}">غير مستخدمة</button>
      </div>
    </div>

    <div id="mediaDropzone" ondragover="event.preventDefault(); this.classList.add('border-primary','bg-primary-50/30')" ondragleave="this.classList.remove('border-primary','bg-primary-50/30')" ondrop="event.preventDefault(); this.classList.remove('border-primary','bg-primary-50/30'); handleMediaDrop(event.dataTransfer.files)" class="rounded-xl border-2 border-dashed border-transparent transition-all">
      <div class="hidden md:flex items-center justify-center gap-2 py-3 text-xs text-ink-quaternary mb-2">
        <i data-lucide="upload-cloud" class="w-4 h-4"></i> اسحب الصور وأفلتها هنا لرفعها
      </div>
      <div id="mediaProgress" class="hidden mb-4 bg-white rounded-xl border border-gray-200 p-3">
        <div class="flex items-center justify-between text-xs text-ink-secondary mb-1"><span>جاري الرفع...</span><span id="mediaProgressPct">0%</span></div>
        <div class="h-2 rounded-full bg-gray-200 overflow-hidden"><div id="mediaProgressBar" class="h-full bg-primary transition-all" style="width:0%"></div></div>
      </div>

      ${items.length === 0 ? renderEmptyState({
        icon: 'image',
        title: 'لا توجد صور مطابقة',
        description: f.q ? 'جرّب تعديل كلمة البحث أو فلتر الاستخدام.' : 'ابدأ برفع صورة جديدة إلى المكتبة.',
        actionLabel: 'إضافة وسائط',
        onAction: 'openAddMedia()'
      }) : `
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        ${items.map(m => {
          const usages = findImageUsages(m.url);
          const used = usages.length > 0;
          return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
            <div class="img-frame">
              ${imgTag(m.url, m.alt?.ar || m.name, '', m.alt?.ar || m.name)}
              <span class="absolute top-2 right-2 ${used ? 'bg-warning text-white' : 'bg-gray-700 text-white'} text-[10px] px-2 py-0.5 rounded font-medium z-10">${used ? 'مستخدمة (' + formatNumber(usages.length) + ')' : 'غير مستخدمة'}</span>
              <div class="absolute top-2 left-2 flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity z-10">
                <button onclick="editMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="تعديل" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                <button onclick="copyMediaUrl('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="نسخ الرابط" aria-label="نسخ"><i data-lucide="copy" class="w-4 h-4"></i></button>
                <button onclick="deleteMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              </div>
            </div>
            <div class="p-3">
              <div class="text-sm font-medium text-ink truncate" title="${escapeAttr(m.name)}">${escapeHtml(m.name)}</div>
              ${m.alt?.ar ? `<div class="img-alt mt-1" title="${escapeAttr(m.alt.ar)}">${escapeHtml(m.alt.ar)}</div>` : ''}
              <div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size || '')}</span><span>${escapeHtml(m.date || '')}</span></div>
              ${used ? `
                <div class="mt-2 pt-2 border-t border-gray-100">
                  <div class="text-[10px] text-ink-tertiary mb-1">مستخدمة في:</div>
                  <div class="space-y-0.5">
                    ${usages.slice(0, 3).map(u => `<div class="text-[10px] text-ink-secondary truncate" title="${escapeAttr(u.page + ' › ' + u.block + ' › ' + u.field)}">${escapeHtml(u.page)} › ${escapeHtml(u.block)} › ${escapeHtml(u.field)}</div>`).join('')}
                    ${usages.length > 3 ? `<div class="text-[10px] text-ink-quaternary">+${formatNumber(usages.length - 3)} أخرى</div>` : ''}
                  </div>
                </div>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>`}
    </div>
  </div>`;
};

function rerenderMedia() {
  if (window.state && window.state.route === '/media') {
    document.getElementById('page').innerHTML = Pages.media();
    refreshIcons();
  }
}

function handleMediaDrop(files) {
  if (!files || files.length === 0) return;
  Array.from(files).slice(0, 5).forEach(file => uploadMediaFile(file));
}

function uploadMediaFile(file) {
  if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
  if (file.size > 500 * 1024) { showToast('حجم الصورة كبير (الحد 500KB)'); return; }
  const wrap = document.getElementById('mediaProgress');
  const bar = document.getElementById('mediaProgressBar');
  const pct = document.getElementById('mediaProgressPct');
  if (wrap) wrap.classList.remove('hidden');

  let p = 0;
  const int = setInterval(() => {
    p = Math.min(100, p + 20);
    if (bar) bar.style.width = p + '%';
    if (pct) pct.textContent = p + '%';
    if (p >= 100) {
      clearInterval(int);
      setTimeout(() => {
        if (wrap) wrap.classList.add('hidden');
        const reader = new FileReader();
        reader.onload = e => {
          mediaFiles.push({
            id: 'med-' + Date.now(),
            name: file.name,
            url: e.target.result,
            size: Math.round(file.size / 1024) + ' KB',
            date: formatDateShort(new Date().toISOString()),
            alt: { ar:'', en:'' },
          });
          saveAll();
          logChange('الوسائط', file.name, 'رفع صورة', '', '');
          showToast(`تم رفع «${file.name}»`, { actionLabel: 'عرض', onAction: () => navigate('/media') });
          rerenderMedia();
        };
        reader.readAsDataURL(file);
      }, 100);
    }
  }, 80);
}

function openMediaEditor(mediaId) {
  const isEdit = !!mediaId;
  const m = isEdit ? mediaFiles.find(x => x.id === mediaId) : { name:'', url:'', size:'', date: formatDateShort(new Date().toISOString()), alt:{ ar:'', en:'' } };
  if (!m) return;
  if (document.getElementById('mediaDrawer')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[70]" id="mediaDrawer">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="mediaDrawerPanel" class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="image" class="w-4 h-4"></i></div>
            <div id="mediaDrawerTitle" class="font-bold text-ink">${isEdit ? 'تعديل الوسائط' : 'إضافة وسائط'}</div>
          </div>
          <button onclick="closeMediaEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق محرر الوسائط"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الملف</label>
            <input id="mediaName" type="text" value="${escapeAttr(m.name)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (URL)</label>
            <input id="mediaUrl" type="text" dir="ltr" value="${escapeAttr(m.url)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="assets/img/...">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحجم</label>
            <input id="mediaSize" type="text" value="${escapeAttr(m.size || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="245 KB">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — عربي</label>
            <input id="mediaAltAr" type="text" value="${escapeAttr(m.alt?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — English</label>
            <input id="mediaAltEn" type="text" dir="ltr" value="${escapeAttr(m.alt?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
          </div>
        </div>
        <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <button onclick="closeMediaEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
          <button onclick="saveMedia('${mediaId || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
        </div>
      </div>
    </div>`);
  refreshIcons();

  window.__mediaDrawerInitial = _mediaDrawerSnapshot();
  OverlayManager.open({
    id: 'mediaDrawer',
    type: 'drawer',
    root: document.getElementById('mediaDrawer'),
    panel: document.getElementById('mediaDrawerPanel'),
    labelledBy: 'mediaDrawerTitle',
    initialFocus: '#mediaName',
    isDirty: () => window.__mediaDrawerInitial !== undefined && _mediaDrawerSnapshot() !== window.__mediaDrawerInitial,
    dismissible: true,
    closeOnBackdrop: true,
    unsaved: {
      title: 'توجد تغييرات غير محفوظة',
      message: 'هل تريد إغلاق محرر الوسائط وفقدان التعديلات غير المحفوظة؟',
      confirmLabel: 'إغلاق بدون حفظ',
      cancelLabel: 'متابعة التعديل'
    },
    onClose: () => {
      const el = document.getElementById('mediaDrawer');
      if (el) el.remove();
      window.__mediaDrawerInitial = null;
    }
  });
}

function _mediaDrawerSnapshot() {
  const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  return JSON.stringify([val('mediaName'), val('mediaUrl'), val('mediaSize'), val('mediaAltAr'), val('mediaAltEn')]);
}

function openAddMedia() { openMediaEditor(''); }
function editMedia(mediaId) { openMediaEditor(mediaId); }
function closeMediaEditor(force = false) {
  if (window.OverlayManager && OverlayManager.isOpen('mediaDrawer')) {
    if (force) OverlayManager.close('mediaDrawer');
    else OverlayManager.requestClose('mediaDrawer');
    return;
  }
  const el = document.getElementById('mediaDrawer');
  if (el) el.remove();
  window.__mediaDrawerInitial = null;
}

function saveMedia(mediaId) {
  const data = {
    name: document.getElementById('mediaName').value.trim() || 'untitled',
    url: document.getElementById('mediaUrl').value.trim(),
    size: document.getElementById('mediaSize').value.trim() || '—',
    date: formatDateShort(new Date().toISOString()),
    alt: { ar: document.getElementById('mediaAltAr').value.trim(), en: document.getElementById('mediaAltEn').value.trim() },
  };
  if (!data.url) { showToast('الرابط مطلوب'); return; }
  if (mediaId) {
    const idx = mediaFiles.findIndex(x => x.id === mediaId);
    if (idx >= 0) mediaFiles[idx] = { ...mediaFiles[idx], ...data };
    logChange('الوسائط', data.name, 'تعديل وسائط', '', '');
  } else {
    mediaFiles.push({ id: 'med-' + Date.now(), ...data });
    logChange('الوسائط', data.name, 'إضافة وسائط', '', '');
  }
  saveAll();
  closeMediaEditor(true);
  showToast(mediaId ? `تم تعديل «${data.name}»` : `تمت إضافة «${data.name}»`, { actionLabel: 'عرض', onAction: () => navigate('/media') });
  rerenderMedia();
}

async function deleteMedia(mediaId) {
  const m = mediaFiles.find(x => x.id === mediaId);
  if (!m) return;
  const usages = findImageUsages(m.url);
  if (usages.length > 0) {
    const listText = usages.map(u => `${u.page} › ${u.block} › ${u.field}`).join(' • ');
    await confirmDialog({
      title: 'لا يمكن الحذف — الصورة مستخدمة',
      message: `الصورة مستخدمة في ${formatNumber(usages.length)} مكان:\n${listText}\n\nغيّرها من هذه الأماكن أولًا ثم احذفها.`,
      confirmLabel: 'حسنًا', cancelLabel: 'إغلاق', danger: false,
    });
    return;
  }
  const ok = await confirmDialog({ title:'حذف الوسائط', message:`حذف "${m.name}"؟`, confirmLabel:'حذف' });
  if (!ok) return;
  mediaFiles.splice(mediaFiles.indexOf(m), 1);
  logChange('الوسائط', m.name, 'حذف صورة', m.name, '');
  saveAll();
  rerenderMedia();
  showToast(`تم حذف «${m.name}»`);
}

function copyMediaUrl(mediaId) {
  const m = mediaFiles.find(x => x.id === mediaId);
  if (!m) return;
  if (navigator.clipboard) navigator.clipboard.writeText(m.url).then(() => showToast('تم نسخ الرابط'));
  else showToast('تعذر النسخ');
}
























// /* =========================================================
//    PAGE — MEDIA LIBRARY (Drag&Drop + Progress + Usage)
// ========================================================= */

// Pages.media = function() {
//   window.__mediaFilter = window.__mediaFilter || { q:'', usage:'all' };
//   const f = window.__mediaFilter;
//   const items = mediaFiles.filter(m => {
//     if (f.q && !(m.name || '').toLowerCase().includes(f.q.toLowerCase()) && !(m.alt?.ar || '').toLowerCase().includes(f.q.toLowerCase())) return false;
//     if (f.usage !== 'all') {
//       const used = findImageUsages(m.url).length > 0;
//       if (f.usage === 'used' && !used) return false;
//       if (f.usage === 'unused' && used) return false;
//     }
//     return true;
//   });

//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-bold text-ink">مكتبة الوسائط</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(mediaFiles.length)} ملف — ${formatNumber(items.length)} ظاهر</p>
//       </div>
//       <button onclick="openAddMedia()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> إضافة وسائط</button>
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4 md:mb-6">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="mediaSearch" type="text" value="${escapeAttr(f.q)}" oninput="window.__mediaFilter.q=this.value; rerenderMedia()" placeholder="بحث بالاسم أو alt..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">الاستخدام:</span>
//         <button onclick="window.__mediaFilter.usage='all'; rerenderMedia()" class="pill ${f.usage === 'all' ? 'active' : ''}">الكل</button>
//         <button onclick="window.__mediaFilter.usage='used'; rerenderMedia()" class="pill ${f.usage === 'used' ? 'active' : ''}">مستخدمة</button>
//         <button onclick="window.__mediaFilter.usage='unused'; rerenderMedia()" class="pill ${f.usage === 'unused' ? 'active' : ''}">غير مستخدمة</button>
//       </div>
//     </div>

//     <div id="mediaDropzone" ondragover="event.preventDefault(); this.classList.add('border-primary','bg-primary-50/30')" ondragleave="this.classList.remove('border-primary','bg-primary-50/30')" ondrop="event.preventDefault(); this.classList.remove('border-primary','bg-primary-50/30'); handleMediaDrop(event.dataTransfer.files)" class="rounded-xl border-2 border-dashed border-transparent transition-all">
//       <div class="hidden md:flex items-center justify-center gap-2 py-3 text-xs text-ink-quaternary mb-2">
//         <i data-lucide="upload-cloud" class="w-4 h-4"></i> اسحب الصور وأفلتها هنا لرفعها
//       </div>
//       <div id="mediaProgress" class="hidden mb-4 bg-white rounded-xl border border-gray-200 p-3">
//         <div class="flex items-center justify-between text-xs text-ink-secondary mb-1"><span>جاري الرفع...</span><span id="mediaProgressPct">0%</span></div>
//         <div class="h-2 rounded-full bg-gray-200 overflow-hidden"><div id="mediaProgressBar" class="h-full bg-primary transition-all" style="width:0%"></div></div>
//       </div>

//       ${items.length === 0 ? renderEmptyState({
//         icon: 'image',
//         title: 'لا توجد صور مطابقة',
//         description: f.q ? 'جرّب تعديل كلمة البحث أو فلتر الاستخدام.' : 'ابدأ برفع صورة جديدة إلى المكتبة.',
//         actionLabel: 'إضافة وسائط',
//         onAction: 'openAddMedia()'
//       }) : `
//       <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
//         ${items.map(m => {
//           const usages = findImageUsages(m.url);
//           const used = usages.length > 0;
//           return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//             <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative">
//               <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" alt="${escapeAttr(m.alt?.ar || m.name)}">
//               <span class="absolute top-2 right-2 ${used ? 'bg-warning text-white' : 'bg-gray-700 text-white'} text-[10px] px-2 py-0.5 rounded font-medium">${used ? 'مستخدمة (' + formatNumber(usages.length) + ')' : 'غير مستخدمة'}</span>
//               <div class="absolute top-2 left-2 flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
//                 <button onclick="editMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="تعديل" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//                 <button onclick="copyMediaUrl('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="نسخ الرابط" aria-label="نسخ"><i data-lucide="copy" class="w-4 h-4"></i></button>
//                 <button onclick="deleteMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//               </div>
//             </div>
//             <div class="p-3">
//               <div class="text-sm font-medium text-ink truncate" title="${escapeAttr(m.name)}">${escapeHtml(m.name)}</div>
//               <div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size || '')}</span><span>${escapeHtml(m.date || '')}</span></div>
//               ${used ? `
//                 <div class="mt-2 pt-2 border-t border-gray-100">
//                   <div class="text-[10px] text-ink-tertiary mb-1">مستخدمة في:</div>
//                   <div class="space-y-0.5">
//                     ${usages.slice(0, 3).map(u => `<div class="text-[10px] text-ink-secondary truncate" title="${escapeAttr(u.page + ' › ' + u.block + ' › ' + u.field)}">${escapeHtml(u.page)} › ${escapeHtml(u.block)} › ${escapeHtml(u.field)}</div>`).join('')}
//                     ${usages.length > 3 ? `<div class="text-[10px] text-ink-quaternary">+${formatNumber(usages.length - 3)} أخرى</div>` : ''}
//                   </div>
//                 </div>` : ''}
//             </div>
//           </div>`;
//         }).join('')}
//       </div>`}
//     </div>
//   </div>`;
// };

// function rerenderMedia() {
//   if (window.state && window.state.route === '/media') {
//     document.getElementById('page').innerHTML = Pages.media();
//     refreshIcons();
//   }
// }

// function handleMediaDrop(files) {
//   if (!files || files.length === 0) return;
//   Array.from(files).slice(0, 5).forEach(file => uploadMediaFile(file));
// }

// function uploadMediaFile(file) {
//   if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
//   if (file.size > 500 * 1024) { showToast('حجم الصورة كبير (الحد 500KB)'); return; }
//   const wrap = document.getElementById('mediaProgress');
//   const bar = document.getElementById('mediaProgressBar');
//   const pct = document.getElementById('mediaProgressPct');
//   if (wrap) wrap.classList.remove('hidden');

//   let p = 0;
//   const int = setInterval(() => {
//     p = Math.min(100, p + 20);
//     if (bar) bar.style.width = p + '%';
//     if (pct) pct.textContent = p + '%';
//     if (p >= 100) {
//       clearInterval(int);
//       setTimeout(() => {
//         if (wrap) wrap.classList.add('hidden');
//         const reader = new FileReader();
//         reader.onload = e => {
//           mediaFiles.push({
//             id: 'med-' + Date.now(),
//             name: file.name,
//             url: e.target.result,
//             size: Math.round(file.size / 1024) + ' KB',
//             date: formatDateShort(new Date().toISOString()),
//             alt: { ar:'', en:'' },
//           });
//           saveAll();
//           logChange('الوسائط', file.name, 'رفع صورة', '', '');
//           showToast(`تم رفع «${file.name}»`, { actionLabel: 'عرض', onAction: () => navigate('/media') });
//           rerenderMedia();
//         };
//         reader.readAsDataURL(file);
//       }, 100);
//     }
//   }, 80);
// }

// function openMediaEditor(mediaId) {
//   const isEdit = !!mediaId;
//   const m = isEdit ? mediaFiles.find(x => x.id === mediaId) : { name:'', url:'', size:'', date: formatDateShort(new Date().toISOString()), alt:{ ar:'', en:'' } };
//   if (!m) return;
//   if (document.getElementById('mediaDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="mediaDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeMediaEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">${isEdit ? 'تعديل الوسائط' : 'إضافة وسائط'}</div>
//           </div>
//           <button onclick="closeMediaEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الملف</label>
//             <input id="mediaName" type="text" value="${escapeAttr(m.name)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (URL)</label>
//             <input id="mediaUrl" type="text" dir="ltr" value="${escapeAttr(m.url)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="https://...">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحجم</label>
//             <input id="mediaSize" type="text" value="${escapeAttr(m.size || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="245 KB">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — عربي</label>
//             <input id="mediaAltAr" type="text" value="${escapeAttr(m.alt?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — English</label>
//             <input id="mediaAltEn" type="text" dir="ltr" value="${escapeAttr(m.alt?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeMediaEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveMedia('${mediaId || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openAddMedia() { openMediaEditor(''); }
// function editMedia(mediaId) { openMediaEditor(mediaId); }
// function closeMediaEditor() { const el = document.getElementById('mediaDrawer'); if (el) el.remove(); }

// function saveMedia(mediaId) {
//   const data = {
//     name: document.getElementById('mediaName').value.trim() || 'untitled',
//     url: document.getElementById('mediaUrl').value.trim(),
//     size: document.getElementById('mediaSize').value.trim() || '—',
//     date: formatDateShort(new Date().toISOString()),
//     alt: { ar: document.getElementById('mediaAltAr').value.trim(), en: document.getElementById('mediaAltEn').value.trim() },
//   };
//   if (!data.url) { showToast('الرابط مطلوب'); return; }
//   if (mediaId) {
//     const idx = mediaFiles.findIndex(x => x.id === mediaId);
//     if (idx >= 0) mediaFiles[idx] = { ...mediaFiles[idx], ...data };
//     logChange('الوسائط', data.name, 'تعديل وسائط', '', '');
//   } else {
//     mediaFiles.push({ id: 'med-' + Date.now(), ...data });
//     logChange('الوسائط', data.name, 'إضافة وسائط', '', '');
//   }
//   saveAll();
//   closeMediaEditor();
//   showToast(mediaId ? `تم تعديل «${data.name}»` : `تمت إضافة «${data.name}»`, { actionLabel: 'عرض', onAction: () => navigate('/media') });
//   rerenderMedia();
// }

// async function deleteMedia(mediaId) {
//   const m = mediaFiles.find(x => x.id === mediaId);
//   if (!m) return;
//   const usages = findImageUsages(m.url);
//   if (usages.length > 0) {
//     const listText = usages.map(u => `${u.page} › ${u.block} › ${u.field}`).join(' • ');
//     await confirmDialog({
//       title: 'لا يمكن الحذف — الصورة مستخدمة',
//       message: `الصورة مستخدمة في ${formatNumber(usages.length)} مكان:\n${listText}\n\nغيّرها من هذه الأماكن أولًا ثم احذفها.`,
//       confirmLabel: 'حسنًا', cancelLabel: 'إغلاق', danger: false,
//     });
//     return;
//   }
//   const ok = await confirmDialog({ title:'حذف الوسائط', message:`حذف "${m.name}"؟`, confirmLabel:'حذف' });
//   if (!ok) return;
//   mediaFiles.splice(mediaFiles.indexOf(m), 1);
//   logChange('الوسائط', m.name, 'حذف صورة', m.name, '');
//   saveAll();
//   rerenderMedia();
//   showToast(`تم حذف «${m.name}»`);
// }

// function copyMediaUrl(mediaId) {
//   const m = mediaFiles.find(x => x.id === mediaId);
//   if (!m) return;
//   if (navigator.clipboard) navigator.clipboard.writeText(m.url).then(() => showToast('تم نسخ الرابط'));
//   else showToast('تعذر النسخ');
// }







































// /* =========================================================
//    PAGE — MEDIA LIBRARY (Drag&Drop + Progress + Usage)
// ========================================================= */

// Pages.media = function() {
//   window.__mediaFilter = window.__mediaFilter || { q:'', usage:'all' };
//   const f = window.__mediaFilter;
//   const items = mediaFiles.filter(m => {
//     if (f.q && !(m.name || '').toLowerCase().includes(f.q.toLowerCase()) && !(m.alt?.ar || '').toLowerCase().includes(f.q.toLowerCase())) return false;
//     if (f.usage !== 'all') {
//       const used = findImageUsages(m.url).length > 0;
//       if (f.usage === 'used' && !used) return false;
//       if (f.usage === 'unused' && used) return false;
//     }
//     return true;
//   });

//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-bold text-ink">مكتبة الوسائط</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(mediaFiles.length)} ملف — ${formatNumber(items.length)} ظاهر</p>
//       </div>
//       <button onclick="openAddMedia()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> إضافة وسائط</button>
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4 md:mb-6">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="mediaSearch" type="text" value="${escapeAttr(f.q)}" oninput="window.__mediaFilter.q=this.value; rerenderMedia()" placeholder="بحث بالاسم أو alt..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">الاستخدام:</span>
//         <button onclick="window.__mediaFilter.usage='all'; rerenderMedia()" class="pill ${f.usage === 'all' ? 'active' : ''}">الكل</button>
//         <button onclick="window.__mediaFilter.usage='used'; rerenderMedia()" class="pill ${f.usage === 'used' ? 'active' : ''}">مستخدمة</button>
//         <button onclick="window.__mediaFilter.usage='unused'; rerenderMedia()" class="pill ${f.usage === 'unused' ? 'active' : ''}">غير مستخدمة</button>
//       </div>
//     </div>

//     <div id="mediaDropzone" ondragover="event.preventDefault(); this.classList.add('border-primary','bg-primary-50/30')" ondragleave="this.classList.remove('border-primary','bg-primary-50/30')" ondrop="event.preventDefault(); this.classList.remove('border-primary','bg-primary-50/30'); handleMediaDrop(event.dataTransfer.files)" class="rounded-xl border-2 border-dashed border-transparent transition-all">
//       <div class="hidden md:flex items-center justify-center gap-2 py-3 text-xs text-ink-quaternary mb-2">
//         <i data-lucide="upload-cloud" class="w-4 h-4"></i> اسحب الصور وأفلتها هنا لرفعها
//       </div>
//       <div id="mediaProgress" class="hidden mb-4 bg-white rounded-xl border border-gray-200 p-3">
//         <div class="flex items-center justify-between text-xs text-ink-secondary mb-1"><span>جاري الرفع...</span><span id="mediaProgressPct">0%</span></div>
//         <div class="h-2 rounded-full bg-gray-200 overflow-hidden"><div id="mediaProgressBar" class="h-full bg-primary transition-all" style="width:0%"></div></div>
//       </div>

//       ${items.length === 0 ? renderEmptyState({
//         icon: 'image',
//         title: 'لا توجد صور مطابقة',
//         description: f.q ? 'جرّب تعديل كلمة البحث أو فلتر الاستخدام.' : 'ابدأ برفع صورة جديدة إلى المكتبة.',
//         actionLabel: 'إضافة وسائط',
//         onAction: 'openAddMedia()'
//       }) : `
//       <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
//         ${items.map(m => {
//           const usages = findImageUsages(m.url);
//           const used = usages.length > 0;
//           return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//             <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative">
//               <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" alt="${escapeAttr(m.alt?.ar || m.name)}">
//               <span class="absolute top-2 right-2 ${used ? 'bg-warning text-white' : 'bg-gray-700 text-white'} text-[10px] px-2 py-0.5 rounded font-medium">${used ? 'مستخدمة (' + formatNumber(usages.length) + ')' : 'غير مستخدمة'}</span>
//               <div class="absolute top-2 left-2 flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
//                 <button onclick="editMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="تعديل" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//                 <button onclick="copyMediaUrl('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="نسخ الرابط" aria-label="نسخ"><i data-lucide="copy" class="w-4 h-4"></i></button>
//                 <button onclick="deleteMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//               </div>
//             </div>
//             <div class="p-3">
//               <div class="text-sm font-medium text-ink truncate" title="${escapeAttr(m.name)}">${escapeHtml(m.name)}</div>
//               <div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size || '')}</span><span>${escapeHtml(m.date || '')}</span></div>
//               ${used ? `
//                 <div class="mt-2 pt-2 border-t border-gray-100">
//                   <div class="text-[10px] text-ink-tertiary mb-1">مستخدمة في:</div>
//                   <div class="space-y-0.5">
//                     ${usages.slice(0, 3).map(u => `<div class="text-[10px] text-ink-secondary truncate" title="${escapeAttr(u.page + ' › ' + u.block + ' › ' + u.field)}">${escapeHtml(u.page)} › ${escapeHtml(u.block)} › ${escapeHtml(u.field)}</div>`).join('')}
//                     ${usages.length > 3 ? `<div class="text-[10px] text-ink-quaternary">+${formatNumber(usages.length - 3)} أخرى</div>` : ''}
//                   </div>
//                 </div>` : ''}
//             </div>
//           </div>`;
//         }).join('')}
//       </div>`}
//     </div>
//   </div>`;
// };

// function rerenderMedia() {
//   if (window.state && window.state.route === '/media') {
//     document.getElementById('page').innerHTML = Pages.media();
//     refreshIcons();
//   }
// }

// function handleMediaDrop(files) {
//   if (!files || files.length === 0) return;
//   Array.from(files).slice(0, 5).forEach(file => uploadMediaFile(file));
// }

// function uploadMediaFile(file) {
//   if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
//   if (file.size > 500 * 1024) { showToast('حجم الصورة كبير (الحد 500KB)'); return; }
//   const wrap = document.getElementById('mediaProgress');
//   const bar = document.getElementById('mediaProgressBar');
//   const pct = document.getElementById('mediaProgressPct');
//   if (wrap) wrap.classList.remove('hidden');

//   let p = 0;
//   const int = setInterval(() => {
//     p = Math.min(100, p + 20);
//     if (bar) bar.style.width = p + '%';
//     if (pct) pct.textContent = p + '%';
//     if (p >= 100) {
//       clearInterval(int);
//       setTimeout(() => {
//         if (wrap) wrap.classList.add('hidden');
//         const reader = new FileReader();
//         reader.onload = e => {
//           mediaFiles.push({
//             id: 'med-' + Date.now(),
//             name: file.name,
//             url: e.target.result,
//             size: Math.round(file.size / 1024) + ' KB',
//             date: formatDateShort(new Date().toISOString()),
//             alt: { ar:'', en:'' },
//           });
//           saveAll();
//           logChange('الوسائط', file.name, 'رفع صورة', '', '');
//           showToast(`تم رفع «${file.name}»`, { actionLabel: 'عرض', onAction: () => navigate('/media') });
//           rerenderMedia();
//         };
//         reader.readAsDataURL(file);
//       }, 100);
//     }
//   }, 80);
// }

// function openMediaEditor(mediaId) {
//   const isEdit = !!mediaId;
//   const m = isEdit ? mediaFiles.find(x => x.id === mediaId) : { name:'', url:'', size:'', date: formatDateShort(new Date().toISOString()), alt:{ ar:'', en:'' } };
//   if (!m) return;
//   if (document.getElementById('mediaDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="mediaDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeMediaEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">${isEdit ? 'تعديل الوسائط' : 'إضافة وسائط'}</div>
//           </div>
//           <button onclick="closeMediaEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الملف</label>
//             <input id="mediaName" type="text" value="${escapeAttr(m.name)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (URL)</label>
//             <input id="mediaUrl" type="text" dir="ltr" value="${escapeAttr(m.url)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="https://...">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحجم</label>
//             <input id="mediaSize" type="text" value="${escapeAttr(m.size || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="245 KB">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — عربي</label>
//             <input id="mediaAltAr" type="text" value="${escapeAttr(m.alt?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — English</label>
//             <input id="mediaAltEn" type="text" dir="ltr" value="${escapeAttr(m.alt?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeMediaEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveMedia('${mediaId || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openAddMedia() { openMediaEditor(''); }
// function editMedia(mediaId) { openMediaEditor(mediaId); }
// function closeMediaEditor() { const el = document.getElementById('mediaDrawer'); if (el) el.remove(); }

// function saveMedia(mediaId) {
//   const data = {
//     name: document.getElementById('mediaName').value.trim() || 'untitled',
//     url: document.getElementById('mediaUrl').value.trim(),
//     size: document.getElementById('mediaSize').value.trim() || '—',
//     date: formatDateShort(new Date().toISOString()),
//     alt: { ar: document.getElementById('mediaAltAr').value.trim(), en: document.getElementById('mediaAltEn').value.trim() },
//   };
//   if (!data.url) { showToast('الرابط مطلوب'); return; }
//   if (mediaId) {
//     const idx = mediaFiles.findIndex(x => x.id === mediaId);
//     if (idx >= 0) mediaFiles[idx] = { ...mediaFiles[idx], ...data };
//     logChange('الوسائط', data.name, 'تعديل وسائط', '', '');
//   } else {
//     mediaFiles.push({ id: 'med-' + Date.now(), ...data });
//     logChange('الوسائط', data.name, 'إضافة وسائط', '', '');
//   }
//   saveAll();
//   closeMediaEditor();
//   showToast(mediaId ? `تم تعديل «${data.name}»` : `تمت إضافة «${data.name}»`, { actionLabel: 'عرض', onAction: () => navigate('/media') });
//   rerenderMedia();
// }

// async function deleteMedia(mediaId) {
//   const m = mediaFiles.find(x => x.id === mediaId);
//   if (!m) return;
//   const usages = findImageUsages(m.url);
//   if (usages.length > 0) {
//     const listText = usages.map(u => `${u.page} › ${u.block} › ${u.field}`).join(' • ');
//     await confirmDialog({
//       title: 'لا يمكن الحذف — الصورة مستخدمة',
//       message: `الصورة مستخدمة في ${formatNumber(usages.length)} مكان:\n${listText}\n\nغيّرها من هذه الأماكن أولًا ثم احذفها.`,
//       confirmLabel: 'حسنًا', cancelLabel: 'إغلاق', danger: false,
//     });
//     return;
//   }
//   const ok = await confirmDialog({ title:'حذف الوسائط', message:`حذف "${m.name}"؟`, confirmLabel:'حذف' });
//   if (!ok) return;
//   mediaFiles.splice(mediaFiles.indexOf(m), 1);
//   logChange('الوسائط', m.name, 'حذف صورة', m.name, '');
//   saveAll();
//   rerenderMedia();
//   showToast(`تم حذف «${m.name}»`);
// }

// function copyMediaUrl(mediaId) {
//   const m = mediaFiles.find(x => x.id === mediaId);
//   if (!m) return;
//   if (navigator.clipboard) navigator.clipboard.writeText(m.url).then(() => showToast('تم نسخ الرابط'));
//   else showToast('تعذر النسخ');
// }


















// /* =========================================================
//    PAGE — MEDIA LIBRARY
//    «مستخدمة في» + بحث/فلتر + منع حذف الصور المستخدمة
//    (كل العمليات بالـ id مش بالـ index)
// ========================================================= */

// Pages.media = function(){
//   window.__mediaFilter = window.__mediaFilter || { q:'', usage:'all' };
//   const f = window.__mediaFilter;
//   const items = mediaFiles.filter(m => {
//     if (f.q && !(m.name||'').toLowerCase().includes(f.q.toLowerCase())) return false;
//     if (f.usage !== 'all') {
//       const used = findImageUsages(m.url).length > 0;
//       if (f.usage === 'used' && !used) return false;
//       if (f.usage === 'unused' && used) return false;
//     }
//     return true;
//   });
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">مكتبة الوسائط</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">${mediaFiles.length} ملف — ${items.length} ظاهر</p></div>
//       <button onclick="openAddMedia()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> إضافة وسائط</button>
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4 md:mb-6">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="mediaSearch" type="text" value="${escapeAttr(f.q)}" oninput="window.__mediaFilter.q=this.value; rerenderMedia()" placeholder="بحث بالاسم..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">الاستخدام:</span>
//         <button onclick="window.__mediaFilter.usage='all'; rerenderMedia()" class="pill ${f.usage==='all'?'active':''}">الكل</button>
//         <button onclick="window.__mediaFilter.usage='used'; rerenderMedia()" class="pill ${f.usage==='used'?'active':''}">مستخدمة</button>
//         <button onclick="window.__mediaFilter.usage='unused'; rerenderMedia()" class="pill ${f.usage==='unused'?'active':''}">غير مستخدمة</button>
//       </div>
//     </div>

//     <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
//       ${items.length === 0 ? `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد صور مطابقة</div>` :
//         items.map(m => {
//           const usages = findImageUsages(m.url);
//           const used = usages.length > 0;
//           return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//             <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative">
//               <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
//               <span class="absolute top-2 right-2 ${used?'bg-warning text-white':'bg-gray-700 text-white'} text-[10px] px-2 py-0.5 rounded font-medium">${used ? 'مستخدمة ('+usages.length+')' : 'غير مستخدمة'}</span>
//               <div class="absolute top-2 left-2 flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
//                 <button onclick="editMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="تعديل" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//                 <button onclick="copyMediaUrl('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="نسخ الرابط" aria-label="نسخ"><i data-lucide="copy" class="w-4 h-4"></i></button>
//                 <button onclick="deleteMedia('${escapeAttr(m.id)}')" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//               </div>
//             </div>
//             <div class="p-3">
//               <div class="text-sm font-medium text-ink truncate" title="${escapeAttr(m.name)}">${escapeHtml(m.name)}</div>
//               <div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size||'')}</span><span>${escapeHtml(m.date||'')}</span></div>
//               ${used ? `
//                 <div class="mt-2 pt-2 border-t border-gray-100">
//                   <div class="text-[10px] text-ink-tertiary mb-1">مستخدمة في:</div>
//                   <div class="space-y-0.5">
//                     ${usages.slice(0,3).map(u => `<div class="text-[10px] text-ink-secondary truncate" title="${escapeAttr(u.page + ' › ' + u.block + ' › ' + u.field)}">${escapeHtml(u.page)} › ${escapeHtml(u.block)} › ${escapeHtml(u.field)}</div>`).join('')}
//                     ${usages.length > 3 ? `<div class="text-[10px] text-ink-quaternary">+${usages.length - 3} أخرى</div>` : ''}
//                   </div>
//                 </div>
//               ` : ''}
//             </div>
//           </div>`;
//         }).join('')}
//     </div>
//   </div>`;
// };

// function rerenderMedia() {
//   if (window.state && window.state.route === '/media') {
//     document.getElementById('page').innerHTML = Pages.media();
//     refreshIcons();
//   }
// }

// function openMediaEditor(mediaId) {
//   const isEdit = !!mediaId;
//   const m = isEdit ? mediaFiles.find(x => x.id === mediaId) : { name:'', url:'', size:'', date: new Date().toISOString().slice(0,10), alt:{ar:'',en:''} };
//   if (!m) return;
//   if (document.getElementById('mediaDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="mediaDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeMediaEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">${isEdit ? 'تعديل الوسائط' : 'إضافة وسائط'}</div>
//           </div>
//           <button onclick="closeMediaEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الملف</label>
//             <input id="mediaName" type="text" value="${escapeAttr(m.name)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (URL)</label>
//             <input id="mediaUrl" type="text" dir="ltr" value="${escapeAttr(m.url)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="https://...">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحجم</label>
//             <input id="mediaSize" type="text" value="${escapeAttr(m.size||'')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="245 KB">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — عربي</label>
//             <input id="mediaAltAr" type="text" value="${escapeAttr(m.alt?.ar||'')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — English</label>
//             <input id="mediaAltEn" type="text" dir="ltr" value="${escapeAttr(m.alt?.en||'')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeMediaEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveMedia('${mediaId || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openAddMedia() { openMediaEditor(''); }
// function editMedia(mediaId) { openMediaEditor(mediaId); }
// function closeMediaEditor() { const el = document.getElementById('mediaDrawer'); if (el) el.remove(); }

// function saveMedia(mediaId) {
//   const data = {
//     name: document.getElementById('mediaName').value.trim() || 'untitled',
//     url: document.getElementById('mediaUrl').value.trim(),
//     size: document.getElementById('mediaSize').value.trim() || '—',
//     date: new Date().toISOString().slice(0,10),
//     alt: {
//       ar: document.getElementById('mediaAltAr').value.trim(),
//       en: document.getElementById('mediaAltEn').value.trim(),
//     },
//   };
//   if (!data.url) { showToast('الرابط مطلوب'); return; }
//   if (mediaId) {
//     const idx = mediaFiles.findIndex(x => x.id === mediaId);
//     if (idx >= 0) mediaFiles[idx] = { ...mediaFiles[idx], ...data };
//   } else {
//     mediaFiles.push({ id: 'med-' + Date.now(), ...data });
//   }
//   saveAll();
//   closeMediaEditor();
//   showToast(mediaId ? 'تم تعديل الوسائط' : 'تم إضافة الوسائط');
//   rerenderMedia();
// }

// async function deleteMedia(mediaId) {
//   const m = mediaFiles.find(x => x.id === mediaId);
//   if (!m) return;
//   const usages = findImageUsages(m.url);
//   if (usages.length > 0) {
//     const listText = usages.map(u => `${u.page} › ${u.block} › ${u.field}`).join(' • ');
//     await confirmDialog({
//       title: 'لا يمكن الحذف — الصورة مستخدمة',
//       message: `الصورة مستخدمة في ${usages.length} مكان:\n${listText}\n\nغيّرها من هذه الأماكن أولًا ثم احذفها.`,
//       confirmLabel: 'حسنًا',
//       cancelLabel: 'إغلاق',
//       danger: false,
//     });
//     return;
//   }
//   const ok = await confirmDialog({ title: 'حذف الوسائط', message: `حذف "${m.name}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   mediaFiles.splice(mediaFiles.indexOf(m), 1);
//   saveAll();
//   rerenderMedia();
//   showToast('تم حذف الوسائط');
// }

// function copyMediaUrl(mediaId) {
//   const m = mediaFiles.find(x => x.id === mediaId);
//   if (!m) return;
//   if (navigator.clipboard) {
//     navigator.clipboard.writeText(m.url).then(() => showToast('تم نسخ الرابط'));
//   } else {
//     showToast('تعذر النسخ');
//   }
// }

























// /* =========================================================
//    PAGE — MEDIA LIBRARY (mobile-first + CRUD)
// ========================================================= */

// Pages.media = function(){
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">مكتبة الوسائط</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الصور والوسائط (${mediaFiles.length} ملف).</p></div>
//       <button onclick="openAddMedia()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> إضافة وسائط</button>
//     </div>
//     <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
//       ${mediaFiles.length === 0 ? `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد ملفات — اضغط "إضافة وسائط"</div>` :
//         mediaFiles.map((m, i) => `
//         <div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//           <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative">
//             <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
//             <div class="absolute top-2 left-2 flex items-center gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
//               <button onclick="editMedia(${i})" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="تعديل" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//               <button onclick="copyMediaUrl(${i})" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="نسخ الرابط" aria-label="نسخ"><i data-lucide="copy" class="w-4 h-4"></i></button>
//               <button onclick="deleteMedia(${i})" class="touch-target w-10 h-10 md:w-8 md:h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//             </div>
//           </div>
//           <div class="p-3">
//             <div class="text-sm font-medium text-ink truncate" title="${escapeAttr(m.name)}">${escapeHtml(m.name)}</div>
//             <div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size||'')}</span><span>${escapeHtml(m.date||'')}</span></div>
//           </div>
//         </div>`).join('')}
//     </div>
//   </div>`;
// };

// function rerenderMedia() {
//   if (window.state && window.state.route === '/media') {
//     document.getElementById('page').innerHTML = Pages.media();
//     refreshIcons();
//   }
// }

// function openMediaEditor(idx) {
//   const isEdit = idx >= 0;
//   const m = isEdit ? mediaFiles[idx] : { name:'', url:'', size:'', date: new Date().toISOString().slice(0,10) };
//   if (document.getElementById('mediaDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="mediaDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeMediaEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">${isEdit ? 'تعديل الوسائط' : 'إضافة وسائط'}</div>
//           </div>
//           <button onclick="closeMediaEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الملف</label>
//             <input id="mediaName" type="text" value="${escapeAttr(m.name)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (URL)</label>
//             <input id="mediaUrl" type="text" dir="ltr" value="${escapeAttr(m.url)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="https://...">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحجم</label>
//             <input id="mediaSize" type="text" value="${escapeAttr(m.size||'')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="245 KB">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — عربي</label>
//             <input id="mediaAltAr" type="text" value="${escapeAttr(m.alt?.ar||'')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — English</label>
//             <input id="mediaAltEn" type="text" dir="ltr" value="${escapeAttr(m.alt?.en||'')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeMediaEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveMedia(${idx})" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openAddMedia() { openMediaEditor(-1); }
// function editMedia(idx) { openMediaEditor(idx); }
// function closeMediaEditor() { const el = document.getElementById('mediaDrawer'); if (el) el.remove(); }

// function saveMedia(idx) {
//   const data = {
//     name: document.getElementById('mediaName').value.trim() || 'untitled',
//     url: document.getElementById('mediaUrl').value.trim(),
//     size: document.getElementById('mediaSize').value.trim() || '—',
//     date: new Date().toISOString().slice(0,10),
//     alt: {
//       ar: document.getElementById('mediaAltAr').value.trim(),
//       en: document.getElementById('mediaAltEn').value.trim(),
//     },
//   };
//   if (!data.url) { showToast('الرابط مطلوب'); return; }
//   if (idx >= 0) {
//     mediaFiles[idx] = { ...mediaFiles[idx], ...data };
//   } else {
//     mediaFiles.push({ id: 'med-' + Date.now(), ...data });
//   }
//   saveAll();
//   closeMediaEditor();
//   showToast(idx >= 0 ? 'تم تعديل الوسائط' : 'تم إضافة الوسائط');
//   rerenderMedia();
// }

// async function deleteMedia(idx) {
//   const m = mediaFiles[idx];
//   const ok = await confirmDialog({ title: 'حذف الوسائط', message: `حذف "${m.name}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   mediaFiles.splice(idx, 1);
//   saveAll();
//   rerenderMedia();
//   showToast('تم حذف الوسائط');
// }

// function copyMediaUrl(idx) {
//   const url = mediaFiles[idx].url;
//   if (navigator.clipboard) {
//     navigator.clipboard.writeText(url).then(() => showToast('تم نسخ الرابط'));
//   } else {
//     showToast('تعذر النسخ');
//   }
// }












// Pages.media = function(){
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">مكتبة الوسائط</h1><p class="text-sm text-ink-tertiary mt-1">إدارة الصور والوسائط (${mediaFiles.length} ملف).</p></div>
//       <button onclick="openAddMedia()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> إضافة وسائط</button>
//     </div>
//     <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//       ${mediaFiles.length === 0 ? `<div class="col-span-full text-center py-12 text-ink-quaternary">لا توجد ملفات — اضغط "إضافة وسائط"</div>` :
//         mediaFiles.map((m, i) => `
//         <div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//           <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative">
//             <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
//             <div class="absolute top-2 left-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//               <button onclick="editMedia(${i})" class="w-8 h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//               <button onclick="copyMediaUrl(${i})" class="w-8 h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-primary flex items-center justify-center" title="نسخ الرابط"><i data-lucide="copy" class="w-4 h-4"></i></button>
//               <button onclick="deleteMedia(${i})" class="w-8 h-8 rounded-lg bg-white/90 shadow text-ink-tertiary hover:text-error flex items-center justify-center" title="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//             </div>
//           </div>
//           <div class="p-3">
//             <div class="text-sm font-medium text-ink truncate" title="${escapeAttr(m.name)}">${escapeHtml(m.name)}</div>
//             <div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size||'')}</span><span>${escapeHtml(m.date||'')}</span></div>
//           </div>
//         </div>`).join('')}
//     </div>
//   </div>`;
// };

// function rerenderMedia() {
//   if (window.state && window.state.route === '/media') {
//     document.getElementById('page').innerHTML = Pages.media();
//     refreshIcons();
//   }
// }

// function openMediaEditor(idx) {
//   const isEdit = idx >= 0;
//   const m = isEdit ? mediaFiles[idx] : { name:'', url:'', size:'', date: new Date().toISOString().slice(0,10) };
//   if (document.getElementById('mediaDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="mediaDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeMediaEditor()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">${isEdit ? 'تعديل الوسائط' : 'إضافة وسائط'}</div>
//           </div>
//           <button onclick="closeMediaEditor()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الملف</label>
//             <input id="mediaName" type="text" value="${escapeAttr(m.name)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (URL)</label>
//             <input id="mediaUrl" type="text" dir="ltr" value="${escapeAttr(m.url)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="https://...">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحجم</label>
//             <input id="mediaSize" type="text" value="${escapeAttr(m.size||'')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="245 KB">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — عربي</label>
//             <input id="mediaAltAr" type="text" value="${escapeAttr(m.alt?.ar||'')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">النص البديل (alt) — English</label>
//             <input id="mediaAltEn" type="text" dir="ltr" value="${escapeAttr(m.alt?.en||'')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <button onclick="closeMediaEditor()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveMedia(${idx})" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function openAddMedia() { openMediaEditor(-1); }
// function editMedia(idx) { openMediaEditor(idx); }
// function closeMediaEditor() { const el = document.getElementById('mediaDrawer'); if (el) el.remove(); }

// function saveMedia(idx) {
//   const data = {
//     name: document.getElementById('mediaName').value.trim() || 'untitled',
//     url: document.getElementById('mediaUrl').value.trim(),
//     size: document.getElementById('mediaSize').value.trim() || '—',
//     date: new Date().toISOString().slice(0,10),
//     alt: {
//       ar: document.getElementById('mediaAltAr').value.trim(),
//       en: document.getElementById('mediaAltEn').value.trim(),
//     },
//   };
//   if (!data.url) { showToast('الرابط مطلوب'); return; }
//   if (idx >= 0) {
//     mediaFiles[idx] = { ...mediaFiles[idx], ...data };
//   } else {
//     mediaFiles.push({ id: 'med-' + Date.now(), ...data });
//   }
//   saveAll();
//   closeMediaEditor();
//   showToast(idx >= 0 ? 'تم تعديل الوسائط' : 'تم إضافة الوسائط');
//   rerenderMedia();
// }

// async function deleteMedia(idx) {
//   const m = mediaFiles[idx];
//   const ok = await confirmDialog({ title: 'حذف الوسائط', message: `حذف "${m.name}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   mediaFiles.splice(idx, 1);
//   saveAll();
//   rerenderMedia();
//   showToast('تم حذف الوسائط');
// }

// function copyMediaUrl(idx) {
//   const url = mediaFiles[idx].url;
//   if (navigator.clipboard) {
//     navigator.clipboard.writeText(url).then(() => showToast('تم نسخ الرابط'));
//   } else {
//     showToast('تعذر النسخ');
//   }
// }














// /* =========================================================
//    PAGE — MEDIA LIBRARY
// ========================================================= */

// Pages.media = function(){
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">مكتبة الوسائط</h1><p class="text-sm text-ink-tertiary mt-1">إدارة الصور والوسائط المستخدمة في الموقع (${mediaFiles.length} ملف).</p></div>
//       <button onclick="showToast('اختر ملفات للرفع')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="upload" class="w-4 h-4"></i> رفع وسائط</button>
//     </div>
//     <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//       ${mediaFiles.map(m => `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//         <div class="aspect-[4/3] bg-gray-100 overflow-hidden relative"><img src="${escapeAttr(m.url)}" class="w-full h-full object-cover"></div>
//         <div class="p-3"><div class="text-sm font-medium text-ink truncate">${escapeHtml(m.name)}</div><div class="flex items-center justify-between text-[11px] text-ink-quaternary mt-1"><span>${escapeHtml(m.size)}</span><span>${escapeHtml(m.date)}</span></div></div>
//       </div>`).join('')}
//     </div>
//   </div>`;
// };