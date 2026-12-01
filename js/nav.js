// Drag, swipe, pinch and wheel navigation of the chart (setView, zoomAround), plus showFind and showUnit.

const MIN_SPAN = 0.002;
let frame = 0, listTimer = 0;

function setView(from, to) {
  cancelAnimationFrame(anim);
  let span = Math.min(EARTH, Math.max(MIN_SPAN, from - to));
  from = to + span;
  if (from > EARTH) { from = EARTH; to = EARTH - span; }
  if (to < 0) { to = 0; from = span; }
  state.from = from;
  state.to = to;
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; renderChart(); });
  clearTimeout(listTimer);
  listTimer = setTimeout(drawList, 150);
}

function trackBox() {
  const t = [...document.querySelectorAll('#chart .track')].find((el) => el.offsetWidth > 0) || tracks[0];
  const r = t.getBoundingClientRect();
  return { left: r.left, width: r.width };
}

function zoomAround(clientX, from0, to0, k) {
  const { left, width } = trackBox();
  const f = Math.min(1, Math.max(0, (clientX - left) / width));
  const span0 = from0 - to0;
  const anchor = from0 - f * span0;
  const span = Math.min(EARTH, Math.max(MIN_SPAN, span0 * k));
  setView(anchor + f * span, anchor + f * span - span);
}

(function navigation() {
  const chart = $('chart');
  const pts = new Map();
  let drag = null, pinch = null, suppress = false;

  chart.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0 || !ev.target.closest('.track')) return;
    suppress = false;
    pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, cx: (a.x + b.x) / 2, from: state.from, to: state.to };
      drag = null;
      return;
    }
    drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, from: state.from, to: state.to, active: false };
  });

  chart.addEventListener('pointermove', (ev) => {
    if (!pts.has(ev.pointerId)) return;
    pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pinch && pts.size === 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      suppress = true;
      zoomAround(pinch.cx, pinch.from, pinch.to, pinch.d0 / d);
      return;
    }
    if (!drag || drag.id !== ev.pointerId) return;
    const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { drag = null; pts.delete(ev.pointerId); return; }
      if (Math.abs(dx) < 6) return;
      drag.active = true;
      suppress = true;
      chart.classList.add('dragging');
      try { chart.setPointerCapture(ev.pointerId); } catch (e) {}
    }
    const span = drag.from - drag.to;
    const shift = (dx / trackBox().width) * span;
    setView(drag.from + shift, drag.to + shift);
  });

  const end = (ev) => {
    pts.delete(ev.pointerId);
    if (pts.size < 2) pinch = null;
    if (drag && drag.id === ev.pointerId) drag = null;
    chart.classList.remove('dragging');
  };
  chart.addEventListener('pointerup', end);
  chart.addEventListener('pointercancel', end);

  chart.addEventListener('click', (ev) => {
    if (!suppress) return;
    suppress = false;
    ev.stopImmediatePropagation();
    ev.preventDefault();
  }, true);

  chart.addEventListener('wheel', (ev) => {
    if (!ev.target.closest('.track')) return;
    const unit = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 400 : 1;
    if (ev.ctrlKey || ev.metaKey) {
      ev.preventDefault();
      zoomAround(ev.clientX, state.from, state.to, Math.exp(ev.deltaY * unit * 0.01));
      return;
    }
    const horizontal = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.shiftKey ? ev.deltaY : 0;
    if (!horizontal) return;
    ev.preventDefault();
    const span = state.from - state.to;
    const shift = -(horizontal * unit / trackBox().width) * span;
    setView(state.from + shift, state.to + shift);
  }, { passive: false });
})();

const unitsFor = (e) => unitsAt(e.type === 'extinction' ? e.age + 1e-6 : e.age);
const toChart = () => $('chart').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });

function showFind(id) {
  const chain = unitsFor(byId[id]);
  const u = chain[chain.length - 1];
  select(id);
  if (u) zoomTo(u.start, u.end);
  toChart();
}

function showUnit(id) {
  const u = byId[id];
  select(id);
  zoomTo(u.start, u.end);
  toChart();
}
