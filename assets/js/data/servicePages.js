/* =========================================================
   DATA — SERVICE PAGES (12 صفحة)
   كل خدمة ليها صفحتها التفصيلية
========================================================= */

const servicePages = {
  'svc-vrf': {
    heroTitle:{ar:'أنظمة VRF', en:'VRF Systems'},
    heroDesc:{ar:'أنظمة التكييف المتغيرة التدفق — كفاءة عالية وتوزيع دقيق للتبريد.', en:'Variable Refrigerant Flow systems — high efficiency and precise cooling distribution.'},
    heroImage:'assets/img/services/vrf-hero.jpg',
    introTitle:{ar:'ما هي أنظمة VRF؟', en:'What are VRF Systems?'},
    introParagraph:{ar:'أنظمة VRF هي أنظمة تكييف متعددة الوحدات تعمل بمبرد واحد وموزّع مركزي، توفّر كفاءة عالية في الطاقة وتوزيعاً دقيقاً للتبريد عبر جميع الوحدات في المبنى.', en:'VRF systems are multi-unit AC systems running from a single refrigerant source with a central distributor, offering high energy efficiency and precise cooling distribution across all units.'},
    introImage:'assets/img/services/vrf-intro.jpg',
    features:[
      {title:{ar:'كفاءة عالية', en:'High Efficiency'}, desc:{ar:'توفير في استهلاك الطاقة بنسبة تصل إلى 40%', en:'Up to 40% savings in energy consumption'}},
      {title:{ar:'تحكم مستقل', en:'Independent Control'}, desc:{ar:'تحكم منفصل في كل وحدة داخلة', en:'Independent control for each indoor unit'}},
      {title:{ar:'تركيب مرن', en:'Flexible Installation'}, desc:{ar:'أنابيب أطول ومرونة في التوزيع', en:'Longer piping and flexible distribution'}},
      {title:{ar:'تشغيل هادئ', en:'Quiet Operation'}, desc:{ar:'مستويات صوت منخفضة', en:'Low sound levels'}},
    ],
    ctaTitle:{ar:'تحتاج نظام VRF لمشروعك؟', en:'Need a VRF system for your project?'},
    ctaDesc:{ar:'تواصل معنا للحصول على استشارة هندسية وعرض سعر.', en:'Contact us for engineering consultation and a quote.'},
    ctaButton:{ar:'اطلب استشارة', en:'Request a consultation'},
    seo:{ title:{ar:'أنظمة VRF | رانكو بيلد', en:'VRF Systems | RANKO BUILD'}, description:{ar:'تصميم وتنفيذ أنظمة VRF.', en:'Design and delivery of VRF systems.'}, keywords:{ar:'',en:''}, noindex:false }
  },
  'svc-central': {
    heroTitle:{ar:'تكييف مركزي', en:'Central AC'},
    heroDesc:{ar:'حلول التكييف المركزي للمنشآت الكبيرة.', en:'Central AC solutions for large facilities.'},
    heroImage:'assets/img/services/central-hero.jpg',
    introTitle:{ar:'ما هو التكييف المركزي؟', en:'What is Central AC?'},
    introParagraph:{ar:'نظام تكييف مركزي يعمل على تبريد الهواء في نقطة واحدة وتوزيعه عبر مجاري الهواء لكل المنشأة.', en:'A central AC system cools air at one point and distributes it through ductwork to the entire facility.'},
    introImage:'assets/img/services/central-intro.jpg',
    features:[
      {title:{ar:'مناسب للمشاريع الكبيرة', en:'Suitable for Large Projects'}, desc:{ar:'مثالي للمنشآت الطبية والتجارية والصناعية', en:'Ideal for healthcare, commercial, and industrial facilities'}},
      {title:{ar:'هواء نقي موزّع', en:'Clean Distributed Air'}, desc:{ar:'فلترة عالية للهواء موزّع لكل الأقسام', en:'High air filtration distributed to all areas'}},
      {title:{ar:'كفاءة تشغيل', en:'Operating Efficiency'}, desc:{ar:'توفير في الطاقة مقارنة بالأنظمة المستقلة', en:'Energy savings compared to standalone systems'}},
      {title:{ar:'صيانة منظمة', en:'Organized Maintenance'}, desc:{ar:'صيانة من نقطة واحدة', en:'Maintenance from a single point'}},
    ],
    ctaTitle:{ar:'مشروعك يحتاج تكييف مركزي؟', en:'Does your project need Central AC?'},
    ctaDesc:{ar:'فريقنا جاهز للدراسة والتنفيذ.', en:'Our team is ready to study and execute.'},
    ctaButton:{ar:'اطلب استشارة', en:'Request a consultation'},
    seo:{ title:{ar:'تكييف مركزي | رانكو بيلد', en:'Central AC | RANKO BUILD'}, description:{ar:'حلول تكييف مركزي.', en:'Central AC solutions.'}, keywords:{ar:'',en:''}, noindex:false }
  },
  // ... باقي 10 خدمات
};

