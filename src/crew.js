/* ===================== ATOM UNDERGROUND — THE CREW BETWEEN MISSIONS ===================== */
/* Campfire talks: each rest at a campfire plays the next crew conversation that fits where the story is, each one
   once (flags ct1, ct2, …, saved with the rest). Talks have a window, so nobody reminisces about Drab's factory from
   inside the cell. When there's nothing new, Dad's usual campfire lines play.
   Character dialogue: any science in it is only what the game already teaches (listed in docs/SCIENCE.md). The Captain
   never speaks. A line from an element friend is left out if that friend hasn't joined yet. */
const CAMP_TALKS = [
  { id: 'ct1', story: true, title: 'First campfire', when: f => !f.smogDone, lines: [
    ['dad', 'First campfire of the trip. I tuned the guitar on the way down. Mostly.'],
    ['bro', 'Fun fact: the Shrink Drive shrank the guitar too. Every string is now extremely small.'],
    ['dad', 'Still in tune, though.'],
    ['fox', '(The Cuddle Fox curls up by the fire, one ear still listening.)'],
    ['mom', 'I’m on the radio whenever you need me, Captain. Get some rest. You did good today.']] },
  { id: 'ct2', story: true, title: 'The outpost', when: f => f.bossDone && !f.drabDone, lines: [
    ['bro', 'Can we talk about how you beat a Gray Factory outpost with a pencil core and a water model?'],
    ['dad', 'Graphite and a little chemistry. That’s my Captain.'],
    ['bro', 'I’m adding it to my slide. My one slide. It’s getting crowded.']] },
  { id: 'ct3', story: true, title: 'Glowing caves', when: f => f.passArrive && !f.drabDone, lines: [
    ['mom', 'How’s the Element Underground looking from down there?'],
    ['dad', 'Glowing caves, chatty elements, and a fox who thinks every crystal is a snack.'],
    ['fox', '(The Cuddle Fox licks a crystal. It is not a snack.)'],
    ['mom', 'Drab can stamp all the fake tags he likes. He can’t change how many protons an atom has. That’s who it really is.']] },
  { id: 'ct4', story: true, title: 'Four drummers', when: f => f.eraserDone && !f.smogDone, lines: [
    ['dad', 'That Grayout Eraser wanted everybody the same color.'],
    ['bro', 'Same color, same tag, same job. Boring AND wrong.'],
    ['mom', 'Different is useful. Copper carries current, rubber stops it, glass lets light through. That’s why each one gets its own job.'],
    ['dad', 'Like a band. You don’t want four drummers.'],
    ['bro', 'I would LOVE four drummers.']] },
  { id: 'ct5', story: true, title: 'Lost and Found', when: f => f.drabDone && !f.smogDone, lines: [
    ['bro', 'Drab’s crate is in the Lost and Found. I checked the label twice.'],
    ['dad', '“Definitely Not Director Drab.” He had a gift for labels, I’ll give him that.'],
    ['mom', 'One villain down. I’m proud of you, Captain. Now rest. Smog won’t clean up after himself.']] },
  { id: 'ct6', story: true, title: 'That smell', when: f => f.marshArrive && !f.smogDone, lines: [
    ['dad', 'I’d know that smell anywhere.'],
    ['bro', 'You said that last time.'],
    ['dad', 'And I was right last time.'],
    ['mom', 'Pollution can be traced, Captain. Every mess has a source. Follow it back and you’ll find Smog.']] },
  { id: 'ct7', story: true, title: 'A well-rested reactant', when: f => f.catalystDone && !f.gloomDone, lines: [
    ['Pt', 'I never get tired, you know. A catalyst comes out of a reaction exactly the same as it went in.'],
    ['dad', 'Must be nice. I come out of every adventure needing a nap.'],
    ['bro', 'Dad, you’re not a catalyst. You’re a reactant.'],
    ['dad', 'A well-rested reactant.']] },
  { id: 'ct8', story: true, title: 'Clear skies', when: f => f.smogDone && !f.gloomDone, lines: [
    ['dad', 'Look up, Captain. You can see the cavern lights again. No smoke.'],
    ['mom', 'The marsh is clearing and the springs are calming, because you stopped the releases at the source.'],
    ['bro', 'Smog is still inside his own particle filter, by the way. It works perfectly.'],
    ['fox', '(The Cuddle Fox sneezes. Even the fox thinks it smells better now.)']] },
  { id: 'ct9', story: true, title: 'Going up', when: f => f.memArrive && !f.gloomDone, lines: [
    ['dad', 'We went DOWN to atoms, and now we’re going UP to a cell. My sense of size is broken.'],
    ['bro', 'Mine too, and I built the machine.'],
    ['mom', 'A cell is enormous next to an atom, and still too small to see without a microscope. Both things are true.']] },
  { id: 'ct10', story: true, title: 'Camping in a worm', when: f => f.transportDone && !f.gloomDone, lines: [
    ['dad', 'I just want to say it out loud: we are camping inside one cell of an earthworm.'],
    ['bro', 'An earthworm from OUR garden. We’re basically home.'],
    ['dad', 'Home is weird now.'],
    ['K', 'In! Out! In! Sorry. I’m still excited about the channels.']] },
  { id: 'ct11', story: true, title: 'Keeping the pages in order', when: f => f.copyDone && !f.gloomDone, lines: [
    ['mom', 'You copied a gene today, one base at a time. Cells do that every single day.'],
    ['bro', 'I tried to copy my notes once. I lost a page.'],
    ['P', 'That’s why I hold the backbone together. Somebody has to keep the pages in order.']] },
  { id: 'ct12', story: true, title: 'Like tokens', when: f => f.atpDone && !f.gloomDone, lines: [
    ['dad', 'So the cell takes the energy in sugar and stores it in ATP, and the mitochondria do most of that work.'],
    ['bro', 'And then the cell spends the ATP. Like tokens.'],
    ['dad', 'Like Discovery Tokens! I knew those were educational.'],
    ['mom', '…That’s actually not a bad comparison.']] },
  { id: 'ct13', story: true, title: 'The night before', when: f => f.coreArrive && !f.gloomDone, lines: [
    ['dad', 'Big one tomorrow, Captain. Want a song first?'],
    ['fox', '(The Cuddle Fox rests its head on your boot.)'],
    ['mom', 'Whatever happens in there, we’re with you. All of us, and every friend you’ve made down here.'],
    ['bro', 'And I triple-checked the Shrink Drive. You will NOT turn into a sandwich.']] },
  { id: 'ct14', title: 'We did it', when: f => f.gloomDone, lines: [
    ['dad', 'We did it. The whole cell. The garden. Everything.'],
    ['mom', 'You did it, Captain. We helped.'],
    ['bro', 'I’d like the record to show I also helped a little.'],
    ['dad', 'The record shows it, Bro.'],
    ['fox', '(Proud fox noises.)']] },
  { id: 'ct15', title: 'What’s next?', when: f => f.finaleDone && (f.plantArrive || f.bactArrive), lines: [
    ['bro', 'A plant cell, a bacterium… what’s next, a mushroom?'],
    ['dad', 'Don’t give the Shrink Drive ideas.'],
    ['mom', 'There’s always something new to look at. That’s the best part of science.']] },
  { id: 'ct16', title: 'Hologram victory', when: f => f.simDrab || f.simSmog || f.simGloom, lines: [
    ['dad', 'I watched you beat a villain hologram. Same fight, twice the style.'],
    ['bro', 'The hologram sulked afterwards. I did NOT program it to sulk.']] },
  { id: 'ct17', title: 'A second slide', when: (f, st) => st.cos.some(c => c.startsWith('fam-')), lines: [
    ['bro', 'You finished a whole family on the periodic table! That’s going on the slide.'],
    ['dad', 'He’s going to need a second slide.'],
    ['bro', '…I have been thinking about a second slide.']] },
  // middles of the acts and the expeditions (added later; each still keeps to its part of the story)
  { id: 'ct18', story: true, title: 'Twins', when: f => f.minesArrive && !f.drabDone, lines: [
    ['mom', 'The carbon twins have the same number of protons and different numbers of neutrons. Both are still carbon.'],
    ['dad', 'Like me and my brother. Same family, different haircuts.'],
    ['bro', 'You don’t have a brother.'],
    ['dad', '…It was a hypothetical brother.']] },
  { id: 'ct19', story: true, title: 'Market day', when: f => f.marketArrive && !f.drabDone, lines: [
    ['bro', 'For the record, I bought nothing at the Material Market.'],
    ['dad', 'He bought three things.'],
    ['bro', 'Two things and a gift. The gift doesn’t count.'],
    ['fox', '(The Cuddle Fox is wearing the gift. It is a very small hat.)']] },
  { id: 'ct20', story: true, title: 'Never lost', when: f => f.worksArrive && !f.smogDone, lines: [
    ['mom', 'Smog’s logs say atoms disappear in reactions. They don’t. They rearrange into new substances.'],
    ['bro', 'Atoms: never lost, just rearranged. Like my socks.'],
    ['dad', 'Your socks are definitely lost.']] },
  { id: 'ct21', story: true, title: 'Chill', when: f => f.springsArrive && !f.smogDone, lines: [
    ['mom', 'Neutralizing the acidic water helps. Stopping whatever makes it acidic matters even more.'],
    ['Ca', 'Limestone, at your service.'],
    ['dad', 'Calcium: the calming element.'],
    ['Ca', 'I prefer “chill.”']] },
  { id: 'ct22', story: true, title: 'The library', when: f => f.nucArrive && !f.gloomDone, lines: [
    ['bro', 'A library inside a nucleus. Do they charge late fees?'],
    ['mom', 'No borrowing at all. The instructions stay in the library; copies go out to do the work.'],
    ['bro', 'Honestly, a great system.']] },
  { id: 'ct23', story: true, title: 'The nickname', when: f => f.mitoArrive && !f.gloomDone, lines: [
    ['dad', 'Everybody calls the mitochondria the powerhouse of the cell.'],
    ['bro', 'Everybody.'],
    ['mom', 'It’s a fair nickname. Just remember the rest of the cell is busy too.']] },
  { id: 'ct24', title: 'Overachievers', when: f => f.plantArrive, lines: [
    ['mom', 'Plant cells have chloroplasts AND mitochondria. Both, working side by side.'],
    ['dad', 'Overachievers.'],
    ['bro', 'I respect it.']] },
  { id: 'ct25', title: 'Small but mighty', when: f => f.bactArrive, lines: [
    ['bro', 'No nucleus, but it still has DNA. Respect.'],
    ['dad', 'Small, and it still gets the job done. Like a good fox.'],
    ['fox', '(The Cuddle Fox agrees completely.)']] },
  { id: 'ct26', title: 'Dad’s finger', when: f => f.bloodArrive, lines: [
    ['dad', 'I’d like everyone to know my finger is fine. Completely healed. Barely a scratch.'],
    ['bro', 'Millions of red blood cells in one drop, and you complained about every single one.'],
    ['mom', 'No nucleus, no mitochondria. They give up almost everything to carry oxygen.'],
    ['dad', 'Very noble. Like me, donating my finger to science.'],
    ['fox', '(The Cuddle Fox licks Dad’s finger, just to be sure.)']] },
  { id: 'ct27', title: 'Strong arm', when: f => f.muscleArrive, lines: [
    ['dad', 'So my arm is full of tiny filaments pulling on each other. That explains the guitar solos.'],
    ['bro', 'It explains nothing about the guitar solos.'],
    ['mom', 'Calcium says go, and ATP pays for every pull. That’s every move you make, Captain.'],
    ['fox', '(The Cuddle Fox flexes. Nobody knows which muscles it is using.)']] },
  { id: 'ct28', title: 'Pressing buttons', when: f => f.nerveArrive, lines: [
    ['mom', 'Every time I press the radio button, a signal runs down a nerve cell just like that one.'],
    ['bro', 'So technically, every hint you ever gave us started with sodium rushing in.'],
    ['dad', 'And then potassium flowing out. I was paying attention.'],
    ['fox', '(The Cuddle Fox’s ears twitch. Signal received.)']] },
  { id: 'ct29', title: 'Two slides', when: f => f.cheekArrive && f.foxSlide, lines: [ // once the fox has dug up slide one
    ['bro', 'Slide one, the one the fox dug up: “ATOMS: they’re small.” Slide two, my cheek: “CELLS: they’re also small.” It’s a series now.'],
    ['dad', 'A franchise.'],
    ['mom', 'I’m framing both. Next to the fox’s muddy postcard.'],
    ['fox', '(The Cuddle Fox sniffs the second slide and sneezes.)']] },
  { id: 'ct30', title: 'Bread day', when: (f, s = S) => s.cos.includes('yeastex'), lines: [ // once the yeast trip is finished (the bread is baked)
    ['mom', 'The bread came out lovely. Thank you for checking on the yeast, Captain.'],
    ['dad', 'I had four slices. For science.'],
    ['bro', 'Fun fact: fungi are more closely related to us than to plants.'],
    ['dad', 'So the bread is my cousin?'],
    ['bro', 'A very, very distant cousin. And mostly flour.'],
    ['fox', '(The Cuddle Fox is pretending it didn’t eat the crust.)']] },
  { id: 'ct31', title: 'The rain barrel', when: (f, s = S) => s.cos.includes('pondex'), lines: [ // once the paramecium trip is finished
    ['dad', 'I named our paramecium Pamela. And I put a lid on the rain barrel. Pamela deserves some privacy.'],
    ['bro', 'Dad, there are probably thousands of paramecia in there.'],
    ['dad', 'Then they ALL deserve privacy.'],
    ['mom', 'Water seeps into them all day, and they pump it out all day. That’s dedication.'],
    ['fox', '(The Cuddle Fox has stopped drinking from the rain barrel. For now.)']] },
  { id: 'ct32', title: 'Sunscreen', when: (f, s = S) => s.cos.includes('skinex'), lines: [ // once the skin trip is finished
    ['mom', 'Now you know why I keep handing out sunscreen.'],
    ['dad', 'Melanin does its best. Sunscreen backs it up.'],
    ['bro', 'And a hat. Hats are underrated.'],
    ['fox', '(The Cuddle Fox is lying in the shade. It knew all along.)']] },
  { id: 'ct33', title: 'Nine beacons', when: (f, s = S) => s.cos.includes('allexp'), lines: [ // once every expedition is finished
    ['bro', 'Nine beacons. A leaf, a bacterium, four from the family, Mom’s bread, Dad’s rain barrel and the Captain. I made a chart.'],
    ['dad', 'Of course you did.'],
    ['bro', 'Every one of them had a membrane. Most had a nucleus. Only the plant had chloroplasts. And the red blood cell gave nearly everything up to carry oxygen.'],
    ['mom', 'Different jobs, different shapes, and many of the same small parts doing the work. That’s what I hope you take away, Captain.'],
    ['dad', 'What I took away is that I’m mostly water and good intentions.'],
    ['fox', '(The Cuddle Fox has fallen asleep on Bro’s chart.)']] },
];
/* the next campfire talk for this game, marked heard (the rest saves it); null when there's nothing new */
function campTalk() {
  const f = S.flags, T = CAMP_TALKS.find(c => !f[c.id] && c.when(f, S));
  if (!T) return null;
  f[T.id] = true;
  return T.lines.filter(([who]) => !BYSYM[who] || S.friends[who]);
}

