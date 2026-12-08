# Atom Underground — science ledger

This ledger links each lesson, puzzle, Dex entry and Luminary card to a source, says how far that claim was checked,
and names the simplification the game makes. **This is not a statement that the game has been fact-checked.**
On **Dec 8, 2026** a second pass opened the source pages themselves; see "Dec 8 source-opened review" at the end and
`docs/SCIENCE-REVIEW-2026-12-08.md`. That is still Claude's review, not an independent expert's.

## How the claims were checked (October 2026 build)

From this build environment the source sites (iupac.org, periodic-table.rsc.org, acs.org, openstax.org, epa.gov,
nobelprize.org, wikipedia.org) **could not be opened**: requests failed with DNS or proxy errors. A web *search* tool
did work. It returns a search engine's summary of matching pages, not the page itself. So the strongest status below
is "search-corroborated", which is weaker than reading the source.

| Code | Meaning |
|---|---|
| **SC** | Search-corroborated: matched by a web search summary in this session. The source page itself was not opened. |
| **TB** | Standard textbook content consistent with the listed source. Not individually checked in this session. |
| **SIM** | A deliberate simplification. The game's own text names the limit (shown in quotes). |
| **OPEN** | Unresolved: needs a human check before release. |

Source shorthand: **OS-C** = OpenStax *Chemistry 2e*; **OS-B** = OpenStax *Biology 2e*; **RSC** = Royal Society of
Chemistry periodic table (one page per element, linked from every Dex entry); **ACS-MS** = ACS Middle School Chemistry;
**EPA-O3** = EPA ground-level ozone basics; **EPA-AR** = EPA "What is acid rain"; **IUPAC** = IUPAC periodic table.

## Required safeguards (from the authorization) and where the game shows each

| Safeguard | Where the game shows it | Status |
|---|---|---|
| Atomic number = protons | Tag Town identify; Isotope Mines; every Dex entry ("every X atom has N protons"); every wild find (SCAN → proton count → table) | TB (OS-C ch. 2) |
| Isotopes differ in neutrons | Carbon twins (C-12 / C-14); Scan Falsifier claim 2; Drab's Scan Falsifier | TB |
| Ion charge from electrons | Magnesium cart (12p 12n 10e = Mg²⁺); Falsifier claim 1; Crystal Crossing electron transfer | TB |
| Radioactivity ≠ chemical reactivity | Carbon-14 line ("its nucleus changes… a nuclear change"); Hologram Lab ("chemistry and the Bond Bench can’t do it") | TB |
| Noble gases "generally unreactive" | Argon fact ("generally doesn’t react") | TB |
| Salt is an ionic lattice, not NaCl molecules | Crystal Crossing (choosing "one NaCl molecule" is explained as wrong); lattice builder | TB (pitch ref [2]) |
| Conserve atoms (and charge where relevant) | Reactor Log, catalyst, scrubber, respiration and photosynthesis balancers count every atom; lattice alternates charges | TB |
| Balance by quantities, not subscripts | Balancer locks formulas ("changing them would make a different substance"); smallest-whole-number check | TB |
| Bond breaking takes energy, forming releases it | Energy Ledger sort + "energy from nothing" rejected | TB (OS-C ch. 5/7) |
| Unsupported = "not supported by this model" | Bond Bench wrong set ("Other arrangements may exist… but they aren’t supported by this model") | SIM |
| Measurements vs predictions vs unknown | Hall of Predictions sort; Dex note on elements 104–118 ("predictions") | TB |
| Carbon alone is not alive | Carbon Gate sort (diamond, graphite, CO₂, coal vs earthworm, leaf, bacterium) | TB (OS-B ch. 2–3) |
| ATP transfers energy, not from nothing | Splitter, Mitochondrion control, Gloom Machine | TB (OS-B ch. 6–7) |
| Explain scale simply | Shrink Drive steps (1 m → 10 µm → <1 nm → 0.1 nm); grow steps; finale zoom-out | see "Scale" below |
| One filter can’t remove every pollutant | Muck Monster "one big filter"; Smog's Mega-Filter | TB |
| Neutral pH ≠ safe to drink | Neutralizer choice; springs tile text after recovery | TB |
| Smog vs particles vs acid rain | Air monitor sort; Smog boss diagnosis | SC (EPA-O3, EPA-AR) |
| No chloroplasts or cell wall in the animal cell | Animal-cell maps (membrane, nucleus, mito, core) use no `W` wall or chloroplast tiles; tests/areas.js lists every area's tiles | checked in code |
| Plants have mitochondria; bacteria have ribosomes, no nucleus, no mitochondria | Plant comparison sort; plant `h` tiles; bacterium checklist | SC (see Act III) |

## Phase Zero and Act I — the Element Underground

| Claim (as written in the game) | Where | Source | Status / simplification |
|---|---|---|---|
| Nearly all hydrogen formed in the first few minutes after the Big Bang; stars are mostly H and He (Payne) | Stardust lesson; H Dex; Payne card; finale | OS-C; NASA (pitch ref [1]) | SC (Payne thesis 1925; Russell urged her to qualify it, then agreed in 1929) |
| Neutron-star mergers are *a* source of gold | Stardust lesson | NASA (pitch ref [1]) | TB; wording avoids "only" |
| Elements arranged by atomic number; families share properties (groups 1, 2, 17, 18) | Family Reunion | OS-C ch. 2.5; IUPAC | TB |
| Mendeleev predicted gallium (1871); found 1875; predicted density 5.9 g/cm³; measured density about 5.9 g/cm³ | Hall of Predictions; Ga Dex; Mendeleev card | RSC (Ga) | SC. The earlier story about the discoverer's first, low measurement and a re-measurement was **removed** (Oct 29): its details are disputed between sources. |
| Moseley (1913) showed the table is ordered by atomic number | Mendeleev card | — | TB |
| Carbon-12 and carbon-14: same 6 protons, different neutrons; C-14 radioactive over thousands of years | Carbon twins | RSC (C) | SC (C-14 half-life about 5,700 years) |
| Mg ion: 12 protons, 10 electrons is still magnesium | Sorting carts; Mg card | OS-C | TB |
| Graphite (carbon, a nonmetal) conducts | Property Lab; C Dex | RSC (C) | TB |
| Copper conducts; iron is strongly attracted by magnets (with cobalt and nickel) | Property Lab; Cu/Fe Dex | RSC | TB. SIM: "one of the few" (gadolinium near room temperature omitted) |
| Water, CO₂, methane, ammonia models; methane and ammonia are really 3D | Bond Bench | ACS-MS | TB; SIM noted in each model ("This flat model shows the connections") |
| Electron moves Na → Cl; ions attract; salt is a repeating lattice | Crystal Crossing; Drab boss BUILD | pitch ref [2] (UT Austin) | TB |
| Curie: polonium and radium (1898); Nobel 1903 (shared) and 1911 | Curie card | nobelprize.org | SC |
| Meitner and Frisch explained fission (1938–39); Hahn and Strassmann found barium | Meitner card | — | SC |
| Elements past uranium are made by nuclear reactions in reactors and particle accelerators (Np, Pu also in tiny natural traces); some (e.g. Pu) in large amounts, the heaviest a few atoms at a time; each isotope has its own half-life, and for the very heaviest elements even the longest-lasting known isotopes break down within minutes or less | Hologram Lab; model note; Dex | RSC; IUPAC | TB. Wording corrected Oct 29 (was "made by smashing nuclei together" and "most of these elements last only seconds or less"). |
| Tc first artificially made element (1937); Pm has no stable isotopes | Tc/Pm Dex | RSC | TB |
| Drab falsifies labels and readings; he never changes nuclei | Whole act; Scan Falsifier; boss "His stamps change the tags, not the atoms" | design rule | checked in text |

