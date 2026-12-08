# Science check: Act III, the nine expeditions, finale, Cell Atlas and ruler

Slice: `src/act3.js` (Carbon Gate, membrane, nucleus, Ribosome Row, Golgi, lysosomes, Powerhouse, Gloom Machine, nine
expeditions, model notes, lesson reviews), `src/finale.js` (zoom-out, credits, element of the day), `src/ui.js`
(Cell Atlas lines 490–506, cell-size ruler lines 527–541), `src/crew.js` campfire talks ct9–ct33, `src/quests.js`,
`src/party.js`. Repo read only; nothing edited.

Every URL below was opened with WebFetch in this session (8 Dec 2026). Where a page opened but did not state the
point, that is said. Line numbers are for branch claude/atom-underground-beta-dec8 as checked out.

Verdict counts: IMPRECISE 8 · WRONG 0 · UNVERIFIED 5 · OK lines 69 (7 of them marked OK-SIMPLIFIED; many lines group several related claims) · 11 further OK-SIMPLIFIED items listed under "Should be labelled as a simplification".

## Needs a change

| id | file:line | game text (short quote) | verdict | source URL read | what the source says | proposed text |
|---|---|---|---|---|---|---|
| N1 | act3.js:66 (Bertozzi exhibit, Mom) | "Most chemical reactions would wreck a living cell." | IMPRECISE | https://www.nobelprize.org/prizes/chemistry/2022/press-release/ | Bertozzi's bioorthogonal reactions "take place without disrupting the normal chemistry of the cell." The point is that ordinary lab reactions interfere with a cell's own chemistry. A cell is itself full of chemical reactions, so the line as written contradicts what the act teaches. | `'Most lab chemistry would wreck a living cell or get tangled up in its own chemistry. Carolyn Bertozzi designed reactions that work inside living things without disturbing them, so scientists can watch molecules in action.'` |
| N2 | act3.js:137 (Membrane Gate success) | "…a vesicle. A gap opens in the wall of the cell." | IMPRECISE | https://openstax.org/books/biology-2e/pages/5-4-bulk-transport | Endocytosis: the plasma membrane forms a pocket that pinches off into a vesicle, and the membrane stays continuous ("the endosomal membrane again becomes part of the plasma membrane"). The game's own safeguard says this animal cell has **no cell wall**, and no gap is left behind. | `['sign', 'The membrane bends inward and pinches off around the crew: a vesicle. It carries you through the membrane to the inside of the cell.']` (the map opening can stay; only the words change) |
| N3 | act3.js:208 (Nucleus Library intro, small print) | "real genes are hundreds or thousands of bases long" | IMPRECISE | https://www.cshlp.org/ghg5_all/section/gene.shtml | Human transcripts have a median length of 23,329 nucleotides including introns, and about 15% span more than 100 kb. The largest genes (CNTNAP2, PTPRD, DMD) are 2.2–2.3 Mb. "Hundreds or thousands" understates most genes. | `<p class="tiny muted">This is a short teaching fragment: real genes are usually thousands to tens of thousands of bases long, and a few run to millions. The DNA shown is the gene’s template strand, read 3′ → 5′; the RNA copy is built 5′ → 3′.</p>` (and update SCIENCE.md row "A nuclear gene's DNA…") |
| N4 | act3.js:326 (Junk, wrong answer "Burn it all for energy right now") | "Junk isn’t fuel. Mitochondria need glucose pieces and oxygen." | IMPRECISE | https://pmc.ncbi.nlm.nih.gov/articles/PMC3010857 (Rabinowitz & White, autophagy and metabolism review) | Lysosomes release breakdown products (amino acids, lipids, sugars) for reuse. In starvation, autophagy "provides an internal source of nutrients for energy generation", and amino acids and lipids yield ATP through oxidative phosphorylation. So recycled junk can end up as fuel, once a lysosome has broken it down. Mitochondria also burn fats and amino acids, not only glucose pieces. | `'Not in one go. Junk has to be broken down in a lysosome first. Only then can its pieces be reused, and some of them used as fuel.'` |
| N5 | act3.js:531 (bacterium checklist, item f) | "Bacteria have no mitochondria. They make ATP using their own cell membrane." | IMPRECISE (minor) | https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation ; https://openstax.org/books/biology/pages/7-2-glycolysis | In prokaryotes the electron transport chain is "within the plasma membrane", and chemiosmosis makes about 90% of aerobic ATP. However, glycolysis runs "in the cytoplasm of both prokaryotic and eukaryotic cells" and makes some ATP there, so not all of it comes from the membrane. | `f: 'Bacteria have no mitochondria. They make much of their ATP at their own cell membrane instead.'` |
| N6 | act3.js:957 (skin information console) and act3.js:964 (Dad's arrival line) | "You shed tens of thousands of them every minute" / "You shed tens of thousands of these every minute anyway." | IMPRECISE (sources disagree by about 100×) | https://www.skincancer.org/blog/10-surprising-things-about-your-skin/ ; https://www.sciencedaily.com/releases/2011/05/110509114034.htm ; https://www.imperial.ac.uk/news/176229/new-insights-into-skin-Cells-could/ | Skin Cancer Foundation: 30,000 a minute. ScienceDaily (reporting Weschler's ACS study): about 500 million a day, which is roughly 350,000 a minute (my arithmetic). Imperial College: 200 million an hour, about 3.3 million a minute (my arithmetic). "Tens of thousands" is the lowest of the published figures and is stated as settled. | 957: `'The top layer is dead, flat cells packed with keratin, with fats sealing the gaps between them: tough and waterproof. You shed huge numbers of them every minute (estimates run from tens of thousands to millions), and never notice.'` 964: `['dad', 'Don’t worry, Captain, you won’t feel a thing. You shed thousands of these every minute anyway.']` (true under every estimate). Update SCIENCE.md row "We shed tens of thousands…". |
| N7 | ui.js:535 (Journal ruler, nerve cell row) | "its axon down the arm: up to about a meter" | IMPRECISE | https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104901 ; https://www.brainfacts.org/brain-anatomy-and-function/cells-and-circuits/2020/motor-neurons-041520 | The "up to one meter" figure is for the neuron from the base of the spine to the foot/big toe (Fletcher & Theriot 2004). BrainFacts: a single axon can stretch "from the base of the spinal cord all the way to the toes." No source ties a meter to the arm, so the row attaches the leg figure to the arm. (act3.js:773 gets this right: it gives the meter for spine-to-toe axons.) | `text: 'long axons: up to about a meter (spine to toe); the arm’s are a bit shorter'`. The bar (0.5–1 m) can stay. Update SCIENCE.md ruler row. |
| N8 | ui.js:494 (Cell Atlas, Golgi card `where`) | "Animal and plant cells" | IMPRECISE | https://pmc.ncbi.nlm.nih.gov/articles/PMC4221251 (Wei & Seemann, Golgi architecture review) | The Golgi's core function is conserved across eukaryotes. In protozoa, fungi, plants and invertebrates its stacks are dispersed, and *S. cerevisiae* has single unstacked cisternae. Fungi and protists have a Golgi, and the game visits both (yeast, paramecium). The other Atlas cards name fungi and protists; this one does not, which implies they lack it. | `where: 'Animal, plant and fungus cells, and most protists (not bacteria)'` |

