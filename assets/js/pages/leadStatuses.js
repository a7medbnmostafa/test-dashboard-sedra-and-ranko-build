/* =========================================================
   PAGE — LEAD STATUSES (standalone CRUD + order)
========================================================= */

Pages.leadStatuses = function(){
  const counts = {};
  leads.forEach(l => { counts[l.status] = (counts[l.status] || 0) + 1; });
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-extrabold text-ink">حالات الطلبات</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الحالات التي تمر بها الطلبات. الترتيب يظهر في فلاتر صفحة الطلبات وفي درج الطلب.</p>
      </div>
      <button onclick="openAddStatus()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> حالة جديدة</button>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
      <div class="hidden md:block">
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr>
              <th style="width:50px">#</th>
              <th>الاسم</th>
              <th>اللون</th>
              <th>عدد الطلبات</th>
              <th style="width:180px"></th>
            </tr></thead>
            <tbody>
              ${leadStatuses.length === 0 ? `<tr><td colspan="5" class="text-center py-12 text-ink-quaternary">لا توجد حالات</td></tr>`
                : leadStatuses.map((s, i) => `
                  <tr>
                    <td><span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold inline-flex items-center justify-center">${i+1}</span></td>
                    <td><span class="font-medium text-ink">${escapeHtml(s.label)}</span></td>
                    <td><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${s.color}-50 text-${s.color}"><span class="w-1.5 h-1.5 rounded-full bg-${s.color}"></span> ${s.color}</span></td>
                    <td><span class="text-xs text-ink-tertiary">${counts[s.id] || 0} طلب</span></td>
                    <td>
                      <div class="flex items-center justify-end gap-1.5">
                        <button onclick="moveStatusItem(${i}, -1)" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
                        <button onclick="moveStatusItem(${i}, 1)" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===leadStatuses.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
                        <button onclick="openEditStatus('${s.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                        <button onclick="deleteStatusItem('${s.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                      </div>
                    </td>
                  </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="md:hidden p-3 space-y-3">
        ${leadStatuses.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm">لا توجد حالات</div>`
          : leadStatuses.map((s, i) => `
            <div class="rounded-lg border border-gray-200 p-3 bg-white">
              <div class="flex items-start gap-3 mb-3">
                <span class="w-7 h-7 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">${i+1}</span>
                <div class="flex-1 min-w-0">
                  <div class="font-bold text-ink truncate">${escapeHtml(s.label)}</div>
                  <div class="flex items-center gap-2 mt-1 flex-wrap">
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${s.color}-50 text-${s.color}"><span class="w-1.5 h-1.5 rounded-full bg-${s.color}"></span> ${s.color}</span>
                    <span class="text-[11px] text-ink-tertiary">${counts[s.id] || 0} طلب</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-1.5 pt-3 border-t border-gray-100">
                <button onclick="moveStatusItem(${i}, -1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
                <button onclick="moveStatusItem(${i}, 1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===leadStatuses.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
                <button onclick="openEditStatus('${s.id}')" class="touch-target flex-1 h-11 rounded-lg border border-gray-200 bg-white text-ink-secondary text-xs font-medium hover:border-primary hover:text-primary flex items-center justify-center gap-1.5"><i data-lucide="pencil" class="w-4 h-4"></i> تعديل</button>
                <button onclick="deleteStatusItem('${s.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              </div>
            </div>`).join('')}
      </div>
    </div>
  </div>`;
};

function rerenderStatusesPage() {
  if (window.state && window.state.route === '/lead-statuses') {
    document.getElementById('page').innerHTML = Pages.leadStatuses();
    refreshIcons();
  }
  refreshSidebar();
}

function openAddStatus() { openStatusEditor(null); }
function openEditStatus(id) { openStatusEditor(id); }

function openStatusEditor(id) {
  if (document.getElementById('statusEditorModal')) return;
  const isEdit = !!id;
  const st = isEdit ? leadStatuses.find(s => s.id === id) : { label:'', color:'primary' };
  if (!st) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[70] flex items-center justify-center p-4" id="statusEditorModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeStatusEditor()"></div>
      <div class="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-5 fade-in">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-full bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="${isEdit?'pencil':'plus'}" class="w-5 h-5"></i></div>
          <h3 class="font-bold text-ink text-lg">${isEdit ? 'تعديل الحالة' : 'حالة جديدة'}</h3>
        </div>
        <div class="space-y-4">
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الحالة</label>
            <input id="statusLabelInput" type="text" value="${escapeAttr(st.label)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="مثال: قيد التنفيذ">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اللون</label>
            <div class="grid grid-cols-4 gap-2" id="statusColorGrid">
              ${['primary','success','warning','error'].map(c => `
                <button type="button" data-color="${c}" class="status-color-btn h-11 rounded-lg border-2 ${st.color===c?'border-'+c:'border-gray-200'} bg-${c}-50 text-${c} text-xs font-medium flex flex-col items-center justify-center gap-1">
                  <span class="w-2 h-2 rounded-full bg-${c}"></span>
                  <span>${c}</span>
                </button>`).join('')}
            </div>
          </div>
        </div>
        <div class="flex items-center gap-2 justify-end mt-5">
          <button onclick="closeStatusEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
          <button onclick="saveStatusEditor('${id || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
        </div>
      </div>
    </div>`);
  refreshIcons();

  let selectedColor = st.color;
  document.querySelectorAll('.status-color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedColor = btn.dataset.color;
      document.querySelectorAll('.status-color-btn').forEach(b => {
        b.classList.remove('border-primary','border-success','border-warning','border-error','border-gray-200');
        b.classList.add(b.dataset.color === selectedColor ? 'border-'+selectedColor : 'border-gray-200');
      });
    });
  });
  window.__statusEditorColor = () => selectedColor;
}

