/* =========================================================
   DATA — HOME BLOCKS + SCHEMAS (المحتوى الحقيقي)
========================================================= */

const homeBlocks = [
  { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'home', visible:true, status:'published', publishedAt:'2026-12-22T09:40:00+02:00', updatedAt:'2026-12-22T09:40:00+02:00',
    data:{ eyebrow:{ar:'حلول التكييف والتهوية', en:'HVAC & Ventilation Solutions'}, heading:{ar:'رانكو بيلد لحلول التكييف والتركيب والمشاريع الهندسية', en:'RANKO BUILD for HVAC, Installation & Engineering Projects'}, ctaLabel:{ar:'اطلب خدمة الآن', en:'Request a Service Now'}, ctaLink:'#contact', secondaryCtaLabel:{ar:'استعرض المشاريع', en:'Browse Projects'}, secondaryCtaLink:'#projects', images:[{url:'/images/hero-1.jpg', alt:{ar:'تنفيذ أنظمة تكييف', en:'HVAC execution'}},{url:'/images/hero-2.jpg', alt:{ar:'وحدات تكييف مركزية', en:'Central AC units'}},{url:'/images/hero-3.jpg', alt:{ar:'مشروع هندسي', en:'Engineering project'}}], interval:5 } },
  { id:'about', labelAr:'من نحن', labelEn:'About', anchor:'#about', icon:'building-2', visible:true, status:'published', publishedAt:'2026-12-21T14:10:00+02:00', updatedAt:'2026-12-21T14:10:00+02:00',
    data:{ heading:{ar:'خبرة هندسية وتخطيط متكامل قبل التنفيذ', en:'Engineering Expertise & Integrated Planning Before Execution'}, paragraph:{ar:'نعمل في رانكو بيلد على دراسة احتياجات المشروع بدقة، وتصميم الحلول الهندسية المناسبة، ثم تنفيذها وفق أعلى معايير الجودة والسلامة.', en:'At RANKO BUILD, we study project requirements carefully, design suitable engineering solutions, and execute them to the highest quality and safety standards.'}, features:[{icon:'DraftingCompass', title:{ar:'دراسة وتخطيط هندسي', en:'Engineering Study & Planning'}, desc:{ar:'تقييم دقيق للمساحات والأحمال الحرارية قبل البدء', en:'Accurate assessment of spaces and thermal loads before starting'}},{icon:'Ruler', title:{ar:'تصميم أنظمة متكاملة', en:'Integrated System Design'}, desc:{ar:'اختيار أنسب أنظمة التكييف والتهوية لكل مشروع', en:'Selecting optimal HVAC systems for every project'}},{icon:'HardHat', title:{ar:'تنفيذ احترافي', en:'Professional Execution'}, desc:{ar:'فرق فنية متخصصة والتزام كامل بالمواصفات', en:'Specialized technical teams with full spec compliance'}},{icon:'ClipboardCheck', title:{ar:'اختبار وتشغيل', en:'Testing & Commissioning'}, desc:{ar:'مراجعة التشغيل والكفاءة قبل تسليم المشروع', en:'Operational and efficiency review prior to handover'}}], ctaLabel:{ar:'اعرف المزيد', en:'Learn more'}, ctaLink:'#about', image:'/images/about.jpg', imageAlt:{ar:'فريق رانكو بيلد', en:'RANKO BUILD team'}, stats:[{value:0, prefix:'', suffix:'+', label:{ar:'أنظمة التكييف المركزي وVRF', en:'Central AC & VRF Systems'}},{value:0, prefix:'', suffix:'+', label:{ar:'وحدات التكييف المنفذة', en:'AC Units Delivered'}},{value:0, prefix:'', suffix:'+', label:{ar:'مشاريع التكييف والتهوية', en:'HVAC Projects'}},{value:0, prefix:'', suffix:'+', label:{ar:'عملاء راضون حول المملكة', en:'Satisfied Clients Across KSA'}}] } },
  { id:'services', labelAr:'خدماتنا', labelEn:'Services', anchor:'#services', icon:'wrench', visible:true, status:'published', publishedAt:'2026-12-20T11:30:00+02:00', updatedAt:'2026-12-20T11:30:00+02:00',
    data:{ heading:{ar:'خدماتنا', en:'Our Services'}, description:{ar:'حلول متكاملة في التكييف والتهوية والتركيب والصيانة', en:'Integrated HVAC, ventilation, installation & maintenance solutions'}, ctaLabel:{ar:'استكشف جميع خدماتنا', en:'Explore all services'}, ctaLink:'#services', serviceIds:['svc-vrf','svc-central','svc-duct','svc-chiller','svc-maintenance','svc-ventilation','svc-installation'] } },
  { id:'projects', labelAr:'المشاريع', labelEn:'Projects', anchor:'#projects', icon:'building', visible:true, status:'published', publishedAt:'2026-12-19T16:05:00+02:00', updatedAt:'2026-12-19T16:05:00+02:00',
    data:{ heading:{ar:'مشاريعنا', en:'Our Projects'}, description:{ar:'نماذج من أعمالنا في قطاعات متعددة', en:'Selected work across sectors'}, ctaLabel:{ar:'استكشف جميع المشاريع', en:'Explore all projects'}, ctaLink:'#projects', projectTabs:[{id:'medical', labelAr:'منشآت طبية', labelEn:'Healthcare', projectIds:['prj-01','prj-02','prj-03']},{id:'residential', labelAr:'سكنية', labelEn:'Residential', projectIds:['prj-04','prj-05','prj-06']}] } },
  { id:'brands', labelAr:'العلامات التجارية', labelEn:'Brands', anchor:'#brands', icon:'award', visible:true, status:'published', publishedAt:'2026-12-18T10:20:00+02:00', updatedAt:'2026-12-18T10:20:00+02:00',
    data:{ heading:{ar:'علامات تجارية عالمية في أنظمة التكييف', en:'Global Brands in HVAC Systems'}, description:{ar:'نعتمد على علامات موثوقة في التوريد والتركيب', en:'We rely on trusted brands for supply and installation'}, brandIds:['brd-zamil','brd-systemair','brd-york','brd-ogeneral','brd-coolex','brd-daikin'], speed:30 } },
  { id:'warranty', labelAr:'الضمان', labelEn:'Warranty', anchor:'#warranty', icon:'shield-check', visible:true, status:'published', publishedAt:'2026-12-17T09:00:00+02:00', updatedAt:'2026-12-17T09:00:00+02:00',
    data:{ heading:{ar:'دعم مستمر يتجاوز مرحلة التركيب', en:'Continuous Support Beyond Installation'}, paragraph:{ar:'نلتزم بتقديم الضمان والدعم الفني والصيانة بعد تسليم المشروع.', en:'We are committed to warranty, technical support, and maintenance after project handover.'}, items:[{title:{ar:'ضمان أعمال التركيب', en:'Installation Warranty'}, desc:{ar:'ضمان على جودة التنفيذ والتركيب', en:'Warranty on execution and installation quality'}},{title:{ar:'ضمان المصنع', en:'Manufacturer Warranty'}, desc:{ar:'حسب شروط وضمان الشركة المصنعة', en:'Per manufacturer terms and warranty'}},{title:{ar:'الصيانة وإصلاح الأعطال', en:'Maintenance & Repair'}, desc:{ar:'فرق فنية جاهزة للصيانة وإصلاح الأعطال', en:'Technical teams ready for maintenance and repair'}},{title:{ar:'خدمات ما بعد البيع', en:'After-Sales Services'}, desc:{ar:'متابعة ودعم مستمر بعد التسليم', en:'Continuous follow-up and support after handover'}}], ctaHeading:{ar:'تحتاج دعماً لمشروعك؟', en:'Need support for your project?'}, ctaDescription:{ar:'تواصل معنا اليوم', en:'Contact us today'}, cta1Label:{ar:'اتصل بنا', en:'Call us'}, cta1Link:'tel:0569040790', cta2Label:{ar:'راسلنا', en:'Message us'}, cta2Link:'#contact' } },
  { id:'contact', labelAr:'تواصل', labelEn:'Contact', anchor:'#contact', icon:'phone', visible:true, status:'published', publishedAt:'2026-12-16T13:45:00+02:00', updatedAt:'2026-12-16T13:45:00+02:00',
    data:{ heading:{ar:'فريق رانكو بيلد جاهز لخدمتك', en:'RANKO BUILD Team is Ready to Serve You'}, description:{ar:'تواصل معنا لطلب الخدمة أو الاستشارة الهندسية', en:'Contact us for service requests or engineering consultation'}, badge:{ar:'متاحون الآن', en:'Available now'}, steps:[{title:{ar:'أرسل طلبك', en:'Send your request'}, desc:{ar:'عبر النموذج أو واتساب', en:'Via form or WhatsApp'}},{title:{ar:'نراجع الطلب', en:'We review it'}, desc:{ar:'خلال ساعات العمل', en:'During working hours'}},{title:{ar:'نعود إليك', en:'We get back'}, desc:{ar:'بعرض سعر مفصّل', en:'With a detailed quote'}}], whatsappLabel:{ar:'راسلنا على واتساب', en:'Message us on WhatsApp'}, workingHours:{ar:'السبت – الخميس: ٨ص – ١٠م', en:'Sat – Thu: 8AM – 10PM'}, formLabels:[{label:{ar:'الاسم الأول', en:'First name'}},{label:{ar:'اسم العائلة', en:'Last name'}},{label:{ar:'رقم الجوال', en:'Phone number'}},{label:{ar:'الخدمة', en:'Service'}},{label:{ar:'وصف الطلب', en:'Request description'}}], submitLabel:{ar:'إرسال الطلب', en:'Send request'}, consentLabel:{ar:'أوافق على معالجة بياناتي', en:'I agree to my data being processed'}, formServiceIds:['svc-vrf','svc-central','svc-duct'] } },
  { id:'testimonials', labelAr:'شهادات العملاء', labelEn:'Testimonials', anchor:'#testimonials', icon:'message-square-quote', visible:true, status:'published', publishedAt:'2026-12-15T12:00:00+02:00', updatedAt:'2026-12-15T12:00:00+02:00',
    data:{ heading:{ar:'شهادات نفتخر بها', en:'Testimonials We Are Proud Of'}, description:{ar:'آراء وتجارب عملائنا', en:'Feedback from our clients'}, testimonialIds:['tst-01','tst-02','tst-03','tst-04','tst-05'] } },
];

