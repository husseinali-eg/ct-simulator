// ===== سيمنز — syngo acquisition workplace (شاشة Examination) =====
// كل اسم ورقم هنا من فريمات فيديو موثّقة (ملف المراجع §8). مفيش عنصر مخترع.
import { guidedCheck } from './state.js';
// الألوان والأيقونات تقديرية (C). مفيش أي أصل أو شعار أو سوفتوير أصلي.

export const SY_SRC = {
  vid: 'https://www.youtube.com/watch?v=fKCj5XCx7GE',
  vid2: 'https://www.youtube.com/watch?v=YjfmnOJ3ITs',
  pdf: 'https://ctug.org.uk/meet23-10-19/Navigating%20The%20New%20Siemens%20CT%20Software.pdf',
  vid3: 'https://www.youtube.com/watch?v=Rkbq2IohfE4'
};

// الخطوات الستة كما هي على الشاشة (فيديو القلب 08:00)
export const SY_STEPS = [
  { id: 'topo', en: 'Topogram', ar: 'توبوجرام', inj: 0, note: 'صورة مسحية أولى لتحديد المدى.' },
  { id: 'ca', en: 'CaScore', ar: 'حساب الكالسيوم', inj: 0, note: 'سكان من غير صبغة لحساب Calcium Score.' },
  { id: 'roi', en: 'ROI on Asc Aorta', ar: 'منطقة القياس على الأورطى الصاعد', inj: 0, note: 'ROI لقياس التباين قبل التتبع.' },
  { id: 'c1', en: 'Contrast', ar: 'صبغة (تحضير)', inj: 1, note: 'خطوة صبغة تحضيرية قبل اختبار البولس.' },
  { id: 'tb', en: 'TestBolus', ar: 'اختبار البولس', inj: 0, note: 'قياس وصول الصبغة مع تخطيط القلب.' },
  { id: 'c2', en: 'Contrast', ar: 'صبغة (الفحص)', inj: 2, note: 'حقن الصبغة للفحص التشخيصي.' },
  { id: 'cor', en: 'CorCTA', ar: 'سكان الشرايين التاجية', inj: 3, note: 'السكان التشخيصي النهائي.' }
];

// بارامترات مقروءة من الفريم (08:00) — زي ما هي
export const SY_PARAMS = [
  { k: 'mAs', v: '40', st: 1 },
  { k: 'kV', v: '110', st: 1 },
  { k: 'Scan time', v: '0.6 s', st: 1 },
  { k: 'Delay', v: '8 s', st: 1 },
  { k: 'Slice', v: '10.0 mm', extra: 'Acq. 2 x 5.0 mm', st: 1 },
  { k: 'No. of scans', v: '15', st: 1 },
  { k: 'No. of images', v: '15', st: 1 },
  { k: 'Tit.', v: '0.0°', st: 1 },
  { k: 'Comments', v: '', st: 0 }
];

// تاب Recon — كل قيمة هنا مقروءة من فريم 13:20 (فيديو القلب)
export const SY_RECON = {
  jobs: [1, 2, 3, 4, 5, 6, 7, 8],
  left: [
    { k: 'Slice', v: '0.75 mm' },
    { k: 'Kernel', v: 'B26s medium' },
    { k: 'Window', v: 'Cardiac' },
    { k: 'Matrix', v: '256' },
    { k: 'FoV', v: '182 mm' },
    { k: 'Center X', v: '11 mm' },
    { k: 'Center Y', v: '0 mm' },
    { k: 'Mirroring', v: 'None' }
  ],
  right: [
    { k: 'Series description', v: 'Coro.CorCTA 0.75 B26s 60%' },
    { k: 'Recon region', v: 'Cardiac - Heart' },
    { k: 'Recon begin', v: '999.2 mm' },
    { k: 'Recon end', v: '1116.7 mm' },
    { k: 'Image order', v: 'Craniocaudal' },
    { k: 'Recon increment', v: '0.4 mm' },
    { k: 'No. of images', v: '204' }
  ]
};

export const SY_DOSE = { ctdivol: '41.91 mGy (32 cm)', dlp: '41.91 mGy·cm' };

export const SY_RANGE = [
  { k: 'Begin', v: '999.2' }, { k: 'End', v: '999.2' },
  { k: 'Table Position', v: '999.2' }, { k: 'Height', v: '153.0' }
];

export const SY_TABS = [
  { id: 'routine', en: 'Routine', ar: 'روتين', read: true },
  { id: 'scan', en: 'Scan', ar: 'سكان', read: false },
  { id: 'recon', en: 'Recon', ar: 'إعادة بناء', read: true },
  { id: 'autotask', en: 'Auto Tasking', ar: 'مهام تلقائية', read: false },
  { id: 'trigger', en: 'Trigger', ar: 'الزناد', read: false }
];

export const SY_RTABS = [
  { id: 'examination', en: 'Examination', ar: 'الفحص', on: true },
  { id: 'viewing', en: 'Viewing', ar: 'العرض', on: false, read: true },
  { id: 'filming', en: 'Filming', ar: 'الفيلم', on: false },
  { id: '3d', en: '3D', ar: 'ثلاثي الأبعاد', on: false },
  { id: 'coaching', en: 'Coaching', ar: 'التدريب', on: false }
];

// ===== بطاقات العناصر (كل عنصر على الشاشة له بطاقة) =====
const S1 = { t: 'فيديو: CT Coronary Angio in syngo acquisition workplace', u: SY_SRC.vid };
const S2 = { t: 'فيديو: SOMATOM go. platform — Application Software Explained', u: SY_SRC.vid2 };
const S3 = { t: 'PDF: Navigating The New Siemens CT Software (CTUG)', u: SY_SRC.pdf };
const S4 = { t: 'Academy: SOMATOM go. Routine Scan Workflow on Console (workbook)', u: 'https://www.siemens-healthineers.com/' };
const S5 = { t: 'فيديو: CT abdomen filming في syngo acquisition workplace (فريم Viewing 07:30)', u: SY_SRC.vid3 };

