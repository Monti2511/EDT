// Puts the Spanish from data/es/ back onto each record as .es, which L(item, field) reads.
// Loaded after all data files and before js/core.js. A record with no Spanish falls back to English.

(function mergeSpanish() {
  const missing = [];
  const put = (rec, es, label) => { if (es) rec.es = es; else missing.push(label); };
  for (const u of U) put(u, ES.units[u.id], `unit ${u.id}`);
  for (const e of E) put(e, ES.events[e.id], `find ${e.id}`);
  (function walk(n) { put(n, ES.tree[n.n], `tree group "${n.n}"`); (n.c || []).forEach(walk); })(TREE);
  for (const s of STATEMENTS) {
    const x = ES.statements[s.focus];
    if (x) { s.es = x.text; s.why.es = x.why; } else missing.push(`statement ${s.focus}`);
  }
  for (const p of PRESETS) put(p, ES.presets[p.label], `preset "${p.label}"`);
  for (const g of GRAPH.lineages) put(g, ES.lineages[g.k], `lineage ${g.k}`);
  if (missing.length) console.warn(`No Spanish yet for: ${missing.join(', ')}`);
})();