## Act II — the Reaction Wastes

| Claim | Where | Source | Status / simplification |
|---|---|---|---|
| A mixture's parts keep their properties: skim oil, magnet for iron, filter sand, evaporate for dissolved salt | Muck Monster | ACS-MS (ch. 5); OS-C ch. 1 | TB |
| A filter can't catch dissolved salt (ions spread among water molecules) | Muck Monster SCAN; lesson review | OS-C ch. 11 | TB |
| Physical vs chemical change; boiling bubbles are water vapor | Change Checker | ACS-MS (ch. 6) | TB |
| 2 H₂ + O₂ → 2 H₂O; CH₄ + 2 O₂ → CO₂ + 2 H₂O; 2 CO + O₂ → 2 CO₂; CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂ | Reactor Log; Catalyst Lab; neutralizer tune-up BUILD (was "scrubber" until Dec 8) | OS-C ch. 4 | Checked by the balancer's own atom counts (tests/act2.js) |
| Lavoisier: mass conserved; named oxygen and hydrogen; Marie-Anne recorded and illustrated experiments | Lavoisiers card | — | SC. **OPEN:** claims that Marie-Anne co-named elements are overstated in some sources; the card does not make them. |
| Breaking bonds takes energy; forming releases it; net heat from burning methane | Energy Ledger | OS-C ch. 7 | TB |
| A catalyst speeds a reaction and is not used up; platinum in catalytic converters | Catalyst Lab; Pt Dex | OS-C ch. 12 | SC |
| Julian: physostigmine (1935); soybean sterols to hormones; NAS 1973 | Julian card | — | SC |
| For water at about 25 °C: pH below 7 acidic, 7 neutral, above 7 basic; each unit ×10 | Testing station; Neutralizer; lesson review | OS-C ch. 14 | TB. Temperature qualifier added Oct 29 (neutral pH depends on temperature). |
| Red cabbage indicator: red/pink in acid, purple near neutral, blue-green to yellow in base | Testing station; item | ACS-MS | SC. SIM: "colors are a rough guide, not an exact measurement" |
| Rain near the stacks pH 4.5 is acid rain | Testing station | EPA-AR | SC (EPA: normal rain about 5.6; acid rain lower) |
| Limestone neutralizes acid; liming lakes and fields | Neutralizer; Ca | EPA-AR | SC |
| Neutral water can still hold metals, chemicals or germs | Neutralizer choice | — | TB |
| Ball: injectable chaulmoogra oil treatment; died at 24; credit restored later | Ball card | — | SC. **OPEN:** cause of death is disputed in sources; the card omits it. |
| Ground-level ozone forms from NOx + VOCs in sunlight; worst on hot sunny days | Air monitor; Smog boss | EPA-O3 | SC |
| Particle pollution = tiny solid/liquid bits; small enough to breathe deep | Air monitor | EPA (PM basics) | SC |
| Acid rain mainly from SO₂ and NOx | Air monitor; Sulfur | EPA-AR | SC |
| Particle filters (baghouses) trap soot; limestone scrubbers catch SO₂; taller stacks spread pollution | Smog boss | EPA | SC |
| Molina and Rowland (1974): CFCs destroy stratospheric ozone; Montreal Protocol; Nobel 1995 | Molina card | — | SC; card distinguishes stratospheric from ground-level ozone |
| Bertozzi: bioorthogonal chemistry; glycans; Nobel 2022 shared with Meldal and Sharpless | Bertozzi card (Carbon Gate) | nobelprize.org | SC |
| Smog's refinery puts three pollution types in one place for comparison | Smog boss | — | SIM (model note "Villains and pollution") |

## Act III — the Living Layer

The host is one cell of an earthworm in the station garden (an animal cell). No chloroplasts and no cell wall
appear there; plant and bacterial cells appear only on the post-story expeditions.

