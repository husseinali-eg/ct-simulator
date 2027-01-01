// الراوتر والشاشات
import { VENDORS, FAMILIES, ELEMENTS, MISSIONS, REFERENCES, QUIZ, CONF } from './data.js';
import { S, loadProgress, saveProgress, toast, openCard, openSheet, closeSheet, esc, startMission, guidedCheck, guidedWrong, currentMission, missionStep } from './state.js';
import { renderINSTINX, renderClassic, bindConsole, clearLongPress } from './sim.js';
import { ECG_CASES, IX_CASES, gradeECG, gradeIX } from './train.js';
import { renderSyngo, syAction, SY_CARDS } from './siemens.js';

// بطاقات سيمنز تدخل نفس قاموس البطاقات، فبتتفتح بنفس المسار (ضغط مطوّل / وضع المعلومات)
Object.assign(ELEMENTS, SY_CARDS);

const app = document.getElementById('app');

/* ------------------------------ helpers ------------------------------ */
function go(route) { location.hash = '#' + route.join('/'); }

function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  if (!h) return ['home'];
  return h.split('/').filter(Boolean);
}

function vendorById(id) { return VENDORS.find(v => v.id === id); }
function familyById(v, id) { return (FAMILIES[v] || []).find(f => f.id === id); }

function topbar(title, sub, backRoute) {
  return `<div class="topbar">
    ${backRoute ? `<button class="iconbtn" data-back="${backRoute}">→</button>` : ''}
    <div><h1>${esc(title)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}</div>
    <div class="spacer"></div>
  </div>`;
}

function tabbar(active) {
  const items = [
    ['home', '⌂', 'الرئيسية', '#/home'],
    ['search', '⌕', 'بحث', '#/search'],
    ['tools', '▤', 'الأدوات', '#/tools'],
    ['refs', '✓', 'المراجع', '#/refs']
  ];
  return `<div class="tabbar">${items.map(([id, ic, label, href]) =>
    `<button class="${active === id ? 'on' : ''}" onclick="location.hash='${href}'"><span class="ti">${ic}</span>${label}</button>`).join('')}</div>`;
}

/* ------------------------------ screens ------------------------------ */
function homeScreen() {
  const last = S.progress.lastRoute;
  return `
  ${topbar('CT Console Trainer', 'محاكي تدريبي مستقل — غير تابع لأي شركة')}
  <div class="hero">
    <div class="badge">نسخة تجريبية · كانون كامل · سيمنز شاشة واحدة</div>
    <h2>اتدرّب على كونسول الـCT زي ما هو قدامك على الجهاز</h2>
    <p>كانون كامل (INSTINX والكونسول الكلاسيكي) وسيمنز شاشة Examination واحدة بألوان تقديرية. جي إي وفيليبس قيد البناء. كل أيقونة وقائمة بتتفتح وبتشرح نفسها، ووضع تدريب بيصحّح غلطك ويقولك السبب.</p>
  </div>
  <div class="vendors">
    ${VENDORS.map(v => `
      <button class="vcard" style="--c:${v.color};--tint:${v.tint}" onclick="location.hash='#/v/${v.id}'">
        <span class="stripe"></span>
        <span class="vicon">${v.en.split(' ')[0].slice(0, 3).toUpperCase()}</span>
        <span class="vmeta">
          <span class="vname">${esc(v.en)}</span>
          <span class="vnote">${esc(v.ar)}${v.legacy ? ' · ' + esc(v.legacy) : ''}<br>${esc(v.note)}</span>
        </span>
        <span class="vstate ${v.status}">${v.status === 'ready' ? 'متاح' : 'قريبًا'}</span>
      </button>`).join('')}
  </div>
  ${last && last !== '#/home' ? `<div class="btnrow"><button class="btn ghost" onclick="location.hash='${last}'">كمّل من آخر مكان: ${esc(last.replace('#/', ''))}</button></div>` : ''}
  <div class="note red"><b>تنبيه:</b> ده sandbox تدريبي. مش متصل بأي جهاز حقيقي، ومش أداة لاتخاذ قرار سريري أو للتحكم في مريض.</div>
  <div class="note">المحاكاة تعليمية مستقلة. مفيش شعارات أو ملفات سوفتوير أصلية، والواجهات مبنية من مراجع فيديو وصفحات رسمية مسجّلة في صفحة المراجع.</div>
  ${tabbar('home')}`;
}

