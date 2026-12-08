# Science review: Dex facts Nd–Og (Z 60–118), prediction notes, Luminary cards, MODEL_NOTES, LESSONS

Reviewer slice: `src/elements.js` ELFACTS lines 107–165; the "predictions" note in `src/ui.js:481` and `src/finale.js:107`;
`src/data.js` LUMS lines 95–152 (stories and links); MODEL_NOTES lines 156–167; LESSONS lines 170–175.
Every URL below was opened in this session with WebFetch. RSC = `https://periodic-table.rsc.org/element/<Z>/<name>`.
RSC "podcast" means the *Chemistry in its element* transcript printed on that RSC element page.

Totals: OK 97 | OK-SIMPLIFIED 6 | IMPRECISE 4 | WRONG 0 | UNVERIFIED 1.

## Needs a change

| id | file:line | game text (short quote) | verdict | source URL read | what the source says | proposed text |
|---|---|---|---|---|---|---|
| Eu | src/elements.js:110 | "Europium compounds glow red or blue and were used to make colors in TV screens." | IMPRECISE | https://periodic-table.rsc.org/element/63/europium ; https://www.britannica.com/science/europium | Both pages say europium's TV/display use is the **red** phosphor. RSC links the blue glow (Eu²⁺) to compact fluorescent lamps, and Britannica links it to LEDs, not TV screens. Name from Europe: confirmed. | `Europium compounds can glow red or blue. Red-glowing europium made the reds on older TV screens. It’s named after Europe.` |
| Lu | src/elements.js:118 | "Lutetium is one of the hardest and densest lanthanides." | IMPRECISE (minor) | https://www.britannica.com/science/lutetium ; https://periodic-table.rsc.org/element/71/lutetium ; https://periodic.lanl.gov/71.shtml | Britannica: "the densest and the highest-melting rare-earth element." RSC calls it hard and dense but makes no comparison. None of the three pages ranks its hardness. Lutetia = Roman name for Paris: confirmed. | `Lutetium is the densest of the lanthanides. It’s named after Lutetia, the old Latin name for Paris.` |
| pred note | src/ui.js:481 (also src/finale.js:107) | "Some of this element’s properties have never been measured, because only a few atoms have ever been made. Those are predictions." | IMPRECISE (suggestion) | https://periodic-table.rsc.org/element/118/oganesson ; https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7814676/ | The note is true (RSC: "only a few atoms have ever been made"). But the Dex line above it shows a family for Z 104–118 as plain fact ("Transition metal." for Rf–Cn, "Post-transition metal." for Nh–Lv, "Halogen." for Ts, "Noble gas." for Og). For Og, RSC lists "a highly radioactive metal… solid", and calculations (PMC7814676) predict a solid. The code comment says the family is "the column they sit in", but the player never sees that. | ui.js: `Some of this element’s properties have never been measured, because only a few atoms have ever been made. Those are predictions. Its family here is the column it sits in.` finale.js: `Some of its properties have never been measured. Those are predictions, and its family is the column it sits in.` |
| tu | src/data.js:145 | "A recipe written about 1,700 years ago soaked the herb in cold water, which gave her the idea to extract it at a low temperature." | IMPRECISE | https://www.nobelprize.org/prizes/medicine/2015/tu/biographical/ ; https://icmm.ac.cn/upload/history/uploadfiles/Article/2011/9/2011_c_youyou.pdf (Tu, Nature Medicine 2011) | Ge Hong (284–346 CE, so "about 1,700 years ago" is OK) wrote "A handful of qinghao immersed with 2 liters of water, wring out the juice and drink it all." Neither source says "cold". Tu writes that the recipe made her suspect that heat in the usual extraction "might have destroyed the active components". 2015 prize: Tu got half, with Campbell and Ōmura (https://www.nobelprize.org/prizes/medicine/2015/summary/). | `Searching old Chinese medical texts for a malaria treatment, Tu Youyou’s team studied sweet wormwood (Artemisia annua). A recipe written about 1,700 years ago just soaked the herb in water and squeezed out the juice. That made her think heat was harming the medicine, so she extracted it at a low temperature. That led to artemisinin, now a key malaria medicine. She shared the 2015 Nobel Prize in Physiology or Medicine.` |
| tu link | src/data.js:146 | `https://www.nobelprize.org/prizes/medicine/2015/tu/facts/` | UNVERIFIED | (could not open: client_error twice) | The same-site biographical page opened: https://www.nobelprize.org/prizes/medicine/2015/tu/biographical/ (Tu Youyou, born 1930). The facts-page URL follows the same pattern as the Curie and Bertozzi facts pages, which both opened, so this is probably a fetch-service failure. | Re-check by hand. If it fails, use `https://www.nobelprize.org/prizes/medicine/2015/tu/biographical/`. |