const homeSchemas = {
  hero: { desc:'نص علوي، عنوان رئيسي، أزرار، 3 صور خلفية', fields:[
    {key:'eyebrow', type:'text', label:'نص علوي صغير (Eyebrow)', bilingual:true},
    {key:'heading', type:'text', label:'العنوان الرئيسي', bilingual:true},
    {key:'ctaLabel', type:'text', label:'زر 1: النص', bilingual:true},
    {key:'ctaLink', type:'link', label:'زر 1: الرابط'},
    {key:'secondaryCtaLabel', type:'text', label:'زر 2: النص', bilingual:true},
    {key:'secondaryCtaLink', type:'link', label:'زر 2: الرابط'},
    {key:'images', type:'imageList', label:'صور الخلفية (3 صور + alt)'},
    {key:'interval', type:'number', label:'مدة تبديل الصور (ثانية)'},
  ]},
  about: { desc:'عنوان، فقرة، 4 مزايا، زر، صورة، 4 أرقام', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'paragraph', type:'textarea', label:'الفقرة التعريفية', bilingual:true},
    {key:'features', type:'repeat', label:'المزايا', itemLabel:'ميزة', itemFields:[
      {key:'icon', type:'icon', label:'الأيقونة'},
      {key:'title', type:'text', label:'النص', bilingual:true},
      {key:'desc', type:'textarea', label:'الوصف', bilingual:true},
    ]},
    {key:'ctaLabel', type:'text', label:'زر «اعرف المزيد»: النص', bilingual:true},
    {key:'ctaLink', type:'link', label:'زر «اعرف المزيد»: الرابط'},
    {key:'image', type:'image', label:'الصورة'},
    {key:'imageAlt', type:'text', label:'alt الصورة', bilingual:true},
    {key:'stats', type:'repeat', label:'الأرقام (العدّادات)', itemLabel:'رقم', itemFields:[
      {key:'value', type:'number', label:'القيمة'},
      {key:'prefix', type:'text', label:'بادئة'},
      {key:'suffix', type:'text', label:'لاحقة'},
      {key:'label', type:'text', label:'الوصف', bilingual:true},
    ]},
  ]},
  services: { desc:'عنوان، سطر تعريفي، زر، اختيار الخدمات (7)', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'description', type:'text', label:'السطر التعريفي', bilingual:true},
    {key:'ctaLabel', type:'text', label:'زر «استكشف جميع خدماتنا»: النص', bilingual:true},
    {key:'ctaLink', type:'link', label:'زر «استكشف جميع خدماتنا»: الرابط'},
    {key:'serviceIds', type:'reference', label:'اختيار الخدمات المعروضة + ترتيبها', collection:'services', tab:'settings'},
  ]},
  projects: { desc:'عنوان، وصف، زر، تبويبان للمشاريع', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'description', type:'textarea', label:'الوصف', bilingual:true},
    {key:'ctaLabel', type:'text', label:'زر «استكشف جميع المشاريع»: النص', bilingual:true},
    {key:'ctaLink', type:'link', label:'زر «استكشف جميع المشاريع»: الرابط'},
    {key:'projectTabs', type:'projectTabs', label:'تبويبات المشاريع', tab:'settings'},
  ]},
  brands: { desc:'عنوان، وصف، اختيار اللوجوهات (6)، سرعة الحركة', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'description', type:'text', label:'الوصف', bilingual:true},
    {key:'brandIds', type:'reference', label:'اختيار اللوجوهات + ترتيبها', collection:'brands', tab:'settings'},
    {key:'speed', type:'number', label:'سرعة حركة الشريط'},
  ]},
  warranty: { desc:'عنوان، فقرة، 4 بنود، بلوك CTA', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'paragraph', type:'textarea', label:'الفقرة', bilingual:true},
    {key:'items', type:'repeat', label:'البنود', itemLabel:'بند', itemFields:[
      {key:'title', type:'text', label:'العنوان', bilingual:true},
      {key:'desc', type:'textarea', label:'الوصف', bilingual:true},
    ]},
    {key:'ctaHeading', type:'text', label:'CTA: العنوان', bilingual:true},
    {key:'ctaDescription', type:'text', label:'CTA: النص', bilingual:true},
    {key:'cta1Label', type:'text', label:'CTA زر 1: النص', bilingual:true},
    {key:'cta1Link', type:'link', label:'CTA زر 1: الرابط'},
    {key:'cta2Label', type:'text', label:'CTA زر 2: النص', bilingual:true},
    {key:'cta2Link', type:'link', label:'CTA زر 2: الرابط'},
  ]},
  contact: { desc:'عنوان، وصف، شارة، 3 خطوات، واتساب، ساعات، فورم', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'description', type:'text', label:'الوصف', bilingual:true},
    {key:'badge', type:'text', label:'الشارة الصغيرة', bilingual:true},
    {key:'steps', type:'repeat', label:'الخطوات', itemLabel:'خطوة', itemFields:[
      {key:'title', type:'text', label:'العنوان', bilingual:true},
      {key:'desc', type:'textarea', label:'الوصف', bilingual:true},
    ]},
    {key:'whatsappLabel', type:'text', label:'زر واتساب: النص', bilingual:true},
    {key:'workingHours', type:'text', label:'ساعات العمل', bilingual:true},
    {key:'formLabels', type:'repeat', label:'تسميات حقول الفورم', itemLabel:'حقل', itemFields:[
      {key:'label', type:'text', label:'التسمية', bilingual:true},
    ]},
    {key:'submitLabel', type:'text', label:'نص زر الإرسال', bilingual:true},
    {key:'consentLabel', type:'text', label:'نص الموافقة', bilingual:true},
    {key:'formServiceIds', type:'reference', label:'قائمة الخدمات في القائمة المنسدلة', collection:'services', tab:'settings'},
  ]},
  testimonials: { desc:'عنوان، وصف، اختيار 5 شهادات', fields:[
    {key:'heading', type:'text', label:'العنوان', bilingual:true},
    {key:'description', type:'text', label:'الوصف', bilingual:true},
    {key:'testimonialIds', type:'reference', label:'اختيار الشهادات + ترتيبها', collection:'testimonials', tab:'settings'},
  ]},
};




























