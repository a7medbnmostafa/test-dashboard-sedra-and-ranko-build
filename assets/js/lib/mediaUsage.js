/* =========================================================
   LIB — MEDIA USAGE SCANNER
   بيلف على كل البيانات ويرجّع أماكن استخدام صورة معيّنة
========================================================= */

function findImageUsages(url) {
  if (!url) return [];
  const usages = [];
  const same = v => typeof v === 'string' && v === url;

  // 1) الصفحة الرئيسية
  const homeLabels = {
    hero:'الهيرو', about:'من نحن', services:'خدماتنا', projects:'المشاريع',
    brands:'العلامات التجارية', warranty:'الضمان', contact:'تواصل', testimonials:'شهادات العملاء',
  };
  homeBlocks.forEach(b => {
    const blockLabel = homeLabels[b.id] || b.labelAr || b.id;
    if (same(b.data?.image)) usages.push({ page:'الرئيسية', block:blockLabel, field:'الصورة الرئيسية' });
    if (same(b.data?.bgImage)) usages.push({ page:'الرئيسية', block:blockLabel, field:'صورة الخلفية' });
    (b.data?.images || []).forEach((img, i) => {
      if (same(img?.url)) usages.push({ page:'الرئيسية', block:blockLabel, field:`صورة ${i+1}` });
    });
  });

  // 2) الصفحات الفرعية
  const pageLabels = {
    about:'عن الشركة', services:'الخدمات', projects:'المشاريع',
    blog:'المدونة', faq:'الأسئلة الشائعة', contact:'اتصل بنا', requestService:'طلب خدمة',
  };
  Object.entries(pageBlocksMap || {}).forEach(([pageKey, blocks]) => {
    const pageLabel = pageLabels[pageKey] || pageKey;
    (blocks || []).forEach(b => {
      if (same(b.data?.image)) usages.push({ page:pageLabel, block:b.labelAr || b.id, field:'الصورة الرئيسية' });
      if (same(b.data?.bgImage)) usages.push({ page:pageLabel, block:b.labelAr || b.id, field:'صورة الخلفية' });
      (b.data?.images || []).forEach((img, i) => {
        if (same(img?.url)) usages.push({ page:pageLabel, block:b.labelAr || b.id, field:`صورة ${i+1}` });
      });
    });
  });

  // 3) الإعدادات (لوجو/فافيكون لو موجودة مستقبلًا)
  if (siteSettings) {
    if (same(siteSettings.brand?.logo)) usages.push({ page:'الإعدادات', block:'الهوية', field:'اللوجو' });
    if (same(siteSettings.brand?.favicon)) usages.push({ page:'الإعدادات', block:'الهوية', field:'الفافيكون' });
  }

  return usages;
}














// /* =========================================================
//    LIB — MEDIA USAGE SCANNER
//    بيلف على كل البيانات ويرجّع أماكن استخدام صورة معيّنة
// ========================================================= */

// function findImageUsages(url) {
//   if (!url) return [];
//   const usages = [];
//   const same = v => typeof v === 'string' && v === url;

//   // 1) الصفحة الرئيسية
//   const homeLabels = {
//     hero:'الهيرو', about:'من نحن', services:'خدماتنا', projects:'المشاريع',
//     brands:'العلامات التجارية', warranty:'الضمان', contact:'تواصل', testimonials:'شهادات العملاء',
//   };
//   homeBlocks.forEach(b => {
//     const blockLabel = homeLabels[b.id] || b.labelAr || b.id;
//     if (same(b.data?.image)) usages.push({ page:'الرئيسية', block:blockLabel, field:'الصورة الرئيسية' });
//     if (same(b.data?.bgImage)) usages.push({ page:'الرئيسية', block:blockLabel, field:'صورة الخلفية' });
//     (b.data?.images || []).forEach((img, i) => {
//       if (same(img?.url)) usages.push({ page:'الرئيسية', block:blockLabel, field:`صورة ${i+1}` });
//     });
//   });

//   // 2) الصفحات الفرعية
//   const pageLabels = {
//     about:'عن الشركة', services:'الخدمات', projects:'المشاريع',
//     blog:'المدونة', faq:'الأسئلة الشائعة', contact:'اتصل بنا', requestService:'طلب خدمة',
//   };
//   Object.entries(pageBlocksMap || {}).forEach(([pageKey, blocks]) => {
//     const pageLabel = pageLabels[pageKey] || pageKey;
//     (blocks || []).forEach(b => {
//       if (same(b.data?.image)) usages.push({ page:pageLabel, block:b.labelAr || b.id, field:'الصورة الرئيسية' });
//       if (same(b.data?.bgImage)) usages.push({ page:pageLabel, block:b.labelAr || b.id, field:'صورة الخلفية' });
//       (b.data?.images || []).forEach((img, i) => {
//         if (same(img?.url)) usages.push({ page:pageLabel, block:b.labelAr || b.id, field:`صورة ${i+1}` });
//       });
//     });
//   });

//   // 3) الإعدادات (لوجو/فافيكون لو موجودة مستقبلًا)
//   if (siteSettings) {
//     if (same(siteSettings.brand?.logo)) usages.push({ page:'الإعدادات', block:'الهوية', field:'اللوجو' });
//     if (same(siteSettings.brand?.favicon)) usages.push({ page:'الإعدادات', block:'الهوية', field:'الفافيكون' });
//   }

//   return usages;
// }