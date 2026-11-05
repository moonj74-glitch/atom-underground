# Atom Underground — campaign completion record (October 2026 build)

Every required route below is implemented and has been played end to end in **browser emulation** (Chromium,
iPhone 13 size and touch) by the tests named in the last column, using real controls: arrow keys to walk, A to
talk, taps on panels and encounter buttons. None of it has been played on a real iPhone or iPad yet, and none of
it has been independently reviewed.

**Saving.** Every reward goes through `grant()` (src/engine.js), which writes flags, friends, cards, items and
tokens in **one save before any card or dialogue shows**. "Area finished" flags are *derived* from mission flags
on every load (`derive()`), and story friends and kit items owed by a finished mission are restored on load
(`FLAG_FRIENDS`, `FLAG_ITEMS`). Arriving in an area, travelling and resting also save. So the save checkpoint for
every mission is "the moment the mission's success screen appears".

**Hints.** Every mission has Mom's three levels (nudge → demonstration → worked example), both on the radio button
(`hints` per area) and inside each activity ("Ask Mom" / MOM in encounters). Asking costs nothing.

**Rewards** are Discovery Tokens (never electrons), element friends, Luminary cards, kit items and badges.
First-time tokens are guarded by `once` flags so a replay never pays twice.

## Phase Zero — Station Garden and Tag Town (existing; preserved)

| Mission | Prerequisite | Learning objective | Player action | Completion | Rewards | Next | Test |
|---|---|---|---|---|---|---|---|
| Stardust lesson | new game | where elements come from | Bro's interactive slide | lesson done | Payne card, tokens | Hydrogen | phase0.js |
| Hydrogen | stardust | encounters, SCAN/ACT | invite Hydrogen | H joins | H | Shrink Drive pad | phase0.js |
| Tag Square | arrive | atomic number = protons | slider lesson, SCAN, identify 11 | Na unmasked | Na, Mendeleev card | theater | phase0.js |
| Conductor test + theater | Carbon met | conductors; graphite conducts | test samples; close circuit with graphite | theater lit | Ne, C | Bond Bench | phase0.js |
| Bond Bench | — | water model | build H₂O | model right | Daly card | (optional) Oxygen | phase0.js |
| Oxygen (optional) | — | — | well | O joins | O | Chlorine | phase0.js |
| Chlorine | Na and theater | identify by protons | SCAN, identify 17 | Cl joins | Cl | Drab's outpost | phase0.js |
| Drab's outpost | Na, theater, Cl | identify; conductors | identify residents, jam, close circuit | bossDone | stamp badge, tokens | **freight lift (Act I)** | phase0.js, regress.js R3, R5 |

## Act I — the Element Underground (Director Drab)

| Mission | Prerequisite | Learning objective | Player action | Hints (worked example) | Completion | Rewards | Next | Test |
|---|---|---|---|---|---|---|---|---|
| Freight lift | bossDone | — | talk at the factory gate → "Ride the lift down" | gate in top right | arrive Periodic Pass | — | Job Board | act1.js |
| Family Reunion | arrive | atomic number order; groups share properties | place 8 elements on a mini table; sort 4 families | Li 3, Be 4… | famDone | He, Ar, tokens | Hall of Predictions | act1.js |
| Hall of Predictions | famDone | measured vs predicted vs unknown | predict gallium's density; sort claims | "About 6"; meas/pred | gapDone → passDone | Ga; east tunnel opens | Nucleus Mines | act1.js |
| Carbon twins | arrive Mines | isotopes (neutrons) | SCAN, then "they're both carbon" | SCAN first | twinsDone | tokens, isotopes lesson | carts | act1.js |
| Sorting carts | — | ions (electrons) keep identity | sort 7 miners by protons | 12p = Mg | cartsDone | Mg | Scan Falsifier | act1.js |
| Radioactivity exhibit (optional) | — | radioactivity ≠ reactivity | read | — | — | Curie card | — | act1.js |
| Scan Falsifier | carts, twins | ion vs isotope vs element | answer 3 falsified claims | "becomes an ion"… | falsDone → minesDone | tokens; tracks open | Material Market | act1.js |
| Hologram Lab (optional) | — | lab-made elements; nuclear vs chemical | read; print records (5 tokens) | — | — | Meitner card; lab records | — | act1.js, collection.js |
| Property Lab | arrive Market | material properties; graphite conducts | test samples; assign 5 jobs | Cu wire, Fe magnet… | jobsDone | Cu, Fe, magnet, hammer | Bond Bench | act1.js |
| Bond Bench orders | — | supported molecular models | build CO₂, CH₄, NH₃ | center atom + arms | modelsDone | N | Crystal Crossing | act1.js |
| Crystal Crossing | — | electron transfer; NaCl lattice, not molecules | follow the electron; build the lattice | alternate Na⁺/Cl⁻ | crossDone | tokens; salt bridge | Gray Factory | act1.js |
| Grayout Eraser | arrive Factory | protons identify, labels lie | SCAN crates; identify 26, 29, 31 | — | eraserDone | tokens | control room | act1.js |
| **Drab (Gray Factory)** | eraserDone | apply: falsified scans, jobs, lattice | repair Scan Falsifier, Job Assigner, BUILD lattice (each repair shuts a stamp lane) | three systems | drabDone → act1Done | act1 badge, 75 tokens; drain pipe opens | Muddle Marsh | act1.js (incl. reload mid-victory) |

