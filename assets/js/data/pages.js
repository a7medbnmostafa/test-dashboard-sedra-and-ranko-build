/* =========================================================
   DATA — SUBPAGE BLOCKS + GENERIC SCHEMAS
========================================================= */

const pageBlocksMap = {
  about: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/about-hero.jpg', bgImageAlt:{ar:'عن رانكو بيلد', en:'About RANKO BUILD'}, heading:{ar:'خبرة هندسية وتخطيط متكامل قبل التنفيذ', en:'Engineering Expertise & Integrated Planning Before Execution'}, desc:{ar:'رانكو بيلد لحلول التكييف والتركيب والمشاريع الهندسية.', en:'RANKO BUILD for HVAC, installation, and engineering projects.'} } },
    { id:'intro', labelAr:'من نحن', labelEn:'Intro', anchor:'#intro', icon:'users', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ eyebrow:{ar:'منهجنا الهندسي', en:'Our Engineering Approach'}, heading:{ar:'تخطيط وتصميم وتنفيذ وفق معايير واضحة', en:'Planning, Design & Execution by Clear Standards'}, paragraph1:{ar:'نبدأ دائماً بدراسة احتياجات المشروع والمساحات والأحمال الحرارية قبل اختيار الأنظمة المناسبة.', en:'We always start by studying project needs, spaces, and thermal loads before selecting suitable systems.'}, paragraph2:{ar:'نعمل على تنسيق متكامل بين فرق التصميم والتنفيذ لضمان جودة التشغيل والتسليم.', en:'We coordinate closely between design and execution teams to ensure operational quality and smooth handover.'}, image:'/images/about-team.jpg', imageAlt:{ar:'فريق رانكو بيلد', en:'RANKO BUILD team'}, badgeLine1:{ar:'VRF & VRV', en:'VRF & VRV'}, badgeLine2:{ar:'الرياض • المملكة العربية السعودية', en:'Riyadh • Saudi Arabia'} } },
  ],
  services: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/services-hero.jpg', bgImageAlt:{ar:'خدمات رانكو بيلد', en:'RANKO BUILD Services'}, heading:{ar:'خدماتنا', en:'Our Services'}, desc:{ar:'حلول متكاملة في التكييف والتهوية والتركيب والصيانة.', en:'Integrated HVAC, ventilation, installation & maintenance solutions.'} } },
    { id:'grid', labelAr:'شبكة الخدمات (12)', labelEn:'Grid', anchor:'#grid', icon:'grid', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ heading:{ar:'نقدم مجموعة شاملة من الخدمات', en:'A Comprehensive Range of Services'}, desc:{ar:'اختر الخدمة المناسبة لمشروعك.', en:'Choose the service suitable for your project.'}, serviceIds:['svc-vrf','svc-central','svc-duct','svc-chiller','svc-maintenance','svc-ventilation','svc-installation','svc-vrv','svc-split','svc-ahu','svc-insulation','svc-contracts'] } },
  ],
  projects: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/projects-hero.jpg', bgImageAlt:{ar:'مشاريع رانكو بيلد', en:'RANKO BUILD Projects'}, heading:{ar:'المشاريع', en:'Projects'}, desc:{ar:'نماذج من أعمالنا في قطاعات متعددة.', en:'Selected work across sectors.'} } },
    { id:'sectors', labelAr:'بطاقات القطاعات', labelEn:'Sectors', anchor:'#sectors', icon:'building-2', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ sectorIds:['prj-01','prj-02','prj-03','prj-04','prj-05','prj-06'] } },
  ],
  blog: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/blog-hero.jpg', bgImageAlt:{ar:'المدونة', en:'Blog'}, heading:{ar:'المدونة', en:'Blog'}, desc:{ar:'مقالات هندسية ومعرفة تقنية.', en:'Engineering articles and technical insights.'} } },
    { id:'grid', labelAr:'شبكة المقالات', labelEn:'Grid', anchor:'#grid', icon:'file-text', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ heading:{ar:'مقالاتنا', en:'Our Articles'}, desc:{ar:'أحدث المقالات المنشورة.', en:'Latest published articles.'}, postIds:['post-1','post-2','post-3','post-4'] } },
  ],
  faq: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/faq-hero.jpg', bgImageAlt:{ar:'الأسئلة الشائعة', en:'FAQ'}, heading:{ar:'الأسئلة الشائعة', en:'FAQ'}, desc:{ar:'إجابات على أكثر الأسئلة تكرارًا.', en:'Answers to frequent questions.'} } },
    { id:'items', labelAr:'الأسئلة', labelEn:'Items', anchor:'#items', icon:'help-circle', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ heading:{ar:'كيف نساعدك؟', en:'How can we help?'}, desc:{ar:'ابحث في الأسئلة الشائعة.', en:'Search the FAQ.'}, faqIds:['faq-1','faq-2','faq-3','faq-4'] } },
  ],
  contact: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/contact-hero.jpg', bgImageAlt:{ar:'اتصل بنا', en:'Contact Us'}, heading:{ar:'فريق رانكو بيلد جاهز لخدمتك', en:'RANKO BUILD Team is Ready to Serve You'}, desc:{ar:'تواصل معنا للاستفسارات وطلب عروض الأسعار.', en:'Contact us for inquiries and quotes.'} } },
    { id:'form', labelAr:'نموذج التواصل', labelEn:'Contact Form', anchor:'#form', icon:'mail', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ eyebrow:{ar:'تواصل معنا', en:'Get in touch'}, heading:{ar:'أرسل لنا رسالة', en:'Send us a message'}, desc:{ar:'سنرد عليك في أقرب وقت.', en:'We will get back to you soon.'}, submitLabel:{ar:'إرسال الرسالة', en:'Send Message'}, receiveEmail:'info@rankobuild.com' } },
  ],
  requestService: [
    { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ bgImage:'/images/request-hero.jpg', bgImageAlt:{ar:'طلب خدمة', en:'Request Service'}, heading:{ar:'طلب خدمة', en:'Request a Service'}, desc:{ar:'أخبرنا عن مشروعك وسنعود إليك بعرض سعر.', en:'Tell us about your project and we will send a quote.'} } },
    { id:'form', labelAr:'نموذج طلب الخدمة', labelEn:'Request Form', anchor:'#form', icon:'file-text', visible:true, status:'published', publishedAt:'2026-12-20T10:00:00+02:00',
      data:{ eyebrow:{ar:'طلب خدمة هندسية', en:'Engineering Service Request'}, heading:{ar:'أخبرنا عن مشروعك', en:'Tell us about your project'}, desc:{ar:'املأ النموذج وسنتواصل معك.', en:'Fill the form and we will contact you.'}, submitLabel:{ar:'إرسال طلب الخدمة', en:'Send Request'}, receiveWhatsapp:'+966569040790' } },
  ],
};

