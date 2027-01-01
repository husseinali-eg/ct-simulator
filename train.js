// تمارين ECG Editing و ImageXact — سيناريوهات مبنية على دليل كانون القلبي وفيديوهات إعادة البناء
export const SRC = {
  guide: 'Canon — The ONE Guides Cardiac Imaging (MOICT0095EAB): Prospective CTA (portion of R-R, diastole), arrhythmia rejection p14, phaseXact Best Phase ±20 ms p17, imageXact p17, CFA 10 phases 0–90% p18',
  video: 'فيديو الدرايف: إعادة بناء القلب / ImageXact (تاب Recon Details + شرح اختيار الطور)',
  af: 'Canon — ARTICLE REPRINT (us.medical.canon/download/aq-one-vision-am-rp-320-row-cta) عن دراسة European Radiology (Xu L. et al., Beijing Anzhen Hospital, 14 Dec 2010): arrhythmia rejection v4.51 بتتخطى النبضات غير المنتظمة؛ معدل <65/د = نبضة واحدة، >65 = 2–4 نبضات، >80 = 3 نبضات، >110 = 4 نبضات؛ وتخطي النبضات بيحسّن الجودة لكن بيزوّد الجرعة'
};

export const ECG_CASES = [
  {
    id: 'e1', n: 'إيقاع منتظم', rate: 62, rr: '960 ms', pvc: [], phase: 'pro-cta', phaseLbl: 'Prospective CTA (70%)',
    goal: 'إيقاع منتظم من غير نبضات شاذة. القرار: تسيب كل النبضات وتختار طور الانبساط.',
    keep: 'مفيش نبضة تتستبعد. استبعاد نبضة سليمة بيقصّ عدد النبضات المتاحة للـ Prospective.',
    why: 'Prospective CTA بياخد جزء من الـ R-R في الانبساط، فمحتاج نبضات منتظمة كفاية.',
    src: SRC.guide
  },
  {
    id: 'e2', n: 'إيقاع فيه PVCs', rate: 74, rr: '810 ms', pvc: [3, 8], phase: 'pro-cta', phaseLbl: 'Prospective CTA (70%)',
    goal: 'فيه نبضتين شاذة (PVC). القرار: تستبعدهم وتختار طور الانبساط.',
    keep: 'الـ PVC بيوسّع الـ R-R ويبوّظ الطور. لو سبته، النافذة بتقع غلط والـ arrhythmia rejection بيشتغل على نبضة مش سليمة.',
    why: 'استبعاد النبضة الشاذة بيسيب النبضات المنتظمة هي اللي بتحدد الطور.',
    src: SRC.guide
  },
  {
    id: 'e3', n: 'إيقاع سريع (tachycardia)', rate: 118, rr: '510 ms', pvc: [5], phase: 'phasexact', phaseLbl: 'PhaseXact — Best Phase',
    goal: 'إيقاع سريع: نافذة الانبساط قصيرة. القرار: استبعد النبضة الشاذة، وسيب اختيار الطور للـ PhaseXact (Best Phase) بدل نسبة ثابتة.',
    keep: 'على معدل عالي النافذة بتضيق، فنسبة طور ثابتة ممكن تقع على حركة. Best Phase بيبني خريطة الحركة ويختار أفضل طور.',
    why: 'phaseXact بيختار Best Phase ويشتغل بنافذة ±20 ms (يعني 40 ms)، وده اللي ينفع مع النافذة القصيرة.',
    src: SRC.guide
  },
  {
    id: 'e4', n: 'رجفان أذيني (AF) — إيقاع غير منتظم', rate: 95, rr: 'متغيّر', pvc: [], mode: 'af-3beat',
    goal: 'إيقاع غير منتظم (AF) بمعدل 95/د. القرار: وضع الاستحواذ (Acquisition mode) — نبضة واحدة ولا عدة نبضات ولا إعادة تخطيط؟',
    keep: 'الـ AF مالوش نبضة شاذة واحدة تتستبعد؛ اللي بيتحكم هو معدل النبض وعدد النبضات.',
    why: 'على معدل أعلى من 80/د المرجع بيستخدم 3 نبضات (وعلى أعلى من 110 يستخدم 4). النبضة الواحدة بتتستخدم بس تحت 65/د.',
    src: SRC.af,
    modes: [
      ['single', 'Prospective CTA — نبضة واحدة (single beat)'],
      ['af-3beat', 'Prospective CTA + arrhythmia rejection — 3 نبضات'],
      ['cfa', 'CTA/CFA — كل الـ R-R (10 أطوار)']
    ]
  }
];

