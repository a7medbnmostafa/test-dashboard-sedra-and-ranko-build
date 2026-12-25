/* =========================================================
   COMPONENTS — IMAGE PICKER MODAL (Drag&Drop + Progress)
   الصور تعتمد على imgTag + imgFallback من lib/placeholder.js
========================================================= */

let _pickerTargetPath = null;

function openImagePicker(targetPath, currentUrl, onPick) {
  if (document.getElementById('imagePickerModal')) return;
  _pickerTargetPath = targetPath;
  window.__pickerOnPick = onPick || null;
  window.__pickerCurrentUrl = currentUrl || '';
  window.__pickerFilter = '';

  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="imagePickerModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="imagePickerPanel" class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-3xl max-h-full md:max-h-[85vh] flex flex-col fade-in">
        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="image" class="w-4 h-4"></i></div>
            <div class="min-w-0"><div id="imagePickerTitle" class="font-bold text-ink truncate">تغيير الصورة</div><div id="imagePickerSub" class="text-[11px] text-ink-quaternary truncate">اختر من المكتبة أو ارفع صورة جديدة</div></div>
          </div>
          <button onclick="closeImagePicker()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق منتقي الصور"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
          <button class="picker-tab active px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 border-primary text-primary" data-ptab="library">من المكتبة</button>
          <button class="picker-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-ptab="upload">رفع جديد</button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6">
          <div id="pickerLibrary">
            <div class="relative mb-4">
              <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
              <input id="pickerSearch" type="text" oninput="filterPickerLibrary(this.value)" placeholder="بحث بالاسم..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
            </div>
            <div id="pickerGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"></div>
          </div>
          <div id="pickerUpload" class="hidden">
            <div id="pickerDropzone" ondragover="event.preventDefault(); this.classList.add('border-primary','bg-primary-50/40')" ondragleave="this.classList.remove('border-primary','bg-primary-50/40')" ondrop="event.preventDefault(); this.classList.remove('border-primary','bg-primary-50/40'); handlePickerUpload(event.dataTransfer.files[0])" class="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 md:p-8 text-center transition-all">
              <input id="pickerFileInput" type="file" accept="image/*" class="hidden" onchange="handlePickerUpload(this.files[0])">
              <button type="button" onclick="document.getElementById('pickerFileInput').click()" class="inline-flex flex-col items-center">
                <i data-lucide="upload-cloud" class="w-10 h-10 text-ink-quaternary mb-3"></i>
                <span class="text-sm font-medium text-ink mb-1">اسحب صورة هنا أو اضغط للاختيار</span>
                <span class="text-xs text-ink-tertiary">PNG, JPG, WEBP — حتى 500KB</span>
              </button>
            </div>
            <div id="pickerProgressWrap" class="hidden mt-4">
              <div class="flex items-center justify-between text-xs text-ink-secondary mb-1"><span>جاري الرفع...</span><span id="pickerProgressPct">0%</span></div>
              <div class="h-2 rounded-full bg-gray-200 overflow-hidden"><div id="pickerProgressBar" class="h-full bg-primary transition-all duration-150" style="width:0%"></div></div>
            </div>
            <div id="pickerUploadPreview" class="mt-4"></div>
          </div>
        </div>
      </div>
    </div>`);

  renderPickerLibrary();
  refreshIcons();

  document.querySelectorAll('.picker-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.picker-tab').forEach(t => {
        t.classList.remove('active', 'border-primary', 'text-primary');
        t.classList.add('text-ink-tertiary', 'border-transparent');
      });
      tab.classList.remove('text-ink-tertiary', 'border-transparent');
      tab.classList.add('active', 'border-primary', 'text-primary');
      document.getElementById('pickerLibrary').classList.toggle('hidden', tab.dataset.ptab !== 'library');
      document.getElementById('pickerUpload').classList.toggle('hidden', tab.dataset.ptab !== 'upload');
    });
  });

  const pickerRoot = document.getElementById('imagePickerModal');
  if (pickerRoot) {
    OverlayManager.open({
      id: 'imagePickerModal',
      type: 'dialog',
      root: pickerRoot,
      panel: document.getElementById('imagePickerPanel'),
      labelledBy: 'imagePickerTitle',
      describedBy: 'imagePickerSub',
      initialFocus: '#pickerSearch',
      dismissible: true,
      closeOnBackdrop: true,
      onClose: () => {
        const el = document.getElementById('imagePickerModal');
        if (el) el.remove();
        _pickerTargetPath = null;
        window.__pickerCurrentUrl = null;
        window.__pickerFilter = '';
        window.__pickerOnPick = null;
      }
    });
  }
}

function closeImagePicker() {
  if (window.OverlayManager && OverlayManager.isOpen('imagePickerModal')) {
    OverlayManager.close('imagePickerModal');
    return;
  }
  const el = document.getElementById('imagePickerModal');
  if (el) el.remove();
  _pickerTargetPath = null;
  window.__pickerCurrentUrl = null;
  window.__pickerFilter = '';
  window.__pickerOnPick = null;
}

function renderPickerLibrary() {
  const grid = document.getElementById('pickerGrid');
  if (!grid) return;
  const q = (window.__pickerFilter || '').toLowerCase();
  const items = mediaFiles.filter(m =>
    !q || (m.name || '').toLowerCase().includes(q) || (m.alt?.ar || '').toLowerCase().includes(q)
  );
  if (items.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm">لا توجد صور مطابقة</div>`;
    return;
  }
  grid.innerHTML = items.map(m => {
    const isCurrent = window.__pickerCurrentUrl && m.url === window.__pickerCurrentUrl;
    return `<button type="button" onclick="pickFromLibrary('${escapeAttr(m.url)}')" class="group relative aspect-[4/3] rounded-lg border-2 ${isCurrent ? 'border-primary' : 'border-gray-200'} overflow-hidden bg-gray-100 hover:border-primary transition-all">
      ${imgTag(m.url, m.name, 'w-full h-full object-cover', m.alt?.ar || m.name)}
      ${isCurrent ? `<span class="absolute top-1.5 right-1.5 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold z-10">الحالية</span>` : ''}
      <div class="absolute inset-x-0 bottom-0 bg-black/75 p-2 z-10">
        <div class="text-[11px] text-white font-medium truncate">${escapeHtml(m.name)}</div>
      </div>
    </button>`;
  }).join('');
  refreshIcons();
}