function vendorScreen(vid) {
  const v = vendorById(vid);
  if (!v) return homeScreen();
  if (v.status !== 'ready') {
    return `${topbar(v.en, v.ar, '#/home')}
      <div class="note red">${esc(v.note)}</div>
      <div class="section"><h3>خطة التوسع</h3></div>
      <div class="list">
        <div class="row"><div><div class="rname">المرحلة الحالية</div><div class="rsub">كانون اتبنى الأول كمرجع كامل، وبعده نفس المنهجية لكل شركة بواجهة مستقلة.</div></div></div>
      </div>
      ${tabbar('home')}`;
  }
  const fams = FAMILIES[vid] || [];
  return `${topbar(v.en, v.ar + (v.legacy ? ' · ' + v.legacy : ''), '#/home')}
    <div class="section"><h3>واجهات ${esc(v.en)}</h3></div>
    <div class="list">
      ${fams.map(f => `<button class="row" onclick="location.hash='#/f/${vid}/${f.id}'">
        <div style="flex:1"><div class="rname">${esc(f.name)}</div><div class="rsub">${esc(f.sw)} · ${f.models.length} موديل</div></div>
        <span class="rgo">›</span></button>`).join('')}
    </div>
    <div class="note">${esc(fams[0].blurb)}</div>
    ${tabbar('home')}`;
}

function familyScreen(vid, fid) {
  const v = vendorById(vid), f = familyById(vid, fid);
  if (!f) return homeScreen();
  return `${topbar(f.name, v.en + ' · ' + f.sw, '#/v/' + vid)}
    <div class="section"><h3>الموديلات</h3></div>
    <div class="list">
      ${f.models.map(m => `<button class="row" onclick="location.hash='#/m/${vid}/${fid}/${m.id}'">
        <div style="flex:1"><div class="rname">${esc(m.name)}</div>
        <div class="rsub">${m.code ? esc(m.code) + ' · ' : ''}${(m.versions || f.versions).length} إصدار</div></div>
        <span class="rgo">›</span></button>`).join('')}
    </div>
    ${f.caveat ? `<div class="note red">${esc(f.caveat)}</div>` : ''}
    <div class="section"><h3>المصادر</h3></div>
    <div class="list">${f.src.map(s => `<div class="row"><div style="flex:1"><div class="rsub" style="margin:0">${esc(s.t)}${s.u ? `<br><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.u)}</a>` : ''}</div></div></div>`).join('')}</div>
    ${tabbar('home')}`;
}

function modelScreen(vid, fid, mid) {
  const f = familyById(vid, fid);
  const m = f && f.models.find(x => x.id === mid);
  if (!m) return homeScreen();
  const versions = m.versions || f.versions;
  const done = S.progress.missionsDone;
  const missions = MISSIONS[fid] || [];
  return `${topbar(m.name, versions.join(' · '), '#/f/' + vid + '/' + fid)}
    <div class="section"><h3>الإصدارات المتاحة في المحاكاة</h3></div>
    <div class="list">
      ${versions.map(vs => `<button class="row" onclick="location.hash='#/sim/${fid}/explore/${vs.replace(/[^A-Za-z0-9.]/g, '')}'">
        <div style="flex:1"><div class="rname">${esc(vs)}</div><div class="rsub">افتح الواجهة على هذا الإصدار</div></div><span class="rgo">›</span></button>`).join('')}
    </div>
    <div class="section"><h3>أوضاع التدريب</h3></div>
    <div class="list">
      <button class="row" onclick="location.hash='#/sim/${fid}/explore'"><div style="flex:1"><div class="rname">Explore Mode</div><div class="rsub">استكشف الواجهة بحرية، واضغط مطوّلًا على أي عنصر لشرحه</div></div><span class="rgo">›</span></button>
      ${missions.map(mi => `<button class="row" onclick="startMissionUI('${fid}','${mi.id}')">
        <div style="flex:1"><div class="rname">Guided: ${esc(mi.title)}</div><div class="rsub">${mi.steps.length} خطوات${done[mi.id] ? ' · خلصتها ✓' : ''}</div></div><span class="rgo">›</span></button>`).join('')}
    </div>
    <div class="btnrow">
      <button class="btn ghost" onclick="location.hash='#/quiz/${fid}'">اختبار قصير</button>
    </div>
    ${tabbar('home')}`;
}

