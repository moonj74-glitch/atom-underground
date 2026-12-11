# Atom Underground science review, Dec 8, 2026

**Who:** Claude (cloud session, branch `claude/atom-underground-beta-dec8`). This is not an independent expert review.
GPT's review and a human expert's answers to the questions at the end are still to come.

**How:** four parallel passes read every science claim in `src/` and opened the source pages themselves (RSC,
Britannica, LANL, OpenStax, EPA, NIH/NCBI, nobelprize.org, university pages). The earlier ledger
(`docs/SCIENCE.md`, October) could only use search summaries. The full findings, one line per claim with the URL
opened, are in `docs/science-review-2026-12-08/`:

| File | Covers |
|---|---|
| `dex-1-59.md` | Dex facts H–Pr, friend group lines, campfire chats |
| `dex-60-118-cards.md` | Dex facts Nd–Og, prediction notes, Luminary cards, model notes, lessons |
| `acts-0-2.md` | Phase Zero, Act I, Act II, encounters, widgets |
| `act3-expeditions.md` | Act III, the nine expeditions, finale, Cell Atlas, ruler |

**Result:** 1 claim was wrong and about 30 were imprecise. All were corrected in the text. No mechanic, reward, save
field or flag changed. `tests/beta.js` checks every correction is in the built page and the old wording is gone.

## Corrections made

**Wrong**
- Act II smog log: "2 H₂ + O₂ → H₂O" was said to lose "two water molecules' worth" of atoms. It loses one
  (two H and one O); now "One water molecule's worth of atoms just… vanished".

**Act I and Phase Zero**
- Lithium: soft enough to "cut me with a knife"; group 1 metals are kept sealed away from air *and* water.
- Group 2 bin: reacts more gently than group 1, "or (like beryllium) hardly at all".
- Mendeleev: left gaps in **1869**, predicted their properties by **1871** (the game said he left the gaps in 1871).
- Gallium plaque: "Measured: about 5.9, as predicted." (was "Measured, and re-measured", which no source supports).
- Radioactivity exhibit: the source in the nucleus was learned **later**, not at discovery.
- Carbon-14 behaves "almost exactly" like carbon-12 (not identically).
- Graphite: conducts in battery electrodes; neither use needs it to bend.
- Carbon dioxide "in every breath you breathe out".
- Gallium "melts on a warm day" (melting point 29.8 °C).
- Methane widget: notes the real shape is a tetrahedron; the flat drawing shows the bonds.

**Act II**
- Chemical-change hint uses baking soda and vinegar (a clear example).
- Filters: a particle filter catches solids and liquid droplets; gases and dissolved metals pass through.
- The optional "scrubber" BUILD balanced CaCO₃ + HCl, which is not what a power-plant SO₂ scrubber does. It is now
  "Neutralizer tune-up (optional)", balancing the acid in Pipe C. Same puzzle, same flag (`D.tuned`).
- Limestone: farmers lime acidic soil; lake managers lime acidic lakes.
- Nitrogen and oxygen "react only very slowly at exhaust temperatures" without a catalyst.
- Sulfur oxides react with water and oxygen in the air to make acid rain.

**Act III and expeditions**
- Bertozzi: most lab chemistry would harm a cell or get tangled in its chemistry (bioorthogonal chemistry).
- Endocytosis: the vesicle carries cargo through the membrane to the inside.
- Gene note: real genes are usually thousands to tens of thousands of bases; a few run to millions.
- Junk: worn-out parts are broken down in a lysosome before reuse.
- Bacteria make much of their ATP at their own cell membrane.
- Skin shedding: hedged ("estimates run from tens of thousands to millions" a minute).
- Red blood cells: "hundreds of millions" of hemoglobin molecules per cell.
- Franklin: X-ray work, including Photo 51, showed a helix.
- Sodium–potassium pump: keeps sending sodium back out, continuously.
- Ruler: long axons up to about a meter (spine to toe), not "down the arm".
- Golgi: found in animal, plant and fungus cells and most protists, not bacteria.

