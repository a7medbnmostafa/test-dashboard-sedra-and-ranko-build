/* =========================================================
   PERSISTENCE — SAVE / LOAD via localStorage
   (Phase: UI stage — replace with API later)
   + Migrations: statuses, leads, products, product images, order numbers
========================================================= */

const STORAGE_PREFIX = 'ranko_dashboard_v1_';

function saveAll() {
  try {
    localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
    localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
    localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
    localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
    localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
    localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
    localStorage.setItem(STORAGE_PREFIX + 'servicePages', JSON.stringify(servicePages));
    localStorage.setItem(STORAGE_PREFIX + 'blogPosts', JSON.stringify(blogPosts));
    localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
    localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
    localStorage.setItem(STORAGE_PREFIX + 'pageSEO', JSON.stringify(pageSEO));
    localStorage.setItem(STORAGE_PREFIX + 'products', JSON.stringify(products));
    localStorage.setItem(STORAGE_PREFIX + 'productCategories', JSON.stringify(productCategories));
    localStorage.setItem(STORAGE_PREFIX + 'storeOrders', JSON.stringify(storeOrders));
    localStorage.setItem(STORAGE_PREFIX + 'paymentStatuses', JSON.stringify(paymentStatuses));
    localStorage.setItem(STORAGE_PREFIX + 'storeSettings', JSON.stringify(storeSettings));
    localStorage.setItem(STORAGE_PREFIX + 'changeLog', JSON.stringify(window.changeLog || []));
    localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
    return true;
  } catch (e) {
    console.error('Save failed:', e);
    return false;
  }
}

function loadAll() {
  try {
    const g = k => localStorage.getItem(STORAGE_PREFIX + k);
    const applyArr = (key, arr) => {
      const s = g(key);
      if (s) { const a = JSON.parse(s); arr.length = 0; arr.push(...a); }
    };
    const applyObj = (key, obj) => {
      const s = g(key);
      if (s) {
        const o = JSON.parse(s);
        Object.keys(o).forEach(k => delete obj[k]);
        Object.keys(o).forEach(k => obj[k] = o[k]);
      }
    };

    applyArr('leads', leads);
    applyArr('leadStatuses', leadStatuses);
    applyObj('leadSources', leadSources);
    applyObj('collections', collections);
    applyArr('homeBlocks', homeBlocks);
    applyObj('pageBlocksMap', pageBlocksMap);
    applyObj('servicePages', servicePages);
    applyArr('blogPosts', blogPosts);
    applyArr('mediaFiles', mediaFiles);
    applyObj('siteSettings', siteSettings);
    applyObj('pageSEO', pageSEO);
    applyArr('products', products);
    applyArr('productCategories', productCategories);
    applyArr('storeOrders', storeOrders);
    applyArr('paymentStatuses', paymentStatuses);
    applyObj('storeSettings', storeSettings);
    window.changeLog = [];
    applyArr('changeLog', window.changeLog);

    /* ===== Migrations ===== */
    migrateLeadStatuses();
    migrateLeadsStatuses();
    migrateProducts();
    migrateProductImages();
    ensureOrderNumbers();

    return true;
  } catch (e) {
    console.error('Load failed:', e);
    return false;
  }
}

/* =========================================================
   MIGRATIONS
========================================================= */

/* 1) الحالات العربية (8 حالات بألوان) */
function migrateLeadStatuses() {
  const STATUS_VERSION = 'v3-arabic';
  if (localStorage.getItem(STORAGE_PREFIX + 'statusVersion') === STATUS_VERSION) return;

  leadStatuses.length = 0;
  leadStatuses.push(
    { id:'new',         label:{ar:'جديد',        en:'New'},         color:'blue',        order:1, isFinal:false, showInFilters:true },
    { id:'waiting',     label:{ar:'انتظار',      en:'Waiting'},     color:'yellow',      order:2, isFinal:false, showInFilters:true },
    { id:'contacted',   label:{ar:'تم التواصل',  en:'Contacted'},   color:'gray',        order:3, isFinal:false, showInFilters:true },
    { id:'in-progress', label:{ar:'قيد التنفيذ', en:'In Progress'}, color:'dark-blue',   order:4, isFinal:false, showInFilters:true },
    { id:'delivered',   label:{ar:'تم التوصيل',  en:'Delivered'},   color:'light-green', order:5, isFinal:false, showInFilters:true },
    { id:'completed',   label:{ar:'مكتمل',       en:'Completed'},   color:'green',       order:6, isFinal:true,  showInFilters:true },
    { id:'cancelled',   label:{ar:'ملغي',        en:'Cancelled'},   color:'red',         order:7, isFinal:true,  showInFilters:true },
    { id:'returned',    label:{ar:'مرتجع',       en:'Returned'},    color:'gray',        order:8, isFinal:true,  showInFilters:true }
  );
  localStorage.setItem(STORAGE_PREFIX + 'statusVersion', STATUS_VERSION);
}

/* 2) إعادة تعيين حالات الطلبات القديمة غير الموجودة في القائمة الجديدة */
function migrateLeadsStatuses() {
  const validIds = new Set(leadStatuses.map(s => s.id));
  leads.forEach(l => {
    if (!validIds.has(l.status)) {
      if (l.status === 'closed') l.status = 'completed';
      else l.status = 'new';
    }
  });
  storeOrders.forEach(o => {
    if (!validIds.has(o.status)) o.status = 'new';
  });
}

/* 3) المنتجات: إزالة status='out_of_stock' القديم + ضبط stock كـ number */
function migrateProducts() {
  if (!Array.isArray(products)) return;
  products.forEach(p => {
    if (p.status === 'out_of_stock') p.status = 'published';
    if (typeof p.stock !== 'number') p.stock = Number(p.stock) || 0;
  });
}

/* 4) صور المنتجات القديمة → صور الموقع
   بتحوّل الـ paths القديمة (assets/img/products/...) لصور الموقع الموجودة في mediaFiles
   versioned — تشتغل مرة واحدة فقط */
