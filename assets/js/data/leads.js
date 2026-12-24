/* =========================================================
   DATA — LEADS + STATUSES (عربي + رقم طلب)
========================================================= */

const leadSources = {
  'home-service':    { label:'طلب خدمة / صيانة', color:'primary', icon:'home' },
  'request-service': { label:'طلب خدمة هندسية', color:'primary', icon:'file-text' },
  'contact':         { label:'تواصل معنا',      color:'success', icon:'mail' },
};

/* 8 حالات عربية */
const leadStatuses = [
  { id:'new',         label:{ar:'جديد',        en:'New'},         color:'blue',        order:1, isFinal:false, showInFilters:true },
  { id:'waiting',     label:{ar:'انتظار',      en:'Waiting'},     color:'yellow',      order:2, isFinal:false, showInFilters:true },
  { id:'contacted',   label:{ar:'تم التواصل',  en:'Contacted'},   color:'gray',        order:3, isFinal:false, showInFilters:true },
  { id:'in-progress', label:{ar:'قيد التنفيذ', en:'In Progress'}, color:'dark-blue',   order:4, isFinal:false, showInFilters:true },
  { id:'delivered',   label:{ar:'تم التوصيل',  en:'Delivered'},   color:'light-green', order:5, isFinal:false, showInFilters:true },
  { id:'completed',   label:{ar:'مكتمل',       en:'Completed'},   color:'green',       order:6, isFinal:true,  showInFilters:true },
  { id:'cancelled',   label:{ar:'ملغي',        en:'Cancelled'},   color:'red',         order:7, isFinal:true,  showInFilters:true },
  { id:'returned',    label:{ar:'مرتجع',       en:'Returned'},    color:'gray',        order:8, isFinal:true,  showInFilters:true },
];

const leads = [
  { id:'lead-101', orderNumber:'ٍ-2026-0001', type:'home-service', firstName:'أحمد', lastName:'السيد', fullName:'أحمد السيد', phone:'+966501234567', email:null, city:null, service:'صيانة دورية', projectType:null, subject:null, message:'عندي مشكلة في التكييف المركزي ولا يوجد تبريد كافي.', status:'new', notes:'', createdAt:'2026-12-22T14:30:00+02:00' },
  { id:'lead-102', orderNumber:'ٍ-2026-0002', type:'home-service', firstName:'منى', lastName:'عبدالله', fullName:'منى عبدالله', phone:'+966551112233', email:null, city:null, service:'تركيب', projectType:null, subject:null, message:'أحتاج تركيب مكيف سبليت لغرفتين.', status:'contacted', notes:'تم التواصل واتساب', createdAt:'2026-12-21T11:20:00+02:00' },
  { id:'lead-103', orderNumber:'ٍ-2026-0003', type:'request-service', fullName:'خالد محمد', phone:'+966509876543', email:'khaled@example.com', city:'الرياض', service:'أنظمة VRF', projectType:'تجاري', subject:null, message:'مشروع 5000 متر مربع لمجمع تجاري، نحتاج دراسة وتوريد.', status:'in-progress', notes:'تم إرسال عرض سعر', createdAt:'2026-12-21T10:15:00+02:00' },
  { id:'lead-104', orderNumber:'ٍ-2026-0004', type:'request-service', fullName:'شركة البناء الحديث', phone:'+966533334444', email:'info@build.com', city:'جدة', service:'تكييف مركزي', projectType:'حكومي', subject:null, message:'مشروع مبنى حكومي، نحتاج استشارة هندسية.', status:'new', notes:'', createdAt:'2026-12-20T09:40:00+02:00' },
  { id:'lead-105', orderNumber:'ٍ-2026-0005', type:'contact', fullName:'سارة علي', phone:'+966555555555', email:'sara@example.com', city:null, service:null, projectType:null, subject:'استفسار عن الخدمات', message:'أريد معرفة المزيد عن خدمات الصيانة الدورية.', status:'completed', notes:'تم الرد عبر البريد', createdAt:'2026-12-20T09:00:00+02:00' },
  { id:'lead-106', orderNumber:'ٍ-2026-0006', type:'contact', fullName:'محمد الدوسري', phone:'+966566666666', email:'m.dosari@example.com', city:null, service:null, projectType:null, subject:'طلب عرض سعر', message:'أرغب في الحصول على عرض سعر لمشروع فيلا.', status:'new', notes:'', createdAt:'2026-12-19T16:10:00+02:00' },
];














// /* =========================================================
//    DATA — LEADS (طلبات الفورمات)
// ========================================================= */

// const leadSources = {
//   'home-service':    { label:'طلب خدمة / صيانة', color:'primary', icon:'home' },
//   'request-service': { label:'طلب خدمة هندسية', color:'primary', icon:'file-text' },
//   'contact':         { label:'تواصل معنا',      color:'success', icon:'mail' },
// };
// const leadStatuses = [
//   { id:'new',       label:'جديد',       color:'warning' },
//   { id:'contacted', label:'تم التواصل', color:'primary' },
//   { id:'closed',    label:'مغلق',       color:'success' },
// ];

// const leads = [
//   { id:'lead-101', type:'home-service', firstName:'أحمد', lastName:'السيد', fullName:'أحمد السيد', phone:'+966501234567', email:null, city:null, service:'صيانة دورية', projectType:null, subject:null, message:'عندي مشكلة في التكييف المركزي ولا يوجد تبريد كافي.', status:'new', notes:'', createdAt:'2026-12-22T14:30:00+02:00' },
//   { id:'lead-102', type:'home-service', firstName:'منى', lastName:'عبدالله', fullName:'منى عبدالله', phone:'+966551112233', email:null, city:null, service:'تركيب', projectType:null, subject:null, message:'أحتاج تركيب مكيف سبليت لغرفتين.', status:'contacted', notes:'تم التواصل واتساب', createdAt:'2026-12-21T11:20:00+02:00' },
//   { id:'lead-103', type:'request-service', fullName:'خالد محمد', phone:'+966509876543', email:'khaled@example.com', city:'الرياض', service:'أنظمة VRF', projectType:'تجاري', subject:null, message:'مشروع 5000 متر مربع لمجمع تجاري، نحتاج دراسة وتوريد.', status:'contacted', notes:'تم إرسال عرض سعر', createdAt:'2026-12-21T10:15:00+02:00' },
//   { id:'lead-104', type:'request-service', fullName:'شركة البناء الحديث', phone:'+966533334444', email:'info@build.com', city:'جدة', service:'تكييف مركزي', projectType:'حكومي', subject:null, message:'مشروع مبنى حكومي، نحتاج استشارة هندسية.', status:'new', notes:'', createdAt:'2026-12-20T09:40:00+02:00' },
//   { id:'lead-105', type:'contact', fullName:'سارة علي', phone:'+966555555555', email:'sara@example.com', city:null, service:null, projectType:null, subject:'استفسار عن الخدمات', message:'أريد معرفة المزيد عن خدمات الصيانة الدورية.', status:'closed', notes:'تم الرد عبر البريد', createdAt:'2026-12-20T09:00:00+02:00' },
//   { id:'lead-106', type:'contact', fullName:'محمد الدوسري', phone:'+966566666666', email:'m.dosari@example.com', city:null, service:null, projectType:null, subject:'طلب عرض سعر', message:'أرغب في الحصول على عرض سعر لمشروع فيلا.', status:'new', notes:'', createdAt:'2026-12-19T16:10:00+02:00' },
// ];