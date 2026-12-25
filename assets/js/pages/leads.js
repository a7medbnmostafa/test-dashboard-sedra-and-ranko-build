/* =========================================================
   PAGE — LEADS (تابين: طلبات خدمة + طلبات متجر)
   الفلترة: dropdowns + active chips
========================================================= */

let leadsFilter = { source:'all', status:'all', search:'' };
window.__leadsTab = 'service';

function switchLeadsTab(tab) {
  window.__leadsTab = tab;
  if (state.route === '/leads') {
    document.getElementById('page').innerHTML = Pages.leads();
    refreshIcons();
  }
}

function renderOrderNumberCell(orderNumber) {
  const num = orderNumber || '';
  return `<div class="inline-flex items-center gap-2">
    <span class="font-mono text-xs text-ink-secondary whitespace-nowrap flex-shrink-0">${escapeHtml(num)}</span>
    <button onclick="event.stopPropagation(); copyOrderNumber('${escapeAttr(num)}')" class="touch-target w-6 h-6 rounded-md border border-gray-200 bg-white hover:border-primary hover:text-primary text-ink-quaternary flex items-center justify-center flex-shrink-0" title="نسخ رقم الطلب" aria-label="نسخ الرقم"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
  </div>`;
}

window.Pages.leads = function() {
  const tab = window.__leadsTab || 'service';
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">الطلبات</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">كل طلبات الخدمة وطلبات المتجر.</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <a href="#/lead-statuses" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> الحالات</a>
        ${tab === 'service' ? `
          <button onclick="exportLeadsCsv()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> CSV</button>
          <button onclick="openAddLead()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
        ` : ''}
      </div>
    </div>

    <div class="flex items-center gap-1 mb-4 border-b border-gray-200 overflow-x-auto">
      <button onclick="switchLeadsTab('service')" class="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-all ${tab === 'service' ? 'border-primary text-primary' : 'border-transparent text-ink-tertiary hover:text-ink'}">
        طلبات خدمة <span class="ms-1 px-1.5 py-0.5 rounded-full text-[10px] ${tab === 'service' ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'}">${leads.length}</span>
      </button>
      <button onclick="switchLeadsTab('store')" class="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-all ${tab === 'store' ? 'border-primary text-primary' : 'border-transparent text-ink-tertiary hover:text-ink'}">
        طلبات متجر <span class="ms-1 px-1.5 py-0.5 rounded-full text-[10px] ${tab === 'store' ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'}">${storeOrders.length}</span>
      </button>
    </div>

    ${tab === 'service' ? renderServiceLeadsContent() : renderStoreOrdersTable()}
  </div>`;
};

/* ⚡ الفلترة الجديدة — dropdowns + active chips */
function renderServiceLeadsContent() {
  const filtered = leads.filter(l => {
    if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
    if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
    if (leadsFilter.search) {
      const q = leadsFilter.search.toLowerCase();
      const hay = `${l.orderNumber||''} ${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  /* Active filters chips */
  const activeChips = [];
  if (leadsFilter.status !== 'all') {
    const st = leadStatuses.find(s => s.id === leadsFilter.status);
    if (st) activeChips.push({ label: getStatusLabel(st), clearFn: "setLeadsStatus('all')" });
  }
  if (leadsFilter.source !== 'all') {
    const src = leadSources[leadsFilter.source];
    if (src) activeChips.push({ label: src.label, clearFn: "setLeadsSource('all')" });
  }
  if (leadsFilter.search) {
    activeChips.push({ label: `بحث: "${leadsFilter.search}"`, clearFn: "clearLeadsSearch()" });
  }

  return `<div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
      ${statCard('إجمالي الطلبات', leads.length)}
      ${statCard('جديدة', leads.filter(l => l.status === 'new').length)}
      ${statCard('قيد التنفيذ', leads.filter(l => l.status === 'in-progress').length)}
      ${statCard('مكتملة', leads.filter(l => l.status === 'completed').length)}
    </div>

    <!-- Filter Panel (Dropdowns) -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
        <div class="relative md:col-span-1">
          <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary pointer-events-none"><i data-lucide="search" class="w-4 h-4"></i></span>
          <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="setLeadsSearch(this.value)" placeholder="بحث برقم الطلب، الاسم، الهاتف..." class="touch-target w-full h-10 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">
        </div>
        <select id="leadSourceFilter" onchange="setLeadsSource(this.value)" class="filter-select w-full">
          <option value="all" ${leadsFilter.source === 'all' ? 'selected' : ''}>كل المصادر</option>
          ${Object.entries(leadSources).map(([k, v]) => `<option value="${k}" ${leadsFilter.source === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
        </select>
        <select id="leadStatusFilter" onchange="setLeadsStatus(this.value)" class="filter-select w-full">
          <option value="all" ${leadsFilter.status === 'all' ? 'selected' : ''}>كل الحالات</option>
          ${leadStatuses.filter(s => s.showInFilters !== false).map(s => `<option value="${s.id}" ${leadsFilter.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
        </select>
      </div>
      ${activeChips.length > 0 ? `
        <div class="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-gray-100">
          <span class="text-xs text-ink-tertiary">الفلاتر النشطة:</span>
          ${activeChips.map(c => `<span class="filter-chip">${escapeHtml(c.label)} <button onclick="${c.clearFn}" aria-label="إزالة الفلتر">×</button></span>`).join('')}
          <button onclick="clearAllLeadsFilters()" class="text-xs text-primary hover:underline">مسح الكل</button>
        </div>
      ` : ''}
    </div>

    <div class="md:hidden space-y-3">
      ${filtered.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
        : filtered.map(l => renderLeadCard(l)).join('')}
    </div>

    <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr>
            <th>الاسم</th>
            <th>رقم الطلب</th>
            <th class="hidden lg:table-cell">المصدر</th>
            <th class="hidden lg:table-cell">الهاتف</th>
            <th>الموضوع / الخدمة</th>
            <th>الحالة</th>
            <th class="hidden lg:table-cell">التاريخ</th>
            <th></th>
          </tr></thead>
          <tbody>
            ${filtered.length === 0 ? `<tr><td colspan="8" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
              : filtered.map(l => {
                const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
                return `<tr>
                  <td>
                    <div class="font-medium text-ink">${escapeHtml(l.fullName || '—')}</div>
                    <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(src.label)} · ${formatDateTime(l.createdAt)}</div>
                  </td>
                  <td>${renderOrderNumberCell(l.orderNumber || l.id)}</td>
                  <td class="hidden lg:table-cell"><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
                  <td class="hidden lg:table-cell" dir="ltr"><span class="text-ink-secondary text-xs">${escapeHtml(l.phone || '—')}</span></td>
                  <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service || l.subject || '—')}</td>
                  <td>
                    <select onchange="changeLeadStatusFromTable('${l.id}', this.value)" class="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white cursor-pointer focus:outline-none focus:border-primary max-w-[150px]">
                      ${leadStatuses.map(s => `<option value="${s.id}" ${l.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
                    </select>
                  </td>
                  <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
                  <td><div class="flex items-center gap-1.5">
                    <button onclick="openLeadDrawer('${l.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
                    <button onclick="deleteLead('${l.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                  </div></td>
                </tr>`;
              }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function renderLeadCard(l) {
  const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
  const st = leadStatuses.find(s => s.id === l.status);
  return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
    <div class="flex items-start justify-between gap-3 mb-2">
      <div class="min-w-0 flex-1">
        <div class="font-bold text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
        <div class="text-xs text-ink-tertiary mt-0.5 truncate">${escapeHtml(l.service || l.subject || '—')}</div>
        <div class="mt-1.5">${renderOrderNumberCell(l.orderNumber || l.id)}</div>
      </div>
      ${st ? renderStatusBadge(st) : ''}
    </div>
    <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 text-primary font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${escapeHtml(src.label)}</span>
      ${l.phone ? `<span dir="ltr">${escapeHtml(l.phone)}</span>` : ''}
    </div>
    <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
      <span class="text-[11px] text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
      <div class="flex items-center gap-1.5">
        <button onclick="openLeadDrawer('${l.id}')" class="touch-target h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
        <button onclick="deleteLead('${l.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>
    </div>
  </div>`;
}

/* ===== Filter setters (with focus-preserve) ===== */
function setLeadsSource(src) { leadsFilter.source = src; rerenderLeads(); }
function setLeadsStatus(st) { leadsFilter.status = st; rerenderLeads(); }

let _leadsSearchTimer = null;
function setLeadsSearch(val) {
  leadsFilter.search = val;
  if (_leadsSearchTimer) clearTimeout(_leadsSearchTimer);
  _leadsSearchTimer = setTimeout(() => {
    /* Debounced rerender — keeps focus */
    if (state.route !== '/leads') return;
    const searchInput = document.getElementById('leadSearch');
    const wasActive = document.activeElement === searchInput;
    const selStart = wasActive ? searchInput.selectionStart : 0;
    const selEnd = wasActive ? searchInput.selectionEnd : 0;

    document.getElementById('page').innerHTML = Pages.leads();
    refreshIcons();

    if (wasActive) {
      const newInput = document.getElementById('leadSearch');
      if (newInput) {
        newInput.focus();
        try { newInput.setSelectionRange(selStart, selEnd); } catch(e) {}
      }
    }
  }, 250);
}

function clearLeadsSearch() {
  leadsFilter.search = '';
  rerenderLeads();
}

function clearAllLeadsFilters() {
  leadsFilter.source = 'all';
  leadsFilter.status = 'all';
  leadsFilter.search = '';
  rerenderLeads();
}

function rerenderLeads() {
  if (state.route === '/leads') {
    document.getElementById('page').innerHTML = Pages.leads();
    refreshIcons();
  }
  refreshSidebar();
}

/* ===== باقي الدوال (بدون تغيير) ===== */

async function changeLeadStatusFromTable(leadId, newStatusId) {
  const l = leads.find(x => x.id === leadId);
  if (!l || l.status === newStatusId) return;
  const newStatus = leadStatuses.find(s => s.id === newStatusId);
  if (!newStatus) return;

  if (newStatus.isFinal) {
    const ok = await confirmDialog({
      title: 'تأكيد الحالة النهائية',
      message: `تحويل حالة الطلب «${l.orderNumber || l.id}» إلى «${getStatusLabel(newStatus)}» (نهائية)؟`,
      confirmLabel: 'تأكيد',
    });
    if (!ok) { rerenderLeads(); return; }
  }

  const oldStatus = l.status;
  l.status = newStatusId;
  logChange('الطلب', l.orderNumber || l.id, `تغيير الحالة إلى ${getStatusLabel(newStatus)}`, oldStatus, newStatusId);
  saveAll();
  showToast(`تم تغيير الحالة إلى «${getStatusLabel(newStatus)}»`, { actionLabel:'عرض', onAction: () => navigate('/leads') });
  rerenderLeads();
}

function openLeadDrawer(id) {
  if (window.OverlayManager && OverlayManager.isOpen('leadDrawer')) return;
  const l = leads.find(x => x.id === id);
  if (!l) return;
  const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
  const st = leadStatuses.find(s => s.id === l.status);

  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-50" id="leadDrawer">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="leadDrawerPanel" class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
        <div class="h-16 md:h-20 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-gray-100 text-ink-secondary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
            <div class="min-w-0">
              <div id="leadDrawerTitle" class="font-bold text-ink text-lg font-mono">${escapeHtml(l.orderNumber || l.id)}</div>
              <div class="flex items-center gap-2 mt-0.5">
                <span class="text-sm text-ink-secondary truncate">${escapeHtml(l.fullName || '')}</span>
                <button onclick="copyOrderNumber('${escapeAttr(l.orderNumber || l.id)}')" class="text-[10px] text-primary hover:underline flex items-center gap-0.5" aria-label="نسخ"><i data-lucide="copy" class="w-3 h-3"></i> نسخ</button>
              </div>
            </div>
          </div>
          <button onclick="closeLeadDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق تفاصيل الطلب"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-5">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-ink-secondary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
            ${st ? renderStatusBadge(st) : ''}
            <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm">
            ${l.phone ? `<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>` : ''}
            ${l.email ? `<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>` : ''}
            ${l.city ? `<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>` : ''}
            ${l.service ? `<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>` : ''}
            ${l.projectType ? `<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>` : ''}
            ${l.subject ? `<div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>` : ''}
          </div>
          <div>
            <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
            <div class="p-3 md:p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message || '—')}</div>
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
            <select id="leadStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              ${leadStatuses.map(s => `<option value="${s.id}" ${l.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
            <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes || '')}</textarea>
          </div>
        </div>
        <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <div class="flex items-center gap-2 min-w-0">
            ${l.phone ? `<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>` : ''}
            ${l.email ? `<a href="mailto:${escapeAttr(l.email)}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5 flex-shrink-0"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>` : ''}
          </div>
          <button onclick="saveLeadChanges('${l.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
        </div>
      </div>
    </div>`);
  refreshIcons();

  window.__leadDrawerInitial = { status: l.status, notes: l.notes || '' };
  OverlayManager.open({
    id: 'leadDrawer',
    type: 'drawer',
    root: document.getElementById('leadDrawer'),
    panel: document.getElementById('leadDrawerPanel'),
    labelledBy: 'leadDrawerTitle',
    initialFocus: '#leadStatusSel',
    isDirty: () => {
      const sel = document.getElementById('leadStatusSel');
      const notes = document.getElementById('leadNotes');
      const init = window.__leadDrawerInitial;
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
      const el = document.getElementById('leadDrawer');
      if (el) el.remove();
      window.__leadDrawerInitial = null;
    }
  });
}

function closeLeadDrawer(force = false) {
  if (window.OverlayManager && OverlayManager.isOpen('leadDrawer')) {
    if (force) OverlayManager.close('leadDrawer');
    else OverlayManager.requestClose('leadDrawer');
    return;
  }
  const el = document.getElementById('leadDrawer');
  if (el) el.remove();
}

function saveLeadChanges(id) {
  const l = leads.find(x => x.id === id); if (!l) return;
  const newStatus = document.getElementById('leadStatusSel').value;
  if (l.status !== newStatus) {
    logChange('الطلب', l.orderNumber || l.id, 'تغيير الحالة', l.status, newStatus);
  }
  l.status = newStatus;
  l.notes = document.getElementById('leadNotes').value;
  closeLeadDrawer(true);
  saveAll();
  showToast('تم حفظ الطلب', { actionLabel:'عرض', onAction: () => navigate('/leads') });
  rerenderLeads();
}

async function deleteLead(id) {
  const l = leads.find(x => x.id === id);
  if (!l) return;
  const ok = await confirmDialog({
    title: 'حذف الطلب',
    message: `حذف الطلب «${l.orderNumber || l.id}» — ${l.fullName || ''}؟ يمكن التراجع خلال 5 ثوانٍ.`,
    confirmLabel: 'حذف',
  });
  if (!ok) return;
  const idx = leads.findIndex(x => x.id === id);
  const [removed] = leads.splice(idx, 1);
  saveAll();
  rerenderLeads();
  showUndoToast('تم حذف الطلب', () => {
    leads.splice(idx, 0, removed);
    saveAll();
    rerenderLeads();
    showToast('تم التراجع');
  });
}

function openAddLead() {
  if (document.getElementById('addLeadDrawer')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[70]" id="addLeadDrawer">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="addLeadPanel" class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-gray-100 text-ink-secondary flex items-center justify-center"><i data-lucide="plus" class="w-4 h-4"></i></div>
            <div id="addLeadTitle" class="font-bold text-ink">طلب جديد</div>
          </div>
          <button onclick="closeAddLead()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق نموذج طلب جديد"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">المصدر</label>
            <select id="newLeadType" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              ${Object.entries(leadSources).map(([k,v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الاسم الكامل *</label>
            <input id="newLeadName" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الهاتف</label>
            <input id="newLeadPhone" type="text" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
            <input id="newLeadEmail" type="email" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الموضوع / الخدمة</label>
            <input id="newLeadSubject" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">التفاصيل</label>
            <textarea id="newLeadMessage" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm"></textarea>
          </div>
          <div>
            <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
            <select id="newLeadStatus" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              ${leadStatuses.map(s => `<option value="${s.id}" ${s.id === 'new' ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <button onclick="closeAddLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
          <button onclick="submitNewLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> إضافة الطلب</button>
        </div>
      </div>
    </div>`);
  refreshIcons();

  window.__addLeadInitial = _addLeadSnapshot();
  OverlayManager.open({
    id: 'addLeadDrawer',
    type: 'drawer',
    root: document.getElementById('addLeadDrawer'),
    panel: document.getElementById('addLeadPanel'),
    labelledBy: 'addLeadTitle',
    initialFocus: '#newLeadName',
    isDirty: () => window.__addLeadInitial !== undefined && _addLeadSnapshot() !== window.__addLeadInitial,
    dismissible: true,
    closeOnBackdrop: true,
    unsaved: {
      title: 'توجد بيانات غير محفوظة',
      message: 'هل تريد إغلاق نموذج الطلب الجديد وفقدان البيانات المدخلة؟',
      confirmLabel: 'إغلاق بدون حفظ',
      cancelLabel: 'متابعة الإدخال'
    },
    onClose: () => {
      const el = document.getElementById('addLeadDrawer');
      if (el) el.remove();
      window.__addLeadInitial = null;
    }
  });
}

function _addLeadSnapshot() {
  const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  return JSON.stringify([val('newLeadType'), val('newLeadName'), val('newLeadPhone'), val('newLeadEmail'), val('newLeadSubject'), val('newLeadMessage'), val('newLeadStatus')]);
}

function closeAddLead(force = false) {
  if (window.OverlayManager && OverlayManager.isOpen('addLeadDrawer')) {
    if (force) OverlayManager.close('addLeadDrawer');
    else OverlayManager.requestClose('addLeadDrawer');
    return;
  }
  const el = document.getElementById('addLeadDrawer');
  if (el) el.remove();
  window.__addLeadInitial = null;
}

function submitNewLead() {
  const name = document.getElementById('newLeadName').value.trim();
  if (!name) { showToast('الاسم مطلوب'); return; }
  const lead = {
    id: 'lead-' + Date.now(),
    orderNumber: generateOrderNumber(),
    type: document.getElementById('newLeadType').value,
    fullName: name,
    phone: document.getElementById('newLeadPhone').value.trim() || null,
    email: document.getElementById('newLeadEmail').value.trim() || null,
    subject: document.getElementById('newLeadSubject').value.trim() || null,
    message: document.getElementById('newLeadMessage').value.trim() || '',
    status: document.getElementById('newLeadStatus').value,
    notes: '',
    createdAt: new Date().toISOString(),
  };
  leads.unshift(lead);
  saveAll();
  logChange('الطلب', lead.orderNumber, 'إضافة طلب', '', '');
  closeAddLead(true);
  showToast(`تم إضافة الطلب «${lead.orderNumber}»`, { actionLabel:'عرض', onAction: () => navigate('/leads') });
  rerenderLeads();
}

function exportLeadsCsv() {
  const rows = [
    ['رقم الطلب','ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'],
    ...leads.map(l => [
      l.orderNumber || '', l.id,
      (leadSources[l.type] || {}).label || l.type,
      l.fullName || '', l.phone || '', l.email || '',
      l.service || l.subject || '',
      (leadStatuses.find(s => s.id === l.status) ? getStatusLabel(leadStatuses.find(s => s.id === l.status)) : ''),
      l.createdAt,
    ]),
  ];
  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'ranko-leads.csv'; a.click();
  URL.revokeObjectURL(url);
  showToast('تم تصدير الطلبات');
}
























// /* =========================================================
//    PAGE — LEADS (تابين: طلبات خدمة + طلبات متجر)
// ========================================================= */

// let leadsFilter = { source:'all', status:'all', search:'' };
// window.__leadsTab = 'service';

// function switchLeadsTab(tab) {
//   window.__leadsTab = tab;
//   if (state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
// }

// /* Helper: خلية رقم الطلب + زر النسخ (جديد — بديل عن التصميم القديم) */
// function renderOrderNumberCell(orderNumber) {
//   const num = orderNumber || '';
//   return `<div class="inline-flex items-center gap-2">
//     <span class="font-mono text-xs text-ink-secondary whitespace-nowrap flex-shrink-0">${escapeHtml(num)}</span>
//     <button onclick="event.stopPropagation(); copyOrderNumber('${escapeAttr(num)}')" class="w-6 h-6 rounded-md border border-gray-200 bg-white hover:border-primary hover:text-primary text-ink-quaternary flex items-center justify-center flex-shrink-0" title="نسخ رقم الطلب" aria-label="نسخ الرقم"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
//   </div>`;
// }

// window.Pages.leads = function() {
//   const tab = window.__leadsTab || 'service';
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-bold text-ink">الطلبات</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">كل طلبات الخدمة وطلبات المتجر.</p>
//       </div>
//       <div class="flex flex-wrap items-center gap-2">
//         <a href="#/lead-statuses" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> الحالات</a>
//         ${tab === 'service' ? `
//           <button onclick="exportLeadsCsv()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> CSV</button>
//           <button onclick="openAddLead()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
//         ` : ''}
//       </div>
//     </div>

//     <div class="flex items-center gap-1 mb-4 border-b border-gray-200 overflow-x-auto">
//       <button onclick="switchLeadsTab('service')" class="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-all ${tab === 'service' ? 'border-primary text-primary' : 'border-transparent text-ink-tertiary hover:text-ink'}">
//         طلبات خدمة <span class="ms-1 px-1.5 py-0.5 rounded-full text-[10px] ${tab === 'service' ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'}">${leads.length}</span>
//       </button>
//       <button onclick="switchLeadsTab('store')" class="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-all ${tab === 'store' ? 'border-primary text-primary' : 'border-transparent text-ink-tertiary hover:text-ink'}">
//         طلبات متجر <span class="ms-1 px-1.5 py-0.5 rounded-full text-[10px] ${tab === 'store' ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'}">${storeOrders.length}</span>
//       </button>
//     </div>

//     ${tab === 'service' ? renderServiceLeadsContent() : renderStoreOrdersTable()}
//   </div>`;
// };

// function renderServiceLeadsContent() {
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.orderNumber||''} ${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });

//   return `<div>
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l => l.status === 'new').length, 'bell', 'warning')}
//       ${statCard('قيد التنفيذ', leads.filter(l => l.status === 'in-progress').length, 'clock', 'primary')}
//       ${statCard('مكتملة', leads.filter(l => l.status === 'completed').length, 'check-circle-2', 'success')}
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث برقم الطلب، الاسم، الهاتف..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2 mb-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : (leadSources[src]?.label || src);
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source === src ? 'active' : ''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status === 'all' ? 'active' : ''}">الكل</button>
//         ${leadStatuses.filter(s => s.showInFilters !== false).map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status === s.id ? 'active' : ''}">${escapeHtml(getStatusLabel(s))}</button>`).join('')}
//       </div>
//     </div>

//     <div class="md:hidden space-y-3">
//       ${filtered.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
//         : filtered.map(l => renderLeadCard(l)).join('')}
//     </div>

//     <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="data-table-wrap">
//         <table class="data-table">
//           <thead><tr>
//             <th>الاسم</th>
//             <th>رقم الطلب</th>
//             <th class="hidden lg:table-cell">المصدر</th>
//             <th class="hidden lg:table-cell">الهاتف</th>
//             <th>الموضوع / الخدمة</th>
//             <th>الحالة</th>
//             <th class="hidden lg:table-cell">التاريخ</th>
//             <th></th>
//           </tr></thead>
//           <tbody>
//             ${filtered.length === 0 ? `<tr><td colspan="8" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//               : filtered.map(l => {
//                 const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
//                 return `<tr>
//                   <td>
//                     <div class="font-medium text-ink">${escapeHtml(l.fullName || '—')}</div>
//                     <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(src.label)} · ${formatDateTime(l.createdAt)}</div>
//                   </td>
//                   <td>${renderOrderNumberCell(l.orderNumber || l.id)}</td>
//                   <td class="hidden lg:table-cell"><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                   <td class="hidden lg:table-cell" dir="ltr"><span class="text-ink-secondary text-xs">${escapeHtml(l.phone || '—')}</span></td>
//                   <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service || l.subject || '—')}</td>
//                   <td>
//                     <select onchange="changeLeadStatusFromTable('${l.id}', this.value)" class="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white cursor-pointer focus:outline-none focus:border-primary max-w-[150px]">
//                       ${leadStatuses.map(s => `<option value="${s.id}" ${l.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//                     </select>
//                   </td>
//                   <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                   <td><div class="flex items-center gap-1.5">
//                     <button onclick="openLeadDrawer('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                     <button onclick="deleteLead('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                   </div></td>
//                 </tr>`;
//               }).join('')}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>`;
// }

// function renderLeadCard(l) {
//   const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status);
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//     <div class="flex items-start justify-between gap-3 mb-2">
//       <div class="min-w-0 flex-1">
//         <div class="font-bold text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
//         <div class="text-xs text-ink-tertiary mt-0.5 truncate">${escapeHtml(l.service || l.subject || '—')}</div>
//         <div class="mt-1.5">${renderOrderNumberCell(l.orderNumber || l.id)}</div>
//       </div>
//       ${st ? renderStatusBadge(st) : ''}
//     </div>
//     <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 text-primary font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${escapeHtml(src.label)}</span>
//       ${l.phone ? `<span dir="ltr">${escapeHtml(l.phone)}</span>` : ''}
//     </div>
//     <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
//       <span class="text-[11px] text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//       <div class="flex items-center gap-1.5">
//         <button onclick="openLeadDrawer('${l.id}')" class="touch-target h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
//         <button onclick="deleteLead('${l.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   </div>`;
// }

// function setLeadsSource(src) { leadsFilter.source = src; rerenderLeads(); }
// function setLeadsStatus(st) { leadsFilter.status = st; rerenderLeads(); }
// function rerenderLeads() {
//   if (state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// async function changeLeadStatusFromTable(leadId, newStatusId) {
//   const l = leads.find(x => x.id === leadId);
//   if (!l || l.status === newStatusId) return;
//   const newStatus = leadStatuses.find(s => s.id === newStatusId);
//   if (!newStatus) return;

//   if (newStatus.isFinal) {
//     const ok = await confirmDialog({
//       title: 'تأكيد الحالة النهائية',
//       message: `تحويل حالة الطلب «${l.orderNumber || l.id}» إلى «${getStatusLabel(newStatus)}» (نهائية)؟`,
//       confirmLabel: 'تأكيد',
//     });
//     if (!ok) { rerenderLeads(); return; }
//   }

//   const oldStatus = l.status;
//   l.status = newStatusId;
//   logChange('الطلب', l.orderNumber || l.id, `تغيير الحالة إلى ${getStatusLabel(newStatus)}`, oldStatus, newStatusId);
//   saveAll();
//   showToast(`تم تغيير الحالة إلى «${getStatusLabel(newStatus)}»`, { actionLabel:'عرض', onAction: () => navigate('/leads') });
//   rerenderLeads();
// }

// /* ---- Lead drawer (view/edit) ---- */
// function openLeadDrawer(id) {
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status);