export const SY_CARDS = {
  'sy-steps': {
    en: 'Examination step list (workflow)', ar: 'قايمة خطوات الفحص', screen: 'Examination',
    fn: 'بتعرض خطوات البروتوكول بالترتيب من فوق لتحت، والخطوة النشطة هي اللي عليها السهم الأسود على الشمال.',
    when: 'طول الفحص. منها تختار الخطوة اللي عايز تشوف بارامتراتها أو تشغّلها.',
    how: 'اضغط على اسم الخطوة. اللوحة اللي على اليمين بتتغير لبارامترات الخطوة دي، وزرار البدء بيشغّل الخطوة المختارة.',
    err: ['تشغيل CorCTA قبل TestBolus — الفحص بيطلع من غير توقيت صبغة صح.', 'نسيان خطوة ROI فمفيش نقطة قياس للتباين.'],
    ex: 'البروتوكول 1_CoronaryCTARoutine (Adult): Topogram ← CaScore ← ROI on Asc Aorta ← Contrast ← TestBolus ← Contrast ← CorCTA.',
    conf: 'B', src: [S1, S3]
  },
  'sy-step-row': {
    en: 'Step row', ar: 'صف الخطوة', screen: 'Examination',
    fn: 'كل صف فيه مثلث صغير على الشمال بيفتح تفاصيل الخطوة، واسم الخطوة، وأحيانًا صورة مصغّرة للنتيجة (زي Topogram وCaScore).',
    when: 'لما تحتاج تتأكد إن خطوة معينة اتعملت (فيها صورة) ولا لسه.',
    how: 'اضغط الصف يختار الخطوة. الصورة المصغّرة بتظهر بعد ما الخطوة تخلص.',
    err: ['الاعتماد على الصورة المصغّرة كدليل كفاية — لازم تشوف الصورة نفسها في الـViewing.'],
    ex: 'بعد Topogram ظهرت صورة مصغّرة صغيرة على يمين الصف، وبعد CaScore ظهرت صورة تانية.',
    conf: 'B', src: [S1]
  },
  'sy-inj': {
    en: 'Injection marker (1 / 2 / 3)', ar: 'علامة الحقن', screen: 'Examination',
    fn: 'رقم صغير على شمال خطوات الصبغة بيقول ترتيب مراحل الحقن في البروتوكول.',
    when: 'قبل ما توصّل الإنچكتور، عشان تتأكد إن كل مرحلة صبغة مربوطة بحقنة بالترتيب.',
    how: 'العلامات على مراحل الصبغة بس: Contrast الأولى = 1، Contrast التانية = 2، CorCTA = 3. **TestBolus مالوش رقم** لأنه اختبار قياس، مش مرحلة حقن في الترقيم.',
    err: ['خطوة صبغة من غير رقم = الحقنة مش مربوطة ببروتوكول الحقن.', 'الاعتماد على الترتيب من غير مراجعة بروتوكول الحقن على الجهاز.'],
    ex: 'فريم 08:00: Contrast = 1 · TestBolus من غير علامة · Contrast = 2 · CorCTA = 3.',
    conf: 'B', src: [S1]
  },
  'sy-params': {
    en: 'Parameter panel', ar: 'لوحة البارامترات', screen: 'Examination',
    fn: 'بارامترات السكان للخطوة المختارة: mAs، kV، Scan time، Delay، Slice، عدد السكانات والصور، وTit.',
    when: 'قبل تشغيل أي خطوة، وخصوصًا لما تغيّر kV أو mAs لمريض كبير أو صغير.',
    how: 'كل خانة ليها سهمين فوق وتحت للزيادة والنقصان. القيم بتتغير للخطوة المختارة بس.',
    err: ['تقليل kV في مريض كبير من غير تعويض mAs — الصورة بتطلع noisy.', 'تغيير Delay ونسيان إنه بيأثر على توقيت الصبغة.'],
    ex: 'على CorCTA: 110 kV · 40 mAs · Scan time 0.6 s · Delay 8 s · Slice 10.0 mm (Acq. 2 x 5.0 mm) · No. of scans 15.',
    conf: 'B', src: [S1, S2]
  },
  'sy-dose': {
    en: 'CTDIvol / DLP readout', ar: 'قراءة الجرعة', screen: 'Examination',
    fn: 'بيقول الجرعة المتوقعة للخطوة: CTDIvol وDLP، وبيتحدّث قبل التشغيل.',
    when: 'قبل أي سكان، وخصوصًا في القلب والمرضى الصغيرين.',
    how: 'بيتقرا مباشرة من اللوحة. في الفريم كان CTDIvol 41.91 mGy (32 cm) وDLP 41.91 mGy·cm.',
    err: ['الاعتماد على رقم قديم بعد تغيير kV أو المدى — الرقم بيتحدّث بس بعد التعديل.'],
    ex: 'CaScore على البروتوكول القلبي: CTDIvol 41.91 mGy (32 cm).',
    conf: 'B', src: [S1]
  },
  'sy-range': {
    en: 'Range / Table Position / Height', ar: 'المدى ووضعية الطربيزة', screen: 'Examination',
    fn: 'بداية ونهاية السكان (Begin/End)، وضع الطربيزة، والارتفاع، واتجاه السكان Craniocaudal.',
    when: 'بعد التوبوجرام، لما تحدد المدى على الصورة.',
    how: 'بتتظبط بالسحب على التوبوجرام أو بالكتابة. في الفريم القيم كانت 999.2 للثلاثة و153.0 للارتفاع — دي قيم الشاشة زي ما هي قبل التعديل.',
    err: ['مدى أطول من اللازم = جرعة زيادة من غير فايدة.', 'مدى قصير بيقطع آخر الشريان.'],
    ex: 'Range Begin 999.2 / End 999.2 / Table Position 999.2 / Height 153.0 / Craniocaudal.',
    conf: 'B', src: [S1]
  },
  'sy-tabs-bottom': {
    en: 'Routine / Scan / Recon / Auto Tasking / Trigger', ar: 'تابات أسفل اللوحة', screen: 'Examination',
    fn: 'بتقسّم إعدادات الخطوة: الروتين، إعدادات السكان، إعادة البناء، المهام التلقائية، والزناد (Trigger).',
    when: 'Routine للبارامترات الأساسية، Trigger للقلب والزناد، Recon لضبط إعادة البناء.',
    how: 'اضغط التاب يظهر محتواه. التاب النشط لونه أفتح.',
    err: ['البحث عن ضبط القلب في Routine بدل Trigger.'],
    ex: 'في الفريم تاب Routine هو النشط، وجنبه Scan وRecon وAuto Tasking وTrigger.',
    conf: 'B', src: [S1, S3]
  },
  'sy-tabs-right': {
    en: 'Examination / Viewing / Filming / 3D / Coaching', ar: 'تابات يمين الشاشة', screen: 'كل الشاشات',
    fn: 'بتنقلك بين مراحل الشغل: الفحص، عرض الصور، الفيلم، الثري دي، والتدريب (Coaching).',
    when: 'بعد ما تخلص السكان بتروح Viewing، وللفيلم بتروح Filming.',
    how: 'شريط رأسي على يمين الشاشة، التاب النشط عليه إطار أفتح.',
    err: ['محاولة تعديل بارامترات وإنت في Viewing — لازم ترجع Examination.'],
    ex: 'Examination نشط طول السكان، وبعدين Viewing لمراجعة الشرايين.',
    conf: 'B', src: [S1]
  },
  'sy-btns': {
    en: 'Load / Cancel / Repeat / ECG Check', ar: 'أزرار التشغيل', screen: 'Examination',
    fn: 'Load بيحمّل الفحص، Cancel بيلغي، Repeat بيعيد آخر سكان، وECG Check بيفتح قراءة تخطيط القلب.',
    when: 'Load في الأول، Repeat لما تحتاج تعيد بسبب حركة، ECG Check قبل الفحص القلبي.',
    how: 'أزرار دائرية تحت الشمال. Cancel لونه أحمر.',
    err: ['Repeat على طول من غير ما تعرف سبب الإعادة — بتزوّد الجرعة.', 'ECG Check متعملش والجهاز مش شايف التخطيط.'],
    ex: 'قبل CorCTA: ECG Check ← التخطيط ظهر ← بعدين PRESS START.',
    conf: 'B', src: [S1]
  },
  'sy-start': {
    en: 'PRESS START / Feed = 0', ar: 'زرار البدء وتعليمات التغذية', screen: 'Examination',
    fn: 'رسالة صفراء بتطلب منك تدوس START على وحدة التحكم والطربيزة على Feed = 0 قبل السكان.',
    when: 'قبل كل خطوة فيها سكان.',
    how: 'تظبط Feed على صفر وتدوس START على الكونسول.',
    err: ['الضغط على START والطربيزة مش على صفر — السكان يبدأ من مكان غلط.'],
    ex: 'على TestBolus: PRESS START / Feed = 0 ظاهرة على الشاشة.',
    conf: 'B', src: [S1]
  },
  'sy-ecg': {
    en: 'ECG readout (HR Min / Max / Avg)', ar: 'قراءة تخطيط القلب', screen: 'Examination',
    fn: 'بيعرض نبض المريض لحظيًا: HR الحالي وأقل وأعلى قيمة والمتوسط، مع رسم التخطيط.',
    when: 'في أي فحص قلبي، وقبل CorCTA بالذات.',
    how: 'ECG Check بيفتح البانل. لو التخطيط مش نضيف بيتطلب منك تظبط الأقطاب.',
    err: ['معدل غير منتظم (زي 44–58 في الفريم) بيخلي الزناد ياخد نبضة غلط.', 'أقطاب مرتخية = تخطيط مش مقروء.'],
    ex: 'في الفريم: HR(bpm) Min 44 Max 58 Avg 1.8.',
    conf: 'B', src: [S1]
  },
  'sy-viewports': {
    en: 'Image viewports', ar: 'نوافذ الصور', screen: 'Examination',
    fn: 'نافذتين: التوبوجرام على الشمال مع مستطيل المدى، والمقطع على اليمين.',
    when: 'طول الفحص، وقبل تحديد المدى.',
    how: 'بتتظبط بالسحب للتكبير أو التحرك، وبسحب مستطيل المدى على التوبوجرام.',
    err: ['تحديد المدى قبل ما المريض يستقر — المدى بيتزح.', 'شوفان المقطع من غير ما تتأكد من الترتيب.'],
    ex: 'على التوبوجرام مستطيل أبيض حوالين القلب هو مدى السكان.',
    conf: 'C', src: [S1]
  },
  'sy-menu': {
    en: 'Menu bar (Patient … Help)', ar: 'شريط القوائم', screen: 'كل الشاشات',
    fn: 'قوائم النظام: Patient، Applications، Edit، Insert، View، Setup، Image، Options، System، Help.',
    when: 'لما تحتاج تفتح مريض، تغيّر إعداد، أو تدخل Help.',
    how: 'اضغط اسم القائمة تنسدل.',
    err: ['الدخول في Options وتغيير إعداد عام من غير ما تعرف تأثيره على كل الفحوص.'],
    ex: 'Patient ← تفتح قايمة المرضى والدراسات.',
    conf: 'B', src: [S1]
  },
  'sy-status': {
    en: 'Status line', ar: 'سطر الحالة', screen: 'Examination',
    fn: 'بيقول حالة الخطوة: CaScore started، Table feed is zero، Autotransfer enabled…',
    when: 'بعد كل تشغيل، عشان تعرف الخطوة ابتدت ولا واقفة.',
    how: 'بيتقرا من تحت الشاشة على الشمال.',
    err: ['تشغيل الخطوة اللي بعدها والحالة لسه بتقول إن اللي قبلها شغالة.'],
    ex: 'بعد CaScore: CaScore started. وقبل السكان: Table feed is zero.',
    conf: 'B', src: [S1]
  },
  'sy-recon': {
    en: 'Recon tab', ar: 'تاب إعادة البناء', screen: 'Examination · Recon',
    fn: 'إعدادات إعادة بناء الصور: سماكة الشريحة، الـKernel، الـWindow، المصفوفة، الـFoV، ومدى إعادة البناء وعدد الصور.',
    when: 'بعد السكان، أو قبل السكان لو هتظبط الريكون.',
    how: 'اضغط تاب Recon تحت اللوحة، تظهر الإعدادات وتتغيّر أزرار التشغيل لـRetro Recon.',
    err: ['سماكة شريحة كبيرة في القلب = تفويت تفاصيل الشرايين الصغيرة.', 'Kernel ناعم زيادة بيخفي الكالسيوم.'],
    ex: 'الجوب 2: Slice 0.75 mm · Kernel B26s medium · Window Cardiac · 256 Matrix · FoV 182 mm · Recon increment 0.4 mm · 204 صورة.',
    conf: 'B', src: [S1]
  },
  'sy-rjob': {
    en: 'Recon job selector', ar: 'اختيار جوب الريكون', screen: 'Examination · Recon',
    fn: 'أرقام 1–8 بتختار جوب إعادة بناء مختلف، كل واحد بإعداداته.',
    when: 'لما تحتاج أكتر من ري كون للفحص (مثلًا شريحة رقيقة للشرايين وأخرى للكالسيوم).',
    how: 'اضغط الرقم، والنقطة بتتحرك عليه.',
    err: ['تشغيل الريكون على الجوب الغلط — الصور تطلع بسماكة مش المطلوبة.'],
    ex: 'الجوب 2 مختار في الفريم، وإعداداته هي اللي ظاهرة.',
    conf: 'B', src: [S1]
  },
  'sy-retro': {
    en: 'Retro Recon', ar: 'إعادة بناء بعد الفحص', screen: 'Examination · Recon',
    fn: 'زرار بيعمل إعادة بناء من البيانات المسجلة بعد ما الفحص يخلص، من غير سكان جديد.',
    when: 'لما الصور محتاجة إعادة بناء بإعداد مختلف، والبيانات الخام موجودة.',
    how: 'بيظهر مكان Cancel وانت في تاب Recon. اضغطه يبدأ الريكون ويقولك عدد الصور.',
    err: ['الاعتماد على Retro Recon بعد ما البيانات الخام تتمسح.'],
    ex: 'إعادة بناء بشريحة 0.75 mm بعد الفحص: 204 صورة.',
    conf: 'B', src: [S1]
  },
  'sy-overview': {
    en: 'Overview', ar: 'نظرة عامة', screen: 'Examination · Recon',
    fn: 'زرار في لوحة الريكون بيفتح عرض عام لكل الجوبات.',
    when: 'لما تحب تشوف كل جوبات الريكون مرة واحدة.',
    how: 'اضغط Overview. محتواه التفصيلي مش مقروء من الفريم، فالمحاكي بيقولك كده بدل ما يخترع.',
    err: [],
    ex: 'زرار Overview موجود تحت إعدادات الجوب على الشمال.',
    conf: 'C', src: [S1]
  },
  'sy-disclaimer': {
    en: 'Confidence banner', ar: 'لافتة حدود الدقة', screen: 'Examination',
    fn: 'بتقول بصراحة إيه المؤكد وإيه التقديري في الشاشة دي.',
    when: 'دايمًا ظاهرة فوق الشاشة.',
    how: 'أسماء وأماكن العناصر والأرقام من فريمات موثّقة (B)؛ الألوان والأيقونات تقديرية (C).',
    err: [],
    ex: 'الأرقام 110 kV و40 mAs و0.6 s و8 s و41.91 mGy كلها مقروءة من الفريم.',
    conf: 'A', src: [S1, S3]
  },

  // ===== Viewing (فريم 07:30) =====
  'sy-vw-menu': {
    en: 'Viewing menu bar', ar: 'شريط قوايم العرض', screen: 'Viewing',
    fn: 'قوايم الشاشة في وضع العرض: Patient وApplications وTransfer وEdit وView وImage وTools وScroll وEvaluation وOptions وSystem وHelp.',
    when: 'لما تحتاج تحمّل صور لمريض تاني (Patient) أو تصدّر (Transfer) أو تظبط العرض (Image).',
    how: 'اضغط اسم القايمة تفتح عناصرها. المحاكي بيعرض أسماء القوايم زي ما هي على الشاشة، ومحتوى كل قايمة لسه غير مقروء من الفريم.',
    err: ['اختيار صور من مريض تاني — لازم تتأكد من اسم المريض في رأس كل صورة قبل التصدير.'],
    ex: 'في وضع العرض القوايم بتتغيّر عن وضع الفحص: بيظهر Transfer وTools وScroll وEvaluation مكان Insert وSetup.',
    conf: 'B', src: [S5]
  },
  'sy-vw-grid': {
    en: 'Viewport area', ar: 'مساحة عرض الصور', screen: 'Viewing',
    fn: 'أكبر جزء من الشاشة: الصور معروضة في خلايا، كل خلية برأس بياناتها وشريط قيم تحت.',
    when: 'طول ما انت بتراجع الصور: قياس، مقارنة، أو تجهيز الصور للفيلم.',
    how: 'من تاب View تحتار عدد الخلايا (1×1 أو 2×2 أو 2×3 أو 3×3). اختار أداة من Tools وبعدين اضغط على الصورة.',
    err: ['مراجعة الشرايين على شريحة سميكة — لازم تتأكد من SL في شريط الصورة.'],
    ex: 'الفريم بيعرض 2×2 بأربع صور MPR مع R على الشمال ومقياس 10cm على اليمين.',
    conf: 'B', src: [S5]
  },
  'sy-vw-cell': {
    en: 'Viewport cell', ar: 'خلية الصورة', screen: 'Viewing',
    fn: 'الخلية فيها رأس بثلاث خانات (اسم المريض، الفحص، MPR THICK / بيانات السلسلة) وشريط تحت فيه SL 5.0 وIV Contrast وW وL.',
    when: 'قبل أي قرار على الصورة: تشوف SL وW/L واسم المريض.',
    how: 'اضغط جوّه الخلية بأداة مختارة تحط علامة (قياس، ROI، سهم، نص).',
    err: ['الاعتماد على الصورة من غير ما تبص على SL — السماكة بتغيّر تقييم الشرايين.', 'تصدير صورة W/L مش مناسب للقراءة.'],
    ex: 'رأس الخلية فيه: TRAINING-004 · Coronary CTA · MPR THICK · Spin 0 · Tilt 0 · Zoom 1.00.',
    conf: 'B', src: [S5]
  },
  'sy-vw-status': {
    en: 'Viewing status bar', ar: 'شريط الحالة تحت', screen: 'Viewing',
    fn: 'بيقول اسم المريض والفحص وتقسيمة الخلايا وقيم W/L الحالية.',
    when: 'نظرة سريعة على الوضع قبل ما تصدّر أو تكمل.',
    how: 'بيتحدّث لوحده مع أي تغيير في W/L أو التقسيمة.',
    err: [],
    ex: 'تحت الشاشة في الفريم: شريط برنامج تاني (anesthesia Record) والساعة 09:31:47 — المحاكي بيعرض الساعة كنص.',
    conf: 'B', src: [S5]
  },
  'sy-vw-tools': {
    en: 'Tools tab', ar: 'تاب الأدوات', screen: 'Viewing',
    fn: 'شبكة أيقونات الأدوات: قياس، ROI، سهم، نص، زوم، تحريك، مسح.',
    when: 'لما تحتاج تقيس حاجة أو تحددها على الصورة قبل ما تجهّز الفيلم.',
    how: 'اضغط الأداة تشتغل (تتلون)، وبعدين اضغط على الصورة. اضغط نفس الأداة تاني تقفلها.',
    err: ['قياس على صورة واحدة والاعتماد عليه في التقرير — لازم تتأكد من الـSL والمقياس.'],
    ex: 'أيقونات الأدوات مرسومة في المحاكي تقديريًا (C)؛ مكانها واسمها من الفريم (B).',
    conf: 'B', src: [S5]
  },
  'sy-vw-tool-measure': {
    en: 'Measure tool', ar: 'أداة القياس', screen: 'Viewing',
    fn: 'بترسم خط بين نقطتين وتحسب الطول بالمليمتر.',
    when: 'قياس قطر وعاء أو طول ليزيون أو المسافة بين نقطتين.',
    how: 'اختار ╱ من Tools، اضغط على الصورة، والخط هيظهر بالطول. الطول محسوب على مقياس الشاشة 0.35 مم/بكسل.',
    err: ['الاعتماد على قياس المحاكي في قرار سريري — المحاكي تدريبي والمقياس تقديري.'],
    ex: 'خط القياس بيظهر بلون فاتح وجنبه القيمة بالمليمتر.',
    conf: 'B', src: [S5]
  },
  'sy-vw-tool-roi': {
    en: 'ROI tool', ar: 'أداة منطقة القياس', screen: 'Viewing',
    fn: 'بتحط دايرة على منطقة وبتسميها ROI برقم، وبتظهر مساحتها.',
    when: 'تحديد منطقة قياس كثافة (زي وعاء أو ليزيون) قبل القياس.',
    how: 'اختار ◎ من Tools واضغط على الصورة. المساحة محسوبة على نفس مقياس الشاشة.',
    err: ['ROI على منطقة فيها حركة أو نزيف — الرقم بيبقى مضلّل.'],
    ex: 'الدواير بتترقّم ROI 1 وROI 2 بالترتيب.',
    conf: 'B', src: [S5]
  },
  'sy-vw-tool-arrow': {
    en: 'Arrow tool', ar: 'أداة السهم', screen: 'Viewing',
    fn: 'بتحط سهم يشاور على حاجة في الصورة.',
    when: 'تحديد ليزيون أو عقيدة للمراجعة أو للطبيب.',
    how: 'اختار ↗ من Tools واضغط على المكان.',
    err: [],
    ex: 'السهم أخضر في المحاكي؛ اللون الأصلي غير مقروء من الفريم.',
    conf: 'B', src: [S5]
  },
  'sy-vw-tool-text': {
    en: 'Text tool', ar: 'أداة النص', screen: 'Viewing',
    fn: 'بتكتب نص على الصورة.',
    when: 'تعليق قصير أو ملاحظة على صورة معينة.',
    how: 'اختار T من Tools واضغط على المكان — المحاكي بيكتب TEXT برقم.',
    err: ['كتابة ملاحظة على صورة وتصديرها لمريض تاني.'],
    ex: 'النص بيظهر على الصورة زي ما هو.',
    conf: 'B', src: [S5]
  },
  'sy-vw-tool-nav': {
    en: 'Zoom / Pan', ar: 'الزوم والتحريك', screen: 'Viewing',
    fn: 'أدوات تكبير وتحريك الصورة جوّه الخلية.',
    when: 'تكبير وعاء صغير أو تحريك الصورة لمكان مختلف.',
    how: 'الأيقونتان موجودتان في تاب Tools؛ تفاصيل شكلهما غير مقروءة، فالمحاكي بيقولك كده بدل ما يخترع سلوك.',
    err: [],
    ex: 'المحاكي بيسمح بالزوم على مستوى شاشة الكومبيوتر كلها (زرار + و− فوق)، مش على الخلية.',
    conf: 'C', src: [S5]
  },
  'sy-vw-clear': {
    en: 'Clear annotations', ar: 'مسح العلامات', screen: 'Viewing',
    fn: 'بيمسح كل العلامات اللي حطيتها على الصور.',
    when: 'قبل ما تجهّز الفيلم النهائي، أو لو العلامات بقت كتير.',
    how: 'اضغط ⌫ يمسح العلامات كلها ويقفل الأداة.',
    err: ['مسح علامة مهمة قبل الحفظ.'],
    ex: 'بعد المسح الصور ترجع زي ما كانت.',
    conf: 'C', src: [S5]
  },
  'sy-vw-image': {
    en: 'Image tab', ar: 'تاب الصورة', screen: 'Viewing',
    fn: 'فيه أزرار النافذة: زيادة وتقليل عرض النافذة (W) ومستواها (L) وزرار رجوع للقيمة الأصلية.',
    when: 'لما الصورة تطلع فاتحة أو غامقة أو التفاصيل مش باينة.',
    how: 'W+ وW− بيغيّروا العرض، L+ وL− بيغيّروا المستوى، و⟲ بيرجع 300/40. القيم بتظهر في شريط كل صورة وتحت الشاشة.',
    err: ['تغيير W/L وبعدين تصدير الصور — الفيلم بيطلع بتباين مش مناسب.'],
    ex: 'الفريم بيقول W 300 وL 40 (دراسة بطن). قيم القلب غير مقروءة، فالمحاكي بيسيب القيمة المقروءة ويقول إنها من فريم البطن.',
    conf: 'B', src: [S5]
  },
  'sy-vw-wl': {
    en: 'Window / Level buttons', ar: 'أزرار النافذة والمستوى', screen: 'Viewing',
    fn: 'بتغيّر عرض النافذة (W) ومستواها (L) وبالتالي تباين الصورة وسطوعها.',
    when: 'عشان تشوف الأنسجة الرخوة أو العظم حسب اللي بتدور عليه.',
    how: 'كل ضغطة بتغيّر الرقم وتأثيرها ظاهر على الصورة فورًا. ⟲ بيرجّع 300/40.',
    err: ['W/L مش مناسب للشرايين وقت التقييم.', 'نسيان الرجوع للقيمة الأصلية قبل التصدير.'],
    ex: 'W 300 / L 40 هي القيمة اللي على الفريم، وبتتغير في شريط كل خلية.',
    conf: 'B', src: [S5]
  },
  'sy-vw-view': {
    en: 'View tab', ar: 'تاب العرض', screen: 'Viewing',
    fn: 'فيه تقسيمات الشاشة: خلية واحدة أو 2×2 أو 2×3 أو 3×3.',
    when: 'لما تحتاج تقارن سيريز أو تشوف صورة واحدة كبيرة.',
    how: 'اضغط التقسيمة، والخلايا بتتغيّر فورًا.',
    err: ['فتح خلايا كتير على شاشة صغيرة — التفاصيل بتضيع.'],
    ex: 'الفريم بيعرض 2×2.',
    conf: 'B', src: [S5]
  },
  'sy-vw-layout': {
    en: 'Layout buttons', ar: 'أزرار التقسيمة', screen: 'Viewing',
    fn: 'كل زرار بيقسّم مساحة العرض لعدد خلايا مختلف.',
    when: 'قبل المراجعة أو التصدير.',
    how: 'اضغط ▭ لخلية واحدة، ⊞ لأربع، ⊟ لستة، ⊛ لتسعة.',
    err: [],
    ex: 'التقسيمة الحالية بتظهر في الشريط تحت.',
    conf: 'B', src: [S5]
  },
  'sy-vw-patient': {
    en: 'Patient tab', ar: 'تاب المريض', screen: 'Viewing',
    fn: 'بيانات المريض والفحص والسلسلة في لوحة صغيرة على اليمين.',
    when: 'قبل التصدير أو لو فيه أكتر من مريض على الجهاز.',
    how: 'اضغط Patient تشوف الاسم ورقم المريض وتاريخ الميلاد والفحص.',
    err: ['تصدير صور لمريض غلط — أشهر غلطة في الشيفت المزدحم.'],
    ex: 'البيانات اللي في المحاكي بيانات تدريبية (TRAINING-004) مش بيانات مريض حقيقي.',
    conf: 'B', src: [S5]
  },
  'sy-vw-eval': {
    en: 'Eval tab', ar: 'تاب التقييم', screen: 'Viewing',
    fn: 'تاب موجود على الشاشة جنب Patient، ومحتواه التفصيلي مش مقروء من الفريم.',
    when: 'غير معروف.',
    how: 'المحاكي بيقول صراحة إن المحتوى غير مقروء بدل ما يخترع وظيفة.',
    err: [],
    ex: 'الاسم مقروء من الفريم (Eval) — الوظيفة لأ.',
    conf: 'C', src: [S5]
  },

  // ===== Filming (فريم 04:30) =====
  'sy-flm-menu': {
    en: 'Filming menu bar', ar: 'شريط قوايم الفيلمينج', screen: 'Filming',
    fn: 'قوايم وضع الفيلمينج: Patient · Applications · Edit · Film · Image · Options · System · Help.',
    when: 'لما تجهّز صور للطبع أو التصدير.',
    how: 'اضغط اسم القايمة. المحاكي بيعرض الأسماء زي الفريم؛ محتوى كل قايمة غير مقروء.',
    err: ['اختيار Film وإرسال شيت لمريض تاني.'],
    ex: 'قوايم الفيلمينج أقصر من قوايم العرض: فيها Film مكان Tools وScroll.',
    conf: 'B', src: [S5]
  },
  'sy-flm-sheet': {
    en: 'Film sheet', ar: 'شيت الفيلم', screen: 'Filming',
    fn: 'الشيت اللي الصور بتترتب عليه قبل الطبع: خلايا بترتيب معيّن، والخلية المختارة بإطار أزرق.',
    when: 'قبل التعريض، عشان تظبط ترتيب الصور على الفيلم.',
    how: 'اضغط خلية تختارها أو تشيلها. عدد الصور المختارة بيظهر في الشريط تحت وفي تاب Images.',
    err: ['ترتيب الصور غلط على الفيلم — الطبيب بيقرأ الشيت بترتيب مختلف.', 'تعريض شيت فاضي أو ناقص صور.'],
    ex: 'الفريم بيعرض 4×6، وأعلى 12 خلية مختارة (إطار أزرق) والباقي رمادي.',
    conf: 'B', src: [S5]
  },
  'sy-flm-cell': {
    en: 'Film cell', ar: 'خلية على الشيت', screen: 'Filming',
    fn: 'خلية واحدة على الشيت فيها صورة مصغّرة ورقمها.',
    when: 'لما تحتاج تشيل صورة معينة من الشيت أو تضيفها.',
    how: 'اضغطها تتغيّر حالتها (مختارة/مش مختارة).',
    err: ['صورة مكرّرة على الشيت مرتين.'],
    ex: 'الخلية المختارة إطارها أزرق والصور فيها أوضح.',
    conf: 'B', src: [S5]
  },
  'sy-flm-layout': {
    en: 'Layouts dropdown', ar: 'تقسيمة الشيت', screen: 'Filming',
    fn: 'بتحدد عدد الصفوف والأعمدة على الشيت (الفريم بيقول 4x6).',
    when: 'حسب حجم الفيلم وعدد الصور اللي عايز تعرضها.',
    how: 'اضغطها تجرّب 4x6 ← 3x4 ← 2x3، والشيت بيتغيّر فورًا.',
    err: ['تقسيمة بأعمدة كتير على فيلم صغير — الصور تطلع صغيرة.'],
    ex: 'القيمة اللي على الفريم: Layouts = 4x6.',
    conf: 'B', src: [S5]
  },
  'sy-flm-size': {
    en: 'Film Size', ar: 'مقاس الفيلم', screen: 'Filming',
    fn: 'مقاس الفيلم المختار للطبع.',
    when: 'قبل التعريض، حسب مقاس الفيلم المحمّل في الكاميرا.',
    how: 'اضغطها تبدّل بين Inch14x17 وInch11x14 وInch8x10.',
    err: ['مقاس مش مطابق للفيلم المحمّل — الطبع يطلع مقصوص.'],
    ex: 'القيمة اللي على الفريم: Inch14x17.',
    conf: 'B', src: [S5]
  },
  'sy-flm-camera': {
    en: 'Camera', ar: 'الكاميرا', screen: 'Filming',
    fn: 'نوع الكاميرا/الطابعة المستخدمة في التعريض.',
    when: 'مرة واحدة عند بداية الشيفت أو لو الكاميرا اتغيّرت.',
    how: 'الفريم بيقول KODAK. المحاكي بيعرض الاسم زي ما هو؛ قايمة الاختيارات غير مقروءة.',
    err: ['كاميرا offline والتعريض بيقف في الطابور.'],
    ex: 'Camera = KODAK · Status = Ready.',
    conf: 'B', src: [S5]
  },
  'sy-flm-copies': {
    en: 'Copies', ar: 'عدد النسخ', screen: 'Filming',
    fn: 'عدد نسخ الشيت اللي هتتعرض.',
    when: 'لما تحتاج نسخة للحالة ونسخة للطبيب.',
    how: 'زرار − و+ بيغيّروا الرقم، وبيظهر في رسالة التعريض.',
    err: ['نسخ زيادة بلا داعي — استهلاك فيلم ووقت.'],
    ex: 'الفريم بيعرض 1 Copies.',
    conf: 'B', src: [S5]
  },
  'sy-flm-expose': {
    en: 'Expose (☀ 1 / ☀ 2)', ar: 'زرار التعريض', screen: 'Filming',
    fn: 'بيعرّض الشيت على الكاميرا. الفريم فيه زرارين بأيقونة شمس (1 و2) وزرارين مستندات.',
    when: 'بعد ما تراجع الشيت وتظبط النسخ والمقاس.',
    how: 'اضغط ☀1 يبدأ التعريض، وشريط التقدّم بيظهر، وبعدها بيقول عدد الأفلام اللي اتعرضت.',
    err: ['تعريض قبل مراجعة الشيت.', 'التعريض قبل ما الكاميرا تبقى Ready.'],
    ex: 'الاسم والرموز من الفريم؛ الشكل التفصيلي للأيقونة تقديري (C).',
    conf: 'B', src: [S5]
  },
  'sy-flm-every': {
    en: 'Expose every document', ar: 'تعريض كل مستند', screen: 'Filming',
    fn: 'خيار بيخلّي كل مستند/شيت يتعرّض أوتوماتيك.',
    when: 'في الشغل المتكرر اللي فيه شيتات كتير.',
    how: 'اضغط الخيار يتفعّل (علامة ✓) أو يتقفل.',
    err: ['تفعيله وانت مش متابع — أفلام بتتعرض من غير مراجعة.'],
    ex: 'النص على الفريم: Expose every [] document.',
    conf: 'B', src: [S5]
  },
  'sy-flm-auto': {
    en: 'auto layout', ar: 'التوزيع التلقائي', screen: 'Filming',
    fn: 'زرار auto في لوحة الفيلمينج بيعيد توزيع الصور على الشيت.',
    when: 'لما الصور كتير وانت عايز ترتيب سريع.',
    how: 'الاسم والموضع من الفريم؛ الوظيفة التفصيلية غير مقروءة، فالمحاكي بيقول كده بدل ما يخترع.',
    err: [],
    ex: 'موجود جنب زرار التقسيمة وعلامة الاستفهام.',
    conf: 'C', src: [S5]
  },
  'sy-flm-help': {
    en: 'Filming help (?)', ar: 'مساعدة الفيلمينج', screen: 'Filming',
    fn: 'علامة استفهام في لوحة الفيلمينج.',
    when: 'غير معروف.',
    how: 'المحاكي بيسجّل وجودها وموقعها، ومحتواها غير مقروء.',
    err: [],
    ex: 'موجودة على يمين زرار auto.',
    conf: 'C', src: [S5]
  },
  'sy-flm-layout-tab': {
    en: 'Layout / Images / Camera tabs', ar: 'تابات لوحة الفيلمينج', screen: 'Filming',
    fn: 'تلات تابات في اللوحة اليمين: Layout فيه إعدادات الشيت، Images فيه الصور، Camera فيه الكاميرا.',
    when: 'قبل التعريض للترتيب، وأثناء المراجعة للصور.',
    how: 'اضغط التاب يتغيّر محتوى اللوحة. Images بيعرض عدد الصور المختارة.',
    err: [],
    ex: 'التابات التلاتة بأسمائها على الفريم (B)؛ محتوى Images وCamera التفصيلي مش مقروء.',
    conf: 'B', src: [S5]
  },
  'sy-flm-status': {
    en: 'Filming status bar', ar: 'شريط حالة الفيلمينج', screen: 'Filming',
    fn: 'بيقول المريض والتقسيمة وعدد الصور المختارة والساعة.',
    when: 'نظرة سريعة قبل التعريض.',
    how: 'بيتحدّث مع أي تغيير في الشيت أو التعريض.',
    err: [],
    ex: 'الفريم: 1 of 2 · 24 Image(s) · الساعة 09:31:47.',
    conf: 'B', src: [S5]
  }
};