function migrateProductImages() {
  const VERSION = 'v2-site-images';
  if (localStorage.getItem(STORAGE_PREFIX + 'productImgVersion') === VERSION) return;

  const map = {
    'prd-001': 'assets/img/hero-2.jpg',
    'prd-002': 'assets/img/services-hero.jpg',
    'prd-003': 'assets/img/about.jpg',
  };

  products.forEach(p => {
    if (map[p.id] && p.images && p.images[0]) {
      const currentUrl = p.images[0].url || '';
      if (!currentUrl || currentUrl.startsWith('assets/img/products/')) {
        p.images[0].url = map[p.id];
      }
    }
  });

  localStorage.setItem(STORAGE_PREFIX + 'productImgVersion', VERSION);
}

/* 5) توليد أرقام الطلبات (RB-YYYY-0001) للطلبات القديمة اللي مفيهاش رقم */
function ensureOrderNumbers() {
  const year = new Date().getFullYear();
  const prefix = `RB-${year}-`;
  const all = [...leads, ...storeOrders];
  let maxSeq = 0;

  all.forEach(item => {
    if (item.orderNumber && String(item.orderNumber).startsWith(prefix)) {
      const seq = parseInt(item.orderNumber.slice(prefix.length), 10);
      if (!isNaN(seq) && seq > maxSeq) maxSeq = seq;
    }
  });

  all.forEach(item => {
    if (!item.orderNumber) {
      maxSeq++;
      item.orderNumber = prefix + String(maxSeq).padStart(4, '0');
    }
  });
}

/* =========================================================
   SAVE SCHEDULING
========================================================= */

let _saveTimer = null;

function scheduleSave() {
  if (_saveTimer) clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
}

function flushPendingSave() {
  if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); }
}

function saveAllWithToast(msg) {
  if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
  showToast('فشل الحفظ — مساحة التخزين ممتلئة');
  return false;
}

async function resetAll() {
  const ok = await confirmDialog({
    title: 'استعادة البيانات الأصلية',
    message: 'سيتم حذف جميع التعديلات المحفوظة والعودة للبيانات الافتراضية. هل أنت متأكد؟',
    confirmLabel: 'استعادة',
  });
  if (!ok) return;
  ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap',
   'servicePages','blogPosts','mediaFiles','siteSettings','pageSEO',
   'products','productCategories','storeOrders','paymentStatuses','storeSettings',
   'changeLog','savedAt','statusVersion','productImgVersion']
    .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
  location.reload();
}

/* =========================================================
   EXPORT / IMPORT
========================================================= */

function exportDataJson() {
  const data = {
    exportedAt: new Date().toISOString(),
    version: 'v3',
    leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap,
    servicePages, blogPosts, mediaFiles, siteSettings, pageSEO,
    products, productCategories, storeOrders, paymentStatuses, storeSettings,
    changeLog: window.changeLog || [],
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ranko-dashboard-backup-${formatDateShort(new Date().toISOString())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم تصدير البيانات');
}

function importDataJson(file) {
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      const setArr = (key, arr) => { if (data[key]) { arr.length = 0; arr.push(...data[key]); } };
      const setObj = (key, obj) => {
        if (data[key]) {
          Object.keys(obj).forEach(k => delete obj[k]);
          Object.keys(data[key]).forEach(k => obj[k] = data[key][k]);
        }
      };

      setArr('leads', leads);
      setArr('leadStatuses', leadStatuses);
      setObj('leadSources', leadSources);
      setObj('collections', collections);
      setArr('homeBlocks', homeBlocks);
      setObj('pageBlocksMap', pageBlocksMap);
      setObj('servicePages', servicePages);
      setArr('blogPosts', blogPosts);
      setArr('mediaFiles', mediaFiles);
      setObj('siteSettings', siteSettings);
      setObj('pageSEO', pageSEO);
      setArr('products', products);
      setArr('productCategories', productCategories);
      setArr('storeOrders', storeOrders);
      setArr('paymentStatuses', paymentStatuses);
      setObj('storeSettings', storeSettings);
      if (data.changeLog) window.changeLog = data.changeLog;

      /* Migrations بعد الاستيراد كمان */
      migrateProducts();
      migrateProductImages();
      ensureOrderNumbers();

      saveAll();
      showToast('تم استيراد البيانات');
      setTimeout(() => location.reload(), 600);
    } catch (err) {
      showToast('ملف غير صالح');
    }
  };
  reader.readAsText(file);
}

























// const STORAGE_PREFIX = 'ranko_dashboard_v1_';

// function saveAll() {
//   try {
//     localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
//     localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
//     localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
//     localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
//     localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
//     localStorage.setItem(STORAGE_PREFIX + 'servicePages', JSON.stringify(servicePages));
//     localStorage.setItem(STORAGE_PREFIX + 'blogPosts', JSON.stringify(blogPosts));
//     localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
//     localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'pageSEO', JSON.stringify(pageSEO));
//     localStorage.setItem(STORAGE_PREFIX + 'products', JSON.stringify(products));
//     localStorage.setItem(STORAGE_PREFIX + 'productCategories', JSON.stringify(productCategories));
//     localStorage.setItem(STORAGE_PREFIX + 'storeOrders', JSON.stringify(storeOrders));
//     localStorage.setItem(STORAGE_PREFIX + 'paymentStatuses', JSON.stringify(paymentStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'storeSettings', JSON.stringify(storeSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'changeLog', JSON.stringify(window.changeLog || []));
//     localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
//     return true;
//   } catch (e) { console.error('Save failed:', e); return false; }
// }

// function loadAll() {
//   try {
//     const g = k => localStorage.getItem(STORAGE_PREFIX + k);
//     const applyArr = (key, arr) => { const s = g(key); if (s) { const a = JSON.parse(s); arr.length = 0; arr.push(...a); } };
//     const applyObj = (key, obj) => { const s = g(key); if (s) { const o = JSON.parse(s); Object.keys(o).forEach(k => delete obj[k]); Object.keys(o).forEach(k => obj[k] = o[k]); } };

