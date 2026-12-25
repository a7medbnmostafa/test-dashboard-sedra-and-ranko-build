/* =========================================================
   DATA — COLLECTIONS (كامل + schemas للمحرر)
========================================================= */

const collections = {
  services: [
    { id:'svc-vrf', title:{ar:'أنظمة VRF', en:'VRF Systems'}, slug:'vrf-systems', order:1, published:true,
      description:{ar:'أنظمة التكييف المتغيرة التدفق VRF توفّر كفاءة عالية في الطاقة وتوزيعاً دقيقاً للتبريد عبر جميع الوحدات.', en:'Variable Refrigerant Flow systems for high energy efficiency and precise cooling distribution across all units.'},
      image:'assets/img/services/vrf.jpg', icon:'wind',
      seo:{ title:{ar:'أنظمة VRF | رانكو بيلد', en:'VRF Systems | RANKO BUILD'}, description:{ar:'تصميم وتنفيذ أنظمة VRF للمشاريع.', en:'Design and delivery of VRF systems for projects.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-central', title:{ar:'تكييف مركزي', en:'Central AC'}, slug:'central-ac', order:2, published:true,
      description:{ar:'حلول التكييف المركزي للمنشآت الكبيرة بكل أنواعها بما فيها المنشآت الطبية والتجارية.', en:'Central AC solutions for large facilities including healthcare and commercial.'},
      image:'assets/img/services/central.jpg', icon:'building-2',
      seo:{ title:{ar:'تكييف مركزي | رانكو بيلد', en:'Central AC | RANKO BUILD'}, description:{ar:'حلول تكييف مركزي للمشاريع.', en:'Central AC solutions for projects.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-duct', title:{ar:'مجاري الهواء (دكت)', en:'Ductwork'}, slug:'ductwork', order:3, published:true,
      description:{ar:'تصنيع وتركيب مجاري الهواء بجميع الأشكال والمقاسات والمواد.', en:'Fabrication and installation of air ducts in all shapes, sizes, and materials.'},
      image:'assets/img/services/duct.jpg', icon:'wind',
      seo:{ title:{ar:'مجاري الهواء | رانكو بيلد', en:'Ductwork | RANKO BUILD'}, description:{ar:'تصنيع وتركيب مجاري الهواء.', en:'Air duct fabrication and installation.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-chiller', title:{ar:'تشيلرات', en:'Chillers'}, slug:'chillers', order:4, published:true,
      description:{ar:'توريد وتركيب وصيانة التشيلرات المبردة بالماء والهواء.', en:'Supply, installation, and maintenance of water-cooled and air-cooled chillers.'},
      image:'assets/img/services/chiller.jpg', icon:'snowflake',
      seo:{ title:{ar:'تشيلرات | رانكو بيلد', en:'Chillers | RANKO BUILD'}, description:{ar:'توريد وتركيب التشيلرات.', en:'Chiller supply and installation.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-maintenance', title:{ar:'صيانة وإصلاح الأعطال', en:'Maintenance & Repair'}, slug:'maintenance', order:5, published:true,
      description:{ar:'خدمات صيانة دورية وإصلاح أعطال لجميع أنظمة التكييف.', en:'Periodic maintenance and repair services for all HVAC systems.'},
      image:'assets/img/services/maintenance.jpg', icon:'wrench',
      seo:{ title:{ar:'الصيانة وإصلاح الأعطال | رانكو بيلد', en:'Maintenance & Repair | RANKO BUILD'}, description:{ar:'خدمات صيانة وإصلاح التكييف.', en:'HVAC maintenance and repair services.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-ventilation', title:{ar:'أنظمة التهوية', en:'Ventilation Systems'}, slug:'ventilation', order:6, published:true,
      description:{ar:'تصميم وتنفيذ أنظمة التهوية والشفط الميكانيكي للمنشآت.', en:'Design and implementation of ventilation and mechanical exhaust systems.'},
      image:'assets/img/services/ventilation.jpg', icon:'wind',
      seo:{ title:{ar:'أنظمة التهوية | رانكو بيلد', en:'Ventilation Systems | RANKO BUILD'}, description:{ar:'تصميم وتنفيذ أنظمة التهوية.', en:'Ventilation system design and implementation.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-installation', title:{ar:'تركيب وحدات التكييف', en:'AC Unit Installation'}, slug:'installation', order:7, published:true,
      description:{ar:'تركيب جميع أنواع وحدات التكييف (سبليت، مركزي، VRF، باكيج) بأيدي فنيين معتمدين.', en:'Installation of all AC unit types (split, central, VRF, package) by certified technicians.'},
      image:'assets/img/services/installation.jpg', icon:'wrench',
      seo:{ title:{ar:'تركيب وحدات التكييف | رانكو بيلد', en:'AC Installation | RANKO BUILD'}, description:{ar:'تركيب جميع أنواع وحدات التكييف.', en:'Installation of all AC unit types.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-vrv', title:{ar:'أنظمة VRV', en:'VRV Systems'}, slug:'vrv-systems', order:8, published:true,
      description:{ar:'أنظمة VRV من كبرى العلامات التجارية (DAIKIN وغيرها) بكفاءة عالية.', en:'VRV systems from leading brands (DAIKIN and others) with high efficiency.'},
      image:'assets/img/services/vrv.jpg', icon:'wind',
      seo:{ title:{ar:'أنظمة VRV | رانكو بيلد', en:'VRV Systems | RANKO BUILD'}, description:{ar:'توريد وتركيب أنظمة VRV.', en:'VRV system supply and installation.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-split', title:{ar:'مكيفات سبليت', en:'Split AC'}, slug:'split-ac', order:9, published:true,
      description:{ar:'توريد وتركيب وصيانة وحدات السبليت السكنية والتجارية.', en:'Supply, installation, and maintenance of residential and commercial split units.'},
      image:'assets/img/services/split.jpg', icon:'snowflake',
      seo:{ title:{ar:'مكيفات سبليت | رانكو بيلد', en:'Split AC | RANKO BUILD'}, description:{ar:'توريد وتركيب مكيفات سبليت.', en:'Split AC supply and installation.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-ahu', title:{ar:'وحدات مناولة الهواء AHU', en:'Air Handling Units (AHU)'}, slug:'ahu', order:10, published:true,
      description:{ar:'توريد وتركيب وحدات مناولة الهواء لجميع التطبيقات.', en:'Supply and installation of air handling units for all applications.'},
      image:'assets/img/services/ahu.jpg', icon:'wind',
      seo:{ title:{ar:'وحدات مناولة الهواء AHU | رانكو بيلد', en:'AHU | RANKO BUILD'}, description:{ar:'توريد وتركيب AHU.', en:'AHU supply and installation.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-insulation', title:{ar:'عزل الأنابيب والمواسير', en:'Pipe & Duct Insulation'}, slug:'insulation', order:11, published:true,
      description:{ar:'عزل حراري احترافي للأنابيب والمواسير ومجاري الهواء لتوفير الطاقة.', en:'Professional thermal insulation for pipes, ducts, and AC lines to save energy.'},
      image:'assets/img/services/insulation.jpg', icon:'shield-check',
      seo:{ title:{ar:'عزل الأنابيب | رانكو بيلد', en:'Pipe Insulation | RANKO BUILD'}, description:{ar:'عزل حراري للأنابيب والمواسير.', en:'Thermal insulation for pipes and ducts.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'svc-contracts', title:{ar:'عقود صيانة سنوية', en:'Annual Maintenance Contracts'}, slug:'amc', order:12, published:true,
      description:{ar:'عقود صيانة سنوية بأسعار تنافسية توفّر لك راحة البال ودوام التشغيل.', en:'Annual maintenance contracts at competitive prices for peace of mind and continuous operation.'},
      image:'assets/img/services/contracts.jpg', icon:'file-text',
      seo:{ title:{ar:'عقود صيانة سنوية | رانكو بيلد', en:'AMC | RANKO BUILD'}, description:{ar:'عقود صيانة سنوية لأنظمة التكييف.', en:'Annual maintenance contracts for HVAC systems.'}, keywords:{ar:'',en:''}, noindex:false } },
  ],

  projects: [
    { id:'prj-01', title:{ar:'مستشفى الملك فهد — تكييف مركزي', en:'King Fahd Hospital — Central AC'}, subtitle:{ar:'منشأة طبية كبرى', en:'Major healthcare facility'}, sector:'medical', order:1, published:true,
      image:'assets/img/projects/prj-01.jpg',
      description:{ar:'تنفيذ نظام تكييف مركزي لمستشفى متكامل بمساحة كبيرة.', en:'Central AC system for a full-scale hospital.'},
      seo:{ title:{ar:'مستشفى الملك فهد | رانكو بيلد', en:'King Fahd Hospital | RANKO BUILD'}, description:{ar:'تنفيذ تكييف مركزي لمستشفى.', en:'Central AC execution for a hospital.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'prj-02', title:{ar:'مركز طبي متخصص — أنظمة VRF', en:'Specialized Medical Center — VRF'}, subtitle:{ar:'مركز طبي متخصص', en:'Specialized medical center'}, sector:'medical', order:2, published:true,
      image:'assets/img/projects/prj-02.jpg',
      description:{ar:'أنظمة VRF في مركز طبي متخصص مع معايير تعقيم صارمة.', en:'VRF systems in a specialized medical center with strict sterilization standards.'},
      seo:{ title:{ar:'مركز طبي متخصص | رانكو بيلد', en:'Specialized Medical Center | RANKO BUILD'}, description:{ar:'أنظمة VRF لمركز طبي.', en:'VRF systems for a medical center.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'prj-03', title:{ar:'مجمع عيادات — تهوية وتعقيم', en:'Clinics Complex — Ventilation & Sterilization'}, subtitle:{ar:'مجمع عيادات', en:'Clinics complex'}, sector:'medical', order:3, published:true,
      image:'assets/img/projects/prj-03.jpg',
      description:{ar:'تصميم وتنفيذ نظام تهوية وتعقيم متكامل لمجمع عيادات.', en:'Integrated ventilation and sterilization system for a clinics complex.'},
      seo:{ title:{ar:'مجمع عيادات | رانكو بيلد', en:'Clinics Complex | RANKO BUILD'}, description:{ar:'تهوية وتعقيم لمجمع عيادات.', en:'Ventilation and sterilization for clinics.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'prj-04', title:{ar:'مجمع سكني — VRF', en:'Residential Complex — VRF'}, subtitle:{ar:'مجمع سكني', en:'Residential complex'}, sector:'residential', order:4, published:true,
      image:'assets/img/projects/prj-04.jpg',
      description:{ar:'نظام VRF لعدد كبير من الوحدات السكنية مع كفاءة عالية.', en:'VRF system for a large number of residential units with high efficiency.'},
      seo:{ title:{ar:'مجمع سكني | رانكو بيلد', en:'Residential Complex | RANKO BUILD'}, description:{ar:'أنظمة VRF لمجمع سكني.', en:'VRF for a residential complex.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'prj-05', title:{ar:'أبراج سكنية — سبليت ودكت', en:'Residential Towers — Split & Duct'}, subtitle:{ar:'أبراج سكنية', en:'Residential towers'}, sector:'residential', order:5, published:true,
      image:'assets/img/projects/prj-05.jpg',
      description:{ar:'تركيب وحدات سبليت ومجاري هواء لأبراج سكنية متعددة الأدوار.', en:'Split units and ductwork for multi-story residential towers.'},
      seo:{ title:{ar:'أبراج سكنية | رانكو بيلد', en:'Residential Towers | RANKO BUILD'}, description:{ar:'سبليت ودكت لأبراج سكنية.', en:'Split & duct for residential towers.'}, keywords:{ar:'',en:''}, noindex:false } },
    { id:'prj-06', title:{ar:'فلل سكنية — تكييف مركزي', en:'Residential Villas — Central AC'}, subtitle:{ar:'فلل سكنية', en:'Residential villas'}, sector:'residential', order:6, published:true,
      image:'assets/img/projects/prj-06.jpg',
      description:{ar:'حلول تكييف مركزي لفلل سكنية فاخرة.', en:'Central AC solutions for luxury residential villas.'},
      seo:{ title:{ar:'فلل سكنية | رانكو بيلد', en:'Residential Villas | RANKO BUILD'}, description:{ar:'تكييف مركزي لفلل.', en:'Central AC for villas.'}, keywords:{ar:'',en:''}, noindex:false } },
  ],

  brands: [
    { id:'brd-zamil', title:{ar:'الزامل ZAMIL', en:'ZAMIL'}, order:1, published:true,
      logo:'assets/img/brands/zamil.png', website:'https://zamilac.com' },
    { id:'brd-systemair', title:{ar:'سيستيم إير systemair', en:'systemair'}, order:2, published:true,
      logo:'assets/img/brands/systemair.png', website:'https://systemair.com' },
    { id:'brd-york', title:{ar:'يورك YORK', en:'YORK'}, order:3, published:true,
      logo:'assets/img/brands/york.png', website:'https://york.com' },
    { id:'brd-ogeneral', title:{ar:'جي أو O GENERAL', en:'O GENERAL'}, order:4, published:true,
      logo:'assets/img/brands/ogeneral.png', website:'https://ogeneral.com' },
    { id:'brd-coolex', title:{ar:'كولكس COOLEX', en:'COOLEX'}, order:5, published:true,
      logo:'assets/img/brands/coolex.png', website:'https://coolex.com' },
    { id:'brd-daikin', title:{ar:'دايكن DAIKIN', en:'DAIKIN'}, order:6, published:true,
      logo:'assets/img/brands/daikin.png', website:'https://daikin.com' },
  ],

  testimonials: [
    { id:'tst-01', order:1, published:true,
      name:{ar:'م. عبدالله القحطاني', en:'Eng. Abdullah Al-Qahtani'},
      role:{ar:'مدير مشاريع', en:'Projects Manager'},
      serviceTag:{ar:'تكييف مركزي', en:'Central AC'},
      quote:{ar:'التزام واضح بالمواعيد وجودة تنفيذ عالية في أنظمة التكييف المركزي.', en:'Clear commitment to deadlines and high execution quality in central AC systems.'} },
    { id:'tst-02', order:2, published:true,
      name:{ar:'د. سارة العتيبي', en:'Dr. Sara Al-Otaibi'},
      role:{ar:'مديرة منشأة طبية', en:'Healthcare Facility Director'},
      serviceTag:{ar:'تهوية وتعقيم', en:'Ventilation & Sterilization'},
      quote:{ar:'دقة في تخطيط التهوية والتعقيم قبل التنفيذ، ونتائج ممتازة في التشغيل.', en:'Accurate ventilation and sterilization planning before execution with excellent operational results.'} },
    { id:'tst-03', order:3, published:true,
      name:{ar:'م. خالد الشمري', en:'Eng. Khalid Al-Shammari'},
      role:{ar:'مطور عقاري', en:'Real Estate Developer'},
      serviceTag:{ar:'VRF', en:'VRF'},
      quote:{ar:'فريق رانكو بيلد قدّم حلولاً متكاملة لمشروع سكني بالكامل.', en:'The RANKO BUILD team delivered integrated solutions for our entire residential project.'} },
    { id:'tst-04', order:4, published:true,
      name:{ar:'أ. نورة السبيعي', en:'Noura Al-Subaie'},
      role:{ar:'صاحبة مجمع تجاري', en:'Commercial Complex Owner'},
      serviceTag:{ar:'صيانة دورية', en:'Periodic Maintenance'},
      quote:{ar:'استجابة سريعة للصيانة والدعم بعد التركيب.', en:'Fast response for maintenance and support after installation.'} },
    { id:'tst-05', order:5, published:true,
      name:{ar:'م. فهد الدوسري', en:'Eng. Fahad Al-Dosari'},
      role:{ar:'استشاري هندسي', en:'Engineering Consultant'},
      serviceTag:{ar:'مشاريع هندسية', en:'Engineering Projects'},
      quote:{ar:'تنسيق هندسي ممتاز بين التصميم والتنفيذ والتسليم.', en:'Excellent engineering coordination between design, execution, and handover.'} },
  ],
};

/* =========================================================
   SCHEMAS — حقول المحرر لكل نوع
========================================================= */
const collectionSchemas = {
  services: {
    desc: 'عنوان، وصف، صورة، أيقونة، slug، ترتيب، منشور، SEO',
    fields: [
      { key:'title', type:'text', label:'العنوان', bilingual:true, required:true },
      { key:'slug', type:'text', label:'الرابط (Slug)', tab:'settings', required:true },
      { key:'description', type:'textarea', label:'الوصف', bilingual:true, required:true },
      { key:'image', type:'image', label:'الصورة' },
      { key:'icon', type:'icon', label:'الأيقونة (Lucide name)', tab:'settings' },
      { key:'order', type:'number', label:'الترتيب', tab:'settings' },
      { key:'seo.title', type:'text', label:'SEO — عنوان', bilingual:true, tab:'settings' },
      { key:'seo.description', type:'textarea', label:'SEO — وصف', bilingual:true, tab:'settings' },
      { key:'seo.keywords', type:'text', label:'SEO — كلمات مفتاحية', bilingual:true, tab:'settings' },
    ],
  },
  projects: {
    desc: 'عنوان، عنوان فرعي، قطاع، صورة، ترتيب، منشور، SEO',
    fields: [
      { key:'title', type:'text', label:'العنوان', bilingual:true, required:true },
      { key:'subtitle', type:'text', label:'العنوان الفرعي', bilingual:true },
      { key:'sector', type:'text', label:'القطاع (medical/residential/commercial)', tab:'settings' },
      { key:'description', type:'textarea', label:'الوصف', bilingual:true, required:true },
      { key:'image', type:'image', label:'الصورة' },
      { key:'order', type:'number', label:'الترتيب', tab:'settings' },
      { key:'seo.title', type:'text', label:'SEO — عنوان', bilingual:true, tab:'settings' },
      { key:'seo.description', type:'textarea', label:'SEO — وصف', bilingual:true, tab:'settings' },
      { key:'seo.keywords', type:'text', label:'SEO — كلمات مفتاحية', bilingual:true, tab:'settings' },
    ],
  },
  brands: {
    desc: 'عنوان، لوجو، رابط الموقع، ترتيب',
    fields: [
      { key:'title', type:'text', label:'العنوان', bilingual:true, required:true },
      { key:'logo', type:'image', label:'اللوجو' },
      { key:'website', type:'link', label:'رابط الموقع', tab:'settings' },
      { key:'order', type:'number', label:'الترتيب', tab:'settings' },
    ],
  },
  testimonials: {
    desc: 'اسم، وظيفة، وسم الخدمة، نص الشهادة، ترتيب',
    fields: [
      { key:'name', type:'text', label:'الاسم', bilingual:true, required:true },
      { key:'role', type:'text', label:'الوظيفة', bilingual:true },
      { key:'serviceTag', type:'text', label:'وسم الخدمة', bilingual:true },
      { key:'quote', type:'textarea', label:'نص الشهادة', bilingual:true, required:true },
      { key:'order', type:'number', label:'الترتيب', tab:'settings' },
    ],
  },
};













// /* =========================================================
//    DATA — COLLECTIONS (المحتوى الحقيقي من ranko-build)
// ========================================================= */

// const collections = {
//   services: [
//     {id:'svc-vrf', title:{ar:'أنظمة VRF', en:'VRF Systems'}},
//     {id:'svc-central', title:{ar:'تكييف مركزي', en:'Central AC'}},
//     {id:'svc-duct', title:{ar:'مجاري الهواء (دكت)', en:'Ductwork'}},
//     {id:'svc-chiller', title:{ar:'تشيلرات', en:'Chillers'}},
//     {id:'svc-maintenance', title:{ar:'صيانة وإصلاح الأعطال', en:'Maintenance & Repair'}},
//     {id:'svc-ventilation', title:{ar:'أنظمة التهوية', en:'Ventilation Systems'}},
//     {id:'svc-installation', title:{ar:'تركيب وحدات التكييف', en:'AC Unit Installation'}},
//     {id:'svc-vrv', title:{ar:'أنظمة VRV', en:'VRV Systems'}},
//     {id:'svc-split', title:{ar:'مكيفات سبليت', en:'Split AC'}},
//     {id:'svc-ahu', title:{ar:'وحدات مناولة الهواء AHU', en:'Air Handling Units (AHU)'}},
//     {id:'svc-insulation', title:{ar:'عزل الأنابيب والمواسير', en:'Pipe & Duct Insulation'}},
//     {id:'svc-contracts', title:{ar:'عقود صيانة سنوية', en:'Annual Maintenance Contracts'}},
//   ],
//   projects: [
//     {id:'prj-01', title:{ar:'مستشفى الملك فهد — تكييف مركزي', en:'King Fahd Hospital — Central AC'}},
//     {id:'prj-02', title:{ar:'مركز طبي متخصص — أنظمة VRF', en:'Specialized Medical Center — VRF'}},
//     {id:'prj-03', title:{ar:'مجمع عيادات — تهوية وتعقيم', en:'Clinics Complex — Ventilation & Sterilization'}},
//     {id:'prj-04', title:{ar:'مجمع سكني — VRF', en:'Residential Complex — VRF'}},
//     {id:'prj-05', title:{ar:'أبراج سكنية — سبليت ودكت', en:'Residential Towers — Split & Duct'}},
//     {id:'prj-06', title:{ar:'فلل سكنية — تكييف مركزي', en:'Residential Villas — Central AC'}},
//   ],
//   brands: [
//     {id:'brd-zamil', title:{ar:'الزامل ZAMIL', en:'ZAMIL'}},
//     {id:'brd-systemair', title:{ar:'سيستيم إير systemair', en:'systemair'}},
//     {id:'brd-york', title:{ar:'يورك YORK', en:'YORK'}},
//     {id:'brd-ogeneral', title:{ar:'جي أو O GENERAL', en:'O GENERAL'}},
//     {id:'brd-coolex', title:{ar:'كولكس COOLEX', en:'COOLEX'}},
//     {id:'brd-daikin', title:{ar:'دايكن DAIKIN', en:'DAIKIN'}},
//   ],
//   testimonials: [
//     {id:'tst-01', title:{ar:'م. عبدالله القحطاني — مدير مشاريع', en:'Eng. Abdullah Al-Qahtani — Projects Manager'}, quote:{ar:'التزام واضح بالمواعيد وجودة تنفيذ عالية في أنظمة التكييف المركزي.', en:'Clear commitment to deadlines and high execution quality in central AC systems.'}},
//     {id:'tst-02', title:{ar:'د. سارة العتيبي — مديرة منشأة طبية', en:'Dr. Sara Al-Otaibi — Healthcare Facility Director'}, quote:{ar:'دقة في تخطيط التهوية والتعقيم قبل التنفيذ، ونتائج ممتازة في التشغيل.', en:'Accurate ventilation and sterilization planning before execution with excellent operational results.'}},
//     {id:'tst-03', title:{ar:'م. خالد الشمري — مطور عقاري', en:'Eng. Khalid Al-Shammari — Real Estate Developer'}, quote:{ar:'فريق رانكو بيلد قدّم حلولاً متكاملة لمشروع سكني بالكامل.', en:'The RANKO BUILD team delivered integrated solutions for our entire residential project.'}},
//     {id:'tst-04', title:{ar:'أ. نورة السبيعي — صاحبة مجمع تجاري', en:'Noura Al-Subaie — Commercial Complex Owner'}, quote:{ar:'استجابة سريعة للصيانة والدعم بعد التركيب.', en:'Fast response for maintenance and support after installation.'}},
//     {id:'tst-05', title:{ar:'م. فهد الدوسري — استشاري هندسي', en:'Eng. Fahad Al-Dosari — Engineering Consultant'}, quote:{ar:'تنسيق هندسي ممتاز بين التصميم والتنفيذ والتسليم.', en:'Excellent engineering coordination between design, execution, and handover.'}},
//   ],
// };













// /* =========================================================
//    DATA — COLLECTIONS (services / projects / brands / testimonials)
// ========================================================= */

// const collections = {
//   services: [
//     {id:'svc-vrf', title:{ar:'أنظمة VRF', en:'VRF Systems'}},
//     {id:'svc-central', title:{ar:'تكييف مركزي', en:'Central AC'}},
//     {id:'svc-duct', title:{ar:'مجاري الهواء', en:'Ductwork'}},
//     {id:'svc-chiller', title:{ar:'تشيلرات', en:'Chillers'}},
//     {id:'svc-maintenance', title:{ar:'صيانة', en:'Maintenance'}},
//     {id:'svc-ventilation', title:{ar:'تهوية', en:'Ventilation'}},
//     {id:'svc-installation', title:{ar:'تركيب', en:'Installation'}},
//   ],
//   projects: [
//     {id:'prj-01', title:{ar:'مستشفى الملك فهد', en:'King Fahd Hospital'}},
//     {id:'prj-02', title:{ar:'مركز طبي', en:'Medical Center'}},
//     {id:'prj-03', title:{ar:'برج مكتبي', en:'Office Tower'}},
//     {id:'prj-04', title:{ar:'مجمع سكني', en:'Residential Complex'}},
//     {id:'prj-05', title:{ar:'مصنع', en:'Factory'}},
//     {id:'prj-06', title:{ar:'فندق', en:'Hotel'}},
//   ],
//   brands: [
//     {id:'brd-zamil', title:{ar:'الزامل', en:'ZAMIL'}},
//     {id:'brd-daikin', title:{ar:'دايكن', en:'DAIKIN'}},
//     {id:'brd-lg', title:{ar:'إل جي', en:'LG'}},
//     {id:'brd-samsung', title:{ar:'سامسونج', en:'SAMSUNG'}},
//     {id:'brd-trane', title:{ar:'ترين', en:'TRANE'}},
//   ],
//   testimonials: [
//     {id:'tst-01', title:{ar:'م. فهد العتيبي', en:'Eng. Fahad Al-Otaibi'}},
//     {id:'tst-02', title:{ar:'أ. سارة القحطاني', en:'Sara Al-Qahtani'}},
//     {id:'tst-03', title:{ar:'د. عبدالله الشمري', en:'Dr. Abdullah Al-Shammari'}},
//     {id:'tst-04', title:{ar:'م. خالد الدوسري', en:'Eng. Khalid Al-Dosari'}},
//     {id:'tst-05', title:{ar:'أ. نورة السبيعي', en:'Noura Al-Subaie'}},
//   ],
// };