/* ---------- Dad takes requests: any of the game's public-domain pieces, played right away ----------
   Offered at a campfire (once there's somewhere to travel) and by Dad at the station after the ending. The request
   doesn't change the Music setting; the next area's music carries on from it. */
const DAD_SONGS = {
  prelude: 'Bach. I learned this one on a very old guitar with very old strings.',
  canon: 'Pachelbel! I’ve heard this at every wedding I’ve ever been to. Every single one.',
  ode: 'Beethoven! Everybody sing along. Or hum. Humming counts.',
  twinkle: 'The twinkle tune. Mozart wrote a whole set of variations on it, you know.',
  lullaby: 'Brahms’s lullaby. Good for sleepy foxes.',
  turca: 'Mozart, the fast one. Try to keep up, Captain.',
  mountain: 'Grieg. Excellent sneaking music. Bro, stop sneaking.',
};
function playRequest(k) {
  if (!S.set.music || !PID || !ALL_TRACKS[k]) return false;
  if (!ac()) return false;
  musicStop(true); musChain(); musLoad(k); MUS.timer = setInterval(musTick, 120); musTick();
  return true;
}
function dadRequests(after) {
  const ks = Object.keys(ALL_TRACKS);
  const p = openPanel(`${X}<div class="eyebrow">Dad’s guitar</div><h2>Any requests?</h2>
    <div class="opts">${ks.map(k => `<button class="opt" data-tr="${k}">${esc(ALL_TRACKS[k].name)}<small>${esc(ALL_TRACKS[k].by || '')}</small></button>`).join('')}</div>
    <p class="tiny muted">Public-domain classical music, arranged for the game.</p>`, 'lesson', null);
  $$('[data-tr]', p).forEach(b => b.onclick = () => {
    const k = b.dataset.tr; closePanel(true);
    const played = playRequest(k);
    say([['dad', played ? (DAD_SONGS[k] || 'One of my favorites.') : 'Music’s switched off in Settings, Captain, so I’ll just hum it. Hmm-hmm-hmmm.']], after);
  });
}