export const IX_CASES = [
  {
    id: 'x1', n: 'شريحة RCA — ٤ أطوار مرشحة', nEn: '40 / 55 / 70 / 85%',
    slice: 'RCA (شريحة محورية على الشريان التاجي الأيمن)',
    phases: [
      { p: '40%', motion: 'حركة واضحة — الشريان ممسوح', ok: false },
      { p: '55%', motion: 'حركة متوسطة — حدود الشريان مهزوزة', ok: false },
      { p: '70%', motion: 'سكون — الشريان حاد', ok: true },
      { p: '85%', motion: 'حركة خفيفة — الأوردة واضحة والشريان أقل حدة', ok: false }
    ],
    why: 'أفضل طور للشريان التاجي هو أطول سكون في الانبساط (حوالي 70% من الـ R-R على معدل طبيعي). الطور 40% و55% لسه في الحركة، و85% متأخر والوريد بيبان أحسن من الشريان.',
    src: SRC.guide + ' · ' + SRC.video
  },
  {
    id: 'x2', n: 'طورين متقاربين', nEn: '68% vs 72%',
    slice: 'LAD (شريحة على الشريان الأمامي النازل)',
    phases: [
      { p: '68%', motion: 'سكون جزئي — نهاية الانبساط', ok: false },
      { p: '72%', motion: 'سكون كامل — الشريان حاد', ok: true }
    ],
    why: 'الفرق بين 68% و72% صغير، فالمقارنة على حِدّة الشريان مش على رقم الطور. اللي بيتحكم هو window الـ phaseXact (±20 ms) — اختار الطور اللي الشريان فيه أحدّ.',
    src: SRC.guide + ' · ' + SRC.video
  }
];

export function gradeECG(c, excluded, phase, mode) {
  const want = new Set(c.pvc), got = new Set(excluded);
  const missed = [...want].filter(i => !got.has(i));       // نبضة شاذة ما اتستبعدتش
  const extra = [...got].filter(i => !want.has(i));        // نبضة سليمة اتستبعدت
  const phaseOk = c.mode ? mode === c.mode : phase === c.phase;
  const critical = missed.length > 0 || (c.mode === 'af-3beat' && mode === 'single');
  const pass = missed.length === 0 && extra.length === 0 && phaseOk;
  return { pass, critical, missed, extra, phaseOk, modeOk: phaseOk };
}

export function gradeIX(c, pick) {
  const ph = c.phases.find(x => x.p === pick);
  return { pass: !!(ph && ph.ok), critical: false, motion: ph ? ph.motion : '' };
}

const POS = (c, i, rr) => (c.id === 'e4' ? [12, 44, 78, 108, 146, 178, 212, 240, 278, 306, 344, 372][i] : 12 + i * rr);

export function ecgTrainSVG(c, excluded) {
  const beats = 12, rr = 34;
  let d = 'M0 40 ';
  const morph = (i) => (c.pvc.includes(i) ? 'pvc' : 'n');
  for (let i = 0; i < beats; i++) {
    const x = POS(c, i, rr);
    if (morph(i) === 'pvc') d += `L${x - 9} 40 L${x - 6} 30 L${x - 2} 50 L${x + 4} 6 L${x + 8} 54 L${x + 11} 40 `;
    else d += `L${x - 8} 40 L${x - 4} 34 L${x - 1} 46 L${x + 2} 12 L${x + 5} 52 L${x + 8} 40 `;
  }
  return `<svg viewBox="0 0 430 70" style="width:100%;height:78px;background:#07100c;border:1px solid #2a3a33;border-radius:4px">
    <path d="${d}" fill="none" stroke="#3ce08a" stroke-width="1.4"/>
    ${Array.from({ length: beats }).map((_, i) => {
      const x = POS(c, i, rr), off = excluded.includes(i), isP = c.pvc.includes(i);
      return `<rect x="${x - 7}" y="4" width="14" height="62" fill="${off ? 'rgba(224,85,85,.30)' : (isP ? 'rgba(240,180,41,.10)' : 'transparent')}" stroke="${off ? '#e05555' : '#2a3a33'}" stroke-width="1" data-act="train-beat-${i}" data-el="ix-ecg-edit" style="cursor:pointer"/>`;
    }).join('')}
  </svg>`;
}