function closeStatusEditor() {
  const el = document.getElementById('statusEditorModal');
  if (el) el.remove();
  window.__statusEditorColor = null;
}

function saveStatusEditor(id) {
  const label = document.getElementById('statusLabelInput').value.trim();
  if (!label) { showToast('الاسم مطلوب'); return; }
  const color = window.__statusEditorColor ? window.__statusEditorColor() : 'primary';
  if (id) {
    const st = leadStatuses.find(s => s.id === id);
    if (st) { st.label = label; st.color = color; }
    showToast('تم تعديل الحالة');
  } else {
    leadStatuses.push({ id:'status-' + Date.now(), label, color });
    showToast('تمت إضافة الحالة');
  }
  saveAll();
  closeStatusEditor();
  rerenderStatusesPage();
}

function moveStatusItem(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= leadStatuses.length) return;
  [leadStatuses[idx], leadStatuses[newIdx]] = [leadStatuses[newIdx], leadStatuses[idx]];
  saveAll();
  rerenderStatusesPage();
}

async function deleteStatusItem(id) {
  const st = leadStatuses.find(s => s.id === id);
  if (!st) return;
  const count = leads.filter(l => l.status === id).length;
  if (count > 0) {
    showToast(`لا يمكن الحذف — ${count} طلب يستخدم هذه الحالة`);
    return;
  }
  if (leadStatuses.length <= 1) {
    showToast('يجب أن يبقى على الأقل حالة واحدة');
    return;
  }
  const ok = await confirmDialog({
    title: 'حذف الحالة',
    message: `حذف "${st.label}"؟`,
    confirmLabel: 'حذف',
  });
  if (!ok) return;
  leadStatuses.splice(leadStatuses.indexOf(st), 1);
  saveAll();
  rerenderStatusesPage();
  showToast('تم حذف الحالة');
}









































// /* =========================================================
//    PAGE — LEAD STATUSES (standalone CRUD + order)
// ========================================================= */