function simScreen(fid, mode, version) {
  S.fam = fid;
  if (mode === 'explore') S.mode = 'explore';
  const consoleHTML = fid === 'syngo' ? renderSyngo() : (fid === 'instinx' ? renderINSTINX() : renderClassic());
  const m = currentMission();
  const st = missionStep();
  return `
  <div class="topbar">
    <button class="iconbtn" onclick="location.hash='#/f/canon/${fid}'">→</button>
    <div><h1 style="font-size:14px">${fid === 'syngo' ? 'syngo acquisition workplace' : (fid === 'instinx' ? 'INSTINX' : 'Aquilion Console')}</h1>
      <div class="sub">${esc(version || (fid === 'instinx' ? 'V1.5' : (fid === 'syngo' ? 'syngo' : 'الإصدار غير مقروء من الفريم')))}${fid === 'instinx' ? '' : (fid === 'syngo' ? ' <span class="unv">(غير مؤكد)</span>' : '')} · ${S.mode === 'guided' ? 'Guided Training' : 'Explore Mode'}</div></div>
    <div class="spacer"></div>
    <button class="iconbtn" title="معلومات" onclick="toggleInfo()">ℹ</button>
    <button class="iconbtn" title="الأماكن" onclick="toggleSpots()">◎</button>
  </div>
  <div class="cxbar">
    <span>شاشة الكومبيوتر</span>
    <span class="sp"></span>
    <button onclick="zoomBy(-0.15)">−</button>
    <span class="z" id="zlabel">100%</span>
    <button onclick="zoomBy(0.15)">＋</button>
    <button onclick="toggleFull()">⛶ شاشة كاملة</button>
    ${fid === 'instinx' ? '<button onclick="startTrainUI()" title="تمارين ECG / ImageXact — بره شاشة الجهاز">🎯 تمارين ECG / ImageXact</button>' : ''}
  </div>
  <div class="cxview" id="cxview"><div class="cxstage" id="cxstage">${consoleHTML}</div></div>
  <div class="note">اضغط مطوّلًا على أي عنصر (أو شغّل ℹ) تظهر بطاقة الشرح: الاسم الإنجليزي، الترجمة، الوظيفة، متى وكيف، الأخطاء، ومثال.</div>
  ${m && st ? `<div class="hud">
      <div class="mh"><b>تدريب</b> · ${esc(m.title)} · <span class="cnt">خطوة ${S.mission.idx + 1}/${m.steps.length}</span></div>
      <div class="task">${esc(st.prompt)}</div>
      <div class="dots">${m.steps.map((_, i) => `<i class="${i < S.mission.idx ? 'on' : ''}"></i>`).join('')}</div>
      <div class="acts">
        <button class="btn ghost sm" onclick="cancelMission()">إلغاء</button>
        <button class="btn ghost sm" onclick="showHint()">${S.hints ? 'تلميح' : 'من غير تلميحات'}</button>
        <button class="btn ghost sm" onclick="toggleHints()">${S.hints ? 'اقفل التلميحات' : 'شغّل التلميحات'}</button>
      </div>
    </div>` : ''}
  ${m ? '<div class="hudspace"></div>' : tabbar('')}`;
}

function toolsScreen() {
  return `${topbar('بطاقات الأدوات', Object.keys(ELEMENTS).length + ' عنصر موثّق', '#/home')}
    <div class="searchwrap"><input id="toolSearch" placeholder="ابحث بالاسم الإنجليزي أو العربي…" oninput="filterTools(this.value)"></div>
    <div class="list" id="toolList">${toolRows(Object.keys(ELEMENTS))}</div>
    ${tabbar('tools')}`;
}

function toolRows(ids) {
  if (!ids.length) return `<div class="note">مفيش نتائج. جرّب كلمة تانية.</div>`;
  return ids.map(id => {
    const e = ELEMENTS[id];
    const c = CONF[e.conf];
    return `<button class="row" onclick="openCardUI('${id}')">
      <div style="flex:1"><div class="rname">${esc(e.en)}</div>
      <div class="rsub">${esc(e.ar)} · <span class="chip ${e.conf === 'A' ? 't' : ''}">${c.label}</span></div></div>
      <span class="rgo">›</span></button>`;
  }).join('');
}

function refsScreen() {
  return `${topbar('المراجع ودرجة التأكد', 'كل عنصر في المحاكاة مسجّل مصدره', '#/home')}
    <div class="note">درجات التأكد: <b>مؤكد من مصدرين</b> = فيديو + صفحة رسمية، <b>مصدر واحد</b> = فيديو فقط، <b>غير مؤكد</b> = محتاج مرجع إضافي.</div>
    ${REFERENCES.map(g => `
      <div class="section"><h3>${esc(g.group)}</h3></div>
      <div class="list">${g.items.map(it => `<div class="row"><div style="flex:1"><div class="rsub" style="margin:0;line-height:1.7">${esc(it.t)}${it.u ? `<br><a href="${esc(it.u)}" target="_blank" rel="noopener">${esc(it.u)}</a>` : ''}</div></div></div>`).join('')}</div>
    `).join('')}
    ${tabbar('refs')}`;
}

function searchScreen() {
  return `${topbar('بحث', 'بالعربي أو الإنجليزي', '#/home')}
    <div class="searchwrap"><input id="gsearch" placeholder="اكتب اسم أداة أو شاشة…" oninput="filterTools(this.value)"></div>
    <div class="list" id="toolList">${toolRows(Object.keys(ELEMENTS))}</div>
    ${tabbar('search')}`;
}

