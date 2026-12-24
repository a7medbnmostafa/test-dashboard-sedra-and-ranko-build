/* =========================================================
   DATA — MEDIA FILES
   المسارات في assets/img/ — لما الصور تُنسخ تظهر تلقائيًا
   والـ onerror في الـ UI يفعّل placeholder محلي
========================================================= */

const mediaFiles = [
  { id:'med-1', name:'hero-1.jpg', url:'assets/img/hero-1.jpg', size:'245 KB', date:'2026-12-22', alt:{ar:'فريق تركيب أنظمة التكييف', en:'HVAC installation team'} },
  { id:'med-2', name:'hero-2.jpg', url:'assets/img/hero-2.jpg', size:'312 KB', date:'2026-12-22', alt:{ar:'وحدة تكييف مركزي', en:'Central AC unit'} },
  { id:'med-3', name:'hero-3.jpg', url:'assets/img/hero-3.jpg', size:'290 KB', date:'2026-12-22', alt:{ar:'مشروع هندسي متكامل', en:'Integrated engineering project'} },
  { id:'med-4', name:'about.jpg', url:'assets/img/about.jpg', size:'198 KB', date:'2026-12-21', alt:{ar:'فريق رانكو بيلد', en:'RANKO BUILD team'} },
  { id:'med-5', name:'about-team.jpg', url:'assets/img/about-team.jpg', size:'220 KB', date:'2026-12-21', alt:{ar:'مهندسو رانكو بيلد', en:'RANKO BUILD engineers'} },
  { id:'med-6', name:'about-hero.jpg', url:'assets/img/about-hero.jpg', size:'260 KB', date:'2026-12-21', alt:{ar:'عن رانكو بيلد', en:'About RANKO BUILD'} },
  { id:'med-7', name:'services-hero.jpg', url:'assets/img/services-hero.jpg', size:'275 KB', date:'2026-12-20', alt:{ar:'خدمات التكييف والتهوية', en:'HVAC services'} },
  { id:'med-8', name:'projects-hero.jpg', url:'assets/img/projects-hero.jpg', size:'300 KB', date:'2026-12-20', alt:{ar:'مشاريع رانكو بيلد', en:'RANKO BUILD projects'} },
  { id:'med-9', name:'blog-hero.jpg', url:'assets/img/blog-hero.jpg', size:'210 KB', date:'2026-12-20', alt:{ar:'المدونة الهندسية', en:'Engineering blog'} },
  { id:'med-10', name:'faq-hero.jpg', url:'assets/img/faq-hero.jpg', size:'190 KB', date:'2026-12-20', alt:{ar:'الأسئلة الشائعة', en:'FAQ'} },
  { id:'med-11', name:'contact-hero.jpg', url:'assets/img/contact-hero.jpg', size:'205 KB', date:'2026-12-20', alt:{ar:'تواصل مع رانكو بيلد', en:'Contact RANKO BUILD'} },
  { id:'med-12', name:'request-hero.jpg', url:'assets/img/request-hero.jpg', size:'215 KB', date:'2026-12-20', alt:{ar:'طلب خدمة هندسية', en:'Request an engineering service'} },
];














// /* =========================================================
//    DATA — MEDIA FILES (مسارات أصول الموقع الحقيقية)
// ========================================================= */

// const mediaFiles = [
//   { id:'med-1', name:'hero-1.jpg', url:'/images/hero-1.jpg', size:'245 KB', date:'2026-12-22', alt:{ar:'فريق تركيب أنظمة التكييف', en:'HVAC installation team'} },
//   { id:'med-2', name:'hero-2.jpg', url:'/images/hero-2.jpg', size:'312 KB', date:'2026-12-22', alt:{ar:'وحدة تكييف مركزي', en:'Central AC unit'} },
//   { id:'med-3', name:'hero-3.jpg', url:'/images/hero-3.jpg', size:'290 KB', date:'2026-12-22', alt:{ar:'مشروع هندسي متكامل', en:'Integrated engineering project'} },
//   { id:'med-4', name:'about.jpg', url:'/images/about.jpg', size:'198 KB', date:'2026-12-21', alt:{ar:'فريق رانكو بيلد', en:'RANKO BUILD team'} },
//   { id:'med-5', name:'about-team.jpg', url:'/images/about-team.jpg', size:'220 KB', date:'2026-12-21', alt:{ar:'مهندسو رانكو بيلد', en:'RANKO BUILD engineers'} },
//   { id:'med-6', name:'about-hero.jpg', url:'/images/about-hero.jpg', size:'260 KB', date:'2026-12-21', alt:{ar:'عن رانكو بيلد', en:'About RANKO BUILD'} },
//   { id:'med-7', name:'services-hero.jpg', url:'/images/services-hero.jpg', size:'275 KB', date:'2026-12-20', alt:{ar:'خدمات التكييف والتهوية', en:'HVAC services'} },
//   { id:'med-8', name:'projects-hero.jpg', url:'/images/projects-hero.jpg', size:'300 KB', date:'2026-12-20', alt:{ar:'مشاريع رانكو بيلد', en:'RANKO BUILD projects'} },
//   { id:'med-9', name:'blog-hero.jpg', url:'/images/blog-hero.jpg', size:'210 KB', date:'2026-12-20', alt:{ar:'المدونة الهندسية', en:'Engineering blog'} },
//   { id:'med-10', name:'faq-hero.jpg', url:'/images/faq-hero.jpg', size:'190 KB', date:'2026-12-20', alt:{ar:'الأسئلة الشائعة', en:'FAQ'} },
//   { id:'med-11', name:'contact-hero.jpg', url:'/images/contact-hero.jpg', size:'205 KB', date:'2026-12-20', alt:{ar:'تواصل مع رانكو بيلد', en:'Contact RANKO BUILD'} },
//   { id:'med-12', name:'request-hero.jpg', url:'/images/request-hero.jpg', size:'215 KB', date:'2026-12-20', alt:{ar:'طلب خدمة هندسية', en:'Request an engineering service'} },
// ];













// /* =========================================================
//    DATA — MEDIA FILES
// ========================================================= */

// const mediaFiles = [
//   { id:'med-1', name:'hero-1.jpg', url:'https://picsum.photos/seed/hero1/800/600', size:'245 KB', date:'2026-12-22' },
//   { id:'med-2', name:'hero-2.jpg', url:'https://picsum.photos/seed/hero2/800/600', size:'312 KB', date:'2026-12-22' },
//   { id:'med-3', name:'about.jpg',  url:'https://picsum.photos/seed/about/800/600', size:'198 KB', date:'2026-12-21' },
//   { id:'med-4', name:'prj-01.jpg', url:'https://picsum.photos/seed/prj01/800/600', size:'420 KB', date:'2026-12-20' },
//   { id:'med-5', name:'prj-02.jpg', url:'https://picsum.photos/seed/prj02/800/600', size:'388 KB', date:'2026-12-19' },
// ];