/* ---------- back home after the ending: the crew at the station have new things to say ---------- */
const AFTER_LINES = {
  mom: ['The garden’s greener every day. The earthworms are working overtime.',
    'I left the radio on, just in case you call to say hi from inside a cell.',
    'Every friend you made down there is still in your Dex. Go say hello sometime.',
    'Bro’s hologram sims are good practice. Just don’t let him make the villains any louder.'],
  dad: ['Home again, and the guitar survived. Want a song, Captain?',
    'The garden sounds busier now. Want me to play along with it?',
    'Your mom says I play too many lullabies. You pick.'],
  fox: ['(The Cuddle Fox brings you a flower from the garden. It looks extremely proud.)',
    '(The Cuddle Fox rolls in the soft, dark soil. The earthworms don’t mind.)',
    '(The Cuddle Fox sits by the Shrink Drive pad, ready for the next trip.)'],
};
const AFTER_I = { mom: 0, dad: 0, fox: 0 };
function crewAfter(who) { const L = AFTER_LINES[who]; return L[AFTER_I[who]++ % L.length]; }
/* after the ending, the crew at the station notice what the Captain is wearing (once per outfit, each time the game is
   opened) */
const OUTFIT_TALK = {
  goggles: { mom: 'Safety goggles! Very responsible, Captain. I approve.', dad: 'Goggles! Now you look like a real scientist. Well, you ARE a real scientist.', bro: 'Nice goggles. Mine are in the drawer with the sandwich. Don’t ask.' },
  partyhat: { mom: 'Still wearing the party hat? Good. Every day should be a little bit of a party.', dad: 'Love the hat, Captain. Should I play something festive?', bro: 'The party hat suits you. The fox keeps looking at it, though.' },
  scarf: { mom: 'That star scarf is lovely. It matches the station lights.', dad: 'A star scarf! Reminds me of all those nights out among the stars.', bro: 'Cool scarf. It has more stars than my star chart.' },
  crown: { mom: 'A crystal crown! Your Majesty, the garden needs watering.', dad: 'Bow before the magnificent Captain! (Dad bows. The fox bows too.)', bro: 'Are those real crystals? Can I scan it? For science?' },
  labcoat: { mom: 'A lab coat! Now you really look like a chemist.', dad: 'Lab coat on. Somebody’s about to discover something.', bro: 'Matching lab coats? We should make it the team uniform.' },
  tophat: { mom: 'A top hat? Very fancy, Captain. Are we going somewhere?', dad: 'A top hat! Now THAT is a look. Neon would be jealous.', bro: 'The top hat makes you about ten centimeters taller. I measured.' },
  cape: { mom: 'The cape looks great. Try not to trip over the earthworms.', dad: 'A cape! Every hero needs one.', bro: 'Capes are a known tripping hazard. It looks awesome, though.' },
  helmet: { mom: 'The old space helmet! That takes me back.', dad: 'The space helmet! Ready for liftoff, Captain?', bro: 'Classic helmet. My fingerprints are still on the visor. Sorry.' },
};
const OUTFIT_SEEN = {};
/* a few residents have a word about the whole journey once the story is over */
const AFTER_RES = {
  r1: 'You saved a whole living cell? Wild. I still like gray rocks, though. Some things don’t change.',
  r2: 'I heard you went inside a living cell. I went inside my house. We both had a big week.',
  r3: 'Names back, the marsh clean, a cell working again. Is there anything you CAN’T do, Captain?',
  frog: 'Ribbit! The marsh is clean, and I hear you fixed a whole living cell too. Busy Captain. Ribbit.',
  worker: 'Every equation still balances. I check them every morning. Same atoms in, same atoms out. Lovely.',
  cellv: 'Every part is working together. And somewhere up there, an earthworm is digging happily. Thank you, Captain.',
};
function outfitNote(who) {
  const w = S.wear, L = w && OUTFIT_TALK[w]; if (!S.flags.finaleDone || !L || !L[who] || OUTFIT_SEEN[who + ':' + w]) return null;
  OUTFIT_SEEN[who + ':' + w] = true; return L[who];
}
function talkDadStation() {
  const f = S.flags;
  if (!f.finaleDone) return say([['dad', f.hydrogen ? 'Ready when you are, Captain. I packed my guitar.' : 'Go see what your brother built. I’ll be right here.']]);
  say([{ who: 'dad', text: outfitNote('dad') || crewAfter('dad'), choices: [{ label: 'Play something', fn: () => dadRequests() }, { label: 'Not now', fn: () => { } }] }]);
}