function filterPickerLibrary(val) { window.__pickerFilter = val; renderPickerLibrary(); }

function pickFromLibrary(url) {
  if (window.__pickerOnPick) {
    window.__pickerOnPick(url);
    closeImagePicker();
    return;
  }
  if (!_pickerTargetPath) return;
  applyPickedImage(url);
  closeImagePicker();
}

function applyPickedImage(url) {
  const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
  if (!block) return;
  setByPath(block, _pickerTargetPath, url);
  DrawerState.dirty = true;
  scheduleSave();
  const drawerEl = document.getElementById('drawer');
  if (drawerEl && !drawerEl.classList.contains('hidden')) renderEditorDrawer();
}

function uploadFileWithProgress(file, onDone) {
  const bar = document.getElementById('pickerProgressBar');
  const pct = document.getElementById('pickerProgressPct');
  const wrap = document.getElementById('pickerProgressWrap');
  if (wrap) wrap.classList.remove('hidden');

  let p = 0;
  const interval = setInterval(() => {
    p = Math.min(100, p + 20);
    if (bar) bar.style.width = p + '%';
    if (pct) pct.textContent = p + '%';
    if (p >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        if (wrap) wrap.classList.add('hidden');
        onDone();
      }, 150);
    }
  }, 90);
}

function handlePickerUpload(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
  const MAX = 500 * 1024;
  if (file.size > MAX) { showToast('حجم الصورة كبير جدًا (الحد 500KB)'); return; }

  uploadFileWithProgress(file, () => {
    const reader = new FileReader();
    reader.onload = e => {
      const dataUrl = e.target.result;
      const newMedia = {
        id: 'med-' + Date.now(),
        name: file.name,
        url: dataUrl,
        size: Math.round(file.size / 1024) + ' KB',
        date: formatDateShort(new Date().toISOString()),
        alt: { ar:'', en:'' },
      };
      mediaFiles.push(newMedia);
      saveAll();
      logChange('الوسائط', file.name, 'رفع صورة', '', file.size + ' bytes');

      const prev = document.getElementById('pickerUploadPreview');
      if (prev) {
        prev.innerHTML = `<div class="rounded-lg border border-success bg-success-50 p-3 flex flex-wrap items-center gap-3">
          <div class="img-thumb">${imgTag(dataUrl, file.name, '', file.name)}</div>
          <div class="flex-1 min-w-[120px]">
            <div class="text-sm font-medium text-ink truncate">${escapeHtml(file.name)}</div>
            <div class="text-xs text-ink-tertiary">تمت الإضافة للمكتبة</div>
          </div>
          <button type="button" onclick="pickFromLibrary('${escapeAttr(dataUrl)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-primary text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0">استخدام هذه الصورة</button>
        </div>`;
      }
      refreshIcons();
      showToast('تم رفع الصورة — اضغط «استخدام هذه الصورة»');
    };
    reader.readAsDataURL(file);
  });
}



















// /* =========================================================
//    COMPONENTS — IMAGE PICKER MODAL (Drag&Drop + Progress)
// ========================================================= */

// let _pickerTargetPath = null;

// function openImagePicker(targetPath, currentUrl, onPick) {
//   if (document.getElementById('imagePickerModal')) return;
//   _pickerTargetPath = targetPath;
//   window.__pickerOnPick = onPick || null;
//   window.__pickerCurrentUrl = currentUrl || '';
//   window.__pickerFilter = '';

