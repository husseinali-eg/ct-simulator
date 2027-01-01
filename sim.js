// رسم واجهتي كانون: INSTINX والكونسول الكلاسيكي
import { S, openCard, guidedCheck, toast } from './state.js';

const CLOCK = '01 Jan 2027 09:12';
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const IX_PROTOCOLS = [
  // ترتيب الشبكة من فيديو حسين «فحوصات القلب» دقيقة 0:40 — بالعمود (٣ أعمدة × ٥ صفوف)
  { id: 'chest-ce-minus', n: 'Chest CE-', ic: '🫁' },
  { id: 'chest-ce-plus', n: 'Chest CE+', ic: '🫁' },
  { id: 'chest-surestart', n: 'Chest + C SURE Start', ic: '🫁' },
  { id: 'highrez-chest', n: 'High Rez Chest', ic: '🫁' },
  { id: 'silverbeam', n: 'SilverBeam Ultra Low Dose Chest', ic: '🫁' },
  { id: 'pulmonary-cta', n: 'Pulmonary CTA', ic: '🫁' },
  { id: 'cta-iodine', n: 'Pulmonary CTA Iodine Mapping SCT', ic: '🧪' },
  { id: 'thoracic-cta', n: 'Thoracic Aorta CTA', ic: '🩸' },
  { id: 'thoracic-angio', n: 'Thoracic Aorta CTA Angio SCT', ic: '🩸' },
  { id: 'fast-dissection', n: 'FAST (No ECG) Aortic Dissection', ic: '⚡' },
  { id: 'calcium-score', n: 'Calcium Score', ic: '🫀' },
  { id: 'cardiac-pro-cta', n: 'Cardiac Prospective CTA', ic: '🫀' },
  { id: 'cardiac-cta-cfa', n: 'Cardiac CTA / CFA', ic: '🫀' },
  { id: 'bypass-cta', n: 'Bypass Prospective CTA W/Volume', ic: '🫀' },
  { id: 'tavr', n: 'TAVI', ic: '🫀' }
];

const IX_CARDIAC = ['cardiac-pro-cta', 'cardiac-cta-cfa', 'calcium-score', 'bypass-cta', 'tavr'];

const IX_REGIONS = ['Whole', 'Head', 'Neck', 'Chest', 'Abdomen', 'Pelvis', 'Leg'];

function chainFor(proto) {
  const U = 'غير مقروء';
  if (proto === 'cardiac-pro-cta') return [
    // 5.1 s من صفحة البروتوكول (0:40)، و3.9 s من صفحة الـScan (1:00) — الرقم بيتحدّث
    { n: '3D Landmark', t: '5.1 s', tScan: '3.9 s' },
    { n: '10.0 s', t: '10.0 s', delay: true },
    { n: 'SURE Start', t: '25.2 s', sure: true },
    { n: 'Cardiac ECG Volume', t: '1.154 s', cardiac: true }
  ];
  if (proto === 'pulmonary-cta') return [{ n: '3D Landmark', t: '5.1 s' }, { n: 'SURE Start', t: '25.2 s', sure: true }, { n: 'CTPA', t: '3.5 s' }];
  if (proto === 'brain-helical') return [{ n: '3D Landmark', t: '2.8 s' }, { n: 'Brain OM Line', t: '10.7 s' }];
  if (IX_CARDIAC.includes(proto)) return [
    { n: '3D Landmark', t: U },
    { n: 'SURE Start', t: U, sure: true },
    { n: 'Cardiac ECG Volume', t: U, cardiac: true }
  ];
  if (!proto) return [];
  return [{ n: '3D Landmark', t: U }, { n: 'Helical', t: U }];
}