| Claim | Where | Source | Status / simplification |
|---|---|---|---|
| Carbon is in living and nonliving things; life is organized cells built from carbohydrates, lipids, proteins, nucleic acids, plus water and ions | Carbon Gate | OS-B ch. 3 | TB |
| Coal formed from ancient plants but is not made of working cells | Carbon Gate feedback | — | TB |
| Small uncharged molecules (O₂, CO₂) diffuse through the bilayer; ions and glucose use channels/carriers down a gradient; pumps use ATP to move against it | Membrane Gate; Fog | OS-B ch. 5 | TB |
| Sodium–potassium pump: Na⁺ out, K⁺ in, both against gradients, uses ATP | Membrane Gate; Gloom Machine | OS-B ch. 5.4 | TB |
| Endocytosis: membrane folds around cargo into a vesicle | Entering the cell | OS-B ch. 5.4 | TB; SIM (the crew rides in a vesicle) |
| Some cells (white blood cells) engulf bacteria; this one keeps it out | Fog | OS-B | TB |
| A nuclear gene's DNA stays in the nucleus while an mRNA copy goes out (mitochondria keep a little DNA of their own; so do chloroplasts in plants); pairing DNA A→U, T→A, C→G, G→C; the strand shown is the template strand, read 3′→5′, the RNA built 5′→3′ | Nucleus Library; Static; Cell Atlas; plant nucleus | OS-B ch. 15 | TB. SIM: labelled a 12-base "teaching fragment". Wording corrected Oct 29 (no longer says all DNA stays in the nucleus). |
| Codons: AUG = Met (start), GGC = Gly, UUU = Phe, UAA = stop; distractors UUA Leu, GCC Ala, AAA Lys, UGG Trp; STOP ends translation and is not an amino acid | Ribosome Row | standard genetic code | SC (codon table). Since Oct 29 the puzzle returns the protein without STOP (tests/content.js). |
| Ribosomes start at AUG and read three bases at a time to a stop codon | Static; Ribosome Row | OS-B ch. 15 | TB |
| Protein path: rough ER ribosome → folds in ER → vesicle → Golgi tags/sorts → vesicle to membrane | Golgi; Gloom BUILD | OS-B ch. 4.4 | TB. SIM: "A real channel protein is hundreds of amino acids long" |
| Lysosomes recycle worn-out proteins and old mitochondria | Junk | OS-B ch. 4 | TB (autophagy/mitophagy) |
| Glycolysis happens in the cytoplasm: glucose → 2 pyruvate + a little ATP; pyruvate then enters mitochondria | Splitter | OS-B ch. 7.2 | SC (net 2 ATP, 2 NADH) |
| C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O overall; energy captured in ATP, the rest heat | Mitochondrion control | OS-B ch. 7 | TB; SIM "really happens in many small steps" |
| ATP → ADP when used; recharged with energy from food; three phosphates | ATP gauge; Phosphorus | OS-B ch. 6.4 | TB |
| Mitochondria have their own DNA resembling bacterial DNA; endosymbiosis (Margulis 1967; Mereschkowski, Wallin earlier) | Margulis exhibit and card | — | SC |
| Glial cells do more than support neurons; Barres | Neighbor Window; Barres card | — | SC |
| An impaired cell can recover when its systems work again; a dead cell cannot be fixed by swapping parts | Gloom Machine | pitch [6–8] | TB; SIM (the dependency order is simplified to six systems) |
| Plant cells: membrane, nucleus, mitochondria, ribosomes, plus chloroplasts, cellulose wall, large central vacuole | Plant expedition | OS-B ch. 4.3 | SC (plants retain mitochondria) |
| 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ with light energy | Chloroplast console | OS-B ch. 8 | TB |
| Bacteria: DNA in a nucleoid, ribosomes, membrane, usually a wall; no nucleus, no mitochondria; ATP made at the membrane; translation can start while transcription continues | Bacterium expedition | OS-B ch. 4.2; Frontiers in Microbiology review (2021) | SC |
| Many soil bacteria recycle nutrients for plants | Bacterium console | — | TB |
| Franklin and Gosling: Photo 51; her data used by Watson and Crick; no single photo established the model | Franklin card and exhibit | — | SC |
| Just: cell surface in fertilization; Spingarn Medal 1915; 1939 book | Just card | — | SC |
| Hodgkin: penicillin, B12, insulin (1969); Nobel 1964 | Hodgkin card | — | SC |
| Tu Youyou: artemisinin from sweet wormwood; cold extraction from an old text; Nobel 2015 (shared) | Tu card and exhibit | nobelprize.org | SC |
| Turing (1952): reaction–diffusion patterns; found behind some, not all, biological patterns | Turing card and exhibit | — | SC |

## Scale (Shrink Drive, grow pad, finale)

| Value used | Status |
|---|---|
| Atom about 0.1 nm; water molecule about 0.3 nm; protein about 5 nm | TB (rounded) |
| Animal cell "about 10 µm" (shrink) / "about 20 µm" (earthworm cell) | SC: typical animal cells are about 10–30 µm |
| Bacterium about 1–2 µm | SC (sources range 0.2–10 µm; 1–2 µm is typical) |
| 200,000 atoms across a cell (20 µm ÷ 0.1 nm) | arithmetic |
| Earthworm about 10 cm; about 5,000 cells end to end (10 cm ÷ 20 µm) | arithmetic; earthworm length varies widely by species |
| Human body: tens of trillions of cells | SC (about 30 trillion, Sender, Fuchs and Milo 2016) |
| Earth about 12,700 km across; roughly 8 million Captains of 1.5 m | TB; arithmetic |
| Milky Way about 100,000 light-years across | TB. **OPEN:** some recent estimates are larger; the text says "about". |

## Dex: 118 element entries

* Names, symbols and atomic numbers come from the game's 118-element table (`src/data.js`), which matches the IUPAC
  table as of 2026 (118 named elements; nihonium, moscovium, tennessine, oganesson named 2016). TB.
* Every entry links its RSC page (`srcFor()` in `src/elements.js`). Those pages could not be opened from this
  environment. Four facts were corrected on Oct 29 to narrower accepted wording: fluorine "a highly reactive nonmetal"
  (not "the most reactive of all the elements"); indium tin oxide on touch screens; neodymium-iron-boron magnets;
  curium-244 as the alpha-particle source of rock-analyzing instruments on Mars (not their power source).
* **All 118 checked, Nov 2: SC (search-level).** Three independent passes (elements 1–40, 41–80, 81–118) checked every
  one-line fact against Britannica, NASA, USGS, NIST, LibreTexts, national labs (ORNL, LBNL, RIKEN), IUPAC and
  peer-reviewed sources. No fact was found false. Nine were reworded to be more exact:
  vanadium (named after Vanadís, a goddess of beauty, for its beautiful colors); bromine and mercury (liquid at
  *normal* room temperature, since gallium and cesium melt on a warm day); cadmium (still used; many countries limit
  it); xenon (glows blue when electricity passes through it; xenon lamps make bright camera flashes); cesium (the
  second counts the microwave "ticks" of cesium atoms, not "vibrations"); astatine ("usually called" the rarest
  natural element, and the vaporizing is a prediction); radium (its radiation harmed the dial painters, instead of
  "before people understood"); tennessine (its chemistry has only been predicted, never tested).
  This is still a search-level check, not a review by a chemist (see the note at the top: nothing here has been
  independently reviewed yet).
