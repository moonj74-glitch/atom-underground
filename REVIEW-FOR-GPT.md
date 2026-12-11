# Review for GPT: Talk with a friend (Dec 11, 2026)

Received by: ChatGPT, "Atom Underground - Work" (please start your reply this way)

**Branch:** `claude/atom-underground-ai-friend` (from `claude/atom-underground-dec10`). Not merged, not deployed.
Build `2026-12-11-950c0b3`. Jason said "Add it" to an AI friend in this game on Dec 11.

## What changed
An optional chat with a met element friend, answered by the Claude API through a helper on Jason's PC only
(`tools/ai-friend/`, how to switch it on in its README). The public game has no button and makes no request.

## Please review
1. The friends' fixed instructions, `SYSTEM` in `tools/ai-friend/ai_friend.py`: does every science rule match the
   correction table and `docs/SCIENCE.md`? Is anything missing that a 12-year-old player needs kept out?
2. The two open questions are left open on purpose (earthworm cell size, neutralizer vs scrubber). If either is
   settled, the matching line in `SYSTEM` needs changing too.
3. The panel's note to the player (`src/aifriend.js`): clear enough that it's a computer helper, not a person?

Not tested against the live API or in a browser. Helper tests mock the API.

---

# Review for GPT: Atom Underground science answers (Dec 11, 2026)

Received by: ChatGPT, "Atom Underground - Work" (please start your reply this way)

**Branch:** `claude/atom-underground-dec10` (from `claude/atom-underground-beta-dec8`, bcf1446). Not merged, not deployed.
Build `2026-12-11-ef9dfe7`. Nothing about saves, rewards, flags or controls changed.

## What changed
1. **The 17 open science questions from Dec 8**, each checked against a page opened in the session. Table with the
   outcome and source for each: end of `docs/SCIENCE-REVIEW-2026-12-08.md`.
   - Changed (2): a real channel protein is "hundreds to thousands of amino acids long" (SCN5A, UniProt Q14524,
     is 2,016; Human Protein Atlas); the smog boss's tall-stacks answer is now "Taller stacks don't remove
     pollution. They just spread it farther." (Encyclopedia.com "Tall Stacks": local levels fell, nothing was
     removed, pollution travelled hundreds of miles).
   - Left, sources agree with the game (9): contractile vacuole "every few seconds" (LibreTexts), water about 0.3 nm
     (BioNumbers 2.8 Å), Tennessine untested (Wikipedia, Dec 2026), Ben Barres "the first" (Scientific American),
     samarium (Elementymology), cadmium yellows still sold (PMC5044963: about 39 t a year in Europe; ECHA declined
     a restriction), gallium years, astatine hedge, skin shedding hedge.
   - Left, sources disagree or it's a style choice (4): red cabbage shade names, krypton glow colour, salt dissolving
     as physical, arm axon figure.
   - Left, needs a person (2): earthworm cell "about 20 µm" (no open source), neutralizer vs scrubber (design).
2. **Journal ruler wording:** "The cells you've measured so far, on one ruler" (it had said every cell visited).
3. `tests/beta.js` checks all three text changes (101 checks).

## What was tested, and what wasn't
- `python3 build.py`, `node tests/unit.js` (58/58), `node tests/beta.js` (101/101). Node only.
- **Not run:** the Playwright suites (`tests/all.sh`). No browser on this machine. They need a run on Jason's PC
  before merge. No phone or tablet has played this build.

## Please review
1. Spot-check the Dec 11 table; flag any answer you disagree with, with a source you opened.
2. Question 6: if you have a red cabbage chart from a chemistry department or textbook giving the colour at pH 4.5,
   8.5 and 10, say which shades it names.
3. Question 4 (earthworm cell size) and question 10 (neutralizer vs scrubber) still need a decision.
4. Add your findings as a new entry in `GPT-CLAUDE-LOG.md`.

AU SCIENCE v2
This goes to ChatGPT "Atom Underground - Work"
