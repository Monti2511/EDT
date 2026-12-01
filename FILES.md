# Earth's Deep Time: file map

Read this first. It tells you which file to open so you don't have to read the others.
Every file is under 20 KB.

## How it fits together

- `index.html` loads plain `<script>` files **in order**. They share global names, so a later file can use anything an earlier one defines. There is no build step and there are no modules.
- `data/` holds English content only: time units, finds, the tree of life, quiz statements, zoom presets and graph links.
- `data/es/` holds the Spanish. It has one file per English data file with the same name, keyed by id. When the page loads, `js/es-merge.js` attaches each translation to its record as `.es`. A record with no Spanish shows in English and logs a console warning.
- `js/` holds the logic. `js/main.js` runs last and draws the page.
- Ages are always **millions of years ago** (Ma). `0` is today, and `4567` (`EARTH`) is when the Earth formed.
- Code reads content fields with `L(item, 'field')`, which returns `item.es.field` in Spanish and `item.field` otherwise. Interface text comes from `S()`, which is `I18N.en` or `I18N.es`.

## Finding things

- **One find or time unit:** search for its id. `grep -rn "id: 'kpg'" data/` finds the English, and `grep -rn "^  kpg:" data/es/` finds the Spanish.
- **Where a function or global is defined:** use the Defines column below, or `grep -rn "function drawDetail" js/`.
- **Adding a find:**
  1. Add the English record to the `data/events-*.js` file for its era, keeping the age order.
  2. Add the Spanish under the same id in the matching `data/es/events-*.js` file.
  3. If it belongs to a tree-of-life group, add it to `TAX` in `js/core.js` or to `GRAPH.members` in `data/graph-data.js`.
- **Adding a graph arrow:** add it to `GRAPH.links` in `data/graph-data.js`.
- **Changing interface text:** edit `data/i18n.js` (English) and `data/es/i18n.js` (Spanish). The graph's interface strings are in `data/graph-data.js` and `data/es/graph-data.js`.

## Spanish keys

| English file | Spanish file | Keyed by |
|---|---|---|
| `data/units-*.js` | `data/es/units-*.js` → `ES.units` | unit `id` |
| `data/events-*.js` | `data/es/events-*.js` → `ES.events` | find `id` |
| `data/tree.js` | `data/es/tree.js` → `ES.tree` | English group name `n` |
| `data/quiz-statements.js` | `data/es/quiz-statements.js` → `ES.statements` | `focus`, with fields `text` and `why` |
| `data/presets.js` | `data/es/presets.js` → `ES.presets` | English `label` |
| `data/graph-data.js` | `data/es/graph-data.js` → `ES.lineages` | lineage key `k` |
| `data/i18n.js` (`I18N.en`) | `data/es/i18n.js` (`I18N.es`) | the same keys |

## Scripts, in load order

