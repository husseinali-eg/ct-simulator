// بيانات المحاكي: كل عنصر هنا مربوط بمصدر. لا يوجد عنصر مخترع.
// درجات التأكد: A = مصدران أو أكثر (فيديو + صفحة رسمية)، B = مصدر واحد (فيديو)، C = غير مؤكد.

export const CONF = {
  A: { label: 'مؤكد من مصدرين', cls: 'conf-a' },
  B: { label: 'مصدر واحد (فيديو)', cls: 'conf-b' },
  C: { label: 'غير مؤكد', cls: 'conf-c' }
};

export const VENDORS = [
  {
    id: 'canon', en: 'Canon Medical Systems', ar: 'كانون ميديكال', legacy: 'Toshiba سابقًا',
    color: '#e60012', tint: 'rgba(230,0,18,.14)', status: 'ready',
    note: 'واجهتان مختلفتان فعلًا: INSTINX (V1.5+) والكونسول الكلاسيكي (Aquilion V6–V10).'
  },
  {
    id: 'siemens', en: 'Siemens Healthineers', ar: 'سيمنز هيلثينيرز',
    color: '#00a0a0', tint: 'rgba(0,160,160,.14)', status: 'ready',
    note: 'شاشة واحدة مبنية: Examination على syngo acquisition workplace (الجيل القديم) — أسماء وأرقام من فريمات موثّقة، ألوان تقديرية.'
  },
  {
    id: 'ge', en: 'GE HealthCare', ar: 'جي إي هيلثكير',
    color: '#5a2d82', tint: 'rgba(90,45,130,.16)', status: 'planned',
    note: 'قيد البناء بعد كانون. لم تُبنَ أي شاشة بعد.'
  },
  {
    id: 'philips', en: 'Philips', ar: 'فيليبس',
    color: '#0b5ed7', tint: 'rgba(11,94,215,.16)', status: 'planned',
    note: 'قيد البناء بعد كانون. لم تُبنَ أي شاشة بعد.'
  }
];

// ---------------------------------------------------------------- عائلات كانون
export const FAMILIES = {
  canon: [
    {
      id: 'instinx',
      name: 'INSTINX',
      sw: 'V1.5 وما بعدها',
      blurb: 'واجهة الجيل الجديد: شريط خطوات Registration → Protocol → Scan → Review → Finish، شاشات رمادية داكنة بلمسة تركواز، ولوحة جانتری تاتش.',
      models: [
        { id: 'aquilion-one-insight', name: 'Aquilion ONE INSIGHT' },
        { id: 'aquilion-one-prism', name: 'Aquilion ONE PRISM' },
        { id: 'aquilion-serve-sp', name: 'Aquilion Serve SP' },
        { id: 'aquilion-serve', name: 'Aquilion Serve' }
      ],
      versions: ['V1.5', 'V1.5 SP0102E'],
      src: [
        { t: 'صفحة كورس Canon Medical Academy — INSTINX: Patient Editing: «Systems: INSTINX, Aquilion ONE INSIGHT, Aquilion ONE PRISM, Aquilion Serve SP, Aquilion Serve — Software Versions: >V1.5 onwards»', u: 'https://academy.eu.medical.canon/courses/instinx-patient-editing/' },
        { t: 'فيديو Drive: صفحة الإعدادات — Version Information: Software V1.5 / Release SP0102E' }
      ]
    },
    {
      id: 'classic',
      name: 'Console الكلاسيكي',
      sw: 'Aquilion V6.x – V10.2x',
      blurb: 'الواجهة القديمة: شريط أدوات على الشمال، جدول Scan Sequence، تابات Protocol / Scan Details / Recon Details / Dose / Contrast، وشريط سفلي فيه Cum.CTDIvol وTotal DLP.',
      models: [
        { id: 'aquilion-one', name: 'Aquilion ONE', code: 'TSX-305A', versions: ['V8.3x', 'V8.9x'] },
        { id: 'aquilion-one-vision', name: 'Aquilion ONE ViSION', code: 'TSX-301C', versions: ['V7.0x', 'V7.4x', 'V7.5x'] },
        { id: 'aquilion-prime', name: 'Aquilion PRIME', code: 'TSX-303A', versions: ['V8.2x'] },
        { id: 'aquilion-prime-sp', name: 'Aquilion Prime SP', code: 'TSX-303B', versions: ['V8.4x', 'V10.2x'] },
        { id: 'aquilion-lightning', name: 'Aquilion Lightning / Lightning SP', code: 'TSX-036A', versions: ['V7.0x', 'V8.4x', 'V10.2x'] },
        { id: 'aquilion-lb', name: 'Aquilion LB', code: 'TSX-201A', versions: ['V6.3x'] },
        { id: 'aquilion-cx', name: 'Aquilion CX', code: 'TSX-101A/H', versions: ['V6.0x'] }
      ],
      versions: ['V7.0x', 'V8.2x', 'V8.4x', 'V8.9x', 'V10.2x'],
      src: [
        { t: 'قائمة Canon OS & 3rd Party Patch List (CT) — تربط كل موديل بإصداره ورقم FMI', u: 'https://us.medical.canon/download/Canon_OS-Patch-List_CT' },
        { t: 'فيديوهات Drive (٢٠٢٠): تابات Protocol/Scan Details/Recon Details/Dose، وجدول Scan Sequence' }
      ],
      caveat: 'الفيديوهات الكلاسيكية من ٢٠٢٠ ولا تذكر موديل الجهاز ولا إصداره. ربط الشاشة بموديل معيّن غير مؤكد، والمؤكد فقط أن هذه هي واجهة Aquilion الكلاسيكية.'
    }
  ]
};

