/* =========================================================
   PAGE — SETTINGS (العنوان، الخريطة، الساعات، السوشيال، اللوجو، الفافيكون، واتساب العائم)
   نموذج بمسودة عمل: تعديلات محلية + تحقق + حفظ صريح + حماية من فقدان التعديلات
   + سجل التغييرات الكامل
========================================================= */

window.__settingsDraft = null;

function settingsClone(v) { return JSON.parse(JSON.stringify(v)); }

function settingsEnsureShape(d) {
  if (!d.brand) d.brand = {};
  if (!d.brand.name) d.brand.name = { ar: '', en: '' };
  if (!d.brand.tagline) d.brand.tagline = { ar: '', en: '' };
  if (typeof d.brand.logo !== 'string') d.brand.logo = '';
  if (typeof d.brand.favicon !== 'string') d.brand.favicon = '';
  if (!d.contact) d.contact = {};
  if (!d.contact.address) d.contact.address = { ar: '', en: '' };
  if (!d.contact.workingHours) d.contact.workingHours = { ar: '', en: '' };
  if (!d.social) d.social = {};
  if (!d.floatingWhatsApp) d.floatingWhatsApp = { enabled: false, number: '', message: { ar: '', en: '' } };
  if (!d.floatingWhatsApp.message) d.floatingWhatsApp.message = { ar: '', en: '' };
  if (!d.defaultSeo) d.defaultSeo = { title: { ar: '', en: '' }, description: { ar: '', en: '' } };
  if (!d.defaultSeo.title) d.defaultSeo.title = { ar: '', en: '' };
  if (!d.defaultSeo.description) d.defaultSeo.description = { ar: '', en: '' };
  return d;
}