// Pages.leadStatuses = function(){
//   const counts = {};
//   leads.forEach(l => { counts[l.status] = (counts[l.status] || 0) + 1; });
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-extrabold text-ink">حالات الطلبات</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الحالات التي تمر بها الطلبات. الترتيب يظهر في فلاتر صفحة الطلبات وفي درج الطلب.</p>
//       </div>
//       <button onclick="openAddStatus()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0"><i data-lucide="plus" class="w-4 h-4"></i> حالة جديدة</button>
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="hidden md:block">
//         <div class="data-table-wrap">
//           <table class="data-table">
//             <thead><tr>
//               <th style="width:50px">#</th>
//               <th>الاسم</th>
//               <th>اللون</th>
//               <th>عدد الطلبات</th>
//               <th style="width:180px"></th>
//             </tr></thead>
//             <tbody>
//               ${leadStatuses.length === 0 ? `<tr><td colspan="5" class="text-center py-12 text-ink-quaternary">لا توجد حالات</td></tr>`
//                 : leadStatuses.map((s, i) => `
//                   <tr>
//                     <td><span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold inline-flex items-center justify-center">${i+1}</span></td>
//                     <td><span class="font-medium text-ink">${escapeHtml(s.label)}</span></td>
//                     <td><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${s.color}-50 text-${s.color}"><span class="w-1.5 h-1.5 rounded-full bg-${s.color}"></span> ${s.color}</span></td>
//                     <td><span class="text-xs text-ink-tertiary">${counts[s.id] || 0} طلب</span></td>
//                     <td>
//                       <div class="flex items-center justify-end gap-1.5">
//                         <button onclick="moveStatusItem(${i}, -1)" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
//                         <button onclick="moveStatusItem(${i}, 1)" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===leadStatuses.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
//                         <button onclick="openEditStatus('${s.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//                         <button onclick="deleteStatusItem('${s.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                       </div>
//                     </td>
//                   </tr>`).join('')}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <div class="md:hidden p-3 space-y-3">
//         ${leadStatuses.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm">لا توجد حالات</div>`
//           : leadStatuses.map((s, i) => `
//             <div class="rounded-lg border border-gray-200 p-3 bg-white">
//               <div class="flex items-start gap-3 mb-3">
//                 <span class="w-7 h-7 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">${i+1}</span>
//                 <div class="flex-1 min-w-0">
//                   <div class="font-bold text-ink truncate">${escapeHtml(s.label)}</div>
//                   <div class="flex items-center gap-2 mt-1 flex-wrap">
//                     <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${s.color}-50 text-${s.color}"><span class="w-1.5 h-1.5 rounded-full bg-${s.color}"></span> ${s.color}</span>
//                     <span class="text-[11px] text-ink-tertiary">${counts[s.id] || 0} طلب</span>
//                   </div>
//                 </div>
//               </div>
//               <div class="flex items-center gap-1.5 pt-3 border-t border-gray-100">
//                 <button onclick="moveStatusItem(${i}, -1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
//                 <button onclick="moveStatusItem(${i}, 1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===leadStatuses.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
//                 <button onclick="openEditStatus('${s.id}')" class="touch-target flex-1 h-11 rounded-lg border border-gray-200 bg-white text-ink-secondary text-xs font-medium hover:border-primary hover:text-primary flex items-center justify-center gap-1.5"><i data-lucide="pencil" class="w-4 h-4"></i> تعديل</button>
//                 <button onclick="deleteStatusItem('${s.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//               </div>
//             </div>`).join('')}
//       </div>
//     </div>
//   </div>`;
// };

// function rerenderStatusesPage() {
//   if (window.state && window.state.route === '/lead-statuses') {
//     document.getElementById('page').innerHTML = Pages.leadStatuses();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// function openAddStatus() { openStatusEditor(null); }
// function openEditStatus(id) { openStatusEditor(id); }

