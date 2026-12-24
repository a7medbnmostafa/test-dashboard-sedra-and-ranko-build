/* =========================================================
   PAGE — PRODUCTS (grid + editor drawer)
   التوفر: stock > 0 = متوفر | stock = 0 = نفدت الكمية
========================================================= */

function getProductAvailability(p) {
  const hasStock = p && typeof p.stock === 'number' && p.stock > 0;
  return hasStock
    ? { available: true, label: 'متوفر' }
    : { available: false, label: 'نفدت الكمية' };
}

Pages.products = function() {
  return `<div class="fade-in max-w-[1280px] mx-auto">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
      <div class="min-w-0">
        <h1 class="text-xl md:text-2xl font-bold text-ink">المنتجات</h1>
        <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(products.length)} منتج — ${formatNumber(products.filter(p => getProductAvailability(p).available).length)} متوفر · ${formatNumber(products.filter(p => !getProductAvailability(p).available).length)} نفدت كميته.</p>
      </div>
      <button onclick="openProductEditor(null)" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
        <i data-lucide="plus" class="w-4 h-4"></i> منتج جديد
      </button>
    </div>
    ${products.length === 0 ? renderEmptyState({
      icon:'package', title:'لا توجد منتجات', description:'ابدأ بإضافة منتج جديد للمتجر.',
      actionLabel:'منتج جديد', onAction:'openProductEditor(null)'
    }) : `
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        ${products.map(p => renderProductCard(p)).join('')}
      </div>`}
  </div>`;
};