//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="leadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeLeadDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 md:h-20 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//             <div class="min-w-0">
//               <div class="font-bold text-ink text-lg font-mono">${escapeHtml(l.orderNumber || l.id)}</div>
//               <div class="flex items-center gap-2 mt-0.5">
//                 <span class="text-sm text-ink-secondary truncate">${escapeHtml(l.fullName || '')}</span>
//                 <button onclick="copyOrderNumber('${escapeAttr(l.orderNumber || l.id)}')" class="text-[10px] text-primary hover:underline flex items-center gap-0.5" aria-label="نسخ"><i data-lucide="copy" class="w-3 h-3"></i> نسخ</button>
//               </div>
//             </div>
//           </div>
//           <button onclick="closeLeadDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
//             ${st ? renderStatusBadge(st) : ''}
//             <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//           </div>
//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm">
//             ${l.phone ? `<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>` : ''}
//             ${l.email ? `<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>` : ''}
//             ${l.city ? `<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>` : ''}
//             ${l.service ? `<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>` : ''}
//             ${l.projectType ? `<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>` : ''}
//             ${l.subject ? `<div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>` : ''}
//           </div>
//           <div>
//             <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
//             <div class="p-3 md:p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message || '—')}</div>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="leadStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${l.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes || '')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <div class="flex items-center gap-2 min-w-0">
//             ${l.phone ? `<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>` : ''}
//             ${l.email ? `<a href="mailto:${escapeAttr(l.email)}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5 flex-shrink-0"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>` : ''}
//           </div>
//           <button onclick="saveLeadChanges('${l.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeLeadDrawer() { const el = document.getElementById('leadDrawer'); if (el) el.remove(); }

