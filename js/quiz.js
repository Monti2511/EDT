// Quiz with five Leitner boxes; wrong answers go back to box 1 and come up more often. Questions are built from the data; progress is kept in localStorage.

const QK = 'dt-quiz';
const BOX_W = [0, 8, 4, 2, 1, 0.4];
const WEAK = new Set(['paleocene', 'eocene', 'oligocene', 'miocene', 'pliocene', 'pleistocene', 'holocene', 'ordovician', 'permian']);
let progress = { items: {}, eras: {} };
try {
  const saved = JSON.parse(localStorage.getItem(QK));
  if (saved && saved.items) progress = saved;
} catch (e) {}
const saveProgress = () => { try { localStorage.setItem(QK, JSON.stringify(progress)); } catch (e) {} };
const quiz = { open: false, q: null, answered: null, resetArm: false };

const LEAVES = Object.values(NODE).filter((n) => !n.c);
const weakAge = (a) => unitsAt(a).some((u) => WEAK.has(u.id));
const weightOf = (key, weak) => { const it = progress.items[key]; return it ? BOX_W[it.box] : weak ? 8 : 3; };
const quizEvents = () => E.filter((e) => state.study === 'all' || (state.study === 'mine') === STUDIED.has(e.id));
const eventWeight = (e) => weightOf(`e:${e.id}`, weakAge(e.age));
const ageOf = (e) => `${e.approx ? '~' : ''}${shortAge(e.age)}`;
const eraKey = (a) => (a == null ? 'tree' : a > 538.8 ? 'pre' : a > 251.902 ? 'pz' : a > 66 ? 'mz' : 'cz');