Drab only falsifies labels and readings. His outpost (Phase Zero) and factory (Act I) are the same scheme: the
outpost stamper is a branch office; the factory is where the stamps and fake scans are made.

## Act II — the Reaction Wastes (Baron Von Smog)

| Mission | Prerequisite | Learning objective | Player action | Completion | Rewards | Next | Test |
|---|---|---|---|---|---|---|---|
| Muck Monster | act1Done | mixtures; separating by properties; dissolved ≠ filterable | encounter: KIT skimmer → magnet → filter → evaporator (one-filter option rejected) | muckDone | tokens, mixtures lesson | Change Checker | act2.js |
| Change Checker | — | physical vs chemical change | sort 8 changes | changeDone → marshDone | S; east path | Rearrangement Works | act2.js |
| Reactor Log | arrive Works | conserve atoms; balance by quantities | balance H₂/O₂ and CH₄/O₂ | balanceDone | Lavoisiers card, tokens | Energy Ledger | act2.js |
| Energy Ledger | — | bond breaking takes, forming releases energy | sort; choose where heat comes from | energyDone | tokens | Catalyst Lab | act2.js |
| Soybean notebook (optional) | — | — | read | — | Julian card | — | act2.js |
| Catalyst Lab | — | catalysts not used up | balance 2 CO + O₂; platinum question | catalystDone → worksDone | Pt; east gate | Acid Springs | act2.js |
| Testing station | arrive Springs | pH scale; indicator | sort 6 samples | indicatorDone | indicator item, tokens | Neutralizer | act2.js |
| Neutralizer | indicatorDone | neutralization; **neutral ≠ safe to drink** | dose limestone to pH 7; answer | neutralDone → springsDone | Ca, limestone | Refinery | act2.js |
| Field clinic (optional) | — | — | read | — | Ball card | — | act2.js |
| Air monitor | arrive Refinery | ozone smog vs particles vs acid rain | sort 6 clues | monitorDone | Molina card, tokens | Smog | act2.js |
| **Baron Von Smog** | monitorDone | apply: diagnose, treat each stream, stop releases | 3 phases: diagnose (SCAN evidence), KIT treatments (mega-filter fails), ACT close valves; optional BUILD scrubber balance | smogDone → act2Done | act2 badge, 100 tokens; exit opens | Carbon Gate | act2.js (incl. reload mid-victory) |

## Carbon Gate (edge of the Reaction Wastes) and Act III — the Living Layer (the Gloom Alliance)

The Living Layer is one cell of an earthworm in the station garden: an **animal cell**. The crew enters it with
the same Shrink Drive used since Phase Zero, run "the other way" (the grow pad).