function renderProductCard(p) {
  const img = p.images?.[0]?.url || '';
  const avail = getProductAvailability(p);
  const isPublished = p.status === 'published';

  const availBadge = avail.available
    ? `<span class="absolute top-2 right-2 bg-success text-white text-[11px] px-2.5 py-1 rounded-full font-medium z-10 inline-flex items-center gap-1.5 shadow-sm"><span class="w-1.5 h-1.5 rounded-full bg-white"></span> متوفر</span>`
    : `<span class="absolute top-2 right-2 bg-error text-white text-[11px] px-2.5 py-1 rounded-full font-medium z-10 inline-flex items-center gap-1.5 shadow-sm"><span class="w-1.5 h-1.5 rounded-full bg-white"></span> نفدت الكمية</span>`;

  const publishBadge = isPublished ? '' : `<span class="absolute top-2 left-2 bg-gray-600 text-white text-[10px] px-2 py-0.5 rounded-full font-medium z-10">مسودة</span>`;

  const priceStr = `${formatNumber(p.price)} ${storeSettings.currency}`;
  const compareStr = p.compareAtPrice ? `<span class="line-through text-ink-quaternary text-xs">${formatNumber(p.compareAtPrice)}</span>` : '';
  const stockNum = typeof p.stock === 'number' ? p.stock : 0;

  return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
    <div class="img-frame cursor-pointer" onclick="openProductEditor('${p.id}')">
      ${imgTag(img, p.name?.ar || p.id, '', p.name?.ar || p.id)}
      ${availBadge}
      ${publishBadge}
    </div>
    <div class="p-3">
      <h3 class="font-bold text-ink text-sm line-clamp-1 cursor-pointer hover:text-primary" title="${escapeAttr(p.name?.ar || '')}" onclick="openProductEditor('${p.id}')">${escapeHtml(p.name?.ar || '—')}</h3>
      <div class="flex items-center gap-2 mt-1">
        <span class="font-bold text-primary text-sm">${priceStr}</span>
        ${compareStr}
      </div>
      <div class="flex items-center justify-between mt-2 text-xs">
        <span class="text-ink-tertiary">المخزون: <span class="font-medium ${avail.available ? 'text-ink' : 'text-error'}">${formatNumber(stockNum)}</span></span>
        <span class="text-[10px] text-ink-quaternary font-mono">${escapeHtml(p.sku || '')}</span>
      </div>
      <div class="flex items-center gap-1 mt-3 pt-3 border-t border-gray-100">
        <button onclick="openProductEditor('${p.id}')" class="touch-target flex-1 h-9 rounded-lg border border-gray-200 bg-white text-ink-secondary text-xs font-medium hover:border-primary hover:text-primary flex items-center justify-center gap-1.5" aria-label="تعديل"><i data-lucide="pencil" class="w-3.5 h-3.5"></i> تعديل</button>
        <button onclick="duplicateProduct('${p.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="نسخ المنتج" aria-label="نسخ"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
        <button onclick="deleteProduct('${p.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
      </div>
    </div>
  </div>`;
}

function rerenderProducts() {
  if (state.route === '/products') {
    document.getElementById('page').innerHTML = Pages.products();
    refreshIcons();
  }
}

function createEmptyProduct() {
  return {
    id: 'prd-' + Date.now(),
    name:{ar:'منتج جديد', en:'New Product'},
    slug:'product-' + Date.now(),
    sku:'SKU-' + Date.now(),
    shortDesc:{ar:'', en:''},
    fullDesc:{ar:'', en:''},
    categoryId: productCategories[0]?.id || null,
    price: 0, compareAtPrice: null,
    taxRate: storeSettings.taxRate || 15,
    stock: 1,
    status:'draft',
    images:[{url:'', alt:{ar:'', en:''}}],
    seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
    published:false,
    order: products.length + 1,
  };
}

function openProductEditor(productId) {
  const isNew = !productId;
  const product = isNew ? createEmptyProduct() : products.find(p => p.id === productId);
  if (!product) return;

  openItemEditor({
    item: product,
    schema: productSchema,
    title: isNew ? 'منتج جديد' : (product.name?.ar || productId),
    subtitle: isNew ? '' : (product.sku || ''),
    onSave: () => {
      if (isNew) {
        products.push(product);
        logChange('منتج', product.name?.ar, 'إضافة منتج', '', '');
      } else {
        logChange('منتج', product.name?.ar, 'تعديل منتج', '', '');
      }
      saveAll();
      closeEditorDrawer(true);
      showToast(`تم حفظ «${product.name?.ar || 'المنتج'}»`, { actionLabel:'عرض', onAction: () => navigate('/products') });
      rerenderProducts();
    },
  });
}

async function deleteProduct(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const ok = await confirmDialog({ title:'حذف المنتج', message:`حذف «${p.name?.ar || productId}»؟`, confirmLabel:'حذف' });
  if (!ok) return;
  products.splice(products.indexOf(p), 1);
  saveAll();
  logChange('منتج', p.name?.ar, 'حذف منتج', '', '');
  rerenderProducts();
  showToast(`تم حذف «${p.name?.ar}»`);
}

function duplicateProduct(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const clone = JSON.parse(JSON.stringify(p));
  clone.id = 'prd-' + Date.now();
  clone.name = { ar: (p.name?.ar || '') + ' (نسخة)', en: (p.name?.en || '') + ' (Copy)' };
  clone.slug = (p.slug || 'product') + '-copy-' + Date.now();
  clone.sku = (p.sku || 'SKU') + '-COPY-' + Date.now();
  clone.order = products.length + 1;
  clone.status = 'draft';
  clone.published = false;
  products.push(clone);
  saveAll();
  logChange('منتج', clone.name.ar, 'نسخ منتج', '', '');
  rerenderProducts();
  showToast(`تم نسخ «${p.name?.ar}»`);
}






















// /* =========================================================
//    PAGE — PRODUCTS (grid + editor drawer)
// ========================================================= */

// Pages.products = function() {
//   return `<div class="fade-in max-w-[1280px] mx-auto">
//     <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//       <div class="min-w-0">
//         <h1 class="text-xl md:text-2xl font-bold text-ink">المنتجات</h1>
//         <p class="text-xs md:text-sm text-ink-tertiary mt-1">${formatNumber(products.length)} منتج — إدارة كاملة مع الأسعار والمخزون.</p>
//       </div>
//       <button onclick="openProductEditor(null)" class="touch-target h-11 md:h-9 px-3 md:px-4 rounded-lg bg-primary text-white text-xs md:text-sm font-medium hover:bg-primary-600 flex items-center gap-2 shadow-sm flex-shrink-0">
//         <i data-lucide="plus" class="w-4 h-4"></i> منتج جديد
//       </button>
//     </div>
//     ${products.length === 0 ? renderEmptyState({
//       icon:'package', title:'لا توجد منتجات', description:'ابدأ بإضافة منتج جديد للمتجر.',
//       actionLabel:'منتج جديد', onAction:'openProductEditor(null)'
//     }) : `
//       <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
//         ${products.map(p => renderProductCard(p)).join('')}
//       </div>`}
//   </div>`;
// };

// function renderProductCard(p) {
//   const img = p.images?.[0]?.url || '';
//   const stockBadge = p.stock === 0 ? 'نفد' : (p.stock <= p.lowStockThreshold ? 'كمية منخفضة' : 'متوفر');
//   const stockColor = p.stock === 0 ? 'text-error' : (p.stock <= p.lowStockThreshold ? 'text-warning' : 'text-success');
//   const statusBadge = p.status === 'published'
//     ? `<span class="absolute top-2 right-2 bg-success text-white text-[10px] px-2 py-0.5 rounded-full font-medium z-10">منشور</span>`
//     : p.status === 'out_of_stock'
//       ? `<span class="absolute top-2 right-2 bg-error text-white text-[10px] px-2 py-0.5 rounded-full font-medium z-10">نفد</span>`
//       : `<span class="absolute top-2 right-2 bg-gray-600 text-white text-[10px] px-2 py-0.5 rounded-full font-medium z-10">مسودة</span>`;
//   const priceStr = `${formatNumber(p.price)} ${storeSettings.currency}`;
//   const compareStr = p.compareAtPrice ? `<span class="line-through text-ink-quaternary text-xs">${formatNumber(p.compareAtPrice)}</span>` : '';

//   return `<div class="group bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden hover:border-primary">
//     <div class="img-frame cursor-pointer" onclick="openProductEditor('${p.id}')">
//       ${imgTag(img, p.name?.ar || p.id, '', p.name?.ar || p.id)}
//       ${statusBadge}
//     </div>
//     <div class="p-3">
//       <h3 class="font-bold text-ink text-sm line-clamp-1 cursor-pointer hover:text-primary" title="${escapeAttr(p.name?.ar || '')}" onclick="openProductEditor('${p.id}')">${escapeHtml(p.name?.ar || '—')}</h3>
//       <div class="flex items-center gap-2 mt-1">
//         <span class="font-bold text-primary text-sm">${priceStr}</span>
//         ${compareStr}
//       </div>
//       <div class="flex items-center justify-between mt-2">
//         <span class="text-xs ${stockColor} font-medium">${stockBadge} (${formatNumber(p.stock)})</span>
//         <span class="text-[10px] text-ink-quaternary font-mono">${escapeHtml(p.sku || '')}</span>
//       </div>
//       <div class="flex items-center gap-1 mt-3 pt-3 border-t border-gray-100">
//         <button onclick="openProductEditor('${p.id}')" class="touch-target flex-1 h-9 rounded-lg border border-gray-200 bg-white text-ink-secondary text-xs font-medium hover:border-primary hover:text-primary flex items-center justify-center gap-1.5" aria-label="تعديل"><i data-lucide="pencil" class="w-3.5 h-3.5"></i> تعديل</button>
//         <button onclick="duplicateProduct('${p.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-primary hover:text-primary flex items-center justify-center" title="نسخ المنتج" aria-label="نسخ"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
//         <button onclick="deleteProduct('${p.id}')" class="touch-target w-9 h-9 rounded-lg border border-gray-200 bg-white text-ink-tertiary hover:border-error hover:text-error flex items-center justify-center" title="حذف" aria-label="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
//       </div>
//     </div>
//   </div>`;
// }

// function rerenderProducts() {
//   if (state.route === '/products') {
//     document.getElementById('page').innerHTML = Pages.products();
//     refreshIcons();
//   }
// }

// function createEmptyProduct() {
//   return {
//     id: 'prd-' + Date.now(),
//     name:{ar:'منتج جديد', en:'New Product'},
//     slug:'product-' + Date.now(),
//     sku:'SKU-' + Date.now(),
//     shortDesc:{ar:'', en:''},
//     fullDesc:{ar:'', en:''},
//     categoryId: productCategories[0]?.id || null,
//     price: 0, compareAtPrice: null,
//     taxRate: storeSettings.taxRate || 15,
//     stock: 0, lowStockThreshold: 3,
//     status:'draft',
//     images:[{url:'', alt:{ar:'', en:''}}],
//     seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
//     published:false,
//     order: products.length + 1,
//   };
// }

// function openProductEditor(productId) {
//   const isNew = !productId;
//   const product = isNew ? createEmptyProduct() : products.find(p => p.id === productId);
//   if (!product) return;

//   openItemEditor({
//     item: product,
//     schema: productSchema,
//     title: isNew ? 'منتج جديد' : (product.name?.ar || productId),
//     subtitle: isNew ? '' : (product.sku || ''),
//     onSave: () => {
//       if (isNew) {
//         products.push(product);
//         logChange('منتج', product.name?.ar, 'إضافة منتج', '', '');
//       } else {
//         logChange('منتج', product.name?.ar, 'تعديل منتج', '', '');
//       }
//       saveAll();
//       closeEditorDrawer(true);
//       showToast(`تم حفظ «${product.name?.ar || 'المنتج'}»`, { actionLabel:'عرض', onAction: () => navigate('/products') });
//       rerenderProducts();
//     },
//   });
// }

// async function deleteProduct(productId) {
//   const p = products.find(x => x.id === productId);
//   if (!p) return;
//   const ok = await confirmDialog({ title:'حذف المنتج', message:`حذف «${p.name?.ar || productId}»؟`, confirmLabel:'حذف' });
//   if (!ok) return;
//   products.splice(products.indexOf(p), 1);
//   saveAll();
//   logChange('منتج', p.name?.ar, 'حذف منتج', '', '');
//   rerenderProducts();
//   showToast(`تم حذف «${p.name?.ar}»`);
// }

// function duplicateProduct(productId) {
//   const p = products.find(x => x.id === productId);
//   if (!p) return;
//   const clone = JSON.parse(JSON.stringify(p));
//   clone.id = 'prd-' + Date.now();
//   clone.name = { ar: (p.name?.ar || '') + ' (نسخة)', en: (p.name?.en || '') + ' (Copy)' };
//   clone.slug = (p.slug || 'product') + '-copy-' + Date.now();
//   clone.sku = (p.sku || 'SKU') + '-COPY-' + Date.now();
//   clone.order = products.length + 1;
//   clone.status = 'draft';
//   clone.published = false;
//   products.push(clone);
//   saveAll();
//   logChange('منتج', clone.name.ar, 'نسخ منتج', '', '');
//   rerenderProducts();
//   showToast(`تم نسخ «${p.name?.ar}»`);
// }