// function saveLeadChanges(id) {
//   const l = leads.find(x => x.id === id); if (!l) return;
//   const newStatus = document.getElementById('leadStatusSel').value;
//   if (l.status !== newStatus) {
//     logChange('الطلب', l.orderNumber || l.id, 'تغيير الحالة', l.status, newStatus);
//   }
//   l.status = newStatus;
//   l.notes = document.getElementById('leadNotes').value;
//   closeLeadDrawer();
//   saveAll();
//   showToast('تم حفظ الطلب', { actionLabel:'عرض', onAction: () => navigate('/leads') });
//   rerenderLeads();
// }

// async function deleteLead(id) {
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const ok = await confirmDialog({
//     title: 'حذف الطلب',
//     message: `حذف الطلب «${l.orderNumber || l.id}» — ${l.fullName || ''}؟ يمكن التراجع خلال 5 ثوانٍ.`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   const idx = leads.findIndex(x => x.id === id);
//   const [removed] = leads.splice(idx, 1);
//   saveAll();
//   rerenderLeads();
//   showUndoToast('تم حذف الطلب', () => {
//     leads.splice(idx, 0, removed);
//     saveAll();
//     rerenderLeads();
//     showToast('تم التراجع');
//   });
// }

// /* ---- Add new lead ---- */
// function openAddLead() {
//   if (document.getElementById('addLeadDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="addLeadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeAddLead()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="plus" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">طلب جديد</div>
//           </div>
//           <button onclick="closeAddLead()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">المصدر</label>
//             <select id="newLeadType" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${Object.entries(leadSources).map(([k,v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الاسم الكامل *</label>
//             <input id="newLeadName" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الهاتف</label>
//             <input id="newLeadPhone" type="text" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
//             <input id="newLeadEmail" type="email" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الموضوع / الخدمة</label>
//             <input id="newLeadSubject" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">التفاصيل</label>
//             <textarea id="newLeadMessage" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm"></textarea>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="newLeadStatus" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${s.id === 'new' ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//             </select>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeAddLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="submitNewLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> إضافة الطلب</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeAddLead() { const el = document.getElementById('addLeadDrawer'); if (el) el.remove(); }

// function submitNewLead() {
//   const name = document.getElementById('newLeadName').value.trim();
//   if (!name) { showToast('الاسم مطلوب'); return; }
//   const lead = {
//     id: 'lead-' + Date.now(),
//     orderNumber: generateOrderNumber(),
//     type: document.getElementById('newLeadType').value,
//     fullName: name,
//     phone: document.getElementById('newLeadPhone').value.trim() || null,
//     email: document.getElementById('newLeadEmail').value.trim() || null,
//     subject: document.getElementById('newLeadSubject').value.trim() || null,
//     message: document.getElementById('newLeadMessage').value.trim() || '',
//     status: document.getElementById('newLeadStatus').value,
//     notes: '',
//     createdAt: new Date().toISOString(),
//   };
//   leads.unshift(lead);
//   saveAll();
//   logChange('الطلب', lead.orderNumber, 'إضافة طلب', '', '');
//   closeAddLead();
//   showToast(`تم إضافة الطلب «${lead.orderNumber}»`, { actionLabel:'عرض', onAction: () => navigate('/leads') });
//   rerenderLeads();
// }

// /* ---- CSV export ---- */
// function exportLeadsCsv() {
//   const rows = [
//     ['رقم الطلب','ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'],
//     ...leads.map(l => [
//       l.orderNumber || '',
//       l.id,
//       (leadSources[l.type] || {}).label || l.type,
//       l.fullName || '',
//       l.phone || '',
//       l.email || '',
//       l.service || l.subject || '',
//       (leadStatuses.find(s => s.id === l.status) ? getStatusLabel(leadStatuses.find(s => s.id === l.status)) : ''),
//       l.createdAt,
//     ]),
//   ];
//   const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
//   const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement('a');
//   a.href = url; a.download = 'ranko-leads.csv'; a.click();
//   URL.revokeObjectURL(url);
//   showToast('تم تصدير الطلبات');
// }
























// /* =========================================================
//    PAGE — LEADS (تابين: طلبات خدمة + طلبات متجر)
// ========================================================= */

// let leadsFilter = { source:'all', status:'all', search:'' };
// window.__leadsTab = 'service';

// function switchLeadsTab(tab) {
//   window.__leadsTab = tab;
//   if (state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
// }

// window.Pages.leads = function() {
//   const tab = window.__leadsTab || 'service';
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-bold text-ink">الطلبات</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">كل طلبات الخدمة وطلبات المتجر.</p>
//       </div>
//       <div class="flex flex-wrap items-center gap-2">
//         <a href="#/lead-statuses" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> الحالات</a>
//         ${tab === 'service' ? `
//           <button onclick="exportLeadsCsv()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> CSV</button>
//           <button onclick="openAddLead()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
//         ` : ''}
//       </div>
//     </div>

//     <div class="flex items-center gap-1 mb-4 border-b border-gray-200 overflow-x-auto">
//       <button onclick="switchLeadsTab('service')" class="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-all ${tab === 'service' ? 'border-primary text-primary' : 'border-transparent text-ink-tertiary hover:text-ink'}">
//         طلبات خدمة <span class="ms-1 px-1.5 py-0.5 rounded-full text-[10px] ${tab === 'service' ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'}">${leads.length}</span>
//       </button>
//       <button onclick="switchLeadsTab('store')" class="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-all ${tab === 'store' ? 'border-primary text-primary' : 'border-transparent text-ink-tertiary hover:text-ink'}">
//         طلبات متجر <span class="ms-1 px-1.5 py-0.5 rounded-full text-[10px] ${tab === 'store' ? 'bg-primary text-white' : 'bg-gray-100 text-ink-tertiary'}">${storeOrders.length}</span>
//       </button>
//     </div>

//     ${tab === 'service' ? renderServiceLeadsContent() : renderStoreOrdersTable()}
//   </div>`;
// };

// function renderServiceLeadsContent() {
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.orderNumber||''} ${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });

//   return `<div>
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l => l.status === 'new').length, 'bell', 'warning')}
//       ${statCard('قيد التنفيذ', leads.filter(l => l.status === 'in-progress').length, 'clock', 'primary')}
//       ${statCard('مكتملة', leads.filter(l => l.status === 'completed').length, 'check-circle-2', 'success')}
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث برقم الطلب، الاسم، الهاتف..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2 mb-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : (leadSources[src]?.label || src);
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source === src ? 'active' : ''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status === 'all' ? 'active' : ''}">الكل</button>
//         ${leadStatuses.filter(s => s.showInFilters !== false).map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status === s.id ? 'active' : ''}">${escapeHtml(getStatusLabel(s))}</button>`).join('')}
//       </div>
//     </div>