* **Fourth search-level pass, Nov 15:** all 118 facts re-read; none found false. Five reworded to be more exact:
  osmium ("densest element found in nature", iridium a very close second, since superheavy elements are predicted to
  be denser and the two were only told apart by 1990s X-ray measurements); bismuth (the stair-step crystals form when
  melted bismuth cools, and the rainbow is a thin surface layer, not the metal); astatine ("invisible, tiny amounts",
  since no visible sample has ever existed); yttrium (its *compounds* made old TV reds); californium (named after the
  state and the University of California). Sources noted: RSC element PDFs, Wikipedia (osmium/iridium density
  figures 22.587 vs 22.562 g/cm³), mineral-science articles on bismuth iridescence. Still not a chemist's review.
* Elements 104–118 carry `pred: true`; their Dex entries say some properties are predictions.
* Gameplay rarity (common / rare / ultra-rare) is a game setting and is labeled that way on every wild find and in
  the Dex. It is not abundance.
* Shinies are a color variant. The Dex and the wish pool both say a shiny is not an isotope.
* **Element quiz (Oct 31):** asks only what the table above and the game's family groups already show: symbol ↔ name,
  atomic number as the proton count, and family (the game's classroom grouping, `elCat()` in `src/elements.js`, e.g.
  hydrogen counted with the nonmetals). No new claims. TB.
* **Family badges (Oct 31):** use the same `elCat()` groups (6 + 6 + 38 + 12 + 6 + 7 + 6 + 7 + 15 + 15 = 118). TB.

## Campfire talks and Dad's songs (Nov 1; character dialogue, for the independent check)

| Line | Science or fact in it | Status |
|---|---|---|
| ct3 Mom | an atom's identity is its proton count, whatever its tag says | TB (the game's core lesson) |
| ct4 Mom | copper carries current, rubber stops it, glass lets light through | TB (Material Market) |
| ct6 Mom | pollution can be traced to a source | TB (Act II) |
| ct7 Platinum | a catalyst comes out of a reaction unchanged | TB (Act II) |
| ct8 Mom | stopping releases at the source cleared the marsh and springs | TB (story) |
| ct9 Mom | a cell is enormous next to an atom, yet too small to see without a microscope | TB (Shrink Drive scale: cell about 10 µm, atom about 0.1 nm) |
| ct11 Mom / Phosphorus | a gene is copied one base at a time; cells do it daily; phosphorus in the DNA backbone | TB (Act III) |
| ct12 Dad | the cell stores the energy in sugar in ATP, with the mitochondria doing most of that work | SC (Nov 2): glycolysis in the cytoplasm nets 2 ATP; the mitochondria about 28 of the roughly 30–32 per glucose (Berg; LibreTexts). Worded so it doesn't undo the game's correction that the first steps happen in the cytoplasm |
| ct18 Mom | isotopes: same protons, different neutrons, same element | TB (Isotope Mines) |
| ct20 Mom | atoms aren't lost in reactions; they rearrange into new substances | TB (Act II balancing) |
| ct21 Mom | neutralizing acidic water helps; stopping the source matters more | TB (Act II) |
| ct22 Mom | the instructions stay in the nucleus; copies go out to do the work | TB (Act III; worded for a nuclear gene, as the game is) |
| ct23 | "the powerhouse of the cell" is a nickname for mitochondria | TB |
| ct24 Mom | plant cells have chloroplasts and mitochondria | TB (plant expedition) |
| ct25 Bro | a bacterium has DNA but no nucleus | TB (bacterium expedition) |
| Dad, twinkle | Mozart wrote a set of variations on the tune | matches the credits (K. 265, about 1781–82); TB |

## Side quests (Nov 2)

Character dialogue. The only science: a vesicle carries things from place to place inside a cell (Act III already
shows a vesicle carrying the crew). The cargo tag is a playful stand-in, not a real cell structure. TB.

## The party after the ending (Nov 2; character dialogue, for the independent check)

Personality lines. Where a line touches science it repeats something the game already teaches; nothing new is claimed.