// ---------------------------------------------------------------- بطاقات العناصر
// كل عنصر: en, ar, fam (instinx|classic), screen, fn (الوظيفة), when (متى), how (كيف), err (أخطاء), ex (مثال), conf, src
export const ELEMENTS = {
  /* ================= INSTINX ================= */
  'ix-workflow': {
    en: 'Workflow steps bar', ar: 'شريط خطوات العمل', fam: 'instinx', screen: 'كل الشاشات',
    fn: 'يمشي بالفحص على ست خطوات بالترتيب: Registration ثم Protocol ثم Scan ثم Review ثم Finish، مع أزرار Back وNext.',
    when: 'طول ما إنت داخل فحص. هو اللي بيحدد إنت فين في سير العمل.',
    how: 'اضغط اسم الخطوة أو Next. الخطوة الحالية بتطلع بلون تركواز فاتح، واللي بعدها باهتة لحد ما تخلص اللي قبلها.',
    err: ['الضغط على Next قبل اختيار بروتوكول — الصفحة مش هتتقدم لأن الفحص لسه من غير Protocol.', 'الرجوع بالـBack بعد بداية الفحص بيلغي التخطيط اللي عملته.'],
    ex: 'مريض CTPA: Registration (بيانات + Load) ← Protocol (Pulmonary CTA) ← Scan (تأكيد 3D Landmark) ← Review.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحص الـCTPA — شريط Back/Registration/Protocol/Scan/Review/Finish/Next' }, { t: 'كورس الأكاديمية: INSTINX: CTPA Scanning', u: 'https://academy.eu.medical.canon/courses/instinx-ctpa-scanning/' }]
  },
  'ix-images-table': {
    en: 'Images / Patient list', ar: 'قائمة المرضى (تاب Images)', fam: 'instinx', screen: 'Registration',
    fn: 'جدول المرضى والدراسات على الجهاز: الاسم، Patient ID، النوع، تاريخ الميلاد، تاريخ الدراسة، العضو، عدد الصور، الحالة، والأكشنز.',
    when: 'قبل أي فحص: بتدور على مريض موجود أو تتأكد إن الجديد اتسجل.',
    how: 'اكتب في خانة البحث فوق يمين، أو رتّب بالضغط على عنوان العمود. اختار صف يتفعّل تركواز وبعدها اضغط Load.',
    err: ['الضغط على Load من غير اختيار صف — مفيش حاجة تتحمّل.', 'اختيار مريض قديم بنفس الاسم بدل المريض الجديد.'],
    ex: 'مريض CTPA جديد اسمه Test / ID 123456 ظهر في آخر الجدول بعد الحفظ.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: تعديل بيانات المريض — جدول Images بأعمدة Patient\'s Name … Actions' }, { t: 'كورس الأكاديمية: INSTINX: Patient Editing', u: 'https://academy.eu.medical.canon/courses/instinx-patient-editing/' }]
  },
  'ix-actions': {
    en: 'Actions column (edit / order info change)', ar: 'عمود الإجراءات', fam: 'instinx', screen: 'Registration',
    fn: 'أيقونة القلم والورقة في آخر صف المريض بتفتح تعديل بيانات الدراسة، ومنها Order Information Change.',
    when: 'لما تحتاج تصحح اسم أو رقم مريض أو تعيد تسمية دراسة قبل ما تتبعت للـPACS.',
    how: 'اضغط الأيقونة في آخر الصف ← اختار Order Information Change ← عدّل الحقول ← Save.',
    err: ['تعديل بيانات مريض معمول له فحص بالفعل بدون سبب موثّق.', 'الخلط بين تعديل بيانات المريض وتعديل البروتوكول.'],
    ex: 'اسم famille مكتوب غلط بعد الفحص: تعديل من Actions قبل الإرسال للـPACS.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: تعديل بيانات المريض — «At the end of the patient row, in the action section… edit button… Order Information Change»' }, { t: 'كورس الأكاديمية: INSTINX: Patient Editing', u: 'https://academy.eu.medical.canon/courses/instinx-patient-editing/' }]
  },
  'ix-order-info': {
    en: 'Order Information', ar: 'بيانات الطلب والمريض', fam: 'instinx', screen: 'Registration',
    fn: 'نافذة تسجيل المريض: Patient ID، Family/Given/Middle Name، Accession No.، تاريخ الميلاد، السن، النوع، الطول، الوزن.',
    when: 'أول خطوة لأي مريض جديد، أو عند تعديل بيانات مريض موجود.',
    how: 'الحقول اللي عليها * إجبارية. بتكتب البيانات، السن بيتحسب من تاريخ الميلاد، وبعدها Save. الحقول اللي مش عارفها تسيبها فاضية — متخمنش.',
    err: ['حفظ من غير Patient ID أو اسم العائلة — الحقل إجباري والـSave مش هيكمل.', 'كتابة الوزن بالباوند بدل الكيلوجرام (الوحدة في Settings بتتظبط kg).', 'تاريخ ميلاد بصيغة مختلفة عن dd mmm yyyy.'],
    ex: 'Patient ID 123456، Family Name Test، Given Name Canon، الوزن 80 kg.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: تعديل بيانات المريض — نافذة Order Information بالحقول وSave/Cancel' }, { t: 'كورس الأكاديمية: INSTINX: Patient Editing', u: 'https://academy.eu.medical.canon/courses/instinx-patient-editing/' }]
  },
  'ix-load': {
    en: 'Load', ar: 'تحميل المريض', fam: 'instinx', screen: 'Registration',
    fn: 'بيحمّل الدراسة المختارة ويفتح خطوة Protocol.',
    when: 'بعد اختيار المريض من الجدول.',
    how: 'اختار الصف ← Load (الزرار تحت يمين).',
    err: ['الضغط على Load أكتر من مرة على نفس الصف.', 'تحميل مريض ونسيان اختيار البروتوكول المناسب لحالته.'],
    ex: 'Load على المريض 123456 ← صفحة Protocol فتحت على Adult/Whole.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: تعديل بيانات المريض / CTPA — زرار Load أسفل الجدول' }]
  },
  'ix-body-region': {
    en: 'Body region selector', ar: 'اختيار منطقة الجسم', fam: 'instinx', screen: 'Protocol',
    fn: 'رسم جسم الإنسان بأشرطة (Whole، Head، Neck، Chest، Abdomen، Pelvis، Leg) — الضغط على شريط بيفلتر قائمة البروتوكولات.',
    when: 'قبل اختيار البروتوكول، لتضييق القائمة على العضو المطلوب.',
    how: 'اضغط الشريط المطلوب، أو اسحب البروتوكول من القائمة لمنطقة الفحص تحت.',
    err: ['اختيار Chest لفحص بطن — القائمة هتفضل تعرض بروتوكولات الصدر.', 'نسيان إن Whole بيرجع كل البروتوكولات.'],
    ex: 'CTPA: Chest ← Pulmonary CTA.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحص الـCTPA — رسم الجسم بأشرطة Whole/Head/Neck/Chest/Abdomen/Pelvis/Leg' }, { t: 'كورس الأكاديمية: INSTINX: CTPA Scanning', u: 'https://academy.eu.medical.canon/courses/instinx-ctpa-scanning/' }]
  },
  'ix-protocol-grid': {
    en: 'Protocols grid', ar: 'شبكة البروتوكولات', fam: 'instinx', screen: 'Protocol',
    fn: 'كروت البروتوكولات الجاهزة (Chest CE-، Pulmonary CTA، Calcium Score، Cardiac CTA / CFA …). كل كارت فيه أيقونة تعبّر عن نوع الفحص.',
    when: 'بعد تحديد العضو، لاختيار الفحص المطلوب.',
    how: 'اضغط الكارت أو اسحبه لمساحة سلسلة الاستحواذ تحت. النقط تحت الشبكة بتقلب بين الصفحات.',
    err: ['اختيار Chest CE- لمريض محتاج CTA بالصبغة.', 'نسيان إن البروتوكول بيفتح سلسلة استحواذ كاملة مش فحص واحد.'],
    ex: 'Pulmonary CTA ← سلسلة: 3D Landmark 5.1s، SUREStart 25.2s، CTPA Helical 3.5s.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحص الـCTPA — شبكة Protocols بأسماء الكروت' }, { t: 'كورس الأكاديمية: INSTINX: Contrast Protocols', u: 'https://academy.eu.medical.canon/courses/instinx-contrast-protocols/' }]
  },
  'ix-orientation': {
    en: 'Patient orientation (FF / SU)', ar: 'اتجاه المريض', fam: 'instinx', screen: 'Protocol',
    fn: 'تحديد اتجاه دخول المريض للجانتری (Feet First / Head First) ووضعه (Supine / Prone)، وبيفتح رسمة الجانتری بالاتجاه.',
    when: 'قبل التخطيط، لأن اتجاه الطاولة بيفرق في الـscanogram.',
    how: 'من القائمتين على يمين الصفحة: FF (Feet First) وSU (Supine)، أو من سهم الجانتری.',
    err: ['سيب FF/Supine كده على طول لمريض داخل Head First — الـscanogram هيطلع مقلوب.', 'تغيير الوضع بعد التخطيط بدل قبلُه.'],
    ex: 'فحص مخ روتيني: Head First / Supine.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحص الـCTPA — «FF: Feet First» و«SU: Supine»' }, { t: 'كورس الأكاديمية: INSTINX: Patient Positioning', u: 'https://academy.eu.medical.canon/courses/instinx-patient-positioning/' }]
  },
  'ix-landmark': {
    en: '3D Landmark scan', ar: 'سكان العلامة ثلاثي الأبعاد', fam: 'instinx', screen: 'Scan',
    fn: 'أول استحواذ في السلسلة: بيبني صورة تخطيطية (puppet) بتتحدد عليها بداية ونهاية الفحص.',
    when: 'أول ما تبدأ Scan، قبل أي فحص حقيقي.',
    how: 'راجع اتجاه الفحص بالسهمين الصفر، ظبط بداية/نهاية المدى، وبعدها Confirm.',
    err: ['مدى فحص واسع أكتر من اللازم ← جرعة زيادة.', 'عدم مراجعة الاتجاه قبل التأكيد.'],
    ex: 'Brain Helical: 3D Landmark 2.8 ث ← Brain OM Line Helical 10.7 ث.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحوصات المخ — «The first acquisition is the 3D landmark scan»' }, { t: 'كورس الأكاديمية: INSTINX: Brain Scanning', u: 'https://academy.eu.medical.canon/courses/instinx-brain-scanning/' }]
  },
  'ix-acq-chain': {
    en: 'Acquisition chain', ar: 'سلسلة الاستحواذ', fam: 'instinx', screen: 'Protocol / Scan',
    fn: 'خط زمني بيوضح كل استحواذ في البروتوكول بالترتيب ومدة كل واحد، وفيه أيقونات Link بين الاستحواذات.',
    when: 'للمراجعة قبل الفحص: هل السلسلة منطقية؟ هل فيه استحواذ ناقص؟',
    how: 'اضغط على أي مربع في السلسلة يفتح تفاصيله على اليمين (kV، mA، CTDIvol، DLP).',
    err: ['تأكيد الفحص من غير مراجعة كل مربعات السلسلة.', 'تفعيل Link بين استحواذين مالوش لازمة.'],
    ex: 'Pulmonary CTA: 3D Landmark ← SUREStart ← CTPA Helical.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحص الـCTPA — سلسلة الاستحواذ بالمُدد' }, { t: 'كورس الأكاديمية: INSTINX: Contrast Protocols', u: 'https://academy.eu.medical.canon/courses/instinx-contrast-protocols/' }]
  },
  'ix-scan-params': {
    en: 'Scan parameters panel', ar: 'إعدادات الفحص', fam: 'instinx', screen: 'Scan',
    fn: 'بانل يمين فيه KV وmA والمدى وCTDIvol وDLP للاستحواذ المختار، وتحته Reconstruction (Body).',
    when: 'قبل التأكيد، للتأكد إن الإعدادات مناسبة لحجم المريض.',
    how: 'اختار الاستحواذ من السلسلة ← عدّل القيم ← راجع CTDIvol وDLP اللي تحت.',
    err: ['KV عالي لمريض صغير من غير داعي.', 'mA منخفض زيادة في مريض كبير ← ضوضاء عالية.'],
    ex: '3D Landmark: KV 120، mA 30، CTDIvol 0.2 mGy، DLP 6.5 mGy·cm.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحوصات المخ — بانل Scan: KV 120 / mA 30 / CTDIvol 0.2 / DLP 6.5' }, { t: 'كورس الأكاديمية: INSTINX: Brain Scanning', u: 'https://academy.eu.medical.canon/courses/instinx-brain-scanning/' }]
  },
  'ix-dose-bar': {
    en: 'Cum. CTDIvol / Total DLP', ar: 'مؤشر الجرعة التراكمي', fam: 'instinx', screen: 'Scan / Review',
    fn: 'شريط سفلي بيعرض الجرعة التراكمية للفحص: CTDIvol بالملي جراي وDLP بالملي جراي·سم.',
    when: 'طول الفحص، وأهم حاجة قبل التأكيد النهائي.',
    how: 'اقرأ الرقمين تحت شمال. لو الأرقام أكبر من المتوقع، ارجع للإعدادات قبل ما تأكد.',
    err: ['تأكيد فحص والجرعة أعلى من بروتوكول القسم.', 'مقارنة رقم DLP بغير وحدة (mGy·cm مش mGy).'],
    ex: 'بعد فحص المخ: Cum.CTDIvol 0.2 (mGy) — Total DLP 6.5 (mGy·cm).',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحوصات المخ — شريط Cum.CTDIvol / Total DLP' }, { t: 'كورس الأكاديمية: INSTINX: Brain Scanning', u: 'https://academy.eu.medical.canon/courses/instinx-brain-scanning/' }]
  },
  'ix-confirm': {
    en: 'Confirm', ar: 'تأكيد الفحص', fam: 'instinx', screen: 'Scan',
    fn: 'بيثبّت التخطيط ويجهّز الجهاز لاستقبال أمر البدء من مفتاح الـStart.',
    when: 'بعد مراجعة الاتجاه والمدى والجرعة، وقبل ما تضغط Start.',
    how: 'اضغط Confirm، استنى رسالة «Wait until the scan start key lights»، وبعدها Start من الكونسول.',
    err: ['الضغط على Confirm قبل مراجعة الجرعة.', 'الضغط على Start قبل ما يضيء مفتاح البدء.'],
    ex: 'التأكيد بيفعّل مفتاح Start على الكونسول — قبل كده المفتاح مقفول.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: فحوصات المخ — «Wait until the scan start key lights» + زرار Confirm' }, { t: 'كورس الأكاديمية: INSTINX: Brain Scanning', u: 'https://academy.eu.medical.canon/courses/instinx-brain-scanning/' }]
  },
  'ix-ecg-edit': {
    en: 'ECG editing (cardiac)', ar: 'تعديل الـECG', fam: 'instinx', screen: 'Cardiac',
    fn: 'مراجعة إشارة القلب واستبعاد النبضات غير المنتظمة قبل إعادة البناء، عشان الأطوار تتحسب على نبضات سليمة.',
    when: 'في فحوصات القلب بالصبغة، لما الإشارة فيها عدم انتظام أو نبضة شاذة.',
    how: 'اضغط على النبضة في المسار لاستبعادها، وشوف عدّاد Beats accepted بيتغيّر.',
    err: ['استبعاد نبضات كتير ← بيانات أقل وإعادة بناء أسوأ.', 'إعادة البناء قبل مراجعة الـECG خالص.'],
    ex: 'نبضة شاذة واحدة اتستبعدت والـRecon اتعمل على الباقي.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: إعادة بناء القلب — مراجعة وتعديل الـECG و ImageXact' }]
  },
  'ix-phasexact': {
    en: 'PhaseXact / Best Phase', ar: 'اختيار أفضل طور قلبي', fam: 'instinx', screen: 'Cardiac',
    fn: 'بيعمل motion map للبيانات الملتقطة ويختار تلقائيًا الطور اللي فيه أقل حركة لجدار البطين الشمال.',
    when: 'في إعادة بناء القلب لما محتاج أفضل طور بدون تجربة يدوية.',
    how: 'اختار PhaseXact من Cardiac Phase، وبعدها اضغط Best Phase، وبعدها Recon.',
    err: ['تختار PhaseXact من غير Best Phase ← مفيش طور محدد.', 'مقارنة CTA وCFA وPhaseXact من غير ما تعرف الفرق.'],
    ex: 'Best Phase (67 - 80) ثم Recon على volume واحد.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: إعادة بناء القلب — «the scanner creates a motion map … picks the phase with the least left ventricular wall motion»' }, { t: 'دليل كانون الرسمي (Cardiac Imaging, ص17): phaseXact بتحدد الطور الأمثل تلقائيًا من الـraw data بدون تدخل المشغل، وتضيف أطوار ±20 ms نافذة 40 ms. اختار «Best Phase»', u: 'https://us.medical.canon/download/aq-one-club-guide-cardiac-imaging' }]
  },
  'ix-cardiac-params': {
    en: 'Cardiac protocol parameters', ar: 'بارامترات البروتوكول القلبي', fam: 'instinx', screen: 'Protocol',
    fn: 'القيم المرجعية لفحص الشرايين التاجية: SUREExposure SD 33 لـCTA (55 لـCa Score)، Max mA 580، Min mA 40، SUREStart trigger 180 HU، D-FOV 200-220 مم، وتأخير ثانيتين بعد تعليمة النفس.',
    when: 'عند تجهيز أي بروتوكول قلبي بالصبغة (Prospective CTA أو CTA/CFA).',
    how: 'اختار أقل kV من غير ما منحنى الـmA يوصل للحد الأقصى، وصغّر الـFOV لـ200-220 مم لتحسين الدقة، وحط SUREStart في الأورطى النازل على 180 HU.',
    err: ['kV عالي مع مريض كبير ← mA يوصل للحد والصورة تبقى ضجيج.', 'FOV كبير ← دقة أقل في الشرايين التاجية.', 'SUREStart على 180 HU في مكان غلط (مش الأورطى النازل).'],
    ex: 'مريض متوسط: SD 33 · 100 kV · FOV 220 مم · SUREStart 180 HU في الأورطى النازل.',
    conf: 'A',
    src: [{ t: 'دليل كانون الرسمي (Cardiac Imaging, ص10 و11 و13): جدول SUREExposure (CTA SD 33 / Max 580 / Min 40)، FOV 200-220، تأخير 2 ثانية، SUREStart 180 HU', u: 'https://us.medical.canon/download/aq-one-club-guide-cardiac-imaging' }, { t: 'فيديو Drive: بروتوكولات القلب' }]
  },
  'ix-imagexact': {
    en: 'imageXact (manual phase)', ar: 'اختيار الطور يدويًا', fam: 'instinx', screen: 'Cardiac',
    fn: 'إعادة بناء عند نقطة زمنية مطلقة بعد موجة R (R + ms)، باختيار يدوي للطور من صورة واحدة على مستوى منتصف القلب.',
    when: 'لما phaseXact مايقدرش يحدد أفضل طور تلقائيًا (حالات نادرة) — بديل يدوي دقيق.',
    how: 'اختار صورة على مستوى منتصف القلب، حرّك نقطة البداية بعد R بالميلي ثانية، واعمل Reconstruction لكل طور.',
    err: ['تختار طور من غير ما تشوف حركة الشرايين القريبة والبعيدة.', 'تنسى إن ±20 ms حول الطور بتديك نافذة 40 ms.'],
    ex: 'Recon عند R + 350 ms ثم مقارنة الأطوار المجاورة.',
    conf: 'A',
    src: [{ t: 'دليل كانون الرسمي (Cardiac Imaging, ص17): imageXact = إعادة بناء عند R + ms باختيار يدوي عبر صورة واحدة في منتصف القلب', u: 'https://us.medical.canon/download/aq-one-club-guide-cardiac-imaging' }, { t: 'فيديو Drive: إعادة بناء القلب — ImageXact' }]
  },
  'ix-arrhythmia': {
    en: 'Arrhythmia rejection', ar: 'رفض النبضات الشاذة', fam: 'instinx', screen: 'Cardiac',
    fn: 'نظام بيراقب معدل القلب أثناء الفحص ويكتشف النبضة الشاذة (زي PVC) ويستبعدها، ويستخدم النبضة السليمة اللي بعدها.',
    when: 'شغال دايمًا في وضعي Prospective CTA وCTA/CFA.',
    how: 'مش بيتشغّل يدويًا — بيتفعّل تلقائيًا. في وضع Target CTA (أطفال) مش بيتطبق.',
    err: ['تفترض إنه بيشتغل في Target CTA — مايشتغلش.', 'تستبعد نبضات يدويًا من غير سبب واضح.'],
    ex: 'نبضة شاذة أولى ← النظام وقف التعرض وبدأ مع النبضة التالتة السليمة.',
    conf: 'A',
    src: [{ t: 'دليل كانون الرسمي (Cardiac Imaging, ص14): arrhythmia rejection بيراقب معدل القلب، يستبعد النبضة الشاذة وياخد اللي بعدها؛ شغال في Prospective CTA وCTA/CFA', u: 'https://us.medical.canon/download/aq-one-club-guide-cardiac-imaging' }, { t: 'فيديو Drive: إعادة بناء القلب — تعديل الـECG' }]
  },
  'ix-cardiac-recon': {
    en: 'Cardiac Recon Details', ar: 'إعدادات إعادة بناء القلب', fam: 'instinx', screen: 'Cardiac',
    fn: 'إعدادات إعادة البناء القلبية: Slice Thickness 0.5 · Slice Interval 0.25 · Beat 1(Half) · F/H HALF · Xact+ ON · D-FOV 220.0 (M) · Center X/Y 302 233 · Application Type CARDIO CTA · # of volume(s) 1.',
    when: 'قبل تشغيل الـRecon في فحص قلبي.',
    how: 'راجع القيم من تاب Recon Details، اختار Cardiac Phase، وبعدها Recon.',
    err: ['سماكة كبيرة في فحص الشرايين التاجية.', 'Xact+ مقفول مع مريض مش متعاون.'],
    ex: 'الشاشة: Scan Sequence/Time Sequence ثم تابات Protocol · Scan Details · Recon. Details · Continuous · Volume1 · Multi View1 … وتحت الأزرار: ECG · Cardio ImageXact · RGR · Playback · ROI · Recon · Reset Raw Data · Close.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: إعادة بناء القلب — تاب Recon. Details (Volume1)، دقيقة 04:10' }]
  },
  'ix-viewer-tools': {
    en: 'Image viewer tool rail', ar: 'شريط أدوات الصور', fam: 'instinx', screen: 'Review',
    fn: 'أدوات التعامل مع الصورة: تكبير، تحريك، تدوير، قياس، نافذة/مستوى، وحفظ/إرسال.',
    when: 'بعد الفحص أو في وضع الاستكشاف لصورة قديمة.',
    how: 'اضغط الأداة وبعدها اسحب على الصورة. أغلب الأدوات بتحتاج سحب مش ضغطة واحدة.',
    err: ['استخدام أداة القياس من غير اختيار وحدة القياس الصح.', 'تعديل النافذة وحفظها كصورة نهائية بدون داعي.'],
    ex: 'قياس قطر الأبهر على صورة CTPA من الـReview.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مراجعة ما بعد الفحص — شريط أدوات على يمين الصورة' }]
  },
  'ix-settings': {
    en: 'Settings page', ar: 'صفحة الإعدادات', fam: 'instinx', screen: 'Settings',
    fn: 'قائمة إعدادات النظام: Formfill Presets، System Preferences، Slice Counter، Licenses، System Logs، System Backup، Calibration، MWM Option Setting، Exposure Record، Other Settings، Synchronization Tool، Screenshot Manager.',
    when: 'لضبط الوحدات واللغة والتاريخ، ومراجعة سجل التعرض والتراخيص.',
    how: 'اختار من القائمة الشمال، التفاصيل بتظهر في النص. أغلب التغييرات بتحتاج إعادة تشغيل الكمبيوتر ما عدا اللغة.',
    err: ['تغيير الوحدات من kg لـ lb قبل فحص — الوزن هيتحسب غلط والجرعة كمان.', 'العب في Calibration أو System Backup من غير سبب.'],
    ex: 'System Preferences: Weight kg، Height cm، Pressure Limit psi، Age for Demarcation 12 years.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: صفحة الإعدادات — القائمة والبانلات' }, { t: 'كورس الأكاديمية: INSTINX: Settings Page', u: 'https://academy.eu.medical.canon/courses/instinx-settings-page/' }]
  },
  'ix-version-info': {
    en: 'Version Information', ar: 'بيانات الإصدار', fam: 'instinx', screen: 'Settings',
    fn: 'بيعرض إصدار السوفتوير والـRelease والـBase وتاريخ آخر Power ON.',
    when: 'لما تحتاج تعرف إنت على أي نسخة قبل تدريب أو تقرير مشكلة.',
    how: 'Settings ← System Preferences ← بانل Version Information فوق شمال.',
    err: ['الاعتماد على نسخة محفوظة قديمة بدل ما تقراها من الجهاز.'],
    ex: 'Software: Version V1.5 / Release SP0102E — Base V1.1 / SP0102.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: صفحة الإعدادات — Version Information' }, { t: 'كورس الأكاديمية: INSTINX: Settings Page', u: 'https://academy.eu.medical.canon/courses/instinx-settings-page/' }]
  },
  'ix-gantry-panel': {
    en: 'Gantry touch panel', ar: 'لوحة الجانتری التاتش', fam: 'instinx', screen: 'Gantry',
    fn: 'شاشة على الجانتری فيها: PATIENT REGISTRATION، PATIENT DIRECTORY، SETTINGS، SERVICE، APPLICATION GUIDE.',
    when: 'لتسجيل مريض من عند الجهاز، أو استدعاء مريض من الدليل، أو ضبط ارتفاع الطاولة قبل التموضع.',
    how: 'اضغط الأيقونة المطلوبة. أسهم الطاولة بتظبط الارتفاع والاتجاه، واللمس بيحرك الطاولة فعليًا.',
    err: ['تحريك الطاولة من غير تأكيد إن المريض في وضع آمن.', 'تسجيل مريض من الجانتری ثم نسيان استكمال البروتوكول على الكونسول.'],
    ex: 'INSTINX: Patient Positioning — تسجيل من الجانتری ثم تموضع ثم تكمل على الكونسول.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: تموضع المريض — أيقونات اللوحة الخمسة' }, { t: 'كورس الأكاديمية: INSTINX: Patient Positioning', u: 'https://academy.eu.medical.canon/courses/instinx-patient-positioning/' }]
  },
  'ix-apps': {
    en: 'Apps tab', ar: 'تاب التطبيقات', fam: 'instinx', screen: 'كل الشاشات',
    fn: 'تاب في الشريط العلوي بيفتح تطبيقات الجهاز (Post-processing وغيرها) من غير ما تسيب المريض.',
    when: 'لما تحتاج تشتغل على الصور أو أداة مساعدة أثناء الفحص.',
    how: 'اضغط Apps في الشريط العلوي، وبعدها ارجع بـ Scan.',
    err: ['فتح Apps ونسيان إن المريض لسه محمّل.'],
    ex: 'فتح أداة معالجة من Apps أثناء انتظار إعادة البناء.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: تعديل بيانات المريض / CTPA — تاب Apps في الشريط العلوي' }]
  },

  /* ================= CONSOLE CLASSIC ================= */
  'cl-scan': {
    en: 'Scan', ar: 'بدء الفحص', fam: 'classic', screen: 'الكل',
    fn: 'الزرار الرئيسي لبدء الاستحواذ بعد التخطيط والتأكيد.',
    when: 'بعد Confirm ومراجعة الجرعة، ولما مفتاح البدء يضيء.',
    how: 'اضغط Scan مرة — الطاولة بتتحرك لمكان البداية، وبعدها تضغط تاني لبداية الفحص الحقيقي.',
    err: ['الضغط على Scan قبل Confirm — مش هيبدأ.', 'الضغط مرتين بسرعة بدون استنى حركة الطاولة (table run-up).'],
    ex: 'فحص مخ روتيني: Scan (تحضير) ← Scan (بداية).',
    conf: 'A',
    src: [{ t: 'فيديو Drive: مفاتيح البدء والإيقاف — «press the start key twice… allow a small table run-up»' }, { t: 'كورس الأكاديمية: Scan a Routine Helical Brain', u: 'https://academy.eu.medical.canon/courses/ct-how-to-guide-scan-a-routine-helical-brain/' }]
  },
  'cl-autovoice': {
    en: 'AutoVoice+', ar: 'التوجيه الصوتي التلقائي', fam: 'classic', screen: 'الكل',
    fn: 'بيشغّل رسائل صوتية تلقائية للمريض (خد نفس، احبس النفس) في التوقيت المضبوط.',
    when: 'في الفحوصات اللي محتاجة تعاون تنفسي (صدر، بطن، قلب).',
    how: 'اضغط AutoVoice+ ← اختار اللغة والرسالة (Breath In & Hold / Breathe Normally) من التاب.',
    err: ['الاعتماد على الصوت التلقائي مع مريض مش فاهم اللغة.', 'رسالة غلط (احبس النفس في فحص محتاج تنفس طبيعي).'],
    ex: 'صدر شرياني: Breath In & Hold قبل الفحص.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: تسجيل الأوامر الصوتية / بروتوكولات contrast' }]
  },
  'cl-rawdata': {
    en: 'Raw Data', ar: 'البيانات الخام', fam: 'classic', screen: 'الكل',
    fn: 'بيفتح إعادة البناء من البيانات الخام (raw data) بدل الصور، وإعادة معالجة صور ممسوحة.',
    when: 'لما الصور اتشالت أو محتاج إعادة بناء بإعدادات مختلفة.',
    how: 'اختار المريض ← Raw Data ← اختار الدراسة ← Recon.',
    err: ['إعادة البناء من raw data بعد ما تكون اتحذفت أو اتحميت.', 'نسيان إن إعادة البناء مش بتغيّر الجرعة اللي اتاخدت.'],
    ex: 'إعادة بناء MPR للورك من الـraw data بعد مسح الصور.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: إعادة بناء الـRaw Data — الطريقة الأساسية' }, { t: 'كورس الأكاديمية: Perform Raw Data Reconstruction', u: 'https://academy.eu.medical.canon/courses/perform-raw-data-reconstruction/' }]
  },
  'cl-utility': {
    en: 'Utility', ar: 'الأدوات المساعدة', fam: 'classic', screen: 'الكل',
    fn: 'بيفتح أدوات الخدمة والصيانة والإعدادات المتقدمة.',
    when: 'لأعمال الخدمة أو ضبط الجهاز، مش أثناء فحص روتيني.',
    how: 'اضغط Utility ← اختار القسم.',
    err: ['الدخول على Utility أثناء فحص شغال.', 'تغيير إعداد من غير تسجيله.'],
    ex: 'مراجعة Exposure Record من Utility.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: صفحة الإعدادات / أساسيات الواجهة — زرار Utility' }]
  },
  'cl-patient-panel': {
    en: 'Patient information panel', ar: 'بانل بيانات المريض', fam: 'classic', screen: 'البروتوكول',
    fn: 'بيانات المريض: ID، الاسم، تاريخ الميلاد، السن، النوع، الوزن، اللغة، Comment، Contrast، Organ + أزرار Appointment وExposure record وDetail وClear وEmergency.',
    when: 'أول ما تفتح مريض، وقبل اختيار البروتوكول.',
    how: 'الحقول بتتملي من RIS أو يدوي. Weight مهم لحساب الجرعة، وOrgan بيحدد البروتوكولات المقترحة.',
    err: ['وزن غلط أو فاضي ← حساب جرعة غلط.', 'استخدام Emergency من غير داعي (بيلغي تحذيرات).'],
    ex: 'ID 999999-001، Sex M، Age 40Y، Organ Routine Brain.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مفاتيح البدء والإيقاف — بانل بيانات المريض' }]
  },
  'cl-protocol-source': {
    en: 'TOSHIBA / User / Service Protocol', ar: 'مصدر البروتوكول', fam: 'classic', screen: 'البروتوكول',
    fn: 'ثلاث تبويبات فوق قائمة البروتوكولات: بروتوكولات المصنع (TOSHIBA)، بروتوكولات القسم (User)، وبروتوكولات الخدمة.',
    when: 'لما بروتوكول القسم مختلف عن بروتوكول المصنع.',
    how: 'اضغط التبويب، وبعدها اختار البروتوكول من الأعمدة Group A/B/C.',
    err: ['تعديل بروتوكول المصنع بدل ما تعمل User Protocol.', 'استخدام بروتوكول Service في فحص مريض.'],
    ex: 'بروتوكول القسم لفحص CTPA تحت User Protocol.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مفاتيح البدء والإيقاف / مراجعة ما بعد الفحص — تبويبات TOSHIBA/User/Service' }]
  },
  'cl-body-graphic': {
    en: 'Body region graphic', ar: 'مخطط الجسم', fam: 'classic', screen: 'البروتوكول',
    fn: 'رسم جسم بأجزاء ملوّنة (Whole، Head، Chest، Abdomen، Pelvis) — اختيار الجزء بيفلتر البروتوكولات.',
    when: 'قبل اختيار البروتوكول.',
    how: 'اضغط الجزء (بيتلوّن أصفر) وبعدها اختار من Group A/B/C.',
    err: ['اختيار جزء مش مطابق للبروتوكول المطلوب.', 'نسيان إن Child/Trauma ليهم قوائم مختلفة.'],
    ex: 'Head ← Brain HCT من Group A.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مراجعة ما بعد الفحص — مخطط الجسم بأجزاء قابلة للاختيار' }]
  },
  'cl-scan-sequence': {
    en: 'Scan Sequence', ar: 'جدول تسلسل الفحص', fam: 'classic', screen: 'البروتوكول',
    fn: 'جدول بكل استحواذات الفحص: No. / Start (P أو A) / Start Time / Wait / Start Pos. / End Pos. / Scan Mode.',
    when: 'لمراجعة البروتوكول قبل الفحص أو تعديله.',
    how: 'اختار صف ← عدّل من التابات اللي تحت. Add Scan بيضيف استحواذ، Delete بيشيله، Copy بينسخ.',
    err: ['ترتيب استحواذات غلط (مثلاً Helical قبل الـscanogram).', 'حذف استحواذ أساسي من البروتوكول.'],
    ex: 'DualScano 0.0→240.0، DualScano 240.0→0.0، Helical 0.0→140.0.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مفاتيح البدء والإيقاف / مراجعة ما بعد الفحص — جدول Scan Sequence' }]
  },
  'cl-scan-details': {
    en: 'Scan Details tab', ar: 'تفاصيل الفحص', fam: 'classic', screen: 'البروتوكول',
    fn: 'إعدادات الاستحواذ المختار: Standard preset، kV، mA، Range، Scan Angle، CE، Direction، وثلاث نوافذ WW/WL.',
    when: 'قبل التأكيد، لضبط التقنية حسب حجم المريض.',
    how: 'اختار الاستحواذ ← عدّل kV/mA ← راجع Range والاتجاه ← WW/WL للعرض.',
    err: ['mA ثابت لمريض كبير ← ضوضاء.', 'Scan Angle مش 90 في فحص محتاج مقطع محوري بالظبط.'],
    ex: 'kV 120، mA 50، Range 240.0، Scan Angle 90، Direction OUT.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: فحص مخ Helical روتيني — تاب Scan Details' }]
  },
  'cl-recon-details': {
    en: 'Recon Details tab', ar: 'تفاصيل إعادة البناء', fam: 'classic', screen: 'البروتوكول',
    fn: 'إعدادات إعادة البناء: سماكة الشريحة، الـRecon FC، ونوع إعادة البناء.',
    when: 'قبل الفحص لتحديد الشرايح اللي هتطلع، وبعده لإعادة البناء.',
    how: 'اختار الاستحواذ ← Recon Details ← عدّل Thickness وRecon FC.',
    err: ['سماكة كبيرة لفحص محتاج تفاصيل دقيقة.', 'Recon FC غلط بيخلي الصورة ناعمة أو خشنة زيادة.'],
    ex: 'Body Std. Axial، سماكة 5.0، FC17.',
    conf: 'C',
    src: [{ t: 'فيديو Drive: إعدادات الـBatch MPR / تبويب تفاصيل الـRecon — تاب Recon Details ظاهر، لكن محتواه الداخلي لم يُراجع كاملًا' }]
  },
  'cl-dose': {
    en: 'Dose tab / SURE Exposure', ar: 'ملخص الجرعة', fam: 'classic', screen: 'البروتوكول',
    fn: 'جدول بكل استحواذ وجرعته: CTDIvol وDLP، وجدول SURE Exposure فيه SD وSURE IQ وImage Thickness وRecon FC وDose Reduction وXY.',
    when: 'قبل التأكيد لمقارنة الجرعة بالبروتوكول، وبعد الفحص لتسجيلها.',
    how: 'اضغط تاب Dose ← راجع الصفوف. عمود Body Size A/P/L حساب لحجم المريض وليس مقاسه الحقيقي.',
    err: ['تسجيل DLP على إنه CTDIvol (الوحدات مختلفة).', 'مقارنة جرعة فحص بجرعة فحص تاني من غير نفس البروتوكول.'],
    ex: 'CTPA: DualScano CTDIvol —، Helical 18.32/20.87، DLP 87.20.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: صفحة ملخص الجرعة — جدول SURE Exposure' }]
  },
  'cl-dose-meter': {
    en: 'Cum. CTDIvol / Total DLP', ar: 'عداد الجرعة', fam: 'classic', screen: 'الكل',
    fn: 'عدادين في الشريط السفلي: الجرعة التراكمية والـDLP للفحص الحالي.',
    when: 'قبل البدء وبعده، للمقارنة مع بروتوكول القسم.',
    how: 'اقرأ الأرقام تحت، جنب رسالة مسؤولية الجرعة.',
    err: ['الاعتماد على الرقم قبل الفحص (صفر) على إنه الجرعة النهائية.'],
    ex: 'Cum.CTDIvol 9.6 mGy — Total DLP 128.3 mGy·cm.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: الفحص بالفوليوم — شريط الجرعة السفلي' }]
  },
  'cl-confirm': {
    en: 'Confirm', ar: 'تأكيد', fam: 'classic', screen: 'البروتوكول',
    fn: 'بيثبّت البروتوكول والإعدادات ويفتح مرحلة الفحص.',
    when: 'بعد مراجعة السلسلة والإعدادات والجرعة.',
    how: 'اضغط Confirm تحت يمين.',
    err: ['تأكيد بروتوكول فيه استحواذ ناقص.', 'التأكيد قبل مراجعة تاب Dose.'],
    ex: 'Confirm بعد ضبط kV/mA لفحص المخ.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: فحص مخ Helical روتيني — زرار Confirm' }]
  },
  'cl-scanplan': {
    en: 'ScanPlan', ar: 'تخطيط الفحص', fam: 'classic', screen: 'الفحص',
    fn: 'بيفتح شاشة التخطيط: صورة الـscanogram مع صندوق المدى القابل للسحب.',
    when: 'بعد أول صورة تخطيطية، لتحديد بداية ونهاية الفحص.',
    how: 'اسحب الصندوق من المقابض الصفراء، وحدد البداية والنهاية على الصورة.',
    err: ['مدى طويل ← جرعة زيادة.', 'عدم تضمين العضو كامل (مثلاً نهاية الرئة).'],
    ex: 'Volume scan: المدى 109.0 → -12.0.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: الفحص بالفوليوم — شاشة ScanPlan بالصندوق الأصفر' }]
  },
  'cl-stop-rotate': {
    en: 'Stop Rotate', ar: 'إيقاف الدوران', fam: 'classic', screen: 'الفحص',
    fn: 'بيوقف دوران الجانتری فورًا.',
    when: 'في أي حالة خطر أو مشكلة أثناء الفحص.',
    how: 'اضغط Stop Rotate تحت يمين الشريط السفلي.',
    err: ['استخدامه بدل إيقاف الفحص المؤقت في الحالات العادية.'],
    ex: 'المريض اتحرك بشكل خطير ← Stop Rotate.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مفاتيح البدء والإيقاف — زرار Stop Rotate' }]
  },
  'cl-quit-exam': {
    en: 'Quit Exam', ar: 'إنهاء الفحص', fam: 'classic', screen: 'الكل',
    fn: 'بيقفل الفحص الحالي ويرجع لشاشة اختيار المريض.',
    when: 'بعد ما تخلص وتراجع، أو لما تحتاج تسيب الفحص.',
    how: 'اضغط Quit Exam تحت شمال.',
    err: ['الخروج قبل حفظ/إرسال الصور.', 'الخروج ومريض لسه على الطاولة.'],
    ex: 'Quit Exam بعد إرسال صور المخ للـPACS.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مراجعة ما بعد الفحص — Quit Exam' }]
  },
  'cl-next-patient': {
    en: 'Next Patient', ar: 'المريض التالي', fam: 'classic', screen: 'الكل',
    fn: 'بيفتح قائمة المرضى في الـworklist لاختيار الحالة اللي بعدها.',
    when: 'بعد إنهاء فحص.',
    how: 'اضغط Next Patient تحت يمين، واختار من القائمة.',
    err: ['اختيار المريض التالي قبل إنهاء فحص الحالي.'],
    ex: 'Next Patient بعد Quit Exam.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: مراجعة ما بعد الفحص / QA من البداية للنهاية — Next Patient' }]
  },
  'cl-image-selector': {
    en: 'Image Selector', ar: 'مُنتقي الصور', fam: 'classic', screen: 'الصور',
    fn: 'شريط صور مصغّرة تحت الصورة الكبيرة، بيفلتر حسب Series/File ويسمح بالتنقل والتحديث.',
    when: 'لمراجعة صور مريض أو اختيار صور لإعادة البناء أو الإرسال.',
    how: 'اختار File من القائمة ← اختار الصور المصغّرة (Ctrl للاختيار المتعدد) ← Update أو View.',
    err: ['إرسال كل الصور بدل المختارة.', 'نسيان Update بعد اختيار مجموعة جديدة.'],
    ex: 'اختيار صور Series واحدة وإرسالها للـPACS.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: الـImage Selector — File/Update/View' }, { t: 'فيديو Drive: أساسيات واجهة الجهاز — نفس الأدوات' }]
  },
  'cl-window': {
    en: 'WW / WL (Window Width / Level)', ar: 'عرض النافذة ومستواها', fam: 'classic', screen: 'الصور',
    fn: 'بيغيّر تباين وسطوع الصورة (مثلاً نافذة العظام أو الأنسجة الرخوة).',
    when: 'في المراجعة أو أثناء التخطيط.',
    how: 'من الكيبورد أو ماوس: زر يمين + سحب. أو من أزرار WW/WL في تاب Scan Details.',
    err: ['الحكم على الصورة بنافذة غلط (عظام بنافذة أنسجة رخوة).', 'حفظ الصورة بنافذة مش المطلوبة للطبيب.'],
    ex: 'WW 256 / WL 128 للنافذة الافتراضية في المخ.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: وظائف الماوس الأساسية — «All / WW/WL»' }]
  },
  'cl-mouse': {
    en: 'Mouse functions (scroll / zoom / rotate / WW-WL)', ar: 'وظائف الماوس', fam: 'classic', screen: 'الصور',
    fn: 'عجلة = تنقل بين الشرائح، زر شمال = تحديد، زر يمين = WW/WL، الزرارين مع بعض = تدوير، الأوسط/مع Shift = تكبير.',
    when: 'طول العمل على الصور.',
    how: 'عجلة للتنقل، يمين+سحب للتباين، الاتنين+سحب للتدوير، Ctrl+يمين للتكبير.',
    err: ['سحب بالزر الشمال بدل اليمين ← تحريك الصورة بدل تغيير التباين.', 'التدوير بالزرارين أثناء التخطيط ← تغيير وضع الصورة.'],
    ex: 'المراجعة السريعة: عجلة بين الشرائح، ويمين+سحب لضبط النافذة.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: وظائف الماوس الأساسية — Scrolling / Zoom / Rotate / Cursor' }, { t: 'كورس الأكاديمية: أساسيات واجهة الجهاز (نفس السلسلة)' }]
  },
  'cl-qa': {
    en: 'QA (Quality Assurance)', ar: 'ضبط الجودة', fam: 'classic', screen: 'الكل',
    fn: 'سلسلة فحوصات جودة الجهاز: تسخين، معايرة، اختبارات صور.',
    when: 'صباحًا قبل الفحوصات أو حسب جدول القسم.',
    how: 'اختار QA من الكونسول ← اتبع الخطوات بالترتيب.',
    err: ['تخطي خطوة من خطوات الـQA.', 'العمل على مرضى قبل ما تخلص الـQA اليومي.'],
    ex: 'QA من البداية للنهاية قبل أول مريض في اليوم.',
    conf: 'A',
    src: [{ t: 'فيديو Drive: الـQA من البداية للنهاية' }, { t: 'كورس الأكاديمية: INSTINX: QA Start to Finish', u: 'https://academy.eu.medical.canon/courses/instinx-qa-start-to-finish/' }]
  },
  'cl-bed': {
    en: 'Patient bed controls', ar: 'تحكم سرير المريض', fam: 'classic', screen: 'التموضع',
    fn: 'رفع/تنزيل الطاولة، تحريكها داخل وخارج الجانتری، وضبط الارتفاع.',
    when: 'قبل التموضع وبعده.',
    how: 'من أزرار الجانتری أو الكونسول، مع مراقبة المريض في نفس الوقت.',
    err: ['تحريك الطاولة من غير تأكيد إن مفيش حاجة عالقة.', 'إنزال المريض قبل التأكد من إن الفحص خلص.'],
    ex: 'رفع الطاولة لمستوى isocenter قبل الـscanogram.',
    conf: 'B',
    src: [{ t: 'فيديو Drive: سرير المريض' }]
  }
};

