/* =========================================================
   PAGE — BLOG TEMPLATE
   1) قائمة المقالات: بحث + تصفية + ترقيم صفحات + نشر/SEO/تعديل
   2) صفحة إنشاء مقال جديد (#/blog-template/new) — لا يُنشأ أي مقال تلقائياً
========================================================= */

window.__blogList = { search: '', status: 'all', page: 1 };

function blogStatusLabel(p) {
  return p.published === false ? 'مسودة' : 'منشور';
}

function renderBlogListPage() {
  const total = blogPosts.length;
  const published = blogPosts.filter(p => p.published !== false).length;
  const drafts = total - published;
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-4 mb-4 md:mb-5">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">مقالات المدونة</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">إنشاء المقالات وتعديلها ونشرها وتحسين ظهورها في محركات البحث.</p>
        <div class="flex items-center gap-2 flex-wrap mt-2.5 text-[11px]">
          <span class="ui-chip">${formatNumber(total)} مقال</span>
          <span class="ui-chip ui-chip-success">${formatNumber(published)} منشور</span>
          <span class="ui-chip ${drafts ? 'ui-chip-warning' : ''}">${formatNumber(drafts)} مسودة</span>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <a href="#/blog-template/new" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
          <i data-lucide="plus" class="w-4 h-4"></i> مقال جديد
        </a>
        <button type="button" onclick="saveNow('تم حفظ جميع التغييرات')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 flex-shrink-0">
          <i data-lucide="save" class="w-4 h-4"></i> حفظ الكل
        </button>
      </div>
    </div>

    <div class="ui-card p-3 md:p-4 mb-4">
      <div class="flex flex-col md:flex-row md:items-center gap-3">
        <div class="relative flex-1 min-w-0">
          <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary pointer-events-none" aria-hidden="true"><i data-lucide="search" class="w-4 h-4"></i></span>
          <input id="blogSearchInput" type="search" oninput="setBlogSearch(this.value)" value="${escapeAttr(window.__blogList.search)}" placeholder="ابحث بالعنوان أو الرابط أو التصنيف..." aria-label="بحث في المقالات" class="field-input pr-9">
        </div>
        <div class="flex items-center gap-1.5 flex-wrap" role="group" aria-label="تصفية حسب حالة النشر">
          <button type="button" onclick="setBlogStatus('all')" class="filter-chip touch-target px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-all ${window.__blogList.status === 'all' ? 'bg-primary text-white border-primary' : 'bg-white text-ink-secondary border-gray-300 hover:border-primary'}" aria-pressed="${window.__blogList.status === 'all'}">الكل (${formatNumber(total)})</button>
          <button type="button" onclick="setBlogStatus('published')" class="filter-chip touch-target px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-all ${window.__blogList.status === 'published' ? 'bg-primary text-white border-primary' : 'bg-white text-ink-secondary border-gray-300 hover:border-primary'}" aria-pressed="${window.__blogList.status === 'published'}">منشور (${formatNumber(published)})</button>
          <button type="button" onclick="setBlogStatus('draft')" class="filter-chip touch-target px-3 py-2 md:py-1.5 rounded-lg text-xs font-medium border transition-all ${window.__blogList.status === 'draft' ? 'bg-primary text-white border-primary' : 'bg-white text-ink-secondary border-gray-300 hover:border-primary'}" aria-pressed="${window.__blogList.status === 'draft'}">مسودة (${formatNumber(drafts)})</button>
        </div>
      </div>
    </div>

    <div id="blogTemplateList" class="space-y-3" aria-live="polite"></div>
  </div>`;
}

Pages.blogTemplate = function() {
  if (state.subId === 'new') return renderArticleCreatePage();
  return renderBlogListPage();
};

Pages.blogTemplateAfterMount = function() {
  if (state.subId === 'new') { initArticleCreatePage(); return; }
  window.__blogList.page = 1;
  renderBlogList();
};

function setBlogSearch(val) {
  window.__blogList.search = val || '';
  window.__blogList.page = 1;
  renderBlogList();
}

function setBlogStatus(status) {
  window.__blogList.status = status;
  window.__blogList.page = 1;
  /* Keep the toolbar buttons in sync without touching the search input focus */
  document.querySelectorAll('[aria-label="تصفية حسب حالة النشر"] button').forEach(btn => {
    const active = btn.getAttribute('onclick') === `setBlogStatus('${status}')`;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('bg-primary', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('border-primary', active);
    btn.classList.toggle('bg-white', !active);
    btn.classList.toggle('text-ink-secondary', !active);
    btn.classList.toggle('border-gray-300', !active);
  });
  renderBlogList();
}

function clearBlogFilters() {
  window.__blogList = { search: '', status: 'all', page: 1 };
  const searchInput = document.getElementById('blogSearchInput');
  if (searchInput) searchInput.value = '';
  const chip = document.querySelector('[aria-label="تصفية حسب حالة النشر"] button[onclick="setBlogStatus(\'all\')"]');
  if (chip) chip.click(); else renderBlogList();
}

function gotoBlogPage(page) {
  window.__blogList.page = Math.max(1, page);
  renderBlogList();
  const list = document.getElementById('blogTemplateList');
  if (list) { try { list.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (_) {} }
}

function getFilteredBlogPosts() {
  const { search, status } = window.__blogList;
  const q = (search || '').trim().toLowerCase();
  let items = blogPosts.map((p, idx) => ({ p, idx }));
  if (status === 'published') items = items.filter(x => x.p.published !== false);
  if (status === 'draft') items = items.filter(x => x.p.published === false);
  if (q) {
    items = items.filter(({ p }) => [
      p.title?.ar, p.title?.en, p.slug, p.excerpt?.ar, p.excerpt?.en,
      p.category?.ar, p.category?.en, p.author?.ar, p.author?.en,
    ].filter(Boolean).join(' ').toLowerCase().includes(q));
  }
  return items;
}

function renderBlogList() {
  const container = document.getElementById('blogTemplateList');
  if (!container) return;
  const st = window.__blogList;
  const items = getFilteredBlogPosts();
  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  if (st.page > totalPages) st.page = totalPages;
  const pageItems = items.slice((st.page - 1) * perPage, st.page * perPage);
  const hasFilter = !!(st.search.trim() || st.status !== 'all');

  if (blogPosts.length === 0) {
    container.innerHTML = renderEmptyState({
      icon: 'file-text',
      title: 'لا توجد مقالات بعد',
      description: 'ابدأ بإنشاء أول مقال — اكتب المحتوى ثم احفظه كمسودة أو انشره.',
      actionLabel: 'إنشاء مقال جديد',
      onAction: "navigate('/blog-template/new')",
    });
    refreshIcons();
    return;
  }
  if (items.length === 0) {
    container.innerHTML = renderEmptyState({
      icon: 'search-x',
      title: 'لا توجد نتائج مطابقة',
      description: 'جرّب كلمة بحث أخرى أو أزل التصفية لعرض جميع المقالات.',
      actionLabel: 'مسح البحث والتصفية',
      onAction: 'clearBlogFilters()',
    });
    refreshIcons();
    return;
  }

  const cards = pageItems.map(({ p: post, idx }) => {
    const published = post.published !== false;
    const titleAr = post.title?.ar || post.id;
    const titleEn = post.title?.en || '';
    const excerpt = post.excerpt?.ar || '';
    return `<article class="ui-card p-3 md:p-4 flex flex-wrap items-center gap-3 md:gap-4 hover:border-primary transition-colors cursor-pointer" onclick="openBlogPostEditor('${escapeAttr(post.id)}')">
      <div class="img-thumb flex-shrink-0">
        ${imgTag(post.cover, titleAr, '', titleAr)}
      </div>
      <div class="flex-1 min-w-[180px]">
        <div class="flex items-center gap-2 flex-wrap">
          <h2 class="font-bold text-ink text-sm md:text-base min-w-0">
            <button type="button" onclick="event.stopPropagation(); openBlogPostEditor('${escapeAttr(post.id)}')" class="touch-target text-start hover:text-primary focus-visible:underline">${escapeHtml(titleAr)}</button>
          </h2>
          <span class="ui-chip ${published ? 'ui-chip-success' : 'ui-chip-warning'}">${published ? 'منشور' : 'مسودة'}</span>
          ${post.seo?.noindex ? '<span class="ui-chip">noindex</span>' : ''}
        </div>
        <p class="text-xs text-ink-tertiary line-clamp-2 mt-1" title="${escapeAttr(excerpt)}">${escapeHtml(excerpt || 'لا يوجد ملخص بعد.')}</p>
        <div class="flex items-center flex-wrap gap-x-3 gap-y-1 mt-1.5 text-[11px] text-ink-tertiary">
          ${post.category?.ar ? `<span class="inline-flex items-center gap-1"><i data-lucide="folder" class="w-3 h-3"></i> ${escapeHtml(post.category.ar)}</span>` : ''}
          ${post.publishedAt ? `<span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3"></i> <span dir="ltr">${escapeHtml(post.publishedAt)}</span></span>` : ''}
          <span class="font-mono truncate max-w-[180px]" dir="ltr">/${escapeHtml(post.slug || post.id)}</span>
        </div>
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 ms-auto" onclick="event.stopPropagation()">
        <button type="button" onclick="openSeoEditorItem('blog','${escapeAttr(post.id)}')" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="تحرير SEO" aria-label="تحرير SEO لمقال ${escapeAttr(titleAr)}"><i data-lucide="search" class="w-4 h-4"></i></button>
        <button type="button" onclick="toggleBlogPostPublish('${escapeAttr(post.id)}')" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="${published ? 'تحويل إلى مسودة' : 'نشر المقال'}" aria-label="${published ? 'تحويل المقال إلى مسودة' : 'نشر المقال'}"><i data-lucide="${published ? 'eye-off' : 'send'}" class="w-4 h-4"></i></button>
        <button type="button" onclick="moveBlogPost(${idx}, -1)" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed" ${idx === 0 ? 'disabled' : ''} title="تحريك لأعلى" aria-label="تحريك المقال لأعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
        <button type="button" onclick="moveBlogPost(${idx}, 1)" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed" ${idx === blogPosts.length - 1 ? 'disabled' : ''} title="تحريك لأسفل" aria-label="تحريك المقال لأسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
        <button type="button" onclick="deleteBlogPost('${escapeAttr(post.id)}')" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف المقال" aria-label="حذف المقال"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        <button type="button" onclick="openBlogPostEditor('${escapeAttr(post.id)}')" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-primary-100 bg-primary-50 text-primary text-xs font-medium hover:bg-primary-100 flex items-center gap-1.5"><i data-lucide="pencil" class="w-3.5 h-3.5"></i> تعديل</button>
      </div>
    </article>`;
  }).join('');

  const pagination = totalPages > 1 ? `<nav class="flex flex-wrap items-center justify-between gap-2 pt-3" aria-label="ترقيم صفحات المقالات">
    <div class="text-xs text-ink-tertiary">عرض ${formatNumber((st.page - 1) * perPage + 1)}–${formatNumber(Math.min(st.page * perPage, items.length))} من ${formatNumber(items.length)} مقال</div>
    <div class="flex items-center gap-1.5">
      <button type="button" onclick="gotoBlogPage(${st.page - 1})" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1" ${st.page <= 1 ? 'disabled' : ''}><i data-lucide="chevron-right" class="w-4 h-4"></i> السابق</button>
      ${Array.from({ length: totalPages }, (_, i) => i + 1).map(n => `<button type="button" onclick="gotoBlogPage(${n})" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border text-xs font-medium ${n === st.page ? 'bg-primary text-white border-primary' : 'border-gray-300 bg-white text-ink-secondary hover:border-primary hover:text-primary'}" ${n === st.page ? 'aria-current="page"' : ''} aria-label="الصفحة ${n}">${n}</button>`).join('')}
      <button type="button" onclick="gotoBlogPage(${st.page + 1})" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1" ${st.page >= totalPages ? 'disabled' : ''}>التالي <i data-lucide="chevron-left" class="w-4 h-4"></i></button>
    </div>
  </nav>` : `<div class="text-xs text-ink-tertiary pt-2">عرض ${formatNumber(items.length)} ${hasFilter ? 'نتيجة' : 'مقال'}</div>`;

  container.innerHTML = `<div class="space-y-3">${cards}</div>${pagination}`;
  refreshIcons();
}

function openBlogPostEditor(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;
  openItemEditor({
    item: post,
    schema: blogPostSchema,
    title: post.title?.ar || postId,
    subtitle: `/${post.slug || postId}`,
    validate: (data) => {
      const errs = {};
      const slug = String(data.slug || '').trim().toLowerCase();
      if (slug && blogPosts.some(p => p.id !== post.id && String(p.slug || '').toLowerCase() === slug)) {
        errs.slug = 'هذا الرابط (Slug) مستخدم في مقال آخر — اختر رابطاً مختلفاً';
      }
      return errs;
    },
    onSave: () => {
      logChange('مقال', post.title?.ar || postId, 'تعديل مقال', '', '');
      saveAll();
      closeEditorDrawer(true);
      if (document.getElementById('blogTemplateList')) renderBlogList();
      showToast(`تم حفظ «${post.title?.ar}»`, { actionLabel: 'عرض', onAction: () => navigate('/blog-template') });
    },
  });
}

function toggleBlogPostPublish(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;
  post.published = post.published === false;
  saveAll();
  logChange('مقال', post.title?.ar || postId, post.published ? 'نشر مقال' : 'تحويل لمسودة', '', '');
  if (document.getElementById('blogTemplateList')) renderBlogList();
  showToast(post.published ? `تم نشر «${post.title?.ar}»` : `تم تحويل «${post.title?.ar}» إلى مسودة`);
}

/* Legacy alias kept for any external caller: now routes to the dedicated create page instead of auto-creating an article */
function addNewBlogPost() {
  navigate('/blog-template/new');
}

function moveBlogPost(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= blogPosts.length) return;
  [blogPosts[idx], blogPosts[newIdx]] = [blogPosts[newIdx], blogPosts[idx]];
  saveAll();
  if (document.getElementById('blogTemplateList')) renderBlogList();
}

async function deleteBlogPost(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;
  const ok = await confirmDialog({
    title: 'حذف المقال',
    message: `سيتم حذف "${post.title?.ar || postId}" نهائياً. هل تريد المتابعة؟`,
    confirmLabel: 'حذف المقال',
    cancelLabel: 'إلغاء',
    danger: true,
  });
  if (!ok) return;
  blogPosts.splice(blogPosts.indexOf(post), 1);
  saveAll();
  logChange('مقال', post.title?.ar || postId, 'حذف مقال', post.title?.ar || '', '');
  if (document.getElementById('blogTemplateList')) renderBlogList();
  showToast(`تم حذف «${post.title?.ar || postId}»`);
}

/* =========================================================
   ARTICLE CREATE PAGE — #/blog-template/new
   نموذج كامل بأقسام + تحقق + حماية من فقدان التعديلات + معاينة حية
========================================================= */

window.__articleDraft = null;

function articleBlankData() {
  return {
    title: { ar: '', en: '' },
    slug: '',
    excerpt: { ar: '', en: '' },
    cover: '',
    content: { ar: '', en: '' },
    author: { ar: 'فريق رانكو بيلد', en: 'RANKO BUILD Team' },
    category: { ar: '', en: '' },
    publishedAt: new Date().toISOString().slice(0, 10),
    seo: { title: { ar: '', en: '' }, description: { ar: '', en: '' }, keywords: { ar: '', en: '' }, noindex: false },
  };
}

function articleIsDirty() {
  const st = window.__articleDraft;
  if (!st || !st.initial) return false;
  return JSON.stringify(st.data) !== JSON.stringify(st.initial);
}

function articleSlugify(val) {
  return String(val || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 80);
}

function articleSection(icon, title, desc, body) {
  return `<section class="ui-card p-4 md:p-6">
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

function renderArticleCreatePage() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="mb-4 md:mb-5">
      <a href="#/blog-template" onclick="articleCancelLink(event)" class="touch-target inline-flex items-center gap-1 text-xs text-ink-tertiary hover:text-primary mb-2 py-1">
        <i data-lucide="chevron-right" class="w-4 h-4"></i> رجوع إلى المقالات
      </a>
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="min-w-0">
          <h1 class="text-xl md:text-2xl font-bold text-ink">مقال جديد</h1>
          <p class="text-xs md:text-sm text-ink-tertiary mt-1">املأ بيانات المقال ثم احفظه كمسودة أو انشره. لا يُحفظ أي شيء قبل الضغط على «حفظ».</p>
        </div>
        <button type="button" onclick="openArticlePreview()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 flex-shrink-0">
          <i data-lucide="eye" class="w-4 h-4"></i> معاينة المقال
        </button>
      </div>
    </div>
    <div id="articleFormRoot"></div>
  </div>`;
}

function initArticleCreatePage() {
  window.__articleDraft = {
    data: articleBlankData(),
    initial: null,
    errors: {},
    saving: null,
    slugTouched: false,
  };
  window.__articleDraft.initial = JSON.parse(JSON.stringify(window.__articleDraft.data));
  renderArticleForm();
  window.__routeGuard = {
    active: true,
    fromHash: '/blog-template/new',
    isDirty: () => articleIsDirty(),
    confirm: () => confirmDialog({
      title: 'توجد تغييرات غير محفوظة',
      message: 'هل تريد مغادرة صفحة المقال وفقدان ما كتبته؟ يمكنك البقاء وحفظه كمسودة أولاً.',
      confirmLabel: 'مغادرة بدون حفظ',
      cancelLabel: 'متابعة الكتابة',
      danger: true,
    }),
  };
}

function renderArticleForm() {
  const root = document.getElementById('articleFormRoot');
  const st = window.__articleDraft;
  if (!root || !st) return;
  const d = st.data;
  const e = st.errors || {};

  const basicBody = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix: 'art', path: 'title.ar', label: 'عنوان المقال (عربي)', lang: 'ar', value: d.title.ar, required: true, maxLength: 90, placeholder: 'مثال: دليل صيانة المكيفات في فصل الصيف', error: e['title.ar'], help: 'العنوان الرئيسي كما سيظهر في صفحة المقال وقائمة المدونة.' })}
    ${ffInput({ prefix: 'art', path: 'title.en', label: 'Article title (English)', lang: 'en', value: d.title.en, maxLength: 100, placeholder: 'HVAC Summer Maintenance Guide', error: e['title.en'], help: 'اختياري — يُستخدم في النسخة الإنجليزية ولتوليد الرابط تلقائياً.' })}
    <div class="md:col-span-2">
      ${ffInput({ prefix: 'art', path: 'slug', label: 'الرابط (Slug)', value: d.slug, required: true, dir: 'ltr', placeholder: 'hvac-summer-maintenance-guide', error: e.slug, help: 'الجزء الأخير من رابط المقال: أحرف إنجليزية صغيرة وأرقام وشرطات فقط، ويجب ألا يتكرر مع مقال آخر. يتولّد تلقائياً من العنوان الإنجليزي ويمكنك تعديله.' })}
    </div>
    ${ffInput({ prefix: 'art', path: 'category.ar', label: 'التصنيف (عربي)', lang: 'ar', value: d.category.ar, placeholder: 'مثال: أدلة', error: e['category.ar'], optional: true })}
    ${ffInput({ prefix: 'art', path: 'category.en', label: 'Category (English)', lang: 'en', value: d.category.en, placeholder: 'Guides', error: e['category.en'], optional: true })}
    ${ffInput({ prefix: 'art', path: 'author.ar', label: 'الكاتب (عربي)', lang: 'ar', value: d.author.ar, placeholder: 'فريق رانكو بيلد', error: e['author.ar'] })}
    ${ffInput({ prefix: 'art', path: 'author.en', label: 'Author (English)', lang: 'en', value: d.author.en, placeholder: 'RANKO BUILD Team', error: e['author.en'] })}
    ${ffInput({ prefix: 'art', path: 'publishedAt', label: 'تاريخ النشر', type: 'date', value: d.publishedAt, required: true, error: e.publishedAt, help: 'التاريخ الذي سيظهر بجانب المقال. الصيغة: سنة-شهر-يوم.' })}
  </div>`;

  const excerptBody = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix: 'art', path: 'excerpt.ar', label: 'ملخص قصير (عربي)', lang: 'ar', type: 'textarea', rows: 3, value: d.excerpt.ar, maxLength: 220, error: e['excerpt.ar'], help: 'يظهر تحت العنوان في قائمة المقالات وفي بطاقة المشاركة الاجتماعية.', optional: true })}
    ${ffInput({ prefix: 'art', path: 'excerpt.en', label: 'Short excerpt (English)', lang: 'en', type: 'textarea', rows: 3, value: d.excerpt.en, maxLength: 220, error: e['excerpt.en'], optional: true })}
  </div>`;

  const contentBody = `<div class="space-y-1">
    ${ffInput({ prefix: 'art', path: 'content.ar', label: 'محتوى المقال (عربي)', lang: 'ar', type: 'textarea', rows: 12, value: d.content.ar, required: true, error: e['content.ar'], help: 'اترك سطراً فارغاً بين الفقرات. المحتوى العربي مطلوب قبل النشر، ويمكن حفظ مسودة بدونه.' })}
    ${ffInput({ prefix: 'art', path: 'content.en', label: 'Article content (English)', lang: 'en', type: 'textarea', rows: 10, value: d.content.en, error: e['content.en'], help: 'اختياري — النسخة الإنجليزية من نص المقال.', optional: true })}
  </div>`;

  const coverBody = ffImagePickerField({
    prefix: 'art',
    path: 'cover',
    label: 'صورة غلاف المقال',
    value: d.cover,
    error: e.cover,
    help: 'المقاس المفضل 1600×900 بكسل. اختر صورة من المكتبة أو ارفع صورة جديدة (حتى 500KB).',
    pickAction: 'articlePickCover()',
    removeAction: 'articleRemoveCover()',
  });

  const seoBody = `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
    ${ffInput({ prefix: 'art', path: 'seo.title.ar', label: 'عنوان SEO (عربي)', lang: 'ar', value: d.seo.title.ar, maxLength: 60, placeholder: 'دليل صيانة المكيفات | رانكو بيلد', error: e['seo.title.ar'], help: 'الحد الموصى به 60 حرفاً. إن تركته فارغاً نستخدم عنوان المقال.', optional: true })}
    ${ffInput({ prefix: 'art', path: 'seo.title.en', label: 'SEO title (English)', lang: 'en', value: d.seo.title.en, maxLength: 60, placeholder: 'HVAC Maintenance Guide | RANKO BUILD', error: e['seo.title.en'], optional: true })}
    ${ffInput({ prefix: 'art', path: 'seo.description.ar', label: 'وصف SEO (عربي)', lang: 'ar', type: 'textarea', rows: 2, value: d.seo.description.ar, maxLength: 160, error: e['seo.description.ar'], help: 'الحد الموصى به 160 حرفاً. إن تركته فارغاً نستخدم الملخص.', optional: true })}
    ${ffInput({ prefix: 'art', path: 'seo.description.en', label: 'SEO description (English)', lang: 'en', type: 'textarea', rows: 2, value: d.seo.description.en, maxLength: 160, error: e['seo.description.en'], optional: true })}
    ${ffInput({ prefix: 'art', path: 'seo.keywords.ar', label: 'الكلمات المفتاحية (عربي)', lang: 'ar', value: d.seo.keywords.ar, placeholder: 'تكييف, صيانة مكيفات, رانكو بيلد', error: e['seo.keywords.ar'], help: 'كلمات مفصولة بفواصل.', optional: true })}
    ${ffInput({ prefix: 'art', path: 'seo.keywords.en', label: 'Keywords (English)', lang: 'en', value: d.seo.keywords.en, placeholder: 'HVAC, AC maintenance', error: e['seo.keywords.en'], optional: true })}
  </div>
  <div class="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 mb-4">
    <div class="min-w-0">
      <label for="ff-art-seo-noindex" class="text-sm font-medium text-ink cursor-pointer">منع الظهور في محركات البحث (noindex)</label>
      <p class="text-[11px] text-ink-tertiary mt-0.5">فعّل الخيار إذا كان المقال غير جاهز للظهور في نتائج Google.</p>
    </div>
    <span class="ui-switch flex-shrink-0">
      <input type="checkbox" id="ff-art-seo-noindex" data-ff-path="seo.noindex" ${d.seo.noindex ? 'checked' : ''}>
      <span class="ui-switch-track" aria-hidden="true"></span>
    </span>
  </div>
  <div id="articleSeoPreview"></div>`;

  root.innerHTML = `<form id="articleCreateForm" novalidate>
    <div class="article-action-bar ui-card px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0" aria-live="polite">
        <span id="articleDirtyNote" class="hidden items-center gap-1.5 text-xs font-medium text-warning whitespace-nowrap"><span class="w-2 h-2 rounded-full bg-warning inline-block"></span> تغييرات غير محفوظة</span>
        <span id="articleCleanNote" class="inline-flex items-center gap-1.5 text-xs font-medium text-success"><i data-lucide="check-circle-2" class="w-4 h-4"></i> لا توجد تغييرات بعد</span>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button type="button" onclick="cancelArticleCreate()" id="articleCancelBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary disabled:opacity-60">إلغاء</button>
        <button type="button" onclick="saveArticleCreate('draft')" id="articleSaveDraftBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg border border-primary bg-white text-primary text-sm font-medium hover:bg-primary-50 flex items-center gap-2 disabled:opacity-70 disabled:cursor-wait">
          <span class="btn-spinner btn-spinner-dark hidden" aria-hidden="true"></span>
          <i data-lucide="save" class="w-4 h-4"></i>
          <span id="articleSaveDraftLabel">حفظ كمسودة</span>
        </button>
        <button type="button" onclick="saveArticleCreate('publish')" id="articlePublishBtn" class="touch-target h-11 md:h-9 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-wait">
          <span class="btn-spinner hidden" aria-hidden="true"></span>
          <i data-lucide="send" class="w-4 h-4"></i>
          <span id="articlePublishLabel">نشر المقال</span>
        </button>
      </div>
    </div>

    <div id="articleErrorSummary">${ffErrorSummary(e)}</div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-8 space-y-4">
        ${articleSection('file-text', 'المعلومات الأساسية', 'العنوان والرابط والتصنيف والكاتب وتاريخ النشر.', basicBody)}
        ${articleSection('align-right', 'ملخص المقال', 'سطران أو ثلاثة تشرح فكرة المقال وتظهر في القوائم والمشاركة.', excerptBody)}
        ${articleSection('pen-line', 'محتوى المقال', 'النص الكامل. الحقول العربية أساسية، والإنجليزية اختيارية.', contentBody)}
        ${articleSection('image', 'صورة الغلاف', 'صورة رئيسية تظهر أعلى المقال وفي بطاقات القوائم.', coverBody)}
        ${articleSection('search', 'تحسين محركات البحث (SEO)', 'عنوان ووصف وكلمات مفتاحية لنتائج البحث. كلها اختيارية مع قيم افتراضية تلقائية.', seoBody)}
      </div>
      <aside class="lg:col-span-4">
        <div class="lg:sticky lg:top-24 space-y-4">
          <div id="articlePreviewPane"></div>
          <div id="articleChecklist"></div>
        </div>
      </aside>
    </div>
  </form>`;

  const form = document.getElementById('articleCreateForm');
  ffBind(form, () => window.__articleDraft.data, (path, val) => {
    const cur = window.__articleDraft;
    if (!cur) return;
    if (path === 'slug') cur.slugTouched = true;
    if (path === 'title.en' && !cur.slugTouched) {
      const slug = articleSlugify(val);
      cur.data.slug = slug;
      const slugInput = form.querySelector('[data-ff-path="slug"]');
      if (slugInput) slugInput.value = slug;
      delete cur.errors.slug;
    }
    if (cur.errors) {
      delete cur.errors[path];
      const summaryEl = document.getElementById('articleErrorSummary');
      if (summaryEl && Object.keys(cur.errors).length === 0) summaryEl.innerHTML = '';
    }
    updateArticleLiveRegions();
  });
  form.addEventListener('submit', evt => {
    evt.preventDefault();
    saveArticleCreate('publish');
  });
  updateArticleLiveRegions();
  updateArticleActionState();
  refreshIcons();
}

function updateArticleActionState() {
  const st = window.__articleDraft;
  if (!st) return;
  const saving = st.saving;
  const draftBtn = document.getElementById('articleSaveDraftBtn');
  const pubBtn = document.getElementById('articlePublishBtn');
  const cancelBtn = document.getElementById('articleCancelBtn');
  const draftLabel = document.getElementById('articleSaveDraftLabel');
  const pubLabel = document.getElementById('articlePublishLabel');
  if (draftBtn) {
    draftBtn.disabled = !!saving;
    const sp = draftBtn.querySelector('.btn-spinner');
    if (sp) sp.classList.toggle('hidden', saving !== 'draft');
  }
  if (pubBtn) {
    pubBtn.disabled = !!saving;
    const sp = pubBtn.querySelector('.btn-spinner');
    if (sp) sp.classList.toggle('hidden', saving !== 'publish');
  }
  if (cancelBtn) cancelBtn.disabled = !!saving;
  if (draftLabel) draftLabel.textContent = saving === 'draft' ? 'جارٍ حفظ المسودة...' : 'حفظ كمسودة';
  if (pubLabel) pubLabel.textContent = saving === 'publish' ? 'جارٍ نشر المقال...' : 'نشر المقال';
  const arLive = document.querySelector('.article-action-bar [aria-live]');
  if (arLive && saving) arLive.setAttribute('aria-busy', 'true');
  else if (arLive) arLive.removeAttribute('aria-busy');
}

function updateArticleLiveRegions() {
  const st = window.__articleDraft;
  if (!st) return;
  const d = st.data;
  const previewPane = document.getElementById('articlePreviewPane');
  if (previewPane) previewPane.innerHTML = renderArticlePreviewCard(d);
  const checklist = document.getElementById('articleChecklist');
  if (checklist) checklist.innerHTML = renderArticleChecklist(d);
  const seoPreview = document.getElementById('articleSeoPreview');
  if (seoPreview) seoPreview.innerHTML = renderArticleSeoPreview(d);
  const dirty = articleIsDirty();
  const dn = document.getElementById('articleDirtyNote');
  const cn = document.getElementById('articleCleanNote');
  if (dn) { dn.classList.toggle('hidden', !dirty); dn.classList.toggle('inline-flex', dirty); }
  if (cn) { cn.classList.toggle('hidden', dirty); cn.classList.toggle('inline-flex', !dirty); }
  if (document.getElementById('articlePreviewModal')) renderArticlePreviewModalContent();
  refreshIcons();
}

function renderArticlePreviewCard(d) {
  const title = (d.title?.ar || '').trim() || 'عنوان المقال سيظهر هنا';
  const hasTitle = !!(d.title?.ar || '').trim();
  const fallbackExcerpt = (d.content?.ar || '').trim().split(/\n+/)[0]?.slice(0, 150) || '';
  const excerpt = (d.excerpt?.ar || '').trim() || fallbackExcerpt || 'اكتب ملخصاً قصيراً ليظهر هنا...';
  const category = (d.category?.ar || '').trim() || 'بدون تصنيف';
  const author = (d.author?.ar || '').trim();
  return `<div class="ui-card overflow-hidden">
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-100">
      <div class="text-xs font-bold text-ink-secondary flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i> المعاينة الحية</div>
      <span class="ui-chip ui-chip-warning">مسودة جديدة</span>
    </div>
    <div class="aspect-[16/9] bg-gray-100">
      ${d.cover ? imgTag(d.cover, title, 'w-full h-full object-cover', title) : `<div class="w-full h-full flex flex-col items-center justify-center text-ink-tertiary gap-1"><i data-lucide="image" class="w-7 h-7"></i><span class="text-[11px]">لا توجد صورة غلاف</span></div>`}
    </div>
    <div class="p-4">
      <div class="flex items-center gap-2 flex-wrap mb-2">
        <span class="ui-chip">${escapeHtml(category)}</span>
        ${d.publishedAt ? `<span class="text-[11px] text-ink-tertiary" dir="ltr">${escapeHtml(d.publishedAt)}</span>` : ''}
      </div>
      <h3 class="font-bold leading-snug ${hasTitle ? 'text-ink' : 'text-ink-tertiary'}">${escapeHtml(title)}</h3>
      <p class="text-xs text-ink-secondary mt-2 leading-relaxed">${escapeHtml(excerpt)}</p>
      <div class="text-[11px] text-ink-quaternary mt-3 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <span class="font-mono truncate" dir="ltr">/${escapeHtml((d.slug || 'your-article-slug').trim())}</span>
        ${author ? `<span class="inline-flex items-center gap-1 whitespace-nowrap"><i data-lucide="user" class="w-3 h-3"></i> ${escapeHtml(author)}</span>` : ''}
      </div>
    </div>
  </div>`;
}

function renderArticleChecklist(d) {
  const slug = (d.slug || '').trim();
  const slugOk = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && !blogPosts.some(p => String(p.slug || '').toLowerCase() === slug.toLowerCase());
  const items = [
    { ok: !!(d.title?.ar || '').trim(), label: 'عنوان المقال بالعربية' },
    { ok: slugOk, label: 'رابط (Slug) صحيح وغير مكرر' },
    { ok: !!(d.excerpt?.ar || '').trim(), label: 'ملخص قصير (يُنصح به)' },
    { ok: !!(d.content?.ar || '').trim(), label: 'محتوى المقال بالعربية (مطلوب للنشر)' },
    { ok: !!d.cover, label: 'صورة الغلاف (يُنصح بها)' },
  ];
  const done = items.filter(i => i.ok).length;
  return `<div class="ui-card p-4">
    <div class="flex items-center justify-between mb-3">
      <div class="text-xs font-bold text-ink-secondary flex items-center gap-1.5"><i data-lucide="list-checks" class="w-3.5 h-3.5"></i> جاهزية المقال</div>
      <span class="text-[11px] text-ink-tertiary">${formatNumber(done)} / ${formatNumber(items.length)}</span>
    </div>
    <ul class="space-y-2.5">
      ${items.map(it => `<li class="flex items-start gap-2 text-xs ${it.ok ? 'text-ink' : 'text-ink-tertiary'}">
        <i data-lucide="${it.ok ? 'check-circle-2' : 'circle'}" class="w-4 h-4 flex-shrink-0 mt-0.5 ${it.ok ? 'text-success' : 'text-gray-300'}"></i>
        <span>${escapeHtml(it.label)}</span>
      </li>`).join('')}
    </ul>
  </div>`;
}

function renderArticleSeoPreview(d) {
  const titleAr = (d.seo?.title?.ar || '').trim() || (d.title?.ar || '').trim() || 'عنوان المقال في نتائج البحث';
  const descAr = (d.seo?.description?.ar || '').trim() || (d.excerpt?.ar || '').trim() || 'وصف مختصر يظهر أسفل العنوان في نتائج البحث.';
  const slug = (d.slug || '').trim();
  const noindex = !!d.seo?.noindex;
  return `<div class="rounded-xl border border-gray-200 bg-white p-4">
    <div class="flex items-center justify-between gap-2 flex-wrap mb-3">
      <div class="text-xs font-bold text-ink-secondary flex items-center gap-1.5"><i data-lucide="search" class="w-3.5 h-3.5"></i> نتيجة البحث التقريبية</div>
      ${noindex ? `<span class="ui-chip ui-chip-warning">لن يظهر في Google</span>` : `<span class="ui-chip ui-chip-success">مهيّأ للفهرسة</span>`}
    </div>
    <div class="flex items-center gap-2.5 mb-2">
      <div class="w-7 h-7 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0"><i data-lucide="globe" class="w-3.5 h-3.5 text-primary"></i></div>
      <div class="min-w-0">
        <div class="text-[11px] text-ink-secondary truncate">رانكو بيلد</div>
        <div class="text-[11px] text-ink-tertiary truncate" dir="ltr">rankobuild.com/blog/${escapeHtml(slug || 'slug')}</div>
      </div>
    </div>
    <div class="text-[17px] font-medium text-primary leading-snug line-clamp-2">${escapeHtml(titleAr)}</div>
    <div class="text-[13px] text-ink-secondary leading-relaxed line-clamp-2 mt-1">${escapeHtml(descAr)}</div>
  </div>`;
}

function validateArticleDraft(mode) {
  const st = window.__articleDraft;
  const d = st.data;
  const errors = {};
  const titleAr = (d.title?.ar || '').trim();
  if (!titleAr) errors['title.ar'] = 'أدخل عنوان المقال بالعربية';
  const slug = (d.slug || '').trim().toLowerCase();
  if (!slug) errors.slug = 'أدخل رابط المقال (Slug)';
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = 'الرابط يقبل الحروف الإنجليزية الصغيرة والأرقام والشرطات فقط (مثال: hvac-guide-2026)';
  else if (blogPosts.some(p => String(p.slug || '').toLowerCase() === slug)) errors.slug = 'هذا الرابط (Slug) مستخدم في مقال آخر — اختر رابطاً مختلفاً';
  const date = (d.publishedAt || '').trim();
  if (!date) errors.publishedAt = 'أدخل تاريخ النشر';
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date + 'T00:00:00').getTime())) errors.publishedAt = 'أدخل تاريخاً صحيحاً بصيغة YYYY-MM-DD';
  if (mode === 'publish' && !(d.content?.ar || '').trim()) {
    errors['content.ar'] = 'اكتب محتوى المقال بالعربية قبل النشر — أو احفظه كمسودة ثم أكمله لاحقاً';
  }
  return errors;
}

async function saveArticleCreate(mode) {
  const st = window.__articleDraft;
  if (!st || st.saving) return;
  const errors = validateArticleDraft(mode);
  st.errors = errors;
  if (Object.keys(errors).length) {
    renderArticleForm();
    setTimeout(() => ffScrollToFirstError(document.getElementById('articleCreateForm'), errors), 30);
    showToast('تعذّر الحفظ — راجع الحقول المطلوبة');
    return;
  }
  st.saving = mode;
  updateArticleActionState();
  await new Promise(resolve => setTimeout(resolve, 320));
  if (!window.__articleDraft) return;
  const d = st.data;
  const slug = d.slug.trim().toLowerCase();
  const titleAr = d.title.ar.trim();
  const titleEn = (d.title.en || '').trim() || titleAr;
  const excerptAr = (d.excerpt.ar || '').trim();
  const excerptEn = (d.excerpt.en || '').trim();
  const contentAr = (d.content.ar || '').trim();
  const contentEn = (d.content.en || '').trim();
  const post = {
    id: 'post-' + Date.now(),
    order: blogPosts.length + 1,
    published: mode === 'publish',
    title: { ar: titleAr, en: titleEn },
    slug,
    excerpt: { ar: excerptAr, en: excerptEn },
    cover: d.cover || '',
    content: { ar: contentAr, en: contentEn },
    author: {
      ar: (d.author.ar || '').trim() || 'فريق رانكو بيلد',
      en: (d.author.en || '').trim() || 'RANKO BUILD Team',
    },
    publishedAt: d.publishedAt,
    category: { ar: (d.category.ar || '').trim(), en: (d.category.en || '').trim() },
    seo: {
      title: {
        ar: (d.seo.title?.ar || '').trim() || `${titleAr} | رانكو بيلد`,
        en: (d.seo.title?.en || '').trim() || `${titleEn} | RANKO BUILD`,
      },
      description: {
        ar: (d.seo.description?.ar || '').trim() || excerptAr || contentAr.slice(0, 160),
        en: (d.seo.description?.en || '').trim() || excerptEn,
      },
      keywords: {
        ar: (d.seo.keywords?.ar || '').trim(),
        en: (d.seo.keywords?.en || '').trim(),
      },
      noindex: !!d.seo.noindex,
    },
  };
  blogPosts.push(post);
  if (!saveAll()) {
    blogPosts.pop();
    st.saving = null;
    updateArticleActionState();
    showToast('تعذّر الحفظ — تحقق من مساحة التخزين في المتصفح');
    return;
  }
  logChange('مقال', titleAr, mode === 'publish' ? 'نشر مقال جديد' : 'إضافة مقال (مسودة)', '', post.slug);
  window.__routeGuard = null;
  window.__articleDraft = null;
  showToast(mode === 'publish' ? `تم نشر «${titleAr}» بنجاح` : `تم حفظ مسودة «${titleAr}»`);
  navigate('/blog-template');
}

function articleCancelLink(e) {
  if (e) e.preventDefault();
  cancelArticleCreate();
}

async function cancelArticleCreate() {
  const st = window.__articleDraft;
  if (!st) { navigate('/blog-template'); return; }
  if (st.saving) return;
  if (articleIsDirty()) {
    const ok = await confirmDialog({
      title: 'التغييرات غير محفوظة',
      message: 'هل تريد إلغاء إنشاء المقال وفقدان ما كتبته؟',
      confirmLabel: 'إلغاء المقال',
      cancelLabel: 'متابعة الكتابة',
      danger: true,
    });
    if (!ok) return;
  }
  window.__routeGuard = null;
  window.__articleDraft = null;
  navigate('/blog-template');
}

function articlePickCover() {
  const st = window.__articleDraft;
  if (!st) return;
  openImagePicker(null, st.data.cover || '', (url) => {
    if (!window.__articleDraft) return;
    st.data.cover = url;
    delete st.errors.cover;
    renderArticleForm();
    setTimeout(() => { const el = document.querySelector('#articleCreateForm [data-ff-path="cover"]'); if (el) { try { el.scrollIntoView({ block: 'center' }); } catch (_) {} } }, 30);
  });
}

function articleRemoveCover() {
  const st = window.__articleDraft;
  if (!st) return;
  st.data.cover = '';
  delete st.errors.cover;
  renderArticleForm();
}

function openArticlePreview() {
  const st = window.__articleDraft;
  if (!st || document.getElementById('articlePreviewModal')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-4" id="articlePreviewModal">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="articlePreviewModalPanel" class="relative bg-white rounded-none md:rounded-xl shadow-2xl w-full md:max-w-3xl max-h-full md:max-h-[90vh] flex flex-col fade-in">
        <div class="h-14 md:h-16 flex items-center justify-between px-5 md:px-6 border-b border-gray-200 flex-shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center flex-shrink-0"><i data-lucide="eye" class="w-4 h-4"></i></div>
            <div class="min-w-0">
              <div id="articlePreviewTitle" class="font-bold text-ink truncate">معاينة المقال</div>
              <div class="text-[11px] text-ink-quaternary truncate">كما سيظهر للزوار — معاينة فقط بدون حفظ</div>
            </div>
          </div>
          <button type="button" id="articlePreviewCloseBtn" onclick="closeArticlePreview()" class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-secondary flex-shrink-0" aria-label="إغلاق المعاينة"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 md:p-8" id="articlePreviewBody"></div>
      </div>
    </div>`);
  renderArticlePreviewModalContent();
  refreshIcons();
  OverlayManager.open({
    id: 'articlePreviewModal',
    type: 'dialog',
    root: document.getElementById('articlePreviewModal'),
    panel: document.getElementById('articlePreviewModalPanel'),
    labelledBy: 'articlePreviewTitle',
    initialFocus: '#articlePreviewCloseBtn',
    dismissible: true,
    closeOnBackdrop: true,
    onClose: () => {
      const el = document.getElementById('articlePreviewModal');
      if (el) el.remove();
    },
  });
}

