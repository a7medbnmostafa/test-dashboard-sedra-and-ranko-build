/* =========================================================
   PAGE — STORE SETTINGS
   نموذج بمسودة عمل: تعديلات محلية + تحقق + حفظ صريح + حماية من فقدان التعديلات
========================================================= */

window.__storeSettingsDraft = null;

function storeSettingsClone(v) { return JSON.parse(JSON.stringify(v)); }

function storeSettingsEnsureShape(d) {
  if (!d.paymentMethods) d.paymentMethods = {};
  if (!Array.isArray(d.deliveryZones)) d.deliveryZones = [];
  if (!d.confirmationMessage) d.confirmationMessage = { ar: '', en: '' };
  return d;
}

function storeSettingsSection(icon, title, desc, body, wrapClass) {
  return `<section class="ui-card p-4 md:p-5 ${wrapClass || ''}">
    <div class="flex items-start gap-3 mb-4">
      <span class="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0" aria-hidden="true"><i data-lucide="${icon}" class="w-4 h-4"></i></span>
      <div class="min-w-0">
        <h2 class="font-bold text-ink text-sm md:text-base">${escapeHtml(title)}</h2>
        ${desc ? `<p class="text-xs text-ink-tertiary mt-0.5 leading-relaxed">${escapeHtml(desc)}</p>` : ''}
      </div>
    </div>
    ${body}
  </section>`;
}

function storeSettingsSwitchRow(id, path, checked, label, help) {
  return `<div class="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 mb-4">
    <div class="min-w-0">
      <label for="${id}" class="text-sm font-medium text-ink cursor-pointer">${escapeHtml(label)}</label>
      <p class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(help)}</p>
    </div>
    <label class="ui-switch" for="${id}">
      <input type="checkbox" id="${id}" data-ff-path="${escapeAttr(path)}" ${checked ? 'checked' : ''}>
      <span class="ui-switch-track" aria-hidden="true"></span>
    </label>
  </div>`;
}

