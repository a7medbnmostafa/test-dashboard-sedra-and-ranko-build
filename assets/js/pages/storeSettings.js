/* =========================================================
   PAGE — STORE SETTINGS (form)
========================================================= */

Pages.storeSettings = function() {
  const s = storeSettings;
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">إعدادات المتجر</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">تفعيل المتجر، العملة، الضريبة، الشحن، طرق الدفع، والرسالة النهائية.</p>
      </div>
      <button onclick="saveStoreSettings()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium flex items-center gap-2 flex-shrink-0">
        <i data-lucide="save" class="w-4 h-4"></i> حفظ الإعدادات
      </button>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
        <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="shopping-bag" class="w-4 h-4 text-primary"></i> عام</h3>
        <div class="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-gray-50">
          <div>
            <div class="text-sm font-medium text-ink">تفعيل المتجر</div>
            <div class="text-[11px] text-ink-tertiary">إظهار/إخفاء المتجر في الموقع</div>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" class="sr-only peer" ${s.enabled ? 'checked' : ''} onchange="updateStoreSetting('enabled', this.checked)">
            <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
            <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
          </label>
        </div>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العملة</label>
          <select onchange="updateStoreSetting('currency', this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
            ${['SAR','AED','KWD','QAR','USD'].map(c => `<option value="${c}" ${s.currency === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">مدة الاحتفاظ بالسلة (أيام)</label>
          <input type="number" min="1" value="${s.cartRetentionDays}" oninput="updateStoreSetting('cartRetentionDays', +this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
        <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="percent" class="w-4 h-4 text-primary"></i> المالية</h3>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">نسبة الضريبة %</label>
          <input type="number" min="0" max="100" value="${s.taxRate}" oninput="updateStoreSetting('taxRate', +this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
        </div>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رسوم الشحن</label>
          <input type="number" min="0" value="${s.shippingFee}" oninput="updateStoreSetting('shippingFee', +this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
        </div>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الحد الأدنى للطلب</label>
          <input type="number" min="0" value="${s.minOrderAmount}" oninput="updateStoreSetting('minOrderAmount', +this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm">
        </div>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
        <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="map-pin" class="w-4 h-4 text-primary"></i> مناطق التوصيل</h3>
        <textarea id="deliveryZonesInput" rows="5" oninput="updateDeliveryZones(this.value)" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${s.deliveryZones.join('\n')}</textarea>
        <p class="text-[11px] text-ink-quaternary">مدينة في كل سطر</p>
      </div>

      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
        <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="credit-card" class="w-4 h-4 text-primary"></i> طرق الدفع المتاحة</h3>
        ${[
          { key:'cod', label:'الدفع عند الاستلام' },
          { key:'mada', label:'مدى' },
          { key:'applePay', label:'Apple Pay' },
          { key:'bankTransfer', label:'تحويل بنكي' },
        ].map(m => `
          <label class="flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 cursor-pointer hover:border-primary">
            <input type="checkbox" ${s.paymentMethods[m.key] ? 'checked' : ''} onchange="updateStorePaymentMethod('${m.key}', this.checked)" class="w-4 h-4 accent-primary">
            <span class="text-sm text-ink">${m.label}</span>
          </label>`).join('')}
      </div>

      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4 lg:col-span-2">
        <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="message-square" class="w-4 h-4 text-primary"></i> نص رسالة تأكيد الطلب</h3>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">عربي</label>
          <textarea rows="2" oninput="updateConfirmationMessage('ar', this.value)" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm">${escapeHtml(s.confirmationMessage?.ar || '')}</textarea>
        </div>
        <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">English</label>
          <textarea rows="2" dir="ltr" oninput="updateConfirmationMessage('en', this.value)" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm text-left">${escapeHtml(s.confirmationMessage?.en || '')}</textarea>
        </div>
      </div>

    </div>
  </div>`;
};

function updateStoreSetting(key, val) {
  storeSettings[key] = val;
  scheduleSave();
}
function updateDeliveryZones(val) {
  storeSettings.deliveryZones = val.split('\n').map(s => s.trim()).filter(Boolean);
  scheduleSave();
}
function updateStorePaymentMethod(method, enabled) {
  if (!storeSettings.paymentMethods) storeSettings.paymentMethods = {};
  storeSettings.paymentMethods[method] = enabled;
  scheduleSave();
}
function updateConfirmationMessage(lang, val) {
  if (!storeSettings.confirmationMessage) storeSettings.confirmationMessage = { ar:'', en:'' };
  storeSettings.confirmationMessage[lang] = val;
  scheduleSave();
}
function saveStoreSettings() {
  if (saveAll()) {
    logChange('إعدادات المتجر', 'إعدادات المتجر', 'حفظ', '', '');
    showToast('تم حفظ إعدادات المتجر');
  }
}