// ---------------------------------------------------------------- عائلات سيمنز
FAMILIES.siemens = [
  {
    id: 'syngo',
    name: 'syngo acquisition workplace',
    sw: 'الجيل القديم (إصدار الجهاز غير مؤكد)',
    blurb: 'شاشة Examination: قايمة خطوات البروتوكول، لوحة البارامترات، تابات Routine/Scan/Recon/Auto Tasking/Trigger، وتابات Examination/Viewing/Filming/3D/Coaching. مبنية من فريمات فيديو موثّقة — الأسماء والأرقام B، الألوان والأيقونات C.',
    caveat: 'الشاشة دي مبنية من فريمات فيديو طرف تالت (ملف المراجع §8). الألوان والأيقونات تقديرية (C)، وإصدار السوفتوير على أجهزة مصر غير مؤكد (C). مش نسخة من سوفتوير سيمنز ومفيش فيها أي أصل أصلي.',
    versions: ['syngo'],
    models: [
      { id: 'force', name: 'SOMATOM Force', versions: ['syngo'] },
      { id: 'drive', name: 'SOMATOM Drive', versions: ['syngo'] }
    ],
    src: [
      { t: 'فيديو: CT Coronary Angio Full Work Process (SIEMENS) in syngo acquisition workplace', u: 'https://www.youtube.com/watch?v=fKCj5XCx7GE' },
      { t: 'فيديو: SOMATOM go. platform — Application Software Explained', u: 'https://www.youtube.com/watch?v=YjfmnOJ3ITs' },
      { t: 'PDF: Navigating The New Siemens CT Software (CTUG)', u: 'https://ctug.org.uk/meet23-10-19/Navigating%20The%20New%20Siemens%20CT%20Software.pdf' }
    ]
  }
];