| Line | Claim | Status |
|---|---|---|
| Oxygen: lantern flames need oxygen | burning needs oxygen | TB (combustion; see the Energy Ledger row) |
| Platinum: "not used up at all. Catalysts never are." | a catalyst speeds a reaction without being used up | SC (see the Catalyst Lab row; matches the Pt Dex fact) |
| Iron: "In your blood I help carry oxygen" | iron in blood helps carry oxygen | TB (matches the Fe Dex fact) |
| Hydrogen: "all the way from the very beginning" | nearly all hydrogen formed just after the Big Bang | SC (see the Stardust row) |
| Sodium: "eleven snacks" | a joke on sodium's atomic number, 11 | TB |
| Potassium: "In, out, in, out" | K⁺ ions move in and out of cells | TB (see the sodium–potassium pump row; matches the K entry) |
| Chlorine next to Sodium "on purpose this time" | story callback (Drab's fake tags); no chemistry claimed | n/a |

## Friends after the ending (Nov 2; personality lines, for the independent check)

Fifteen lines (`FRIEND_HANGOUTS` in `src/crew.js`). Where one touches science it repeats something the game already
teaches.

| Friend | Science in the line | Status |
|---|---|---|
| Oxygen | the middle of every water molecule | TB (matches the well's sign) |
| Helium | floats; balloons | TB (personality and He entry) |
| Gallium | predicted before it was found, where the gap said | SC (see the Hall of Predictions row) |
| Magnesium | "lost two electrons once" | TB (Mg²⁺; personality line already in the game) |
| Copper | connecting things | TB (conducts electricity; Property Lab) |
| Nitrogen | "mostly hang around in the air" | TB (personality: "mostly air") |
| Platinum | speeds things up, leaves as it arrived | SC (see the Catalyst Lab row) |
| Calcium | bones | TB (matches the Ca entry) |
| Potassium | in, out | TB (see the sodium–potassium pump row) |
| Phosphorus | backbones | TB (personality; phosphate in the DNA backbone, Act III) |
| Carbon, Chlorine, Argon, Iron, Sulfur | none (story and personality) | n/a |

**Organelle pictures (Nov 2):** mitochondria are drawn with an outer membrane and folded inner membranes (cristae);
chloroplasts with stacks of thylakoids (grana). Pictures only, no text. TB (OS-B ch. 4.3).

**Residents and outfits after the ending (Nov 2):** personality lines. The only science: the Works' worker, "same atoms
in, same atoms out" (atoms are conserved in a reaction; TB, Act II balancing). The crew's outfit lines have none.

## Red Blood Cell Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| A mature human red blood cell has no nucleus and no mitochondria (and so no DNA); it makes its ATP by glycolysis | checklist and its explanations; Cell Atlas | OS-B ch. 40.2 | SC (Nov 2): mature mammalian RBCs lack nucleus, mitochondria and ribosomes and rely on glycolysis for ATP (University of Saskatchewan vet clinical pathology text; a 2024 Cell Metabolism abstract) |
| Hemoglobin carries oxygen; it has four iron-containing hemes, each able to hold one O₂ | oxygen console; Iron's line; hemoglobin tiles | OS-B ch. 39–40 | SC (Nov 2): tetramer of two α and two β chains, each with an iron-containing heme that reversibly binds oxygen (JoVE, Sophia) |
| Picks up oxygen in the lungs, releases it in tissues that use it | oxygen console | OS-B ch. 39 | TB |
| A flexible disc, thinner in the middle, about 7 to 8 µm across; squeezes through vessels narrower than itself | information console | OS-B ch. 40.2 | SC (Nov 2): biconcave, typically 7–8 µm (one source 6.5–8.8 µm); squeezes through capillaries of about 5 µm (histology references) |
| Blood is red because of heme; brightest red when carrying oxygen | information console | | SC (Nov 2): oxyhemoglobin gives arterial blood its bright red; oxygen-poor blood is darker red |
| A single drop of blood holds millions of red blood cells | sign | | TB (an understatement: a drop holds hundreds of millions) |
| A mature red blood cell has no ribosomes, so it can't make new proteins or divide; it lasts about four months and the bone marrow keeps making new ones | checklist; information console; Cell Atlas | OS-B ch. 40.2 | SC (Nov 2) for the missing ribosomes (see the first row); the lifespan (about 120 days) and bone-marrow origin are TB |
| Ribosomes are in "almost every kind of cell" (was "every kind of cell") | Cell Atlas; bacterium lines | | Corrected Nov 2 after an independent review |

**Campfire talk ct26 (Nov 2):** Bro, "millions of red blood cells in one drop" (TB, an understatement); Mom, "no nucleus,
no mitochondria; they give up almost everything to carry oxygen" (SC, see the red blood cell rows above).

## Muscle Fiber Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| A skeletal muscle fiber is one long cell with many nuclei, formed when many cells join (fuse) | comparison board; tiles; Cell Atlas | OS-B ch. 38.4 | SC (Nov 2): multinucleate because fibers form when individual muscle cells fuse (study notes and JoVE) |
| Muscle fibers have lots of mitochondria because contraction uses a lot of ATP | comparison board; mitochondria tiles | OS-B ch. 38.4 | SC (Nov 2); varies by fiber type (slow fibers have the most) |
| A red blood cell makes all its ATP by glycolysis; a working muscle fiber makes most of its ATP in its mitochondria | comparison board | OS-B ch. 7, 38.4 | SC for the red blood cell (see above); TB for muscle (fast, intense work leans more on glycolysis) |
| A nerve signal leads to calcium ions released inside the fiber; filaments slide, each myosin pull powered by ATP; calcium pumped away, the fiber relaxes | signal console; myosin's line; Calcium's line | OS-B ch. 38.4 | SC (Nov 2): calcium released from the sarcoplasmic reticulum triggers contraction; ATP binding and hydrolysis drive each cross-bridge cycle; calcium is actively pumped back (study notes) |
| The stripes are filaments in repeating units; thin filaments slide past thick ones and each unit shortens | information console; myofibril tiles | OS-B ch. 38.4 | SC (Nov 2): A bands (thick) keep their length while I bands and the H zone shorten (sliding filament references) |
| One fiber can be centimeters long, one of the longest cells in the body | information console | | TB (nerve cells can be longer, so "one of the longest") |

**Campfire talk ct27 (Nov 2):** Mom, "calcium says go, and ATP pays for every pull" (SC, see the muscle rows above).

## Nerve Cell Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| A nerve cell has a cell body with the nucleus, branches that pick up signals, and a long axon that sends them on | arrival; Cell Atlas | OS-B ch. 35.1 | TB |
| The nerve cell that moves a finger has its cell body near the spine and its axon down the arm to a muscle, where its signal makes the muscle fiber release calcium and pull | beacon; sign; arrival; gap console | OS-B ch. 35, 38.4 | TB. Corrected before release after an independent review (a first draft put the cell body in the fingertip) |
| A signal: in one patch sodium channels open and sodium ions rush in; then potassium channels open and potassium ions flow out, resetting that patch; meanwhile the rushing sodium has set off the next patch | order puzzle; Sodium's and Potassium's lines; Cell Atlas | OS-B ch. 35.2 | SC (Nov 2): voltage-gated Na⁺ channels open and Na⁺ flows in; then K⁺ channels open and K⁺ flows out; the signal propagates as a chain along the axon (Encyclopedia.com, Macmillan, Varsity Tutors). Worded after an independent review so the signal isn't shown waiting for potassium |
| The fast reset comes from potassium flowing out; the ATP-powered sodium-potassium pump keeps sodium mostly outside and potassium mostly inside between signals | information console | OS-B ch. 35.2 | SC (Nov 2): one source warns that the pump does not directly cause the fast repolarization; the game's wording keeps them apart |
| At the end of the axon, chemical messengers cross a tiny gap to the next cell | gap console; messenger's line | OS-B ch. 35.2 | SC (Nov 2): neurotransmitters released at the terminal diffuse across the synapse. Simplification: some synapses are electrical; the wrong answers don't claim otherwise |
| Myelin; the signal skips from gap to gap, which makes it much faster | information console; the animated signal | OS-B ch. 35.2 | SC (Nov 2): saltatory conduction from node of Ranvier to node increases conduction speed |
| Axons from the bottom of the spine to the toes can be about a meter long, each part of a single cell | information console | | SC (Nov 2): sciatic nerve axons from the base of the spine to the big toe may reach about a meter (a commonly repeated estimate) |

**Campfire talk ct28 (Nov 2):** Bro and Dad, sodium rushing in then potassium flowing out (SC, see above).

## Cheek Cell Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| Cheek cells are flat, scale-like cells that line the inside of the mouth (squamous epithelial cells) | comparison board; information console; Cell Atlas | OS-B ch. 33 | SC (Nov 2): cheek cells are squamous epithelial cells, flat and scale-like (microscopy lab guides) |
| A cheek cell has a nucleus, a membrane and mitochondria, and no cell wall, chloroplasts or large central vacuole; plant cells have mitochondria too | comparison board | OS-B ch. 4.3 | TB (matches the plant cell expedition and the Cell Atlas). Hints worded "of these two" after an independent review, since red blood cells lack a nucleus and bacteria have walls |
| A blue stain clings to DNA (and RNA), so the nucleus shows up darker | stain console; the stain's line; tiles | | SC (Nov 2): methylene blue stains negatively charged molecules including DNA and RNA, so the nucleus appears darker (lab guides) |
| The tiny blue dots on a cheek-cell slide are bacteria from the mouth; most are harmless | information console; the bacteria's line | | SC (Nov 2): the small blue dots on such slides are oral bacteria (lab guides). "Most are harmless" is TB |
| Cheek cells wear away all the time and are replaced | information console | | TB |
| A cheek cell is tens of micrometers across, and sizes vary (Shrink Drive screen); the ruler's example bar is about 54 to 77 µm, labeled as one study's group averages | Shrink Drive screen; Journal cell-size ruler | PMC3945626 (https://pmc.ncbi.nlm.nih.gov/articles/PMC3945626/), Materials and Methods and the cell-diameter results, read by Master Nov 12 | SC (Nov 12), replaces "roughly 40 to 60 µm" (Nov 2, weak: low-quality pages; the cited study unread). The study measured selected intermediate exfoliated buccal cells from 400 apparently healthy female subjects; its four group mean diameters were 65.84, 77.10, 74.57 and 54.45 µm. Limits: group means, one study, women only, selected intermediate cells, smear preparation; not a range for every cheek cell and not a population reference interval. "Tens of micrometers" and "sizes vary" are the claims; the 54–77 µm bar is a labeled example. History: the 40–60 µm wording shipped in builds up to 2026-11-11-ea94a54 |
| Lab stain is for slides, not for drinking | information console | | SC (Nov 2): methylene blue is toxic if swallowed and irritates skin and eyes |

**Campfire talk ct29 (Nov 2):** no science.

**Model notes for the family trips (Nov 2):** red blood cells: mammals' mature ones have no nucleus, birds', reptiles',
amphibians' and fish's keep it (SC, Nov 2: histology references and physiology notes agree that enucleation is
restricted to mammals); muscle: skeletal muscle shown, heart and smooth muscle built differently (TB); nerve signals:
more channel types in reality, and some synapses are electrical (TB); map sizes (no claim).

## Yeast Cell Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| Yeast is a fungus, like a mushroom, but a single cell | arrival; information console; Cell Atlas | OS-B ch. 24 | TB |
| A yeast cell is an oval about 5 to 10 micrometers across, close to the size of a red blood cell | Shrink Drive screen; information console; the rise console's wrong answer | | SC (Nov 2): sources vary, roughly 3 to 10 µm (BioNumbers; course notes); baker's and brewing strains run larger than lab strains. Changed from "a few micrometers" after an independent review |
| Yeast has a nucleus, mitochondria, a vacuole and a cell wall, and no chloroplasts | comparison board; tiles; Cell Atlas | OS-B ch. 24 | TB |
| Yeast's wall is sugar chains and proteins with a little chitin, not cellulose; mushrooms' walls contain chitin | comparison board's explanation; Cell Atlas | | SC (Nov 2): the wall is mannoproteins, two kinds of β-glucan and chitin (Wiley sample chapter, "four classes of macromolecules"); chitin about 1–2% of the wall. Mushroom chitin is TB |
| Yeast takes in sugar from around it; plants make food from light | comparison board | | TB |
| In dough, yeast breaks down sugar and gives off carbon dioxide and about as much alcohol; the carbon dioxide puffs up the bubbles (which start as air from kneading), so the dough rises; most of the alcohol evaporates in the oven | rise console; information console; Carbon's line | | SC (Nov 2): Campden BRI (CO₂ and ethanol in equal molar amounts from glucose), Modernist Cuisine (the gas inflates the dough's bubbles), Mental Floss (ethanol boils near 78 °C and leaves during baking) |
| Steam and expanding gas puff the bread up more in the oven | model note | | SC (Nov 2): Campden BRI (CO₂ alone does not account for all the oven expansion; steam contributes) |
| The dough doubles in about an hour | rise console's question | | SIM: a typical recipe's first rise; real times depend on warmth and the amount of yeast |
| Budding: a bud grows out, gets a nucleus of its own and pinches off; each bud leaves a ring-shaped scar on the mother cell's wall (a new bud has none) | information console; wall tiles; the bud's line | | SC (Nov 2): bud scars are chitin-rich rings on the mother cell, up to about 20 per cell (Chemical Engineering Science study and BioNumbers via search) |
| Plant cells divide in two instead of budding | comparison board's explanation | OS-B ch. 10 | TB |
| One gram of dry baker's yeast holds billions of cells | information console | | SC (Nov 2): manufacturers guarantee at least about 5–6 billion live cells per gram (brewing yeast); one measurement found about 20–50 billion. "Billions" is inside both |
| Each carbon dioxide molecule is one carbon and two oxygens, and the carbon comes from the sugar | Carbon's line | | TB |
| Fungi are more closely related to animals than to plants | campfire talk ct30 | | SC (Nov 2): animals and fungi form the Opisthokonta, the widely accepted view (a few gene trees disagree) |
| The yeast is alive until the bread goes in the oven | arrival | | TB (baking temperatures kill yeast) |
| Nucleus and mitochondria in fungus cells and protists (most protists, for mitochondria); fungi have their own kind of wall | Cell Atlas cards | | TB |

## Paramecium Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| A paramecium is a single cell about a quarter of a millimeter long | Shrink Drive screen; information console | | SC (Nov 2): *Paramecium caudatum* is usually 0.2–0.3 mm (Wikipedia, EPFL Graph Search, Real Microlife give 170–330 µm) |
| It's a protist: a nucleus (two), but not a plant, an animal or a fungus | information console; arrival; Cell Atlas | OS-B ch. 23 | TB |
| Thousands of cilia, on the outside, beat in waves to row it along and sweep food into the oral groove | board; information console; outer layer and pond water tiles; the oral groove tile | | SC (Nov 2): cilia drive swimming and feeding; food is swept down the oral groove into food vacuoles (EPFL; Wikipedia) |
| It eats bacteria, algae and yeast; food vacuoles digest them as they travel around the cell | board; information console; food-vacuole tiles | | SC (Nov 2): food vacuoles carried around by cytoplasmic streaming while digested (EPFL); diet TB |
| Two contractile vacuoles, one near each end, collect water through star-shaped canals and squeeze it out | board; pump console; vacuole tiles; model note | | SC (Nov 2): two contractile vacuoles with radial canals expel excess water (EPFL; MicroscopeMaster) |
| Pond water seeps in by osmosis because the inside has more dissolved stuff; without pumping it would swell and could burst | pump console | | SC (Nov 2): freshwater is hypotonic to its cytoplasm; without contractile vacuoles the cell would burst (course notes) |
| Oxygen and carbon dioxide pass straight through the membrane | pump console's wrong answer | | TB (matches the membrane mission) |
| A big macronucleus runs the cell day to day; a small micronucleus keeps a copy of the DNA for passing on | board; nucleus tiles | | SC (Nov 2): macronucleus for everyday functions, micronucleus the germline nucleus (Wikipedia) |
| It splits across the middle into two, and both nuclei divide | information console | | SC (Nov 2): transverse binary fission; each daughter gets both nuclei (Wikipedia) |
| No cell wall | edge tile; Cell Atlas | | TB (a pellicle, not a wall) |
| Rain-barrel water can hold paramecia | arrival; campfire talk | | SIM: plausible for standing rainwater with some leaves in it; stated as Dad's barrel, not a general claim |

## Skin Expedition (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| New skin cells are made when cells in the bottom layer divide; they're pushed up, fill with keratin and flatten, lose their nucleus and die, and the flat dead cells on top flake off | order console; tiles; Cell Atlas | | SC (Nov 2): keratinocytes move from the basal layer to the stratum corneum, making keratin and losing nuclei and organelles; corneocytes are shed (IJMS 2024 review; University of Zagreb review) |
| The outer layer renews every few weeks | information console; order success line | | SC (Nov 2): reviews give about 14 days from the bottom to the top layer, popular sources 28–40 days to shed; "a few weeks" covers both |
| The top layer of flat dead cells, with fats sealing the gaps between them, is tough and waterproof | information console; tiles; the dead cell's line | | TB (the fats between the cells do most of the waterproofing; wording fixed after an independent review) |
| We shed huge numbers of skin cells every minute (estimates run from tens of thousands to millions; Dad: "thousands") | information console; Dad's arrival line | | SC (Nov 2): KidsHealth 30,000–40,000 a minute; UCSD about 50,000 (via Africa Check) |
| Melanocytes in the bottom layer make melanin and hand it to the skin cells around them | information console; melanocyte tile | | TB |
| Melanin gathers in a cap over the nucleus and soaks up much of the sun's ultraviolet light before it reaches the DNA; it can't stop all of it | the umbrella console; the granule's line | | TB (supranuclear melanin caps); "can't stop all of it" is TB |
| Keratin gets some of its toughness from bonds between sulfur atoms; hair and nails have more of them | Sulfur's line | | TB (disulfide bonds; hard keratins in hair and nails are richer in cysteine) |
| The outer layer is about a tenth of a millimeter thick | Shrink Drive screen | | SC (Nov 2), loosely: commonly about 0.1 mm, from about 0.05 mm (eyelids) to about 1.5 mm (palms and soles); the model note says it varies |
| Below the outer layer is the dermis, with blood vessels bringing food and oxygen | base tile | | TB |
| The map's corridors between cells | model note | | SIM: real skin cells are tightly joined |

## The Journal's cell-size ruler (Nov 2)

| Claim | Where | Source | Status |
|---|---|---|---|
| Sizes of the bacterium, yeast, red blood cell, leaf cell, cheek cell and paramecium | ruler rows | | As in each expedition's rows above (the cheek cell's bar is a labeled example from one study's group averages; see its row) |
| A muscle fiber is millimeters to tens of centimeters long | ruler row | | SC (Nov 2): fibers in long muscles such as the sartorius have been estimated at 20 cm or more (one anatomical study says 35–45 cm); short muscles' fibers are millimeters long |
| Long axons can be up to about a meter (spine to toe) (was "down the arm" until Dec 8) | ruler row | | TB (matches the model note "a real axon can be a meter long") |
| About the smallest thing you can see without a microscope is 0.1 mm | ruler note | | SC (Nov 2), loosely: the commonly cited limit is about 0.1 mm under good conditions; it varies with eyesight, contrast and light |

## Campfire talk ct33, "Nine beacons" (Nov 6)

| Claim | Where | Source | Status |
|---|---|---|---|
| Every cell visited has a membrane; most (seven of the nine) have a nucleus, not the bacterium or the mature red blood cell; only the leaf cell has chloroplasts | Bro's lines | | TB (matches each expedition's own rows above) |
| A mature red blood cell gives up its nucleus and organelles to carry oxygen | Bro's line | | TB (as in the red blood cell rows) |
| A person is mostly water | Dad's joke | | TB (roughly 60% of an adult's body mass) |

