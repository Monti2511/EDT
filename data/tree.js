// Tree of life (TREE, nested groups; a = first appearance in Ma, x = extinct) and STUDIED, the ids of finds already studied.

const STUDIED = new Set(['earth', 'moon', 'zircon', 'acasta', 'stromatolites', 'ediacara', 'cambrianexp', 'burgess', 'gobe', 'landplants', 'nautiloids',
  'endord', 'cooksonia', 'jaws', 'landanimals', 'forests', 'tiktaalik', 'latedev', 'tetrapods', 'coal', 'amniotes', 'synapsids', 'fungi', 'dimetrodon',
  'pareiasaurs', 'eunotosaurus', 'endperm', 'lystrosaurus', 'archosaurs', 'dinos', 'pterosaurs', 'mammals', 'odontochelys', 'endtri', 'jurmammals',
  'archaeopteryx', 'flowers', 'metatherians', 'placentals', 'mosasaurs', 'kpg', 'australia', 'petm', 'primates', 'whales', 'ambulocetus', 'basilosaurus',
  'canids', 'antarctica', 'baleen', 'paraceratherium', 'grass', 'africa', 'megalodon', 'hominins', 'lucy', 'panama', 'homo', 'sapiens', 'holoceneev', 'dingo']);

const TREE = { k: 'vert', n: 'Vertebrates', a: 518, d: 'Animals with a backbone. Early fish-like forms such as Haikouichthys appear among the Cambrian Chengjiang fossils.', c: [
  { n: 'Cyclostomes', d: 'Lampreys and hagfish: the only living jawless vertebrates.' },
  { n: 'Ostracoderms', x: true, d: 'Armoured jawless fish of the Ordovician to Devonian. "Agnathans" is not a clade: one group of them, the osteostracans, is the closest relative of jawed vertebrates.' },
  { k: 'gnath', n: 'Jawed vertebrates (gnathostomes)', a: 436, d: 'Jaws evolved from the front pair of gill arches.', c: [
    { n: 'Placoderms', x: true, d: 'Armoured fish such as Dunkleosteus, gone by the end of the Devonian.' },
    { k: 'chond', n: 'Cartilaginous fish', a: 420, d: 'Sharks, rays and chimaeras. A light, flexible skeleton of calcified cartilage and no swim bladder: they swim to stay up. Megalodon and the spiral-toothed Helicoprion belong here.' },
    { k: 'bony', n: 'Bony fish', a: 425, d: 'A skeleton of true bone, and a lung that most later turned into a swim bladder.', c: [
      { n: 'Ray-finned fish (actinopterygians)', d: 'Fins of skin on thin rays, like a fan: about 99% of living fish, from tuna to seahorses.' },
      { k: 'sarco', n: 'Lobe-finned fish (sarcopterygians)', d: 'Fleshy fins on a bony axis: one bone, then two, the pattern of your arm.', c: [
        { n: 'Coelacanths', d: 'Deep-water survivors whose outward form has changed little, though their genes kept evolving.' },
        { n: 'Lungfish', d: 'Air-breathers of drying freshwater pools; your closest living fish relatives.' },
        { k: 'tetra', n: 'Tetrapods', a: 395, d: 'Four-limbed vertebrates. By cladistic logic you are still a lobe-finned fish.', c: [
          { n: 'Amphibians', d: 'Frogs, salamanders and caecilians. They branched off before the amniotic egg, so "anapsid, synapsid, diapsid" does not apply to them.' },
          { k: 'amn', n: 'Amniotes', a: 318, d: 'The shelled egg with its own membranes. The skull openings behind the eyes (temporal fenestrae) sort them.', c: [
            { k: 'syn', n: 'Synapsids', a: 306, d: 'One temporal fenestra on each side. Our line.', c: [
              { k: 'pely', n: '"Pelycosaurs"', x: true, d: 'Early synapsids such as Dimetrodon. Not a clade: therapsids grew out of them.' },
              { k: 'ther', n: 'Therapsids', a: 275, d: 'A larger fenestra and differentiated teeth. Lystrosaurus survived the Great Dying.', c: [
                { k: 'cyn', n: 'Cynodonts', a: 260, d: 'Small, increasingly mammal-like therapsids. The jaw bones they no longer needed became the hammer and anvil of the middle ear.', c: [
                  { k: 'mam', n: 'Mammals', a: 225, d: 'Fur, milk, a single-bone lower jaw (the dentary) and three middle-ear bones.', c: [
                    { n: 'Monotremes', d: 'Egg-laying mammals: platypus and echidnas.' },
                    { k: 'mars', n: 'Marsupials', a: 110, d: 'Short pregnancy, young raised in a pouch. Born in the north, they reached Australia via South America and Antarctica; over 100 species of opossums still live in the Americas.' },
                    { k: 'plac', n: 'Placentals', a: 95, d: 'A placenta keeps the young in the womb for longer. Every living placental falls in one of four superorders.', c: [
                      { n: 'Xenarthra', d: 'South America’s isolated line: sloths, anteaters and armadillos, with extra joints between their vertebrae.' },
                      { n: 'Afrotheria', d: 'Africa’s isolated line: elephants, sirenians and hyraxes (together the Paenungulata, the "subungulates"), plus the aardvark, tenrecs and golden moles.' },
                      { k: 'euarch', n: 'Euarchontoglires', d: 'Rodents and rabbits (Glires), and treeshrews, colugos and primates (Euarchonta). You are here.', c: [
                        { k: 'prim', n: 'Primates', a: 56, d: 'From Teilhardina to apes and humans.' },
                      ] },
                      { k: 'laur', n: 'Laurasiatheria', d: 'The northern line.', c: [
                        { n: 'Eulipotyphla', d: 'Hedgehogs, shrews and moles: the first to branch off.' },
                        { k: 'scrot', n: 'Scrotifera', d: 'Everyone else in the north. Named for the external scrotum, which probably evolved once in the common ancestor of laurasiatheres and euarchontoglires, which is why you have one too; the marsupial scrotum evolved separately.', c: [
                          { n: 'Bats', d: 'The second-largest mammal order.' },
                          { k: 'ferae', n: 'Ferae', d: 'Carnivorans and pangolins.', c: [
                            { k: 'carn', n: 'Carnivora', a: 50, d: 'Dog side (Caniformia: dogs, bears, seals, raccoons) and cat side (Feliformia: cats, hyenas, mongooses). Their shared shearing carnassial teeth go back to small Eocene tree-dwellers.' },
                          ] },
                          { k: 'euung', n: 'Euungulata', d: 'The true ungulates, with hooves.', c: [
                            { k: 'peris', n: 'Perissodactyls', a: 56, d: 'Odd-toed: weight on the middle toe. Horses, rhinos, tapirs.' },
                            { k: 'cetart', n: 'Cetartiodactyls', a: 56, d: 'Even-toed: weight shared by toes three and four. Pigs, camels, cattle, deer, hippos, and the whales, which are ungulates gone to sea.' },
                          ] },
                        ] },
                      ] },
                    ] },
                  ] },
                ] },
              ] },
            ] },
            { k: 'saur', n: 'Sauropsids', a: 318, d: 'Reptiles in the cladistic sense, birds included.', c: [
              { k: 'para', n: 'Parareptiles', x: true, d: 'Pareiasaurs and procolophonids with solid skulls: the true "anapsids", gone by the end of the Triassic.' },
              { k: 'diap', n: 'Diapsids', a: 302, d: 'Two temporal fenestrae on each side.', c: [
                { n: 'Ichthyosaurs', x: true, a: 248, d: 'Dolphin-shaped marine reptiles; their exact position is debated.' },
                { k: 'lepm', n: 'Lepidosauromorphs', d: 'The lizard side.', c: [
                  { n: 'Sauropterygians', x: true, d: 'Plesiosaurs and their kin, "flying" underwater on four flippers; position debated.' },
                  { k: 'lep', n: 'Lepidosaurs', d: 'Skin shed in large sheets.', c: [
                    { n: 'Rhynchocephalians', d: 'Only the tuatara of New Zealand survives, with its parietal "third eye".' },
                    { k: 'squam', n: 'Squamates', d: 'Lizards, snakes and amphisbaenians; mosasaurs were giant marine squamates.' },
                  ] },
                ] },
                { k: 'archel', n: 'Archelosaurs', a: 255, d: 'Turtles plus archosaurs, a grouping found by genome studies.', c: [
                  { k: 'turt', n: 'Turtles', a: 260, d: 'Diapsids that closed their skull openings again. Shoulders and hips sit inside the ribcage.' },
                  { k: 'arch', n: 'Archosaurs', a: 247, d: 'The "ruling reptiles", split by the ankle.', c: [
                    { n: 'Pseudosuchians (crocodile line)', d: 'Phytosaurs, aetosaurs and rauisuchians ruled the Triassic; only crocodilians remain. "False crocodiles" because the name was given before anyone knew real crocodiles belong inside.' },
                    { k: 'avem', n: 'Avemetatarsalians (bird line)', d: 'A simple hinge ankle under an upright body.', c: [
                      { k: 'ptero', n: 'Pterosaurs', x: true, a: 228, d: 'Flyers on a skin membrane.' },
                      { k: 'dino', n: 'Dinosaurs', a: 233, d: 'Split by the hip.', c: [
                        { n: 'Ornithischians', x: true, d: '"Bird-hipped" plant-eaters: Stegosaurus, Ankylosaurus, Triceratops, duck-bills.' },
                        { k: 'sauri', n: 'Saurischians', d: '"Lizard-hipped".', c: [
                          { n: 'Sauropodomorphs', x: true, d: 'Long-necked giants such as Diplodocus and Argentinosaurus.' },
                          { k: 'thero', n: 'Theropods', d: 'Two-legged, mostly meat-eaters.', c: [
                            { n: 'Non-avian theropods', x: true, d: 'Tyrannosaurus, Allosaurus, Velociraptor.' },
                            { k: 'birds', n: 'Birds', a: 150, d: 'Living dinosaurs. Bird-like hips evolved again, separately from the ornithischians.', c: [
                              { n: 'Palaeognaths', d: 'Ostriches, emus, rheas, kiwis, and the flying tinamous.' },
                              { n: 'Neognaths', d: 'Ducks and chickens (Galloanserae), then the Neoaves: everything from penguins to songbirds.' },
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