// ===== الحالة =====
export const SY = {
  step: 'tb', tab: 'routine', rt: 'examination',
  ecg: false, prog: 0, running: false, done: {}, msg: 'Table feed is zero', rjob: 2,
  synth: true,
  vw: { layout: '2x2', tool: null, w: 300, l: 40, marks: [], tab: 'tools', ptab: 'patient' },
  flm: { layout: '4x6', size: 'Inch14x17', copies: 1, tab: 'layout', every: false, exposed: 0, sel: [0,1,2,3,4,5,6,7,8,9,10,11] }
};

const PT = { name: 'TRAINING-004', dob: '04.12.1999', sex: 'M', hosp: 'TRAINING HOSPITAL', exam: 'Coronary CTA' };

function paramRows() {
  const live = (SY.step === 'tb' || SY.step === 'cor');
  return SY_PARAMS.map(p => {
    const v = live ? p.v : '';
    const shown = live ? p.v : '—';
    return `<div class="sy-prow" data-el="sy-params">
      <span class="sy-pk">${p.k}</span>
      <span class="sy-pv${live ? '' : ' unk'}">${shown}${p.st !== 1 || !live ? '' : '<i class="sy-spin">▲<br>▼</i>'}</span>
      ${p.extra ? `<span class="sy-pe">${live ? p.extra : '—'}</span>` : '<span class="sy-pe"></span>'}
    </div>`;
  }).join('');
}

