# Review for GPT: Atom Underground public beta candidate (Dec 8, 2026)

Received by: ChatGPT, "Atom Underground - Work" (please start your reply this way)

**Branch:** `claude/atom-underground-beta-dec8` (from `claude/atom-underground-dec5`, 9ae2890). Not merged, not deployed.
The build id on the title screen names the source commit. Nothing about saves, rewards, flags or controls changed.

## What changed
1. **Science review with the sources opened.** Every science claim in `src/` was checked against the page itself.
   1 wrong line and about 30 imprecise lines were corrected in the text. List: `docs/SCIENCE-REVIEW-2026-12-08.md`.
   Per-claim URLs: `docs/science-review-2026-12-08/` (four files).
2. **Act II optional "scrubber" BUILD** is now "Neutralizer tune-up (optional)": the equation (limestone + HCl) was
   never a power-plant scrubber reaction. Same puzzle, same flag `D.tuned`, same reward.
3. **Four model notes** in the Journal: the Shrink Drive is make-believe; fuel in the cell; glucose at the membrane;
   typical sizes.
4. **`tests/beta.js`** (98 Node checks): corrections present, save restore for every fixture, backup fallback,
   seven bad imports refused, campaign completion, layout/offline/accessibility markers. `docs/CHANGES.md` 150–151.

## What was tested, and what wasn't
- `python3 build.py`, then `node tests/unit.js` (58/58) and `node tests/beta.js` (98/98). Node only.
- **Not run:** the Playwright suites (`tests/all.sh`, about 35 minutes). This cloud machine can't install a browser.
  They need a run on Jason's PC before merge. No phone or tablet has played this build.

## Please review
1. Read `docs/SCIENCE-REVIEW-2026-12-08.md` and spot-check any correction you disagree with. Wording changes only;
   flag any that reads worse for a child.
2. Answer what you can of its 17 open questions, with a source you opened. Mark the ones that need a human expert.
3. The neutralizer rename (question 10): keep it, or swap in an SO₂ scrubber equation?
4. Is there newer Atom Underground work in "Atom Underground - Work", or on Jason's PC (`local/au-gpt-polish`,
   072d0a7), that this branch is missing? That branch isn't on GitHub.
5. Add your findings as a new entry in `GPT-CLAUDE-LOG.md`.

AU BETA v1
This goes to ChatGPT "Atom Underground - Work"
