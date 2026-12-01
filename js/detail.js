// Finds register (drawList), detail card (drawDetail), select, renderChart, zoomTo, tree of life view, language switching and keyboard shortcuts.

function drawList() {
  const ol = $('evlist');
  const scroll = ol.scrollTop;
  ol.replaceChildren();
  const list = eventsInView().sort((a, b) => b.age - a.age);
  $('count').textContent = S().count(list.length);
  if (!list.length) {
    const p = document.createElement('li');
    p.innerHTML = `<p class="empty">${S().empty}</p>`;
    ol.append(p);
    return;
  }
  for (const e of list) {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.className = state.sel === e.id ? 'sel' : '';
    b.innerHTML = `<span class="age">${e.approx ? '~' : ''}${shortAge(e.age)}</span><i class="mk ${({ extinction: 'x', range: 'r', taxon: 't', origin: 'o' })[e.type] || ''}"></i><span>${L(e, 'name')}</span>`;
    b.onclick = () => select(e.id);
    li.append(b);
    ol.append(li);
  }
  ol.scrollTop = scroll;
}

function crumbsFor(chain) {
  return chain.length ? `<div class="crumbs"><span class="tl">${S().timeLbl}</span>${chain.map((p) => `<button data-go="${p.id}">${L(p, 'name')}</button>`).join('<span>›</span>')}</div>` : '';
}

function taxFor(item) {
  const k = TAX[item.id];
  if (!k) return '';
  const chain = taxChain(k);
  const link = (n) => `<button data-tax="${n.k}">${L(n, 'n')}</button>`;
  let parts;
  if (chain.length <= 3) parts = chain.map(link);
  else if (state.taxOpen) parts = [...chain.map(link), `<button class="more" data-taxtoggle aria-expanded="true">${S().lessLbl}</button>`];
  else parts = [`<button class="more" data-taxtoggle aria-expanded="false" title="${chain.slice(0, -3).map((n) => L(n, 'n')).join(' › ')}">${S().moreLbl(chain.length - 3)}</button>`, ...chain.slice(-3).map(link)];
  return `<div class="crumbs"><span class="tl">${S().taxonomy}</span>${parts.join('<span>›</span>')}</div>`;
}

function revealTree(k) {
  const el = $('treeroot').querySelector(`[data-k="${k}"]`);
  if (!el) return;
  for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
  const target = el.tagName === 'DETAILS' ? el.querySelector(':scope > summary') : el;
  target.classList.add('hit');
  setTimeout(() => target.classList.remove('hit'), 2000);
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
}

function talkFor(item) {
  const t = L(item, 'talk');
  if (t) return `<div class="talk"><b>${S().talk}</b><span>${t}</span></div>`;
  if (STUDIED.has(item.id)) return `<div class="talk"><b>${S().talk}</b><span>${S().talkDefault}</span></div>`;
  return '';
}