//     <div class="md:hidden space-y-3">
//       ${filtered.length === 0 ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
//         : filtered.map(l => renderLeadCard(l)).join('')}
//     </div>

//     <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="data-table-wrap">
//         <table class="data-table">
//           <thead><tr>
//             <th>الاسم</th>
//             <th>رقم الطلب</th>
//             <th class="hidden lg:table-cell">المصدر</th>
//             <th class="hidden lg:table-cell">الهاتف</th>
//             <th>الموضوع / الخدمة</th>
//             <th>الحالة</th>
//             <th class="hidden lg:table-cell">التاريخ</th>
//             <th></th>
//           </tr></thead>
//           <tbody>
//             ${filtered.length === 0 ? `<tr><td colspan="8" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//               : filtered.map(l => {
//                 const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
//                 return `<tr>
//                   <td>
//                     <div class="font-medium text-ink">${escapeHtml(l.fullName || '—')}</div>
//                     <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(src.label)} · ${formatDateTime(l.createdAt)}</div>
//                   </td>
//                   <td>
//                     <div class="flex items-center gap-1.5">
//                       <span class="font-mono text-xs text-ink-secondary">${escapeHtml(l.orderNumber || l.id)}</span>
//                       <button onclick="copyOrderNumber('${escapeAttr(l.orderNumber || l.id)}')" class="text-ink-quaternary hover:text-primary" aria-label="نسخ الرقم"><i data-lucide="copy" class="w-3 h-3"></i></button>
//                     </div>
//                   </td>
//                   <td class="hidden lg:table-cell"><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                   <td class="hidden lg:table-cell" dir="ltr"><span class="text-ink-secondary text-xs">${escapeHtml(l.phone || '—')}</span></td>
//                   <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service || l.subject || '—')}</td>
//                   <td>
//                     <select onchange="changeLeadStatusFromTable('${l.id}', this.value)" class="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white cursor-pointer focus:outline-none focus:border-primary max-w-[150px]">
//                       ${leadStatuses.map(s => `<option value="${s.id}" ${l.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//                     </select>
//                   </td>
//                   <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                   <td><div class="flex items-center gap-1.5">
//                     <button onclick="openLeadDrawer('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                     <button onclick="deleteLead('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                   </div></td>
//                 </tr>`;
//               }).join('')}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>`;
// }

// function renderLeadCard(l) {
//   const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status);
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//     <div class="flex items-start justify-between gap-3 mb-2">
//       <div class="min-w-0 flex-1">
//         <div class="font-bold text-ink truncate">${escapeHtml(l.fullName || '—')}</div>
//         <div class="text-xs text-ink-tertiary mt-0.5 truncate">${escapeHtml(l.service || l.subject || '—')}</div>
//         <div class="flex items-center gap-1.5 mt-1">
//           <span class="text-[10px] text-ink-quaternary font-mono">${escapeHtml(l.orderNumber || l.id)}</span>
//           <button onclick="copyOrderNumber('${escapeAttr(l.orderNumber || l.id)}')" class="text-ink-quaternary hover:text-primary" aria-label="نسخ"><i data-lucide="copy" class="w-3 h-3"></i></button>
//         </div>
//       </div>
//       ${st ? renderStatusBadge(st) : ''}
//     </div>
//     <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 text-primary font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${escapeHtml(src.label)}</span>
//       ${l.phone ? `<span dir="ltr">${escapeHtml(l.phone)}</span>` : ''}
//     </div>
//     <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
//       <span class="text-[11px] text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//       <div class="flex items-center gap-1.5">
//         <button onclick="openLeadDrawer('${l.id}')" class="touch-target h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
//         <button onclick="deleteLead('${l.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   </div>`;
// }

// function setLeadsSource(src) { leadsFilter.source = src; rerenderLeads(); }
// function setLeadsStatus(st) { leadsFilter.status = st; rerenderLeads(); }
// function rerenderLeads() {
//   if (state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// async function changeLeadStatusFromTable(leadId, newStatusId) {
//   const l = leads.find(x => x.id === leadId);
//   if (!l || l.status === newStatusId) return;
//   const newStatus = leadStatuses.find(s => s.id === newStatusId);
//   if (!newStatus) return;

//   if (newStatus.isFinal) {
//     const ok = await confirmDialog({
//       title: 'تأكيد الحالة النهائية',
//       message: `تحويل حالة الطلب «${l.orderNumber || l.id}» إلى «${getStatusLabel(newStatus)}» (نهائية)؟`,
//       confirmLabel: 'تأكيد',
//     });
//     if (!ok) { rerenderLeads(); return; }
//   }

//   const oldStatus = l.status;
//   l.status = newStatusId;
//   logChange('الطلب', l.orderNumber || l.id, `تغيير الحالة إلى ${getStatusLabel(newStatus)}`, oldStatus, newStatusId);
//   saveAll();
//   showToast(`تم تغيير الحالة إلى «${getStatusLabel(newStatus)}»`, { actionLabel:'عرض', onAction: () => navigate('/leads') });
//   rerenderLeads();
// }

// /* ---- Lead drawer (view/edit) ---- */
// function openLeadDrawer(id) {
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const src = leadSources[l.type] || { label:l.type, icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status);

//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="leadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeLeadDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 md:h-20 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//             <div class="min-w-0">
//               <div class="font-bold text-ink text-lg font-mono">${escapeHtml(l.orderNumber || l.id)}</div>
//               <div class="flex items-center gap-2 mt-0.5">
//                 <span class="text-sm text-ink-secondary truncate">${escapeHtml(l.fullName || '')}</span>
//                 <button onclick="copyOrderNumber('${escapeAttr(l.orderNumber || l.id)}')" class="text-[10px] text-primary hover:underline flex items-center gap-0.5" aria-label="نسخ"><i data-lucide="copy" class="w-3 h-3"></i> نسخ</button>
//               </div>
//             </div>
//           </div>
//           <button onclick="closeLeadDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
//             ${st ? renderStatusBadge(st) : ''}
//             <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//           </div>
//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm">
//             ${l.phone ? `<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>` : ''}
//             ${l.email ? `<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>` : ''}
//             ${l.city ? `<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>` : ''}
//             ${l.service ? `<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>` : ''}
//             ${l.projectType ? `<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>` : ''}
//             ${l.subject ? `<div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>` : ''}
//           </div>
//           <div>
//             <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
//             <div class="p-3 md:p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message || '—')}</div>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="leadStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${l.status === s.id ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes || '')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <div class="flex items-center gap-2 min-w-0">
//             ${l.phone ? `<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>` : ''}
//             ${l.email ? `<a href="mailto:${escapeAttr(l.email)}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5 flex-shrink-0"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>` : ''}
//           </div>
//           <button onclick="saveLeadChanges('${l.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeLeadDrawer() { const el = document.getElementById('leadDrawer'); if (el) el.remove(); }

// function saveLeadChanges(id) {
//   const l = leads.find(x => x.id === id); if (!l) return;
//   const newStatus = document.getElementById('leadStatusSel').value;
//   if (l.status !== newStatus) {
//     logChange('الطلب', l.orderNumber || l.id, 'تغيير الحالة', l.status, newStatus);
//   }
//   l.status = newStatus;
//   l.notes = document.getElementById('leadNotes').value;
//   closeLeadDrawer();
//   saveAll();
//   showToast('تم حفظ الطلب', { actionLabel:'عرض', onAction: () => navigate('/leads') });
//   rerenderLeads();
// }

// async function deleteLead(id) {
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const ok = await confirmDialog({
//     title: 'حذف الطلب',
//     message: `حذف الطلب «${l.orderNumber || l.id}» — ${l.fullName || ''}؟ يمكن التراجع خلال 5 ثوانٍ.`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   const idx = leads.findIndex(x => x.id === id);
//   const [removed] = leads.splice(idx, 1);
//   saveAll();
//   rerenderLeads();
//   showUndoToast('تم حذف الطلب', () => {
//     leads.splice(idx, 0, removed);
//     saveAll();
//     rerenderLeads();
//     showToast('تم التراجع');
//   });
// }

// /* ---- Add new lead ---- */
// function openAddLead() {
//   if (document.getElementById('addLeadDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="addLeadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeAddLead()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="plus" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">طلب جديد</div>
//           </div>
//           <button onclick="closeAddLead()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">المصدر</label>
//             <select id="newLeadType" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${Object.entries(leadSources).map(([k,v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الاسم الكامل *</label>
//             <input id="newLeadName" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الهاتف</label>
//             <input id="newLeadPhone" type="text" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
//             <input id="newLeadEmail" type="email" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الموضوع / الخدمة</label>
//             <input id="newLeadSubject" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">التفاصيل</label>
//             <textarea id="newLeadMessage" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm"></textarea>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="newLeadStatus" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${s.id === 'new' ? 'selected' : ''}>${escapeHtml(getStatusLabel(s))}</option>`).join('')}
//             </select>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeAddLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="submitNewLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> إضافة الطلب</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeAddLead() { const el = document.getElementById('addLeadDrawer'); if (el) el.remove(); }

// function submitNewLead() {
//   const name = document.getElementById('newLeadName').value.trim();
//   if (!name) { showToast('الاسم مطلوب'); return; }
//   const lead = {
//     id: 'lead-' + Date.now(),
//     orderNumber: generateOrderNumber(),
//     type: document.getElementById('newLeadType').value,
//     fullName: name,
//     phone: document.getElementById('newLeadPhone').value.trim() || null,
//     email: document.getElementById('newLeadEmail').value.trim() || null,
//     subject: document.getElementById('newLeadSubject').value.trim() || null,
//     message: document.getElementById('newLeadMessage').value.trim() || '',
//     status: document.getElementById('newLeadStatus').value,
//     notes: '',
//     createdAt: new Date().toISOString(),
//   };
//   leads.unshift(lead);
//   saveAll();
//   logChange('الطلب', lead.orderNumber, 'إضافة طلب', '', '');
//   closeAddLead();
//   showToast(`تم إضافة الطلب «${lead.orderNumber}»`, { actionLabel:'عرض', onAction: () => navigate('/leads') });
//   rerenderLeads();
// }

// /* ---- CSV export ---- */
// function exportLeadsCsv() {
//   const rows = [
//     ['رقم الطلب','ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'],
//     ...leads.map(l => [
//       l.orderNumber || '',
//       l.id,
//       (leadSources[l.type] || {}).label || l.type,
//       l.fullName || '',
//       l.phone || '',
//       l.email || '',
//       l.service || l.subject || '',
//       (leadStatuses.find(s => s.id === l.status) ? getStatusLabel(leadStatuses.find(s => s.id === l.status)) : ''),
//       l.createdAt,
//     ]),
//   ];
//   const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
//   const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement('a');
//   a.href = url; a.download = 'ranko-leads.csv'; a.click();
//   URL.revokeObjectURL(url);
//   showToast('تم تصدير الطلبات');
// }






















// /* =========================================================
//    PAGE — LEADS (mobile-first: cards on mobile, table on md+)
//    دوال الحالات انتقلت لـ leadStatuses.js — هنا زر «الحالات»
//    يودّي للـ route الجديد /lead-statuses.
// ========================================================= */

// let leadsFilter = { source:'all', status:'all', search:'' };

// function renderLeadCard(l){
//   const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status) || { label:'—', color:'primary' };
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//     <div class="flex items-start justify-between gap-3 mb-2">
//       <div class="min-w-0 flex-1">
//         <div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'—')}</div>
//         <div class="text-xs text-ink-tertiary mt-0.5 truncate">${escapeHtml(l.service||l.subject||'—')}</div>
//       </div>
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color} flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span>
//     </div>
//     <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 text-primary font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${escapeHtml(src.label)}</span>
//       ${l.phone ? `<span dir="ltr">${escapeHtml(l.phone)}</span>` : ''}
//     </div>
//     <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
//       <span class="text-[11px] text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//       <div class="flex items-center gap-1.5">
//         <button onclick="openLeadDrawer('${l.id}')" class="touch-target min-w-[44px] h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
//         <button onclick="deleteLead('${l.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   </div>`;
// }

// window.Pages.leads = function(){
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">الطلبات الواردة</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">جميع الطلبات من الفورمات الثلاثة.</p></div>
//       <div class="flex flex-wrap items-center gap-2">
//         <a href="#/lead-statuses" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> الحالات</a>
//         <button onclick="exportLeadsCsv()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> CSV</button>
//         <button onclick="openAddLead()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
//       </div>
//     </div>

//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l=>l.status==='new').length, 'bell', 'warning')}
//       ${statCard('تم التواصل', leads.filter(l=>l.status==='contacted').length, 'phone', 'primary')}
//       ${statCard('مغلقة', leads.filter(l=>l.status==='closed').length, 'check-circle-2', 'success')}
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث بالاسم، الهاتف، البريد..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : (leadSources[src]?.label || src);
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source===src?'active':''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2 mt-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status==='all'?'active':''}">الكل</button>
//         ${leadStatuses.map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status===s.id?'active':''}">${escapeHtml(s.label)}</button>`).join('')}
//       </div>
//     </div>

