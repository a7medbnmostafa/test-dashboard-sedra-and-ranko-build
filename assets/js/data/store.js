/* =========================================================
   DATA — المتجر: منتجات + فئات + طلبات + إعدادات
   صور المنتجات بتشاور على صور الموقع (mediaFiles)
========================================================= */

const productCategories = [
  { id:'cat-001', name:{ar:'وحدات التكييف', en:'AC Units'}, slug:'ac-units', parentId:null, image:'', order:1, published:true },
  { id:'cat-002', name:{ar:'قطع الغيار', en:'Spare Parts'}, slug:'spare-parts', parentId:null, image:'', order:2, published:true },
  { id:'cat-003', name:{ar:'الملحقات', en:'Accessories'}, slug:'accessories', parentId:null, image:'', order:3, published:true },
];

const products = [
  { id:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, slug:'split-ac-2-ton', sku:'SKU-001',
    shortDesc:{ar:'مكيف سبليت موفر للطاقة', en:'Energy-efficient split AC'},
    fullDesc:{ar:'مكيف سبليت بقدرة 2 طن، موفر للطاقة، مع تركيب احترافي من رانكو بيلد.', en:'2-ton split AC, energy efficient, with professional installation from RANKO BUILD.'},
    categoryId:'cat-001', price:2500, compareAtPrice:3000, taxRate:15, stock:15, status:'published',
    images:[{url:'assets/img/hero-2.jpg', alt:{ar:'مكيف سبليت 2 طن', en:'2-ton split AC'}}],
    seo:{ title:{ar:'مكيف سبليت 2 طن | رانكو بيلد', en:'2-Ton Split AC | RANKO BUILD'}, description:{ar:'مكيف سبليت 2 طن بضمان وتركيب احترافي.', en:'2-ton split AC with warranty and professional installation.'}, keywords:{ar:'', en:''}, noindex:false },
    published:true, order:1 },
  { id:'prd-002', name:{ar:'وحدة VRF سكنية', en:'Residential VRF Unit'}, slug:'vrf-residential', sku:'SKU-002',
    shortDesc:{ar:'وحدة VRF سكنية عالية الكفاءة', en:'High-efficiency residential VRF unit'},
    fullDesc:{ar:'وحدة VRF مصممة للاستخدام السكني، كفاءة عالية وتشغيل هادئ.', en:'VRF unit designed for residential use, high efficiency and quiet operation.'},
    categoryId:'cat-001', price:8500, compareAtPrice:null, taxRate:15, stock:0, status:'published',
    images:[{url:'assets/img/services-hero.jpg', alt:{ar:'وحدة VRF سكنية', en:'Residential VRF'}}],
    seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
    published:true, order:2 },
  { id:'prd-003', name:{ar:'فلتر هواء قابل للتنظيف', en:'Washable Air Filter'}, slug:'washable-air-filter', sku:'SKU-003',
    shortDesc:{ar:'فلتر هواء قابل للغسل والتنظيف', en:'Washable and reusable air filter'},
    fullDesc:{ar:'فلتر هواء مصنوع من مواد عالية الجودة، قابل للغسل والتنظيف.', en:'High-quality washable air filter.'},
    categoryId:'cat-002', price:120, compareAtPrice:150, taxRate:15, stock:40, status:'published',
    images:[{url:'assets/img/about.jpg', alt:{ar:'فلتر هواء', en:'Air filter'}}],
    seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
    published:true, order:3 },
];