function quizScreen(fid) {
  const qs = QUIZ[fid] || QUIZ.instinx;
  const best = S.progress.quizBest[fid];
  return `${topbar('اختبار قصير', (fid === 'instinx' ? 'INSTINX' : 'Console كلاسيكي') + (best ? ` · أفضل نتيجة ${best}/${qs.length}` : ''), '#/f/canon/' + fid)}
    ${qs.map((q, qi) => `<div class="qcard" data-q="${qi}">
      <div class="q">${qi + 1}. ${esc(q.q)}</div>
      ${q.a.map((a, ai) => `<button class="opt" onclick="answerQuiz('${fid}',${qi},${ai},this)">${esc(a)}</button>`).join('')}
      <div class="why hidden">${esc(q.why)}</div>
    </div>`).join('')}
    ${tabbar('home')}`;
}

/* ------------------------------ actions ------------------------------ */
window.startTrainUI = () => dispatch('train-open');
function dispatch(act, el) {
  const ix = S.ix, cl = S.cl;
  if (act.startsWith('cl-phase-')) { cl.phase = act.slice(9); render(); return; }
  if (act === 'cl-best-phase') { cl.bestPhase = true; toast('Best Phase — اتعملت خريطة الحركة واتحدد الطور'); render(); return; }
  if (act === 'cl-cardiac-recon') { if (!cl.bestPhase && cl.phase === 'PhaseXact') { toast('PhaseXact محتاج Best Phase الأول'); return; } cl.cardiacRecon = true; toast('Recon — إعادة بناء volume واحد في الطابور'); render(); return; }
  if (act === 'cl-ecg-open') { cl.ecgOpen = true; render(); return; }
  if (act === 'cl-ecg-close') { cl.ecgOpen = false; render(); return; }
  if (act === 'cl-ecg-reset') { cl.ecgExcluded = []; toast('Reset — رجعت كل النبضات'); render(); return; }
  if (act === 'ix-open-recon') { ix.step = 'recon'; guidedCheck('step', 'recon'); render(); return; }
  if (act === 'ix-ecg-done') { ix.step = 'recon'; render(); return; }
  if (act === 'ix-ecg-cancel') { ix.step = 'review'; render(); return; }
  if (act === 'ix-recon-ecg') { ix.step = 'cardiac'; render(); return; }
  if (act === 'ix-recon-go') { ix.reconQueued = true; toast('Reconstruction — الصف المفعّل (0.5 / 0.25 / H-F) اتحوّل لطابور إعادة البناء (الفريم 2:35).'); render(); return; }
  if (act === 'ix-recon-acq') { toast('Acquisition List — التاب ظاهر في الفريم 2:35، بس محتواه مش معروض في الفيديو → غير مقروء.'); return; }
  if (act === 'ix-recon-add') { toast('زرار + لإضافة بريسيت — الفريم 2:35، والقايمة مش معروضة → غير مقروء.'); return; }
  if (act === 'ix-ecg-ref') { toast('Reference Recon — الشاشة بتعمل شريحة على كل طور متاح (الفريم 1:45).'); return; }
  if (act === 'ix-note') { toast(el && el.dataset ? (el.dataset.note || 'غير مقروء من الفريم') : 'غير مقروء من الفريم'); return; }
  if (act.startsWith('sy-')) { if (syAction(act, render)) render(); return; }
  if (act.startsWith('ix-select-')) { ix.selected = +act.split('-')[2]; render(); return; }
  if (act === 'ix-new-patient') { ix.orderOpen = true; guidedCheck('action', act); render(); return; }
  if (act === 'ix-cancel-order') { ix.orderOpen = false; render(); return; }
  if (act === 'ix-save-order') {
    const p = ix.patient;
    if (!p.pid.trim() || !p.family.trim()) { guidedWrong('الحقول الإجبارية (Patient ID وFamily Name) لسه فاضية، فالحفظ مش هيكمل.'); return; }
    ix.patients.unshift({ name: `${p.family} ${p.given}`.trim() || p.pid, pid: p.pid, sex: p.sex || 'M', dob: p.dob || '—', study: '01 Jan 2027 09:12', organ: '—', imgs: 0 });
    ix.orderOpen = false; ix.selected = 0;
    toast('المريض اتسجّل — اضغط Load');
    guidedCheck('action', act); render(); return;
  }
  if (act === 'ix-load') {
    if (ix.selected == null) { guidedWrong('مفيش مريض مختار من الجدول، فمفيش حاجة تحمّلها.'); return; }
    if (guidedCheck('action', act)) { ix.step = 'protocol'; render(); }
    return;
  }
  if (act.startsWith('ix-region-')) { ix.region = act.replace('ix-region-', ''); guidedCheck('action', act); render(); return; }
  if (act.startsWith('ix-proto-')) { ix.protocol = act.replace('ix-proto-', ''); guidedCheck('action', act); render(); return; }
  if (act === 'ix-ff') { ix.ff = ix.ff === 'FF' ? 'HF' : 'FF'; guidedCheck('orientation', ix.ff + '-' + ix.pos); render(); return; }
  if (act === 'ix-pos') { ix.pos = ix.pos === 'SU' ? 'PR' : 'SU'; guidedCheck('orientation', ix.ff + '-' + ix.pos); render(); return; }
  if (act === 'ix-back') { const order = ['registration', 'protocol', 'scan', 'review', 'finish']; const i = order.indexOf(ix.step); if (i > 0) ix.step = order[i - 1]; render(); return; }
  if (act === 'ix-next') {
    const order = ['registration', 'protocol', 'scan', 'review', 'finish']; const i = order.indexOf(ix.step);
    if (ix.step === 'registration' && !ix.selected) { guidedWrong('لسه محمّلتش مريض. اختار صف واضغط Load الأول.'); return; }
    if (ix.step === 'protocol' && !ix.protocol) { guidedWrong('مفيش بروتوكول مختار، والخطوة اللي بعدها محتاجة بروتوكول.'); return; }
    ix.step = order[Math.min(i + 1, order.length - 1)]; render(); return;
  }
  if (act.startsWith('ix-goto-')) { ix.step = act.replace('ix-goto-', ''); guidedCheck('step', ix.step); render(); return; }
  if (act.startsWith('ix-acq-')) { ix.acq = +act.split('-')[2]; guidedCheck('action', act); render(); return; }
  if (act === 'read-dose') { ix.doseRead = true; cl.doseRead = true; guidedCheck('action', act); toast('CTDIvol 0.2 mGy · DLP 6.5 mGy·cm'); render(); return; }
  if (act === 'ix-orient-ok') {
    if (ix.ff === 'FF' && ix.pos === 'SU') { guidedCheck('orientation', 'FF-SU'); toast('الاتجاه اتأكد: Feet First / Supine'); render(); }
    else { guidedWrong('الاتجاه الحالي ' + (ix.ff === 'FF' ? 'Feet First' : 'Head First') + ' / ' + (ix.pos === 'SU' ? 'Supine' : 'Prone') + ' — ظبطه على FF / Supine الأول.'); }
    return;
  }
  if (act === 'ix-confirm') {
    if (!ix.protocol) { guidedWrong('مفيش بروتوكول — ارجع لخطوة Protocol واختار بروتوكول.'); return; }
    ix.confirmed = true; guidedCheck('action', act); toast('اتأكد — استنى مفتاح البدء يضيء'); render(); return;
  }
  if (act === 'ix-quit') { ix.step = 'registration'; ix.selected = null; ix.protocol = null; ix.confirmed = false; toast('الفحص اتقفل'); render(); return; }
  if (act === 'ix-next-patient') { ix.step = 'registration'; toast('اختار المريض التالي من القائمة'); render(); return; }
  if (act === 'open-cardiac') { ix.step = 'cardiac'; render(); return; }
  if (act.startsWith('ecg-beat-')) {
    const i = +act.split('-')[2]; ix.ecgExcluded = ix.ecgExcluded || [];
    ix.ecgExcluded = ix.ecgExcluded.includes(i) ? ix.ecgExcluded.filter(x => x !== i) : [...ix.ecgExcluded, i];
    render(); return;
  }
  if (act.startsWith('phase-')) { ix.phase = act.replace('phase-', ''); render(); return; }
  if (act === 'best-phase') { ix.bestPhase = true; toast('Motion map: أفضل phase اتحددت (67 - 80)'); render(); return; }
  if (act === 'cardiac-recon') {
    if (!ix.bestPhase && ix.phase === 'PhaseXact') { guidedWrong('PhaseXact محتاج Best Phase الأول.'); return; }
    ix.reconDone = true; toast('Reconstruction queued — 1 volume'); render(); return;
  }
  if (act === 'train-open') { S.train = { open: true, kind: null, caseId: null, excluded: [], phase: null, mode: null, ixPick: null, result: null, t0: 0 }; ix.step = 'ecgtrain'; render(); return; }
  if (act === 'train-exit') { S.train = { open: true, kind: null, caseId: null, excluded: [], phase: null, mode: null, ixPick: null, result: null, t0: 0 }; ix.step = 'ecgtrain'; render(); return; }
  if (act === 'train-summary') { S.train.summary = true; S.train.caseId = null; ix.step = 'ecgtrain'; render(); return; }
  if (act === 'train-summary-close') { S.train.summary = false; S.train.caseId = null; ix.step = 'ecgtrain'; render(); return; }
  if (act === 'train-close') { S.train = { open: false, kind: null, caseId: null, excluded: [], phase: null, mode: null, ixPick: null, result: null, t0: 0 }; ix.step = 'cardiac'; render(); return; }
  if (act === 'train-retry') { const id = S.train.caseId; S.train = { open: true, kind: id && id[0] === 'x' ? 'ix' : 'ecg', caseId: id, excluded: [], phase: null, mode: null, ixPick: null, result: null, t0: Date.now() }; render(); return; }
  if (act.startsWith('train-case-')) {
    const id = act.replace('train-case-', '');
    S.train = { open: true, kind: id[0] === 'x' ? 'ix' : 'ecg', caseId: id, excluded: [], phase: null, mode: null, ixPick: null, result: null, t0: Date.now() };
    render(); return;
  }
  if (act.startsWith('train-beat-')) {
    const i = +act.split('-')[2]; const ex = S.train.excluded || [];
    S.train.excluded = ex.includes(i) ? ex.filter(x => x !== i) : [...ex, i]; render(); return;
  }
  if (act.startsWith('train-phase-')) { S.train.phase = act.replace('train-phase-', ''); render(); return; }
  if (act.startsWith('train-mode-')) { S.train.mode = act.replace('train-mode-', ''); render(); return; }
  if (act.startsWith('train-ixpick-')) { S.train.ixPick = act.replace('train-ixpick-', ''); render(); return; }
  if (act === 'train-submit') {
    const t = S.train; const ms = Math.max(1000, Date.now() - (t.t0 || Date.now()));
    const c = ECG_CASES.find(x => x.id === t.caseId) || IX_CASES.find(x => x.id === t.caseId);
    if (!c) { toast('اختار تمرين الأول'); return; }
    let r, text;
    if (ECG_CASES.includes(c)) {
      if (c.mode ? !t.mode : !t.phase) { toast(c.mode ? 'اختار وضع الاستحواذ الأول' : 'اختار الطور الأول قبل التسليم'); return; }
      r = gradeECG(c, t.excluded || [], t.phase, t.mode);
      const parts = [];
      if (r.missed.length) parts.push(`سبت نبضة شاذة (${r.missed.map(i => i + 1).join(', ')}) جوه النبضات المقبولة. ${c.keep}`);
      if (r.extra.length) parts.push(`استبعدت نبضة سليمة (${r.extra.map(i => i + 1).join(', ')}) — ده بيقصّ النبضات المتاحة.`);
      if (!r.phaseOk) parts.push(`${c.mode ? 'وضع الاستحواذ اللي اخترته' : 'الطور اللي اخترته'} مش الأنسب للحالة. ${c.why}`);
      if (!parts.length) parts.push(`قرار صح: ${c.why}`);
      text = parts.join('<br>');
    } else {
      if (!t.ixPick) { toast('اختار طور الأول'); return; }
      r = gradeIX(c, t.ixPick);
      text = r.pass
        ? `قرار صح. ${c.why}`
        : `الطور ${t.ixPick} فيه ${r.motion}. ${c.why}`;
    }
    t.result = { pass: r.pass, critical: r.critical, ms, text, src: c.src };
    S.progress.train = S.progress.train || {};
    const prev = S.progress.train[c.id];
    S.progress.train[c.id] = { pass: r.pass, critical: r.critical, ms, at: new Date().toISOString(), tries: (prev ? prev.tries || 1 : 0) + 1 };
    saveProgress(); render(); return;
  }
  if (act === 'ix-apps') { toast('تاب Apps — لسه مش مبني في النسخة التجريبية'); return; }

  if (act.startsWith('cat-')) { cl.cat = act.replace('cat-', ''); guidedCheck('action', act); render(); return; }
  if (act.startsWith('region-')) { cl.region = act.replace('region-', ''); cl.protocol = null; guidedCheck('action', act); render(); return; }
  if (act.startsWith('proto-')) { cl.protocol = act.replace('proto-', ''); guidedCheck('action', act); render(); return; }
  if (act.startsWith('tab-')) { cl.tab = act.replace('tab-', ''); cl.planning = false; guidedCheck('action', act); render(); return; }
  if (act === 'cl-scanplan') { cl.planning = true; guidedCheck('action', act); render(); return; }
  if (act === 'cl-confirm') { cl.confirmed = true; guidedCheck('action', act); toast('البروتوكول اتثبت'); render(); return; }
  if (act === 'cl-scan') { if (!cl.confirmed) { guidedWrong('الفحص محتاج Confirm قبل ما تضغط Scan.'); return; } toast('Scan — الطاولة بتتحرك لمكان البداية'); return; }
  if (act === 'cl-quit') { toast('Quit Exam'); return; }
  if (act.startsWith('acq-')) { cl.acqSel = +act.split('-')[1]; render(); return; }
}

