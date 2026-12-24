const APP_CONFIG = {
  ADMIN_EMAIL: 'admin@rankobuild.com',
  ADMIN_PASS:  'ranko2026',
  STORAGE_KEY: 'ranko_admin_auth',
};

const ROUTES = {
  '/login':           { title:'تسجيل الدخول', group:'',        page:'login',          icon:'log-in' },
  '/overview':        { title:'نظرة عامة',    group:'عام',     page:'overview',       icon:'layout-dashboard' },
  '/leads':           { title:'الطلبات',      group:'عام',     page:'leads',          icon:'inbox' },
  '/lead-statuses':   { title:'حالات الطلبات', group:'عام',    page:'leadStatuses',   icon:'tags' },
  '/home':            { title:'الصفحة الرئيسية', group:'المحتوى', page:'home',        icon:'file-text' },
  '/about':           { title:'عن الشركة',    group:'المحتوى', page:'about',          icon:'info' },
  '/services':        { title:'الخدمات',      group:'المحتوى', page:'services',       icon:'wrench' },
  '/projects':        { title:'المشاريع',     group:'المحتوى', page:'projects',       icon:'building-2' },
  '/blog':            { title:'المدونة',      group:'المحتوى', page:'blog',           icon:'newspaper' },
  '/faq':             { title:'الأسئلة الشائعة', group:'المحتوى', page:'faq',         icon:'help-circle' },
  '/contact':         { title:'اتصل بنا',     group:'المحتوى', page:'contact',        icon:'phone' },
  '/request-service': { title:'طلب خدمة',     group:'المحتوى', page:'requestService', icon:'file-plus' },
  '/service-template':{ title:'صفحات الخدمات', group:'القوالب', page:'serviceTemplate', icon:'layout-template' },
  '/blog-template':   { title:'مقالات المدونة', group:'القوالب', page:'blogTemplate',  icon:'layout-template' },
  '/collections':     { title:'المجموعات',    group:'القوالب', page:'collections',    icon:'database' },
  '/products':        { title:'المنتجات',      group:'المتجر',  page:'products',       icon:'package' },
  '/product-categories':{ title:'فئات المنتجات', group:'المتجر', page:'productCategories', icon:'folder' },
  '/store-orders':    { title:'طلبات المتجر',  group:'المتجر',  page:'storeOrders',    icon:'shopping-bag' },
  '/store-settings':  { title:'إعدادات المتجر', group:'المتجر', page:'storeSettings',  icon:'settings-2' },
  '/media':           { title:'الوسائط',      group:'مشترك',   page:'media',          icon:'image' },
  '/settings':        { title:'الإعدادات',    group:'مشترك',   page:'settings',       icon:'settings' },
};

const SIDEBAR_GROUPS = [
  { id:'عام',     items:['/overview','/leads','/lead-statuses'] },
  { id:'الصفحات', items:['/home','/about','/services','/projects','/blog','/faq','/contact','/request-service'] },
  { id:'القوالب', items:['/service-template','/blog-template','/collections'] },
  { id:'المتجر',  items:['/products','/product-categories','/store-orders','/store-settings'] },
  { id:'مشترك',   items:['/media','/settings'] },
];
















// const APP_CONFIG = {
//   ADMIN_EMAIL: 'admin@rankobuild.com',
//   ADMIN_PASS:  'ranko2026',
//   STORAGE_KEY: 'ranko_admin_auth',
// };

// const ROUTES = {
//   '/login':           { title:'تسجيل الدخول', group:'',        page:'login',          icon:'log-in' },
//   '/overview':        { title:'نظرة عامة',    group:'عام',     page:'overview',       icon:'layout-dashboard' },
//   '/leads':           { title:'الطلبات',      group:'عام',     page:'leads',          icon:'inbox' },
//   '/lead-statuses':   { title:'حالات الطلبات', group:'عام',    page:'leadStatuses',   icon:'tags' },
//   '/home':            { title:'الصفحة الرئيسية', group:'المحتوى', page:'home',        icon:'file-text' },
//   '/about':           { title:'عن الشركة',    group:'المحتوى', page:'about',          icon:'info' },
//   '/services':        { title:'الخدمات',      group:'المحتوى', page:'services',       icon:'wrench' },
//   '/projects':        { title:'المشاريع',     group:'المحتوى', page:'projects',       icon:'building-2' },
//   '/blog':            { title:'المدونة',      group:'المحتوى', page:'blog',           icon:'newspaper' },
//   '/faq':             { title:'الأسئلة الشائعة', group:'المحتوى', page:'faq',         icon:'help-circle' },
//   '/contact':         { title:'اتصل بنا',     group:'المحتوى', page:'contact',        icon:'phone' },
//   '/request-service': { title:'طلب خدمة',     group:'المحتوى', page:'requestService', icon:'file-plus' },
//   '/service-template':{ title:'صفحات الخدمات', group:'القوالب', page:'serviceTemplate', icon:'layout-template' },
//   '/blog-template':   { title:'مقالات المدونة', group:'القوالب', page:'blogTemplate',  icon:'layout-template' },
//   '/collections':     { title:'المجموعات',    group:'القوالب', page:'collections',    icon:'database' },
//   '/media':           { title:'الوسائط',      group:'مشترك',   page:'media',          icon:'image' },
//   '/settings':        { title:'الإعدادات',    group:'مشترك',   page:'settings',       icon:'settings' },
// };