const storeOrders = [
  { id:'so-001', orderNumber:'RB-2026-0007',
    customerName:'محمد الأحمدي', customerPhone:'+966501234567', customerEmail:'m.ahmadi@example.com',
    customerAddress:'الرياض — حي النرجس، شارع 15',
    items:[{ productId:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, price:2500, quantity:1 }],
    subtotal:2500, shipping:50, tax:375, total:2925,
    status:'new', paymentStatus:'pending', notes:'',
    createdAt:'2026-12-22T14:00:00+02:00',
    statusHistory:[{ status:'new', at:'2026-12-22T14:00:00+02:00' }] },
  { id:'so-002', orderNumber:'RB-2026-0008',
    customerName:'سارة الزهراني', customerPhone:'+966559876543', customerEmail:'s.zahrani@example.com',
    customerAddress:'جدة — حي الروضة، شارع الأمير سلطان',
    items:[{ productId:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, price:2500, quantity:2 }],
    subtotal:5000, shipping:0, tax:750, total:5750,
    status:'in-progress', paymentStatus:'paid', notes:'العميلة طلبت التوصيل صباحاً',
    createdAt:'2026-12-21T10:30:00+02:00',
    statusHistory:[
      { status:'new', at:'2026-12-21T10:30:00+02:00' },
      { status:'in-progress', at:'2026-12-21T11:00:00+02:00' },
    ] },
];

const paymentStatuses = [
  { id:'pending',  label:{ar:'قيد الانتظار', en:'Pending'},  color:'yellow' },
  { id:'paid',     label:{ar:'مدفوع',        en:'Paid'},     color:'green' },
  { id:'refunded', label:{ar:'مسترد',        en:'Refunded'}, color:'gray' },
  { id:'failed',   label:{ar:'فشل',          en:'Failed'},   color:'red' },
];

const storeSettings = {
  enabled: true,
  currency: 'SAR',
  taxRate: 15,
  shippingFee: 50,
  minOrderAmount: 100,
  deliveryZones: ['الرياض', 'جدة', 'الدمام', 'مكة المكرمة'],
  paymentMethods: { cod:true, mada:true, applePay:true, bankTransfer:true },
  cartRetentionDays: 7,
  confirmationMessage: { ar:'شكراً لطلبك! سنتواصل معك قريباً لتأكيد الطلب.', en:'Thank you for your order! We will contact you soon to confirm.' },
};

