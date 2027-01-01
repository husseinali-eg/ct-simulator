// الحالة المشتركة + التخزين + الأدوات المساعدة
import { ELEMENTS, CONF, MISSIONS } from './data.js';

const KEY = 'ctsim.v1';

export const S = {
  route: ['home'],
  mode: 'explore',
  fam: 'instinx',
  model: null,
  version: null,
  hotspots: false,
  infoMode: false,
  ix: {
    step: 'registration',
    patient: { pid: '', family: '', given: '', middle: '', dob: '', sex: 'M', weight: '', accession: '' },
    selected: null,
    region: null,
    protocol: null,
    ff: 'FF', pos: 'SU',
    acq: 0,
    confirmed: false,
    doseRead: false,
    patients: [
      { name: 'XXXXXX-015', pid: '999999-015', sex: 'M', dob: '', study: '20 Jun 2024 16:57:13', organ: 'CHESTABD', imgs: 5126 },
      { name: 'XXXXXX-013', pid: '999999-013', sex: 'M', dob: '', study: '20 Jun 2024 15:00:29', organ: 'CHESTABD', imgs: 476 },
      { name: 'XXXXXX-011', pid: '999999-011', sex: 'M', dob: '', study: '20 Jun 2024 14:53:49', organ: 'CHEST', imgs: 330 },
      { name: 'Quality Assurance', pid: 'QA', sex: '', dob: '', study: '25 Jun 2024 14:32:50', organ: '', imgs: 15 }
    ]
  },
  cl: {
    cat: 'adult', region: null, protocol: null, tab: 'protocol',
    acqSel: 0, confirmed: false, doseRead: false, rangeDragged: false,
    kv: 120, ma: 50
  },
  train: { open: false, kind: null, caseId: null, excluded: [], phase: null, ixPick: null, result: null, t0: 0 },
  mission: null, // {fam, id, idx}
  mistakes: [],
  hints: true,
  progress: { lastRoute: null, visited: {}, missionsDone: {}, quizBest: {}, favs: [], train: {} }
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) Object.assign(S.progress, JSON.parse(raw));
  } catch (e) { /* ignore */ }
}
export function saveProgress() {
  try {
    S.progress.lastRoute = '#' + S.route.join('/');
    localStorage.setItem(KEY, JSON.stringify(S.progress));
  } catch (e) { /* ignore */ }
}

export function toast(msg, ms = 2200) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add('hidden'), ms);
}

export function closeSheet() {
  document.getElementById('overlay').classList.add('hidden');
  document.getElementById('overlay').innerHTML = '';
}

export function openSheet(html) {
  const ov = document.getElementById('overlay');
  ov.innerHTML = `<div class="sheet">${html}</div>`;
  ov.classList.remove('hidden');
  ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
  ov.querySelectorAll('[data-close]').forEach(b => b.onclick = closeSheet);
}

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export { esc };

export function openCard(id) {
  const e = ELEMENTS[id];
  if (!e) { toast('مفيش بطاقة لهذا العنصر بعد.'); return; }
  const conf = CONF[e.conf] || CONF.C;
  const src = (e.src || []).map(s => {
    if (s.u) return `<div>• ${esc(s.t)}<br><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.u)}</a></div>`;
    return `<div>• ${esc(s.t)}</div>`;
  }).join('');
  openSheet(`
    <h3>${esc(e.ar)}</h3>
    <div class="en-name">${esc(e.en)}</div>
    <span class="confpill ${conf.cls}">${conf.label}</span>
    <div class="field"><div class="k">الوظيفة</div><div class="v">${esc(e.fn)}</div></div>
    <div class="field"><div class="k">متى تستخدمها</div><div class="v">${esc(e.when)}</div></div>
    <div class="field"><div class="k">كيف تستخدمها</div><div class="v">${esc(e.how)}</div></div>
    <div class="field"><div class="k">أخطاء شائعة</div><ul>${(e.err || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="field"><div class="k">مثال عملي</div><div class="v">${esc(e.ex)}</div></div>
    <div class="src"><div class="k" style="margin-bottom:6px">المصادر</div>${src}</div>
    <div style="height:14px"></div>
    <button class="btn ghost" data-close>إغلاق</button>
  `);
}