// ---------------------------------------------------------------- المهام التدريبية
// كل خطوة: id، prompt، expect (نوع الحدث والقيمة)، wrong (شرح لو نفّذ حاجة تانية)
export const MISSIONS = {
  instinx: [
    {
      id: 'ix-m1', title: 'تسجيل مريض جديد وتحميله', goal: 'من شاشة Registration لتحميل مريض في الفحص.',
      steps: [
        { id: 's1', prompt: 'افتح بيانات المريض: اضغط New Patient في شاشة Registration.', sev: 'hard', expect: { type: 'action', value: 'ix-new-patient' },
          wrong: 'محتاج تبدأ من تسجيل المريض قبل أي حاجة. زرار New Patient هو مدخل بيانات المريض.' },
        { id: 's2', prompt: 'اكتب Patient ID = 123456', sev: 'hard', expect: { type: 'field', value: 'pid' },
          wrong: 'Patient ID حقل إجباري وبدونه الـSave مش هيكمل.' },
        { id: 's3', prompt: 'اكتب Family Name = Test و Given Name = Canon', sev: 'hard', expect: { type: 'field', value: 'family' },
          wrong: 'اسم العائلة إجباري في بيانات الطلب. الاسم الناقص بيمنع الحفظ.' },
        { id: 's4', prompt: 'اضغط Save.', sev: 'hard', expect: { type: 'action', value: 'ix-save-order' },
          wrong: 'بعد ما تملا الحقول الإجبارية، اضغط Save لتثبيت بيانات المريض.' },
        { id: 's5', prompt: 'اختار صف المريض من الجدول واضغط Load.', sev: 'hard', expect: { type: 'action', value: 'ix-load' },
          wrong: 'الجدول محتاج اختيار صف الأول، وبعدها Load هو اللي بيحمّل الدراسة.' }
      ]
    },
    {
      id: 'ix-m2', title: 'اختيار بروتوكول CTPA', goal: 'توصيل المريض لبروتوكول Pulmonary CTA بالاتجاه الصحيح.',
      steps: [
        { id: 's1', prompt: 'انتقل لخطوة Protocol من شريط الخطوات.', sev: 'hard', expect: { type: 'step', value: 'protocol' },
          wrong: 'البروتوكول في خطوة Protocol. لو ضغطت Scan قبل كده، الجهاز مش هيعرف يفحص إيه.' },
        { id: 's2', prompt: 'اختار منطقة Chest من مخطط الجسم.', sev: 'hard', expect: { type: 'action', value: 'region-chest' },
          wrong: 'قائمة البروتوكولات بتتفلتر بمنطقة الجسم. CTPA فحص صدر، فاختار Chest الأول.' },
        { id: 's3', prompt: 'اختار بروتوكول Pulmonary CTA من الشبكة.', sev: 'hard', expect: { type: 'action', value: 'proto-pulmonary-cta' },
          wrong: 'ده فحص صدر بالصبغة على الشريان الرئوي، مش فحص صدر عادي. البروتوكول الصح Pulmonary CTA.' },
        { id: 's4', prompt: 'اتأكد إن الاتجاه FF (Feet First) وSupine.', sev: 'hard', expect: { type: 'orientation', value: 'FF-SU' },
          wrong: 'اتجاه الطاولة غلط بيقلب الـscanogram. CTPA بيتعمل عادة Feet First / Supine.' }
      ]
    },
    {
      id: 'ix-m3', title: 'مراجعة الجرعة قبل التأكيد', goal: 'تشوف CTDIvol وDLP وتأكد الفحص.',
      steps: [
        { id: 's1', prompt: 'انتقل لخطوة Scan.', sev: 'hard', expect: { type: 'step', value: 'scan' },
          wrong: 'مراجعة الجرعة والتخطيط في خطوة Scan.' },
        { id: 's2', prompt: 'اختار أول استحواذ (3D Landmark) من السلسلة.', sev: 'hard', expect: { type: 'action', value: 'acq-0' },
          wrong: 'الجانب اليمين بيعرض إعدادات الاستحواذ المختار. لازم تختار استحواذ الأول.' },
        { id: 's3', prompt: 'راجع CTDIvol وTotal DLP في الشريط السفلي.', sev: 'soft', expect: { type: 'action', value: 'read-dose' },
          wrong: 'قبل أي تأكيد لازم تشوف الجرعة. الرقمين تحت شمال في الشريط.' },
        { id: 's4', prompt: 'اضغط Confirm.', sev: 'hard', expect: { type: 'action', value: 'ix-confirm' },
          wrong: 'بعد مراجعة الجرعة، Confirm هو اللي بيفعّل مفتاح البدء.' }
      ]
    },
    {
      id: 'ix-m4', title: 'مسار القلب: Cardiac CT من التسجيل للفحص', goal: 'رحلة كاملة على بروتوكول قلبي: تسجيل، بروتوكول، تخطيط، جرعة، تأكيد. خطوة ECG Editing وImageXact لسه مش مبنية وهتتقال صريح في آخر المسار.',
      steps: [
        { id: 's1', sev: 'hard', prompt: 'سجّل المريض: اضغط New Patient واكتب البيانات.', expect: { type: 'action', value: 'ix-new-patient' },
          wrong: 'مسار القلب بيبدأ من تسجيل المريض، مش من البروتوكول.' },
        { id: 's2', sev: 'hard', prompt: 'اضغط Save بعد البيانات الإجبارية.', expect: { type: 'action', value: 'ix-save-order' },
          wrong: 'من غير حفظ، المريض مش هيظهر في الجدول ومش هتقدر تحمّله.' },
        { id: 's3', sev: 'hard', prompt: 'اختار المريض واضغط Load.', expect: { type: 'action', value: 'ix-load' },
          wrong: 'لازم تحمّل الدراسة قبل اختيار البروتوكول.' },
        { id: 's4', sev: 'hard', prompt: 'اختار بروتوكول Cardiac Prospective CTA.', expect: { type: 'action', value: 'ix-proto-cardiac-pro-cta' },
          wrong: 'الفحص القلبي التخطيطي (prospective) هو اللي بيقلل الجرعة في القلب. اختار Cardiac Prospective CTA.' },
        { id: 's5', sev: 'hard', prompt: 'اتأكد من اتجاه المريض (FF / Supine) قبل التخطيط.', expect: { type: 'orientation', value: 'FF-SU' },
          wrong: 'اتجاه غلط في فحص القلب معناه إعادة تخطيط وجرعة زيادة.' },
        { id: 's6', sev: 'hard', prompt: 'انتقل لخطوة Scan.', expect: { type: 'step', value: 'scan' },
          wrong: 'التخطيط والجرعة في خطوة Scan.' },
        { id: 's7', sev: 'soft', prompt: 'راجع الجرعة في الشريط السفلي.', expect: { type: 'action', value: 'read-dose' },
          wrong: 'قبل التأكيد لازم تشوف CTDIvol وDLP.' },
        { id: 's8', sev: 'hard', prompt: 'اضغط Confirm.', expect: { type: 'action', value: 'ix-confirm' },
          wrong: 'التأكيد هو آخر خطوة قبل مفتاح البدء.' }
      ]
    },
  ],
  classic: [
    {
      id: 'cl-m1', title: 'تجهيز فحص مخ روتيني', goal: 'من اختيار المريض لحد التأكيد على بروتوكول المخ.',
      steps: [
        { id: 's1', prompt: 'اختار Adult من تبويبات الفئة.', sev: 'hard', expect: { type: 'action', value: 'cat-adult' },
          wrong: 'قوائم البروتوكولات بتختلف حسب الفئة. فحص مخ لبالغ يبدأ من Adult.' },
        { id: 's2', prompt: 'اختار Head من مخطط الجسم.', sev: 'hard', expect: { type: 'action', value: 'region-head' },
          wrong: 'مخطط الجسم بيفلتر البروتوكولات. المخ تحت Head.' },
        { id: 's3', prompt: 'اختار Brain HCT من Group A.', sev: 'hard', expect: { type: 'action', value: 'proto-brain-hct' },
          wrong: 'فحص المخ الروتيني بدون صبغة هو Brain HCT، مش Brain CTA.' },
        { id: 's4', prompt: 'افتح تاب Scan Details وراجع kV وmA.', sev: 'soft', expect: { type: 'action', value: 'tab-scan-details' },
          wrong: 'إعدادات التقنية في Scan Details، مش في Protocol.' },
        { id: 's5', prompt: 'افتح تاب Dose وراجع CTDIvol وDLP.', sev: 'soft', expect: { type: 'action', value: 'tab-dose' },
          wrong: 'قبل التأكيد لازم تراجع الجرعة من تاب Dose.' },
        { id: 's6', prompt: 'اضغط Confirm.', sev: 'hard', expect: { type: 'action', value: 'cl-confirm' },
          wrong: 'بعد مراجعة الإعدادات والجرعة، اضغط Confirm لتثبيت البروتوكول.' }
      ]
    },
    {
      id: 'cl-m2', title: 'تخطيط الفحص بعد الـscanogram', goal: 'تظبط مدى الفحص على الصورة.',
      steps: [
        { id: 's1', prompt: 'اضغط ScanPlan.', sev: 'hard', expect: { type: 'action', value: 'cl-scanplan' },
          wrong: 'التخطيط بيبدأ من ScanPlan بعد صورة الـscanogram.' },
        { id: 's2', prompt: 'اسحب صندوق المدى لتغطية المخ كامل.', sev: 'hard', expect: { type: 'action', value: 'drag-range' },
          wrong: 'المدى لازم يغطي العضو كامل. مدى قصير = إعادة فحص وجرعة زيادة.' },
        { id: 's3', prompt: 'راجع Cum.CTDIvol قبل البدء.', sev: 'soft', expect: { type: 'action', value: 'read-dose' },
          wrong: 'قبل ما تأكد، شوف عداد الجرعة في الشريط السفلي.' }
      ]
    }
  ]
};