// function openStatusEditor(id) {
//   if (document.getElementById('statusEditorModal')) return;
//   const isEdit = !!id;
//   const st = isEdit ? leadStatuses.find(s => s.id === id) : { label:'', color:'primary' };
//   if (!st) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70] flex items-center justify-center p-4" id="statusEditorModal">
//       <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeStatusEditor()"></div>
//       <div class="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-5 fade-in">
//         <div class="flex items-center gap-3 mb-4">
//           <div class="w-10 h-10 rounded-full bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="${isEdit?'pencil':'plus'}" class="w-5 h-5"></i></div>
//           <h3 class="font-bold text-ink text-lg">${isEdit ? 'تعديل الحالة' : 'حالة جديدة'}</h3>
//         </div>
//         <div class="space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الحالة</label>
//             <input id="statusLabelInput" type="text" value="${escapeAttr(st.label)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="مثال: قيد التنفيذ">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اللون</label>
//             <div class="grid grid-cols-4 gap-2" id="statusColorGrid">
//               ${['primary','success','warning','error'].map(c => `
//                 <button type="button" data-color="${c}" class="status-color-btn h-11 rounded-lg border-2 ${st.color===c?'border-'+c:'border-gray-200'} bg-${c}-50 text-${c} text-xs font-medium flex flex-col items-center justify-center gap-1">
//                   <span class="w-2 h-2 rounded-full bg-${c}"></span>
//                   <span>${c}</span>
//                 </button>`).join('')}
//             </div>
//           </div>
//         </div>
//         <div class="flex items-center gap-2 justify-end mt-5">
//           <button onclick="closeStatusEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveStatusEditor('${id || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();

//   let selectedColor = st.color;
//   document.querySelectorAll('.status-color-btn').forEach(btn => {
//     btn.addEventListener('click', () => {
//       selectedColor = btn.dataset.color;
//       document.querySelectorAll('.status-color-btn').forEach(b => {
//         b.classList.remove('border-primary','border-success','border-warning','border-error','border-gray-200');
//         b.classList.add(b.dataset.color === selectedColor ? 'border-'+selectedColor : 'border-gray-200');
//       });
//     });
//   });
//   window.__statusEditorColor = () => selectedColor;
// }

// function closeStatusEditor() {
//   const el = document.getElementById('statusEditorModal');
//   if (el) el.remove();
//   window.__statusEditorColor = null;
// }

// function saveStatusEditor(id) {
//   const label = document.getElementById('statusLabelInput').value.trim();
//   if (!label) { showToast('الاسم مطلوب'); return; }
//   const color = window.__statusEditorColor ? window.__statusEditorColor() : 'primary';
//   if (id) {
//     const st = leadStatuses.find(s => s.id === id);
//     if (st) { st.label = label; st.color = color; }
//     showToast('تم تعديل الحالة');
//   } else {
//     leadStatuses.push({ id:'status-' + Date.now(), label, color });
//     showToast('تمت إضافة الحالة');
//   }
//   saveAll();
//   closeStatusEditor();
//   rerenderStatusesPage();
// }

// function moveStatusItem(idx, dir) {
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= leadStatuses.length) return;
//   [leadStatuses[idx], leadStatuses[newIdx]] = [leadStatuses[newIdx], leadStatuses[idx]];
//   saveAll();
//   rerenderStatusesPage();
// }

// async function deleteStatusItem(id) {
//   const st = leadStatuses.find(s => s.id === id);
//   if (!st) return;
//   const count = leads.filter(l => l.status === id).length;
//   if (count > 0) {
//     showToast(`لا يمكن الحذف — ${count} طلب يستخدم هذه الحالة`);
//     return;
//   }
//   if (leadStatuses.length <= 1) {
//     showToast('يجب أن يبقى على الأقل حالة واحدة');
//     return;
//   }
//   const ok = await confirmDialog({
//     title: 'حذف الحالة',
//     message: `حذف "${st.label}"؟`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   leadStatuses.splice(leadStatuses.indexOf(st), 1);
//   saveAll();
//   rerenderStatusesPage();
//   showToast('تم حذف الحالة');
// }






















// /* =========================================================
//    PAGE — LEAD STATUSES (standalone CRUD + order)
// ========================================================= */

