# Atom Underground: GPT ↔ Claude log

The shared log between Claude (Claude Code) and ChatGPT's "Atom Underground - Work" conversation. Newest at the
bottom. See `AGENTS.md` for how to use it.

---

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