/* the Journal's campfire section: every talk heard so far, to read again */
/* talks whose story moment has passed (story: true) can't play at a campfire after the ending; a player who missed some
   can hear them here instead, and hearing one counts it as heard */
function missedTalks() { return S.flags.finaleDone ? CAMP_TALKS.filter(c => c.story && !S.flags[c.id]) : []; }
function campHtml() {
  const heard = CAMP_TALKS.filter(c => S.flags[c.id]), missed = missedTalks(), more = CAMP_TALKS.some(c => !c.story && !S.flags[c.id]);
  const missedRow = missed.length ? `<p class="tiny muted">Missed during the story (${missed.length}): tap one to hear it now.</p><div class="row wrap">${missed.map(c => `<button class="btn ghost" data-ct="${c.id}">${esc(c.title)}</button>`).join('')}</div>` : '';
  return `<h3>Campfire talks</h3>${heard.length ? `<p class="tiny muted">${heard.length} of ${CAMP_TALKS.length} heard.${more ? ' Rest at a campfire to hear the next one.' : ''}</p><div class="row wrap">${heard.map(c => `<button class="btn ghost" data-ct="${c.id}">${esc(c.title)}</button>`).join('')}</div>${missedRow}` : missedRow || '<p class="muted">Rest at a campfire to hear the crew talk.</p>'}`;
}
function replayCamp(id, back) {
  const T = CAMP_TALKS.find(c => c.id === id); if (!T || !(S.flags[id] || missedTalks().includes(T))) return;
  if (!S.flags[id]) { S.flags[id] = true; saveGame(); } // a missed story talk, heard from the Journal
  closePanel(true); say(T.lines.filter(([who]) => !BYSYM[who] || S.friends[who]), back);
}

/* ---------- the Cuddle Fox's find: after the ending, it digs something up in the garden (a cosmetic badge) ---------- */
BADGES.slide = { icon: '▭', name: 'Bro’s lost slide' };
function foxFind() {
  const f = S.flags;
  if (!f.finaleDone || f.foxSlide) return say([['fox', f.finaleDone ? crewAfter('fox') : 'The Cuddle Fox wags its whole body. It definitely wants to come along.']]);
  say([['fox', '(The Cuddle Fox digs in the flowerbed, very seriously, and pulls out… a very muddy piece of plastic.)'],
    ['bro', 'Is that… MY SLIDE? My original slide! I lost it before we even left!'],
    ['bro', 'It says “ATOMS: they’re small.” Honestly? Still accurate.'],
    ['dad', 'Frame it, Bro.'],
    ['fox', '(Proud fox noises.)']], () => grant({ flags: { foxSlide: true }, cos: ['slide'] }));
}

/* ---------- defeated, not redeemed: after their fights, Drab's crate (in the factory's Lost and Found) and Smog's own
   particle filter (in the refinery) grumble when you talk to them. After the Gloom Machine, Bro sends the villains back
   to full size, very far from the garden (act3.js), so from then on the crate and the filter are empty and grumpy letters
   from far away turn up in them instead. They were not invited to the party. ---------- */
const GRUMBLES = {
  crate: { first: 'A crate labeled “DEFINITELY NOT DIRECTOR DRAB,” shelved in the factory’s Lost and Found. It sighs.', who: 'drab', lines: [
    'This crate is empty. Move along. Nothing gray to see here.',
    'Is it… COLORFUL out there now? Disgusting. Wonderful. No. Disgusting.',
    'I am a crate. Crates have no opinions about name tags. None. Whatsoever.',
    'If you see the Grayout Eraser, tell it I said… nothing. Crates don’t talk.'],
    party: 'I heard there was a party in Tag Square. With COLORS. And real NAME TAGS. I wasn’t invited. Good. Crates don’t dance.',
    away: 'Drab’s old crate, labeled “DEFINITELY NOT DIRECTOR DRAB,” sits empty in the Lost and Found. Since Bro sent the villains far away, gray letters keep turning up inside it.', letters: [
    'Dear Captain. I am at full size, very far away, in a gray room I painted myself. It is perfect. Do not visit.',
    'Dear Captain. Someone sent me a postcard of Tag Town in COLOR. I have filed it under “Never.”',
    'Dear Captain. I am being ordinary, quietly, as planned. It is going well. This letter is not a cry for help.',
    'Dear Captain. If the Grayout Eraser ever rolls out from under that conveyor belt, tell it I said… nothing.'],
    partyLetter: 'Dear Captain. I heard there was a party in Tag Town. With COLORS. I was not invited. Good. I would not have come.' },
  filter: { first: 'Smog’s own particle filter. It works perfectly. Something inside is coughing politely.', who: 'smog', lines: [
    'Mmmf! It’s so CLEAN in here. I hate it.',
    'Do you know how many particles this thing catches? ALL of MINE.',
    'I’d like to file a complaint about the air quality. It’s far too good.',
    'Fine! You win! Again! Now please stop visiting, it’s embarrassing.'],
    away: 'Smog’s old particle filter, empty and spotless. Since Bro sent the villains far away, sooty notes keep turning up inside it.', letters: [
    'Dear Captain. I am back at full size and the air here is TERRIBLY clean. Someone planted trees. On purpose.',
    'Dear Captain. I tried to start a smoke club. Nobody came. They were all outside, breathing.',
    'Dear Captain. I would like to file a complaint about the air quality. It is far too good. —B. v. S.',
    'Dear Captain. Fine! You win! Again! Please stop reading my letters, it’s embarrassing.'],
    partyLetter: 'Dear Captain. A party? With lanterns? Do you know how much smoke a lantern can… oh. Clean lanterns. Of course.',
    party: 'A party? With lanterns? Do you know how much smoke a lantern can… oh. Clean lanterns. Of course they are.' },
};
const GRUMBLE_I = { crate: 0, filter: 0 };
const GRUMBLE_PARTY = {}; // after the party (party.js), each grumbles about it once per visit to the game
function grumble(k) {
  const G = GRUMBLES[k], party = S.flags.partyDone && !GRUMBLE_PARTY[k], away = !!S.flags.gloomDone; // after the Gloom Machine: letters
  if (party) GRUMBLE_PARTY[k] = true;
  const L = away ? G.letters : G.lines;
  say([['sign', away ? G.away : G.first], [G.who, party ? (away ? G.partyLetter : G.party) : L[GRUMBLE_I[k]++ % L.length]]]);
}
/* after the homecoming, three of the first friends visit the recovered garden */
const GARDEN_VISITORS = [
  { k: 'H', x: 6, y: 3, line: 'So THIS is the garden we saved. It’s enormous from up here!' },
  { k: 'Na', x: 9, y: 3, line: 'Can I live here? I want to live here. Everything is so GREEN!' },
  { k: 'Ne', x: 13, y: 7, line: 'Darling, this garden is the best stage I’ve ever seen. And I’ve seen my own theater.' },
];
/* after the ending, the friends from the acts hang out where the Captain met them, each with a line about the place
   (not while they're at the party, and not the friend walking with the Captain, who is right behind Dad) */