// const SIDEBAR_GROUPS = [
//   { id:'عام',     items:['/overview','/leads','/lead-statuses'] },
//   { id:'الصفحات', items:['/home','/about','/services','/projects','/blog','/faq','/contact','/request-service'] },
//   { id:'القوالب', items:['/service-template','/blog-template','/collections'] },
//   { id:'مشترك',   items:['/media','/settings'] },
// ];














// /* =========================================================
//    CONFIG — APP + ROUTES + SIDEBAR (بدون قالب الخدمة والمقال)
// ========================================================= */

// const APP_CONFIG = {
//   ADMIN_EMAIL: 'admin@rankobuild.com',
//   ADMIN_PASS:  'ranko2026',
//   STORAGE_KEY: 'ranko_admin_auth',
// };

// const ROUTES = {
//   '/login':           { title:'تسجيل الدخول', group:'',        page:'login',          icon:'log-in' },
//   '/overview':        { title:'نظرة عامة',    group:'عام',     page:'overview',       icon:'layout-dashboard' },
//   '/leads':           { title:'الطلبات',      group:'عام',     page:'leads',          icon:'inbox' },
//   '/lead-statuses':   { title:'حالات الطلبات', group:'عام',    page:'leadStatuses',   icon:'tags' },
//   '/home':            { title:'الصفحة الرئيسية', group:'المحتوى', page:'home',        icon:'file-text' },
//   '/about':           { title:'عن الشركة',    group:'المحتوى', page:'about',          icon:'info' },
//   '/services':        { title:'الخدمات',      group:'المحتوى', page:'services',       icon:'wrench' },
//   '/projects':        { title:'المشاريع',     group:'المحتوى', page:'projects',       icon:'building-2' },
//   '/blog':            { title:'المدونة',      group:'المحتوى', page:'blog',           icon:'newspaper' },
//   '/faq':             { title:'الأسئلة الشائعة', group:'المحتوى', page:'faq',         icon:'help-circle' },
//   '/contact':         { title:'اتصل بنا',     group:'المحتوى', page:'contact',        icon:'phone' },
//   '/request-service': { title:'طلب خدمة',     group:'المحتوى', page:'requestService', icon:'file-plus' },
//   '/collections':     { title:'المجموعات',    group:'القوالب', page:'collections',    icon:'database' },
//   '/media':           { title:'الوسائط',      group:'مشترك',   page:'media',          icon:'image' },
//   '/settings':        { title:'الإعدادات',    group:'مشترك',   page:'settings',       icon:'settings' },
// };

// const SIDEBAR_GROUPS = [
//   { id:'عام',     items:['/overview','/leads','/lead-statuses'] },
//   { id:'الصفحات', items:['/home','/about','/services','/projects','/blog','/faq','/contact','/request-service'] },
//   { id:'القوالب', items:['/collections'] },
//   { id:'مشترك',   items:['/media','/settings'] },
// ];














// /* =========================================================
//    CONFIG — APP + ROUTES + SIDEBAR
// ========================================================= */

// const APP_CONFIG = {
//   ADMIN_EMAIL: 'admin@rankobuild.com',
//   ADMIN_PASS:  'ranko2026',
//   STORAGE_KEY: 'ranko_admin_auth',
// };

// const ROUTES = {
//   '/login':           { title:'تسجيل الدخول', group:'',        page:'login',          icon:'log-in' },
//   '/overview':        { title:'نظرة عامة',    group:'عام',     page:'overview',       icon:'layout-dashboard' },
//   '/leads':           { title:'الطلبات',      group:'عام',     page:'leads',          icon:'inbox' },
//   '/lead-statuses':   { title:'حالات الطلبات', group:'عام',    page:'leadStatuses',   icon:'tags' },
//   '/home':            { title:'الصفحة الرئيسية', group:'المحتوى', page:'home',        icon:'file-text' },
//   '/about':           { title:'عن الشركة',    group:'المحتوى', page:'about',          icon:'info' },
//   '/services':        { title:'الخدمات',      group:'المحتوى', page:'services',       icon:'wrench' },
//   '/projects':        { title:'المشاريع',     group:'المحتوى', page:'projects',       icon:'building-2' },
//   '/blog':            { title:'المدونة',      group:'المحتوى', page:'blog',           icon:'newspaper' },
//   '/faq':             { title:'الأسئلة الشائعة', group:'المحتوى', page:'faq',         icon:'help-circle' },
//   '/contact':         { title:'اتصل بنا',     group:'المحتوى', page:'contact',        icon:'phone' },
//   '/request-service': { title:'طلب خدمة',     group:'المحتوى', page:'requestService', icon:'file-plus' },
//   '/service-template':{ title:'قالب الخدمة',  group:'القوالب', page:'serviceTemplate',icon:'layout-template' },
//   '/blog-template':   { title:'قالب المقال',  group:'القوالب', page:'blogTemplate',   icon:'layout-template' },
//   '/collections':     { title:'المجموعات',    group:'القوالب', page:'collections',    icon:'database' },
//   '/media':           { title:'الوسائط',      group:'مشترك',   page:'media',          icon:'image' },
//   '/settings':        { title:'الإعدادات',    group:'مشترك',   page:'settings',       icon:'settings' },
// };

// const SIDEBAR_GROUPS = [
//   { id:'عام',     items:['/overview','/leads','/lead-statuses'] },
//   { id:'الصفحات', items:['/home','/about','/services','/projects','/blog','/faq','/contact','/request-service'] },
//   { id:'القوالب', items:['/service-template','/blog-template','/collections'] },
//   { id:'مشترك',   items:['/media','/settings'] },
// ];