//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="imagePickerModal">
//       <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeImagePicker()"></div>
//       <div class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-3xl max-h-full md:max-h-[85vh] flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">تغيير الصورة</div><div class="text-[11px] text-ink-quaternary truncate">اختر من المكتبة أو ارفع صورة جديدة</div></div>
//           </div>
//           <button onclick="closeImagePicker()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
//           <button class="picker-tab active px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 border-primary text-primary" data-ptab="library">من المكتبة</button>
//           <button class="picker-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-ptab="upload">رفع جديد</button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6">
//           <div id="pickerLibrary">
//             <div class="relative mb-4">
//               <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//               <input id="pickerSearch" type="text" oninput="filterPickerLibrary(this.value)" placeholder="بحث بالاسم..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//             </div>
//             <div id="pickerGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"></div>
//           </div>
//           <div id="pickerUpload" class="hidden">
//             <div id="pickerDropzone" ondragover="event.preventDefault(); this.classList.add('border-primary','bg-primary-50/40')" ondragleave="this.classList.remove('border-primary','bg-primary-50/40')" ondrop="event.preventDefault(); this.classList.remove('border-primary','bg-primary-50/40'); handlePickerUpload(event.dataTransfer.files[0])" class="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 md:p-8 text-center transition-all">
//               <input id="pickerFileInput" type="file" accept="image/*" class="hidden" onchange="handlePickerUpload(this.files[0])">
//               <button type="button" onclick="document.getElementById('pickerFileInput').click()" class="inline-flex flex-col items-center">
//                 <i data-lucide="upload-cloud" class="w-10 h-10 text-ink-quaternary mb-3"></i>
//                 <span class="text-sm font-medium text-ink mb-1">اسحب صورة هنا أو اضغط للاختيار</span>
//                 <span class="text-xs text-ink-tertiary">PNG, JPG, WEBP — حتى 500KB</span>
//               </button>
//             </div>
//             <div id="pickerProgressWrap" class="hidden mt-4">
//               <div class="flex items-center justify-between text-xs text-ink-secondary mb-1"><span>جاري الرفع...</span><span id="pickerProgressPct">0%</span></div>
//               <div class="h-2 rounded-full bg-gray-200 overflow-hidden"><div id="pickerProgressBar" class="h-full bg-primary transition-all duration-150" style="width:0%"></div></div>
//             </div>
//             <div id="pickerUploadPreview" class="mt-4"></div>
//           </div>
//         </div>
//       </div>
//     </div>`);

//   renderPickerLibrary();
//   refreshIcons();

//   document.querySelectorAll('.picker-tab').forEach(tab => {
//     tab.addEventListener('click', () => {
//       document.querySelectorAll('.picker-tab').forEach(t => {
//         t.classList.remove('active', 'border-primary', 'text-primary');
//         t.classList.add('text-ink-tertiary', 'border-transparent');
//       });
//       tab.classList.remove('text-ink-tertiary', 'border-transparent');
//       tab.classList.add('active', 'border-primary', 'text-primary');
//       document.getElementById('pickerLibrary').classList.toggle('hidden', tab.dataset.ptab !== 'library');
//       document.getElementById('pickerUpload').classList.toggle('hidden', tab.dataset.ptab !== 'upload');
//     });
//   });
// }

// function closeImagePicker() {
//   const el = document.getElementById('imagePickerModal');
//   if (el) el.remove();
//   _pickerTargetPath = null;
//   window.__pickerCurrentUrl = null;
//   window.__pickerFilter = '';
//   window.__pickerOnPick = null;
// }

// function renderPickerLibrary() {
//   const grid = document.getElementById('pickerGrid');
//   if (!grid) return;
//   const q = (window.__pickerFilter || '').toLowerCase();
//   const items = mediaFiles.filter(m => !q || (m.name || '').toLowerCase().includes(q) || (m.alt?.ar || '').toLowerCase().includes(q));
//   if (items.length === 0) {
//     grid.innerHTML = `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm">لا توجد صور مطابقة</div>`;
//     return;
//   }
//   grid.innerHTML = items.map(m => {
//     const isCurrent = window.__pickerCurrentUrl && m.url === window.__pickerCurrentUrl;
//     return `<button type="button" onclick="pickFromLibrary('${escapeAttr(m.url)}')" class="group relative aspect-[4/3] rounded-lg border-2 ${isCurrent ? 'border-primary' : 'border-gray-200'} overflow-hidden bg-gray-100 hover:border-primary transition-all">
//       <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.parentElement.classList.add('bg-gray-100')">
//       ${isCurrent ? `<span class="absolute top-1.5 right-1.5 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold">الحالية</span>` : ''}
//       <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
//         <div class="text-[11px] text-white font-medium truncate">${escapeHtml(m.name)}</div>
//       </div>
//     </button>`;
//   }).join('');
//   refreshIcons();
// }