function settingsSection(icon, title, desc, body) {
  return `<section class="ui-card p-4 md:p-5">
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

function settingsSwitchRow(id, path, checked, label, help) {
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

function renderSettingsPage(data, errors, opts) {
  const s = settingsEnsureShape(settingsClone(data || siteSettings));
  const e = errors || {};
  const o = opts || {};
  const dirty = !!o.dirty;
  const saving = !!o.saving;
  const logs = window.changeLog || [];

  const identity = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix:'set', path:'brand.name.ar', label:'اسم الشركة (عربي)', lang:'ar', value:s.brand.name.ar, required:true, maxLength:80, error:e['brand.name.ar'], help:'الاسم الظاهر في ترويسة الموقع والتذييل والصفحات.' })}
    ${ffInput({ prefix:'set', path:'brand.name.en', label:'Company name (English)', lang:'en', value:s.brand.name.en, optional:true, maxLength:80, error:e['brand.name.en'], help:'النسخة الإنجليزية من اسم الشركة.' })}
    ${ffInput({ prefix:'set', path:'brand.tagline.ar', label:'الشعار النصي (عربي)', lang:'ar', value:s.brand.tagline.ar, optional:true, maxLength:120, error:e['brand.tagline.ar'], help:'جملة قصيرة تصف نشاط الشركة وتظهر أسفل الاسم.' })}
    ${ffInput({ prefix:'set', path:'brand.tagline.en', label:'Tagline (English)', lang:'en', value:s.brand.tagline.en, optional:true, maxLength:120, error:e['brand.tagline.en'] })}
    ${ffImagePickerField({ prefix:'set', path:'brand.logo', label:'اللوجو', value:s.brand.logo || '', error:e['brand.logo'], help:'الشعار الرئيسي للموقع. يُفضّل PNG بخلفية شفافة.', pickAction:"pickSettingImage('brand.logo')", removeAction:"removeSettingImage('brand.logo')" })}
    ${ffImagePickerField({ prefix:'set', path:'brand.favicon', label:'الفافيكون (Favicon)', value:s.brand.favicon || '', error:e['brand.favicon'], help:'أيقونة تبويب المتصفح. يُفضّل مربعة بمقاس 32×32 أو 64×64 بكسل.', pickAction:"pickSettingImage('brand.favicon')", removeAction:"removeSettingImage('brand.favicon')" })}
  </div>`;

  const contact = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix:'set', path:'contact.phone', label:'رقم الهاتف', dir:'ltr', value:s.contact.phone || '', required:true, placeholder:'0569040790', error:e['contact.phone'], help:'مثال: 0569040790 أو +966569040790.' })}
    ${ffInput({ prefix:'set', path:'contact.whatsapp', label:'رقم الواتساب', dir:'ltr', value:s.contact.whatsapp || '', optional:true, placeholder:'+966569040790', error:e['contact.whatsapp'], help:'رقم الواتساب الرئيسي للتواصل.' })}
    <div class="md:col-span-2">
      ${ffInput({ prefix:'set', path:'contact.email', label:'البريد الإلكتروني', type:'email', dir:'ltr', value:s.contact.email || '', required:true, placeholder:'info@rankobuild.com', error:e['contact.email'], help:'البريد الذي تصل إليه طلبات العملاء والإشعارات.' })}
    </div>
    ${ffInput({ prefix:'set', path:'contact.address.ar', label:'العنوان (عربي)', lang:'ar', value:s.contact.address.ar || '', optional:true, error:e['contact.address.ar'], help:'العنوان كما يظهر في تذييل الموقع.' })}
    ${ffInput({ prefix:'set', path:'contact.address.en', label:'Address (English)', lang:'en', value:s.contact.address.en || '', optional:true, error:e['contact.address.en'] })}
    ${ffInput({ prefix:'set', path:'contact.workingHours.ar', label:'ساعات العمل (عربي)', lang:'ar', value:s.contact.workingHours.ar || '', optional:true, placeholder:'السبت – الخميس: ٨ص – ١٠م', error:e['contact.workingHours.ar'] })}
    ${ffInput({ prefix:'set', path:'contact.workingHours.en', label:'Working hours (English)', lang:'en', value:s.contact.workingHours.en || '', optional:true })}
    <div class="md:col-span-2">
      ${ffInput({ prefix:'set', path:'contact.mapUrl', label:'رابط الخريطة (Google Maps)', type:'url', dir:'ltr', value:s.contact.mapUrl || '', optional:true, placeholder:'https://maps.google.com/?q=Riyadh', error:e['contact.mapUrl'], help:'رابط مشاركة الموقع من Google Maps — يجب أن يبدأ بـ https://.' })}
    </div>
  </div>`;

  const socialFields = [
    { key: 'twitter', label: 'X / Twitter', placeholder: 'https://twitter.com/rankobuild' },
    { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/company/rankobuild' },
    { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/rankobuild' },
    { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/rankobuild' },
    { key: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@rankobuild' },
    { key: 'snapchat', label: 'Snapchat', placeholder: 'https://snapchat.com/add/rankobuild' },
  ];
  const social = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${socialFields.map(f => ffInput({
      prefix: 'set', path: 'social.' + f.key, label: f.label, type: 'url', dir: 'ltr',
      value: s.social[f.key] || '', optional: true, placeholder: f.placeholder,
      error: e['social.' + f.key], help: 'اتركه فارغاً لإخفاء الرابط من الموقع.',
    })).join('')}
  </div>`;

  const wa = `${settingsSwitchRow('set-wa-enabled', 'floatingWhatsApp.enabled', !!s.floatingWhatsApp.enabled, 'تفعيل زر الواتساب العائم', 'عند التفعيل يظهر زر واتساب عائم في أسفل زاوية الموقع للزوار.')}
  <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix:'set', path:'floatingWhatsApp.number', label:'رقم واتساب العائم', dir:'ltr', value:s.floatingWhatsApp.number || '', required: !!s.floatingWhatsApp.enabled, optional: !s.floatingWhatsApp.enabled, placeholder:'+966569040790', error:e['floatingWhatsApp.number'], help:'مطلوب عند تفعيل الزر. يُفضّل أن يبدأ برمز الدولة مثل +966.' })}
    ${ffInput({ prefix:'set', path:'floatingWhatsApp.message.ar', label:'رسالة الواتساب (عربي)', lang:'ar', value:s.floatingWhatsApp.message.ar || '', optional:true, maxLength:250, error:e['floatingWhatsApp.message.ar'], help:'النص الذي يظهر جاهزاً في محادثة واتساب.' })}
    ${ffInput({ prefix:'set', path:'floatingWhatsApp.message.en', label:'WhatsApp message (English)', lang:'en', value:s.floatingWhatsApp.message.en || '', optional:true, maxLength:250, error:e['floatingWhatsApp.message.en'] })}
  </div>`;

  const seoSection = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix:'set', path:'defaultSeo.title.ar', label:'عنوان SEO الافتراضي (عربي)', lang:'ar', value:s.defaultSeo.title.ar || '', optional:true, maxLength:60, error:e['defaultSeo.title.ar'], help:'العنوان الافتراضي للصفحات التي لا تملك عنوان SEO خاصاً بها.' })}
    ${ffInput({ prefix:'set', path:'defaultSeo.title.en', label:'Default SEO title (English)', lang:'en', value:s.defaultSeo.title.en || '', optional:true, maxLength:60, error:e['defaultSeo.title.en'] })}
    ${ffInput({ prefix:'set', path:'defaultSeo.description.ar', label:'وصف SEO الافتراضي (عربي)', lang:'ar', type:'textarea', rows:2, value:s.defaultSeo.description.ar || '', optional:true, maxLength:160, error:e['defaultSeo.description.ar'], help:'الحد الموصى به 160 حرفاً.' })}
    ${ffInput({ prefix:'set', path:'defaultSeo.description.en', label:'Default SEO description (English)', lang:'en', type:'textarea', rows:2, value:s.defaultSeo.description.en || '', optional:true, maxLength:160, error:e['defaultSeo.description.en'] })}
  </div>`;

  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-5">
      <h1 class="text-xl md:text-2xl font-bold text-ink">إعدادات الموقع</h1>
      <p class="text-xs md:text-sm text-ink-tertiary mt-1">بيانات التواصل والهوية والخريطة والسوشيال وواتساب العائم.</p>
    </div>

    <form id="settingsForm" novalidate>
      <div class="article-action-bar ui-card px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0" aria-live="polite">
          <span id="settingsDirtyNote" class="${dirty ? 'inline-flex' : 'hidden'} items-center gap-1.5 text-xs font-medium text-warning whitespace-nowrap"><span class="w-2 h-2 rounded-full bg-warning inline-block"></span> تغييرات غير محفوظة</span>
          <span id="settingsCleanNote" class="${dirty ? 'hidden' : 'inline-flex'} items-center gap-1.5 text-xs font-medium text-success"><i data-lucide="check-circle-2" class="w-4 h-4"></i> جميع التعديلات محفوظة</span>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" onclick="discardSettingsChanges()" id="settingsDiscardBtn" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed" ${(!dirty || saving) ? 'disabled' : ''}>إلغاء التعديلات</button>
          <button type="submit" id="settingsSaveBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-wait" ${saving ? 'disabled' : ''}>
            <span class="btn-spinner hidden" aria-hidden="true"></span>
            <i data-lucide="save" class="w-4 h-4"></i>
            <span id="settingsSaveLabel">${saving ? 'جارٍ حفظ الإعدادات...' : 'حفظ الإعدادات'}</span>
          </button>
        </div>
      </div>

      <div id="settingsErrorSummary">${ffErrorSummary(e)}</div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-8 space-y-4">
          ${settingsSection('building-2', 'الهوية والشعار', 'اسم الشركة والشعار النصي واللوجو والفافيكون.', identity)}
          ${settingsSection('phone', 'بيانات التواصل والخريطة', 'أرقام التواصل والبريد والعنوان وساعات العمل ورابط الخريطة.', contact)}
          ${settingsSection('share-2', 'روابط التواصل الاجتماعي', 'روابط حسابات الشركة على المنصات الاجتماعية — تظهر في تذييل الموقع.', social)}
          ${settingsSection('message-circle', 'واتساب العائم', 'زر واتساب عائم في أسفل زاوية الموقع مع رسالة جاهزة.', wa)}
          ${settingsSection('search', 'SEO الافتراضي', 'العنوان والوصف الافتراضيان المستخدمان في الصفحات التي لا تملك إعدادات SEO خاصة.', seoSection)}

          <section class="ui-card p-4 md:p-5">
            <div class="flex items-start gap-3 mb-4">
              <span class="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0" aria-hidden="true"><i data-lucide="database" class="w-4 h-4"></i></span>
              <div class="min-w-0">
                <h2 class="font-bold text-ink text-sm md:text-base">إدارة البيانات</h2>
                <p class="text-xs text-ink-tertiary mt-0.5 leading-relaxed">نسخ احتياطي كامل أو استعادة البيانات الأصلية.</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="exportDataJson()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2">
                <i data-lucide="download" class="w-4 h-4"></i> تصدير كل البيانات (JSON)
              </button>
              <label class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 cursor-pointer">
                <i data-lucide="upload" class="w-4 h-4"></i> استيراد (JSON)
                <input type="file" accept=".json" class="hidden" onchange="if(this.files[0]) importDataJson(this.files[0])">
              </label>
              <button type="button" onclick="resetAll()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-error bg-white text-xs md:text-sm font-medium text-error hover:bg-error-50 flex items-center gap-2">
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i> استعادة البيانات الأصلية
              </button>
            </div>
            <p class="text-xs text-ink-quaternary mt-3">تُحفظ التعديلات في هذا المتصفح (localStorage) عند الضغط على «حفظ الإعدادات».</p>
          </section>
        </div>

        <div class="lg:col-span-4">
          <div class="ui-card p-4 md:p-5 h-full flex flex-col lg:sticky lg:top-24">
            <div class="flex items-center justify-between mb-3">
              <h2 class="font-bold text-ink flex items-center gap-2 text-sm md:text-base"><i data-lucide="history" class="w-4 h-4 text-primary"></i> سجل التغييرات</h2>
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
    </form>
  </div>`;
}

