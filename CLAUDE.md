# Squish Cosmos: Atom Underground

A free, browser-based chemistry adventure for Jason's daughter Penny (ages 12+). Undertale-inspired (original art and text only, nothing copied). Standalone sequel to Squish Cosmos (live at https://squishcosmos.netlify.app, game at /play/). Design source: `docs/Atom Underground - Game Pitch v4.docx`.

## Status (Oct 18, 2026)
- **The whole campaign is built**: Phase Zero (unchanged), Act I (Element Underground → Drab's Gray Factory), Act II (Reaction Wastes → Baron Von Smog), the Carbon Gate, Act III (the Living Layer: one earthworm cell from the station garden → the Gloom Machine), the ending (zoom-out, credits, recovered garden), free travel afterwards, and two post-story expeditions (a plant cell, a soil bacterium). Jason authorized this in October after lifting the Phase Zero-only hold.
- Collection: Dex for all 118 elements (18 story friends, 75 at discovery sparkles with common/rare/ultra-rare tiers, 26 lab records printed at the Hologram Lab), 17 Luminary cards / 18 people, event visitors, shinies, outfits, Cell Atlas in the Journal.
- Played end to end in **browser emulation only** (Chromium at iPhone/iPad sizes). Not yet played on a real iPhone or iPad, and not yet independently reviewed. Penny's playtest is still the main release check.
- Mission-by-mission record: `docs/COMPLETION.md`. Science sources and how far each claim was checked: `docs/SCIENCE.md` (nothing is "fact-checked" yet; most claims are search-corroborated or textbook-level).
- Oct 16 repairs are all preserved (small-phone layout, encounter choices in the message box, picker reading, rotation pause, audio recovery, read-aloud unlock, follower placement, per-player session state).
- Nov 5 (branch `claude/vg-au-backup-guard`, not merged): `saveGame()` copies the previous save into the backup slot only if that save passes `stateError`. Before, two saves of a state that failed the check pushed the last good save out of the backup, and the player could no longer be loaded. Checked in `tests/storage.js`. This GitHub repository started as an import for a security review; the separate master `bc34d0d` (with uncommitted files) from the AUv33 handoff and the `docs/` folder are not in it, so port this change there if that copy is the authoritative one.

## Layout
- `src/` — the game, edited here (build order is the `FILES` list in `build.py`):
  - `sc_shared.js` — Squish Cosmos art + music code, copied **unchanged** from the live game. Don't edit; corrected music credits are overridden in `core.js`.
  - `data.js` — 118-element table, the Phase Zero friends, chats, Luminary cards, model notes, lessons, items, extra tracks.
  - `elements.js` — element families, looks for any element, 118 Dex facts (`ELFACTS`), RSC source links.
  - `world.js` — Station Garden and Tag Town maps, base tiles, sprites. `maps.js` — themes and tiles for the later areas.
  - `core.js` — state, strict save validation (`stateError`: whitelisted keys, real elements, reachable positions), saves/backup, Save Codes, PIN hash, audio, music, narration, input, seeded `rnd()` for tests.
  - `play.js` — overworld, Phase Zero story, recruiting, `repairState()` (restores story friends/items owed by finished missions on load).
  - `ui.js` — dialogue, Phase Zero activities, menus (Dex, Journal with Cell Atlas, cards, save/import, settings).
  - `engine.js` — areas (`defArea`), travel, campfire travel, derived flags (`derive`), **`grant()`: every reward is written in one save before any card shows**, Settings inside encounters.
  - `widgets.js` — shared field activities: Show me / Let me try intro, sort, table slots, balancer, lattice, molecule models, choices, ordering, DNA→RNA pairing, codon reading. Mom's three hint levels in each.
  - `collect.js` — story friend list, discovery-sparkle pools and odds, lab records, events, outfits.
  - `enc.js` — encounters (custom encounter protocol `def.custom`), dodge rounds, retry screen.
  - `act1.js`, `act2.js`, `act3.js` — each act's areas, missions, bosses and lesson reviews. `finale.js` — ending, credits, homecoming.
  - `main.js` — title (shows the build id), profiles, PIN pad, boot, `#autest` test hook (`window.__au`).
  - `shell.html`, `style.css` — page skeleton and styles.
- `src/static/` — home-screen icons and `manifest.json`, copied into the deploy folder by the build.
- `build.py` — run `python3 build.py`; inlines everything into `atom-underground-site/index.html` and stamps a build id (date + source commit, `+` if uncommitted changes).
- `atom-underground-site/` — the deploy folder (built output). Commit it after each build.
- `tests/` — Playwright, run with `NODE_PATH=$(npm root -g) node tests/<name>.js` after building; each must print `NO ERRORS`:
  - `campaign.sh` — the whole game from a new player with real controls: `phase0.js` → `act1.js` → `act2.js` → `act3.js` → `collection.js`, each handing its real save to the next through `tests/fixtures/` (about 15 minutes).
  - `act1.js` alone continues a genuine Oct 16 Phase Zero save (`fixtures/phase0-complete.txt`); `AU_FIXTURE=phase0-fresh.txt` continues the new-game one instead.
  - `regress.js` — the save/progression problems found in the Oct 16 build. `AU_SITE=<old index.html>` runs it against an older build (R1–R5 fail on Oct 16, pass now).
  - `areas.js` (every area's exits, consoles, signs and characters reachable), `devices.js` (new screens on iPhone SE/13/iPad at normal and extra-large text, keyboard-only, app switch), `storage.js` (backup recovery, storage failing or blocked, bad codes, replace preview, round trip).
  - Older suites still run: `playthrough.js`, `repairs.js`, `phone.js`, `fixes.js`.
  - Screenshots go to `tests/shots/` (ignored).
- `docs/` — the pitch, `COMPLETION.md`, `SCIENCE.md`.

## Deploy
Live at **https://atomunderground.netlify.app** (its own Netlify site, separate from Squish Cosmos). Update it with Netlify drag-and-drop: drag the `atom-underground-site` folder onto that site's Deploys page. Never rename the site: saves are tied to the web address.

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
- Promo page at launch (standalone + jasonmoon.org snippet), like Squish Cosmos.