## Should be labelled as a simplification

These are true at the game's level, but a player could take them as the whole story. A short "model note" or a few
extra words would help. None of them is wrong.

1. **Mitochondria only burn glucose** (act3.js:326, 433 "they need glucose pieces AND oxygen", 446). Mitochondria also burn fats and amino acids (PMC3010857 above). A model note would cover it: "This model feeds the mitochondria glucose only; real cells also burn fats and proteins."
2. **"Copying a gene takes energy… With no ATP, the copier stalls"** (act3.js:438). Transcription is powered by ATP and the other nucleotide triphosphates (GTP, CTP, UTP). Acceptable as is. A model note could say "ATP stands in for the cell's energy supply."
3. **"Phosphorus snaps phosphate groups back onto ADP"** (act3.js:445). This personifies the step: an enzyme (ATP synthase, powered by the mitochondria) adds a phosphate group. Fine for the game. A model note could say the element friend stands in for phosphate.
4. **Membrane rule "Ions and bigger molecules like glucose… downhill, no extra energy"** (act3.js:121 intro; membrane sort). This is true for GLUT carriers (OpenStax/LibreTexts 5.2, link in the OK list). Some cells (gut, kidney) pull glucose in uphill by riding the sodium gradient. A model note would be enough.
5. **"Each three-base codon stands for one amino acid"** (act3.js:256). Stop codons are the exception. The next panel and the Static encounter already say so, so no change is needed.
6. **Red-blood-cell counts understated** (act3.js:687 "A single drop holds millions", act3.js:691 hemoglobin "There are millions of us packed in here", crew.js ct26). OpenStax A&P 18.3 gives about 4.8–5.4 million RBCs per microliter, and a drop is tens of microliters, so hundreds of millions per drop (my arithmetic). It gives about 300 million hemoglobin molecules per RBC. "Millions" is true but low. Optional: "hundreds of millions".
7. **"a working muscle fiber makes most of its ATP in its mitochondria"** (act3.js:722). True for sustained work. Fast, intense work leans more on glycolysis (SCIENCE.md already notes this). The muscle model note could add it.
8. **"made mostly of cellulose"** (plant wall tile, act3.js:604). OpenStax 4.3: cellulose is "the major organic molecule" of the plant cell wall. Primary walls also hold a lot of hemicellulose and pectin. Fine.
9. **Franklin exhibit "X-ray measurements showed DNA is a helix"** (act3.js:216). NLM Profiles: her early A-form analysis argued *against* a helix. Photo 51 (taken by Gosling, B form) supported one, and she later concluded both forms were helices. Her unit-cell data reached Watson and Crick through Perutz's MRC report. Acceptable compression. "Her X-ray work, including Photo 51, showed…" would be closer.
10. **Sodium's line "Then the pump sends me back out so I can do it again"** (act3.js:782). The pump works all the time, not once per signal (OpenStax AP 26.2: the pump maintains the resting potential). The information console already words this correctly.
11. **Sizes stated as single ranges**: earthworm cell "about 20 micrometers" (act3.js:46, finale.js:10), leaf cell "20 to 100 micrometers" (act3.js:80; OpenStax 4.2 gives eukaryotic cells 10–100 µm), yeast "5 to 10 µm" (BioNumbers: lab diploids 5×6 µm, haploids 4 µm), earthworm "about 10 cm" (finale.js:11; species range from a few cm to 35 cm). Each is acceptable, and the finale's "Sizes are rounded" covers the finale. The yeast and leaf values would benefit from "about".

