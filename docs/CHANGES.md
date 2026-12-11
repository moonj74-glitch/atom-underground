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

# October 29 integrated build (2026-10-29-cae8570)

New implementation of requirements accepted in review (AUv34). It is not a byte copy of any earlier repaired package.

## Saving and recovery
23. **Saving checks the whole game first.** An invalid or unserializable game is refused before either save slot is
    touched. Only a readable, valid primary save is copied into the backup slot, so a damaged primary can't replace a
    usable backup, and a read error is never treated as "no save". A failed write keeps the previous "last saved" time;
    progress in memory is never rolled back.
24. **"Recovered" is only said after the repaired game was saved and read back.** Otherwise the player is told it isn't
    confirmed yet. Late notices are dropped if the player, the loaded game or (for copying) the screen has changed.
25. **Switch player stays put when the save fails**, so nothing unsaved is lost by leaving.
26. **Copying a Save Code is honest**: a refused copy (including `execCommand` returning false or throwing) shows
    manual-copy guidance instead of "copied", and a copy that finishes after the screen or player changed does nothing.
27. **A solved activity can't be closed halfway through its success message**, so its timer never closes a different screen.

## Cell explorer badge (25 Discovery Tokens)
28. The direct completion and loading a game use the same rules. A completion made in this session is paid once.
    A receipt without the badge gets the badge back (no tokens). A badge without a receipt, or any odd non-true/false
    value, is left as it is. An unpaid record found when a game is loaded is **not** paid automatically (it could be an
    interrupted save or an imported or edited one); the player is told to play any expedition console again, and that
    new completion pays once.

## Science text
29. STOP ends translation and is not part of the protein; the gene activity is labelled a teaching fragment of the
    template strand (3′→5′); no text says all DNA stays in the nucleus; pH 7 is "neutral for water at about 25 °C";
    lab-made elements come from nuclear reactions and half-life belongs to each isotope; indium tin oxide,
    neodymium-iron-boron magnets, curium-244 as an alpha-particle source, fluorine "a highly reactive nonmetal";
    the disputed gallium re-measure story was removed.

## Build and tests
30. `build.py` stops if a source module is missing or not registered. Every test exits nonzero on a failed check, and
    `tests/all.sh` finishes its summary and exits nonzero if any suite failed (`tests/runner.sh` proves both).

## Held
31. **The Adventure log is not in this build.** Its work is kept in commit `0457a95` and on branch `adventure-log`,
    pending a decision.

# October 31 improvements (build 2026-10-31-12f2a4d)

Asked for on Oct 31: improve the game, its graphics and its content as far as possible. Nothing in the story or the
rules above changed; the Adventure log is still held (item 31).

## Graphics and feel
32. **Every area has its own floor texture** (cobbles, crystals, pebbles, metal plates, grass and puddles, oil stains
    that clear after Smog, cell granules) and **light**: caves darken toward the edges, and fires, consoles, crystals,
    sparkles and the Gloom Machine glow. Floors darken where they meet a wall, water has a bright edge, wall faces show
    brick courses, people have soft shadows, squishes blink, and the Captain has two walking poses.
33. **Ambient particles** per area: dust, drifting smog that turns into fireflies once Smog is beaten, vesicles in the
    cell, bubbles in the bacterium, petals in the recovered garden. Reduce motion turns all of it off.
34. **The dodge arena** has a dark backdrop in the current area's colors instead of plain black (hazards read as before).
35. **Confetti** behind new friends, new Luminary cards and family badges (hidden with Reduce motion).
36. Speed: still tiles are drawn once per map and only moving tiles are redrawn; light is drawn on the small pixel
    canvas. Frame cost stays close to the Oct 29 build.

## New things to do
37. **Family badges**: meet every element of one family (alkali metals, halogens, noble gases, …) for its badge. The
    Journal shows badges and how far along each family is.
38. **18 new friend chats** in the Dex, so every story friend has someone to talk to.
39. **Hologram sims** (after the finale, ask Bro): replay Drab, Smog or the Gloom Machine. The villains stay defeated;
    first win of each: a badge and 20 Discovery Tokens.
40. **Element quiz** (Dex): ten questions about elements you've met; a perfect round earns a badge.
41. **Offline play**: after one visit with internet, the game opens without it on that device (`sw.js` in the deploy
    folder). When online, the newest build always loads. Saves are untouched.

## Tests
42. New suites: `families.js`, `sims.js`, `offline.js` (served over http from a local server), `quiz.js`; `devices.js`
    now also checks the family card, the quiz and the sim list on small and large screens (17 screens).

# November 1 improvements (build 2026-11-01-501113c)

Asked for on Oct 31: keep improving the graphics, the story and the characters. The story itself is unchanged
(villains defeated, not redeemed; the Captain never speaks; no crossover cast invented); the Adventure log is still held.

## Graphics
43. **The crew's map sprites match their portraits**: Dad's olive cap, glasses, white beard and guitar on his back; Mom's
    radio headset with its pink mic and her star-print top; Bro's thick glasses and wrench; the lightning bolt on the
    Captain's shirt and pink headphones from every side.
44. **Villains on the map get their own sprites** after their portraits: the Grayout Eraser (pink block, blue GRAYOUT
    sleeve), Fog (a scowling cloud that drifts), Static (a TV with antennae, its screen flickering) and Junk (a dented box
    with a satellite dish and papers).
45. **Element squishes shown with their symbol** carry a small family feature (noble-gas halo, alkali curl, metal shine,
    halogen wisp, …). Never on a disguised, tagged squish, so no identification puzzle is given away.
46. **Idle moments**: stand still for a few seconds and Dad strums a little note while the Cuddle Fox sends up a heart.