//     applyArr('leads', leads);
//     applyArr('leadStatuses', leadStatuses);
//     applyObj('leadSources', leadSources);
//     applyObj('collections', collections);
//     applyArr('homeBlocks', homeBlocks);
//     applyObj('pageBlocksMap', pageBlocksMap);
//     applyObj('servicePages', servicePages);
//     applyArr('blogPosts', blogPosts);
//     applyArr('mediaFiles', mediaFiles);
//     applyObj('siteSettings', siteSettings);
//     applyObj('pageSEO', pageSEO);
//     applyArr('products', products);
//     applyArr('productCategories', productCategories);
//     applyArr('storeOrders', storeOrders);
//     applyArr('paymentStatuses', paymentStatuses);
//     applyObj('storeSettings', storeSettings);
//     window.changeLog = []; applyArr('changeLog', window.changeLog);

//     /* ===== Migrations ===== */
//     migrateLeadStatuses();
//     migrateLeadsStatuses();
//     migrateProducts();
//     ensureOrderNumbers();
//     return true;
//   } catch (e) { console.error('Load failed:', e); return false; }
// }

// function migrateLeadStatuses() {
//   const STATUS_VERSION = 'v3-arabic';
//   if (localStorage.getItem(STORAGE_PREFIX + 'statusVersion') === STATUS_VERSION) return;
//   leadStatuses.length = 0;
//   leadStatuses.push(
//     { id:'new',         label:{ar:'جديد',        en:'New'},         color:'blue',        order:1, isFinal:false, showInFilters:true },
//     { id:'waiting',     label:{ar:'انتظار',      en:'Waiting'},     color:'yellow',      order:2, isFinal:false, showInFilters:true },
//     { id:'contacted',   label:{ar:'تم التواصل',  en:'Contacted'},   color:'gray',        order:3, isFinal:false, showInFilters:true },
//     { id:'in-progress', label:{ar:'قيد التنفيذ', en:'In Progress'}, color:'dark-blue',   order:4, isFinal:false, showInFilters:true },
//     { id:'delivered',   label:{ar:'تم التوصيل',  en:'Delivered'},   color:'light-green', order:5, isFinal:false, showInFilters:true },
//     { id:'completed',   label:{ar:'مكتمل',       en:'Completed'},   color:'green',       order:6, isFinal:true,  showInFilters:true },
//     { id:'cancelled',   label:{ar:'ملغي',        en:'Cancelled'},   color:'red',         order:7, isFinal:true,  showInFilters:true },
//     { id:'returned',    label:{ar:'مرتجع',       en:'Returned'},    color:'gray',        order:8, isFinal:true,  showInFilters:true }
//   );
//   localStorage.setItem(STORAGE_PREFIX + 'statusVersion', STATUS_VERSION);
// }

// function migrateLeadsStatuses() {
//   const validIds = new Set(leadStatuses.map(s => s.id));
//   leads.forEach(l => {
//     if (!validIds.has(l.status)) {
//       if (l.status === 'closed') l.status = 'completed';
//       else l.status = 'new';
//     }
//   });
//   storeOrders.forEach(o => {
//     if (!validIds.has(o.status)) o.status = 'new';
//   });
// }

// /* ⚡ migration: status 'out_of_stock' القديم → 'published'
//    لأن التوفر بقى بيتحسب من stock مباشرةً */
// function migrateProducts() {
//   if (!Array.isArray(products)) return;
//   products.forEach(p => {
//     if (p.status === 'out_of_stock') p.status = 'published';
//     // Ensure stock is a number
//     if (typeof p.stock !== 'number') p.stock = Number(p.stock) || 0;
//   });
// }

// function ensureOrderNumbers() {
//   const year = new Date().getFullYear();
//   const prefix = `RB-${year}-`;
//   const all = [...leads, ...storeOrders];
//   let maxSeq = 0;
//   all.forEach(item => {
//     if (item.orderNumber && String(item.orderNumber).startsWith(prefix)) {
//       const seq = parseInt(item.orderNumber.slice(prefix.length), 10);
//       if (!isNaN(seq) && seq > maxSeq) maxSeq = seq;
//     }
//   });
//   all.forEach(item => {
//     if (!item.orderNumber) {
//       maxSeq++;
//       item.orderNumber = prefix + String(maxSeq).padStart(4, '0');
//     }
//   });
// }

// let _saveTimer = null;
// function scheduleSave() {
//   if (_saveTimer) clearTimeout(_saveTimer);
//   _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
// }
// function flushPendingSave() { if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); } }
// function saveAllWithToast(msg) {
//   if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
//   showToast('فشل الحفظ — مساحة التخزين ممتلئة'); return false;
// }
// async function resetAll() {
//   const ok = await confirmDialog({ title:'استعادة البيانات الأصلية', message:'سيتم حذف جميع التعديلات المحفوظة والعودة للبيانات الافتراضية. هل أنت متأكد؟', confirmLabel:'استعادة' });
//   if (!ok) return;
//   ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap','servicePages','blogPosts','mediaFiles','siteSettings','pageSEO','products','productCategories','storeOrders','paymentStatuses','storeSettings','changeLog','savedAt','statusVersion']
//     .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
//   location.reload();
// }
// function exportDataJson() {
//   const data = { exportedAt:new Date().toISOString(), version:'v3',
//     leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap,
//     servicePages, blogPosts, mediaFiles, siteSettings, pageSEO,
//     products, productCategories, storeOrders, paymentStatuses, storeSettings,
//     changeLog: window.changeLog || [] };
//   const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = `ranko-dashboard-backup-${formatDateShort(new Date().toISOString())}.json`;
//   a.click(); URL.revokeObjectURL(url); showToast('تم تصدير البيانات');
// }
// function importDataJson(file) {
//   const reader = new FileReader();
//   reader.onload = e => {
//     try {
//       const data = JSON.parse(e.target.result);
//       const setArr = (key, arr) => { if (data[key]) { arr.length = 0; arr.push(...data[key]); } };
//       const setObj = (key, obj) => { if (data[key]) { Object.keys(obj).forEach(k => delete obj[k]); Object.keys(data[key]).forEach(k => obj[k] = data[key][k]); } };
//       setArr('leads', leads);
//       setArr('leadStatuses', leadStatuses);
//       setObj('leadSources', leadSources);
//       setObj('collections', collections);
//       setArr('homeBlocks', homeBlocks);
//       setObj('pageBlocksMap', pageBlocksMap);
//       setObj('servicePages', servicePages);
//       setArr('blogPosts', blogPosts);
//       setArr('mediaFiles', mediaFiles);
//       setObj('siteSettings', siteSettings);
//       setObj('pageSEO', pageSEO);
//       setArr('products', products);
//       setArr('productCategories', productCategories);
//       setArr('storeOrders', storeOrders);
//       setArr('paymentStatuses', paymentStatuses);
//       setObj('storeSettings', storeSettings);
//       if (data.changeLog) window.changeLog = data.changeLog;
//       migrateProducts();
//       saveAll(); showToast('تم استيراد البيانات'); setTimeout(() => location.reload(), 600);
//     } catch (err) { showToast('ملف غير صالح'); }
//   };
//   reader.readAsText(file);
// }




















