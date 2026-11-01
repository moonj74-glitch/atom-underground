/* ===================== ATOM UNDERGROUND — THE PARTY ===================== */
/* After the homecoming, Mom passes on an invitation: Neon is putting the show back on in Tag Town, “A Noble Evening”,
   and the Captain is the guest of honor. Tag Square gets bunting and paper lanterns; friends from all three acts come,
   and so do Mom and Bro, in person (Dad and the Cuddle Fox walk with the Captain as always; the fox gets a party hat). Talking to Neon starts the show: a few words from the guests, Dad plays something to
   dance to, everybody dances, Bro takes a group photo (a Journal postcard) and the Captain gets the “Guest of honor”
   badge, once. Saved as flags.partyAsk and flags.partyDone. The guests and the crew stay until the Captain leaves
   Tag Town (PARTY.here, not saved); the decorations stay for good.
   The villains are not invited: they were defeated, not redeemed. Character dialogue; the only science in it repeats
   what the game already teaches (lantern flames need oxygen; a catalyst isn't used up; iron in blood helps carry
   oxygen; hydrogen dates from the very beginning). */
BADGES.party = { icon: '✦', name: 'Guest of honor' };
const PARTY = { here: false, dance: 0, flash: 0, encore: false };
const PARTY_DANCE_MS = 9000;
/* Tag Square, with an aisle up column 12 so the Captain can walk straight up to Neon at (12, 5) */
const PARTY_GUESTS = [
  { k: 'Ne', x: 12, y: 5, host: true,
    after: 'Bravo, darling. Bravo! The theater is open every night now. Come back anytime.' },
  { k: 'H', x: 10, y: 6,
    chat: 'I’ve been to a lot of parties. The first one was the beginning of the universe. This one has better snacks.',
    show: 'I’m the smallest guest here, and I came the farthest. All the way from the very beginning!',
    after: 'Best party since the Big Bang. And I would know.' },
  { k: 'C', x: 9, y: 6,
    chat: 'I built the stage. Well, I linked up with a lot of helpers. Linking up is what I do best.',
    after: 'The stage held. I never doubted it for a second.' },
  { k: 'O', x: 14, y: 6,
    chat: 'I wasn’t going to come. Then Neon explained there’d be lanterns, and lantern flames need oxygen. So really, I’m essential.',
    show: 'Every lantern flame in this square is burning with my help. You’re welcome, everybody!',
    after: 'I’m staying until the last lantern goes out. Professionally.' },
  { k: 'Na', x: 10, y: 8,
    chat: 'Look, look! My REAL name tag! Na! Sodium! Do you want it? No, wait, I need it. Do you want a snack instead?',
    show: 'I’m wearing my real name tag tonight! Sodium! Na! Nobody stamped it gray!',
    after: 'Best. Party. Ever. I gave away eleven snacks!' },
  { k: 'Cl', x: 11, y: 8,
    chat: 'The music’s too quiet, the lanterns are too yellow, and this is the best night of my life. Don’t tell anyone.',
    show: 'And I’m standing next to Sodium on purpose this time. Nobody made us.',
    after: 'Fine. It was a good party. I have notes, but it was good.' },
  { k: 'Pt', x: 14, y: 7,
    chat: 'I helped the party planning go faster. And look at me: not used up at all. Catalysts never are.',
    after: 'I’ll leave exactly the way I arrived. Sparkly.' },
  { k: 'K', x: 13, y: 8,
    chat: 'In, out, in, out! Sorry, I’m dancing. I’ve been dancing since the cell woke up.',
    after: 'My feet are tired. Do I have feet? Something is tired.' },
  { k: 'Fe', x: 15, y: 8,
    chat: 'In your blood I help carry oxygen. Tonight I’m carrying the snack table. Same energy.',
    after: 'The snack table is still standing. So am I. Steady.' },
];
const PARTY_CREW = [
  { id: 'pmom', who: 'mom', x: 14, y: 5, spr: 'person', name: 'Mom',
    chat: 'First time Bro has shrunk me. It’s much nicer than talking to you through a radio.',
    after: 'We’ll head home in a bit. Stay as long as you like, Captain.' },
  { id: 'pbro', who: 'bro', x: 10, y: 5, spr: 'person', name: 'Bro',
    chat: 'I shrank the whole family to get here. Mom was very calm about it. The sandwich was not.',
    after: 'Got the photo! It’s in your Journal, under Postcards.' },
];
const partyOn = f => !!f.partyAsk && (!f.partyDone || (PARTY.here && S.pos.map === 'town'));
const partyGuests = () => PARTY_GUESTS.filter(g => S.friends[g.k]);
/* the crew are at the party in person, so Mom and Bro aren't “on the radio” there */
const partyCrewHere = () => S.pos.map === 'town' && partyOn(S.flags);