const genericSchemas = {
  hero: { desc:'صورة خلفية + H1 + وصف', fields:[
    {key:'bgImage', type:'image', label:'صورة الخلفية'},
    {key:'bgImageAlt', type:'text', label:'alt صورة الخلفية', bilingual:true},
    {key:'heading', type:'text', label:'العنوان الرئيسي (H1)', bilingual:true},
    {key:'desc', type:'text', label:'النص التعريفي', bilingual:true},
  ]},
  intro: { desc:'عنوان + فقرتان + صورة + شارة', fields:[
    {key:'eyebrow', type:'text', label:'النص العلوي الصغير', bilingual:true},
    {key:'heading', type:'text', label:'العنوان (H2)', bilingual:true},
    {key:'paragraph1', type:'textarea', label:'الفقرة الأولى', bilingual:true},
    {key:'paragraph2', type:'textarea', label:'الفقرة الثانية', bilingual:true},
    {key:'image', type:'image', label:'الصورة'},
    {key:'imageAlt', type:'text', label:'alt الصورة', bilingual:true},
    {key:'badgeLine1', type:'text', label:'شارة - السطر الأول', bilingual:true},
    {key:'badgeLine2', type:'text', label:'شارة - السطر الثاني', bilingual:true},
  ]},
  grid: { desc:'عنوان + وصف + اختيار عناصر', fields:[
    {key:'heading', type:'text', label:'العنوان (H2)', bilingual:true},
    {key:'desc', type:'text', label:'الوصف', bilingual:true},
    {key:'serviceIds', type:'reference', label:'الخدمات المعروضة', collection:'services', tab:'settings'},
    {key:'postIds', type:'reference', label:'المقالات المعروضة', collection:'services', tab:'settings'},
  ]},
  sectors: { desc:'اختيار القطاعات', fields:[
    {key:'sectorIds', type:'reference', label:'القطاعات المعروضة', collection:'projects', tab:'settings'},
  ]},
  items: { desc:'عنوان + وصف + اختيار الأسئلة', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'desc', type:'text', label:'الوصف', bilingual:true},
    {key:'faqIds', type:'reference', label:'الأسئلة المعروضة', collection:'services', tab:'settings'},
  ]},
  form: { desc:'نموذج + إعدادات الاستقبال', fields:[
    {key:'eyebrow', type:'text', label:'النص العلوي', bilingual:true},
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'desc', type:'text', label:'الوصف', bilingual:true},
    {key:'submitLabel', type:'text', label:'نص زر الإرسال', bilingual:true},
    {key:'receiveEmail', type:'text', label:'إيميل الاستقبال'},
    {key:'receiveWhatsapp', type:'text', label:'رقم واتساب الاستقبال'},
  ]},
};





