//     <div class="md:hidden space-y-3">
//       ${filtered.length === 0
//         ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
//         : filtered.map(renderLeadCard).join('')}
//     </div>

//     <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="data-table-wrap">
//         <table class="data-table">
//           <thead><tr>
//             <th class="hidden lg:table-cell">المصدر</th>
//             <th>الاسم</th>
//             <th class="hidden lg:table-cell">الهاتف</th>
//             <th>الموضوع / الخدمة</th>
//             <th>الحالة</th>
//             <th class="hidden lg:table-cell">التاريخ</th>
//             <th></th>
//           </tr></thead>
//           <tbody>
//             ${filtered.length === 0 ? `<tr><td colspan="7" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//               : filtered.map(l => {
//                 const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//                 const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//                 return `<tr>
//                   <td class="hidden lg:table-cell"><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                   <td>
//                     <div class="font-medium text-ink">${escapeHtml(l.fullName||'—')}</div>
//                     <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">
//                       <span>${escapeHtml(src.label)}</span> · <span>${formatDateTime(l.createdAt)}</span>
//                     </div>
//                   </td>
//                   <td class="hidden lg:table-cell" dir="ltr"><span class="text-ink-secondary text-xs">${escapeHtml(l.phone||'—')}</span></td>
//                   <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service||l.subject||'—')}</td>
//                   <td><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span></td>
//                   <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                   <td><div class="flex items-center gap-1.5">
//                     <button onclick="openLeadDrawer('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                     <button onclick="deleteLead('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                   </div></td>
//                 </tr>`;
//               }).join('')}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>`;
// };

// function setLeadsSource(src){ leadsFilter.source = src; rerenderLeads(); }
// function setLeadsStatus(st){ leadsFilter.status = st; rerenderLeads(); }

// function rerenderLeads(){
//   if (window.state && window.state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// /* ---- Lead drawer (view/edit) ---- */
// function openLeadDrawer(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="leadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeLeadDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'طلب')}</div><div class="text-[11px] text-ink-quaternary font-mono">${escapeHtml(l.id)}</div></div>
//           </div>
//           <button onclick="closeLeadDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
//             <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}">${escapeHtml(st.label)}</span>
//             <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//           </div>
//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm">
//             ${l.phone?`<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>`:''}
//             ${l.email?`<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>`:''}
//             ${l.city?`<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>`:''}
//             ${l.service?`<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>`:''}
//             ${l.projectType?`<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>`:''}
//             ${l.subject?`<div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>`:''}
//           </div>
//           <div>
//             <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
//             <div class="p-3 md:p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message||'—')}</div>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="leadStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${l.status===s.id?'selected':''}>${escapeHtml(s.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes||'')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <div class="flex items-center gap-2 min-w-0">
//             ${l.phone?`<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>`:''}
//             ${l.email?`<a href="mailto:${escapeAttr(l.email)}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5 flex-shrink-0"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>`:''}
//           </div>
//           <button onclick="saveLeadChanges('${l.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeLeadDrawer(){ const el = document.getElementById('leadDrawer'); if (el) el.remove(); }

// function saveLeadChanges(id){
//   const l = leads.find(x => x.id === id); if (!l) return;
//   l.status = document.getElementById('leadStatusSel').value;
//   l.notes = document.getElementById('leadNotes').value;
//   closeLeadDrawer();
//   saveAll();
//   showToast('تم حفظ الطلب');
//   rerenderLeads();
// }

// async function deleteLead(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const ok = await confirmDialog({
//     title: 'حذف الطلب',
//     message: `حذف الطلب "${l.fullName || l.id}"؟ يمكن التراجع خلال 5 ثوانٍ.`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   const idx = leads.findIndex(x => x.id === id);
//   const [removed] = leads.splice(idx, 1);
//   saveAll();
//   rerenderLeads();
//   showUndoToast('تم حذف الطلب', () => {
//     leads.splice(idx, 0, removed);
//     saveAll();
//     rerenderLeads();
//     showToast('تم التراجع');
//   });
// }

// /* ---- Add new lead ---- */
// function openAddLead(){
//   if (document.getElementById('addLeadDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="addLeadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeAddLead()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="plus" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">إضافة طلب جديد</div>
//           </div>
//           <button onclick="closeAddLead()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">المصدر</label>
//             <select id="newLeadType" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${Object.entries(leadSources).map(([k,v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الاسم الكامل *</label>
//             <input id="newLeadName" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الهاتف</label>
//             <input id="newLeadPhone" type="text" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
//             <input id="newLeadEmail" type="email" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الموضوع / الخدمة</label>
//             <input id="newLeadSubject" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">التفاصيل</label>
//             <textarea id="newLeadMessage" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm"></textarea>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="newLeadStatus" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}">${escapeHtml(s.label)}</option>`).join('')}
//             </select>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeAddLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="submitNewLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> إضافة الطلب</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeAddLead(){ const el = document.getElementById('addLeadDrawer'); if (el) el.remove(); }

// function submitNewLead(){
//   const name = document.getElementById('newLeadName').value.trim();
//   if (!name) { showToast('الاسم مطلوب'); return; }
//   const lead = {
//     id: 'lead-' + Date.now(),
//     type: document.getElementById('newLeadType').value,
//     fullName: name,
//     phone: document.getElementById('newLeadPhone').value.trim() || null,
//     email: document.getElementById('newLeadEmail').value.trim() || null,
//     subject: document.getElementById('newLeadSubject').value.trim() || null,
//     message: document.getElementById('newLeadMessage').value.trim() || '',
//     status: document.getElementById('newLeadStatus').value,
//     notes: '',
//     createdAt: new Date().toISOString(),
//   };
//   leads.unshift(lead);
//   saveAll();
//   closeAddLead();
//   showToast('تم إضافة الطلب');
//   rerenderLeads();
// }

// /* ---- CSV export ---- */
// function exportLeadsCsv(){
//   const rows = [['ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'], ...leads.map(l => [
//     l.id, (leadSources[l.type]||{}).label||l.type, l.fullName||'', l.phone||'', l.email||'', l.service||l.subject||'',
//     (leadStatuses.find(s=>s.id===l.status)||{}).label||'', l.createdAt
//   ])];
//   const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
//   const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = 'ranko-leads.csv'; a.click(); URL.revokeObjectURL(url);
//   showToast('تم تصدير الطلبات');
// }


















// /* =========================================================
//    PAGE — LEADS (mobile-first: cards on mobile, table on md+)
// ========================================================= */

// let leadsFilter = { source:'all', status:'all', search:'' };

// function renderLeadCard(l){
//   const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status) || { label:'—', color:'primary' };
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//     <div class="flex items-start justify-between gap-3 mb-2">
//       <div class="min-w-0 flex-1">
//         <div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'—')}</div>
//         <div class="text-xs text-ink-tertiary mt-0.5 truncate">${escapeHtml(l.service||l.subject||'—')}</div>
//       </div>
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color} flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span>
//     </div>
//     <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 text-primary font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${escapeHtml(src.label)}</span>
//       ${l.phone ? `<span dir="ltr">${escapeHtml(l.phone)}</span>` : ''}
//     </div>
//     <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
//       <span class="text-[11px] text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//       <div class="flex items-center gap-1.5">
//         <button onclick="openLeadDrawer('${l.id}')" class="touch-target min-w-[44px] h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
//         <button onclick="deleteLead('${l.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   </div>`;
// }

// window.Pages.leads = function(){
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">الطلبات الواردة</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">جميع الطلبات من الفورمات الثلاثة.</p></div>
//       <div class="flex flex-wrap items-center gap-2">
//         <button onclick="openStatusManager()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> الحالات</button>
//         <button onclick="exportLeadsCsv()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> CSV</button>
//         <button onclick="openAddLead()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
//       </div>
//     </div>

//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l=>l.status==='new').length, 'bell', 'warning')}
//       ${statCard('تم التواصل', leads.filter(l=>l.status==='contacted').length, 'phone', 'primary')}
//       ${statCard('مغلقة', leads.filter(l=>l.status==='closed').length, 'check-circle-2', 'success')}
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث بالاسم، الهاتف، البريد..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : (leadSources[src]?.label || src);
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source===src?'active':''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2 mt-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status==='all'?'active':''}">الكل</button>
//         ${leadStatuses.map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status===s.id?'active':''}">${escapeHtml(s.label)}</button>`).join('')}
//       </div>
//     </div>

//     <div class="md:hidden space-y-3">
//       ${filtered.length === 0
//         ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
//         : filtered.map(renderLeadCard).join('')}
//     </div>

//     <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="data-table-wrap">
//         <table class="data-table">
//           <thead><tr>
//             <th class="hidden lg:table-cell">المصدر</th>
//             <th>الاسم</th>
//             <th class="hidden lg:table-cell">الهاتف</th>
//             <th>الموضوع / الخدمة</th>
//             <th>الحالة</th>
//             <th class="hidden lg:table-cell">التاريخ</th>
//             <th></th>
//           </tr></thead>
//           <tbody>
//             ${filtered.length === 0 ? `<tr><td colspan="7" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//               : filtered.map(l => {
//                 const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//                 const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//                 return `<tr>
//                   <td class="hidden lg:table-cell"><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                   <td>
//                     <div class="font-medium text-ink">${escapeHtml(l.fullName||'—')}</div>
//                     <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">
//                       <span>${escapeHtml(src.label)}</span> · <span>${formatDateTime(l.createdAt)}</span>
//                     </div>
//                   </td>
//                   <td class="hidden lg:table-cell" dir="ltr"><span class="text-ink-secondary text-xs">${escapeHtml(l.phone||'—')}</span></td>
//                   <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service||l.subject||'—')}</td>
//                   <td><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span></td>
//                   <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                   <td><div class="flex items-center gap-1.5">
//                     <button onclick="openLeadDrawer('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                     <button onclick="deleteLead('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                   </div></td>
//                 </tr>`;
//               }).join('')}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>`;
// };

// function setLeadsSource(src){ leadsFilter.source = src; rerenderLeads(); }
// function setLeadsStatus(st){ leadsFilter.status = st; rerenderLeads(); }