function renderStoreSettingsPage(data, errors, opts) {
  const s = storeSettingsEnsureShape(storeSettingsClone(data || storeSettings));
  const e = errors || {};
  const o = opts || {};
  const dirty = !!o.dirty;
  const saving = !!o.saving;

  const general = `${storeSettingsSwitchRow('ss-enabled', 'enabled', !!s.enabled, 'تفعيل المتجر', 'عند الإيقاف يختفي المتجر من الموقع ويبقى المحتوى محفوظاً.')}
  <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix:'ss', path:'currency', label:'العملة', type:'select', value:s.currency, options:[
      { value:'SAR', label:'ريال سعودي (SAR)' },
      { value:'AED', label:'درهم إماراتي (AED)' },
      { value:'KWD', label:'دينار كويتي (KWD)' },
      { value:'QAR', label:'ريال قطري (QAR)' },
      { value:'USD', label:'دولار أمريكي (USD)' },
    ], error:e.currency, help:'العملة المستخدمة في عرض الأسعار وحساب الطلبات.' })}
    ${ffInput({ prefix:'ss', path:'cartRetentionDays', label:'مدة الاحتفاظ بالسلة (أيام)', type:'number', min:1, max:365, step:1, value:s.cartRetentionDays, required:true, error:e.cartRetentionDays, help:'عدد الأيام التي تبقى فيها عناصر السلة محفوظة لدى العميل (1 – 365).' })}
  </div>`;

  const finance = `<div class="grid grid-cols-1 gap-x-4">
    ${ffInput({ prefix:'ss', path:'taxRate', label:'نسبة الضريبة %', type:'number', min:0, max:100, step:0.5, value:s.taxRate, required:true, error:e.taxRate, help:'تُضاف على قيمة المنتجات في ملخص الطلب (0 – 100).' })}
    ${ffInput({ prefix:'ss', path:'shippingFee', label:'رسوم الشحن', type:'number', min:0, step:0.5, value:s.shippingFee, required:true, error:e.shippingFee, help:'رسوم شحن ثابتة لكل طلب. اكتب 0 للشحن المجاني.' })}
    ${ffInput({ prefix:'ss', path:'minOrderAmount', label:'الحد الأدنى للطلب', type:'number', min:0, step:0.5, value:s.minOrderAmount, required:true, error:e.minOrderAmount, help:'أقل قيمة مسموح بها لإتمام الطلب. اكتب 0 لعدم وجود حد أدنى.' })}
  </div>`;

  const zonesText = Array.isArray(s.deliveryZones) ? s.deliveryZones.join('\n') : String(s.deliveryZones || '');
  const zones = `${ffInput({ prefix:'ss', path:'deliveryZones', label:'مناطق التوصيل', type:'textarea', rows:5, value:zonesText, error:e.deliveryZones, help:'اكتب اسم مدينة في كل سطر (مثال: الرياض). تظهر هذه المدن للعميل عند إتمام الطلب.' })}`;

  const methods = [
    { key: 'cod', label: 'الدفع عند الاستلام', desc: 'يدفع العميل نقداً عند استلام الطلب.' },
    { key: 'mada', label: 'مدى', desc: 'بطاقات مدى البنكية المحلية.' },
    { key: 'applePay', label: 'Apple Pay', desc: 'الدفع عبر Apple Pay.' },
    { key: 'bankTransfer', label: 'تحويل بنكي', desc: 'تحويل المبلغ إلى حساب الشركة.' },
  ];
  const payments = `<div id="storePaymentError" class="${e.paymentMethods ? '' : 'hidden'} field-error mb-3" role="alert"><i data-lucide="alert-circle" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(e.paymentMethods || '')}</span></div>
  <div class="space-y-2">
    ${methods.map(m => `<label for="ss-pay-${m.key}" class="flex items-start gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 cursor-pointer hover:border-primary transition-colors touch-target">
      <input type="checkbox" id="ss-pay-${m.key}" data-ff-path="paymentMethods.${m.key}" ${s.paymentMethods[m.key] ? 'checked' : ''} class="w-4 h-4 mt-0.5 accent-primary flex-shrink-0">
      <span class="min-w-0">
        <span class="block text-sm font-medium text-ink">${escapeHtml(m.label)}</span>
        <span class="block text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(m.desc)}</span>
      </span>
    </label>`).join('')}
  </div>`;

  const confirmation = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix:'ss', path:'confirmationMessage.ar', label:'نص رسالة تأكيد الطلب (عربي)', lang:'ar', type:'textarea', rows:3, maxLength:300, value:s.confirmationMessage.ar || '', optional:true, error:e['confirmationMessage.ar'], help:'تظهر للعميل بعد إرسال الطلب.' })}
    ${ffInput({ prefix:'ss', path:'confirmationMessage.en', label:'Order confirmation message (English)', lang:'en', type:'textarea', rows:3, maxLength:300, value:s.confirmationMessage.en || '', optional:true, error:e['confirmationMessage.en'] })}
  </div>`;

  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-5">
      <h1 class="text-xl md:text-2xl font-bold text-ink">إعدادات المتجر</h1>
      <p class="text-xs md:text-sm text-ink-tertiary mt-1">تفعيل المتجر، العملة، الضريبة، الشحن، طرق الدفع، والرسالة النهائية.</p>
    </div>

    <form id="storeSettingsForm" novalidate>
      <div class="article-action-bar ui-card px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0" aria-live="polite">
          <span id="storeSettingsDirtyNote" class="${dirty ? 'inline-flex' : 'hidden'} items-center gap-1.5 text-xs font-medium text-warning whitespace-nowrap"><span class="w-2 h-2 rounded-full bg-warning inline-block"></span> تغييرات غير محفوظة</span>
          <span id="storeSettingsCleanNote" class="${dirty ? 'hidden' : 'inline-flex'} items-center gap-1.5 text-xs font-medium text-success"><i data-lucide="check-circle-2" class="w-4 h-4"></i> جميع التعديلات محفوظة</span>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" onclick="discardStoreSettingsChanges()" id="storeSettingsDiscardBtn" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed" ${(!dirty || saving) ? 'disabled' : ''}>إلغاء التعديلات</button>
          <button type="submit" id="storeSettingsSaveBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-wait" ${saving ? 'disabled' : ''}>
            <span class="btn-spinner hidden" aria-hidden="true"></span>
            <i data-lucide="save" class="w-4 h-4"></i>
            <span id="storeSettingsSaveLabel">${saving ? 'جارٍ حفظ الإعدادات...' : 'حفظ الإعدادات'}</span>
          </button>
        </div>
      </div>

      <div id="storeSettingsErrorSummary">${ffErrorSummary(e)}</div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${storeSettingsSection('shopping-bag', 'عام', 'تفعيل المتجر والعملة ومدة حفظ السلة.', general)}
        ${storeSettingsSection('percent', 'المالية', 'الضريبة ورسوم الشحن والحد الأدنى للطلب.', finance)}
        ${storeSettingsSection('map-pin', 'مناطق التوصيل', 'المدن التي تصل إليها طلبات المتجر.', zones)}
        ${storeSettingsSection('credit-card', 'طرق الدفع المتاحة', 'فعّل طرق الدفع التي تقبلها في المتجر.', payments)}
        ${storeSettingsSection('message-square', 'نص رسالة تأكيد الطلب', 'الرسالة التي تظهر للعميل بعد إتمام الطلب.', confirmation, 'lg:col-span-2')}
      </div>
    </form>
  </div>`;
}