/* ------------------------------ render ------------------------------ */
function render() {
  clearLongPress();
  const r = S.route;
  let html = '';
  if (r[0] === 'home' || !r[0]) html = homeScreen();
  else if (r[0] === 'v') html = vendorScreen(r[1]);
  else if (r[0] === 'f') html = familyScreen(r[1], r[2]);
  else if (r[0] === 'm') html = modelScreen(r[1], r[2], r[3]);
  else if (r[0] === 'sim') html = simScreen(r[1], r[2], r[3]);
  else if (r[0] === 'tools') html = toolsScreen();
  else if (r[0] === 'refs') html = refsScreen();
  else if (r[0] === 'search') html = searchScreen();
  else if (r[0] === 'quiz') html = quizScreen(r[1] || 'instinx');
  else html = homeScreen();

  app.innerHTML = html;
  document.body.classList.toggle('has-hud', !!document.querySelector('.hud'));
  const _hud = document.querySelector('.hud');
  document.documentElement.style.setProperty('--hudh', (_hud ? _hud.offsetHeight : 0) + 'px');
  app.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { location.hash = b.dataset.back; });
  if (r[0] === 'sim') {
    bindViewport();
    const root = app.querySelector('.console');
    if (root) bindConsole(root, dispatch);
    app.querySelectorAll('[data-range]').forEach(inp => {
      inp.addEventListener('input', () => {
        if (inp.dataset.range === 'x') S.cl.rangeX = +inp.value;
        else S.cl.rangeW = Math.max(20, +inp.value - (S.cl.rangeX ?? 60));
        guidedCheck('action', 'drag-range');
        render();
      });
    });
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  saveProgress();
}