## OK (compact; one line each, URL actually opened)

**Carbon Gate / membrane / transport**
- act3.js:58–61 carbon in living and nonliving things; cells built from carbohydrates, lipids, proteins and nucleic acids plus water and ions. OK. OpenStax Biology 2e 4.3 (https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells) for cell make-up; standard (TB).
- act3.js:121/127 O₂ and CO₂ diffuse straight through; ions and glucose need a channel or carrier; downhill needs no energy. OK. https://bio.libretexts.org/Courses/Citrus_College/Citrus_College_General_Biology_Textbook/05%3A_Structure_and_Function_of_Plasma_Membranes/5.02%3A_Passive_Transport
- act3.js:121, 127, 465 the pump moves K⁺ in and Na⁺ out, against gradients, using ATP. OK. https://openstax.org/books/biology-2e/pages/5-3-active-transport (3 Na⁺ out for every 2 K⁺ in, powered by ATP hydrolysis)
- act3.js:137 endocytosis: membrane folds in and pinches off a vesicle. OK (except the "wall" wording, N2). https://openstax.org/books/biology-2e/pages/5-4-bulk-transport
- act3.js:144 white blood cells can engulf invaders. OK. Same 5.4 page (neutrophils engulf microorganisms by phagocytosis).
- act3.js:178 membrane tile "two layers of lipid… proteins poke through"; vesicles; free ribosomes. OK. OpenStax 4.3 / 5.2 pages above.