// function rerenderLeads(){
//   if (window.state && window.state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// /* ---- Lead drawer (view/edit) ---- */
// function openLeadDrawer(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="leadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeLeadDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'طلب')}</div><div class="text-[11px] text-ink-quaternary font-mono">${escapeHtml(l.id)}</div></div>
//           </div>
//           <button onclick="closeLeadDrawer()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
//             <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}">${escapeHtml(st.label)}</span>
//             <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//           </div>
//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm">
//             ${l.phone?`<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>`:''}
//             ${l.email?`<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>`:''}
//             ${l.city?`<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>`:''}
//             ${l.service?`<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>`:''}
//             ${l.projectType?`<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>`:''}
//             ${l.subject?`<div class="sm:col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>`:''}
//           </div>
//           <div>
//             <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
//             <div class="p-3 md:p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message||'—')}</div>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="leadStatusSel" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${l.status===s.id?'selected':''}>${escapeHtml(s.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes||'')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <div class="flex items-center gap-2 min-w-0">
//             ${l.phone?`<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="touch-target h-11 md:h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5 flex-shrink-0"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>`:''}
//             ${l.email?`<a href="mailto:${escapeAttr(l.email)}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5 flex-shrink-0"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>`:''}
//           </div>
//           <button onclick="saveLeadChanges('${l.id}')" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeLeadDrawer(){ const el = document.getElementById('leadDrawer'); if (el) el.remove(); }

// function saveLeadChanges(id){
//   const l = leads.find(x => x.id === id); if (!l) return;
//   l.status = document.getElementById('leadStatusSel').value;
//   l.notes = document.getElementById('leadNotes').value;
//   closeLeadDrawer();
//   saveAll();
//   showToast('تم حفظ الطلب');
//   rerenderLeads();
// }

// async function deleteLead(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const ok = await confirmDialog({
//     title: 'حذف الطلب',
//     message: `حذف الطلب "${l.fullName || l.id}"؟ يمكن التراجع خلال 5 ثوانٍ.`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   const idx = leads.findIndex(x => x.id === id);
//   const [removed] = leads.splice(idx, 1);
//   saveAll();
//   rerenderLeads();
//   showUndoToast('تم حذف الطلب', () => {
//     leads.splice(idx, 0, removed);
//     saveAll();
//     rerenderLeads();
//     showToast('تم التراجع');
//   });
// }

// /* ---- Add new lead ---- */
// function openAddLead(){
//   if (document.getElementById('addLeadDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="addLeadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeAddLead()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="plus" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">إضافة طلب جديد</div>
//           </div>
//           <button onclick="closeAddLead()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">المصدر</label>
//             <select id="newLeadType" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${Object.entries(leadSources).map(([k,v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الاسم الكامل *</label>
//             <input id="newLeadName" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الهاتف</label>
//             <input id="newLeadPhone" type="text" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
//             <input id="newLeadEmail" type="email" dir="ltr" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الموضوع / الخدمة</label>
//             <input id="newLeadSubject" type="text" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">التفاصيل</label>
//             <textarea id="newLeadMessage" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm"></textarea>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="newLeadStatus" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}">${escapeHtml(s.label)}</option>`).join('')}
//             </select>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeAddLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="submitNewLead()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> إضافة الطلب</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeAddLead(){ const el = document.getElementById('addLeadDrawer'); if (el) el.remove(); }

// function submitNewLead(){
//   const name = document.getElementById('newLeadName').value.trim();
//   if (!name) { showToast('الاسم مطلوب'); return; }
//   const lead = {
//     id: 'lead-' + Date.now(),
//     type: document.getElementById('newLeadType').value,
//     fullName: name,
//     phone: document.getElementById('newLeadPhone').value.trim() || null,
//     email: document.getElementById('newLeadEmail').value.trim() || null,
//     subject: document.getElementById('newLeadSubject').value.trim() || null,
//     message: document.getElementById('newLeadMessage').value.trim() || '',
//     status: document.getElementById('newLeadStatus').value,
//     notes: '',
//     createdAt: new Date().toISOString(),
//   };
//   leads.unshift(lead);
//   saveAll();
//   closeAddLead();
//   showToast('تم إضافة الطلب');
//   rerenderLeads();
// }

// /* ---- Status Manager (CRUD) ---- */
// function openStatusManager(){
//   if (document.getElementById('statusDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="statusDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeStatusManager()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-full md:max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="tags" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">إدارة حالات الطلبات</div><div class="text-[11px] text-ink-quaternary truncate">إضافة، تعديل، حذف الحالات</div></div>
//           </div>
//           <button onclick="closeStatusManager()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-4 md:p-6"><div id="statusesList"></div></div>
//         <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
//           <button onclick="closeStatusManager()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveStatusManager()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   renderStatusesList();
// }

// function renderStatusesList(){
//   const container = document.getElementById('statusesList');
//   if (!container) return;
//   container.innerHTML = leadStatuses.map((s, i) => `
//     <div class="rounded-lg border border-gray-200 p-3 md:p-4 mb-3 bg-white">
//       <div class="flex items-start gap-2 md:gap-3">
//         <div class="w-8 h-8 rounded-lg bg-${s.color}-50 text-${s.color} flex items-center justify-center flex-shrink-0"><i data-lucide="tag" class="w-4 h-4"></i></div>
//         <div class="flex-1 min-w-0 space-y-2">
//           <input type="text" data-status-idx="${i}" data-status-field="label" value="${escapeAttr(s.label)}" class="w-full h-11 md:h-8 px-2.5 rounded-lg border border-gray-300 text-sm" placeholder="اسم الحالة">
//           <div class="flex flex-wrap items-center gap-2">
//             <label class="text-xs text-ink-tertiary">اللون:</label>
//             <select data-status-idx="${i}" data-status-field="color" class="h-11 md:h-8 px-2 rounded-lg border border-gray-300 text-xs">
//               ${['primary','success','warning','error'].map(c => `<option value="${c}" ${s.color===c?'selected':''}>${c}</option>`).join('')}
//             </select>
//             <span class="text-[10px] text-ink-quaternary font-mono">id: ${escapeHtml(s.id)}</span>
//           </div>
//         </div>
//         <button onclick="deleteStatus(${i})" class="touch-target w-11 h-11 md:w-8 md:h-8 rounded-lg border border-gray-200 text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center flex-shrink-0" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   `).join('') + `
//     <button onclick="addStatus()" class="w-full h-11 md:h-10 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-2">
//       <i data-lucide="plus" class="w-4 h-4"></i> إضافة حالة جديدة
//     </button>`;
//   refreshIcons();
//   container.querySelectorAll('input,select').forEach(el => {
//     el.addEventListener('input', e => {
//       const idx = +e.target.dataset.statusIdx;
//       const field = e.target.dataset.statusField;
//       if (field && leadStatuses[idx]) {
//         leadStatuses[idx][field] = e.target.value;
//         scheduleSave();
//       }
//     });
//   });
// }

// function addStatus(){
//   leadStatuses.push({ id: 'status-' + Date.now(), label: 'حالة جديدة', color: 'primary' });
//   scheduleSave();
//   renderStatusesList();
// }

// async function deleteStatus(idx){
//   const status = leadStatuses[idx];
//   const inUse = leads.some(l => l.status === status.id);
//   if (inUse) { showToast('لا يمكن حذف حالة مستخدمة في طلبات موجودة'); return; }
//   const ok = await confirmDialog({ title: 'حذف الحالة', message: `حذف "${status.label}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   leadStatuses.splice(idx, 1);
//   saveAll();
//   renderStatusesList();
// }

// function saveStatusManager(){
//   if (saveAll()) { showToast('تم حفظ الحالات'); closeStatusManager(); rerenderLeads(); }
// }

// function closeStatusManager(){
//   const el = document.getElementById('statusDrawer');
//   if (el) el.remove();
// }

// /* ---- CSV export ---- */
// function exportLeadsCsv(){
//   const rows = [['ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'], ...leads.map(l => [
//     l.id, (leadSources[l.type]||{}).label||l.type, l.fullName||'', l.phone||'', l.email||'', l.service||l.subject||'',
//     (leadStatuses.find(s=>s.id===l.status)||{}).label||'', l.createdAt
//   ])];
//   const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
//   const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = 'ranko-leads.csv'; a.click(); URL.revokeObjectURL(url);
//   showToast('تم تصدير الطلبات');
// }




















// let leadsFilter = { source:'all', status:'all', search:'' };

// window.Pages.leads = function(){
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">الطلبات الواردة</h1><p class="text-sm text-ink-tertiary mt-1">جميع الطلبات من الفورمات الثلاثة.</p></div>
//       <div class="flex flex-wrap items-center gap-2">
//         <button onclick="openStatusManager()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> إدارة الحالات</button>
//         <button onclick="exportLeadsCsv()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> تصدير CSV</button>
//         <button onclick="openAddLead()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
//       </div>
//     </div>
//     <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l=>l.status==='new').length, 'bell', 'warning')}
//       ${statCard('تم التواصل', leads.filter(l=>l.status==='contacted').length, 'phone', 'primary')}
//       ${statCard('مغلقة', leads.filter(l=>l.status==='closed').length, 'check-circle-2', 'success')}
//     </div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث بالاسم، الهاتف، البريد..." class="w-full h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : (leadSources[src]?.label || src);
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source===src?'active':''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-2 mt-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status==='all'?'active':''}">الكل</button>
//         ${leadStatuses.map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status===s.id?'active':''}">${escapeHtml(s.label)}</button>`).join('')}
//       </div>
//     </div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <table class="data-table">
//         <thead><tr><th>المصدر</th><th>الاسم</th><th>الهاتف</th><th>الموضوع / الخدمة</th><th>الحالة</th><th>التاريخ</th><th></th></tr></thead>
//         <tbody>
//           ${filtered.length === 0 ? `<tr><td colspan="7" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//             : filtered.map(l => {
//               const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//               const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//               return `<tr>
//                 <td><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                 <td><div class="font-medium text-ink">${escapeHtml(l.fullName||'—')}</div>${l.city?`<div class="text-[11px] text-ink-quaternary">${escapeHtml(l.city)}</div>`:''}</td>
//                 <td dir="ltr" class="text-ink-secondary text-xs">${escapeHtml(l.phone||'—')}</td>
//                 <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service||l.subject||'—')}</td>
//                 <td><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span></td>
//                 <td class="text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                 <td><div class="flex items-center gap-1.5">
//                   <button onclick="openLeadDrawer('${l.id}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                   <button onclick="deleteLead('${l.id}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                 </div></td>
//               </tr>`;
//             }).join('')}
//         </tbody>
//       </table>
//     </div>
//   </div>`;
// };

// function setLeadsSource(src){ leadsFilter.source = src; rerenderLeads(); }
// function setLeadsStatus(st){ leadsFilter.status = st; rerenderLeads(); }
// function rerenderLeads(){
//   if (window.state && window.state.route === '/leads') {
//     document.getElementById('page').innerHTML = Pages.leads();
//     refreshIcons();
//   }
//   refreshSidebar();
// }

// /* ---- Lead drawer (view/edit) ---- */
// function openLeadDrawer(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="leadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeLeadDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'طلب')}</div><div class="text-[11px] text-ink-quaternary font-mono">${escapeHtml(l.id)}</div></div>
//           </div>
//           <button onclick="closeLeadDrawer()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-6 space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
//             <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}">${escapeHtml(st.label)}</span>
//             <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//           </div>
//           <div class="grid grid-cols-2 gap-4 text-sm">
//             ${l.phone?`<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>`:''}
//             ${l.email?`<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>`:''}
//             ${l.city?`<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>`:''}
//             ${l.service?`<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>`:''}
//             ${l.projectType?`<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>`:''}
//             ${l.subject?`<div class="col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>`:''}
//           </div>
//           <div>
//             <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
//             <div class="p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message||'—')}</div>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="leadStatusSel" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${l.status===s.id?'selected':''}>${escapeHtml(s.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes||'')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <div class="flex items-center gap-2">
//             ${l.phone?`<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>`:''}
//             ${l.email?`<a href="mailto:${escapeAttr(l.email)}" class="h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>`:''}
//           </div>
//           <button onclick="saveLeadChanges('${l.id}')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeLeadDrawer(){ const el = document.getElementById('leadDrawer'); if (el) el.remove(); }

