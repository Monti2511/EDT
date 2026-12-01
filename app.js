const EARTH = 4567;

const I18N = {
  en: {
    eyebrow: 'Field record · Geologic time scale · 4.567 billion years of deposits',
    title: "Earth's Deep Time",
    lede: 'Every layer is drawn to true scale. Tap an eon, era, period or epoch to dig into it, and tap it again to step back out. Flags mark events, circles the first appearance of a group, and ruled bars how long an organism lived; red string lines mark the five great mass extinctions.',
    ovStart: '4.567 billion years ago', ovEnd: 'today',
    section: 'Section drawing', r0: 'Eon', r1: 'Era', r2: 'Period', r3: 'Epoch', rEv: 'Finds',
    lgEvent: 'event', lgExt: 'mass extinction', lgSpan: 'span of time', lgOrigin: 'first appearance of a group', lgTaxon: 'organism’s lifespan († extinct, → still alive)', lgLine: 'extinction boundary',
    lgHatch: 'hatching: not divided at this level here (epochs shown for the Cenozoic only)',
    lgNav: 'drag or swipe sideways to move through time · pinch or Ctrl + wheel to zoom',
    register: 'Finds register', fAll: 'All', fMine: 'Studied', fNew: 'Not studied yet',
    typology: 'Typology', treeTitle: 'Tree of life',
    treeLede: 'The vertebrate branches from your conversations, from jawless fish to birds and placental mammals. Each group sits inside the one above it, so birds are inside dinosaurs and you are inside the lobe-finned fish. Tap a date to see that moment on the timeline. † marks a group with no living members.',
    footer: 'Unit boundaries follow the International Commission on Stratigraphy’s chart (2023 edition). Most boundaries are fixed by a "golden spike" (GSSP): one point in one rock section, such as the first appearance of the conodont Hindeodus parvus at Meishan, China, for the base of the Triassic. The Hadean has no formal base and starts here with the oldest solids of the solar system. Event and divergence dates are approximate, and many are still debated. The 24-hour clock squeezes all 4.567 billion years of Earth’s history into one day, starting at midnight. The climate curves are simplified approximations, temperature after Judd et al. (2024) and oxygen after Berner’s GEOCARBSULF model; both carry large uncertainties.',
    zoomOut: 'Zoom out', view: (p) => `this view: ${p}% of Earth’s history`,
    find: 'Find No.', ranks: ['Eon', 'Era', 'Period', 'Epoch'], plural: ['Eons', 'Eras', 'Periods', 'Epochs'],
    kinds: { event: 'Event', range: 'Span of time', extinction: 'Mass extinction', taxon: 'Organism', origin: 'First appearance', site: 'Fossil site or biota' },
    firstSeen: 'First fossils', lastSeen: 'Last fossils', living: 'Still alive', lived: 'Fossil record',
    endedBy: (n) => `Disappears with the ${n}.`, stillAlive: 'Still alive today.',
    qOverlap: (a, b) => `Did ${a} and ${b} live at the same time?`, qLonger: 'Which has the longer fossil record?', yes: 'Yes', no: 'No',
    from: 'From', to: 'To', lasted: 'Lasted', when: 'When', clock: 'On a 24-hour clock', share: (p) => `${p}% of Earth’s history`,
    lost: 'Lost', cause: 'Cause', victims: 'Victims', zoomTo: (n) => `Zoom to the ${n}`,
    talk: 'From your conversations', talkDefault: 'This came up in your Gemini sessions.', taxonomy: 'Taxonomy', timeLbl: 'Time', moreLbl: (n) => `··· ${n} more`, lessLbl: 'Collapse',
    count: (n) => `${n} find${n === 1 ? '' : 's'}`, empty: 'No finds in this stretch of time. Zoom out to see more.',
    filterLabel: 'Filter finds by what you have studied', extinct: 'no living members',
    unitTitles: { Ga: 'billions of years ago', Ma: 'millions of years ago', ka: 'thousands of years ago' },
    scaleLbl: 'Scale', legendLbl: 'Legend', layersLbl: 'Show or hide layers',
    searchPh: 'Search finds, periods, groups…  ( / )', searchNone: 'No matches', group: 'Group',
    rClim: 'Climate', lgTemp: 'global temperature, °C', lgO2: 'oxygen, % of the air', lgToday: 'dotted line: 21% oxygen today',
    climNote: 'no reliable temperature record before the Cambrian',
    quiz: 'Quiz', quizTitle: 'Quiz', close: 'Close', noQ: 'No questions match this filter.',
    qOrder: 'Which came first?',
    qPlace: (n) => `Tap the timeline where you think “${n}” goes.`,
    qPlaceHint: (u) => `The view is set to the ${u}. You can drag and zoom before tapping.`,
    qPeriod: (n) => `In which period was “${n}”?`, qEpoch: (n) => `In which epoch was “${n}”?`,
    qGroup: (n) => `Which group does “${n}” belong to?`,
    qCloser: (n) => `Which is more closely related to ${n}?`,
    closerExp: (t, a, x, b, y) => `${t} and ${a} meet at ${x}; ${b} only joins them further back, at ${y}.`,
    qMeaning: (n) => `What does the name “${n}” mean?`,
    qTF: 'True or false?', tTrue: 'True', tFalse: 'False',
    right: 'Correct', wrong: 'Not quite', offBy: (d, p) => `Off by ${d} (${p}% of the view).`,
    next: 'Next question', show: 'Show on the timeline',
    mastered: 'mastered', shaky: 'to review', unseen: 'not seen',
    reset: 'Reset progress', resetConfirm: 'Tap again to erase', eraAcc: 'Accuracy',
    eraNames: { pre: 'Precambrian', pz: 'Paleozoic', mz: 'Mesozoic', cz: 'Cenozoic', tree: 'Tree of life' },
    progressNote: 'Progress is saved in this browser only.',
  },
  es: {
    eyebrow: 'Registro de campo · Escala temporal geológica · 4.567 millones de años de depósitos',
    title: 'Tiempo profundo',
    lede: 'Cada estrato está dibujado a escala real. Toca un eón, era, periodo o época para excavar en él, y vuelve a tocarlo para salir. Las banderitas marcan eventos; los círculos, la aparición de un grupo; las barras regladas, cuánto vivió un organismo, y los cordeles rojos, las cinco grandes extinciones masivas.',
    ovStart: 'hace 4.567 millones de años', ovEnd: 'hoy',
    section: 'Dibujo de sección', r0: 'Eón', r1: 'Era', r2: 'Periodo', r3: 'Época', rEv: 'Hallazgos',
    lgEvent: 'evento', lgExt: 'extinción masiva', lgSpan: 'intervalo de tiempo', lgOrigin: 'aparición de un grupo', lgTaxon: 'vida de un organismo († extinto, → vivo hoy)', lgLine: 'límite de extinción',
    lgHatch: 'rayado: sin subdividir a este nivel aquí (épocas solo para el Cenozoico)',
    lgNav: 'arrastra o desliza en horizontal para moverte por el tiempo · pellizca o Ctrl + rueda para hacer zoom',
    register: 'Registro de hallazgos', fAll: 'Todo', fMine: 'Estudiado', fNew: 'Sin estudiar',
    typology: 'Tipología', treeTitle: 'Árbol de la vida',
    treeLede: 'Las ramas de vertebrados de tus conversaciones, desde los peces sin mandíbula hasta las aves y los mamíferos placentarios. Cada grupo está dentro del de arriba: las aves están dentro de los dinosaurios y tú estás dentro de los peces de aletas lobuladas. Toca una fecha para ver ese momento en la línea temporal. † indica un grupo sin miembros vivos.',
    footer: 'Los límites siguen la tabla de la Comisión Internacional de Estratigrafía (edición de 2023). La mayoría los fija un «clavo de oro» (GSSP): un punto en una sección de roca, como la primera aparición del conodonto Hindeodus parvus en Meishan (China) para la base del Triásico. El Hádico no tiene base formal y aquí empieza con los sólidos más antiguos del sistema solar. Las fechas de eventos y divergencias son aproximadas y muchas siguen en debate. El reloj de 24 horas comprime los 4.567 millones de años de la historia de la Tierra en un día que empieza a medianoche. Las curvas de clima son aproximaciones simplificadas: la temperatura según Judd et al. (2024) y el oxígeno según el modelo GEOCARBSULF de Berner; ambas tienen grandes incertidumbres.',
    zoomOut: 'Alejar', view: (p) => `esta vista: ${p} % de la historia de la Tierra`,
    find: 'Hallazgo n.º', ranks: ['Eón', 'Era', 'Periodo', 'Época'], plural: ['Eones', 'Eras', 'Periodos', 'Épocas'],
    kinds: { event: 'Evento', range: 'Intervalo de tiempo', extinction: 'Extinción masiva', taxon: 'Organismo', origin: 'Aparición de un grupo', site: 'Yacimiento o biota' },
    firstSeen: 'Primeros fósiles', lastSeen: 'Últimos fósiles', living: 'Vivo hoy', lived: 'Registro fósil',
    endedBy: (n) => `Desaparece con la ${n.charAt(0).toLowerCase() + n.slice(1)}.`, stillAlive: 'Sigue vivo hoy.',
    qOverlap: (a, b) => `¿Vivieron ${a} y ${b} a la vez?`, qLonger: '¿Cuál tiene un registro fósil más largo?', yes: 'Sí', no: 'No',
    from: 'Desde', to: 'Hasta', lasted: 'Duración', when: 'Cuándo', clock: 'En un reloj de 24 horas', share: (p) => `${p} % de la historia de la Tierra`,
    lost: 'Pérdida', cause: 'Causa', victims: 'Víctimas', zoomTo: (n) => `Ampliar: ${n}`,
    talk: 'De tus conversaciones', talkDefault: 'Esto salió en tus sesiones con Gemini.', taxonomy: 'Taxonomía', timeLbl: 'Tiempo', moreLbl: (n) => `··· ${n} más`, lessLbl: 'Contraer',
    count: (n) => `${n} hallazgo${n === 1 ? '' : 's'}`, empty: 'No hay hallazgos en este tramo. Aléjate para ver más.',
    filterLabel: 'Filtrar hallazgos según lo que has estudiado', extinct: 'sin miembros vivos',
    unitTitles: { Ga: 'miles de millones de años', Ma: 'millones de años', ka: 'miles de años' },
    scaleLbl: 'Escala', legendLbl: 'Leyenda', layersLbl: 'Mostrar u ocultar capas',
    searchPh: 'Busca hallazgos, periodos, grupos…  ( / )', searchNone: 'Sin resultados', group: 'Grupo',
    rClim: 'Clima', lgTemp: 'temperatura global, °C', lgO2: 'oxígeno, % del aire', lgToday: 'línea punteada: 21 % de oxígeno hoy',
    climNote: 'sin registro fiable de temperatura antes del Cámbrico',
    quiz: 'Repaso', quizTitle: 'Repaso', close: 'Cerrar', noQ: 'No hay preguntas con este filtro.',
    qOrder: '¿Qué fue antes?',
    qPlace: (n) => `Toca la línea temporal donde crees que va «${n}».`,
    qPlaceHint: (u) => `La vista está en: ${u}. Puedes arrastrar y hacer zoom antes de tocar.`,
    qPeriod: (n) => `¿En qué periodo fue «${n}»?`, qEpoch: (n) => `¿En qué época fue «${n}»?`,
    qGroup: (n) => `¿A qué grupo pertenece «${n}»?`,
    qCloser: (n) => `¿Qué está más emparentado con ${n}?`,
    closerExp: (t, a, x, b, y) => `${t} y ${a} se unen en ${x}; ${b} solo se les une más atrás, en ${y}.`,
    qMeaning: (n) => `¿Qué significa el nombre «${n}»?`,
    qTF: '¿Verdadero o falso?', tTrue: 'Verdadero', tFalse: 'Falso',
    right: 'Correcto', wrong: 'No exactamente', offBy: (d, p) => `Te has desviado ${d} (${p} % de la vista).`,
    next: 'Siguiente pregunta', show: 'Ver en la línea temporal',
    mastered: 'dominados', shaky: 'por repasar', unseen: 'sin ver',
    reset: 'Borrar progreso', resetConfirm: 'Toca otra vez para borrar', eraAcc: 'Aciertos',
    eraNames: { pre: 'Precámbrico', pz: 'Paleozoico', mz: 'Mesozoico', cz: 'Cenozoico', tree: 'Árbol de la vida' },
    progressNote: 'El progreso se guarda solo en este navegador.',
  },
};