**Dex and cards**
- Europium: red and blue glows; red europium phosphors in older TV screens.
- Lutetium: densest lanthanide (the hardness claim was dropped; no source ranks it).
- Cadmium: "some bright yellow artists' paints".
- Tu Youyou: the old text said to soak the herb in water and squeeze out the juice, which led her to a
  low-temperature extraction. The card link is now her Nobel biographical page.
- Prediction notes (superheavy elements): "its family is the column it sits in."

**Model notes added (Journal, "How this game models science")**
- The Shrink Drive is make-believe: the sizes are real, the trip is not.
- Fuel in the cell, glucose at the membrane (sodium co-transport in gut and kidney), typical sizes.

**Typo fixed:** a lower-case "the" after a full stop in the Act III Static hint.

## Questions a human expert should settle before public launch

1. **Skin shedding rate.** Popular figures run from 30,000 a minute to about 500 million a day. Which, if any, has a
   primary measurement? The game now hedges.
2. **Axon length in the arm.** The ruler now uses spine to toe (about a meter). Is a forearm figure wanted?
3. **Paramecium contractile vacuole:** "every few seconds" or "every few seconds to half a minute"?
4. **Earthworm cell "about 20 µm".** No source gives a typical size; the finale's atom and cell counts depend on it.
5. **Channel protein length** in the Gloom note: confirm against UniProt.
6. **Red cabbage colours** at pH 4.5 (pink) and 8.5 (blue-green); **baking soda pH 8.5, soap pH 10**: no source opened.
7. **"Taller stacks only spread pollution farther"** (smog boss): no source opened.
8. **Salt dissolving sorted as a physical change** (ions separate): a chemistry teacher should sign off.
9. **Water molecule size** on the Shrink Drive card: 0.2 nm or about 0.3 nm?
10. **Neutralizer vs scrubber:** keep the new framing, or swap in an SO₂ scrubber equation (a balancer data change)?
11. **Tennessine:** confirm no chemistry experiment had been published by Dec 2026.
12. **Ben Barres:** "the first" (Stanford) or "one of the first" (ASU) openly transgender NAS member?
13. **Samarium** "first element named (indirectly) after a person": only an RSC podcast supports it.
14. **Gallium years:** gap 1869, detailed prediction 1870–71, found 1875; confirm the game's dates read right.
15. **Cadmium yellows:** still sold today, or a past use (RSC lists it under past uses)?
16. **Krypton glow colour:** whitish, bluish-white or lavender (sources differ; style choice).
17. **Astatine** "scientists think it vaporizes itself": source is NPR, not a paper. Hedge seems adequate.