Pages.storeSettings = function() {
  return renderStoreSettingsPage(storeSettings, {}, { dirty: false, saving: false });
};

Pages.storeSettingsAfterMount = function() {
  const base = storeSettingsEnsureShape(storeSettingsClone(storeSettings));
  window.__storeSettingsDraft = {
    data: base,
    initial: storeSettingsClone(base),
    errors: {},
    saving: false,
  };
  bindStoreSettingsPage();
};

function storeSettingsIsDirty() {
  const st = window.__storeSettingsDraft;
  if (!st || !st.initial) return false;
  return JSON.stringify(st.data) !== JSON.stringify(st.initial);
}

function updateStoreSettingsLiveState() {
  const st = window.__storeSettingsDraft;
  if (!st) return;
  const dirty = storeSettingsIsDirty();
  const dn = document.getElementById('storeSettingsDirtyNote');
  const cn = document.getElementById('storeSettingsCleanNote');
  if (dn) { dn.classList.toggle('hidden', !dirty); dn.classList.toggle('inline-flex', dirty); }
  if (cn) { cn.classList.toggle('hidden', dirty); cn.classList.toggle('inline-flex', !dirty); }
  const discard = document.getElementById('storeSettingsDiscardBtn');
  if (discard) discard.disabled = !dirty || !!st.saving;
  const summary = document.getElementById('storeSettingsErrorSummary');
  if (summary) summary.innerHTML = ffErrorSummary(st.errors || {});
  const payErr = document.getElementById('storePaymentError');
  if (payErr) {
    const has = !!(st.errors && st.errors.paymentMethods);
    payErr.classList.toggle('hidden', !has);
    const span = payErr.querySelector('span');
    if (span && has) span.textContent = st.errors.paymentMethods;
  }
  const saveBtn = document.getElementById('storeSettingsSaveBtn');
  const label = document.getElementById('storeSettingsSaveLabel');
  if (saveBtn) {
    saveBtn.disabled = !!st.saving;
    const sp = saveBtn.querySelector('.btn-spinner');
    if (sp) sp.classList.toggle('hidden', !st.saving);
  }
  if (label) label.textContent = st.saving ? 'جارٍ حفظ الإعدادات...' : 'حفظ الإعدادات';
  refreshIcons();
}

function storeSettingsArmGuard() {
  if (window.__routeGuard && window.__routeGuard.__owner === 'storeSettings') return;
  window.__routeGuard = {
    active: true,
    __owner: 'storeSettings',
    fromHash: location.hash.slice(1),
    isDirty: () => storeSettingsIsDirty(),
    confirm: () => confirmDialog({
      title: 'توجد تغييرات غير محفوظة',
      message: 'هل تريد مغادرة صفحة إعدادات المتجر وفقدان التعديلات غير المحفوظة؟',
      confirmLabel: 'مغادرة بدون حفظ',
      cancelLabel: 'متابعة التعديل',
      danger: true,
    }),
  };
}

function bindStoreSettingsPage() {
  const form = document.getElementById('storeSettingsForm');
  if (!form) return;
  ffBind(form, () => (window.__storeSettingsDraft || {}).data || {}, (path, val) => {
    const st = window.__storeSettingsDraft;
    if (!st) return;
    if (path === 'deliveryZones') {
      st.data.deliveryZones = String(val || '').split('\n').map(x => x.trim()).filter(Boolean);
    }
    if (st.errors) {
      delete st.errors[path];
      if (path.startsWith('paymentMethods.')) delete st.errors.paymentMethods;
    }
    updateStoreSettingsLiveState();
  });
  form.addEventListener('submit', evt => { evt.preventDefault(); saveStoreSettings(); });
  updateStoreSettingsLiveState();
  storeSettingsArmGuard();
}

function rerenderStoreSettingsForm() {
  const st = window.__storeSettingsDraft;
  if (!st) return;
  const page = document.getElementById('page');
  if (!page) return;
  page.innerHTML = renderStoreSettingsPage(st.data, st.errors || {}, { dirty: storeSettingsIsDirty(), saving: !!st.saving });
  bindStoreSettingsPage();
}