// /* =========================================================
//    DATA — SUBPAGE BLOCKS + GENERIC SCHEMAS
// ========================================================= */

// const pageBlocksMap = {
//   about: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/about-hero.jpg', bgImageAlt:{ar:'عن الشركة', en:'About us'}, heading:{ar:'عن رانكو بيلد', en:'About RANKO BUILD'}, desc:{ar:'شركة سعودية متخصصة في حلول التكييف والتهوية منذ ٢٠١٤.', en:'A Saudi company specializing in HVAC solutions since 2014.'} } },
//     { id:'intro', labelAr:'من نحن', labelEn:'Intro', anchor:'#intro', icon:'users', visible:true, status:'published',
//       data:{ eyebrow:{ar:'من نحن', en:'About Us'}, heading:{ar:'خبرة تمتد لأكثر من ١٢ عامًا', en:'Over 12 years of experience'}, paragraph1:{ar:'رانكو بيلد شركة سعودية متخصصة في تصميم وتنفيذ أنظمة التكييف والتهوية.', en:'RANKO BUILD is a Saudi company specialized in HVAC design and delivery.'}, paragraph2:{ar:'نخدم عملاءنا في جميع مناطق المملكة بفريق هندسي معتمد.', en:'We serve clients across the Kingdom with a certified engineering team.'}, image:'/images/about-team.jpg', imageAlt:{ar:'فريق العمل', en:'Team'}, badgeLine1:{ar:'VRF & VRV', en:'VRF & VRV'}, badgeLine2:{ar:'الرياض • المملكة العربية السعودية', en:'Riyadh • Saudi Arabia'} } },
//   ],
//   services: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/services-hero.jpg', bgImageAlt:{ar:'خدماتنا', en:'Services'}, heading:{ar:'خدماتنا', en:'Our Services'}, desc:{ar:'حلول متكاملة لكل احتياجاتك.', en:'Integrated solutions for your needs.'} } },
//     { id:'grid', labelAr:'شبكة الخدمات', labelEn:'Grid', anchor:'#grid', icon:'grid', visible:true, status:'published',
//       data:{ heading:{ar:'نقدم مجموعة شاملة', en:'A comprehensive range'}, desc:{ar:'اختر التصنيف لعرض الخدمات.', en:'Choose a category.'}, serviceIds:['svc-vrf','svc-central','svc-duct','svc-chiller','svc-maintenance','svc-ventilation','svc-installation'] } },
//   ],
//   projects: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/projects-hero.jpg', bgImageAlt:{ar:'المشاريع', en:'Projects'}, heading:{ar:'المشاريع', en:'Projects'}, desc:{ar:'نفذنا مشاريع في قطاعات متعددة.', en:'We delivered projects across sectors.'} } },
//     { id:'sectors', labelAr:'بطاقات القطاعات', labelEn:'Sectors', anchor:'#sectors', icon:'building-2', visible:true, status:'published',
//       data:{ sectorIds:['prj-01','prj-02','prj-03','prj-04','prj-05','prj-06'] } },
//   ],
//   blog: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/blog-hero.jpg', bgImageAlt:{ar:'المدونة', en:'Blog'}, heading:{ar:'المدونة', en:'Blog'}, desc:{ar:'مقالات هندسية ومعرفة تقنية.', en:'Engineering articles and technical insights.'} } },
//     { id:'grid', labelAr:'شبكة المقالات', labelEn:'Grid', anchor:'#grid', icon:'file-text', visible:true, status:'published',
//       data:{ heading:{ar:'مقالاتنا', en:'Our Articles'}, desc:{ar:'أحدث المقالات المنشورة.', en:'Latest published articles.'}, postIds:['post-1','post-2','post-3','post-4'] } },
//   ],
//   faq: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/faq-hero.jpg', bgImageAlt:{ar:'الأسئلة الشائعة', en:'FAQ'}, heading:{ar:'الأسئلة الشائعة', en:'FAQ'}, desc:{ar:'إجابات على أكثر الأسئلة تكرارًا.', en:'Answers to frequent questions.'} } },
//     { id:'items', labelAr:'الأسئلة', labelEn:'Items', anchor:'#items', icon:'help-circle', visible:true, status:'published',
//       data:{ heading:{ar:'كيف نساعدك؟', en:'How can we help?'}, desc:{ar:'ابحث في الأسئلة الشائعة.', en:'Search the FAQ.'}, faqIds:['faq-1','faq-2','faq-3','faq-4'] } },
//   ],
//   contact: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/contact-hero.jpg', bgImageAlt:{ar:'اتصل بنا', en:'Contact Us'}, heading:{ar:'اتصل بنا', en:'Contact Us'}, desc:{ar:'فريقنا جاهز للرد على استفساراتك.', en:'Our team is ready to answer.'} } },
//     { id:'form', labelAr:'نموذج التواصل', labelEn:'Contact Form', anchor:'#form', icon:'mail', visible:true, status:'published',
//       data:{ eyebrow:{ar:'تواصل معنا', en:'Get in touch'}, heading:{ar:'أرسل لنا رسالة', en:'Send us a message'}, desc:{ar:'سنرد عليك في أقرب وقت.', en:'We will get back to you soon.'}, submitLabel:{ar:'إرسال الرسالة', en:'Send Message'}, receiveEmail:'agmywaled22@gmail.com' } },
//   ],
//   requestService: [
//     { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'image', visible:true, status:'published',
//       data:{ bgImage:'/images/request-hero.jpg', bgImageAlt:{ar:'طلب خدمة', en:'Request Service'}, heading:{ar:'طلب خدمة', en:'Request a Service'}, desc:{ar:'أخبرنا عن مشروعك وسنعود إليك بعرض سعر.', en:'Tell us about your project and we will send a quote.'} } },
//     { id:'form', labelAr:'نموذج طلب الخدمة', labelEn:'Request Form', anchor:'#form', icon:'file-text', visible:true, status:'published',
//       data:{ eyebrow:{ar:'طلب خدمة هندسية', en:'Engineering Service Request'}, heading:{ar:'أخبرنا عن مشروعك', en:'Tell us about your project'}, desc:{ar:'املأ النموذج وسنتواصل معك.', en:'Fill the form and we will contact you.'}, submitLabel:{ar:'إرسال طلب الخدمة', en:'Send Request'}, receiveWhatsapp:'+966542382030' } },
//   ],
// };