/* ---------- the invitation (talking to Mom at the station after the homecoming) ---------- */
function partyInvite() {
  S.flags.partyAsk = true; saveGame();
  say([['mom', 'Captain, a message just came in over the radio. From Tag Town!'],
    ['mom', 'Neon is putting the show back on: “A Noble Evening.” And you’re the guest of honor.'],
    ['bro', 'A party? In Tag Square? I’m coming. I’ll bring snacks. Regular-sized snacks.'],
    ['dad', 'I’ll bring the guitar. Obviously.'],
    ['fox', '(The Cuddle Fox’s ears go straight up. It heard “party.”)'],
    ['mom', 'We’ll all meet you there, in person this time. Step on the pad and pick Tag Town.']],
  () => { buildEnts(); updateObjective(); toast('Invitation: “A Noble Evening” in Tag Town', 3000); });
}

/* ---------- Tag Square: who is there ---------- */
function partyEnts(map, f, add) {
  if (map !== 'town') { PARTY.here = false; return; }
  if (!partyOn(f)) return;
  const done = !!f.partyDone;
  partyGuests().forEach(g => add({ id: 'party' + g.k, x: g.x, y: g.y, spr: 'blob', pal: blobPal(...FRIENDS[g.k].pix), label: g.k, float: g.k === 'H', name: FRIENDS[g.k].name, dance: true,
    talk: g.host ? partyHost : () => say([[g.k, done ? g.after : g.chat]]), mark: g.host ? () => !S.flags.partyDone : undefined }));
  PARTY_CREW.forEach(c => add({ id: c.id, x: c.x, y: c.y, spr: c.spr, pal: PALS[c.who], crew: c.who, dir: 'down', name: c.name, dance: true,
    talk: () => say([[c.who, done ? c.after : c.chat]]) }));
}
function partyHost() {
  if (S.flags.partyDone) return say([['Ne', PARTY_GUESTS[0].after]]);
  say([{ who: 'Ne', text: 'Darling, you made it! Everyone’s here. Shall we start the show?', choices: [
    { label: 'Start the show!', fn: partyShow },
    { label: 'Mingle first', fn: () => say([['Ne', 'Of course. Say hello to everyone, darling. The stage will wait for its star.']]) }] }]);
}
function partyShow() {
  const lines = [['Ne', 'Places, everyone! The guest of honor is here!'],
    ['Ne', 'Tag Town proudly presents, back by popular demand: “A Noble Evening,” starring the Captain!']];
  partyGuests().forEach(g => { if (g.show) lines.push([g.k, g.show]); });
  lines.push(['fox', '(The Cuddle Fox is wearing a tiny party hat. Nobody knows where it found a party hat.)'],
    ['mom', 'You gave Tag Town its names back, cleared the air in the Reaction Wastes and got a whole cell working again. I’m so proud of you, Captain.'],
    ['dad', 'And now, ladies and gentlemen and elements… something to dance to!']);
  say(lines, partyDance);
}
function partyDance() {
  const played = playRequest('turca'); // Mozart's Rondo alla turca (public domain); the Music setting is not changed
  PARTY.dance = performance.now();
  const has = k => S.friends[k], moves = [];
  if (has('H')) moves.push('Hydrogen bobs up and down');
  if (has('Na') && has('Cl')) moves.push('Sodium and Chlorine do a very close two-step');
  if (has('K')) moves.push('Potassium goes in, out, in, out');
  moves.push('the Cuddle Fox spins in circles');
  const list = moves.length > 1 ? moves.slice(0, -1).join('. ') + '. And ' + moves[moves.length - 1] : moves[0];
  say([['sign', played ? 'Dad plays Mozart’s fast one, and everybody dances.' : 'The music is off, so Dad hums and everybody claps the beat.'],
    ['sign', list[0].toUpperCase() + list.slice(1) + '.'],
    ['bro', PARTY.encore ? 'Encore photo! Squish in, everybody!' : 'Group photo! Everybody squish in. Captain, front and center!']], PARTY.encore ? partyEncoreEnd : partyPhoto);
}
/* the encore (after the party, from the theater door): everyone comes back to Tag Square for one more dance and
   another photo. Nothing new is saved or paid; the crowd stays until the Captain leaves Tag Town, as before. */