**Nucleus, Ribosome Row, Golgi**
- act3.js:201–213 pairing A→U, T→A, C→G, G→C. The template strand TAC CCG AAA ATT gives AUG GGC UUU UAA. RNA is built 5′→3′. OK. https://openstax.org/books/biology-2e/pages/15-2-prokaryotic-transcription (RNA made 5′–3′; U replaces T). The 3′→5′ template reading follows from antiparallel pairing (TB; the page does not state it).
- act3.js:202 codon chart: AUG Met (start), GGC Gly, UUU Phe, UAA stop, UUA Leu, GCC Ala, AAA Lys, UGG Trp. OK. https://en.wikipedia.org/wiki/Codon_table ; https://www.mun.ca/biology/scarr/NS_08-Tab1.html (that page's text confirms AUG start and UAA stop)
- act3.js:218–220 messenger RNA leaves and DNA stays; reading starts at AUG in triplets; stop codons code for no amino acid. OK. OpenStax 15.1/15.2 (above); codon table above.
- act3.js:206 "Mitochondria keep a little DNA of their own"; plant tile (604) adds chloroplasts. OK. OpenStax 4.3 ("have their own ribosomes and DNA").
- act3.js:285 chromatin = DNA wound around proteins; nuclear envelope = double membrane with pores; rough ER covered in ribosomes; Golgi = stacks of flattened sacs. OK. OpenStax 4.3.
- act3.js:270–271 protein path: rough-ER ribosome, fold in ER, vesicle to Golgi, Golgi modifies/tags/sorts, vesicle to membrane. OK. OpenStax 4.3 (rough ER "synthesizes membrane and secretory proteins"; Golgi "modifies proteins and lipids synthesized in the ER").
- act3.js:476 smooth ER makes lipids for new membranes. OK. OpenStax 4.3 ("the site of lipid synthesis").
- act3.js:216 Franklin, Photo 51, data used by Watson and Crick with other evidence. OK-SIMPLIFIED (see simplification 9). https://profiles.nlm.nih.gov/spotlight/kr/feature/dna
- Phosphorus fact (act3.js:10): phosphate in DNA/RNA backbone, ATP, calcium phosphate of bone; Group 15 nonmetal. Potassium fact (act3.js:14): soft alkali metal, Group 1, reacts with water, K⁺ moved by pumps and channels. OK (TB; transport part per OpenStax 5.3).

**Powerhouse / Gloom Machine**
- act3.js:325 lysosomes break down worn-out parts; cells recycle old mitochondria (mitophagy). OK. https://pmc.ncbi.nlm.nih.gov/articles/PMC3010857 (autophagy removes damaged mitochondria; lysosomes release building blocks)
- act3.js:340–343 glycolysis in the cytoplasm splits glucose into 2 pyruvate and a little ATP, and the pyruvate goes on to the mitochondria. OK. https://openstax.org/books/biology/pages/7-2-glycolysis (cytoplasm; 2 pyruvate; net 2 ATP, 2 NADH)
- act3.js:350–352 C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; 6 C, 12 H, 18 O each side (checked: 6+12 = 12+6 = 18 O). OK. Arithmetic + OpenStax 7.4.
- act3.js:355 energy transferred from glucose; some captured in ATP, the rest heat. OK. https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation (about 34% captured, "the remainder being released as heat")
- act3.js:357, 382 ATP has three phosphates; spending one gives ADP; recharged with energy from food. OK (TB; consistent with OpenStax 7.4).
- act3.js:369 mitochondrion has an outer membrane and a folded inner membrane (room for making ATP). OK. OpenStax 7.4 (ETC in the inner mitochondrial membrane) and 4.3 (double membrane).
- act3.js:360 Margulis: mitochondrial DNA looks like bacterial DNA; she gathered the evidence; others suggested it earlier. OK. https://pmc.ncbi.nlm.nih.gov/articles/PMC3632060 (mtDNA similar to bacterial DNA); https://embryo.asu.edu/pages/origin-mitosing-cells-1967-lynn-sagan (1967 proposal; Altmann, Kropotkin, Kozo-Polyansky and Wallin earlier)
- act3.js:362 Barres: glial cells do much more than hold neurons in place. OK. https://med.stanford.edu/news/all-news/2017/12/neuroscientist-ben-barres-dies-at-63.html
- act3.js:405–465 Gloom Machine dependency order (fuel and O₂ → ATP → copy → build → pumps); O₂ "small, uncharged, no door needed"; pumps restore Na⁺ out and K⁺ in. OK-SIMPLIFIED (labelled in-game as six simplified systems). OpenStax 5.2/5.3/7.4 above.

**Plant cell**
- act3.js:497–503 both have membrane, nucleus, mitochondria and ribosomes; chloroplasts, wall and large central vacuole are plant extras; lysosomes are animal (Atlas 495: plants use their vacuole). OK. OpenStax 4.3 ("Animal cells each have… lysosomes; whereas, most plant cells do not"; digestion in plant vacuoles).
- act3.js:604 central vacuole keeps the cell firm; chloroplast captures light and stores it in sugar; mitochondria in plants. OK. OpenStax 4.3.
- act3.js:507–509 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ with light energy. OK (balanced; TB).
- act3.js:515 Tu Youyou: artemisinin from sweet wormwood, helped by a very old text. OK. https://www.nobelprize.org/stories/women-who-changed-science/tu-youyou/ (ancient compendia; Ge Hong era c. 317–420 AD; low-boiling ether extraction)