const U = [
  { id: 'hadean', rank: 0, name: 'Hadean', abbr: 'Ha', start: 4567, end: 4031, color: '#AE027E', meaning: 'From Hades, the Greek underworld',
    desc: 'Earth forms from the dust and gas around the young Sun and is battered by impacts. A collision with a Mars-sized body throws off the debris that becomes the Moon. By 4.4 billion years ago there is already crust and probably liquid water, recorded in tiny zircon crystals from Jack Hills, Australia. Almost no rock survives from this time.',
    note: 'The Hadean is informal on the chart: it has no subdivisions and no agreed base.',
    talk: 'You asked whether any Hadean rocks exist. No whole rocks do, only zircon crystals inside younger rocks, dated by uranium-lead with two independent "clocks" (uranium-235 to lead-207 and uranium-238 to lead-206).',
    es: { name: 'Hádico', meaning: 'De Hades, el inframundo griego',
      desc: 'La Tierra se forma a partir del polvo y el gas que rodean al joven Sol y recibe impactos sin cesar. La colisión con un cuerpo del tamaño de Marte lanza los restos que forman la Luna. Hace 4.400 millones de años ya hay corteza y probablemente agua líquida, registradas en diminutos cristales de circón de Jack Hills (Australia). Casi no queda roca de esta época.',
      note: 'El Hádico es informal en la tabla: no tiene subdivisiones ni una base acordada.',
      talk: 'Preguntaste si existen rocas del Hádico. No quedan rocas enteras, solo cristales de circón dentro de rocas más jóvenes, datados con uranio-plomo mediante dos «relojes» independientes (uranio-235 a plomo-207 y uranio-238 a plomo-206).' } },
  { id: 'archean', rank: 0, name: 'Archean', abbr: 'Ar', start: 4031, end: 2500, color: '#F0047F', meaning: 'From the Greek arkhē, beginning',
    desc: 'The oldest surviving rocks and the first small continents. Life appears as single-celled microbes, and mats of them build layered mounds called stromatolites. Cyanobacteria begin to make oxygen by photosynthesis, but it is absorbed by iron in the oceans, so the air stays almost oxygen-free.',
    es: { name: 'Arcaico', meaning: 'Del griego arkhē, principio',
      desc: 'Las rocas más antiguas que se conservan y los primeros continentes pequeños. La vida aparece como microbios unicelulares, y sus tapetes construyen montículos en capas llamados estromatolitos. Las cianobacterias empiezan a producir oxígeno por fotosíntesis, pero el hierro de los océanos lo absorbe y el aire sigue casi sin oxígeno.' } },
  { id: 'proterozoic', rank: 0, name: 'Proterozoic', abbr: 'Pt', start: 2500, end: 538.8, color: '#F73563', meaning: 'Greek for "earlier life"',
    desc: 'Oxygen finally builds up in the atmosphere in the Great Oxidation Event. Complex cells with a nucleus (eukaryotes) appear, then multicellular algae and the first sexual reproduction. Supercontinents form and break apart. The eon ends with global glaciations and the first large, complex organisms of the Ediacaran.',
    es: { name: 'Proterozoico', meaning: 'Del griego, «vida anterior»',
      desc: 'El oxígeno por fin se acumula en la atmósfera con la Gran Oxidación. Aparecen las células complejas con núcleo (eucariotas), después las algas pluricelulares y la primera reproducción sexual. Se forman y se rompen supercontinentes. El eón termina con glaciaciones globales y los primeros organismos grandes y complejos del Ediacárico.' } },
  { id: 'phanerozoic', rank: 0, name: 'Phanerozoic', abbr: 'Ph', start: 538.8, end: 0, color: '#9AD9DD', meaning: 'Greek for "visible life"',
    desc: 'The eon of abundant animal fossils, from the Cambrian explosion to today. Animals, plants and fungi move onto land, dinosaurs rise and fall, and mammals take over. For all that happens in it, it covers less than 12% of Earth’s history.',
    es: { name: 'Fanerozoico', meaning: 'Del griego, «vida visible»',
      desc: 'El eón de los fósiles animales abundantes, desde la explosión cámbrica hasta hoy. Animales, plantas y hongos conquistan la tierra firme, los dinosaurios surgen y caen, y los mamíferos toman el relevo. Pese a todo lo que ocurre en él, abarca menos del 12 % de la historia de la Tierra.' } },

  { id: 'eoarchean', rank: 1, name: 'Eoarchean', abbr: 'EoA', start: 4031, end: 3600, color: '#DA037F', meaning: 'Dawn Archean',
    desc: 'The oldest dated rocks, the Acasta Gneiss of Canada, come from the start of this era. Rocks of the Isua belt in Greenland hold carbon that some researchers read as the earliest trace of life, which is still debated.',
    es: { name: 'Eoarcaico', meaning: 'Arcaico del amanecer',
      desc: 'Del comienzo de esta era son las rocas datadas más antiguas, el gneis de Acasta (Canadá). Las rocas del cinturón de Isua (Groenlandia) contienen carbono que algunos investigadores interpretan como el primer rastro de vida, algo aún debatido.' } },
  { id: 'paleoarchean', rank: 1, name: 'Paleoarchean', abbr: 'PaA', start: 3600, end: 3200, color: '#F444A9', meaning: 'Old Archean',
    desc: 'The first widely accepted fossils: stromatolites in the Pilbara region of Western Australia, about 3.48 billion years old, built by microbial mats in shallow water.',
    es: { name: 'Paleoarcaico', meaning: 'Arcaico antiguo',
      desc: 'Los primeros fósiles aceptados de forma general: estromatolitos de la región de Pilbara (Australia Occidental), de unos 3.480 millones de años, construidos por tapetes microbianos en aguas someras.' } },
  { id: 'mesoarchean', rank: 1, name: 'Mesoarchean', abbr: 'MeA', start: 3200, end: 2800, color: '#F768A9', meaning: 'Middle Archean',
    desc: 'Continents grow larger and the first supercontinent may have assembled. Chemical traces suggest local "oxygen oases" in shallow seas where photosynthesis had started.',
    es: { name: 'Mesoarcaico', meaning: 'Arcaico medio',
      desc: 'Los continentes crecen y quizá se forma el primer supercontinente. Algunos indicios químicos sugieren «oasis de oxígeno» locales en mares someros donde ya había fotosíntesis.' } },
  { id: 'neoarchean', rank: 1, name: 'Neoarchean', abbr: 'NeA', start: 2800, end: 2500, color: '#F99BC1', meaning: 'New Archean',
    desc: 'Oxygen-producing cyanobacteria are widespread. Their oxygen reacts with iron dissolved in seawater, which settles as banded iron formations, today the source of most of the world’s iron ore.',
    es: { name: 'Neoarcaico', meaning: 'Arcaico nuevo',
      desc: 'Las cianobacterias productoras de oxígeno están muy extendidas. Su oxígeno reacciona con el hierro disuelto en el mar y se deposita como formaciones de hierro bandeado, hoy la fuente de la mayor parte del mineral de hierro del mundo.' } },
  { id: 'paleoproterozoic', rank: 1, name: 'Paleoproterozoic', abbr: 'PP', start: 2500, end: 1600, color: '#F74370', meaning: 'Old Proterozoic',
    desc: 'The Great Oxidation Event permanently changes the atmosphere, and the Huronian glaciation, one of the longest ice ages, follows. The first eukaryotic cells appear, and the supercontinent Columbia (Nuna) forms.',
    es: { name: 'Paleoproterozoico', meaning: 'Proterozoico antiguo',
      desc: 'La Gran Oxidación cambia para siempre la atmósfera, y le sigue la glaciación huroniana, una de las más largas. Aparecen las primeras células eucariotas y se forma el supercontinente Columbia (Nuna).' } },
  { id: 'mesoproterozoic', rank: 1, name: 'Mesoproterozoic', abbr: 'MP', start: 1600, end: 1000, color: '#FDB462', meaning: 'Middle Proterozoic',
    desc: 'Often called the "boring billion" together with the eras around it: a long stretch of stable climate and low oxygen. Under the surface a lot happens: eukaryotes diversify, the first known sexually reproducing organism appears, and the supercontinent Rodinia assembles.',
    es: { name: 'Mesoproterozoico', meaning: 'Proterozoico medio',
      desc: 'Junto a las eras vecinas se le llama a menudo «los mil millones aburridos»: un largo tramo de clima estable y poco oxígeno. Aun así pasan muchas cosas: los eucariotas se diversifican, aparece el primer organismo conocido con reproducción sexual y se ensambla el supercontinente Rodinia.' } },
  { id: 'neoproterozoic', rank: 1, name: 'Neoproterozoic', abbr: 'NP', start: 1000, end: 538.8, color: '#FEB342', meaning: 'New Proterozoic',
    desc: 'Rodinia breaks up, and ice twice covers most or all of the planet in the Snowball Earth glaciations. Oxygen rises again, and the first large, complex organisms appear in the Ediacaran.',
    es: { name: 'Neoproterozoico', meaning: 'Proterozoico nuevo',
      desc: 'Rodinia se fragmenta y el hielo cubre dos veces casi todo el planeta en las glaciaciones de la Tierra bola de nieve. El oxígeno vuelve a subir y aparecen los primeros organismos grandes y complejos en el Ediacárico.' } },
  { id: 'paleozoic', rank: 1, name: 'Paleozoic', abbr: 'Pz', start: 538.8, end: 251.902, color: '#99C08D', meaning: 'Greek palaios + zoē, "ancient life"',
    desc: 'Animals diversify in the seas, then plants, arthropods and vertebrates colonise the land. Forests and coal swamps appear, and the continents gather into the supercontinent Pangaea. The era ends with the largest mass extinction in Earth’s history.',
    talk: 'Your summary: Cambrian, trilobites; Ordovician, seas full of shells and giant nautiloids, ending frozen; Silurian, jaws; Devonian, vertebrates onto land; Carboniferous, coal forests; Permian, Pangaea and our synapsid ancestors, ending in volcanic catastrophe.',
    es: { name: 'Paleozoico', meaning: 'Del griego palaios + zoē, «vida antigua»',
      desc: 'Los animales se diversifican en los mares y luego plantas, artrópodos y vertebrados colonizan la tierra. Aparecen los bosques y los pantanos de carbón, y los continentes se reúnen en el supercontinente Pangea. La era termina con la mayor extinción masiva de la historia de la Tierra.',
      talk: 'Tu resumen: Cámbrico, trilobites; Ordovícico, mares llenos de conchas y nautiloideos gigantes, con final congelado; Silúrico, mandíbulas; Devónico, vertebrados a tierra; Carbonífero, bosques de carbón; Pérmico, Pangea y nuestros antepasados sinápsidos, con final volcánico.' } },
  { id: 'mesozoic', rank: 1, name: 'Mesozoic', abbr: 'Mz', start: 251.902, end: 66, color: '#67C5CA', meaning: 'Greek mesos + zoē, "middle life"',
    desc: 'The age of reptiles: dinosaurs on land, pterosaurs in the air, ichthyosaurs, plesiosaurs and mosasaurs in the sea. The first mammals, birds and flowering plants all appear. Pangaea breaks apart and the Atlantic Ocean opens.',
    talk: 'The synapsids lost the world to the archosaurs in the Triassic, shrank into the night, became mammals, and waited about 140 million years for the asteroid.',
    es: { name: 'Mesozoico', meaning: 'Del griego mesos + zoē, «vida media»',
      desc: 'La era de los reptiles: dinosaurios en tierra, pterosaurios en el aire, ictiosaurios, plesiosaurios y mosasaurios en el mar. Aparecen los primeros mamíferos, aves y plantas con flores. Pangea se rompe y se abre el océano Atlántico.',
      talk: 'Los sinápsidos perdieron el mundo frente a los arcosaurios en el Triásico, se refugiaron en la noche, se convirtieron en mamíferos y esperaron unos 140 millones de años al asteroide.' } },
  { id: 'cenozoic', rank: 1, name: 'Cenozoic', abbr: 'Cz', start: 66, end: 0, color: '#F2F91D', meaning: 'Greek kainos + zoē, "new life"',
    desc: 'With the non-avian dinosaurs gone, mammals and birds diversify into every niche. The climate cools from a hothouse to ice ages, grasslands spread, and humans appear in its final few million years.',
    talk: 'The thermometer is the key to the Cenozoic: hothouse (Paleocene, Eocene), forests giving way to grassland (Oligocene to Pliocene), then the ice ages (Pleistocene).',
    es: { name: 'Cenozoico', meaning: 'Del griego kainos + zoē, «vida nueva»',
      desc: 'Sin los dinosaurios no avianos, mamíferos y aves ocupan todos los nichos. El clima pasa de invernadero a glaciaciones, se extienden las praderas y los humanos aparecen en sus últimos millones de años.',
      talk: 'La clave del Cenozoico es el termómetro: invernadero (Paleoceno, Eoceno), bosques que dejan paso a praderas (Oligoceno a Plioceno) y luego las glaciaciones (Pleistoceno).' } },

  { id: 'siderian', rank: 2, name: 'Siderian', abbr: 'Sd', start: 2500, end: 2300, color: '#F74F7C', meaning: 'From the Greek sideros, iron',
    desc: 'Named for the banded iron formations that peak at this time. The Great Oxidation Event gets under way.',
    es: { name: 'Sidérico', meaning: 'Del griego sideros, hierro',
      desc: 'Debe su nombre a las formaciones de hierro bandeado, que alcanzan su máximo en esta época. Arranca la Gran Oxidación.' } },
  { id: 'rhyacian', rank: 2, name: 'Rhyacian', abbr: 'Rh', start: 2300, end: 2050, color: '#F75B89', meaning: 'From the Greek rhyax, stream of lava',
    desc: 'The Huronian glaciation ends. Huge volumes of magma form the Bushveld Complex in South Africa, which today holds most of the world’s platinum.',
    es: { name: 'Riácico', meaning: 'Del griego rhyax, río de lava',
      desc: 'Termina la glaciación huroniana. Enormes volúmenes de magma forman el complejo de Bushveld (Sudáfrica), que hoy guarda la mayor parte del platino del mundo.' } },
  { id: 'orosirian', rank: 2, name: 'Orosirian', abbr: 'Or', start: 2050, end: 1800, color: '#F76898', meaning: 'From the Greek oroseira, mountain range',
    desc: 'A period of intense mountain building on nearly every continent. Two of the largest known impact craters form: Vredefort in South Africa (2.02 billion years ago) and Sudbury in Canada (1.85 billion).',
    es: { name: 'Orosírico', meaning: 'Del griego oroseira, cordillera',
      desc: 'Un periodo de intensa formación de montañas en casi todos los continentes. Se forman dos de los mayores cráteres de impacto conocidos: Vredefort en Sudáfrica (hace 2.020 millones de años) y Sudbury en Canadá (1.850 millones).' } },
  { id: 'statherian', rank: 2, name: 'Statherian', abbr: 'St', start: 1800, end: 1600, color: '#F875A7', meaning: 'From the Greek statheros, stable',
    desc: 'The supercontinent Columbia (Nuna) is complete and stable. Undisputed fossils of eukaryotic cells appear around its end.',
    es: { name: 'Estatérico', meaning: 'Del griego statheros, estable',
      desc: 'El supercontinente Columbia (Nuna) está completo y estable. Hacia su final aparecen fósiles indiscutibles de células eucariotas.' } },
  { id: 'calymmian', rank: 2, name: 'Calymmian', abbr: 'Cl', start: 1600, end: 1400, color: '#FDC07A', meaning: 'From the Greek kalymma, cover',
    desc: 'Named for the new layers of sediment and volcanic rock that spread over the continents as Columbia begins to break up.',
    es: { name: 'Calímmico', meaning: 'Del griego kalymma, cubierta',
      desc: 'Debe su nombre a las nuevas capas de sedimento y roca volcánica que cubren los continentes cuando Columbia empieza a romperse.' } },
  { id: 'ectasian', rank: 2, name: 'Ectasian', abbr: 'Ec', start: 1400, end: 1200, color: '#F3CC8A', meaning: 'From the Greek ektasis, extension',
    desc: 'Sedimentary covers on the continents keep expanding. Fossil evidence of multicellular algae becomes more common.',
    es: { name: 'Ectásico', meaning: 'Del griego ektasis, extensión',
      desc: 'Las coberturas sedimentarias de los continentes siguen ampliándose. Los fósiles de algas pluricelulares se hacen más frecuentes.' } },
  { id: 'stenian', rank: 2, name: 'Stenian', abbr: 'Sn', start: 1200, end: 1000, color: '#FED99A', meaning: 'From the Greek stenos, narrow',
    desc: 'Named for narrow belts of deformed rock. Collisions such as the Grenville orogeny assemble Rodinia. Bangiomorpha, a red alga, is the oldest known organism with sexual reproduction.',
    es: { name: 'Esténico', meaning: 'Del griego stenos, estrecho',
      desc: 'Debe su nombre a estrechas franjas de roca deformada. Choques como la orogenia de Grenville ensamblan Rodinia. Bangiomorpha, un alga roja, es el organismo más antiguo conocido con reproducción sexual.' } },
  { id: 'tonian', rank: 2, name: 'Tonian', abbr: 'To', start: 1000, end: 720, color: '#FEBF4E', meaning: 'From the Greek tonas, stretch',
    desc: 'Rodinia starts to rift apart. Eukaryotic algae and amoeba-like protists diversify, and the earliest animals, probably sponge-like, may have evolved, although their fossils are disputed.',
    es: { name: 'Tónico', meaning: 'Del griego tonas, estiramiento',
      desc: 'Rodinia empieza a fracturarse. Se diversifican las algas eucariotas y los protistas ameboides, y quizá evolucionan los primeros animales, probablemente parecidos a esponjas, aunque sus fósiles son discutidos.' } },
  { id: 'cryogenian', rank: 2, name: 'Cryogenian', abbr: 'Cr', start: 720, end: 635, color: '#FECC5C', meaning: 'Greek for "cold birth"',
    desc: 'Two global glaciations, the Sturtian and the Marinoan, bring ice close to the equator: the Snowball Earth hypothesis. Life survives under the ice and around volcanic vents.',
    es: { name: 'Criogénico', meaning: 'Del griego, «nacimiento frío»',
      desc: 'Dos glaciaciones globales, la Sturtiana y la Marinoana, llevan el hielo cerca del ecuador: la hipótesis de la Tierra bola de nieve. La vida sobrevive bajo el hielo y junto a fuentes volcánicas.' } },
  { id: 'ediacaran', rank: 2, name: 'Ediacaran', abbr: 'Ed', start: 635, end: 538.8, color: '#FED96A', meaning: 'After the Ediacara Hills, South Australia',
    desc: 'The first large, complex organisms: soft-bodied, quilted forms such as Charnia and Dickinsonia, some a metre long, most unlike anything alive today. They had no eyes, mouths or central nervous systems. Added to the chart in 2004, it was the first new period in more than a century.',
    es: { name: 'Ediacárico', meaning: 'Por las colinas de Ediacara (Australia Meridional)',
      desc: 'Los primeros organismos grandes y complejos: formas blandas y acolchadas como Charnia y Dickinsonia, algunas de un metro, casi todas distintas a cualquier ser vivo actual. No tenían ojos, boca ni sistema nervioso central. Se añadió a la tabla en 2004 y fue el primer periodo nuevo en más de un siglo.' } },

  { id: 'cambrian', rank: 2, name: 'Cambrian', abbr: 'Ꞓ', start: 538.8, end: 486.85, color: '#7FA056', meaning: 'From Cambria, the Latin name for Wales, named by Adam Sedgwick',
    desc: 'Within about 20–25 million years most of the major animal groups appear in the fossil record: the Cambrian explosion. Trilobites, the predator Anomalocaris and the first chordates (our own phylum) swim in the seas. Eyes, shells and hard skeletons appear, and with them predator-prey arms races. The Chengjiang and Burgess Shale fossil beds preserve even soft bodies.',
    es: { name: 'Cámbrico', meaning: 'De Cambria, el nombre latino de Gales; lo bautizó Adam Sedgwick',
      desc: 'En unos 20–25 millones de años aparecen en el registro fósil la mayoría de los grandes grupos animales: la explosión cámbrica. Trilobites, el depredador Anomalocaris y los primeros cordados (nuestro propio filo) nadan en los mares. Surgen ojos, conchas y esqueletos duros, y con ellos la carrera armamentística entre depredador y presa. Los yacimientos de Chengjiang y Burgess Shale conservan incluso cuerpos blandos.' } },
  { id: 'ordovician', rank: 2, name: 'Ordovician', abbr: 'O', start: 486.85, end: 443.1, color: '#009270', meaning: 'After the Ordovices, a Celtic tribe of north Wales',
    desc: 'The Great Ordovician Biodiversification Event multiplies marine life: brachiopods, bryozoans, sponges, early corals, giant straight-shelled nautiloids and the first jawless fish. The first plants, similar to liverworts, reach land. The period ends with a glaciation and the first of the big five mass extinctions.',
    talk: 'Gemini said the Silurian was named to settle a dispute between the Cambrian and the Ordovician. It was the other way round: Sedgwick’s Cambrian and Murchison’s Silurian overlapped, and in 1879 Charles Lapworth named the disputed rocks Ordovician. You also had big coral reefs here; Ordovician reefs were built mostly by sponges and bryozoans, and the large coral reefs came in the Silurian and Devonian.',
    es: { name: 'Ordovícico', meaning: 'Por los ordovicos, una tribu celta del norte de Gales',
      desc: 'La Gran Biodiversificación del Ordovícico multiplica la vida marina: braquiópodos, briozoos, esponjas, primeros corales, nautiloideos gigantes de concha recta y los primeros peces sin mandíbula. Las primeras plantas, parecidas a hepáticas, llegan a tierra. El periodo termina con una glaciación y la primera de las cinco grandes extinciones.',
      talk: 'Gemini dijo que el Silúrico se creó para zanjar una disputa entre el Cámbrico y el Ordovícico. Fue al revés: el Cámbrico de Sedgwick y el Silúrico de Murchison se solapaban, y en 1879 Charles Lapworth llamó Ordovícico a las rocas en disputa. También situabas aquí los grandes arrecifes de coral; los arrecifes ordovícicos los construían sobre todo esponjas y briozoos, y los grandes arrecifes de coral llegaron en el Silúrico y el Devónico.' } },
  { id: 'silurian', rank: 2, name: 'Silurian', abbr: 'S', start: 443.1, end: 419.62, color: '#B3E1B6', meaning: 'After the Silures, a Celtic tribe of south Wales, named by Roderick Murchison in 1835',
    desc: 'Reefs recover after the extinction. Jawed fish appear and diversify, sea scorpions grow to over two metres, and the first vascular plants such as Cooksonia and the first land arthropods take hold on land.',
    talk: 'Your catch: the period of the first jawed fish shares its name with the wels catfish (siluro). Pure coincidence: the period comes from the Celtic Silures, the fish from the Greek silouros.',
    es: { name: 'Silúrico', meaning: 'Por los siluros, una tribu celta del sur de Gales; lo bautizó Roderick Murchison en 1835',
      desc: 'Los arrecifes se recuperan tras la extinción. Aparecen y se diversifican los peces con mandíbula, los escorpiones marinos superan los dos metros, y las primeras plantas vasculares como Cooksonia y los primeros artrópodos terrestres se asientan en tierra.',
      talk: 'Tu hallazgo: el periodo de los primeros peces con mandíbula comparte nombre con el pez siluro. Pura coincidencia: el periodo viene de los siluros celtas y el pez del griego silouros.' } },
  { id: 'devonian', rank: 2, name: 'Devonian', abbr: 'D', start: 419.62, end: 358.86, color: '#CB8C37', meaning: 'After Devon, England',
    desc: 'The age of fishes: armoured placoderms such as Dunkleosteus, sharks and lobe-finned fish. The first trees, forests and seeds appear, and four-limbed vertebrates (tetrapods) evolve from lobe-finned fish. A series of extinctions late in the period devastates reefs.',
    talk: 'You linked tree roots, phosphorus, algal blooms, oxygen-starved water and fish crawling out, and the order was right: this is the Devonian plant hypothesis of Algeo and Scheckler.',
    es: { name: 'Devónico', meaning: 'Por Devon (Inglaterra)',
      desc: 'La edad de los peces: placodermos acorazados como Dunkleosteus, tiburones y peces de aletas lobuladas. Aparecen los primeros árboles, bosques y semillas, y los vertebrados de cuatro patas (tetrápodos) evolucionan a partir de peces de aletas lobuladas. Una serie de extinciones al final del periodo arrasa los arrecifes.',
      talk: 'Enlazaste raíces de árboles, fósforo, proliferación de algas, aguas sin oxígeno y peces saliendo del agua, y el orden era correcto: es la hipótesis de las plantas del Devónico de Algeo y Scheckler.' } },
  { id: 'carboniferous', rank: 2, name: 'Carboniferous', abbr: 'C', start: 358.86, end: 298.9, color: '#67A599', meaning: 'Latin for "coal-bearing"',
    desc: 'Vast swamp forests of giant clubmosses such as Lepidodendron and Sigillaria become the world’s coal deposits. Oxygen reaches about 35%, allowing giant insects such as the dragonfly-like Meganeura. The first amniotes lay shelled eggs, freeing vertebrates from the water.',
    talk: 'You asked why coal waited for the Carboniferous when the Devonian already had forests. Wet equatorial basins forming as Pangaea assembled, and bark rich in lignin, made a burial machine. The idea that fungi could not yet digest lignin is popular but contested: a 2016 study argued climate and tectonics explain most of the coal.',
    es: { name: 'Carbonífero', meaning: 'Del latín, «portador de carbón»',
      desc: 'Inmensos bosques pantanosos de licopodios gigantes como Lepidodendron y Sigillaria se convierten en los yacimientos de carbón del mundo. El oxígeno llega a cerca del 35 %, lo que permite insectos gigantes como Meganeura, parecida a una libélula. Los primeros amniotas ponen huevos con cáscara y liberan a los vertebrados del agua.',
      talk: 'Preguntaste por qué el carbón esperó al Carbonífero si el Devónico ya tenía bosques. Las cuencas ecuatoriales húmedas que se formaban al ensamblarse Pangea, y una corteza rica en lignina, crearon una máquina de enterramiento. La idea de que los hongos aún no podían digerir la lignina es popular pero discutida: un estudio de 2016 defendió que el clima y la tectónica explican la mayor parte del carbón.' } },
  { id: 'permian', rank: 2, name: 'Permian', abbr: 'P', start: 298.9, end: 251.902, color: '#F04028', meaning: 'After the region of Perm, Russia, named by Murchison',
    desc: 'Pangaea is fully assembled, with a dry interior. Synapsids, the group that leads to mammals, dominate the land: first sail-backed Dimetrodon, then therapsids. Armoured pareiasaurs graze. It ends with the Great Dying, the worst mass extinction known.',
    talk: 'You flagged the Permian as a weak spot: think "the giant desert". Pangaea, our synapsid ancestors on top, and an end by Siberian volcanoes.',
    es: { name: 'Pérmico', meaning: 'Por la región de Perm (Rusia); lo bautizó Murchison',
      desc: 'Pangea está completamente formada, con un interior seco. Los sinápsidos, el grupo que lleva a los mamíferos, dominan la tierra: primero Dimetrodon con su vela, después los terápsidos. Los pareiasaurios acorazados pastan. Termina con la Gran Mortandad, la peor extinción conocida.',
      talk: 'Señalaste el Pérmico como punto débil: piensa en «el desierto gigante». Pangea, nuestros antepasados sinápsidos en la cima y un final por los volcanes de Siberia.' } },
  { id: 'triassic', rank: 2, name: 'Triassic', abbr: 'T', start: 251.902, end: 201.4, color: '#812B92', meaning: 'From Trias, three rock layers in Germany, named by Friedrich von Alberti',
    desc: 'Life recovers slowly from the Permian extinction. The first dinosaurs, pterosaurs, turtles, ichthyosaurs and mammals appear. Crocodile-line reptiles rule the land until another extinction at the end of the period clears the way for the dinosaurs.',
    es: { name: 'Triásico', meaning: 'De Trias, tres capas de roca en Alemania; lo bautizó Friedrich von Alberti',
      desc: 'La vida se recupera despacio de la extinción del Pérmico. Aparecen los primeros dinosaurios, pterosaurios, tortugas, ictiosaurios y mamíferos. Los reptiles de la línea de los cocodrilos dominan la tierra hasta que otra extinción al final del periodo deja vía libre a los dinosaurios.' } },
  { id: 'jurassic', rank: 2, name: 'Jurassic', abbr: 'J', start: 201.4, end: 143.1, color: '#34B2C9', meaning: 'After the Jura Mountains, between France and Switzerland',
    desc: 'Dinosaurs dominate: giant sauropods like Brachiosaurus, plated Stegosaurus and the predator Allosaurus. Pangaea splits into Laurasia and Gondwana and the Atlantic begins to open. Archaeopteryx and other feathered dinosaurs show birds evolving. The boundary with the Cretaceous has no mass extinction and is one of the few without an agreed golden spike.',
    es: { name: 'Jurásico', meaning: 'Por las montañas del Jura, entre Francia y Suiza',
      desc: 'Dominan los dinosaurios: saurópodos gigantes como Brachiosaurus, Stegosaurus con sus placas y el depredador Allosaurus. Pangea se divide en Laurasia y Gondwana y el Atlántico empieza a abrirse. Archaeopteryx y otros dinosaurios con plumas muestran la evolución de las aves. Su límite con el Cretácico no tiene extinción masiva y es de los pocos sin clavo de oro acordado.' } },
  { id: 'cretaceous', rank: 2, name: 'Cretaceous', abbr: 'K', start: 143.1, end: 66, color: '#7FC64E', meaning: 'From the Latin creta, chalk, like the white cliffs of Dover',
    desc: 'The longest Phanerozoic period. Flowering plants spread with pollinating insects. Tyrannosaurus, Triceratops and huge marine reptiles live in its last stage. Mammals split into monotremes, marsupials and placentals. It ends with the Chicxulub asteroid impact.',
    es: { name: 'Cretácico', meaning: 'Del latín creta, tiza, como los acantilados blancos de Dover',
      desc: 'El periodo más largo del Fanerozoico. Las plantas con flores se extienden con los insectos polinizadores. Tyrannosaurus, Triceratops y enormes reptiles marinos viven en su última etapa. Los mamíferos se dividen en monotremas, marsupiales y placentarios. Termina con el impacto del asteroide de Chicxulub.' } },
  { id: 'paleogene', rank: 2, name: 'Paleogene', abbr: 'Pg', start: 66, end: 23.04, color: '#FD9A52', meaning: 'Greek for "ancient-born"',
    desc: 'Mammals radiate fast: the first primates, bats, horses, and whales returning to the sea. A sharp hothouse spike (the PETM) is followed by long cooling, and an ice sheet forms on Antarctica.',
    es: { name: 'Paleógeno', meaning: 'Del griego, «nacido antiguo»',
      desc: 'Los mamíferos se diversifican deprisa: los primeros primates, murciélagos, caballos y ballenas que vuelven al mar. A un brusco pico de calor (el PETM) le sigue un largo enfriamiento, y se forma un casquete de hielo en la Antártida.' } },
  { id: 'neogene', rank: 2, name: 'Neogene', abbr: 'N', start: 23.04, end: 2.58, color: '#FFE619', meaning: 'Greek for "new-born"',
    desc: 'Grasslands spread, and grazing animals with high-crowned teeth with them. Africa joins Eurasia, apes diversify, and the first hominins appear in Africa. The Isthmus of Panama closes and joins the Americas.',
    talk: 'Paleogene and Neogene replaced the old "Tertiary". Your summary: the Neogene is the switch from a green forest world to a yellow savanna world.',
    es: { name: 'Neógeno', meaning: 'Del griego, «nacido nuevo»',
      desc: 'Se extienden las praderas y con ellas los herbívoros de dientes de corona alta. África se une a Eurasia, los simios se diversifican y aparecen los primeros homininos en África. Se cierra el istmo de Panamá y une las Américas.',
      talk: 'Paleógeno y Neógeno sustituyeron al antiguo «Terciario». Tu resumen: el Neógeno es el paso de un mundo verde de bosque a un mundo amarillo de sabana.' } },
  { id: 'quaternary', rank: 2, name: 'Quaternary', abbr: 'Q', start: 2.58, end: 0, color: '#F9F97F', meaning: 'Latin for "fourth", from Arduino’s 1759 Primary–Secondary–Tertiary scheme',
    desc: 'Ice ages come and go in cycles of about 100,000 years. The genus Homo spreads out of Africa, Homo sapiens evolves, and many large mammals such as mammoths die out.',
    talk: 'You asked why "fourth" when it has only two epochs. The name is the fourth floor of an 18th-century scheme, not a count; it survived because the onset of the ice ages is such a useful boundary.',
    es: { name: 'Cuaternario', meaning: 'Del latín, «cuarto», por el esquema Primario–Secundario–Terciario de Arduino (1759)',
      desc: 'Las glaciaciones van y vienen en ciclos de unos 100.000 años. El género Homo sale de África, evoluciona Homo sapiens y muchos grandes mamíferos como los mamuts se extinguen.',
      talk: 'Preguntaste por qué «cuarto» si solo tiene dos épocas. El nombre es el cuarto piso de un esquema del siglo XVIII, no un recuento; sobrevivió porque el inicio de las glaciaciones es un límite muy útil.' } },

  { id: 'paleocene', rank: 3, name: 'Paleocene', abbr: 'Pc', start: 66, end: 56, color: '#FDA75F', meaning: 'Greek for "old recent"',
    desc: 'The world recovers from the impact. Mammals, mostly small generalists, multiply into the empty niches, and the earliest primate relatives (plesiadapiforms) appear.',
    es: { name: 'Paleoceno', meaning: 'Del griego, «antiguo reciente»',
      desc: 'El mundo se recupera del impacto. Los mamíferos, en su mayoría pequeños y generalistas, ocupan los nichos vacíos, y aparecen los primeros parientes de los primates (plesiadapiformes).' } },
  { id: 'eocene', rank: 3, name: 'Eocene', abbr: 'Eo', start: 56, end: 33.9, color: '#FDB46C', meaning: 'Greek for "dawn of the recent"',
    desc: 'It opens with the PETM heat spike; forests reach the poles. Most modern mammal orders appear, and whales move from land into the sea. It ends with sharp cooling as Antarctica freezes over.',
    es: { name: 'Eoceno', meaning: 'Del griego, «amanecer de lo reciente»',
      desc: 'Empieza con el pico de calor del PETM; los bosques llegan a los polos. Aparecen la mayoría de los órdenes modernos de mamíferos y las ballenas pasan de la tierra al mar. Termina con un enfriamiento brusco cuando la Antártida se congela.' } },
  { id: 'oligocene', rank: 3, name: 'Oligocene', abbr: 'Ol', start: 33.9, end: 23.04, color: '#FEC07A', meaning: 'Greek for "few recent"',
    desc: 'A cooler, drier world with a permanent Antarctic ice sheet. Open woodland spreads, toothed and baleen whales go their separate ways, and Paraceratherium becomes the largest land mammal ever.',
    es: { name: 'Oligoceno', meaning: 'Del griego, «poco reciente»',
      desc: 'Un mundo más fresco y seco con un casquete antártico permanente. Se extienden los bosques abiertos, los cetáceos con dientes y con barbas siguen caminos distintos, y Paraceratherium se convierte en el mayor mamífero terrestre de la historia.' } },
  { id: 'miocene', rank: 3, name: 'Miocene', abbr: 'Mi', start: 23.04, end: 5.333, color: '#FFFF00', meaning: 'Greek for "less recent"',
    desc: 'The empire of grass. Horses and ruminants evolve high-crowned teeth for gritty grass, apes diversify in Africa and Eurasia, and Megalodon hunts in the oceans.',
    es: { name: 'Mioceno', meaning: 'Del griego, «menos reciente»',
      desc: 'El imperio de la hierba. Caballos y rumiantes desarrollan dientes de corona alta para la hierba abrasiva, los simios se diversifican en África y Eurasia, y el megalodón caza en los océanos.' } },
  { id: 'pliocene', rank: 3, name: 'Pliocene', abbr: 'Pl', start: 5.333, end: 2.58, color: '#FFFF99', meaning: 'Greek for "more recent"',
    desc: 'The Isthmus of Panama closes, setting off the Great American Biotic Interchange. Cooling accelerates, and in Africa Australopithecus walks upright.',
    es: { name: 'Plioceno', meaning: 'Del griego, «más reciente»',
      desc: 'Se cierra el istmo de Panamá y arranca el Gran Intercambio Biótico Americano. El enfriamiento se acelera y en África Australopithecus camina erguido.' } },
  { id: 'pleistocene', rank: 3, name: 'Pleistocene', abbr: 'Ps', start: 2.58, end: 0.0117, color: '#FFF2AE', meaning: 'Greek for "most recent"',
    desc: 'The ice age: repeated glaciations, mammoths, woolly rhinos and sabre-toothed cats. The genus Homo learns to control fire and spreads across the world; at the end much of the megafauna disappears.',
    es: { name: 'Pleistoceno', meaning: 'Del griego, «el más reciente»',
      desc: 'La edad de hielo: glaciaciones repetidas, mamuts, rinocerontes lanudos y tigres dientes de sable. El género Homo aprende a controlar el fuego y se extiende por el mundo; al final desaparece gran parte de la megafauna.' } },
  { id: 'holocene', rank: 3, name: 'Holocene', abbr: 'Ho', start: 0.0117, end: 0, color: '#FEF2E0', meaning: 'Greek for "wholly recent"',
    desc: 'The warm interval since the last glaciation. Farming, cities and all of written history fit inside it.',
    talk: 'On the Anthropocene debate you discussed: in March 2024 the International Union of Geological Sciences rejected it as a formal epoch, so the Holocene is still the current one. "Anthropocene" stays in use as an informal term.',
    es: { name: 'Holoceno', meaning: 'Del griego, «totalmente reciente»',
      desc: 'El intervalo cálido desde la última glaciación. La agricultura, las ciudades y toda la historia escrita caben en él.',
      talk: 'Sobre el debate del Antropoceno que comentaste: en marzo de 2024 la Unión Internacional de Ciencias Geológicas lo rechazó como época formal, así que el Holoceno sigue siendo la época actual. «Antropoceno» se sigue usando como término informal.' } },
];