## Story and characters
47. **17 campfire talks**: each rest plays the next crew conversation that fits where the story is, once each, with the
    running jokes (Bro's one slide, the sandwich, "I'd know that smell anywhere") and lines from friends who have joined.
    The Journal keeps the talks heard so far, to read again.
48. **After the ending**, Mom, Dad and the Cuddle Fox at the station have new things to say (they used to repeat their
    pre-mission lines), and the fox digs up Bro's lost first slide ("ATOMS: they're small.") for a badge.
49. **Dad takes requests**: any of the 7 public-domain pieces, from a campfire once travel is open and from Dad at the
    station after the ending. The Music setting is not changed.

## More of the same (later on Nov 1)
51. **Mom's radio marker** (mint border, ◉) shows wherever she talks from the station, not only in Tag Town; Bro's too,
    except where he stands with you.
52. **Portraits come alive**: a new speaker's portrait bounces in, and element squishes change expression with what they
    say (open mouth for "!", an "o" for "?", flat for a trailing "…").
53. **A VS splash** when a villain fight starts: the Captain and the villain slide in with a big VS (also in hologram sims).
54. **Footstep dust** on dusty ground, and **element symbols drift** behind the title screen.
55. **Defeated, not redeemed**: after their fights, Drab's crate ("DEFINITELY NOT DIRECTOR DRAB") in the factory's Lost and
    Found and Smog's own particle filter in the refinery grumble when you talk to them, a different line each visit.
56. **Homecoming**: Dad's "campfire song? I've been saving one" now plays it (Beethoven's Ode to Joy), and Hydrogen, Sodium
    and Neon visit the recovered garden afterwards.
57. The edge darkening is drawn once per darkness level; frame cost is back near the Oct 29 build.

## Tests
50. New `tests/crew.js` (campfire talks through real rests, their windows and friend lines, the Journal replay, the station
    crew after the ending, the fox's find, a song request that really plays, the grumbling crate and filter, the garden visitors); `devices.js` also checks Dad's
    song list.

# November 1, later (build 2026-11-01-35d76b5)

58. **A beaten villain shakes, flashes and shrinks away** over the map as its defeat scene starts (an overlay; the
    encounter ends on time underneath; not when leaving a hologram sim).
59. **The world answers back**: every decorative tile in every area (rocks, crates of blank tags, machines, pipes, reeds,
    polluted water, smokestacks, barriers, Drab's office door) has a line when you press A, and the line changes once
    the area is won.
60. **A friend walks with you**: in the Dex, any element you've met can "Walk with me". It follows behind Dad (saved as
    its atomic number) and says something in a speech bubble when you arrive somewhere, in its own voice for story
    friends and by family for everyone else.
61. **Four new outfits**: lab coat, top hat, star cape and a space helmet (a Squish Cosmos classic), 80–150 tokens.

# November 1, evening (build 2026-11-01-74600d3)

62. **Captain's log** at the top of the Journal: time played, steps walked, elements met, shinies, villains beaten,
    campfire rests and talks, wishes, badges, tokens. Steps are counted in flags.steps (capped at 999,999).
63. Fix: the **Playtest tab** (and its "Copy notes" text) still said "Element friends: N of 6" and judged the mission by
    the Phase Zero boss; it now counts all 118 elements and the 18 story friends and says where the game is.
64. **Bro's dodge marathon** (in the hologram sims): dodge waves that chain and speed up; five hits end the run, even in
    No-damage mode; the best run is kept (flags.marathonBest) and reaching wave 10 earns a badge.
65. **The title screen** shows Mom, Dad and Bro under the Captain, the Cuddle Fox and Sodium.

# November 1, night (build 2026-11-01-2f46f87)

66. **Eight more campfire talks** (25 in all) for the middles of the acts and the expeditions: the isotope twins, market
    day, "atoms are never lost, they rearrange", Calcium at Acid Springs, the nucleus library, the powerhouse nickname,
    the plant cell and the bacterium.
67. **Mom checks in over the radio** if the Captain stands still for 90 s (a toast, at most once every 4 minutes, never at
    the station).
68. **Notes rise from Dad** while he plays at a campfire rest; a **shiny walking friend twinkles**.
69. **Faint fibres** run across the cell floors (texture only); the **encounter portrait floats** gently.
70. **Sounds** for the VS splash (an impact) and a beaten villain shrinking away (a sparkle).
71. **Dex periodic table**: elements of a completed family get a gold outline.

# November 1, late night (first in build 2026-11-01-9194294)

72. **Postcards** in the Journal: after each victory (Tag Town, the Gray Factory, the marsh, the Cell Center, both
    expeditions, home) a pixel snapshot of that place as it looks now, with the Captain, Dad and the Cuddle Fox posing
    on open floor, and a note from one of the crew.
73. **Credits**: "Your adventure" (steps, minutes, elements met, campfire talks) and a special thanks to the earthworm
    and Bro's one slide.
74. **Fixes from an independent code review**: leaving the dodge marathon mid-run still records it; the next wave waits
    while Settings is open; the run-over screen shows no hits left; the idle timer restarts after menus, so Mom's
    check-in can't fire the instant a long menu visit ends; the walking friend's bubble only on a real change of map;
    Dad faces left; postcards draw the Captain in the chosen look. The unused Phase Zero friend list was removed.

# November 1–2 (build 2026-11-01-9194294)

75. **Three side quests**, one per act, open after that act's villain: the color stamp (a Tag Town painter; Drab put it
    in his factory's Lost and Found), the lily pad (a worried frog in the marsh; it floated to the springs) and the cargo
    tag (a vesicle courier at the membrane; lost near the powerhouse). Ask → find the gold sparkle in another area →
    bring it back for 15 Discovery Tokens and a badge, once. Quest characters have their own portraits and names; the
    Journal lists the quests. Saved as numbers in flags (qStamp, qLily, qTag: 0 not asked … 3 done).
76. **Postcards include your walking friend**; the Dex marks which friend is walking with you.
77. Fix found by a full run: in the dodge marathon a real hazard hit plus later hits could push the count past five
    ("hits left -1"); hits after a run is over, or outside a dodge, are now ignored.

# November 2 (build 2026-11-01-45ef433)

78. **Dex facts: all 118 checked** (three web-search passes, Nov 2). No fact was found false; nine were reworded to be
    more exact: vanadium, bromine, cadmium, xenon, cesium, mercury, astatine, radium and tennessine
    (`docs/SCIENCE.md`, Dex section).
79. **Quest characters get a look of their own**: the Tag Town painter's beret and paint dabs, the frog's eyes on top,
    the vesicle courier's membrane ring.
80. After the ending, the station's objective line says how many side quests are left.
81. **The party after the ending.** After the homecoming, Mom has a "!" and passes on an invitation: Neon is putting
    the show back on in Tag Town, "A Noble Evening", with the Captain as guest of honor. Tag Square gets bunting and
    glowing paper lanterns; nine friends from all three acts come (Neon hosting), Mom and Bro come in person, and the
    Cuddle Fox wears a party hat. Talking to Neon starts the show (or "Mingle first"): a few words from the guests, Dad
    plays Mozart's fast one, everybody dances under falling confetti, and Bro's group photo saves the "Guest of honor"
    badge, once, plus a new Journal postcard. The guests have their own lines before and after and stay until the
    Captain leaves; the decorations stay for good and the theater sign changes. The villains aren't invited.
    Reduce motion turns off the bouncing, confetti and the photo flash. Saved as flags partyAsk and partyDone.
82. **The villains heard about the party.** After it, Drab's crate and Smog's filter grumble about it the first time you
    talk to them (once each time the game is opened; they weren't invited: defeated, not redeemed), then go back to
    their usual grumbles.
83. **Water**: foam along the banks, darker water in the middle of a pool, and an occasional glint on clean water (the
    marsh only glints once it's cleaned up; none with Reduce motion).

# November 2, later (build 2026-11-01-e41eacb)

84. **Emotes**: every few seconds someone in view shows a little feeling above their head: hearts, notes and sparkles
    from happy squishes, a sweat drop from gray-tagged or worried ones, an angry mark from a villain who is waiting for
    the Captain, "…" from Drab's crate and Smog's filter. Never during dialogue; decoration only.
85. **Act title cards**: the first arrival in each act's first area shows a banner naming the act and its villain
    (Act I, the Element Underground; Act II, the Reaction Wastes; Act III, the Living Layer). It takes no taps; the
    arrival talk runs underneath.
86. **The color stamp's payoff**: once that side quest is done, Tag Town's crystals wear the painter's polka dots.
87. **Credits**: a pixel cast line-up: the crew, every story friend met, and the villains in their own row.
88. **The Cuddle Fox naps** (z z z) after half a minute of standing still.
89. **After the ending, 15 friends hang out where the Captain met them**, each with a line about the place (not while
    they're at the party, and never the friend walking with the Captain).
90. **Fixes from an independent review of the party**: Mom and Bro keep their own look there; no radio styling on
    their lines and no radio check-in while they're there in person; no speech bubble over a walking friend who has
    joined the crowd; the villains' party grumble starts fresh for each player; Mom's hints point to her news and to
    Neon; the theater door has a note during the party and Neon's every-night line after it; the dance only bounces
    in Tag Town.
91. **A party hat for the guest of honor**: Neon gives the Captain the party hat (worn straight away unless the Captain
    is already wearing something). An outfit given as a reward now says "New outfit" instead of "Badge unlocked".
92. **Organelles join up**: neighbouring organelle tiles draw as one body with a membrane round the outside;
    mitochondria (the powerhouse rings) become a continuous band with folded inner membranes, and chloroplasts get
    little stacks (grana).
93. **Journal section links**: a row of links at the top jumps to each section (it had grown to about eight phone
    screens after the campaign).
94. **Fixes from a second independent review**: Chlorine's hangout stood on the only tile the factory gate can be
    used from, which after the ending blocked Bro's workshop and the freight lift (moved; the test now checks every
    console, sign, door and gate stays usable); several news toasts in a row are shown as one, so none hides another;
    the first map after the party no longer leaves out a friend; choosing a hangout friend in the Dex updates the map at
    once; the act title card sits under the dialogue box; Copper and Iron hang out where they were met. The act card
    also stacks its villain faces under the text on narrow screens.

# November 2, evening (build 2026-11-01-f1fa482)

95. **The crew notice the Captain's outfit**: after the ending, Mom, Dad and Bro each have a line for every one of the
    eight outfits, once per outfit each time the game is opened.
96. **Residents after the ending**: Tag Town's three residents, the marsh frog, the Works' worker and the cell itself
    each have a word about the whole journey.
97. **The story's frame**: a Prologue card when a new game starts ("The Station Garden", with Drab and Smog) and an
    Epilogue card at the homecoming ("Back at Full Size", with the crew), in the same style as the act title cards.
98. **A fourth hologram sim: the Grayout Eraser.** Bro's list now replays every boss; the first win earns its badge
    and 20 Discovery Tokens, once, and never changes the story.
99. **A new level: the Red Blood Cell Expedition**, a third Carbon Gate beacon after the ending: a human red blood cell
    from a drop of Dad's blood (he pricked his finger on a guitar string). Hemoglobin packed in everywhere (each with its
    four irons), a soft membrane and no wall. Two activities: what a mature red blood cell keeps and has given up (no
    nucleus, no mitochondria, no DNA, unlike a bacterium, which has DNA), and where it picks up and drops off oxygen.
    An information console, Iron ("every hemoglobin has four of me") and a hemoglobin resident. 15 tokens and a badge;
    a Cell Atlas card and a postcard from Dad. The Cell explorer badge still needs only the plant cell and the
    bacterium.
100. **Campfire talk 26, "Dad's finger"**, after the red blood cell expedition.
101. **A new level: the Muscle Fiber Expedition**, a fourth Carbon Gate beacon: inside Dad's strumming arm (he can't
     feel a thing; Mom asks him not to strum). Striped myofibrils, mitochondria between them, several nuclei. Two
     activities: muscle fiber, red blood cell or both, and what makes a fiber contract (calcium ions released inside it;
     filaments pulling with ATP). An information console, Calcium ("telling muscles when to squeeze"), a myosin. 15
     tokens and a badge; a Cell Atlas card, a postcard from Mom, campfire talk 27 ("Strong arm").
102. **Fixes from a third independent review**: a mature red blood cell has no ribosomes either (the checklist, the
     information console, the Cell Atlas and the bacterium lines no longer say every cell has them); Bro's homecoming
     line and Mom's hints name all four beacons; the Cell explorer recovery message names the consoles that confirm it;
     panel titles keep clear of the close button on narrow phones.

# November 2, night (build 2026-11-01-a7bcaac)

103. **A new level: the Nerve Cell Expedition**, a fifth Carbon Gate beacon: the nerve cell that tells Mom's
     radio-button finger to press (its cell body near her spine, its axon down her arm to a muscle fiber; the Shrink
     Drive skips most of the axon). A cell body with its nucleus, an axon wrapped in myelin with gaps, and a terminal
     across a tiny gap from the muscle fiber; a signal flashes from gap to gap down the axon. Two activities: put a
     nerve signal in order (in one patch sodium rushes in, then potassium flows out to reset it; meanwhile the signal
     has moved on; at the end chemical messengers cross the gap) and how the signal crosses the gap to the muscle. Sodium and Potassium in their own voices, a chemical messenger. 15 tokens
     and a badge; a Cell Atlas card, a postcard from Bro, campfire talk 28 ("Pressing buttons").
104. **The family tour badge**: finishing all three family trips (Dad's blood, Dad's muscle, Mom's nerve) earns it,
     saved with the last trip's badge. The Captain's log counts expeditions finished, of 5.
105. The expedition beacons mark the trips already finished.
106. **Fixes from a fourth independent review**: the nerve cell's anatomy (its cell body was in the fingertip) and the
     order puzzle's wording (it implied the signal waits for potassium) were corrected before release; the signal's
     glow now sits under the characters.
107. **Journal: Goals after the story.** Eight goals (the party, side quests, expeditions, hologram sims, Luminary cards,
     element families, elements met, campfire talks) with what's done, what's left and where to look; a Goals link at
     the top of the Journal. No new rewards.
108. **Story fix: where the villains went.** At the end of Act III Bro sends all five villains back to full size, very
     far from the garden, but afterwards Drab still talked from his crate and Smog from his filter. Now, after the Gloom
     Machine, the crate and the filter are empty and grumpy letters from far away turn up in them; before it, they still
     grumble from inside. The credits add "Where are they now?" (still defeated, still grumpy).
109. Fix found by a full run: the nerve level's gap tile had lost its line, so not every solid tile had something to
     say (tests/crew.js). The build with that slip (c68c341) was not delivered.

# November 2, late (build 2026-11-01-d3f70c5)

110. After the ending, the station objective counts the side quests and expeditions left and points to Journal → Goals.
111. **A new level: the Cheek Cell Expedition** (a sixth Carbon Gate beacon): Bro swabs the inside of his cheek, puts it
     on a microscope slide and adds a drop of blue stain ("CELLS: they're also small"). A flat, pale blue cell with a
     dark blue nucleus, mitochondria and no wall. Two activities: cheek cell, plant cell or both, and why the stain (it
     clings to DNA, so the nucleus shows up dark). An information console, a drop of stain and some mouth bacteria. 15
     tokens and a badge; a Cell Atlas card, a postcard, campfire talk 29 ("Two slides", once the fox has dug up Bro's
     first slide). The family tour badge now takes all four family trips (Dad's blood and muscle, Mom's nerve, Bro's
     cheek); a save that already had it from the three-trip version still hears "all four" at the end.
112. **Fixes from a fifth independent review**, made before release: the cheek trip's slide jokes no longer contradict
     the fox's find; two hints no longer say every plant and animal cell has a nucleus or that only plants have walls;
     the station objective says "You've done it all" when nothing is left; the cheek cell gets a size on the Shrink
     Drive screen.

# November 2, later still (build 2026-11-01-94c5bc6)

113. **A trophy wall at the station**: four picture frames on the wall between the flowerbeds fill in as mementos are
     earned (Bro's first slide, the party photo, Bro's cheek slide, the family tour); facing one and pressing A reads it.
114. **"How this game models science"** gains four notes on where the new levels simplify: mammals' red blood cells lose
     their nucleus but birds', reptiles', amphibians' and fish's keep it; the muscle level shows skeletal muscle (heart
     and smooth muscle are built differently); real nerve signals involve more channels, and a few connections pass
     the signal electrically; expedition maps are squeezed to fit a screen.

# November 2, late night (build 2026-11-01-831e6cf)

115. **A new robustness test, tests/monkey.js**: seeded random play on every map, in a game halfway through and in a
     finished one (arrow keys, A and B, random taps on whatever buttons and choices appear), failing on any page or
     console error. It found none.
116. **Title screen**: each player's button shows where that game is ("Campaign finished • 19 of 118 elements"), so a
     returning player, or brothers and sisters sharing a device, can see at a glance. Not shown for PIN-locked players.

# November 2, very late (build 2026-11-01-4c8b617)

117. **Bro's element of the day**: after the ending, Bro's hologram panel shows one element per calendar day (its Dex
     fact, and whether the Captain has met it), a reason to come back tomorrow. All 118 come up in 118 days. Nothing
     is saved.
118. **docs/PLAYTEST.md**: a short guide for the real-device playtest (device checks, watching Penny play, jumping to
     the newest content with a ready-made Save Code, the science review, reporting a problem).
119. **Fixes from a sixth independent review**: Bro's station menu keeps three choices so it fits the smallest phone at
     extra-large text; "every hydrogen atom has 1 proton" (was "1 protons", also in the Dex); the title's progress line
     reads the save the game would load and shows nothing for a save locked with a PIN; the monkey test also opens the
     Menu and Mom's radio and seeds the game's random numbers; the playtest guide says where the ready-made save starts.

# November 2, past midnight (build 2026-11-01-a20c987)

120. **The party encore**: after the party, the Tag Town theater door offers "Encore!". The guests, Mom and Bro come
     back to Tag Square, Dad plays again, everyone dances and Bro takes another photo. Nothing new is saved or paid
     (no second badge, hat or postcard). Tested in tests/party.js.
121. **Graphics: floors for the four family trips.** A red blood cell's floor is speckled with hemoglobin (and nothing
     else), a muscle fiber's is striped in step with its myofibrils, a nerve cell's has faint filaments running along
     the axon, and the cheek cell gets the granules and fibres the other cells have. Texture only.
122. **A new level: the Yeast Cell Expedition** (a seventh Carbon Gate beacon): a yeast cell in Mom's bread dough,
     rising on the station counter. A comparison board (yeast, plant cell or both: both have a nucleus, mitochondria and
     a wall, built from different stuff; only the plant cell makes food from light; yeast takes in sugar and buds), a
     question (why the dough rises: the yeast breaks down sugar and gives off carbon dioxide, and the bubbles are
     trapped in the dough), an information console (a one-celled fungus about the size of a red blood cell, billions in
     a gram of dry yeast, alcohol that bakes away, budding and bud scars) and a bud, with its own nucleus, to walk into
     through a narrow gap. Characters: the bud, a sugar molecule that has made its peace with things, and Carbon.
     Outside the cell, bread dough with slowly swelling bubbles; on its wall, ring-shaped bud scars. A badge, a Cell
     Atlas card, a postcard from Mom, a campfire talk once the bread is baked ("Bread day": fungi are more closely
     related to us than to plants) and a model note (the alcohol, air from kneading, and steam in the oven). It doesn't
     count toward the family tour, which stays the family's own four cells. Goals and the Captain's log count it. Tested
     in tests/yeast.js; the blood, nerve, cheek and flair suites expect the new beacons.
123. **Graphics: Tag Town gets paths and flowers.** Cobbled paths join the Shrink Drive pad to Neon's theater, the old
     Grayout outpost's door, Tag Square and the bridge (gray stones until the Eraser is beaten, then the town's colors),
     and little flowers grow in the grass once the colors are back. Ground only: nothing is blocked, and the postcard
     shows them.
124. **A new level: the Paramecium Expedition** (an eighth beacon): a paramecium in a drop of water from Dad's rain
     barrel in the station garden. A protist, so the beacons now visit plants, animals, a fungus, a bacterium and a
     protist. Its edge is fringed with cilia that beat in waves; two contractile vacuoles fill through star-shaped
     canals and squeeze empty every few seconds; food vacuoles hold swallowed bacteria and algae; a big macronucleus and
     a small micronucleus. A board (what is each part for: food, pumping out water, or DNA), a question (why it keeps
     pumping: pond water seeps in by osmosis, and it would swell and could burst), an information console (about a
     quarter of a millimeter long, a protist, cilia for rowing and feeding, splitting in two), a bacterium keeping clear
     of the oral groove, and Oxygen. A badge, a Cell Atlas card, a postcard from Dad (he named it Pamela), a campfire
     talk ("The rain barrel") and a model note. Not a family trip. Tested in tests/pond.js.
125. **A new level: the Captain's own skin** (a ninth beacon): the family tour missed someone. A tiny patch from the
     back of the Captain's hand, from the bottom layer to the top: flat, dead cells stacked like roof tiles on top (one
     lifting off), cells on their way up filling with keratin, the bottom layer, and a melanocyte with long arms; every
     living cell has a cap of melanin over its nucleus. A new kind of puzzle for the expeditions: put the life of a skin
     cell in order (made at the bottom, pushed up, filled with keratin and flattened, loses its nucleus and dies, flakes
     off). A question (why melanin sits on top of the nucleus: it soaks up much of the sun's ultraviolet light, like an
     umbrella over the DNA; shade and sunscreen still matter), an information console (renewed every few weeks; tens of
     thousands of flakes a minute; melanocytes hand out melanin), a flat dead cell who doesn't mind, a melanin granule,
     and Sulfur (keratin's toughness). The trophy wall's family collage adds the Captain once it's done. A badge, a Cell
     Atlas card, a postcard from Bro, a campfire talk once finished ("Sunscreen") and a model note. Tested in
     tests/skin.js.
126. **Fixes from an eighth independent review**, made before release: the "Bread day" campfire talk waits until the
     yeast trip is finished, and Mom's postcard no longer says the bread is out of the oven; the Cuddle Fox, which
     follows the Captain into the cell, isn't also by the oven; the bud has its own nucleus and a scar-free new wall;
     Mom's postcard shows the bud; the yeast's size is "about 5 to 10 micrometers" (close to a red blood cell's, where
     "a few" made it sound much smaller); the bubbles are puffed up by carbon dioxide (they start as air from kneading),
     and yeast makes about as much alcohol as carbon dioxide; the Cell Atlas's nucleus, mitochondrion and cell-wall
     cards mention fungi (and protists); every dough bubble now swells; Carbon and Oxygen say "molecule" and "atoms".
127. **Test fix.** The full run of the encore build (`cc2672d`) failed once in tests/monkey.js: the random taps reached
     Menu → Save → Switch player, which goes back to the title, and the next map's forced start left the title on
     screen. Not a game bug (Switch player works as designed, and tests/saves.js covers it). The monkey now leaves that
     button alone, as it already did Delete and Replace. That build was not delivered.
128. **Fixes from a ninth independent review**, made before release: the paramecium now sits in pond water with its
     cilia waving out into it (they had pointed into the cell), and the oral groove is a funnel you can see, with the
     bacterium just swept in through it; "The rain barrel" campfire talk waits for the finished trip (it gave away the
     pump answer) and Dad introduces Pamela himself; Bro's lines about the family collage depend on whether the family
     tour is done; the skin cells on their way up are drawn flatter, the melanocyte has long arms, and the map's sides
     are plain skin instead of dead cells; Dad says "tens of thousands" like the console (and "you won't feel a thing");
     fats between the dead cells do the waterproofing; the melanin granule is on its way to a nucleus; the paramecium
     and skin postcards show the cilia and the layers; the family collage picture gets the Captain's swatch; the wall
     the yeast bud shares with its mother counts as the mother's.
129. **The Journal's "Cell sizes" ruler**: every cell the Captain has visited on one ruler from a micrometer to a meter,
     where each step is ten times the one before: a bacterium, a yeast cell, a red blood cell, a leaf cell, a cheek
     cell, a paramecium, a muscle fiber and a nerve cell with its axon. A dashed line marks about the smallest thing you
     can see without a microscope (0.1 mm), and a Sizes link jumps there. Nothing is saved. Tested in tests/yeast.js.
130. **A full run caught a slip in the paramecium fix**: its sign's text was still on the old spot after the map gained
     its ring of pond water (tests/areas.js). Fixed before release; that run was stopped.

# November 5 (build 2026-11-05-0dd16a8)

131. **Every expedition**: finishing the last of the nine Carbon Gate trips (in any order) also earns an "Every
     expedition" badge, in the same save as that trip's own reward, and Bro and Mom celebrate ("That's every beacon!
     Plants, animals, a fungus, a bacterium, a protist… and the Captain."). Tested in tests/skin.js.
132. **A slip caught before release**: the first version of the badge check gave `tripDone` extra arguments, but the
     Journal counts expeditions with `TRIP_IDS.filter(tripDone)`, which passes the list position and the list as those
     arguments, so the station objective said "expeditions (9 left)" with every trip done (tests/cheek.js and
     tests/nerve.js caught it). `tripDone(id)` keeps its single argument; the badge check uses `tripDoneIn`.

# November 5, later (build 2026-11-06-fe0982e)

133. **Graphics: nine beacon lamps at the Carbon Gate.** A row of lamps by the expedition console, dark until the
     beacons come online, then one glowing in each trip's colour for every trip finished (the panel says so). Only a
     picture: nothing stands on them, and Reduce motion stops the glow pulsing. Tested in tests/skin.js.

# November 6 (build 2026-11-06-38f7d97)

134. **A campfire talk, "Nine beacons"** (ct33), once every expedition is finished: Bro has made a chart (every cell had
     a membrane, most had a nucleus, only the leaf had chloroplasts, and the red blood cell gave nearly everything up to
     carry oxygen), Mom sums up what the trips had in common, and the fox falls asleep on the chart. Tested in
     tests/skin.js.

# November 6, later (build 2026-11-06-515dfa31)

135. **Fixes from a tenth independent review**, made before release: a save that finished all nine trips before the
     Every expedition badge existed now gets it when opened (once, saved and announced, like the family badges), so the
     "Nine beacons" talk can open too; when the plant cell or the bacterium is the last trip, the celebration now plays
     after Mom's Explorer line (it was lost under the Explorer toast); the celebration comes after the family tour's
     "That's all four!"; Bro's chart says "four from the family" and Mom says "many of the same small parts". Tested in
     tests/skin.js.

# November 8 (build 2026-11-10-520fc53)

136. **Tap to walk.** On a phone or tablet, tap the map and the Captain walks there on the shortest way round walls and
     people; tap someone or something (a friend, a sign, a console) and the Captain walks up to it, turns to it and
     presses A. A soft ring marks where the walk is going (a brief red cross where nobody can get), and it holds still
     with Reduce motion. A walk never crosses an exit or a Shrink Drive pad unless that is what was tapped, so it never
     travels by accident. The pad, the arrow keys, a dialog or a new map stop it at once; a mouse click works like a
     tap. Settings → Controls says so. Tested in tests/tap.js (real taps on the canvas, iPhone 13 emulation).

# November 11 (AUv44: backup files, a change after the AUv37 checkpoint 24f12fb)

137. **Backup files.** Menu → Save → **Download save backup** asks the browser to download the current player's
     AU1 Save Code as a text file (`Atom-Underground-<name>-<date>-<time>.txt`). Only a code that passes the game's own
     load check is offered; otherwise nothing is downloaded and a message says so. The Save tab explains that each file
     holds one player and should be kept outside the browser, and the message after a download says it was
     *requested* and to check the file is there: a web page can't know whether the file was kept. The title screen
     (**Restore a backup or Save Code**) and the Save tab both have **Choose a backup file**; the file's text goes
     through the same check, preview, PIN pad and Replace question as a pasted code, so choosing a file never adds or
     replaces a player by itself. Damaged, cut-off, empty, non-save and unreadable files are refused with a message;
     a file over 400 KB is refused by its size without being read; the player is unchanged in every case. A slow read
     is dropped if another file was chosen, the code box was edited, the picker was cancelled, the screen changed or
     another player was opened (`viewScope`, so leaving and coming back doesn't revive it). Copying and pasting Save
     Codes, the Save Code format, the PIN rules and saving itself are unchanged. Ported from the separate October 25
     line (`288c21a`), adapted to this build's copy and Switch player handlers and guards; that line's backup-slot
     guard (`cdd4173`) was already covered here by the validated backup rotation in `saveGame`. Tested in
     tests/backup.js (real download and real file selection in fresh browsers).

# November 12 (AUv54: one science correction, a change after the reviewed checkpoint 3629f3b)

138. **Cheek cell size, corrected.** The Shrink Drive screen said "roughly 40 to 60 micrometers across" and the Journal's
     ruler "about 40 to 60 µm across", from weak web sources. The study the ledger cited (PMC3945626, now read) reports
     only group mean diameters of selected intermediate cells from 400 healthy women: 65.84, 77.10, 74.57 and 54.45 µm,
     so it does not support 40–60 µm as a range for every cheek cell. The Shrink Drive screen now says "tens of
     micrometers across (sizes vary)". The ruler keeps a bar, now spanning about 54 to 77 µm, and its text names it as
     one study's group averages, so the row still sits in the right place without presenting averages as a universal
     range. Nothing else changed: no gameplay, rewards, saves or schema. `docs/SCIENCE.md` records the source, scope and
     limits, plus seven bounded source checks of Luminary and space facts (records only).

# November 15 (polish after the cheek-size correction, branch local/au-polish-nov15)

139. **The "A" bubble.** When the Captain stands facing someone or something that does something on A (a friend, a
     sign, a console, a campfire, a bench, a chest, the wish pool, a special door), a small green A bubble shows over
     it; plain walls and scenery that only have a line get none, so the bubble means "something happens here". It
     sits beside the thing when the Captain stands above it, so it never covers the Captain, waits a quarter second
     after a step, hides while walking and in dialogs, and holds still with Reduce motion. Settings → Controls says so.
     Finished from the Nov 8 sketch (`wip/a-prompt`). Tested in tests/prompt.js.
140. **Title screen:** the "Choose a backup file" button is centered like the rest of the title.
141. **Five Dex facts made more exact** after a fourth search-level pass of all 118 (none was false): osmium is the
     densest element *found in nature* (iridium a close second); bismuth's stair-step rainbow crystals form when
     melted bismuth cools, and the colors are a thin surface layer; only *invisible* amounts of astatine have been
     made; yttrium *compounds* made old TV reds; californium is named after the state and the University of
     California. `docs/SCIENCE.md` (Dex section) records the pass and its limits.
142. **Fixes from an eleventh independent review** (of backup files, tap to walk and the A bubble):
     * **A tap walk kept going after a menu, a dialog or a change of player.** It now ends whenever the game leaves the
       map screen (menu, dialog, fight, trip), loads a map, or returns to the title, so closing the menu or reopening a
       player never walks the Captain somewhere (before, a different player could be walked onto the Shrink Drive pad).
       Regression checks in tests/tap.js fail on the old code and pass now.
     * **The A bubble also shows over the mine carts, the crystal crossing and the Gloom Machine**, the three map
       actions that aren't signs or consoles. tests/prompt.js.
     * **Menu → Save → "Load as a new player" saves the current game first**, as Switch player does; if it can't be
       saved, nothing is loaded and a message says so. Before, progress since the last autosave could be lost when a
       backup or code was loaded as a new player from the Save tab. tests/backup.js.
     The review found no bug in the backup-file code itself.
143. **Fixes from a twelfth independent review** (expeditions and everything after the ending):
     * **Missed campfire talks can be heard after the ending.** 19 of the 33 talks belong to a story moment (marked
       `story: true` in src/crew.js) and can't play at a campfire once that moment has passed, so a player who rested
       rarely could never finish the "Campfire talks heard" goal. After the ending, Journal → Campfire talks lists the
       ones this game missed; tapping one plays it and counts it as heard (saved at once). The Journal only says "Rest
       at a campfire" while a campfire can still play something new, and the Goals hint points to the Journal.
       tests/crew.js.
     * **The painter's color stamp no longer blocks the way to the drain pipe** in the Gray Factory. After the ending,
       Drab's crate stands at the top of the one-tile corridor, so the stamp at its other entrance closed the exit until
       it was picked up (and tap to walk found no way). It now lies at (23,10). Checked with a reachability search of
       every map at every quest and party stage; tests/quests.js.
     The review found nothing wrong in the nine expeditions themselves (rewards paid once, reloads between activities
     safe, objectives and hints point at the right consoles).
144. **Small-screen layout fixes** from a layout audit (iPhone SE 320 px, iPhone 13, iPad Mini; normal and Extra large
     text): the HUD's player name no longer shrinks to nothing on a 320 px phone and the Menu button no longer runs off
     the screen at Extra large (the HUD buttons and token count stop growing past a set size; tighter spacing below
     360 px); the Cell sizes ruler's labels no longer overlap at Extra large; on short screens the d-pad buttons are
     44×40 instead of 44×38; the title's Delete button, the Scientists "Read more" links and the volume sliders are
     easier to tap; the Dex view switch fits at Extra large. CSS only (src/style.css).

145. **Windows builds match byte for byte.** `build.py` now writes `index.html` with LF line endings on every system;
     on Windows, Python had been writing CRLF, so `AU_BUILD_ID=<id> py build.py` gave a different hash. The game itself is
     unchanged: on Windows, `AU_BUILD_ID=2026-11-16-ab9fae3` now gives e4a8af50…964ab, the tested build.

# December 5 (branch claude/atom-underground-dec5, a cloud session; nothing merged, deployed or published)

146. **The Oct 25–27 security fixes from `main` are carried into the current line.** GitHub `main` holds four fixes from
     the private security review (GPT/Codex, PRs #1, #3, #4) that the local line (`local/au-polish-nov15`) never got,
     because that line came from the PC copy. Ported by hand, none of `main`'s files copied over newer work:
     * **No request to any other server.** The page no longer loads Google Fonts (#1). To keep the game's look, the
       same three typefaces (Baloo 2, Atkinson Hyperlegible, Space Mono; SIL Open Font License, licenses in
       `src/fonts/`) are now inside `index.html` (Latin letters; anything else falls back to the system font, as
       before). They also work offline from the first visit; `sw.js` no longer has a Google Fonts branch.
       The page sends no referrer.
     * **Security headers** (#3): `src/static/_headers` (copied into the deploy folder) asks Netlify to forbid
       framing, MIME sniffing, the referrer, and camera, microphone and location access. It limits nothing the game
       itself uses.
     * **Save Code input is bounded before it is trimmed or copied** (#4): over 500,000 characters is refused at
       once, then over 400,000 after removing spaces, as before; a non-text value is refused instead of throwing.
       The paste boxes have the same limit.
     * **The build id is written as a JSON string** (#4), so no id can break the page.
     `main`'s fifth change, "keep the last good save in the backup slot" (`claude/vg-au-backup-guard`), was already
     in this line in a stronger form (a save that fails the check is refused outright). Nothing about saves, rewards
     or gameplay changed.
147. **The launch promo is written** (CLAUDE.md "Open items": a promo page like Squish Cosmos's). `node tools/promo.js`
     writes `promo/bandzoogle-promo-snippet.html` (for jasonmoon.org: Bandzoogle → Add feature → HTML code) and
     `promo/atom-underground-promo.html` (the same block as a page). All the art is drawn by the game's own drawing
     code, and the numbers (118 elements, 3 worlds, 9 expeditions, 17 scientist cards, 33 campfire talks) are read
     from the game's data. No script, no outside fonts or images, every style prefixed `.aug-`, Reduce motion honored,
     no mention of Penny. It is **not** in the deploy folder: where it goes and when (launch waits on the playtest and
     the science review) is Jason's call. The credit line says only "Made by Jason Moon."; Squish Cosmos's has a
     dedication, and choosing one here is his.
148. **`tests/unit.js`**: 58 checks in plain Node, with no browser: real game functions loaded through
     `tests/vm-lib.js` (adapted from `main`'s `tests/backup-unit.js`), every kept save fixture, the backup-file round
     trip, the built page, the headers, the reproducible build, the promo and the ChatGPT link. Added to `tests/all.sh`.
149. **The repo names its ChatGPT partner.** `AGENTS.md` (new) and `CLAUDE.md` name the conversation
     "Atom Underground - Work" in the ChatGPT Video Games project; `GPT-CLAUDE-LOG.md` is the shared log.
150. **Science review with the sources opened (Dec 8).** Every science claim in `src/` was checked against the page
     itself (RSC, Britannica, LANL, OpenStax, EPA, NCBI, nobelprize.org), not a search summary. One line was wrong
     (the smog log said "two water molecules' worth" of atoms vanished; it is one) and about 30 were imprecise; all
     were corrected in the text only. The optional Act II "scrubber" BUILD balanced limestone with hydrochloric acid,
     which is not what a power-plant scrubber does, so it is now "Neutralizer tune-up (optional)" for Pipe C's acid:
     same equation, same flag (`D.tuned`), same reward. Four model notes were added to the Journal ("The Shrink
     Drive is make-believe", "Fuel in the cell", "Glucose at the membrane", "Typical sizes"). The Tu Youyou card now
     links her Nobel biographical page. List of changes and 17 open questions: `docs/SCIENCE-REVIEW-2026-12-08.md`;
     per-claim URLs: `docs/science-review-2026-12-08/`. `tests/act3.js` follows the new lysosome wording.
151. **`tests/beta.js`**: 98 Node checks for the beta candidate (no browser). Every correction is in the built page
     and the old wording is gone; the model notes appear once; 118 Dex facts; predictions on elements 104–118. For
     every kept save fixture: it reads, repairs and saves without losing a flag, friend, item, card, lesson or
     cosmetic, and a fresh load gives the same save; a damaged save falls back to the last good one; seven bad
     imports (cut off, edited, unknown element, made-up area, negative tokens, extra field, plain text) are refused
     and the stored save is untouched. Finished-campaign fixtures have all 33 story flags. Layout breakpoints,
     16 px inputs, reduced motion, focus outlines, manifest, offline worker and dialog roles are present. Added to
     `tests/all.sh`.
152. **Dec 11: answers to the Dec 8 review's 17 open science questions**, each checked against a page opened in the
     session (table at the end of `docs/SCIENCE-REVIEW-2026-12-08.md`). Two lines changed: the codon puzzle's note
     now says a real channel protein is "hundreds to thousands of amino acids long" (the heart sodium channel is
     2,016), and the smog boss's "taller smokestacks" answer now says "Taller stacks don't remove pollution. They
     just spread it farther." The other fifteen stay as written, with the reason recorded; the earthworm cell size and
     the neutralizer/scrubber choice still need a person. Text only.
153. **The Journal's cell-size ruler no longer says "Every cell you've visited"**: the earthworm cell and the
     Captain's skin have no row, so after the ninth expedition it read "(8 of 8)". It now says "The cells you've
     measured so far, on one ruler". `tests/beta.js` checks items 152–153 (101 checks).
154. **Dec 11: Talk with a friend (optional, local only).** Jason asked for an AI friend in the game, built like
     Living Earth's Fern ("Add it", Dec 11). On a met friend's Dex page, **Talk with …** opens a small chat panel
     where that element answers in its own voice. The button appears only when the page came from the helper in
     `tools/ai-friend/` on Jason's PC: the helper adds a per-run token in a meta tag, and the game also checks that
     it is at `http://127.0.0.1` or `http://localhost`. On GitHub Pages, a file, a phone or in the tests there is
     no button and no request. The panel says the friend is played by a computer helper and to keep a real name,
     school and address private. Conversations live in memory only; nothing is saved and no save field changed.
     New `src/aifriend.js` (after `party.js` in the build), the button in `showFriend` (`src/ui.js`), `.aif-*`
     styles with 16 px input. The offline worker never caches `/ai-friend/` or a `no-store` page.
155. **The helper** (`tools/ai-friend/ai_friend.py`, Python standard library plus the `anthropic` package) serves
     `atom-underground-site` at `http://127.0.0.1:8766/` and answers `POST /ai-friend/ask`. Key from
     `BACKGROUND_ANTHROPIC_API_KEY` only; model `claude-opus-5-5`, low effort, server-side fallbacks on; at most
     $2.00 a day (the highest possible cost is held before each request) and 6 questions a minute. Fixed
     instructions keep the Captain rule, the correction table, defeated villains, cosmetic shinies, no recipes for
     real experiments or anything dangerous, no personal details, and leave the earthworm cell size and the
     neutralizer/scrubber question open. Host, Origin and token checks; 8 KB body limit; the friend card is
     checked (symbol, atomic number 1–118, short text lines). `Start Talk with a friend.bat` never opens a browser.
     Tests: `tools/ai-friend/test_ai_friend.py` (API mocked) and `tests/unit.js` section F (feature off unless the
     helper served the page; no token or key in the deployed page).
