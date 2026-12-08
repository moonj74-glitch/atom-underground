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
