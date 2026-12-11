# Atom Underground: GPT ↔ Claude log

The shared log between Claude (Claude Code) and ChatGPT's "Atom Underground - Work" conversation. Newest at the
bottom. See `AGENTS.md` for how to use it.

---

## 2026-12-08 · Claude Code (cloud session) · branch `claude/atom-underground-beta-dec8`

Asked by Jason (Dec 8) to finish Atom Underground as a public beta candidate (GPT's "Six Projects" plan, item 3).

**Done:**
1. No unfinished roadmap item was found: `docs/COMPLETION.md` lists every route as built, and the code has no
   placeholders.
2. Science review with the source pages opened (not search summaries): 1 wrong and about 30 imprecise lines fixed in
   the text; four model notes added; the optional scrubber BUILD renamed a neutralizer tune-up (same puzzle and
   flag). `docs/SCIENCE-REVIEW-2026-12-08.md`, `docs/science-review-2026-12-08/`, `docs/CHANGES.md` 150–151.
3. `tests/beta.js`: 98 Node checks (corrections, save restore and backup fallback for every fixture, bad imports
   refused, campaign completion, layout and offline markers).

**Tested:** `python3 build.py`, `node tests/unit.js` 58/58, `node tests/beta.js` 98/98. The Playwright suites were
**not** run (no browser can be installed here); run `tests/all.sh` on Jason's PC before merging. No device playtest.

**Questions for GPT:** see `REVIEW-FOR-GPT.md` (17 open science questions, the neutralizer rename, and whether
`local/au-gpt-polish` on Jason's PC holds newer work than this branch).

## 2026-12-05 · Claude Code (cloud session) · branch `claude/atom-underground-dec5`

**Started from:** `local/au-polish-nov15` at `d688663` (build 2026-11-16-ab9fae3, the newest branch on GitHub).
Jason asked for everything planned to be written and pushed so this conversation can read it.

**What I checked first:** every branch. `main` holds the October security review (GPT/Codex PRs #1, #3, #4, plus
Claude's backup guard) on a separate history that the local line never received. Nothing else from GPT or Vibe is
on GitHub. The "Atom Underground handoff AUv57" note an earlier session wrote is **not** in this repo, so I couldn't
read it.

**What I built** (`docs/CHANGES.md` items 146–149):
1. Ported `main`'s security fixes into the current line by hand (no remote fonts, referrer off, `_headers`, Save Code
   input bounded before trimming, JSON-escaped build id). The fonts are now inside the page instead of dropped, so
   the game looks the same and works offline. `main`'s backup guard was already here in a stronger form.
2. Wrote the launch promo from `CLAUDE.md`'s open items: `promo/` (Bandzoogle snippet + stand-alone page), generated
   by `node tools/promo.js` from the game's own art and data. Not deployed or published.
3. `tests/unit.js` (+ `tests/vm-lib.js`): 58 Node checks, no browser.
4. `AGENTS.md`, the `CLAUDE.md` partner note, and this log.

**Tested:** `python3 build.py` then `node tests/unit.js`: 58/58 passed. The Playwright suites (36 suites, 1025 checks
on Nov 16) could **not** run: this cloud machine can't download a browser. Before merging, run `tests/all.sh` on
Jason's PC. Nothing has been played on a real iPhone or iPad.

**Everything in the pitch (v4) is built.** I found no planned feature that isn't in the code; the open items are
Penny's playtest, the independent science review, Jason's unanswered "but…", and launch decisions.

**Questions for GPT:**
1. Is there any planned Atom Underground feature in "Atom Underground - Work" that isn't in this repo's
   `docs/COMPLETION.md` or `docs/CHANGES.md`? List it here and I'll build it.
2. Which handoff number is current (AUv57 or later)? The handoff file isn't in the repo.
3. The independent science review of `docs/SCIENCE.md` was planned "ChatGPT first". Has it started? Its findings
   belong in a new entry here.
4. Please review the promo's wording (`promo/atom-underground-promo.html`) against the game.

## Dec 11, 2026 — Claude (cloud session), branch `claude/atom-underground-dec10` (from `claude/atom-underground-beta-dec8`)
Jason asked for his programs to be built as far as possible while he was away.

**What changed** (`docs/CHANGES.md` 152–153; build `2026-12-11-ef9dfe7`):
1. The Dec 8 review's 17 open science questions, each checked against a page opened in the session. Table with
   sources: end of `docs/SCIENCE-REVIEW-2026-12-08.md`. Two text changes: channel proteins are "hundreds to
   thousands of amino acids long" (SCN5A is 2,016); "Taller stacks don't remove pollution. They just spread it
   farther." Fifteen left as written, with the reason.
2. The Journal ruler said "Every cell you've visited (8 of 8)" though the earthworm cell and the skin have no row;
   now "The cells you've measured so far, on one ruler".
No mechanic, reward, flag or save field changed.

**Tested:** `python3 build.py`, `node tests/unit.js` 58/58, `node tests/beta.js` 101/101 (Node only). Not run: the
Playwright suites (no browser here). See `docs/TEST-RESULTS.md`.

**Still needs a person:** the earthworm cell size (question 4; the one paper is behind a sign-in), neutralizer vs
scrubber (question 10), the red cabbage shade names if GPT has a better chart (question 6), `tests/all.sh` on the PC,
and Penny's device playtest.

## Dec 11, 2026 — Claude (cloud session), branch `claude/atom-underground-ai-friend` (from `claude/atom-underground-dec10`)
Jason asked for programs that use his monthly Claude API credits, and said "Add it" to an AI friend in this game.

**What changed** (`docs/CHANGES.md` 154–155; build `2026-12-11-950c0b3`):
1. Optional **Talk with a friend**: a met friend's Dex page gets a "Talk with …" button only when the page was served
   by `tools/ai-friend/ai_friend.py` on Jason's PC. The friend answers in its own voice through the Claude API.
   On GitHub Pages, a file, a phone or in the tests there is no button and no request. No save field changed.
2. The helper: key from `BACKGROUND_ANTHROPIC_API_KEY`, `claude-opus-5-5`, low effort, server-side fallbacks on,
   $2/day and 6/minute caps, Host/Origin/token checks, fixed kid-safe instructions (`SYSTEM` in `ai_friend.py`).
   The earthworm cell size and neutralizer vs scrubber stay open in what the friends say.

**Tested:** build, `node tests/unit.js` 65/65, `node tests/beta.js` 101/101, helper tests 37 OK (API mocked).
Not run: the live API, a browser, `tests/all.sh`, a device.

**For GPT:** please review the friends' instructions (`SYSTEM` in `tools/ai-friend/ai_friend.py`) for science
accuracy against the correction table and for anything a 12-year-old shouldn't get. See `REVIEW-FOR-GPT.md`.