const FRIEND_HANGOUTS = [
  { k: 'C', map: 'town', x: 14, y: 4, line: 'Neon’s theater glows every night now. I like to stand here and think about all the ways I could link up. There are a LOT.' },
  { k: 'O', map: 'town', x: 26, y: 11, line: 'The well has water again. I’m the middle of every water molecule in it, you know. Every single one.' },
  { k: 'Cl', map: 'town', x: 27, y: 8, line: 'Real names on every tag in Tag Town. I still have opinions about the paint colors. Good opinions, mostly.' },
  { k: 'He', map: 'pass', x: 14, y: 6, line: 'The Pass is all sorted now! I still float a little when I’m happy, which is always. Have you ever thought about being a balloon?' },
  { k: 'Ar', map: 'pass', x: 17, y: 8, line: 'Nobody wears my tag but me now. I find that extremely calming. I find most things extremely calming.' },
  { k: 'Ga', map: 'pass', x: 12, y: 8, line: 'Predicted before anyone found me, and right where the gap said I’d be. I like to come back and stand near my spot.' },
  { k: 'Mg', map: 'mines', x: 15, y: 7, line: 'The carts run on time now! Did I ever tell you I lost two electrons once? I did? It’s still a good story.' },
  { k: 'Cu', map: 'market', x: 8, y: 5, line: 'Every stall has its right job now. Mine is connecting things, and I’m extremely good at it.' },
  { k: 'Fe', map: 'market', x: 12, y: 6, line: 'I stood here for weeks with the wrong job tag. Now I just stand here. Steadily.' },
  { k: 'N', map: 'market', x: 14, y: 7, line: 'Mostly I hang around in the air. Today I’m hanging around the market. Same thing, more snacks.' },
  { k: 'S', map: 'marsh', x: 14, y: 9, line: 'The marsh smells fine now, and everyone STILL looks at me. Sulfur this, sulfur that.' },
  { k: 'Pt', map: 'works', x: 15, y: 8, line: 'I drop by the Works to speed something up now and then. Then I leave exactly as I arrived. It’s my thing.' },
  { k: 'Ca', map: 'springs', x: 15, y: 9, line: 'The springs are calm now. I like to think I helped. I did help. Bones everywhere are proud of me.' },
  { k: 'K', map: 'membrane', x: 15, y: 8, line: 'In, out, in, out! I’m only stopping for a second. Okay, I’m going. Okay, I’m back.' },
  { k: 'P', map: 'nucleus', x: 15, y: 8, line: 'The copies come out perfect now. Have I told you about backbones? I LOVE backbones.' },
];
function hangoutEnts(map, f, add) {
  if (!f.finaleDone) return;
  const bud = buddySym(), partying = partyOn(f) ? new Set(PARTY_GUESTS.map(g => g.k)) : new Set();
  FRIEND_HANGOUTS.forEach(h => {
    if (h.map !== map || !S.friends[h.k] || h.k === bud || partying.has(h.k)) return;
    add({ id: 'hang' + h.k, x: h.x, y: h.y, spr: 'blob', pal: blobPal(...FRIENDS[h.k].pix), label: h.k, float: h.k === 'He', name: FRIENDS[h.k].name, talk: () => say([[h.k, h.line]]) });
  });
}
function crewEnts(map, f, add) {
  hangoutEnts(map, f, add);
  if (map === 'station' && f.homeSeen) GARDEN_VISITORS.forEach(v => { if (S.friends[v.k]) add({ id: 'visit' + v.k, x: v.x, y: v.y, spr: 'blob', pal: blobPal(...FRIENDS[v.k].pix), label: v.k, float: v.k === 'H', name: FRIENDS[v.k].name, talk: () => say([[v.k, v.line]]) }); });
  if (map === 'factory' && f.drabDone) add({ id: 'crate', x: 26, y: 9, spr: 'crate', pal: FX_VPAL.crate, name: 'A crate', talk: () => grumble('crate') });
  if (map === 'refinery' && f.smogDone) add({ id: 'filter', x: 28, y: 7, spr: 'filter', pal: FX_VPAL.filter, name: 'Particle filter', talk: () => grumble('filter') });
}

/* ---------- the world answers back: pressing A at a decorative tile that had nothing to say now gets a line,
   which changes once the area is won (gray → colorful after Drab, murky → clearing after Smog). ---------- */