/* Helper: توليد صفحة افتراضية لأي خدمة مفيهاش صفحة */
function ensureServicePage(serviceId) {
  if (servicePages[serviceId]) return servicePages[serviceId];
  const svc = collections.services.find(s => s.id === serviceId);
  if (!svc) return null;
  servicePages[serviceId] = {
    heroTitle: { ar: svc.title.ar, en: svc.title.en },
    heroDesc: { ar: svc.description?.ar || '', en: svc.description?.en || '' },
    heroImage: svc.image || '',
    introTitle: { ar: svc.title.ar, en: svc.title.en },
    introParagraph: { ar: svc.description?.ar || '', en: svc.description?.en || '' },
    introImage: svc.image || '',
    features: [
      {title:{ar:'جودة عالية', en:'High Quality'}, desc:{ar:'تنفيذ احترافي', en:'Professional execution'}},
      {title:{ar:'التزام بالمواعيد', en:'On-Time Delivery'}, desc:{ar:'تسليم في الموعد', en:'Delivered on time'}},
    ],
    ctaTitle: { ar:'تحتاج هذه الخدمة؟', en:'Need this service?' },
    ctaDesc: { ar:'تواصل معنا اليوم.', en:'Contact us today.' },
    ctaButton: { ar:'اطلب الخدمة', en:'Request the service' },
    seo: svc.seo || { title:{ar:'',en:''}, description:{ar:'',en:''}, keywords:{ar:'',en:''}, noindex:false }
  };
  return servicePages[serviceId];
}

const servicePageSchema = {
  desc: 'محتوى صفحة الخدمة (هيرو، مقدمة، مميزات، دعوة للإجراء، SEO)',
  fields: [
    { key:'heroTitle', type:'text', label:'الهيرو — العنوان', bilingual:true },
    { key:'heroDesc', type:'textarea', label:'الهيرو — الوصف', bilingual:true },
    { key:'heroImage', type:'image', label:'الهيرو — صورة الخلفية' },
    { key:'introTitle', type:'text', label:'المقدمة — العنوان', bilingual:true },
    { key:'introParagraph', type:'textarea', label:'المقدمة — الفقرة', bilingual:true },
    { key:'introImage', type:'image', label:'المقدمة — الصورة' },
    { key:'features', type:'repeat', label:'المميزات', itemLabel:'ميزة', itemFields:[
      { key:'title', type:'text', label:'عنوان الميزة', bilingual:true },
      { key:'desc', type:'textarea', label:'وصف الميزة', bilingual:true },
    ]},
    { key:'ctaTitle', type:'text', label:'CTA — العنوان', bilingual:true },
    { key:'ctaDesc', type:'textarea', label:'CTA — الوصف', bilingual:true },
    { key:'ctaButton', type:'text', label:'CTA — نص الزر', bilingual:true },
    { key:'seo.title', type:'text', label:'SEO — عنوان', bilingual:true, tab:'settings' },
    { key:'seo.description', type:'textarea', label:'SEO — وصف', bilingual:true, tab:'settings' },
    { key:'seo.keywords', type:'text', label:'SEO — كلمات مفتاحية', bilingual:true, tab:'settings' },
  ],
};