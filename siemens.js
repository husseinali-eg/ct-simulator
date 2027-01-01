// ===== سيمنز — syngo acquisition workplace (شاشة Examination) =====
// كل اسم ورقم هنا من فريمات فيديو موثّقة (ملف المراجع §8). مفيش عنصر مخترع.
import { guidedCheck } from './state.js';
// الألوان والأيقونات تقديرية (C). مفيش أي أصل أو شعار أو سوفتوير أصلي.

export const SY_SRC = {
  vid: 'https://www.youtube.com/watch?v=fKCj5XCx7GE',
  vid2: 'https://www.youtube.com/watch?v=YjfmnOJ3ITs',
  pdf: 'https://ctug.org.uk/meet23-10-19/Navigating%20The%20New%20Siemens%20CT%20Software.pdf'
};

// الخطوات الستة كما هي على الشاشة (فيديو القلب 08:00)
export const SY_STEPS = [
  { id: 'topo', en: 'Topogram', ar: 'توبوجرام', inj: 0, note: 'صورة مسحية أولى لتحديد المدى.' },
  { id: 'ca', en: 'CaScore', ar: 'حساب الكالسيوم', inj: 0, note: 'سكان من غير صبغة لحساب Calcium Score.' },
  { id: 'roi', en: 'ROI on Asc Aorta', ar: 'منطقة القياس على الأورطى الصاعد', inj: 0, note: 'ROI لقياس التباين قبل التتبع.' },
  { id: 'c1', en: 'Contrast', ar: 'صبغة (تحضير)', inj: '?', note: 'خطوة صبغة تحضيرية قبل اختبار البولس.' },
  { id: 'tb', en: 'TestBolus', ar: 'اختبار البولس', inj: '?', note: 'قياس وصول الصبغة مع تخطيط القلب.' },
  { id: 'c2', en: 'Contrast', ar: 'صبغة (الفحص)', inj: '?', note: 'حقن الصبغة للفحص التشخيصي.' },
  { id: 'cor', en: 'CorCTA', ar: 'سكان الشرايين التاجية', inj: '?', note: 'السكان التشخيصي النهائي.' }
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
  { id: 'viewing', en: 'Viewing', ar: 'العرض', on: false },
  { id: 'filming', en: 'Filming', ar: 'الفيلم', on: false },
  { id: '3d', en: '3D', ar: 'ثلاثي الأبعاد', on: false },
  { id: 'coaching', en: 'Coaching', ar: 'التدريب', on: false }
];

// ===== بطاقات العناصر (كل عنصر على الشاشة له بطاقة) =====
const S1 = { t: 'فيديو: CT Coronary Angio in syngo acquisition workplace', u: SY_SRC.vid };
const S2 = { t: 'فيديو: SOMATOM go. platform — Application Software Explained', u: SY_SRC.vid2 };
const S3 = { t: 'PDF: Navigating The New Siemens CT Software (CTUG)', u: SY_SRC.pdf };
const S4 = { t: 'Academy: SOMATOM go. Routine Scan Workflow on Console (workbook)', u: 'https://www.siemens-healthineers.com/' };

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
    fn: 'علامة صغيرة على شمال خطوات الصبغة، شكلها أيقونة حقنة مع رقم ترتيب.',
    when: 'قبل ما توصّل الإنچكتور، عشان تتأكد إن كل خطوة صبغة مربوطة بحقنة.',
    how: 'بتتقرا من الشاشة نفسها. **الترقيم نفسه مش متأكد**: في فريم 08:00 الأرقام ظهرت 1 على TestBolus و2 على Contrast و3 على CorCTA، وفي فريم 13:20 ظهرت 1 على CaScore و2 على TestBolus و3 على CorCTA — التعارض ده مش محلول، فالمحاكي بيحط «؟» بدل ما يخترع رقم.',
    err: ['الاعتماد على الترتيب المقروء من فريم واحد — لازم يتأكد من بروتوكول الحقن على الجهاز.'],
    ex: 'العلامة موجودة على Contrast وTestBolus وContrast وCorCTA، والرقم عندها لسه مش مؤكد.',
    conf: 'C', src: [S1]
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
  }
};

// ===== الحالة =====
export const SY = {
  step: 'tb', tab: 'routine', rt: 'examination',
  ecg: false, prog: 0, running: false, done: {}, msg: 'Table feed is zero', rjob: 2,
  synth: true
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
    if (id !== 'examination') { SY.rt = id; say(`تاب ${SY_RTABS.find(t => t.id === id).en}: الاسم مؤكد، الشاشة نفسها لسه مش مبنيّة (محتاج فريم)`); return true; }
    SY.rt = id; return true;
  }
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