// function filterPickerLibrary(val) { window.__pickerFilter = val; renderPickerLibrary(); }

// function pickFromLibrary(url) {
//   if (window.__pickerOnPick) {
//     window.__pickerOnPick(url);
//     closeImagePicker();
//     return;
//   }
//   if (!_pickerTargetPath) return;
//   applyPickedImage(url);
//   closeImagePicker();
// }

// function applyPickedImage(url) {
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   setByPath(block, _pickerTargetPath, url);
//   DrawerState.dirty = true;
//   scheduleSave();
//   const drawerEl = document.getElementById('drawer');
//   if (drawerEl && !drawerEl.classList.contains('hidden')) renderEditorDrawer();
// }

// function uploadFileWithProgress(file, onDone) {
//   const bar = document.getElementById('pickerProgressBar');
//   const pct = document.getElementById('pickerProgressPct');
//   const wrap = document.getElementById('pickerProgressWrap');
//   if (wrap) wrap.classList.remove('hidden');

//   let p = 0;
//   const interval = setInterval(() => {
//     p = Math.min(100, p + 20);
//     if (bar) bar.style.width = p + '%';
//     if (pct) pct.textContent = p + '%';
//     if (p >= 100) {
//       clearInterval(interval);
//       setTimeout(() => {
//         if (wrap) wrap.classList.add('hidden');
//         onDone();
//       }, 150);
//     }
//   }, 90);
// }

// function handlePickerUpload(file) {
//   if (!file) return;
//   if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
//   const MAX = 500 * 1024;
//   if (file.size > MAX) { showToast('حجم الصورة كبير جدًا (الحد 500KB)'); return; }

//   uploadFileWithProgress(file, () => {
//     const reader = new FileReader();
//     reader.onload = e => {
//       const dataUrl = e.target.result;
//       const newMedia = {
//         id: 'med-' + Date.now(),
//         name: file.name,
//         url: dataUrl,
//         size: Math.round(file.size / 1024) + ' KB',
//         date: formatDateShort(new Date().toISOString()),
//         alt: { ar:'', en:'' },
//       };
//       mediaFiles.push(newMedia);
//       saveAll();
//       logChange('الوسائط', file.name, 'رفع صورة', '', file.size + ' bytes');

//       const prev = document.getElementById('pickerUploadPreview');
//       if (prev) {
//         prev.innerHTML = `<div class="rounded-lg border border-success bg-success-50 p-3 flex flex-wrap items-center gap-3">
//           <img src="${escapeAttr(dataUrl)}" class="w-14 h-14 rounded-lg object-cover flex-shrink-0">
//           <div class="flex-1 min-w-[120px]">
//             <div class="text-sm font-medium text-ink truncate">${escapeHtml(file.name)}</div>
//             <div class="text-xs text-ink-tertiary">تمت الإضافة للمكتبة</div>
//           </div>
//           <button type="button" onclick="pickFromLibrary('${escapeAttr(dataUrl)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-primary text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0">استخدام هذه الصورة</button>
//         </div>`;
//       }
//       refreshIcons();
//       showToast('تم رفع الصورة — اضغط «استخدام هذه الصورة»');
//     };
//     reader.readAsDataURL(file);
//   });
// }















// /* =========================================================
//    COMPONENTS — IMAGE PICKER MODAL
//    تبويبين: من المكتبة / رفع جديد
//    يدعم وضعين: مسار في الدرج (افتراضي) أو callback (للـ SEO)
// ========================================================= */

// let _pickerTargetPath = null;

// function openImagePicker(targetPath, currentUrl, onPick) {
//   if (document.getElementById('imagePickerModal')) return;
//   _pickerTargetPath = targetPath;
//   window.__pickerOnPick = onPick || null;
//   window.__pickerCurrentUrl = currentUrl || '';
//   window.__pickerFilter = '';

//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="imagePickerModal">
//       <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeImagePicker()"></div>
//       <div class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-3xl max-h-full md:max-h-[85vh] flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">تغيير الصورة</div><div class="text-[11px] text-ink-quaternary truncate">اختر من المكتبة أو ارفع صورة جديدة</div></div>
//           </div>
//           <button onclick="closeImagePicker()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>

//         <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
//           <button class="picker-tab active px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 border-primary text-primary" data-ptab="library">من المكتبة</button>
//           <button class="picker-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-ptab="upload">رفع جديد</button>
//         </div>

//         <div class="flex-1 overflow-y-auto p-4 md:p-6">
//           <div id="pickerLibrary">
//             <div class="relative mb-4">
//               <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//               <input id="pickerSearch" type="text" oninput="filterPickerLibrary(this.value)" placeholder="بحث بالاسم..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//             </div>
//             <div id="pickerGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"></div>
//           </div>

