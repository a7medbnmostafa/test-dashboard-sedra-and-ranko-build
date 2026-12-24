/* =========================================================
   PAGE — PRODUCT CATEGORIES
========================================================= */

Pages.productCategories = function() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">فئات المنتجات</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(productCategories.length)} فئة</p>
      </div>
      <button onclick="openCategoryEditor(null)" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
        <i data-lucide="plus" class="w-4 h-4"></i> فئة جديدة
      </button>
    </div>
    ${productCategories.length === 0 ? renderEmptyState({
      icon:'folder', title:'لا توجد فئات', description:'ابدأ بإضافة فئة جديدة.',
      actionLabel:'فئة جديدة', onAction:'openCategoryEditor(null)'
    }) : `
      <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
        <div class="hidden md:block">
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th style="width:50px">#</th><th>الاسم</th><th>Slug</th><th>الترتيب</th><th style="width:150px"></th></tr></thead>
              <tbody>
                ${productCategories.map((c, i) => `
                  <tr>
                    <td><span class="w-6 h-6 rounded-full bg-primary-50 text-primary text-xs font-bold inline-flex items-center justify-center">${i + 1}</span></td>
                    <td><span class="font-medium text-ink">${escapeHtml(c.name?.ar || '—')}</span><div class="text-[11px] text-ink-quaternary">${escapeHtml(c.name?.en || '')}</div></td>
                    <td><span class="font-mono text-xs text-ink-secondary" dir="ltr">${escapeHtml(c.slug || '')}</span></td>
                    <td><span class="text-xs text-ink-tertiary">${c.order || 0}</span></td>
                    <td>
                      <div class="flex items-center justify-end gap-1.5">
                        <button onclick="moveCategory(${i}, -1)" class="w-8 h-8 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
                        <button onclick="moveCategory(${i}, 1)" class="w-8 h-8 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === productCategories.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
                        <button onclick="openCategoryEditor('${c.id}')" class="w-8 h-8 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" aria-label="تعديل"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                        <button onclick="deleteCategory('${c.id}')" class="w-8 h-8 rounded border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                      </div>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="md:hidden p-3 space-y-3">
          ${productCategories.map((c, i) => `
            <div class="rounded-lg border border-gray-200 p-3 bg-white">
              <div class="flex items-start gap-3 mb-3">
                <span class="w-7 h-7 rounded-full bg-primary-50 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">${i + 1}</span>
                <div class="flex-1 min-w-0">
                  <div class="font-bold text-ink truncate">${escapeHtml(c.name?.ar || '—')}</div>
                  <div class="text-[11px] text-ink-quaternary truncate" dir="ltr">${escapeHtml(c.slug || '')}</div>
                </div>
              </div>
              <div class="flex items-center gap-1.5 pt-3 border-t border-gray-100">
                <button onclick="moveCategory(${i}, -1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === 0 ? 'disabled' : ''} aria-label="أعلى"><i data-lucide="chevron-up" class="w-4 h-4"></i></button>
                <button onclick="moveCategory(${i}, 1)" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" ${i === productCategories.length - 1 ? 'disabled' : ''} aria-label="أسفل"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>
                <button onclick="openCategoryEditor('${c.id}')" class="touch-target flex-1 h-11 rounded-lg border border-gray-200 bg-white text-ink-secondary text-xs font-medium hover:border-primary hover:text-primary flex items-center justify-center gap-1.5"><i data-lucide="pencil" class="w-4 h-4"></i> تعديل</button>
                <button onclick="deleteCategory('${c.id}')" class="touch-target w-11 h-11 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" aria-label="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              </div>
            </div>`).join('')}
        </div>
      </div>`}
  </div>`;
};

function rerenderCategories() {
  if (state.route === '/product-categories') {
    document.getElementById('page').innerHTML = Pages.productCategories();
    refreshIcons();
  }
}

function openCategoryEditor(categoryId) {
  const isNew = !categoryId;
  const category = isNew
    ? { id:'cat-' + Date.now(), name:{ar:'فئة جديدة', en:'New Category'}, slug:'category-' + Date.now(), parentId:null, image:'', order: productCategories.length + 1, published:true }
    : productCategories.find(c => c.id === categoryId);
  if (!category) return;

  openItemEditor({
    item: category,
    schema: categorySchema,
    title: isNew ? 'فئة جديدة' : (category.name?.ar || categoryId),
    onSave: () => {
      if (isNew) {
        productCategories.push(category);
        logChange('فئة', category.name?.ar, 'إضافة فئة', '', '');
      } else {
        logChange('فئة', category.name?.ar, 'تعديل فئة', '', '');
      }
      saveAll();
      closeEditorDrawer(true);
      showToast(`تم حفظ «${category.name?.ar || 'الفئة'}»`);
      rerenderCategories();
    },
  });
}

async function deleteCategory(categoryId) {
  const c = productCategories.find(x => x.id === categoryId);
  if (!c) return;
  const usedCount = products.filter(p => p.categoryId === categoryId).length;
  if (usedCount > 0) {
    showToast(`لا يمكن الحذف — ${formatNumber(usedCount)} منتج يستخدم هذه الفئة`);
    return;
  }
  const ok = await confirmDialog({ title:'حذف الفئة', message:`حذف «${c.name?.ar || categoryId}»؟`, confirmLabel:'حذف' });
  if (!ok) return;
  productCategories.splice(productCategories.indexOf(c), 1);
  saveAll();
  logChange('فئة', c.name?.ar, 'حذف فئة', '', '');
  rerenderCategories();
  showToast(`تم حذف «${c.name?.ar}»`);
}

function moveCategory(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= productCategories.length) return;
  [productCategories[idx], productCategories[newIdx]] = [productCategories[newIdx], productCategories[idx]];
  productCategories.forEach((c, i) => c.order = i + 1);
  saveAll();
  rerenderCategories();
}