// const STORAGE_PREFIX = 'ranko_dashboard_v1_';

// function saveAll() {
//   try {
//     localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
//     localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
//     localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
//     localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
//     localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
//     localStorage.setItem(STORAGE_PREFIX + 'servicePages', JSON.stringify(servicePages));
//     localStorage.setItem(STORAGE_PREFIX + 'blogPosts', JSON.stringify(blogPosts));
//     localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
//     localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'pageSEO', JSON.stringify(pageSEO));
//     localStorage.setItem(STORAGE_PREFIX + 'products', JSON.stringify(products));
//     localStorage.setItem(STORAGE_PREFIX + 'productCategories', JSON.stringify(productCategories));
//     localStorage.setItem(STORAGE_PREFIX + 'storeOrders', JSON.stringify(storeOrders));
//     localStorage.setItem(STORAGE_PREFIX + 'paymentStatuses', JSON.stringify(paymentStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'storeSettings', JSON.stringify(storeSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'changeLog', JSON.stringify(window.changeLog || []));
//     localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
//     return true;
//   } catch (e) { console.error('Save failed:', e); return false; }
// }

// function loadAll() {
//   try {
//     const g = k => localStorage.getItem(STORAGE_PREFIX + k);
//     const applyArr = (key, arr) => { const s = g(key); if (s) { const a = JSON.parse(s); arr.length = 0; arr.push(...a); } };
//     const applyObj = (key, obj) => { const s = g(key); if (s) { const o = JSON.parse(s); Object.keys(o).forEach(k => delete obj[k]); Object.keys(o).forEach(k => obj[k] = o[k]); } };

//     applyArr('leads', leads);
//     applyArr('leadStatuses', leadStatuses);
//     applyObj('leadSources', leadSources);
//     applyObj('collections', collections);
//     applyArr('homeBlocks', homeBlocks);
//     applyObj('pageBlocksMap', pageBlocksMap);
//     applyObj('servicePages', servicePages);
//     applyArr('blogPosts', blogPosts);
//     applyArr('mediaFiles', mediaFiles);
//     applyObj('siteSettings', siteSettings);
//     applyObj('pageSEO', pageSEO);
//     applyArr('products', products);
//     applyArr('productCategories', productCategories);
//     applyArr('storeOrders', storeOrders);
//     applyArr('paymentStatuses', paymentStatuses);
//     applyObj('storeSettings', storeSettings);
//     window.changeLog = []; applyArr('changeLog', window.changeLog);

//     /* ===== Migrations ===== */
//     migrateLeadStatuses();
//     migrateLeadsStatuses();
//     ensureOrderNumbers();
//     return true;
//   } catch (e) { console.error('Load failed:', e); return false; }
// }

// function migrateLeadStatuses() {
//   const STATUS_VERSION = 'v3-arabic';
//   if (localStorage.getItem(STORAGE_PREFIX + 'statusVersion') === STATUS_VERSION) return;
//   leadStatuses.length = 0;
//   leadStatuses.push(
//     { id:'new',         label:{ar:'جديد',        en:'New'},         color:'blue',        order:1, isFinal:false, showInFilters:true },
//     { id:'waiting',     label:{ar:'انتظار',      en:'Waiting'},     color:'yellow',      order:2, isFinal:false, showInFilters:true },
//     { id:'contacted',   label:{ar:'تم التواصل',  en:'Contacted'},   color:'gray',        order:3, isFinal:false, showInFilters:true },
//     { id:'in-progress', label:{ar:'قيد التنفيذ', en:'In Progress'}, color:'dark-blue',   order:4, isFinal:false, showInFilters:true },
//     { id:'delivered',   label:{ar:'تم التوصيل',  en:'Delivered'},   color:'light-green', order:5, isFinal:false, showInFilters:true },
//     { id:'completed',   label:{ar:'مكتمل',       en:'Completed'},   color:'green',       order:6, isFinal:true,  showInFilters:true },
//     { id:'cancelled',   label:{ar:'ملغي',        en:'Cancelled'},   color:'red',         order:7, isFinal:true,  showInFilters:true },
//     { id:'returned',    label:{ar:'مرتجع',       en:'Returned'},    color:'gray',        order:8, isFinal:true,  showInFilters:true }
//   );
//   localStorage.setItem(STORAGE_PREFIX + 'statusVersion', STATUS_VERSION);
// }

// function migrateLeadsStatuses() {
//   const validIds = new Set(leadStatuses.map(s => s.id));
//   leads.forEach(l => {
//     if (!validIds.has(l.status)) {
//       if (l.status === 'closed') l.status = 'completed';
//       else l.status = 'new';
//     }
//   });
//   storeOrders.forEach(o => {
//     if (!validIds.has(o.status)) o.status = 'new';
//   });
// }

// function ensureOrderNumbers() {
//   const year = new Date().getFullYear();
//   const prefix = `RB-${year}-`;
//   const all = [...leads, ...storeOrders];
//   let maxSeq = 0;
//   all.forEach(item => {
//     if (item.orderNumber && String(item.orderNumber).startsWith(prefix)) {
//       const seq = parseInt(item.orderNumber.slice(prefix.length), 10);
//       if (!isNaN(seq) && seq > maxSeq) maxSeq = seq;
//     }
//   });
//   all.forEach(item => {
//     if (!item.orderNumber) {
//       maxSeq++;
//       item.orderNumber = prefix + String(maxSeq).padStart(4, '0');
//     }
//   });
// }