## OK (Dex facts, Z 60–118)

Line numbers are in src/elements.js.
- Nd :107 (OK-SIMPLIFIED): NdFeB magnets are "very strong permanent magnets", used in speakers, motors and wind turbines; "strongest" is the usual shorthand for the strongest commercial type. https://periodic-table.rsc.org/element/60/neodymium
- Pm :108 (OK): no stable isotopes; first identified 1945 at Oak Ridge in uranium fission products from a reactor; named after Prometheus. https://periodic-table.rsc.org/element/61/promethium
- Sm :109 (OK-SIMPLIFIED): Sm–Co magnets stay magnetic when hot; named from samarskite, itself named after Samarsky-Bykhovets. Only the RSC podcast makes the "first element named (indirectly) after a person" claim, and it adds "living". https://periodic-table.rsc.org/element/62/samarium
- Gd :111 (OK): MRI contrast compounds; named for Johan Gadolin, a Finnish chemist and geologist. https://periodic-table.rsc.org/element/64/gadolinium
- Tb :112 (OK): green phosphors; Terfenol-D changes shape in a magnetic field; one of four elements named after Ytterby (the Er page lists Y, Tb, Er, Yb). https://periodic-table.rsc.org/element/65/terbium , https://periodic-table.rsc.org/element/68/erbium
- Dy :113 (OK): main use is in Nd magnets that resist demagnetising when hot (EVs, turbines); Greek for "hard to get". https://periodic-table.rsc.org/element/66/dysprosium
- Ho :114 (OK): podcast says "strongest magnetic force of any element"; Ho:YAG medical lasers; Holmia = Stockholm. https://periodic-table.rsc.org/element/67/holmium
- Er :115 (OK): fibre-optic amplifiers; pink glass. https://periodic-table.rsc.org/element/68/erbium
- Tm :116 (OK): "one of the rarest of the rare earths"; surgical lasers and a portable X-ray source; Thule. https://periodic-table.rsc.org/element/69/thulium
- Yb :117 (OK): NIST experimental Yb lattice clocks set a stability record (under 2 parts in 10¹⁸). https://www.nist.gov/news-events/news/2013/08/nist-ytterbium-atomic-clocks-set-record-stability
- Hf :119 (OK): good neutron absorber, used in control rods; Hafnia = Copenhagen. https://periodic-table.rsc.org/element/72/hafnium
- Ta :120 (OK): very corrosion-resistant; capacitors in phones; King Tantalus. https://periodic-table.rsc.org/element/73/tantalum
- W :121 (OK): 3414 °C, "highest melting point of all metals"; bulb filaments; W from wolfram. https://periodic-table.rsc.org/element/74/tungsten
- Re :122 (OK): 1925; "the last stable, non-radioactive, naturally-occurring element to be discovered"; jet-engine superalloys. https://periodic-table.rsc.org/element/75/rhenium
- Os :123 (OK): 22.59 g/cm³; osmium and iridium are close rivals for densest; lead 11.3 g/cm³, so about 2×. https://periodic-table.rsc.org/element/76/osmium , https://periodic-table.rsc.org/element/82/lead
- Ir :124 (OK): most corrosion-resistant material; iridium layer at the K/T boundary linked to the asteroid impact. https://periodic-table.rsc.org/element/77/iridium
- Pt :125 (OK): catalyst; main use is catalytic converters; precious metal. https://periodic-table.rsc.org/element/78/platinum
- Au :126 (OK): does not corrode (RSC); neutron-star mergers forge gold (NASA). https://periodic-table.rsc.org/element/79/gold , https://www.nasa.gov/image-article/neutron-stars-create-gold-platinum-their-wake/
- Hg :127 (OK): "the only elemental metal that is liquid at room temperature"; toxic; thermometers phased out. https://www.britannica.com/science/mercury-chemical-element , https://periodic-table.rsc.org/element/80/mercury
- Tl :128 (OK): soft and very toxic; Crookes's green spectral line, 1861; Greek *thallos*, a green shoot. https://periodic-table.rsc.org/element/81/thallium
- Pb :129 (OK): soft and dense; pipes and paint banned or discouraged; *plumbum*. https://periodic-table.rsc.org/element/82/lead
- Bi :130 (OK-SIMPLIFIED): stepped crystals with colour from a thin oxide layer; Bi-209 half-life 1.9×10¹⁹ years (the comparison with the universe's age is arithmetic, not stated on the page). https://periodic-table.rsc.org/element/83/bismuth
- Po :131 (OK): Curies, 1898; named after Poland; highly radioactive. https://periodic-table.rsc.org/element/84/polonium
- At :132 (OK-SIMPLIFIED): "often trumpeted as the rarest naturally occurring element"; never made in weighable amounts (RSC). Self-vaporising comes from NPR, not a primary source. https://periodic-table.rsc.org/element/85/astatine , https://www.npr.org/sections/krulwich/2013/07/12/201481293/the-hardest-thing-to-find-in-the-universe
- Rn :133 (OK): builds up indoors from the ground; home test kits. https://periodic-table.rsc.org/element/86/radon
- Fr :134 (OK): longest-lived ²²³Fr, 22 min; Perey 1939. https://periodic.lanl.gov/87.shtml , https://periodic-table.rsc.org/element/87/francium
- Ra :135 (OK): Curies 1898; dial painters harmed ("over 100 of the workers would die"). https://periodic-table.rsc.org/element/88/radium
- Ac :136 (OK): glows blue as its radioactivity excites the air; names the actinides. https://periodic-table.rsc.org/element/89/actinium
- Th :137 (OK): Th-232 half-life about 14 billion years; possible nuclear fuel; Thor (RSC names him both god of war and of thunder). https://periodic-table.rsc.org/element/90/thorium
- Pa :138 (OK): rare and radioactive; the name is a prefix to actinium, which it decays into. https://periodic-table.rsc.org/element/91/protactinium
- U :139 (OK): heaviest naturally occurring element; fission heat drives turbines. https://periodic-table.rsc.org/element/92/uranium
- Np :140 (OK): first made 1940 by McMillan and Abelson; Neptune; traces in uranium ores. https://periodic-table.rsc.org/element/93/neptunium
- Pu :141 (OK): first made December 1940; small natural traces (RSC); Voyager RTGs use Pu-238 (NASA). https://periodic-table.rsc.org/element/94/plutonium , https://science.nasa.gov/mission/voyager/instruments/
- Am :142 (OK): smoke alarms; "less than a millionth of a gram". https://periodic-table.rsc.org/element/95/americium
- Cm :143 (OK): named for Pierre and Marie Curie (RSC); the MER APXS uses "a radioactive 244Cm source" (NASA NSSDCA). https://periodic-table.rsc.org/element/96/curium , https://nssdc.gsfc.nasa.gov/nmc/experiment/display.action?id=2003-027A-05
- Bk :144 (OK): December 1949, Berkeley; named for the town. https://periodic-table.rsc.org/element/97/berkelium
- Cf :145 (OK): strong neutron emitter, used to start up reactors; named for the state and university. https://periodic-table.rsc.org/element/98/californium
- Es :146 (OK): found in debris of the first thermonuclear test (1 Nov 1952); named for Einstein. https://periodic-table.rsc.org/element/99/einsteinium
- Fm :147 (OK): found in the same test's debris (RSC gives the discovery date as 1953; the test was 1952, which matches the game's wording); named for Fermi. https://periodic-table.rsc.org/element/100/fermium
- Md :148 (OK): 17 atoms in 1955 (RSC); "the first case in which a new element was produced and identified one atom at a time" (AHF, quoting Seaborg and Loveland). https://periodic-table.rsc.org/element/101/mendelevium , https://ahf.nuclearmuseum.org/ahf/history/discovery-mendelevium
- No :149 (OK): named for Alfred Nobel; years of dispute over who discovered it first. https://periodic-table.rsc.org/element/102/nobelium
- Lr :150 (OK): Ernest Lawrence, "the inventor of the cyclotron". https://periodic-table.rsc.org/element/103/lawrencium
- Rf :151 (OK): "relatively few atoms have ever been made" (RSC); Rutherford proposed the nucleus in 1911 (APS). https://periodic-table.rsc.org/element/104/rutherfordium , https://www.aps.org/apsnews/2006/05/rutherford-discovery-atomic-nucleus
- Db :152 (OK): named for Dubna; JINR team. https://periodic-table.rsc.org/element/105/dubnium
- Sg :153 (OK): "discoverer of 10 atomic elements"; first element named for a living person (1997; he died 1999). https://www2.lbl.gov/Science-Articles/Archive/glenn-seaborg-obit.html
- Bh :154 (OK): Niels Bohr (RSC); Bohr's 1913 atomic model (nobelprize.org). https://periodic-table.rsc.org/element/107/bohrium , https://www.nobelprize.org/prizes/physics/1922/bohr/facts/
- Hs :155 (OK): Hesse, where GSI is and where it was first made. https://periodic-table.rsc.org/element/108/hassium
- Mt :156 (OK): named for Meitner; fission. https://periodic-table.rsc.org/element/109/meitnerium
- Ds :157 (OK): Darmstadt, 1994. https://periodic-table.rsc.org/element/110/darmstadtium
- Rg :158 (OK): Röntgen, "discoverer of x-rays". https://periodic-table.rsc.org/element/111/roentgenium
- Cn :159 (OK): Copernicus held that Earth orbits the Sun. https://periodic-table.rsc.org/element/112/copernicium , https://www.britannica.com/biography/Nicolaus-Copernicus
- Nh :160 (OK): Morita, quoted by RIKEN: "the first element discovered in Japan and Asia"; Nihon = Japan (IUPAC). https://www.riken.jp/en/news_pubs/news/2016/20161130_1/index.html , https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/
- Fl :161 (OK): named "in honour of the Flerov Laboratory of Nuclear Reactions" (CERN Courier on the IUPAC naming); behaviour still provisional (RSC podcast). https://cerncourier.com/a/elements-114-and-116-receive-official-names/ , https://periodic-table.rsc.org/element/114/flerovium
- Mc :162 (OK): "in recognition of the Moscow region". https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/
- Lv :163 (OK): honours LLNL, whose researchers contributed to the discovery. https://cerncourier.com/a/elements-114-and-116-receive-official-names/
- Ts :164 (OK-SIMPLIFIED): honours the Tennessee region (ORNL, Vanderbilt, UT Knoxville); sits in group 17. No page I read says outright that its chemistry has never been tested (see open questions). https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/ , https://periodic-table.rsc.org/element/117/tennessine
- Og :165 (OK): honours Yuri Oganessian; "only a few atoms"; calculations predict a solid, possibly a semiconductor, "neither noble nor a gas". https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/ , https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7814676/