Pages.settings = function() {
  return renderSettingsPage(siteSettings, {}, { dirty: false, saving: false });
};

Pages.settingsAfterMount = function() {
  const base = settingsEnsureShape(settingsClone(siteSettings));
  window.__settingsDraft = {
    data: base,
    initial: settingsClone(base),
    errors: {},
    saving: false,
  };
  bindSettingsPage();
};

function settingsIsDirty() {
  const st = window.__settingsDraft;
  if (!st || !st.initial) return false;
  return JSON.stringify(st.data) !== JSON.stringify(st.initial);
}

function updateSettingsLiveState() {
  const st = window.__settingsDraft;
  if (!st) return;
  const dirty = settingsIsDirty();
  const dn = document.getElementById('settingsDirtyNote');
  const cn = document.getElementById('settingsCleanNote');
  if (dn) { dn.classList.toggle('hidden', !dirty); dn.classList.toggle('inline-flex', dirty); }
  if (cn) { cn.classList.toggle('hidden', dirty); cn.classList.toggle('inline-flex', !dirty); }
  const discard = document.getElementById('settingsDiscardBtn');
  if (discard) discard.disabled = !dirty || !!st.saving;
  const summary = document.getElementById('settingsErrorSummary');
  if (summary) summary.innerHTML = ffErrorSummary(st.errors || {});
  const saveBtn = document.getElementById('settingsSaveBtn');
  const label = document.getElementById('settingsSaveLabel');
  if (saveBtn) {
    saveBtn.disabled = !!st.saving;
    const sp = saveBtn.querySelector('.btn-spinner');
    if (sp) sp.classList.toggle('hidden', !st.saving);
  }
  if (label) label.textContent = st.saving ? 'جارٍ حفظ الإعدادات...' : 'حفظ الإعدادات';
  refreshIcons();
}

