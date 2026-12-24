/* =========================================================
   PAGE — BLOG TEMPLATE (قائمة 8 مقالات + محرر كل مقال)
========================================================= */

Pages.blogTemplate = function() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">مقالات المدونة</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">تحرير محتوى المقالات الـ 8 (عنوان، غلاف، محتوى، SEO).</p>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button onclick="addNewBlogPost()" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
          <i data-lucide="plus" class="w-4 h-4"></i> مقال جديد
        </button>
        <button onclick="saveNow('تم الحفظ')" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg border border-gray-300 bg-white text-xs md:text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-2 flex-shrink-0">
          <i data-lucide="save" class="w-4 h-4"></i> حفظ الكل
        </button>
      </div>
    </div>
    <div id="blogTemplateList" class="space-y-3"></div>
  </div>`;
};

Pages.blogTemplateAfterMount = function() {
  const container = document.getElementById('blogTemplateList');
  if (!container) return;
  container.innerHTML = blogPosts.map((post, i) => {
    const published = post.published !== false;
    return `<div class="bg-white rounded-xl border border-gray-200 shadow-card p-3 md:p-4 flex flex-wrap items-center gap-3 hover:border-primary cursor-pointer" onclick="openBlogPostEditor('${post.id}')">
      <div class="img-thumb">
        ${imgTag(post.cover, post.title?.ar, '', post.title?.ar)}
      </div>
      <div class="flex-1 min-w-[200px]">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="font-bold text-ink text-sm md:text-base line-clamp-1" title="${escapeAttr(post.title?.ar || '')}">${escapeHtml(post.title?.ar || post.id)}</h3>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-medium ${published ? 'bg-success-50 text-success' : 'bg-warning-50 text-warning'}">${published ? 'منشور' : 'مسودة'}</span>
        </div>
        <p class="text-xs text-ink-tertiary line-clamp-1 mt-1" title="${escapeAttr(post.excerpt?.ar || '')}">${escapeHtml(post.excerpt?.ar || '')}</p>
        <div class="flex items-center gap-3 mt-1 text-[11px] text-ink-quaternary">
          <span>${escapeHtml(post.category?.ar || '')}</span>
          <span>·</span>
          <span>${escapeHtml(post.publishedAt || '')}</span>
          <span>·</span>
          <span class="font-mono">/${escapeHtml(post.slug || post.id)}</span>
        </div>
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 ms-auto">
        <button onclick="event.stopPropagation(); openSeoEditorItem('blog','${post.id}')" class="w-8 h-8 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="SEO" aria-label="SEO"><i data-lucide="search" class="w-3.5 h-3.5"></i></button>
        <button onclick="event.stopPropagation(); moveBlogPost(${i}, -1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-3.5 h-3.5"></i></button>
        <button onclick="event.stopPropagation(); moveBlogPost(${i}, 1)" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === blogPosts.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-3.5 h-3.5"></i></button>
        <button onclick="event.stopPropagation(); deleteBlogPost('${post.id}')" class="touch-target w-9 h-9 md:w-7 md:h-7 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        <button class="touch-target w-11 h-11 md:w-9 md:h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
      </div>
    </div>`;
  }).join('');
  refreshIcons();
};

function openBlogPostEditor(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;
  openItemEditor({
    item: post,
    schema: blogPostSchema,
    title: post.title?.ar || postId,
    subtitle: `/${post.slug || postId}`,
    onSave: () => {
      logChange('مقال', post.title?.ar || postId, 'تعديل مقال', '', '');
      saveAll();
      closeEditorDrawer(true);
      showToast(`تم حفظ «${post.title?.ar}»`, { actionLabel: 'عرض', onAction: () => navigate('/blog-template') });
    },
  });
}

function addNewBlogPost() {
  const newPost = {
    id: 'post-' + Date.now(),
    order: blogPosts.length + 1,
    published: false,
    title:{ar:'مقال جديد', en:'New Post'},
    slug:'new-post-' + Date.now(),
    excerpt:{ar:'', en:''},
    cover:'',
    content:{ar:'', en:''},
    author:{ar:'فريق رانكو بيلد', en:'RANKO BUILD Team'},
    publishedAt: new Date().toISOString().slice(0,10),
    category:{ar:'', en:''},
    seo:{ title:{ar:'',en:''}, description:{ar:'',en:''}, keywords:{ar:'',en:''}, noindex:false }
  };
  blogPosts.push(newPost);
  saveAll();
  logChange('مقال', newPost.title.ar, 'إضافة مقال', '', '');
  Pages.blogTemplateAfterMount();
  showToast('تمت إضافة مقال جديد');
}

function moveBlogPost(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= blogPosts.length) return;
  [blogPosts[idx], blogPosts[newIdx]] = [blogPosts[newIdx], blogPosts[idx]];
  saveAll();
  Pages.blogTemplateAfterMount();
}

async function deleteBlogPost(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;
  const ok = await confirmDialog({ title:'حذف المقال', message:`حذف "${post.title?.ar || postId}"؟`, confirmLabel:'حذف' });
  if (!ok) return;
  blogPosts.splice(blogPosts.indexOf(post), 1);
  saveAll();
  logChange('مقال', post.title?.ar || postId, 'حذف مقال', post.title?.ar || '', '');
  Pages.blogTemplateAfterMount();
  showToast(`تم حذف «${post.title?.ar}»`);
}