| Mission | Prerequisite | Learning objective | Player action | Completion | Rewards | Next | Test |
|---|---|---|---|---|---|---|---|
| Is carbon alive? | act2Done | carbon alone isn't alive | sort 7 carbon things | gateDone | tokens, life lesson | grow pad | act3.js |
| Bertozzi exhibit (optional) | — | chemistry inside living things | read | — | Bertozzi card | — | act3.js |
| Grow pad | gateDone | scale | step on pad, "Grow!" | arrive Membrane | — | Membrane Gate | act3.js |
| Membrane Gate | arrive | selective transport: diffusion, channels/carriers, pumps + ATP | sort 6 travelers | transportDone | tokens; vesicle carries crew inside | Fog | act3.js |
| Fog | transportDone | apply transport | encounter: route 4 travelers ("open to everything" rejected) | fogDone → membraneDone | K, Just card | Nucleus | act3.js |
| Copy the gene | arrive Nucleus | DNA → mRNA pairing; DNA stays home | build 12-base RNA copy | copyDone | P, Franklin card | Static | act3.js |
| Static | copyDone | what leaves the nucleus; start/stop codons | encounter: 3 tricks | staticDone | tokens | Ribosome Row | act3.js |
| Ribosome Row | staticDone | codons → amino acids | read 4 codons on a chart | proteinDone | Hodgkin card | Golgi | act3.js |
| Golgi | proteinDone | folding, Golgi, vesicle delivery | order 5 steps | deliverDone → nucleusDone | tokens, genes lesson | Powerhouse | act3.js |
| Junk | arrive Powerhouse | lysosomes recycle | encounter: send 3 piles to lysosomes | junkDone | tokens | Splitter | act3.js |
| Splitter | junkDone | glycolysis in the cytoplasm | choose | glycoDone | tokens | mitochondrion | act3.js |
| Mitochondrion control | glycoDone | respiration balance; ATP energy is transferred | balance C₆H₁₂O₆ + 6 O₂; choose | respDone, atpDone → mitoDone | Margulis card, tokens | Cell Center | act3.js |
| Neighbor Window (optional) | — | glial cells | read | — | Barres card | — | act3.js |
| **The Gloom Machine** | mitoDone | restore an impaired (not dead) cell by coordinated repairs | open carriers + oxygen → restart mitochondria → copy repair gene → BUILD proteins → power pumps; wrong order explains the dependency | gloomDone, finaleDone | act3 badge, 150 tokens | ending | act3.js (incl. reload mid-ending) |

## Finale and return play

| Step | What happens | Save | Test |
|---|---|---|---|
| Ending | villains shrunk out; cell recovers | finaleDone saved with the win | act3.js |
| Zoom-out | atom → molecule → cell → earthworm → Captain → Earth → space, real sizes | — (replayable from the switched-off machine) | act3.js |
| Credits | cast, villains, 18 scientists, music credits, sources | — | act3.js |
| Homecoming | back to the station garden: flowers recovered, earthworm in the soil | homeSeen; also plays on arrival home if the game closed mid-ending | act3.js |
| Return to exploration | station pad = travel to any visited area; campfires travel too; sparkles keep giving finds | — | act3.js |
| Plant cell expedition | compare cells (mitochondria in both); photosynthesis balance; Tu and Turing cards | flags per step | act3.js |
| Bacterium expedition | has/hasn't checklist; ribosomes without a nucleus | flags per step | act3.js |
| Red blood cell expedition (Nov 2) | kept/given-up checklist (no nucleus, mitochondria, DNA or ribosomes); oxygen from the lungs to the tissues; Iron's cameo | bloodSortDone, bloodO2Done; badge with the second, in one grant | blood.js |
| Cheek cell expedition (Nov 2) | Bro's second slide: cheek cell, plant cell or both; why the blue stain | cheekSortDone, cheekStainDone; badge with the second, in one grant | cheek.js |
| Nerve cell expedition (Nov 2) | put a nerve signal in order (sodium in, potassium out, along the axon, messengers across the gap); how the signal crosses the gap; Sodium and Potassium | nerveOrderDone, nerveGapDone; badge with the second, in one grant | nerve.js |
| Skin expedition (Nov 2) | the Captain's own skin: the life of a skin cell in order; melanin's umbrella; Sulfur's cameo; the family collage adds the Captain | skinOrderDone, skinSunDone; badge with the second, in one grant (not part of the family tour) | skin.js |
| Every expedition (Nov 5) | finishing the last of the nine trips, in any order, also earns the Every expedition badge; Bro and Mom celebrate | badge `allexp`, in the same grant as that trip's reward | skin.js |
| Paramecium expedition (Nov 2) | Dad's rain barrel: what each part is for; why it keeps pumping; Oxygen's cameo | pondSortDone, pondPumpDone; badge with the second, in one grant (not part of the family tour) | pond.js |
| Yeast cell expedition (Nov 2) | Mom's bread dough: yeast, plant cell or both; why the dough rises; a bud to walk into; Carbon's cameo | yeastSortDone, yeastRiseDone; badge with the second, in one grant (not part of the family tour) | yeast.js |
| Muscle fiber expedition (Nov 2) | muscle fiber, red blood cell or both; calcium and ATP make it contract; Calcium's cameo | muscleSortDone, muscleGoDone; badge with the second, in one grant | muscle.js |
| Back home (Nov 1) | homecoming: Dad plays the song he saved; Mom, Dad and the Cuddle Fox have after-ending lines; the fox digs up Bro's lost slide; Dad plays requests; H, Na and Ne visit the garden; Drab's crate and Smog's filter grumble | foxSlide + badge in one grant | crew.js |
| Dodge marathon (Nov 1) | in Bro's sims list: waves until five hits; best kept; badge at wave 10 | marathonBest; badge in one grant | sims.js |
| Hologram sims (Oct 31; the Eraser Nov 2) | ask Bro at the station → replay the Grayout Eraser, Drab, Smog or the Gloom Machine (the real fight); story untouched | first win per boss: badge + 20 tokens (simEraser / simDrab / simSmog / simGloom) | sims.js |