## Walking-friend arrival lines (Nov 1; personality lines, for the independent check)

| Line | Fact in it | Status |
|---|---|---|
| Hydrogen: "the simplest atom there is" | one proton, one electron | TB |
| Nitrogen: "Smells a bit like air in here. That's mostly me." | air is mostly nitrogen | TB |
| any alkali metal: "Anyone here want an electron? I have a spare!" | alkali metals readily give up one outer electron | TB |
| any alkaline earth metal: "Two outer electrons, ready to go!" | group 2: two outer electrons | TB |
| any noble gas: "I won't react" | noble gases are generally unreactive (correction-table wording kept in spirit: a joke, not a rule) | TB |
| any metalloid: "A little bit metal, a little bit not" | metalloids have properties between metals and nonmetals | TB |

## Friend chats added Oct 31 (character dialogue; science in them needs the independent check)

These are jokes between characters, not lessons, but the facts inside them should still be right.

| Chat | Science in it | Status |
|---|---|---|
| He + H | hydrogen and helium formed in the Big Bang; heavier elements later | TB (matches the Stardust lesson) |
| He + Ar | noble gases rarely react ("generally unreactive" per the correction table) | TB |
| He + Ne | helium is lighter than neon; neon glows | TB |
| Ar + Ne | argon also glows when electricity passes through it | SC (Nov 2): argon discharge tubes glow violet to lavender (LibreTexts and Purdue gas-discharge demos) |
| Ga + Na | gallium was predicted before it was found | SC (see Hall of Predictions row) |
| Mg + Na | losing electrons doesn't change the element; sodium has 11 protons | TB |
| Mg + Ca | same column (group 2), two outer electrons each | TB |
| Cu + Fe | copper for wire, iron for a magnet latch (the Material Market jobs) | TB |
| Cu + C | graphite conducts | TB (Phase Zero circuit) |
| N + O | most of the air is nitrogen; the oxygen in air is what we breathe to stay alive | TB |
| S + O | sulfur dioxide contains sulfur and oxygen; burning fuel makes it | TB (Act II) |
| S + Cl | the smell blamed on sulfur comes from its compounds; chlorine compounds disinfect swimming pools | SC (Nov 2): pools are disinfected with chlorine compounds; the typical “pool smell” is mostly chloramines (chlorine reacting with nitrogen compounds), which the line doesn't contradict |
| Ca + Cl | calcium chloride is a compound of the two | TB |
| Pt + H | a catalyst speeds a reaction and comes out unchanged; reactants are used up | TB (Act II) |
| P + K | ATP contains phosphate groups; cells pump potassium in | TB (Act III) |
| P + C | the DNA backbone is phosphates and sugars; sugars contain carbon | TB (Act III) |
| K + Na | sodium and potassium move across the membrane in opposite directions | TB (the pump in Act III) |
| Fe + O | iron in blood helps carry oxygen | TB (matches the Fe Dex fact) |