// let _saveTimer = null;
// function scheduleSave() {
//   if (_saveTimer) clearTimeout(_saveTimer);
//   _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
// }
// function flushPendingSave() { if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); } }
// function saveAllWithToast(msg) {
//   if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
//   showToast('فشل الحفظ — مساحة التخزين ممتلئة'); return false;
// }
// async function resetAll() {
//   const ok = await confirmDialog({ title:'استعادة البيانات الأصلية', message:'سيتم حذف جميع التعديلات المحفوظة والعودة للبيانات الافتراضية. هل أنت متأكد؟', confirmLabel:'استعادة' });
//   if (!ok) return;
//   ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap','servicePages','blogPosts','mediaFiles','siteSettings','pageSEO','products','productCategories','storeOrders','paymentStatuses','storeSettings','changeLog','savedAt','statusVersion']
//     .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
//   location.reload();
// }
// function exportDataJson() {
//   const data = { exportedAt:new Date().toISOString(), version:'v2',
//     leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap,
//     servicePages, blogPosts, mediaFiles, siteSettings, pageSEO,
//     products, productCategories, storeOrders, paymentStatuses, storeSettings,
//     changeLog: window.changeLog || [] };
//   const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = `ranko-dashboard-backup-${formatDateShort(new Date().toISOString())}.json`;
//   a.click(); URL.revokeObjectURL(url); showToast('تم تصدير البيانات');
// }
// function importDataJson(file) {
//   const reader = new FileReader();
//   reader.onload = e => {
//     try {
//       const data = JSON.parse(e.target.result);
//       const setArr = (key, arr) => { if (data[key]) { arr.length = 0; arr.push(...data[key]); } };
//       const setObj = (key, obj) => { if (data[key]) { Object.keys(obj).forEach(k => delete obj[k]); Object.keys(data[key]).forEach(k => obj[k] = data[key][k]); } };
//       setArr('leads', leads);
//       setArr('leadStatuses', leadStatuses);
//       setObj('leadSources', leadSources);
//       setObj('collections', collections);
//       setArr('homeBlocks', homeBlocks);
//       setObj('pageBlocksMap', pageBlocksMap);
//       setObj('servicePages', servicePages);
//       setArr('blogPosts', blogPosts);
//       setArr('mediaFiles', mediaFiles);
//       setObj('siteSettings', siteSettings);
//       setObj('pageSEO', pageSEO);
//       setArr('products', products);
//       setArr('productCategories', productCategories);
//       setArr('storeOrders', storeOrders);
//       setArr('paymentStatuses', paymentStatuses);
//       setObj('storeSettings', storeSettings);
//       if (data.changeLog) window.changeLog = data.changeLog;
//       saveAll(); showToast('تم استيراد البيانات'); setTimeout(() => location.reload(), 600);
//     } catch (err) { showToast('ملف غير صالح'); }
//   };
//   reader.readAsText(file);
// }















// const STORAGE_PREFIX = 'ranko_dashboard_v1_';

// function saveAll() {
//   try {
//     localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
//     localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
//     localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
//     localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
//     localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
//     localStorage.setItem(STORAGE_PREFIX + 'servicePages', JSON.stringify(servicePages));
//     localStorage.setItem(STORAGE_PREFIX + 'blogPosts', JSON.stringify(blogPosts));
//     localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
//     localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'pageSEO', JSON.stringify(pageSEO));
//     localStorage.setItem(STORAGE_PREFIX + 'changeLog', JSON.stringify(window.changeLog || []));
//     localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
//     return true;
//   } catch (e) { console.error('Save failed:', e); return false; }
// }

// function loadAll() {
//   try {
//     const g = k => localStorage.getItem(STORAGE_PREFIX + k);
//     const applyArr = (key, arr) => { const s = g(key); if (s) { const a = JSON.parse(s); arr.length = 0; arr.push(...a); } };
//     const applyObj = (key, obj) => { const s = g(key); if (s) { const o = JSON.parse(s); Object.keys(obj).forEach(k => delete obj[k]); Object.keys(o).forEach(k => obj[k] = o[k]); } };

//     applyArr('leads', leads);
//     applyArr('leadStatuses', leadStatuses);
//     applyObj('leadSources', leadSources);
//     applyObj('collections', collections);
//     applyArr('homeBlocks', homeBlocks);
//     applyObj('pageBlocksMap', pageBlocksMap);
//     applyObj('servicePages', servicePages);
//     applyArr('blogPosts', blogPosts);
//     applyArr('mediaFiles', mediaFiles);
//     applyObj('siteSettings', siteSettings);
//     applyObj('pageSEO', pageSEO);
//     window.changeLog = []; applyArr('changeLog', window.changeLog);
//     return true;
//   } catch (e) { console.error('Load failed:', e); return false; }
// }