const productSchema = {
  desc: 'بيانات المنتج — المخزون يحدد التوفر (0 = نفدت الكمية)',
  fields: [
    { key:'name', type:'text', label:'اسم المنتج', bilingual:true, required:true },
    { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings', required:true },
    { key:'sku', type:'text', label:'SKU', tab:'settings' },
    { key:'shortDesc', type:'textarea', label:'وصف قصير', bilingual:true },
    { key:'fullDesc', type:'textarea', label:'وصف كامل', bilingual:true },
    { key:'categoryId', type:'select', label:'الفئة', tab:'settings', optionsFrom:'productCategories' },
    { key:'price', type:'number', label:'السعر', tab:'settings', required:true },
    { key:'compareAtPrice', type:'number', label:'سعر قبل الخصم', tab:'settings' },
    { key:'taxRate', type:'number', label:'نسبة الضريبة %', tab:'settings' },
    { key:'stock', type:'number', label:'المخزون (0 = نفدت الكمية)', tab:'settings' },
    { key:'status', type:'select', label:'حالة النشر', tab:'settings', options:[
      { value:'published', label:'منشور' },
      { value:'draft', label:'مسودة' },
    ]},
    { key:'images', type:'imageList', label:'الصور (الأولى رئيسية)' },
    { key:'seo.title', type:'text', label:'SEO — عنوان', bilingual:true, tab:'settings' },
    { key:'seo.description', type:'textarea', label:'SEO — وصف', bilingual:true, tab:'settings' },
  ],
};

const categorySchema = {
  desc: 'بيانات الفئة',
  fields: [
    { key:'name', type:'text', label:'اسم الفئة', bilingual:true, required:true },
    { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings', required:true },
    { key:'image', type:'image', label:'الصورة' },
    { key:'order', type:'number', label:'الترتيب', tab:'settings' },
  ],
};




















// /* =========================================================
//    DATA — المتجر: منتجات + فئات + طلبات + إعدادات
//    التوفر = مخزون > 0 ? متوفر : نفدت الكمية
// ========================================================= */

// const productCategories = [
//   { id:'cat-001', name:{ar:'وحدات التكييف', en:'AC Units'}, slug:'ac-units', parentId:null, image:'', order:1, published:true },
//   { id:'cat-002', name:{ar:'قطع الغيار', en:'Spare Parts'}, slug:'spare-parts', parentId:null, image:'', order:2, published:true },
//   { id:'cat-003', name:{ar:'الملحقات', en:'Accessories'}, slug:'accessories', parentId:null, image:'', order:3, published:true },
// ];

// const products = [
//   { id:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, slug:'split-ac-2-ton', sku:'SKU-001',
//     shortDesc:{ar:'مكيف سبليت موفر للطاقة', en:'Energy-efficient split AC'},
//     fullDesc:{ar:'مكيف سبليت بقدرة 2 طن، موفر للطاقة، مع تركيب احترافي من رانكو بيلد.', en:'2-ton split AC, energy efficient, with professional installation from RANKO BUILD.'},
//     categoryId:'cat-001', price:2500, compareAtPrice:3000, taxRate:15, stock:15, status:'published',
//     images:[{url:'assets/img/products/split-2ton.jpg', alt:{ar:'مكيف سبليت 2 طن', en:'2-ton split AC'}}],
//     seo:{ title:{ar:'مكيف سبليت 2 طن | رانكو بيلد', en:'2-Ton Split AC | RANKO BUILD'}, description:{ar:'مكيف سبليت 2 طن بضمان وتركيب احترافي.', en:'2-ton split AC with warranty and professional installation.'}, keywords:{ar:'', en:''}, noindex:false },
//     published:true, order:1 },
//   { id:'prd-002', name:{ar:'وحدة VRF سكنية', en:'Residential VRF Unit'}, slug:'vrf-residential', sku:'SKU-002',
//     shortDesc:{ar:'وحدة VRF سكنية عالية الكفاءة', en:'High-efficiency residential VRF unit'},
//     fullDesc:{ar:'وحدة VRF مصممة للاستخدام السكني، كفاءة عالية وتشغيل هادئ.', en:'VRF unit designed for residential use, high efficiency and quiet operation.'},
//     categoryId:'cat-001', price:8500, compareAtPrice:null, taxRate:15, stock:0, status:'published',
//     images:[{url:'assets/img/products/vrf-unit.jpg', alt:{ar:'وحدة VRF سكنية', en:'Residential VRF'}}],
//     seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
//     published:true, order:2 },
//   { id:'prd-003', name:{ar:'فلتر هواء قابل للتنظيف', en:'Washable Air Filter'}, slug:'washable-air-filter', sku:'SKU-003',
//     shortDesc:{ar:'فلتر هواء قابل للغسل والتنظيف', en:'Washable and reusable air filter'},
//     fullDesc:{ar:'فلتر هواء مصنوع من مواد عالية الجودة، قابل للغسل والتنظيف.', en:'High-quality washable air filter.'},
//     categoryId:'cat-002', price:120, compareAtPrice:150, taxRate:15, stock:40, status:'published',
//     images:[{url:'assets/img/products/air-filter.jpg', alt:{ar:'فلتر هواء', en:'Air filter'}}],
//     seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
//     published:true, order:3 },
// ];

// const storeOrders = [
//   { id:'so-001', orderNumber:'RB-2026-0007',
//     customerName:'محمد الأحمدي', customerPhone:'+966501234567', customerEmail:'m.ahmadi@example.com',
//     customerAddress:'الرياض — حي النرجس، شارع 15',
//     items:[{ productId:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, price:2500, quantity:1 }],
//     subtotal:2500, shipping:50, tax:375, total:2925,
//     status:'new', paymentStatus:'pending', notes:'',
//     createdAt:'2026-12-22T14:00:00+02:00',
//     statusHistory:[{ status:'new', at:'2026-12-22T14:00:00+02:00' }] },
//   { id:'so-002', orderNumber:'RB-2026-0008',
//     customerName:'سارة الزهراني', customerPhone:'+966559876543', customerEmail:'s.zahrani@example.com',
//     customerAddress:'جدة — حي الروضة، شارع الأمير سلطان',
//     items:[{ productId:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, price:2500, quantity:2 }],
//     subtotal:5000, shipping:0, tax:750, total:5750,
//     status:'in-progress', paymentStatus:'paid', notes:'العميلة طلبت التوصيل صباحاً',
//     createdAt:'2026-12-21T10:30:00+02:00',
//     statusHistory:[
//       { status:'new', at:'2026-12-21T10:30:00+02:00' },
//       { status:'in-progress', at:'2026-12-21T11:00:00+02:00' },
//     ] },
// ];

// const paymentStatuses = [
//   { id:'pending',  label:{ar:'قيد الانتظار', en:'Pending'},  color:'yellow' },
//   { id:'paid',     label:{ar:'مدفوع',        en:'Paid'},     color:'green' },
//   { id:'refunded', label:{ar:'مسترد',        en:'Refunded'}, color:'gray' },
//   { id:'failed',   label:{ar:'فشل',          en:'Failed'},   color:'red' },
// ];

// const storeSettings = {
//   enabled: true,
//   currency: 'SAR',
//   taxRate: 15,
//   shippingFee: 50,
//   minOrderAmount: 100,
//   deliveryZones: ['الرياض', 'جدة', 'الدمام', 'مكة المكرمة'],
//   paymentMethods: { cod:true, mada:true, applePay:true, bankTransfer:true },
//   cartRetentionDays: 7,
//   confirmationMessage: { ar:'شكراً لطلبك! سنتواصل معك قريباً لتأكيد الطلب.', en:'Thank you for your order! We will contact you soon to confirm.' },
// };

// /* =========================================================
//    SCHEMAS — محرر المنتج والفئة
//    stock = 0  →  يظهر كـ «نفدت الكمية»
//    stock > 0  →  يظهر كـ «متوفر»
// ========================================================= */
// const productSchema = {
//   desc: 'بيانات المنتج — المخزون يحدد التوفر (0 = نفدت الكمية)',
//   fields: [
//     { key:'name', type:'text', label:'اسم المنتج', bilingual:true },
//     { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings' },
//     { key:'sku', type:'text', label:'SKU', tab:'settings' },
//     { key:'shortDesc', type:'textarea', label:'وصف قصير', bilingual:true },
//     { key:'fullDesc', type:'textarea', label:'وصف كامل', bilingual:true },
//     { key:'categoryId', type:'select', label:'الفئة', tab:'settings', optionsFrom:'productCategories' },
//     { key:'price', type:'number', label:'السعر', tab:'settings' },
//     { key:'compareAtPrice', type:'number', label:'سعر قبل الخصم', tab:'settings' },
//     { key:'taxRate', type:'number', label:'نسبة الضريبة %', tab:'settings' },
//     { key:'stock', type:'number', label:'المخزون (0 = نفدت الكمية)', tab:'settings' },
//     { key:'status', type:'select', label:'حالة النشر', tab:'settings', options:[
//       { value:'published', label:'منشور' },
//       { value:'draft', label:'مسودة' },
//     ]},
//     { key:'images', type:'imageList', label:'الصور (الأولى رئيسية)' },
//     { key:'seo.title', type:'text', label:'SEO — عنوان', bilingual:true, tab:'settings' },
//     { key:'seo.description', type:'textarea', label:'SEO — وصف', bilingual:true, tab:'settings' },
//   ],
// };

// const categorySchema = {
//   desc: 'بيانات الفئة',
//   fields: [
//     { key:'name', type:'text', label:'اسم الفئة', bilingual:true },
//     { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings' },
//     { key:'image', type:'image', label:'الصورة' },
//     { key:'order', type:'number', label:'الترتيب', tab:'settings' },
//   ],
// };




















// /* =========================================================
//    DATA — المتجر: منتجات + فئات + طلبات + إعدادات
// ========================================================= */

// const productCategories = [
//   { id:'cat-001', name:{ar:'وحدات التكييف', en:'AC Units'}, slug:'ac-units', parentId:null, image:'', order:1, published:true },
//   { id:'cat-002', name:{ar:'قطع الغيار', en:'Spare Parts'}, slug:'spare-parts', parentId:null, image:'', order:2, published:true },
//   { id:'cat-003', name:{ar:'الملحقات', en:'Accessories'}, slug:'accessories', parentId:null, image:'', order:3, published:true },
// ];

// const products = [
//   { id:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, slug:'split-ac-2-ton', sku:'SKU-001',
//     shortDesc:{ar:'مكيف سبليت موفر للطاقة', en:'Energy-efficient split AC'},
//     fullDesc:{ar:'مكيف سبليت بقدرة 2 طن، موفر للطاقة، مع تركيب احترافي من رانكو بيلد.', en:'2-ton split AC, energy efficient, with professional installation from RANKO BUILD.'},
//     categoryId:'cat-001', price:2500, compareAtPrice:3000, taxRate:15, stock:15, lowStockThreshold:5, status:'published',
//     images:[{url:'assets/img/products/split-2ton.jpg', alt:{ar:'مكيف سبليت 2 طن', en:'2-ton split AC'}}],
//     seo:{ title:{ar:'مكيف سبليت 2 طن | رانكو بيلد', en:'2-Ton Split AC | RANKO BUILD'}, description:{ar:'مكيف سبليت 2 طن بضمان وتركيب احترافي.', en:'2-ton split AC with warranty and professional installation.'}, keywords:{ar:'', en:''}, noindex:false },
//     published:true, order:1 },
//   { id:'prd-002', name:{ar:'وحدة VRF سكنية', en:'Residential VRF Unit'}, slug:'vrf-residential', sku:'SKU-002',
//     shortDesc:{ar:'وحدة VRF سكنية عالية الكفاءة', en:'High-efficiency residential VRF unit'},
//     fullDesc:{ar:'وحدة VRF مصممة للاستخدام السكني، كفاءة عالية وتشغيل هادئ.', en:'VRF unit designed for residential use, high efficiency and quiet operation.'},
//     categoryId:'cat-001', price:8500, compareAtPrice:null, taxRate:15, stock:0, lowStockThreshold:2, status:'out_of_stock',
//     images:[{url:'assets/img/products/vrf-unit.jpg', alt:{ar:'وحدة VRF سكنية', en:'Residential VRF'}}],
//     seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
//     published:true, order:2 },
//   { id:'prd-003', name:{ar:'فلتر هواء قابل للتنظيف', en:'Washable Air Filter'}, slug:'washable-air-filter', sku:'SKU-003',
//     shortDesc:{ar:'فلتر هواء قابل للغسل والتنظيف', en:'Washable and reusable air filter'},
//     fullDesc:{ar:'فلتر هواء مصنوع من مواد عالية الجودة، قابل للغسل والتنظيف.', en:'High-quality washable air filter.'},
//     categoryId:'cat-002', price:120, compareAtPrice:150, taxRate:15, stock:40, lowStockThreshold:10, status:'published',
//     images:[{url:'assets/img/products/air-filter.jpg', alt:{ar:'فلتر هواء', en:'Air filter'}}],
//     seo:{ title:{ar:'', en:''}, description:{ar:'', en:''}, keywords:{ar:'', en:''}, noindex:false },
//     published:true, order:3 },
// ];

// const storeOrders = [
//   { id:'so-001', orderNumber:'RB-2026-0007',
//     customerName:'محمد الأحمدي', customerPhone:'+966501234567', customerEmail:'m.ahmadi@example.com',
//     customerAddress:'الرياض — حي النرجس، شارع 15',
//     items:[{ productId:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, price:2500, quantity:1 }],
//     subtotal:2500, shipping:50, tax:375, total:2925,
//     status:'new', paymentStatus:'pending', notes:'',
//     createdAt:'2026-12-22T14:00:00+02:00',
//     statusHistory:[{ status:'new', at:'2026-12-22T14:00:00+02:00' }] },
//   { id:'so-002', orderNumber:'RB-2026-0008',
//     customerName:'سارة الزهراني', customerPhone:'+966559876543', customerEmail:'s.zahrani@example.com',
//     customerAddress:'جدة — حي الروضة، شارع الأمير سلطان',
//     items:[{ productId:'prd-001', name:{ar:'مكيف سبليت 2 طن', en:'Split AC 2 Ton'}, price:2500, quantity:2 }],
//     subtotal:5000, shipping:0, tax:750, total:5750,
//     status:'in-progress', paymentStatus:'paid', notes:'العميلة طلبت التوصيل صباحاً',
//     createdAt:'2026-12-21T10:30:00+02:00',
//     statusHistory:[
//       { status:'new', at:'2026-12-21T10:30:00+02:00' },
//       { status:'in-progress', at:'2026-12-21T11:00:00+02:00' },
//     ] },
// ];

// const paymentStatuses = [
//   { id:'pending',  label:{ar:'قيد الانتظار', en:'Pending'},  color:'yellow' },
//   { id:'paid',     label:{ar:'مدفوع',        en:'Paid'},     color:'green' },
//   { id:'refunded', label:{ar:'مسترد',        en:'Refunded'}, color:'gray' },
//   { id:'failed',   label:{ar:'فشل',          en:'Failed'},   color:'red' },
// ];

// const storeSettings = {
//   enabled: true,
//   currency: 'SAR',
//   taxRate: 15,
//   shippingFee: 50,
//   minOrderAmount: 100,
//   deliveryZones: ['الرياض', 'جدة', 'الدمام', 'مكة المكرمة'],
//   paymentMethods: { cod:true, mada:true, applePay:true, bankTransfer:true },
//   cartRetentionDays: 7,
//   confirmationMessage: { ar:'شكراً لطلبك! سنتواصل معك قريباً لتأكيد الطلب.', en:'Thank you for your order! We will contact you soon to confirm.' },
// };

// /* =========================================================
//    SCHEMAS — محرر المنتج والفئة
// ========================================================= */
// const productSchema = {
//   desc: 'بيانات المنتج (اسم، وصف، سعر، مخزون، صور، SEO)',
//   fields: [
//     { key:'name', type:'text', label:'اسم المنتج', bilingual:true },
//     { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings' },
//     { key:'sku', type:'text', label:'SKU', tab:'settings' },
//     { key:'shortDesc', type:'textarea', label:'وصف قصير', bilingual:true },
//     { key:'fullDesc', type:'textarea', label:'وصف كامل', bilingual:true },
//     { key:'categoryId', type:'select', label:'الفئة', tab:'settings', optionsFrom:'productCategories' },
//     { key:'price', type:'number', label:'السعر', tab:'settings' },
//     { key:'compareAtPrice', type:'number', label:'سعر قبل الخصم', tab:'settings' },
//     { key:'taxRate', type:'number', label:'نسبة الضريبة %', tab:'settings' },
//     { key:'stock', type:'number', label:'المخزون', tab:'settings' },
//     { key:'lowStockThreshold', type:'number', label:'حد التنبيه للمخزون', tab:'settings' },
//     { key:'status', type:'select', label:'الحالة', tab:'settings', options:[
//       { value:'published', label:'منشور' },
//       { value:'draft', label:'مسودة' },
//       { value:'out_of_stock', label:'نفد المخزون' },
//     ]},
//     { key:'images', type:'imageList', label:'الصور (الأولى رئيسية)' },
//     { key:'seo.title', type:'text', label:'SEO — عنوان', bilingual:true, tab:'settings' },
//     { key:'seo.description', type:'textarea', label:'SEO — وصف', bilingual:true, tab:'settings' },
//   ],
// };

// const categorySchema = {
//   desc: 'بيانات الفئة',
//   fields: [
//     { key:'name', type:'text', label:'اسم الفئة', bilingual:true },
//     { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings' },
//     { key:'image', type:'image', label:'الصورة' },
//     { key:'order', type:'number', label:'الترتيب', tab:'settings' },
//   ],
// };