// ---------------------------------------------------------------- المراجع
export const REFERENCES = [
  {
    group: 'مصادر كانون الرسمية',
    items: [
      { t: 'قائمة Canon OS & 3rd Party Patch List — تربط الموديل بالإصدار (Aquilion ONE V8.3x/V8.9x، Prime V8.2x، Prime SP V8.4x/V10.2x، Lightning V7.0x/V8.4x/V10.2x، ONE ViSION V7.0x، LB V6.3x، CX V6.0x)', u: 'https://us.medical.canon/download/Canon_OS-Patch-List_CT' },
      { t: 'صفحة كورس INSTINX: Patient Editing — تذكر الأنظمة (Aquilion ONE INSIGHT / PRISM / Serve SP / Serve) والإصدار (>V1.5)', u: 'https://academy.eu.medical.canon/courses/instinx-patient-editing/' },
      { t: 'صفحة منتج Aquilion Prime SP', u: 'https://my.medical.canon/products/computed-tomography/aquilion-primesp/' },
      { t: 'صفحة منتجات CT — كانون ميديكال أمريكا', u: 'https://us.medical.canon/products/computed-tomography/' },
      { t: 'The ONE Guides: Cardiac Imaging (Toshiba/Canon, MOICT0095EAB 2012) — أوضاع CTA/CFA وProspective CTA وTarget CTA، arrhythmia rejection، phaseXact وimageXact، إعدادات SUREExposure، بروتوكول الصبغة، SUREStart 180 HU، FOV 200-220 مم', u: 'https://us.medical.canon/download/aq-one-club-guide-cardiac-imaging' }
    ]
  },
  {
    group: 'فيديوهات Drive المستخدمة (Radiology/CT Canon)',
    items: [
      { t: '٣- أساسيات واجهة الجهاز: وظائف الماوس الأساسية · الـImage Selector · صفحة ملخص الجرعة · سرير المريض · حذف ونقل وحماية بيانات الصور · إضافة الملاحظات · تطبيق فلتر · ضبط الصوت · مفاتيح البدء والإيقاف · التحكم بالويندو · الإيقاف المؤقت مقابل البدء التلقائي · مراجعة ما بعد الفحص · طابور الطباعة · SUREPosition · الفحص بالفوليوم' },
      { t: '٢- تشغيل الجهاز وتموضع المريض: تعديل بيانات المريض · تموضع المريض · الـQA · إغلاق الجهاز · بروتوكول TAP · بروتوكولات contrast · فحوصات المخ · صفحة الإعدادات · CTPA' },
      { t: '١- بروتوكولات الفحص: فحص مخ Helical روتيني · صدر وبطن وحوض · صدر شرياني' },
      { t: '٤- إعادة البناء والـMPR · ٦- إعادة بناء الـRaw Data · ٧- القلب وImageXact' }
    ]
  },
  {
    group: 'حالة التأكد',
    items: [
      { t: 'مؤكد من مصدرين (A): شريط خطوات INSTINX، جدول المرضى، Order Information، مخطط الجسم، شبكة البروتوكولات، الاتجاه FF/SU، 3D Landmark، سلسلة الاستحواذ، إعدادات الفحص، عداد الجرعة، Confirm، صفحة الإعدادات، Version Information، لوحة الجانتری، Image Selector، وظائف الماوس، QA.' },
      { t: 'مصدر واحد — فيديو (B): أسماء بعض أزرار الكونسول الكلاسيكي وتفاصيل تاب Recon Details.' },
      { t: 'غير مؤكد (C): ربط واجهة الكونسول الكلاسيكي بموديل وإصدار محددين — الفيديوهات من ٢٠٢٠ ولا تذكر الموديل. محتوى تاب Recon Details لم يُراجع كاملًا.' }
    ]
  }
];