function partyEncore() {
  PARTY.here = true; PARTY.encore = true; buildEnts();
  say([['Ne', 'An encore? Darling, you spoil us! Everyone, to Tag Square!'], ['dad', 'One more song. I knew I should have tuned up.']], partyDance);
}
function partyEncoreEnd() {
  PARTY.flash = performance.now(); PARTY.encore = false; SFX.ok();
  say([['bro', 'Got it! That one’s even better. I’m keeping both.'], ['Ne', 'Bravo, darling. Bravo!']]);
}
function partyPhoto() {
  PARTY.flash = performance.now(); PARTY.here = true; SFX.ok();
  const gift = !S.cos.includes('partyhat'); // the guest of honor gets a party hat (the same one Bro's workshop sells)
  if (gift && !S.wear) S.wear = 'partyhat'; // put on straight away unless the Captain is already wearing something
  grant({ flags: { partyDone: true }, cos: ['party', 'partyhat'] }, () => {
    buildEnts();
    say([['bro', 'Got it! It’s going in your Journal, under Postcards.'],
      ['Ne', 'Bravo, darling! The theater is open every night now, and Tag Town is keeping the decorations up.'],
      ...(gift ? [['Ne', S.wear === 'partyhat' ? 'And a party hat for the guest of honor. It suits you, darling.' : 'And a party hat for the guest of honor. Bro’s workshop at the factory gate can swap it on whenever you like.']] : []),
      ['dad', 'Best gig I’ve ever played. Don’t tell the station garden.']]);
  });
}
function partyObjective(f) {
  if (S.pos.map === 'town' && f.partyAsk && !f.partyDone) return ['The party is in Tag Square (northwest)! Talk to Neon to start the show.'];
  return null;
}

/* ---------- decorations: bunting and paper lanterns over Tag Square from the invitation on ---------- */
/* strings hang from the theater roof to the rock, and from the rock to the old factory (tile coordinates) */
const PARTY_STRINGS = [[8.95, 4.15, 13, 3.55], [16, 3.55, 23, 4.15]];
const PARTY_COLS = ['#ff7fbf', '#ffd23f', '#78f0c6', '#6fe8ff', '#c39bff', '#ff9a5a'];
const partyDecor = () => S.pos.map === 'town' && !!S.flags.partyAsk;
function partyLanterns() { // world pixel positions of the lanterns, every few tiles along each string
  const out = [];
  PARTY_STRINGS.forEach(([x1, y1, x2, y2], si) => {
    const n = Math.max(2, Math.round((x2 - x1) / 1.4));
    for (let i = 1; i < n; i++) { const u = i / n, sag = .55; out.push([(x1 + (x2 - x1) * u) * TS, (y1 + (y2 - y1) * u + sag * 4 * u * (1 - u)) * TS + 3]); }
  });
  return out;
}
function fxParty(c, t, cx, cy, ox, oy) {
  if (!partyDecor()) return;
  const still = S.set.reduced, X = wx => Math.round(wx - cx + ox), Y = wy => Math.round(wy - cy + oy);
  PARTY_STRINGS.forEach(([x1, y1, x2, y2], si) => {
    const sag = .55, steps = Math.round((x2 - x1) * TS / 5);
    for (let i = 0; i <= steps; i++) {
      const u = i / steps, wx = (x1 + (x2 - x1) * u) * TS, wy = (y1 + (y2 - y1) * u + sag * 4 * u * (1 - u)) * TS;
      c.fillStyle = '#3a2a55'; c.fillRect(X(wx), Y(wy), 5, 1); // the string
      if (i === steps) break;
      const sway = still ? 0 : Math.round(Math.sin(t / 500 + i * .9 + si) * .8);
      c.fillStyle = PARTY_COLS[(i + si * 2) % PARTY_COLS.length]; // a little pennant
      c.fillRect(X(wx) + 1, Y(wy) + 1, 3, 1); c.fillRect(X(wx) + 1 + (sway > 0 ? 1 : 0), Y(wy) + 2, 2, 1); c.fillRect(X(wx) + 2 + sway, Y(wy) + 3, 1, 1);
    }
  });
  partyLanterns().forEach(([wx, wy], i) => {
    const sx = X(wx), sy = Y(wy);
    c.fillStyle = '#3a2a55'; c.fillRect(sx, sy - 2, 1, 2);
    c.fillStyle = i % 2 ? '#ff9a5a' : '#ffd23f'; c.fillRect(sx - 2, sy, 5, 4);
    c.fillStyle = '#fff3c4'; c.fillRect(sx - 1, sy + 1, 3, 2);
    c.fillStyle = 'rgba(58,42,85,.6)'; c.fillRect(sx - 2, sy + 4, 5, 1);
  });
  // confetti while everybody dances
  const e = t - PARTY.dance;
  if (!still && PARTY.dance && e >= 0 && e < PARTY_DANCE_MS) {
    const V = VIEW * TS, fade = e > PARTY_DANCE_MS - 1500 ? (PARTY_DANCE_MS - e) / 1500 : 1;
    c.globalAlpha = Math.max(0, fade);
    for (let i = 0; i < 46; i++) {
      const x = (i * 53 + Math.round(Math.sin(e / 400 + i) * 6)) % V, y = (Math.round(e / (14 + i % 5)) + i * 71) % (V + 20) - 10;
      c.fillStyle = PARTY_COLS[i % PARTY_COLS.length]; c.fillRect(x, y, (e / 120 + i) % 4 < 2 ? 2 : 1, 2);
    }
    c.globalAlpha = 1;
  }
}
/* warm light from each lantern (called by fxLight with its glow helper) */
function partyGlows(glow) { if (partyDecor()) partyLanterns().forEach(([wx, wy], i) => glow(wx, wy + 2, i % 2 ? '255,170,110' : '255,214,120', .75, true, .2)); }
/* everybody bounces while the music plays (nothing moves with Reduce motion) */
function partyHop(t, seed) {
  if (!PARTY.dance || S.set.reduced || S.pos.map !== 'town') return 0;
  const e = t - PARTY.dance; if (e < 0 || e > PARTY_DANCE_MS) return 0;
  return Math.round(Math.abs(Math.sin(e / 150 + seed)) * 3);
}
/* the Cuddle Fox's party hat, between its ears (x, y: where the fox sprite is drawn) */
function partyHat(c, x, y) {
  c.fillStyle = '#ff7fbf'; c.fillRect(x + 6, y + 2, 5, 1); c.fillStyle = '#ffd23f'; c.fillRect(x + 7, y + 1, 3, 1);
  c.fillStyle = '#ff7fbf'; c.fillRect(x + 8, y, 1, 1); c.fillStyle = '#ffffff'; c.fillRect(x + 8, y - 1, 1, 1);
}
/* the camera flash for the group photo: a soft white fade (skipped with Reduce motion) */
function partyFlash(c, t) {
  if (!PARTY.flash || S.set.reduced) return;
  const e = t - PARTY.flash; if (e < 0 || e > 500) return;
  c.fillStyle = `rgba(255,255,255,${(.55 * (1 - e / 500)).toFixed(3)})`; c.fillRect(0, 0, VIEW * TS, VIEW * TS);
}