function renderArticlePreviewModalContent() {
  const body = document.getElementById('articlePreviewBody');
  const st = window.__articleDraft;
  if (!body || !st) return;
  const d = st.data;
  const title = (d.title?.ar || '').trim() || 'عنوان المقال';
  const titleEn = (d.title?.en || '').trim();
  const excerpt = (d.excerpt?.ar || '').trim();
  const content = (d.content?.ar || '').trim();
  const category = (d.category?.ar || '').trim();
  const author = (d.author?.ar || '').trim();
  const cover = d.cover || '';
  const paragraphs = content
    ? content.split(/\n{2,}/).map(p => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`).join('')
    : '<p class="text-ink-tertiary">لم يُكتب محتوى المقال بعد.</p>';
  body.innerHTML = `<article class="article-preview">
    ${cover ? `<div class="rounded-xl overflow-hidden mb-5 aspect-[16/9] bg-gray-100">${imgTag(cover, title, 'w-full h-full object-cover', title)}</div>` : ''}
    <div class="flex items-center gap-2 flex-wrap text-[11px] text-ink-tertiary mb-2">
      ${category ? `<span class="ui-chip">${escapeHtml(category)}</span>` : ''}
      ${d.publishedAt ? `<span dir="ltr">${escapeHtml(d.publishedAt)}</span>` : ''}
      ${author ? `<span>${escapeHtml(author)}</span>` : ''}
      ${d.seo?.noindex ? '<span class="ui-chip ui-chip-warning">noindex</span>' : ''}
    </div>
    <h1>${escapeHtml(title)}</h1>
    ${titleEn ? `<div class="text-sm text-ink-tertiary mt-1" dir="ltr">${escapeHtml(titleEn)}</div>` : ''}
    ${excerpt ? `<p class="mt-4 text-base font-medium text-ink-secondary">${escapeHtml(excerpt)}</p>` : ''}
    <div class="mt-5">${paragraphs}</div>
  </article>`;
}

function closeArticlePreview() {
  if (window.OverlayManager && OverlayManager.isOpen('articlePreviewModal')) {
    OverlayManager.close('articlePreviewModal');
    return;
  }
  const el = document.getElementById('articlePreviewModal');
  if (el) el.remove();
}