// Pages.leadStatuses = function(){
//   const counts = {};
//   leads.forEach(l => { counts[l.status] = (counts[l.status] || 0) + 1; });
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-extrabold text-ink">حالات الطلبات</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">إدارة الحالات التي تمر بها الطلبات. الترتيب يظهر في فلاتر صفحة الطلبات وفي درج الطلب.</p>
//       </div>
//       <div class="flex items-center gap-2 flex-wrap">
//         <button onclick="openAddStatus()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> حالة جديدة</button>
//       </div>
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="hidden md:block">
//         <div class="data-table-wrap">
//           <table class="data-table">
//             <thead><tr>
//               <th style="width:50px">#</th>
//               <th>الاسم</th>
//               <th>اللون</th>
//               <th>عدد الطلبات</th>
//               <th style="width:180px"></th>
//             </tr></thead>
//             <tbody>
//               ${leadStatuses.length === 0 ? `<tr><td colspan="5" class="text-center py-12 text-ink-quaternary">لا توجد حالات</td></tr>`
//                 : leadStatuses.map((s, i) => `
//                   <tr>
//                     <td><span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold inline-flex items-center justify-center">${i+1}</span></td>
//                     <td><span class="font-medium text-ink">${escapeHtml(s.label)}</span></td>
//                     <td><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${s.color}-50 text-${s.color}"><span class="w-1.5 h-1.5 rounded-full bg-${s.color}"></span> ${s.color}</span></td>
//                     <td><span class="text-xs text-ink-tertiary">${counts[s.id] || 0} طلب</span></td>
//                     <td>
//                       <div class="flex items-center justify-end gap-1.5">
//                         <button onclick="moveStatusItem(${i}, -1)" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
//                         <button onclick="moveStatusItem(${i}, 1)" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===leadStatuses.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
//                         <button onclick="openEditStatus('${s.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
//                         <button onclick="deleteStatusItem('${s.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                       </div>
//                     </td>
//                   </tr>`).join('')}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <!-- Mobile: cards -->
//       <div class="md:hidden p-3 space-y-3">
//         ${leadStatuses.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm">لا توجد حالات</div>`
//           : leadStatuses.map((s, i) => `
//             <div class="rounded-lg border border-gray-200 p-3 bg-white">
//               <div class="flex items-start gap-3 mb-3">
//                 <span class="w-7 h-7 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">${i+1}</span>
//                 <div class="flex-1 min-w-0">
//                   <div class="font-bold text-ink truncate">${escapeHtml(s.label)}</div>
//                   <div class="flex items-center gap-2 mt-1">
//                     <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${s.color}-50 text-${s.color}"><span class="w-1.5 h-1.5 rounded-full bg-${s.color}"></span> ${s.color}</span>
//                     <span class="text-[11px] text-ink-tertiary">${counts[s.id] || 0} طلب</span>
//                   </div>
//                 </div>
//               </div>
//               <div class="flex items-center gap-1.5 pt-3 border-t border-gray-100">
//                 <button onclick="moveStatusItem(${i}, -1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===0?'disabled':''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
//                 <button onclick="moveStatusItem(${i}, 1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i===leadStatuses.length-1?'disabled':''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
//                 <button onclick="openEditStatus('${s.id}')" class="touch-target flex-1 h-11 rounded-lg border border-gray-200 bg-white text-ink-secondary text-xs font-medium hover:border-primary hover:text-primary flex items-center justify-center gap-1.5"><i data-lucide="pencil" class="w-4 h-4"></i> تعديل</button>
//                 <button onclick="deleteStatusItem('${s.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//               </div>
//             </div>`).join('')}
//       </div>
//     </div>
//   </div>`;
// };

// function rerenderStatusesPage() {
//   if (window.state && window.state.route === '/lead-statuses') {
//     document.getElementById('page').innerHTML = Pages.leadStatuses();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// function openAddStatus() {
//   openStatusEditor(null);
// }

// function openEditStatus(id) {
//   openStatusEditor(id);
// }