function drawDetail() {
  const el = $('detail');
  const item = byId[state.sel];
  const s = S();
  if (!item) { el.innerHTML = ''; return; }
  let html;
  if (item.rank !== undefined) {
    const chain = [];
    for (let p = parentOf(item); p; p = parentOf(p)) chain.unshift(p);
    const kids = childrenOf(item);
    const dur = item.start - item.end;
    el.style.setProperty('--swatch', item.color);
    html = `<div class="dhead">
        <div class="kind">${s.find} ${catNo[item.id]} · ${s.ranks[item.rank]}</div>
        <h2>${L(item, 'name')}</h2>
        <p class="meaning">${L(item, 'meaning')}</p>
        ${crumbsFor(chain)}
      </div>
      <div class="facts">
        <div class="fact"><b>${s.from}</b><span>${ageText(item.start)}</span></div>
        <div class="fact"><b>${s.to}</b><span>${ageText(item.end)}</span></div>
        <div class="fact"><b>${s.lasted}</b><span>${durText(dur)} · ${s.share(nf((dur / EARTH) * 100, dur / EARTH < 0.0001 ? 5 : 2))}</span></div>
        <div class="fact"><b>${s.clock}</b><span>${clock(item.start)} → ${clock(item.end)}</span></div>
      </div>
      <div class="dbody">
        <p>${L(item, 'desc')}</p>
        ${L(item, 'note') ? `<p class="note">${L(item, 'note')}</p>` : ''}
        ${talkFor(item)}
        ${kids.length ? `<div class="kind">${s.plural[item.rank + 1]}</div><div class="kids">${kids.map((k) => `<button class="kid" data-go="${k.id}" style="background:${k.color};color:${ink(k.color)}">${L(k, 'name')}</button>`).join('')}</div>` : ''}
      </div>`;
  } else {
    const chain = unitsFor(item);
    el.style.setProperty('--swatch', item.type === 'extinction' ? 'var(--ext)' : 'var(--accent)');
    const at = (a) => (item.approx ? approxText(a) : ageText(a));
    const ender = item.type === 'taxon' && !item.living
      ? E.find((x) => x.type === 'extinction' && Math.abs(x.age - item.end) < 0.5) : null;
    const when = item.type === 'taxon'
      ? `<div class="fact"><b>${s.firstSeen}</b><span>${at(item.age)}</span></div>
         <div class="fact"><b>${s.lastSeen}</b><span>${item.living ? s.living : at(item.end)}</span></div>
         <div class="fact"><b>${s.lived}</b><span>${durText(item.age - item.end)}</span></div>
         <div class="fact"><b>${s.clock}</b><span>${clock(item.age)} → ${clock(item.end)}</span></div>`
      : item.type === 'range'
      ? `<div class="fact"><b>${s.from}</b><span>${at(item.age)}</span></div>
         <div class="fact"><b>${s.to}</b><span>${ageText(item.end)}</span></div>
         <div class="fact"><b>${s.clock}</b><span>${clock(item.age)} → ${clock(item.end)}</span></div>`
      : `<div class="fact"><b>${s.when}</b><span>${at(item.age)}</span></div>
         <div class="fact"><b>${s.clock}</b><span>${clock(item.age)}</span></div>`;
    const last = chain[chain.length - 1];
    html = `<div class="dhead">
        <div class="kind">${s.find} ${catNo[item.id]} · ${s.kinds[item.site ? 'site' : item.type]}</div>
        <h2>${L(item, 'name')}</h2>
        ${crumbsFor(chain)}
        ${taxFor(item)}
      </div>
      <div class="facts">${when}</div>
      <div class="dbody">
        <p>${L(item, 'desc')}</p>
        ${ender ? `<p class="note">${s.endedBy(L(ender, 'name'))}</p>` : item.living ? `<p class="note">${s.stillAlive}</p>` : ''}
        ${item.type === 'extinction' ? `<div class="stats">
            <div><b>${s.lost}</b><span>${L(item, 'loss')}</span></div>
            <div><b>${s.cause}</b><span>${L(item, 'cause')}</span></div>
            <div><b>${s.victims}</b><span>${L(item, 'victims')}</span></div>
          </div>` : ''}
        ${talkFor(item)}
        ${last ? `<button class="go" data-zoom="${last.id}">${s.zoomTo(L(last, 'name'))}</button>` : ''}
      </div>`;
  }
  el.innerHTML = html;
  el.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => openUnit(byId[b.dataset.go]); });
  el.querySelectorAll('[data-zoom]').forEach((b) => { b.onclick = () => { const u = byId[b.dataset.zoom]; zoomTo(u.start, u.end); }; });
  el.querySelectorAll('[data-tax]').forEach((b) => { b.onclick = () => revealTree(b.dataset.tax); });
  el.querySelectorAll('[data-taxtoggle]').forEach((b) => { b.onclick = () => { state.taxOpen = !state.taxOpen; drawDetail(); }; });
}

function select(id) {
  state.sel = id;
  drawDetail();
  renderChart();
  drawList();
}

function renderChart() {
  for (let r = 0; r < tracks.length; r++) drawBands(r);
  drawGraph();
  drawAxis();
  drawClimate();
  drawOverview();
  drawPresets();
}