//           <div id="pickerUpload" class="hidden">
//             <label class="block rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 md:p-8 text-center cursor-pointer hover:border-primary hover:bg-primary-50/30 transition-all">
//               <input type="file" accept="image/*" class="hidden" onchange="handlePickerUpload(this.files[0])">
//               <i data-lucide="upload-cloud" class="w-10 h-10 text-ink-quaternary mx-auto mb-3"></i>
//               <div class="text-sm font-medium text-ink mb-1">اسحب صورة هنا أو اضغط للاختيار</div>
//               <div class="text-xs text-ink-tertiary">PNG, JPG, WEBP — حتى 500KB للحفظ الآمن</div>
//             </label>
//             <div id="pickerUploadPreview" class="mt-4"></div>
//           </div>
//         </div>
//       </div>
//     </div>`);

//   renderPickerLibrary();
//   refreshIcons();

//   document.querySelectorAll('.picker-tab').forEach(tab => {
//     tab.addEventListener('click', () => {
//       document.querySelectorAll('.picker-tab').forEach(t => {
//         t.classList.remove('active', 'border-primary', 'text-primary');
//         t.classList.add('text-ink-tertiary', 'border-transparent');
//       });
//       tab.classList.remove('text-ink-tertiary', 'border-transparent');
//       tab.classList.add('active', 'border-primary', 'text-primary');
//       document.getElementById('pickerLibrary').classList.toggle('hidden', tab.dataset.ptab !== 'library');
//       document.getElementById('pickerUpload').classList.toggle('hidden', tab.dataset.ptab !== 'upload');
//     });
//   });
// }

// function closeImagePicker() {
//   const el = document.getElementById('imagePickerModal');
//   if (el) el.remove();
//   _pickerTargetPath = null;
//   window.__pickerCurrentUrl = null;
//   window.__pickerFilter = '';
//   window.__pickerOnPick = null;
// }

// function renderPickerLibrary() {
//   const grid = document.getElementById('pickerGrid');
//   if (!grid) return;
//   const q = (window.__pickerFilter || '').toLowerCase();
//   const items = mediaFiles.filter(m => !q || (m.name || '').toLowerCase().includes(q));
//   if (items.length === 0) {
//     grid.innerHTML = `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm">لا توجد صور مطابقة</div>`;
//     return;
//   }
//   grid.innerHTML = items.map(m => {
//     const isCurrent = window.__pickerCurrentUrl && m.url === window.__pickerCurrentUrl;
//     return `<button type="button" onclick="pickFromLibrary('${escapeAttr(m.url)}')" class="group relative aspect-[4/3] rounded-lg border-2 ${isCurrent ? 'border-primary' : 'border-gray-200'} overflow-hidden bg-gray-100 hover:border-primary transition-all">
//       <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
//       ${isCurrent ? `<span class="absolute top-1.5 right-1.5 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold">الحالية</span>` : ''}
//       <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
//         <div class="text-[11px] text-white font-medium truncate">${escapeHtml(m.name)}</div>
//       </div>
//     </button>`;
//   }).join('');
//   refreshIcons();
// }

// function filterPickerLibrary(val) {
//   window.__pickerFilter = val;
//   renderPickerLibrary();
// }

// function pickFromLibrary(url) {
//   if (window.__pickerOnPick) {
//     window.__pickerOnPick(url);
//     closeImagePicker();
//     return;
//   }
//   if (!_pickerTargetPath) return;
//   applyPickedImage(url);
//   closeImagePicker();
// }

// function applyPickedImage(url) {
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   setByPath(block, _pickerTargetPath, url);
//   scheduleSave();
//   const drawerEl = document.getElementById('drawer');
//   if (drawerEl && !drawerEl.classList.contains('hidden')) {
//     renderEditorDrawer();
//   }
// }

// function handlePickerUpload(file) {
//   if (!file) return;
//   if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
//   const MAX = 500 * 1024;
//   if (file.size > MAX) {
//     showToast('حجم الصورة كبير جدًا (الحد 500KB)');
//     return;
//   }
//   const reader = new FileReader();
//   reader.onload = e => {
//     const dataUrl = e.target.result;
//     const newMedia = {
//       id: 'med-' + Date.now(),
//       name: file.name,
//       url: dataUrl,
//       size: Math.round(file.size / 1024) + ' KB',
//       date: new Date().toISOString().slice(0,10),
//       alt: { ar:'', en:'' },
//     };
//     mediaFiles.push(newMedia);
//     saveAll();