// let _saveTimer = null;
// function scheduleSave() {
//   if (_saveTimer) clearTimeout(_saveTimer);
//   _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
// }
// function flushPendingSave() { if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); } }
// function saveAllWithToast(msg) {
//   if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
//   showToast('فشل الحفظ — مساحة التخزين ممتلئة'); return false;
// }
// async function resetAll() {
//   const ok = await confirmDialog({ title:'استعادة البيانات الأصلية', message:'سيتم حذف جميع التعديلات المحفوظة والعودة للبيانات الافتراضية. هل أنت متأكد؟', confirmLabel:'استعادة' });
//   if (!ok) return;
//   ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap','servicePages','blogPosts','mediaFiles','siteSettings','pageSEO','changeLog','savedAt']
//     .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
//   location.reload();
// }
// function exportDataJson() {
//   const data = { exportedAt:new Date().toISOString(), version:'v1',
//     leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap,
//     servicePages, blogPosts, mediaFiles, siteSettings, pageSEO, changeLog: window.changeLog || [] };
//   const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = `ranko-dashboard-backup-${formatDateShort(new Date().toISOString())}.json`;
//   a.click(); URL.revokeObjectURL(url); showToast('تم تصدير البيانات');
// }
// function importDataJson(file) {
//   const reader = new FileReader();
//   reader.onload = e => {
//     try {
//       const data = JSON.parse(e.target.result);
//       if (data.leads) { leads.length = 0; leads.push(...data.leads); }
//       if (data.leadStatuses) { leadStatuses.length = 0; leadStatuses.push(...data.leadStatuses); }
//       if (data.leadSources) Object.keys(data.leadSources).forEach(k => leadSources[k] = data.leadSources[k]);
//       if (data.collections) Object.keys(data.collections).forEach(k => collections[k] = data.collections[k]);
//       if (data.homeBlocks) { homeBlocks.length = 0; homeBlocks.push(...data.homeBlocks); }
//       if (data.pageBlocksMap) { Object.keys(pageBlocksMap).forEach(k => delete pageBlocksMap[k]); Object.keys(data.pageBlocksMap).forEach(k => pageBlocksMap[k] = data.pageBlocksMap[k]); }
//       if (data.servicePages) { Object.keys(servicePages).forEach(k => delete servicePages[k]); Object.keys(data.servicePages).forEach(k => servicePages[k] = data.servicePages[k]); }
//       if (data.blogPosts) { blogPosts.length = 0; blogPosts.push(...data.blogPosts); }
//       if (data.mediaFiles) { mediaFiles.length = 0; mediaFiles.push(...data.mediaFiles); }
//       if (data.siteSettings) Object.keys(data.siteSettings).forEach(k => siteSettings[k] = data.siteSettings[k]);
//       if (data.pageSEO) Object.keys(data.pageSEO).forEach(k => pageSEO[k] = data.pageSEO[k]);
//       if (data.changeLog) window.changeLog = data.changeLog;
//       saveAll(); showToast('تم استيراد البيانات'); setTimeout(() => location.reload(), 600);
//     } catch (err) { showToast('ملف غير صالح'); }
//   };
//   reader.readAsText(file);
// }











// const STORAGE_PREFIX = 'ranko_dashboard_v1_';

// function saveAll() {
//   try {
//     localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
//     localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
//     localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
//     localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
//     localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
//     localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
//     localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'pageSEO', JSON.stringify(pageSEO));
//     localStorage.setItem(STORAGE_PREFIX + 'changeLog', JSON.stringify(window.changeLog || []));
//     localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
//     return true;
//   } catch (e) { console.error('Save failed:', e); return false; }
// }

// function loadAll() {
//   try {
//     const g = k => localStorage.getItem(STORAGE_PREFIX + k);
//     const applyArr = (key, arr) => { const s = g(key); if (s) { const a = JSON.parse(s); arr.length = 0; arr.push(...a); } };
//     const applyObj = (key, obj) => { const s = g(key); if (s) { const o = JSON.parse(s); Object.keys(o).forEach(k => obj[k] = o[k]); } };

//     applyArr('leads', leads);
//     applyArr('leadStatuses', leadStatuses);
//     applyObj('leadSources', leadSources);
//     applyObj('collections', collections);
//     applyArr('homeBlocks', homeBlocks);
//     applyObj('pageBlocksMap', pageBlocksMap);
//     applyArr('mediaFiles', mediaFiles);
//     applyObj('siteSettings', siteSettings);
//     applyObj('pageSEO', pageSEO);
//     window.changeLog = []; applyArr('changeLog', window.changeLog);
//     return true;
//   } catch (e) { console.error('Load failed:', e); return false; }
// }

// let _saveTimer = null;
// function scheduleSave() {
//   if (_saveTimer) clearTimeout(_saveTimer);
//   _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
// }
// function flushPendingSave() {
//   if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); }
// }
// function saveAllWithToast(msg) {
//   if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
//   showToast('فشل الحفظ — مساحة التخزين ممتلئة'); return false;
// }
// async function resetAll() {
//   const ok = await confirmDialog({ title:'استعادة البيانات الأصلية', message:'سيتم حذف جميع التعديلات المحفوظة والعودة للبيانات الافتراضية. هل أنت متأكد؟', confirmLabel:'استعادة' });
//   if (!ok) return;
//   ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap','mediaFiles','siteSettings','pageSEO','changeLog','savedAt']
//     .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
//   location.reload();
// }
// function exportDataJson() {
//   const data = { exportedAt:new Date().toISOString(), version:'v1', leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap, mediaFiles, siteSettings, pageSEO, changeLog: window.changeLog || [] };
//   const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
//   const url = URL.createObjectURL(blob); const a = document.createElement('a');
//   a.href = url; a.download = `ranko-dashboard-backup-${formatDateShort(new Date().toISOString())}.json`;
//   a.click(); URL.revokeObjectURL(url); showToast('تم تصدير البيانات');
// }
// function importDataJson(file) {
//   const reader = new FileReader();
//   reader.onload = e => {
//     try {
//       const data = JSON.parse(e.target.result);
//       if (data.leads) { leads.length = 0; leads.push(...data.leads); }
//       if (data.leadStatuses) { leadStatuses.length = 0; leadStatuses.push(...data.leadStatuses); }
//       if (data.leadSources) Object.keys(data.leadSources).forEach(k => leadSources[k] = data.leadSources[k]);
//       if (data.collections) Object.keys(data.collections).forEach(k => collections[k] = data.collections[k]);
//       if (data.homeBlocks) { homeBlocks.length = 0; homeBlocks.push(...data.homeBlocks); }
//       if (data.pageBlocksMap) { Object.keys(pageBlocksMap).forEach(k => delete pageBlocksMap[k]); Object.keys(data.pageBlocksMap).forEach(k => pageBlocksMap[k] = data.pageBlocksMap[k]); }
//       if (data.mediaFiles) { mediaFiles.length = 0; mediaFiles.push(...data.mediaFiles); }
//       if (data.siteSettings) Object.keys(data.siteSettings).forEach(k => siteSettings[k] = data.siteSettings[k]);
//       if (data.pageSEO) Object.keys(data.pageSEO).forEach(k => pageSEO[k] = data.pageSEO[k]);
//       if (data.changeLog) window.changeLog = data.changeLog;
//       saveAll(); showToast('تم استيراد البيانات'); setTimeout(() => location.reload(), 600);
//     } catch (err) { showToast('ملف غير صالح'); }
//   };
//   reader.readAsText(file);
// }


