let anim = 0;
function zoomTo(from, to) {
  cancelAnimationFrame(anim);
  const f0 = state.from, t0 = state.to;
  const done = () => { state.from = from; state.to = to; renderChart(); drawList(); };
  if (reduced) return done();
  const s0 = Math.log(f0 - t0), s1 = Math.log(from - to);
  const c0 = (f0 + t0) / 2, c1 = (from + to) / 2;
  const start = performance.now(), D = 520;
  const step = (now) => {
    let k = Math.min(1, (now - start) / D);
    k = 1 - (1 - k) ** 3;
    const s = Math.exp(s0 + (s1 - s0) * k) / 2, c = c0 + (c1 - c0) * k;
    state.from = c + s; state.to = c - s;
    if (k < 1) { renderChart(); anim = requestAnimationFrame(step); } else done();
  };
  anim = requestAnimationFrame(step);
}

function showAge(a) {
  const chain = unitsAt(a).filter((u) => u.rank <= 2);
  const u = chain[chain.length - 1];
  if (!u) return;
  select(u.id);
  zoomTo(u.start, u.end);
  $('chart').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function treeNode(node, path, open) {
  const li = document.createElement('li');
  const name = `<span class="nn">${L(node, 'n')}${node.x ? `<i title="${S().extinct}">†</i>` : ''}</span>`;
  const when = node.a ? `<button class="when" data-age="${node.a}">~${shortAge(node.a)}</button>` : '<span></span>';
  const desc = `<span class="nd">${L(node, 'd')}</span>`;
  if (node.c) {
    const det = document.createElement('details');
    det.dataset.path = path;
    if (node.k) det.dataset.k = node.k;
    det.open = open ? open.has(path) : path.split('.').length <= 4;
    det.innerHTML = `<summary>${name}${when}${desc}</summary>`;
    const ul = document.createElement('ul');
    node.c.forEach((c, i) => ul.append(treeNode(c, `${path}.${i}`, open)));
    det.append(ul);
    li.append(det);
  } else {
    li.innerHTML = `<div class="leaf"${node.k ? ` data-k="${node.k}"` : ''}>${name}${when}${desc}</div>`;
  }
  return li;
}

function drawTree() {
  const root = $('treeroot');
  const had = root.children.length > 0;
  const open = had ? new Set([...root.querySelectorAll('details[open]')].map((d) => d.dataset.path)) : null;
  root.replaceChildren(treeNode(TREE, '0', open));
}

function applyStatic() {
  const s = S();
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = s[el.dataset.i18n]; });
  $('study').setAttribute('aria-label', s.filterLabel);
  $('q').placeholder = s.searchPh;
  applyLayers();
  $('q').setAttribute('aria-label', s.searchPh);
  document.querySelectorAll('.lang [data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
}

function setLang(lang) {
  if (lang === state.lang) return;
  const y = window.scrollY;
  state.lang = lang;
  try { localStorage.setItem('dt-lang', lang); } catch (e) {}
  applyStatic();
  drawDetail();
  renderChart();
  drawList();
  drawTree();
  renderQuiz();
  if (!$('qres').hidden) renderSearch();
  window.scrollTo(0, y);
}

$('treeroot').addEventListener('click', (ev) => {
  const b = ev.target.closest('.when');
  if (!b) return;
  ev.preventDefault();
  ev.stopPropagation();
  showAge(Number(b.dataset.age));
});

$('study').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-f]');
  if (!b) return;
  state.study = b.dataset.f;
  $('study').querySelectorAll('[data-f]').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
  renderChart();
  drawList();
});

document.querySelectorAll('.lang [data-lang]').forEach((b) => { b.onclick = () => setLang(b.dataset.lang); });
document.addEventListener('keydown', (ev) => {
  if (ev.target.closest('input, textarea') || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (ev.key === '/') { ev.preventDefault(); $('q').focus(); return; }
  if (ev.key === 'Escape' && quiz.open) { closeQuiz(); return; }
  if (ev.key.toLowerCase() === 'l') setLang(state.lang === 'en' ? 'es' : 'en');
});
