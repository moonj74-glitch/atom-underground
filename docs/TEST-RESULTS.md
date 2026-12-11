# Test results — build 2026-11-16-ab9fae3

## Dec 11: build 2026-12-11-950c0b3, Talk with a friend (Node and Python checks, API mocked)

Branch `claude/atom-underground-ai-friend`, source commit `950c0b3`; `index.html` SHA-256
`05902db4b9522774361e5b6d4c941f6e1a3c919593aa4d4df8b66b8c545c7acb` (955,792 bytes). Cloud Linux, Node v22.23.5.

```
python3 build.py                                         built, build 2026-12-11-950c0b3
node tests/unit.js                                       65/65 checks passed (section F: friend talk off unless the helper served the page)
node tests/beta.js                                       101/101 checks passed
python3.13 -m unittest discover -s tools/ai-friend       37 tests OK (anthropic SDK 2.20.0 request built with a mock transport)
python3.10 / python3.14, same                            OK, 1 skipped (no SDK installed there)
```

**Not run:** the live Claude API (no key here, by design); the Talk panel in a real browser; every Playwright suite in
`tests/all.sh`; a device playtest. On the PC: `sh tests/all.sh`, then start the helper and talk with one friend.

## Dec 11: build 2026-12-11-ef9dfe7 (Node checks only)

Branch `claude/atom-underground-dec10`, source commit `ef9dfe7`; `index.html` SHA-256
`6da726dabaab6a3ce75c95b5f8a530bce09dcc6bf539a89a0d06ab0c02a8b45c` (950,407 bytes). Cloud Linux, Node v22.23.5.

```
python3 build.py         built, build 2026-12-11-ef9dfe7
node tests/unit.js       58/58 checks passed
node tests/beta.js       101/101 checks passed
sh tests/runner.sh       build checks 2/2 ok; its browser-based checks fail here (no browser can start)
```

**Not run:** every Playwright suite in `tests/all.sh` (areas, saves, explorer, content, families, sims, offline,
quiz, crew, quests, party, flair, the seven expedition suites, monkey, campaign, regress, devices, storage, inputs,
playthrough, repairs, phone, fixes) and the browser half of `runner.sh`. The three changed lines were not seen on
screen. Run `sh tests/all.sh` on Jason's PC, then a device playtest, before merging.

## Dec 8 beta candidate: build 2026-12-08-ed9a009 (Node checks only)

Branch `claude/atom-underground-beta-dec8`, source commit `ed9a009`; `index.html` SHA-256
`5c95c64b3b83586aef4238d4c8c691edd1997554d3904a03c3bf95bf0219bf37` (950,368 bytes). Cloud Linux, Node v22.23.5.

```
python3 build.py         built, build 2026-12-08-ed9a009
node tests/unit.js       58/58 checks passed
node tests/beta.js       98/98 checks passed
```

**Not run:** every Playwright suite in `tests/all.sh` (no browser can be installed on this machine), so nothing was
clicked through in a browser, and no phone, tablet or desktop layout was looked at on screen. The layout checks in
`beta.js` only confirm the breakpoints, input sizes and accessibility styles are in the built page. Run
`sh tests/all.sh` on Jason's PC, then a device playtest, before merging.

**Status: local candidate** (branch `local/au-polish-nov15`; not reviewed, packaged or deployed).

* Source commit `ab9fae3`; title screen shows `build 2026-11-16-ab9fae3`. `index.html` SHA-256
  `e4a8af5002c56de47ef03958a02b54f02caa5b76d715708fde1cb2bde64964ab`. Built on the reviewed checkpoint `3629f3b`
  (build 2026-11-11-ea94a54) plus the cheek-size correction (`e7f155c`, branch `local/au-cheek-size`).
* What changed since ea94a54: `docs/CHANGES.md` items 138–144 (cheek cell size; the A bubble; five Dex facts; fixes
  from two independent reviews; small-screen layout).
* History: these commits were first made Nov 12–15 (the cheek candidate `13cf5a3`, build 2026-11-12-6d2d0c9, and the
  polish line up to `a0da6c6`, build 2026-11-15-a0da6c6). That work existed only in a cloud container that was
  replaced, so it was recreated on Nov 16 from the session record with the same content (the rebuilt page is the same
  size, 830,815 bytes, as the lost a0da6c6 build); commit ids and build ids are new.

## Full run: 36 suites, 1025 checks passed, 0 failed (41 min 6 s, `tests/all.sh` exit 0)

New or extended here: `prompt.js` (the A bubble, 11), `tap.js` (+2: a walk ends on the menu and on a player change;
both fail on the code before the fix), `backup.js` (+1: Load as a new player from the Save tab saves the current game
first; fails before the fix), `crew.js` (+2: missed story talks heard from the Journal), `quests.js` (the stamp's new
spot). The Nov 15 layout audit (iPhone SE 320 px, iPhone 13, iPad Mini, normal and Extra large text) and a
reachability search of every map at every quest and party stage were run on the lost a0da6c6 build, whose source
matches this one.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 53 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 34 |
| tap to walk | 12 |
| the A bubble | 11 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| backup files | 52 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-11-ea94a54

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `ea94a54`; title screen shows `build 2026-11-11-ea94a54`. `index.html` SHA-256
  `a46527fc3f3745be3800785cd272e4e57a0b7d8ac025204e2c741caf26576c6e`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-11-ea94a54 python3 build.py`).
* What changed since 520fc53: `docs/CHANGES.md` item 137: backup files (AUv44, a change after the AUv37 checkpoint `24f12fb`; the Vibe review in progress covers `520fc53` only).
* Kept from build 2026-11-10-520fc53 (AUv43, Nov 11): a 69-check Act III run on that build and an 18-check Save Code
  transfer of the finished game into a fresh browser (real Show/Copy and title-screen controls), with reload and four
  malformed codes refused. They are records for that build; this build's own run is below.
* Local checkpoint only: not pushed, merged, deployed or packaged. Real iPhone/iPad file pickers and downloads are untested.

## Full run: 35 suites, 1009 checks passed, 0 failed (41 min 34 s, `tests/all.sh` exit 0)

`backup.js` (new): a real browser download of a finished Act III game (the AUv43 capture, `tests/fixtures/auv43-act3-exported.txt`) is saved to disk and chosen with the real file input in a fresh iPhone 13 browser; the restored game equals the original field for field (only id, save time and play time differ), survives reloads without paying any reward twice, and travels by campfire to the station garden and by the station pad to the Carbon Gate. Also: the Save tab's file choice previews and cancelling Replace changes nothing; damaged, cut-off, non-save, empty, binary and oversized files are refused with the player unchanged (the oversized one unread); a PIN-locked player's download needs its PIN in a fresh browser and stays locked; older saves (Phase Zero, Act I wrapped with Windows line breaks, Act II) restore from files. Fault injection, marked in the test: an invalid setting that makes export fail, a File.text() that throws, and File.text() held open to prove a slow read is dropped after another choice, a code-box edit, a cancelled picker, a Save-tab change, opening a player, and A→B→A. Real iPhone/iPad file handling is not tested.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 34 |
| tap to walk | 10 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| backup files | 51 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-10-520fc53

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `520fc53`; title screen shows `build 2026-11-10-520fc53`. `index.html` SHA-256
  `ff046dbdb5d4814ac153d21288d405b87b32788a11d22dd75934defb8cf990c2`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-10-520fc53 python3 build.py`).