**Bacterium**
- act3.js:525–531 DNA in a nucleoid; ribosomes; membrane; most have a wall; no nucleus or mitochondria. OK. https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells
- act3.js:80, 619 size about 1–2 µm; 10 or more across a 20 µm cell. OK-SIMPLIFIED. OpenStax 4.2 (prokaryotes 0.1–5.0 µm); arithmetic.
- act3.js:539 ribosomes can start reading a message while it is still being copied. OK. OpenStax 15.2 (transcription and translation occur simultaneously; protein made before termination).

**Red blood cell**
- act3.js:653–660, 688 no nucleus, no mitochondria and no ribosomes when mature; glycolysis for ATP; can't divide or make new protein. OK. https://openstax.org/books/anatomy-and-physiology/pages/18-3-erythrocytes ; OpenStax Bio 7.2 ("glycolysis is their sole source of ATP")
- act3.js:675, 690 hemoglobin has four irons, each holding one O₂; picks up O₂ in the lungs and releases it in tissues; bright red when oxygenated. OK. OpenStax A&P 18.3.
- act3.js:688 biconcave flexible disc, about 7–8 µm, squeezes through narrow vessels; lasts about four months; made in bone marrow. OK. OpenStax A&P 18.3 ("mean diameter of only about 7–8 µm"; "up to 120 days"; red bone marrow).
- act3.js:971 model note: only mammals enucleate their red blood cells. OK. https://pmc.ncbi.nlm.nih.gov/articles/PMC4631849/ ("enucleation is mammalian specific event")

**Muscle fiber**
- act3.js:709–716, 731 one long cell with many nuclei from fused cells; can be centimeters long. Ruler (ui.js:534) "millimeters to tens of centimeters". OK. https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle (myoblasts fuse; "lengths up to 30 cm… in the Sartorius")
- act3.js:721–725, 734 calcium released inside the fiber; filaments slide; ATP powers each pull; calcium pumped back and the fiber relaxes; A band constant while units shorten. OK. https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation (Ca²⁺ from the SR; each cycle needs ATP; Ca²⁺ pumped back; "The A band stays the same width")
- act3.js:716 muscle has its own oxygen-holding protein (myoglobin). OK (TB).

**Nerve cell**
- act3.js:752–756, 773, 782 Na⁺ channels open and Na⁺ rushes in; K⁺ channels open and K⁺ flows out to reset; the signal propagates; myelin makes it jump gap to gap, faster; chemical messengers cross the gap; some synapses are electrical (model note). OK. https://openstax.org/books/biology-ap-courses/pages/26-2-how-neurons-communicate (same text as Bio 2e 35.2)
- act3.js:773 pump uses ATP to keep Na⁺ mostly out and K⁺ mostly in between signals. OK. Same page ("help to maintain the resting potential").
- act3.js:773 spine-to-toe axons about a meter, part of one cell. OK. https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104901
- act3.js:765, 773 cell body near the spine, axon down the arm to a muscle. OK (TB; consistent with BrainFacts above).

**Cheek cell**
- act3.js:810–820 squamous epithelial cells from the lining of the mouth; the blue stain binds DNA and RNA so the nucleus shows; the tiny blue dots are mouth bacteria. OK. https://www2.mrc-lmb.cam.ac.uk/groups/M4S/humancheek.php ("squamous epithelial cells"; stain targets "DNA and RNA"; "small blue dots are bacteria from our teeth and mouth")
- act3.js:803–808 nucleus, membrane and mitochondria; no wall, chloroplasts or large vacuole. OK. OpenStax 4.3.
- "Lab stain is for slides, not for drinking" (act3.js:832). OK. https://bio.libretexts.org/Learning_Objects/Worksheets/Book%3A_The_Biology_Corner_(Worksheets)/Cell_Biology/Cheek_Cell_Lab (caution about the stain; toxicity is TB)