/* ------------------------------ globals for inline handlers ------------------------------ */
window.openCardUI = (id) => openCard(id);
window.filterTools = (q) => {
  const t = q.trim().toLowerCase();
  const ids = Object.keys(ELEMENTS).filter(id => {
    const e = ELEMENTS[id];
    return !t || e.en.toLowerCase().includes(t) || e.ar.includes(q.trim()) || (e.fn || '').includes(q.trim());
  });
  const list = document.getElementById('toolList');
  if (list) list.innerHTML = toolRows(ids);
};
window.startMissionUI = (fam, id) => {
  if (fam === 'instinx') { S.ix = { ...S.ix, step: 'registration', selected: null, protocol: null, orderOpen: false, confirmed: false }; }
  else { S.cl = { ...S.cl, cat: 'adult', region: null, protocol: null, tab: 'protocol', planning: false, confirmed: false }; }
  startMission(fam, id);
  go(['sim', fam, 'guided']);
};
window.cancelMission = () => { S.mission = null; S.mode = 'explore'; render(); };
window.toggleInfo = () => { S.infoMode = !S.infoMode; toast(S.infoMode ? 'وضع المعلومات: الضغط بيفتح البطاقة' : 'وضع المعلومات مقفول'); };
window.toggleSpots = () => {
  S.hotspots = !S.hotspots;
  const c = app.querySelector('.console');
  if (c) c.classList.toggle('hotspots', S.hotspots);
  toast(S.hotspots ? 'العناصر الموثّقة مظللة' : 'التظليل اتقفل');
};
window.answerQuiz = (fam, qi, ai, el) => {
  const q = QUIZ[fam][qi];
  const card = el.closest('.qcard');
  card.querySelectorAll('.opt').forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('ok');
    else if (i === ai) b.classList.add('no');
  });
  card.querySelector('.why').classList.remove('hidden');
  card.querySelector('.why').textContent = q.why;
  card.dataset.answered = ai;
  const answered = [...document.querySelectorAll('.qcard')].filter(c => c.dataset.answered);
  if (answered.length === QUIZ[fam].length) {
    const score = answered.filter(c => {
      const i = +c.dataset.q;
      return +c.dataset.answered === QUIZ[fam][i].correct;
    }).length;
    const best = S.progress.quizBest[fam] || 0;
    if (score > best) S.progress.quizBest[fam] = score;
    saveProgress();
    openSheet(`<h3>نتيجتك: ${score} / ${QUIZ[fam].length}</h3>
      <div class="field"><div class="v">${score === QUIZ[fam].length ? 'كامل. تمام.' : 'راجع البطاقات اللي غلطت فيها من صفحة الأدوات، وبعدها جرّب تاني.'}</div></div>
      <button class="btn" data-close onclick="location.hash='#/f/canon/${fam}'">رجوع</button>`);
  }
};