* What changed since 515dfa31: `docs/CHANGES.md` item 136: tap to walk.

## Full run: 34 suites, 958 checks passed, 0 failed (40 min 44 s, `tests/all.sh` exit 0)

`tap.js` (new): real taps on the canvas in iPhone 13 emulation: walking to a tile, round the Shrink Drive pad, up to Bro to talk, arrow keys cancelling, the pad as a chosen destination, an unreachable spot, no walking during a dialog, a longer walk in Tag Town.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 34 |
| tap to walk | 10 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-06-515dfa31

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `515dfa31`; title screen shows `build 2026-11-06-515dfa31`. `index.html` SHA-256
  `e28844d5c21e33cbdde429523c46c5060503f4ef21938c61078ed0fb49215215`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-06-515dfa31 python3 build.py`).
* What changed since 38f7d97: `docs/CHANGES.md` item 135: fixes from a tenth independent review (older finished saves get the Every expedition badge when opened; the celebration plays when the plant cell or bacterium is the last trip; line order and wording) and the playtest guide updated.

## Full run: 33 suites, 948 checks passed, 0 failed (39 min 41 s, `tests/all.sh` exit 0)

`skin.js` adds the plant-last celebration, an older 9/9 save getting the badge once when opened, and no second badge on reopening.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 34 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-06-38f7d97

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `38f7d97`; title screen shows `build 2026-11-06-38f7d97`. `index.html` SHA-256
  `e8c156c7f449415fcc4f3e71c8f5b63898e24c141c2fca7a28c85672cff2c419`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-06-38f7d97 python3 build.py`).
* What changed since fe0982e: `docs/CHANGES.md` item 134: a campfire talk, "Nine beacons" (ct33), once every expedition is finished.

## Full run: 33 suites, 945 checks passed, 0 failed (40 min 22 s, `tests/all.sh` exit 0)

`skin.js` checks that the talk opens only once every expedition is finished.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 31 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-06-fe0982e

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `fe0982e`; title screen shows `build 2026-11-06-fe0982e`. `index.html` SHA-256
  `eb075c90cdd4bd88dcab4f4c8ea0ade94184079a748d2c8a8b55f13fb5ab3189`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-06-fe0982e python3 build.py`).
* What changed since 0dd16a8: `docs/CHANGES.md` item 133: nine beacon lamps by the Carbon Gate's expedition console, one lit in each trip's colour for every finished trip. (An earlier run of this build was cut short by a container restart and rerun from the start.)

## Full run: 33 suites, 944 checks passed, 0 failed (40 min 33 s, `tests/all.sh` exit 0)

`skin.js` checks the lamps: one lit per finished trip, the others dark.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 30 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-05-0dd16a8

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `0dd16a8`; title screen shows `build 2026-11-05-0dd16a8`. `index.html` SHA-256
  `d721f5a93d52eb6bac82425765368a1a5c909356782dbdedcb241313ede11238`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-05-0dd16a8 python3 build.py`).
* What changed since a20c987: `docs/CHANGES.md` items 131–132: an Every expedition badge for finishing the last of the nine Carbon Gate trips (in any order), with Bro and Mom celebrating; and a slip caught before release (the first version of the check made the Journal count the expeditions wrongly; tests/cheek.js and tests/nerve.js caught it).

## Full run: 33 suites, 943 checks passed, 0 failed (40 min 16 s, `tests/all.sh` exit 0)

`skin.js` checks the badge: earned once, in the same grant as the last trip's reward, with the celebration lines, and not again.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 29 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-a20c987

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `a20c987`; title screen shows `build 2026-11-01-a20c987`. `index.html` SHA-256
  `1ddf312741dffe9572e5b07355de5c89ebd14055d24052e164e2285a8e8985f8`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-a20c987 python3 build.py`).
* What changed since 4c8b617: `docs/CHANGES.md` items 120–130 (the party encore; floors for the four family trips; paths and flowers in Tag Town; three new expedition levels: a yeast cell in Mom's bread dough, a paramecium from Dad's rain barrel and the Captain's own skin; the Journal's cell-size ruler; fixes from an eighth and a ninth independent review). Builds cc2672d and 17b117e were not delivered: cc2672d's full run failed in tests/monkey.js (it had tapped Switch player; item 127), and 17b117e's run was stopped when tests/areas.js caught the paramecium sign on its old spot (item 130).

## Full run: 33 suites, 942 checks passed, 0 failed (40 min 57 s, `tests/all.sh` exit 0)

Three new suites play the new levels with the real UI: `yeast.js` (the comparison board, why the dough rises, the bud and its nucleus, Bread day after the bread is baked, the Journal's size ruler), `pond.js` (what each part is for, why it keeps pumping, the pond-water ring with the cilia waving out into it, the oral groove, the contractile vacuole moving and holding still with Reduce motion) and `skin.js` (the life of a skin cell in order, melanin's umbrella, the family collage adding the Captain). `party.js` checks the encore (the crowd comes back, nothing new is saved). `monkey.js` no longer taps Switch player.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 42 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| yeast cell expedition | 30 |
| paramecium expedition | 29 |
| skin expedition | 28 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-4c8b617

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `4c8b617`; title screen shows `build 2026-11-01-4c8b617`. `index.html` SHA-256
  `dc757c42e722b58491b98b1195c08a5e73bd27b20b1a36e6d183b0dc9b6ed721`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-4c8b617 python3 build.py`).
