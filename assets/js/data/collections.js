/* =========================================================
   DATA — COLLECTIONS (المحتوى الحقيقي من ranko-build)
========================================================= */

const collections = {
  services: [
    {id:'svc-vrf', title:{ar:'أنظمة VRF', en:'VRF Systems'}},
    {id:'svc-central', title:{ar:'تكييف مركزي', en:'Central AC'}},
    {id:'svc-duct', title:{ar:'مجاري الهواء (دكت)', en:'Ductwork'}},
    {id:'svc-chiller', title:{ar:'تشيلرات', en:'Chillers'}},
    {id:'svc-maintenance', title:{ar:'صيانة وإصلاح الأعطال', en:'Maintenance & Repair'}},
    {id:'svc-ventilation', title:{ar:'أنظمة التهوية', en:'Ventilation Systems'}},
    {id:'svc-installation', title:{ar:'تركيب وحدات التكييف', en:'AC Unit Installation'}},
    {id:'svc-vrv', title:{ar:'أنظمة VRV', en:'VRV Systems'}},
    {id:'svc-split', title:{ar:'مكيفات سبليت', en:'Split AC'}},
    {id:'svc-ahu', title:{ar:'وحدات مناولة الهواء AHU', en:'Air Handling Units (AHU)'}},
    {id:'svc-insulation', title:{ar:'عزل الأنابيب والمواسير', en:'Pipe & Duct Insulation'}},
    {id:'svc-contracts', title:{ar:'عقود صيانة سنوية', en:'Annual Maintenance Contracts'}},
  ],
  projects: [
    {id:'prj-01', title:{ar:'مستشفى الملك فهد — تكييف مركزي', en:'King Fahd Hospital — Central AC'}},
    {id:'prj-02', title:{ar:'مركز طبي متخصص — أنظمة VRF', en:'Specialized Medical Center — VRF'}},
    {id:'prj-03', title:{ar:'مجمع عيادات — تهوية وتعقيم', en:'Clinics Complex — Ventilation & Sterilization'}},
    {id:'prj-04', title:{ar:'مجمع سكني — VRF', en:'Residential Complex — VRF'}},
    {id:'prj-05', title:{ar:'أبراج سكنية — سبليت ودكت', en:'Residential Towers — Split & Duct'}},
    {id:'prj-06', title:{ar:'فلل سكنية — تكييف مركزي', en:'Residential Villas — Central AC'}},
  ],
  brands: [
    {id:'brd-zamil', title:{ar:'الزامل ZAMIL', en:'ZAMIL'}},
    {id:'brd-systemair', title:{ar:'سيستيم إير systemair', en:'systemair'}},
    {id:'brd-york', title:{ar:'يورك YORK', en:'YORK'}},
    {id:'brd-ogeneral', title:{ar:'جي أو O GENERAL', en:'O GENERAL'}},
    {id:'brd-coolex', title:{ar:'كولكس COOLEX', en:'COOLEX'}},
    {id:'brd-daikin', title:{ar:'دايكن DAIKIN', en:'DAIKIN'}},
  ],
  testimonials: [
    {id:'tst-01', title:{ar:'م. عبدالله القحطاني — مدير مشاريع', en:'Eng. Abdullah Al-Qahtani — Projects Manager'}, quote:{ar:'التزام واضح بالمواعيد وجودة تنفيذ عالية في أنظمة التكييف المركزي.', en:'Clear commitment to deadlines and high execution quality in central AC systems.'}},
    {id:'tst-02', title:{ar:'د. سارة العتيبي — مديرة منشأة طبية', en:'Dr. Sara Al-Otaibi — Healthcare Facility Director'}, quote:{ar:'دقة في تخطيط التهوية والتعقيم قبل التنفيذ، ونتائج ممتازة في التشغيل.', en:'Accurate ventilation and sterilization planning before execution with excellent operational results.'}},
    {id:'tst-03', title:{ar:'م. خالد الشمري — مطور عقاري', en:'Eng. Khalid Al-Shammari — Real Estate Developer'}, quote:{ar:'فريق رانكو بيلد قدّم حلولاً متكاملة لمشروع سكني بالكامل.', en:'The RANKO BUILD team delivered integrated solutions for our entire residential project.'}},
    {id:'tst-04', title:{ar:'أ. نورة السبيعي — صاحبة مجمع تجاري', en:'Noura Al-Subaie — Commercial Complex Owner'}, quote:{ar:'استجابة سريعة للصيانة والدعم بعد التركيب.', en:'Fast response for maintenance and support after installation.'}},
    {id:'tst-05', title:{ar:'م. فهد الدوسري — استشاري هندسي', en:'Eng. Fahad Al-Dosari — Engineering Consultant'}, quote:{ar:'تنسيق هندسي ممتاز بين التصميم والتنفيذ والتسليم.', en:'Excellent engineering coordination between design, execution, and handover.'}},
  ],
};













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