No required route ends at "coming soon", a placeholder, an inaccessible exit or an unimplemented boss:
tests/areas.js checks every area's exits lead to real areas and every console, sign and character can be reached.

## Collection

* 118 Dex entries: 18 story friends, 75 elements at discovery sparkles (common / rare / ultra-rare per area),
  26 lab records printed at the Hologram Lab (93–118). Every element has a route (tests/collection.js).
* 17 Luminary cards / 18 people, all found along the story and expeditions (act3.js counts 17).
* Event-only visitors on Mole Day, Periodic Table Day, Women and Girls in Science Day, Earth Day (device date).
* Shinies (1 in 40 on a new friend; the wish pool) are cosmetic.
* Cell explorer badge (+25 tokens) after all four expedition steps: paid once for a completion made in the current
  session; on loading a game, a receipt without the badge gets the badge back, and an unpaid record is not paid
  automatically (play any expedition console again to confirm it). Tested in tests/explorer.js.
* Family badges (Oct 31): meet every element of one of the 10 families to earn its cosmetic badge, saved with the
  friend that completes it and announced after that friend's card; a game that already has a complete family gets
  it on load. The Journal lists badges and family progress. Tested in tests/families.js.
* Friend chats: 24 Dex chats (18 added Oct 31), so every story friend has at least one. tests/families.js.
* Side quests (Nov 2): the color stamp (Act I), the lily pad (Act II), the cargo tag (Act III); 15 tokens and a badge
  each, once. Tested in tests/quests.js.
* Postcards (Nov 1): one per victory and expedition plus home, the party and the two newest expeditions, in the Journal. Tested in tests/crew.js, tests/party.js and the expedition suites.
* The party (Nov 2): after the homecoming, Mom's invitation; Neon's show in Tag Square with nine friends, Mom and Bro;
  a dance; the group photo (an eighth postcard) and the "Guest of honor" badge, once. Afterwards the theater door
  offers an encore (one more dance and photo, no new rewards). Tested in tests/party.js.
* After the ending (Nov 2): 15 friends hang out where the Captain met them, each with a line. Act title cards on each
  act's first arrival; emotes; the credits' cast line-up. Tested in tests/flair.js.
* Campfire talks (Nov 1–2): 29 crew conversations, one per rest in story order (flags ct1–ct29); the Journal replays
  the ones heard. Tested in tests/crew.js.
* A walking friend (Nov 1): Dex → any element met → Walk with me; it follows behind Dad and comments on arrival.
  Four new outfits (80–150 tokens). Tested in tests/crew.js.
* Element quiz (Oct 31): Dex → Element quiz, ten questions about elements already met (symbol, name, protons,
  family). A perfect round earns a badge once; the best score is kept. Tested in tests/quiz.js.
* No story step checks tokens, sparkle finds or lab records. Tokens are spent only at the wish pool, the lab
  printer and the outfit shop, all optional. (The Act I test prints one optional lab record along the way; the
  story steps don't depend on it.)

## Known limits and open items

* Not yet played on a real iPhone or iPad. Phone-call audio recovery and real-device usability are untested.
* Penny's playtest has not happened. Difficulty, pacing and reading load are unmeasured. Everything added after the
  ending on Nov 1–2 (the party and its encore, the four family expeditions, the yeast cell, the paramecium, the Captain's skin, the hangouts, the trophy wall, the element of the day) has
  only been played by the automated tests. `docs/PLAYTEST.md` is a short guide for that playtest.
* Science claims are search-corroborated or textbook-level, not independently reviewed (docs/SCIENCE.md lists
  open questions).
* Jason's unfinished "but…" about the cast is still open; nothing here resolves it.