function tabPanel() {
  if (SY.tab === 'routine') {
    return `<div class="sy-params">
      <div class="sy-phead"><span class="sy-i">i</span>${SY_STEPS.find(s => s.id === SY.step).en}</div>
      <div class="sy-pbody">${paramRows()}</div>
      <div class="sy-dose">
        <span>CTDIvol</span><b>${(SY.step === 'tb' || SY.step === 'cor') ? SY_DOSE.ctdivol : '—'}</b>
        <span>DLP</span><b>${(SY.step === 'tb' || SY.step === 'cor') ? SY_DOSE.dlp : '—'}</b>
      </div>
      <div class="sy-range">
        <span class="sy-rlab">Range:</span>
        ${SY_RANGE.map(r => `<span class="sy-rk">${r.k}</span><span class="sy-rv">${r.v}</span>`).join('')}
        <span class="sy-dir">Craniocaudal ▾</span>
      </div>
    </div>`;
  }
  if (SY.tab === 'recon') return reconPanel();
  const t = SY_TABS.find(x => x.id === SY.tab);
  return `<div class="sy-params sy-unread">
    <div class="sy-phead"><span class="sy-i">i</span>${t.en}</div>
    <div class="sy-pbody">
      <div class="sy-unk" dir="rtl">التاب ده مش مقروء من الفريم لسه، محتاج فريم إضافي قبل ما يتكتب فيه أي رقم.</div>
      <div class="sy-unk2" dir="rtl">مسجّل في ملف المراجع إن التاب موجود على الشاشة باسم <b>${t.en}</b> (${t.ar}): الاسم مؤكد، المحتوى غير مؤكد.</div>
    </div>
  </div>`;
}