// function saveLeadChanges(id){
//   const l = leads.find(x => x.id === id); if (!l) return;
//   l.status = document.getElementById('leadStatusSel').value;
//   l.notes = document.getElementById('leadNotes').value;
//   closeLeadDrawer();
//   saveAll();
//   showToast('تم حفظ الطلب');
//   rerenderLeads();
// }

// /* ---- Delete lead: confirm + undo ---- */
// async function deleteLead(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const ok = await confirmDialog({
//     title: 'حذف الطلب',
//     message: `حذف الطلب "${l.fullName || l.id}"؟ يمكن التراجع خلال 5 ثوانٍ.`,
//     confirmLabel: 'حذف',
//   });
//   if (!ok) return;
//   const idx = leads.findIndex(x => x.id === id);
//   const [removed] = leads.splice(idx, 1);
//   saveAll();
//   rerenderLeads();
//   showUndoToast('تم حذف الطلب', () => {
//     leads.splice(idx, 0, removed);
//     saveAll();
//     rerenderLeads();
//     showToast('تم التراجع');
//   });
// }

// /* ---- Add new lead ---- */
// function openAddLead(){
//   if (document.getElementById('addLeadDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="addLeadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeAddLead()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="plus" class="w-4 h-4"></i></div>
//             <div class="font-bold text-ink">إضافة طلب جديد</div>
//           </div>
//           <button onclick="closeAddLead()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-6 space-y-4">
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">المصدر</label>
//             <select id="newLeadType" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${Object.entries(leadSources).map(([k,v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الاسم الكامل *</label>
//             <input id="newLeadName" type="text" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الهاتف</label>
//             <input id="newLeadPhone" type="text" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
//             <input id="newLeadEmail" type="email" dir="ltr" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الموضوع / الخدمة</label>
//             <input id="newLeadSubject" type="text" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">التفاصيل</label>
//             <textarea id="newLeadMessage" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm"></textarea>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="newLeadStatus" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}">${escapeHtml(s.label)}</option>`).join('')}
//             </select>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <button onclick="closeAddLead()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إلغاء</button>
//           <button onclick="submitNewLead()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> إضافة الطلب</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeAddLead(){ const el = document.getElementById('addLeadDrawer'); if (el) el.remove(); }

// function submitNewLead(){
//   const name = document.getElementById('newLeadName').value.trim();
//   if (!name) { showToast('الاسم مطلوب'); return; }
//   const lead = {
//     id: 'lead-' + Date.now(),
//     type: document.getElementById('newLeadType').value,
//     fullName: name,
//     phone: document.getElementById('newLeadPhone').value.trim() || null,
//     email: document.getElementById('newLeadEmail').value.trim() || null,
//     subject: document.getElementById('newLeadSubject').value.trim() || null,
//     message: document.getElementById('newLeadMessage').value.trim() || '',
//     status: document.getElementById('newLeadStatus').value,
//     notes: '',
//     createdAt: new Date().toISOString(),
//   };
//   leads.unshift(lead);
//   saveAll();
//   closeAddLead();
//   showToast('تم إضافة الطلب');
//   rerenderLeads();
// }

// /* ---- Status Manager (CRUD) ---- */
// function openStatusManager(){
//   if (document.getElementById('statusDrawer')) return;
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-[70]" id="statusDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeStatusManager()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center"><i data-lucide="tags" class="w-4 h-4"></i></div>
//             <div><div class="font-bold text-ink">إدارة حالات الطلبات</div><div class="text-[11px] text-ink-quaternary">إضافة، تعديل، حذف الحالات</div></div>
//           </div>
//           <button onclick="closeStatusManager()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-6"><div id="statusesList"></div></div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <button onclick="closeStatusManager()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary">إغلاق</button>
//           <button onclick="saveStatusManager()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   renderStatusesList();
// }

// function renderStatusesList(){
//   const container = document.getElementById('statusesList');
//   if (!container) return;
//   container.innerHTML = leadStatuses.map((s, i) => `
//     <div class="rounded-lg border border-gray-200 p-4 mb-3 bg-white">
//       <div class="flex items-center gap-3">
//         <div class="w-8 h-8 rounded-lg bg-${s.color}-50 text-${s.color} flex items-center justify-center flex-shrink-0"><i data-lucide="tag" class="w-4 h-4"></i></div>
//         <div class="flex-1 space-y-2">
//           <input type="text" data-status-idx="${i}" data-status-field="label" value="${escapeAttr(s.label)}" class="w-full h-8 px-2.5 rounded-lg border border-gray-300 text-sm" placeholder="اسم الحالة">
//           <div class="flex items-center gap-2">
//             <label class="text-xs text-ink-tertiary">اللون:</label>
//             <select data-status-idx="${i}" data-status-field="color" class="h-8 px-2 rounded-lg border border-gray-300 text-xs">
//               ${['primary','success','warning','error'].map(c => `<option value="${c}" ${s.color===c?'selected':''}>${c}</option>`).join('')}
//             </select>
//             <span class="text-[10px] text-ink-quaternary font-mono ms-auto">id: ${escapeHtml(s.id)}</span>
//           </div>
//         </div>
//         <button onclick="deleteStatus(${i})" class="w-8 h-8 rounded-lg border border-gray-200 text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   `).join('') + `
//     <button onclick="addStatus()" class="w-full h-10 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center justify-center gap-2">
//       <i data-lucide="plus" class="w-4 h-4"></i> إضافة حالة جديدة
//     </button>`;
//   refreshIcons();
//   container.querySelectorAll('input,select').forEach(el => {
//     el.addEventListener('input', e => {
//       const idx = +e.target.dataset.statusIdx;
//       const field = e.target.dataset.statusField;
//       if (field && leadStatuses[idx]) {
//         leadStatuses[idx][field] = e.target.value;
//         scheduleSave();
//       }
//     });
//   });
// }

// function addStatus(){
//   leadStatuses.push({ id: 'status-' + Date.now(), label: 'حالة جديدة', color: 'primary' });
//   scheduleSave();
//   renderStatusesList();
// }

// async function deleteStatus(idx){
//   const status = leadStatuses[idx];
//   const inUse = leads.some(l => l.status === status.id);
//   if (inUse) { showToast('لا يمكن حذف حالة مستخدمة في طلبات موجودة'); return; }
//   const ok = await confirmDialog({ title: 'حذف الحالة', message: `حذف "${status.label}"؟`, confirmLabel: 'حذف' });
//   if (!ok) return;
//   leadStatuses.splice(idx, 1);
//   saveAll();
//   renderStatusesList();
// }

// function saveStatusManager(){
//   if (saveAll()) { showToast('تم حفظ الحالات'); closeStatusManager(); rerenderLeads(); }
// }

// function closeStatusManager(){
//   const el = document.getElementById('statusDrawer');
//   if (el) el.remove();
// }

// /* ---- CSV export (unchanged) ---- */
// function exportLeadsCsv(){
//   const rows = [['ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'], ...leads.map(l => [
//     l.id, (leadSources[l.type]||{}).label||l.type, l.fullName||'', l.phone||'', l.email||'', l.service||l.subject||'',
//     (leadStatuses.find(s=>s.id===l.status)||{}).label||'', l.createdAt
//   ])];
//   const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
//   const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = 'ranko-leads.csv'; a.click(); URL.revokeObjectURL(url);
//   showToast('تم تصدير الطلبات');
// }

// function renderLeadCard(l){
//   const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//   const st = leadStatuses.find(s => s.id === l.status) || { label:'—', color:'primary' };
//   return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-4">
//     <div class="flex items-start justify-between gap-3 mb-2">
//       <div class="min-w-0 flex-1">
//         <div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'—')}</div>
//         <div class="text-xs text-ink-tertiary mt-0.5 truncate">${escapeHtml(l.service||l.subject||'—')}</div>
//       </div>
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color} flex-shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span>
//     </div>
//     <div class="flex flex-wrap items-center gap-2 text-xs text-ink-tertiary mb-3">
//       <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 text-primary font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${escapeHtml(src.label)}</span>
//       ${l.phone ? `<span dir="ltr">${escapeHtml(l.phone)}</span>` : ''}
//     </div>
//     <div class="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
//       <span class="text-[11px] text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//       <div class="flex items-center gap-1.5">
//         <button onclick="openLeadDrawer('${l.id}')" class="touch-target min-w-[44px] h-11 px-3 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center gap-1.5 text-xs font-medium"><i data-lucide="eye" class="w-4 h-4"></i> عرض</button>
//         <button onclick="deleteLead('${l.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//       </div>
//     </div>
//   </div>`;
// }

// window.Pages.leads = function(){
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">الطلبات الواردة</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">جميع الطلبات من الفورمات الثلاثة.</p></div>
//       <div class="flex flex-wrap items-center gap-2">
//         <button onclick="openStatusManager()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="tags" class="w-4 h-4"></i> الحالات</button>
//         <button onclick="exportLeadsCsv()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> CSV</button>
//         <button onclick="openAddLead()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="plus" class="w-4 h-4"></i> طلب جديد</button>
//       </div>
//     </div>

//     <!-- Stat cards: 1 col mobile, 2 tablet, 4 desktop -->
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l=>l.status==='new').length, 'bell', 'warning')}
//       ${statCard('تم التواصل', leads.filter(l=>l.status==='contacted').length, 'phone', 'primary')}
//       ${statCard('مغلقة', leads.filter(l=>l.status==='closed').length, 'check-circle-2', 'success')}
//     </div>

//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث بالاسم، الهاتف، البريد..." class="w-full h-11 md:h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : (leadSources[src]?.label || src);
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source===src?'active':''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-1.5 md:gap-2 mt-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status==='all'?'active':''}">الكل</button>
//         ${leadStatuses.map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status===s.id?'active':''}">${escapeHtml(s.label)}</button>`).join('')}
//       </div>
//     </div>

//     <!-- Mobile: cards -->
//     <div class="md:hidden space-y-3">
//       ${filtered.length === 0
//         ? `<div class="text-center py-12 text-ink-quaternary text-sm bg-white rounded-xl border border-gray-200 shadow-card">لا توجد طلبات مطابقة</div>`
//         : filtered.map(renderLeadCard).join('')}
//     </div>

//     <!-- Tablet+: table (hidden columns on md, full on lg) -->
//     <div class="hidden md:block bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <div class="data-table-wrap">
//         <table class="data-table">
//           <thead><tr>
//             <th class="hidden lg:table-cell">المصدر</th>
//             <th>الاسم</th>
//             <th class="hidden lg:table-cell">الهاتف</th>
//             <th>الموضوع / الخدمة</th>
//             <th>الحالة</th>
//             <th class="hidden lg:table-cell">التاريخ</th>
//             <th></th>
//           </tr></thead>
//           <tbody>
//             ${filtered.length === 0 ? `<tr><td colspan="7" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//               : filtered.map(l => {
//                 const src = leadSources[l.type] || { label:l.type, color:'primary', icon:'help-circle' };
//                 const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0] || { label:'—', color:'primary' };
//                 return `<tr>
//                   <td class="hidden lg:table-cell"><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                   <td>
//                     <div class="font-medium text-ink">${escapeHtml(l.fullName||'—')}</div>
//                     <div class="lg:hidden text-[11px] text-ink-tertiary mt-0.5">
//                       <span>${escapeHtml(src.label)}</span> · <span>${formatDateTime(l.createdAt)}</span>
//                     </div>
//                   </td>
//                   <td class="hidden lg:table-cell" dir="ltr"><span class="text-ink-secondary text-xs">${escapeHtml(l.phone||'—')}</span></td>
//                   <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service||l.subject||'—')}</td>
//                   <td><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${escapeHtml(st.label)}</span></td>
//                   <td class="hidden lg:table-cell text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                   <td><div class="flex items-center gap-1.5">
//                     <button onclick="openLeadDrawer('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="عرض"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                     <button onclick="deleteLead('${l.id}')" class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                   </div></td>
//                 </tr>`;
//               }).join('')}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>`;
// };