function validateStoreSettingsDraft() {
  const st = window.__storeSettingsDraft;
  const d = st.data;
  const e = {};
  if (!['SAR', 'AED', 'KWD', 'QAR', 'USD'].includes(d.currency)) e.currency = 'اختر عملة صحيحة';
  const retention = Number(d.cartRetentionDays);
  if (d.cartRetentionDays === '' || !Number.isFinite(retention) || !Number.isInteger(retention) || retention < 1 || retention > 365) {
    e.cartRetentionDays = 'أدخل عدد أيام صحيحاً بين 1 و365';
  }
  const tax = Number(d.taxRate);
  if (d.taxRate === '' || !Number.isFinite(tax) || tax < 0 || tax > 100) e.taxRate = 'أدخل نسبة ضريبة بين 0 و100';
  const ship = Number(d.shippingFee);
  if (d.shippingFee === '' || !Number.isFinite(ship) || ship < 0) e.shippingFee = 'أدخل رسوم شحن صحيحة (0 أو أكثر)';
  const min = Number(d.minOrderAmount);
  if (d.minOrderAmount === '' || !Number.isFinite(min) || min < 0) e.minOrderAmount = 'أدخل مبلغاً صحيحاً (0 أو أكثر)';
  const zoneList = Array.isArray(d.deliveryZones) ? d.deliveryZones.filter(Boolean) : [];
  if (zoneList.length === 0) e.deliveryZones = 'أضف مدينة واحدة على الأقل — اكتب مدينة في كل سطر';
  if (!Object.values(d.paymentMethods || {}).some(Boolean)) e.paymentMethods = 'فعّل طريقة دفع واحدة على الأقل';
  return e;
}

function storeSettingsTrimDeep(v) {
  if (typeof v === 'string') return v.trim();
  if (Array.isArray(v)) return v.map(storeSettingsTrimDeep);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k in v) o[k] = storeSettingsTrimDeep(v[k]);
    return o;
  }
  return v;
}

function discardStoreSettingsChanges() {
  const st = window.__storeSettingsDraft;
  if (!st || st.saving) return;
  if (!storeSettingsIsDirty()) return;
  st.data = storeSettingsClone(st.initial);
  st.errors = {};
  rerenderStoreSettingsForm();
  showToast('تم التراجع عن التعديلات غير المحفوظة');
}

async function saveStoreSettings() {
  const st = window.__storeSettingsDraft;
  if (!st || st.saving) return;
  const errors = validateStoreSettingsDraft();
  st.errors = errors;
  if (Object.keys(errors).length) {
    rerenderStoreSettingsForm();
    setTimeout(() => ffScrollToFirstError(document.getElementById('storeSettingsForm'), errors), 30);
    showToast('تعذّر الحفظ — راجع الحقول المطلوبة');
    return;
  }
  st.saving = true;
  updateStoreSettingsLiveState();
  await new Promise(resolve => setTimeout(resolve, 320));
  if (!window.__storeSettingsDraft || window.__storeSettingsDraft !== st) return;
  const clean = storeSettingsEnsureShape(storeSettingsTrimDeep(storeSettingsClone(st.data)));
  clean.cartRetentionDays = Number(clean.cartRetentionDays);
  clean.taxRate = Number(clean.taxRate);
  clean.shippingFee = Number(clean.shippingFee);
  clean.minOrderAmount = Number(clean.minOrderAmount);
  clean.deliveryZones = clean.deliveryZones.map(z => String(z).trim()).filter(Boolean);
  clean.paymentMethods = {
    cod: !!clean.paymentMethods.cod,
    mada: !!clean.paymentMethods.mada,
    applePay: !!clean.paymentMethods.applePay,
    bankTransfer: !!clean.paymentMethods.bankTransfer,
  };
  const backup = storeSettingsClone(storeSettings);
  Object.keys(storeSettings).forEach(k => { delete storeSettings[k]; });
  Object.assign(storeSettings, clean);
  if (!saveAll()) {
    Object.keys(storeSettings).forEach(k => { delete storeSettings[k]; });
    Object.assign(storeSettings, backup);
    st.saving = false;
    updateStoreSettingsLiveState();
    showToast('تعذّر الحفظ — تحقق من مساحة التخزين في المتصفح');
    return;
  }
  st.saving = false;
  st.data = storeSettingsClone(storeSettings);
  st.initial = storeSettingsClone(storeSettings);
  st.errors = {};
  logChange('إعدادات المتجر', 'إعدادات المتجر', 'حفظ', '', '');
  storeSettingsArmGuard();
  updateStoreSettingsLiveState();
  showToast('تم حفظ إعدادات المتجر بنجاح');
}