function reconPanel() {
  return `<div class="sy-params sy-recon">
    <div class="sy-phead"><span class="sy-i">i</span>Recon
      <span class="sy-rjobs">Recon job ${SY_RECON.jobs.map(n => `<button class="sy-rj${SY.rjob === n ? ' on' : ''}" data-act="sy-rjob-${n}" data-el="sy-rjob">${n}</button>`).join('')}</span>
    </div>
    <div class="sy-rcols">
      <div class="sy-rcol">
        ${SY_RECON.left.map(r => `<div class="sy-prow"><span class="sy-pk">${r.k}</span><span class="sy-pv wide">${r.v}</span></div>`).join('')}
        <div class="sy-prow"><button class="sy-ovw" data-act="sy-overview" data-el="sy-overview">Overview</button></div>
      </div>
      <div class="sy-rcol">
        <div class="sy-prow"><span class="sy-pk wide">Recon job type</span>
          <span class="sy-radio">● Axial</span><span class="sy-radio off">○ 3D</span></div>
        <div class="sy-prow"><span class="sy-pk wide">Recon region</span>
          <span class="sy-radio off">○ Narrow</span><span class="sy-radio">● Wide</span></div>
        ${SY_RECON.right.map(r => `<div class="sy-prow"><span class="sy-pk wide">${r.k}</span><span class="sy-pv wide">${r.v}</span></div>`).join('')}
        <div class="sy-prow"><span class="sy-pk wide">Comments</span><span class="sy-pv wide"></span></div>
      </div>
    </div>
    <div class="sy-rnote">قيم الجوبات 1 و3–8 مش مقروءة من الفريم — المعروض هو الجوب 2 زي ما هو على الشاشة.</div>
  </div>`;
}

export function renderSyngo() {
  if (SY.rt === 'viewing') return viewingHTML();
  if (SY.rt === 'filming') return filmingHTML();
  const st = SY_STEPS.find(s => s.id === SY.step);
  return `<div class="console syngo">
  <div class="sy-menu">${['Patient', 'Applications', 'Edit', 'Insert', 'View', 'Setup', 'Image', 'Options', 'System', 'Help'].map(x => `<span data-el="sy-menu">${x}</span>`).join('')}</div>
  <div class="sy-disc" data-el="sy-disclaimer"><b>تنبيه دقة:</b> أسماء العناصر والأماكن والأرقام من فريمات فيديو موثّقة (B) · الألوان والأيقونات تقديرية (C) · الصور رمزية · أي تاب عليه نقطة حمراء معناه إن محتواه لسه مش مقروء من الفريم</div>
  <div class="sy-wrap">
    <div class="sy-main">
      <div class="sy-vps">
        <div class="sy-vp" data-el="sy-viewports">
          <div class="sy-vph"><span>${PT.name} · ${PT.dob} · ${PT.sex}</span><span>H</span><span>${PT.hosp}</span></div>
          ${topogramSVG()}
        </div>
        <div class="sy-vp" data-el="sy-viewports">
          <div class="sy-vph"><span>${PT.name} · ${PT.exam}</span><span>A</span><span>${PT.hosp}</span></div>
          ${axialSVG()}
        </div>
      </div>
      <div class="sy-low">
        <div class="sy-rail">${['▣', '◫', '⌗', '⊞', '◍', '⌸'].map((i, n) => `<button class="sy-rb" data-el="sy-viewports" title="tool ${n + 1}">${i}</button>`).join('')}</div>
        <div class="sy-steps" data-el="sy-steps">
          <div class="sy-shead">1_CoronaryCTARoutine (Adult)</div>
          <div class="sy-legend" data-el="sy-inj"><b>الأرقام = مراحل الحقن</b> · استنتاج من الفريم (B) · مش «خلصت»</div>
          ${SY_STEPS.map(s => `<div class="sy-srow${SY.step === s.id ? ' on' : ''}${SY.done[s.id] ? ' done' : ''}" data-act="sy-step-${s.id}" data-el="sy-step-row">
            <span class="sy-caret">▸</span>
            ${s.inj ? `<span class="sy-inj" data-el="sy-inj">${s.inj}</span>` : '<span class="sy-inj empty"></span>'}
            <span class="sy-sname">${s.en}</span>
            ${SY.done[s.id] ? '<span class="sy-thumb"></span>' : ''}
          </div>`).join('')}
        </div>
        <div class="sy-right">
          ${tabPanel()}
          <div class="sy-tabs">${SY_TABS.map(t => `<button class="sy-tab${SY.tab === t.id ? ' on' : ''}" data-act="sy-tab-${t.id}" data-el="sy-tabs-bottom">${t.en}${t.read ? '' : '<i>·</i>'}</button>`).join('')}</div>
        </div>
      </div>
      <div class="sy-foot">
        <div class="sy-btns">
          <button class="sy-btn" data-act="sy-load" data-el="sy-btns">Load</button>
          ${SY.tab === 'recon'
            ? '<button class="sy-btn pink" data-act="sy-retro" data-el="sy-retro">Retro<br>Recon</button>'
            : '<button class="sy-btn red" data-act="sy-cancel" data-el="sy-btns">Cancel</button>'}
          <button class="sy-btn" data-act="sy-repeat" data-el="sy-btns">Repeat</button>
          <button class="sy-btn${SY.ecg ? ' on' : ''}" data-act="sy-ecg" data-el="sy-btns">ECG Check</button>
        </div>
        <div class="sy-startwrap">
          <button class="sy-start" data-act="sy-start" data-el="sy-start">PRESS START</button>
          <span class="sy-feed">Feed = 0</span>
        </div>
        <div class="sy-status" data-el="sy-status">${SY.msg}</div>
      </div>
      ${SY.ecg ? `<div class="sy-ecgwrap" data-el="sy-ecg">${ecgHTML()}</div>` : ''}
      ${SY.running ? `<div class="sy-prog"><div style="width:${SY.prog}%"></div><span>${st.en} · ${SY.prog}%</span></div>` : ''}
    </div>
    <div class="sy-rtabs">${SY_RTABS.map(t => `<button class="sy-rt${SY.rt === t.id ? ' on' : ''}" data-act="sy-rt-${t.id}" data-el="sy-tabs-right">${t.en}</button>`).join('')}</div>
  </div>
</div>`;
}

