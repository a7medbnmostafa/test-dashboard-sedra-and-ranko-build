/* =========================================================
   PAGE — STORE ORDERS (table + details drawer)
========================================================= */

let storeOrdersFilter = { status:'all', payment:'all', search:'' };

function renderStoreOrdersTable() {
  const f = storeOrdersFilter;
  const filtered = storeOrders.filter(o => {
    if (f.status !== 'all' && o.status !== f.status) return false;
    if (f.payment !== 'all' && o.paymentStatus !== f.payment) return false;
    if (f.search) {
      const q = f.search.toLowerCase();
      const hay = `${o.orderNumber||''} ${o.customerName||''} ${o.customerPhone||''} ${o.customerEmail||''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `<div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
      ${statCard('إجمالي الطلبات', storeOrders.length, 'shopping-bag', 'primary')}
      ${statCard('جديدة', storeOrders.filter(o => o.status === 'new').length, 'bell', 'warning')}
      ${statCard('قيد التنفيذ', storeOrders.filter(o => o.status === 'in-progress').length, 'clock', 'primary')}
      ${statCard('مكتملة', storeOrders.filter(o => o.status === 'completed').length, 'check-circle-2', 'success')}
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
      <div class="relative mb-3">
        <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
        <input id="storeOrderSearch" type="text" value="${escapeAttr(f.search)}" oninput="storeOrdersFilter.search=this.value; rerenderStoreOrders()" placeholder="بحث برقم الطلب أو اسم العميل..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
      </div>
      <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
        <span class="text-xs text-ink-tertiary">الحالة:</span>
        <button onclick="setStoreOrdersStatus('all')" class="pill ${f.status === 'all' ? 'active' : ''}">الكل</button>
        ${leadStatuses.filter(s => s.showInFilters !== false).map(s => `<button onclick="setStoreOrdersStatus('${s.id}')" class="pill ${f.status === s.id ? 'active' : ''}">${escapeHtml(getStatusLabel(s))}</button>`).join('')}
      </div>
    </div>

    <div class="md:hidden space-y-3">
      ${filtered.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
        : filtered.map(o => {
          const st = leadStatuses.find(s => s.id === o.status);
          const ps = paymentStatuses.find(p => p.id === o.paymentStatus);
          return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
            <div class="flex items-start justify-between gap-3 mb-2">
              <div class="min-w-0 flex-1">
                <div class="font-bold text-ink truncate">${escapeHtml(o.customerName || '—')}</div>
                <div class="mt-1">${renderOrderNumberCell(o.orderNumber || o.id)}</div>
              </div>
              ${st ? renderStatusBadge(st) : ''}
            </div>
            <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
              <span>${formatNumber(o.items?.reduce((s, it) => s + (it.quantity || 0), 0) || 0)} منتج</span>
              <span>·</span>
              <span class="font-bold text-primary">${formatNumber(o.total)} ${storeSettings.currency}</span>
              ${ps ? renderStatusBadge(ps, { size:'xs' }) : ''}
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
              <span class="text-[11px] text-ink-quaternary">${formatDateTime(o.createdAt)}</span>
              <button onclick="openStoreOrderDrawer('${o.id}')" class="touch-target h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
            </div>
          </div>`;
        }).join('')}
    </div>

    <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr>
            <th>رقم الطلب</th>
            <th>العميل</th>
            <th class="hidden lg:table-cell">عدد المنتجات</th>
            <th>الإجمالي</th>
            <th>حالة الطلب</th>
            <th class="hidden lg:table-cell">حالة الدفع</th>
            <th class="hidden lg:table-cell">التاريخ</th>
            <th></th>
          </tr></thead>
          <tbody>
            ${filtered.length === 0 ? `<tr><td colspan="8" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
              : filtered.map(o => {
                const st = leadStatuses.find(s => s.id === o.status);
                const ps = paymentStatuses.find(p => p.id === o.paymentStatus);
                return `<tr>
                  <td>${renderOrderNumberCell(o.orderNumber || o.id)}</td>
                  <td>
                    <div class="font-medium text-ink">${escapeHtml(o.customerName || '—')}</div>
                    <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">${formatDateTime(o.createdAt)}</div>
                  </td>
                  <td class="hidden lg:table-cell"><span class="text-xs text-ink-secondary">${formatNumber(o.items?.reduce((s, it) => s + (it.quantity || 0), 0) || 0)}</span></td>
                  <td><span class="font-bold text-primary text-sm whitespace-nowrap">${formatNumber(o.total)} ${storeSettings.currency}</span></td>
                  <td>
                    <select onchange="changeStoreOrderStatus('${o.id}', this.value)" class="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white cursor-pointer focus:outline-none focus:border-primary">
                      ${leadStatuses.map(s => `<option value="${s.id}" ${o.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
                    </select>
                  </td>
                  <td class="hidden lg:table-cell">${ps ? renderStatusBadge(ps) : ''}</td>
                  <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(o.createdAt)}</td>
                  <td><div class="flex items-center gap-1.5">
                    <button onclick="openStoreOrderDrawer('${o.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
                  </div></td>
                </tr>`;
              }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function setStoreOrdersStatus(st) { storeOrdersFilter.status = st; rerenderStoreOrders(); }
function rerenderStoreOrders() {
  if (state.route === '/store-orders') {
    document.getElementById('page').innerHTML = Pages.storeOrders();
    refreshIcons();
  } else if (state.route === '/leads' && window.__leadsTab === 'store') {
    document.getElementById('page').innerHTML = Pages.leads();
    refreshIcons();
  }
}

async function changeStoreOrderStatus(orderId, newStatusId) {
  const o = storeOrders.find(x => x.id === orderId);
  if (!o || o.status === newStatusId) return;
  const newStatus = leadStatuses.find(s => s.id === newStatusId);
  if (!newStatus) return;

  if (newStatus.isFinal) {
    const ok = await confirmDialog({
      title: 'تأكيد الحالة النهائية',
      message: `تحويل حالة الطلب «${o.orderNumber}» إلى «${getStatusLabel(newStatus)}» (نهائية)؟`,
      confirmLabel: 'تأكيد',
    });
    if (!ok) { rerenderStoreOrders(); return; }
  }

  const oldStatus = o.status;
  o.status = newStatusId;
  if (!o.statusHistory) o.statusHistory = [];
  o.statusHistory.push({ status: newStatusId, at: new Date().toISOString() });
  logChange('طلب متجر', o.orderNumber || o.id, `تغيير الحالة إلى ${getStatusLabel(newStatus)}`, oldStatus, newStatusId);
  saveAll();
  showToast(`تم تغيير الحالة إلى «${getStatusLabel(newStatus)}»`);
  rerenderStoreOrders();
}

function openStoreOrderDrawer(orderId) {
  if (window.OverlayManager && OverlayManager.isOpen('storeOrderDrawer')) return;
  const o = storeOrders.find(x => x.id === orderId);
  if (!o) return;
  const st = leadStatuses.find(s => s.id === o.status);
  const ps = paymentStatuses.find(p => p.id === o.paymentStatus);

  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-50" id="storeOrderDrawer">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="storeOrderPanel" class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-xl bg-white shadow-2xl flex flex-col fade-in">
        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="min-w-0">
            <div id="storeOrderTitle" class="font-bold text-ink truncate">تفاصيل الطلب</div>
            <div class="flex items-center gap-2 mt-0.5">
              <span class="text-xs text-ink-quaternary font-mono whitespace-nowrap">${escapeHtml(o.orderNumber || o.id)}</span>
              <button onclick="copyOrderNumber('${escapeAttr(o.orderNumber || o.id)}')" class="text-[10px] text-primary hover:underline flex items-center gap-0.5" aria-label="نسخ"><i data-lucide="copy" class="w-3 h-3"></i> نسخ</button>
            </div>
          </div>
          <button onclick="closeStoreOrderDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق تفاصيل طلب المتجر"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
          <div class="flex items-center gap-2 flex-wrap">
            ${st ? renderStatusBadge(st) : ''}
            ${ps ? renderStatusBadge(ps) : ''}
            <span class="text-xs text-ink-quaternary">${formatDateTime(o.createdAt)}</span>
          </div>

          <div>
            <div class="text-xs font-bold text-ink-tertiary mb-2">بيانات العميل</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 rounded-lg p-3 border border-gray-200">
              <div><div class="text-xs text-ink-quaternary mb-0.5">الاسم</div><div class="font-medium text-ink">${escapeHtml(o.customerName || '—')}</div></div>
              <div><div class="text-xs text-ink-quaternary mb-0.5">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(o.customerPhone || '—')}</div></div>
              <div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-0.5">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(o.customerEmail || '—')}</div></div>
              <div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-0.5">العنوان</div><div class="font-medium text-ink text-sm">${escapeHtml(o.customerAddress || '—')}</div></div>
            </div>
          </div>

          <div>
            <div class="text-xs font-bold text-ink-tertiary mb-2">المنتجات</div>
            <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
              ${(o.items || []).map(it => `
                <div class="flex items-center gap-3 p-3 border-b border-gray-100 last:border-b-0">
                  <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="package" class="w-4 h-4"></i></div>
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-medium text-ink truncate">${escapeHtml(it.name?.ar || '—')}</div>
                    <div class="text-xs text-ink-tertiary">${formatNumber(it.price)} ${storeSettings.currency} × ${formatNumber(it.quantity)}</div>
                  </div>
                  <div class="font-bold text-ink text-sm">${formatNumber(it.price * it.quantity)}</div>
                </div>`).join('')}
            </div>
          </div>

          <div>
            <div class="text-xs font-bold text-ink-tertiary mb-2">ملخص الطلب</div>
            <div class="bg-gray-50 rounded-lg border border-gray-200 p-3 space-y-1.5 text-sm">
              <div class="flex justify-between"><span class="text-ink-tertiary">المجموع الفرعي</span><span class="font-medium text-ink">${formatNumber(o.subtotal)} ${storeSettings.currency}</span></div>
              <div class="flex justify-between"><span class="text-ink-tertiary">الشحن</span><span class="font-medium text-ink">${o.shipping === 0 ? 'مجاني' : formatNumber(o.shipping) + ' ' + storeSettings.currency}</span></div>
              <div class="flex justify-between"><span class="text-ink-tertiary">الضريبة</span><span class="font-medium text-ink">${formatNumber(o.tax)} ${storeSettings.currency}</span></div>
              <div class="flex justify-between pt-2 border-t border-gray-300 mt-1"><span class="font-bold text-ink">الإجمالي</span><span class="font-bold text-primary text-base">${formatNumber(o.total)} ${storeSettings.currency}</span></div>
            </div>
          </div>

          <div>
            <div class="text-xs font-bold text-ink-tertiary mb-2">تايم لاين الحالة</div>
            <div class="space-y-2">
              ${(o.statusHistory || []).map(h => {
                const hSt = leadStatuses.find(s => s.id === h.status);
                return `<div class="flex items-center gap-2 text-xs">
                  <div class="w-2 h-2 rounded-full bg-primary"></div>
                  <span class="text-ink-secondary">${hSt ? escapeHtml(getStatusLabel(hSt)) : escapeHtml(h.status)}</span>
                  <span class="text-ink-quaternary">· ${formatDateTime(h.at)}</span>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">تغيير الحالة</label>
            <select id="storeOrderStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              ${leadStatuses.map(s => `<option value="${s.id}" ${o.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
            <textarea id="storeOrderNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(o.notes || '')}</textarea>
          </div>
        </div>
        <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <button onclick="closeStoreOrderDrawer()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
          <button onclick="saveStoreOrderChanges('${o.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
        </div>
      </div>
    </div>`);
  refreshIcons();

  window.__storeOrderInitial = { status: o.status, notes: o.notes || '' };
  OverlayManager.open({
    id: 'storeOrderDrawer',
    type: 'drawer',
    root: document.getElementById('storeOrderDrawer'),
    panel: document.getElementById('storeOrderPanel'),
    labelledBy: 'storeOrderTitle',
    initialFocus: '#storeOrderStatusSel',
    isDirty: () => {
      const sel = document.getElementById('storeOrderStatusSel');
      const notes = document.getElementById('storeOrderNotes');
      const init = window.__storeOrderInitial;
      if (!sel || !notes || !init) return false;
      return sel.value !== init.status || notes.value !== init.notes;
    },
    dismissible: true,
    closeOnBackdrop: true,
    unsaved: {
      title: 'توجد تغييرات غير محفوظة',
      message: 'هل تريد إغلاق تفاصيل الطلب وفقدان التعديلات غير المحفوظة؟',
      confirmLabel: 'إغلاق بدون حفظ',
      cancelLabel: 'متابعة التعديل'
    },
    onClose: () => {
      const el = document.getElementById('storeOrderDrawer');
      if (el) el.remove();
      window.__storeOrderInitial = null;
    }
  });
}

function closeStoreOrderDrawer(force = false) {
  if (window.OverlayManager && OverlayManager.isOpen('storeOrderDrawer')) {
    if (force) OverlayManager.close('storeOrderDrawer');
    else OverlayManager.requestClose('storeOrderDrawer');
    return;
  }
  const el = document.getElementById('storeOrderDrawer');
  if (el) el.remove();
  window.__storeOrderInitial = null;
}

function saveStoreOrderChanges(orderId) {
  const o = storeOrders.find(x => x.id === orderId);
  if (!o) return;
  const newStatus = document.getElementById('storeOrderStatusSel').value;
  const newNotes = document.getElementById('storeOrderNotes').value;
  if (o.status !== newStatus) {
    o.status = newStatus;
    if (!o.statusHistory) o.statusHistory = [];
    o.statusHistory.push({ status: newStatus, at: new Date().toISOString() });
  }
  o.notes = newNotes;
  saveAll();
  closeStoreOrderDrawer(true);
  showToast('تم حفظ الطلب', { actionLabel:'عرض', onAction: () => navigate('/store-orders') });
  rerenderStoreOrders();
}

Pages.storeOrders = function() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">طلبات المتجر</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(storeOrders.length)} طلب — إدارة حالات الطلبات وحالة الدفع.</p>
      </div>
    </div>
    ${renderStoreOrdersTable()}
  </div>`;
};





















// /* =========================================================
//    PAGE — STORE ORDERS (table + details drawer)
//    بيُستخدم من: /store-orders + تاب «طلبات متجر» في /leads
// ========================================================= */

// let storeOrdersFilter = { status:'all', payment:'all', search:'' };

// function renderStoreOrdersTable() {
//   const f = storeOrdersFilter;
//   const filtered = storeOrders.filter(o => {
//     if (f.status !== 'all' && o.status !== f.status) return false;
//     if (f.payment !== 'all' && o.paymentStatus !== f.payment) return false;
//     if (f.search) {
//       const q = f.search.toLowerCase();
//       const hay = `${o.orderNumber||''} ${o.customerName||''} ${o.customerPhone||''} ${o.customerEmail||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });

//   return `<div>
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', storeOrders.length, 'shopping-bag', 'primary')}
//       ${statCard('جديدة', storeOrders.filter(o => o.status === 'new').length, 'bell', 'warning')}
//       ${statCard('قيد التنفيذ', storeOrders.filter(o => o.status === 'in-progress').length, 'clock', 'primary')}
//       ${statCard('مكتملة', storeOrders.filter(o => o.status === 'completed').length, 'check-circle-2', 'success')}
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="storeOrderSearch" type="text" value="${escapeAttr(f.search)}" oninput="storeOrdersFilter.search=this.value; rerenderStoreOrders()" placeholder="بحث برقم الطلب أو اسم العميل..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setStoreOrdersStatus('all')" class="pill ${f.status === 'all' ? 'active' : ''}">الكل</button>
//         ${leadStatuses.filter(s => s.showInFilters !== false).map(s => `<button onclick="setStoreOrdersStatus('${s.id}')" class="pill ${f.status === s.id ? 'active' : ''}">${escapeHtml(getStatusLabel(s))}</button>`).join('')}
//       </div>
//     </div>

//     <div class="md:hidden space-y-3">
//       ${filtered.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
//         : filtered.map(o => {
//           const st = leadStatuses.find(s => s.id === o.status);
//           const ps = paymentStatuses.find(p => p.id === o.paymentStatus);
//           return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//             <div class="flex items-start justify-between gap-3 mb-2">
//               <div class="min-w-0 flex-1">
//                 <div class="font-bold text-ink truncate">${escapeHtml(o.customerName || '—')}</div>
//                 <div class="text-[11px] text-ink-quaternary font-mono mt-0.5">${escapeHtml(o.orderNumber || o.id)}</div>
//               </div>
//               ${st ? renderStatusBadge(st) : ''}
//             </div>
//             <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
//               <span>${formatNumber(o.items?.reduce((s, it) => s + (it.quantity || 0), 0) || 0)} منتج</span>
//               <span>·</span>
//               <span class="font-bold text-primary">${formatNumber(o.total)} ${storeSettings.currency}</span>
//               ${ps ? renderStatusBadge(ps, { size:'xs' }) : ''}
//             </div>
//             <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
//               <span class="text-[11px] text-ink-quaternary">${formatDateTime(o.createdAt)}</span>
//               <button onclick="openStoreOrderDrawer('${o.id}')" class="touch-target h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
//             </div>
//           </div>`;
//         }).join('')}
//     </div>

//     <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="data-table-wrap">
//         <table class="data-table">
//           <thead><tr>
//             <th>رقم الطلب</th>
//             <th>العميل</th>
//             <th class="hidden lg:table-cell">عدد المنتجات</th>
//             <th>الإجمالي</th>
//             <th>حالة الطلب</th>
//             <th class="hidden lg:table-cell">حالة الدفع</th>
//             <th class="hidden lg:table-cell">التاريخ</th>
//             <th></th>
//           </tr></thead>
//           <tbody>
//             ${filtered.length === 0 ? `<tr><td colspan="8" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//               : filtered.map(o => {
//                 const st = leadStatuses.find(s => s.id === o.status);
//                 const ps = paymentStatuses.find(p => p.id === o.paymentStatus);
//                 return `<tr>
//                   <td><span class="font-mono text-xs text-ink-secondary">${escapeHtml(o.orderNumber || o.id)}</span></td>
//                   <td>
//                     <div class="font-medium text-ink">${escapeHtml(o.customerName || '—')}</div>
//                     <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">${formatDateTime(o.createdAt)}</div>
//                   </td>
//                   <td class="hidden lg:table-cell"><span class="text-xs text-ink-secondary">${formatNumber(o.items?.reduce((s, it) => s + (it.quantity || 0), 0) || 0)}</span></td>
//                   <td><span class="font-bold text-primary text-sm">${formatNumber(o.total)} ${storeSettings.currency}</span></td>
//                   <td>
//                     <select onchange="changeStoreOrderStatus('${o.id}', this.value)" class="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white cursor-pointer focus:outline-none focus:border-primary">
//                       ${leadStatuses.map(s => `<option value="${s.id}" ${o.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//                     </select>
//                   </td>
//                   <td class="hidden lg:table-cell">${ps ? renderStatusBadge(ps) : ''}</td>
//                   <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(o.createdAt)}</td>
//                   <td><div class="flex items-center gap-1.5">
//                     <button onclick="openStoreOrderDrawer('${o.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                   </div></td>
//                 </tr>`;
//               }).join('')}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>`;
// }

// function setStoreOrdersStatus(st) { storeOrdersFilter.status = st; rerenderStoreOrders(); }
// function rerenderStoreOrders() {
//   if (state.route === '/store-orders') {
//     document.getElementById('page').innerHTML = Pages.storeOrders();
//     refreshIcons();
//   } else if (state.route === '/leads' && window.__leadsTab === 'store') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
// }

// async function changeStoreOrderStatus(orderId, newStatusId) {
//   const o = storeOrders.find(x => x.id === orderId);
//   if (!o || o.status === newStatusId) return;
//   const newStatus = leadStatuses.find(s => s.id === newStatusId);
//   if (!newStatus) return;

//   if (newStatus.isFinal) {
//     const ok = await confirmDialog({
//       title: 'تأكيد الحالة النهائية',
//       message: `تحويل حالة الطلب «${o.orderNumber}» إلى «${getStatusLabel(newStatus)}» (نهائية)؟`,
//       confirmLabel: 'تأكيد',
//     });
//     if (!ok) { rerenderStoreOrders(); return; }
//   }

//   const oldStatus = o.status;
//   o.status = newStatusId;
//   if (!o.statusHistory) o.statusHistory = [];
//   o.statusHistory.push({ status: newStatusId, at: new Date().toISOString() });
//   logChange('طلب متجر', o.orderNumber || o.id, `تغيير الحالة إلى ${getStatusLabel(newStatus)}`, oldStatus, newStatusId);
//   saveAll();
//   showToast(`تم تغيير الحالة إلى «${getStatusLabel(newStatus)}»`);
//   rerenderStoreOrders();
// }

// function openStoreOrderDrawer(orderId) {
//   const o = storeOrders.find(x => x.id === orderId);
//   if (!o) return;
//   const st = leadStatuses.find(s => s.id === o.status);
//   const ps = paymentStatuses.find(p => p.id === o.paymentStatus);

//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="storeOrderDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeStoreOrderDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-xl bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="min-w-0">
//             <div class="font-bold text-ink truncate">تفاصيل الطلب</div>
//             <div class="flex items-center gap-2 mt-0.5">
//               <span class="text-xs text-ink-quaternary font-mono">${escapeHtml(o.orderNumber || o.id)}</span>
//               <button onclick="copyOrderNumber('${escapeAttr(o.orderNumber || o.id)}')" class="text-[10px] text-primary hover:underline flex items-center gap-0.5" aria-label="نسخ"><i data-lucide="copy" class="w-3 h-3"></i> نسخ</button>
//             </div>
//           </div>
//           <button onclick="closeStoreOrderDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             ${st ? renderStatusBadge(st) : ''}
//             ${ps ? renderStatusBadge(ps) : ''}
//             <span class="text-xs text-ink-quaternary">${formatDateTime(o.createdAt)}</span>
//           </div>

//           <div>
//             <div class="text-xs font-bold text-ink-tertiary mb-2">بيانات العميل</div>
//             <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 rounded-lg p-3 border border-gray-200">
//               <div><div class="text-xs text-ink-quaternary mb-0.5">الاسم</div><div class="font-medium text-ink">${escapeHtml(o.customerName || '—')}</div></div>
//               <div><div class="text-xs text-ink-quaternary mb-0.5">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(o.customerPhone || '—')}</div></div>
//               <div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-0.5">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(o.customerEmail || '—')}</div></div>
//               <div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-0.5">العنوان</div><div class="font-medium text-ink text-sm">${escapeHtml(o.customerAddress || '—')}</div></div>
//             </div>
//           </div>

//           <div>
//             <div class="text-xs font-bold text-ink-tertiary mb-2">المنتجات</div>
//             <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
//               ${(o.items || []).map(it => `
//                 <div class="flex items-center gap-3 p-3 border-b border-gray-100 last:border-b-0">
//                   <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="package" class="w-4 h-4"></i></div>
//                   <div class="flex-1 min-w-0">
//                     <div class="text-sm font-medium text-ink truncate">${escapeHtml(it.name?.ar || '—')}</div>
//                     <div class="text-xs text-ink-tertiary">${formatNumber(it.price)} ${storeSettings.currency} × ${formatNumber(it.quantity)}</div>
//                   </div>
//                   <div class="font-bold text-ink text-sm">${formatNumber(it.price * it.quantity)}</div>
//                 </div>`).join('')}
//             </div>
//           </div>

//           <div>
//             <div class="text-xs font-bold text-ink-tertiary mb-2">ملخص الطلب</div>
//             <div class="bg-gray-50 rounded-lg border border-gray-200 p-3 space-y-1.5 text-sm">
//               <div class="flex justify-between"><span class="text-ink-tertiary">المجموع الفرعي</span><span class="font-medium text-ink">${formatNumber(o.subtotal)} ${storeSettings.currency}</span></div>
//               <div class="flex justify-between"><span class="text-ink-tertiary">الشحن</span><span class="font-medium text-ink">${o.shipping === 0 ? 'مجاني' : formatNumber(o.shipping) + ' ' + storeSettings.currency}</span></div>
//               <div class="flex justify-between"><span class="text-ink-tertiary">الضريبة</span><span class="font-medium text-ink">${formatNumber(o.tax)} ${storeSettings.currency}</span></div>
//               <div class="flex justify-between pt-2 border-t border-gray-300 mt-1"><span class="font-bold text-ink">الإجمالي</span><span class="font-bold text-primary text-base">${formatNumber(o.total)} ${storeSettings.currency}</span></div>
//             </div>
//           </div>

//           <div>
//             <div class="text-xs font-bold text-ink-tertiary mb-2">تايم لاين الحالة</div>
//             <div class="space-y-2">
//               ${(o.statusHistory || []).map(h => {
//                 const hSt = leadStatuses.find(s => s.id === h.status);
//                 return `<div class="flex items-center gap-2 text-xs">
//                   <div class="w-2 h-2 rounded-full bg-primary"></div>
//                   <span class="text-ink-secondary">${hSt ? escapeHtml(getStatusLabel(hSt)) : escapeHtml(h.status)}</span>
//                   <span class="text-ink-quaternary">· ${formatDateTime(h.at)}</span>
//                 </div>`;
//               }).join('')}
//             </div>
//           </div>

//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">تغيير الحالة</label>
//             <select id="storeOrderStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${o.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="storeOrderNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(o.notes || '')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeStoreOrderDrawer()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveStoreOrderChanges('${o.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeStoreOrderDrawer() {
//   const el = document.getElementById('storeOrderDrawer');
//   if (el) el.remove();
// }

// function saveStoreOrderChanges(orderId) {
//   const o = storeOrders.find(x => x.id === orderId);
//   if (!o) return;
//   const newStatus = document.getElementById('storeOrderStatusSel').value;
//   const newNotes = document.getElementById('storeOrderNotes').value;
//   if (o.status !== newStatus) {
//     o.status = newStatus;
//     if (!o.statusHistory) o.statusHistory = [];
//     o.statusHistory.push({ status: newStatus, at: new Date().toISOString() });
//   }
//   o.notes = newNotes;
//   saveAll();
//   closeStoreOrderDrawer();
//   showToast('تم حفظ الطلب', { actionLabel:'عرض', onAction: () => navigate('/store-orders') });
//   rerenderStoreOrders();
// }

// /* =========================================================
//    PAGE — STORE ORDERS (standalone route)
// ========================================================= */

// Pages.storeOrders = function() {
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-bold text-ink">طلبات المتجر</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(storeOrders.length)} طلب — إدارة حالات الطلبات وحالة الدفع.</p>
//       </div>
//     </div>
//     ${renderStoreOrdersTable()}
//   </div>`;
// };