//     const prev = document.getElementById('pickerUploadPreview');
//     if (prev) {
//       prev.innerHTML = `<div class="rounded-lg border border-success bg-success-50 p-3 flex flex-wrap items-center gap-3">
//         <img src="${escapeAttr(dataUrl)}" class="w-14 h-14 rounded-lg object-cover flex-shrink-0">
//         <div class="flex-1 min-w-[120px]">
//           <div class="text-sm font-medium text-ink truncate">${escapeHtml(file.name)}</div>
//           <div class="text-xs text-ink-tertiary">تمت الإضافة للمكتبة</div>
//         </div>
//         <button type="button" onclick="pickFromLibrary('${escapeAttr(dataUrl)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-primary text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0">استخدام هذه الصورة</button>
//       </div>`;
//     }
//     refreshIcons();
//     showToast('تم رفع الصورة — اضغط «استخدام هذه الصورة»');
//   };
//   reader.readAsDataURL(file);
// }
























// /* =========================================================
//    COMPONENTS — IMAGE PICKER MODAL
//    يفتح من زر «تغيير الصورة» في الدرج
//    تبويبين: من المكتبة / رفع جديد
// ========================================================= */

// let _pickerTargetPath = null;

// function openImagePicker(targetPath, currentUrl) {
//   if (document.getElementById('imagePickerModal')) return;
//   _pickerTargetPath = targetPath;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="imagePickerModal">
//       <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeImagePicker()"></div>
//       <div class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-3xl max-h-full md:max-h-[85vh] flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">تغيير الصورة</div><div class="text-[11px] text-ink-quaternary truncate">اختر من المكتبة أو ارفع صورة جديدة</div></div>
//           </div>
//           <button onclick="closeImagePicker()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>

//         <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
//           <button class="picker-tab active px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 border-primary text-primary" data-ptab="library">من المكتبة</button>
//           <button class="picker-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-ptab="upload">رفع جديد</button>
//         </div>

//         <div class="flex-1 overflow-y-auto p-4 md:p-6">
//           <div id="pickerLibrary">
//             <div class="relative mb-4">
//               <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//               <input id="pickerSearch" type="text" oninput="filterPickerLibrary(this.value)" placeholder="بحث بالاسم..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//             </div>
//             <div id="pickerGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"></div>
//           </div>

//           <div id="pickerUpload" class="hidden">
//             <label class="block rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 md:p-8 text-center cursor-pointer hover:border-primary hover:bg-primary-50/30 transition-all">
//               <input type="file" accept="image/*" class="hidden" onchange="handlePickerUpload(this.files[0])">
//               <i data-lucide="upload-cloud" class="w-10 h-10 text-ink-quaternary mx-auto mb-3"></i>
//               <div class="text-sm font-medium text-ink mb-1">اسحب صورة هنا أو اضغط للاختيار</div>
//               <div class="text-xs text-ink-tertiary">PNG, JPG, WEBP — حتى 500KB للحفظ الآمن</div>
//             </label>
//             <div id="pickerUploadPreview" class="mt-4"></div>
//           </div>
//         </div>
//       </div>
//     </div>`);

//   window.__pickerCurrentUrl = currentUrl || '';
//   window.__pickerFilter = '';

//   renderPickerLibrary();
//   refreshIcons();

//   document.querySelectorAll('.picker-tab').forEach(tab => {
//     tab.addEventListener('click', () => {
//       document.querySelectorAll('.picker-tab').forEach(t => {
//         t.classList.remove('active', 'border-primary', 'text-primary');
//         t.classList.add('text-ink-tertiary', 'border-transparent');
//       });
//       tab.classList.remove('text-ink-tertiary', 'border-transparent');
//       tab.classList.add('active', 'border-primary', 'text-primary');
//       document.getElementById('pickerLibrary').classList.toggle('hidden', tab.dataset.ptab !== 'library');
//       document.getElementById('pickerUpload').classList.toggle('hidden', tab.dataset.ptab !== 'upload');
//     });
//   });
// }

// function closeImagePicker() {
//   const el = document.getElementById('imagePickerModal');
//   if (el) el.remove();
//   _pickerTargetPath = null;
//   window.__pickerCurrentUrl = null;
//   window.__pickerFilter = '';
// }

// function renderPickerLibrary() {
//   const grid = document.getElementById('pickerGrid');
//   if (!grid) return;
//   const q = (window.__pickerFilter || '').toLowerCase();
//   const items = mediaFiles.filter(m => !q || (m.name || '').toLowerCase().includes(q));
//   if (items.length === 0) {
//     grid.innerHTML = `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm">لا توجد صور مطابقة</div>`;
//     return;
//   }
//   grid.innerHTML = items.map(m => {
//     const isCurrent = window.__pickerCurrentUrl && m.url === window.__pickerCurrentUrl;
//     return `<button type="button" onclick="pickFromLibrary('${escapeAttr(m.url)}')" class="group relative aspect-[4/3] rounded-lg border-2 ${isCurrent ? 'border-primary' : 'border-gray-200'} overflow-hidden bg-gray-100 hover:border-primary transition-all">
//       <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
//       ${isCurrent ? `<span class="absolute top-1.5 right-1.5 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold">الحالية</span>` : ''}
//       <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
//         <div class="text-[11px] text-white font-medium truncate">${escapeHtml(m.name)}</div>
//       </div>
//     </button>`;
//   }).join('');
//   refreshIcons();
// }