function topogramSVG() {
  return `<svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid meet">
    <rect width="220" height="260" fill="#05070c"/>
    <path d="M110 18c14 0 24 11 24 25 0 9-4 15-4 15l30 12c8 3 12 9 12 18v40c0 6-4 10-10 10h-8v100c0 6-4 10-10 10H76c-6 0-10-4-10-10V138h-8c-6 0-10-4-10-10v-40c0-9 4-15 12-18l30-12s-4-6-4-15c0-14 10-25 24-25z" fill="#2b3446" opacity=".85"/>
    <ellipse cx="110" cy="95" rx="34" ry="30" fill="#3b465c" opacity=".7"/>
    <rect x="58" y="34" width="104" height="150" fill="none" stroke="#9fb3d1" stroke-width="1.4"/>
    <rect x="70" y="62" width="80" height="46" fill="none" stroke="#e6e9f2" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="112" y="248" fill="#7d8aa2" font-size="9" text-anchor="middle">Topogram · synthetic</text>
  </svg>`;
}

function axialSVG() {
  return `<svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid meet">
    <rect width="220" height="260" fill="#05070c"/>
    <ellipse cx="110" cy="130" rx="86" ry="72" fill="#59637a"/>
    <ellipse cx="110" cy="130" rx="78" ry="64" fill="#7b869c"/>
    <ellipse cx="110" cy="150" rx="26" ry="20" fill="#4a5367"/>
    <ellipse cx="96" cy="146" rx="12" ry="10" fill="#b9c2d4"/>
    <ellipse cx="124" cy="146" rx="12" ry="10" fill="#b9c2d4"/>
    <ellipse cx="110" cy="112" rx="18" ry="12" fill="#3f4759"/>
    <path d="M60 100q50-30 100 0" stroke="#8c97ab" stroke-width="2" fill="none"/>
    <text x="110" y="248" fill="#7d8aa2" font-size="9" text-anchor="middle">Axial · synthetic</text>
  </svg>`;
}

function ecgHTML() {
  const pts = [];
  for (let i = 0; i < 300; i++) {
    const x = i * 2;
    const ph = i % 60;
    let y = 30;
    if (ph > 40 && ph < 44) y = 30 - (ph - 40) * 8;
    else if (ph >= 44 && ph < 47) y = 30 + (ph - 44) * 12;
    else if (ph >= 47 && ph < 52) y = 30 - (ph - 47) * 5;
    else if (ph >= 24 && ph < 34) y = 30 - 6;
    pts.push(`${x},${y}`);
  }
  return `<svg viewBox="0 0 600 60" preserveAspectRatio="none"><polyline points="${pts.join(' ')}" fill="none" stroke="#e0607a" stroke-width="1.4"/></svg>
  <div class="sy-ecgnum">HR(bpm)&nbsp; Min 44&nbsp; Max 58&nbsp; Avg 1.8</div>`;
}

// ===== الأفعال =====
let RER = null;
let timer = null;

export function syAction(act, rerender) {
  RER = rerender || RER;
  const st = SY_STEPS.find(s => s.id === SY.step);
  if (act.startsWith('sy-step-')) {
    const id = act.replace('sy-step-', '');
    if (SY.running) { say('استنى السكان يخلص الأول'); return true; }
    SY.step = id; SY.msg = `${SY_STEPS.find(s => s.id === id).en} selected`;
    guidedCheck('step', id); return true;
  }
  if (act.startsWith('sy-tab-')) { SY.tab = act.replace('sy-tab-', ''); return true; }
  if (act.startsWith('sy-rt-')) {
    const id = act.replace('sy-rt-', '');
    if (id === 'examination' || id === 'viewing' || id === 'filming') {
      SY.rt = id;
      if (id === 'filming') SY.msg = 'Filming ready · Camera KODAK';
      return true;
    }
    const msg = `تاب ${SY_RTABS.find(t => t.id === id).en}: الاسم مؤكد، الشاشة نفسها لسه مش مبنية (محتاج فريم)`;
    SY.rt = id; say(msg); return true;
  }
  if (act.startsWith('sy-vw-')) return vwAction(act.slice(6));
  if (act.startsWith('sy-flm-')) return flmAction(act.slice(7));
  if (act === 'sy-ecg') {
    SY.ecg = !SY.ecg;
    SY.msg = SY.ecg ? 'ECG Check — reading acquired · HR Min 44 Max 58' : 'ECG Check off';
    guidedCheck('action', SY.ecg ? 'on' : 'off');
    return true;
  }
  if (act === 'sy-retro') {
    if (SY.running) { say('فيه عملية شغالة — استنى'); return true; }
    clearInterval(timer); SY.running = true; SY.prog = 0; SY.msg = 'Retro Recon started';
    timer = setInterval(() => {
      SY.prog = Math.min(100, SY.prog + 12);
      if (SY.prog >= 100) { clearInterval(timer); timer = null; SY.running = false; SY.msg = 'Retro Recon finished · 204 images'; }
      if (RER) RER();
    }, 70);
    return true;
  }
  if (act.startsWith('sy-rjob-')) {
    SY.rjob = +act.split('-')[2];
    if (SY.rjob !== 2) say(`Recon job ${SY.rjob}: القيم مش مقروءة من الفريم — المعروض قيم الجوب 2`);
    return true;
  }
  if (act === 'sy-overview') {
    say('Overview: قايمة الجوبات على الشاشة الأصلية مش مقروءة — محتاجة فريم أوضح');
    return true;
  }
  if (act === 'sy-load') { SY.msg = 'Exam loaded · 1_CoronaryCTARoutine (Adult)'; return true; }
  if (act === 'sy-cancel') {
    clearInterval(timer); timer = null; SY.running = false; SY.prog = 0;
    SY.msg = 'Scan cancelled · dose log updated'; return true;
  }
  if (act === 'sy-repeat') {
    if (!SY.done[SY.step]) { say('مفيش سكان سابق للخطوة دي تعيده. شغّل الخطوة الأول.'); return true; }
    return runStep(st);
  }
  if (act === 'sy-start') {
    if (SY.running) { say('السكان شغال — استنى أو اضغط Cancel'); return true; }
    if (!guidedCheck('action', SY.step)) return true;
    if (SY.step === 'cor' && !SY.done['tb']) {
      say('تحذير: CorCTA قبل TestBolus — توقيت الصبغة هيبقى تخمين. (مش هقفل السكان، بس مسجّل غلط)');
    }
    if (SY.step === 'tb' && !SY.ecg) {
      say('TestBolus من غير ECG Check — التخطيط مش متقرأ، فمش هتعرف توقيت البولس.');
    }
    return runStep(st);
  }
  return false;
}

function runStep(st) {
  clearInterval(timer);
  SY.running = true; SY.prog = 0;
  SY.msg = `${st.en} started`;
  timer = setInterval(() => {
    SY.prog = Math.min(100, SY.prog + 10);
    if (SY.prog >= 100) {
      clearInterval(timer); timer = null; SY.running = false; SY.done[st.id] = true;
      SY.msg = `${st.en} finished · ${SY.step === 'cor' ? 'CTDIvol ' + SY_DOSE.ctdivol : 'dose logged'}`;
    }
    if (RER) RER();
  }, 70);
  return true;
}

function say(t) {
  SY.msg = t;
  const el = document.getElementById('toast');
  if (el) { el.textContent = t; el.classList.remove('hidden'); clearTimeout(say._t); say._t = setTimeout(() => el.classList.add('hidden'), 2600); }
}

// ===================== Viewing — من فريم 07:30 في فيديو الفيلمينج =====================
// الفريم: youtube.com/watch?v=Rkbq2IohfE4 — 07:30. الأسماء والأماكن من الفريم (B).
// الأيقونات مرسومة تقديرية (C): الشكل التفصيلي للأيقونة غير مقروء في الفيديو.
const VW_MENU = ['Patient', 'Applications', 'Transfer', 'Edit', 'View', 'Image', 'Tools', 'Scroll', 'Evaluation', 'Options', 'System', 'Help'];
const VW_SCALE = 0.35; // مم لكل بكسل على الشاشة (تقديري، مذكور في البطاقة)

const VW_ICONS = {
  tools: [
    { id: 'tool-measure', g: '╱', en: 'Measure', el: 'sy-vw-tool-measure' },
    { id: 'tool-roi', g: '◎', en: 'ROI', el: 'sy-vw-tool-roi' },
    { id: 'tool-arrow', g: '↗', en: 'Arrow', el: 'sy-vw-tool-arrow' },
    { id: 'tool-text', g: 'T', en: 'Text', el: 'sy-vw-tool-text' },
    { id: 'tool-zoom', g: '⤢', en: 'Zoom', el: 'sy-vw-tool-nav' },
    { id: 'tool-pan', g: '✥', en: 'Pan', el: 'sy-vw-tool-nav' },
    { id: 'clear', g: '⌫', en: 'Clear', el: 'sy-vw-clear' }
  ],
  image: [
    { id: 'w+', g: 'W+', en: 'Window +', el: 'sy-vw-wl' },
    { id: 'w-', g: 'W−', en: 'Window −', el: 'sy-vw-wl' },
    { id: 'l+', g: 'L+', en: 'Level +', el: 'sy-vw-wl' },
    { id: 'l-', g: 'L−', en: 'Level −', el: 'sy-vw-wl' },
    { id: 'reset-wl', g: '⟲', en: 'Reset W/L', el: 'sy-vw-wl' }
  ],
  view: [
    { id: 'lay-1x1', g: '▭', en: '1×1', el: 'sy-vw-layout' },
    { id: 'lay-2x2', g: '⊞', en: '2×2', el: 'sy-vw-layout' },
    { id: 'lay-2x3', g: '⊟', en: '2×3', el: 'sy-vw-layout' },
    { id: 'lay-3x3', g: '⊛', en: '3×3', el: 'sy-vw-layout' }
  ]
};

