// Shared state and helpers (state, byId, S, L, ageText, xOf...), tree indexes (NODE, UP, TAX), and drawing of the strata bands, axis, overview bar and presets.

const TAX = { chengjiang: 'vert', jaws: 'gnath', tiktaalik: 'sarco', tetrapods: 'tetra', amniotes: 'amn', synapsids: 'syn', dimetrodon: 'pely',
  pareiasaurs: 'para', eunotosaurus: 'turt', odontochelys: 'turt', lystrosaurus: 'ther', archosaurs: 'arch', dinos: 'dino', pterosaurs: 'ptero',
  mammals: 'mam', jurmammals: 'mam', archaeopteryx: 'birds', metatherians: 'mars', australia: 'mars', placentals: 'plac', mosasaurs: 'squam',
  primates: 'prim', whales: 'cetart', ambulocetus: 'cetart', basilosaurus: 'cetart', baleen: 'cetart', canids: 'carn', dingo: 'carn',
  paraceratherium: 'peris', megalodon: 'chond', hominins: 'prim', lucy: 'prim', homo: 'prim', sapiens: 'prim' };
const NODE = {}, UP = {};
(function walk(n, parent) {
  if (!n.k) n.k = `n${Object.keys(NODE).length}`;
  NODE[n.k] = n;
  UP[n.k] = parent;
  (n.c || []).forEach((c) => walk(c, n.k));
})(TREE, null);
function taxChain(k) {
  const out = [];
  for (let x = k; x; x = UP[x]) out.unshift(NODE[x]);
  return out;
}

const ALL = [...U, ...E];
const byId = Object.fromEntries(ALL.map((x) => [x.id, x]));
const catNo = Object.fromEntries(ALL.map((x, i) => [x.id, String(i + 1).padStart(3, '0')]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = { from: 4567, to: 0, sel: 'phanerozoic', study: 'all', lang: 'en', taxOpen: false };
try { if (localStorage.getItem('dt-lang') === 'es') state.lang = 'es'; } catch (e) {}
const $ = (id) => document.getElementById(id);
const tracks = [$('t0'), $('t1'), $('t2'), $('t3')];

const S = () => I18N[state.lang];
const L = (o, k) => (state.lang === 'es' && o.es && o.es[k] != null ? o.es[k] : o[k]);
const nf = (n, d) => n.toLocaleString(state.lang === 'es' ? 'es-ES' : 'en', { maximumFractionDigits: d });
const big = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function ageText(a) {
  const es = state.lang === 'es';
  if (a <= 0) return es ? 'hoy' : 'today';
  if (a >= 1000) return es ? `hace ${big(a)} millones de años` : `${nf(a / 1000, 3)} billion years ago`;
  if (a >= 1) return es ? `hace ${nf(a, 2)} millones de años` : `${nf(a, 2)} million years ago`;
  return es ? `hace ${nf(Math.round(a * 1e6), 0)} años` : `${nf(Math.round(a * 1e6), 0)} years ago`;
}
const approxText = (a) => (state.lang === 'es' ? `${ageText(a)} (aprox.)` : `About ${ageText(a)}`);
function shortAge(a) {
  if (a <= 0) return state.lang === 'es' ? 'hoy' : 'now';
  if (a >= 1000) return `${nf(a / 1000, 3)} Ga`;
  if (a >= 1) return `${nf(a, 2)} Ma`;
  return `${nf(a * 1000, 1)} ka`;
}
function durText(d) {
  const es = state.lang === 'es';
  if (d >= 1000) return es ? `${big(d)} millones de años` : `${nf(d / 1000, 3)} billion years`;
  if (d >= 1) return es ? `${nf(d, 2)} millones de años` : `${nf(d, 2)} million years`;
  return es ? `${nf(Math.round(d * 1e6), 0)} años` : `${nf(Math.round(d * 1e6), 0)} years`;
}
function clock(a) {
  if (a <= 0) return state.lang === 'es' ? 'medianoche' : 'midnight';
  const s = (1 - a / EARTH) * 86400;
  const p = (n) => String(n).padStart(2, '0');
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const ss = 86400 - s < 60 ? sec.toFixed(2).padStart(5, '0') : p(Math.floor(sec));
  return `${p(h)}:${p(m)}:${ss}`;
}
function ink(hex) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] > 0.3 ? '#1e1710' : '#ffffff';
}
const parentOf = (u) => U.find((p) => p.rank === u.rank - 1 && p.start >= u.start && p.end <= u.end);
const childrenOf = (u) => U.filter((c) => c.rank === u.rank + 1 && c.start <= u.start && c.end >= u.end);
const unitsAt = (a) => U.filter((u) => a <= u.start && (a > u.end || (u.end === 0 && a >= 0))).sort((p, q) => p.rank - q.rank);
const xOf = (a) => (state.from - a) / (state.from - state.to);
const pct = (f) => `${(f * 100).toFixed(4)}%`;

function drawBands(rank) {
  const track = tracks[rank];
  const W = track.clientWidth;
  track.replaceChildren();
  for (const u of U) {
    if (u.rank !== rank || u.end >= state.from || u.start <= state.to) continue;
    const l = xOf(Math.min(u.start, state.from)), r = xOf(Math.max(u.end, state.to));
    const px = (r - l) * W;
    const name = L(u, 'name');
    const b = document.createElement('button');
    b.className = 'band' + (state.sel === u.id ? ' sel' : '');
    b.style.left = pct(l);
    b.style.width = pct(r - l);
    b.style.background = u.color;
    b.style.color = ink(u.color);
    const charW = rank === 0 ? 10 : 8;
    b.textContent = px > name.length * charW + 14 ? name : px > u.abbr.length * charW + 8 ? u.abbr : '';
    b.title = `${name}: ${shortAge(u.start)} – ${shortAge(u.end)}`;
    b.setAttribute('aria-label', `${name}, ${ageText(u.start)} – ${ageText(u.end)}`);
    b.onclick = () => openUnit(u);
    track.append(b);
  }
  addExtinctionLines(track);
}