// ---------------- محرك المهام ----------------
export function startMission(fam, id) {
  const list = MISSIONS[fam] || [];
  const m = list.find(x => x.id === id);
  if (!m) return;
  S.mission = { fam, id, idx: 0 };
  S.mistakes = [];
  S.mode = 'guided';
}

export function currentMission() {
  if (!S.mission) return null;
  return (MISSIONS[S.mission.fam] || []).find(m => m.id === S.mission.id) || null;
}

export function missionStep() {
  const m = currentMission();
  if (!m) return null;
  return m.steps[S.mission.idx] || null;
}

export function guidedCheck(type, value) {
  if (S.mode !== 'guided' || !S.mission) return true;
  const st = missionStep();
  if (!st) return true;
  if (st.expect.type === type && String(st.expect.value) === String(value)) {
    S.mission.idx++;
    if (typeof window !== 'undefined' && window.__ctsimHud) window.__ctsimHud();
    const m = currentMission();
    if (S.mission.idx >= m.steps.length) {
      S.progress.missionsDone[S.mission.id] = true;
      saveProgress();
      showMissionDone(m);
      S.mission = null;
      S.mode = 'explore';
    }
    return true;
  }
  // إجراء مختلف عن المطلوب
  if (type === 'action' || type === 'step' || type === 'orientation') {
    if (st.sev === 'soft') {
      // خطأ بسيط: ما نوقفش التدريب — نسجّله ونكمل
      S.mistakes.push({ step: st.prompt, did: value });
      toast('مش ده بالظبط، بس كمّل — هنراجعها في آخر التدريب', 2600);
    } else {
      showWrong(st, value);
    }
  }
  return false;
}

export function guidedWrong(msg) {
  if (S.mode !== 'guided' || !S.mission) { toast(msg); return; }
  const st = missionStep();
  if (!st) { toast(msg); return; }
  openSheet(`
    <h3 style="color:#ff8b8b">مش ده المطلوب دلوقتي</h3>
    <div class="field rightbox" style="padding:10px 12px;background:rgba(224,85,85,.08);border-radius:10px">
      <div class="k">المطلوب</div><div class="v">${esc(st.prompt)}</div>
    </div>
    <div class="field"><div class="k">ليه اللي عملته مش صح</div><div class="v">${esc(msg || st.wrong)}</div></div>
    <button class="btn" data-close>رجعت، أكمل</button>
  `);
}

function showWrong(step, value) {
  openSheet(`
    <h3 style="color:#ff8b8b">مش ده المطلوب دلوقتي</h3>
    <div class="field rightbox" style="padding:10px 12px;background:rgba(224,85,85,.08);border-radius:10px">
      <div class="k">المطلوب</div><div class="v">${esc(step.prompt)}</div>
    </div>
    <div class="field"><div class="k">ليه اللي عملته مش صح</div><div class="v">${esc(step.wrong)}</div></div>
    <button class="btn" data-close>رجعت، أكمل</button>
    <div style="height:8px"></div>
    <button class="btn ghost" data-close>إلغاء التدريب</button>
  `);
}

function showMissionDone(m) {
  const soft = S.mistakes || [];
  openSheet(`
    <h3 style="color:#7ee2b8">خلصت المهمة ✓</h3>
    <div class="field"><div class="v">${esc(m.title)} — كل الخطوات اتنفذت بالترتيب الصح.</div></div>
    <div class="field"><div class="k">تقييم بعد المهمة</div><div class="v">${soft.length === 0 ? 'من غير أي زلة في الخطوات الحرجة.' : `عدد الزلات البسيطة: ${soft.length}<ul>${soft.map(x => `<li>${esc(x.step)}</li>`).join('')}</ul>الأخطاء البسيطة مسجّلة هنا بس، ما وقفتش التدريب.`}</div></div>
    <div class="field"><div class="k">تحب تعمل إيه بعد كده</div><div class="v">جرّب الاختبار القصير على نفس الواجهة، أو مهمة تانية من قائمة التدريب.</div></div>
    <button class="btn" data-close onclick="location.hash='#/quiz/${m.id.startsWith('ix') ? 'instinx' : 'classic'}'">اختبار قصير</button>
    <div style="height:8px"></div>
    <button class="btn ghost" data-close>تمام</button>
  `);
}