// ---------------------------------------------------------------- اختبارات قصيرة
// ---------------------------------------------------------------- مهام سيمنز
MISSIONS.syngo = [
  {
    id: 'sy-cardiac',
    title: 'الرحلة القلبية — Coronary CTA (سيمنز)',
    goal: 'من التوبوجرام لحد سكان الشرايين التاجية بالترتيب الصح، مع تخطيط القلب قبل اختبار البولس.',
    steps: [
      { id: 's1', prompt: 'اختار خطوة Topogram من قايمة الخطوات.', sev: 'hard', expect: { type: 'step', value: 'topo' },
        wrong: 'الفحص بيبدأ بالتوبوجرام دايمًا. من غيره مفيش مدى ومفيش تخطيط للسكان.' },
      { id: 's2', prompt: 'دوس PRESS START عشان تشغّل Topogram.', sev: 'hard', expect: { type: 'action', value: 'topo' },
        wrong: 'التوبوجرام لازم يتعمل الأول قبل أي سكان تاني.' },
      { id: 's3', prompt: 'اختار خطوة CaScore.', sev: 'hard', expect: { type: 'step', value: 'ca' },
        wrong: 'بعد التوبوجرام بيجي حساب الكالسيوم. CaScore قبل Topogram معناه سكان من غير مدى محدد.' },
      { id: 's4', prompt: 'دوس PRESS START عشان تشغّل CaScore.', sev: 'hard', expect: { type: 'action', value: 'ca' },
        wrong: 'CaScore هو السكان اللي من غيره مش هتعرف نسبة الكالسيوم قبل الصبغة.' },
      { id: 's5', prompt: 'اختار خطوة ROI on Asc Aorta.', sev: 'hard', expect: { type: 'step', value: 'roi' },
        wrong: 'الـROI على الأورطى الصاعد هو نقطة قياس التباين اللي عليها بيتحدد توقيت الصبغة.' },
      { id: 's6', prompt: 'اختار خطوة TestBolus من القايمة.', sev: 'hard', expect: { type: 'step', value: 'tb' },
        wrong: 'اختبار البولس هو اللي بيقيس وصول الصبغة. من غيره التوقيت تخمين.' },
      { id: 's7', prompt: 'دوس ECG Check — التخطيط لازم يتقرأ قبل سكان TestBolus.', sev: 'hard', expect: { type: 'action', value: 'on' },
        wrong: 'من غير ECG Check الجهاز مش شايف التخطيط، فمش هيعرف ياخد النبضة الصح في الفحص القلبي.' },
      { id: 's8', prompt: 'التخطيط اتقرأ — دلوقتي دوس PRESS START عشان تشغّل سكان TestBolus.', sev: 'hard', expect: { type: 'action', value: 'tb' },
        wrong: 'اختبار البولس بيتشغّل بعد ما التخطيط يتقرأ.' },
      { id: 's9', prompt: 'اختار خطوة CorCTA.', sev: 'hard', expect: { type: 'step', value: 'cor' },
        wrong: 'سكان الشرايين التاجية هو آخر خطوة، وبعد توقيت الصبغة بس.' },
      { id: 's10', prompt: 'دوس PRESS START عشان تشغّل CorCTA.', sev: 'hard', expect: { type: 'action', value: 'cor' },
        wrong: 'CorCTA قبل TestBolus معناه إنك بتصوّر من غير ما تعرف الصبغة وصلت إمتى — ده خطأ حرج في الفحص القلبي.' }
    ]
  }
];