function settingsArmGuard() {
  if (window.__routeGuard && window.__routeGuard.__owner === 'settings') return;
  window.__routeGuard = {
    active: true,
    __owner: 'settings',
    fromHash: location.hash.slice(1),
    isDirty: () => settingsIsDirty(),
    confirm: () => confirmDialog({
      title: 'توجد تغييرات غير محفوظة',
      message: 'هل تريد مغادرة صفحة الإعدادات وفقدان التعديلات غير المحفوظة؟',
      confirmLabel: 'مغادرة بدون حفظ',
      cancelLabel: 'متابعة التعديل',
      danger: true,
    }),
  };
}

function bindSettingsPage() {
  const form = document.getElementById('settingsForm');
  if (!form) return;
  ffBind(form, () => (window.__settingsDraft || {}).data || {}, (path) => {
    const st = window.__settingsDraft;
    if (!st) return;
    if (st.errors) delete st.errors[path];
    updateSettingsLiveState();
  });
  form.addEventListener('submit', evt => { evt.preventDefault(); saveSettings(); });
  updateSettingsLiveState();
  settingsArmGuard();
}

function rerenderSettingsForm(focusPath) {
  const st = window.__settingsDraft;
  if (!st) return;
  const page = document.getElementById('page');
  if (!page) return;
  page.innerHTML = renderSettingsPage(st.data, st.errors || {}, { dirty: settingsIsDirty(), saving: !!st.saving });
  bindSettingsPage();
  if (focusPath) {
    setTimeout(() => {
      const el = page.querySelector(`[data-ff-path="${focusPath}"]`);
      if (el) {
        try { el.scrollIntoView({ block: 'center' }); } catch (_) {}
        try { el.focus({ preventScroll: true }); } catch (_) {}
      }
    }, 30);
  }
}