/* ---- Keep the rest of leads.js exactly as you have it (setLeadsSource, setLeadsStatus,
   rerenderLeads, openLeadDrawer, closeLeadDrawer, saveLeadChanges, deleteLead,
   openAddLead, closeAddLead, submitNewLead, openStatusManager, renderStatusesList,
   addStatus, deleteStatus, saveStatusManager, closeStatusManager, exportLeadsCsv) ---- */

/* Small responsive tweaks inside the drawers (just edit the injected HTML): */

// in openLeadDrawer — change:
//   <div class="h-16 flex items-center justify-between px-6 ...">  →  px-4 md:px-6
//   <div class="flex-1 overflow-y-auto p-6 ...">                  →  p-4 md:p-6
//   <div class="h-16 flex items-center justify-between px-6 ...">  →  px-4 md:px-6
//
// in openAddLead / openStatusManager / media drawer — same three replacements














// /* =========================================================
//    PAGE — LEADS
// ========================================================= */

// let leadsFilter = { source:'all', status:'all', search:'' };

// window.Pages.leads = function(){
//   const filtered = leads.filter(l => {
//     if (leadsFilter.source !== 'all' && l.type !== leadsFilter.source) return false;
//     if (leadsFilter.status !== 'all' && l.status !== leadsFilter.status) return false;
//     if (leadsFilter.search) {
//       const q = leadsFilter.search.toLowerCase();
//       const hay = `${l.fullName||''} ${l.phone||''} ${l.email||''} ${l.subject||''} ${l.service||''}`.toLowerCase();
//       if (!hay.includes(q)) return false;
//     }
//     return true;
//   });
//   return `<div class="fade-in">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">الطلبات الواردة</h1><p class="text-sm text-ink-tertiary mt-1">جميع الطلبات من الفورمات الثلاثة.</p></div>
//       <button onclick="exportLeadsCsv()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> تصدير CSV</button>
//     </div>
//     <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       ${statCard('إجمالي الطلبات', leads.length, 'inbox', 'primary')}
//       ${statCard('جديدة', leads.filter(l=>l.status==='new').length, 'bell', 'warning')}
//       ${statCard('تم التواصل', leads.filter(l=>l.status==='contacted').length, 'phone', 'primary')}
//       ${statCard('مغلقة', leads.filter(l=>l.status==='closed').length, 'check-circle-2', 'success')}
//     </div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 mb-4">
//       <div class="relative mb-3">
//         <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="search" class="w-4 h-4"></i></span>
//         <input id="leadSearch" type="text" value="${escapeAttr(leadsFilter.search)}" oninput="leadsFilter.search=this.value; rerenderLeads()" placeholder="بحث بالاسم، الهاتف، البريد..." class="w-full h-9 pr-9 pl-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
//       </div>
//       <div class="flex flex-wrap items-center gap-2">
//         <span class="text-xs text-ink-tertiary">المصدر:</span>
//         ${['all','home-service','request-service','contact'].map(src => {
//           const label = src === 'all' ? 'الكل' : leadSources[src].label;
//           return `<button onclick="setLeadsSource('${src}')" class="pill ${leadsFilter.source===src?'active':''}">${label}</button>`;
//         }).join('')}
//       </div>
//       <div class="flex flex-wrap items-center gap-2 mt-2">
//         <span class="text-xs text-ink-tertiary">الحالة:</span>
//         <button onclick="setLeadsStatus('all')" class="pill ${leadsFilter.status==='all'?'active':''}">الكل</button>
//         ${leadStatuses.map(s => `<button onclick="setLeadsStatus('${s.id}')" class="pill ${leadsFilter.status===s.id?'active':''}">${s.label}</button>`).join('')}
//       </div>
//     </div>
//     <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
//       <table class="data-table">
//         <thead><tr><th>المصدر</th><th>الاسم</th><th>الهاتف</th><th>الموضوع / الخدمة</th><th>الحالة</th><th>التاريخ</th><th></th></tr></thead>
//         <tbody>
//           ${filtered.length === 0 ? `<tr><td colspan="7" class="text-center py-12 text-ink-quaternary">لا توجد طلبات مطابقة</td></tr>`
//             : filtered.map(l => {
//               const src = leadSources[l.type];
//               const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0];
//               return `<tr>
//                 <td><span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span></td>
//                 <td><div class="font-medium text-ink">${escapeHtml(l.fullName||'—')}</div>${l.city?`<div class="text-[11px] text-ink-quaternary">${escapeHtml(l.city)}</div>`:''}</td>
//                 <td dir="ltr" class="text-ink-secondary text-xs">${escapeHtml(l.phone||'—')}</td>
//                 <td class="text-ink-secondary max-w-xs truncate">${escapeHtml(l.service||l.subject||'—')}</td>
//                 <td><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}"><span class="w-1.5 h-1.5 rounded-full bg-${st.color}"></span> ${st.label}</span></td>
//                 <td class="text-xs text-ink-quaternary whitespace-nowrap">${formatDateTime(l.createdAt)}</td>
//                 <td><div class="flex items-center gap-1.5">
//                   <button onclick="openLeadDrawer('${l.id}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center"><i data-lucide="eye" class="w-4 h-4"></i></button>
//                   <button onclick="deleteLead('${l.id}')" class="w-8 h-8 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
//                 </div></td>
//               </tr>`;
//             }).join('')}
//         </tbody>
//       </table>
//     </div>
//   </div>`;
// };

// function setLeadsSource(src){ leadsFilter.source = src; rerenderLeads(); }
// function setLeadsStatus(st){ leadsFilter.status = st; rerenderLeads(); }
// function rerenderLeads(){ if (window.state && window.state.route === '/leads') { document.getElementById('page').innerHTML = Pages.leads(); refreshIcons(); } }

// function openLeadDrawer(id){
//   const l = leads.find(x => x.id === id);
//   if (!l) return;
//   const src = leadSources[l.type];
//   const st = leadStatuses.find(s => s.id === l.status) || leadStatuses[0];
//   document.body.insertAdjacentHTML('beforeend', `
//     <div class="fixed inset-0 z-50" id="leadDrawer">
//       <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onclick="closeLeadDrawer()"></div>
//       <div class="absolute inset-y-0 left-0 w-full max-w-lg bg-white shadow-2xl flex flex-col fade-in">
//         <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200 flex-shrink-0">
//           <div class="flex items-center gap-3 min-w-0">
//             <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="${src.icon}" class="w-4 h-4"></i></div>
//             <div class="min-w-0"><div class="font-bold text-ink truncate">${escapeHtml(l.fullName||'طلب')}</div><div class="text-[11px] text-ink-quaternary font-mono">${l.id}</div></div>
//           </div>
//           <button onclick="closeLeadDrawer()" class="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary"><i data-lucide="x" class="w-5 h-5"></i></button>
//         </div>
//         <div class="flex-1 overflow-y-auto p-6 space-y-5">
//           <div class="flex items-center gap-2 flex-wrap">
//             <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-50 text-primary text-xs font-medium"><i data-lucide="${src.icon}" class="w-3.5 h-3.5"></i> ${src.label}</span>
//             <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-${st.color}-50 text-${st.color}">${st.label}</span>
//             <span class="text-xs text-ink-quaternary">${formatDateTime(l.createdAt)}</span>
//           </div>
//           <div class="grid grid-cols-2 gap-4 text-sm">
//             ${l.phone?`<div><div class="text-xs text-ink-quaternary mb-1">الهاتف</div><div dir="ltr" class="font-medium text-ink">${escapeHtml(l.phone)}</div></div>`:''}
//             ${l.email?`<div><div class="text-xs text-ink-quaternary mb-1">البريد</div><div dir="ltr" class="font-medium text-ink text-xs break-all">${escapeHtml(l.email)}</div></div>`:''}
//             ${l.city?`<div><div class="text-xs text-ink-quaternary mb-1">المدينة</div><div class="font-medium text-ink">${escapeHtml(l.city)}</div></div>`:''}
//             ${l.service?`<div><div class="text-xs text-ink-quaternary mb-1">الخدمة</div><div class="font-medium text-ink">${escapeHtml(l.service)}</div></div>`:''}
//             ${l.projectType?`<div><div class="text-xs text-ink-quaternary mb-1">نوع المشروع</div><div class="font-medium text-ink">${escapeHtml(l.projectType)}</div></div>`:''}
//             ${l.subject?`<div class="col-span-2"><div class="text-xs text-ink-quaternary mb-1">الموضوع</div><div class="font-medium text-ink">${escapeHtml(l.subject)}</div></div>`:''}
//           </div>
//           <div>
//             <div class="text-xs text-ink-quaternary mb-1.5">تفاصيل الطلب</div>
//             <div class="p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-ink-secondary leading-relaxed whitespace-pre-line">${escapeHtml(l.message||'—')}</div>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحالة</label>
//             <select id="leadStatusSel" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
//               ${leadStatuses.map(s => `<option value="${s.id}" ${l.status===s.id?'selected':''}>${s.label}</option>`).join('')}
//             </select>
//           </div>
//           <div>
//             <label class="text-xs font-medium text-ink-secondary mb-1.5 block">ملاحظات داخلية</label>
//             <textarea id="leadNotes" rows="3" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(l.notes||'')}</textarea>
//           </div>
//         </div>
//         <div class="h-16 flex items-center justify-between px-6 border-t border-gray-200 bg-white flex-shrink-0">
//           <div class="flex items-center gap-2">
//             ${l.phone?`<a href="https://wa.me/${l.phone.replace(/\D/g,'')}" target="_blank" class="h-9 px-3 rounded-lg bg-success text-white text-xs font-medium flex items-center gap-1.5"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب</a>`:''}
//             ${l.email?`<a href="mailto:${escapeAttr(l.email)}" class="h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary flex items-center gap-1.5"><i data-lucide="mail" class="w-3.5 h-3.5"></i> بريد</a>`:''}
//           </div>
//           <button onclick="saveLeadChanges('${l.id}')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ</button>
//         </div>
//       </div>
//     </div>`);
//   refreshIcons();
// }

// function closeLeadDrawer(){ const el = document.getElementById('leadDrawer'); if (el) el.remove(); }

// function saveLeadChanges(id){
//   const l = leads.find(x => x.id === id); if (!l) return;
//   l.status = document.getElementById('leadStatusSel').value;
//   l.notes = document.getElementById('leadNotes').value;
//   closeLeadDrawer(); showToast('تم حفظ الطلب'); rerenderLeads();
// }

// function deleteLead(id){
//   const idx = leads.findIndex(x => x.id === id);
//   if (idx >= 0) { leads.splice(idx, 1); showToast('تم حذف الطلب'); rerenderLeads(); }
// }

// function exportLeadsCsv(){
//   const rows = [['ID','المصدر','الاسم','الهاتف','البريد','الخدمة/الموضوع','الحالة','التاريخ'], ...leads.map(l => [l.id, leadSources[l.type].label, l.fullName||'', l.phone||'', l.email||'', l.service||l.subject||'', (leadStatuses.find(s=>s.id===l.status)||{}).label||'', l.createdAt])];
//   const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
//   const blob = new Blob(['\ufeff' + csv], { type:'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'ranko-leads.csv'; a.click(); URL.revokeObjectURL(url);
//   showToast('تم تصدير الطلبات');
// }