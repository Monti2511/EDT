// Data for the time-pinned graph (js/graph.js), plus its English interface text. Spanish is in data/es/graph-data.js.
//
// The graph is a time-calibrated tree. Every dated group in TREE (data/tree.js) is a
// lineage; undated groups pass their place to their nearest dated ancestor.
// This file adds what TREE does not cover.

const GRAPH = {
  // Lineages above the vertebrates. a = first fossils in this record, in millions of years ago.
  lineages: [
    { k: 'life', n: 'Life', a: 3480 },
    { k: 'euk', n: 'Eukaryotes', a: 1650, up: 'life' },
    { k: 'red', n: 'Red algae', a: 1047, up: 'euk' },
    { k: 'plants', n: 'Land plants', a: 470, up: 'euk' },
    { k: 'anim', n: 'Animals', a: 558, up: 'euk' },
  ],

  // Where TREE's root hangs in the lineages above.
  root: { vert: 'anim' },

  // Finds without a TAX entry (js/core.js) that still belong on a lineage.
  // Finds on neither list go in the Earth lane at the top.
  members: {
    stromatolites: 'life', eukaryotes: 'euk', ediacara: 'euk', fungi: 'euk', bangiomorpha: 'red',
    dickinsonia: 'anim', cambrianexp: 'anim', burgess: 'anim', gobe: 'anim', nautiloids: 'anim', landanimals: 'anim',
    landplants: 'plants', cooksonia: 'plants', forests: 'plants', coal: 'plants', flowers: 'plants', grass: 'plants',
  },

  // Last fossils of dated extinct groups (TREE key or English name). Every dated group marked † needs one.
  ends: { ptero: 66, Ichthyosaurs: 90 },

  // Arrows: "led to" or "made room for". from = find id; to = find id or lineage key.
  links: [
    { from: 'forests', to: 'coal' },
    { from: 'endtri', to: 'dino' },
    { from: 'kpg', to: 'mam' },
  ],
};

Object.assign(I18N.en, {
  rEv: 'Graph', rTime: 'Time',
  lgBranch: 'branch: a lineage, from its first fossils († where it dies out)',
  lgArrow: 'dashed arrow: led to or made room for',
  lgTint: 'background tint: the period or era at that moment',
  tPlay: '▶ Play', tPause: '❚❚ Pause', tClear: 'Clear', tSlider: 'Moment in time',
  tHint: 'Drag the slider or press play to travel through time.',
  tRead: (a, u, n) => `${a} · ${u} · ${n} lineage${n === 1 ? '' : 's'} alive`,
  linTitle: (n, a, e) => `${n} · first fossils ${a}${e ? ` · last ${e}` : ''}`,
});
