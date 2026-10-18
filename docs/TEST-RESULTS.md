# Test results — build 2026-10-18-a092908

Run on 18 October 2026 in a cloud container: headless Chromium (Playwright 1.56) with iPhone 13, iPhone SE and
iPad device emulation (screen size, touch, user agent). **This is browser emulation, not a real iPhone or iPad.**
Nothing here shows real-device audio behavior (phone calls, the silent switch, Safari's speech voices) or how
the game feels in a child's hands.

## Commands

    python3 build.py                 # prints the build id
    sh tests/all.sh                  # every suite below, about 30 minutes
    sh tests/campaign.sh             # just the new-game campaign, about 13 minutes
    AU_SITE=<old index.html> NODE_PATH=$(npm root -g) node tests/regress.js   # regression checks on another build

## Final-build run: 12 suites, 503 checks passed, 0 failed (27 min)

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

## Regression checks: Oct 16 build vs this build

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

On **this build**:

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

## Not established by these tests

* Real iPhone/iPad play, Safari audio after a phone call or lock screen, read-aloud voices, home-screen mode.
* Whether a 12-year-old finds it fun, clear and not too wordy (Penny's playtest).
* The accuracy of the science beyond what docs/SCIENCE.md records.
