/* =========================================================
   PAGE — SETTINGS (العنوان، الخريطة، الساعات، السوشيال، اللوجو، الفافيكون، واتساب العائم)
   + سجل التغييرات الكامل
========================================================= */

Pages.settings = function() {
  const s = siteSettings;
  const logs = window.changeLog || [];
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">إعدادات الموقع</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">بيانات التواصل والهوية والخريطة والسوشيال وواتساب العائم.</p>
      </div>
      <button onclick="saveSettings()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ الإعدادات</button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-8 space-y-4">

        <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
          <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="building-2" class="w-4 h-4 text-primary"></i> الهوية والشعار</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (عربي)</label><input type="text" data-settings-field="brand.name.ar" value="${escapeAttr(s.brand.name.ar)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (English)</label><input type="text" data-settings-field="brand.name.en" dir="ltr" value="${escapeAttr(s.brand.name.en)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الشعار (عربي)</label><input type="text" data-settings-field="brand.tagline.ar" value="${escapeAttr(s.brand.tagline?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الشعار (English)</label><input type="text" data-settings-field="brand.tagline.en" dir="ltr" value="${escapeAttr(s.brand.tagline?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div>
              <label class="text-xs font-medium text-ink-secondary mb-1.5 block">اللوجو</label>
              <div class="flex items-center gap-2">
                <input type="text" data-settings-field="brand.logo" dir="ltr" value="${escapeAttr(s.brand.logo || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs text-left">
                <button type="button" onclick="pickSettingImage('brand.logo')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium flex-shrink-0">اختيار</button>
              </div>
            </div>
            <div>
              <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الفافيكون (Favicon)</label>
              <div class="flex items-center gap-2">
                <input type="text" data-settings-field="brand.favicon" dir="ltr" value="${escapeAttr(s.brand.favicon || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs text-left">
                <button type="button" onclick="pickSettingImage('brand.favicon')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium flex-shrink-0">اختيار</button>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
          <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-primary"></i> بيانات التواصل والخريطة</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الهاتف</label><input type="text" data-settings-field="contact.phone" dir="ltr" value="${escapeAttr(s.contact.phone)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الواتساب</label><input type="text" data-settings-field="contact.whatsapp" dir="ltr" value="${escapeAttr(s.contact.whatsapp)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label><input type="text" data-settings-field="contact.email" dir="ltr" value="${escapeAttr(s.contact.email)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العنوان (عربي)</label><input type="text" data-settings-field="contact.address.ar" value="${escapeAttr(s.contact.address?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العنوان (English)</label><input type="text" data-settings-field="contact.address.en" dir="ltr" value="${escapeAttr(s.contact.address?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">ساعات العمل (عربي)</label><input type="text" data-settings-field="contact.workingHours.ar" value="${escapeAttr(s.contact.workingHours?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">ساعات العمل (English)</label><input type="text" data-settings-field="contact.workingHours.en" dir="ltr" value="${escapeAttr(s.contact.workingHours?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رابط الخريطة (Google Maps)</label><input type="url" data-settings-field="contact.mapUrl" dir="ltr" value="${escapeAttr(s.contact.mapUrl || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
          <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="share-2" class="w-4 h-4 text-primary"></i> روابط التواصل الاجتماعي</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">X / Twitter</label><input type="text" data-settings-field="social.twitter" dir="ltr" value="${escapeAttr(s.social?.twitter || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">LinkedIn</label><input type="text" data-settings-field="social.linkedin" dir="ltr" value="${escapeAttr(s.social?.linkedin || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">Instagram</label><input type="text" data-settings-field="social.instagram" dir="ltr" value="${escapeAttr(s.social?.instagram || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">Facebook</label><input type="text" data-settings-field="social.facebook" dir="ltr" value="${escapeAttr(s.social?.facebook || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">TikTok</label><input type="text" data-settings-field="social.tiktok" dir="ltr" value="${escapeAttr(s.social?.tiktok || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">Snapchat</label><input type="text" data-settings-field="social.snapchat" dir="ltr" value="${escapeAttr(s.social?.snapchat || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
          <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="message-circle" class="w-4 h-4 text-success"></i> واتساب العائم</h3>
          <div class="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-gray-50">
            <div>
              <div class="text-sm font-medium text-ink">تفعيل زر الواتساب العائم</div>
              <div class="text-[11px] text-ink-tertiary">يظهر في أسفل زاوية الموقع للزوار</div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="sr-only peer" ${s.floatingWhatsApp?.enabled ? 'checked' : ''} onchange="updateFloatingWhatsapp('enabled', this.checked)">
              <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
              <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
            </label>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم واتساب العائم</label><input type="text" data-settings-field="floatingWhatsApp.number" dir="ltr" value="${escapeAttr(s.floatingWhatsApp?.number || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
            <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رسالة الواتساب (عربي)</label><input type="text" data-settings-field="floatingWhatsApp.message.ar" value="${escapeAttr(s.floatingWhatsApp?.message?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
            <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رسالة الواتساب (English)</label><input type="text" data-settings-field="floatingWhatsApp.message.en" dir="ltr" value="${escapeAttr(s.floatingWhatsApp?.message?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
          <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="database" class="w-4 h-4 text-primary"></i> إدارة البيانات</h3>
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="exportDataJson()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2">
              <i data-lucide="download" class="w-4 h-4"></i> تصدير كل البيانات (JSON)
            </button>
            <label class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 cursor-pointer">
              <i data-lucide="upload" class="w-4 h-4"></i> استيراد (JSON)
              <input type="file" accept=".json" class="hidden" onchange="if(this.files[0]) importDataJson(this.files[0])">
            </label>
            <button onclick="resetAll()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-error bg-white text-xs md:text-sm font-medium text-error hover:bg-error-50 flex items-center gap-2">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i> استعادة البيانات الأصلية
            </button>
          </div>
          <p class="text-xs text-ink-quaternary">كل التعديلات تُحفظ تلقائيًا في هذا المتصفح (localStorage).</p>
        </div>
      </div>

      <div class="lg:col-span-4">
        <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 h-full flex flex-col">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="history" class="w-4 h-4 text-primary"></i> سجل التغييرات</h3>
            <span class="text-[11px] text-ink-quaternary">${formatNumber(logs.length)} سجل</span>
          </div>
          ${logs.length === 0 ? `<div class="text-xs text-ink-quaternary text-center py-8">لا توجد تغييرات مسجلة بعد</div>` :
            `<div class="flex-1 overflow-y-auto max-h-[600px] divide-y divide-gray-100">
              ${logs.map(l => `<div class="py-3 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-medium text-ink truncate">${escapeHtml(l.action)} — ${escapeHtml(l.itemName)}</span>
                  <span class="text-[10px] text-ink-quaternary whitespace-nowrap">${formatDateTime(l.timestamp)}</span>
                </div>
                <div class="text-[11px] text-ink-tertiary mt-0.5">${escapeHtml(l.entity)}</div>
              </div>`).join('')}
            </div>`}
        </div>
      </div>
    </div>
  </div>`;
};

Pages.settingsAfterMount = function() {
  document.querySelectorAll('[data-settings-field]').forEach(el => {
    el.addEventListener('input', e => {
      setByPath(siteSettings, e.target.dataset.settingsField, e.target.value);
      scheduleSave();
    });
  });
};

function updateFloatingWhatsapp(key, val) {
  if (!siteSettings.floatingWhatsApp) siteSettings.floatingWhatsApp = { enabled:false, number:'', message:{ar:'',en:''} };
  siteSettings.floatingWhatsApp[key] = val;
  scheduleSave();
}

function pickSettingImage(fieldPath) {
  const current = getByPath(siteSettings, fieldPath) || '';
  openImagePicker(null, current, (url) => {
    setByPath(siteSettings, fieldPath, url);
    saveAll();
    logChange('الإعدادات', fieldPath, 'تغيير صورة', current, url);
    document.getElementById('page').innerHTML = Pages.settings();
    Pages.settingsAfterMount();
    refreshIcons();
    showToast('تم تحديث الصورة');
  });
}

function saveSettings() {
  if (saveAll()) {
    logChange('الإعدادات', 'إعدادات الموقع', 'حفظ الإعدادات', '', '');
    showToast('تم حفظ الإعدادات');
  }
}



























// /* =========================================================
//    PAGE — SETTINGS (mobile-first)
// ========================================================= */

// Pages.settings = function(){
//   const s = siteSettings;
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0"><h1 class="text-xl md:text-2xl font-extrabold text-ink">إعدادات الموقع</h1><p class="text-xs md:text-sm text-ink-tertiary mt-1">بيانات التواصل والهوية وروابط التواصل الاجتماعي.</p></div>
//       <button onclick="saveSettings()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium flex items-center gap-2 flex-shrink-0"><i data-lucide="save" class="w-4 h-4"></i> حفظ الإعدادات</button>
//     </div>
//     <div class="space-y-3 md:space-y-4">
//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="building-2" class="w-4 h-4 text-primary"></i> الهوية</h3>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (عربي)</label><input type="text" data-settings-field="brand.name.ar" value="${escapeAttr(s.brand.name.ar)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (English)</label><input type="text" data-settings-field="brand.name.en" dir="ltr" value="${escapeAttr(s.brand.name.en)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الشعار (Tagline) عربي</label><input type="text" data-settings-field="brand.tagline.ar" value="${escapeAttr(s.brand.tagline?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الشعار (Tagline) English</label><input type="text" data-settings-field="brand.tagline.en" dir="ltr" value="${escapeAttr(s.brand.tagline?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-primary"></i> بيانات التواصل</h3>
//         <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الهاتف</label><input type="text" data-settings-field="contact.phone" dir="ltr" value="${escapeAttr(s.contact.phone)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الواتساب</label><input type="text" data-settings-field="contact.whatsapp" dir="ltr" value="${escapeAttr(s.contact.whatsapp)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label><input type="text" data-settings-field="contact.email" dir="ltr" value="${escapeAttr(s.contact.email)}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العنوان (عربي)</label><input type="text" data-settings-field="contact.address.ar" value="${escapeAttr(s.contact.address?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العنوان (English)</label><input type="text" data-settings-field="contact.address.en" dir="ltr" value="${escapeAttr(s.contact.address?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">ساعات العمل (عربي)</label><input type="text" data-settings-field="contact.workingHours.ar" value="${escapeAttr(s.contact.workingHours?.ar || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">ساعات العمل (English)</label><input type="text" data-settings-field="contact.workingHours.en" dir="ltr" value="${escapeAttr(s.contact.workingHours?.en || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         </div>
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="share-2" class="w-4 h-4 text-primary"></i> روابط التواصل الاجتماعي</h3>
//         <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">تويتر</label><input type="text" data-settings-field="social.twitter" dir="ltr" value="${escapeAttr(s.social?.twitter || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">لينكدإن</label><input type="text" data-settings-field="social.linkedin" dir="ltr" value="${escapeAttr(s.social?.linkedin || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">إنستجرام</label><input type="text" data-settings-field="social.instagram" dir="ltr" value="${escapeAttr(s.social?.instagram || '')}" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         </div>
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 md:p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="database" class="w-4 h-4 text-primary"></i> إدارة البيانات</h3>
//         <div class="flex flex-wrap items-center gap-2">
//           <button onclick="exportDataJson()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2">
//             <i data-lucide="download" class="w-4 h-4"></i> تصدير كل البيانات (JSON)
//           </button>
//           <label class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 cursor-pointer">
//             <i data-lucide="upload" class="w-4 h-4"></i> استيراد (JSON)
//             <input type="file" accept=".json" class="hidden" onchange="if(this.files[0]) importDataJson(this.files[0])">
//           </label>
//           <button onclick="resetAll()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-error bg-white text-xs md:text-sm font-medium text-error hover:bg-error-50 flex items-center gap-2">
//             <i data-lucide="rotate-ccw" class="w-4 h-4"></i> استعادة البيانات الأصلية
//           </button>
//         </div>
//         <p class="text-xs text-ink-quaternary">كل التعديلات تُحفظ تلقائيًا في هذا المتصفح (localStorage). التصدير للاحتفاظ بنسخة احتياطية.</p>
//       </div>
//     </div>
//   </div>`;
// };

// Pages.settingsAfterMount = function(){
//   document.querySelectorAll('[data-settings-field]').forEach(el => {
//     el.addEventListener('input', e => {
//       setByPath(siteSettings, e.target.dataset.settingsField, e.target.value);
//       scheduleSave();
//     });
//   });
// };

// function saveSettings() {
//   if (saveAll()) showToast('تم حفظ الإعدادات');
// }






















// Pages.settings = function(){
//   const s = siteSettings;
//   return `<div class="fade-in max-w-[1000px] mx-auto">
//     <div class="flex items-center justify-between mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">إعدادات الموقع</h1><p class="text-sm text-ink-tertiary mt-1">بيانات التواصل والهوية وروابط التواصل الاجتماعي.</p></div>
//       <button onclick="saveSettings()" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ الإعدادات</button>
//     </div>
//     <div class="space-y-4">
//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="building-2" class="w-4 h-4 text-primary"></i> الهوية</h3>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (عربي)</label><input type="text" data-settings-field="brand.name.ar" value="${escapeAttr(s.brand.name.ar)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (English)</label><input type="text" data-settings-field="brand.name.en" dir="ltr" value="${escapeAttr(s.brand.name.en)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الشعار (Tagline) عربي</label><input type="text" data-settings-field="brand.tagline.ar" value="${escapeAttr(s.brand.tagline?.ar || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">الشعار (Tagline) English</label><input type="text" data-settings-field="brand.tagline.en" dir="ltr" value="${escapeAttr(s.brand.tagline?.en || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-primary"></i> بيانات التواصل</h3>
//         <div class="grid md:grid-cols-2 gap-4">
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الهاتف</label><input type="text" data-settings-field="contact.phone" dir="ltr" value="${escapeAttr(s.contact.phone)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الواتساب</label><input type="text" data-settings-field="contact.whatsapp" dir="ltr" value="${escapeAttr(s.contact.whatsapp)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label><input type="text" data-settings-field="contact.email" dir="ltr" value="${escapeAttr(s.contact.email)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العنوان (عربي)</label><input type="text" data-settings-field="contact.address.ar" value="${escapeAttr(s.contact.address?.ar || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">العنوان (English)</label><input type="text" data-settings-field="contact.address.en" dir="ltr" value="${escapeAttr(s.contact.address?.en || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">ساعات العمل (عربي)</label><input type="text" data-settings-field="contact.workingHours.ar" value="${escapeAttr(s.contact.workingHours?.ar || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">ساعات العمل (English)</label><input type="text" data-settings-field="contact.workingHours.en" dir="ltr" value="${escapeAttr(s.contact.workingHours?.en || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         </div>
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="share-2" class="w-4 h-4 text-primary"></i> روابط التواصل الاجتماعي</h3>
//         <div class="grid md:grid-cols-2 gap-4">
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">تويتر</label><input type="text" data-settings-field="social.twitter" dir="ltr" value="${escapeAttr(s.social?.twitter || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">لينكدإن</label><input type="text" data-settings-field="social.linkedin" dir="ltr" value="${escapeAttr(s.social?.linkedin || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">إنستجرام</label><input type="text" data-settings-field="social.instagram" dir="ltr" value="${escapeAttr(s.social?.instagram || '')}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         </div>
//       </div>

//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="database" class="w-4 h-4 text-primary"></i> إدارة البيانات</h3>
//         <div class="flex flex-wrap items-center gap-2">
//           <button onclick="exportDataJson()" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2">
//             <i data-lucide="download" class="w-4 h-4"></i> تصدير كل البيانات (JSON)
//           </button>
//           <label class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 cursor-pointer">
//             <i data-lucide="upload" class="w-4 h-4"></i> استيراد (JSON)
//             <input type="file" accept=".json" class="hidden" onchange="if(this.files[0]) importDataJson(this.files[0])">
//           </label>
//           <button onclick="resetAll()" class="h-9 px-4 rounded-lg border border-error bg-white text-sm font-medium text-error hover:bg-error-50 flex items-center gap-2">
//             <i data-lucide="rotate-ccw" class="w-4 h-4"></i> استعادة البيانات الأصلية
//           </button>
//         </div>
//         <p class="text-xs text-ink-quaternary">كل التعديلات تُحفظ تلقائيًا في هذا المتصفح (localStorage). التصدير للاحتفاظ بنسخة احتياطية.</p>
//       </div>
//     </div>
//   </div>`;
// };

// Pages.settingsAfterMount = function(){
//   document.querySelectorAll('[data-settings-field]').forEach(el => {
//     el.addEventListener('input', e => {
//       setByPath(siteSettings, e.target.dataset.settingsField, e.target.value);
//       scheduleSave();
//     });
//   });
// };

// function saveSettings() {
//   if (saveAll()) showToast('تم حفظ الإعدادات');
// }












// /* =========================================================
//    PAGE — SETTINGS
// ========================================================= */

// Pages.settings = function(){
//   const s = siteSettings;
//   return `<div class="fade-in max-w-[1000px] mx-auto">
//     <div class="flex items-center justify-between mb-6">
//       <div><h1 class="text-2xl font-extrabold text-ink">إعدادات الموقع</h1><p class="text-sm text-ink-tertiary mt-1">بيانات التواصل والهوية.</p></div>
//       <button onclick="showToast('تم حفظ الإعدادات')" class="h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium flex items-center gap-2"><i data-lucide="save" class="w-4 h-4"></i> حفظ الإعدادات</button>
//     </div>
//     <div class="space-y-4">
//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="building-2" class="w-4 h-4 text-primary"></i> الهوية</h3>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (عربي)</label><input type="text" value="${escapeAttr(s.brand.name.ar)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm"></div>
//         <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">اسم الشركة (English)</label><input type="text" dir="ltr" value="${escapeAttr(s.brand.name.en)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//       </div>
//       <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5 space-y-4">
//         <h3 class="font-bold text-ink flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-primary"></i> بيانات التواصل</h3>
//         <div class="grid md:grid-cols-2 gap-4">
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الهاتف</label><input type="text" dir="ltr" value="${escapeAttr(s.contact.phone)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div><label class="text-xs font-medium text-ink-secondary mb-1.5 block">رقم الواتساب</label><input type="text" dir="ltr" value="${escapeAttr(s.contact.whatsapp)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//           <div class="md:col-span-2"><label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label><input type="text" dir="ltr" value="${escapeAttr(s.contact.email)}" class="w-full h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left"></div>
//         </div>
//       </div>
//     </div>
//   </div>`;
// };