window.toggleHints = () => { S.hints = !S.hints; render(); toast(S.hints ? 'التلميحات شغالة' : 'وضع من غير تلميحات — قياس الاستقلال'); };
window.showHint = () => {
  if (!S.hints) { toast('وضع من غير تلميحات مقفول'); return; }
  const st = missionStep();
  if (!st) return;
  let el = null;
  if (st.expect.type === 'field') el = document.querySelector(`[data-field="${st.expect.value}"]`);
  else el = document.querySelector(`[data-act="${st.expect.value}"]`);
  if (!el) { toast('مفيش عنصر ظاهر دلوقتي — تأكد إنك في الشاشة الصح'); return; }
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1800);
  toast('العنصر المطلوب بيتلمّع دلوقتي');
};
/* ---- console viewport controls ---- */
S.view = { z: 1, x: 0, y: 0 };
function applyView() {
  const st = document.getElementById('cxstage');
  if (!st) return;
  const z = S.view.z;
  st.style.transform = `translate(${S.view.x}px,${S.view.y}px) scale(${z})`;
  st.style.width = (100 / z) + '%';
  const lab = document.getElementById('zlabel');
  if (lab) lab.textContent = Math.round(z * 100) + '%';
}
window.zoomBy = (d) => { S.view.z = Math.min(2.5, Math.max(0.5, +(S.view.z + d).toFixed(2))); applyView(); };
window.toggleFull = () => {
  document.body.classList.toggle('cxfull');
  setTimeout(applyView, 60);
};
function fitConsole() { applyView(); }
function bindViewport() {
  const v = document.getElementById('cxview');
  if (!v) return;
  fitConsole();
  let start = null, baseZ = 1, baseX = 0, baseY = 0, pinch = null;
  const pts = (e) => Array.from(e.touches || []);
  const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  v.addEventListener('touchstart', (e) => {
    const t = pts(e);
    if (t.length === 2) { pinch = { d: dist(t[0], t[1]), z: S.view.z, x: S.view.x, y: S.view.y }; start = null; }
    else if (t.length === 1) { start = { x: t[0].clientX - S.view.x, y: t[0].clientY - S.view.y, ox: t[0].clientX, oy: t[0].clientY, moved: false }; }
  }, { passive: true });
  v.addEventListener('touchmove', (e) => {
    const t = pts(e);
    if (pinch && t.length === 2) {
      const nd = dist(t[0], t[1]);
      S.view.z = Math.min(2.5, Math.max(0.5, +(pinch.z * (nd / pinch.d)).toFixed(2)));
      applyView();
      e.preventDefault();
    } else if (start && t.length === 1) {
      if (!start.moved) {
        if (Math.hypot(t[0].clientX - start.ox, t[0].clientY - start.oy) < 10) return;
        start.moved = true;
      }
      S.view.x = t[0].clientX - start.x; S.view.y = t[0].clientY - start.y; applyView();
    }
  }, { passive: false });
  v.addEventListener('touchend', () => { pinch = null; start = null; }, { passive: true });
  // mouse drag + wheel for desktop testing
  let drag = null;
  v.addEventListener('mousedown', (e) => { if (e.target.closest('.cxzoom')) return; drag = { x: e.clientX - S.view.x, y: e.clientY - S.view.y, ox: e.clientX, oy: e.clientY, moved: false }; });
  window.addEventListener('mouseup', () => drag = null);
  v.addEventListener('mousemove', (e) => { if (!drag) return; if (!drag.moved) { if (Math.hypot(e.clientX - drag.ox, e.clientY - drag.oy) < 8) return; drag.moved = true; } S.view.x = e.clientX - drag.x; S.view.y = e.clientY - drag.y; applyView(); });
  v.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); zoomBy(e.deltaY > 0 ? -0.1 : 0.1); }, { passive: false });
}

