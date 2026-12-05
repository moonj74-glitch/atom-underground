# Squish Cosmos: Atom Underground

A free, browser-based chemistry adventure for Jason's daughter Penny (ages 12+). Undertale-inspired (original art and text only, nothing copied). Standalone sequel to Squish Cosmos (live at https://squishcosmos.netlify.app, game at /play/). Design source: `docs/Atom Underground - Game Pitch v4.docx`.

## Partner AIs
ChatGPT's partner conversation for this game is **"Atom Underground - Work"** (Jason's ChatGPT "Video Games" project). `AGENTS.md` says who does what; `GPT-CLAUDE-LOG.md` is the shared log: read it before starting, add an entry when you finish, and never overwrite another AI's work.

## Status (Oct 31, 2026)
- **Dec 5 (branch `claude/atom-underground-dec5`, not merged):** `local/au-polish-nov15` plus `main`'s Oct security fixes carried over by hand (no remote fonts: the three fonts are now inlined from `src/fonts/`; `_headers`; bounded Save Code input; JSON build id), the launch promo (`promo/`, written by `tools/promo.js`, not deployed), `tests/unit.js` and the ChatGPT link. `docs/CHANGES.md` 146–149. Node checks only (58/58); the Playwright suites still need a run on the PC.
- **Local candidate: build `2026-11-16-ab9fae3`** (branch `local/au-polish-nov15`): the reviewed checkpoint `3629f3b` plus the cheek-size correction (`local/au-cheek-size`, `e7f155c`) and the Nov 15 polish (`docs/CHANGES.md` items 138–144: the A bubble, five Dex facts, fixes from two independent reviews, small-screen layout). Full run 36 suites, 1025 checks, 0 failed.
- **Reviewed checkpoint: build `2026-11-11-ea94a54`** (branch `local/au-file-backup`, not pushed): the AUv37 checkpoint `24f12fb` (build `2026-11-10-520fc53`, on GitHub as `checkpoint/atom-520fc53`, under Vibe review) plus backup files (`docs/CHANGES.md` item 137, tests/backup.js).
- **Previous: integrated browser-tested candidate build `2026-11-10-520fc53`** (branch `master`). Since Oct 31 (`2026-10-31-12f2a4d`), Nov 1–2 added `docs/CHANGES.md` items 43–136: crew and villain map sprites, idle moments, a VS splash, 33 campfire talks, the crew after the ending, Dad's song requests, Mom's radio check-ins, a walking friend, the Captain's log, postcards, the dodge marathon, three side quests, the party after the ending, water, emotes, act title cards, friends who hang out after the ending, joined-up organelles, seven new expedition levels (a red blood cell, a muscle fiber, a nerve cell, a cheek cell, a yeast cell, a paramecium and the Captain's skin), the Journal's Goals, a trophy wall at the station, each player's progress on the title, a seeded random-play test, Bro's element of the day, a playtest guide (docs/PLAYTEST.md), the party encore, floor textures for the family trips, paths and flowers in Tag Town, the Journal's cell-size ruler, an Every expedition badge and the Carbon Gate's beacon lamps, tap to walk (`tapTile`/`tilePath`/`AUTO` in play.js), the Grayout Eraser hologram sim, the story's prologue and epilogue cards, a check of all 118 Dex facts, and fixes from ten independent code reviews. Before that, everything in the Oct 29 build (`2026-10-29-cae8570`: save and handler repairs, explorer reward rules, science corrections, 16px inputs; items 23–31) and the Oct 31 improvements (items 32–42): new overworld graphics and light, arena backdrop, confetti, family badges, 18 friend chats, Bro's hologram boss sims, the Dex element quiz, and offline play.
- **Not ready for public release** until Penny's real iPhone/iPad playtest (sound interruption and recovery, narration, touch, home-screen use, saving) and an independent science review. Everything so far was tested in Chromium emulation only.
- **Adventure log: held.** Not in the release candidate; kept in commit `0457a95` and on branch `adventure-log`.
- Mission-by-mission record: `docs/COMPLETION.md`. Science sources and how far each claim was checked: `docs/SCIENCE.md`. Test results: `docs/TEST-RESULTS.md`.