// /* =========================================================
//    DATA — HOME BLOCKS + SCHEMAS
// ========================================================= */

// const homeBlocks = [
//   { id:'hero', labelAr:'الهيرو', labelEn:'Hero', anchor:'#hero', icon:'home', visible:true, status:'published', updatedAt:'2026-12-22T09:40:00+02:00',
//     data:{ eyebrow:{ar:'حلول تكييف متكاملة', en:'Integrated HVAC solutions'}, heading:{ar:'نصمم وننفذ أنظمة تكييف موثوقة لمشاريعك', en:'We design and deliver reliable HVAC systems for your projects'}, ctaLabel:{ar:'اطلب استشارة', en:'Request a consultation'}, ctaLink:'#contact', secondaryCtaLabel:{ar:'شاهد أعمالنا', en:'See our work'}, secondaryCtaLink:'#projects', images:[{url:'/images/hero-1.jpg', alt:{ar:'فريق التركيب', en:'Installation team'}},{url:'/images/hero-2.jpg', alt:{ar:'وحدة تكييف مركزية', en:'Central AC unit'}},{url:'/images/hero-3.jpg', alt:{ar:'مشروع تجاري', en:'Commercial project'}}], interval:5 } },
//   { id:'about', labelAr:'من نحن', labelEn:'About', anchor:'#about', icon:'building-2', visible:true, status:'published', updatedAt:'2026-12-21T14:10:00+02:00',
//     data:{ heading:{ar:'من نحن', en:'About us'}, paragraph:{ar:'رانكو بيلد شركة متخصصة في تصميم وتنفيذ أنظمة التكييف والتهوية، بخبرة تمتد لأكثر من ١٢ عامًا في السوق السعودي.', en:'RANKO BUILD specializes in designing and delivering HVAC systems, with over 12 years of experience in the Saudi market.'}, features:[{icon:'ShieldCheck', title:{ar:'جودة مضمونة', en:'Guaranteed quality'}, desc:{ar:'التزام كامل بالمواصفات القياسية', en:'Full compliance with standard specs'}},{icon:'Clock', title:{ar:'التزام بالمواعيد', en:'On-time delivery'}, desc:{ar:'تسليم المشاريع في الوقت المحدد', en:'Projects delivered on schedule'}},{icon:'Users', title:{ar:'فريق معتمد', en:'Certified team'}, desc:{ar:'مهندسون وفنيون معتمدون', en:'Certified engineers & technicians'}},{icon:'Headset', title:{ar:'دعم متواصل', en:'Ongoing support'}, desc:{ar:'صيانة ودعم بعد التركيب', en:'Maintenance and support after installation'}}], ctaLabel:{ar:'اعرف المزيد', en:'Learn more'}, ctaLink:'#about', image:'/images/about.jpg', imageAlt:{ar:'فريق رانكو بيلد', en:'RANKO BUILD team'}, stats:[{value:12, prefix:'+', suffix:'', label:{ar:'سنة خبرة', en:'Years of experience'}},{value:450, prefix:'', suffix:'+', label:{ar:'مشروع منجز', en:'Projects delivered'}},{value:98, prefix:'', suffix:'%', label:{ar:'رضا العملاء', en:'Client satisfaction'}},{value:60, prefix:'', suffix:'+', label:{ar:'مهندس وفني', en:'Engineers & technicians'}}] } },
//   { id:'services', labelAr:'خدماتنا', labelEn:'Services', anchor:'#services', icon:'wrench', visible:true, status:'published', updatedAt:'2026-12-20T11:30:00+02:00',
//     data:{ heading:{ar:'خدماتنا', en:'Our services'}, description:{ar:'حلول متكاملة تناسب كل احتياجاتك', en:'Integrated solutions for every need'}, ctaLabel:{ar:'استكشف جميع خدماتنا', en:'Explore all services'}, ctaLink:'#services', serviceIds:['svc-vrf','svc-central','svc-duct'] } },
//   { id:'projects', labelAr:'المشاريع', labelEn:'Projects', anchor:'#projects', icon:'building', visible:true, status:'published', updatedAt:'2026-12-19T16:05:00+02:00',
//     data:{ heading:{ar:'مشاريعنا', en:'Our projects'}, description:{ar:'نفذنا مشاريع في قطاعات متعددة', en:'We delivered projects across sectors'}, ctaLabel:{ar:'استكشف جميع المشاريع', en:'Explore all projects'}, ctaLink:'#projects', projectTabs:[{id:'medical', labelAr:'منشآت طبية', labelEn:'Healthcare', projectIds:['prj-01','prj-02']},{id:'residential', labelAr:'سكنية', labelEn:'Residential', projectIds:['prj-04']}] } },
//   { id:'brands', labelAr:'العلامات التجارية', labelEn:'Brands', anchor:'#brands', icon:'award', visible:true, status:'published', updatedAt:'2026-12-18T10:20:00+02:00',
//     data:{ heading:{ar:'علامات نفخر بها', en:'Brands we work with'}, description:{ar:'شراكات مع أبرز العلامات العالمية', en:'Partnerships with leading global brands'}, brandIds:['brd-zamil','brd-daikin','brd-lg'], speed:30 } },
//   { id:'warranty', labelAr:'الضمان', labelEn:'Warranty', anchor:'#warranty', icon:'shield-check', visible:true, status:'published', updatedAt:'2026-12-17T09:00:00+02:00',
//     data:{ heading:{ar:'ضمان شامل', en:'Comprehensive warranty'}, paragraph:{ar:'نقدم ضمانًا موثوقًا على جميع أعمالنا، مع صيانة دورية واستجابة سريعة لأي طارئ.', en:'We provide a reliable warranty on all our work, with periodic maintenance and fast response.'}, items:[{title:{ar:'ضمان التركيب', en:'Installation warranty'}, desc:{ar:'سنتان على التركيب', en:'2 years on installation'}},{title:{ar:'ضمان الأجهزة', en:'Equipment warranty'}, desc:{ar:'حسب الشركة المصنعة', en:'Per manufacturer'}},{title:{ar:'صيانة دورية', en:'Periodic maintenance'}, desc:{ar:'زيارات مجدولة', en:'Scheduled visits'}},{title:{ar:'استجابة سريعة', en:'Fast response'}, desc:{ar:'خلال ٢٤ ساعة', en:'Within 24 hours'}}], ctaHeading:{ar:'تحتاج ضمانًا لمشروعك؟', en:'Need warranty for your project?'}, ctaDescription:{ar:'تواصل معنا اليوم', en:'Contact us today'}, cta1Label:{ar:'اتصل بنا', en:'Call us'}, cta1Link:'tel:+966500000000', cta2Label:{ar:'راسلنا', en:'Message us'}, cta2Link:'#contact' } },
//   { id:'contact', labelAr:'تواصل', labelEn:'Contact', anchor:'#contact', icon:'phone', visible:true, status:'published', updatedAt:'2026-12-16T13:45:00+02:00',
//     data:{ heading:{ar:'تواصل معنا', en:'Get in touch'}, description:{ar:'فريقنا جاهز للرد على استفساراتك', en:'Our team is ready to answer your questions'}, badge:{ar:'متاحون الآن', en:'Available now'}, steps:[{title:{ar:'أرسل طلبك', en:'Send your request'}, desc:{ar:'عبر النموذج أو واتساب', en:'Via form or WhatsApp'}},{title:{ar:'نراجع الطلب', en:'We review it'}, desc:{ar:'خلال ساعات العمل', en:'During working hours'}},{title:{ar:'نعود إليك', en:'We get back'}, desc:{ar:'بعرض سعر مفصّل', en:'With a detailed quote'}}], whatsappLabel:{ar:'راسلنا على واتساب', en:'Message us on WhatsApp'}, workingHours:{ar:'الأحد - الخميس: ٨ص - ٦م', en:'Sun - Thu: 8AM - 6PM'}, formLabels:[{label:{ar:'الاسم الأول', en:'First name'}},{label:{ar:'اسم العائلة', en:'Last name'}},{label:{ar:'رقم الجوال', en:'Phone number'}},{label:{ar:'الخدمة', en:'Service'}},{label:{ar:'وصف الطلب', en:'Request description'}}], submitLabel:{ar:'إرسال الطلب', en:'Send request'}, consentLabel:{ar:'أوافق على معالجة بياناتي', en:'I agree to my data being processed'}, formServiceIds:['svc-vrf','svc-central'] } },
//   { id:'testimonials', labelAr:'شهادات العملاء', labelEn:'Testimonials', anchor:'#testimonials', icon:'message-square-quote', visible:true, status:'draft', updatedAt:'2026-12-15T12:00:00+02:00',
//     data:{ heading:{ar:'ماذا يقول عملاؤنا', en:'What our clients say'}, description:{ar:'آراء حقيقية من عملائنا', en:'Real feedback from our clients'}, testimonialIds:['tst-01','tst-02','tst-03','tst-04','tst-05'] } },
// ];