function vwAction(v) {
  if (v.startsWith('tab-')) { SY.vw.tab = v.slice(4); return true; }
  if (v.startsWith('ptab-')) { SY.vw.ptab = v.slice(5); return true; }
  if (v.startsWith('tool-')) {
    const t = v.slice(5);
    if (t === 'zoom' || t === 'pan') { say('الزوم والتحريك: الأيقونة موجودة على الشاشة، ومحتواها التفصيلي غير مقروء من الفريم'); return true; }
    SY.vw.tool = (SY.vw.tool === t) ? null : t;
    say(SY.vw.tool ? `${t} شغالة — اضغط على الصورة تحط العلامة` : 'الأداة اتقفلت');
    return true;
  }
  if (v.startsWith('lay-')) { SY.vw.layout = v.slice(4); return true; }
  if (v === 'w+') { SY.vw.w = Math.min(2000, SY.vw.w + 50); return true; }
  if (v === 'w-') { SY.vw.w = Math.max(50, SY.vw.w - 50); return true; }
  if (v === 'l+') { SY.vw.l = Math.min(1000, SY.vw.l + 10); return true; }
  if (v === 'l-') { SY.vw.l = Math.max(0, SY.vw.l - 10); return true; }
  if (v === 'reset-wl') { SY.vw.w = 300; SY.vw.l = 40; return true; }
  if (v === 'clear') { SY.vw.marks = []; SY.vw.tool = null; return true; }
  return false;
}

if (typeof document !== 'undefined') {
  // capture: الأداة النشطة تاخد الضغطة قبل ما الخلية تفتح بطاقتها
  document.addEventListener('click', (e) => {
    const cell = e.target && e.target.closest ? e.target.closest('.sy-cell') : null;
    if (!cell || !SY.vw.tool) return;
    e.stopPropagation(); e.preventDefault();
    const r = cell.getBoundingClientRect();
    const cells = Array.from(document.querySelectorAll('.sy-cell'));
    SY.vw.marks.push({
      cell: cells.indexOf(cell), type: SY.vw.tool,
      x: Math.max(6, Math.min(94, Math.round(((e.clientX - r.left) / r.width) * 100))),
      y: Math.max(10, Math.min(90, Math.round(((e.clientY - r.top) / r.height) * 100))),
      n: SY.vw.marks.length + 1
    });
    if (RER) RER();
  }, true);
}

function vwImage(i) {
  const rot = (i % 4) * 4 - 4;
  return `<svg class="sy-img" viewBox="0 0 120 100" preserveAspectRatio="xMidYMid meet" style="filter:brightness(${Math.max(0.3, Math.min(2.4, 300 / SY.vw.w)).toFixed(2)}) contrast(${Math.max(0.4, Math.min(2.4, 40 / Math.max(5, SY.vw.l))).toFixed(2)})">
    <rect width="120" height="100" fill="#07090e"/>
    <g transform="rotate(${rot} 60 50)">
      <ellipse cx="60" cy="52" rx="44" ry="34" fill="#4d5563" opacity=".75"/>
      <ellipse cx="60" cy="52" rx="39" ry="29" fill="#8d94a2" opacity=".38"/>
      <ellipse cx="45" cy="45" rx="12" ry="14" fill="#1e222a"/>
      <ellipse cx="75" cy="45" rx="12" ry="14" fill="#1e222a"/>
      <ellipse cx="60" cy="55" rx="9" ry="10" fill="#b9bec8"/>
      <ellipse cx="60" cy="71" rx="4.5" ry="5.5" fill="#e9ecf2"/>
      <path d="M60 20v-8M60 84v8" stroke="#cfd4de" stroke-width="1.6" opacity=".8"/>
      <circle cx="60" cy="52" r="44" fill="none" stroke="#cfd4de" stroke-width=".8" opacity=".35"/>
    </g>
  </svg>`;
}

function vwMarks(i) {
  const ms = SY.vw.marks.filter(m => m.cell === i);
  if (!ms.length) return '';
  const items = ms.map(m => {
    const x = m.x, y = m.y;
    if (m.type === 'measure') {
      const x2 = Math.min(95, x + 16), y2 = Math.min(92, y + 12);
      const mm = (Math.hypot((x2 - x) * 3, (y2 - y) * 2.2) * VW_SCALE).toFixed(1);
      return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#ffd479" stroke-width=".8"/>
        <line x1="${x - 1.8}" y1="${y - 1}" x2="${x + 1.8}" y2="${y + 1}" stroke="#ffd479" stroke-width=".8"/>
        <line x1="${x2 - 1.8}" y1="${y2 - 1}" x2="${x2 + 1.8}" y2="${y2 + 1}" stroke="#ffd479" stroke-width=".8"/>
        <text x="${Math.min(72, x2 + 1)}" y="${Math.max(6, y2 - 2)}" fill="#ffd479" font-size="3.6">${mm} mm</text>`;
    }
    if (m.type === 'roi') {
      const r = 9, mm2 = Math.round(Math.PI * Math.pow(r * 3 * VW_SCALE, 2));
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#7fd4ff" stroke-width=".7"/>
        <text x="${Math.min(58, x + r + 1)}" y="${Math.max(6, y - r)}" fill="#7fd4ff" font-size="3.4">ROI ${m.n} · ${mm2} mm²</text>`;
    }
    if (m.type === 'arrow') return `<line x1="${x}" y1="${y}" x2="${x + 9}" y2="${y - 7}" stroke="#9bffb0" stroke-width=".8"/><circle cx="${x + 9}" cy="${y - 7}" r="1.2" fill="#9bffb0"/>`;
    if (m.type === 'text') return `<text x="${x}" y="${y}" fill="#ffb3c0" font-size="4">TEXT ${m.n}</text>`;
    return '';
  }).join('');
  return `<svg class="sy-mkov" viewBox="0 0 100 100" preserveAspectRatio="none">${items}</svg>`;
}

function vwCell(i) {
  return `<div class="sy-cell" data-el="sy-vw-cell">
    <div class="sy-cb">
      <span>${PT.name}</span><span>${PT.exam}</span><span>MPR THICK</span>
      <span>${PT.dob} ${PT.sex}</span><span>003 MA 21</span><span>Spin 0 · Tilt 0</span>
      <span>${PT.hosp}</span><span>Zoom 1.00</span><span>CT 2019A</span>
    </div>
    ${vwImage(i)}
    ${vwMarks(i)}
    <span class="sy-or">R</span>
    <span class="sy-scl"><i></i>10cm</span>
    <div class="sy-cf"><span>SL 5.0</span><span>IV Contrast</span><span>W ${SY.vw.w}</span><span>L ${SY.vw.l}</span></div>
  </div>`;
}

function vwPatientRows() {
  return [['Name', PT.name], ['Patient ID', '003 MA 21'], ['DOB', PT.dob], ['Sex', PT.sex],
    ['Study', PT.exam], ['Series', 'MPR THICK'], ['Zoom', '1.00'], ['Slice', '5.0 mm'],
    ['Hospital', PT.hosp]]
    .map(([k, v]) => `<div class="sy-vwrow"><span>${k}</span><b>${v}</b></div>`).join('');
}

function vwSide() {
  const t1 = [['tools', 'Tools'], ['image', 'Image'], ['view', 'View']];
  const t2 = [['patient', 'Patient'], ['eval', 'Eval']];
  const icons = VW_ICONS[SY.vw.tab].map(ic => {
    const on = SY.vw.tool && ic.id === 'tool-' + SY.vw.tool ? ' on' : '';
    return `<button class="sy-vwi${on}" data-act="sy-vw-${ic.id}" data-el="${ic.el}" title="${ic.en}">${ic.g}</button>`;
  }).join('');
  return `<div class="sy-vwside">
    <div class="sy-vwpat"><span class="sy-fold"></span><span>${PT.name}</span></div>
    <div class="sy-vwtabs">${t1.map(([id, en]) => `<button class="sy-vwt${SY.vw.tab === id ? ' on' : ''}" data-act="sy-vw-tab-${id}" data-el="sy-vw-${id}">${en}</button>`).join('')}</div>
    <div class="sy-vwicons">${icons}</div>
    <div class="sy-vwtabs">${t2.map(([id, en]) => `<button class="sy-vwt${SY.vw.ptab === id ? ' on' : ''}" data-act="sy-vw-ptab-${id}" data-el="sy-vw-${id}">${en}</button>`).join('')}</div>
    <div class="sy-vwpbody">${SY.vw.ptab === 'patient' ? vwPatientRows()
      : '<div class="sy-unk" dir="rtl">تاب Eval: الاسم مقروء من الفريم، ومحتواه لأ.</div>'}</div>
  </div>`;
}

function viewingHTML() {
  const cols = { '1x1': 1, '2x2': 2, '2x3': 2, '3x3': 3 }[SY.vw.layout] || 2;
  const rows = { '1x1': 1, '2x2': 2, '2x3': 3, '3x3': 3 }[SY.vw.layout] || 2;
  const cells = Array.from({ length: cols * rows }, (_, i) => vwCell(i)).join('');
  return `<div class="console syngo sy-vwconsole">
  <div class="sy-menu">${VW_MENU.map(x => `<span data-el="sy-vw-menu">${x}</span>`).join('')}</div>
  <div class="sy-disc" data-el="sy-disclaimer"><b>تنبيه دقة:</b> أسماء العناصر والأماكن والأرقام من فريمات فيديو موثّقة (B) · الألوان والأيقونات تقديرية (C) · الصور رمزية · القياسات محسوبة على مقياس الشاشة مش قياس سريري</div>
  <div class="sy-wrap sy-wrap-vw">
    <div class="sy-vwmain">
      <div class="sy-vwgrid" data-el="sy-vw-grid" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">${cells}</div>
      <div class="sy-vwfoot" data-el="sy-vw-status">
        <span>${PT.name}</span><span>${PT.exam}</span><span>${SY.vw.layout}</span>
        <span class="sp"></span>
        <span>W ${SY.vw.w} / L ${SY.vw.l}</span><span>09:31:47</span>
      </div>
      <div class="sy-vwnote" dir="rtl">W/L وSL من فريم دراسة البطن · قيم القلب غير مقروءة</div>
    </div>
    ${vwSide()}
    <div class="sy-rtabs">${SY_RTABS.map(t => `<button class="sy-rt${SY.rt === t.id ? ' on' : ''}" data-act="sy-rt-${t.id}" data-el="sy-tabs-right">${t.en}</button>`).join('')}</div>
  </div>
</div>`;
}