function tileFlavor(c, theme) {
  const f = S.flags, ok = recovered(theme);
  switch (c) {
    case 'r': return theme === 'factory' ? (f.drabDone ? 'Crates of blank name tags. Somebody has started painting them in every color.' : 'Crates of blank gray name tags, waiting to be stamped.')
      : theme === 'springs' ? (f.smogDone ? 'A rock by the springs. The acid stain on it is fading.' : 'A rock with a sour-smelling stain. Best not to touch it.') : 'A chunk of rock. Tap, tap. Very solid.';
    case 'L': return 'A window panel glowing blue. Someone inside waves at you.';
    case 'm': return theme === 'factory' ? (f.drabDone ? 'A factory machine, printing name tags in every color now.' : 'A stamping machine. Its screen just says GRAY.')
      : theme === 'mine' ? 'A mine monitor, counting carts as they rattle past.'
      : theme === 'works' ? (f.smogDone ? 'A reaction monitor. Its logs balance now.' : 'A reaction monitor, full of Smog’s mistakes.')
      : theme === 'refinery' ? (f.smogDone ? 'Smog’s old control panel. Every light is green.' : 'Smog’s control panel. Most of the buttons say MORE.') : 'A humming machine.';
    case 'D': return f.drabDone ? 'Drab’s office door, wide open. Inside: a lot of gray paperwork.' : 'Director Drab’s office door. Locked, and very, very gray.';
    case 'p': return ok ? 'Clean water runs through this pipe now.' : 'A pipe, gurgling with something murky.';
    case 'y': return ok ? 'Green reeds. A frog sits on one, looking relieved.' : 'Droopy gray reeds. The frogs look worried.';
    case '~': return ok ? 'The water is clearing. You can almost see the bottom.' : 'Murky water. Definitely don’t drink it.';
    case 'v': return ok ? 'A smokestack, cold and quiet now.' : 'A smokestack puffing gray smoke.';
    case 'Z': return CELLISH.includes(theme) ? (f.gloomDone ? 'A broken bit of Gloom machinery. It isn’t going anywhere.' : 'A Gloom Alliance gadget. It looks grumpy about everything.') : 'A striped barrier. It lifts when the way ahead is ready.';
  }
  return null;
}

/* ---------- a friend walks with you: pick any element you've met in the Dex and it follows behind Dad ----------
   Saved as its atomic number in flags.buddy (a number, like other counters); ignored if that friend isn't met. */
function buddySym() { const n = +S.flags.buddy, e = n >= 1 && n <= 118 ? TABLE[n - 1] : null; return e && S.friends[e.sym] ? e.sym : null; }
function buddyFollow() {
  for (let i = FOL.length - 1; i >= 0; i--) if (FOL[i].kind === 'buddy') FOL.splice(i, 1);
  const sym = buddySym(); if (!sym || !FOL.length) return;
  const last = FOL[FOL.length - 1]; FOL.push({ kind: 'buddy', sym, x: last.x, y: last.y, fx: last.fx, fy: last.fy });
}
function setBuddy(sym) {
  const e = BYSYM[sym]; if (!e || !S.friends[sym]) return;
  if (S.flags.buddy === e.n) { delete S.flags.buddy; toast(`${e.name} waves and heads back to the Dex.`); }
  else { S.flags.buddy = e.n; toast(`${e.name} will walk with you.`); }
  buddyFollow(); buildEnts(); saveGame(); // (a friend hanging out here now walks with you instead)
}

/* ---------- the walking friend says something on arriving somewhere (a speech bubble; play doesn't stop) ----------
   Story friends in their own voice; anyone else by family. Personality lines, not lessons. */
const BUDDY_SAYS = {
  H: 'I’m the simplest atom there is, and even I think this place is cool.', He: 'Hold on to me. I might float away.',
  C: 'I could build so many things here.', O: 'Fresh place! Love it.', Ne: 'Darling, the lighting in here is a disaster.',
  Na: 'Ooh! New place! Can we explore? Can we? Can we?', Cl: 'Hmph. It’ll do.', Ar: 'Calm. Quiet. Nice.',
  Ga: 'Somebody should make a prediction about this place.', Mg: 'Still magnesium. Just checking.', Cu: 'Anything here need a wire?',
  Fe: 'Strong. Steady. Exploring.', N: 'Smells a bit like air in here. That’s mostly me.', S: 'For the record, I didn’t make that smell.',
  Ca: 'Need anything neutralized? Just asking.', Pt: 'Still here. Still exactly the same.', P: 'Somebody has to hold things together.', K: 'In! Out! Sorry. New places make me bouncy.',
};
const BUDDY_FAMILY = {
  alkali: 'Anyone here want an electron? I have a spare!', alkaline: 'Two outer electrons, ready to go!', transition: 'Nice place. Very… sturdy.',
  post: 'I like it here. Reminds me of home.', metalloid: 'A little bit metal, a little bit not. Like me.', nonmetal: 'Ooh, let’s look around!',
  halogen: 'I have opinions about this place. Several.', noble: 'Lovely. I won’t react, but it’s lovely.', lanthanide: 'I don’t get out much. This is exciting!',
  actinide: 'I don’t get out much. This is exciting!',
};
const BUBBLE = { text: '', until: 0 };
function buddyArrive() {
  const sym = buddySym(); if (!sym || !FOL.some(f => f.kind === 'buddy')) return;
  if (partyCrewHere() && PARTY_GUESTS.some(g => g.k === sym)) return; // it has joined the party crowd (drawFollower hides it)
  BUBBLE.text = BUDDY_SAYS[sym] || BUDDY_FAMILY[BYSYM[sym].cat]; BUBBLE.until = performance.now() + 4200;
}

/* ---------- the Captain's log: a few numbers about this game, at the top of the Journal ----------
   Steps are counted in flags.steps (capped well inside what a save allows). */
