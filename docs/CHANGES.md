# Deliberate design changes and decisions (October 2026 campaign build)

Choices made while building the campaign where the pitch left room, or where existing behavior changed.
Nothing here resets existing players: old saves load, keep everything, and continue (tests/act1.js continues a
real Oct 16 save; tests/regress.js covers the save repairs).

## Story
1. **The Living Layer's host is one cell of an earthworm in the station garden.** The pitch asks for "an existing
   animal cell" tied to the damaged garden. An earthworm is an animal, belongs in a garden, and keeps soil healthy,
   so saving its cell connects to the garden recovering. It is not a new cast member and does not touch the open
   "but…" question.
2. **The Carbon Gate stands at the edge of the Reaction Wastes** (travel list shows it under Act 2). That keeps
   Carolyn Bertozzi's card in the Reaction Wastes group, as in the pitch's card table, while the gate still
   introduces the Living Layer.
3. **Entering the cell reuses the Shrink Drive**, run "the other way" on Bro's grow pad (atom → molecule → protein →
   inside the cell), so the transition is the established one, not a new device.
4. **The Gloom Alliance members each sabotage one system**: Fog jams membrane transport, Static scrambles the gene
   message at the nuclear pore, Junk buries the mitochondria. The final boss is the **Gloom Machine**, built from
   Drab's stamper and Smog's stacks (the Squish Cosmos "mecha" art). All villains are defeated and shrunk back out
   of the garden. None is redeemed.
5. **Drab's two appearances are one scheme**: the Tag Town outpost was a branch office; the Gray Factory is where
   the stamps, fake scans and wrong jobs are produced. He only falsifies labels and readings.
6. **The ending is saved together with the final win**, so closing the game during the zoom-out or credits never
   loses it; arriving home later plays the homecoming.

## Play
7. **After the finale the station pad becomes a travel beacon** to every visited area, and the Carbon Gate gains
   two optional expeditions (plant cell, soil bacterium).
8. **The station garden's flowers stay gray until the finale** (before, they turned bright as soon as the Captain
   left, which could never be seen). After the finale they are bright and an earthworm is in the soil.
9. **Coordinated repairs in the last fight are order-dependent**: trying a step before what it needs (for example,
   copying a gene before there is ATP) explains the dependency instead of failing silently.
10. **Wrong answers explain, then let you try again**; boss phases and encounter progress are kept on a retry.

## Collection
11. **18 guaranteed story friends** (the six Phase Zero friends plus He, Ar, Ga, Mg, Cu, Fe, N, S, Ca, Pt, P, K).
    Oxygen stays optional in Phase Zero but is always available at the well.
12. **75 elements come from discovery sparkles** with common / rare / ultra-rare tiers per area (4 % ultra, 20 %
    rare). **26 lab records (93–118) are printed at the Hologram Lab** for 5 tokens; a repeat refunds 2. Rarity is
    labeled as a game setting everywhere, never as abundance.
13. **The wish pool now works for every friend**, not only the original six.
14. **The Dex shows all 118** with where-to-look hints, a story-friends view and the periodic table. The Journal
    gains a **Cell Atlas** filled in by repairing cell parts.

## Interface and text
15. **The Menu's tabs wrap onto a second row** instead of scrolling sideways, so Settings is always visible on small
    phones.
16. **The DNA copying puzzle shows three-base groups that wrap**, so it fits small phones at any text size.
17. **The codon chart spells out amino-acid names** (Met: methionine, and so on).
18. **The save preview** now says how many of the 118 elements were met and which act and place the save is in
    (it used to say "of 6 element friends" and "Mission complete").
19. **The title screen shows a build id** (date + source commit).

## Science wording changes
20. **Marie Maynard Daly's card** now says she "is believed to be the first Black American woman" to earn a
    chemistry PhD, matching Columbia University's own wording.
21. **Percy Julian's card** unlocks at the soybean notebook (its old unlock text named the catalyst lab).
22. **Ernest Everett Just's card** unlocks when Fog is cleared from the membrane; Tu Youyou's and Alan Turing's
    unlock at their own exhibits on the plant expedition. Unlock texts were updated to match.
