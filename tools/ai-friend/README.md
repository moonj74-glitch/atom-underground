# Talk with a friend (optional, uses Claude API credits)

A met element friend can talk back with the Captain, in its own voice, from its Dex page ("Talk with Neon").
It runs only on Jason's PC, through the small helper in this folder. The game itself is unchanged: opened from
GitHub Pages, a file, a phone or the tests, there is no Talk button and no request of any kind.

## Switch it on (Windows, once)
1. Python 3.10 or newer, then in a terminal: `py -m pip install anthropic`
2. Make a user environment variable named `BACKGROUND_ANTHROPIC_API_KEY` holding an API key from the Claude
   Console. (Not `ANTHROPIC_API_KEY`: that one would make Claude Code on the same PC bill the API.) The key is
   never written into this repo or sent to the browser.

## Use it
1. Double-click `Start Talk with a friend.bat`. A small window says it is ready. It does not open a browser.
2. Open `http://127.0.0.1:8766/` in your browser yourself.
3. Open the Dex, pick a friend you've met, and press **Talk with …**. Close the helper's window to stop.

Saves made at `http://127.0.0.1:8766/` are separate from the GitHub Pages copy (each web address keeps its own).
Move progress with a Save Code if needed.

## Limits and spending
- Model `claude-opus-5-5`, low effort, short answers. Server-side fallbacks are on: if the model declines a
  question, the API may answer with a fallback model instead (priced here at up to $5/$25 per million tokens).
- At most **$2.00 a day** (change with `--max-dollars-per-day`, up to 20) and **6 questions a minute**
  (`--per-minute`). Before each question the most it could cost is counted; past the cap the friend says it needs
  a rest and nothing is sent. Spending per day is kept in `usage.json` here (ignored by git).
- What the player types is never saved or printed. The game sends only that friend's own Dex card, the message,
  the last six turns and the area's name.

## What the friends are told
The fixed instructions are `SYSTEM` in `ai_friend.py`. In short: speak as that element, call the player
"Captain" and never by a real name; keep to the card and basic school science, say "I'm not sure" rather than
guess; keep the game's correction table (salt is a lattice; noble gases "generally unreactive"; radioactivity is
not chemical reactivity; models are labeled; neutral is not safe to drink); leave the two open questions open
(earthworm cell size, neutralizer vs scrubber); villains defeated, not redeemed; shinies are not isotopes; no
recipes or steps for real experiments, fire, explosions, poisons, weapons or drugs; no personal details; tell a
trusted grown-up if something is wrong; say plainly it is an AI playing a character.

## Safety checks in the helper
Listens on 127.0.0.1 only. Checks the Host and Origin headers and a per-run token that only its own page carries,
so another web site can't use it. Bodies over 8 KB, wrong types and malformed friend cards are refused. Replies
lose links and angle brackets and are cut to 600 characters.

## Tests
`python -m unittest discover -s tools/ai-friend -p "test_*.py"` (a fake client stands in for the API; the real
SDK test builds a request with a mock transport, so nothing is sent). `node tests/unit.js` section F checks that
the game keeps the feature off everywhere except the helper's page.