// function filterPickerLibrary(val) {
//   window.__pickerFilter = val;
//   renderPickerLibrary();
// }

// function pickFromLibrary(url) {
//   if (!_pickerTargetPath) return;
//   applyPickedImage(url);
//   closeImagePicker();
// }

// function applyPickedImage(url) {
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;
//   const path = _pickerTargetPath;
//   setByPath(block, path, url);
//   scheduleSave();
//   const drawerEl = document.getElementById('drawer');
//   if (drawerEl && !drawerEl.classList.contains('hidden')) {
//     renderEditorDrawer();
//   }
// }

// function handlePickerUpload(file) {
//   if (!file) return;
//   if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
//   const MAX = 500 * 1024;
//   if (file.size > MAX) {
//     showToast('حجم الصورة كبير جدًا (الحد 500KB)');
//     return;
//   }
//   const reader = new FileReader();
//   reader.onload = e => {
//     const dataUrl = e.target.result;
//     const newMedia = {
//       id: 'med-' + Date.now(),
//       name: file.name,
//       url: dataUrl,
//       size: Math.round(file.size / 1024) + ' KB',
//       date: new Date().toISOString().slice(0,10),
//       alt: { ar:'', en:'' },
//     };
//     mediaFiles.push(newMedia);
//     saveAll();

//     const prev = document.getElementById('pickerUploadPreview');
//     if (prev) {
//       prev.innerHTML = `<div class="rounded-lg border border-success bg-success-50 p-3 flex flex-wrap items-center gap-3">
//         <img src="${escapeAttr(dataUrl)}" class="w-14 h-14 rounded-lg object-cover flex-shrink-0">
//         <div class="flex-1 min-w-[120px]">
//           <div class="text-sm font-medium text-ink truncate">${escapeHtml(file.name)}</div>
//           <div class="text-xs text-ink-tertiary">تمت الإضافة للمكتبة</div>
//         </div>
//         <button type="button" onclick="pickFromLibrary('${escapeAttr(dataUrl)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-primary text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0">استخدام هذه الصورة</button>
//       </div>`;
//     }
//     refreshIcons();
//     showToast('تم رفع الصورة — اضغط «استخدام هذه الصورة»');
//   };
//   reader.readAsDataURL(file);
// }
























// /* =========================================================
//    COMPONENTS — IMAGE PICKER MODAL
//    يفتح من زر «تغيير الصورة» في الدرج
//    تبويبين: من المكتبة / رفع جديد
// ========================================================= */

// let _pickerTargetPath = null;

// function openImagePicker(targetPath, currentUrl) {
//   if (document.getElementById('imagePickerModal')) return;
//   _pickerTargetPath = targetPath;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="imagePickerModal">
//       <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeImagePicker()"></div>
//       <div class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-3xl max-h-full md:max-h-[85vh] flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="image" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">تغيير الصورة</div><div class="text-[11px] text-ink-quaternary truncate">اختر من المكتبة أو ارفع صورة جديدة</div></div>
//           </div>
//           <button onclick="closeImagePicker()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>

//         <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
//           <button class="picker-tab active px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-primary text-primary" data-ptab="library">من المكتبة</button>
//           <button class="picker-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-ptab="upload">رفع جديد</button>
//         </div>

//         <div class="flex-1 overflow-y-auto p-4 md:p-6">
//           <div id="pickerLibrary">
//             <div class="relative mb-4">
//               <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//               <input id="pickerSearch" type="text" oninput="filterPickerLibrary(this.value)" placeholder="بحث بالاسم..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//             </div>
//             <div id="pickerGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"></div>
//           </div>

//           <div id="pickerUpload" class="hidden">
//             <label class="block rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 md:p-8 text-center cursor-pointer hover:border-primary hover:bg-primary-50/30 transition-all">
//               <input type="file" accept="image/*" class="hidden" onchange="handlePickerUpload(this.files[0])">
//               <i data-lucide="upload-cloud" class="w-10 h-10 text-ink-quaternary mx-auto mb-3"></i>
//               <div class="text-sm font-medium text-ink mb-1">اسحب صورة هنا أو اضغط للاختيار</div>
//               <div class="text-xs text-ink-tertiary">PNG, JPG, WEBP — حتى 500KB للحفظ الآمن</div>
//             </label>
//             <div id="pickerUploadPreview" class="mt-4"></div>
//           </div>
//         </div>
//       </div>
//     </div>`);
//   renderPickerLibrary();
//   refreshIcons();