const E = [
  { id: 'earth', name: 'Earth forms', age: 4567, type: 'event',
    desc: 'The oldest solids in the solar system date to 4.567 billion years ago, and Earth grows from colliding planetesimals within the next few tens of millions of years.',
    es: { name: 'Se forma la Tierra', desc: 'Los sólidos más antiguos del sistema solar datan de hace 4.567 millones de años, y la Tierra crece a partir de planetesimales que chocan en las siguientes decenas de millones de años.' } },
  { id: 'moon', name: 'Moon-forming impact', age: 4510, approx: true, type: 'event',
    desc: 'A Mars-sized body, often called Theia, strikes the young Earth. The debris thrown into orbit gathers into the Moon.',
    es: { name: 'Impacto que forma la Luna', desc: 'Un cuerpo del tamaño de Marte, a menudo llamado Tea (Theia), golpea a la joven Tierra. Los restos lanzados a la órbita se reúnen en la Luna.' } },
  { id: 'zircon', name: 'Oldest known mineral', age: 4404, type: 'event',
    desc: 'A zircon crystal from the Jack Hills of Western Australia. Zircon takes in uranium but rejects lead when it forms, so all its lead comes from radioactive decay, which makes it a precise clock. Its chemistry suggests continental crust and liquid water already existed.',
    es: { name: 'Mineral más antiguo conocido', desc: 'Un cristal de circón de Jack Hills (Australia Occidental). El circón incorpora uranio pero rechaza el plomo al formarse, así que todo su plomo procede de la desintegración radiactiva, lo que lo convierte en un reloj preciso. Su química sugiere que ya existían corteza continental y agua líquida.' } },
  { id: 'acasta', name: 'Oldest dated rock', age: 4031, type: 'event',
    desc: 'The Acasta Gneiss in northern Canada. Its age is used as the base of the Archean on the chart.',
    es: { name: 'Roca datada más antigua', desc: 'El gneis de Acasta, en el norte de Canadá. Su edad marca la base del Arcaico en la tabla.' } },
  { id: 'stromatolites', name: 'Oldest accepted fossils', age: 3480, approx: true, type: 'origin',
    desc: 'Stromatolites in the Dresser Formation, Pilbara, Western Australia: mounds built by microbial mats. Older claims, at 3.7 and even 4.1 billion years, are still debated.',
    es: { name: 'Fósiles aceptados más antiguos', desc: 'Estromatolitos de la Formación Dresser (Pilbara, Australia Occidental): montículos construidos por tapetes microbianos. Las propuestas más antiguas, de 3.700 e incluso 4.100 millones de años, siguen en debate.' } },
  { id: 'goe', name: 'Great Oxidation Event', age: 2430, end: 2060, approx: true, type: 'range',
    desc: 'Oxygen made by cyanobacteria finally accumulates in the atmosphere. It probably wiped out many anaerobic microbes and triggered the Huronian glaciation by removing methane from the air.',
    es: { name: 'Gran Oxidación', desc: 'El oxígeno de las cianobacterias por fin se acumula en la atmósfera. Probablemente acabó con muchos microbios anaerobios y desencadenó la glaciación huroniana al eliminar metano del aire.' } },
  { id: 'eukaryotes', name: 'First undisputed eukaryotes', age: 1650, approx: true, type: 'origin',
    desc: 'Microfossils of cells with complex internal structure, the group that later includes all animals, plants and fungi.',
    es: { name: 'Primeros eucariotas indiscutibles', desc: 'Microfósiles de células con estructura interna compleja, el grupo que después incluirá a todos los animales, plantas y hongos.' } },
  { id: 'bangiomorpha', name: 'First sexual reproduction', age: 1047, approx: true, type: 'origin',
    desc: 'Bangiomorpha, a red alga from Arctic Canada, is the oldest known multicellular organism with sexual reproduction.',
    es: { name: 'Primera reproducción sexual', desc: 'Bangiomorpha, un alga roja del Ártico canadiense, es el organismo pluricelular más antiguo conocido con reproducción sexual.' } },
  { id: 'snowball', name: 'Snowball Earth', age: 717, end: 635, approx: true, type: 'range',
    desc: 'The Sturtian (717–660 million years ago) and Marinoan (about 650–635) glaciations, when ice sheets reached the tropics and may have covered almost the whole planet.',
    es: { name: 'Tierra bola de nieve', desc: 'Las glaciaciones Sturtiana (hace 717–660 millones de años) y Marinoana (hace unos 650–635), cuando los casquetes de hielo llegaron a los trópicos y quizá cubrieron casi todo el planeta.' } },
  { id: 'ediacara', site: true, name: 'Ediacaran biota appears', age: 574, approx: true, type: 'event',
    desc: 'The first large, complex organisms, preserved at Mistaken Point in Newfoundland: frond-like rangeomorphs living on the deep sea floor. They absorbed food from the water or grazed microbial mats, and had no eyes, mouths or brains.',
    talk: 'You asked whether the "garden of Ediacara" came before brains, in the Devonian. It is about 150 million years before the Devonian, before even the Cambrian.',
    es: { name: 'Aparece la biota de Ediacara', desc: 'Los primeros organismos grandes y complejos, conservados en Mistaken Point (Terranova): rangeomorfos en forma de fronda que vivían en el fondo marino profundo. Absorbían alimento del agua o pastaban tapetes microbianos, y no tenían ojos, boca ni cerebro.',
      talk: 'Preguntaste si el «jardín de Ediacara» fue antes de los cerebros, en el Devónico. Está unos 150 millones de años antes del Devónico, antes incluso del Cámbrico.' } },
  { id: 'dickinsonia', name: 'Dickinsonia', age: 558, end: 550, approx: true, type: 'taxon',
    desc: 'A flat, oval creature up to 1.4 metres across, found in Australia and Russia. Cholesterol molecules preserved in its fossils showed in 2018 that it was an animal.',
    es: { name: 'Dickinsonia', desc: 'Un ser plano y ovalado de hasta 1,4 metros, hallado en Australia y Rusia. Las moléculas de colesterol conservadas en sus fósiles demostraron en 2018 que era un animal.' } },
  { id: 'cambrianexp', site: true, name: 'Cambrian explosion', age: 538.8, end: 515, approx: true, type: 'range',
    desc: 'Most major animal body plans appear in the fossil record in a geologically short time. Likely drivers include rising oxygen, the evolution of predation and eyes, and new ecological niches.',
    es: { name: 'Explosión cámbrica', desc: 'La mayoría de los grandes planes corporales animales aparecen en el registro fósil en poco tiempo geológico. Entre las causas probables: el aumento del oxígeno, la evolución de la depredación y de los ojos, y nuevos nichos ecológicos.' } },
  { id: 'chengjiang', site: true, name: 'Chengjiang biota', age: 518, type: 'event',
    desc: 'A fossil site in Yunnan, China, with exquisitely preserved soft-bodied animals, including some of the earliest vertebrates such as Haikouichthys.',
    es: { name: 'Biota de Chengjiang', desc: 'Un yacimiento de Yunnan (China) con animales de cuerpo blando conservados de forma exquisita, incluidos algunos de los primeros vertebrados como Haikouichthys.' } },
  { id: 'burgess', site: true, name: 'Burgess Shale', age: 508, type: 'event',
    desc: 'A fossil bed in the Canadian Rockies with Anomalocaris, Opabinia, Hallucigenia and the early chordate Pikaia.',
    es: { name: 'Burgess Shale', desc: 'Un yacimiento de las Rocosas canadienses con Anomalocaris, Opabinia, Hallucigenia y el cordado primitivo Pikaia.' } },
  { id: 'gobe', site: true, name: 'Great Ordovician Biodiversification', age: 485, end: 445, approx: true, type: 'range',
    desc: 'The number of marine animal families roughly triples, building the ecosystems that last for the rest of the Paleozoic.',
    es: { name: 'Gran Biodiversificación del Ordovícico', desc: 'El número de familias de animales marinos casi se triplica y se construyen los ecosistemas que durarán el resto del Paleozoico.' } },
  { id: 'landplants', name: 'First land plants', age: 470, approx: true, type: 'origin',
    desc: 'Fossil spores from plants similar to liverworts: the start of the greening of the continents.',
    es: { name: 'Primeras plantas terrestres', desc: 'Esporas fósiles de plantas parecidas a las hepáticas: el comienzo del reverdecimiento de los continentes.' } },
  { id: 'nautiloids', name: 'Giant nautiloids', age: 470, end: 445, approx: true, type: 'taxon',
    desc: 'Straight-shelled cephalopods such as Endoceras, relatives of squid, reach several metres long and are the top predators of Ordovician seas.',
    es: { name: 'Nautiloideos gigantes', desc: 'Cefalópodos de concha recta como Endoceras, parientes de los calamares, alcanzan varios metros y son los superdepredadores de los mares ordovícicos.' } },
  { id: 'endord', name: 'End-Ordovician extinction', age: 443.1, type: 'extinction', loss: 'About 85% of species',
    cause: 'A rapid glaciation over the southern supercontinent Gondwana dropped sea levels and cooled the oceans, followed by a second pulse as the ice melted.',
    victims: 'Brachiopods, trilobites, graptolites, conodonts and reef-builders.',
    desc: 'The first of the big five. Almost all life was still in the sea, so shallow-water habitats draining away was devastating.',
    talk: 'Gemini blamed the glaciation on early land plants drawing down carbon dioxide. That is one hypothesis; the weathering of newly raised mountains is another, and the cause is still debated.',
    es: { name: 'Extinción del final del Ordovícico', loss: 'Cerca del 85 % de las especies',
      cause: 'Una rápida glaciación sobre el supercontinente austral Gondwana hizo bajar el nivel del mar y enfrió los océanos, seguida de un segundo pulso al fundirse el hielo.',
      victims: 'Braquiópodos, trilobites, graptolitos, conodontos y constructores de arrecifes.',
      desc: 'La primera de las cinco grandes. Casi toda la vida seguía en el mar, así que la desaparición de los hábitats someros fue devastadora.',
      talk: 'Gemini atribuyó la glaciación a que las primeras plantas terrestres retiraron dióxido de carbono. Es una hipótesis; otra es la meteorización de cordilleras recién levantadas, y la causa sigue en debate.' } },
  { id: 'cooksonia', name: 'First vascular plants', age: 433, approx: true, type: 'origin',
    desc: 'Cooksonia, a few centimetres tall, with water-conducting tissue and spore capsules on forked stems. Lignin, the molecule that stiffens wood, lets plants stand up out of the water.',
    es: { name: 'Primeras plantas vasculares', desc: 'Cooksonia, de pocos centímetros, con tejido conductor de agua y cápsulas de esporas en tallos bifurcados. La lignina, la molécula que da rigidez a la madera, permite a las plantas erguirse fuera del agua.' } },
  { id: 'jaws', name: 'First jawed fish', age: 436, approx: true, type: 'origin',
    desc: 'Fossils from China such as Xiushanosteus show jawed vertebrates by the early Silurian. Jaws evolved from the front pair of gill arches.',
    es: { name: 'Primeros peces con mandíbula', desc: 'Fósiles de China como Xiushanosteus muestran vertebrados con mandíbula a comienzos del Silúrico. Las mandíbulas evolucionaron a partir del primer par de arcos branquiales.' } },
  { id: 'landanimals', name: 'Earliest land animals', age: 425, approx: true, type: 'origin',
    desc: 'Millipedes such as Pneumodesmus, with breathing holes for air. The dating of the oldest specimens is debated.',
    talk: 'You had animals reaching land in the Devonian. Invertebrates (millipedes, early arachnids) came first, in the Silurian; vertebrates followed in the Devonian.',
    es: { name: 'Primeros animales terrestres', desc: 'Milpiés como Pneumodesmus, con orificios para respirar aire. La datación de los ejemplares más antiguos es discutida.',
      talk: 'Situabas la llegada de los animales a tierra en el Devónico. Primero llegaron los invertebrados (milpiés, primeros arácnidos), en el Silúrico; los vertebrados los siguieron en el Devónico.' } },
  { id: 'forests', name: 'First forests', age: 385, approx: true, type: 'origin',
    desc: 'Fossil tree stumps at Gilboa and Cairo, New York, and trees like Archaeopteris. Their deep roots broke up rock and released phosphorus into rivers and seas.',
    es: { name: 'Primeros bosques', desc: 'Tocones fósiles de Gilboa y Cairo (Nueva York) y árboles como Archaeopteris. Sus raíces profundas rompían la roca y liberaban fósforo hacia ríos y mares.' } },
  { id: 'tiktaalik', name: 'Tiktaalik', age: 375, end: 374, approx: true, type: 'taxon',
    desc: 'A lobe-finned fish with a neck, sturdy fins and lungs: an intermediate between fish and the first tetrapods, found in Arctic Canada in 2004.',
    es: { name: 'Tiktaalik', desc: 'Un pez de aletas lobuladas con cuello, aletas robustas y pulmones: un intermedio entre los peces y los primeros tetrápodos, hallado en el Ártico canadiense en 2004.' } },
  { id: 'latedev', name: 'Late Devonian extinctions', age: 372, type: 'extinction', loss: 'About 75% of species',
    cause: 'Repeated episodes of oxygen loss in the oceans. One leading hypothesis: new forests released nutrients such as phosphorus, causing algal blooms whose decay used up the oxygen. The main pulses were the Kellwasser event (372 million years ago) and the Hangenberg event (359).',
    victims: 'Reef-building corals and sponges, many trilobites and armoured fish; placoderms died out by the end.',
    desc: 'More a series of crises spread over millions of years than a single event. Reefs took over 100 million years to fully recover.',
    talk: 'Your phosphorus-and-anoxia chain is the Algeo and Scheckler hypothesis, and it matches the order of events.',
    es: { name: 'Extinciones del Devónico tardío', loss: 'Cerca del 75 % de las especies',
      cause: 'Episodios repetidos de pérdida de oxígeno en los océanos. Una hipótesis destacada: los nuevos bosques liberaron nutrientes como el fósforo, provocando proliferaciones de algas cuya descomposición agotó el oxígeno. Los pulsos principales fueron el evento Kellwasser (hace 372 millones de años) y el Hangenberg (359).',
      victims: 'Corales y esponjas constructores de arrecifes, muchos trilobites y peces acorazados; los placodermos desaparecieron al final.',
      desc: 'Más una serie de crisis repartidas en millones de años que un único evento. Los arrecifes tardaron más de 100 millones de años en recuperarse del todo.',
      talk: 'Tu cadena de fósforo y anoxia es la hipótesis de Algeo y Scheckler, y encaja con el orden de los acontecimientos.' } },
  { id: 'tetrapods', name: 'First tetrapods', age: 365, approx: true, type: 'origin',
    desc: 'Acanthostega and Ichthyostega, with limbs and digits, still mostly living in water. Fossil trackways in Poland suggest tetrapods existed as early as 395 million years ago.',
    es: { name: 'Primeros tetrápodos', desc: 'Acanthostega e Ichthyostega, con patas y dedos, aún muy ligados al agua. Unas huellas fósiles en Polonia sugieren tetrápodos ya hace 395 millones de años.' } },
  { id: 'coal', site: true, name: 'Coal swamp forests', age: 345, end: 300, approx: true, type: 'range',
    desc: 'Equatorial swamps of giant clubmoss trees, whose thick, lignin-rich bark was buried in acidic, oxygen-poor water and turned into most of the world’s coal.',
    es: { name: 'Bosques pantanosos del carbón', desc: 'Pantanos ecuatoriales de licopodios arbóreos gigantes, cuya corteza gruesa y rica en lignina quedó enterrada en agua ácida y pobre en oxígeno y se convirtió en la mayor parte del carbón del mundo.' } },
  { id: 'amniotes', name: 'First amniotes', age: 318, approx: true, type: 'origin',
    desc: 'The shelled egg, with its own private pond inside, frees vertebrates from the water. Almost at once the amniotes split into synapsids (our line) and sauropsids (reptiles and birds). Hylonomus, from fossil tree stumps in Nova Scotia (312 million years ago), is one of the oldest known.',
    es: { name: 'Primeros amniotas', desc: 'El huevo con cáscara, con su propia charca privada dentro, libera a los vertebrados del agua. Casi enseguida los amniotas se dividen en sinápsidos (nuestra línea) y saurópsidos (reptiles y aves). Hylonomus, hallado en tocones fósiles de Nueva Escocia (hace 312 millones de años), es de los más antiguos conocidos.' } },
  { id: 'synapsids', name: 'First synapsids', age: 306, approx: true, type: 'origin',
    desc: 'Archaeothyris, a lizard-like animal about 50 cm long with a single temporal fenestra behind each eye. The arch of bone below that opening is your cheekbone.',
    es: { name: 'Primeros sinápsidos', desc: 'Archaeothyris, un animal con aspecto de lagarto de unos 50 cm con una sola fenestra temporal detrás de cada ojo. El arco de hueso bajo esa abertura es tu pómulo.' } },
  { id: 'fungi', name: 'Wood-rotting fungi', age: 295, approx: true, type: 'origin',
    desc: 'Genome studies date the enzymes that let white-rot fungi break down lignin to around this time.',
    talk: 'Gemini presented this as the switch that shut down coal formation. That link is contested: wood-decaying fungi may be older, and climate and tectonics probably mattered more.',
    es: { name: 'Hongos que pudren la madera', desc: 'Los estudios genómicos sitúan hacia esta época las enzimas con las que los hongos de podredumbre blanca descomponen la lignina.',
      talk: 'Gemini lo presentó como el interruptor que apagó la formación de carbón. Ese vínculo es discutido: los hongos que descomponen madera podrían ser más antiguos, y el clima y la tectónica probablemente pesaron más.' } },
  { id: 'dimetrodon', name: 'Dimetrodon', age: 295, end: 272, approx: true, type: 'taxon',
    desc: 'The sail-backed synapsid, a top predator of the early Permian. It looks like a reptile but is closer to you than to any lizard.',
    es: { name: 'Dimetrodon', desc: 'El sinápsido con vela en la espalda, superdepredador del Pérmico temprano. Parece un reptil, pero está más cerca de ti que de cualquier lagarto.' } },
  { id: 'pareiasaurs', name: 'Pareiasaurs', age: 270, end: 251.902, approx: true, type: 'taxon',
    desc: 'Armoured plant-eaters up to 3 metres long, such as Scutosaurus: parareptiles with solid skulls, the true "anapsids". Their line died out by the end of the Triassic.',
    es: { name: 'Pareiasaurios', desc: 'Herbívoros acorazados de hasta 3 metros, como Scutosaurus: parareptiles de cráneo macizo, los verdaderos «anápsidos». Su línea desapareció al final del Triásico.' } },
  { id: 'eunotosaurus', name: 'Eunotosaurus', age: 260, end: 259, approx: true, type: 'taxon',
    desc: 'A middle Permian reptile from South Africa with broad, flattened ribs: the first step towards the turtle shell.',
    talk: 'Gemini placed it in the late Permian or early Triassic; it is middle Permian.',
    es: { name: 'Eunotosaurus', desc: 'Un reptil del Pérmico medio de Sudáfrica con costillas anchas y aplanadas: el primer paso hacia el caparazón de las tortugas.',
      talk: 'Gemini lo situó en el Pérmico tardío o el Triásico temprano; es del Pérmico medio.' } },
  { id: 'endperm', name: 'End-Permian extinction', age: 251.902, type: 'extinction', loss: 'About 81% of marine species, 70% of land vertebrates',
    cause: 'Massive eruptions of the Siberian Traps released carbon dioxide, causing extreme warming, ocean acidification and oxygen loss.',
    victims: 'Trilobites (the last ones), most corals, many synapsids, and the only mass extinction of insects.',
    desc: 'The Great Dying, the worst extinction in Earth’s history. Recovery took 5 to 10 million years. Its boundary is fixed by a golden spike at Meishan, China, at the first appearance of the conodont Hindeodus parvus.',
    talk: 'Gemini quoted 96% of marine species. That is the classic figure; recent studies put it nearer 81%.',
    es: { name: 'Extinción del final del Pérmico', loss: 'Cerca del 81 % de las especies marinas y el 70 % de los vertebrados terrestres',
      cause: 'Las erupciones masivas de los Traps Siberianos liberaron dióxido de carbono y provocaron un calentamiento extremo, acidificación oceánica y pérdida de oxígeno.',
      victims: 'Los últimos trilobites, la mayoría de los corales, muchos sinápsidos y la única extinción masiva de insectos.',
      desc: 'La Gran Mortandad, la peor extinción de la historia de la Tierra. La recuperación tardó de 5 a 10 millones de años. Su límite lo fija un clavo de oro en Meishan (China), en la primera aparición del conodonto Hindeodus parvus.',
      talk: 'Gemini citó un 96 % de especies marinas. Es la cifra clásica; estudios recientes la sitúan más cerca del 81 %.' } },
  { id: 'lystrosaurus', name: 'Lystrosaurus', age: 255, end: 248, approx: true, type: 'taxon',
    desc: 'A pig-sized, beaked plant-eating therapsid that survived the Great Dying and became the commonest land animal of the early Triassic.',
    es: { name: 'Lystrosaurus', desc: 'Un terápsido herbívoro con pico, del tamaño de un cerdo, que sobrevivió a la Gran Mortandad y fue el animal terrestre más común del Triásico temprano.' } },
  { id: 'archosaurs', name: 'Archosaurs split', age: 247, approx: true, type: 'origin',
    desc: 'The "ruling reptiles" divide into the crocodile line (Pseudosuchia) and the bird line (Avemetatarsalia), told apart by their ankle joints.',
    es: { name: 'Se dividen los arcosaurios', desc: 'Los «reptiles dominantes» se separan en la línea de los cocodrilos (Pseudosuchia) y la de las aves (Avemetatarsalia), que se distinguen por la articulación del tobillo.' } },
  { id: 'dinos', name: 'First dinosaurs', age: 233, approx: true, type: 'origin',
    desc: 'Small, two-legged animals such as Eoraptor and Herrerasaurus in what is now Argentina.',
    es: { name: 'Primeros dinosaurios', desc: 'Animales pequeños y bípedos como Eoraptor y Herrerasaurus en lo que hoy es Argentina.' } },
  { id: 'pterosaurs', name: 'First pterosaurs', age: 228, approx: true, type: 'origin',
    desc: 'The first vertebrates to fly under their own power, on a membrane stretched from a hugely elongated fourth finger. They are the sister group of the dinosaurs.',
    es: { name: 'Primeros pterosaurios', desc: 'Los primeros vertebrados con vuelo propio, sobre una membrana tendida desde un cuarto dedo enormemente alargado. Son el grupo hermano de los dinosaurios.' } },
  { id: 'mammals', name: 'First mammaliaforms', age: 225, approx: true, type: 'origin',
    desc: 'Small, nocturnal, shrew-like animals such as Morganucodon, with fur, warm blood and the first mammal-style jaw joint.',
    es: { name: 'Primeros mamaliaformes', desc: 'Animales pequeños, nocturnos y parecidos a musarañas, como Morganucodon, con pelo, sangre caliente y la primera articulación mandibular de tipo mamífero.' } },
  { id: 'odontochelys', name: 'Odontochelys', age: 221, end: 220, approx: true, type: 'taxon',
    desc: 'A turtle from China with a full belly shell (plastron) but no back shell, and still with teeth.',
    talk: 'Gemini put it in the Middle Triassic; at about 220 million years it is Late Triassic.',
    es: { name: 'Odontochelys', desc: 'Una tortuga de China con el caparazón ventral (plastrón) completo pero sin caparazón dorsal, y todavía con dientes.',
      talk: 'Gemini la situó en el Triásico Medio; con unos 220 millones de años es del Triásico Superior.' } },
  { id: 'endtri', name: 'End-Triassic extinction', age: 201.4, type: 'extinction', loss: 'About 76% of species',
    cause: 'Eruptions of the Central Atlantic Magmatic Province as Pangaea began to split, with warming and ocean acidification.',
    victims: 'Many crocodile-line reptiles such as rauisuchians, large amphibians, and conodonts.',
    desc: 'It removed the dinosaurs’ main competitors, and dinosaurs dominated land for the next 135 million years.',
    es: { name: 'Extinción del final del Triásico', loss: 'Cerca del 76 % de las especies',
      cause: 'Erupciones de la Provincia Magmática del Atlántico Central cuando Pangea empezó a dividirse, con calentamiento y acidificación oceánica.',
      victims: 'Muchos reptiles de la línea de los cocodrilos como los rauisúquidos, grandes anfibios y conodontos.',
      desc: 'Eliminó a los principales competidores de los dinosaurios, que dominaron la tierra durante los siguientes 135 millones de años.' } },
  { id: 'jurmammals', site: true, name: 'Gliding and swimming mammals', age: 164, approx: true, type: 'event',
    desc: 'Castorocauda, a beaver-like swimmer, and gliders such as Volaticotherium show Jurassic mammals were far more varied than "small rats".',
    es: { name: 'Mamíferos planeadores y nadadores', desc: 'Castorocauda, un nadador parecido a un castor, y planeadores como Volaticotherium muestran que los mamíferos del Jurásico eran mucho más variados que «ratitas».' } },
  { id: 'archaeopteryx', name: 'Archaeopteryx', age: 151, end: 149, approx: true, type: 'taxon',
    desc: 'A feathered dinosaur from Solnhofen, Germany, with wings, teeth and a bony tail: the classic link between dinosaurs and birds.',
    es: { name: 'Archaeopteryx', desc: 'Un dinosaurio con plumas de Solnhofen (Alemania), con alas, dientes y cola ósea: el clásico eslabón entre dinosaurios y aves.' } },
  { id: 'flowers', name: 'First flowering plants', age: 130, approx: true, type: 'origin',
    desc: 'Fossil pollen of angiosperms. Molecular studies suggest an older origin, which is debated.',
    es: { name: 'Primeras plantas con flores', desc: 'Polen fósil de angiospermas. Los estudios moleculares sugieren un origen más antiguo, aún debatido.' } },
  { id: 'metatherians', name: 'Earliest marsupial relatives', age: 110, approx: true, type: 'origin',
    desc: 'The first metatherians, the line leading to marsupials, appear in North America. An older Chinese fossil, Sinodelphys, was once counted here but has been reinterpreted as a placental relative.',
    es: { name: 'Primeros parientes de los marsupiales', desc: 'Los primeros metaterios, la línea que lleva a los marsupiales, aparecen en Norteamérica. Un fósil chino más antiguo, Sinodelphys, se contaba aquí pero se ha reinterpretado como pariente de los placentarios.' } },
  { id: 'placentals', name: 'Placental superorders split', age: 95, approx: true, type: 'origin',
    desc: 'Molecular clocks place the split of Xenarthra, Afrotheria, Laurasiatheria and Euarchontoglires roughly here, tied to the break-up of Gondwana and Laurasia. Their fossils only become common after the asteroid.',
    talk: 'Gemini explained the Laurasiatheria–Euarchontoglires split with the Turgai Strait cutting Laurasia into a western and an eastern half. That is not an established explanation; where each group arose is still open.',
    es: { name: 'Se separan los superórdenes placentarios', desc: 'Los relojes moleculares sitúan aproximadamente aquí la separación de Xenarthra, Afrotheria, Laurasiatheria y Euarchontoglires, ligada a la fragmentación de Gondwana y Laurasia. Sus fósiles solo se vuelven comunes tras el asteroide.',
      talk: 'Gemini explicó la separación entre Laurasiatheria y Euarchontoglires con el estrecho de Turgai partiendo Laurasia en una mitad oeste y otra este. No es una explicación establecida; dónde surgió cada grupo sigue abierto.' } },
  { id: 'mosasaurs', name: 'Mosasaurs', age: 98, end: 66, approx: true, type: 'taxon',
    desc: 'Marine squamates, relatives of monitor lizards and snakes, that grew to 17 metres and ruled late Cretaceous seas.',
    es: { name: 'Mosasaurios', desc: 'Escamosos marinos, parientes de los varanos y las serpientes, que alcanzaron 17 metros y dominaron los mares del Cretácico tardío.' } },
  { id: 'kpg', name: 'End-Cretaceous extinction', age: 66, type: 'extinction', loss: 'About 76% of species',
    cause: 'A 10 km asteroid struck Chicxulub on the Yucatán Peninsula, causing fires, darkness and cooling, while the Deccan Traps in India were also erupting.',
    victims: 'All non-avian dinosaurs, pterosaurs, mosasaurs, plesiosaurs, ammonites and rudist clams.',
    desc: 'A thin layer rich in iridium marks it worldwide; Luis and Walter Alvarez’s discovery of it in 1980 led to the impact hypothesis. Small, beaked, seed-eating birds made it through.',
    talk: 'K-Pg is the boundary, not the asteroid: K for the German Kreide (chalk, the Cretaceous), Pg for Paleogene. The crater is named after the Maya town of Chicxulub above its centre.',
    es: { name: 'Extinción del final del Cretácico', loss: 'Cerca del 76 % de las especies',
      cause: 'Un asteroide de 10 km chocó en Chicxulub (península de Yucatán), provocando incendios, oscuridad y enfriamiento, mientras también entraban en erupción los Traps del Decán en la India.',
      victims: 'Todos los dinosaurios no avianos, pterosaurios, mosasaurios, plesiosaurios, ammonites y almejas rudistas.',
      desc: 'Una fina capa rica en iridio la marca en todo el mundo; su descubrimiento por Luis y Walter Alvarez en 1980 dio pie a la hipótesis del impacto. Sobrevivieron aves pequeñas, con pico y comedoras de semillas.',
      talk: 'K-Pg es el límite, no el asteroide: K por el alemán Kreide (tiza, el Cretácico) y Pg por Paleógeno. El cráter debe su nombre al pueblo maya de Chicxulub, situado sobre su centro.' } },
  { id: 'petm', name: 'PETM hothouse', age: 56, type: 'event',
    desc: 'The Paleocene–Eocene Thermal Maximum: a huge release of carbon warmed the planet by 5–8 °C in a few thousand years, often studied as an analogue for today.',
    es: { name: 'Invernadero del PETM', desc: 'El Máximo Térmico del Paleoceno-Eoceno: una enorme liberación de carbono calentó el planeta 5–8 °C en unos pocos miles de años; a menudo se estudia como análogo del presente.' } },
  { id: 'primates', name: 'First true primates', age: 55.5, approx: true, type: 'origin',
    desc: 'Small tree-dwellers such as Teilhardina, spread across Asia, Europe and North America.',
    es: { name: 'Primeros primates verdaderos', desc: 'Pequeños arborícolas como Teilhardina, extendidos por Asia, Europa y Norteamérica.' } },
  { id: 'australia', name: 'Marsupials reach Australia', age: 55, approx: true, type: 'event',
    desc: 'Marsupials walk from South America across a forested, ice-free Antarctica into Australia, just before Australia breaks away. The monito del monte of Chile is a living cousin of that crossing.',
    es: { name: 'Los marsupiales llegan a Australia', desc: 'Los marsupiales caminan desde Sudamérica a través de una Antártida boscosa y sin hielo hasta Australia, justo antes de que esta se separe. El monito del monte de Chile es un primo vivo de esa travesía.' } },
  { id: 'whales', name: 'Pakicetus', age: 50, end: 48, approx: true, type: 'taxon',
    desc: 'A wolf-sized hoofed mammal from Pakistan whose thick ear bone (the involucrum) and double-pulley ankle show it is both an early whale and an even-toed ungulate. The hippo is the whales’ closest living relative.',
    es: { name: 'Pakicetus', desc: 'Un mamífero con pezuñas del tamaño de un lobo, de Pakistán, cuyo grueso hueso del oído (el involucro) y su tobillo de doble polea muestran que es a la vez una ballena primitiva y un ungulado de dedos pares. El hipopótamo es el pariente vivo más cercano de las ballenas.' } },
  { id: 'ambulocetus', name: 'Ambulocetus', age: 49, end: 48, approx: true, type: 'taxon',
    desc: 'The "walking and swimming whale": a crocodile-like ambush predator with webbed feet.',
    es: { name: 'Ambulocetus', desc: 'La «ballena que camina y nada»: un depredador al acecho parecido a un cocodrilo, con patas palmeadas.' } },
  { id: 'basilosaurus', name: 'Basilosaurus', age: 41, end: 34, approx: true, type: 'taxon',
    desc: 'A fully marine whale up to 18 metres long that still had tiny hind legs with knees and toes.',
    es: { name: 'Basilosaurus', desc: 'Una ballena totalmente marina de hasta 18 metros que aún tenía diminutas patas traseras con rodillas y dedos.' } },
  { id: 'canids', name: 'First canids', age: 40, approx: true, type: 'origin',
    desc: 'Hesperocyon, a small, long-bodied animal from North America, where dogs evolved for most of their history before crossing to Eurasia.',
    es: { name: 'Primeros cánidos', desc: 'Hesperocyon, un animal pequeño y alargado de Norteamérica, donde los perros evolucionaron durante la mayor parte de su historia antes de cruzar a Eurasia.' } },
  { id: 'antarctica', name: 'Antarctic ice sheet forms', age: 34, approx: true, type: 'event',
    desc: 'Australia and South America pull away from Antarctica, the Antarctic Circumpolar Current isolates it, and a permanent ice sheet builds. In Europe the drying of the Turgai Strait and the cooling bring a mammal turnover called the Grande Coupure.',
    es: { name: 'Se forma el casquete antártico', desc: 'Australia y Sudamérica se separan de la Antártida, la corriente circumpolar antártica la aísla y se forma un casquete de hielo permanente. En Europa, la desecación del estrecho de Turgai y el enfriamiento provocan un recambio de mamíferos llamado Grande Coupure.' } },
  { id: 'baleen', name: 'Toothed and baleen whales split', age: 34, approx: true, type: 'origin',
    desc: 'Odontocetes keep teeth and develop echolocation, turning one nasal passage into a sound generator; mysticetes switch to filter feeding and keep two blowholes.',
    es: { name: 'Se separan cetáceos con dientes y con barbas', desc: 'Los odontocetos conservan los dientes y desarrollan la ecolocalización, convirtiendo un conducto nasal en generador de sonido; los misticetos pasan a filtrar alimento y conservan dos espiráculos.' } },
  { id: 'paraceratherium', name: 'Paraceratherium', age: 34, end: 23, approx: true, type: 'taxon',
    desc: 'A hornless rhino relative and the largest land mammal ever, up to about 20 tonnes.',
    es: { name: 'Paraceratherium', desc: 'Un pariente sin cuernos del rinoceronte y el mayor mamífero terrestre de la historia, de hasta unas 20 toneladas.' } },
  { id: 'megalodon', name: 'Megalodon', age: 23, end: 3.6, approx: true, type: 'taxon',
    desc: 'The giant shark, possibly over 15 metres long. Its cartilage skeleton, lighter than bone, helps make that size possible in water.',
    es: { name: 'Megalodón', desc: 'El tiburón gigante, quizá de más de 15 metros. Su esqueleto de cartílago, más ligero que el hueso, ayuda a que ese tamaño sea posible en el agua.' } },
  { id: 'grass', site: true, name: 'Grasslands spread', age: 20, end: 6, approx: true, type: 'range',
    desc: 'Grass, full of abrasive silica, spreads across the cooling, drying continents, and herbivores evolve high-crowned (hypsodont) teeth.',
    es: { name: 'Se extienden las praderas', desc: 'La hierba, llena de sílice abrasiva, se extiende por continentes cada vez más fríos y secos, y los herbívoros desarrollan dientes de corona alta (hipsodontos).' } },
  { id: 'africa', name: 'Africa joins Eurasia', age: 19, approx: true, type: 'event',
    desc: 'A land bridge in the Middle East closes part of the Tethys Sea. Elephants leave Africa, and northern laurasiatheres such as pigs, antelopes and cats move in, which is how the warthog came to be African.',
    es: { name: 'África se une a Eurasia', desc: 'Un puente terrestre en Oriente Medio cierra parte del mar de Tetis. Los elefantes salen de África y laurasiaterios del norte como cerdos, antílopes y felinos entran, y así el facóquero llegó a ser africano.' } },
  { id: 'hominins', name: 'Earliest hominins', age: 7, approx: true, type: 'origin',
    desc: 'Sahelanthropus from Chad, possibly the earliest member of the human line after its split from chimpanzees.',
    es: { name: 'Primeros homininos', desc: 'Sahelanthropus, del Chad, posiblemente el primer miembro de la línea humana tras separarse de los chimpancés.' } },
  { id: 'lucy', name: 'Australopithecus afarensis (Lucy)', age: 3.9, end: 2.9, approx: true, type: 'taxon',
    desc: 'The species of Lucy, a 3.2-million-year-old partial skeleton from Ethiopia. It walked upright but still had a small brain.',
    es: { name: 'Australopithecus afarensis (Lucy)', desc: 'La especie de Lucy, un esqueleto parcial de 3,2 millones de años hallado en Etiopía. Caminaba erguida pero aún tenía un cerebro pequeño.' } },
  { id: 'panama', name: 'Isthmus of Panama closes', age: 2.8, approx: true, type: 'event',
    desc: 'The Americas join, setting off the Great American Biotic Interchange: cats, bears and dogs go south, armadillos and opossums go north, and most South American marsupials disappear.',
    es: { name: 'Se cierra el istmo de Panamá', desc: 'Las Américas se unen y arranca el Gran Intercambio Biótico Americano: felinos, osos y cánidos bajan al sur, armadillos y zarigüeyas suben al norte, y desaparecen la mayoría de los marsupiales sudamericanos.' } },
  { id: 'homo', name: 'Earliest Homo', age: 2.8, type: 'origin',
    desc: 'A jawbone from Ledi-Geraru, Ethiopia, the oldest known fossil of our genus.',
    es: { name: 'Primer Homo', desc: 'Una mandíbula de Ledi-Geraru (Etiopía), el fósil más antiguo conocido de nuestro género.' } },
  { id: 'sapiens', name: 'Homo sapiens', age: 0.3, end: 0, approx: true, living: true, type: 'taxon',
    desc: 'Our species. Its oldest fossils, about 300,000 years old, come from Jebel Irhoud in Morocco.',
    es: { name: 'Homo sapiens', desc: 'Nuestra especie. Sus fósiles más antiguos, de unos 300.000 años, proceden de Jebel Irhoud (Marruecos).' } },
  { id: 'holoceneev', name: 'Holocene begins', age: 0.0117, type: 'event',
    desc: 'The end of the last glacial period. Farming begins within a few thousand years, and all of written history fits in the remaining time.',
    es: { name: 'Empieza el Holoceno', desc: 'El final del último periodo glacial. La agricultura empieza en pocos miles de años, y toda la historia escrita cabe en el tiempo restante.' } },
  { id: 'dingo', name: 'Dingo reaches Australia', age: 0.0035, approx: true, type: 'event',
    desc: 'Brought by seafaring people from Asia, the dingo becomes Australia’s top placental predator.',
    talk: 'Gemini said about 5,000 years ago; the oldest dingo remains are about 3,500 years old.',
    es: { name: 'El dingo llega a Australia', desc: 'Traído por pueblos navegantes de Asia, el dingo se convierte en el superdepredador placentario de Australia.',
      talk: 'Gemini dijo hace unos 5.000 años; los restos de dingo más antiguos tienen unos 3.500.' } },
];