function countStep() { S.flags.steps = Math.min(999999, (+S.flags.steps || 0) + 1); }
function tripDone(id) { return tripDoneIn(id, S.flags, S.cos); } // (one argument only: it is passed straight to filter())
function tripDoneIn(id, f, cos) { // the plant cell and bacterium by their steps, the later trips by their badges
  return id === 'plant' ? !!(f.plantSortDone && f.photoDone) : id === 'bact' ? !!(f.bactSortDone && f.bactRiboDone) : cos.includes({ blood: 'bloodex', muscle: 'muscleex', nerve: 'nerveex', cheek: 'cheekex', yeast: 'yeastex', pond: 'pondex', skin: 'skinex' }[id]);
}
const TRIP_IDS = ['plant', 'bact', 'blood', 'muscle', 'nerve', 'cheek', 'yeast', 'pond', 'skin'];
function expeditionsDone() { return TRIP_IDS.filter(tripDone).length; }
/* the Journal's goals after the story: what's done and what's left, at a glance (nothing here is a new reward) */
function goalsHtml() {
  const f = S.flags; if (!f.finaleDone) return '';
  const fam = Object.keys(CATS), sims = SIMS.filter(s => S.cos.includes('sim-' + s.id)).length, quests = QUESTS.filter(q => qStage(q) === 3).length;
  const G = [['Throw a party in Tag Town', +!!f.partyDone, 1, 'Talk to Mom at the station after the homecoming.'], ['Side quests', quests, QUESTS.length, 'Look for a “!” in Tag Town, the marsh and the membrane.'],
    ['Expeditions', expeditionsDone(), TRIP_IDS.length, 'The beacons at the Carbon Gate.'], ['Hologram sims won', sims, SIMS.length, 'Ask Bro at the station.'],
    ['Luminary cards', S.lums.length, LUMS.length, 'Scientists → tap a locked card for a clue.'], ['Element families complete', fam.filter(c => S.cos.includes('fam-' + c)).length, fam.length, 'Wild sparkles and the wish pool.'],
    ['Elements met', Object.keys(S.friends).length, 118, 'Wild sparkles everywhere, and the wish pool.'], ['Campfire talks heard', CAMP_TALKS.filter(c => f[c.id]).length, CAMP_TALKS.length, missedTalks().length ? 'Rest at a campfire; talks missed during the story are in Journal → Campfire talks.' : 'Rest at a campfire.']];
  const done = G.filter(([, a, b]) => a >= b).length;
  return `<h3>Goals</h3><p class="tiny muted">${done} of ${G.length} complete. Everything after the story is optional.</p><ul class="plain goals">${G.map(([name, a, b, how]) => `<li class="${a >= b ? 'done' : ''}"><b>${a >= b ? '✓' : '○'} ${esc(name)}</b> <span class="muted">${b > 1 ? `${a} of ${b}` : a >= b ? 'done' : 'not yet'}${a >= b ? '' : ` • ${esc(how)}`}</span></li>`).join('')}</ul>`;
}
function logHtml() {
  const f = S.flags, mins = Math.round(S.playMs / 60000), met = Object.keys(S.friends).length, shiny = Object.values(S.friends).filter(x => x.shiny).length;
  const bosses = ['bossDone', 'drabDone', 'smogDone', 'gloomDone'].filter(k => f[k]).length, talks = CAMP_TALKS.filter(c => f[c.id]).length;
  const rows = [['Time played', mins < 60 ? `${mins} min` : `${Math.floor(mins / 60)} h ${mins % 60} min`], ['Steps walked', (+f.steps || 0).toLocaleString()], ['Elements met', `${met} of 118`],
    ['Shiny friends', shiny], ['Villains beaten', `${bosses} of 4`], ['Expeditions finished', `${expeditionsDone()} of ${TRIP_IDS.length}`], ['Campfire rests', +f.rests || 0], ['Campfire talks heard', `${talks} of ${CAMP_TALKS.length}`],
    ['Wishes made', S.wishes || 0], ['Badges', S.cos.filter(c => BADGES[c]).length], ['Discovery Tokens', S.tokens]];
  return `<h3>Captain’s log</h3><dl class="caplog">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(String(v))}</dd></div>`).join('')}</dl>`;
}

/* ---------- Mom checks in over the radio when the Captain has stood still for a while (a toast; nothing stops) ----------
   At most once every few minutes, only in the world, never at the station (she's right there). */
const MOM_CHECKINS = ['📻 Mom: Still there, Captain? Take all the time you need.',
  '📻 Mom: Bro wants to know if you’ve tried pressing A on everything. He says it’s “being thorough.”',
  '📻 Mom: Dad says the fox says hi. The fox did not actually say anything.',
  '📻 Mom: If you’re stuck, the radio button has hints. No rush, though.'];
const CHECKIN = { last: -Infinity, i: 0 };
function momCheckin(idleMs, t) {
  if (idleMs < 90000 || t - CHECKIN.last < 240000 || S.pos.map === 'station' || MODE !== 'world' || partyCrewHere()) return; // (at the party she's right there)
  CHECKIN.last = t; toast(MOM_CHECKINS[CHECKIN.i++ % MOM_CHECKINS.length], 5200);
}

/* ---------- postcards: after each victory the Journal gets a pixel snapshot of that place as it looks now, with the
   crew in it and a short note from one of them. Drawn on demand from the area's own tiles. ---------- */
const POSTCARDS = [
  { id: 'town', need: 'bossDone', map: 'town', who: 'mom', note: 'Tag Town, everyone in their own colors again. Even the rocks.' },
  { id: 'factory', need: 'drabDone', map: 'factory', who: 'bro', note: 'The factory prints name tags in every color now. I asked for a plaid one.' },
  { id: 'marsh', need: 'smogDone', map: 'marsh', who: 'dad', note: 'Wish you were here. Wait, you WERE here. The marsh is clear!' },
  { id: 'core', need: 'gloomDone', map: 'core', who: 'mom', note: 'One cell, saved. The earthworm says thanks (probably).' },
  { id: 'plant', need: 'plantArrive', map: 'plant', who: 'dad', note: 'A leaf cell, all green and busy. I tried to play along with it.' },
  { id: 'bact', need: 'bactArrive', map: 'bact', who: 'bro', note: 'Tiny, no nucleus, full of DNA. I’m putting it on a slide.' },
  { id: 'blood', need: 'bloodArrive', map: 'blood', who: 'dad', note: 'My blood, my cell, my guitar-string injury. Worth it.' },
  { id: 'muscle', need: 'muscleArrive', map: 'muscle', who: 'mom', note: 'Inside Dad’s arm. He wanted to play a song. We said no.' },
  { id: 'cheek', need: 'cheekArrive', map: 'cheek', who: 'bro', note: 'My cheek, on a slide. Working title: “CELLS: they’re also small.”' },
  { id: 'nerve', need: 'nerveArrive', map: 'nerve', who: 'bro', note: 'The nerve cell that runs down Mom’s arm. She says she felt us. She did not.' },
  { id: 'yeast', need: 'yeastArrive', map: 'yeast', who: 'mom', at: [14, 3], note: 'From my bread dough: one yeast cell, budding. Dad keeps asking if the bread is ready.' },
  { id: 'pond', need: 'pondArrive', map: 'pond', who: 'dad', at: [13, 0], note: 'From my rain barrel. I named it Pamela. Bro says you can’t name a paramecium. I did anyway.' },
  { id: 'skin', need: 'skinArrive', map: 'skin', who: 'bro', at: [8, 1], note: 'The Captain’s skin, layer by layer: flat on top, round at the bottom, and very well protected.' },
  { id: 'home', need: 'homeSeen', map: 'station', who: 'fox', note: '(Proud fox noises.) (The fox has signed it with a muddy paw.)' },
];
function postcardsHtml() {
  const got = POSTCARDS.filter(c => S.flags[c.need]);
  if (!got.length) return '';
  return `<h3>Postcards</h3><div class="cards-pc">${got.map(c => `<figure class="pc"><canvas data-pc="${c.id}" width="192" height="112" aria-label="Postcard from ${esc((MAPS[c.map] || {}).name || c.map)}"></canvas><figcaption><b>${esc((MAPS[c.map] || {}).name || c.map)}</b><span>${esc(c.note)}<i> — ${esc(whoName(c.who))}</i></span></figcaption></figure>`).join('')}</div>`;
}
function drawPostcards(root) {
  $$('canvas[data-pc]', root).forEach(cv => {
    const c = POSTCARDS.find(x => x.id === cv.dataset.pc), M = MAPS[c.map]; if (!M) return;
    const g = areaRows(c.map, S.flags), H = g.length, W = g[0].length, cw = 12, ch = 7;
    const cx = c.at ? c.at[0] : Math.max(0, Math.min(W - cw, Math.round(W / 2 - cw / 2))), cy = c.at ? c.at[1] : Math.max(0, Math.min(H - ch, Math.round(H / 2 - ch / 2)));
    const lo = document.createElement('canvas'); lo.width = cw * TS; lo.height = ch * TS; const x = lo.getContext('2d');
    const keepG = GRID, keepW = MAPW, keepH = MAPH; GRID = g; MAPW = W; MAPH = H; PATH_MAP = c.map; // drawTile reads neighbours through cell()
    try { for (let y = 0; y < ch; y++) for (let xx = 0; xx < cw; xx++) drawTile(x, g[cy + y][cx + xx], cx + xx, cy + y, xx * TS, y * TS, M.theme, 0, cell(cx + xx, cy + y + 1)); }
    finally { GRID = keepG; MAPW = keepW; MAPH = keepH; PATH_MAP = null; }
    // the crew, posing on the open floor nearest the middle (fox, Captain, Dad side by side)
    const open = (xx, yy) => yy >= 0 && yy < ch && xx >= 0 && xx < cw && !SOLID.has(g[cy + yy][cx + xx]);
    let spot = c.spot || [5, 3], best = c.spot ? -1 : 1e9; // a postcard can fix where the crew stand
    const bud = (s => s && !(c.guests && c.guests.includes(s)) ? s : null)(buddySym()), need = bud ? 2 : 1; // with a walking friend, room for one more on the right
    if (!c.spot) for (let yy = 0; yy < ch; yy++) for (let xx = 1; xx < cw - need; xx++) if (open(xx - 1, yy) && open(xx, yy) && open(xx + 1, yy) && (!bud || open(xx + 2, yy))) { const d = Math.abs(xx - 5.5) + Math.abs(yy - 3) * 1.5; if (d < best) { best = d; spot = [xx, yy]; } }
    const px = spot[0] * TS, py = spot[1] * TS;
    if (S.style === 'rockstar') { drawSprite(x, SPR.personDown, px, py, capPal(), false); x.fillStyle = '#ff7fbf'; x.fillRect(px + 2, py + 5, 2, 3); x.fillRect(px + 12, py + 5, 2, 3); fxCrew(x, 'cap', 'down', px, py, false); }
    else { const [m, l] = CAPTAIN_COLORS[S.color] || CAPTAIN_COLORS.pink; drawSprite(x, SPR.blob, px, py + 2, blobPal(m, l), false); x.fillStyle = '#ffffff'; x.fillRect(px + 4, py + 1, 8, 2); }
    drawSprite(x, SPR.personDown, px + 16, py, PALS.dad, false); fxCrew(x, 'dad', 'down', px + 16, py, false);
    drawSprite(x, SPR.fox, px - 15, py + 4, PALS.fox, false);
    if (bud) { const F = FRIENDS[bud]; drawSprite(x, SPR.blob, px + 32, py + 2, blobPal(...(F ? F.pix : catPix(bud))), false); fxFamily(x, bud, px + 32, py + 2); }
    if (c.extra) c.extra(x, cx, cy, px, py); // anything else in the picture (party.js: the guests)
    const o = cv.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(lo, 0, 0, cv.width, cv.height);
  });
}

/* ---------- the trophy wall: four picture frames on the station wall between the flowerbeds fill in as mementos are
   earned (Bro's first slide, the party photo, Bro's cheek slide, the family tour). Facing a frame and pressing A reads
   it (station SIGNS); the pictures are drawn each frame by MAPS.station.fx. Nothing new is saved. ---------- */
const TROPHIES = [
  { x: 6, has: () => !!S.flags.foxSlide, pic: 'slide', text: 'Bro’s first slide, framed: “ATOMS: they’re small.” Still accurate.' },
  { x: 7, has: () => !!S.flags.partyDone, pic: 'party', text: 'The group photo from Tag Square: “A Noble Evening,” starring the Captain. Neon signed it twice.' },
  { x: 8, has: () => S.cos.includes('cheekex'), pic: 'cheek', text: 'Bro’s cheek, on a slide, framed: “CELLS: they’re also small.”' },
  { x: 9, has: () => S.cos.includes('familytour'), pic: 'family', text: () => S.cos.includes('skinex') ? 'A collage: Dad’s blood, Dad’s muscle, Mom’s nerve, Bro’s cheek and the Captain’s skin. The whole crew, cell by cell.' : 'A collage: Dad’s blood, Dad’s muscle, Mom’s nerve and Bro’s cheek. The family, cell by cell.' },
];
TROPHIES.forEach(T => { SIGNS.station[T.x + ',0'] = () => T.has() ? (typeof T.text === 'function' ? T.text() : T.text) : 'An empty picture frame. Mom is saving this spot for something.'; });
MAPS.station.fx = (c, t, cx, cy, ox, oy) => {
  TROPHIES.forEach(T => {
    const x = T.x * TS - cx + ox + 3, y = -cy + oy + 6, on = T.has();
    c.fillStyle = on ? '#d8b050' : 'rgba(216,176,80,.35)'; c.fillRect(x, y, 10, 9);
    c.fillStyle = on ? '#fff8e8' : 'rgba(20,14,40,.6)'; c.fillRect(x + 1, y + 1, 8, 7);
    if (!on) return;
    const R = (col, a, b, w, h) => { c.fillStyle = col; c.fillRect(x + 1 + a, y + 1 + b, w, h); };
    if (T.pic === 'slide') { R('#8a8aa0', 1, 1, 6, 1); R('#b0b0c0', 1, 3, 5, 1); R('#b0b0c0', 1, 5, 4, 1); }
    if (T.pic === 'party') { R('#3a2a55', 0, 0, 8, 7); [['#ff6a2e', 3, 1], ['#5fd0ff', 1, 3], ['#9b6bff', 5, 3], ['#9fd640', 2, 5], ['#ff5d6c', 6, 5]].forEach(([col, a, b]) => R(col, a, b, 2, 2)); R('#ffd23f', 0, 0, 8, 1); }
    if (T.pic === 'cheek') { R('#c8d4ff', 1, 1, 6, 5); R('#2a3a9a', 3, 2, 2, 2); }
    if (T.pic === 'family') { [['#d8384e', 0, 1], ['#e8a0ac', 4, 1], ['#7a70c0', 0, 4], ['#5a6aa8', 4, 4]].forEach(([col, a, b]) => R(col, a, b, 3, 2)); if (S.cos.includes('skinex')) R('#f0b8a8', 2, 3, 3, 1); } // the Captain's skin joins the collage
  });
};