// const homeSchemas = {
//   hero: { desc:'نص علوي، عنوان رئيسي، أزرار، 3 صور خلفية', fields:[
//     {key:'eyebrow', type:'text', label:'نص علوي صغير (Eyebrow)', bilingual:true},
//     {key:'heading', type:'text', label:'العنوان الرئيسي', bilingual:true},
//     {key:'ctaLabel', type:'text', label:'زر 1: النص', bilingual:true},
//     {key:'ctaLink', type:'link', label:'زر 1: الرابط'},
//     {key:'secondaryCtaLabel', type:'text', label:'زر 2: النص', bilingual:true},
//     {key:'secondaryCtaLink', type:'link', label:'زر 2: الرابط'},
//     {key:'images', type:'imageList', label:'صور الخلفية (3 صور + alt)'},
//     {key:'interval', type:'number', label:'مدة تبديل الصور (ثانية)'},
//   ]},
//   about: { desc:'عنوان، فقرة، 4 مزايا، زر، صورة، 4 أرقام', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'paragraph', type:'textarea', label:'الفقرة التعريفية', bilingual:true},
//     {key:'features', type:'repeat', label:'المزايا (4)', itemLabel:'ميزة', itemFields:[
//       {key:'icon', type:'icon', label:'الأيقونة'},
//       {key:'title', type:'text', label:'النص', bilingual:true},
//       {key:'desc', type:'textarea', label:'الوصف', bilingual:true},
//     ]},
//     {key:'ctaLabel', type:'text', label:'زر «اعرف المزيد»: النص', bilingual:true},
//     {key:'ctaLink', type:'link', label:'زر «اعرف المزيد»: الرابط'},
//     {key:'image', type:'image', label:'الصورة'},
//     {key:'imageAlt', type:'text', label:'alt الصورة', bilingual:true},
//     {key:'stats', type:'repeat', label:'الأرقام (4)', itemLabel:'رقم', itemFields:[
//       {key:'value', type:'number', label:'القيمة'},
//       {key:'prefix', type:'text', label:'بادئة'},
//       {key:'suffix', type:'text', label:'لاحقة'},
//       {key:'label', type:'text', label:'الوصف', bilingual:true},
//     ]},
//   ]},
//   services: { desc:'عنوان، سطر تعريفي، زر، اختيار الخدمات', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'description', type:'text', label:'السطر التعريفي', bilingual:true},
//     {key:'ctaLabel', type:'text', label:'زر «استكشف جميع خدماتنا»: النص', bilingual:true},
//     {key:'ctaLink', type:'link', label:'زر «استكشف جميع خدماتنا»: الرابط'},
//     {key:'serviceIds', type:'reference', label:'اختيار الخدمات المعروضة + ترتيبها', collection:'services', tab:'settings'},
//   ]},
//   projects: { desc:'عنوان، وصف، زر، تبويبان للمشاريع', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'description', type:'textarea', label:'الوصف', bilingual:true},
//     {key:'ctaLabel', type:'text', label:'زر «استكشف جميع المشاريع»: النص', bilingual:true},
//     {key:'ctaLink', type:'link', label:'زر «استكشف جميع المشاريع»: الرابط'},
//     {key:'projectTabs', type:'projectTabs', label:'تبويبات المشاريع', tab:'settings'},
//   ]},
//   brands: { desc:'عنوان، وصف، اختيار اللوجوهات، سرعة الحركة', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'description', type:'text', label:'الوصف', bilingual:true},
//     {key:'brandIds', type:'reference', label:'اختيار اللوجوهات + ترتيبها', collection:'brands', tab:'settings'},
//     {key:'speed', type:'number', label:'سرعة حركة الشريط'},
//   ]},
//   warranty: { desc:'عنوان، فقرة، 4 بنود، بلوك CTA', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'paragraph', type:'textarea', label:'الفقرة', bilingual:true},
//     {key:'items', type:'repeat', label:'البنود (4)', itemLabel:'بند', itemFields:[
//       {key:'title', type:'text', label:'العنوان', bilingual:true},
//       {key:'desc', type:'textarea', label:'الوصف', bilingual:true},
//     ]},
//     {key:'ctaHeading', type:'text', label:'CTA: العنوان', bilingual:true},
//     {key:'ctaDescription', type:'text', label:'CTA: النص', bilingual:true},
//     {key:'cta1Label', type:'text', label:'CTA زر 1: النص', bilingual:true},
//     {key:'cta1Link', type:'link', label:'CTA زر 1: الرابط'},
//     {key:'cta2Label', type:'text', label:'CTA زر 2: النص', bilingual:true},
//     {key:'cta2Link', type:'link', label:'CTA زر 2: الرابط'},
//   ]},
//   contact: { desc:'عنوان، وصف، شارة، 3 خطوات، واتساب، ساعات، فورم', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'description', type:'text', label:'الوصف', bilingual:true},
//     {key:'badge', type:'text', label:'الشارة الصغيرة', bilingual:true},
//     {key:'steps', type:'repeat', label:'الخطوات (3)', itemLabel:'خطوة', itemFields:[
//       {key:'title', type:'text', label:'العنوان', bilingual:true},
//       {key:'desc', type:'textarea', label:'الوصف', bilingual:true},
//     ]},
//     {key:'whatsappLabel', type:'text', label:'زر واتساب: النص', bilingual:true},
//     {key:'workingHours', type:'text', label:'ساعات العمل', bilingual:true},
//     {key:'formLabels', type:'repeat', label:'تسميات حقول الفورم (5)', itemLabel:'حقل', itemFields:[
//       {key:'label', type:'text', label:'التسمية', bilingual:true},
//     ]},
//     {key:'submitLabel', type:'text', label:'نص زر الإرسال', bilingual:true},
//     {key:'consentLabel', type:'text', label:'نص الموافقة', bilingual:true},
//     {key:'formServiceIds', type:'reference', label:'قائمة الخدمات في القائمة المنسدلة', collection:'services', tab:'settings'},
//   ]},
//   testimonials: { desc:'عنوان، وصف، اختيار 5 شهادات', fields:[
//     {key:'heading', type:'text', label:'العنوان', bilingual:true},
//     {key:'description', type:'text', label:'الوصف', bilingual:true},
//     {key:'testimonialIds', type:'reference', label:'اختيار 5 شهادات + ترتيبها', collection:'testimonials', tab:'settings'},
//   ]},
// };