function addExtinctionLines(track) {
  for (const e of E) {
    if (e.type !== 'extinction' || e.age > state.from || e.age < state.to) continue;
    const l = document.createElement('div');
    l.className = 'xline';
    l.style.left = pct(xOf(e.age));
    track.append(l);
  }
  if (state.guess != null && state.guess <= state.from && state.guess >= state.to) {
    const g = document.createElement('div');
    g.className = 'guessline';
    g.style.left = pct(xOf(state.guess));
    track.append(g);
  }
}

function eventsInView() {
  return E.filter((e) => e.id !== state.hide && (state.study === 'all' || (state.study === 'mine') === STUDIED.has(e.id))
    && (e.end !== undefined ? e.age > state.to && e.end < state.from : e.age <= state.from + 1e-9 && e.age >= state.to));
}

function niceStep(span, target) {
  const raw = span / target, p = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 2.5, 5, 10]) if (raw <= m * p) return m * p;
  return 10 * p;
}

function drawAxis() {
  const track = $('tax');
  const W = track.clientWidth;
  track.replaceChildren();
  const span = state.from - state.to;
  const step = niceStep(span, Math.max(3, Math.floor(W / 95)));
  const unit = state.from >= 1500 ? 'Ga' : state.from >= 2 ? 'Ma' : 'ka';
  const div = unit === 'Ga' ? 1000 : unit === 'Ma' ? 1 : 0.001;
  const dec = Math.max(0, -Math.floor(Math.log10(step / div) + 1e-9));
  $('unit').textContent = unit;
  $('unit').title = S().unitTitles[unit];
  const first = Math.ceil(state.to / step - 1e-9);
  const last = Math.floor(state.from / step + 1e-9);
  const marks = [state.from];
  for (let i = last; i >= first; i--) if (Math.abs(i * step - state.from) > 1e-9 && Math.abs(i * step - state.to) > 1e-9) marks.push(i * step);
  marks.push(state.to);
  for (let i = 0; i < marks.length - 1; i++) {
    const seg = document.createElement('div');
    seg.className = 'seg-bar' + (i % 2 ? '' : ' dark');
    seg.style.left = pct(xOf(marks[i]));
    seg.style.width = pct(xOf(marks[i + 1]) - xOf(marks[i]));
    track.append(seg);
  }
  for (let i = first; i <= last; i++) {
    const t = i * step, f = xOf(t);
    const lb = document.createElement('div');
    lb.className = 'tlabel';
    lb.textContent = t === 0 ? shortAge(0) : (t / div).toLocaleString(state.lang === 'es' ? 'es-ES' : 'en', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    lb.style.left = pct(f);
    if (f < 0.02) lb.style.transform = 'none';
    if (f > 0.98) lb.style.transform = 'translateX(-100%)';
    track.append(lb);
  }
}

function drawOverview() {
  const bar = $('ovbar');
  bar.replaceChildren();
  for (const u of U.filter((u) => u.rank === 0)) {
    const b = document.createElement('button');
    b.style.left = pct((EARTH - u.start) / EARTH);
    b.style.width = pct((u.start - u.end) / EARTH);
    b.style.background = u.color;
    b.title = L(u, 'name');
    b.setAttribute('aria-label', L(u, 'name'));
    b.onclick = () => openUnit(u);
    bar.append(b);
  }
  const w = document.createElement('div');
  w.className = 'ovwin';
  w.style.left = pct((EARTH - state.from) / EARTH);
  w.style.width = pct((state.from - state.to) / EARTH);
  bar.append(w);
  const share = ((state.from - state.to) / EARTH) * 100;
  $('ovtxt').textContent = S().view(share >= 1 ? nf(share, 1) : nf(share, 4));
}

function drawPresets() {
  const bar = $('presets');
  bar.replaceChildren();
  for (const p of PRESETS) {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = state.lang === 'es' ? p.es : p.label;
    b.setAttribute('aria-pressed', String(Math.abs(p.from - state.from) < 1e-6 && Math.abs(p.to - state.to) < 1e-6));
    b.onclick = () => zoomTo(p.from, p.to);
    bar.append(b);
  }
  const out = document.createElement('button');
  out.className = 'chip out';
  out.textContent = S().zoomOut;
  out.disabled = state.from >= EARTH && state.to <= 0;
  out.style.opacity = out.disabled ? 0.45 : 1;
  out.onclick = zoomOut;
  bar.append(out);
}

const isView = (u) => Math.abs(u.start - state.from) < 1e-6 && Math.abs(u.end - state.to) < 1e-6;

function openUnit(u) {
  if (isView(u)) return zoomOut();
  select(u.id);
  zoomTo(u.start, u.end);
}

function zoomOut() {
  const span = state.from - state.to;
  const parent = U.filter((u) => u.start >= state.from - 1e-9 && u.end <= state.to + 1e-9 && u.start - u.end > span + 1e-9)
    .sort((a, b) => (a.start - a.end) - (b.start - b.end))[0];
  parent ? zoomTo(parent.start, parent.end) : zoomTo(EARTH, 0);
}