// /* =========================================================
//    PERSISTENCE — SAVE / LOAD via localStorage
//    (Phase: UI stage — replace with API later)
// ========================================================= */

// const STORAGE_PREFIX = 'ranko_dashboard_v1_';

// function saveAll() {
//   try {
//     localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
//     localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
//     localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
//     localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
//     localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
//     localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
//     localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'pageSEO', JSON.stringify(pageSEO));
//     localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
//     return true;
//   } catch (e) {
//     console.error('Save failed:', e);
//     return false;
//   }
// }

// function loadAll() {
//   try {
//     const g = k => localStorage.getItem(STORAGE_PREFIX + k);

//     const sLeads = g('leads');
//     if (sLeads) { const a = JSON.parse(sLeads); leads.length = 0; leads.push(...a); }

//     const sStatuses = g('leadStatuses');
//     if (sStatuses) { const a = JSON.parse(sStatuses); leadStatuses.length = 0; leadStatuses.push(...a); }

//     const sSources = g('leadSources');
//     if (sSources) {
//       const o = JSON.parse(sSources);
//       Object.keys(leadSources).forEach(k => delete leadSources[k]);
//       Object.keys(o).forEach(k => leadSources[k] = o[k]);
//     }

//     const sColl = g('collections');
//     if (sColl) { const o = JSON.parse(sColl); Object.keys(o).forEach(k => collections[k] = o[k]); }

//     const sHome = g('homeBlocks');
//     if (sHome) { const a = JSON.parse(sHome); homeBlocks.length = 0; homeBlocks.push(...a); }

//     const sPages = g('pageBlocksMap');
//     if (sPages) {
//       const o = JSON.parse(sPages);
//       Object.keys(pageBlocksMap).forEach(k => delete pageBlocksMap[k]);
//       Object.keys(o).forEach(k => pageBlocksMap[k] = o[k]);
//     }

//     const sMedia = g('mediaFiles');
//     if (sMedia) { const a = JSON.parse(sMedia); mediaFiles.length = 0; mediaFiles.push(...a); }

//     const sSettings = g('siteSettings');
//     if (sSettings) {
//       const o = JSON.parse(sSettings);
//       Object.keys(o).forEach(k => siteSettings[k] = o[k]);
//     }

//     const sSEO = g('pageSEO');
//     if (sSEO) {
//       const o = JSON.parse(sSEO);
//       Object.keys(o).forEach(k => pageSEO[k] = o[k]);
//     }

//     return true;
//   } catch (e) {
//     console.error('Load failed:', e);
//     return false;
//   }
// }

// let _saveTimer = null;
// function scheduleSave() {
//   if (_saveTimer) clearTimeout(_saveTimer);
//   _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
// }

// function flushPendingSave() {
//   if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); }
// }

// function saveAllWithToast(msg) {
//   if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
//   showToast('فشل الحفظ — مساحة التخزين ممتلئة');
//   return false;
// }

// async function resetAll() {
//   const ok = await confirmDialog({
//     title: 'استعادة البيانات الأصلية',
//     message: 'سيتم حذف جميع التعديلات المحفوظة في هذا المتصفح والعودة للبيانات الافتراضية. هل أنت متأكد؟',
//     confirmLabel: 'استعادة',
//   });
//   if (!ok) return;
//   ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap','mediaFiles','siteSettings','pageSEO','savedAt']
//     .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
//   location.reload();
// }

// function exportDataJson() {
//   const data = {
//     exportedAt: new Date().toISOString(),
//     version: 'v1',
//     leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap, mediaFiles, siteSettings, pageSEO,
//   };
//   const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement('a');
//   a.href = url;
//   a.download = `ranko-dashboard-backup-${new Date().toISOString().slice(0,10)}.json`;
//   a.click();
//   URL.revokeObjectURL(url);
//   showToast('تم تصدير البيانات');
// }

// function importDataJson(file) {
//   const reader = new FileReader();
//   reader.onload = e => {
//     try {
//       const data = JSON.parse(e.target.result);
//       if (data.leads) { leads.length = 0; leads.push(...data.leads); }
//       if (data.leadStatuses) { leadStatuses.length = 0; leadStatuses.push(...data.leadStatuses); }
//       if (data.leadSources) {
//         Object.keys(leadSources).forEach(k => delete leadSources[k]);
//         Object.keys(data.leadSources).forEach(k => leadSources[k] = data.leadSources[k]);
//       }
//       if (data.collections) Object.keys(data.collections).forEach(k => collections[k] = data.collections[k]);
//       if (data.homeBlocks) { homeBlocks.length = 0; homeBlocks.push(...data.homeBlocks); }
//       if (data.pageBlocksMap) {
//         Object.keys(pageBlocksMap).forEach(k => delete pageBlocksMap[k]);
//         Object.keys(data.pageBlocksMap).forEach(k => pageBlocksMap[k] = data.pageBlocksMap[k]);
//       }
//       if (data.mediaFiles) { mediaFiles.length = 0; mediaFiles.push(...data.mediaFiles); }
//       if (data.siteSettings) Object.keys(data.siteSettings).forEach(k => siteSettings[k] = data.siteSettings[k]);
//       if (data.pageSEO) Object.keys(data.pageSEO).forEach(k => pageSEO[k] = data.pageSEO[k]);
//       saveAll();
//       showToast('تم استيراد البيانات');
//       setTimeout(() => location.reload(), 600);
//     } catch (err) {
//       showToast('ملف غير صالح');
//     }
//   };
//   reader.readAsText(file);
// }













// /* =========================================================
//    PERSISTENCE — SAVE / LOAD via localStorage
//    (Phase: UI stage — replace with API later)
// ========================================================= */

// const STORAGE_PREFIX = 'ranko_dashboard_v1_';