| File | KB | What it holds | Defines | Uses from other files |
|---|---|---|---|---|
| `data/i18n.js` | 5.2 | English interface text (I18N.en; Spanish is in data/es/i18n.js), plus EARTH, the age of the Earth in millions of years. | `EARTH`, `I18N` | — |
| `data/units-eons-eras.js` | 6.3 | Time units, part 1 of 4: eons (rank 0) and eras (rank 1). Ages in millions of years ago. | `U` | — |
| `data/units-periods-precambrian.js` | 3.2 | Time units, part 2 of 4: Precambrian periods (rank 2). | — | — |
| `data/units-periods-phanerozoic.js` | 6.9 | Time units, part 3 of 4: Phanerozoic periods (rank 2). | — | — |
| `data/units-epochs.js` | 2.5 | Time units, part 4 of 4: Cenozoic epochs (rank 3). | — | — |
| `data/events-precambrian.js` | 3.2 | Finds, part 1 of 4: Precambrian. type is event, origin, taxon, range or extinction; age (and end) in millions of years ago. | `E` | — |
| `data/events-paleozoic.js` | 7.6 | Finds, part 2 of 4: Paleozoic. | — | — |
| `data/events-mesozoic.js` | 4.2 | Finds, part 3 of 4: Mesozoic. | — | — |
| `data/events-cenozoic.js` | 4.8 | Finds, part 4 of 4: Cenozoic. | — | — |
| `data/tree.js` | 9.6 | Tree of life (TREE, nested groups; a = first appearance in Ma, x = extinct) and STUDIED, the ids of finds already studied. | `STUDIED`, `TREE` | — |
| `data/quiz-statements.js` | 3.0 | True-or-false quiz statements (STATEMENTS), each with an explanation. Spanish is in data/es/quiz-statements.js. | `STATEMENTS` | — |
| `data/presets.js` | 0.4 | Zoom presets shown above the chart. from and to are in millions of years ago. | `PRESETS` | — |
| `data/graph-data.js` | 2.2 | Data for the time-pinned graph (js/graph.js), plus its English interface text. Spanish is in data/es/graph-data.js. | `GRAPH` | I18N |
| `data/es/i18n.js` | 5.6 | Spanish interface text (I18N.es). Loaded first of the data/es/ files: it also declares ES, | `ES` | I18N |
| `data/es/units-eons-eras.js` | 6.1 | Spanish for data/units-eons-eras.js. Keyed by unit id; each field translates the English field of the same name. | — | ES |
| `data/es/units-periods-precambrian.js` | 2.9 | Spanish for data/units-periods-precambrian.js. Keyed by unit id; each field translates the English field of the same name. | — | ES |
| `data/es/units-periods-phanerozoic.js` | 7.0 | Spanish for data/units-periods-phanerozoic.js. Keyed by unit id; each field translates the English field of the same name. | — | ES |
| `data/es/units-epochs.js` | 2.4 | Spanish for data/units-epochs.js. Keyed by unit id; each field translates the English field of the same name. | — | ES |
| `data/es/events-precambrian.js` | 3.0 | Spanish for data/events-precambrian.js. Keyed by find id; each field translates the English field of the same name. | — | ES |
| `data/es/events-paleozoic.js` | 7.7 | Spanish for data/events-paleozoic.js. Keyed by find id; each field translates the English field of the same name. | — | ES |
| `data/es/events-mesozoic.js` | 4.2 | Spanish for data/events-mesozoic.js. Keyed by find id; each field translates the English field of the same name. | — | ES |
| `data/es/events-cenozoic.js` | 4.6 | Spanish for data/events-cenozoic.js. Keyed by find id; each field translates the English field of the same name. | — | ES |
| `data/es/tree.js` | 8.9 | Spanish for data/tree.js. Keyed by the English group name (n); n is the Spanish name and d the description. | — | ES |
| `data/es/quiz-statements.js` | 2.9 | Spanish for data/quiz-statements.js. Keyed by the statement's focus id; text is the statement and why the explanation. | — | ES |
| `data/es/presets.js` | 0.3 | Spanish for data/presets.js. Keyed by the English label. | — | ES |
| `data/es/graph-data.js` | 0.9 | Spanish for data/graph-data.js: lineage names keyed by lineage key, then the graph's interface text. | — | I18N, ES |
| `js/es-merge.js` | 0.9 | Puts the Spanish from data/es/ back onto each record as .es, which L(item, field) reads. | — | TREE, STATEMENTS, PRESETS, GRAPH, ES |
| `js/core.js` | 9.4 | Shared state and helpers (state, byId, S, L, ageText, xOf...), tree indexes (NODE, UP, TAX), and drawing of the strata bands, axis, overview bar and presets. | `TAX`, `NODE`, `UP`, `taxChain`, `ALL`, `byId`, `catNo`, `reduced`, `state`, `$`, `tracks`, `S`, `L`, `nf`, `big`, `ageText`, `approxText`, `shortAge`, `durText`, `clock`, `ink`, `parentOf`, `childrenOf`, `unitsAt`, `xOf`, `pct`, `drawBands`, `addExtinctionLines`, `eventsInView`, `niceStep`, `drawAxis`, `drawOverview`, `drawPresets`, `isView`, `openUnit`, `zoomOut` | EARTH, I18N, STUDIED, TREE, PRESETS, select, zoomTo |
| `js/detail.js` | 10.8 | Finds register (drawList), detail card (drawDetail), select, renderChart, zoomTo, tree of life view, language switching and keyboard shortcuts. | `drawList`, `crumbsFor`, `taxFor`, `revealTree`, `talkFor`, `drawDetail`, `select`, `renderChart`, `anim`, `zoomTo`, `showAge`, `treeNode`, `drawTree`, `applyStatic`, `setLang` | STUDIED, TREE, TAX, taxChain, byId, reduced, state, $, tracks, S, L, ageText, approxText, parentOf, childrenOf, unitsAt, drawBands, eventsInView, drawAxis, drawOverview, drawPresets, openUnit, unitsFor, drawClimate, renderSearch, quiz, renderQuiz, closeQuiz, applyLayers, drawGraph |
| `js/nav.js` | 4.3 | Drag, swipe, pinch and wheel navigation of the chart (setView, zoomAround), plus showFind and showUnit. | `MIN_SPAN`, `frame`, `listTimer`, `setView`, `trackBox`, `zoomAround`, `unitsFor`, `toChart`, `showFind`, `showUnit` | EARTH, byId, reduced, state, $, tracks, unitsAt, drawList, select, renderChart, anim, zoomTo |
| `js/climate.js` | 3.4 | Climate strip: temperature and oxygen curves (TEMP, O2) and the hover readout. | `TEMP`, `O2`, `interp`, `seriesPath`, `drawClimate`, `climRead` | state, $, nf, xOf, addExtinctionLines |
| `js/search.js` | 2.5 | Search box, in both languages at once. | `norm`, `SEARCH`, `srch`, `renderSearch`, `openHit` | NODE, state, $, S, revealTree, showFind, showUnit |
| `js/quiz.js` | 12.4 | Quiz with five Leitner boxes; wrong answers go back to box 1 and come up more often. Questions are built from the data; progress is kept in localStorage. | `QK`, `BOX_W`, `WEAK`, `progress`, `saveProgress`, `quiz`, `LEAVES`, `weakAge`, `weightOf`, `quizEvents`, `eventWeight`, `ageOf`, `eraKey`, `pick`, `shuffle`, `lcaDepth`, `qOrder`, `qPlace`, `qPeriod`, `qGroup`, `qCloser`, `qMeaning`, `qTF`, `qLife`, `BUILDERS`, `record`, `nextQuestion`, `renderQuiz`, `openQuiz`, `closeQuiz` | STUDIED, STATEMENTS, TAX, NODE, UP, taxChain, byId, state, $, S, L, unitsAt, drawList, revealTree, select, renderChart, zoomTo, trackBox, unitsFor, toChart, showFind, showUnit |
| `js/layers.js` | 3.0 | Layer toggles for the chart rows, and dragging on the overview bar. | `LAYERS`, `hiddenLayers`, `applyLayers` | EARTH, state, $, S, renderChart, MIN_SPAN, setView |
| `js/graph.js` | 12.1 | Time-pinned graph, drawn in the chart's "Graph" row (#tev). | `GROW`, `SVGNS`, `GM`, `graphModel`, `linName`, `linUpPath`, `linDown`, `graphTime`, `phase`, `svgEl`, `strataInView`, `drawGraph`, `tplay`, `drawSlider`, `stopPlay`, `playTime` | GRAPH, TAX, NODE, UP, byId, state, $, S, L, ageText, shortAge, unitsAt, xOf, addExtinctionLines, eventsInView, select, renderChart |
| `js/main.js` | 0.2 | Start-up. Loaded last, after every other script. | — | $, drawList, drawDetail, renderChart, drawTree, applyStatic |

After the first file of each set, the other `data/units-*.js` and `data/events-*.js` files add to `U` / `E` with `.push(...)`. Keep their order: the find numbers shown on the page come from each record's position in `U` and `E`.

## Stylesheets, in load order

| File | KB | What it holds |
|---|---|---|
| `css/base.css` | 9.0 | Platform base styles, colour tokens (light and dark), page layout, toolbar, overview bar, and the chart rows: bands, finds, axis, legend. |
| `css/panels.css` | 7.7 | Detail card, finds register, tree of life, footer, language switch and search box. |
| `css/climate-quiz.css` | 4.0 | Climate strip, quiz guess line, the bottom-right dock and the quiz panel. |
| `css/graph.css` | 2.6 | Time-pinned graph and time slider (js/graph.js). |

Colours are CSS variables on `:root` in `css/base.css`, redefined for dark mode in the same file.

## Running it

Open `index.html` in a browser, or serve the folder (for example `python3 -m http.server`) and go to the address it prints.

_The scripts table is generated from the code. If you add or rename globals, update the Defines and Uses columns._