## Event-only finds

| Event | Date used | Status |
|---|---|---|
| Mole Day | 22–24 October (23 Oct) | TB |
| National Periodic Table Day (US) | 6–8 February (7 Feb) | SC (marks Newlands's 1863 table). **OPEN:** founding year reported as 2015 or 2016. The game does not state it. |
| International Day of Women and Girls in Science (UN) | 10–12 February (11 Feb) | TB |
| Earth Day | 21–23 April (22 Apr) | TB |

## Luminary cards: open editorial items

* Cards carry no portraits and no quotations, so there is no image or quote to source yet.
* Daly: an earlier review (gpt1) recorded a "Marie Maynard Daly correction" whose exact wording is not available in this
  session. The card's current sentences each have search-level support (Columbia University pages), and the identity
  sentence is hedged. If the reviewer's correction concerns a different sentence, that sentence alone should be held.
* Daly's card now says she "is believed to be the first Black American woman" to earn a chemistry PhD, matching
  Columbia's own wording (SC). Her cholesterol and nuclear-protein work: SC.
* Identity statements ( Julian's NAS first; Barres's transgender identity and NAS membership;
  Turing's prosecution) are search-corroborated only. They need a human check against a primary or encyclopedic
  source before release, per CLAUDE.md.
* Card links point to Wikipedia or nobelprize.org. Consider replacing Wikipedia links with institutional pages.

## Bounded primary-source checks (Nov 12, read by Master; recorded by Claude Code)

Each line records what one named page supports, and no more. This does not verify the whole ledger or the 118 Dex
facts, and no player-facing text changed because of these checks. Disputed or unsourced items stay omitted (causes
of death, origin years). No portraits, quotations or blanket identity clearance are added.

* **Marie Maynard Daly**: Columbia (https://blackhistory.news.columbia.edu/people/marie-maynard-daly) supports the 1947
  chemistry PhD, the first Black American woman to earn one, and her cholesterol research. It does not by itself
  verify all of the nuclear-protein work.
* **Percy Julian**: ACS (https://acswebcontent.acs.org/percy_julian/Julian_Invite.pdf) names him the first African
  American chemist elected to the National Academy of Sciences; the ACS Julian landmark gives the year as 1973.
* **Ben Barres**: NAS (https://www.nasonline.org/directory-entry/ben-a-barres-d2axkb/) gives election in 2013; Stanford
  (https://neuroscience.stanford.edu/news/towering-legacy-goodness-ben-barress-fight-diversity-science) confirms he was
  the first openly transgender member of the NAS.
* **Alan Turing**: UK Ministry of Justice (https://www.gov.uk/government/news/royal-pardon-for-ww2-code-breaker-dr-alan-turing)
  confirms the 1952 conviction and the 2013 royal pardon.
* **Milky Way**: NASA (https://imagine.gsfc.nasa.gov/science/objects/milkyway1.html) supports "about 100,000
  light-years" for the stellar disk, not a sharp boundary for the whole galaxy including its halo. The game's "about"
  wording stands; the OPEN note above still applies.
* **Marie-Anne Paulze Lavoisier**: ACS (https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html) confirms
  her sketches, notebook entries and translations. It does not support her co-naming elements.
* **Alice Ball**: University of Hawaiʻi (https://hawaii.edu/offices/bor/distinction.php?person=ball) confirms her
  injectable chaulmoogra-oil technique and her death at 24. It does not establish the cause, which stays omitted.

## Dec 8 source-opened review

The four review files in `docs/science-review-2026-12-08/` cover every Dex fact (118), the Luminary cards, the model
notes and lessons, Phase Zero, Acts I–III, the nine expeditions, the finale, the Cell Atlas and the ruler. Each OK
line names the page that was actually opened (WebFetch). This upgrades many SC rows above to "source opened"; the
review files, not this table, hold the per-claim URLs. Corrections made from it are listed in
`docs/SCIENCE-REVIEW-2026-12-08.md` and `docs/CHANGES.md` 150. Questions it could not settle are listed there too.