**Yeast**
- act3.js:870, 876 a single-celled fungus; buds; breaks down sugar to CO₂ and alcohol; alcohol driven off in baking. OK. https://www.britannica.com/science/yeast-fungus (Britannica's own size figure, 0.075 mm, looks like a slip and was not used)
- act3.js:870, ui.js:529 about 5–10 µm. OK-SIMPLIFIED. https://bionumbers.hms.harvard.edu/bionumber.aspx?id=108315 (lab diploid 5×6 µm, haploid 4 µm); https://hypertextbook.com/facts/2000/JennyNg.shtml (published values 2–15 µm, including 5–10 µm)
- act3.js:851 wall is other sugar chains and proteins plus a little chitin, not cellulose; bud scars on the wall. OK. https://pmc.ncbi.nlm.nih.gov/articles/PMC3522159 (β-glucans 30–60% of the wall; chitin "only 1–2%"; chitin mostly in septa and bud scars)
- crew.js:148 (ct30) fungi are more closely related to animals than to plants. OK. https://en.wikipedia.org/wiki/Opisthokont (opisthokonts "generally recognized as a clade")

**Paramecium**
- act3.js:915, ui.js:532 about 0.2–0.3 mm long. OK. https://en.wikipedia.org/wiki/Paramecium_caudatum ("170–330 micrometres long (usually 200–300)"); https://www.britannica.com/science/Paramecium (0.05–0.32 mm across the genus)
- act3.js:915, 920 thousands of cilia. OK. https://bionumbers.hms.harvard.edu/bionumber.aspx?id=110791 (about 10,000; another estimate about 5,000)
- act3.js:890–896 oral groove; food vacuoles digested while carried around; two contractile vacuoles with star-shaped canals; macronucleus runs the cell, micronucleus keeps the germline; eats bacteria, algae and yeast; splits across the middle and both nuclei divide; no wall (pellicle). OK. Wikipedia *P. caudatum* (above); Britannica *Paramecium* (above).
- act3.js:900–906 osmosis brings water in; without pumping the cell could burst; O₂ and CO₂ pass straight through. OK. LibreTexts 5.2 page (above).

**Skin**
- act3.js:933–939, 957 made in the bottom layer, pushed up, fills with keratin, flattens, loses its nucleus and dies, flakes off; renews in a few weeks. OK. https://www.training.seer.cancer.gov/melanoma/anatomy/layers.html (cells "get bigger and flatter… die"; turnover every 28–30 days); https://dermnetnz.org/cme/principles/structure-of-the-epidermis (renewed every 15–30 days; "flat anuclear cells at the surface")
- act3.js:80 outer layer about a tenth of a millimeter thick. OK. https://library.med.utah.edu/kw/derm/mml/derm_24820007.html (usually about 0.1 mm); SEER (0.05 mm eyelids to 1.5 mm palms)
- act3.js:957, 959 dead flat cells with fats sealing the gaps make the layer tough and waterproof. OK. https://pmc.ncbi.nlm.nih.gov/articles/PMC3175800 (corneocyte "bricks", intercellular lipid "mortar" controlling water loss)
- act3.js:943–957 melanocytes in the bottom layer make melanin and pass it on; melanin caps over the nucleus soak up UV but can't stop all of it. OK. DermNet (transfer to adjacent keratinocytes); https://www.nature.com/articles/s42003-023-04621-8 (supranuclear caps act as "natural sunscreen" protecting DNA)
- act3.js:960 (Sulfur) keratin toughness from sulfur–sulfur bonds. OK. https://www.britannica.com/science/keratin (disulfide-linked cystines "responsible for the great stability of keratin"). "Hair and nails have more": TB, not stated on the page.
- act3.js:959 dermis below with blood vessels bringing food and oxygen. OK. SEER page (dermal vessels "supply nutrients and oxygen").

**Cell Atlas (ui.js:490–506), other than N8**
- Membrane, cytoplasm, nucleus, ribosomes ("almost every kind of cell"; mature RBC lost its own), lysosome (animal; plants use their vacuole), mitochondrion (most protists), chloroplast, wall and vacuole, nucleoid, and the six expedition cards. OK / OK-SIMPLIFIED. Sources as in the sections above (OpenStax 4.2, 4.3; A&P 18.3).