const STUDIED = new Set(['earth', 'moon', 'zircon', 'acasta', 'stromatolites', 'ediacara', 'cambrianexp', 'burgess', 'gobe', 'landplants', 'nautiloids',
  'endord', 'cooksonia', 'jaws', 'landanimals', 'forests', 'tiktaalik', 'latedev', 'tetrapods', 'coal', 'amniotes', 'synapsids', 'fungi', 'dimetrodon',
  'pareiasaurs', 'eunotosaurus', 'endperm', 'lystrosaurus', 'archosaurs', 'dinos', 'pterosaurs', 'mammals', 'odontochelys', 'endtri', 'jurmammals',
  'archaeopteryx', 'flowers', 'metatherians', 'placentals', 'mosasaurs', 'kpg', 'australia', 'petm', 'primates', 'whales', 'ambulocetus', 'basilosaurus',
  'canids', 'antarctica', 'baleen', 'paraceratherium', 'grass', 'africa', 'megalodon', 'hominins', 'lucy', 'panama', 'homo', 'sapiens', 'holoceneev', 'dingo']);

const TREE = { k: 'vert', n: 'Vertebrates', a: 518, d: 'Animals with a backbone. Early fish-like forms such as Haikouichthys appear among the Cambrian Chengjiang fossils.',
  es: { n: 'Vertebrados', d: 'Animales con columna vertebral. Formas pisciformes tempranas como Haikouichthys aparecen entre los fósiles cámbricos de Chengjiang.' }, c: [
  { n: 'Cyclostomes', d: 'Lampreys and hagfish: the only living jawless vertebrates.',
    es: { n: 'Ciclóstomos', d: 'Lampreas y mixinos: los únicos vertebrados vivos sin mandíbula.' } },
  { n: 'Ostracoderms', x: true, d: 'Armoured jawless fish of the Ordovician to Devonian. "Agnathans" is not a clade: one group of them, the osteostracans, is the closest relative of jawed vertebrates.',
    es: { n: 'Ostracodermos', d: 'Peces acorazados sin mandíbula del Ordovícico al Devónico. Los «agnatos» no son un clado: uno de sus grupos, los osteostráceos, es el pariente más cercano de los vertebrados con mandíbula.' } },
  { k: 'gnath', n: 'Jawed vertebrates (gnathostomes)', a: 436, d: 'Jaws evolved from the front pair of gill arches.',
    es: { n: 'Vertebrados con mandíbula (gnatóstomos)', d: 'Las mandíbulas evolucionaron a partir del primer par de arcos branquiales.' }, c: [
    { n: 'Placoderms', x: true, d: 'Armoured fish such as Dunkleosteus, gone by the end of the Devonian.',
      es: { n: 'Placodermos', d: 'Peces acorazados como Dunkleosteus, desaparecidos al final del Devónico.' } },
    { k: 'chond', n: 'Cartilaginous fish', a: 420, d: 'Sharks, rays and chimaeras. A light, flexible skeleton of calcified cartilage and no swim bladder: they swim to stay up. Megalodon and the spiral-toothed Helicoprion belong here.',
      es: { n: 'Peces cartilaginosos', d: 'Tiburones, rayas y quimeras. Un esqueleto ligero y flexible de cartílago calcificado y sin vejiga natatoria: nadan para no hundirse. Aquí entran el megalodón y Helicoprion, con su espiral de dientes.' } },
    { k: 'bony', n: 'Bony fish', a: 425, d: 'A skeleton of true bone, and a lung that most later turned into a swim bladder.',
      es: { n: 'Peces óseos', d: 'Un esqueleto de hueso verdadero y un pulmón que la mayoría convirtió después en vejiga natatoria.' }, c: [
      { n: 'Ray-finned fish (actinopterygians)', d: 'Fins of skin on thin rays, like a fan: about 99% of living fish, from tuna to seahorses.',
        es: { n: 'Peces de aletas radiadas (actinopterigios)', d: 'Aletas de piel sobre radios finos, como un abanico: cerca del 99 % de los peces vivos, del atún al caballito de mar.' } },
      { k: 'sarco', n: 'Lobe-finned fish (sarcopterygians)', d: 'Fleshy fins on a bony axis: one bone, then two, the pattern of your arm.',
        es: { n: 'Peces de aletas lobuladas (sarcopterigios)', d: 'Aletas carnosas sobre un eje óseo: un hueso y luego dos, el patrón de tu brazo.' }, c: [
        { n: 'Coelacanths', d: 'Deep-water survivors whose outward form has changed little, though their genes kept evolving.',
          es: { n: 'Celacantos', d: 'Supervivientes de aguas profundas cuya forma externa ha cambiado poco, aunque sus genes siguieron evolucionando.' } },
        { n: 'Lungfish', d: 'Air-breathers of drying freshwater pools; your closest living fish relatives.',
          es: { n: 'Peces pulmonados', d: 'Respiran aire en charcas de agua dulce que se secan; tus parientes vivos más cercanos entre los peces.' } },
        { k: 'tetra', n: 'Tetrapods', a: 395, d: 'Four-limbed vertebrates. By cladistic logic you are still a lobe-finned fish.',
          es: { n: 'Tetrápodos', d: 'Vertebrados de cuatro extremidades. Según la lógica cladística, sigues siendo un pez de aletas lobuladas.' }, c: [
          { n: 'Amphibians', d: 'Frogs, salamanders and caecilians. They branched off before the amniotic egg, so "anapsid, synapsid, diapsid" does not apply to them.',
            es: { n: 'Anfibios', d: 'Ranas, salamandras y cecilias. Se separaron antes del huevo amniota, así que «anápsido, sinápsido, diápsido» no se les aplica.' } },
          { k: 'amn', n: 'Amniotes', a: 318, d: 'The shelled egg with its own membranes. The skull openings behind the eyes (temporal fenestrae) sort them.',
            es: { n: 'Amniotas', d: 'El huevo con cáscara y membranas propias. Las aberturas del cráneo detrás de los ojos (fenestras temporales) los clasifican.' }, c: [
            { k: 'syn', n: 'Synapsids', a: 306, d: 'One temporal fenestra on each side. Our line.',
              es: { n: 'Sinápsidos', d: 'Una fenestra temporal a cada lado. Nuestra línea.' }, c: [
              { k: 'pely', n: '"Pelycosaurs"', x: true, d: 'Early synapsids such as Dimetrodon. Not a clade: therapsids grew out of them.',
                es: { n: '«Pelicosaurios»', d: 'Sinápsidos tempranos como Dimetrodon. No son un clado: de ellos salieron los terápsidos.' } },
              { k: 'ther', n: 'Therapsids', a: 275, d: 'A larger fenestra and differentiated teeth. Lystrosaurus survived the Great Dying.',
                es: { n: 'Terápsidos', d: 'Una fenestra mayor y dientes diferenciados. Lystrosaurus sobrevivió a la Gran Mortandad.' }, c: [
                { k: 'cyn', n: 'Cynodonts', a: 260, d: 'Small, increasingly mammal-like therapsids. The jaw bones they no longer needed became the hammer and anvil of the middle ear.',
                  es: { n: 'Cinodontos', d: 'Terápsidos pequeños y cada vez más parecidos a mamíferos. Los huesos de la mandíbula que dejaron de necesitar se convirtieron en el martillo y el yunque del oído medio.' }, c: [
                  { k: 'mam', n: 'Mammals', a: 225, d: 'Fur, milk, a single-bone lower jaw (the dentary) and three middle-ear bones.',
                    es: { n: 'Mamíferos', d: 'Pelo, leche, una mandíbula inferior de un solo hueso (el dentario) y tres huesecillos en el oído medio.' }, c: [
                    { n: 'Monotremes', d: 'Egg-laying mammals: platypus and echidnas.',
                      es: { n: 'Monotremas', d: 'Mamíferos que ponen huevos: ornitorrinco y equidnas.' } },
                    { k: 'mars', n: 'Marsupials', a: 110, d: 'Short pregnancy, young raised in a pouch. Born in the north, they reached Australia via South America and Antarctica; over 100 species of opossums still live in the Americas.',
                      es: { n: 'Marsupiales', d: 'Gestación corta y crías criadas en una bolsa. Nacidos en el norte, llegaron a Australia por Sudamérica y la Antártida; en América aún viven más de 100 especies de zarigüeyas.' } },
                    { k: 'plac', n: 'Placentals', a: 95, d: 'A placenta keeps the young in the womb for longer. Every living placental falls in one of four superorders.',
                      es: { n: 'Placentarios', d: 'La placenta mantiene a la cría más tiempo en el útero. Todo placentario vivo pertenece a uno de cuatro superórdenes.' }, c: [
                      { n: 'Xenarthra', d: 'South America’s isolated line: sloths, anteaters and armadillos, with extra joints between their vertebrae.',
                        es: { n: 'Xenarthra', d: 'La línea aislada de Sudamérica: perezosos, osos hormigueros y armadillos, con articulaciones extra entre las vértebras.' } },
                      { n: 'Afrotheria', d: 'Africa’s isolated line: elephants, sirenians and hyraxes (together the Paenungulata, the "subungulates"), plus the aardvark, tenrecs and golden moles.',
                        es: { n: 'Afrotheria', d: 'La línea aislada de África: elefantes, sirenios y damanes (juntos, los Paenungulata o «subungulados»), además del cerdo hormiguero, los tenrecs y los topos dorados.' } },
                      { k: 'euarch', n: 'Euarchontoglires', d: 'Rodents and rabbits (Glires), and treeshrews, colugos and primates (Euarchonta). You are here.',
                        es: { n: 'Euarchontoglires', d: 'Roedores y conejos (Glires), y tupayas, colugos y primates (Euarchonta). Tú estás aquí.' }, c: [
                        { k: 'prim', n: 'Primates', a: 56, d: 'From Teilhardina to apes and humans.',
                          es: { n: 'Primates', d: 'De Teilhardina a los simios y los humanos.' } },
                      ] },
                      { k: 'laur', n: 'Laurasiatheria', d: 'The northern line.',
                        es: { n: 'Laurasiatheria', d: 'La línea del norte.' }, c: [
                        { n: 'Eulipotyphla', d: 'Hedgehogs, shrews and moles: the first to branch off.',
                          es: { n: 'Eulipotyphla', d: 'Erizos, musarañas y topos: los primeros en separarse.' } },
                        { k: 'scrot', n: 'Scrotifera', d: 'Everyone else in the north. Named for the external scrotum, which probably evolved once in the common ancestor of laurasiatheres and euarchontoglires, which is why you have one too; the marsupial scrotum evolved separately.',
                          es: { n: 'Scrotifera', d: 'El resto del norte. Debe su nombre al escroto externo, que probablemente evolucionó una sola vez en el antepasado común de laurasiaterios y euarcontoglires, y por eso tú también lo tienes; el escroto de los marsupiales evolucionó por separado.' }, c: [
                          { n: 'Bats', d: 'The second-largest mammal order.',
                            es: { n: 'Murciélagos', d: 'El segundo orden de mamíferos más numeroso.' } },
                          { k: 'ferae', n: 'Ferae', d: 'Carnivorans and pangolins.',
                            es: { n: 'Ferae', d: 'Carnívoros y pangolines.' }, c: [
                            { k: 'carn', n: 'Carnivora', a: 50, d: 'Dog side (Caniformia: dogs, bears, seals, raccoons) and cat side (Feliformia: cats, hyenas, mongooses). Their shared shearing carnassial teeth go back to small Eocene tree-dwellers.',
                              es: { n: 'Carnívoros', d: 'Lado perro (Caniformia: perros, osos, focas, mapaches) y lado gato (Feliformia: felinos, hienas, mangostas). Sus muelas carniceras compartidas vienen de pequeños arborícolas del Eoceno.' } },
                          ] },
                          { k: 'euung', n: 'Euungulata', d: 'The true ungulates, with hooves.',
                            es: { n: 'Euungulata', d: 'Los ungulados verdaderos, con pezuñas.' }, c: [
                            { k: 'peris', n: 'Perissodactyls', a: 56, d: 'Odd-toed: weight on the middle toe. Horses, rhinos, tapirs.',
                              es: { n: 'Perisodáctilos', d: 'Dedos impares: el peso recae en el dedo central. Caballos, rinocerontes, tapires.' } },
                            { k: 'cetart', n: 'Cetartiodactyls', a: 56, d: 'Even-toed: weight shared by toes three and four. Pigs, camels, cattle, deer, hippos, and the whales, which are ungulates gone to sea.',
                              es: { n: 'Cetartiodáctilos', d: 'Dedos pares: el peso se reparte entre el tercer y el cuarto dedo. Cerdos, camellos, vacas, ciervos, hipopótamos y las ballenas, que son ungulados que volvieron al mar.' } },
                          ] },
                        ] },
                      ] },
                    ] },
                  ] },
                ] },
              ] },
            ] },
            { k: 'saur', n: 'Sauropsids', a: 318, d: 'Reptiles in the cladistic sense, birds included.',
              es: { n: 'Saurópsidos', d: 'Los reptiles en sentido cladístico, aves incluidas.' }, c: [
              { k: 'para', n: 'Parareptiles', x: true, d: 'Pareiasaurs and procolophonids with solid skulls: the true "anapsids", gone by the end of the Triassic.',
                es: { n: 'Parareptiles', d: 'Pareiasaurios y procolofónidos de cráneo macizo: los verdaderos «anápsidos», desaparecidos al final del Triásico.' } },
              { k: 'diap', n: 'Diapsids', a: 302, d: 'Two temporal fenestrae on each side.',
                es: { n: 'Diápsidos', d: 'Dos fenestras temporales a cada lado.' }, c: [
                { n: 'Ichthyosaurs', x: true, a: 248, d: 'Dolphin-shaped marine reptiles; their exact position is debated.',
                  es: { n: 'Ictiosaurios', d: 'Reptiles marinos con forma de delfín; su posición exacta es discutida.' } },
                { k: 'lepm', n: 'Lepidosauromorphs', d: 'The lizard side.',
                  es: { n: 'Lepidosauromorfos', d: 'El lado de los lagartos.' }, c: [
                  { n: 'Sauropterygians', x: true, d: 'Plesiosaurs and their kin, "flying" underwater on four flippers; position debated.',
                    es: { n: 'Sauropterigios', d: 'Plesiosaurios y parientes, que «volaban» bajo el agua con cuatro aletas; posición discutida.' } },
                  { k: 'lep', n: 'Lepidosaurs', d: 'Skin shed in large sheets.',
                    es: { n: 'Lepidosaurios', d: 'Mudan la piel en grandes láminas.' }, c: [
                    { n: 'Rhynchocephalians', d: 'Only the tuatara of New Zealand survives, with its parietal "third eye".',
                      es: { n: 'Rincocéfalos', d: 'Solo sobrevive el tuátara de Nueva Zelanda, con su «tercer ojo» parietal.' } },
                    { k: 'squam', n: 'Squamates', d: 'Lizards, snakes and amphisbaenians; mosasaurs were giant marine squamates.',
                      es: { n: 'Escamosos', d: 'Lagartos, serpientes y anfisbenas; los mosasaurios eran escamosos marinos gigantes.' } },
                  ] },
                ] },
                { k: 'archel', n: 'Archelosaurs', a: 255, d: 'Turtles plus archosaurs, a grouping found by genome studies.',
                  es: { n: 'Arquelosaurios', d: 'Tortugas más arcosaurios, una agrupación revelada por estudios genómicos.' }, c: [
                  { k: 'turt', n: 'Turtles', a: 260, d: 'Diapsids that closed their skull openings again. Shoulders and hips sit inside the ribcage.',
                    es: { n: 'Tortugas', d: 'Diápsidos que volvieron a cerrar las aberturas del cráneo. Hombros y caderas quedan dentro de la caja torácica.' } },
                  { k: 'arch', n: 'Archosaurs', a: 247, d: 'The "ruling reptiles", split by the ankle.',
                    es: { n: 'Arcosaurios', d: 'Los «reptiles dominantes», divididos por el tobillo.' }, c: [
                    { n: 'Pseudosuchians (crocodile line)', d: 'Phytosaurs, aetosaurs and rauisuchians ruled the Triassic; only crocodilians remain. "False crocodiles" because the name was given before anyone knew real crocodiles belong inside.',
                      es: { n: 'Pseudosuquios (línea de los cocodrilos)', d: 'Fitosaurios, aetosaurios y rauisúquidos dominaron el Triásico; solo quedan los crocodilios. «Falsos cocodrilos» porque el nombre se dio antes de saber que los cocodrilos verdaderos están dentro.' } },
                    { k: 'avem', n: 'Avemetatarsalians (bird line)', d: 'A simple hinge ankle under an upright body.',
                      es: { n: 'Avemetatarsalios (línea de las aves)', d: 'Un tobillo de bisagra simple bajo un cuerpo erguido.' }, c: [
                      { k: 'ptero', n: 'Pterosaurs', x: true, a: 228, d: 'Flyers on a skin membrane.',
                        es: { n: 'Pterosaurios', d: 'Voladores sobre una membrana de piel.' } },
                      { k: 'dino', n: 'Dinosaurs', a: 233, d: 'Split by the hip.',
                        es: { n: 'Dinosaurios', d: 'Divididos por la cadera.' }, c: [
                        { n: 'Ornithischians', x: true, d: '"Bird-hipped" plant-eaters: Stegosaurus, Ankylosaurus, Triceratops, duck-bills.',
                          es: { n: 'Ornitisquios', d: 'Herbívoros con «cadera de ave»: Stegosaurus, Ankylosaurus, Triceratops, picos de pato.' } },
                        { k: 'sauri', n: 'Saurischians', d: '"Lizard-hipped".',
                          es: { n: 'Saurisquios', d: 'Con «cadera de lagarto».' }, c: [
                          { n: 'Sauropodomorphs', x: true, d: 'Long-necked giants such as Diplodocus and Argentinosaurus.',
                            es: { n: 'Sauropodomorfos', d: 'Gigantes de cuello largo como Diplodocus y Argentinosaurus.' } },
                          { k: 'thero', n: 'Theropods', d: 'Two-legged, mostly meat-eaters.',
                            es: { n: 'Terópodos', d: 'Bípedos, en su mayoría carnívoros.' }, c: [
                            { n: 'Non-avian theropods', x: true, d: 'Tyrannosaurus, Allosaurus, Velociraptor.',
                              es: { n: 'Terópodos no avianos', d: 'Tyrannosaurus, Allosaurus, Velociraptor.' } },
                            { k: 'birds', n: 'Birds', a: 150, d: 'Living dinosaurs. Bird-like hips evolved again, separately from the ornithischians.',
                              es: { n: 'Aves', d: 'Dinosaurios vivos. La cadera de tipo ave evolucionó otra vez, por separado de los ornitisquios.' }, c: [
                              { n: 'Palaeognaths', d: 'Ostriches, emus, rheas, kiwis, and the flying tinamous.',
                                es: { n: 'Paleognatas', d: 'Avestruces, emúes, ñandúes, kiwis y los tinamúes, que sí vuelan.' } },
                              { n: 'Neognaths', d: 'Ducks and chickens (Galloanserae), then the Neoaves: everything from penguins to songbirds.',
                                es: { n: 'Neognatas', d: 'Patos y gallinas (Galloanserae) y luego las Neoaves: desde pingüinos hasta pájaros cantores.' } },
                            ] },
                          ] },
                        ] },
                      ] },
                    ] },
                  ] },
                ] },
              ] },
            ] },
          ] },
        ] },
      ] },
    ] },
  ] },
] };

