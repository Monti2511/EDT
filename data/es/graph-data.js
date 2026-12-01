// Spanish for data/graph-data.js: lineage names keyed by lineage key, then the graph's interface text.

Object.assign(ES.lineages, {
  life: {
    n: 'Vida',
  },
  euk: {
    n: 'Eucariotas',
  },
  red: {
    n: 'Algas rojas',
  },
  plants: {
    n: 'Plantas terrestres',
  },
  anim: {
    n: 'Animales',
  },
});

Object.assign(I18N.es, {
  rEv: 'Grafo', rTime: 'Tiempo',
  lgBranch: 'rama: un linaje, desde sus primeros fósiles († donde se extingue)',
  lgArrow: 'flecha discontinua: llevó a o dejó sitio a',
  lgTint: 'fondo tintado: el periodo o la era de ese momento',
  tPlay: '▶ Reproducir', tPause: '❚❚ Pausa', tClear: 'Quitar', tSlider: 'Momento en el tiempo',
  tHint: 'Arrastra el control o pulsa reproducir para viajar en el tiempo.',
  tRead: (a, u, n) => `${a} · ${u} · ${n} linaje${n === 1 ? '' : 's'} vivo${n === 1 ? '' : 's'}`,
  linTitle: (n, a, e) => `${n} · primeros fósiles ${a}${e ? ` · últimos ${e}` : ''}`,
});