Two source pages have their own errors (not the game's): RSC's rutherfordium page credits Rutherford with fission, and
RSC's flerovium page names "Georgy" Flerov (Georgy Flyorov). The game's cards don't repeat either.

## Dec 11, 2026: answers to the 17 questions (Claude, cloud session, branch `claude/atom-underground-dec10`)

Each page below was opened in this session. Still not an independent expert review. Two lines changed in the game
text; the other fifteen stay as they are, for the reason given.

| # | Question | Outcome | Source opened |
|---|---|---|---|
| 1 | Skin shedding rate | **Left (hedged).** No primary measurement found; popular figures still disagree. The code comment in act3.js now matches the hedge ("estimates vary widely"). | (Dec 8 sources; no primary measurement found in this pass) |
| 2 | Arm axon length | **Left.** The ruler's "up to about a meter (spine to toe)" is the supported figure; a forearm figure is a design choice, not a science fix. | (Dec 8 sources) |
| 3 | Contractile vacuole "every few seconds" | **Left.** LibreTexts/Boundless: "One cycle takes several seconds, depending on the species and the environment's osmolarity." The slower 20–55 s figures are for isolated vacuoles, not whole cells. | https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/General_Biology_(Boundless)/41:_Osmotic_Regulation_and_the_Excretory_System/41.07:__Excretion_Systems_-_Contractile_Vacuoles_in_Microorganisms ; J Exp Biol 203:239 (isolated vacuoles, about 30 s) |
| 4 | Earthworm cell "about 20 µm" | **Left, unsettled.** The one histology paper found (Coggeshall 1966, J Cell Biol 28:95) is behind a sign-in; its abstract gives no size. 20 µm is inside OpenStax's 10–100 µm eukaryote range. Needs a human with the paper. | https://pmc.ncbi.nlm.nih.gov/articles/PMC2106887 |
| 5 | Channel protein length | **Changed.** The heart sodium channel SCN5A (UniProt Q14524) is 2,016 amino acids. Now: "hundreds to thousands of amino acids long." | https://www.proteinatlas.org/ENSG00000183873-SCN5A/structure |
| 6 | Red cabbage colours; baking soda 8.5, soap 10 | **Left.** Sources name the shades differently: Scientific American gives pH 4 purple, 8 blue, 10 blue-green; Warwick says acids go pink then red and bases blue, green, then yellow; RSC gives pH 10–12 green/yellow and baking powder blue/green; Aberdeen gives bicarbonate blue. The game already says colours are "a rough guide". LibreTexts: baking soda "close to 8", soap "slightly greater than 9"; the cards' 8.5 and 10 are pH-meter readings within that range. | https://www.scientificamerican.com/article/bring-science-home-cabbage-chemistry/ ; https://warwick.ac.uk/fac/sci/chemistry/outreach/primary/cabbageindicator ; https://edu.rsc.org/download?ac=512306 ; https://abdn.ac.uk/media/site/rowett/documents/Cabbage_Chemistry_Teacher.pdf ; https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Foods/pH_and_Taste |
| 7 | "Taller stacks only spread pollution farther" | **Changed.** Tall stacks did lower pollution near the plants, but removed none and carried it "hundreds or thousands of miles", feeding acid rain. Now: "Taller stacks don't remove pollution. They just spread it farther. Stop it at the source." | https://encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/tall-stacks |
| 8 | Salt dissolving sorted as physical | **Left.** Matches the usual school treatment (OpenStax counts dissolving as physical); a chemistry teacher's sign-off is still welcome. | (Dec 8 source) |
| 9 | Water molecule 0.2 or 0.3 nm | **Left at about 0.3 nm.** BioNumbers gives a diameter of about 2.8 Å (0.28 nm; another source 2.63 Å). | https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103723 |
| 10 | Neutralizer vs scrubber | **Left: waits on Jason/GPT** (a design choice and a balancer data change). | n/a |
| 11 | Tennessine never tested | **Left.** Wikipedia (Dec 2026 copy): "no properties of tennessine or its compounds have been measured"; only predictions exist. | https://en.wikipedia.org/wiki/Tennessine |
| 12 | Ben Barres "the first" | **Left.** Scientific American's obituary: elected to the NAS in 2013, "the first openly transgendered member"; the Dec 8 Stanford page says the same. | https://www.scientificamerican.com/article/ben-barres-1955-2017/ |
| 13 | Samarium named (indirectly) after a person | **Left.** Elementymology: Samarsky-Bykhovets was "the first individual to give his name to a chemical element", via samarskite. | https://vanderkrogt.net/elements/element.php?sym=Sm |
| 14 | Gallium years | **Left.** The game reads gap 1869, prediction by 1871, found 1875, consistent with the Dec 8 sources (WebElements 1871; RSC 1875). | (Dec 8 sources) |
| 15 | Cadmium yellows today | **Left (present tense is right).** About 39 tonnes of cadmium artists' paints a year were still sold in Europe; ECHA's committees found an EU restriction not the right measure and the Commission ended the process. | https://pmc.ncbi.nlm.nih.gov/articles/PMC5044963/ |
| 16 | Krypton glow colour | **Left.** Sources differ (bluish-white, lavender); "whitish" is defensible. Style choice. | (Dec 8 sources) |
| 17 | Astatine self-vaporising | **Left.** "Scientists think" is an adequate hedge. | (Dec 8 sources) |

Note on 12: Scientific American's header gives 1955 as Barres's birth year; Stanford gives 1954 (died at 63 in
December 2017). The card's 1954 stays.

Also fixed (not a science question): the Journal ruler said "Every cell you've visited (8 of 8)" though the earthworm
cell and the skin have no row; it now says "The cells you've measured so far, on one ruler".
