// Time-pinned graph, drawn in the chart's "Graph" row (#tev).
// x = age on the chart's true-scale axis; each lineage is a branch in its own lane,
// finds sit on their lineage's branch, strata tint the background, and a time slider
// (#trange) dims what has not happened yet or is already over.
// Uses globals from js/core.js (state, NODE, UP, TAX, S, L, xOf, ...), U and E from data/, and GRAPH from data/graph-data.js.

const GROW = 16; // height of one row inside a lane, px
const SVGNS = 'http://www.w3.org/2000/svg';
let GM = null; // graph model, built on first draw

function graphModel() {
  if (GM) return GM;
  const lin = {};
  for (const g of GRAPH.lineages) lin[g.k] = { k: g.k, src: g, start: g.a, end: 0, dead: false, up: g.up || null, kids: [] };
  const datedUp = (k) => { for (let p = UP[k]; p; p = UP[p]) if (NODE[p].a) return p; return null; };
  for (const n of Object.values(NODE)) {
    if (!n.a) continue;
    const end = GRAPH.ends[n.k] ?? GRAPH.ends[n.n] ?? 0;
    lin[n.k] = { k: n.k, src: n, start: n.a, end, dead: !!n.x, up: datedUp(n.k) || GRAPH.root[n.k] || null, kids: [] };
  }
  for (const l of Object.values(lin)) if (l.up) lin[l.up].kids.push(l.k);
  const linOf = (k) => { for (let x = k; x; x = UP[x]) if (lin[x]) return x; return null; };
  const home = {};
  for (const e of E) home[e.id] = GRAPH.members[e.id] || (TAX[e.id] ? linOf(TAX[e.id]) : null);
  // Depth-first lane order, smaller subtrees first so long-lived families sit lower down.
  const size = (k) => 1 + lin[k].kids.reduce((s, c) => s + size(c), 0);
  const order = [];
  (function dfs(k) {
    order.push(k);
    lin[k].kids.sort((a, b) => size(a) - size(b) || lin[b].start - lin[a].start).forEach(dfs);
  })('life');
  GM = { lin, home, order };
  return GM;
}

const linName = (l) => L(l.src, 'n');
function linUpPath(k) { const out = new Set(); for (let x = k; x; x = GM.lin[x].up) out.add(x); return out; }
function linDown(k, out = new Set()) { out.add(k); GM.lin[k].kids.forEach((c) => linDown(c, out)); return out; }
const graphTime = () => (state.t == null ? null : Math.min(state.from, Math.max(state.to, state.t)));

// Where an item stands relative to the slider time: '' (now), 'fut' (not yet) or 'past' (over).
function phase(a0, a1, t, tol) {
  if (t == null) return '';
  if (a0 < t - tol) return 'fut';
  if (a1 > t + tol) return 'past';
  return '';
}