//   document.querySelectorAll('.picker-tab').forEach(tab => {
//     tab.addEventListener('click', () => {
//       document.querySelectorAll('.picker-tab').forEach(t => {
//         t.classList.remove('active', 'border-primary', 'text-primary');
//         t.classList.add('border-transparent');
//       });
//       tab.classList.add('active', 'border-primary', 'text-primary');
//       tab.classList.remove('border-transparent');
//       document.getElementById('pickerLibrary').classList.toggle('hidden', tab.dataset.ptab !== 'library');
//       document.getElementById('pickerUpload').classList.toggle('hidden', tab.dataset.ptab !== 'upload');
//     });
//   });

//   window.__pickerCurrentUrl = currentUrl || '';
//   window.__pickerFilter = '';
// }

// function closeImagePicker() {
//   const el = document.getElementById('imagePickerModal');
//   if (el) el.remove();
//   _pickerTargetPath = null;
//   window.__pickerCurrentUrl = null;
//   window.__pickerFilter = '';
// }

// function renderPickerLibrary() {
//   const grid = document.getElementById('pickerGrid');
//   if (!grid) return;
//   const q = (window.__pickerFilter || '').toLowerCase();
//   const items = mediaFiles.filter(m => !q || (m.name || '').toLowerCase().includes(q));
//   if (items.length === 0) {
//     grid.innerHTML = `<div class="col-span-full text-center py-12 text-ink-quaternary text-sm">لا توجد صور مطابقة</div>`;
//     return;
//   }
//   grid.innerHTML = items.map(m => {
//     const isCurrent = window.__pickerCurrentUrl && m.url === window.__pickerCurrentUrl;
//     return `<button type="button" onclick="pickFromLibrary('${escapeAttr(m.url)}')" class="group relative aspect-[4/3] rounded-lg border-2 ${isCurrent ? 'border-primary' : 'border-gray-200'} overflow-hidden bg-gray-100 hover:border-primary transition-all">
//       <img src="${escapeAttr(m.url)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
//       ${isCurrent ? `<span class="absolute top-1.5 right-1.5 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold">الحالية</span>` : ''}
//       <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
//         <div class="text-[11px] text-white font-medium truncate">${escapeHtml(m.name)}</div>
//       </div>
//     </button>`;
//   }).join('');
//   refreshIcons();
// }

// function filterPickerLibrary(val) {
//   window.__pickerFilter = val;
//   renderPickerLibrary();
// }

// function pickFromLibrary(url) {
//   if (!_pickerTargetPath) return;
//   applyPickedImage(url);
//   closeImagePicker();
// }

// function applyPickedImage(url) {
//   // Set value on the drawer input & persist
//   const block = DrawerState.blocksRef?.find(b => b.id === DrawerState.current.blockId);
//   if (!block) return;

//   // Normalize target path: picker receives the same path used by the input (e.g. "data.image" or "data.images.0.url")
//   const path = _pickerTargetPath;
//   setByPath(block, path, url);
//   scheduleSave();

//   // If editing inside drawer, re-render to reflect new image
//   const drawerEl = document.getElementById('drawer');
//   if (drawerEl && !drawerEl.classList.contains('hidden')) {
//     renderEditorDrawer();
//   }
// }

// function handlePickerUpload(file) {
//   if (!file) return;
//   if (!file.type.startsWith('image/')) { showToast('الملف ليس صورة'); return; }
//   const MAX = 500 * 1024;
//   if (file.size > MAX) {
//     showToast('حجم الصورة كبير جدًا (الحد 500KB)');
//     return;
//   }
//   const reader = new FileReader();
//   reader.onload = e => {
//     const dataUrl = e.target.result;
//     const newMedia = {
//       id: 'med-' + Date.now(),
//       name: file.name,
//       url: dataUrl,
//       size: Math.round(file.size / 1024) + ' KB',
//       date: new Date().toISOString().slice(0,10),
//       alt: { ar:'', en:'' },
//     };
//     mediaFiles.push(newMedia);
//     saveAll();

//     // Show preview
//     const prev = document.getElementById('pickerUploadPreview');
//     if (prev) {
//       prev.innerHTML = `<div class="rounded-lg border border-success bg-success-50 p-3 flex items-center gap-3">
//         <img src="${escapeAttr(dataUrl)}" class="w-14 h-14 rounded-lg object-cover flex-shrink-0">
//         <div class="flex-1 min-w-0">
//           <div class="text-sm font-medium text-ink truncate">${escapeHtml(file.name)}</div>
//           <div class="text-xs text-ink-tertiary">تمت الإضافة للمكتبة</div>
//         </div>
//         <button type="button" onclick="pickFromLibrary('${escapeAttr(dataUrl)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-primary text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0">استخدام هذه الصورة</button>
//       </div>`;
//     }
//     refreshIcons();
//     showToast('تم رفع الصورة — اضغط «استخدام هذه الصورة»');
//   };
//   reader.readAsDataURL(file);
// }