export const QUIZ = {
  instinx: [
    { q: 'إيه أول خطوة في شريط الخطوات قبل اختيار البروتوكول؟', a: ['Registration', 'Scan', 'Review'], correct: 0, why: 'الترتيب: Registration ← Protocol ← Scan ← Review ← Finish.' },
    { q: 'البروتوكول المناسب لفحص الشريان الرئوي بالصبغة؟', a: ['Chest CE-', 'Pulmonary CTA', 'Calcium Score'], correct: 1, why: 'Pulmonary CTA هو فحص الشريان الرئوي بالصبغة.' },
    { q: 'أول استحواذ في سلسلة CTPA؟', a: ['3D Landmark', 'SUREStart', 'CTPA Helical'], correct: 0, why: 'السلسلة: 3D Landmark ← SUREStart ← CTPA Helical.' },
    { q: 'إمتى يفعّل مفتاح البدء Start؟', a: ['بعد Confirm', 'قبل Protocol', 'بعد Finish'], correct: 0, why: 'بعد Confirm بتظهر رسالة «Wait until the scan start key lights».' },
    { q: 'وحدة Total DLP؟', a: ['mGy', 'mGy·cm', 'cm'], correct: 1, why: 'CTDIvol بالملي جراي، وDLP بالملي جراي·سم.' }
  ],
  classic: [
    { q: 'فين بتضبط kV وmA؟', a: ['تاب Protocol', 'تاب Scan Details', 'تاب Dose'], correct: 1, why: 'إعدادات التقنية في Scan Details.' },
    { q: 'الزرار اللي بيحدد مدى الفحص على الصورة؟', a: ['ScanPlan', 'Quit Exam', 'Repeat Exam'], correct: 0, why: 'ScanPlan بيفتح صورة التخطيط بصندوق المدى.' },
    { q: 'أعمدة جدول Scan Sequence؟', a: ['No / Start / Start Time / Wait / Start Pos / End Pos / Scan Mode', 'Name / Age / Sex', 'kV / mA / Range'], correct: 0, why: 'دي أعمدة الجدول زي ما ظاهرة في الفيديو.' },
    { q: 'قبل تأكيد الفحص تراجع الجرعة من فين؟', a: ['تاب Dose', 'Utility', 'Apps'], correct: 0, why: 'تاب Dose فيه جدول SURE Exposure.' },
    { q: 'زر يمين الماوس بيعمل إيه على الصورة؟', a: ['تنقل بين الشرائح', 'WW/WL', 'تدوير'], correct: 1, why: 'يمين = WW/WL، العجلة = تنقل، الزرارين = تدوير.' }
  ]
};