## Layout
- `src/` — the game, edited here (build order is the `FILES` list in `build.py`):
  - `sc_shared.js` — Squish Cosmos art + music code, copied **unchanged** from the live game. Don't edit; corrected music credits are overridden in `core.js`.
  - `data.js` — 118-element table, the Phase Zero friends, chats, Luminary cards, model notes, lessons, items, extra tracks.
  - `elements.js` — element families, looks for any element, 118 Dex facts (`ELFACTS`), RSC source links.
  - `world.js` — Station Garden and Tag Town maps, base tiles, sprites. `maps.js` — themes and tiles for the later areas.
  - `fx.js` — purely visual effects: floor texture per theme, wall-edge shading, water foam and glints, shadows, walking poses, blinking, emotes (`fxEmote`), the fox's hearts and nap (`fxIdle`), ambient particles, light, the arena backdrop, confetti. Also the still-tile cache (`fxStatic`: still tiles drawn once per map; which tiles move is measured in the background). Uses `Math.random`, never `rnd()`.
  - `core.js` — state, strict save validation (`stateError`: whitelisted keys, real elements, reachable positions), saves/backup, Save Codes, PIN hash, audio, music, narration, input, seeded `rnd()` for tests.
  - `play.js` — overworld, Phase Zero story, recruiting, `repairState()` (restores story friends/items owed by finished missions on load).
  - `ui.js` — dialogue, Phase Zero activities, menus (Dex, Journal with Cell Atlas, cards, save/import, settings).
  - `engine.js` — areas (`defArea`), travel, first arrivals and the act title cards (`firstArrival`, `actCard`), campfire travel, derived flags (`derive`), **`grant()`: every reward is written in one save before any card shows**, Settings inside encounters.
  - `widgets.js` — shared field activities: Show me / Let me try intro, sort, table slots, balancer, lattice, molecule models, choices, ordering, DNA→RNA pairing, codon reading. Mom's three hint levels in each.
  - `collect.js` — story friend list, discovery-sparkle pools and odds, lab records, events, outfits, family badges (`familyCheck`, called from `grantFriend`; announced by `famAnnounce` after the friend's card), the Journal badge list, the Dex element quiz.
  - `enc.js` — encounters (custom encounter protocol `def.custom`), dodge rounds, retry screen.
  - `act1.js`, `act2.js`, `act3.js` — each act's areas, missions, bosses and lesson reviews (act3.js also has the nine Carbon Gate expeditions: plant cell, bacterium, red blood cell, muscle fiber, nerve cell, cheek cell, yeast cell, paramecium (`pond`), the Captain's skin (`skin`); `TRIPS`/`tripGrant` for the last seven, of which `FAMILY_TRIPS` (the first four) earn the family tour; `capstoneCos` adds the Every expedition badge to the grant that finishes the last of the nine (`tripDoneIn`; `tripDone(id)` must keep one argument, it is passed to `filter`); `TRIP_IDS`/`tripDone` in crew.js count them; an area's optional `fx` draws its own moving picture each frame). `finale.js` — ending, credits, homecoming, Bro's element of the day (`elementOfDay`, `dayElement`), and Bro's hologram sims and dodge marathon (`MARATHON_DEF`; the arena's `custom.onHit` hook counts hits) (post-game boss replays: while `SIM` is active, `eraserWin`/`drab2Win`/`smogWin`/`gloomWin` hand over to `simWin()` so the story is never touched).
  - `crew.js` — the crew between missions: campfire talks (`CAMP_TALKS`, one per rest via `campTalk()`, windows by story flags, flags ct1–ct33), Mom's radio check-ins (`momCheckin`, from `fxIdle`), the Journal replay, Dad's song requests (`dadRequests`/`playRequest`, plays a track without changing the Music setting), after-ending station lines, the Cuddle Fox's find, the post-defeat grumbles (letters from far away after the Gloom Machine) and garden visitors (`crewEnts`, called at the end of `buildEnts`), tile lines (`tileFlavor`, the fallback in `interact`), the walking friend (`buddyFollow`/`setBuddy`, flags.buddy = atomic number) and its arrival bubble (`buddyArrive`; drawn by `fxBubble`), the Captain's log (`logHtml`; steps counted by `countStep` in `onStep`) the Journal's Goals (`goalsHtml`) and the station's trophy wall (`TROPHIES`, station SIGNS, drawn by `MAPS.station.fx`), postcards (`POSTCARDS`, drawn by `drawPostcards` from the area's tiles), the friends' hangouts after the ending (`FRIEND_HANGOUTS`, `hangoutEnts`).
  - `quests.js` — three optional side quests (`QUESTS`; flags qStamp/qLily/qTag 0–3; `questEnts` is called at the end of `buildEnts`; givers speak as `q:<id>`).
  - `party.js` — the party after the ending (flags partyAsk/partyDone; Mom's invitation from `talkMomStation`; `partyEnts` at the end of `buildEnts`; `PARTY` holds the in-memory crowd, dance and flash; drawn by `fxParty`/`partyGlows`/`partyFlash`/`partyHop`; the photo is a `POSTCARDS` entry with its own view).
  - `main.js` — title (shows the build id, and each player's progress via `playerLine` in core.js), profiles, PIN pad, boot, `#autest` test hook (`window.__au`).
  - `shell.html`, `style.css` — page skeleton and styles.
- `src/static/` — home-screen icons, `manifest.json` and `sw.js` (offline support: network first for the game, cached copy only when offline; registered only on https or localhost), copied into the deploy folder by the build.
- `src/fonts/` — the three typefaces (WOFF2, Latin) and their SIL Open Font Licenses; `build.py` inlines them as `@font-face` data so the page asks no other server for anything.
- `build.py` — run `python3 build.py`; inlines everything into `atom-underground-site/index.html` and stamps a build id (date + source commit, `+` if uncommitted changes). It stops if a module in `FILES` is missing or a `.js` in `src/` isn't listed. `AU_BUILD_ID=<id> python3 build.py` reproduces a given build byte for byte.
- `atom-underground-site/` — the deploy folder (built output). Commit it after each build.
- `tools/promo.js` — writes the launch promo into `promo/` (a Bandzoogle snippet for jasonmoon.org and a stand-alone page) from the game's own art and data: `node tools/promo.js`. Not part of the deploy folder.
- `tests/` — Playwright, run with `NODE_PATH=$(npm root -g) node tests/<name>.js` after building; each must print `NO ERRORS`:
  - `campaign.sh` — the whole game from a new player with real controls: `phase0.js` → `act1.js` → `act2.js` → `act3.js` → `collection.js`, each handing its real save to the next through `tests/fixtures/` (about 15 minutes).
  - `act1.js` alone continues a genuine Oct 16 Phase Zero save (`fixtures/phase0-complete.txt`); `AU_FIXTURE=phase0-fresh.txt` continues the new-game one instead.
  - `regress.js` — the save/progression problems found in the Oct 16 build. `AU_SITE=<old index.html>` runs it against an older build (R1–R5 fail on Oct 16, pass now).
  - `areas.js` (every area's exits, consoles, signs and characters reachable), `devices.js` (new screens on iPhone SE/13/iPad at normal and extra-large text, keyboard-only, app switch), `storage.js` (backup recovery, storage failing or blocked, bad codes, replace preview, round trip).
  - `unit.js` — plain Node, no browser (`node tests/unit.js`): real game functions through `vm-lib.js`, the save fixtures, backup round trip, the built page (no outside requests, inlined fonts, headers, reproducible build), the promo and the partner link.
  - `runner.sh` (the build refuses missing/unregistered modules; a failed check fails its process; `all.sh` keeps going, then exits nonzero), `saves.js` (save safety and Switch player / recovery notice / clipboard, with injected storage failures and stale callbacks), `explorer.js` (Cell explorer reward rules, failed reward write → reload → recovery), `content.js` (codon result, corrected science text, success pauses), `inputs.js` (16px minimum).
  - `families.js` (family badges, chats), `sims.js` (plays a whole Smog sim with real buttons), `offline.js` (serves the deploy folder over http, goes offline, checks a new build is never hidden), `quiz.js` (element quiz), `crew.js` (campfire talks, the crew after the ending, song requests), `quests.js` (side quests), `party.js` (the party), `flair.js` (emotes, act and story title cards, hangouts, outfit and resident lines, the fox's nap, the Journal's section links, the credits' cast), `blood.js`, `muscle.js`, `nerve.js`, `cheek.js`, `yeast.js`, `pond.js` and `skin.js` (the red blood cell, muscle fiber, nerve cell, cheek cell, yeast cell, paramecium and skin expeditions), `monkey.js` (seeded random play on every map; never taps Delete, Replace or Switch player; fails on any page error).
  - Older suites still run: `playthrough.js`, `repairs.js`, `phone.js`, `fixes.js`. Every suite exits nonzero on a failed check; `tests/all.sh` exits nonzero if any suite failed.
  - Screenshots go to `tests/shots/` (ignored).
- `docs/` — the pitch, `COMPLETION.md`, `SCIENCE.md`, `CHANGES.md`, `TEST-RESULTS.md`, and `PLAYTEST.md` (the real-device playtest guide).

## Deploy
Live at **https://atomunderground.netlify.app** (its own Netlify site, separate from Squish Cosmos). Update it with Netlify drag-and-drop: drag the `atom-underground-site` folder onto that site's Deploys page. Never rename the site: saves are tied to the web address. The folder includes `sw.js` (offline play) and `_headers` (security headers Netlify reads); deploy the whole folder so it stays in step with `index.html`.

As of Oct 18 the live site was still the Oct 8 build; the current build is the one in this repo. On iPhone, a home-screen web app keeps its own saves separate from Safari's, so pick one place to play (or move progress with a Save Code).

## Decisions that must hold
- Villains (Director Drab, Baron Von Smog, Gloom Alliance) are **defeated, not redeemed**.
- The hero is always "the Captain" in player-facing text; Penny's name only in dev/playtest notes.
- Collectibles are element squishes; luck-based rares, event finds and real shinies stay (shinies are cosmetic variants, never isotopes). Only story-required things need guaranteed routes.
- PIN rule: optional 4-digit PIN, **lose it, restart** — no recovery codes. The lock travels inside Save Codes.
- Squish Cosmos Save Code unlocks a **cosmetic badge only** (no tokens).
- Music: public-domain classical arranged for the synth for now; Jason's family music comes later.
- Luminary cards center women, BIPOC and LGBTQ scientists; every fact, identity claim and quote is fact-checked before shipping.
- Science text follows the pitch's correction table (salt is a lattice, noble gases "generally unreactive", radioactivity ≠ chemical reactivity, model limits labeled). New science text gets an independent fact-check.
- "Simplest and freest always": static site, no accounts, no paid services.

## Working with Jason
- Deliver builds as a zip containing **only** the `atom-underground-site` folder.
- Don't spend effort on unrequested features or extra steps; if he asks *why* something was done, answer before changing anything.
- He's on Windows; Penny plays on iPhone first, iPad second.

## Open items
- Penny's real iPhone/iPad playtest of the whole campaign; fix boring or confusing moments she finds.
- Independent science review (ChatGPT first) of `docs/SCIENCE.md`; resolve its OPEN items and the 118 Dex facts.
- Jason's unfinished "but…" about the crossover cast (never answered; don't invent it).
- Promo page at launch: **written** (`promo/`, Dec 5); where and when it goes up is Jason's call, and so is any dedication in its credit line.