* What changed since 831e6cf: `docs/CHANGES.md` items 117–119 (Bro's element of the day; docs/PLAYTEST.md; fixes from a sixth independent review: Bro's menu on the smallest phone, "1 proton", the title's progress line for locked or damaged saves, the monkey test, the playtest guide).

## Full run: 30 suites, 854 checks passed, 0 failed (39 min 5 s, `tests/all.sh` exit 0)

`flair.js` checks the element of the day (the same all day, a new one each day, all 118 in 118 days, in Bro's hologram panel) and the title line for saves locked in the save itself or unreadable; `devices.js` checks the element-of-the-day panel on every device and text size; `monkey.js` now also opens the Menu and Mom's radio. Other suites as for 831e6cf.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 31 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-831e6cf

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `831e6cf`; title screen shows `build 2026-11-01-831e6cf`. `index.html` SHA-256
  `12800f4b63597e51a3066c4273f7465a28b0f897763576be203fe36b354d41c3`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-831e6cf python3 build.py`).
* What changed since 94c5bc6: `docs/CHANGES.md` items 115–116 (the seeded random-play test; each player's progress on the title). Recorded but not sent: the build after it adds the sixth review's fixes.

## Full run: 30 suites, 852 checks passed, 0 failed (38 min 57 s, `tests/all.sh` exit 0)

New suite `monkey.js` (seeded random play on every map, halfway and finished, failing on any page or console error); `flair.js` checks the title's progress line. Other suites as for 94c5bc6.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 29 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| monkey: random play on every map | 2 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-94c5bc6

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `94c5bc6`; title screen shows `build 2026-11-01-94c5bc6`. `index.html` SHA-256
  `e7f2c1fa1288e7119276a805dafee06a688f170f218d647544d5f5cf0a893989`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-94c5bc6 python3 build.py`).
* What changed since d3f70c5: `docs/CHANGES.md` items 113–114 (a trophy wall at the station; four new notes in "How this game models science").

## Full run: 29 suites, 849 checks passed, 0 failed (35 min 31 s, `tests/all.sh` exit 0)

`flair.js` checks the trophy wall (four empty frames, then Bro's first slide, the party photo, his cheek slide and the family tour; facing the wall and pressing A reads a frame); `blood.js` checks the four new model notes. Other suites as for d3f70c5.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 28 |
| red blood cell expedition | 24 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-d3f70c5

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `d3f70c5`; title screen shows `build 2026-11-01-d3f70c5`. `index.html` SHA-256
  `e9add8c3e99e3caa5354f6d2cbdebddf674ef750a5240c323849d020e111a5e4`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-d3f70c5 python3 build.py`).
* What changed since a7bcaac: `docs/CHANGES.md` items 110–112 (the station objective counting what's left; a fourth new level, the cheek cell on Bro's microscope slide, which completes the family tour; fixes from a fifth independent review).

## Full run: 29 suites, 846 checks passed, 0 failed (35 min 23 s, `tests/all.sh` exit 0)

New suite `cheek.js` (21 checks: the arrival; the comparison board with mitochondria deliberately misplaced and corrected; the stain question with a wrong answer explained and nothing saved; the badge with the second activity; the information console, the drop of stain and the mouth bacteria; campfire talk 29 only after the fox has dug up Bro's first slide; a save that already had the three-trip family tour still hears "all four" with one badge; the station objective with nothing left and with one quest left; the Journal; a reload with no second reward). `blood.js` and `nerve.js` now expect six beacons and four family trips; `areas.js` covers 19 areas. Other suites as for a7bcaac.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 26 |
| red blood cell expedition | 23 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| cheek cell expedition | 21 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-a7bcaac

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `a7bcaac`; title screen shows `build 2026-11-01-a7bcaac`. `index.html` SHA-256
  `7ca482066a106bbc303865357cb66f57be869639f152b152e5c23601e8f5448e`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-a7bcaac python3 build.py`).
* What changed since f1fa482: `docs/CHANGES.md` items 103–109 (a third new level, the nerve cell expedition; the family tour badge and expeditions in the Captain's log; finished trips marked on the beacons; fixes from a fourth independent review, including the nerve cell's anatomy; the Journal's Goals; the villains' letters from far away after the Gloom Machine and the credits' "Where are they now?"; a fix found by a full run). A run on the build before this one (c68c341) failed one check in `crew.js` (the gap tile in the nerve level had lost its line); it was stopped, fixed and not delivered.

## Full run: 28 suites, 825 checks passed, 0 failed (34 min 55 s, `tests/all.sh` exit 0)

New suite `nerve.js` (24 checks: the beacons marking finished trips; the arrival; the signal flashing in at least four places along the axon; the order puzzle with potassium-before-sodium corrected; the gap question with a wrong answer explained and nothing saved; the badge with the second activity; the family tour badge saved with the last family trip's badge and the Captain's log counting 5 of 5; the information console; Sodium, Potassium and a chemical messenger; campfire talk 28; the Journal; a reload with no second reward). `crew.js` checks the villains grumbling from the crate and filter before the Gloom Machine and the letters after it; `flair.js` checks the Journal's 8 goals; `areas.js` covers 18 areas. Other suites as for f1fa482.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 51 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 26 |
| red blood cell expedition | 23 |
| muscle fiber expedition | 19 |
| nerve cell expedition | 24 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-f1fa482

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `f1fa482`; title screen shows `build 2026-11-01-f1fa482`. `index.html` SHA-256
  `c010059397f031fa7c85609e45f3421f6ec2c17b2cee3fd0f010a5eb55ce6c0a`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-f1fa482 python3 build.py`).
* What changed since e41eacb: `docs/CHANGES.md` items 95–102 (two new levels: the red blood cell and muscle fiber expeditions; the Grayout Eraser hologram sim; the story's prologue and epilogue cards; the crew noticing the Captain's outfit; six residents' after-ending lines; campfire talks 26 and 27; fixes from a third independent review, including red blood cells having no ribosomes).

## Full run: 27 suites, 799 checks passed, 0 failed (34 min 20 s, `tests/all.sh` exit 0)

New suites `blood.js` (23 checks: the beacons, the arrival from Dad's finger, the checklist with a deliberate DNA mistake corrected, the oxygen question with a wrong answer explained and nothing saved, the badge saved with whichever activity is second, the information console, Iron and a hemoglobin, the explorer badge rules unchanged, the Cell Atlas no longer saying every cell has ribosomes, the Journal postcard and badge, travel, a reload with no second reward) and `muscle.js` (19: the same shape for the muscle fiber, with Calcium and a myosin). `sims.js` (25) plays the new Eraser sim with the real buttons and checks it pays once and never runs the story's ending; `flair.js` (25) adds the outfit lines, the residents' lines and the prologue and epilogue cards; `areas.js` now covers 17 areas. Other suites as for e41eacb.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 25 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 50 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 25 |
| red blood cell expedition | 23 |
| muscle fiber expedition | 19 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-e41eacb

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `e41eacb`; title screen shows `build 2026-11-01-e41eacb`. `index.html` SHA-256
  `06bcbd6abacc66a866f4d007a49f7d7307ff263e02feb59cea036cc04bc9e950`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-e41eacb python3 build.py`).
* What changed since 45ef433: `docs/CHANGES.md` items 84–94 (emotes, act title cards, the painter's polka dots, the
  credits' cast line-up, the fox's nap, 15 friends hanging out after the ending, fixes from two independent reviews, a
  party hat for the guest of honor, joined-up organelles, Journal section links).

## Full run: 25 suites, 751 checks passed, 0 failed (32 min 46 s, `tests/all.sh` exit 0)

New suite `flair.js` (22 checks: emote choices for gray, happy, villain and crate characters; 60 picks always on screen
and never the same twice running; none during dialogue; Reduce motion; the 15 hangouts on open floor, reachable,
blocking no exit, character, console, sign or gate (this check fails on the spot that blocked the factory gate);
a real conversation with Iron; the hangout rules (after the ending only, not the walking friend, not while at the
party, right after the party); choosing a hangout friend in the Dex; the fox's hearts and nap; the Journal's section
links; the credits' cast; the Act II card on the first marsh arrival, under the dialogue box, gone after a few
seconds and not repeated). `party.js` is now 41 (the review fixes and the party hat, one combined toast),
`quests.js` 16 (the painter's polka dots), `devices.js` also checks the act title card and the outfit shop on every
device and text size. Other suites as for 45ef433.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 22 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 50 |
| side quests | 16 |
| the party after the ending | 41 |
| emotes and act title cards | 22 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-45ef433

Kept as the record for that build; the build above superseded it.


**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `45ef433`; title screen shows `build 2026-11-01-45ef433`. `index.html` SHA-256
  `13ff550f4b7065e2767dbcceec599076bfda09d5355a8915426df23d5d417a54`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-45ef433 python3 build.py`).
* What changed since 9194294: `docs/CHANGES.md` items 78–83 (all 118 Dex facts checked, nine reworded; quest
  characters' looks; side quests in the after-ending objective; the party after the ending; the villains' party
  grumbles; water).
* Known small issues in this build, found afterwards by an independent review and fixed for the next build (CHANGES
  item 90): at the party Mom and Bro are drawn without their own look and their lines keep the radio styling; a walking
  friend who is a party guest gets a speech bubble behind Dad; the villains' party grumble isn't reset for a second
  player in the same page; Mom's hints don't mention the party; the theater door still says the show stars Neon.

## Full run: 24 suites, 720 checks passed, 0 failed (32 min 6 s, `tests/all.sh` exit 0)

New suite `party.js` (34 checks: Mom's "!" and invitation, saved; the station objective; the pad to Tag Town; nine
friends and Mom and Bro on open floor, reachable, sharing no tile, Neon with a "!"; bunting and lanterns; talking to
Sodium and to Mom in person; "Mingle first" saves nothing; the show, the dance with a bounce, nothing saved before the
photo; the photo saves partyDone and the badge together, once; everyone stays for the visit; after-party lines; the
Journal postcard drawn and the badge listed; a walking friend who is a guest isn't drawn twice in the photo; after a
reload the crowd has gone and the decorations and theater sign stay; Reduce motion stops the bouncing; the villains'
party grumbles once; starting a game clears the party). `crew.js` is now 50 (Mom's first word after the homecoming is
the invitation; then her after-ending lines). Other suites as for 9194294. The water was checked in screenshots.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 22 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 50 |
| side quests | 14 |
| the party after the ending | 34 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-9194294

Kept as the record for that build; the build above superseded it.


**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `9194294`; title screen shows `build 2026-11-01-9194294`. `index.html` SHA-256
  `37cb9d4ce9f1f0e072032e9d80c4066c3f673c8291c13e80ef8c3790531f337f`, reproduced byte for byte from a fresh checkout
  (`AU_BUILD_ID=2026-11-01-9194294 python3 build.py`).
* What changed since 2f46f87: `docs/CHANGES.md` items 72–77 (postcards, the credits' "Your adventure", fixes from an
  independent code review, three side quests, the walking friend in postcards and the Dex, a marathon hit-count fix).

## Full run: 23 suites, 684 checks passed, 0 failed (31 min 38 s, `tests/all.sh` exit 0)

New suite `quests.js` (14 checks: every quest giver and lost item on open floor, reachable, sharing no tile; the color
stamp played through with real walking and A presses: asked, saved as started, listed in the Journal, found, returned
for 15 tokens and the badge, saved, no second reward, still done after a reload; the lily pad and the cargo tag through
the same functions). `crew.js` is now 48 checks (the Journal's postcards are drawn after the whole campaign; the
walking friend's arrival bubble shows only on a real change of map, not on a reload or a story event), `sims.js` 22
(the marathon's run-over screen shows no hits left; leaving mid-run from the settings still records the waves cleared).
Other suites as for 2f46f87.

| Suite | Checks |
|---|---|
| build refuses missing modules; failures propagate | 6 |
| areas | 1 |
| saves and handlers | 26 |
| explorer reward | 24 |
| content logic | 14 |
| family badges and chats | 13 |
| hologram boss sims | 22 |
| offline play | 5 |
| element quiz | 8 |
| crew: campfire talks, after the ending, song requests | 48 |
| side quests | 14 |
| regress | 8 |
| inputs | 1 |
| campaign from a new game | 205 |
| Act I from a real Oct 16 save | 45 |
| Act II (continuing it) | 53 |
| Act III + ending + expeditions (continuing it) | 69 |
| devices | 8 |
| storage | 9 |
| Phase Zero playthrough (older suite) | 29 |
| Oct 11 repairs (older suite) | 34 |
| phone controls (older suite) | 14 |
| Oct 16 fixes (older suite) | 28 |

# Previous: build 2026-11-01-2f46f87

Kept as the record for that build; the build above superseded it.


**Status: integrated browser-tested candidate** (not "ready for public release"; see below).

* Source commit `2f46f87`; `index.html` SHA-256 `d85ae4af4786418768d8a1a71c48d9c4b36124780b5e0ba97f3f5273cf3eb6f0`, reproduced byte for byte from a fresh checkout.
* What changed since 74600d3: `docs/CHANGES.md` items 66–71 (eight more campfire talks, Mom's radio check-ins, Dad's
  notes at a rest, the shiny friend's twinkle, cell fibres, the floating encounter portrait, sounds for the VS splash
  and a beaten villain, gold outlines for completed families).

## Full run: 22 suites, 664 checks passed, 0 failed (`tests/all.sh` exit 0)

Same suites and counts as 74600d3 below (the new talks are covered by `crew.js`'s talk-window, Journal and
real-rest checks; the visual additions were checked in screenshots).

# Previous: build 2026-11-01-74600d3 (1 November 2026)

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate.** Not "ready for public release": that still needs Penny's playtest on a
real iPhone/iPad and an independent review of the science and the new dialogue (docs/SCIENCE.md).

* Source commit `74600d3`; title screen shows `build 2026-11-01-74600d3`. `index.html` SHA-256
  `e87ada19ebd07696aea59dc5156f9991710a39a4e7f390d471239d6859ca9a30`, reproduced byte for byte from a fresh checkout.
* What changed since 2026-11-01-35d76b5: `docs/CHANGES.md` items 62–65 (Captain's log, the Playtest stats fix, the dodge
  marathon, the crew on the title screen).

## Full run: 22 suites, 664 checks passed, 0 failed (`tests/all.sh` exit 0)

As for 35d76b5 below, with `sims.js` now 19 checks (the dodge marathon from Bro's list: a cleared wave starts the next
by itself and faster; five hits with No-damage on end the run after 1 wave; best 1 saved; story untouched; leaving from
the run-over screen) and `crew.js` 45 (the Captain's log counts steps, rests and talks; the Playtest stats count all 118
elements and say where the game is). The title screen with the crew was checked on iPhone SE and iPhone 13 screenshots.

# Previous: build 2026-11-01-35d76b5 (1 November 2026)

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate.** Not "ready for public release": that still needs Penny's playtest on a
real iPhone/iPad and an independent review of the science and the new dialogue (docs/SCIENCE.md).

* Source commit `35d76b5`; title screen shows `build 2026-11-01-35d76b5`. `index.html` SHA-256
  `3d78204bf76ad7a28aa1950cb184983943f29309b3f9377243fec80e64b8f691`, reproduced byte for byte from a fresh checkout.
* What changed since 2026-11-01-501113c: `docs/CHANGES.md` items 58–61 (the beaten-villain animation, every tile has a
  line, the walking friend and its arrival bubble, four new outfits).

## Full run: 22 suites, 657 checks passed, 0 failed (30 min 45 s, `tests/all.sh` exit 0)

As for 501113c below, with `crew.js` now 43 checks: also the walking friend through the Dex with real taps (chosen,
saved as its atomic number, two steps behind Dad on the trail, still there after a reload, sent back), its arrival
line, every story friend and every family having an arrival line, every solid tile in every area having a line (and
the marsh water reading differently after Smog), a real A-press at a refinery pipe, and buying the Top hat in the
outfit shop with real taps (tokens spent, worn, saved). Other counts unchanged: runner 6, areas 1, saves 26, explorer
24, content 14, families 13, sims 14, offline 5, quiz 8, regress 8, inputs 1, campaign 205, Act I–III 167, devices 8,
storage 9, older suites 105. The new looks (beaten-villain overlay, outfits from every side, the walking friend and
its bubble) were checked in screenshots.

Not established: real-device play, sound and speed; Penny's reaction; the science and the new dialogue's facts.

# Previous: build 2026-11-01-501113c (1 November 2026)

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate.** Not "ready for public release": that still needs Penny's playtest on
a real iPhone/iPad and an independent review of the science, including the new dialogue (docs/SCIENCE.md).

Run on 1 November 2026: headless Chromium (Playwright 1.56.1, Node 22) with iPhone SE, iPhone 13 and iPad emulation.
**Browser emulation, not a real iPhone or iPad.**

* Source commit `501113c` on `master`; title screen shows `build 2026-11-01-501113c`.
* `index.html` SHA-256 `9768d6750bee8a81ba56452dcfc774fbf28a75dbddfec832e0d859bc2e23bb09`; `sw.js` unchanged
  (`b5302f8b…c1d0b6`). Reproduced byte for byte from a fresh checkout (`AU_BUILD_ID=2026-11-01-501113c python3 build.py`).
* What changed since 2026-10-31-12f2a4d: `docs/CHANGES.md` items 43–57.
* An intermediate build, `2026-11-01-5e7b462` (items 43–50 only), also passed the full run (22 suites, 639 checks).

## Full run: 22 suites, 647 checks passed, 0 failed (30 min 31 s, `tests/all.sh` exit 0)

Same suites as the Oct 31 run below, plus **`crew.js` (33 checks)**: campfire talks through real rests at Tag Town's
campfire (first talk, the next one, nothing new → Dad's usual line, heard talks stay heard after a reload), the Journal
replay, talk windows and friend lines, the station crew after the ending (Mom, the fox's find of Bro's slide, Dad's song
request actually playing Ode to Joy without changing the Music setting), the campfire's song option, Drab's crate and
Smog's filter grumbling with a new line each visit, the garden visitors after the homecoming, and every solid tile in
every area having a line. `devices.js` now checks 18 screens (adds Dad's song list) on iPhone SE / 13 / iPad at normal
and extra-large text; the VS splash and other overlays don't block any tap. Counts: runner 6, areas 1, saves 26,
explorer 24, content 14, families 13, sims 14, offline 5, quiz 8, crew 33, regress 8, inputs 1, campaign
21 + 45 + 53 + 69 + 17, Act I–III from a real Oct 16 save 45 + 53 + 69, devices 8, storage 9, older suites 29 + 34 + 14 + 28.

How it was checked beyond the suites: every area, the crew and villain sprites, the VS splash, the title screen,
footstep dust, idle moments and the garden were looked at in screenshots. Speed in Chromium with the CPU slowed 4×,
measured after a map has settled: 3.6–5.5 ms per frame against 3.1–4.9 ms for the Oct 29 build. Not measured on a phone.

Not established: real-device play, sound and speed; Penny's reaction; the science and the new dialogue's facts.

# Previous: build 2026-10-31-12f2a4d (31 October 2026)

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate.** Not "ready for public release": that still needs Penny's playtest on
a real iPhone/iPad and an independent science review (including the new friend chats; see docs/SCIENCE.md).

Run on 31 October 2026 in a cloud container: headless Chromium (Playwright 1.56.1, Node 22) with iPhone SE, iPhone 13
and iPad emulation. **Browser emulation, not a real iPhone or iPad.**

## The build

* Source commit `12f2a4d` on `master`. The title screen shows `build 2026-10-31-12f2a4d`.
* Deploy folder: `index.html` (SHA-256 `13e7b13c861719b4d00f8a3c0cec5e604cafd9e6932db30a881e51b36285c1e9`), `sw.js`
  (`b5302f8b797afe3f7690ba743ee4a1a651e3df519e11fe1dd4f6ed2b39c1d0b6`), `manifest.json`, three icons.
* Reproduced byte for byte from a fresh checkout of `12f2a4d` with `AU_BUILD_ID=2026-10-31-12f2a4d python3 build.py`.
* What changed since 2026-10-29-cae8570: `docs/CHANGES.md` items 32–42. The Adventure log is still held.

## Full run: 21 suites, 614 checks passed, 0 failed (29 min 46 s, `tests/all.sh` exit 0)

| Suite | Checks | What it establishes |
|---|---|---|
| build refuses missing modules; failures propagate (`runner.sh`) | 6 | as on Oct 29 |
| areas | 1 (15 areas) | every exit, console, sign and character reachable |
| saves and handlers | 26 | save safety and the three handler repairs, with injected storage failures |
| explorer reward | 24 | the Cell explorer rules through the real console and through loading |
| content logic | 14 | codon result, success pauses, corrected science text |
| **family badges and chats** (`families.js`, new) | 13 | badge saved with the completing friend; card after the friend's card; story waits; Journal progress; a Dex chat; every story friend has a chat; badge added on load once and called new; a notice from another game dropped; Save Codes; confetti hidden with Reduce motion |
| **hologram boss sims** (`sims.js`, new) | 14 | walk to Bro, pick a sim, play the whole Smog fight with its buttons; badge + 20 tokens saved; no story flag changed; Smog's real defeat scene not replayed; locked sims; Leave the sim from the encounter's settings; guard after leaving the game |
| **offline play** (`offline.js`, new) | 5 | served over http: the helper takes control; offline the game opens and plays; online a changed build shows at once; offline after that the newer build is kept; the player is still there |
| **element quiz** (`quiz.js`, new) | 8 | two rounds answered with real clicks (one perfect, one with a deliberate mistake); four distinct choices with one right answer; questions only about met elements; badge and best score saved; never calls `rnd()` |
| regress | 8 | the Oct 16 save/progression problems stay fixed |
| inputs | 1 | editable controls at least 16px at every text size |
| campaign from a new game | 21 + 45 + 53 + 69 + 17 = 205 | Phase Zero → all three acts → ending → both expeditions with real controls, then the collection checks |
| Act I from a real Oct 16 save → Act II → Act III | 45 + 53 + 69 | an existing player continues the whole campaign |
| devices | 8 | now **17** screens (adds the family card, the quiz, the sim list) + the 7-button Gloom Machine menu on iPhone SE / 13 / iPad at normal and extra-large text; keyboard-only puzzle; app switch pauses a dodge round |
| storage | 9 | backup recovery, storage failing or blocked, bad codes, replace preview, round trip |
| older suites: playthrough, repairs, phone, fixes | 29 + 34 + 14 + 28 | Phase Zero and the Oct 11 / Oct 16 repairs |

No unexpected page or console errors (every Node suite printed `NO ERRORS`). The keyboard-only check passed.

## How the new features were checked

* **Genuine UI** in the new suites: new-friend and family cards answered with their buttons; Menu → Journal / Dex;
  a Dex chat; walking to Bro and talking; the whole Smog sim fought with the encounter's buttons and real dodge rounds;
  the encounter's settings button and "Leave the sim"; the title screen, new player and player choice over http; every
  quiz answer; real reloads. **Set up with the `#autest` hook:** which elements a game has met, the Captain's place at
  the station (written into the save), starting a recruit, one locked-sim check, and (in `quiz.js`) a counter around `rnd()`.
* **Offline**: `offline.js` serves a copy of the deploy folder from a local http server (service workers don't run on
  file pages) and uses the browser's offline switch. Against the Oct 29 build (no `sw.js`) the same test fails, as it
  should. Real Safari / home-screen behavior is not established by this.
* **Graphics** (floor texture, light, shadows, particles, walking poses, arena backdrop, confetti) were checked by
  screenshots of every area and the new screens, by eye; not an automated test. Speed was measured in Chromium with
  the CPU slowed 4×: per frame about the same as the Oct 29 build after the still-tile cache (the first version was
  about twice as slow and was reworked); longest pause entering a map close to the Oct 29 build. Not measured on a
  real phone.

## Not established by these tests

* Real iPhone/iPad play, Safari audio after a call or lock screen, read-aloud voices, home-screen mode, offline on
  Safari, and how the new effects perform on an older iPhone or iPad.
* Whether a 12-year-old finds it fun, clear and not too wordy (Penny's playtest).
* The science: the new friend chats are listed in docs/SCIENCE.md for the independent check; the 118 Dex one-line
  facts are still not individually verified.

# Previous: build 2026-10-29-cae8570 (29 October 2026)

Kept as the record for that build; the build above superseded it.

**Status: integrated browser-tested candidate.** It is not "ready for public release": that still needs Penny's
playtest on a real iPhone/iPad and an independent science review (see the end of this page).

Run on 29 October 2026 in a cloud container: headless Chromium (Playwright 1.56.1, Node 22) with iPhone 13,
iPhone SE and iPad device emulation (screen size, touch, user agent). **This is browser emulation, not a real
iPhone or iPad.**

## The build

* Source commit `cae8570` on `master`; deploy output `atom-underground-site/` committed as `4ec85ac`
  ("Build 2026-10-29-cae8570"). The title screen shows `build 2026-10-29-cae8570`.
* `index.html` SHA-256 `0834283956c832556332010127f555ed9e28bc63959a1b5792f9b78afed2eb18`.
* Reproduced byte for byte twice: rebuilding in place, and from a fresh checkout of `cae8570`
  (`AU_BUILD_ID=2026-10-29-cae8570 python3 build.py`; without it the id carries the day's date).
* The Adventure log is not in this build (held; kept in commit `0457a95` and on branch `adventure-log`).

## Commands

    python3 build.py                 # prints the build id
    sh tests/all.sh                  # every suite below, about 30 minutes; exits nonzero if any suite failed
    sh tests/runner.sh               # proves the safety nets: build refuses missing modules, failures propagate
    sh tests/campaign.sh             # just the new-game campaign, about 13 minutes
    AU_SITE=<old index.html> NODE_PATH=$(npm root -g) node tests/regress.js   # regression checks on another build

## Final-build run: 17 suites, 574 checks passed, 0 failed (about 29 min, `tests/all.sh` exit 0)

| Suite | Checks | What it establishes |
|---|---|---|
| build refuses missing modules; failures propagate (`runner.sh`) | 6 | `build.py` stops on a missing or unregistered module; a failed check exits 1 (a passing test exits 0); `all.sh` runs every suite after a failure, lists it and exits 1 |
| areas | 1 (15 areas) | Every exit, console, sign and character in every area is reachable; no dead ends |
| saves and handlers (`saves.js`) | 26 | Save validation and slot safety under the injected failures below; truthful "Not saved"; Switch player stays put when saving fails; "Recovered" only after a confirmed save; late notices dropped after leaving, A→B→A; honest clipboard results |
| explorer reward (`explorer.js`) | 24 | The Cell explorer rules (see `docs/CHANGES.md` item 28) through the real console and through loading: paid once, failed reward write → reload → no automatic payment → replay pays once, receipt-only repair, badge without receipt kept, numeric values ambiguous, overflow refused, imported save not paid, guards |
| content logic (`content.js`) | 14 | STOP is not in the finished protein; success pauses can't be closed or double-finished; the corrected science text is in the built game; the Daly hedge is kept |
| regress | 8 | The Oct 16 save/progression problems stay fixed (malformed codes, PIN-locked codes, reloads during wins) |
| inputs | 1 | Every editable control is at least 16px at every text size and grows with larger text |
| campaign from a new game (phase0 → act1 → act2 → act3 → collection) | 21 + 45 + 53 + 69 + 17 = 205 | A brand-new player finishes Phase Zero, all three acts, the ending and both expeditions with real controls (the explorer badge is paid at the end); then the collection checks |
| Act I from a real Oct 16 save → Act II → Act III | 45 + 53 + 69 | An existing Phase Zero player continues the whole campaign with nothing lost |
| devices | 8 | 14 new screens + the largest encounter menu on iPhone SE (375×548), iPhone 13, iPad, at normal and extra-large text; keyboard-only puzzle; app switch pauses a dodge round |
| storage | 9 | Backup recovery, storage failing mid-game, storage blocked, bad codes refused, replace preview/confirm, exact round trip |
| older suites: playthrough, repairs, phone, fixes | 29 + 34 + 14 + 28 | Phase Zero and the Oct 11 / Oct 16 repairs still hold |

No unexpected page or console errors: every Node suite printed `NO ERRORS` (`saves.js` provokes two "save refused"
console messages on purpose and checks that they appear). Reloads covered: mid-act, during each boss
victory scene, mid-ending, after a sparkle find, after a failed reward write, and after each explorer load case.

## Genuine UI and set-up fixtures

* **Genuine UI** (real key presses, taps and clicks on the game's own controls): the whole campaign
  (`campaign.sh`, `act1.js`–`act3.js`: walking with arrow keys, talking with A, answering puzzles and encounters
  with their buttons); the title screen, new player, PIN pad (`regress.js` R8), Save Code import and replace
  (`storage.js`, `explorer.js`); Menu → Save → Copy and Switch player (`saves.js`); walking to and answering the
  bacterium's ribosome console (`explorer.js`); the Settings text-size control (`inputs.js`); the codon chart and a
  choice panel (`content.js`); Tab and Enter only (`devices.js`); real page reloads in every reload check.
* **Fixtures and the `#autest` hook**: focused suites use `window.__au` to set up a starting situation (write a
  save record, set flags or tokens, open a screen directly) and to read state. Campaign suites use it only to read
  state, plus one travel shortcut to the Hologram Lab. The Act I-from-old-save run starts from a real save made by
  the Oct 16 build (`fixtures/phase0-complete.txt`); the other fixtures are real saves made by the previous stage.
* **Visuals** (Gloom Machine lights before and after its defeat, the diamond arch around the Carbon Gate grow pad
  with the pad clear, chromatin in the nucleus) were checked by screenshots of this build and by eye; that check is
  not an automated test.

## Storage failures injected (exactly)

Each is injected in the page by replacing a browser method for the length of one check, then restoring it.

* `saves.js`: (a) an invalid game in memory (tokens = −5); (b) `JSON.stringify` throwing once; (c) a damaged primary
  save (`{"broken":`) and an invalid-but-parseable primary; (d) `localStorage.getItem` throwing `SecurityError` for
  the primary key; (e) `localStorage.setItem` throwing `QuotaExceededError` for the primary key; (f) `getItem`
  throwing on the read-back after a successful write; (g) `setItem` throwing for every key while Switch player and
  the recovery save run; (h) `navigator.clipboard.writeText` rejecting with `document.execCommand('copy')` returning
  false, throwing, or returning true; (i) `writeText` held pending while the Save tab, the tab A→B→A, or the player
  changes.
* `explorer.js`: `setItem` throwing `QuotaExceededError` for any write containing `"explorerReward":true` (the
  reward save fails, the step before it saved), followed by a real reload.
* `storage.js`: a damaged primary (`{"broken":`) with a good backup; `setItem` throwing `QuotaExceededError` for
  every key mid-game; `setItem` throwing `SecurityError` from page load (storage blocked).
* `runner.sh` (not storage): a deleted source module and an unregistered `.js` module in throwaway copies of the
  repo; a throwaway test with one failing check; a deliberately failing suite inside `all.sh`. All three nets held.
  Separately, a temporary failing check in the legacy `phone.js` made it exit 1, and it exited 0 once removed.

## The one intermittent failure, and what was done

The keyboard-only check in `devices.js` (sort two cards into bins with only Tab and Enter) failed in the first full
run on this build (`devices` was then the only failing suite) and once more in a separate `devices.js` run, where
it reported that focus never reached the second card, its bin or Check. It passed in two other standalone runs.
It could not be reproduced afterwards: 24 runs of that check eight at a time, six full `devices.js` runs and the
final full run all passed. **Its cause was not confirmed.** The game code was not changed for it. The test was
changed: it waits for the result (up to 6 s) instead of a fixed 1.6 s pause, it marks the station intro as seen so
the intro's start-up timer can't open over the puzzle on a slow run, and on a miss it now prints where focus went
and what was on screen. Treat a recurrence as unexplained until that printout shows the cause.

## Not established by these tests

* Real iPhone/iPad play, Safari audio after a phone call or lock screen, read-aloud voices, home-screen mode, and
  the 16px input fix on real Safari (emulation measures the size; it can't show Safari's zoom behavior).
* Whether a 12-year-old finds it fun, clear and not too wordy (Penny's playtest).
* The accuracy of the science beyond what docs/SCIENCE.md records; the 118 Dex one-line facts are not individually
  verified.
* Saves made by an unknown earlier build that already hold all four expedition steps but no explorer reward: the
  game doesn't pay these on load (their history is unknown); the player is told to play any expedition console
  again, which pays once.

# Historical: build 2026-10-18-a092908 (18 October 2026)

The results below are for the earlier build and are kept as a record. They are not evidence for the build above.

Run on 18 October 2026 in a cloud container: headless Chromium (Playwright 1.56) with iPhone 13, iPhone SE and
iPad device emulation (screen size, touch, user agent). **This is browser emulation, not a real iPhone or iPad.**
Nothing here shows real-device audio behavior (phone calls, the silent switch, Safari's speech voices) or how
the game feels in a child's hands.

## Oct 18 run: 12 suites, 503 checks passed, 0 failed (27 min)

| Suite | Checks | What it establishes |
|---|---|---|
| campaign from a new game (phase0 → act1 → act2 → act3 → collection) | 205 | A brand-new player finishes Phase Zero, all three acts, the ending, both expeditions, with real controls; then the collection checks |
| Act I from a real Oct 16 save → Act II → Act III | 45 + 53 + 69 | An existing Phase Zero player continues the whole campaign with nothing lost |
| regress | 8 | The Oct 16 save/progression problems stay fixed (see below) |
| areas | 1 (15 areas) | Every exit, console, sign and character in every area is reachable; no dead ends |
| devices | 8 | 14 new screens + the largest encounter menu on iPhone SE (375×548), iPhone 13, iPad, at normal and extra-large text; keyboard-only puzzle; app switch pauses a dodge round |
| storage | 9 | Backup recovery, storage failing mid-game, storage blocked, bad codes refused, replace preview/confirm, exact round trip |
| older suites: playthrough, repairs, phone, fixes | 29 + 34 + 14 + 28 | Phase Zero and the Oct 11 / Oct 16 repairs still hold |

Interruptions covered by these runs: reload mid-act (Mines), reload during Drab's, Smog's and the Gloom Machine's
victory scenes, reload in the middle of the ending, reload after a new sparkle find. Each kept the win and rewards
without duplicating them.

Focused tests (regress, devices, storage, parts of collection) use the `#autest` hook to set up a situation; the
campaign tests use it only to read state, plus one travel shortcut in collection.js to reach the Hologram Lab.

## Regression checks: Oct 16 build vs the Oct 18 build

On the **Oct 16 build** (the version delivered before this work):

```
    accepted: unknown top-level key
    accepted: __proto__ key
    accepted: unknown settings key
    accepted: unknown position key
    accepted: extra field on a friend
FAIL: R1 malformed Save Codes with a valid checksum are refused (3 of 8)
FAIL: R2 Settings open from inside an encounter (no settings control in the encounter)
FAIL: R3 reload during the outpost boss victory keeps the win
FAIL: R4 reload at the Mendeleev card keeps Sodium
FAIL: R5 after Phase Zero the factory gate offers the way on (The factory’s a workshop now. I’m already planning the next mission.)
ok: R6 reload during the Neon card keeps Neon and Carbon
ok: R7 the retry screen offers Chill and No-damage
ok: R8 a PIN-locked code loaded as a new player keeps its PIN
```

On **the Oct 18 build** (the same eight checks pass again on 2026-10-29-cae8570, above):

```
ok: R1 malformed Save Codes with a valid checksum are refused (8 of 8)
ok: R2 Settings open from inside an encounter, change no-damage, and return to the encounter
ok: R3 reload during the outpost boss victory keeps the win
ok: R4 reload at the Mendeleev card keeps Sodium
ok: R5 after Phase Zero the factory gate offers the way on (Ride the lift down / Visit Bro’s workshop / Not yet)
ok: R6 reload during the Neon card keeps Neon and Carbon
ok: R7 the retry screen offers Chill and No-damage
ok: R8 a PIN-locked code loaded as a new player keeps its PIN
```

R1–R5 fail before and pass after. R6–R8 (fixed on Oct 11) pass on both.