function puppetSVG(sel) {
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe7ec" stop-opacity=".85"/><stop offset="1" stop-color="#8fa0ad" stop-opacity=".5"/></linearGradient></defs>
    <ellipse cx="100" cy="196" rx="46" ry="5" fill="#000" opacity=".45"/>
    <circle cx="100" cy="34" r="15" fill="url(#g1)"/>
    <path d="M88 50 h24 l10 34 -12 4 -3 40 h-24 l-3-40 -12-4z" fill="url(#g1)"/>
    <path d="M76 56 l-16 40 8 4 14-30z" fill="url(#g1)" opacity=".8"/>
    <path d="M124 56 l16 40 -8 4 -14-30z" fill="url(#g1)" opacity=".8"/>
    <path d="M92 128 l-4 58 h12 l4-58z" fill="url(#g1)" opacity=".85"/>
    <path d="M108 128 l4 58 h-12 l-4-58z" fill="url(#g1)" opacity=".85"/>
    <rect x="74" y="18" width="52" height="30" fill="none" stroke="#f0d24a" stroke-width="1.6"/>
    <rect x="66" y="52" width="68" height="52" fill="none" stroke="#f0d24a" stroke-width="1.6"/>
    <path d="M100 44 l-4 8 h8z" fill="#f0d24a"/><path d="M100 100 l-4-8 h8z" fill="#f0d24a"/>
    <text x="132" y="24" fill="#8fa0ad" font-size="7">H</text><text x="132" y="112" fill="#8fa0ad" font-size="7">F</text>
    ${sel ? '<text x="10" y="150" fill="#23c7b8" font-size="7">Scan Direction</text><path d="M22 158 l0 22 M18 174 l4 6 4-6" stroke="#23c7b8" stroke-width="1.6" fill="none"/>' : ''}
  </svg>`;
}

import { ECG_CASES, IX_CASES, ecgTrainSVG, SRC } from './train.js';

/* ============================ INSTINX ============================ */
function ecgSVG(excluded) {
  const beats = 12; let d = 'M0 40 ';
  for (let i = 0; i < beats; i++) {
    const x = 12 + i * 34;
    d += `L${x - 8} 40 L${x - 4} 34 L${x - 1} 46 L${x + 2} 12 L${x + 5} 52 L${x + 8} 40 `;
  }
  return `<svg viewBox="0 0 430 70" style="width:100%;height:70px;background:#07100c;border:1px solid #2a3a33;border-radius:4px">
    <path d="${d}" fill="none" stroke="#3ce08a" stroke-width="1.4"/>
    ${Array.from({ length: beats }).map((_, i) => {
      const x = 12 + i * 34;
      const off = excluded.includes(i);
      return `<rect x="${x - 6}" y="4" width="12" height="62" fill="${off ? 'rgba(224,85,85,.28)' : 'transparent'}" stroke="${off ? '#e05555' : '#2a3a33'}" stroke-width="1" data-act="ecg-beat-${i}" data-el="ix-ecg-edit" style="cursor:pointer"/>`;
    }).join('')}
  </svg>`;
}

function hrSVG() {
  const pts = [66, 69, 71, 68, 67, 70, 72, 69, 68, 67, 69, 70];
  const W = 430, H = 152, pl = 26, pr = 8, pt = 12, pb = 20;
  const X = i => pl + i * (W - pl - pr) / (pts.length - 1);
  const Y = v => pt + (H - pt - pb) * (1 - (v - 30) / 60);
  const ticks = [30, 45, 60, 75, 90];
  const xl = [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [11, '10']];
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:152px;background:#070b0f;border:1px solid #2a3a44;border-radius:4px">
    ${ticks.map(t => `<line x1="${pl}" y1="${Y(t).toFixed(1)}" x2="${W - pr}" y2="${Y(t).toFixed(1)}" stroke="#1c2831" stroke-width="1"/><text x="${pl - 4}" y="${(Y(t) + 3).toFixed(1)}" fill="#7b8b98" font-size="8" text-anchor="end">${t}</text>`).join('')}
    ${xl.map(([i, t]) => `<line x1="${X(i).toFixed(1)}" y1="${pt}" x2="${X(i).toFixed(1)}" y2="${H - pb}" stroke="#131d24" stroke-width="1"/><text x="${X(i).toFixed(1)}" y="${H - 7}" fill="#7b8b98" font-size="8" text-anchor="middle">${t}</text>`).join('')}
    <polyline points="${pts.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="#3ce08a" stroke-width="1.4"/>
    ${pts.map((v, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="1.8" fill="#3ce08a"/>`).join('')}
    <text x="${pl + 4}" y="${pt + 8}" fill="#9fb0bc" font-size="8">HR(bpm)</text>
    <text x="${W - pr - 2}" y="${pt + 8}" fill="#9fb0bc" font-size="8" text-anchor="end">t(s)</text>
  </svg>`;
}

function ixCardiac() {
  // شاشة ECG Edit على INSTINX — من فيديو حسين «شرح ImageXact» الفريم 1:45 (والفريم 1:20)
  const N = m => `data-act="ix-note" data-note="${m}"`;
  const beats = 11;
  let wave = 'M0 46 ';
  for (let i = 0; i < beats; i++) {
    const x = 26 + i * 34;
    wave += `L${x - 10} 46 L${x - 6} 42 L${x - 3} 50 L${x + 1} 16 L${x + 5} 56 L${x + 9} 44 L${x + 16} 46 `;
  }
  return `<div class="cx-body ixecgbody">
    <div class="ixecg-row1">
      ${ixTopoAP('ix')}${ixTopoLAT('ix')}${ixAxial('ix')}
    </div>
    <div class="ixecg-row2">
      <div class="cx-panel ixecg-proto" data-el="ix-protocol-list">
        <div class="cx-h">Protocol List</div>
        <div class="ixecg-protoitem">Cardiac · Prospective CTA</div>
      </div>
      <div class="cx-panel ixecg-main" data-el="ix-ecg-edit">
        <div class="ixecg-h"><span>ECG Edit</span><span class="ixecg-prev">☑ Preview All</span></div>
        <div class="ixecg-flex">
          <div class="ixecg-rail">
            <span class="ixecg-tg on">R Wave</span>
            <span class="ixecg-all">All R waves</span>
            <span class="ixecg-ms">ms</span>
            <span class="ixecg-move" ${N('Move — الزرار على الشاشة (الفريم 1:45)، وسلوكه التفصيلي غير مقروء')}>Move</span>
            <span class="ixecg-legend"><i class="b"></i>Recon<i class="o"></i>Reject</span>
          </div>
          <div class="ixecg-wave">
            <svg viewBox="0 0 430 80" style="width:100%;height:80px;background:#0b0f13;border:1px solid #22303a;border-radius:3px">
              <rect x="228" y="4" width="22" height="72" fill="rgba(240,210,74,.35)" stroke="#f0d24a" stroke-width="1"/>
              <path d="${wave}" fill="none" stroke="#c8d34a" stroke-width="1.3"/>
              ${Array.from({ length: beats }).map((_, i) => `<line x1="${26 + i * 34}" y1="4" x2="${26 + i * 34}" y2="76" stroke="#22303a" stroke-width=".6"/>`).join('')}
              <rect x="248" y="60" width="4" height="14" fill="#23c7b8"/>
              <text x="4" y="78" fill="#7b8b98" font-size="6">5</text><text x="430" y="78" fill="#7b8b98" font-size="6" text-anchor="end">11</text>
            </svg>
          </div>
          <div class="ixecg-hr">
            <div class="ixecg-h"><span ${N('HR (bpm) — القايمة المنسدلة (الفريم 1:45)، وخياراتها التانية غير مقروءة')}>HR (bpm) ▾</span></div>
            <svg viewBox="0 0 120 80" style="width:100%;height:80px;background:#0b0f13;border:1px solid #22303a;border-radius:3px">
              ${[65, 60, 55].map((v, i) => `<line x1="16" y1="${10 + i * 28}" x2="114" y2="${10 + i * 28}" stroke="#1c2831"/><text x="13" y="${13 + i * 28}" fill="#7b8b98" font-size="6" text-anchor="end">${v}</text>`).join('')}
              <circle cx="82" cy="24" r="2" fill="#c8d34a"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
    <div class="ixecg-bar">
      <span class="f"><i>R-R Range</i><b>0 ms – 2000 ms</b></span>
      <span class="f"><i>Slice Position</i><b>-220.38 mm</b></span>
      <span class="f"><i>Recon position</i><b>1.11 sec</b></span>
      <span class="f"><i>Rel. Pitch</i><b>10ms</b></span>
      <span class="f"><i>Available Phase</i><b>680 – 803 ms</b></span>
      <span class="f"><i>Gating</i><b ${N('Gating — القايمة المنسدلة (الفريم 1:45)، وخياراتها التانية غير مقروءة')}>1 Beat ▾</b></span>
      <span class="f"><i>Cardiac Phase</i><b ${N('Cardiac Phase — القايمة (الفريم 1:45)، وخياراتها التانية غير مقروءة')}>CTA ▾</b></span>
      <span class="f"><i>Target</i><b ${N('Target — القايمة (الفريم 1:45)، وخياراتها التانية غير مقروءة')}>75 % ▾</b></span>
      <span class="ixecg-btns">
        <span class="cx-btn" style="flex-direction:row;padding:3px 10px;border-color:#23c7b8;color:#9ff0e7" data-act="ix-ecg-ref" data-el="ix-ecg-edit">Reference Recon</span>
        <span class="cx-btn" style="flex-direction:row;padding:3px 10px" data-act="ix-ecg-done" data-el="ix-ecg-edit">Done</span>
        <span class="cx-btn" style="flex-direction:row;padding:3px 10px" data-act="ix-ecg-cancel" data-el="ix-ecg-edit">Cancel</span>
      </span>
    </div>
    <div class="ixchainnote">الشاشة من فيديو «شرح ImageXact» — الفريم 1:45 (نفس الحقول في 1:20). أي خانة مش مقروءة مكتوب عليها كده.</div>
  </div>`;
}


function ixRecon() {
  // تاب Reconstruction على INSTINX — من فيديو «شرح ImageXact» الفريم 2:35 (نفس الجدول في 3:00)
  const N = m => `data-act="ix-note" data-note="${m}"`;
  const beat = 'M0 46 L22 46 L27 42 L30 50 L35 10 L40 56 L45 44 L54 46 L76 46 L81 42 L84 50 L89 10 L94 56 L99 44 L108 46';
  const rows = [
    { ic: 'img',  th: '5.000', iv: '5.000', dir: 'H-F', imgs: '0', ren: 'Average ▾', off: 1 },
    { ic: 'man',  th: '5.000', iv: '5.000', dir: 'A-P ▾', imgs: '0', ren: '↻', off: 1 },
    { ic: 'man',  th: '5.000', iv: '5.000', dir: 'R-L ▾', imgs: '0', ren: '↻', off: 1 },
    { ic: 'cube', th: '0.5 ▾', iv: '0.25 ▾', dir: 'H-F', imgs: '1', ren: '↻', off: 0 }
  ];
  const ic = k => k === 'img'
    ? `<svg viewBox="0 0 14 14" style="width:11px;height:11px"><ellipse cx="7" cy="7" rx="6" ry="4.4" fill="none" stroke="#9fb0bc" stroke-width="1.1"/><ellipse cx="7" cy="7" rx="2.2" ry="2.2" fill="#9fb0bc"/></svg>`
    : k === 'man'
    ? `<svg viewBox="0 0 14 14" style="width:11px;height:11px"><circle cx="7" cy="3.4" r="2.4" fill="#9fb0bc"/><path d="M2.4 13 q0 -5 4.6 -5 q4.6 0 4.6 5z" fill="#9fb0bc"/></svg>`
    : `<svg viewBox="0 0 14 14" style="width:11px;height:11px"><path d="M7 1.4 L12.4 4.2 L12.4 9.8 L7 12.6 L1.6 9.8 L1.6 4.2z" fill="none" stroke="#cfe6ff" stroke-width="1.1"/></svg>`;
  return `<div class="cx-body ixrecbody">
    <div class="ixrec-row1">
      ${ixTopoAP('rec')}${ixTopoLAT('rec')}${ixAxial('rec')}
    </div>
    <div class="ixrec-row2">
      <div class="cx-panel ixrec-card">
        <div class="cx-h">Cardiac Prospective CTA</div>
        <div class="ixrec-cardbody">
          <div class="ixrec-shape">
            <div class="ixrec-shape-h">Cardiac</div>
            <div class="ixrec-shape-m"><span class="ecg">〰</span><span class="vol">ECG Volume</span></div>
            <div class="ixrec-shape-t">1.379 s</div>
          </div>
          <div class="ixrec-graph">
            <div class="ixrec-ghead"><span>Prosp. CTA</span><span class="hb">♥ 60 bpm</span></div>
            <svg viewBox="0 0 240 84" style="width:100%;height:104px;background:#08100f;border:1px solid #22303a;border-radius:3px">
              <text x="3" y="9" fill="#7b8b98" font-size="6">mA</text>
              <rect x="150" y="6" width="22" height="64" fill="rgba(240,210,74,.30)" stroke="#f0d24a" stroke-width="1"/>
              <line x1="150" y1="6" x2="150" y2="70" stroke="#f0d24a" stroke-width=".7" stroke-dasharray="2 2"/>
              <line x1="172" y1="6" x2="172" y2="70" stroke="#f0d24a" stroke-width=".7" stroke-dasharray="2 2"/>
              <line x1="6" y1="70" x2="234" y2="70" stroke="#1c2831"/>
              <path d="${beat}" fill="none" stroke="#c8d34a" stroke-width="1.4"/>
              <text x="146" y="80" fill="#cfdae2" font-size="6.5" text-anchor="end">70</text>
              <text x="176" y="80" fill="#cfdae2" font-size="6.5">80</text>
              <text x="234" y="80" fill="#7b8b98" font-size="6" text-anchor="end">%</text>
            </svg>
            <div class="ixrec-gfoot"><span>Beat <b>1(Half)</b></span><span>120.00 <i>ms</i></span></div>
          </div>
        </div>
      </div>
      <div class="cx-panel ixrec-params">
        <div class="ixrec-tabs">
          <span class="on" data-act="ix-recon-ecg" data-el="ix-recon">ECG</span>
          <span data-act="ix-recon-acq" data-el="ix-recon">Acquisition List</span>
        </div>
        <div class="ixrec-grid">
          <div class="ixrec-mid">
            <div class="ixrec-preset on"><span class="ttl">Cardiac</span><span class="sub">AICE L2</span><span class="ic">⌁ ◉ ♟ ◇</span></div>
            <div class="ixrec-add" ${N('زرار + لإضافة بريسيت — الفريم 2:35، والقايمة مش معروضة')}>+</div>
            <div class="ixrec-f"><label>App. Type</label><b ${N('App. Type — الفريم 2:35، والخيارات التانية مش مقروءة')}>Cardiac CTA ▾</b></div>
            <div class="ixrec-f"><label>Kernel</label><b ${N('Kernel — الفريم 2:35، والخيارات التانية مش مقروءة')}>Cardiac ▾</b></div>
            <div class="ixrec-f"><label>Noise Reduction</label><b ${N('Noise Reduction — الفريم 2:35، والخيارات التانية مش مقروءة')}>AICE</b></div>
            <div class="ixrec-f"><label>Level</label><span class="ixrec-lvl"><span class="trk"><i></i></span><span class="num">1 2 3 4 5</span><span class="max">Max</span></span></div>
            <div class="ixrec-det" ${N('Details — مطوية في الفريم 2:35، ومحتواها مش معروض')}>▾ Details</div>
            <div class="ixrec-f"><label>Mode</label><b ${N('Mode — الفريم 2:35، والخيارات التانية مش مقروءة')}>HALF</b></div>
            <div class="ixrec-f"><label>SEMAR</label><b ${N('SEMAR — الفريم 2:35، والخيارات التانية مش مقروءة')}>OFF</b></div>
            <div class="ixrec-f"><label>Gating</label><b ${N('Gating — الفريم 2:35، والخيارات التانية مش مقروءة')}>1 Beat</b></div>
          </div>
          <div class="ixrec-table">
            <div class="ixrec-tr hd">
              <span class="c-ic"></span><span class="c">Thickness<i>(mm)</i></span><span class="c">Interval<i>(mm)</i></span><span class="c">Direction</span><span class="c">Images</span><span class="c">Rendering</span><span class="c wide">Series Description</span>
            </div>
            ${rows.map(r => `<div class="ixrec-tr${r.off ? ' off' : ''}">
              <span class="c-ic">${ic(r.ic)}</span>
              <span class="c"><b>${r.th}</b></span>
              <span class="c"><b>${r.iv}</b></span>
              <span class="c">${r.dir}</span>
              <span class="c">${r.imgs}</span>
              <span class="c">${r.ren}</span>
              <span class="c wide">${r.off ? '' : ''}</span>
            </div>`).join('')}
          </div>
        </div>
        <div class="ixrec-bar">
          <span class="f"><i>Cardiac Phase</i><b ${N('Cardiac Phase — الفريم 2:35، والخيارات التانية مش مقروءة')}>CTA ▾</b></span>
          <span class="f"><i>Target</i><b ${N('Target — الفريم 2:35، والخيارات التانية مش مقروءة')}>680 ms ▾</b></span>
          <span class="cx-btn" style="flex-direction:row;padding:3px 12px;background:#1f6fa8;border-color:#3f9ad6;color:#eaf6ff" data-act="ix-recon-go" data-el="ix-recon">Reconstruction</span>
        </div>
      </div>
    </div>
    <div class="ixchainnote">تاب Reconstruction من فيديو «شرح ImageXact» — الفريم 2:35 (نفس الجدول في 3:00). الصفوف التلاتة الأولانية رمادية في الفريم، والمفعّل هو الرابع 0.5 / 0.25 / H-F. أي خانة مش مقروءة مكتوب عليها كده.<br>نفس التاب في الفريم 0:44 بيعرض حالة تانية لأن الأكيوزيشن المختار هو SURE Start مش Cardiac: <b>App. Type Dynamic · Kernel Cardiac Sharp · Noise Reduction AIDR 3D · Mode FULL · Time Interval 0.24 s · Start Time 0.00 s · End Time 0.64 s</b>. والشاشة اللي عندك فوق هي حالة Cardiac CTA من 2:35.<br>تاب <b>ECG</b> جوّه التاب ده بيفتح شاشة ECG Edit نفسها (الفريم 1:00).</div>
  </div>`;
}

function ixTrainSummary() {
  const done = S.progress.train || {};
  const all = [...ECG_CASES, ...IX_CASES];
  const res = all.map(c => ({ c, r: done[c.id] }));
  const passed = res.filter(x => x.r && x.r.pass).length;
  const crit = res.filter(x => x.r && x.r.critical).length;
  const failed = res.filter(x => x.r && !x.r.pass && !x.r.critical).length;
  const notDone = res.filter(x => !x.r).length;
  const totalMs = res.reduce((a, x) => a + (x.r ? x.r.ms : 0), 0);
  const review = res.filter(x => x.r && !x.r.pass);
  const st = (r) => !r ? ['لسه ما اتعملش', '#8fa0ad'] : r.critical ? ['خطأ حرج', '#e05555'] : r.pass ? ['نجح', '#3ce08a'] : ['فشل', '#f0b429'];
  return `<div class="cx-body" style="padding:8px;flex-direction:column;gap:6px;min-height:0">
    <div style="display:flex;align-items:center;gap:6px"><div class="cx-h" style="flex:1">ملخص النتيجة — تمارين القلب</div>
      <span class="cx-btn" style="flex-direction:row;padding:3px 8px" data-act="train-summary-close">✕</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">
      <div class="cx-panel" style="flex:1;min-width:88px;padding:5px 7px"><div class="cx-h">نجح</div><div style="font-size:16px;color:#3ce08a">${passed} / ${all.length}</div></div>
      <div class="cx-panel" style="flex:1;min-width:88px;padding:5px 7px"><div class="cx-h">أخطاء حرجة</div><div style="font-size:16px;color:${crit ? '#e05555' : '#cfe6e2'}">${crit}</div></div>
      <div class="cx-panel" style="flex:1;min-width:88px;padding:5px 7px"><div class="cx-h">الوقت الكلي</div><div style="font-size:16px;color:#cfe6e2"><bdi dir="ltr">${Math.round(totalMs / 1000)}s</bdi></div></div>
    </div>
    <div class="cx-panel" style="padding:5px 7px">
      <div class="cx-h">تمرين ورا تمرين</div>
      ${res.map(({ c, r }) => { const [lbl, col] = st(r); return `<div style="display:flex;gap:6px;align-items:baseline;font-size:9px;padding:2px 0;border-bottom:1px solid #1b2831">
        <span style="flex:1;color:#cfe6e2">${c.n}</span>
        <span style="color:${col};font-size:8.5px">${lbl}</span>
        <span style="color:#8fa0ad;font-size:8px;min-width:34px;text-align:left"><bdi dir="ltr">${r ? Math.round(r.ms / 1000) + 's' : '—'}</bdi></span>
        <span style="color:#8fa0ad;font-size:8px;min-width:26px;text-align:left">${r && r.tries ? '×' + r.tries : ''}</span></div>`; }).join('')}
    </div>
    ${review.length ? `<div class="cx-panel" style="padding:5px 7px;border-color:#f0b429">
      <div class="cx-h" style="color:#f6d98a">محتاج تراجعه</div>
      ${review.map(({ c, r }) => `<div dir="rtl" style="font-size:9px;color:#cfe6e2;margin-bottom:4px"><b>${c.n}</b> — ${r.critical ? 'خطأ حرج. ' : ''}${c.keep}<br><span style="color:#8fa0ad">${c.why}</span></div>`).join('')}
    </div>` : `<div class="cx-panel" style="padding:5px 7px;border-color:#3ce08a"><div dir="rtl" style="font-size:9px;color:#7ee2b8">مفيش حاجة محتاجة مراجعة — كل التمارين اللي عملتها قراراتها صح.</div></div>`}
    <div style="font-size:8px;color:#8fa0ad">${notDone ? `فاضل ${notDone} تمرين ما اتعملوش. ` : ''}${failed ? `${failed} فشل بدون خطأ حرج. ` : ''}النتايج محفوظة على جهازك.</div>
    <div style="display:flex;gap:6px;margin-top:2px">
      <span class="cx-btn" style="flex:1;flex-direction:row;padding:5px" data-act="train-summary-close">كل التمارين</span>
      <span class="cx-btn" style="flex:1;flex-direction:row;padding:5px" data-act="train-close">رجوع للكونسول</span>
    </div>
  </div>`;
}

function ixTrain() {
  const t = S.train;
  if (t.summary) return ixTrainSummary();
  const done = S.progress.train || {};
  const row = (id, pass, crit, ms) => done[id] ? `<span style="font-size:8px;color:${crit ? '#e05555' : (pass ? '#3ce08a' : '#f0b429')}">${crit ? 'خطأ حرج' : (pass ? 'نجح' : 'فشل')} · <bdi dir="ltr">${Math.round(ms / 1000)}s</bdi></span>` : '';
  if (!t.caseId) {
    return `<div class="cx-body" style="padding:8px;flex-direction:column;gap:6px;min-height:0">
      <div class="cx-h">تمارين ECG Editing — اختار سيناريو</div>
      ${ECG_CASES.map(c => `<div class="proto" data-act="train-case-${c.id}" data-el="ix-ecg-edit" style="text-align:right;align-items:flex-start">
        <span class="pi">❤</span><span style="flex:1"><b>${c.n}</b><br><span style="color:#8fa0ad;font-size:8px">معدل ${c.rate}/د · R-R ${c.rr}${c.mode ? ' · اختيار وضع الاستحواذ' : ''}</span></span>${row(c.id, ...(done[c.id] ? [done[c.id].pass, done[c.id].critical, done[c.id].ms] : [0, 0, 0]))}</div>`).join('')}
      <div class="cx-h" style="margin-top:4px">تمارين ImageXact — اختار أفضل طور</div>
      ${IX_CASES.map(c => `<div class="proto" data-act="train-case-${c.id}" data-el="ix-phasexact" style="text-align:right;align-items:flex-start">
        <span class="pi">🖼</span><span style="flex:1"><b>${c.n}</b><br><span style="color:#8fa0ad;font-size:8px">${c.slice}</span></span>${row(c.id, ...(done[c.id] ? [done[c.id].pass, done[c.id].critical, done[c.id].ms] : [0, 0, 0]))}</div>`).join('')}
      <div style="font-size:8px;color:#8fa0ad;margin-top:2px">المصدر: ${SRC.guide} · ${SRC.video}</div>
      <div style="display:flex;gap:6px;margin-top:2px">
        <span class="cx-btn" style="flex:1;flex-direction:row;padding:5px 10px" data-act="train-close">رجوع للكونسول</span>
        <span class="cx-btn" style="flex:1;flex-direction:row;padding:5px 10px;border-color:#23c7b8;color:#9ff0e7" data-act="train-summary">ملخص النتيجة</span>
      </div>
    </div>`;
  }
  const ecg = ECG_CASES.find(c => c.id === t.caseId);
  const ix = IX_CASES.find(c => c.id === t.caseId);
  const res = t.result;
  const resBox = res ? `<div class="cx-panel" style="border-color:${res.critical ? '#e05555' : (res.pass ? '#3ce08a' : '#f0b429')}">
      <div class="cx-h" style="color:${res.critical ? '#ff8b8b' : (res.pass ? '#7ee2b8' : '#f6d98a')}">${res.critical ? 'خطأ حرج' : (res.pass ? 'قرار صح ✓' : 'مش دقيق')} · <bdi dir="ltr">${Math.round(res.ms / 1000)}s</bdi></div>
      <div dir="rtl" style="font-size:9.5px;line-height:1.5;color:#cfe6e2">${res.text}</div>
      <div style="font-size:8px;color:#8fa0ad;margin-top:4px">${res.src}</div>
      <div style="display:flex;gap:6px;margin-top:5px">
        <span class="cx-btn" style="flex:1;flex-direction:row;padding:4px" data-act="train-retry">جرّب تاني</span>
        <span class="cx-btn" style="flex:1;flex-direction:row;padding:4px" data-act="train-exit">كل التمارين</span>
        <span class="cx-btn" style="flex:1;flex-direction:row;padding:4px" data-act="train-summary">ملخص النتيجة</span>
      </div></div>` : '';
  if (ecg) {
    const ex = t.excluded || [];
    return `<div class="cx-body" style="padding:8px;flex-direction:column;gap:6px;min-height:0">
      <div style="display:flex;align-items:center;gap:6px"><div class="cx-h" style="flex:1">${ecg.n} · معدل ${ecg.rate}/د · R-R ${ecg.rr}</div>
        <span class="cx-btn" style="flex-direction:row;padding:3px 8px" data-act="train-exit">✕</span></div>
      <div dir="rtl" style="font-size:9px;color:#cfe6e2;line-height:1.45">${ecg.goal}</div>
      ${ecgTrainSVG(ecg, ex)}
      <div style="font-size:8.5px;color:#8fa0ad"><bdi dir="ltr">Beats kept: <b style="color:#23c7b8">${12 - ex.length} / 12</b></bdi> · المستبعد: <bdi dir="ltr" style="color:#e05555">${ex.length ? ex.map(i => i + 1).join(', ') : '—'}</bdi></div>
      <div class="cx-panel" style="padding:5px 7px">
        <div class="cx-h">${ecg.mode ? 'اختار وضع الاستحواذ' : 'اختار الطور'}</div>
        ${(ecg.mode ? ecg.modes : [['pro-cta', 'Prospective CTA (70%)'], ['cfa', 'CFA — 10 phases 0–90%'], ['phasexact', 'PhaseXact — Best Phase']]).map(([v, l]) =>
          `<label style="display:block;font-size:9.5px;margin:2px 0"><input type="radio" name="tphase" ${(ecg.mode ? t.mode : t.phase) === v ? 'checked' : ''} data-act="train-${ecg.mode ? 'mode' : 'phase'}-${v}"> ${l}</label>`).join('')}
      </div>
      <div style="display:flex;gap:6px">
        <span class="cx-btn" style="flex:1;flex-direction:row;padding:5px;${res ? 'opacity:.5' : ''}" data-act="train-submit">سلّم القرار</span>
      </div>
      ${resBox}
    </div>`;
  }
  if (ix) {
    return `<div class="cx-body" style="padding:8px;flex-direction:column;gap:6px;min-height:0">
      <div style="display:flex;align-items:center;gap:6px"><div class="cx-h" style="flex:1">${ix.n} <bdi dir="ltr" style="color:#8fa0ad">${ix.nEn || ''}</bdi></div>
        <span class="cx-btn" style="flex-direction:row;padding:3px 8px" data-act="train-exit">✕</span></div>
      <div dir="rtl" style="font-size:9px;color:#cfe6e2">الشريحة: ${ix.slice} — اضغط على الطور اللي الشريان فيه أحدّ.</div>
      <div dir="rtl" style="font-size:8px;color:#f0b429">الصور هنا توضيحية صناعية (مش صور مريض) — المطلوب منك المقارنة والسبب، مش تشخيص.</div>
      <div style="display:grid;grid-template-columns:${ix.phases.length > 2 ? '1fr 1fr' : '1fr 1fr'};gap:6px">
        ${ix.phases.map(p => `<div data-act="train-ixpick-${p.p}" data-el="ix-phasexact" style="cursor:pointer;border:1px solid ${t.ixPick === p.p ? '#23c7b8' : '#23323c'};border-radius:7px;padding:3px;background:${t.ixPick === p.p ? 'rgba(35,199,184,.10)' : 'transparent'}">
          ${ixPhaseThumb(p, ix.phases.length <= 2)}
          <div style="font-size:8px;color:#8fa0ad;margin-top:2px;line-height:1.3"><b style="color:${t.ixPick === p.p ? '#23c7b8' : '#cfe6e2'}"><bdi dir="ltr">${p.p}</bdi></b> — ${p.motion}</div></div>`).join('')}
      </div>
      <span class="cx-btn" style="flex-direction:row;padding:5px" data-act="train-submit">سلّم القرار</span>
      ${resBox}
    </div>`;
  }
  return '<div class="cx-body" style="padding:8px;min-height:0"><div class="cx-h">حالة مش موجودة</div></div>';
}

export function renderINSTINX() {
  const st = S.ix;
  const steps = ['Back', 'Registration', 'Protocol', 'Scan', 'Review', 'Finish', 'Next'];
  const cur = { registration: 1, protocol: 2, scan: 3, review: 4, cardiac: 4, recon: 4, ecgtrain: 4, finish: 5 }[st.step] ?? 1;
  return `<div class="console instinx" data-console="instinx">
    <div class="cx-top">
      <span class="cx-btn" style="padding:3px 6px" data-el="ix-workflow" data-act="ix-home">⌂</span>
      <span class="tab on" data-el="ix-workflow">Scan</span>
      <span class="tab" data-el="ix-apps" data-act="ix-apps">Apps</span>
      <span class="clock">${CLOCK}</span>
    </div>
    ${st.step === 'registration' ? ixRegistration() : ''}
    ${st.step === 'protocol' ? ixProtocol() : ''}
    ${st.step === 'scan' ? ixScan() : ''}
    ${st.step === 'review' ? ixReview() : ''}
    ${st.step === 'cardiac' ? ixCardiac() : ''}
    ${st.step === 'recon' ? ixRecon() : ''}
    ${st.step === 'ecgtrain' ? ixTrain() : ''}
    ${st.step === 'finish' ? ixFinish() : ''}
    <div class="cx-steps">
      ${steps.map((s, i) => `<div class="s ${i === cur ? 'on' : (i < cur ? 'done' : '')}" data-act="${i === 0 ? 'ix-back' : (i === 6 ? 'ix-next' : 'ix-goto-' + s.toLowerCase())}">${s}</div>`).join('')}
    </div>
    ${st.orderOpen ? ixOrderModal() : ''}
  </div>`;
}

function ixRegistration() {
  const st = S.ix;
  return `<div class="cx-body" style="flex-direction:column;padding:8px;gap:6px">
    <div style="display:flex;gap:6px;align-items:center">
      <span class="cx-btn" style="flex-direction:row;gap:5px;padding:5px 8px" data-el="ix-images-table">▤ Images <b style="color:#23c7b8">23%</b> ▾</span>
      <input class="inp" style="max-width:150px;padding:4px 8px" placeholder="Search" data-el="ix-images-table">
      <span style="margin-left:auto"></span>
      <span class="cx-btn" style="flex-direction:row;padding:5px 10px" data-el="ix-order-info" data-act="ix-new-patient">+ New Patient</span>
    </div>
    <div class="tblwrap" style="max-height:280px;overflow-y:auto">
      <table class="cx-table">
        <thead><tr><th>Patient's Name</th><th>Patient ID</th><th>Gender</th><th>Date of Birth</th><th>Study Date</th><th>Organ</th><th>Images</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
        ${st.patients.map((p, i) => `<tr class="${st.selected === i ? 'sel' : ''}" data-act="ix-select-${i}" data-el="ix-images-table">
          <td>${esc(p.name)}</td><td>${esc(p.pid)}</td><td>${esc(p.sex)}</td><td>${esc(p.dob || '—')}</td>
          <td>${esc(p.study)}</td><td>${esc(p.organ || '—')}</td><td>${p.imgs}</td><td>🔒</td>
          <td data-el="ix-actions" data-act="ix-actions-${i}">✎ ⇄ 🔒</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div style="display:flex;justify-content:flex-end">
      <span class="cx-btn" style="flex-direction:row;padding:7px 22px;background:#178f86;border-color:#23c7b8;color:#eafffb" data-el="ix-load" data-act="ix-load">Load ›</span>
    </div>
  </div>`;
}

function ixOrderModal() {
  const p = S.ix.patient;
  return `<div class="modal-cx">
    <div class="box">
      <h4>Order Information <span style="float:right;color:#8fa0ad">✕</span></h4>
      <div class="bd">
        <div class="cx-h" data-el="ix-order-info">Patient Information</div>
        <div class="fgrid">
          <div class="full"><label>Patient ID <span class="req">*</span></label><input class="inp" data-field="pid" value="${esc(p.pid)}" placeholder="123456"></div>
          <div><label>Family Name <span class="req">*</span></label><input class="inp" data-field="family" value="${esc(p.family)}"></div>
          <div><label>Given Name <span class="req">*</span></label><input class="inp" data-field="given" value="${esc(p.given)}"></div>
          <div><label>Middle Name</label><input class="inp" data-field="middle" value="${esc(p.middle)}"></div>
          <div><label>Accession No.</label><input class="inp" data-field="accession" value="${esc(p.accession)}"></div>
          <div><label>Date of Birth</label><input class="inp" data-field="dob" placeholder="DD MMM YYYY" value="${esc(p.dob)}"></div>
          <div><label>Gender</label><input class="inp" data-field="sex" value="${esc(p.sex)}"></div>
          <div><label>Height (cm)</label><input class="inp" data-field="height" placeholder="cm"></div>
          <div><label>Weight (kg)</label><input class="inp" data-field="weight" value="${esc(p.weight)}" placeholder="kg"></div>
        </div>
        <div style="margin-top:8px;font-size:8.5px;color:#8fa0ad"><span class="req">*</span> Mandatory Item</div>
      </div>
      <div class="ft">
        <span class="cx-btn" style="flex-direction:row;padding:5px 14px" data-act="ix-cancel-order">Cancel</span>
        <span class="cx-btn" style="flex-direction:row;padding:5px 16px;background:#178f86;border-color:#23c7b8;color:#eafffb" data-el="ix-order-info" data-act="ix-save-order">Save</span>
      </div>
    </div>
  </div>`;
}

const CARD_PARAMS = {
  'cardiac-pro-cta': [['SUREExposure SD', '33'], ['Max mA', '580'], ['Min mA', '40'], ['kV', 'lowest w/o mA max'], ['SUREStart', '180 HU'], ['D-FOV', '200 – 220 mm'], ['Scan delay', '2 s']],
  'cardiac-cta-cfa': [['SUREExposure SD', '33'], ['Max / Min mA', '580 / 40'], ['SUREStart', '180 HU'], ['D-FOV', '200 – 220 mm'], ['CFA recon', '10 phases 0–90%'], ['CFA slice', '1 mm / 1 mm'], ['Scan delay', '2 s']],
  'calcium-score': [['SUREExposure SD', '55'], ['SURE|Q', 'Cardiac Ca Score'], ['Max / Min mA', '580 / 40'], ['Slice', '0.5 mm + 3/3 mm'], ['D-FOV', '200 – 220 mm'], ['Phase', 'auto from breath exercise']],
  'bypass-cta': [['Scan mode', 'Wide volume'], ['Volumes', '2 or more'], ['SUREStart', '180 HU (aortic arch)'], ['Contrast', '(scan time + 10) × flow rate'], ['Saline', '50 mL @ 4–5 mL/s'], ['D-FOV', '200 – 220 mm']]
};

function ixProtocol() {
  const st = S.ix;
  const list = st.region ? IX_PROTOCOLS : IX_PROTOCOLS;
  return `<div class="cx-body" style="padding:8px;gap:8px;align-items:flex-start">
    <div style="width:78px;flex:0 0 auto">
      <div class="cx-h">User ▾</div>
      <div class="bodygraphic" data-el="ix-body-region">
        ${IX_REGIONS.map(r => `<div class="band ${st.region === r ? 'on' : ''}" data-act="ix-region-${r.toLowerCase()}" data-el="ix-body-region">${r}</div>`).join('')}
      </div>
    </div>
    <div style="flex:1;min-width:0">
      <div class="cx-h">Protocols ${st.region ? '· ' + st.region : ''}</div>
      <div class="proto-grid" data-el="ix-protocol-grid">
        ${list.map(p => `<div class="proto ${st.protocol === p.id ? 'on' : ''}" data-act="ix-proto-${p.id}" data-el="ix-protocol-grid">
          <span class="pi">${p.ic}</span><span>${p.n}</span></div>`).join('')}
      </div>
    </div>
    <div style="flex:1 0 100%;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end;padding-top:2px">
      <div class="cx-field" style="margin:0;min-width:120px;max-width:47%"><label>FF</label><span class="val hi" data-act="ix-ff" data-el="ix-orientation">${st.ff === 'FF' ? 'Feet First' : 'Head First'}</span></div>
      <div class="cx-field" style="margin:0;min-width:104px;max-width:47%"><label>SU</label><span class="val hi" data-act="ix-pos" data-el="ix-orientation">${st.pos === 'SU' ? 'Supine' : 'Prone'}</span></div>
      
    </div>
  </div>
  <div style="padding:0 8px 8px">
    <div class="cx-panel">
      <div class="cx-h">${st.protocol ? IX_PROTOCOLS.find(p => p.id === st.protocol).n : 'No protocol selected'}</div>
      ${CARD_PARAMS[st.protocol] ? `<div class="chipstrip" data-el="ix-cardiac-params">
        ${CARD_PARAMS[st.protocol].map(([k, v]) => `<span class="chip"><b>${k}</b> ${v}</span>`).join('')}
      </div>` : ''}
      <div class="chain" data-el="ix-acq-chain">
        ${chainFor(st.protocol).map((a, i) => `<div class="acq" data-act="ix-acq-${i}" data-el="ix-acq-chain"><b>${a.n}</b><span>${a.t}</span></div>${i < chainFor(st.protocol).length - 1 ? '<div class="link">⇄</div>' : ''}`).join('') || '<span style="color:#8fa0ad;font-size:9px">اختار بروتوكول من الشبكة فوق</span>'}
      </div>

    </div>
  </div>`;
}

/* ---------- شاشة الـScan في INSTINX: من فيديو حسين «فحوصات القلب» ---------- */
function ixImgPanel(h, body, foot) {
  return `<div class="iximg" data-el="ix-img-panel">
    <div class="iximg-h">${h}</div>
    <div class="iximg-b">${body}</div>
    ${foot ? `<div class="iximg-f">${foot}</div>` : ''}
  </div>`;
}

const IX_PANEL = {
  scan: { date: '2024.08.14 15:14:27.560', ax: '3D Land · Se/Fr غير مقروء · CMSE Aquilion ONE', axf: 'Thick 1.000mm · Pos -243.0mm · W/L 400/40' },
  ix:   { date: '2024.08.14 15:08:06.074', ax: '3D Land · Se 5 · Fr 30320 · CMSE Aquilion ONE', axf: 'Thick 0.500mm · Pos -228.375mm · W/L 600/60' },
  rec:  { date: '2024.08.14 15:11:04.481', ax: '3D Land · Se 22 · Fr 011304 · CMSE Aquilion ONE', axf: 'Thick 0.500mm · Pos -228.75mm · W/L 600/60' }
};

function ixTopoAP(v = 'scan') {
  return ixImgPanel('Cardiac Test · ID: 123456 · ' + IX_PANEL[v].date,
    `<svg viewBox="0 0 120 150" style="width:100%;height:100%">
      <rect x="34" y="6" width="52" height="138" rx="20" fill="#0d1216" stroke="#22303a"/>
      <ellipse cx="60" cy="34" rx="20" ry="24" fill="#1b2830"/>
      <path d="M44 60 q16 -8 32 0 l6 44 q-22 10 -44 0z" fill="#1b2830"/>
      <path d="M50 66 q10 -4 20 0 l3 30 q-13 6 -26 0z" fill="#24333d"/>
      <rect x="36" y="40" width="48" height="46" fill="none" stroke="#f0d24a" stroke-width="1.2"/>
      <text x="60" y="39" fill="#f0d24a" font-size="5" text-anchor="middle">197.0</text>
      <text x="92" y="66" fill="#f0d24a" font-size="5">165.0 mm</text>
      <text x="4" y="70" fill="#8fa0ad" font-size="6">R</text><text x="112" y="70" fill="#8fa0ad" font-size="6">L</text>
      <text x="60" y="148" fill="#8fa0ad" font-size="6" text-anchor="middle">F</text>
    </svg>`, 'W/L 180/120');
}

function ixTopoLAT(v = 'scan') {
  return ixImgPanel('Cardiac Test · ID: 123456 · ' + IX_PANEL[v].date,
    `<svg viewBox="0 0 120 150" style="width:100%;height:100%">
      <rect x="30" y="6" width="60" height="138" rx="24" fill="#0d1216" stroke="#22303a"/>
      <path d="M46 40 q14 -14 28 0 l4 60 q-18 8 -36 0z" fill="#1b2830"/>
      <path d="M52 52 q8 6 16 0 l2 34 q-10 4 -20 0z" fill="#24333d"/>
      <rect x="38" y="42" width="44" height="48" fill="none" stroke="#f0d24a" stroke-width="1.2"/>
      <text x="60" y="41" fill="#f0d24a" font-size="5" text-anchor="middle">-147.0</text>
      <text x="84" y="68" fill="#f0d24a" font-size="5">0.0°</text>
      <text x="60" y="100" fill="#f0d24a" font-size="5" text-anchor="middle">-307.0 mm</text>
      <text x="4" y="70" fill="#8fa0ad" font-size="6">A</text><text x="112" y="70" fill="#8fa0ad" font-size="6">P</text>
    </svg>`, 'W/L 320/150');
}

function ixAxial(v = 'scan') {
  return ixImgPanel(IX_PANEL[v].ax,
    `<svg viewBox="0 0 130 130" style="width:100%;height:100%">
      <ellipse cx="65" cy="64" rx="52" ry="44" fill="#c9d4da"/>
      <ellipse cx="65" cy="64" rx="48" ry="40" fill="#7e8d97"/>
      <ellipse cx="66" cy="72" rx="26" ry="18" fill="#5a6771"/>
      <path d="M60 100 l10 0 4 10 -18 0z" fill="#e8eef2"/>
      <circle cx="46" cy="52" r="6" fill="#9aa8b2"/>
      <circle cx="84" cy="52" r="6" fill="#9aa8b2"/>
      <circle cx="80" cy="64" r="7" fill="none" stroke="#23c7b8" stroke-width="1.4"/>
      <text x="80" y="66" fill="#23c7b8" font-size="5" text-anchor="middle">180 HU</text>
      <path d="M18 20 l0 20 M14 26 l4 -6 4 6" stroke="#f0d24a" stroke-width="1.2" fill="none"/>
      <text x="6" y="16" fill="#8fa0ad" font-size="5">2D</text>
    </svg>`, IX_PANEL[v].axf);
}

function ixEcgWin() {
  const beats = 5; let d = 'M0 40 ';
  for (let i = 0; i < beats; i++) {
    const x = 22 + i * 62;
    d += `L${x - 12} 40 L${x - 6} 36 L${x - 2} 46 L${x + 3} 8 L${x + 8} 52 L${x + 14} 38 L${x + 22} 40 `;
  }
  return `<div class="ixecg" data-el="ix-ecg-window">
    <div class="ixecg-h"><span class="sel">Prop. CTA ▾</span><span class="bpm">♥ 60 bpm</span></div>
    <svg viewBox="0 0 330 96" style="width:100%;height:96px;background:#070b0f;border:1px solid #2a3a44;border-radius:3px">
      <rect x="176" y="6" width="52" height="84" fill="rgba(240,210,74,.22)" stroke="#f0d24a" stroke-width="1"/>
      <text x="202" y="18" fill="#f0d24a" font-size="7" text-anchor="middle">70 – 80</text>
      <path d="${d}" fill="none" stroke="#3ce08a" stroke-width="1.4"/>
    </svg>
    <div class="ixecg-r"><span>Phase <b class="sel">Auto ▾</b></span><span>Beat <b class="sel">1(Half) ▾</b></span><span>120.00 <small>ms</small></span></div>
    <div class="ixecg-a"><span class="cx-btn on" style="flex-direction:row;padding:3px 10px">Stop</span><span class="cx-btn" style="flex-direction:row;padding:3px 10px">Next</span></div>
  </div>`;
}

function ixSurePanel() {
  return `<div class="ixsure" data-el="ix-surestart">
    <div class="ixsure-h"><span>HU</span><span>Remaining / Scan Time <b>23 s</b></span></div>
    <svg viewBox="0 0 300 120" style="width:100%;height:118px;background:#070b0f;border:1px solid #2a3a44;border-radius:3px">
      ${[0, 100, 200, 300, 400].map((v, i) => `<line x1="26" y1="${108 - i * 22}" x2="292" y2="${108 - i * 22}" stroke="#1c2831"/><text x="22" y="${111 - i * 22}" fill="#7b8b98" font-size="6" text-anchor="end">${v - 100}</text>`).join('')}
      <line x1="26" y1="${108 - 22 * ((180 + 100) / 100)}" x2="292" y2="${108 - 22 * ((180 + 100) / 100)}" stroke="#3ce08a" stroke-width="1.2"/>
      <line x1="34" y1="12" x2="34" y2="108" stroke="#f0d24a" stroke-width="2"/>
      <text x="38" y="14" fill="#f0d24a" font-size="6">0</text>
      ${[0, 5, 10, 15, 20, 25].map((t, i) => `<text x="${26 + i * 53}" y="118" fill="#7b8b98" font-size="6" text-anchor="middle">${t}</text>`).join('')}
    </svg>
    <div class="ixsure-f">ROI 1 · <b>180 HU</b> · Auto</div>
  </div>`;
}

function ixScan() {
  const st = S.ix;
  const ch = chainFor(st.protocol);
  const acq = ch[st.acq] || ch[0];
  const cardiac = acq && acq.cardiac;
  return `<div class="cx-body" style="padding:6px;gap:6px;align-items:stretch;flex-direction:column">
    <div class="ixscan-top">
      <div class="ixscan-imgs">
        ${ixTopoAP('scan')}${ixTopoLAT('scan')}${ixAxial('scan')}
        ${cardiac ? ixEcgWin() : (acq && acq.sure ? ixSurePanel() : '')}
      </div>
      <div class="ixscan-side">
        <div class="cx-panel" data-el="ix-scan-params">
          <div class="cx-h">Scan · ${acq ? acq.n : '—'}</div>
          <div class="cx-field"><label>mm x</label><span class="val">0.5 mm x 8</span></div>
          <div class="cx-field"><label>Rot</label><span class="val">25.2 s</span></div>
          <div class="cx-field"><label>kV</label><span class="val dim">100</span></div>
          <div class="cx-field"><label>mA</label><span class="val">50</span></div>
          <div class="cx-field"><label>s/r</label><span class="val">0.24 s/r</span></div>
          <div class="cx-field"><label>CTDIvol</label><span class="val hi">43.9 mGy</span></div>
          <div class="cx-field"><label>DLP</label><span class="val hi">17.5 mGy·cm</span></div>
          <div class="cx-field"><label>SSDE</label><span class="val hi">73.9 mGy</span></div>
          <div class="cx-field"><label>Dov</label><span class="val">214 cm</span></div>
          <div class="cx-field"><label>Z-Axis Eff</label><span class="val">25.6 %</span></div>
        </div>
        <div class="cx-panel" data-el="ix-roi-settings">
          <div class="cx-h">ROI Settings</div>
          <div class="cx-field"><label>ROI</label><span class="val">1 ROI ▾</span></div>
          <div class="cx-field"><label>Intermittent</label><span class="val">☑</span></div>
          <div class="cx-field"><label>Interval</label><span class="val">10 s</span></div>
          <div class="cx-field"><label>Threshold ROI</label><span class="val">180 HU</span></div>
          <div class="cx-field"><label>Mode</label><span class="val">Auto ● Manual</span></div>
          <div class="cx-field"><label>Voice Timing</label><span class="val">☑ ROI 1 · 180 HU</span></div>
        </div>
        <div class="cx-panel" data-el="ix-recon-panel">
          <div class="cx-h">Reconstruction</div>
          <div class="cx-field"><label>Cardiac</label><span class="val">ACEI2</span></div>
          <div class="cx-field"><label>Cardiac</label><span class="val">PIDE I2</span></div>
        </div>
      </div>
    </div>
    <div class="chain" data-el="ix-acq-chain">
      ${ch.map((a, i) => `<div class="acq ${i === st.acq ? 'on' : ''}" data-act="ix-acq-${i}" data-el="ix-acq-chain"><b>${a.n}</b><span>${a.tScan || a.t}</span></div>${i < ch.length - 1 ? '<div class="link">⇄</div>' : ''}`).join('')}
    </div>
    <div class="ixchainnote">أوقات الخطوات: صفحة البروتوكول من الفريم 0:40 — صفحة الـScan من الفريم 1:00 (الرقم بيتحدّث).</div>
    <div class="ixstatus">
      <span data-el="ix-dose-bar" data-act="read-dose">Cum. CTDIvol <b>48.9</b> (mGy) · Total DLP <b>103.0</b> (mGy·cm)</span>
      <span class="ixhr">♥ 59</span>
      <svg viewBox="0 0 320 26" style="flex:1;height:26px">
        <path d="${Array.from({ length: 10 }).map((_, i) => { const x = 10 + i * 30; return `M${x} 13 L${x + 8} 13 L${x + 11} 5 L${x + 14} 21 L${x + 17} 13 L${x + 24} 13`; }).join(' ')}" fill="none" stroke="#3ce08a" stroke-width="1.2"/>
      </svg>
      <span class="cx-btn" style="flex-direction:row;padding:5px 14px;${st.confirmed ? 'background:#178f86;border-color:#23c7b8;color:#eafffb' : ''}" data-el="ix-confirm" data-act="ix-confirm">${acq && acq.sure ? 'Skip' : 'Confirm'}</span>
    </div>
    <div class="ixnote">${st.confirmed ? 'Wait until the scan start key lights. · استنى لغاية ما زرار بدء الفحص يضيء.' : 'راجع الاتجاه والمدى والجرعة قبل التأكيد.'}</div>
  </div>`;
}

function ixReview() {
  // صفحة الـraw data على INSTINX — فيديو «شرح ImageXact» الفريم 0:26 (نفس الشاشة في 0:30 · 0:36 · 0:44)
  const N = m => `data-act="ix-note" data-note="${m}"`;
  const th = k => k === 'loc'
    ? `<svg viewBox="0 0 26 26" style="width:22px;height:22px"><rect width="26" height="26" fill="#111"/><path d="M8 4 q10 0 10 9 q0 9 -10 9z" fill="#8d8d8d"/><rect x="5" y="4" width="3" height="18" fill="#5c5c5c"/></svg>`
    : k === 'body'
    ? `<svg viewBox="0 0 26 26" style="width:22px;height:22px"><rect width="26" height="26" fill="#111"/><ellipse cx="13" cy="12" rx="7" ry="9" fill="#9a9a9a"/><rect x="7" y="19" width="12" height="5" fill="#7a7a7a"/></svg>`
    : k === '3d'
    ? `<svg viewBox="0 0 26 26" style="width:22px;height:22px"><rect width="26" height="26" fill="#111"/><ellipse cx="13" cy="16" rx="9" ry="4" fill="#3a6a8a"/><circle cx="7" cy="10" r="3" fill="#c8d8e4"/><circle cx="13" cy="8" r="3.4" fill="#c8d8e4"/><circle cx="19" cy="10" r="3" fill="#c8d8e4"/></svg>`
    : k === 'ecg'
    ? `<svg viewBox="0 0 26 26" style="width:22px;height:22px"><rect width="26" height="26" fill="#111"/><circle cx="13" cy="13" r="9" fill="#8f8f8f"/><circle cx="13" cy="13" r="4.4" fill="#20242a"/><path d="M3 21 h20" stroke="#3ce08a" stroke-width="1"/></svg>`
    : `<svg viewBox="0 0 26 26" style="width:22px;height:22px"><rect width="26" height="26" fill="#111"/><rect x="5" y="4" width="16" height="5" fill="#8d8d8d"/><rect x="5" y="11" width="16" height="10" fill="#3a3a3a"/></svg>`;
  const SER = [
    { sec: '3D Landmark' },
    { th: 'loc', name: '', mm: '', cnt: '' },
    { th: 'body', num: '3.', name: 'Body', mm: '1.0 mm', cnt: '2' },
    { th: '3d', num: '2.', name: 'InstaView Body', mm: '1.0 mm', cnt: '501' },
    { sec: 'Cardiac CE' },
    { th: 'ecg', num: '4.', name: 'Cardiac BHC', mm: '0.5 mm', cnt: '1' },
    { th: 'ecg', num: '5.', name: 'CTA Cardiac BHC', mm: '0.5 mm', cnt: '560', on: 1 },
    { th: 'ecg', num: '6.', name: 'CTA Cardiac BHC 1K', mm: '0.5 mm', cnt: '560' },
    { sec: 'Other' },
    { th: 'doc', num: '9000.', name: 'SUM_', mm: '1.0 mm', cnt: '2' }
  ];
  const tools = [['⏸', 'Pause'], ['▶', 'Play'], ['⇄', 'Flip'], ['✥', 'Pan'], ['🔍', 'Zoom'], ['◐', 'Window'],
    ['⌖', 'Crosshair'], ['⟳', 'Rotate'], ['📏', 'Length'], ['◯', 'Ellipse'], ['A', 'Text'], ['↶', 'Undo']];
  const overlay = `<div class="ixrv-ov">
      <div>75%, 1005ms</div><div>Cardiac BHC</div><div>AICE L2</div><div>HLF</div>
      <div>80kVp, 147mAs, 0.24s/r, EC+P</div>
      <div>Niopam:300.0,3.5(60.0),3.5(20.0), 00:26.0</div>
      <div>Cardiac HALF</div>
    </div>`;
  const axial = (v) => {
    const k = v === 2 ? 1.12 : 1; // نفس المريض، شريحة تانية أقرب للقلب
    const ribs = [];
    for (let i = 0; i < 11; i++) {
      const a = (-118 + i * 23.6) * Math.PI / 180;
      ribs.push(`<ellipse cx="${200 + 168 * Math.cos(a)}" cy="${165 + 140 * Math.sin(a)}" rx="6" ry="4.4" fill="#c6c6c6" opacity=".7" transform="rotate(${(-118 + i * 23.6) + 90} ${200 + 168 * Math.cos(a)} ${165 + 140 * Math.sin(a)})"/>`);
    }
    return `<svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block">
      <rect width="400" height="330" fill="#000"/>
      <ellipse cx="200" cy="166" rx="182" ry="150" fill="#6f6f6f"/>
      <ellipse cx="200" cy="166" rx="172" ry="140" fill="#8d8d8d"/>
      <ellipse cx="200" cy="166" rx="160" ry="128" fill="#7c7c7c"/>
      ${ribs.join('')}
      <ellipse cx="140" cy="152" rx="${58 * k}" ry="${92 * k}" fill="#131313"/>
      <ellipse cx="262" cy="152" rx="${58 * k}" ry="${92 * k}" fill="#131313"/>
      <g stroke="#5a5a5a" stroke-width="2" fill="none" opacity=".9">
        <path d="M140 110 q-18 26 -6 52 q10 20 2 44"/><path d="M132 150 q-22 12 -26 34"/>
        <path d="M262 108 q20 28 8 54 q-10 20 -4 44"/><path d="M270 150 q22 14 26 36"/>
      </g>
      <ellipse cx="200" cy="150" rx="${40 * k}" ry="${66 * k}" fill="#9b9b9b"/>
      <ellipse cx="180" cy="196" rx="${44 * k}" ry="${40 * k}" fill="#adadad"/>
      <ellipse cx="204" cy="150" rx="${14 * k}" ry="${18 * k}" fill="#eeeeee"/>
      <circle cx="244" cy="206" r="${8 * k}" fill="#e6e6e6"/>
      <ellipse cx="200" cy="276" rx="27" ry="21" fill="#ededed"/>
      <ellipse cx="200" cy="276" rx="10" ry="8" fill="#2b2b2b"/>
      <rect x="192" y="24" width="16" height="13" rx="5" fill="#e2e2e2"/>
      <g fill="#8f8f8f" opacity=".8">
        <circle cx="118" cy="238" r="7"/><circle cx="286" cy="240" r="7"/>
        <circle cx="150" cy="66" r="5"/><circle cx="252" cy="66" r="5"/>
      </g>
    </svg>`;
  };
  return `<div class="cx-body ixrvbody">
    <div class="ixrv-sub">
      <div class="ixrv-tabs">
        <span class="on" data-el="ix-review-tabs">Viewer</span>
        <span ${N('تاب 3D/MPR — الفريم 0:26، ومحتواه مش معروض في الفيديو')} data-el="ix-review-tabs">3D/MPR</span>
        <span class="plus" ${N('زرار + لإضافة تاب — الفريم 0:26، وقايمة التابات مش معروضة')}>+</span>
      </div>
      <div class="ixrv-pat" data-el="ix-patient-chip">
        <span class="g">▦</span><span class="n"><b>Cardiac Test</b><small>ID: 123456</small></span><span class="x">✕</span>
      </div>
      <div class="ixrv-tr">
        <span ${N('تاب Filming — الفريم 0:26، ومحتواه مش معروض في الفيديو')} data-el="ix-review-tabs">Filming</span>
        <span class="recon" data-act="ix-open-recon" data-el="ix-recon-tab">Reconstruction</span>
        <span class="cam" ${N('زرار الكاميرا في شريط التابات — الفريم 0:26')}>▣</span>
      </div>
    </div>
    <div class="ixrv-tools">
      ${tools.map(([ic, nm]) => `<span ${N('زرار ' + nm + ' في شريط الأدوات — الفريم 0:26، ووظيفته مش مشروحة في الفيديو')} data-el="ix-viewer-tools">${ic}</span>`).join('')}
    </div>
    <div class="ixrv-main">
      <div class="ixrv-series" data-el="ix-series-list">
        ${SER.map(s => s.sec
          ? `<div class="ixrv-sec">${s.sec}</div>`
          : `<div class="ixrv-item${s.on ? ' on' : ''}" data-act="ix-note" data-el="ix-series-list" data-note="سيريس ${s.num || ''} ${s.name || 'localizer'} — الفريم 0:26. الضغط عليها بيفتح صور السيريس دي.">
              <div class="ixrv-th">${th(s.th)}</div>
              ${s.name ? `<div class="ixrv-lb"><b>${s.num} ${s.name}</b><span>${s.mm} <i>${s.cnt}</i></span></div>` : ''}
            </div>`).join('')}
        <span class="cx-btn" style="flex-direction:row;padding:3px 6px;font-size:8px;margin-top:auto;border-color:#23c7b8;color:#9ff0e7" data-act="train-open" data-el="ix-ecg-edit">تمارين ECG / ImageXact</span>
      </div>
      <div class="ixrv-panes">
        <div class="ixrv-pane" data-el="ix-review-viewer">
          <div class="ixrv-ph"><div>Cardiac Test<br>ID: 123456<br>2024.08.14 15:11:04.555<br>Se: 5</div><div class="ic">⛓ ↻ ▣ ☰</div><div class="r">CMSE<br>Aquilion ONE<br>HF SU</div></div>
          <div class="ixrv-canvas">
            ${axial(1)}
            <span class="ixrv-or oa">A</span><span class="ixrv-or ol">R</span><span class="ixrv-or orr">L</span><span class="ixrv-or oh">H</span>
            <div class="ixrv-phase"><i style="width:34%"></i><b style="left:34%"></b></div>
            ${overlay}
            <div class="ixrv-info"><div>1K</div><div>Average</div><div>Thick: 5.000mm</div><div>Pos: -161.125mm</div><div>W: 138mm, H: 138mm</div></div>
          </div>
        </div>
        <div class="ixrv-pane" data-el="ix-review-viewer">
          <div class="ixrv-ph"><div>Cardiac Test<br>ID: 123456<br>2024.08.14 15:11:04.555<br>Se: 5, Fr: 10280</div><div class="ic">⛓ ↻ ▣ ☰</div><div class="r">CMSE<br>Aquilion ONE<br>HF SU<br>VFF</div></div>
          <div class="ixrv-canvas">
            ${axial(2)}
            <span class="ixrv-or oa">A</span><span class="ixrv-or ol">R</span><span class="ixrv-or orr">L</span><span class="ixrv-or oh">H</span>
            ${overlay}
            <div class="ixrv-info"><div class="sel">2D ▾</div><div>Avg</div><div>0.5x280</div><div>L: 136.72mm, +0.0°</div><div>Thick: 0.500mm</div><div>Pos: -218.375mm</div><div>W: 137mm, H: 139mm</div><div>W/L: 600/80</div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="ixrv-src" dir="rtl"><div>صفحة الـraw data — الفريم 0:26. السيريس والهيدر والـoverlay كلهم من الفريم.</div><div>الدخول لـImageXact من تاب <b>Reconstruction</b> فوق يمين. مفيش زرار اسمه «ECG / ImageXact» في الفيديو ده.</div></div>
  </div>`;
}

function ixFinish() {
  return `<div class="cx-body" style="padding:14px;flex-direction:column;gap:8px">
    <div class="cx-panel">
      <div class="cx-h">Study complete</div>
      <div style="font-size:10px;line-height:1.7">
        المريض: ${esc(S.ix.patient.family || '—')} / ${esc(S.ix.patient.pid || '—')}<br>
        البروتوكول: ${esc(S.ix.protocol ? (IX_PROTOCOLS.find(p => p.id === S.ix.protocol) || {}).n : '—')}<br>
        الاتجاه: ${S.ix.ff} / ${S.ix.pos}<br>
        الجرعة: CTDIvol 0.2 mGy · DLP 6.5 mGy·cm
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <span class="cx-btn" style="flex:1;padding:8px" data-act="ix-quit">Quit Exam</span>
      <span class="cx-btn" style="flex:1;padding:8px" data-act="ix-next-patient">Next Patient</span>
    </div>
  </div>`;
}

/* ============================ CLASSIC ============================ */
const CL_REGIONS = ['Whole', 'Head', 'Chest', 'Abdomen', 'Pelvis'];
const CL_PROTOCOLS = {
  head: [{ id: 'brain-hct', n: 'Brain HCT' }, { id: 'brain-cta', n: 'Brain CTA' }, { id: 'sinuses', n: 'Sinuses (Volume)' }, { id: 'routine-brain', n: 'Routine Brain (Volume)' }],
  chest: [{ id: 'chest-routine', n: 'Chest Routine' }, { id: 'pulmonary-cta', n: 'Pulmonary CTA' }, { id: 'hrct', n: 'High Rez Chest' }, { id: 'calcium', n: 'Calcium Score' }],
  abdomen: [{ id: 'abd-routine', n: 'Abdomen Routine' }, { id: 'tap', n: 'Chest Abd Pelvis' }, { id: 'triphasic', n: 'Triphasic Liver' }],
  pelvis: [{ id: 'pelvis-routine', n: 'Pelvis Routine' }],
  whole: [{ id: 'trauma', n: 'Trauma Whole Body' }]
};

export function renderClassic() {
  const st = S.cl;
  const tabs = ['Protocol', 'Scan Details', 'Recon Details', 'Cardiac', 'Dose', 'Contrast'];
  return `<div class="console classic" data-console="classic">
    <div class="cx-top">
      <span style="color:#c9d34a;font-weight:700">Aquilion</span>
      <span style="color:#8fa0ad">Vol 1819840 / img 201195</span>
      <span class="clock">${CLOCK}</span>
    </div>
    <div class="cx-body">
      <div class="cx-rail">
        <span class="cx-btn big" data-el="cl-scan" data-act="cl-scan"><span class="ic">▶</span>Scan</span>
        <span class="cx-btn big" data-el="cl-autovoice"><span class="ic">🔊</span>AutoVoice+</span>
        <span class="cx-btn big" data-el="cl-rawdata"><span class="ic">🗄</span>Raw Data</span>
        <span class="cx-btn" data-el="cl-utility"><span class="ic">⚙</span>Utility</span>
        <div class="cx-grid">
          <span class="cx-btn" data-el="cl-window"><span class="ic">🔍</span>Zoom</span>
          <span class="cx-btn" data-el="cl-image-selector"><span class="ic">🖼</span>Img Sel.</span>
          <span class="cx-btn" data-el="cl-mouse"><span class="ic">📏</span>Measure</span>
          <span class="cx-btn" data-el="cl-image-selector"><span class="ic">🎞</span>Filming</span>
          <span class="cx-btn" data-el="cl-mouse"><span class="ic">🖱</span>Mouse</span>
          <span class="cx-btn"><span class="ic">↺</span>Reset</span>
        </div>
      </div>
      <div class="cx-main">
        ${classicPatientPanel()}
        <div class="cx-panel" style="flex:1">
          <div class="cx-tabs">
            ${tabs.map(t => `<span class="t ${st.tab === t.toLowerCase().replace(/ /g, '-') ? 'on' : ''}" data-act="tab-${t.toLowerCase().replace(/ /g, '-')}" data-el="${t === 'Dose' ? 'cl-dose' : (t === 'Scan Details' ? 'cl-scan-details' : (t === 'Recon Details' ? 'cl-recon-details' : (t === 'Contrast' ? 'cl-dose' : (t === 'Cardiac' ? 'cl-cardiac' : 'cl-scan-sequence'))))}">${t}</span>`).join('')}
          </div>
          ${classicTabBody()}
        </div>
      </div>
    </div>
    <div class="cx-bottom">
      <span class="bx" data-el="cl-scanplan" data-act="cl-scanplan"><span>◎</span>ScanPlan</span>
      <span class="bx"><span>◇</span>VARI</span>
      <span class="bx"><span>↻</span>Repeat Exam</span>
      <span class="bx" data-el="cl-stop-rotate"><span>⏹</span>Stop Rotate</span>
      <span class="warn">The Medical staff is responsible for patient radiation exposure and safety.</span>
      <div class="cx-dose">
        <div data-el="cl-dose-meter" data-act="read-dose"><b>${st.doseRead ? '9.6' : '0.0'}</b><span>Cum.CTDIvol (mGy)</span></div>
        <div data-el="cl-dose-meter" data-act="read-dose"><b>${st.doseRead ? '128.3' : '0.0'}</b><span>Total DLP (mGy·cm)</span></div>
      </div>
      <span class="bx" data-el="cl-quit-exam" data-act="cl-quit"><span>⎋</span>Quit Exam</span>
      <span class="bx" data-el="cl-next-patient"><span>👤</span>Next Patient</span>
    </div>
  </div>`;
}

function ccCell(k, v, hi) {
  return `<div class="cc-cell"><span class="k">${k}</span><span class="v${hi ? ' hi' : ''}">${v}</span></div>`;
}

function classicCardiac() {
  const st = S.cl;
  const sub = ['Protocol', 'Scan Details', 'Recon. Details', 'Continuous', 'Volume1', 'Multi View1', 'Volume2', 'Multi View2', 'Volume3', 'Multi View3'];
  const N = m => `data-act="ix-note" data-note="${m}"`;
  const phase = st.phase || 'CTA';
  const acts = ['ECG', 'Cardio ImageXact', 'RGR', 'Playback', 'ROI', 'Recon', 'Reset Raw Data', 'Close'];
  return `<div class="cx-panel cc" data-el="cl-cardiac">
    <div class="cc-seq"><span class="on">◉ Scan Sequence</span><span>○ Time Sequence</span></div>
    <div class="chipstrip cc-sub">${sub.map(t => `<span class="chip${t === 'Recon. Details' ? ' on' : ''}">${t}</span>`).join('')}</div>
    <div class="cc-cols">
      <div class="cc-col cc-c1">
        ${['Cardiac CTA Standard', 'Gating ON', 'Transfer OFF'].map(b => `<span class="cc-btn" ${N(b + ' — الزرار على الشاشة (B)، ومحتواه التفصيلي غير مقروء من الفريم')}>${b}</span>`).join('')}
      </div>
      <div class="cc-col cc-c2">
        <div class="cc-h">Recon. Details · Volume1</div>
        <div class="cc-grid">
          ${ccCell('Slice Thickness', '0.5')}${ccCell('Slice Interval', '0.25')}
          ${ccCell('Beat', '1(Half)')}${ccCell('F/H', 'HALF')}
          ${ccCell('Xact+', 'ON', true)}${ccCell('D-FOV', '220.0 (M)')}
          ${ccCell('Center X / Y', '302 233')}${ccCell('Application Type', 'CARDIO CTA')}
          ${ccCell('Series Description', '▾')}${ccCell('# of volume(s)', '1')}
        </div>
      </div>
      <div class="cc-col cc-c3">
        <div class="cc-h">Cardiac Phase</div>
        <div class="cc-radios">${['CTA', 'CFA', 'PhaseXact'].map(p => `<span class="cc-r${phase === p ? ' on' : ''}" data-act="cl-phase-${p}" data-el="cl-cardiac">${p}</span>`).join('')}</div>
        <div class="cc-cell" style="margin-top:4px"><span class="k">Phase</span><span class="cc-sel" ${N("75 % — القايمة المنسدلة على الشاشة (B)، وخياراتها التانية غير مقروءة")}>75 % ▾</span></div>
        <div class="cc-avail" dir="ltr">Available Phase ( 67 - 80 )</div>
        <span class="cc-btn wide" data-act="cl-best-phase" data-el="cl-cardiac">Best Phase</span>
        <div class="cc-note" dir="rtl">${st.bestPhase ? 'اتحدد أفضل طور من خريطة الحركة.' : 'لسه ما اتعملتش خريطة حركة.'}</div>
      </div>
    </div>
    <div class="cc-actions">
      ${acts.map(a => a === 'ECG'
        ? `<span class="cc-btn" data-act="cl-ecg-open" data-el="cl-ecg">ECG</span>`
        : a === 'Recon'
          ? `<span class="cc-btn${st.cardiacRecon ? ' hi' : ''}" data-act="cl-cardiac-recon" data-el="cl-cardiac">Recon</span>`
          : `<span class="cc-btn" ${N(a + ' — الزرار على الشاشة (B)، ومحتواه التفصيلي غير مقروء من الفريم')}>${a}</span>`).join('')}
    </div>
    ${st.cardiacRecon ? '<div class="cc-done">Reconstruction queued — 1 volume</div>' : ''}
    <div class="cc-src" dir="rtl">القيم والأسماء من فيديو حسين «إعادة بناء القلب — ECG وImageXact» على كونسول <b>Aquilion ONE</b> (دقيقة 04:10). القيم للتدريب فقط.</div>
  </div>`;
}

function classicEcg() {
  const st = S.cl;
  const N = m => `data-act="ix-note" data-note="${m}"`;
  const phase = st.phase || 'CTA';
  return `<div class="cx-panel cc" data-el="cl-ecg">
    <div class="cc-h">ECG editing — R wave · Rec · Reject</div>
    <div class="cc-ecgrow">
      <div class="cc-wave">
        <div class="cc-wavelabels">
          <span class="l rw">R wave</span><span class="l rec">Rec</span><span class="l rej">Reject</span>
        </div>
        <div class="cc-wavecol">
          <div class="cc-allr"><span class="k">all R's</span><span class="box"></span><span class="cc-btn sm" ${N("Move — الزرار على الشاشة (B)، ومحتواه التفصيلي غير مقروء")}>Move</span></div>
          <div class="cc-wavebox">${ecgSVG(st.ecgExcluded || [])}</div>
          <div class="cc-hr">${hrSVG()}</div>
        </div>
      </div>
      <div class="cc-ecgside">
        <div class="cc-cell"><span class="k">R R Range</span><span class="v">0 – 2000 ms</span></div>
        <div class="cc-cell"><span class="k">Beat</span><span class="v">1(Half) ▾</span></div>
        <div class="cc-radios">${['CTA', 'CFA', 'PhaseXact'].map(p => `<span class="cc-r${phase === p ? ' on' : ''}" data-act="cl-phase-${p}" data-el="cl-ecg">${p}</span>`).join('')}</div>
        <div class="cc-cell"><span class="k">Cardiac Phase</span><span class="cc-sel" ${N("75 % — القايمة المنسدلة على الشاشة (B)، وخياراتها التانية غير مقروءة")}>75 % ▾</span></div>
        <div class="cc-cell"><span class="k">Available Phase</span><span class="v" dir="ltr">( 67 - 80 )</span></div>
      </div>
    </div>
    <div class="cc-actions">
      <span class="cc-btn" ${N('CSV — الزرار على الشاشة (B)، وتفاصيل التصدير غير مقروءة')}>CSV</span>
      <span class="cc-btn" ${N('Save — الزرار على الشاشة (B)، وتفاصيل الحفظ غير مقروءة')}>Save</span>
      <span class="cc-btn" data-act="cl-ecg-reset" data-el="cl-ecg">Reset</span>
      <span class="cc-btn" data-act="cl-ecg-close" data-el="cl-ecg">Close</span>
    </div>
    <div class="cc-src" dir="rtl">الشاشة من فيديو حسين (دقيقة 02:10): R wave / Rec / Reject، all R's + Move، رسم HR(bpm) مقابل الزمن t(s)، وقايمة 75 %.</div>
  </div>`;
}

function classicPatientPanel() {
  const p = S.ix.patient;
  return `<div class="cx-panel" data-el="cl-patient-panel">
    <div style="display:flex;gap:5px;align-items:center;margin-bottom:4px">
      <span style="color:#8fa0ad;font-size:9px">ID</span>
      <span class="val" style="flex:1;background:#0a0e12;border:1px solid #2f3a44;border-radius:3px;padding:3px 5px">${esc(p.pid || '999999-001')}</span>
      <span class="cx-btn" style="flex-direction:row;padding:2px 8px;font-size:9px">Info</span>
    </div>
    <div class="cx-field"><label>Lastname</label><span class="val">${esc(p.family || 'Lastname First ...')}</span></div>
    <div class="cx-field"><label>Sex / Age</label><span class="val">${esc(p.sex || 'M')} / 40Y</span></div>
    <div class="cx-field"><label>Weight</label><span class="val">${esc(p.weight || '—')} kg</span></div>
    <div class="cx-field"><label>Organ</label><span class="val hi">${esc(S.cl.protocol ? (CL_PROTOCOLS[S.cl.region || 'head'] || []).find(x => x.id === S.cl.protocol)?.n || '—' : '—')}</span></div>
    <div style="display:flex;gap:4px;margin-top:4px">
      ${['Appoint', 'Exposure record', 'Detail', 'Clear', 'Emergency'].map(b => `<span class="cx-btn" style="flex:1;font-size:8px;padding:3px 2px" data-el="cl-patient-panel">${b}</span>`).join('')}
    </div>
  </div>`;
}

function classicTabBody() {
  const st = S.cl;
  if (st.tab === 'cardiac') return st.ecgOpen ? classicEcg() : classicCardiac();
  if (st.planning) {
    return `<div class="cx-panel" style="background:#0f141a" data-el="cl-scanplan">
      <div class="cx-h">ScanPlan — set scan range</div>
      <div style="position:relative;height:120px;background:radial-gradient(circle at 50% 50%,#26323b,#0a0e12);border:1px solid #2f3a44;border-radius:4px;overflow:hidden">
        <svg viewBox="0 0 200 120" style="width:100%;height:100%">${'<ellipse cx="100" cy="60" rx="34" ry="46" fill="#c9d4da" opacity=".55"/><ellipse cx="100" cy="34" rx="18" ry="20" fill="#c9d4da" opacity=".7"/>'}
          <rect x="${st.rangeX ?? 60}" y="22" width="${st.rangeW ?? 80}" height="76" fill="none" stroke="#f0d24a" stroke-width="1.4"/>
          <rect x="${(st.rangeX ?? 60) - 3}" y="56" width="6" height="8" fill="#f0d24a"/>
          <rect x="${(st.rangeX ?? 60) + (st.rangeW ?? 80) - 3}" y="56" width="6" height="8" fill="#f0d24a"/>
        </svg>
      </div>
      <div style="display:flex;gap:8px;margin-top:6px;align-items:center;font-size:9px;color:#8fa0ad">
        <span>Start</span>
        <input type="range" min="0" max="120" value="${st.rangeX ?? 60}" data-range="x" style="flex:1">
        <span>End</span>
        <input type="range" min="20" max="160" value="${(st.rangeX ?? 60) + (st.rangeW ?? 80)}" data-range="w" style="flex:1">
      </div>
      <div style="margin-top:6px;font-size:9px;color:#cfd8de">Start Pos. ${(st.rangeX ?? 60) - 60}.0 · End Pos. ${(st.rangeX ?? 60) + (st.rangeW ?? 80) - 60}.0</div>
      <div style="display:flex;gap:6px;margin-top:8px"><span class="cx-btn" style="flex-direction:row;padding:4px 12px" data-act="cl-confirm" data-el="cl-confirm">Confirm</span></div>
    </div>`;
  }
  if (st.tab === 'protocol') {
    return `<div style="display:flex;gap:6px">
      <div style="width:104px;flex:0 0 auto">
        <div class="cx-tabs" style="margin-bottom:4px">
          ${['Adult', 'Child', 'Trauma'].map(c => `<span class="t ${st.cat === c.toLowerCase() ? 'on' : ''}" data-act="cat-${c.toLowerCase()}" data-el="cl-protocol-source">${c}</span>`).join('')}
        </div>
        <div class="bodygraphic" data-el="cl-body-graphic">
          ${CL_REGIONS.map(r => `<div class="band ${st.region === r.toLowerCase() ? 'on' : ''}" data-act="region-${r.toLowerCase()}" data-el="cl-body-graphic">${r}</div>`).join('')}
        </div>
      </div>
      <div style="flex:1;min-width:0">
        <div class="cx-tabs" style="margin-bottom:4px">
          <span class="t on" data-el="cl-protocol-source">TOSHIBA Protocol</span>
          <span class="t" data-el="cl-protocol-source">User Protocol</span>
          <span class="t" data-el="cl-protocol-source">Service Protocol</span>
        </div>
        <div class="proto-grid" data-el="cl-scan-sequence">
          ${(CL_PROTOCOLS[st.region] || []).map((p, i) => `<div class="proto ${st.protocol === p.id ? 'on' : ''}" data-act="proto-${p.id}" data-el="cl-scan-sequence">
            <span class="pi">${['🧠', '🫁', '🫃', '🦴'][i % 4]}</span><span>${p.n}</span><span style="margin-left:auto;color:#8fa0ad">${i}</span></div>`).join('') || '<span style="font-size:9px;color:#8fa0ad">اختار منطقة الجسم الأول</span>'}
        </div>
        <div style="margin-top:6px">
          <table class="cx-table" data-el="cl-scan-sequence">
            <thead><tr><th>No.</th><th>Start</th><th>Start Time</th><th>Wait</th><th>Start Pos.</th><th>End Pos.</th><th>Scan Mode</th></tr></thead>
            <tbody>
              <tr class="${st.acqSel === 0 ? 'sel' : ''}" data-act="acq-0"><td>1</td><td>P</td><td>***</td><td>***</td><td>0.0</td><td>240.0</td><td>DualScano</td></tr>
              <tr class="${st.acqSel === 1 ? 'sel' : ''}" data-act="acq-1"><td>2</td><td>A</td><td>***</td><td>***</td><td>240.0</td><td>0.0</td><td>DualScano</td></tr>
              <tr class="${st.acqSel === 2 ? 'sel' : ''}" data-act="acq-2"><td>3</td><td>P</td><td>0.0</td><td>0.0</td><td>0.0</td><td>140.0</td><td>Helical</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  }
  if (st.tab === 'scan-details') {
    return `<div class="cx-panel" style="background:#0f141a" data-el="cl-scan-details">
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <div class="cx-field"><label>kV</label><span class="val hi">${st.kv}</span></div>
        <div class="cx-field"><label>mA</label><span class="val hi">${st.ma}</span></div>
        <div class="cx-field"><label>Range</label><span class="val">240.0</span></div>
        <div class="cx-field"><label>Scan Angle</label><span class="val">90</span></div>
        <div class="cx-field"><label>CE</label><span class="val">OFF</span></div>
        <div class="cx-field"><label>Direction</label><span class="val">OUT</span></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:8px;font-size:9px">
        <div><div style="color:#8fa0ad">WW1 / WL1</div><div class="val" style="padding:3px 6px">130 / +50</div></div>
        <div><div style="color:#8fa0ad">WW2 / WL2</div><div class="val" style="padding:3px 6px">150 / +70</div></div>
        <div><div style="color:#8fa0ad">WW3 / WL3</div><div class="val" style="padding:3px 6px">140 / +90</div></div>
      </div>
      <div style="display:flex;gap:6px;margin-top:10px">
        <span class="cx-btn" style="flex-direction:row;padding:4px 12px">Standard</span>
        <span class="cx-btn" style="flex-direction:row;padding:4px 12px">Transfer</span>
      </div>
    </div>`;
  }
  if (st.tab === 'recon-details') {
    return `<div class="cx-panel" style="background:#0f141a" data-el="cl-recon-details">
      <div class="cx-h">Reconstruction</div>
      <div style="font-size:9px;line-height:1.8;color:#cfd8de">
        Image Thickness 5.0 mm · Recon FC FC17 · Mode Body Std. Axial<br>
        <span style="color:#8fa0ad">ملاحظة: محتوى التاب ده لم يُراجع كاملًا من الفيديوهات — مسجّل «غير مؤكد».</span>
      </div>
    </div>`;
  }
  if (st.tab === 'dose') {
    return `<div class="tblwrap" data-el="cl-dose">
      <div class="cx-h">1. CTPA Lung Subtraction</div>
      <table class="cx-table">
        <thead><tr><th>No.</th><th>Protocol</th><th># of scan(s)</th><th>kVp</th><th>Exposure Time [sec]</th><th>Range [mm]</th><th>Body Size A/P/L</th><th>CTDIvol [mGy]</th><th>DLP [mGy·cm]</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>DualScano</td><td>1</td><td>120</td><td>3.43</td><td>***</td><td>***</td><td></td><td></td></tr>
          <tr><td>2</td><td>DualScano</td><td>1</td><td>120</td><td>3.42</td><td>***</td><td>***</td><td></td><td></td></tr>
          <tr><td>3</td><td>S&amp;V</td><td>1</td><td>100</td><td>0.28</td><td>16.0</td><td>20.13 / 18.67</td><td>1.90</td><td>3.10</td></tr>
          <tr><td>4</td><td>Helical</td><td>1</td><td>100</td><td>2.77</td><td>275.0</td><td>18.32 / 20.87</td><td>0.90</td><td>30.20</td></tr>
          <tr><td>5</td><td>SUREStart</td><td>1</td><td>100</td><td>2.45</td><td>***</td><td>28.8 / 26.21</td><td>44.00</td><td>8.80</td></tr>
          <tr><td>6</td><td>Helical</td><td>1</td><td>100</td><td>2.77</td><td>275.0</td><td>18.32 / 23.56</td><td>2.70</td><td>87.20</td></tr>
        </tbody>
      </table>
      <div class="cx-h" style="margin-top:8px">SURE Exposure</div>
      <table class="cx-table">
        <thead><tr><th>No.</th><th>Name</th><th>SD</th><th>SURE IQ</th><th>Image Thickness</th><th>Recon FC</th><th>Dose Reduction</th><th>XY</th></tr></thead>
        <tbody>
          <tr><td>4</td><td>Ultra Low</td><td>20.00</td><td>Body Std. Axial</td><td>5.0</td><td>FC17</td><td>eStandard</td><td>3D</td></tr>
          <tr><td>6</td><td>Standard</td><td>10.00</td><td>Body Std. Axial</td><td>5.0</td><td>FC17</td><td>eStandard</td><td>3D</td></tr>
        </tbody>
      </table>
    </div>`;
  }
  return `<div class="cx-panel" style="background:#0f141a"><div class="cx-h">Contrast</div>
    <div style="font-size:9px;line-height:1.8;color:#cfd8de">Contrast Name: Niopam · Concentration 350.0 mgI/mL · Volume 100.0 mL · Route IV<br>
    <span style="color:#8fa0ad">ملاحظة: قيم هذا التاب من شاشة Contrast Admin في فيديو البروتوكولات، وتُعرض هنا كنموذج تدريبي.</span></div></div>`;
}

/* ============================ ربط الأحداث ============================ */
let longTimer = null;
export function clearLongPress() { if (longTimer) { clearTimeout(longTimer); longTimer = null; } }
export function bindConsole(root, handlers) {
  const g = root.querySelector('.proto-grid'), sel = g && g.querySelector('.proto.on');
  if (g && sel && g.scrollHeight > g.clientHeight + 2) {
    const top = sel.offsetTop - g.offsetTop, max = g.scrollHeight - g.clientHeight;
    const t = [...g.children];
    const rowH = (t.length > 2 ? t[2].offsetTop - t[0].offsetTop : sel.offsetHeight + 3) || 1;
    let want = Math.min(max, Math.max(0, top + sel.offsetHeight - g.clientHeight));
    want = Math.round(want / rowH) * rowH;
    g.scrollTop = Math.min(max, Math.max(0, want));
  }
  root.querySelectorAll('[data-act],[data-el]').forEach(el => {
    let longFired = false;
    el.addEventListener('pointerdown', (e) => {
      longFired = false;
      const id = el.getAttribute('data-el');
      if (!id) return;
      clearLongPress();
      longTimer = setTimeout(() => { longFired = true; longTimer = null; openCard(id); }, 520);
    });
    el.addEventListener('pointerup', clearLongPress);
    el.addEventListener('pointercancel', clearLongPress);
    el.addEventListener('click', (e) => {
      clearLongPress();
      if (longFired) { longFired = false; return; }
      const id = el.getAttribute('data-el');
      if (S.infoMode && id) { e.stopPropagation(); openCard(id); return; }
      const act = el.getAttribute('data-act');
      if (act) { e.stopPropagation(); handlers(act, el); }
      else if (id) { openCard(id); }
    });
  });
  root.querySelectorAll('[data-field]').forEach(inp => {
    inp.addEventListener('input', () => {
      const f = inp.getAttribute('data-field');
      S.ix.patient[f] = inp.value;
      if (f === 'pid' && inp.value.trim().length >= 5) guidedCheck('field', 'pid');
      if (f === 'family' && inp.value.trim().length >= 3 && S.ix.patient.given.trim().length >= 2) guidedCheck('field', 'family');
    });
  });
}
