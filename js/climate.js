// Climate strip: temperature and oxygen curves (TEMP, O2) and the hover readout.

// Climate strip: simplified global mean temperature (°C) and atmospheric oxygen (%), [age in Ma, value], oldest first.
const TEMP = [[540, 30], [500, 30], [470, 26], [445, 17], [440, 22], [420, 26], [400, 25], [380, 28], [365, 24], [340, 20],
  [310, 15], [290, 16], [270, 22], [252, 34], [245, 30], [220, 26], [200, 27], [180, 25], [150, 22], [120, 24], [92, 30],
  [70, 23], [66, 22], [58, 24], [56, 29], [55, 26], [50, 27], [40, 23], [34, 19], [23, 19], [15, 19], [5, 17], [2.6, 15],
  [0.4, 14], [0.02, 8], [0.0117, 13], [0, 14]];
const O2 = [[4567, 0], [2450, 0], [2300, 2], [2000, 2], [800, 2], [635, 6], [560, 10], [540, 13], [480, 14], [440, 15],
  [420, 16], [400, 17], [360, 21], [330, 28], [300, 33], [280, 30], [260, 24], [250, 17], [230, 15], [200, 17], [150, 22],
  [100, 24], [66, 23], [34, 22], [0, 21]];

function interp(s, a) {
  if (a > s[0][0] || a < s[s.length - 1][0]) return null;
  for (let i = 0; i < s.length - 1; i++) {
    const [a0, v0] = s[i], [a1, v1] = s[i + 1];
    if (a <= a0 && a >= a1) return a0 === a1 ? v0 : v0 + ((v1 - v0) * (a0 - a)) / (a0 - a1);
  }
  return null;
}

function seriesPath(s, W, Y) {
  const pts = [];
  const add = (a, v) => { if (v != null) pts.push(`${(xOf(a) * W).toFixed(1)},${Y(v).toFixed(1)}`); };
  add(state.from, interp(s, state.from));
  s.forEach(([a, v]) => { if (a < state.from && a > state.to) add(a, v); });
  add(state.to, interp(s, state.to));
  return pts.length > 1 ? `M${pts.join('L')}` : '';
}

function drawClimate() {
  const box = $('tclim');
  const W = box.clientWidth, H = box.clientHeight || 96;
  const Y = (v) => H - 4 - (v / 40) * (H - 8);
  let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
  if (state.from > 540) {
    const x1 = Math.min(W, xOf(Math.max(540, state.to)) * W);
    svg += `<rect class="cnone" x="0" y="0" width="${x1.toFixed(1)}" height="${H}"></rect>`;
    if (x1 > 330) svg += `<text class="cnote" x="${(x1 / 2).toFixed(1)}" y="${H / 2 + 20}" text-anchor="middle">${S().climNote}</text>`;
  }
  svg += '<g class="cg">';
  [10, 20, 30].forEach((v) => { svg += `<line x1="0" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"></line><text x="3" y="${Y(v) - 2}">${v}</text>`; });
  svg += `</g><line class="ctoday" x1="0" x2="${W}" y1="${Y(21)}" y2="${Y(21)}"></line>`;
  svg += `<path class="co" d="${seriesPath(O2, W, Y)}"></path><path class="ct" d="${seriesPath(TEMP, W, Y)}"></path></svg>`;
  box.innerHTML = `${svg}<div class="cv" hidden></div><div class="cread" hidden></div>`;
  addExtinctionLines(box);
}

function climRead(ev) {
  const box = $('tclim');
  const r = box.getBoundingClientRect();
  const f = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
  const a = state.from - f * (state.from - state.to);
  const t = interp(TEMP, a), o = interp(O2, a);
  const v = box.querySelector('.cv'), rd = box.querySelector('.cread');
  if (!v || !rd) return;
  v.hidden = false;
  rd.hidden = false;
  v.style.left = `${f * 100}%`;
  rd.style.left = f > 0.55 ? '4px' : 'auto';
  rd.style.right = f > 0.55 ? 'auto' : '4px';
  rd.textContent = `${shortAge(a)} · ${t != null ? `${nf(t, 0)} °C · ` : ''}${o != null ? `${nf(o, 0)} % O₂` : ''}`;
}
$('tclim').addEventListener('pointermove', climRead);
$('tclim').addEventListener('pointerdown', climRead);
$('tclim').addEventListener('pointerleave', () => { $('tclim').querySelectorAll('.cv, .cread').forEach((el) => { el.hidden = true; }); });