// function openStatusEditor(id) {
//   if (document.getElementById('statusEditorModal')) return;
//   const isEdit = !!id;
//   const st = isEdit ? leadStatuses.find(s => s.id === id) : { label:'', color:'primary' };
//   if (!st) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70] flex items-center justify-center p-4" id="statusEditorModal">
//       <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeStatusEditor()"></div>
//       <div class="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-5 fade-in">
//         <div class="flex items-center gap-3 mb-4">
//           <div class="w-10 h-10 rounded-full bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="${isEdit?'pencil':'plus'}" class="w-5 h-5"></i></div>
//           <h3 class="font-bold text-ink text-lg">${isEdit ? 'تعديل الحالة' : 'حالة جديدة'}</h3>
//         </div>
//         <div class="space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الحالة</label>
//             <input id="statusLabelInput" type="text" value="${escapeAttr(st.label)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm" placeholder="مثال: قيد التنفيذ">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اللون</label>
//             <div class="grid grid-cols-4 gap-2" id="statusColorGrid">
//               ${['primary','success','warning','error'].map(c => `
//                 <button type="button" data-color="${c}" class="status-color-btn h-11 rounded-lg border-2 ${st.color===c?'border-'+c:'border-gray-200'} bg-${c}-50 text-${c} text-xs font-medium flex flex-col items-center justify-center gap-1">
//                   <span class="w-2 h-2 rounded-full bg-${c}"></span>
//                   <span>${c}</span>
//                 </button>`).join('')}
//             </div>
//           </div>
//         </div>
//         <div class="flex items-center gap-2 justify-end mt-5">
//           <button onclick="closeStatusEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="saveStatusEditor('${id || ''}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();

//   let selectedColor = st.color;
//   document.querySelectorAll('.status-color-btn').forEach(btn => {
//     btn.addEventListener('click', () => {
//       selectedColor = btn.dataset.color;
//       document.querySelectorAll('.status-color-btn').forEach(b => {
//         const c = b.dataset.color;
//         b.classList.remove('border-primary','border-success','border-warning','border-error','border-gray-200');
//         b.classList.add(b.dataset.color === selectedColor ? 'border-'+selectedColor : 'border-gray-200');
//       });
//     });
//   });
//   window.__statusEditorColor = () => selectedColor;
// }

// function closeStatusEditor() {
//   const el = document.getElementById('statusEditorModal');
//   if (el) el.remove();
//   window.__statusEditorColor = null;
// }

// function saveStatusEditor(id) {
//   const label = document.getElementById('statusLabelInput').value.trim();
//   if (!label) { showToast('الاسم مطلوب'); return; }
//   const color = window.__statusEditorColor ? window.__statusEditorColor() : 'primary';
//   if (id) {
//     const st = leadStatuses.find(s => s.id === id);
//     if (st) { st.label = label; st.color = color; }
//     showToast('تم تعديل الحالة');
//   } else {
//     leadStatuses.push({ id:'status-' + Date.now(), label, color });
//     showToast('تمت إضافة الحالة');
//   }
//   saveAll();
//   closeStatusEditor();
//   rerenderStatusesPage();
// }

// function moveStatusItem(idx, dir) {
//   const newIdx = idx + dir;
//   if (newIdx < 0 || newIdx >= leadStatuses.length) return;
//   [leadStatuses[idx], leadStatuses[newIdx]] = [leadStatuses[newIdx], leadStatuses[idx]];
//   saveAll();
//   rerenderStatusesPage();
// }

// async function deleteStatusItem(id) {
//   const st = leadStatuses.find(s => s.id === id);
//   if (!st) return;
//   const count = leads.filter(l => l.status === id).length;
//   if (count > 0) {
//     showToast(`لا يمكن الحذف — ${count} طلب يستخدم هذه الحالة`);
//     return;
//   }
//   if (leadStatuses.length <= 1) {
//     showToast('يجب أن يبقى على الأقل حالة واحدة');
//     return;
//   }
//   const ok = await confirmDialog({
//     title: 'حذف الحالة',
//     message: `حذف "${st.label}"؟`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   leadStatuses.splice(leadStatuses.indexOf(st), 1);
//   saveAll();
//   rerenderStatusesPage();
//   showToast('تم حذف الحالة');
// }