// function saveAll() {
//   try {
//     localStorage.setItem(STORAGE_PREFIX + 'leads', JSON.stringify(leads));
//     localStorage.setItem(STORAGE_PREFIX + 'leadStatuses', JSON.stringify(leadStatuses));
//     localStorage.setItem(STORAGE_PREFIX + 'leadSources', JSON.stringify(leadSources));
//     localStorage.setItem(STORAGE_PREFIX + 'collections', JSON.stringify(collections));
//     localStorage.setItem(STORAGE_PREFIX + 'homeBlocks', JSON.stringify(homeBlocks));
//     localStorage.setItem(STORAGE_PREFIX + 'pageBlocksMap', JSON.stringify(pageBlocksMap));
//     localStorage.setItem(STORAGE_PREFIX + 'mediaFiles', JSON.stringify(mediaFiles));
//     localStorage.setItem(STORAGE_PREFIX + 'siteSettings', JSON.stringify(siteSettings));
//     localStorage.setItem(STORAGE_PREFIX + 'savedAt', new Date().toISOString());
//     return true;
//   } catch (e) {
//     console.error('Save failed:', e);
//     return false;
//   }
// }

// function loadAll() {
//   try {
//     const g = k => localStorage.getItem(STORAGE_PREFIX + k);

//     const sLeads = g('leads');
//     if (sLeads) { const a = JSON.parse(sLeads); leads.length = 0; leads.push(...a); }

//     const sStatuses = g('leadStatuses');
//     if (sStatuses) { const a = JSON.parse(sStatuses); leadStatuses.length = 0; leadStatuses.push(...a); }

//     const sSources = g('leadSources');
//     if (sSources) {
//       const o = JSON.parse(sSources);
//       Object.keys(leadSources).forEach(k => delete leadSources[k]);
//       Object.keys(o).forEach(k => leadSources[k] = o[k]);
//     }

//     const sColl = g('collections');
//     if (sColl) { const o = JSON.parse(sColl); Object.keys(o).forEach(k => collections[k] = o[k]); }

//     const sHome = g('homeBlocks');
//     if (sHome) { const a = JSON.parse(sHome); homeBlocks.length = 0; homeBlocks.push(...a); }

//     const sPages = g('pageBlocksMap');
//     if (sPages) {
//       const o = JSON.parse(sPages);
//       Object.keys(pageBlocksMap).forEach(k => delete pageBlocksMap[k]);
//       Object.keys(o).forEach(k => pageBlocksMap[k] = o[k]);
//     }

//     const sMedia = g('mediaFiles');
//     if (sMedia) { const a = JSON.parse(sMedia); mediaFiles.length = 0; mediaFiles.push(...a); }

//     const sSettings = g('siteSettings');
//     if (sSettings) {
//       const o = JSON.parse(sSettings);
//       Object.keys(o).forEach(k => siteSettings[k] = o[k]);
//     }

//     return true;
//   } catch (e) {
//     console.error('Load failed:', e);
//     return false;
//   }
// }

// let _saveTimer = null;
// function scheduleSave() {
//   if (_saveTimer) clearTimeout(_saveTimer);
//   _saveTimer = setTimeout(() => { saveAll(); _saveTimer = null; }, 400);
// }

// function flushPendingSave() {
//   if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; saveAll(); }
// }

// function saveAllWithToast(msg) {
//   if (saveAll()) { showToast(msg || 'تم حفظ جميع التغييرات'); return true; }
//   showToast('فشل الحفظ — مساحة التخزين ممتلئة');
//   return false;
// }

// async function resetAll() {
//   const ok = await confirmDialog({
//     title: 'استعادة البيانات الأصلية',
//     message: 'سيتم حذف جميع التعديلات المحفوظة في هذا المتصفح والعودة للبيانات الافتراضية. هل أنت متأكد؟',
//     confirmLabel: 'استعادة',
//   });
//   if (!ok) return;
//   ['leads','leadStatuses','leadSources','collections','homeBlocks','pageBlocksMap','mediaFiles','siteSettings','savedAt']
//     .forEach(k => localStorage.removeItem(STORAGE_PREFIX + k));
//   location.reload();
// }

// function exportDataJson() {
//   const data = {
//     exportedAt: new Date().toISOString(),
//     version: 'v1',
//     leads, leadStatuses, leadSources, collections, homeBlocks, pageBlocksMap, mediaFiles, siteSettings,
//   };
//   const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement('a');
//   a.href = url;
//   a.download = `ranko-dashboard-backup-${new Date().toISOString().slice(0,10)}.json`;
//   a.click();
//   URL.revokeObjectURL(url);
//   showToast('تم تصدير البيانات');
// }

// function importDataJson(file) {
//   const reader = new FileReader();
//   reader.onload = e => {
//     try {
//       const data = JSON.parse(e.target.result);
//       if (data.leads) { leads.length = 0; leads.push(...data.leads); }
//       if (data.leadStatuses) { leadStatuses.length = 0; leadStatuses.push(...data.leadStatuses); }
//       if (data.leadSources) {
//         Object.keys(leadSources).forEach(k => delete leadSources[k]);
//         Object.keys(data.leadSources).forEach(k => leadSources[k] = data.leadSources[k]);
//       }
//       if (data.collections) Object.keys(data.collections).forEach(k => collections[k] = data.collections[k]);
//       if (data.homeBlocks) { homeBlocks.length = 0; homeBlocks.push(...data.homeBlocks); }
//       if (data.pageBlocksMap) {
//         Object.keys(pageBlocksMap).forEach(k => delete pageBlocksMap[k]);
//         Object.keys(data.pageBlocksMap).forEach(k => pageBlocksMap[k] = data.pageBlocksMap[k]);
//       }
//       if (data.mediaFiles) { mediaFiles.length = 0; mediaFiles.push(...data.mediaFiles); }
//       if (data.siteSettings) Object.keys(data.siteSettings).forEach(k => siteSettings[k] = data.siteSettings[k]);
//       saveAll();
//       showToast('تم استيراد البيانات');
//       setTimeout(() => location.reload(), 600);
//     } catch (err) {
//       showToast('ملف غير صالح');
//     }
//   };
//   reader.readAsText(file);
// }