// const genericSchemas = {
//   hero: { desc:'صورة خلفية + H1 + وصف', fields:[
//     {key:'bgImage', type:'image', label:'صورة الخلفية'},
//     {key:'bgImageAlt', type:'text', label:'alt صورة الخلفية', bilingual:true},
//     {key:'heading', type:'text', label:'العنوان الرئيسي (H1)', bilingual:true},
//     {key:'desc', type:'text', label:'النص التعريفي', bilingual:true},
//   ]},
//   intro: { desc:'عنوان + فقرتان + صورة + شارة', fields:[
//     {key:'eyebrow', type:'text', label:'النص العلوي الصغير', bilingual:true},
//     {key:'heading', type:'text', label:'العنوان (H2)', bilingual:true},
//     {key:'paragraph1', type:'textarea', label:'الفقرة الأولى', bilingual:true},
//     {key:'paragraph2', type:'textarea', label:'الفقرة الثانية', bilingual:true},
//     {key:'image', type:'image', label:'الصورة'},
//     {key:'imageAlt', type:'text', label:'alt الصورة', bilingual:true},
//     {key:'badgeLine1', type:'text', label:'شارة - السطر الأول', bilingual:true},
//     {key:'badgeLine2', type:'text', label:'شارة - السطر الثاني', bilingual:true},
//   ]},
//   grid: { desc:'عنوان + وصف + اختيار عناصر', fields:[
//     {key:'heading', type:'text', label:'العنوان (H2)', bilingual:true},
//     {key:'desc', type:'text', label:'الوصف', bilingual:true},
//     {key:'serviceIds', type:'reference', label:'الخدمات المعروضة', collection:'services', tab:'settings'},
//     {key:'postIds', type:'reference', label:'المقالات المعروضة', collection:'services', tab:'settings'},
//   ]},
//   sectors: { desc:'اختيار القطاعات', fields:[
//     {key:'sectorIds', type:'reference', label:'القطاعات المعروضة', collection:'projects', tab:'settings'},
//   ]},
//   items: { desc:'عنوان + وصف + اختيار الأسئلة', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'desc', type:'text', label:'الوصف', bilingual:true},
//     {key:'faqIds', type:'reference', label:'الأسئلة المعروضة', collection:'services', tab:'settings'},
//   ]},
//   form: { desc:'نموذج + إعدادات الاستقبال', fields:[
//     {key:'eyebrow', type:'text', label:'النص العلوي', bilingual:true},
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'desc', type:'text', label:'الوصف', bilingual:true},
//     {key:'submitLabel', type:'text', label:'نص زر الإرسال', bilingual:true},
//     {key:'receiveEmail', type:'text', label:'إيميل الاستقبال'},
//     {key:'receiveWhatsapp', type:'text', label:'رقم واتساب الاستقبال'},
//   ]},
// };