// ===================== Filming — من فريم 04:30 في فيديو الفيلمينج =====================
// الفريم: youtube.com/watch?v=Rkbq2IohfE4 — 04:30. الأسماء والأماكن من الفريم (B).
const FLM_MENU = ['Patient', 'Applications', 'Edit', 'Film', 'Image', 'Options', 'System', 'Help'];
const FLM_LAYOUTS = { '4x6': [4, 6], '3x4': [3, 4], '2x3': [2, 3] };
const FLM_SIZES = ['Inch14x17', 'Inch11x14', 'Inch8x10'];

function flmAction(v) {
  if (v.startsWith('tab-')) { SY.flm.tab = v.slice(4); return true; }
  if (v === 'layout') {
    const k = Object.keys(FLM_LAYOUTS), i = k.indexOf(SY.flm.layout);
    SY.flm.layout = k[(i + 1) % k.length];
    say(`Layouts: ${SY.flm.layout}`);
    return true;
  }
  if (v === 'size') {
    const i = FLM_SIZES.indexOf(SY.flm.size);
    SY.flm.size = FLM_SIZES[(i + 1) % FLM_SIZES.length];
    say(`Film Size: ${SY.flm.size}`);
    return true;
  }
  if (v === 'copies+') { SY.flm.copies = Math.min(9, SY.flm.copies + 1); return true; }
  if (v === 'copies-') { SY.flm.copies = Math.max(1, SY.flm.copies - 1); return true; }
  if (v === 'every') { SY.flm.every = !SY.flm.every; say(SY.flm.every ? 'Expose every document: مفتوح' : 'Expose every document: مقفول'); return true; }
  if (v === 'auto') { say('auto layout: بيوزّع الصور على الشيت أوتوماتيك — المحاكي بيسجّل الاسم والوظيفة، والتفاصيل غير مقروءة من الفريم'); return true; }
  if (v === 'help') { say('علامة الاستفهام: مساعدة الفيلمينج — المحتوى غير مقروء من الفريم'); return true; }
  if (v === 'expose') {
    if (SY.running) { say('فيه تعريض شغال — استنى'); return true; }
    if (!SY.flm.sel.length) { say('مفيش صور مختارة على الشيت — اختار خلية الأول'); return true; }
    clearInterval(timer); SY.running = true; SY.prog = 0; SY.msg = 'Exposing film…';
    timer = setInterval(() => {
      SY.prog = Math.min(100, SY.prog + 14);
      if (SY.prog >= 100) {
        clearInterval(timer); timer = null; SY.running = false;
        SY.flm.exposed += 1;
        SY.msg = `Film exposed · ${SY.flm.exposed} · Copies ${SY.flm.copies} · ${SY.flm.size}`;
      }
      if (RER) RER();
    }, 80);
    return true;
  }
  if (v.startsWith('cell-')) {
    const i = +v.slice(5);
    SY.flm.sel = SY.flm.sel.includes(i) ? SY.flm.sel.filter(x => x !== i) : [...SY.flm.sel, i].sort((a, b) => a - b);
    return true;
  }
  return false;
}

function flmCell(i) {
  const on = SY.flm.sel.includes(i);
  return `<div class="sy-fcell${on ? ' on' : ''}" data-act="sy-flm-cell-${i}" data-el="sy-flm-cell" title="image ${i + 1}">
    <svg viewBox="0 0 60 44" preserveAspectRatio="xMidYMid meet">
      <ellipse cx="30" cy="22" rx="19" ry="15" fill="${on ? '#8d94a2' : '#3a4049'}" opacity=".55"/>
      <ellipse cx="23" cy="19" rx="6" ry="7" fill="${on ? '#1e222a' : '#22262c'}"/>
      <ellipse cx="37" cy="19" rx="6" ry="7" fill="${on ? '#1e222a' : '#22262c'}"/>
      <ellipse cx="30" cy="25" rx="4.5" ry="5" fill="${on ? '#b9bec8' : '#5d636d'}"/>
    </svg>
    <span>${i + 1}</span>
  </div>`;
}

function filmingHTML() {
  const [rows, cols] = FLM_LAYOUTS[SY.flm.layout];
  const n = rows * cols;
  const cells = Array.from({ length: n }, (_, i) => flmCell(i)).join('');
  const t1 = [['layout', 'Layout'], ['images', 'Images'], ['camera', 'Camera']];
  const body = SY.flm.tab === 'layout'
    ? `<div class="sy-frow"><span class="sy-fk">Camera</span><button class="sy-fsel" data-act="sy-flm-camera" data-el="sy-flm-camera">KODAK ▾</button></div>
       <div class="sy-frow"><span class="sy-fk">Status</span><span class="sy-fv" data-el="sy-flm-status">Ready</span></div>
       <div class="sy-frow"><span class="sy-fk">Film Size</span><button class="sy-fsel" data-act="sy-flm-size" data-el="sy-flm-size">${SY.flm.size} ▾</button></div>
       <div class="sy-frow"><span class="sy-fk">Layouts</span><button class="sy-fsel" data-act="sy-flm-layout" data-el="sy-flm-layout">${SY.flm.layout} ▾</button></div>
       <div class="sy-fexpose">
         <button class="sy-fsun" data-act="sy-flm-expose" data-el="sy-flm-expose"><b>☀</b>1</button>
         <button class="sy-fsun off" data-act="sy-flm-expose" data-el="sy-flm-expose"><b>☀</b>2</button>
         <button class="sy-fdoc" data-act="sy-flm-expose" data-el="sy-flm-expose">▣</button>
         <button class="sy-fdoc" data-act="sy-flm-expose" data-el="sy-flm-expose">▤</button>
       </div>`
    : SY.flm.tab === 'images'
      ? `<div class="sy-frow"><span class="sy-fk">Images</span><span class="sy-fv">24</span></div>
         <div class="sy-frow"><span class="sy-fk">Selected</span><span class="sy-fv">${SY.flm.sel.length}</span></div>
         <div class="sy-frow"><span class="sy-fk">Sheet</span><span class="sy-fv">1 of 2</span></div>
         <div class="sy-fnote">عدد الصور المختارة بيتغيّر لما تضغط على خلية في الشيت.</div>`
      : `<div class="sy-frow"><span class="sy-fk">Camera</span><span class="sy-fv">KODAK</span></div>
         <div class="sy-frow"><span class="sy-fk">Status</span><span class="sy-fv">${SY.running ? 'Exposing' : 'Ready'}</span></div>
         <div class="sy-frow"><span class="sy-fk">Films</span><span class="sy-fv">${SY.flm.exposed}</span></div>
         <div class="sy-fnote">تاب Camera: الاسم مقروء، وتفاصيل إعداداته مش مقروءة من الفريم.</div>`;
  return `<div class="console syngo sy-flmconsole">
  <div class="sy-menu">${FLM_MENU.map(x => `<span data-el="sy-flm-menu">${x}</span>`).join('')}</div>
  <div class="sy-disc" data-el="sy-disclaimer"><b>تنبيه دقة:</b> أسماء العناصر والأماكن والأرقام من فريمات فيديو موثّقة (B) · الألوان والأيقونات تقديرية (C) · الصور رمزية</div>
  <div class="sy-wrap sy-wrap-vw">
    <div class="sy-vwmain">
      <div class="sy-fsheet" data-el="sy-flm-sheet">
        <div class="sy-fhead"><span>Last Sheet</span><span>${n} Image(s)</span><span>1 of 2</span></div>
        <div class="sy-fgrid" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">${cells}</div>
      </div>
      <div class="sy-vwfoot" data-el="sy-flm-status">
        <span>${PT.name}</span><span>Filming</span><span>${SY.flm.layout}</span>
        <span class="sp"></span>
        <span>${SY.flm.sel.filter(c => c < n).length} selected</span><span>09:31:47</span>
      </div>
    </div>
    <div class="sy-vwside sy-flmside">
      <div class="sy-vwpat"><span class="sy-fold"></span><span>${PT.name}</span></div>
      <div class="sy-fcopies" data-el="sy-flm-copies">
        <button data-act="sy-flm-copies-" data-el="sy-flm-copies">−</button>
        <span><b>${SY.flm.copies}</b> Copies</span>
        <button data-act="sy-flm-copies+" data-el="sy-flm-copies">+</button>
      </div>
      <div class="sy-ficons">
        <button data-act="sy-flm-layout" data-el="sy-flm-layout" title="auto layout">▤</button>
        <button data-act="sy-flm-auto" data-el="sy-flm-auto" title="auto">auto</button>
        <button data-act="sy-flm-help" data-el="sy-flm-help" title="help">?</button>
      </div>
      <button class="sy-fcheck${SY.flm.every ? ' on' : ''}" data-act="sy-flm-every" data-el="sy-flm-every">
        <i>${SY.flm.every ? '✓' : ''}</i><span>Expose every document</span></button>
      <div class="sy-vwtabs">${t1.map(([id, en]) => `<button class="sy-vwt${SY.flm.tab === id ? ' on' : ''}" data-act="sy-flm-tab-${id}" data-el="sy-flm-${id}">${en}</button>`).join('')}</div>
      <div class="sy-vwpbody">${body}</div>
    </div>
    <div class="sy-rtabs">${SY_RTABS.map(t => `<button class="sy-rt${SY.rt === t.id ? ' on' : ''}" data-act="sy-rt-${t.id}" data-el="sy-tabs-right">${t.en}</button>`).join('')}</div>
  </div>
  <div class="sy-status sy-fstatus" data-el="sy-flm-status">${SY.msg}</div>
  ${SY.running ? `<div class="sy-prog"><div style="width:${SY.prog}%"></div><span>Exposing · ${SY.prog}%</span></div>` : ''}
</div>`;
}
