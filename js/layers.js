// Layer toggles for the chart rows, and dragging on the overview bar.

const LAYERS = ['r0', 'r1', 'r2', 'r3', 'ev', 'ax', 'clim', 'legend'];
let hiddenLayers = new Set();
try { hiddenLayers = new Set(JSON.parse(localStorage.getItem('dt-layers')) || []); } catch (e) {}

function applyLayers() {
  const s = S();
  const names = { r0: s.r0, r1: s.r1, r2: s.r2, r3: s.r3, ev: s.rEv, ax: s.scaleLbl, clim: s.rClim, legend: s.legendLbl };
  document.querySelectorAll('#chart [data-layer]').forEach((el) => { el.hidden = hiddenLayers.has(el.dataset.layer); });
  $('layers').setAttribute('aria-label', s.layersLbl);
  $('layers').innerHTML = LAYERS.map((k) => `<button class="chip" data-toggle="${k}" aria-pressed="${!hiddenLayers.has(k)}">${names[k]}</button>`).join('');
}

$('layers').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-toggle]');
  if (!b) return;
  const k = b.dataset.toggle;
  if (hiddenLayers.has(k)) hiddenLayers.delete(k); else hiddenLayers.add(k);
  try { localStorage.setItem('dt-layers', JSON.stringify([...hiddenLayers])); } catch (e) {}
  applyLayers();
  renderChart();
});

(function overviewNavigation() {
  const bar = $('ovbar');
  let drag = null, suppress = false;
  bar.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0) return;
    suppress = false;
    drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, from: state.from, to: state.to, active: false };
  });
  bar.addEventListener('pointermove', (ev) => {
    if (!drag || drag.id !== ev.pointerId) return;
    const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      if (Math.abs(dx) < 4) return;
      drag.active = true;
      suppress = true;
      bar.classList.add('dragging');
      try { bar.setPointerCapture(ev.pointerId); } catch (e) {}
    }
    const shift = (dx / bar.clientWidth) * EARTH;
    setView(drag.from - shift, drag.to - shift);
  });
  const end = () => { drag = null; bar.classList.remove('dragging'); };
  bar.addEventListener('pointerup', end);
  bar.addEventListener('pointercancel', end);
  bar.addEventListener('click', (ev) => {
    if (!suppress) return;
    suppress = false;
    ev.stopImmediatePropagation();
    ev.preventDefault();
  }, true);
  bar.addEventListener('wheel', (ev) => {
    const unit = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 400 : 1;
    if (ev.ctrlKey || ev.metaKey) {
      ev.preventDefault();
      const span = Math.min(EARTH, Math.max(MIN_SPAN, (state.from - state.to) * Math.exp(ev.deltaY * unit * 0.01)));
      const c = (state.from + state.to) / 2;
      setView(c + span / 2, c - span / 2);
      return;
    }
    const horizontal = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.shiftKey ? ev.deltaY : 0;
    if (!horizontal) return;
    ev.preventDefault();
    const shift = ((horizontal * unit) / bar.clientWidth) * EARTH;
    setView(state.from - shift, state.to - shift);
  }, { passive: false });
})();
