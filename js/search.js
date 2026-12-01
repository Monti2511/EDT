// Search box, in both languages at once.

const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const SEARCH = [
  ...U.map((u) => ({ kind: 'unit', id: u.id, o: u, en: u.name, es: u.es ? u.es.name : u.name })),
  ...E.map((e) => ({ kind: 'find', id: e.id, o: e, en: e.name, es: e.es ? e.es.name : e.name })),
  ...Object.values(NODE).map((n) => ({ kind: 'group', id: n.k, o: n, en: n.n, es: n.es ? n.es.n : n.n })),
];
SEARCH.forEach((r) => { r.key = norm(`${r.en} ${r.es}`); });
const srch = { hits: [], idx: -1 };

function renderSearch() {
  const q = norm($('q').value.trim());
  const ul = $('qres');
  if (!q) { ul.hidden = true; srch.hits = []; return; }
  const starts = [], incl = [];
  SEARCH.forEach((r) => {
    if (!r.key.includes(q)) return;
    (norm(r.en).startsWith(q) || norm(r.es).startsWith(q) ? starts : incl).push(r);
  });
  srch.hits = [...starts, ...incl].slice(0, 8);
  srch.idx = Math.min(srch.idx, srch.hits.length - 1);
  const s = S();
  const es = state.lang === 'es';
  ul.innerHTML = srch.hits.length ? srch.hits.map((r, i) => {
    const kind = r.kind === 'unit' ? s.ranks[r.o.rank] : r.kind === 'find' ? s.kinds[r.o.site ? 'site' : r.o.type] : s.group;
    const main = es ? r.es : r.en, other = es ? r.en : r.es;
    return `<li><button data-i="${i}" class="${i === srch.idx ? 'on' : ''}"><b>${main}</b><small>${kind}${other !== main ? ` · ${es ? 'EN' : 'ES'}: ${other}` : ''}</small></button></li>`;
  }).join('') : `<li class="none">${s.searchNone}</li>`;
  ul.hidden = false;
}

function openHit(r) {
  $('qres').hidden = true;
  $('q').blur();
  if (r.kind === 'unit') showUnit(r.id);
  else if (r.kind === 'find') showFind(r.id);
  else revealTree(r.id);
}

$('q').addEventListener('input', () => { srch.idx = 0; renderSearch(); });
$('q').addEventListener('focus', renderSearch);
$('q').addEventListener('blur', () => { $('qres').hidden = true; });
$('q').addEventListener('keydown', (ev) => {
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    ev.preventDefault();
    if (!srch.hits.length) return;
    srch.idx = (srch.idx + (ev.key === 'ArrowDown' ? 1 : -1) + srch.hits.length) % srch.hits.length;
    renderSearch();
  } else if (ev.key === 'Enter') {
    const r = srch.hits[Math.max(0, srch.idx)];
    if (r) openHit(r);
  } else if (ev.key === 'Escape') {
    $('qres').hidden = true;
    $('q').blur();
  }
});
$('qres').addEventListener('mousedown', (ev) => ev.preventDefault());
$('qres').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-i]');
  if (b) openHit(srch.hits[Number(b.dataset.i)]);
});