## OK (Luminary cards, src/data.js; story line in brackets)

- payne [98] (OK): born 1900, died 1979; 1925 thesis; Russell urged her to be cautious, then agreed in 1929. https://www.britannica.com/biography/Cecilia-Payne-Gaposchkin , https://library.cfa.harvard.edu/cecilia-payne-gaposchkin/education-and-doctoral-thesis
- mendeleev [103] (OK-SIMPLIFIED): born 1834, died 1907; periodic law 1869; the 1871 table left gaps and predicted three elements; Ga 1875, Sc 1879, Ge 1886 fit his predictions (Britannica). Moseley's 1913 X-ray work made atomic number the ordering basis (APS). The card's "In 1869… left gaps… predicted" blurs 1869 and 1871; the Hall of Predictions already says 1871, so this is acceptable. https://www.britannica.com/biography/Dmitri-Mendeleev , https://www.aps.org/apsnews/2012/08/henry-moseley-killed-action-1915
- daly [108] (OK): born 1921, died 2003; Columbia chemistry PhD 1947, first African American woman (Britannica states it flatly; the card's "believed to be" is safe); histones; cholesterol linked to blocked arteries. https://www.Britannica.Com/biography/Marie-Maynard-Daly , https://www.sciencehistory.org/education/scientific-biographies/marie-maynard-daly/
- curie [112] (OK): 1903 physics prize shared with Pierre (and Becquerel); 1911 chemistry prize; "still the only individual to receive the prize in two different science categories"; "something was happening inside the atom itself". https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/ , https://www.nobelprize.org/stories/women-who-changed-science/marie-curie/
- meitner [115] (OK): born 1878, died 1968; about 30 years with Hahn; left Nazi Germany in 1938; Hahn and Strassmann found barium; Meitner and Frisch explained it and proposed "fission"; Hahn alone got the 1944 prize; meitnerium named for her. https://www.britannica.com/biography/Lise-Meitner
- lavoisier [118] (OK): Antoine (1743–1794): conservation of mass by weighing; named oxygen and hydrogen; new nomenclature. Marie-Anne (1758–1836): drew the 13 plates (Science Museum, SHI) and engraved them ("Paulze Lavoisier sculpsit", American Scientist); translated Kirwan from English; made entries in the lab notebooks (Wikipedia, the link target). https://www.sciencehistory.org/education/scientific-biographies/antoine-laurent-lavoisier , https://blog.sciencemuseum.org.uk/celebrating-madame-lavoisier/ , https://www.americanscientist.org/article/something-to-chew-on
- molina [121] (OK): born 1943, died 2020; 1974 *Nature* paper with Rowland (CFC chlorine destroys stratospheric ozone); supported the Montreal Protocol; worked on Mexico City air pollution; 1995 prize shared with Rowland and Crutzen. https://climate.mit.edu/posts/institute-professor-emeritus-mario-molina-environmental-leader-and-nobel-laureate-dies-77 , https://www.nobelprize.org/prizes/chemistry/1995/summary/ , https://webapps.ps.uci.edu/news/2255
- julian [124] (OK): first total synthesis of physostigmine in 1935; soybean sterols to progesterone; route to cortisone via Substance S; 1973 first African American chemist in the NAS (ACS). Harvard and PBS add that he was the second African American in the NAS overall, which is consistent with "first chemist". Born 1899, died 1975 (Wikipedia, the link target). https://acs.org/education/whatischemistry/landmarks/julian.html , https://www.pbs.org/wgbh/nova/julian/time-nf.html
- ball [127] (OK): College of Hawaii; injectable chaulmoogra oil; died at 24 before publishing; Dean took credit; Hollmann named it the "Ball method"; 1892–1916. https://www.acs.org/education/whatischemistry/landmarks/alice-ball.html , https://en.wikipedia.org/wiki/Alice_Ball
- bertozzi [130] (OK): born 1966; bioorthogonal reactions "occur without disturbing the normal chemistry of the cell"; used to track glycans; 2022 prize shared with Meldal and Sharpless. https://www.nobelprize.org/prizes/chemistry/2022/popular-information/ , https://www.nobelprize.org/prizes/chemistry/2022/summary/
- franklin [133] (OK): born 1920, died 1958; King's College; Gosling (her PhD student); her photo and unpublished data reached Watson and Crick in 1953; also coal, carbons and TMV. https://profiles.nlm.nih.gov/spotlight/kr/feature/biographical , https://en.wikipedia.org/wiki/Rosalind_Franklin
- just [136] (OK): born 1883, died 1941; MBL marine eggs; the cell surface in fertilization and development; first Spingarn Medal (1915); *The Biology of the Cell Surface* (1939). https://embryo.asu.edu/pages/ernest-everett-just-1883-1941
- margulis [139] (OK): 1967 paper; mitochondria and plastids began as free-living prokaryotes; Wallin was earlier (ASU); Mereschkowski and Wallin are named on Wikipedia; genetic evidence led to acceptance by the early 1980s; born 1938, died 2011. https://embryo.asu.edu/pages/origin-mitosing-cells-1967-lynn-sagan , https://en.wikipedia.org/wiki/Lynn_Margulis
- hodgkin [142] (OK): born 1910, died 1994; 1964 prize; penicillin, B12, insulin in 1969 "after 34 years". https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/ , https://www.nobelprize.org/stories/women-who-changed-science/dorothy-hodgkin/
- barres [148] (OK): born 1954, died 2017; astrocytes are crucial to forming synapses and help prune them (Stanford Medicine); "in 2013… became the first openly transgender person elected to the National Academy of Sciences" (Stanford Neurosciences). ASU Embryo says "one of the first" (see open questions). https://med.stanford.edu/news/all-news/2017/12/neuroscientist-ben-barres-dies-at-63.html , https://neuroscience.stanford.edu/node/1891 , https://embryo.asu.edu/pages/ben-barres-1954-2017
- turing [151] (OK): born 1912, died 1954; 1952 *Chemical Basis of Morphogenesis* abstract names "the tentacle patterns on Hydra and… whorled leaves"; prosecuted in 1952; Brown's apology in 2009. https://www.mit.edu/~kardar/research/seminars/EPB/Turing.pdf , https://en.wikipedia.org/wiki/Alan_Turing

**Card links** (OK; each opened and checked to be the right person): Cecilia_Payne-Gaposchkin, Dmitri_Mendeleev, Marie_Maynard_Daly, nobelprize Curie facts, Lise_Meitner, Marie-Anne_Paulze_Lavoisier, Mario_Molina, Percy_Lavon_Julian, Alice_Ball, nobelprize Bertozzi facts, Rosalind_Franklin, Ernest_Everett_Just, Lynn_Margulis, Dorothy_Hodgkin, Ben_Barres, Alan_Turing. The Tu link is listed under Needs a change. Note: the Lavoisiers card covers both people, but its link goes only to Marie-Anne's page. This is fine, and probably intended.

## OK (MODEL_NOTES and LESSONS, src/data.js)

- "The Underground is a model" :160 (OK): "roughly a tenth of a nanometer across" matches OpenStax: "The diameter of an atom is on the order of 10⁻¹⁰ m". https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism
- "Lab records" :162 (OK): reactors and accelerators; Np and Pu natural traces; Pu made in quantity ("by August 1942 there was enough to see and weigh"); the heaviest only a few atoms. https://periodic-table.rsc.org/element/93/neptunium , https://periodic-table.rsc.org/element/94/plutonium , https://periodic-table.rsc.org/element/118/oganesson
- "Shortened genes" :166 (OK): checked against the code. `GENE = 'TACCCGAAAATT'` (act3.js:201) is 12 bases; it gives mRNA AUG GGC UUU UAA, which is Met–Gly–Phe and then stop, so 3 amino acids. Real genes and proteins are far longer (OpenStax Biology 2e level; no number given).
- Elements as characters, Attack styles, Shiny squishes, Rarity, Villains and pollution, Living Layer is a model, Talking cells :157–165 (OK): labelled game-design disclaimers with no factual claim beyond "real atoms don't want anything", "cells don't talk", and "a shiny is not an isotope".
- LESSONS :170–175 (OK): titles only. Stardust is linked to Payne and the water model to Daly, which matches each card's unlock text.

## Notes on the sources themselves

- RSC Rutherfordium page (Z 104) says Rutherford "discovered nuclear fission". That is wrong: fission was found in 1938, after his death. The game's line (nucleus) is correct. Because the Dex links every element to its RSC page (`srcFor`), players who click through will see that error.
- RSC Flerovium page says the element is named after Georgy Flerov. IUPAC's naming (as reported by CERN Courier) honours the Flerov **Laboratory**. The game follows IUPAC.

## Open questions for a human expert

1. Tennessine (Ts, :164) says "its chemistry has only been predicted, never tested". No page I opened states this outright. Please confirm that no Ts chemistry experiment had been published as of Dec 2026.
2. Lutetium hardness: is "one of the hardest lanthanides" defensible? Britannica, RSC and LANL give no hardness ranking, so the proposal above drops it.
3. Ben Barres: Stanford says "the first openly transgender person elected to the NAS", but ASU Embryo says "one of the first". The card follows Stanford. A check against NAS records would settle it.
4. Samarium "first element named (indirectly) after a person": only the RSC podcast supports this (it adds "living"). Is a better primary source wanted, or should the line be softened to "one of the first"?
5. Astatine self-vaporising: the source I read is NPR, not a primary paper. The game hedges with "scientists think", which seems adequate.