function validateSettingsDraft() {
  const st = window.__settingsDraft;
  const d = st.data;
  const e = {};
  if (!String(d.brand?.name?.ar || '').trim()) e['brand.name.ar'] = 'أدخل اسم الشركة بالعربية';
  const phoneRe = /^\+?[0-9\s\-()]{7,20}$/;
  const phone = String(d.contact?.phone || '').trim();
  if (!phone) e['contact.phone'] = 'أدخل رقم الهاتف';
  else if (!phoneRe.test(phone)) e['contact.phone'] = 'أدخل رقم هاتف صحيحاً (أرقام ورمز + فقط)';
  const wa = String(d.contact?.whatsapp || '').trim();
  if (wa && !phoneRe.test(wa)) e['contact.whatsapp'] = 'أدخل رقم واتساب صحيحاً (أرقام ورمز + فقط)';
  const email = String(d.contact?.email || '').trim();
  if (!email) e['contact.email'] = 'أدخل البريد الإلكتروني';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e['contact.email'] = 'أدخل بريداً إلكترونياً صحيحاً (مثال: info@rankobuild.com)';
  const urlRe = /^https?:\/\/[^\s]+$/i;
  const mapUrl = String(d.contact?.mapUrl || '').trim();
  if (mapUrl && !urlRe.test(mapUrl)) e['contact.mapUrl'] = 'أدخل رابط خريطة صحيحاً يبدأ بـ https://';
  ['twitter', 'linkedin', 'instagram', 'facebook', 'tiktok', 'snapchat'].forEach(k => {
    const v = String(d.social?.[k] || '').trim();
    if (v && !urlRe.test(v)) e['social.' + k] = 'أدخل رابطاً كاملاً يبدأ بـ https://';
  });
  const waOn = !!d.floatingWhatsApp?.enabled;
  const waNum = String(d.floatingWhatsApp?.number || '').trim();
  if (waOn && !waNum) e['floatingWhatsApp.number'] = 'أدخل رقم واتساب العائم عند تفعيل الزر';
  else if (waNum && !phoneRe.test(waNum)) e['floatingWhatsApp.number'] = 'أدخل رقم واتساب صحيحاً (أرقام ورمز + فقط)';
  return e;
}

function settingsTrimDeep(v) {
  if (typeof v === 'string') return v.trim();
  if (Array.isArray(v)) return v.map(settingsTrimDeep);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k in v) o[k] = settingsTrimDeep(v[k]);
    return o;
  }
  return v;
}

function discardSettingsChanges() {
  const st = window.__settingsDraft;
  if (!st || st.saving) return;
  if (!settingsIsDirty()) return;
  st.data = settingsClone(st.initial);
  st.errors = {};
  rerenderSettingsForm();
  showToast('تم التراجع عن التعديلات غير المحفوظة');
}

async function saveSettings() {
  const st = window.__settingsDraft;
  if (!st || st.saving) return;
  const errors = validateSettingsDraft();
  st.errors = errors;
  if (Object.keys(errors).length) {
    rerenderSettingsForm();
    setTimeout(() => ffScrollToFirstError(document.getElementById('settingsForm'), errors), 30);
    showToast('تعذّر الحفظ — راجع الحقول المطلوبة');
    return;
  }
  st.saving = true;
  updateSettingsLiveState();
  await new Promise(resolve => setTimeout(resolve, 320));
  if (!window.__settingsDraft || window.__settingsDraft !== st) return;
  const clean = settingsEnsureShape(settingsTrimDeep(settingsClone(st.data)));
  const backup = settingsClone(siteSettings);
  Object.keys(siteSettings).forEach(k => { delete siteSettings[k]; });
  Object.assign(siteSettings, clean);
  if (!saveAll()) {
    Object.keys(siteSettings).forEach(k => { delete siteSettings[k]; });
    Object.assign(siteSettings, backup);
    st.saving = false;
    updateSettingsLiveState();
    showToast('تعذّر الحفظ — تحقق من مساحة التخزين في المتصفح');
    return;
  }
  st.saving = false;
  st.data = settingsClone(siteSettings);
  st.initial = settingsClone(siteSettings);
  st.errors = {};
  logChange('الإعدادات', 'إعدادات الموقع', 'حفظ الإعدادات', '', '');
  settingsArmGuard();
  updateSettingsLiveState();
  showToast('تم حفظ الإعدادات بنجاح');
}

function pickSettingImage(fieldPath) {
  const st = window.__settingsDraft;
  if (!st) return;
  const current = getByPath(st.data, fieldPath) || '';
  openImagePicker(null, current, (url) => {
    const cur = window.__settingsDraft;
    if (!cur) return;
    setByPath(cur.data, fieldPath, url);
    if (cur.errors) delete cur.errors[fieldPath];
    rerenderSettingsForm(fieldPath);
    showToast('تم اختيار الصورة — اضغط «حفظ الإعدادات» لتأكيد التغيير');
  });
}

function removeSettingImage(fieldPath) {
  const st = window.__settingsDraft;
  if (!st) return;
  setByPath(st.data, fieldPath, '');
  if (st.errors) delete st.errors[fieldPath];
  rerenderSettingsForm(fieldPath);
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