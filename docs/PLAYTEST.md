# Atom Underground — playtest guide (real iPhone or iPad)

Everything so far was tested in Chromium emulation (`docs/TEST-RESULTS.md`). These are the things only a real device and a
real player can tell us. Allow two or three short sessions rather than one long one.

## Before you start

1. Deploy the site zip's `atom-underground-site` folder to the existing Netlify site (don't rename the site).
2. On the iPhone or iPad, open the site in Safari, then Share → Add to Home Screen. Play from the home-screen icon.
3. Make a new player with Penny's name. Try the PIN once on a second, throwaway player (the PIN rule: lose it, restart).

## Device checks (an adult can do these in ten minutes)

| Check | How | Expected |
|---|---|---|
| Music and sound | Settings → Music, Sound effects | Both play; the volume slider works |
| Silent switch | Flip the ring/silent switch | Note what happens (iOS may mute web audio) |
| Phone call or alarm | Let a call or timer interrupt a fight, then come back | Music and sound recover after a tap |
| App switch | Go to the home screen mid-dodge, come back | The dodge round paused; a 3-second countdown |
| Read aloud | Settings → Read text aloud | Dialogue is spoken; a new line stops the old one |
| Touch | D-pad, A and B; drag in a dodge round | No missed taps, no page scrolling or zooming |
| Tap to walk | Tap a spot on the map; tap a friend or a sign | The Captain walks there (round walls) or walks up and talks; a stray tap while scrolling does not walk |
| The A bubble | Stand facing a friend, a sign or a console | A small green A shows over it; none over plain walls; it hides while walking |
| Backup file in the home-screen app | Menu → Save → Download save backup, playing from the home-screen icon | Note whether iOS offers to save the file (it may open a preview instead); then try the same in Safari |
| Left-handed | Settings → Left-handed | Buttons swap sides |
| Larger text | Settings → Text size → Extra large | Panels still fit; every button reachable |
| Saving | Close the app in the middle of a puzzle, reopen | Back at the last save (the game saves after big moments and at every campfire rest); finished missions and rewards are never lost |
| Save Code | Menu → Save → copy; on a second device, Restore a backup or Save Code → paste | Same game, same place |
| Backup file | Menu → Save → Download save backup; find the file (Files / Downloads); on the title, Restore a backup or Save Code → Choose a backup file → Load as a new player | Same game, same place; nothing loads until you choose |
| Offline | Play once online, then airplane mode and reopen | The game still opens and plays |

## Watching Penny play (please don't help unless she asks)

* Where does she get stuck, and for how long? Does she find the radio button (Mom's hints)?
* What does she read, and what does she tap through? Is any text too long?
* Which fights feel too hard or too easy? (Settings → Challenge / Chill, and No-damage mode, exist for this.)
* What does she laugh at, and what does she ask about?
* Does she notice and use the green A bubble, or tap past it?
* Menu → Playtest has a place for her notes ("I want more of…") and a Copy notes button.

## The newest content, without replaying the campaign

The source zip (`atom-underground-source.zip`, sent alongside the site zip) has a Save Code for a finished game at
`atom-underground-repo/tests/fixtures/act3-complete.txt`. Open that file, copy its text, then on the title choose
**Restore a backup or Save Code**, paste it and load it as a new player. The game opens inside the bacterium expedition: walk out the
left exit to the Carbon Gate, then rest at Dad's campfire and travel to the Station Garden. Then try:

* **The party**: Mom has a "!" at the station. Tag Town, Tag Square, talk to Neon. Afterwards, the theater door
  (Tag Square) offers an encore.
* **Nine expeditions**: step on the station pad → Carbon Gate → the beacons (bottom right). Four are the family
  trips (Dad's blood, Dad's muscle, Mom's nerve and Bro's cheek; finishing all four earns the family tour badge). The
  newest three are a yeast cell in Mom's bread dough, a paramecium from Dad's rain barrel, and the Captain's own skin.
  The nine lamps by the console light up as trips are finished; all nine earn the Every expedition badge and a
  campfire talk.
* **Hologram sims**: talk to Bro at the station (now including the Grayout Eraser). The same panel has Bro's element
  of the day.
* **After the ending**: friends hang out where you met them; Drab's old crate (the Gray Factory's Lost and Found) and
  Smog's old filter (the refinery) hold letters from far away; the trophy wall between the station flowerbeds fills in.
* **Menu → Journal → Goals** lists everything that's left.

## Science review

`docs/SCIENCE.md` marks every claim TB (textbook), SC (search-corroborated) or SIM (a stated simplification). The
newest sections (the four family trips, the yeast cell, the paramecium, the Captain's skin, the party, friends after the ending) are the ones that most need the
independent check. The cheek cell's size now reads "tens of micrometers; sizes vary", with one study's group averages (about 54–77 µm) as the ruler's labeled example (Nov 12).

## Reporting a problem

Device and iOS version; what you did; what happened; what you expected. If you can, copy a Save Code at that moment
(Menu → Save) so the exact game can be loaded and checked.