function pick(arr, wfn) {
  const ws = arr.map(wfn);
  let r = Math.random() * ws.reduce((t, w) => t + w, 0);
  for (let i = 0; i < arr.length; i++) { r -= ws[i]; if (r <= 0) return arr[i]; }
  return arr[arr.length - 1];
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function lcaDepth(x, y) {
  const A = taxChain(x.k), B = new Set(taxChain(y.k));
  let d = 0;
  A.forEach((n, i) => { if (B.has(n)) d = i; });
  return d;
}

function qOrder() {
  const ev = quizEvents();
  if (ev.length < 2) return null;
  const a = pick(ev, eventWeight);
  const dist = (e) => Math.abs(Math.log((e.age + 0.001) / (a.age + 0.001)));
  const near = ev.filter((e) => e !== a && Math.abs(e.age - a.age) > Math.max(0.0005, a.age * 0.01)).sort((x, y) => dist(x) - dist(y)).slice(0, 6);
  if (!near.length) return null;
  const b = near[Math.floor(Math.random() * near.length)];
  const older = a.age > b.age ? a : b;
  return { type: 'order', key: `e:${a.id}`, age: a.age, focus: older.id,
    prompt: () => S().qOrder,
    options: shuffle([a, b]).map((e) => ({ label: () => L(e, 'name'), ok: e === older })),
    explain: () => `${L(a, 'name')}: ${ageOf(a)} · ${L(b, 'name')}: ${ageOf(b)}` };
}

function qPlace() {
  const ev = quizEvents().filter((e) => e.end === undefined);
  if (!ev.length) return null;
  const e = pick(ev, eventWeight);
  const chain = unitsFor(e).filter((u) => u.rank >= 1);
  const u = chain.find((x) => { const f = (x.start - e.age) / (x.start - x.end); return f > 0.05 && f < 0.95; }) || chain[chain.length - 1] || U[0];
  return { type: 'place', key: `e:${e.id}`, age: e.age, eventId: e.id, unitId: u.id, focus: e.id,
    prompt: () => S().qPlace(L(e, 'name')),
    hint: () => S().qPlaceHint(L(u, 'name')),
    explain: () => `${L(e, 'name')}: ${ageOf(e)}` };
}

function qPeriod() {
  const ev = quizEvents();
  if (!ev.length) return null;
  const e = pick(ev, eventWeight);
  const epoch = e.age < 66 && Math.random() < 0.6;
  const rank = epoch ? 3 : 2;
  const unit = unitsFor(e).find((u) => u.rank === rank);
  if (!unit) return null;
  const same = U.filter((u) => u.rank === rank).sort((a, b) => b.start - a.start);
  const i = same.indexOf(unit);
  const wrong = same.filter((u) => u !== unit).sort((a, b) => Math.abs(same.indexOf(a) - i) - Math.abs(same.indexOf(b) - i)).slice(0, 3);
  return { type: 'period', key: `e:${e.id}`, age: e.age, focus: e.id,
    prompt: () => (epoch ? S().qEpoch : S().qPeriod)(L(e, 'name')),
    options: shuffle([unit, ...wrong]).map((u) => ({ label: () => L(u, 'name'), ok: u === unit })),
    explain: () => `${L(e, 'name')}: ${ageOf(e)} · ${L(unit, 'name')} (${shortAge(unit.start)} – ${shortAge(unit.end)})` };
}

function qGroup() {
  const ev = quizEvents().filter((e) => TAX[e.id]);
  if (!ev.length) return null;
  const e = pick(ev, eventWeight);
  const chain = taxChain(TAX[e.id]);
  const levels = chain.slice(2);
  if (!levels.length) return null;
  const n = levels[Math.floor(Math.random() * levels.length)];
  const parent = NODE[UP[n.k]];
  let pool = (parent.c || []).filter((c) => c !== n);
  const gp = UP[parent.k] ? NODE[UP[parent.k]] : null;
  if (pool.length < 3 && gp) pool = pool.concat((gp.c || []).filter((c) => c !== parent));
  if (!pool.length) return null;
  return { type: 'group', key: `e:${e.id}`, age: e.age, focus: e.id,
    prompt: () => S().qGroup(L(e, 'name')),
    options: shuffle([n, ...shuffle(pool).slice(0, 3)]).map((x) => ({ label: () => L(x, 'n'), ok: x === n })),
    explain: () => chain.map((x) => L(x, 'n')).join(' › ') };
}

function qCloser() {
  const t = pick(LEAVES, (n) => weightOf(`t:${n.k}`, false));
  const others = shuffle(LEAVES.filter((n) => n !== t));
  for (const a of others) {
    for (const b of others) {
      if (a === b) continue;
      const da = lcaDepth(t, a), db = lcaDepth(t, b);
      if (da <= db) continue;
      const ct = taxChain(t.k);
      return { type: 'closer', key: `t:${t.k}`, age: null, tree: t.k,
        prompt: () => S().qCloser(L(t, 'n')),
        options: shuffle([a, b]).map((x) => ({ label: () => L(x, 'n'), ok: x === a })),
        explain: () => S().closerExp(L(t, 'n'), L(a, 'n'), L(ct[da], 'n'), L(b, 'n'), L(ct[db], 'n')) };
    }
  }
  return null;
}

function qMeaning() {
  const pool = U.filter((u) => u.rank >= 2 || ['paleozoic', 'mesozoic', 'cenozoic'].includes(u.id));
  const u = pick(pool, (x) => weightOf(`u:${x.id}`, WEAK.has(x.id)));
  const wrong = shuffle(pool.filter((x) => x !== u && x.rank === u.rank)).slice(0, 3);
  return { type: 'meaning', key: `u:${u.id}`, age: u.start, focus: u.id,
    prompt: () => S().qMeaning(L(u, 'name')),
    options: shuffle([u, ...wrong]).map((x) => ({ label: () => L(x, 'meaning'), ok: x === u })),
    explain: () => L(u, 'desc') };
}

function qTF() {
  const i = pick(STATEMENTS.map((_, n) => n), (n) => weightOf(`s:${n}`, false));
  const st = STATEMENTS[i];
  const f = byId[st.focus];
  return { type: 'tf', key: `s:${i}`, age: f ? (f.age != null ? f.age : f.start) : null, focus: st.focus,
    prompt: () => S().qTF,
    statement: () => st[state.lang],
    options: [true, false].map((v) => ({ label: () => (v ? S().tTrue : S().tFalse), ok: v === st.t })),
    explain: () => st.why[state.lang] };
}

function qLife() {
  const ev = quizEvents().filter((e) => e.type === 'taxon');
  if (ev.length < 2) return null;
  const a = pick(ev, eventWeight);
  const near = ev.filter((e) => e !== a).sort((x, y) => Math.abs(Math.log((x.age + 0.01) / (a.age + 0.01))) - Math.abs(Math.log((y.age + 0.01) / (a.age + 0.01)))).slice(0, 4);
  const b = near[Math.floor(Math.random() * near.length)];
  const span = (e) => `${L(e, 'name')}: ${ageOf(e)} – ${e.living ? S().living : shortAge(e.end)}`;
  const explain = () => `${span(a)} · ${span(b)}`;
  if (Math.random() < 0.6) {
    const overlap = a.end < b.age && b.end < a.age;
    return { type: 'overlap', key: `e:${a.id}`, age: a.age, focus: a.id,
      prompt: () => S().qOverlap(L(a, 'name'), L(b, 'name')),
      options: [true, false].map((v) => ({ label: () => (v ? S().yes : S().no), ok: v === overlap })),
      explain };
  }
  const da = a.age - a.end, db = b.age - b.end;
  if (Math.abs(da - db) < Math.max(da, db) * 0.15) return null;
  return { type: 'longer', key: `e:${a.id}`, age: a.age, focus: a.id,
    prompt: () => S().qLonger,
    options: shuffle([a, b]).map((e) => ({ label: () => L(e, 'name'), ok: (e === a) === (da > db) })),
    explain };
}

const BUILDERS = [[qOrder, 2], [qPlace, 2], [qPeriod, 2], [qGroup, 1.5], [qLife, 1.2], [qCloser, 1], [qMeaning, 1], [qTF, 1]];

function record(q, ok) {
  const it = progress.items[q.key] || { box: 1, seen: 0 };
  it.seen += 1;
  it.box = ok ? Math.min(5, it.box + 1) : 1;
  progress.items[q.key] = it;
  const ek = eraKey(q.age);
  const s = progress.eras[ek] || [0, 0];
  s[1] += 1;
  if (ok) s[0] += 1;
  progress.eras[ek] = s;
  saveProgress();
}

function nextQuestion() {
  let q = null;
  for (let i = 0; i < 12 && !q; i++) q = pick(BUILDERS, (b) => b[1])[0]();
  quiz.q = q;
  quiz.answered = null;
  quiz.resetArm = false;
  state.guess = null;
  state.hide = null;
  if (q && q.type === 'place') {
    state.hide = q.eventId;
    const u = byId[q.unitId];
    zoomTo(u.start, u.end);
    toChart();
  }
  renderChart();
  drawList();
  renderQuiz();
}

function renderQuiz() {
  const p = $('quiz');
  p.hidden = !quiz.open;
  if (!quiz.open) return;
  const s = S(), q = quiz.q, a = quiz.answered;
  const items = Object.values(progress.items);
  const mastered = items.filter((i) => i.box >= 4).length;
  const total = E.length + U.length + LEAVES.length + STATEMENTS.length;
  let html = `<div class="qhead"><b>${s.quizTitle}</b><small>${mastered} ${s.mastered} · ${items.length - mastered} ${s.shaky} · ${Math.max(0, total - items.length)} ${s.unseen}</small><button class="qx" data-q="close" aria-label="${s.close}">×</button></div>`;
  if (!q) {
    html += `<p class="qhint">${s.noQ}</p>`;
  } else {
    html += `<p class="qp">${q.prompt()}</p>`;
    if (q.statement) html += `<p class="qs">${q.statement()}</p>`;
    if (q.hint && !a) html += `<p class="qhint">${q.hint()}</p>`;
    if (q.options) {
      html += `<div class="qopts">${q.options.map((o, i) => {
        const cls = a ? (o.ok ? ' ok' : a.choice === i ? ' bad' : '') : '';
        return `<button class="qopt${cls}" data-opt="${i}"${a ? ' disabled' : ''}>${o.label()}</button>`;
      }).join('')}</div>`;
    }
    if (a) {
      html += `<div class="qfb${a.ok ? '' : ' miss'}"><b>${a.ok ? s.right : s.wrong}</b>`;
      if (q.type === 'place') html += `<span>${s.offBy(durText(a.diff), nf(a.pct, 1))}</span>`;
      html += `<span>${q.explain()}</span></div>`;
      html += `<div class="qact"><button class="go" data-q="next">${s.next}</button>${q.focus || q.tree ? `<button class="go" data-q="show">${s.show}</button>` : ''}</div>`;
    }
  }
  html += `<div class="qbars"><span class="kind">${s.eraAcc}</span>${['pre', 'pz', 'mz', 'cz', 'tree'].map((k) => {
    const [r, t] = progress.eras[k] || [0, 0];
    const pc = t ? Math.round((r / t) * 100) : 0;
    return `<div><span>${s.eraNames[k]}</span><i><em style="width:${pc}%"></em></i><span>${t ? `${pc}%` : '–'}</span></div>`;
  }).join('')}</div>`;
  html += `<div class="qfoot"><small>${s.progressNote}</small><button class="linkish" data-q="reset">${quiz.resetArm ? s.resetConfirm : s.reset}</button></div>`;
  p.innerHTML = html;
}

function openQuiz() {
  quiz.open = true;
  $('quizbtn').setAttribute('aria-pressed', 'true');
  nextQuestion();
}

function closeQuiz() {
  quiz.open = false;
  state.hide = null;
  state.guess = null;
  $('quizbtn').setAttribute('aria-pressed', 'false');
  renderQuiz();
  renderChart();
  drawList();
}

$('quizbtn').onclick = () => (quiz.open ? closeQuiz() : openQuiz());

$('quiz').addEventListener('click', (ev) => {
  const o = ev.target.closest('[data-opt]');
  if (o && quiz.q && !quiz.answered) {
    const i = Number(o.dataset.opt);
    const ok = quiz.q.options[i].ok;
    quiz.answered = { ok, choice: i };
    record(quiz.q, ok);
    renderQuiz();
    return;
  }
  const b = ev.target.closest('[data-q]');
  if (!b) return;
  const act = b.dataset.q;
  if (act === 'close') closeQuiz();
  else if (act === 'next') nextQuestion();
  else if (act === 'show') {
    const q = quiz.q;
    closeQuiz();
    if (q.tree) revealTree(q.tree);
    else if (byId[q.focus].rank !== undefined) showUnit(q.focus);
    else showFind(q.focus);
  } else if (act === 'reset') {
    if (quiz.resetArm) { progress = { items: {}, eras: {} }; saveProgress(); quiz.resetArm = false; } else quiz.resetArm = true;
    renderQuiz();
  }
});

$('chart').addEventListener('click', (ev) => {
  if (!quiz.open || !quiz.q || quiz.q.type !== 'place' || quiz.answered || !ev.target.closest('.track')) return;
  ev.stopImmediatePropagation();
  ev.preventDefault();
  const { left, width } = trackBox();
  const f = Math.min(1, Math.max(0, (ev.clientX - left) / width));
  const span = state.from - state.to;
  const guess = state.from - f * span;
  const e = byId[quiz.q.eventId];
  const diff = Math.abs(guess - e.age);
  const ok = diff <= span * 0.05;
  quiz.answered = { ok, diff, pct: (diff / span) * 100 };
  state.guess = guess;
  state.hide = null;
  record(quiz.q, ok);
  select(e.id);
  renderQuiz();
}, true);
