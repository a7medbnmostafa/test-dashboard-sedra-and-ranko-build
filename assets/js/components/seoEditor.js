/* =========================================================
   COMPONENTS — SEO EDITOR MODAL
   إعدادات SEO لكل صفحة: title/desc/slug/canonical/og/keywords/noindex
   + عداد 60/160 + معاينة Google + كارت المشاركة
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

function openSeoEditor(pageKey) {
  if (document.getElementById('seoEditorModal')) return;
  const seo = pageSEO[pageKey] || {};
  const pageName = SEO_PAGE_NAMES[pageKey] || pageKey;

  window.__seoEditorPage = pageKey;
  window.__seoEditorLang = 'ar';

  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="seoEditorModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onclick="closeSeoEditor()"></div>
      <div class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-5xl max-h-full md:max-h-[92vh] flex flex-col fade-in">

        <div class="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="search" class="w-4 h-4"></i></div>
            <div class="min-w-0">
              <div class="font-bold text-ink truncate">SEO — ${pageName}</div>
              <div class="text-[11px] text-ink-quaternary truncate">إعدادات محركات البحث والمشاركة الاجتماعية</div>
            </div>
          </div>
          <button onclick="closeSeoEditor()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>

        <div class="flex items-center gap-1 px-4 md:px-6 border-b border-gray-200 bg-white flex-shrink-0 overflow-x-auto">
          <button class="seo-lang-tab active px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 border-primary text-primary" data-seolang="ar">العربية</button>
          <button class="seo-lang-tab px-4 py-3 text-sm font-medium text-ink-tertiary hover:text-ink whitespace-nowrap border-b-2 border-transparent" data-seolang="en">English</button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 md:p-6">
          <div class="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6">

            <div class="lg:col-span-3 space-y-4">
              <div>
                <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط (Slug)</label>
                <input id="seoSlug" type="text" dir="ltr" value="${escapeAttr(seo.slug||'')}" oninput="onSeoInput('slug', this.value)" placeholder="/about" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary">
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="text-xs font-medium text-ink-secondary">عنوان الصفحة (Title)</label>
                  <span id="seoTitleCount" class="text-[11px] text-ink-quaternary font-mono">0 / 60</span>
                </div>
                <input id="seoTitle" type="text" oninput="onSeoInput('title', this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary">
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="text-xs font-medium text-ink-secondary">وصف الصفحة (Description)</label>
                  <span id="seoDescCount" class="text-[11px] text-ink-quaternary font-mono">0 / 160</span>
                </div>
                <textarea id="seoDesc" rows="3" oninput="onSeoInput('description', this.value)" class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary resize-y"></textarea>
              </div>

              <div>
                <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الرابط الأساسي (Canonical)</label>
                <input id="seoCanonical" type="url" dir="ltr" value="${escapeAttr(seo.canonical||'')}" oninput="onSeoInput('canonical', this.value)" placeholder="https://rankobuild.com/about" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary">
              </div>

              <div>
                <label class="text-xs font-medium text-ink-secondary mb-1.5 block">صورة المشاركة (OG Image)</label>
                <div class="flex items-center gap-3">
                  <div class="w-20 h-20 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img id="seoOgImagePreview" src="${escapeAttr(seo.ogImage||'')}" class="w-full h-full object-cover ${seo.ogImage ? '' : 'hidden'}" onerror="this.classList.add('hidden')">
                    <i id="seoOgImageIcon" data-lucide="image" class="w-6 h-6 text-gray-400 ${seo.ogImage ? 'hidden' : ''}"></i>
                  </div>
                  <div class="flex-1 min-w-0 space-y-2">
                    <input id="seoOgImage" type="text" dir="ltr" value="${escapeAttr(seo.ogImage||'')}" oninput="onSeoInput('ogImage', this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm text-left" placeholder="/images/og.jpg">
                    <button type="button" onclick="openSeoImagePicker()" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> اختيار من المكتبة</button>
                  </div>
                </div>
              </div>

              <div>
                <label class="text-xs font-medium text-ink-secondary mb-1.5 block">الكلمات المفتاحية (Keywords) — مفصولة بفواصل</label>
                <input id="seoKeywords" type="text" oninput="onSeoInput('keywords', this.value)" class="w-full h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-primary" placeholder="تكييف, VRF, صيانة">
              </div>

              <div class="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50">
                <div class="min-w-0">
                  <div class="text-sm font-medium text-ink">منع الظهور في محركات البحث (noindex)</div>
                  <div class="text-[11px] text-ink-tertiary mt-0.5">فعّل هذا الخيار إذا كنت لا تريد ظهور الصفحة في نتائج Google</div>
                </div>
                <label class="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input id="seoNoindex" type="checkbox" class="sr-only peer" ${seo.noindex?'checked':''} onchange="onSeoInput('noindex', this.checked)">
                  <div class="w-9 h-5 bg-gray-300 peer-checked:bg-primary rounded-full transition-colors"></div>
                  <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:-translate-x-4"></div>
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
                    <img id="seoSocialImage" src="${escapeAttr(seo.ogImage||'')}" class="w-full h-full object-cover ${seo.ogImage ? '' : 'hidden'}" onerror="this.classList.add('hidden')">
                    <i id="seoSocialImageIcon" data-lucide="image" class="w-10 h-10 text-gray-400 ${seo.ogImage ? 'hidden' : ''}"></i>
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

        <div class="h-16 flex items-center justify-between px-4 md:px-6 border-t border-gray-200 bg-white flex-shrink-0 gap-2">
          <button onclick="closeSeoEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">إلغاء</button>
          <button onclick="saveSeoEditor()" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm"><i data-lucide="save" class="w-4 h-4"></i> حفظ SEO</button>
        </div>
      </div>
    </div>`);

  refreshIcons();

  document.querySelectorAll('.seo-lang-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      window.__seoEditorLang = tab.dataset.seolang;
      document.querySelectorAll('.seo-lang-tab').forEach(t => {
        t.classList.remove('active', 'border-primary', 'text-primary');
        t.classList.add('text-ink-tertiary', 'border-transparent');
      });
      tab.classList.remove('text-ink-tertiary', 'border-transparent');
      tab.classList.add('active', 'border-primary', 'text-primary');
      loadSeoLangValues();
    });
  });

  loadSeoLangValues();
}

function loadSeoLangValues() {
  const pageKey = window.__seoEditorPage;
  const lang = window.__seoEditorLang;
  const seo = pageSEO[pageKey] || {};
  document.getElementById('seoTitle').value = (seo.title && seo.title[lang]) || '';
  document.getElementById('seoDesc').value = (seo.description && seo.description[lang]) || '';
  document.getElementById('seoKeywords').value = (seo.keywords && seo.keywords[lang]) || '';
  updateSeoCounters();
  updateSeoPreview();
}

function onSeoInput(field, value) {
  const pageKey = window.__seoEditorPage;
  const lang = window.__seoEditorLang;
  if (!pageKey) return;
  const seo = pageSEO[pageKey];
  if (!seo) return;

  if (field === 'title' || field === 'description' || field === 'keywords') {
    if (!seo[field]) seo[field] = { ar:'', en:'' };
    seo[field][lang] = value;
  } else if (field === 'slug' || field === 'canonical' || field === 'ogImage' || field === 'noindex') {
    seo[field] = value;
  }
  scheduleSave();
  updateSeoCounters();
  updateSeoPreview();
  if (field === 'ogImage') updateSeoOgPreview();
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
    titleCount.className = `text-[11px] font-mono ${len > 60 ? 'text-error' : len > 50 ? 'text-warning' : 'text-ink-quaternary'}`;
  }

  const descCount = document.getElementById('seoDescCount');
  if (descCount) {
    const len = descVal.length;
    descCount.textContent = `${len} / 160`;
    descCount.className = `text-[11px] font-mono ${len > 160 ? 'text-error' : len > 140 ? 'text-warning' : 'text-ink-quaternary'}`;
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
  const url = document.getElementById('seoOgImage').value.trim();
  const preview = document.getElementById('seoOgImagePreview');
  const previewIcon = document.getElementById('seoOgImageIcon');
  const social = document.getElementById('seoSocialImage');
  const socialIcon = document.getElementById('seoSocialImageIcon');
  if (url) {
    if (preview) { preview.src = url; preview.classList.remove('hidden'); }
    if (previewIcon) previewIcon.classList.add('hidden');
    if (social) { social.src = url; social.classList.remove('hidden'); }
    if (socialIcon) socialIcon.classList.add('hidden');
  } else {
    if (preview) preview.classList.add('hidden');
    if (previewIcon) previewIcon.classList.remove('hidden');
    if (social) social.classList.add('hidden');
    if (socialIcon) socialIcon.classList.remove('hidden');
  }
}

function openSeoImagePicker() {
  const currentUrl = document.getElementById('seoOgImage').value.trim();
  openImagePicker(null, currentUrl, (url) => {
    document.getElementById('seoOgImage').value = url;
    onSeoInput('ogImage', url);
    updateSeoOgPreview();
  });
}

function saveSeoEditor() {
  if (saveAll()) {
    showToast('تم حفظ SEO');
    closeSeoEditor();
  }
}

function closeSeoEditor() {
  const el = document.getElementById('seoEditorModal');
  if (el) el.remove();
  window.__seoEditorPage = null;
  window.__seoEditorLang = null;
}