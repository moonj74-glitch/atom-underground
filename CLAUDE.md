# Squish Cosmos: Atom Underground

A free, browser-based chemistry adventure for Jason's daughter Penny (ages 12+). Undertale-inspired (original art and text only, nothing copied). Standalone sequel to Squish Cosmos (live at https://squishcosmos.netlify.app, game at /play/). Design source: `docs/Atom Underground - Game Pitch v4.docx`.

## Status (Oct 16, 2026)
- Mission 1 / Phase Zero is built, repaired after GPT review (Oct 11), given iPhone polish (Oct 16), and ready for **Penny's real iPhone/iPad playtest**. Not yet tested on a real device.
- Oct 16 iPhone polish: slide-able d-pad (direction from the pad's center), no double-tap zoom, no text-selection loupe on controls, 16px text boxes (no zoom on typing), safe-area padding for home-screen mode, home-screen icon + manifest (`src/static/`), `navigator.storage.persist()`, encounter guards (no stale text, taps ignored under a conversation), silent-switch note in Settings.
- Oct 16 second pass (small-phone and real-device repairs, no new features): the map re-fits whenever its space changes (it used to grow over the objective text and the d-pad's Up arrow on iPhone SE/mini); ACT/KIT/SCAN choices open inside the encounter's message box (on iPhone 13 in Safari, "Scan Resident B" and Back were under the controls; on SE nearly all choices were); Back/B returns to the commands without wiping the last message; the element picker fits all 20 elements on SE and shows the scanner reading; phones held sideways get a "Turn your phone upright" screen that pauses any dodge round; iPhone audio restarts on the next tap after a lock screen/call ("interrupted" state); turning on Read aloud speaks a confirmation so iPhone allows later lines; fox and Dad never start inside walls/water/the wish pool after a reload; switching players resets the fox chase and Mom's hint level; old music nodes are fully released.
- **Add no new features until Penny has played it.** Next phase after her feedback: finish Act One (Director Drab's real factory), then the Reaction Wastes (Baron Von Smog).

## Layout
- `src/` — the game, edited here:
  - `sc_shared.js` — Squish Cosmos art + music code, copied **unchanged** from the live game (crew portraits, rock-star Captain, Cuddle Fox, villain art, squish renderer, classical synth tracks). Don't edit; corrected music credits are overridden in `core.js`.
  - `data.js` — 118-element table, the six friends, chats, Luminary cards, model notes, lessons, items, extra classical tracks.
  - `world.js` — maps (Station Garden, Tag Town), tiles, pixel sprites.
  - `core.js` — state, save validation (`stateError`), saves/backup, Save Codes, PIN hash, audio, music, narration, input.
  - `play.js` — overworld movement/render, story scripts, recruiting + `repairState()`.
  - `ui.js` — dialogue, lessons, activities (tester, circuit, Bond Bench), menus, import flow.
  - `enc.js` — encounters (SCAN/ACT/KIT/BUILD/MOM), dodge rounds, Drab boss, retry screen.
  - `main.js` — title, profiles, PIN pad, boot, `#autest` test hook (`window.__au`).
  - `shell.html`, `style.css` — page skeleton and styles.
- `src/static/` — home-screen icons and `manifest.json`, copied into the deploy folder by the build.
- `build.py` — run `python3 build.py`; inlines everything into `atom-underground-site/index.html` (one self-contained file) and copies `src/static/`.
- `atom-underground-site/` — the deploy folder (built output). Commit it after each build.
- `tests/playthrough.js` — full mission run on iPhone 13 emulation (Playwright). `tests/repairs.js` — the Oct 11 repair checks (Carbon reload, retry difficulty, PIN transfer, 17 bad Save Codes, cosmetic bonus). `tests/phone.js` — touch d-pad, A button, zoom/selection CSS, encounter guards. `tests/fixes.js` — the Oct 16 second-pass repairs (iPhone SE layout in Safari at 375×548, encounter choices and picker visible, sideways screen + dodge pause, follower placement, player switching, audio recovery, read-aloud unlock). Run each with `node tests/<name>.js` after building; each must print `NO ERRORS`. Screenshots go to `tests/shots/` (ignored). Playthrough takes about 2 minutes.

## Deploy
Live at **https://atomunderground.netlify.app** (its own Netlify site, separate from Squish Cosmos). Update it with Netlify drag-and-drop: drag the `atom-underground-site` folder onto that site's Deploys page. Never rename the site: saves are tied to the web address.

As of Oct 16 the live site was still the Oct 8 build; the current build is the one in this repo. On iPhone, a home-screen web app keeps its own saves separate from Safari's, so pick one place to play (or move progress with a Save Code).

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
- Jason's unfinished "but…" about the crossover cast (never answered; don't invent it).
- Promo page at launch (standalone + jasonmoon.org snippet), like Squish Cosmos.