window.__ctsimHud = () => {
  const m = currentMission(), st = missionStep();
  const hud = document.querySelector('.hud');
  if (!hud || !m || !st) return;
  hud.querySelector('.task').textContent = st.prompt;
  const cnt = hud.querySelector('.mh .cnt');
  if (cnt) cnt.textContent = `خطوة ${S.mission.idx + 1}/${m.steps.length}`;
  hud.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('on', i < S.mission.idx));
};

/* ------------------------------ boot ------------------------------ */
window.addEventListener('hashchange', () => {
  S.route = parseHash();
  S.infoMode = false;
  closeSheet();
  if (S.route[0] !== 'sim') { S.mission = null; S.mode = 'explore'; }
  render();
});

loadProgress();
if (!S.progress.disclaimerAck) {
  openSheet(`
    <h3>محاكي تدريبي مستقل</h3>
    <div class="field"><div class="k">عربي</div><div class="v">التطبيق ده محاكي تدريبي مستقل لواجهات أجهزة الـCT، ومش متصل بأي جهاز حقيقي. ممنوع استخدامه للتحكم في جهاز CT أو لاتخاذ أي قرار فحص لمريض. المحتوى مبني من مراجع تعليمية، وأي جزء غير مؤكد مكتوب إنه غير مؤكد.</div></div>
    <div class="field"><div class="k">English</div><div class="v" style="direction:ltr;text-align:left">This is an independent training simulator of CT console interfaces. It is not connected to any real scanner and must not be used to control a CT system or to make any patient scanning decision. Content is built from educational references; anything unverified is labelled as unverified.</div></div>
    <button class="btn" id="ackBtn">فهمت · I understand</button>
  `);
  document.getElementById('ackBtn').onclick = () => { S.progress.disclaimerAck = true; saveProgress(); closeSheet(); };
}
S.route = parseHash();
if (S.route[0] === 'sim' && S.route[2] === 'guided' && !S.mission) {
  S.route = ['f', 'canon', S.route[1]];
}
render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
