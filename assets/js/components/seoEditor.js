/* =========================================================
   COMPONENTS — SEO EDITOR MODAL
   إعدادات SEO لكل صفحة: title/desc/slug/canonical/og/keywords/noindex
   + عداد 60/160 + معاينة Google + كارت المشاركة + تحقق + مسودة عمل
========================================================= */

const SEO_PAGE_NAMES = {
  home: 'الصفحة الرئيسية',
  about: 'عن الشركة',
  services: 'الخدمات',
  projects: 'المشاريع',
  blog: 'المدونة',
  faq: 'الأسئلة الشائعة',
  contact: 'اتصل بنا',
  requestService: 'طلب خدمة',
};

function seoErrorDiv(id) {
  return `<div class="field-error" id="${id}" role="alert" style="display:none"></div>`;
}

function seoHelp(id, text) {
  return `<div class="field-help" id="${id}"><i data-lucide="info" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(text)}</span></div>`;
}

function openSeoEditor(pageKey) {
  if (document.getElementById('seoEditorModal')) return;
  if (window.OverlayManager && OverlayManager.getTop()) return;

  const isItemMode = !!(window.__seoItemBackup && window.__seoItemBackup.tempKey === pageKey);
  let editKey = pageKey;
  if (!isItemMode) {
    window.__seoItemBackup = null;
    editKey = '__seo_edit__';
    const src = pageSEO[pageKey] || {};
    pageSEO[editKey] = {
      slug: src.slug || '',
      title: { ar: (src.title && src.title.ar) || '', en: (src.title && src.title.en) || '' },
      description: { ar: (src.description && src.description.ar) || '', en: (src.description && src.description.en) || '' },
      keywords: { ar: (src.keywords && src.keywords.ar) || '', en: (src.keywords && src.keywords.en) || '' },
      canonical: src.canonical || '',
      ogImage: src.ogImage || '',
      noindex: !!src.noindex,
    };
    window.__seoPageBackup = { editKey, targetKey: pageKey };
  } else {
    window.__seoPageBackup = null;
  }
  const seo = pageSEO[editKey] || {};
  const pageName = isItemMode ? 'عنصر' : (SEO_PAGE_NAMES[pageKey] || pageKey);

  window.__seoEditorPage = editKey;
  window.__seoEditorTargetName = pageName;
  window.__seoEditorLang = 'ar';
  window.__seoDirty = false;
  window.__seoErrors = {};

  const slugRequired = !isItemMode;
  const titleRequired = !isItemMode;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="seoEditorModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="seoEditorPanel" class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-5xl max-h-full md:max-h-[92vh] flex flex-col fade-in">

        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="search" class="w-4 h-4"></i></div>
            <div class="min-w-0">
              <div id="seoEditorTitle" class="font-bold text-ink truncate">SEO — ${escapeHtml(pageName)}</div>
              <div id="seoEditorSub" class="text-[11px] text-ink-quaternary truncate">إعدادات محركات البحث والمشاركة الاجتماعية</div>
            </div>
          </div>
          <button type="button" id="seoEditorCloseBtn" onclick="closeSeoEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق محرر SEO"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>

        <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto" role="tablist" aria-label="لغة محتوى SEO" id="seoLangTabs">
          <button type="button" role="tab" id="seoLangTabAr" aria-selected="true" aria-controls="seoEditorFields" tabindex="0" class="seo-lang-tab active px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 border-primary text-primary" data-seolang="ar" onclick="switchSeoLang('ar')">العربية</button>
          <button type="button" role="tab" id="seoLangTabEn" aria-selected="false" aria-controls="seoEditorFields" tabindex="-1" class="seo-lang-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-seolang="en" onclick="switchSeoLang('en')">English</button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 md:p-6">
          <div class="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6">

            <div class="lg:col-span-3 space-y-5" id="seoEditorFields" role="tabpanel" aria-labelledby="seoLangTabAr">

              <div>
                <label class="field-label" for="seoSlug">الرابط (Slug) ${slugRequired ? '<span class="field-required" aria-hidden="true">*</span><span class="sr-only">(حقل مطلوب)</span>' : '<span class="field-optional">اختياري</span>'}</label>
                <input id="seoSlug" type="text" dir="ltr" value="${escapeAttr(seo.slug || '')}" oninput="onSeoInput('slug', this.value)" placeholder="/about" class="field-input" aria-describedby="seoSlugHelp seoSlugError" ${slugRequired ? 'aria-required="true"' : ''}>
                ${seoHelp('seoSlugHelp', isItemMode ? 'الجزء الأخير من رابط العنصر: أحرف إنجليزية صغيرة وأرقام وشرطات فقط (مثال: vrf-systems).' : 'مسار الصفحة الذي يظهر بعد اسم الموقع، ويبدأ بشرطة مائلة (مثال: /about).')}
                ${seoErrorDiv('seoSlugError')}
              </div>

              <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <label class="field-label" style="margin-bottom:0" for="seoTitle">عنوان الصفحة (Title) ${titleRequired ? '<span class="field-required" aria-hidden="true">*</span><span class="sr-only">(حقل مطلوب)</span>' : '<span class="field-optional">اختياري</span>'}</label>
                  <span id="seoTitleCount" class="field-count font-mono">0 / 60</span>
                </div>
                <input id="seoTitle" type="text" oninput="onSeoInput('title', this.value)" class="field-input" aria-describedby="seoTitleHelp seoTitleError" ${titleRequired ? 'aria-required="true"' : ''}>
                ${seoHelp('seoTitleHelp', 'يظهر كعنوان أزرق في نتائج البحث. الحد الموصى به 60 حرفاً.')}
                ${seoErrorDiv('seoTitleError')}
              </div>

              <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <label class="field-label" style="margin-bottom:0" for="seoDesc">وصف الصفحة (Description) <span class="field-optional">اختياري</span></label>
                  <span id="seoDescCount" class="field-count font-mono">0 / 160</span>
                </div>
                <textarea id="seoDesc" rows="3" oninput="onSeoInput('description', this.value)" class="field-input" aria-describedby="seoDescHelp seoDescError"></textarea>
                ${seoHelp('seoDescHelp', 'الفقرة التي تظهر أسفل العنوان في نتائج البحث. الحد الموصى به 160 حرفاً.')}
                ${seoErrorDiv('seoDescError')}
              </div>

              <div>
                <label class="field-label" for="seoCanonical">الرابط الأساسي (Canonical) <span class="field-optional">اختياري</span></label>
                <input id="seoCanonical" type="url" dir="ltr" value="${escapeAttr(seo.canonical || '')}" oninput="onSeoInput('canonical', this.value)" placeholder="https://rankobuild.com/about" class="field-input" aria-describedby="seoCanonicalHelp seoCanonicalError">
                ${seoHelp('seoCanonicalHelp', 'استخدمه إذا كان للصفحة أكثر من رابط. اتركه فارغاً لاستخدام الرابط الحالي.')}
                ${seoErrorDiv('seoCanonicalError')}
              </div>

              <div>
                <label class="field-label" for="seoOgImage">صورة المشاركة (OG Image) <span class="field-optional">اختياري</span></label>
                <div class="flex items-start gap-3">
                  <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img id="seoOgImagePreview" alt="معاينة صورة المشاركة" src="${escapeAttr(seo.ogImage || '')}" class="w-full h-full object-cover" style="${seo.ogImage ? '' : 'display:none'}" onerror="this.style.display='none'">
                    <i id="seoOgImageIcon" data-lucide="image" class="w-6 h-6 text-gray-400" style="${seo.ogImage ? 'display:none' : ''}"></i>
                  </div>
                  <div class="flex-1 min-w-0">
                    <input id="seoOgImage" type="text" dir="ltr" value="${escapeAttr(seo.ogImage || '')}" oninput="onSeoInput('ogImage', this.value)" class="field-input" placeholder="/images/og.jpg" aria-describedby="seoOgImageHelp seoOgImageError">
                    <div class="flex items-center gap-2 flex-wrap mt-2">
                      <button type="button" onclick="openSeoImagePicker()" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> اختيار من المكتبة</button>
                      <button type="button" id="seoOgImageClearBtn" onclick="clearSeoOgImage()" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-error hover:bg-error-50 items-center gap-1.5" style="${seo.ogImage ? 'display:inline-flex' : 'display:none'}"><i data-lucide="x" class="w-3.5 h-3.5"></i> إزالة</button>
                    </div>
                  </div>
                </div>
                ${seoHelp('seoOgImageHelp', 'مقاس مفضل 1200×630 بكسل. تظهر عند مشاركة الرابط على المنصات الاجتماعية.')}
                ${seoErrorDiv('seoOgImageError')}
              </div>

              <div>
                <label class="field-label" for="seoKeywords">الكلمات المفتاحية (Keywords) <span class="field-optional">اختياري</span></label>
                <input id="seoKeywords" type="text" oninput="onSeoInput('keywords', this.value)" class="field-input" placeholder="تكييف, VRF, صيانة" aria-describedby="seoKeywordsHelp seoKeywordsError">
                ${seoHelp('seoKeywordsHelp', 'كلمات مفصولة بفواصل — تساعد في توضيح موضوع الصفحة.')}
                ${seoErrorDiv('seoKeywordsError')}
              </div>

              <div class="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50">
                <div class="min-w-0">
                  <label for="seoNoindex" class="text-sm font-medium text-ink cursor-pointer">منع الظهور في محركات البحث (noindex)</label>
                  <div class="text-[11px] text-ink-tertiary mt-0.5">فعّل هذا الخيار إذا كنت لا تريد ظهور الصفحة في نتائج Google.</div>
                </div>
                <label class="ui-switch" for="seoNoindex">
                  <input id="seoNoindex" type="checkbox" ${seo.noindex ? 'checked' : ''} onchange="onSeoInput('noindex', this.checked)">
                  <span class="ui-switch-track" aria-hidden="true"></span>
                </label>
              </div>
            </div>

            <div class="lg:col-span-2 space-y-4">
              <div>
                <div class="text-xs font-bold text-ink-tertiary mb-2">معاينة نتيجة Google</div>
                <div class="rounded-lg border border-gray-200 bg-white p-4 space-y-1.5">
                  <div class="flex items-center gap-2">
                    <div class="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0"><i data-lucide="globe" class="w-3 h-3 text-primary"></i></div>
                    <div class="min-w-0">
                      <div class="text-[11px] text-ink-secondary truncate">رانكو بيلد</div>
                      <div id="seoPreviewUrl" class="text-[11px] text-ink-quaternary truncate" dir="ltr">rankobuild.com</div>
                    </div>
                  </div>
                  <div id="seoPreviewTitle" class="text-[17px] text-primary font-medium leading-snug line-clamp-2">—</div>
                  <div id="seoPreviewDesc" class="text-[13px] text-ink-secondary leading-relaxed line-clamp-2">—</div>
                </div>
              </div>

              <div>
                <div class="text-xs font-bold text-ink-tertiary mb-2">كارت المشاركة الاجتماعية</div>
                <div class="rounded-lg border border-gray-200 overflow-hidden bg-white">
                  <div class="aspect-[1.91/1] bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img id="seoSocialImage" alt="صورة المشاركة الاجتماعية" src="${escapeAttr(seo.ogImage || '')}" class="w-full h-full object-cover" style="${seo.ogImage ? '' : 'display:none'}" onerror="this.style.display='none'">
                    <i id="seoSocialImageIcon" data-lucide="image" class="w-10 h-10 text-gray-400" style="${seo.ogImage ? 'display:none' : ''}"></i>
                  </div>
                  <div class="p-3 bg-gray-50">
                    <div class="text-[10px] text-ink-quaternary uppercase tracking-wide mb-1">RANKO BUILD</div>
                    <div id="seoSocialTitle" class="text-sm font-bold text-ink line-clamp-2">—</div>
                    <div id="seoSocialDesc" class="text-xs text-ink-tertiary mt-1 line-clamp-2">—</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div class="min-h-16 flex flex-wrap items-center justify-between gap-2 px-4 md:px-6 py-2 border-t border-gray-200 bg-white flex-shrink-0">
          <span id="seoDirtyNote" class="items-center gap-1.5 text-xs font-medium text-warning whitespace-nowrap" style="display:none"><span class="w-2 h-2 rounded-full bg-warning inline-block"></span> تغييرات غير محفوظة</span>
          <div class="flex items-center gap-2 ms-auto">
            <button type="button" onclick="closeSeoEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
            <button type="button" id="seoEditorSaveBtn" onclick="saveSeoEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ SEO</button>
          </div>
        </div>
      </div>
    </div>`);

  refreshIcons();

  const tabs = document.getElementById('seoLangTabs');
  if (tabs) {
    tabs.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        switchSeoLang(window.__seoEditorLang === 'ar' ? 'en' : 'ar');
        const active = tabs.querySelector('.seo-lang-tab[aria-selected="true"]');
        if (active) active.focus();
      }
    });
  }

  loadSeoLangValues();
  updateSeoDirtyNote();
  renderSeoErrors();

  OverlayManager.open({
    id: 'seoEditorModal',
    type: 'dialog',
    root: document.getElementById('seoEditorModal'),
    panel: document.getElementById('seoEditorPanel'),
    labelledBy: 'seoEditorTitle',
    describedBy: 'seoEditorSub',
    initialFocus: '#seoSlug',
    isDirty: () => !!window.__seoDirty,
    dismissible: true,
    closeOnBackdrop: true,
    unsaved: {
      title: 'توجد تغييرات غير محفوظة في SEO',
      message: 'هل تريد إغلاق محرر SEO وفقدان التعديلات غير المحفوظة؟',
      confirmLabel: 'إغلاق بدون حفظ',
      cancelLabel: 'متابعة التعديل'
    },
    onClose: () => {
      const el = document.getElementById('seoEditorModal');
      if (el) el.remove();
      if (window.__seoItemBackup) {
        const { tempKey } = window.__seoItemBackup;
        if (tempKey && pageSEO[tempKey]) delete pageSEO[tempKey];
        window.__seoItemBackup = null;
      }
      if (window.__seoPageBackup) {
        if (pageSEO[window.__seoPageBackup.editKey]) delete pageSEO[window.__seoPageBackup.editKey];
        window.__seoPageBackup = null;
      }
      window.__seoEditorPage = null;
      window.__seoEditorTargetName = null;
      window.__seoEditorLang = null;
      window.__seoDirty = false;
      window.__seoErrors = {};
    }
  });
}

function switchSeoLang(lang) {
  window.__seoEditorLang = lang === 'en' ? 'en' : 'ar';
  document.querySelectorAll('.seo-lang-tab').forEach(tab => {
    const active = tab.dataset.seolang === window.__seoEditorLang;
    tab.classList.toggle('active', active);
    tab.classList.toggle('border-primary', active);
    tab.classList.toggle('text-primary', active);
    tab.classList.toggle('border-transparent', !active);
    tab.classList.toggle('text-ink-tertiary', !active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
    tab.setAttribute('tabindex', active ? '0' : '-1');
  });
  const panel = document.getElementById('seoEditorFields');
  if (panel) panel.setAttribute('aria-labelledby', window.__seoEditorLang === 'en' ? 'seoLangTabEn' : 'seoLangTabAr');
  loadSeoLangValues();
}

function loadSeoLangValues() {
  const pageKey = window.__seoEditorPage;
  if (!pageKey) return;
  const lang = window.__seoEditorLang;
  const seo = pageSEO[pageKey] || {};
  const titleEl = document.getElementById('seoTitle');
  const descEl = document.getElementById('seoDesc');
  const kwEl = document.getElementById('seoKeywords');
  if (titleEl) titleEl.value = (seo.title && seo.title[lang]) || '';
  if (descEl) descEl.value = (seo.description && seo.description[lang]) || '';
  if (kwEl) kwEl.value = (seo.keywords && seo.keywords[lang]) || '';
  updateSeoCounters();
  updateSeoPreview();
  renderSeoErrors();
}

function onSeoInput(field, value) {
  const pageKey = window.__seoEditorPage;
  const lang = window.__seoEditorLang;
  if (!pageKey) return;
  const seo = pageSEO[pageKey];
  if (!seo) return;

  if (field === 'title' || field === 'description' || field === 'keywords') {
    if (!seo[field]) seo[field] = { ar: '', en: '' };
    seo[field][lang] = value;
  } else if (field === 'slug' || field === 'canonical' || field === 'ogImage' || field === 'noindex') {
    seo[field] = value;
  }
  window.__seoDirty = true;
  if (window.__seoErrors) {
    const key = (field === 'title' || field === 'description' || field === 'keywords') ? field + '.' + lang : field;
    delete window.__seoErrors[key];
  }
  renderSeoErrors();
  updateSeoDirtyNote();
  updateSeoCounters();
  updateSeoPreview();
  if (field === 'ogImage') updateSeoOgPreview();
}

function updateSeoDirtyNote() {
  const el = document.getElementById('seoDirtyNote');
  if (!el) return;
  el.style.display = window.__seoDirty ? 'inline-flex' : 'none';
}

function updateSeoCounters() {
  const pageKey = window.__seoEditorPage;
  const lang = window.__seoEditorLang;
  const seo = pageSEO[pageKey] || {};

  const titleVal = (seo.title && seo.title[lang]) || '';
  const descVal = (seo.description && seo.description[lang]) || '';

  const titleCount = document.getElementById('seoTitleCount');
  if (titleCount) {
    const len = titleVal.length;
    titleCount.textContent = `${len} / 60`;
    titleCount.className = `field-count font-mono ${len > 60 ? 'text-error' : len > 50 ? 'text-warning' : ''}`;
  }

  const descCount = document.getElementById('seoDescCount');
  if (descCount) {
    const len = descVal.length;
    descCount.textContent = `${len} / 160`;
    descCount.className = `field-count font-mono ${len > 160 ? 'text-error' : len > 140 ? 'text-warning' : ''}`;
  }
}

function updateSeoPreview() {
  const pageKey = window.__seoEditorPage;
  const lang = window.__seoEditorLang;
  const seo = pageSEO[pageKey] || {};

  const title = (seo.title && seo.title[lang]) || '';
  const desc = (seo.description && seo.description[lang]) || '';
  const slug = seo.slug || '';
  const domain = 'rankobuild.com';

  const previewUrl = document.getElementById('seoPreviewUrl');
  const previewTitle = document.getElementById('seoPreviewTitle');
  const previewDesc = document.getElementById('seoPreviewDesc');
  const socialTitle = document.getElementById('seoSocialTitle');
  const socialDesc = document.getElementById('seoSocialDesc');

  if (previewUrl) previewUrl.textContent = domain + (slug || '');
  if (previewTitle) previewTitle.textContent = title || '—';
  if (previewDesc) previewDesc.textContent = desc || '—';
  if (socialTitle) socialTitle.textContent = title || '—';
  if (socialDesc) socialDesc.textContent = desc || '—';
}

function updateSeoOgPreview() {
  const input = document.getElementById('seoOgImage');
  if (!input) return;
  const url = input.value.trim();
  const preview = document.getElementById('seoOgImagePreview');
  const previewIcon = document.getElementById('seoOgImageIcon');
  const social = document.getElementById('seoSocialImage');
  const socialIcon = document.getElementById('seoSocialImageIcon');
  const clearBtn = document.getElementById('seoOgImageClearBtn');
  if (url) {
    if (preview) { preview.src = url; preview.style.display = 'block'; }
    if (previewIcon) previewIcon.style.display = 'none';
    if (social) { social.src = url; social.style.display = 'block'; }
    if (socialIcon) socialIcon.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'inline-flex';
  } else {
    if (preview) { preview.style.display = 'none'; preview.removeAttribute('src'); }
    if (previewIcon) previewIcon.style.display = '';
    if (social) { social.style.display = 'none'; social.removeAttribute('src'); }
    if (socialIcon) socialIcon.style.display = '';
    if (clearBtn) clearBtn.style.display = 'none';
  }
  refreshIcons();
}

function clearSeoOgImage() {
  const input = document.getElementById('seoOgImage');
  if (!input) return;
  input.value = '';
  onSeoInput('ogImage', '');
  updateSeoOgPreview();
}

function openSeoImagePicker() {
  const input = document.getElementById('seoOgImage');
  if (!input) return;
  const currentUrl = input.value.trim();
  openImagePicker(null, currentUrl, (url) => {
    const el = document.getElementById('seoOgImage');
    if (!el) return;
    el.value = url;
    onSeoInput('ogImage', url);
    updateSeoOgPreview();
  });
}

function setSeoFieldError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (input) {
    if (msg) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
  if (err) {
    if (msg) {
      err.innerHTML = `<i data-lucide="alert-circle" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(msg)}</span>`;
      err.style.display = 'flex';
    } else {
      err.innerHTML = '';
      err.style.display = 'none';
    }
  }
}

function renderSeoErrors() {
  const lang = window.__seoEditorLang || 'ar';
  const errors = window.__seoErrors || {};
  setSeoFieldError('seoSlug', 'seoSlugError', errors.slug);
  setSeoFieldError('seoCanonical', 'seoCanonicalError', errors.canonical);
  setSeoFieldError('seoOgImage', 'seoOgImageError', errors.ogImage);
  setSeoFieldError('seoTitle', 'seoTitleError', errors['title.' + lang]);
  setSeoFieldError('seoDesc', 'seoDescError', errors['description.' + lang]);
  setSeoFieldError('seoKeywords', 'seoKeywordsError', errors['keywords.' + lang]);
  refreshIcons();
}

function validateSeoEditor() {
  const pageKey = window.__seoEditorPage;
  const seo = pageSEO[pageKey] || {};
  const itemMode = !!(window.__seoItemBackup && window.__seoItemBackup.tempKey === pageKey);
  const errors = {};

  const slug = String(seo.slug || '').trim();
  if (!slug) {
    if (!itemMode) errors.slug = 'أدخل رابط الصفحة (Slug)';
  } else if (itemMode) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.replace(/^\//, ''))) {
      errors.slug = 'الرابط يقبل الحروف الإنجليزية الصغيرة والأرقام والشرطات فقط (مثال: vrf-systems)';
    }
  } else if (!/^\/[a-z0-9\-/]*$/.test(slug)) {
    errors.slug = 'يجب أن يبدأ الرابط بشرطة مائلة / ويحتوي أحرفاً إنجليزية صغيرة وأرقام وشرطات فقط (مثال: /about)';
  }

  const canonical = String(seo.canonical || '').trim();
  if (canonical && !/^(https?:\/\/[^\s]+|\/[^\s]*)$/i.test(canonical)) {
    errors.canonical = 'أدخل رابطاً صحيحاً يبدأ بـ https:// أو / (مثال: https://rankobuild.com/about)';
  }

  const og = String(seo.ogImage || '').trim();
  if (og && !/^(https?:\/\/[^\s]+|\/[^\s]*|assets\/[^\s]+|data:image\/[^\s]+)$/i.test(og)) {
    errors.ogImage = 'أدخل مسار صورة صحيحاً (مثال: /images/og.jpg)';
  }

  if (!itemMode) {
    if (!String(seo.title && seo.title.ar || '').trim()) errors['title.ar'] = 'أدخل عنوان الصفحة بالعربية (Title)';
  }

  window.__seoErrors = errors;
  if (Object.keys(errors).length) {
    /* Jump to the tab that has the first language-specific error */
    const langHasError = l => !!(errors['title.' + l] || errors['description.' + l] || errors['keywords.' + l]);
    if (langHasError('ar') && window.__seoEditorLang !== 'ar') switchSeoLang('ar');
    else if (langHasError('en') && window.__seoEditorLang !== 'en') switchSeoLang('en');
    renderSeoErrors();
    setTimeout(() => {
      const first = errors.slug ? 'seoSlug' : errors.canonical ? 'seoCanonical' : errors.ogImage ? 'seoOgImage' :
        errors['title.' + window.__seoEditorLang] ? 'seoTitle' : errors['description.' + window.__seoEditorLang] ? 'seoDesc' : errors['keywords.' + window.__seoEditorLang] ? 'seoKeywords' : null;
      const el = first && document.getElementById(first);
      if (el) { try { el.scrollIntoView({ block: 'center' }); } catch (_) {} try { el.focus({ preventScroll: true }); } catch (_) {} }
      const fallback = document.querySelector('#seoEditorModal [aria-invalid="true"]');
      if (!el && fallback) { try { fallback.scrollIntoView({ block: 'center' }); } catch (_) {} try { fallback.focus({ preventScroll: true }); } catch (_) {} }
    }, 30);
    showToast('تعذّر الحفظ — راجع حقول SEO');
    return false;
  }
  return true;
}

function saveSeoEditor() {
  if (typeof validateSeoEditor === 'function' && !validateSeoEditor()) return;
  const backup = window.__seoPageBackup;
  const editKey = window.__seoEditorPage;
  if (backup && backup.editKey === editKey) {
    pageSEO[backup.targetKey] = JSON.parse(JSON.stringify(pageSEO[editKey]));
    delete pageSEO[editKey];
    window.__seoPageBackup = null;
  }
  if (saveAll()) {
    window.__seoDirty = false;
    logChange('SEO', window.__seoEditorTargetName || 'إعدادات SEO', 'حفظ SEO', '', '');
    showToast('تم حفظ SEO');
    closeSeoEditor(true);
  } else {
    showToast('تعذّر الحفظ — تحقق من مساحة التخزين في المتصفح');
  }
}

function closeSeoEditor(force = false) {
  if (window.OverlayManager && OverlayManager.isOpen('seoEditorModal')) {
    if (force) OverlayManager.close('seoEditorModal');
    else OverlayManager.requestClose('seoEditorModal');
    return;
  }
  const el = document.getElementById('seoEditorModal');
  if (el) el.remove();
  if (window.__seoPageBackup) {
    if (pageSEO[window.__seoPageBackup.editKey]) delete pageSEO[window.__seoPageBackup.editKey];
    window.__seoPageBackup = null;
  }
  window.__seoEditorPage = null;
  window.__seoEditorLang = null;
  window.__seoDirty = false;
  window.__seoErrors = {};
}