/* ---------- the group photo, drawn for the Journal's postcards ---------- */
function partyPostcard(x, cx, cy, px, py) {
  const W = 12 * TS, H = 7 * TS, X = wx => Math.round(wx - cx * TS), Y = wy => Math.round(wy - cy * TS);
  PARTY_STRINGS.forEach(([x1, y1, x2, y2], si) => {
    const sag = .55, steps = Math.round((x2 - x1) * TS / 5);
    for (let i = 0; i < steps; i++) {
      const u = i / steps, sx = X((x1 + (x2 - x1) * u) * TS), sy = Y((y1 + (y2 - y1) * u + sag * 4 * u * (1 - u)) * TS);
      if (sx < -5 || sy < -4 || sx > W || sy > H) continue;
      x.fillStyle = '#3a2a55'; x.fillRect(sx, sy, 5, 1);
      x.fillStyle = PARTY_COLS[(i + si * 2) % PARTY_COLS.length]; x.fillRect(sx + 1, sy + 1, 3, 1); x.fillRect(sx + 1, sy + 2, 2, 1); x.fillRect(sx + 2, sy + 3, 1, 1);
    }
  });
  partyGuests().forEach(g => { const px = X(g.x * TS), py = Y(g.y * TS) + 2; drawSprite(x, SPR.blob, px, py, blobPal(...FRIENDS[g.k].pix), false); fxFamily(x, g.k, px, py); });
  PARTY_CREW.forEach(c => { const qx = X(c.x * TS), qy = Y(c.y * TS); drawSprite(x, SPR.personDown, qx, qy, PALS[c.who], false); fxCrew(x, c.who, 'down', qx, qy, false); });
  partyHat(x, px - 15, py + 4); // the fox (drawn with the Captain and Dad) keeps its hat on
  // the confetti in the photo is frozen mid-air
  for (let i = 0; i < 26; i++) { x.fillStyle = PARTY_COLS[i % PARTY_COLS.length]; x.fillRect((i * 53) % W, (i * 37 + 11) % H, 2, 2); }
}
POSTCARDS.push({ id: 'party', need: 'partyDone', map: 'town', who: 'Ne', note: '“A Noble Evening,” starring the Captain. Encore! Encore!', at: [6, 3], spot: [6, 6], extra: partyPostcard, guests: PARTY_GUESTS.map(g => g.k) });