function svgEl(tag, attrs, cls) {
  const el = document.createElementNS(SVGNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (cls) el.setAttribute('class', cls);
  return el;
}

// The finest rank whose units cover the whole view without being too many to tint.
function strataInView() {
  const span = state.from - state.to;
  for (const r of [3, 2, 1, 0]) {
    const us = U.filter((u) => u.rank === r && u.end < state.from && u.start > state.to);
    const cover = us.reduce((s, u) => s + Math.min(u.start, state.from) - Math.max(u.end, state.to), 0);
    if (us.length && us.length <= 16 && cover >= span * 0.98) return us;
  }
  return U.filter((u) => u.rank === 0);
}

function drawGraph() {
  const m = graphModel();
  const s = S();
  const track = $('tev');
  const W = track.clientWidth;
  track.replaceChildren();
  const span = state.from - state.to;
  const X = (a) => xOf(a) * W;
  const t = graphTime();
  const tol = span * 0.012;

  // Lanes: the Earth lane, then every lineage alive somewhere in the view.
  const lanes = [{ k: null, items: [] }];
  const laneOf = {};
  for (const k of m.order) {
    const l = m.lin[k];
    if (l.start > state.to && l.end < state.from) { laneOf[k] = lanes.length; lanes.push({ k, items: [] }); }
  }
  for (const e of eventsInView()) {
    const h = m.home[e.id];
    lanes[h && laneOf[h] != null ? laneOf[h] : 0].items.push(e);
  }

  // Pack each lane's finds into rows so they do not overlap.
  const rowOf = new Map();
  const extent = (e) => {
    if (e.end === undefined) return [X(e.age) - 7, X(e.age) + 9];
    const l = Math.max(0, X(e.age));
    return [l, Math.max(Math.min(W, X(e.end)), l + 8) + (e.type === 'taxon' ? 12 : 0)];
  };
  let y = 0;
  for (const ln of lanes) {
    ln.items.sort((a, b) => b.age - a.age);
    const rows = [];
    for (const e of ln.items) {
      const [l, r] = extent(e);
      let row = rows.findIndex((end) => l >= end + 3);
      if (row === -1) {
        if (rows.length < 4) { row = rows.length; rows.push(-Infinity); } else row = rows.indexOf(Math.min(...rows));
      }
      rows[row] = r;
      rowOf.set(e, row);
    }
    ln.rows = ln.k ? Math.max(1, rows.length) : rows.length;
    ln.y = y;
    ln.mid = y + GROW / 2;
    ln.row0 = ln.items.filter((e) => rowOf.get(e) === 0).map(extent);
    y += ln.rows * GROW + (ln.rows ? 2 : 0);
  }
  const H = Math.max(y, GROW);
  track.style.height = `${H}px`;

  // Highlights: the selected find's ancestry, a pressed lineage's family, an extinction's victims.
  const sel = byId[state.sel];
  let hl = new Set();
  if (sel && m.home[sel.id]) hl = linUpPath(m.home[sel.id]);
  if (state.lin && m.lin[state.lin]) hl = new Set([...linUpPath(state.lin), ...linDown(state.lin)]);
  const victimOf = sel && sel.type === 'extinction' ? (a) => a != null && Math.abs(a - sel.age) < 0.5 : () => false;

  const svg = svgEl('svg', { width: W, height: H, 'aria-hidden': 'true' }, 'gsvg');
  const defs = svgEl('defs', {});
  const mk = svgEl('marker', { id: 'garrow', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
  mk.append(svgEl('path', { d: 'M0,0 L8,4 L0,8 z' }, 'garrowhead'));
  defs.append(mk);
  svg.append(defs);

  for (const u of strataInView()) {
    const l = X(Math.min(u.start, state.from)), r = X(Math.max(u.end, state.to));
    svg.append(svgEl('rect', { x: l, y: 0, width: Math.max(0, r - l), height: H, fill: u.color }, 'gst'));
  }

  for (const ln of lanes) {
    if (!ln.k) continue;
    const l = m.lin[ln.k];
    const ph = phase(l.start, l.end, t, 0);
    const x1 = Math.max(0, X(Math.min(l.start, state.from))), x2 = Math.min(W, X(Math.max(l.end, state.to)));
    const cls = (hl.has(l.k) ? ' hl' : '') + (l.dead && victimOf(l.end) ? ' vic' : '') + (ph ? ` ${ph}` : '');
    svg.append(svgEl('line', { x1, y1: ln.mid, x2, y2: ln.mid }, 'gbr' + cls));
    const p = l.up != null ? laneOf[l.up] : null;
    if (p != null && l.start <= state.from) {
      const cx = X(l.start);
      svg.append(svgEl('line', { x1: cx, y1: lanes[p].mid, x2: cx, y2: ln.mid }, 'gcn' + (hl.has(l.k) ? ' hl' : '') + (ph ? ` ${ph}` : '')));
    }
    if (l.start <= state.from) svg.append(svgEl('circle', { cx: X(l.start), cy: ln.mid, r: 3.5 }, 'gdot' + cls));
    if (l.dead && l.end >= state.to) {
      const d = document.createElement('span');
      d.className = 'txend dead' + (ph ? ` ${ph}` : '');
      d.textContent = '†';
      d.style.left = `${Math.min(x2 + 2, W - 10)}px`;
      d.style.top = `${ln.mid - 7}px`;
      track.append(d);
    }
    // Lineage label, pinned to the left edge when the branch starts off screen.
    let lx = Math.max(2, x1 + 11);
    for (const [l0, r0] of ln.row0) if (l0 < lx + 20 && r0 > lx - 20 && l0 < x1 + 16) lx = Math.max(lx, r0 + 3);
    const next = Math.min(W, ...ln.row0.filter(([, r]) => r > lx).map(([l]) => l));
    if (next - lx >= 30) {
      const b = document.createElement('button');
      b.className = 'glab' + (ph ? ` ${ph}` : '');
      b.textContent = linName(l);
      b.style.left = `${lx}px`;
      b.style.top = `${ln.mid - 7}px`;
      b.style.maxWidth = `${next - lx - 4}px`;
      b.title = s.linTitle(linName(l), shortAge(l.start), l.dead ? shortAge(l.end) : '');
      b.setAttribute('aria-pressed', String(state.lin === l.k));
      b.onclick = () => { state.lin = state.lin === l.k ? null : l.k; renderChart(); };
      track.append(b);
    }
  }

  // Finds.
  const pos = {};
  for (const ln of lanes) {
    for (const e of ln.items) {
      const top = ln.y + rowOf.get(e) * GROW;
      const name = L(e, 'name');
      const ph = phase(e.age, e.end ?? e.age, t, e.end === undefined ? tol : 0);
      const b = document.createElement('button');
      b.onclick = () => { state.lin = null; select(e.id); };
      if (e.end === undefined) {
        const x = X(e.age);
        b.className = 'gp' + (e.type === 'extinction' ? ' x' : e.type === 'origin' ? ' o' : '');
        b.style.left = `${Math.min(Math.max(x, 7), W - 7)}px`;
        b.style.top = `${top + 1}px`;
        b.title = `${name} · ${shortAge(e.age)}`;
        b.setAttribute('aria-label', `${name}, ${ageText(e.age)}`);
        pos[e.id] = { x, y: top + GROW / 2 };
      } else {
        const l = Math.max(0, X(e.age)), r = Math.min(W, X(e.end));
        const w = Math.max(8, r - l);
        const taxon = e.type === 'taxon';
        b.className = taxon ? 'tx' : 'rng';
        b.style.left = `${l}px`;
        b.style.width = `${w}px`;
        b.style.top = `${top + 1}px`;
        if (w > name.length * 7.4 + 14) b.innerHTML = `<span>${name}</span>`;
        const endTxt = e.living ? s.living : shortAge(e.end);
        b.title = `${name} · ${shortAge(e.age)} – ${endTxt}`;
        b.setAttribute('aria-label', `${name}, ${ageText(e.age)} – ${e.living ? s.living : ageText(e.end)}`);
        pos[e.id] = { x: (l + r) / 2, y: top + GROW / 2 };
        if (taxon && X(e.end) <= W) {
          const d = document.createElement('span');
          d.className = 'txend' + (e.living ? '' : ' dead') + (ph ? ` ${ph}` : '');
          d.textContent = e.living ? '→' : '†';
          d.style.left = `${Math.min(l + w + 2, W - 10)}px`;
          d.style.top = `${top + 1}px`;
          track.append(d);
        }
      }
      if (state.sel === e.id) b.classList.add('sel');
      if (victimOf(e.end)) b.classList.add('vic');
      if (ph) b.classList.add(ph);
      track.append(b);
    }
  }

  // Arrows between finds and lineages.
  for (const k of GRAPH.links) {
    const a = pos[k.from];
    if (!a) continue;
    let b = pos[k.to];
    if (!b && laneOf[k.to] != null) b = { x: a.x, y: lanes[laneOf[k.to]].mid };
    if (!b) continue;
    const ph = phase(byId[k.from].age, byId[k.from].age, t, tol);
    const d = Math.abs(a.y - b.y) < 2
      ? `M${a.x},${a.y - 6} Q${(a.x + b.x) / 2},${a.y - 20} ${b.x},${b.y - 6}`
      : `M${a.x},${a.y + (b.y > a.y ? 7 : -7)} C${a.x + 18},${(a.y + b.y) / 2} ${b.x + 18},${(a.y + b.y) / 2} ${b.x},${b.y + (b.y > a.y ? -6 : 6)}`;
    svg.append(svgEl('path', { d, 'marker-end': 'url(#garrow)' }, 'glink' + (ph === 'fut' ? ' fut' : '')));
  }

  if (t != null) svg.append(svgEl('line', { x1: X(t), y1: 0, x2: X(t), y2: H }, 'gnow'));
  track.prepend(svg);
  addExtinctionLines(track);
  drawSlider();
}

// Time slider.
const tplay = { anim: 0 };

function drawSlider() {
  const s = S(), t = graphTime();
  const r = $('trange');
  r.value = t == null ? 1000 : Math.round(xOf(t) * 1000);
  r.setAttribute('aria-label', s.tSlider);
  r.setAttribute('aria-valuetext', t == null ? s.tHint : ageText(t));
  $('tplay').textContent = tplay.anim ? s.tPause : s.tPlay;
  $('tclear').textContent = s.tClear;
  $('tclear').hidden = t == null;
  if (t == null) { $('tread').textContent = s.tHint; return; }
  const units = unitsAt(t);
  const u = units.filter((x) => x.rank <= 2).pop() || units[0];
  const alive = Object.values(graphModel().lin).filter((l) => l.start >= t && l.end <= t).length;
  $('tread').textContent = s.tRead(ageText(t), u ? L(u, 'name') : '', alive);
}

function stopPlay() {
  cancelAnimationFrame(tplay.anim);
  tplay.anim = 0;
}

function playTime() {
  if (tplay.anim) { stopPlay(); drawSlider(); return; }
  const span = state.from - state.to;
  let a0 = graphTime();
  if (a0 == null || a0 <= state.to + span * 0.002) a0 = state.from;
  const D = 14000 * ((a0 - state.to) / span);
  const start = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - start) / D);
    state.t = a0 - (a0 - state.to) * k;
    tplay.anim = k < 1 ? requestAnimationFrame(step) : 0;
    renderChart();
  };
  tplay.anim = requestAnimationFrame(step);
  drawSlider();
}

$('trange').addEventListener('input', () => {
  stopPlay();
  state.t = state.from - (Number($('trange').value) / 1000) * (state.from - state.to);
  renderChart();
});
$('tplay').onclick = playTime;
$('tclear').onclick = () => { stopPlay(); state.t = null; renderChart(); };