const PRESETS = [
  { label: 'All of Earth', es: 'Toda la Tierra', from: 4567, to: 0 },
  { label: 'Precambrian', es: 'Precámbrico', from: 4567, to: 538.8 },
  { label: 'Phanerozoic', es: 'Fanerozoico', from: 538.8, to: 0 },
  { label: 'Paleozoic', es: 'Paleozoico', from: 538.8, to: 251.902 },
  { label: 'Mesozoic', es: 'Mesozoico', from: 251.902, to: 66 },
  { label: 'Cenozoic', es: 'Cenozoico', from: 66, to: 0 },
  { label: 'Last 10 million years', es: 'Últimos 10 millones de años', from: 10, to: 0 },
];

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

function drawEvents() {
  const track = $('tev');
  const W = track.clientWidth;
  track.replaceChildren();
  const list = eventsInView();
  const ranges = list.filter((e) => e.type === 'range');
  const taxa = list.filter((e) => e.type === 'taxon').sort((a, b) => b.age - a.age);
  const points = list.filter((e) => e.end === undefined).sort((a, b) => b.age - a.age);

  const rLanes = [];
  for (const e of ranges) {
    const l = Math.max(0, xOf(e.age)) * W, r = Math.min(1, xOf(e.end)) * W;
    let lane = rLanes.findIndex((end) => l >= end + 4);
    if (lane === -1) { lane = rLanes.length; rLanes.push(0); }
    rLanes[lane] = r;
    const name = L(e, 'name');
    const b = document.createElement('button');
    b.className = 'rng' + (state.sel === e.id ? ' sel' : '');
    b.style.left = `${l}px`;
    b.style.width = `${Math.max(4, r - l)}px`;
    b.style.top = `${lane * 20}px`;
    b.textContent = r - l > name.length * 7.4 + 14 ? name : '';
    b.title = name;
    b.setAttribute('aria-label', `${name}, ${ageText(e.age)} – ${ageText(e.end)}`);
    b.onclick = () => select(e.id);
    track.append(b);
  }

  const tTop = rLanes.length * 20 + (rLanes.length ? 4 : 0);
  const tLanes = [];
  for (const e of taxa) {
    const l = Math.max(0, xOf(e.age)) * W, r = Math.min(1, xOf(e.end)) * W;
    const w = Math.max(8, r - l);
    let lane = tLanes.findIndex((end) => l >= end + 4);
    if (lane === -1) { lane = tLanes.length; tLanes.push(0); }
    tLanes[lane] = l + w + 12;
    const name = L(e, 'name');
    const b = document.createElement('button');
    b.className = 'tx' + (state.sel === e.id ? ' sel' : '');
    b.style.left = `${l}px`;
    b.style.width = `${w}px`;
    b.style.top = `${tTop + lane * 18}px`;
    if (w > name.length * 7.4 + 14) b.innerHTML = `<span>${name}</span>`;
    b.title = `${name} · ${shortAge(e.age)} – ${e.living ? S().living : shortAge(e.end)}`;
    b.setAttribute('aria-label', `${name}, ${ageText(e.age)} – ${e.living ? S().living : ageText(e.end)}`);
    b.onclick = () => select(e.id);
    track.append(b);
    if (xOf(e.end) <= 1) {
      const m = document.createElement('span');
      m.className = 'txend' + (e.living ? '' : ' dead');
      m.textContent = e.living ? '→' : '†';
      m.style.left = `${Math.min(l + w + 2, W - 10)}px`;
      m.style.top = `${tTop + lane * 18}px`;
      track.append(m);
    }
  }

  const top = tTop + tLanes.length * 18 + (tLanes.length ? 4 : 0);
  const pLanes = [];
  const MAXL = 5, GAP = 18;
  for (const e of points) {
    const x = xOf(e.age) * W;
    let lane = pLanes.findIndex((last) => x - last >= GAP);
    if (lane === -1) {
      if (pLanes.length < MAXL) { lane = pLanes.length; pLanes.push(-Infinity); }
      else lane = pLanes.indexOf(Math.min(...pLanes));
    }
    pLanes[lane] = x;
    const name = L(e, 'name');
    const b = document.createElement('button');
    b.className = 'ev' + (e.type === 'extinction' ? ' x' : e.type === 'origin' ? ' o' : '') + (state.sel === e.id ? ' sel' : '');
    b.style.left = `${Math.min(Math.max(x, 6), W - 18)}px`;
    b.style.top = `${top + lane * 24}px`;
    b.title = `${name} · ${shortAge(e.age)}`;
    b.setAttribute('aria-label', `${name}, ${ageText(e.age)}`);
    b.onclick = () => select(e.id);
    track.append(b);
  }
  track.style.height = `${top + Math.max(1, pLanes.length) * 24 + 2}px`;
  addExtinctionLines(track);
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
  drawEvents();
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

// Search, in both languages at once.
const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const SEARCH = [
  ...U.map((u) => ({ kind: 'unit', id: u.id, o: u, en: u.name, es: u.es.name })),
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

// Quiz with five Leitner boxes; wrong answers go back to box 1 and come up more often.
const STATEMENTS = [
  { t: false, focus: 'odontochelys', en: 'Odontochelys, the half-shelled turtle, lived in the Middle Triassic.', es: 'Odontochelys, la tortuga con medio caparazón, vivió en el Triásico Medio.',
    why: { en: 'It is Late Triassic, about 220 million years old.', es: 'Es del Triásico Superior, de unos 220 millones de años.' } },
  { t: true, focus: 'ordovician', en: 'The name Ordovician was coined to settle a dispute between the Cambrian and the Silurian.', es: 'El nombre Ordovícico se creó para zanjar una disputa entre el Cámbrico y el Silúrico.',
    why: { en: 'Charles Lapworth named the disputed rocks Ordovician in 1879.', es: 'Charles Lapworth llamó Ordovícico a las rocas en disputa en 1879.' } },
  { t: true, focus: 'landanimals', en: 'Invertebrates reached land before vertebrates.', es: 'Los invertebrados llegaron a tierra antes que los vertebrados.',
    why: { en: 'Millipedes and arachnids were on land by the Silurian; tetrapods followed in the Devonian.', es: 'Milpiés y arácnidos estaban en tierra en el Silúrico; los tetrápodos llegaron en el Devónico.' } },
  { t: false, focus: 'archaeopteryx', en: 'Birds evolved from bird-hipped (ornithischian) dinosaurs.', es: 'Las aves evolucionaron de los dinosaurios con cadera de ave (ornitisquios).',
    why: { en: 'Birds are saurischian theropods; their bird-like hip evolved separately.', es: 'Las aves son terópodos saurisquios; su cadera de tipo ave evolucionó por separado.' } },
  { t: true, focus: 'archosaurs', en: 'Crocodiles are more closely related to birds than to lizards.', es: 'Los cocodrilos están más emparentados con las aves que con los lagartos.',
    why: { en: 'Crocodiles and birds are both archosaurs; lizards are lepidosaurs.', es: 'Cocodrilos y aves son arcosaurios; los lagartos son lepidosaurios.' } },
  { t: false, focus: 'eunotosaurus', en: 'Turtles are anapsids that never had openings behind the eyes.', es: 'Las tortugas son anápsidos que nunca tuvieron aberturas detrás de los ojos.',
    why: { en: 'They are diapsids that closed those openings again.', es: 'Son diápsidos que volvieron a cerrar esas aberturas.' } },
  { t: false, focus: 'quaternary', en: 'The Quaternary is called "fourth" because it has four epochs.', es: 'El Cuaternario se llama «cuarto» porque tiene cuatro épocas.',
    why: { en: 'It has two; the name comes from an 18th-century four-part scheme.', es: 'Tiene dos; el nombre viene de un esquema de cuatro partes del siglo XVIII.' } },
  { t: false, focus: 'holocene', en: 'The Anthropocene is the current official epoch.', es: 'El Antropoceno es la época oficial actual.',
    why: { en: 'It was rejected in March 2024; the Holocene is still the current epoch.', es: 'Se rechazó en marzo de 2024; el Holoceno sigue siendo la época actual.' } },
  { t: true, focus: 'whales', en: 'Whales are even-toed ungulates.', es: 'Las ballenas son ungulados de dedos pares.',
    why: { en: 'They sit inside Cetartiodactyla; the hippo is their closest living relative.', es: 'Están dentro de Cetartiodactyla; el hipopótamo es su pariente vivo más cercano.' } },
  { t: false, focus: 'africa', en: 'The warthog belongs to Afrotheria.', es: 'El facóquero pertenece a Afrotheria.',
    why: { en: 'It is a pig, a laurasiathere that entered Africa when Africa joined Eurasia.', es: 'Es un cerdo, un laurasiaterio que entró en África cuando esta se unió a Eurasia.' } },
  { t: false, focus: 'kpg', en: 'K-Pg is the name of the asteroid that killed the dinosaurs.', es: 'K-Pg es el nombre del asteroide que acabó con los dinosaurios.',
    why: { en: 'K-Pg is the Cretaceous–Paleogene boundary; the crater is Chicxulub.', es: 'K-Pg es el límite Cretácico–Paleógeno; el cráter es Chicxulub.' } },
  { t: true, focus: 'ediacara', en: 'The Ediacaran biota lived before the Cambrian.', es: 'La biota de Ediacara vivió antes del Cámbrico.',
    why: { en: 'About 574 to 539 million years ago.', es: 'Hace unos 574 a 539 millones de años.' } },
  { t: false, focus: 'devonian', en: 'Coelacanths have not evolved at all in 400 million years.', es: 'Los celacantos no han evolucionado nada en 400 millones de años.',
    why: { en: 'Their outward form changed little, but their genes kept evolving.', es: 'Su forma externa cambió poco, pero sus genes siguieron evolucionando.' } },
  { t: false, focus: 'coal', en: 'Most of the world’s coal formed in the Devonian.', es: 'La mayor parte del carbón del mundo se formó en el Devónico.',
    why: { en: 'Most formed in the Carboniferous swamp forests.', es: 'La mayor parte se formó en los bosques pantanosos del Carbonífero.' } },
  { t: true, focus: 'mosasaurs', en: 'Mosasaurs were lizards, not dinosaurs.', es: 'Los mosasaurios eran lagartos, no dinosaurios.',
    why: { en: 'They were marine squamates, relatives of monitor lizards and snakes.', es: 'Eran escamosos marinos, parientes de los varanos y las serpientes.' } },
  { t: false, focus: 'endperm', en: 'The end-Permian extinction was caused by an asteroid impact.', es: 'La extinción del final del Pérmico la causó un impacto de asteroide.',
    why: { en: 'The main cause was the Siberian Traps eruptions.', es: 'La causa principal fueron las erupciones de los Traps Siberianos.' } },
];

const QK = 'dt-quiz';
const BOX_W = [0, 8, 4, 2, 1, 0.4];
const WEAK = new Set(['paleocene', 'eocene', 'oligocene', 'miocene', 'pliocene', 'pleistocene', 'holocene', 'ordovician', 'permian']);
let progress = { items: {}, eras: {} };
try {
  const saved = JSON.parse(localStorage.getItem(QK));
  if (saved && saved.items) progress = saved;
} catch (e) {}
const saveProgress = () => { try { localStorage.setItem(QK, JSON.stringify(progress)); } catch (e) {} };
const quiz = { open: false, q: null, answered: null, resetArm: false };

const LEAVES = Object.values(NODE).filter((n) => !n.c);
const weakAge = (a) => unitsAt(a).some((u) => WEAK.has(u.id));
const weightOf = (key, weak) => { const it = progress.items[key]; return it ? BOX_W[it.box] : weak ? 8 : 3; };
const quizEvents = () => E.filter((e) => state.study === 'all' || (state.study === 'mine') === STUDIED.has(e.id));
const eventWeight = (e) => weightOf(`e:${e.id}`, weakAge(e.age));
const ageOf = (e) => `${e.approx ? '~' : ''}${shortAge(e.age)}`;
const eraKey = (a) => (a == null ? 'tree' : a > 538.8 ? 'pre' : a > 251.902 ? 'pz' : a > 66 ? 'mz' : 'cz');

function pick(arr, wfn) {
  const ws = arr.map(wfn);
  let r = Math.random() * ws.reduce((t, w) => t + w, 0);
  for (let i = 0; i < arr.length; i++) { r -= ws[i]; if (r <= 0) return arr[i]; }
  return arr[arr.length - 1];
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function lcaDepth(x, y) {
  const A = taxChain(x.k), B = new Set(taxChain(y.k));
  let d = 0;
  A.forEach((n, i) => { if (B.has(n)) d = i; });
  return d;
}

function qOrder() {
  const ev = quizEvents();
  if (ev.length < 2) return null;
  const a = pick(ev, eventWeight);
  const dist = (e) => Math.abs(Math.log((e.age + 0.001) / (a.age + 0.001)));
  const near = ev.filter((e) => e !== a && Math.abs(e.age - a.age) > Math.max(0.0005, a.age * 0.01)).sort((x, y) => dist(x) - dist(y)).slice(0, 6);
  if (!near.length) return null;
  const b = near[Math.floor(Math.random() * near.length)];
  const older = a.age > b.age ? a : b;
  return { type: 'order', key: `e:${a.id}`, age: a.age, focus: older.id,
    prompt: () => S().qOrder,
    options: shuffle([a, b]).map((e) => ({ label: () => L(e, 'name'), ok: e === older })),
    explain: () => `${L(a, 'name')}: ${ageOf(a)} · ${L(b, 'name')}: ${ageOf(b)}` };
}

function qPlace() {
  const ev = quizEvents().filter((e) => e.end === undefined);
  if (!ev.length) return null;
  const e = pick(ev, eventWeight);
  const chain = unitsFor(e).filter((u) => u.rank >= 1);
  const u = chain.find((x) => { const f = (x.start - e.age) / (x.start - x.end); return f > 0.05 && f < 0.95; }) || chain[chain.length - 1] || U[0];
  return { type: 'place', key: `e:${e.id}`, age: e.age, eventId: e.id, unitId: u.id, focus: e.id,
    prompt: () => S().qPlace(L(e, 'name')),
    hint: () => S().qPlaceHint(L(u, 'name')),
    explain: () => `${L(e, 'name')}: ${ageOf(e)}` };
}

function qPeriod() {
  const ev = quizEvents();
  if (!ev.length) return null;
  const e = pick(ev, eventWeight);
  const epoch = e.age < 66 && Math.random() < 0.6;
  const rank = epoch ? 3 : 2;
  const unit = unitsFor(e).find((u) => u.rank === rank);
  if (!unit) return null;
  const same = U.filter((u) => u.rank === rank).sort((a, b) => b.start - a.start);
  const i = same.indexOf(unit);
  const wrong = same.filter((u) => u !== unit).sort((a, b) => Math.abs(same.indexOf(a) - i) - Math.abs(same.indexOf(b) - i)).slice(0, 3);
  return { type: 'period', key: `e:${e.id}`, age: e.age, focus: e.id,
    prompt: () => (epoch ? S().qEpoch : S().qPeriod)(L(e, 'name')),
    options: shuffle([unit, ...wrong]).map((u) => ({ label: () => L(u, 'name'), ok: u === unit })),
    explain: () => `${L(e, 'name')}: ${ageOf(e)} · ${L(unit, 'name')} (${shortAge(unit.start)} – ${shortAge(unit.end)})` };
}

function qGroup() {
  const ev = quizEvents().filter((e) => TAX[e.id]);
  if (!ev.length) return null;
  const e = pick(ev, eventWeight);
  const chain = taxChain(TAX[e.id]);
  const levels = chain.slice(2);
  if (!levels.length) return null;
  const n = levels[Math.floor(Math.random() * levels.length)];
  const parent = NODE[UP[n.k]];
  let pool = (parent.c || []).filter((c) => c !== n);
  const gp = UP[parent.k] ? NODE[UP[parent.k]] : null;
  if (pool.length < 3 && gp) pool = pool.concat((gp.c || []).filter((c) => c !== parent));
  if (!pool.length) return null;
  return { type: 'group', key: `e:${e.id}`, age: e.age, focus: e.id,
    prompt: () => S().qGroup(L(e, 'name')),
    options: shuffle([n, ...shuffle(pool).slice(0, 3)]).map((x) => ({ label: () => L(x, 'n'), ok: x === n })),
    explain: () => chain.map((x) => L(x, 'n')).join(' › ') };
}

function qCloser() {
  const t = pick(LEAVES, (n) => weightOf(`t:${n.k}`, false));
  const others = shuffle(LEAVES.filter((n) => n !== t));
  for (const a of others) {
    for (const b of others) {
      if (a === b) continue;
      const da = lcaDepth(t, a), db = lcaDepth(t, b);
      if (da <= db) continue;
      const ct = taxChain(t.k);
      return { type: 'closer', key: `t:${t.k}`, age: null, tree: t.k,
        prompt: () => S().qCloser(L(t, 'n')),
        options: shuffle([a, b]).map((x) => ({ label: () => L(x, 'n'), ok: x === a })),
        explain: () => S().closerExp(L(t, 'n'), L(a, 'n'), L(ct[da], 'n'), L(b, 'n'), L(ct[db], 'n')) };
    }
  }
  return null;
}

function qMeaning() {
  const pool = U.filter((u) => u.rank >= 2 || ['paleozoic', 'mesozoic', 'cenozoic'].includes(u.id));
  const u = pick(pool, (x) => weightOf(`u:${x.id}`, WEAK.has(x.id)));
  const wrong = shuffle(pool.filter((x) => x !== u && x.rank === u.rank)).slice(0, 3);
  return { type: 'meaning', key: `u:${u.id}`, age: u.start, focus: u.id,
    prompt: () => S().qMeaning(L(u, 'name')),
    options: shuffle([u, ...wrong]).map((x) => ({ label: () => L(x, 'meaning'), ok: x === u })),
    explain: () => L(u, 'desc') };
}

function qTF() {
  const i = pick(STATEMENTS.map((_, n) => n), (n) => weightOf(`s:${n}`, false));
  const st = STATEMENTS[i];
  const f = byId[st.focus];
  return { type: 'tf', key: `s:${i}`, age: f ? (f.age != null ? f.age : f.start) : null, focus: st.focus,
    prompt: () => S().qTF,
    statement: () => st[state.lang],
    options: [true, false].map((v) => ({ label: () => (v ? S().tTrue : S().tFalse), ok: v === st.t })),
    explain: () => st.why[state.lang] };
}

function qLife() {
  const ev = quizEvents().filter((e) => e.type === 'taxon');
  if (ev.length < 2) return null;
  const a = pick(ev, eventWeight);
  const near = ev.filter((e) => e !== a).sort((x, y) => Math.abs(Math.log((x.age + 0.01) / (a.age + 0.01))) - Math.abs(Math.log((y.age + 0.01) / (a.age + 0.01)))).slice(0, 4);
  const b = near[Math.floor(Math.random() * near.length)];
  const span = (e) => `${L(e, 'name')}: ${ageOf(e)} – ${e.living ? S().living : shortAge(e.end)}`;
  const explain = () => `${span(a)} · ${span(b)}`;
  if (Math.random() < 0.6) {
    const overlap = a.end < b.age && b.end < a.age;
    return { type: 'overlap', key: `e:${a.id}`, age: a.age, focus: a.id,
      prompt: () => S().qOverlap(L(a, 'name'), L(b, 'name')),
      options: [true, false].map((v) => ({ label: () => (v ? S().yes : S().no), ok: v === overlap })),
      explain };
  }
  const da = a.age - a.end, db = b.age - b.end;
  if (Math.abs(da - db) < Math.max(da, db) * 0.15) return null;
  return { type: 'longer', key: `e:${a.id}`, age: a.age, focus: a.id,
    prompt: () => S().qLonger,
    options: shuffle([a, b]).map((e) => ({ label: () => L(e, 'name'), ok: (e === a) === (da > db) })),
    explain };
}

const BUILDERS = [[qOrder, 2], [qPlace, 2], [qPeriod, 2], [qGroup, 1.5], [qLife, 1.2], [qCloser, 1], [qMeaning, 1], [qTF, 1]];

function record(q, ok) {
  const it = progress.items[q.key] || { box: 1, seen: 0 };
  it.seen += 1;
  it.box = ok ? Math.min(5, it.box + 1) : 1;
  progress.items[q.key] = it;
  const ek = eraKey(q.age);
  const s = progress.eras[ek] || [0, 0];
  s[1] += 1;
  if (ok) s[0] += 1;
  progress.eras[ek] = s;
  saveProgress();
}

function nextQuestion() {
  let q = null;
  for (let i = 0; i < 12 && !q; i++) q = pick(BUILDERS, (b) => b[1])[0]();
  quiz.q = q;
  quiz.answered = null;
  quiz.resetArm = false;
  state.guess = null;
  state.hide = null;
  if (q && q.type === 'place') {
    state.hide = q.eventId;
    const u = byId[q.unitId];
    zoomTo(u.start, u.end);
    toChart();
  }
  renderChart();
  drawList();
  renderQuiz();
}

function renderQuiz() {
  const p = $('quiz');
  p.hidden = !quiz.open;
  if (!quiz.open) return;
  const s = S(), q = quiz.q, a = quiz.answered;
  const items = Object.values(progress.items);
  const mastered = items.filter((i) => i.box >= 4).length;
  const total = E.length + U.length + LEAVES.length + STATEMENTS.length;
  let html = `<div class="qhead"><b>${s.quizTitle}</b><small>${mastered} ${s.mastered} · ${items.length - mastered} ${s.shaky} · ${Math.max(0, total - items.length)} ${s.unseen}</small><button class="qx" data-q="close" aria-label="${s.close}">×</button></div>`;
  if (!q) {
    html += `<p class="qhint">${s.noQ}</p>`;
  } else {
    html += `<p class="qp">${q.prompt()}</p>`;
    if (q.statement) html += `<p class="qs">${q.statement()}</p>`;
    if (q.hint && !a) html += `<p class="qhint">${q.hint()}</p>`;
    if (q.options) {
      html += `<div class="qopts">${q.options.map((o, i) => {
        const cls = a ? (o.ok ? ' ok' : a.choice === i ? ' bad' : '') : '';
        return `<button class="qopt${cls}" data-opt="${i}"${a ? ' disabled' : ''}>${o.label()}</button>`;
      }).join('')}</div>`;
    }
    if (a) {
      html += `<div class="qfb${a.ok ? '' : ' miss'}"><b>${a.ok ? s.right : s.wrong}</b>`;
      if (q.type === 'place') html += `<span>${s.offBy(durText(a.diff), nf(a.pct, 1))}</span>`;
      html += `<span>${q.explain()}</span></div>`;
      html += `<div class="qact"><button class="go" data-q="next">${s.next}</button>${q.focus || q.tree ? `<button class="go" data-q="show">${s.show}</button>` : ''}</div>`;
    }
  }
  html += `<div class="qbars"><span class="kind">${s.eraAcc}</span>${['pre', 'pz', 'mz', 'cz', 'tree'].map((k) => {
    const [r, t] = progress.eras[k] || [0, 0];
    const pc = t ? Math.round((r / t) * 100) : 0;
    return `<div><span>${s.eraNames[k]}</span><i><em style="width:${pc}%"></em></i><span>${t ? `${pc}%` : '–'}</span></div>`;
  }).join('')}</div>`;
  html += `<div class="qfoot"><small>${s.progressNote}</small><button class="linkish" data-q="reset">${quiz.resetArm ? s.resetConfirm : s.reset}</button></div>`;
  p.innerHTML = html;
}

function openQuiz() {
  quiz.open = true;
  $('quizbtn').setAttribute('aria-pressed', 'true');
  nextQuestion();
}

function closeQuiz() {
  quiz.open = false;
  state.hide = null;
  state.guess = null;
  $('quizbtn').setAttribute('aria-pressed', 'false');
  renderQuiz();
  renderChart();
  drawList();
}

$('quizbtn').onclick = () => (quiz.open ? closeQuiz() : openQuiz());

$('quiz').addEventListener('click', (ev) => {
  const o = ev.target.closest('[data-opt]');
  if (o && quiz.q && !quiz.answered) {
    const i = Number(o.dataset.opt);
    const ok = quiz.q.options[i].ok;
    quiz.answered = { ok, choice: i };
    record(quiz.q, ok);
    renderQuiz();
    return;
  }
  const b = ev.target.closest('[data-q]');
  if (!b) return;
  const act = b.dataset.q;
  if (act === 'close') closeQuiz();
  else if (act === 'next') nextQuestion();
  else if (act === 'show') {
    const q = quiz.q;
    closeQuiz();
    if (q.tree) revealTree(q.tree);
    else if (byId[q.focus].rank !== undefined) showUnit(q.focus);
    else showFind(q.focus);
  } else if (act === 'reset') {
    if (quiz.resetArm) { progress = { items: {}, eras: {} }; saveProgress(); quiz.resetArm = false; } else quiz.resetArm = true;
    renderQuiz();
  }
});

$('chart').addEventListener('click', (ev) => {
  if (!quiz.open || !quiz.q || quiz.q.type !== 'place' || quiz.answered || !ev.target.closest('.track')) return;
  ev.stopImmediatePropagation();
  ev.preventDefault();
  const { left, width } = trackBox();
  const f = Math.min(1, Math.max(0, (ev.clientX - left) / width));
  const span = state.from - state.to;
  const guess = state.from - f * span;
  const e = byId[quiz.q.eventId];
  const diff = Math.abs(guess - e.age);
  const ok = diff <= span * 0.05;
  quiz.answered = { ok, diff, pct: (diff / span) * 100 };
  state.guess = guess;
  state.hide = null;
  record(quiz.q, ok);
  select(e.id);
  renderQuiz();
}, true);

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

new ResizeObserver(() => renderChart()).observe($('chart'));
applyStatic();
drawDetail();
renderChart();
drawList();
drawTree();