**Finale (finale.js:8–14), credits, element of the day**
- Atom about 0.1 nm; water about 0.3 nm; protein about 5 nm. OK-SIMPLIFIED (rounded; finale says "Sizes are rounded"; TB).
- Cell 20 µm ≈ 200,000 atoms; earthworm 10 cm ≈ 5,000 cells; Captain 1.5 m ≈ 15 earthworms. OK (arithmetic checked). Earthworm length: https://www.buglife.org.uk/bugs/bug-directory/lob-worm-aka-common-earthworm/ (lob worm up to 35 cm); https://www.nationalgeographic.com/animals/invertebrates/facts/common-earthworm ("typically only a few inches", up to 14 in). "About 10 cm" is OK-SIMPLIFIED.
- "Tens of trillions" of cells in a person. OK. https://pmc.ncbi.nlm.nih.gov/articles/4991899 (about 30 trillion human cells, Sender, Fuchs & Milo 2016)
- Earth about 12,700 km; "roughly 8 million Captains". OK. https://imagine.gsfc.nasa.gov/features/cosmic/earth_info.html (12,756 km equatorial; 12,756 km ÷ 1.5 m ≈ 8.5 million)
- Milky Way about 100,000 light-years. OK. https://science.nasa.gov/universe/stories/quick-reads/how-big-is-our-galaxy-the-milky-way/ ("about 100,000 light-years across")
- Stars mostly H and He (Payne); heavier elements made in stars and stellar explosions. OK (TB; Payne is checked in another slice).
- Credits' science lines (source list; "The game simplifies real science into models…") make no factual claim. Element of the day: "every X atom has N protons" OK (definition).

**Campfire talks (crew.js) and other files**
- ct9 cell huge next to an atom but needs a microscope (0.1 mm naked-eye limit vs 20 µm). OK. ct11, ct12, ct22, ct23, ct24, ct25, ct27, ct28, ct31, ct32, ct33: each matches the expedition rows above. OK. ct26: see simplification 6. ct30: see Yeast.
- quests.js: a vesicle carries things around a cell. OK (OpenStax 4.3). party.js: lantern flames need oxygen; iron in blood helps carry oxygen. OK (A&P 18.3).

## UNVERIFIED (no page opened that settles it)

- act3.js:258 "A real channel protein is hundreds of amino acids long." The Wikipedia sodium-channel page I opened gives no residue count. My understanding (not sourced here) is that a voltage-gated sodium channel α subunit is about 2,000 amino acids long. If so, "hundreds to thousands of amino acids long" would be safer.
- act3.js:520 Turing exhibit (reaction–diffusion; found behind some patterns, not all). Not opened this pass; likely covered by the Luminary-card reviewer.
- act3.js:621 bacteria "around for billions of years"; act3.js:618 soil bacteria break down leaves and recycle nutrients. TB, no page opened.
- act3.js:902 "Every few seconds, each contractile vacuole fills up and squeezes." https://en.wikipedia.org/wiki/Contractile_vacuole says a cycle "takes several seconds, depending on the species and osmolarity". The J Exp Biol paper (https://cob.silverchair.com/jeb/article/201/18/2647/7766/…) shows phases of about 10–20 s and isolated-vesicle intervals of 20–55 s. Probably fine; see the open questions.
- act3.js:734 "Every pull costs one ATP" (myosin). OpenStax A&P 10.3 says each cross-bridge cycle needs ATP hydrolysis but does not say "one". One ATP per cycle is the standard textbook figure (TB).

## Non-science notes (outside the brief, for the developer)

- act3.js:296 hint text: "…outside the nucleus. the gene’s DNA stays in…" has a lower-case "the" after a full stop.
- ui.js:540 ruler intro: "Every cell you’ve visited… (n of 8)". The skin trip has no ruler row, so after nine trips it reads "8 of 8". This is not a science issue.

## Open questions for a human expert

1. **Skin-cell shedding rate (N6).** Published popular figures run from 30,000 a minute (Skin Cancer Foundation) to about 500 million a day (Weschler, via ScienceDaily) to 200 million an hour (Imperial). Which figure, if any, has a primary measurement behind it? Until that is settled, I recommend the hedged wording.
2. **Arm axon length (N7).** What is a fair figure for a motor axon from the cervical cord to a hand or forearm muscle (roughly 0.5–0.8 m?)? No page I opened gives it.
3. **Paramecium contractile vacuole interval.** Is "every few seconds" right for *P. caudatum* in fresh pond water, or is "every few seconds to half a minute" safer?
4. **Earthworm cell size "about 20 µm".** No page I opened gives a typical earthworm cell size. The value sits within OpenStax's 10–100 µm range for eukaryotic cells, and the finale's 200,000-atom and 5,000-cell figures depend on it.
5. **Channel protein length** (see UNVERIFIED). Confirm with UniProt before changing the in-game note.
