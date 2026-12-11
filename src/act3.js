/* ===================== ATOM UNDERGROUND — ACT III: THE LIVING LAYER (the Gloom Alliance) ===================== */
/* The Carbon Gate stands where the Reaction Wastes meet the Living Layer. Past it, the Shrink Drive grows the crew up
   to the scale of a living cell: one cell of the earthworm that keeps the station garden's soil healthy.
   The Gloom Alliance (Fog, Static and Junk, then their Gloom Machine) is shutting that cell down.
   Science safeguards: carbon alone isn't alive; this is an ANIMAL cell (no chloroplasts, no cell wall); the cell is
   impaired, not dead, and recovers when its own systems work together again; mitochondria transfer energy into ATP,
   they don't make it from nothing; glucose breakdown starts in the cytoplasm. */

Object.assign(FRIENDS, {
  P: { sym: 'P', name: 'Phosphorus', n: 15, group: 'Group 15. A nonmetal.',
    personality: 'Holds things together and passes energy along. Gets very excited about backbones.',
    fact: 'Phosphorus is a nonmetal. In living things it is part of phosphate groups: in the backbone of DNA and RNA, in ATP, and in the calcium phosphate of bones and teeth.',
    spec: { shape: 'round', body: ['#ff9a5a', '#ffe0c8'], eyes: 'sparkle', mouth: 'open', f: ['label', 'glow'], label: 'P' }, pix: ['#f08a4a', '#ffd8b8'], pattern: 'beams' },
  K: { sym: 'K', name: 'Potassium', n: 19, group: 'Group 1, the alkali metals.',
    personality: 'Jumpy and quick, always heading somewhere. Never stays in one place for long.',
    fact: 'Potassium is a soft alkali metal that reacts with water. In your body it is found as potassium ions (K⁺). Cells pump them in and let them out through channels, which helps nerves and muscles work.',
    spec: { shape: 'round', body: ['#c8a0ff', '#f0e4ff'], eyes: 'happy', mouth: 'open', f: ['label', 'sparkle'], label: 'K' }, pix: ['#b48af0', '#ece0ff'], pattern: 'dart' },
});
Object.assign(LESSONS, {
  life: { title: 'Carbon and life', tokens: 5, lum: null },
  transport: { title: 'Crossing the cell membrane', tokens: 5, lum: null },
  genes: { title: 'From DNA to protein', tokens: 5, lum: null },
  respiration: { title: 'Cellular respiration and ATP', tokens: 5, lum: null },
  cells: { title: 'Animal, plant and bacterial cells', tokens: 5, lum: null },
});
Object.assign(BADGES, { act3: { icon: '♥', name: 'The cell is saved' }, explorer: { icon: '⌖', name: 'Cell explorer' } });
const CELL_NOTE = 'Not to scale: the Living Layer is a model. Real cells are crowded and always moving.';

/* scale changes along the Shrink Drive: each step names a real size */
function scaleShow(steps, done) {
  setMode('trans'); speakStop(); for (const k in KEYS) KEYS[k] = false;
  const el = $('#trans'); el.classList.add('on');
  let i = 0;
  const tick = () => {
    if (i >= steps.length) { el.classList.remove('on'); done(); return; }
    el.innerHTML = `<div class="tr-ring" style="--k:${i}"></div><div class="tr-txt"><b>${esc(steps[i][0])}</b><span>${esc(steps[i][1])}</span></div><div class="tr-note">Shrink Drive • scale ${i + 1} of ${steps.length}. ${CELL_NOTE}</div>`;
    SFX.scan(); i++; setTimeout(tick, S.set.reduced ? 900 : 1150);
  };
  tick();
}
function arriveAt(to, x, y, dir) {
  loadMap(to, x, y, dir || 'right'); setMode('world'); music('explore'); updateObjective();
  if (firstArrival(to)) return;
  saveGame();
}
const GROW_STEPS = [['Atom model', 'about 0.1 nanometer'], ['Molecule', 'about 1 nanometer'], ['Protein', 'about 5 nanometers'], ['Living Layer', 'you’re about the size of a tiny vesicle, inside a cell about 20 micrometers across']];

/* ===================== THE CARBON GATE (edge of the Reaction Wastes) ===================== */
function carbonCheck() {
  if (S.flags.gateDone) return say([['C', 'Carbon’s in diamonds and in earthworms. Being carbon doesn’t make you alive. Being part of a working cell does.']]);
  say([['C', 'Captain! Remember me from the theater? Welcome to the Carbon Gate. I built it. Well, it’s built OF me.'], ['C', 'Smog keeps telling everyone carbon is “the stuff of life,” so carbon must be ALIVE. I’ve been a pencil. I was not alive.'], ['mom', 'Let’s sort this out before we go in.']], () => missionIntro({
    eyebrow: 'Carbon Gate', title: 'Is carbon alive?',
    intro: '<p>Carbon is in living things <b>and</b> nonliving things: diamonds, pencil graphite and carbon dioxide gas have carbon too.</p><p>Living things are made of cells. Cells are built from big families of carbon-based molecules (carbohydrates, lipids, proteins and nucleic acids like DNA) plus lots of water and ions, all working together.</p>',
    demo: ['<p>A diamond is pure carbon. It doesn’t grow, eat or copy itself: it’s <b>nonliving</b>.</p><p>A leaf is full of carbon too, and its cells take in materials, use energy, grow and make copies of themselves: it’s <b>living</b>.</p><p>Same element. The difference is how the matter is organized and what it does.</p>'],
    run: () => sortPuzzle({ eyebrow: 'Carbon Gate', title: 'Living or nonliving?', prompt: 'Every one of these contains carbon. Sort them.',
      bins: [{ id: 'live', label: 'Living', sub: 'made of working cells' }, { id: 'non', label: 'Nonliving', sub: 'not made of cells' }],
      items: [{ id: 'a', label: 'A diamond', bin: 'non' }, { id: 'b', label: 'Pencil graphite', bin: 'non' }, { id: 'c', label: 'Carbon dioxide gas', bin: 'non' }, { id: 'd', label: 'A lump of coal', sub: 'made from plants long ago', bin: 'non' },
        { id: 'e', label: 'An earthworm', bin: 'live' }, { id: 'f', label: 'A growing leaf', bin: 'live' }, { id: 'g', label: 'A soil bacterium', sub: 'one cell', bin: 'live' }],
      hints: ['Ask: is it made of cells that take in materials, use energy and grow?', 'Diamond, graphite, carbon dioxide and coal are carbon without cells. The worm, the leaf and the bacterium are made of cells.', 'Living: earthworm, leaf, bacterium. Nonliving: diamond, graphite, carbon dioxide, coal.'],
      explain: it => it.id === 'd' ? 'Coal came from plants that lived long ago, but coal itself isn’t made of working cells now.' : it.bin === 'live' ? `${it.label} is made of working cells.` : `${it.label} has carbon, but no cells.`,
      success: 'Carbon is in all of them. Only some are alive.',
      onDone: () => { const first = learn('life'); grant({ flags: { gateDone: true }, tokens: first ? 5 : 0, once: 'gateReward' }, () => say([['C', 'See? Carbon is a building block, not a magic life spark.'], ['bro', 'Okay, the grow pad is ready. Same Shrink Drive, running the other way: we get BIGGER, up to the size of things inside a cell.'], ['bro', 'Step on the pad over by me when you’re ready.']], () => { buildEnts(); updateObjective(); })); } }),
  }));
}
function bertozziExhibit() {
  const lines = [['sign', 'AN EXHIBIT: “Chemistry inside living things.” Glowing tags light up sugar chains on the surface of a cell.'], ['mom', 'Most lab chemistry would wreck a living cell or get tangled up in its own chemistry. Carolyn Bertozzi designed reactions that work inside living things without disturbing them, so scientists can watch molecules in action.']];
  if (S.lums.includes('bertozzi')) return say(lines);
  say(lines, () => grant({ lums: ['bertozzi'] }));
}
function gatePad() {
  const f = S.flags;
  if (!f.gateDone) return say([['bro', 'Whoa, not yet! Carbon wants a word first. Talk to Carbon by the gate.']]);
  say([{ who: 'bro', text: 'Grow pad’s ready. Up to the Living Layer?', choices: [{ label: 'Grow!', fn: () => say([['dad', 'Going UP in size this time. That’s new.'], ['bro', 'Growing in three… two… one!']], () => scaleShow(GROW_STEPS, () => arriveAt('membrane', 1, 8, 'right'))) }, { label: 'Not yet', fn: () => { } }] }]);
}
function expeditionConsole() {
  const f = S.flags;
  if (!f.gloomDone) return say([['sign', 'EXPEDITION BEACONS: a plant cell, a bacterium, a red blood cell, a muscle fiber, a nerve cell, a cheek cell, a yeast cell, a paramecium and the Captain’s own skin. Status: offline.'], ['bro', 'These beacons can take us into other kinds of cells. I’ll power them up once the earthworm cell is safe.']]);
  const p = openPanel(`${X}<div class="eyebrow">Carbon Gate</div><h2>Expedition beacons</h2><p class="muted">Optional trips to compare other kinds of cells. Each trip you finish lights one of the nine lamps by this console.</p>
    <div class="opts"><button class="opt" data-k="plant">A plant cell<small>inside a leaf in the station garden${tripDone('plant') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="bact">A bacterium<small>from the garden soil${tripDone('bact') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="blood">A red blood cell<small>from a drop of Dad’s blood (a guitar-string prick)${tripDone('blood') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="muscle">A muscle fiber<small>inside Dad’s strumming arm (he can’t feel a thing)${tripDone('muscle') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="nerve">A nerve cell<small>the one that tells Mom’s radio-button finger to press${tripDone('nerve') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="cheek">A cheek cell<small>a swab from inside Bro’s cheek, on a microscope slide${tripDone('cheek') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="yeast">A yeast cell<small>in Mom’s bread dough, rising on the station counter${tripDone('yeast') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="pond">A paramecium<small>in a drop of water from Dad’s rain barrel${tripDone('pond') ? ' • finished ✓' : ''}</small></button><button class="opt" data-k="skin">The Captain’s skin<small>a tiny patch on the back of the Captain’s hand, bottom layer to top${tripDone('skin') ? ' • finished ✓' : ''}</small></button></div>`, 'lesson', null);
  const TRIP = { plant: ['Plant cell', 'a leaf cell, often 20 to 100 micrometers long', 7], bact: ['Bacterium', 'about 1 to 2 micrometers long, much smaller than the earthworm cell', 6], blood: ['Red blood cell', 'a flexible disc about 7 to 8 micrometers across', 6], muscle: ['Muscle fiber', 'one long cell, often centimeters long', 6], nerve: ['Nerve cell', 'a cell body near the spine, with one long axon down the arm', 6], cheek: ['Cheek cell', 'a flat cell from inside the mouth, tens of micrometers across (sizes vary)', 6], yeast: ['Yeast cell', 'a single-celled fungus, about 5 to 10 micrometers across', 6], pond: ['Paramecium', 'a single cell about a quarter of a millimeter long', 6], skin: ['The Captain’s skin', 'its outer layer, about a tenth of a millimeter thick', 6] };
  $$('.opt', p).forEach(b => b.onclick = () => { const to = b.dataset.k, T = TRIP[to]; closePanel(true); scaleShow(GROW_STEPS.slice(1, 3).concat([[T[0], T[1]]]), () => arriveAt(to, 1, T[2], 'right')); });
}
defArea('gate', {
  act: 2, name: 'The Carbon Gate', theme: 'gate', arrive: 'gateArrive', need: 'act2Done', camp: { x: 4, y: 10, dir: 'left' },
  rows: ['##############################', '#............................#', '#...*....*....*....*....*....#', '#............................#', '#......OOO..........OOO......#', '#......OmO..........OmO.****.#', '#......O.O....s.....O.O.*..*.#', '#........................PP..#', '>........................PP..#', '#.......................*..*.#', '#..c.........................#', '#..........................m.#', '#...*....*....*....*....*....#', '#............................#', '##############################'],
  start: { x: 1, y: 8 },
  exits: [{ x: 0, y: 8, to: 'refinery', tx: 28, ty: 13, dir: 'left', note: 'Back to Smog’s Refinery' }],
  signs: { '14,6': () => S.flags.gloomDone ? 'THE CARBON GATE. Living Layer: saved! Expedition beacons: online (east).' : 'THE CARBON GATE. Beyond: the Living Layer. Carbon inside. Life? That takes a whole cell.' },
  use: { '8,5': carbonCheck, '21,5': bertozziExhibit, '27,11': expeditionConsole },
  tiles: { '*': () => say([['sign', 'A diamond, grown into the gate. Pure carbon, and not even a little bit alive.']]), O: () => say([['sign', 'An exhibit case for carbon in its many forms.']]) },
  onStep: (x, y) => { if ((x === 25 || x === 26) && (y === 7 || y === 8)) gatePad(); },
  ents: (f, add) => {
    add(Object.assign({ id: 'C', x: 11, y: 7, talk: carbonCheck, mark: () => !f.gateDone }, friendly('C')));
    add({ id: 'bro', x: 23, y: 10, spr: 'person', pal: PALS.bro, dir: 'left', name: 'Bro', talk: () => f.gateDone ? gatePad() : say([['bro', 'I’m tuning the grow pad. Carbon wants to talk to you first.']]) });
    add(wildSpot('gate', 18, 10)); add(wildSpot('gate', 6, 13));
  },
  onArrive: () => say([['sign', 'A towering gate of diamond and graphite. Past it, something pulses, slow and warm.'], ['mom', 'The Carbon Gate. Beyond it is the Living Layer: a real, living cell.'], ['bro', 'Specifically, one cell of an earthworm in our station garden. Earthworms keep garden soil loose and healthy. If the Gloom Alliance shuts this cell down…'], ['dad', '…the garden keeps fading. Got it. Let’s go save a worm.']], () => updateObjective()),
  objectives: f => f.gloomDone ? ['Expedition beacons are online (east console).'] : !f.gateDone ? ['Talk to Carbon at the gate.'] : ['Step on the grow pad (east side of the gate).'],
  hints: f => !f.gateDone ? ['Carbon is standing near the middle of the gate.', 'Sort each carbon thing by asking whether it’s made of working cells.', 'Living: earthworm, leaf, bacterium. Nonliving: diamond, graphite, carbon dioxide, coal.']
    : !f.gloomDone ? ['The grow pad is the glowing square on the east side.', 'Walk onto the pad and choose “Grow!”.', 'Walk right along the middle row onto the green pad and pick “Grow!”.']
      : ['The expedition console is on the east side.', 'Face the console in the bottom right and press A.', 'Pick any of the nine: a plant cell, a bacterium, four family trips, a yeast cell, a paramecium or the Captain’s skin.'],
});

/* the nine beacon lamps by the expedition console (row 13, x 19-27): dark until the beacons are online, then each
   one glows in its trip's colour once that trip is finished. Purely a picture on the floor (people can walk over them); nothing is decided. */
const BEACON_LAMPS = { plant: '#3aa84a', bact: '#3ab8a8', blood: '#d8384e', muscle: '#c05a72', nerve: '#8a6ae0', cheek: '#5a7ae0', yeast: '#d8b050', pond: '#7ac4b8', skin: '#f0b8a8' };
AREAS.gate.fx = (c, t, cx, cy, ox, oy) => {
  const online = !!S.flags.gloomDone, still = S.set.reduced;
  TRIP_IDS.forEach((id, i) => {
    const x = (19 + i) * TS - cx + ox + 6, y = 13 * TS - cy + oy + 4, lit = online && tripDone(id);
    if (x < -8 || y < -8 || x > VIEW * TS + 8 || y > VIEW * TS + 8) return;
    c.fillStyle = '#2a2438'; c.fillRect(x + 1, y + 4, 2, 6); c.fillRect(x - 1, y + 9, 6, 2); // the post and its foot
    c.fillStyle = lit ? BEACON_LAMPS[id] : online ? '#4a4458' : '#302a3e'; c.fillRect(x, y, 4, 4);
    if (!lit) return;
    const glow = still ? .5 : .35 + .3 * Math.sin(t / 420 + i * .7);
    c.fillStyle = `rgba(255,255,255,${(glow * .8).toFixed(2)})`; c.fillRect(x + 1, y + 1, 1, 1);
    c.globalAlpha = glow * .45; c.fillStyle = BEACON_LAMPS[id]; c.fillRect(x - 2, y - 2, 8, 8); c.globalAlpha = 1;
  });
};

/* ===================== THE MEMBRANE (selective transport) ===================== */
function membraneGate() {
  const f = S.flags;
  if (f.transportDone) return say([['sign', 'THE MEMBRANE GATE. Channels, carriers and pumps all back on the job.']]);
  say([['sign', 'The cell’s outer membrane: a thin, oily double layer studded with protein channels, carriers and pumps. Fog has jammed everything.'], ['mom', 'A membrane is choosy. Some things slip through it, some need a protein doorway, and some have to be pumped across using energy.']], () => missionIntro({
    eyebrow: 'The Membrane', title: 'How does it cross?',
    intro: '<p>The membrane’s middle is oily, so <b>small, uncharged molecules</b> like oxygen and carbon dioxide slip right through.</p><p><b>Ions</b> and bigger molecules like glucose need a protein <b>channel</b> or <b>carrier</b>. Moving from more to less is downhill and needs no extra energy.</p><p>Moving something <b>uphill</b>, toward where there’s already more of it, takes a <b>pump</b> powered by ATP.</p>',
    demo: ['<p>Oxygen is small and uncharged: it diffuses straight through the oily layer.</p><p>A potassium ion is charged, so the oily layer blocks it. It uses a potassium channel.</p><p>The cell keeps lots of potassium inside. Pushing even more potassium in is uphill: that’s a job for the pump, which uses ATP.</p>'],
    run: () => sortPuzzle({ eyebrow: 'The Membrane', title: 'Route each traveler', prompt: 'Which way does each one cross the membrane?',
      bins: [{ id: 'thru', label: 'Slips through the membrane', sub: 'small, uncharged' }, { id: 'door', label: 'Channel or carrier', sub: 'downhill, no extra energy' }, { id: 'pump', label: 'Pump', sub: 'uphill, uses ATP' }],
      items: [{ id: 'a', label: 'Oxygen (O₂)', sub: 'coming in', bin: 'thru' }, { id: 'b', label: 'Carbon dioxide (CO₂)', sub: 'going out', bin: 'thru' },
        { id: 'c', label: 'Glucose', sub: 'into the cell, from more to less', bin: 'door' }, { id: 'd', label: 'Potassium ions (K⁺)', sub: 'leaking out, from more to less', bin: 'door' },
        { id: 'e', label: 'Potassium ions (K⁺)', sub: 'pushed in, where there’s already more', bin: 'pump' }, { id: 'f', label: 'Sodium ions (Na⁺)', sub: 'pushed out, where there’s already more', bin: 'pump' }],
      hints: ['Small and uncharged slips through. Charged or big needs a protein. Uphill needs a pump.', 'Oxygen and carbon dioxide slip through. Glucose and the leaking potassium go through a carrier or channel. Anything pushed toward “already more” needs the pump.', 'Through: O₂, CO₂. Channel or carrier: glucose, K⁺ leaking out. Pump: K⁺ pushed in, Na⁺ pushed out.'],
      explain: it => it.bin === 'thru' ? `${it.label} is small and uncharged, so it slips through.` : it.bin === 'door' ? `${it.label} ${it.sub}: that’s downhill, through a protein channel or carrier.` : `${it.label} ${it.sub}: that’s uphill, so it needs the pump and ATP.`,
      success: 'Every traveler routed! The membrane folds around you in a bubble and carries you inside.',
      onDone: () => { const first = learn('transport'); grant({ flags: { transportDone: true }, tokens: first ? 5 : 0, once: 'transportReward' }, () => { loadMap('membrane', P.x, P.y, P.dir); say([['sign', 'The membrane bends inward and pinches off around the crew: a vesicle. It carries you through the membrane to the inside of the cell.'], ['bro', 'We just got eaten by a cell. On purpose! That’s called endocytosis.'], ['mom', 'Fog is inside. Let’s find it.']], () => { buildEnts(); updateObjective(); }); }); } }),
  }));
}
const FOG_TRAVELERS = [
  { id: 'ox', name: 'An oxygen molecule', ok: 'thru', why: 'Small and uncharged: it slips through the oily layer.' },
  { id: 'gl', name: 'A glucose molecule', ok: 'carrier', why: 'Glucose is too big and polar for the oily layer. The glucose carrier lets it in.' },
  { id: 'na', name: 'A sodium ion that leaked in', ok: 'pump', why: 'The cell keeps sodium low inside. Sending it back out is uphill, so the pump does it with ATP.' },
  { id: 'bac', name: 'A whole soil bacterium', ok: 'out', why: 'Far too big for any channel. This cell keeps it out. (Some special cells, like white blood cells, can engulf invaders.)' },
];
const FOG_ROUTES = { thru: 'Let it slip through the membrane', carrier: 'Open the glucose carrier', pump: 'Run the sodium pump (uses ATP)', out: 'Keep it outside' };
function fogEncounter() {
  if (S.flags.fogDone) return say([['sign', 'Where Fog was, the cytoplasm is clear and busy.']]);
  startEncounter('fog', {
    music: 'battle', pattern: 'clouds', col: '#8f8f9c',
    custom: {
      name: () => 'Fog of the Gloom Alliance', art: () => `<span class="sq big">${villainSVG('fog')}</span>`,
      meter: () => `<span class="tiny">Travelers routed</span><div class="pw">${FOG_TRAVELERS.map(t => `<i class="${ENC.data[t.id] ? 'on' : ''}"></i>`).join('')}</div>`,
      start: () => say([['fog', 'Ooooh. The Captain. I’m Fog. I make things… vague. Who goes in? Who goes out? Who can say?'], ['fog', 'I say: open EVERYTHING. Or close everything. Whichever is gloomier.'], ['mom', 'A membrane that lets everything through, or nothing, can’t keep a cell alive. Route each traveler the right way.']], () => encChoose('Fog is clogging the membrane. Travelers are piling up. SCAN, then ACT to route each one.')),
      after: () => { const left = FOG_TRAVELERS.filter(t => !ENC.data[t.id]); return left.length ? `Your turn. Still waiting: ${left.map(t => t.name.toLowerCase()).join(', ')}.` : ''; },
      onFail: () => ' Travelers you routed stay routed.',
      command: c => {
        const D = ENC.data;
        if (c === 'mom') return encHint(['Think about size and charge, and whether the trip is uphill.', 'Oxygen slips through. Glucose uses its carrier. Leaked sodium goes back out by pump. A whole bacterium stays out.', 'ACT → oxygen: slip through; glucose: carrier; sodium: pump; bacterium: keep it outside.']);
        if (c === 'scan') { SFX.scan(); D.scanned = true; return encResult('<b>SCAN • Membrane traffic</b><br>' + FOG_TRAVELERS.filter(t => !D[t.id]).map(t => `${t.name}: ${t.id === 'ox' ? 'tiny, no charge' : t.id === 'gl' ? 'medium, polar' : t.id === 'na' ? 'charged; the cell keeps sodium low inside' : 'huge: a whole living cell'}`).join('<br>'), 'dodge'); }
        if (c === 'act') return encSub(FOG_TRAVELERS.filter(t => !D[t.id]).map(t => ({ label: `Route: ${t.name.toLowerCase()}`, fn: () => encSub(Object.entries(FOG_ROUTES).map(([k, label]) => ({ label, fn: () => {
          if (k === t.ok) { SFX.ok(); D[t.id] = true; encMeter(); if (FOG_TRAVELERS.every(x => D[x.id])) return encResult(`${t.why}<br><b>All traffic flowing!</b> Fog thins out to nothing.`, () => fogWin()); return encResult(t.why, 'dodge'); }
          SFX.no(); encResult(k === 'thru' ? 'That one can’t get through the oily middle of the membrane.' : k === 'out' ? 'The cell needs that one moving. Keeping it out would starve the cell or upset its balance.' : k === 'pump' ? 'No uphill push needed here, and pumping wastes ATP.' : 'The glucose carrier only fits glucose.', 'dodge');
        } })), `Which way for ${t.name.toLowerCase()}?`) })).concat([{ label: 'Open the membrane to everything', fn: () => { SFX.no(); encResult('Then the cell’s insides would just mix with the outside. A membrane works because it’s choosy.', 'dodge'); } }]));
        if (c === 'kit') { SFX.no(); return encResult('Your kit can’t route traffic. Use ACT.', null); }
        if (c === 'build') { SFX.no(); return encResult('Nothing to build here.', null); }
      },
    },
  });
}
function fogWin() {
  grant({ flags: { fogDone: true }, friends: ['K'], lums: ['just'], tokens: 10, once: 'fogReward' }, () => endEncounter(() => say([
    ['fog', 'Too… clear… I can see EVERYTHING. I hate it.'], ['sign', 'Fog drifts off toward the middle of the cell, thinner than before.'],
    ['K', 'Whoo! I can move again! In, out, in, out! Potassium, at your service.'], ['mom', 'Transport’s working. Next, the nucleus: Bro’s scanner says Static is messing with the cell’s instructions.']], () => { loadMap('membrane', P.x, P.y, P.dir); buildEnts(); updateObjective(); })));
}
defArea('membrane', {
  act: 3, name: 'The Membrane', theme: 'cell', arrive: 'memArrive', need: 'gateDone', camp: { x: 3, y: 6, dir: 'right' },
  rows: ['##############################', '#.......n....................#', '#.......n...uuuu.............#', '#.......n...uuuu.............#', '#.......m...........RR.......#', '#.......n....................#', '#.c.....n.........O..........#', '#.......n........OOO.........#', '>.......m........OO..........#', '#.......n....................#', '#.......n.....s..............#', '#.......n...............uuuu.#', '#.......m...............uuuu.#', '#.......n....................#', '#.......n...................Z>', '#.......n....................#', '##############################'],
  start: { x: 1, y: 8 },
  opens: [{ x: 8, y: 10, flag: 'transportDone', to: 'u' }, { x: 28, y: 14, flag: 'membraneDone' }],
  exits: [{ x: 0, y: 8, to: 'gate', tx: 22, ty: 8, dir: 'left', note: 'Shrink back down to the Carbon Gate' }, { x: 29, y: 14, to: 'nucleus', tx: 1, ty: 10, dir: 'right', note: 'Deeper in: the nucleus' }],
  signs: { '14,10': () => S.flags.membraneDone ? 'CYTOPLASM. Traffic: normal. Fog: gone.' : 'CYTOPLASM. The jelly-like inside of the cell. Visibility: foggy.' },
  use: { '8,4': membraneGate, '8,8': membraneGate, '8,12': membraneGate },
  tiles: { n: () => say([['sign', 'The cell membrane: two layers of lipid molecules, with oily tails in the middle. Proteins poke through it.']]), O: () => say([['sign', 'Vesicles: little membrane bubbles that carry cargo around the cell.']]), R: () => say([['sign', 'Ribosomes, floating free in the cytoplasm. They build proteins.']]) },
  ents: (f, add) => {
    if (f.transportDone && !f.fogDone) add({ id: 'fog', x: 20, y: 9, spr: 'fog', pal: FX_VPAL.fog, float: true, talk: fogEncounter, mark: () => true });
    if (!f.fogDone) add(Object.assign({ id: 'K', x: 24, y: 7, talk: () => say([['K', f.transportDone ? 'I’m STUCK! Fog jammed my channel. Can you clear Fog out?' : 'Hey! Out there! The channels are jammed. Fix the Membrane Gate!']]) }, friendly('K')));
    add({ id: 'gluc', x: 4, y: 3, spr: 'blob', pal: blobPal('#ffe08a', '#fff6d0'), talk: () => say([['res', f.transportDone ? 'The glucose carrier is open! See you inside!' : 'I’m glucose. I’m lunch! But I can’t get into the cell. The carriers are jammed.']]) });
    if (f.transportDone) add({ id: 'cyto', x: 14, y: 5, spr: 'blob', pal: blobPal('#f0a0c8', '#ffe0f0'), talk: () => say([['res', f.fogDone ? 'Thanks, Captain! Everything’s moving again.' : 'I’m a busy little protein. Or I WOULD be, if Fog would let anything through.']]) });
    add(wildSpot('membrane', 4, 13)); add(wildSpot('membrane', 25, 9));
  },
  onArrive: () => say([['sign', 'A wall that ripples like the skin of a bubble rises in front of you, stretching up and down as far as you can see.'], ['mom', 'That’s the cell membrane. We’re just outside an earthworm cell. It’s alive, but it’s struggling.'], ['bro', 'Campfire’s right here. Dad insisted.'], ['dad', 'A campfire. Inside a worm. I’ve really done it all now.']], () => updateObjective()),
  objectives: f => !f.transportDone ? ['Fix the Membrane Gate (a console in the membrane).'] : !f.fogDone ? ['Clear Fog out of the cytoplasm.'] : ['Head deeper in, to the nucleus (bottom right).'],
  hints: f => !f.transportDone ? ['The Membrane Gate consoles are built into the long wall.', 'Small, uncharged things slip through; ions and glucose need a channel or carrier; uphill needs a pump.', 'Through: O₂, CO₂. Channel or carrier: glucose, K⁺ leaking out. Pump: K⁺ pushed in, Na⁺ pushed out.']
    : !f.fogDone ? ['Fog is a gray cloud inside the cell.', 'Talk to Fog, SCAN, then ACT to route each traveler.', 'Oxygen: slip through. Glucose: carrier. Sodium: pump. Bacterium: keep it outside.']
      : ['The way to the nucleus is open.', 'Head to the bottom right.', 'Walk out through the opening at the bottom right.'],
});
derive('membraneDone', f => f.transportDone && f.fogDone);

/* ===================== THE NUCLEUS AND RIBOSOME ROW (DNA → RNA → protein → delivery) ===================== */
const GENE = 'TACCCGAAAATT';
const CODON_CHART = { AUG: 'Met: methionine (start)', GGC: 'Gly: glycine', UUU: 'Phe: phenylalanine', UAA: 'STOP', UUA: 'Leu: leucine', GCC: 'Ala: alanine', AAA: 'Lys: lysine', UGG: 'Trp: tryptophan' };
function libraryCopy() {
  const f = S.flags;
  if (f.copyDone) return say([['sign', 'THE NUCLEUS LIBRARY. The nucleus’s DNA stays here, safe. Copies go out as messenger RNA.']]);
  say([['sign', 'THE NUCLEUS LIBRARY: long strands of DNA, coiled up and labeled. One gene is flashing: “MEMBRANE CHANNEL • NEEDED.”'], ['P', 'Hi! I’m Phosphorus. I hold the backbone of every DNA strand together. Very important job. Very sticky.'], ['mom', 'This gene’s DNA stays in the nucleus. The cell copies the gene into RNA, called messenger RNA, and sends the copy out. (Mitochondria keep a little DNA of their own, but this gene is here.)']], () => missionIntro({
    eyebrow: 'Nucleus Library', title: 'Copy the gene',
    intro: '<p>A gene is a stretch of DNA that holds instructions for making something, often a protein.</p><p>To copy it, the cell builds a matching strand of <b>RNA</b>, base by base. The pairing rules: DNA <b>A</b> → RNA <b>U</b>, DNA <b>T</b> → RNA <b>A</b>, DNA <b>C</b> → RNA <b>G</b>, DNA <b>G</b> → RNA <b>C</b>.</p><p class="tiny muted">This is a short teaching fragment: real genes are usually thousands to tens of thousands of bases long, and a few run to millions. The DNA shown is the gene’s template strand, read 3′ → 5′; the RNA copy is built 5′ → 3′.</p>',
    demo: ['<p>DNA strand: <b>T A C</b></p><p>T pairs with A, A pairs with U (RNA has no T), C pairs with G.</p><p>RNA copy: <b>A U G</b>. That happens to be the “start” signal.</p>'],
    run: () => pairPuzzle({ title: 'Copy the gene into RNA', dna: GENE, legend: 'Top row: a 12-base teaching fragment of the DNA template strand, read 3′ → 5′. Bottom row: your RNA copy, 5′ → 3′.', prompt: 'Build the RNA copy. Tap a spot (or let it move along), then tap the RNA base that pairs with the DNA above it.',
      hints: ['Look at each DNA base and use the pairing rules.', 'T→A, A→U, C→G, G→C. Groups of three are just there to make reading easier.', 'TAC CCG AAA ATT copies to AUG GGC UUU UAA.'],
      success: 'The RNA message is ready: AUG GGC UUU UAA.',
      onDone: () => grant({ flags: { copyDone: true }, friends: ['P'], lums: ['franklin'] }, () => say([['P', 'A perfect copy! I’m coming with you. Every ATP has phosphate groups in it too, so I’m kind of a big deal.'], ['mom', 'Now the message has to get out through a nuclear pore… and Static is sitting in it.']], () => { buildEnts(); updateObjective(); })) }),
  }));
}
function franklinExhibit() { say([['sign', 'An X-ray picture of DNA fibers: an X-shaped pattern of smudges, labeled “Photo 51.”'], ['mom', 'Rosalind Franklin’s X-ray work, including Photo 51, showed DNA is a helix and gave key numbers for its shape. Watson and Crick used her data, along with other evidence, to build their model.']]); }
const STATIC_STEPS = [
  { id: 'what', q: 'Static is grabbing at everything near the pore. What should leave the nucleus?', opts: [['The messenger RNA copy', true, 'Right: the copy goes out; the nucleus’s DNA stays protected.'], ['The DNA itself', false, 'The gene’s DNA stays in the nucleus, safe. Only copies go out. If the original got damaged out there, the cell would lose it.'], ['Both, to be safe', false, 'The gene’s DNA stays home. The copy is what travels.']] },
  { id: 'start', q: 'Static scrambled where the message starts. Where does the ribosome begin reading?', opts: [['At the start codon, AUG', true, 'Yes. Reading starts at AUG and goes three bases at a time.'], ['At any letter at all', false, 'Starting one letter off would make every codon after it wrong.'], ['From the end, backward', false, 'Ribosomes read in one direction, from the start codon.']] },
  { id: 'stop', q: 'Static wants the protein to go on forever. What ends it?', opts: [['A stop codon, like UAA', true, 'Exactly. Stop codons don’t code for an amino acid: they end the chain.'], ['Nothing: proteins never end', false, 'Every protein has an end. A stop codon tells the ribosome to let go.'], ['The ribosome runs out of energy', false, 'The stop codon ends it, not tiredness.']] },
];
function staticEncounter() {
  if (S.flags.staticDone) return;
  if (!S.flags.copyDone) return say([['static', 'BZZT. Nothing to scramble yet. Come back with a message, Captain. KSSHHH.'], ['mom', 'Copy the gene in the Nucleus Library first.']]);
  startEncounter('static', {
    music: 'battle', pattern: 'flicker', col: '#cfcfd8',
    custom: {
      name: () => 'Static of the Gloom Alliance', art: () => `<span class="sq big">${villainSVG('static')}</span>`,
      meter: () => `<span class="tiny">Static cleared</span><div class="pw">${STATIC_STEPS.map(s => `<i class="${ENC.data[s.id] ? 'on' : ''}"></i>`).join('')}</div>`,
      start: () => say([['static', 'KSSHHH. I’m Static. I love a good message. I love it more when it’s NOISE.'], ['static', 'Your RNA copy? Mine now. Bzzt.'], ['mom', 'Static jams the nuclear pore. Answer its tricks with what you know about messages.']], () => encChoose('Static blocks the nuclear pore. SCAN it, then use ACT to clear each trick.')),
      after: () => { const s = STATIC_STEPS.find(x => !ENC.data[x.id]); return s ? 'Your turn. ' + s.q : ''; },
      onFail: () => ' Tricks you cleared stay cleared.',
      pattern: () => ['flicker', 'beams', 'flicker'][STATIC_STEPS.filter(s => ENC.data[s.id]).length] || 'flicker',
      command: c => {
        const D = ENC.data, s = STATIC_STEPS.find(x => !D[x.id]);
        if (c === 'mom') return encHint(['The gene’s DNA stays home; messages are read from a start to a stop.', 'Send out the RNA copy. Start at AUG. A stop codon ends the protein.', 'ACT → the messenger RNA copy; then the start codon AUG; then a stop codon like UAA.']);
        if (c === 'scan') { SFX.scan(); return encResult('<b>SCAN • Static</b><br>A crackling cloud of noise stuck in the nuclear pore. Your RNA message, AUG GGC UUU UAA, is tangled up in it.', 'dodge'); }
        if (c === 'act') return encSub(s.opts.map(([label, ok, why]) => ({ label, fn: () => {
          if (!ok) { SFX.no(); return encResult(why, 'dodge'); }
          SFX.ok(); D[s.id] = true; encMeter();
          if (STATIC_STEPS.every(x => D[x.id])) return encResult(why + '<br><b>Static fizzles out!</b> The message slides through the pore.', () => staticWin());
          encResult(why, 'dodge');
        } })), s.q);
        if (c === 'kit' || c === 'build') { SFX.no(); return encResult('Static only listens to good answers. Use ACT.', null); }
      },
    },
  });
}
function staticWin() {
  grant({ flags: { staticDone: true }, tokens: 10, once: 'staticReward' }, () => endEncounter(() => say([['static', 'Bzzt… you… made… SENSE. Ugh.'], ['sign', 'Static crackles away, out of the nucleus. The RNA message drifts through the pore toward the ribosomes.'], ['mom', 'The message is on its way to Ribosome Row. Let’s go build that protein.']], () => { buildEnts(); updateObjective(); })));
}
function ribosomeRow() {
  const f = S.flags;
  if (f.proteinDone) return say([['sign', 'RIBOSOME ROW. Ribosomes on the rough ER, reading messages and building chains.']]);
  if (!f.staticDone) return say([['sign', 'RIBOSOME ROW. The ribosomes are idle: no message has arrived.'], ['mom', 'The message is stuck in the nucleus. Static is blocking the pore.']]);
  say([['sign', 'RIBOSOME ROW. Ribosomes stud the rough endoplasmic reticulum (ER) like beads.'], ['mom', 'A ribosome reads the RNA three bases at a time. Each three-base “codon” stands for one amino acid. The chain of amino acids is the protein.']], () => missionIntro({
    eyebrow: 'Ribosome Row', title: 'Build the protein',
    intro: '<p>The ribosome starts at the start codon <b>AUG</b>, adds one amino acid for each codon, and stops at a <b>stop codon</b>.</p><p>Use the codon chart to find each one.</p><p class="tiny muted">A real channel protein is hundreds to thousands of amino acids long. This model builds the first few.</p>',
    demo: ['<p>Codon AUG → the chart says Met (methionine), the start.</p><p>Next codon → find it on the chart → add that amino acid to the chain.</p><p>At a STOP codon, the ribosome lets go of the finished chain.</p>'],
    run: () => codonPuzzle({ title: 'Read the message', codons: ['AUG', 'GGC', 'UUU', 'UAA'], chart: CODON_CHART, prompt: 'Tap the chart entry for each codon in order, starting with the highlighted one.',
      hints: ['Find the highlighted codon on the chart.', 'AUG is the start. Then GGC, then UUU, then UAA.', 'AUG = Met (methionine), GGC = Gly (glycine), UUU = Phe (phenylalanine), UAA = STOP.'],
      success: 'Met–Gly–Phe… STOP! The chain is done.',
      onDone: () => { grant({ flags: { proteinDone: true }, lums: ['hodgkin'] }, () => say([['mom', 'A new protein chain. It still has to fold into shape and get delivered to the membrane. The Golgi handles shipping.']], () => { buildEnts(); updateObjective(); })); } }),
  }));
}
function golgiShipping() {
  const f = S.flags;
  if (f.deliverDone) return say([['sign', 'THE GOLGI. Proteins tagged, sorted and shipped.']]);
  if (!f.proteinDone) return say([['sign', 'THE GOLGI: the cell’s shipping center. Nothing to ship yet.']]);
  orderPuzzle({ eyebrow: 'The Golgi', title: 'Ship the channel protein', prompt: 'Put the protein’s trip in order, from message to membrane.',
    steps: ['A ribosome on the rough ER builds the chain from the RNA message', 'The chain folds into its working shape inside the ER', 'A vesicle carries it from the ER to the Golgi', 'The Golgi modifies it, tags it and sorts it', 'A vesicle carries it to the cell membrane, where it’s needed'],
    hints: ['It starts at the ribosome and ends at the membrane.', 'Build, fold, then a vesicle to the Golgi, then tagging and sorting, then a vesicle to the membrane.', 'Build → fold → vesicle to Golgi → Golgi tags and sorts → vesicle to membrane.'],
    explain: i => ['It all starts where the chain is built.', 'Before it can be shipped, it has to fold.', 'Vesicles carry proteins from the ER to the Golgi.', 'The Golgi is where proteins get tagged and sorted.', 'The last trip is to where the protein is needed.'][i],
    success: 'Delivered! A fresh channel protein slides into the membrane.',
    onDone: () => { const first = learn('genes'); grant({ flags: { deliverDone: true }, tokens: first ? 10 : 0, once: 'deliverReward' }, () => say([['K', 'A brand-new channel! Fog can’t clog THAT one.'], ['mom', 'Instructions copied, protein built, protein delivered. Next stop: the mitochondria. Something is jamming the cell’s energy supply.']], () => { loadMap('nucleus', P.x, P.y, P.dir); buildEnts(); updateObjective(); })); } });
}
defArea('nucleus', {
  act: 3, name: 'The Nucleus', theme: 'nucleus', arrive: 'nucArrive', need: 'membraneDone', camp: { x: 4, y: 11, dir: 'right' },
  rows: ['##############################', '#nnnnnnnnnnnn................#', '#n....t..ii.n..RRRR......OOO.#', '#n.........in..R..R......O.O.#', '#n...mm.....n..RRRR......OOO.#', '#n..........n................#', '#n..........u......m.........#', '#n..........n................#', '#n.ii.......n.......s...m....#', '#nnnnnunnnnnn................#', '>............................#', '#..c.........................#', '#.....................O......#', '#....................OOO.....#', '#...........................Z>', '#............................#', '##############################'],
  start: { x: 1, y: 10 },
  opens: [{ x: 28, y: 14, flag: 'nucleusDone' }],
  exits: [{ x: 0, y: 10, to: 'membrane', tx: 28, ty: 14, dir: 'left', note: 'Back to the membrane' }, { x: 29, y: 14, to: 'mito', tx: 1, ty: 7, dir: 'right', note: 'On to the mitochondria' }],
  signs: { '20,8': 'RIBOSOME ROW ↖. THE GOLGI →.' },
  use: { '5,4': libraryCopy, '6,4': libraryCopy, '6,2': franklinExhibit, '19,6': ribosomeRow, '24,8': golgiShipping },
  tiles: { i: () => say([['sign', 'Chromatin: the cell’s DNA, wound around proteins so it fits inside the nucleus.']]), n: (x, y) => say([['sign', y === 9 || x === 12 ? 'The nuclear envelope: a double membrane around the nucleus, with pores to let messages out.' : 'The nuclear envelope.']]), R: () => say([['sign', 'The rough ER: folded membranes covered in ribosomes.']]), O: (x, y) => say([['sign', y < 6 ? 'The Golgi: stacks of flattened membrane sacs that sort and ship proteins.' : 'A transport vesicle, waiting for cargo.']]) },
  ents: (f, add) => {
    if (!f.staticDone) add({ id: 'static', x: 12, y: 6, spr: 'static', pal: FX_VPAL.static, talk: staticEncounter, mark: () => f.copyDone });
    if (!f.copyDone) add(Object.assign({ id: 'P', x: 3, y: 6, talk: libraryCopy, mark: () => true }, friendly('P')));
    add({ id: 'pol', x: 9, y: 7, spr: 'blob', pal: blobPal('#8ad0ff', '#e0f4ff'), talk: () => say([['res', f.copyDone ? 'I’m RNA polymerase, the copier. Nice pairing, Captain.' : 'I copy genes into RNA. Or I would, if someone helped me get started!']]) });
    add({ id: 'chap', x: 16, y: 11, spr: 'blob', pal: blobPal('#ffb86b', '#ffe9cf'), talk: () => say([['res', f.deliverDone ? 'Shipped and delivered. I love a good vesicle.' : 'I help new proteins fold. Proteins have to be the right SHAPE to work.']]) });
    add(wildSpot('nucleus', 24, 12)); add(wildSpot('nucleus', 10, 15));
  },
  onArrive: () => say([['sign', 'A huge round chamber with a double wall: the nucleus. Long coiled strands glow inside.'], ['mom', 'The nucleus stores most of the cell’s DNA: its instructions. The membrane needs a new channel protein. Let’s get the instructions for one.'], ['static', 'KSSHHH. Instructions? I’ll make them… interesting.']], () => updateObjective()),
  objectives: f => !f.copyDone ? ['Copy the gene in the Nucleus Library (inside the nucleus).'] : !f.staticDone ? ['Get past Static in the nuclear pore.'] : !f.proteinDone ? ['Build the protein at Ribosome Row.'] : !f.deliverDone ? ['Ship the protein at the Golgi (east).'] : ['On to the mitochondria (bottom right).'],
  hints: f => !f.copyDone ? ['The library consoles are inside the nucleus, near the top. Enter through the pore in the bottom wall.', 'Pair each DNA base with its RNA partner: T→A, A→U, C→G, G→C.', 'TAC CCG AAA ATT copies to AUG GGC UUU UAA.']
    : !f.staticDone ? ['Static is stuck in the pore on the nucleus’s east wall.', 'Talk to Static from inside or outside the nucleus. The gene’s DNA stays in; messages start at AUG and end at a stop codon.', 'ACT → the messenger RNA copy; the start codon AUG; a stop codon like UAA.']
      : !f.proteinDone ? ['Ribosome Row is the console right of the rough ER.', 'Find each codon on the chart in order.', 'AUG = Met, GGC = Gly, UUU = Phe, UAA = STOP.']
        : !f.deliverDone ? ['The Golgi console is southeast of Ribosome Row.', 'Build, fold, ship to the Golgi, tag and sort, ship to the membrane.', 'Build → fold → vesicle to Golgi → Golgi tags and sorts → vesicle to membrane.']
          : ['The way to the mitochondria is open.', 'Head to the bottom right.', 'Walk out through the opening at the bottom right.'],
});
derive('nucleusDone', f => f.copyDone && f.staticDone && f.proteinDone && f.deliverDone);

/* ===================== THE POWERHOUSE (respiration and ATP) ===================== */
const JUNK_PILES = [
  { id: 'old', name: 'a pile of worn-out proteins', scan: 'old proteins that don’t fold right anymore' },
  { id: 'mito', name: 'a broken old mitochondrion', scan: 'a leaky mitochondrion that can’t do its job' },
  { id: 'clump', name: 'a sticky clump of junk', scan: 'damaged bits stuck together, jamming the ATP line' },
];
const JUNK_ROUTES = { lyso: 'Send it to a lysosome to be recycled', nuc: 'Shove it into the nucleus', keep: 'Leave it where it is', burn: 'Burn it all for energy right now' };
function junkEncounter() {
  if (S.flags.junkDone) return;
  startEncounter('junk', {
    music: 'battle', pattern: 'drops', col: '#9aa6bb',
    custom: {
      name: () => 'Junk of the Gloom Alliance', art: () => `<span class="sq big">${villainSVG('junk')}</span>`,
      meter: () => `<span class="tiny">Junk recycled</span><div class="pw">${JUNK_PILES.map(j => `<i class="${ENC.data[j.id] ? 'on' : ''}"></i>`).join('')}</div>`,
      start: () => say([['junk', 'CLANK. I’m Junk. I collect broken stuff and leave it EVERYWHERE.'], ['junk', 'The mitochondria are buried. No more power for you!'], ['mom', 'Cells have a recycling system. Lysosomes break worn-out parts down into building blocks the cell can reuse.']], () => encChoose('Junk has buried the mitochondria. SCAN the piles, then ACT to deal with each one.')),
      after: () => { const left = JUNK_PILES.filter(j => !ENC.data[j.id]); return left.length ? `Your turn. Still in the way: ${left.map(j => j.name).join(', ')}.` : ''; },
      onFail: () => ' Recycled junk stays recycled.',
      command: c => {
        const D = ENC.data;
        if (c === 'mom') return encHint(['What does a cell do with worn-out parts?', 'Lysosomes are the cell’s recycling centers. They break old parts into reusable pieces.', 'ACT → each pile → send it to a lysosome.']);
        if (c === 'scan') { SFX.scan(); D.scanned = true; return encResult('<b>SCAN • Junk piles</b><br>' + JUNK_PILES.filter(j => !D[j.id]).map(j => `${j.name[0].toUpperCase() + j.name.slice(1)}: ${j.scan}.`).join('<br>'), 'dodge'); }
        if (c === 'act') return encSub(JUNK_PILES.filter(j => !D[j.id]).map(j => ({ label: `Deal with ${j.name}`, fn: () => encSub(Object.entries(JUNK_ROUTES).map(([k, label]) => ({ label, fn: () => {
          if (k === 'lyso') { SFX.ok(); D[j.id] = true; encMeter(); const t = j.id === 'mito' ? 'The lysosome breaks down the old mitochondrion. Cells really do recycle worn-out mitochondria this way.' : 'The lysosome breaks it into building blocks the cell can reuse.'; if (JUNK_PILES.every(x => D[x.id])) return encResult(t + '<br><b>All clear!</b> The mitochondria are free.', () => junkWin()); return encResult(t, 'dodge'); }
          SFX.no(); encResult(k === 'nuc' ? 'The nucleus guards the DNA. Junk doesn’t go there.' : k === 'keep' ? 'Leaving it just keeps the power line jammed.' : 'Not in one go. Junk has to be broken down in a lysosome first. Only then can its pieces be reused, and some of them burned as fuel.', 'dodge');
        } })), `What should happen to ${j.name}?`) })));
        if (c === 'kit' || c === 'build') { SFX.no(); return encResult('Use ACT to send each pile where it belongs.', null); }
      },
    },
  });
}
function junkWin() {
  grant({ flags: { junkDone: true }, tokens: 10, once: 'junkReward' }, () => endEncounter(() => say([['junk', 'My beautiful junk… recycled into USEFUL things. Gross.'], ['sign', 'Junk clatters off toward the center of the cell.'], ['mom', 'The mitochondria are clear, but they’re cold. Let’s get them running again.']], () => { buildEnts(); updateObjective(); })));
}
function splitter() {
  const f = S.flags;
  if (f.glycoDone) return say([['sign', 'THE SPLITTER. Glucose comes in; two pieces called pyruvate go out to the mitochondria, plus a little ATP.']]);
  if (!f.junkDone) return say([['sign', 'THE SPLITTER. Buried under Junk’s piles.']]);
  choicePanel({ eyebrow: 'The Powerhouse', title: 'Where does it start?', prompt: '<p>This console sits in the cytoplasm, <b>outside</b> the mitochondria. A glucose molecule arrives. What happens here?</p>',
    choices: [{ label: 'Nothing: all glucose breakdown happens inside mitochondria', why: 'Not quite. The first steps happen out here in the cytoplasm.' },
      { label: 'Glucose is split into two smaller pieces, making a little ATP', ok: true, why: 'Yes! This first stage, glycolysis, happens in the cytoplasm. The pieces (pyruvate) then go into the mitochondria.' },
      { label: 'Glucose is turned into energy from nothing', why: 'Energy is never made from nothing. It’s transferred from the glucose’s chemical bonds.' }],
    hints: ['Look where this console is: outside the mitochondria.', 'The first part of breaking down glucose happens in the cytoplasm.', 'Pick: glucose is split into two smaller pieces, making a little ATP.'],
    onDone: () => grant({ flags: { glycoDone: true }, tokens: 5, once: 'glycoReward' }, () => { buildEnts(); updateObjective(); }) });
}
function respirationConsole() {
  const f = S.flags;
  if (f.respDone) return say([['sign', 'MITOCHONDRION CONTROL. Glucose and oxygen in; carbon dioxide, water and ATP out.']]);
  if (!f.glycoDone) return say([['sign', 'MITOCHONDRION CONTROL. No fuel arriving.'], ['mom', 'The glucose needs to be split first. Try the console out in the cytoplasm.']]);
  say([['mom', 'Overall, cellular respiration takes glucose and oxygen and makes carbon dioxide and water. The energy released gets captured in ATP. Let’s balance the overall equation.']], () => balancer({ eyebrow: 'Mitochondrion control', title: 'Cellular respiration (overall)', left: ['C6H12O6', 'O2'], right: ['CO2', 'H2O'], prompt: 'Glucose + oxygen → carbon dioxide + water. Balance the atoms. (It really happens in many small steps; this is the overall total.)',
    hints: ['Start with carbon: glucose has 6 carbons.', '6 CO₂ uses the 6 carbons and 6 H₂O uses the 12 hydrogens. Now count the oxygens on the right.', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O.'], success: 'Balanced! 6 carbons, 12 hydrogens and 18 oxygens on each side.',
    onDone: () => grant({ flags: { respDone: true } }, () => choicePanel({ eyebrow: 'Mitochondrion control', title: 'Where does the energy come from?', prompt: '<p>The mitochondria hum back to life and ATP starts flowing. Where does ATP’s energy come from?</p>',
      choices: [{ label: 'Mitochondria make energy out of nothing', why: 'Energy can’t be made from nothing. Mitochondria transform energy; they don’t create it.' },
        { label: 'From the chemical energy in glucose, transferred into ATP', ok: true, why: 'Right. Breaking down glucose releases energy, and the mitochondria capture some of it in ATP. The rest becomes heat.' },
        { label: 'ATP is a battery that never runs out', why: 'ATP gets used up all the time. Cells recharge it, over and over, using energy from food.' }],
      hints: ['Energy is transferred, not created.', 'The energy starts out stored in glucose.', 'Pick: from the chemical energy in glucose, transferred into ATP.'],
      onDone: () => { const first = learn('respiration'); grant({ flags: { atpDone: true }, lums: ['margulis'], tokens: first ? 10 : 0, once: 'atpReward' }, () => say([['P', 'ATP! Adenosine TRIphosphate. Three phosphates! Use one, and it becomes ADP. Recharge it, and it’s ATP again.'], ['mom', 'The power’s back. And the Gloom Alliance just retreated to the center of the cell. Bro’s scanner shows… a machine.'], ['bro', 'They built the Gloom Machine. Out of Drab’s stamper parts and Smog’s stacks. Inside a worm. Rude.']], () => { loadMap('mito', P.x, P.y, P.dir); buildEnts(); updateObjective(); })); } })) }));
}
function margulisExhibit() { say([['sign', 'An exhibit: “Where did mitochondria come from?” A small bacterium swims into a bigger cell… and stays.'], ['mom', 'Mitochondria have their own DNA, and it looks a lot like bacterial DNA. Lynn Margulis gathered the evidence that mitochondria began as bacteria living inside other cells. Others had suggested it before her.']]); }
function neighborWindow() {
  const lines = [['sign', 'A window in the cell’s side. Next door: a long nerve cell, wrapped by smaller helper cells.'], ['mom', 'Those helpers are glial cells. People used to think they just held nerve cells in place. Ben Barres showed they do much more.']];
  if (S.lums.includes('barres')) return say(lines);
  say(lines, () => grant({ lums: ['barres'] }));
}
defArea('mito', {
  act: 3, name: 'The Powerhouse', theme: 'mito', arrive: 'mitoArrive', need: 'nucleusDone', camp: { x: 4, y: 8, dir: 'right' },
  rows: ['##############Q###############', '#............................#', '#..hhhhh.........hhhhh.......#', '#..h...h....m....h...h.......#', '#..hhmhh.........hhmhh.......#', '#............................#', '#....t.......................#', '>............................#', '#..c.........s...............#', '#............................#', '#......hhhhh.........RR......#', '#......h...h.................#', '#......hhmhh.................#', '#...........................Z>', '#............................#', '##############################'],
  start: { x: 1, y: 7 },
  opens: [{ x: 28, y: 13, flag: 'mitoDone' }],
  exits: [{ x: 0, y: 7, to: 'nucleus', tx: 28, ty: 14, dir: 'left', note: 'Back to the nucleus' }, { x: 29, y: 13, to: 'core', tx: 1, ty: 8, dir: 'right', note: 'Into the center of the cell' }],
  signs: { '13,8': () => S.flags.atpDone ? 'THE POWERHOUSE. ATP output: steady.' : 'THE POWERHOUSE. ATP output: almost nothing.' },
  use: { '14,0': neighborWindow, '12,3': splitter, '5,4': respirationConsole, '19,4': respirationConsole, '9,12': () => say([['sign', S.flags.atpDone ? 'An ATP gauge, needle steady in the green.' : 'An ATP gauge. The needle barely moves.']]), '5,6': margulisExhibit },
  tiles: { h: () => say([['sign', 'A mitochondrion: an outer membrane wrapped around a folded inner membrane. Lots of folds, lots of room for making ATP.']]), R: () => say([['sign', 'Free ribosomes, building proteins for the cell.']]) },
  ents: (f, add) => {
    if (!f.junkDone) add({ id: 'junk', x: 20, y: 8, spr: 'junk', pal: FX_VPAL.junk, talk: junkEncounter, mark: () => true });
    add({ id: 'adp', x: 24, y: 5, spr: 'blob', pal: blobPal('#ffd76a', '#fff4c0'), talk: () => say([['res', f.atpDone ? 'I’m ATP again! Fully charged. Off to power a pump!' : 'I’m ADP. I used to be ATP, but I spent a phosphate. I need recharging!']]) });
    add(wildSpot('mito', 16, 13)); add(wildSpot('mito', 25, 11));
  },
  onArrive: () => say([['sign', 'Long, bean-shaped structures fill this part of the cell, dim and cold. Piles of junk block the way.'], ['mom', 'Mitochondria. They release energy from food and store it in ATP, the cell’s energy carrier.'], ['junk', 'CLANK CLANK. Mine. All of it.']], () => updateObjective()),
  objectives: f => !f.junkDone ? ['Clear Junk out of the Powerhouse.'] : !f.glycoDone ? ['Start the Splitter console in the cytoplasm (top middle).'] : !f.respDone || !f.atpDone ? ['Restart a mitochondrion (its console is in the wall).'] : ['Go to the center of the cell (bottom right).'],
  hints: f => !f.junkDone ? ['Junk is sitting on the junk piles in the middle.', 'Lysosomes recycle worn-out parts.', 'ACT → each pile → send it to a lysosome.']
    : !f.glycoDone ? ['The Splitter is the console between the two top mitochondria.', 'It’s in the cytoplasm, outside the mitochondria. What happens to glucose there?', 'Pick: glucose is split into two smaller pieces, making a little ATP.']
      : !f.atpDone ? ['Each mitochondrion has a control console built into its wall.', 'Balance carbon first, then hydrogen, then oxygen. Then think about where the energy comes from.', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. The energy comes from glucose, transferred into ATP.']
        : ['The center of the cell is through the bottom right.', 'Head to the bottom right.', 'Walk out through the opening at the bottom right.'],
});
derive('mitoDone', f => f.junkDone && f.glycoDone && f.respDone && f.atpDone);

/* ===================== THE CELL CENTER: THE GLOOM MACHINE ===================== */
/* Coordinated repairs: each system depends on the one before it, just like in a real cell. */
const GLOOM_SYS = [
  { id: 'gluc', name: 'Glucose carriers' }, { id: 'oxy', name: 'Oxygen supply' }, { id: 'atp', name: 'ATP from the mitochondria' },
  { id: 'msg', name: 'Repair instructions' }, { id: 'prot', name: 'Repair proteins delivered' }, { id: 'pump', name: 'Ion pumps powered' },
];
function gloomStatus() {
  const D = ENC.data, left = GLOOM_SYS.filter(s => !D[s.id]);
  return left.length ? 'Systems still down: ' + left.map(s => s.name.toLowerCase()).join(', ') + '.' : '';
}
function gloomBoss() {
  const f = S.flags;
  if (f.gloomDone) return say([{ who: 'sign', text: 'The Gloom Machine, switched off for good. The cell hums around it.', choices: [{ label: 'Watch the ending again', fn: () => finale() }, { label: 'Leave it', fn: () => { } }] }]);
  say([{ who: 'mom', text: `The Gloom Machine is draining the whole cell. Your shields: ${S.shields} of ${MAX_SHIELDS}. Ready?`, choices: [{ label: 'Let’s go!', fn: () => startEncounter('gloom', GLOOM_DEF) }, { label: 'Not yet', fn: () => say([['dad', 'Campfire’s by the entrance, Captain.']]) }] }]);
}
const GLOOM_DEF = {
  music: 'boss', col: 'rgba(140,150,180,.85)',
  custom: {
    name: () => 'The Gloom Machine', art: () => `<span class="sq big">${villainSVG('mecha')}</span>`,
    meter: () => { const D = ENC.data, n = GLOOM_SYS.filter(s => D[s.id]).length; return `<span class="tiny">Cell systems restored: ${n} of ${GLOOM_SYS.length}</span><div class="pw">${GLOOM_SYS.map(s => `<i class="${D[s.id] ? 'on' : ''}" title="${s.name}"></i>`).join('')}</div>`; },
    start: () => say([['gloom', 'WE ARE THE GLOOM MACHINE. Fog clogs. Static scrambles. Junk jams. And with Drab’s stamper and Smog’s stacks, we do it all AT ONCE.'],
      ['gloom', 'This cell is shutting down. You can’t fix it, Captain. You’re one tiny visitor.'],
      ['mom', 'The cell is struggling, but it’s still alive. If its systems work together again, it can repair itself. A dead cell couldn’t be fixed by swapping parts, so we act now.'],
      ['mom', 'Everything depends on something else. Fuel and oxygen make ATP. ATP powers copying, building and pumping. Think about the order.']], () => encChoose('The Gloom Machine has shut down six cell systems. SCAN to see what each one needs.')),
    after: () => 'Your turn. ' + gloomStatus(),
    onFail: () => ' The cell is holding on. Systems you restored stay restored.',
    pattern: () => { const n = GLOOM_SYS.filter(s => ENC.data[s.id]).length; return ['clouds', 'flicker', 'drops', 'beams', 'dart', 'orbit'][Math.min(n, 5)]; },
    canBuild: () => !!ENC.data.msg && !ENC.data.prot,
    command: c => gloomCommand(c),
  },
};
function gloomNext(text) {
  const D = ENC.data; encMeter();
  if (GLOOM_SYS.every(s => D[s.id])) return encResult(text + '<br><b>Every system is running together. The Gloom Machine shudders, sparks and powers down.</b>', () => gloomWin());
  encResult(text, 'dodge');
}
function gloomCommand(c) {
  const D = ENC.data;
  const need = GLOOM_SYS.find(s => !D[s.id]);
  if (c === 'mom') return encHint(!D.gluc || !D.oxy ? ['Mitochondria need two things delivered first.', 'Open the glucose carriers and let oxygen in.', 'ACT → open the glucose carriers. ACT → let oxygen into the cell.']
    : !D.atp ? ['Fuel and oxygen are arriving. What can the cell make now?', 'Restart the mitochondria so they make ATP.', 'ACT → restart the mitochondria.']
      : !D.msg ? ['Repairs need instructions.', 'Copy the repair gene in the nucleus and send the message out.', 'ACT → copy the repair gene.']
        : !D.prot ? ['The message is out. Who reads it?', 'Ribosomes build the proteins, and the Golgi ships them. Use BUILD.', 'BUILD → put the steps in order: build, fold, Golgi, deliver.']
          : ['Repair proteins are in place. What do the pumps need?', 'The ion pumps run on ATP. Potassium can show you the way.', 'KIT → Potassium, or ACT → power the pumps with ATP.']);
  if (c === 'scan') { SFX.scan(); return encResult('<b>SCAN • Cell systems</b><br>' + GLOOM_SYS.map(s => `${D[s.id] ? '✔' : '✖'} ${s.name}${D[s.id] ? '' : ': ' + { gluc: 'clamped shut', oxy: 'oxygen isn’t reaching the mitochondria', atp: 'mitochondria idle: they need glucose pieces AND oxygen', msg: 'the repair gene is waiting to be copied (copying takes ATP)', prot: 'no repair proteins (ribosomes need the message and ATP)', pump: 'pumps damaged; they’ll need repair proteins and ATP' }[s.id]}`).join('<br>'), 'dodge'); }
  if (c === 'act') return encSub([
    { label: 'Open the glucose carriers', fn: () => { if (D.gluc) { SFX.no(); return encResult('Already open.', null); } SFX.ok(); D.gluc = true; gloomNext('The carriers unclamp. Glucose flows in.'); } },
    { label: 'Let oxygen into the cell', fn: () => oxygenStep() },
    { label: 'Restart the mitochondria', fn: () => { if (D.atp) { SFX.no(); return encResult('They’re already running.', null); } if (!D.gluc || !D.oxy) { SFX.no(); return encResult(`The mitochondria have nothing to work with: ${!D.gluc && !D.oxy ? 'no glucose and no oxygen are' : !D.gluc ? 'no glucose is' : 'no oxygen is'} getting through.`, 'dodge'); } SFX.ok(); D.atp = true; gloomNext('Glucose pieces and oxygen in, carbon dioxide and water out, and ATP starts flowing!'); } },
    { label: 'Copy the repair gene and send the message', fn: () => { if (D.msg) { SFX.no(); return encResult('The message is already out.', null); } if (!D.atp) { SFX.no(); return encResult('Copying a gene takes energy. With no ATP, the copier stalls.', 'dodge'); } SFX.ok(); D.msg = true; gloomNext('The repair gene is copied into RNA, and the message slips out of the nucleus.'); } },
    { label: 'Power the pumps with ATP', fn: () => pumpStep() },
    { label: 'Install brand-new parts from the kit', fn: () => { SFX.no(); encResult('A cell isn’t a machine you rebuild from spare parts. A living cell repairs itself when its own systems work. Get them running.', 'dodge'); } },
  ]);
  if (c === 'kit') return encSub([
    { label: 'Oxygen: slip into the cell', note: S.friends.O ? 'your friend Oxygen leads the way' : '', fn: () => oxygenStep() },
    { label: 'Potassium: reopen the potassium pumps', fn: () => pumpStep() },
    { label: 'Phosphorus: recharge ADP into ATP', fn: () => { if (!D.gluc || !D.oxy) { SFX.no(); return encResult('Recharging ATP needs energy from food. No glucose and oxygen, no recharge.', 'dodge'); } if (!D.atp) { SFX.ok(); D.atp = true; return gloomNext('Phosphorus snaps phosphate groups back onto ADP as the mitochondria restart. ATP is flowing!'); } SFX.no(); encResult('ATP is already being recharged.', null); } },
  ]);
  if (c === 'build') {
    if (!D.msg) { SFX.no(); return encResult('No message has arrived. The ribosomes have nothing to read.', null); }
    if (D.prot) { SFX.no(); return encResult('The repair proteins are already delivered.', null); }
    return orderPuzzle({ eyebrow: 'Gloom Machine • repair crew', title: 'Build and ship the repair proteins', prompt: 'Put the repair proteins’ trip in order.',
      steps: ['Ribosomes read the message and build the chains', 'The chains fold into working shapes', 'The Golgi tags and sorts them', 'Vesicles deliver them to the broken pumps'],
      hints: ['Same trip as before.', 'Build, fold, Golgi, deliver.', 'Ribosomes build → fold → Golgi → vesicles deliver.'],
      success: 'Repair proteins delivered!',
      onDone: () => { setMode('enc'); D.prot = true; gloomNext('Fresh proteins slot into the damaged pumps and channels.'); } });
  }
}
function oxygenStep() {
  const D = ENC.data;
  if (D.oxy) { SFX.no(); return encResult('Oxygen is already flowing in.', null); }
  SFX.ok(); D.oxy = true; gloomNext('Oxygen slips straight through the membrane. Small, uncharged, no door needed.');
}
function pumpStep() {
  const D = ENC.data;
  if (D.pump) { SFX.no(); return encResult('The pumps are already running.', null); }
  if (!D.prot) { SFX.no(); return encResult('The pumps are still broken. Deliver repair proteins first.', 'dodge'); }
  if (!D.atp) { SFX.no(); return encResult('The pumps run on ATP, and there isn’t any.', 'dodge'); }
  SFX.ok(); D.pump = true; gloomNext('ATP powers the repaired pumps. Sodium goes out, potassium comes in, and the cell’s balance comes back.');
}
function gloomWin() {
  if (simActive('gloom')) return simWin();
  grant({ flags: { gloomDone: true, finaleDone: true }, tokens: 150, once: 'gloomReward', cos: ['act3'] }, () => endEncounter(() => say([
    ['gloom', 'Systems… restored? All at… once? That’s… not… gloomy…'],
    ['sign', 'The Gloom Machine falls apart. Fog, Static and Junk tumble out of it, along with a very dizzy Director Drab and Baron Von Smog.'],
    ['drab', 'Is it over? Can we be ordinary somewhere, quietly?'], ['smog', 'I’m never shrinking again. Everything down here is so… CLEAN now.'],
    ['mom', 'Bro, can the Shrink Drive send five villains back to full size, very far from our garden?'], ['bro', 'Already on it. Goodbye, Gloom Alliance!'],
    ['sign', 'All around you, the cell brightens. Channels open, ribosomes hum, mitochondria glow. The cell is repairing itself.']], () => finale())));
}
defArea('core', {
  act: 3, name: 'The Cell Center', theme: 'cell', arrive: 'coreArrive', need: 'mitoDone', camp: { x: 4, y: 9, dir: 'right' },
  rows: ['##############################', '#RR.......................RR.#', '#R.....OOO.........OOO.....R.#', '#......OOO.........OOO.......#', '#............................#', '#..........MMMMMM............#', '#..........MMMMMM............#', '#............................#', '>............................#', '#..c......................s..#', '#............................#', '#......OOO.........OOO.......#', '#......OOO.........OOO.......#', '#R..........................R#', '##############################'],
  start: { x: 1, y: 8 },
  exits: [{ x: 0, y: 8, to: 'mito', tx: 28, ty: 13, dir: 'left', note: 'Back to the Powerhouse' }],
  signs: { '26,9': () => S.flags.gloomDone ? 'THE CELL CENTER. All systems: go.' : 'THE CELL CENTER. Warning: Gloom Machine.' },
  use: Object.fromEntries([11, 12, 13, 14, 15, 16].flatMap(x => [[x + ',5', gloomBoss], [x + ',6', gloomBoss]])),
  tiles: { O: (x, y) => say([['sign', y < 6 ? 'Smooth ER: tubes of membrane that make lipids for new membranes.' : 'A lysosome: one of the cell’s recycling centers.']]), R: () => say([['sign', 'Free ribosomes.']]), M: () => gloomBoss() },
  ents: (f, add) => {
    add({ id: 'cellv', x: 14, y: 10, spr: 'blob', pal: f.gloomDone ? blobPal('#f0a0c8', '#ffe0f0') : blobPal(...GRAY), talk: () => say([['cell', f.finaleDone ? AFTER_RES.cellv : f.gloomDone ? 'Everything is working together again. Thank you, Captain.' : 'So… tired… Can’t get… fuel… or make… anything…']]) });
  },
  onArrive: () => say([['sign', 'The center of the cell. A huge clanking machine squats in the middle, wired into everything.'], ['gloom', 'WELCOME, CAPTAIN. TO THE GLOOM MACHINE.'], ['mom', 'This is it. Rest at the campfire if you need to, then take it on.']], () => updateObjective()),
  objectives: f => f.gloomDone ? ['The cell is saved! Use any campfire to travel, or head home to the station garden.'] : ['Restore the cell: take on the Gloom Machine in the middle.'],
  hints: f => !f.gloomDone ? ['The Gloom Machine is the big machine in the middle.', 'Face the machine and press A. Fix systems in the order they depend on each other.', 'Glucose carriers and oxygen → mitochondria (ATP) → copy the gene → BUILD repair proteins → power the pumps.']
    : ['The cell is safe.', 'Talk to Dad at the campfire to travel.', 'Pick the Station Garden from the travel list.'],
});
derive('act3Done', f => f.gloomDone);

/* ===================== EXPEDITIONS (after the story) ===================== */
function plantCompare() {
  if (S.flags.plantSortDone && !explorerNeedsProof()) return say([['sign', 'CELL COMPARISON BOARD. Plant and animal cells: lots alike, a few big differences.']]);
  sortPuzzle({ eyebrow: 'Plant cell expedition', title: 'Plant cell or both?', prompt: 'You’ve been inside an animal cell. Which parts does a plant cell share with it, and which are plant-only?',
    bins: [{ id: 'both', label: 'Both animal and plant cells' }, { id: 'plant', label: 'Plant cells only', sub: '(of these two)' }],
    items: [{ id: 'a', label: 'Cell membrane', bin: 'both' }, { id: 'b', label: 'Nucleus', bin: 'both' }, { id: 'c', label: 'Mitochondria', bin: 'both' }, { id: 'd', label: 'Ribosomes', bin: 'both' },
      { id: 'e', label: 'Chloroplasts', bin: 'plant' }, { id: 'f', label: 'Cell wall', bin: 'plant' }, { id: 'g', label: 'Large central vacuole', bin: 'plant' }],
    hints: ['Plants need energy from food too.', 'Plant cells have mitochondria, just like animal cells. Chloroplasts, a cell wall and a big central vacuole are the plant extras.', 'Both: membrane, nucleus, mitochondria, ribosomes. Plant only: chloroplasts, cell wall, large central vacuole.'],
    explain: it => it.id === 'c' ? 'Plant cells have mitochondria too: they break down sugar for ATP, just like animal cells.' : it.bin === 'both' ? `Animal and plant cells both have this: ${it.label.toLowerCase()}.` : `The earthworm cell had no ${it.label.toLowerCase()}. That’s a plant extra.`,
    success: 'Plants have mitochondria AND chloroplasts!',
    onDone: () => { const first = learn('cells'); (cap => grant({ flags: { plantSortDone: true }, tokens: first ? 10 : 0, once: 'plantSortReward', cos: cap }, () => expeditionCheck('plantSortDone', cap.length > 0)))(capstoneCos({ plantSortDone: true }, [])); } });
}
function photoConsole() {
  if (S.flags.photoDone && !explorerNeedsProof()) return say([['sign', 'CHLOROPLAST CONTROL. Light energy in, sugar stored.']]);
  say([['mom', 'Chloroplasts capture light energy and store it in sugar. Overall, photosynthesis looks like respiration running the other way. Balance it.']], () => balancer({ eyebrow: 'Chloroplast control', title: 'Photosynthesis (overall)', left: ['CO2', 'H2O'], right: ['C6H12O6', 'O2'], prompt: 'Carbon dioxide + water → glucose + oxygen, powered by light energy. (Really many small steps; this is the total.)',
    hints: ['Glucose has 6 carbons, so you need 6 CO₂.', '12 hydrogens in glucose means 6 H₂O. Then count oxygens.', '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.'], success: 'Balanced! The energy came from light, and now it’s stored in the sugar.',
    onDone: () => (cap => grant({ flags: { photoDone: true }, tokens: 10, once: 'photoReward', cos: cap }, () => expeditionCheck('photoDone', cap.length > 0)))(capstoneCos({ photoDone: true }, [])) }));
}
function tuExhibit() {
  const lines = [['sign', 'A pot of feathery sweet wormwood, next to an old book of remedies.'], ['mom', 'Plants make an amazing range of chemicals. Tu Youyou’s team found a malaria medicine, artemisinin, in this plant, with help from a very old recipe.']];
  if (S.lums.includes('tu')) return say(lines);
  say(lines, () => grant({ lums: ['tu'] }));
}
function turingExhibit() {
  const lines = [['sign', 'A screen showing spots and stripes slowly forming from two “chemicals” spreading at different speeds.'], ['mom', 'Alan Turing worked out, with math, how patterns like these could form. Biologists have found this kind of mechanism behind some patterns in living things, though not all of them.']];
  if (S.lums.includes('turing')) return say(lines);
  say(lines, () => grant({ lums: ['turing'] }));
}
function bactCheck() {
  if (S.flags.bactSortDone && !explorerNeedsProof()) return say([['sign', 'BACTERIUM CHECKLIST. Ribosomes: yes. Nucleus: no. Mitochondria: no.']]);
  sortPuzzle({ eyebrow: 'Bacterium expedition', title: 'What does a bacterium have?', prompt: 'Look around this soil bacterium. Sort each part.',
    bins: [{ id: 'yes', label: 'This bacterium has it' }, { id: 'no', label: 'Bacteria don’t have it' }],
    items: [{ id: 'a', label: 'Ribosomes', bin: 'yes' }, { id: 'b', label: 'DNA', sub: 'loose in a region called the nucleoid', bin: 'yes' }, { id: 'c', label: 'Cell membrane', bin: 'yes' }, { id: 'd', label: 'Cell wall', sub: 'most bacteria have one', bin: 'yes' },
      { id: 'e', label: 'A nucleus', bin: 'no' }, { id: 'f', label: 'Mitochondria', bin: 'no' }],
    hints: ['Look for a nuclear envelope around the DNA. Is there one?', 'Bacteria have DNA, ribosomes, a membrane and usually a wall. They have no nucleus and no mitochondria.', 'Has it: ribosomes, DNA, membrane, cell wall. Doesn’t: nucleus, mitochondria.'],
    explain: it => ({ a: 'Bacteria have ribosomes: a cell needs them to build its proteins.', b: 'Bacteria do have DNA. It just isn’t inside a nucleus.', c: 'Every cell, bacteria included, has a cell membrane.', d: 'Most bacteria have a cell wall outside the membrane.', e: 'There’s no envelope around this DNA: no nucleus.', f: 'Bacteria have no mitochondria. They make much of their ATP at their own cell membrane instead.' })[it.id],
    success: 'Ribosomes everywhere! But no nucleus and no mitochondria.',
    onDone: () => { const first = learn('cells'); (cap => grant({ flags: { bactSortDone: true }, tokens: first ? 10 : 5, once: 'bactSortReward', cos: cap }, () => expeditionCheck('bactSortDone', cap.length > 0)))(capstoneCos({ bactSortDone: true }, [])); } });
}
function bactRibosome() {
  if (S.flags.bactRiboDone && !explorerNeedsProof()) return say([['sign', 'A ribosome at work, building a protein right next to the DNA.']]);
  choicePanel({ eyebrow: 'Bacterium expedition', title: 'No nucleus. Can it still make proteins?', prompt: '<p>This bacterium has no nucleus. Can it still copy its genes and build proteins?</p>',
    choices: [{ label: 'No: without a nucleus it can’t make proteins', why: 'It can! The nucleus isn’t what builds proteins. Ribosomes are.' },
      { label: 'Yes: it copies DNA into RNA and its ribosomes build the proteins', ok: true, why: 'Right. In bacteria, ribosomes can even start reading a message while it’s still being copied.' }],
    hints: ['What part of a cell actually builds proteins?', 'Ribosomes build proteins, and bacteria have ribosomes.', 'Yes: it copies DNA into RNA and its ribosomes build the proteins.'],
    onDone: () => (cap => grant({ flags: { bactRiboDone: true }, tokens: 5, once: 'bactRiboReward', cos: cap }, () => expeditionCheck('bactRiboDone', cap.length > 0)))(capstoneCos({ bactRiboDone: true }, [])) });
}
/* ---------- the Cell explorer reward: one set of rules for a completion made now and for a game loaded from storage ----------
   Existing identities only: the four expedition flags, the "explorer" badge, the "explorerReward" receipt, 25 tokens. */
const EXPLORER = { flags: ['plantSortDone', 'photoDone', 'bactSortDone', 'bactRiboDone'], badge: 'explorer', receipt: 'explorerReward', tokens: 25 };
/* pure: what a game record says about the reward.
   ambiguous: a completion flag or the receipt holds something other than true/false (left exactly as it is)
   incomplete: not all four done • paid: badge and receipt • badge-repair: receipt but no badge (badge only, no tokens)
   badge-unproven: badge but no receipt (left as it is: no credit is invented) • unpaid: neither */
function explorerStatus(st) {
  const f = (st && st.flags) || {}, vals = EXPLORER.flags.map(k => f[k]);
  if (vals.some(v => v !== undefined && typeof v !== 'boolean')) return 'ambiguous';
  if (!vals.every(v => v === true)) return 'incomplete';
  const r = f[EXPLORER.receipt];
  if (r !== undefined && typeof r !== 'boolean') return 'ambiguous';
  const badge = Array.isArray(st.cos) && st.cos.includes(EXPLORER.badge);
  if (r === true) return badge ? 'paid' : 'badge-repair';
  return badge ? 'badge-unproven' : 'unpaid';
}
/* pure: the complete next game state, or null. An "unpaid" record found when a game is loaded is not paid: where it came
   from can't be proven (it could be an interrupted save, or an imported or edited one). A completion made in this
   session is paid once. Completion flags are never created here. */
function explorerCandidate(st, via) {
  const kind = explorerStatus(st), copy = () => JSON.parse(JSON.stringify(st));
  if (kind === 'badge-repair') { const c = copy(); c.cos.push(EXPLORER.badge); return { kind, next: c }; }
  if (kind === 'unpaid' && via === 'session') { const c = copy(); c.cos.push(EXPLORER.badge); c.flags[EXPLORER.receipt] = true; c.tokens += EXPLORER.tokens; return { kind, next: c }; }
  return { kind, next: null };
}
/* an already-finished expedition console can be played again to confirm a badge that a failed save lost */
function explorerNeedsProof() { return explorerStatus(S) === 'unpaid'; }
/* via 'session' (with the flag just completed) or 'load'. Builds and validates the whole candidate from the current game in
   memory (bounds included), applies it once, then: 'session' saves and confirms it; 'load' leaves saving to repairState.
   If saving fails, the reward stays in memory with everything else, and checking again changes nothing. */
function explorerCheck(via, flag) {
  if (via === 'session' && (!flag || S.flags[flag] !== true)) via = 'load';
  const live = activationScope();
  const { kind, next } = explorerCandidate(S, via);
  if (!next) {
    if (via === 'load' && kind === 'unpaid') setTimeout(() => { if (live()) toast('Your Cell explorer badge wasn’t saved last time. Play the plant cell or bacterium consoles again to confirm it.', 5200); }, 4300);
    return { kind, applied: false };
  }
  const bad = stateError(next);
  if (bad) { console.warn('Atom Underground: explorer reward not applied (' + bad + ')'); return { kind, applied: false, refused: bad }; }
  if (!live()) return { kind, applied: false };
  if (!S.cos.includes(EXPLORER.badge)) S.cos.push(EXPLORER.badge);
  if (next.flags[EXPLORER.receipt] === true && S.flags[EXPLORER.receipt] !== true) { S.flags[EXPLORER.receipt] = true; S.tokens = next.tokens; }
  updateHud();
  if (via === 'load') return { kind, applied: true, label: 'the Cell explorer badge' };
  const res = live() ? saveVerified() : 'unknown';
  showNews([{ k: 'badge', id: EXPLORER.badge }].concat(kind === 'unpaid' ? [{ k: 'tokens', n: EXPLORER.tokens }] : []), () => {
    if (!live()) return;
    say([['mom', 'Animal cell, plant cell, bacterium. You’ve seen how different living cells can be, and how much they share. Nice exploring, Captain.']].concat(res === 'ok' ? [] : [['mom', 'One thing: the game couldn’t confirm it saved your badge. Copy a Save Code from Menu → Save to be safe.']]));
  });
  return { kind, applied: true, saved: res };
}
function expeditionCheck(flag, capstone) { buildEnts(); updateObjective(); explorerCheck('session', flag); if (capstone) say(CAPSTONE_LINES); } // (say waits for any Explorer lines)
defArea('plant', {
  act: 'Expedition', name: 'Plant Cell Expedition', theme: 'plant', arrive: 'plantArrive', need: 'gloomDone', camp: { x: 3, y: 11, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWWWWWWW', 'W..........................W', 'W..OOO....eeeeeeeeee...OOO.W', 'W..OOO....eeeeeeeeee...OOO.W', 'W.........eeeeeeeeee.......W', 'W..........................W', 'W....m.......s.......m.....W', '>..........................W', 'W..........................W', 'W..OOO...hh.....nnn....OOO.W', 'W..OOO...hh.....nmn....OOO.W', 'W.c........m...............W', 'W..........................W', 'WWWWWWWWWWWWWWWWWWWWWWWWWWWW'],
  start: { x: 1, y: 7 },
  exits: [{ x: 0, y: 7, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '13,6': 'A LEAF CELL from the station garden. Everything here is green and busy.' },
  use: { '5,6': plantCompare, '21,6': photoConsole, '11,11': tuExhibit, '17,10': turingExhibit },
  tiles: { W: () => say([['sign', 'The cell wall: a tough outer layer made mostly of cellulose. Just inside it is a cell membrane, like the earthworm cell’s.']]), O: () => say([['sign', 'A chloroplast. It captures light energy and stores it in sugar.']]), e: () => say([['sign', 'The large central vacuole: a big water-filled sac that helps keep the plant cell firm.']]), h: () => say([['sign', 'Mitochondria! Plant cells have them too. They release energy from sugar into ATP, just like in animal cells.']]), n: () => say([['sign', 'The nucleus, with its own double envelope. Most of the plant cell’s DNA lives here; chloroplasts and mitochondria keep a little of their own.']]) },
  ents: (f, add) => { add({ id: 'leafres', x: 14, y: 12, spr: 'blob', pal: blobPal('#5ac87a', '#d0ffd8'), talk: () => say([['res', 'Welcome to the leaf! We make our own food from light. You animals have to EAT. Weird.']]) }); add(wildSpot('plant', 8, 8)); add(wildSpot('plant', 24, 12)); },
  onArrive: () => say([['sign', 'Green everywhere. Fat green chloroplasts, a giant water sac in the middle, and stiff walls all around.'], ['mom', 'A plant cell, from a leaf in the station garden. Look for what’s the same as the earthworm cell, and what’s different.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.plantSortDone) o.push('Compare cells at the board (west).'); if (!f.photoDone) o.push('Run the chloroplast console (east).'); if (!o.length) o.push('Find the exhibits, or head back to the Carbon Gate.'); return o; },
  hints: f => !f.plantSortDone ? ['The comparison board is on the left.', 'Plant cells still have mitochondria.', 'Both: membrane, nucleus, mitochondria, ribosomes. Plant only: chloroplasts, cell wall, large central vacuole.'] : !f.photoDone ? ['The chloroplast console is on the right.', 'Start with carbon: glucose has 6.', '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.'] : ['Two exhibits hide in the bottom half of the cell.', 'Look near the nucleus and near the campfire.', 'Face the consoles at the bottom middle and press A.'],
});
defArea('bact', {
  act: 'Expedition', name: 'Bacterium Expedition', theme: 'bact', arrive: 'bactArrive', need: 'gloomDone', camp: { x: 3, y: 9, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWWW', 'W......................W', 'W..R.R....iiii....R.R..W', 'W.........iiii.........W', 'W....m....iiii....m....W', 'W......................W', '>..........s...........W', 'W......................W', 'W..R.R...........R.R...W', 'W.c.......m............W', 'W......................W', 'WWWWWWWWWWWWWWWWWWWWWWWW'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '11,6': 'A SOIL BACTERIUM. About 1 to 2 micrometers long: you could line up 10 or more across the earthworm cell.' },
  use: { '5,4': bactCheck, '18,4': bactRibosome, '10,9': () => say([['sign', 'Many soil bacteria help gardens: they break down dead leaves and recycle nutrients for plants.']]) },
  tiles: { W: () => say([['sign', 'The bacterium’s cell wall, outside its cell membrane.']]), i: () => say([['sign', 'The bacterium’s DNA, in a region called the nucleoid. There’s no envelope around it: no nucleus.']]), R: () => say([['sign', 'Ribosomes. Bacteria have them too: a cell needs them to build its proteins.']]) },
  ents: (f, add) => { add({ id: 'bres', x: 14, y: 7, spr: 'blob', pal: blobPal('#3ab8a8', '#a0f0e8'), talk: () => say([['res', 'Small? Sure. Simple? Ha! We’ve been around for billions of years.']]) }); add(wildSpot('bact', 7, 6)); add(wildSpot('bact', 16, 2)); },
  onArrive: () => say([['sign', 'A tiny, crowded space. No nucleus anywhere: the DNA just loops around in the middle.'], ['mom', 'A soil bacterium. Single-celled, and much smaller than the earthworm cell. What does it have? What doesn’t it?']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.bactSortDone) o.push('Fill in the bacterium checklist (west).'); if (!f.bactRiboDone) o.push('Check the ribosome console (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.bactSortDone ? ['The checklist console is on the left.', 'Is there a nucleus around the DNA? Are there mitochondria?', 'Has it: ribosomes, DNA, membrane, cell wall. Doesn’t: nucleus, mitochondria.'] : !f.bactRiboDone ? ['The ribosome console is on the right.', 'What builds proteins?', 'Yes: it copies DNA into RNA and its ribosomes build the proteins.'] : ['You’ve seen it all.', 'Walk back out the left side.', 'Take the exit on the left.'],
});

/* ---------- the third beacon: a red blood cell, from a drop of Dad's blood (he pricked his finger on a guitar string)
   A mature human red blood cell: no nucleus, no mitochondria, no DNA, packed with hemoglobin, which carries oxygen from
   the lungs to the body. Optional, after the ending, and not part of the Cell explorer badge (that stays the plant cell
   and the bacterium). Flags bloodArrive, bloodSortDone, bloodO2Done; the "bloodex" badge comes with whichever of the two
   activities is finished second, in the same save. ---------- */
BADGES.bloodex = { icon: '◍', name: 'Red blood cell expedition' };
BADGES.muscleex = { icon: '≋', name: 'Muscle fiber expedition' };
BADGES.nerveex = { icon: '⚡', name: 'Nerve cell expedition' };
BADGES.cheekex = { icon: '◌', name: 'Cheek cell expedition (Bro’s cheek)' };
BADGES.familytour = { icon: '♥', name: 'Family tour: cells from the whole family' };
BADGES.yeastex = { icon: '◎', name: 'Yeast cell expedition (Mom’s bread)' };
BADGES.pondex = { icon: '∿', name: 'Paramecium expedition (Dad’s rain barrel)' };
BADGES.skinex = { icon: '▤', name: 'Skin expedition (the Captain’s)' };
BADGES.allexp = { icon: '✦', name: 'Every expedition: all nine beacons' };
/* the "Every expedition" badge, added to the grant that finishes the last of the nine trips (so it's in the same save) */
function capstoneCos(flags, cos) { const f = Object.assign({}, S.flags, flags), c = S.cos.concat(cos); return !S.cos.includes('allexp') && TRIP_IDS.every(id => tripDoneIn(id, f, c)) ? ['allexp'] : []; }
const CAPSTONE_LINES = [['mom', 'Every expedition, Captain! All nine beacons.'], ['bro', 'A plant, animals, a fungus, a bacterium, a protist… and the Captain. I’m going to need a bigger chart.']];
const TRIPS = {
  blood: { flags: ['bloodSortDone', 'bloodO2Done'], badge: 'bloodex', done: [['mom', 'Expedition complete! A red blood cell: no nucleus, no mitochondria, and every bit of room used for carrying oxygen.'], ['dad', 'And it came from my finger. You’re welcome, science.']] },
  muscle: { flags: ['muscleSortDone', 'muscleGoDone'], badge: 'muscleex', done: [['mom', 'Expedition complete! One long cell, lots of mitochondria, and filaments that pull when calcium says go.'], ['dad', 'My arm and I are very proud.']] },
  nerve: { flags: ['nerveOrderDone', 'nerveGapDone'], badge: 'nerveex', done: [['mom', 'Expedition complete! In, out, along and across: that’s how I press a button.'], ['dad', 'And how I play guitar. Nerves and muscles. Teamwork.']] },
  yeast: { flags: ['yeastSortDone', 'yeastRiseDone'], badge: 'yeastex', done: [['mom', 'Expedition complete! A fungus with a wall, a nucleus and a big appetite for sugar. Its carbon dioxide is what puffs up the bubbles in my bread.'], ['dad', 'So the bread’s ready? I’ve been very patient.'], ['fox', '(The Cuddle Fox’s nose is twitching. It can smell the oven from here.)']] },
  pond: { flags: ['pondSortDone', 'pondPumpDone'], badge: 'pondex', done: [['mom', 'Expedition complete! One cell that swims with its cilia, eats through a groove, and pumps out the pond water that keeps seeping in.'], ['dad', 'I’m never looking at my rain barrel the same way again.']] },
  skin: { flags: ['skinOrderDone', 'skinSunDone'], badge: 'skinex', done: () => [['mom', 'Expedition complete! New cells at the bottom, tough flat ones at the top, and melanin keeping watch over the DNA.'], ['bro', S.cos.includes('familytour') ? 'And that’s everyone in the crew, cell by cell. The Captain’s on the family collage now.' : 'Finish the family trips too, and the Captain goes on the family collage with the rest of us.']] },
  cheek: { flags: ['cheekSortDone', 'cheekStainDone'], badge: 'cheekex', done: [['bro', 'My own cheek cell, fully explored! I’m calling this slide “CELLS: they’re also small.”'], ['mom', 'A cheek cell, Captain: nucleus, membrane, mitochondria, and no wall. A plain animal cell, and a very useful one to know.']] },
};
const FAMILY_TRIPS = ['blood', 'muscle', 'nerve', 'cheek']; // the family tour: Dad's blood and muscle, Mom's nerve, Bro's cheek
function tripGrant(trip, flag, tokens, once) {
  const T = TRIPS[trip], both = T.flags.every(k => k === flag || S.flags[k]);
  // finishing the last of the family trips (Dad's blood and muscle, Mom's nerve, Bro's cheek) also earns the family tour badge, in the same save
  const all = both && FAMILY_TRIPS.includes(trip) && FAMILY_TRIPS.every(k => k === trip || S.cos.includes(TRIPS[k].badge)), tour = all && !S.cos.includes('familytour'); // (a save from an earlier build may already have the badge)
  const cos = both ? (tour ? [T.badge, 'familytour'] : [T.badge]) : [], cap = capstoneCos({ [flag]: true }, cos);
  grant({ flags: { [flag]: true }, tokens, once, cos: cos.concat(cap) }, () => {
    buildEnts(); updateObjective();
    if (both) say((typeof T.done === 'function' ? T.done() : T.done).concat(all ? [['bro', 'That’s all four! Dad’s blood, Dad’s muscle, Mom’s nerve and my cheek. The whole family, cell by cell.'], ['fox', '(The Cuddle Fox would like to volunteer a cell next time.)']] : []).concat(cap.length ? CAPSTONE_LINES : []));
  });
}
const bloodGrant = (flag, tokens, once) => tripGrant('blood', flag, tokens, once);
function bloodSort() {
  if (S.flags.bloodSortDone) return say([['sign', 'RED BLOOD CELL CHECKLIST. Membrane: yes. Hemoglobin: packed full. Nucleus, mitochondria, DNA and ribosomes: gone.']]);
  sortPuzzle({ eyebrow: 'Red blood cell expedition', title: 'What does a red blood cell keep?', prompt: 'A mature human red blood cell gives up a lot to make room. Sort each part.',
    bins: [{ id: 'yes', label: 'It has this' }, { id: 'no', label: 'Gone by the time it’s mature' }],
    items: [{ id: 'a', label: 'Cell membrane', sub: 'flexible enough to squeeze through tiny blood vessels', bin: 'yes' }, { id: 'b', label: 'Hemoglobin', sub: 'the protein that carries oxygen', bin: 'yes' },
      { id: 'c', label: 'A nucleus', bin: 'no' }, { id: 'd', label: 'Mitochondria', bin: 'no' }, { id: 'e', label: 'DNA', bin: 'no' }, { id: 'f', label: 'Ribosomes', bin: 'no' }],
    hints: ['Look around: is there a nucleus anywhere? Any mitochondria?', 'A mature human red blood cell keeps its membrane and is packed with hemoglobin. Its nucleus, mitochondria and ribosomes are gone.', 'Has it: membrane, hemoglobin. Gone: nucleus, mitochondria, DNA, ribosomes.'],
    explain: it => ({ a: 'Every cell has a membrane. This one is flexible enough to squeeze through the narrowest blood vessels.', b: 'It’s packed with hemoglobin: carrying oxygen is its whole job.', c: 'A mature human red blood cell has no nucleus. That leaves more room for hemoglobin.', d: 'No mitochondria! It gets its energy from glycolysis, in the cytoplasm, instead.', e: 'With no nucleus and no mitochondria, a mature red blood cell has no DNA at all. (A bacterium has no nucleus, but it does have DNA.)', f: 'A mature red blood cell has lost its ribosomes too, so it can’t make new proteins. It makes do with the hemoglobin it already has.' })[it.id],
    success: 'No nucleus, no mitochondria: more room for hemoglobin!',
    onDone: () => bloodGrant('bloodSortDone', 10, 'bloodSortReward') });
}
function bloodOxygen() {
  if (S.flags.bloodO2Done) return say([['sign', 'Hemoglobin picks up oxygen in the lungs and lets it go in the body’s tissues. Round and round.']]);
  choicePanel({ eyebrow: 'Red blood cell expedition', title: 'Where does the oxygen go?', prompt: '<p>Each hemoglobin has four iron atoms, and each one can hold an oxygen molecule. Where does a red blood cell pick oxygen up, and where does it drop it off?</p>',
    choices: [{ label: 'It makes its own oxygen and shares it around', why: 'Red blood cells don’t make oxygen. They carry it.' },
      { label: 'It picks oxygen up in the body and drops it off in the lungs', why: 'Backwards! Oxygen comes into your body through the lungs.' },
      { label: 'It picks oxygen up in the lungs and drops it off in the body’s tissues', ok: true, why: 'Right. In the lungs, hemoglobin picks up oxygen; in tissues that are using oxygen, it lets go.' }],
    hints: ['Where does oxygen get into your body in the first place?', 'You breathe oxygen into your lungs. Cells all over your body use it.', 'It picks oxygen up in the lungs and drops it off in the body’s tissues.'],
    onDone: () => bloodGrant('bloodO2Done', 5, 'bloodO2Reward') });
}
defArea('blood', {
  act: 'Expedition', name: 'Red Blood Cell Expedition', theme: 'blood', arrive: 'bloodArrive', need: 'gloomDone', camp: { x: 3, y: 9, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWWW', 'W......................W', 'W..YY.....YY.....YY....W', 'W..YY.....YY.....YY....W', 'W....m............m....W', 'W......................W', '>..........s...........W', 'W....YY.........YY.....W', 'W....YY.........YY.....W', 'W.c.......m............W', 'W..YY...........YY.....W', 'W..YY...........YY.....W', 'W......................W', 'WWWWWWWWWWWWWWWWWWWWWWWW'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '11,6': 'A HUMAN RED BLOOD CELL, from a drop of Dad’s blood. A single drop holds hundreds of millions of these.' },
  use: { '5,4': bloodSort, '18,4': bloodOxygen, '10,9': () => say([['sign', 'A red blood cell is a flexible disc, thinner in the middle, about 7 to 8 micrometers across. It can squeeze through blood vessels narrower than itself.'], ['sign', 'Blood is red because of heme, the iron-holding part of hemoglobin. It’s brightest red when it’s carrying oxygen.'], ['sign', 'With no nucleus and no ribosomes, a mature red blood cell can’t divide or make new proteins. It lasts about four months; your bone marrow makes new ones all the time.']]) },
  tiles: { W: () => say([['sign', 'The cell membrane. No cell wall here: the membrane bends, so the cell can squeeze through.']]), Y: () => say([['sign', 'Hemoglobin, packed in everywhere. Each one has four little irons, each ready to hold an oxygen.']]) },
  ents: (f, add) => {
    add({ id: 'hemo', x: 14, y: 9, spr: 'blob', pal: blobPal('#e0405a', '#ffd0d8'), talk: () => say([['res', 'I’m a hemoglobin! There are hundreds of millions of us packed in here. Oxygen on in the lungs, oxygen off in the body. Repeat, repeat, repeat.']]) });
    if (S.friends.Fe && buddySym() !== 'Fe') add({ id: 'bloodFe', x: 8, y: 5, spr: 'blob', pal: blobPal(...FRIENDS.Fe.pix), label: 'Fe', name: FRIENDS.Fe.name, talk: () => say([['Fe', 'This is where I really shine. Every hemoglobin has four of me, and each one of me holds on to an oxygen.']]) });
  },
  onArrive: () => say([['sign', 'Everything is red and crowded. No nucleus, no mitochondria: just hemoglobin, packed in wall to wall.'], ['bro', 'This is a red blood cell from Dad. He pricked his finger on a guitar string, so I put a drop on a slide.'], ['dad', 'It was a very small drop. I’m fine. Totally fine.'], ['mom', 'A human red blood cell. Compare it with the earthworm cell: what has it kept, and what has it given up?']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.bloodSortDone) o.push('Fill in the red blood cell checklist (west).'); if (!f.bloodO2Done) o.push('Answer the oxygen console (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.bloodSortDone ? ['The checklist console is on the left.', 'Is there a nucleus anywhere? Any mitochondria?', 'Has it: membrane, hemoglobin. Gone: nucleus, mitochondria, DNA, ribosomes.'] : !f.bloodO2Done ? ['The oxygen console is on the right.', 'Where do you breathe oxygen in?', 'It picks oxygen up in the lungs and drops it off in the body’s tissues.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Talk to the hemoglobin, or to Iron.', 'Walk left to the exit.'],
});

/* ---------- the fourth beacon: a muscle fiber in Dad's forearm (the one that strums the guitar)
   A skeletal muscle fiber: one long cell with many nuclei (it formed when many cells fused) and lots of mitochondria,
   packed with protein filaments that slide past each other when calcium ions are released inside it, each pull powered
   by ATP. Optional, after the ending; not part of the Cell explorer badge. Flags muscleArrive, muscleSortDone,
   muscleGoDone; the "muscleex" badge with whichever activity is finished second. ---------- */
function muscleSort() {
  if (S.flags.muscleSortDone) return say([['sign', 'MUSCLE OR BLOOD? Muscle fiber: many nuclei, lots of mitochondria. Red blood cell: no nucleus, packed with hemoglobin. Both: a membrane, and ATP.']]);
  sortPuzzle({ eyebrow: 'Muscle fiber expedition', title: 'Muscle fiber, red blood cell, or both?', prompt: 'Two very different cells from the same body. Sort each feature.',
    bins: [{ id: 'muscle', label: 'Muscle fiber' }, { id: 'rbc', label: 'Red blood cell' }, { id: 'both', label: 'Both' }],
    items: [{ id: 'a', label: 'Lots of mitochondria', bin: 'muscle' }, { id: 'b', label: 'Many nuclei', sub: 'one long cell, made when many cells joined together', bin: 'muscle' },
      { id: 'c', label: 'No nucleus at all', bin: 'rbc' }, { id: 'd', label: 'Packed with hemoglobin', bin: 'rbc' },
      { id: 'e', label: 'A cell membrane', bin: 'both' }, { id: 'f', label: 'Uses ATP for energy', bin: 'both' }],
    hints: ['Which cell needs a lot of energy to pull? Which one gave up almost everything to carry oxygen?', 'A skeletal muscle fiber has many nuclei and lots of mitochondria. A mature red blood cell has no nucleus and is packed with hemoglobin.', 'Muscle: lots of mitochondria, many nuclei. Red blood cell: no nucleus, hemoglobin. Both: membrane, ATP.'],
    explain: it => ({ a: 'Pulling takes a lot of ATP, so muscle fibers have lots of mitochondria. A mature red blood cell has none.', b: 'A skeletal muscle fiber forms when many cells join together, so it ends up with many nuclei.', c: 'It’s the mature red blood cell that has no nucleus. This muscle fiber has many.', d: 'Hemoglobin is the red blood cell’s job. (Muscle has its own oxygen-holding protein, but it isn’t packed with hemoglobin.)', e: 'Every cell has a membrane.', f: 'Both use ATP. A red blood cell makes all of its ATP by glycolysis; a working muscle fiber makes most of its ATP in its mitochondria.' })[it.id],
    success: 'Same body, very different cells!',
    onDone: () => tripGrant('muscle', 'muscleSortDone', 10, 'muscleSortReward') });
}
function muscleGo() {
  if (S.flags.muscleGoDone) return say([['sign', 'Nerve signal in, calcium out, filaments pull. Calcium pumped away, muscle relaxes.']]);
  choicePanel({ eyebrow: 'Muscle fiber expedition', title: 'What makes it squeeze?', prompt: '<p>A signal from a nerve reaches this muscle fiber. What happens inside the fiber to make it contract?</p>',
    choices: [{ label: 'The nuclei squeeze the fiber shorter', why: 'The nuclei hold the fiber’s DNA. They don’t do the pulling.' },
      { label: 'Calcium ions are released inside the fiber, and protein filaments use ATP to pull past each other', ok: true, why: 'Right! The calcium lets the filaments grab on, and ATP powers every pull. When the calcium is pumped away again, the fiber relaxes.' },
      { label: 'The fiber quickly grows new cells to make itself bigger', why: 'A contraction takes a fraction of a second. No new cells: the filaments inside slide past each other.' }],
    hints: ['Look at the stripes: they’re bundles of protein filaments.', 'Something released inside the fiber lets the filaments grab on, and each pull costs energy.', 'Calcium ions are released inside the fiber, and protein filaments use ATP to pull past each other.'],
    onDone: () => tripGrant('muscle', 'muscleGoDone', 5, 'muscleGoReward') });
}
defArea('muscle', {
  act: 'Expedition', name: 'Muscle Fiber Expedition', theme: 'muscle', arrive: 'muscleArrive', need: 'gloomDone', camp: { x: 3, y: 9, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWWW', 'W....N.........N.......W', 'W.JJJJJJJ....JJJJJJJJ..W', 'W....hh........hh......W', 'W.JJJJJJJ....JJJJJJJJ..W', 'W.....m..........m.....W', '>..........s...........W', 'W.JJJJJJJ....JJJJJJJJ..W', 'W....hh........hh......W', 'W.c.......m............W', 'W.JJJJJJJ....JJJJJJJJ..W', 'W....N..........N......W', 'W......................W', 'WWWWWWWWWWWWWWWWWWWWWWWW'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '11,6': 'A MUSCLE FIBER in Dad’s forearm: the one that strums the guitar. Please do not strum.' },
  use: { '6,5': muscleSort, '17,5': muscleGo, '10,9': () => say([['sign', 'The stripes are protein filaments, lined up in repeating units. When the muscle contracts, the thin filaments slide past the thick ones and every unit gets shorter.'], ['sign', 'One muscle fiber is a single cell, and it can be centimeters long: one of the longest cells in your body.']]) },
  tiles: { W: () => say([['sign', 'The muscle fiber’s membrane. A nerve signal arrives here first.']]), J: () => say([['sign', 'A bundle of protein filaments, striped light and dark. They slide past each other when the muscle contracts.']]), N: () => say([['sign', 'One of this fiber’s many nuclei, tucked against the membrane.']]), h: () => say([['sign', 'A mitochondrion. Muscle fibers need lots of them: every pull costs ATP.']]) },
  ents: (f, add) => {
    add({ id: 'myo', x: 19, y: 9, spr: 'blob', pal: blobPal('#c86ad0', '#f4d0f8'), talk: () => say([['res', 'I’m a myosin! I grab, I pull, I let go. Every pull costs one ATP. Worth it.']]) });
    if (S.friends.Ca && buddySym() !== 'Ca') add({ id: 'muscleCa', x: 14, y: 6, spr: 'blob', pal: blobPal(...FRIENDS.Ca.pix), label: 'Ca', name: FRIENDS.Ca.name, talk: () => say([['Ca', 'Bones are my main job. My side job: telling muscles when to squeeze. Big responsibility.']]) });
  },
  onArrive: () => say([['sign', 'Long striped bundles run from one end to the other, with rows of mitochondria between them and a nucleus here and there.'], ['bro', 'We’re inside a muscle fiber in Dad’s forearm. The one that strums the guitar. The Shrink Drive is totally harmless, I promise.'], ['dad', 'I can’t feel a thing. Should I play something? I’ll play something.'], ['mom', 'Please don’t strum while the Captain is inside your arm.'], ['mom', 'One muscle fiber is one long cell, Captain. Let’s see what makes it different.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.muscleSortDone) o.push('Compare the cells at the board (west).'); if (!f.muscleGoDone) o.push('Answer the signal console (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.muscleSortDone ? ['The comparison board is on the left.', 'Which cell needs a lot of energy? Which gave up its nucleus?', 'Muscle: lots of mitochondria, many nuclei. Red blood cell: no nucleus, hemoglobin. Both: membrane, ATP.'] : !f.muscleGoDone ? ['The signal console is on the right.', 'Something released inside the fiber lets the filaments grab on.', 'Calcium ions are released inside the fiber, and protein filaments use ATP to pull past each other.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Talk to the myosin, or to Calcium.', 'Walk left to the exit.'],
});

/* ---------- the fifth beacon: the nerve cell that tells Mom's radio-button finger to press. Its cell body sits near
   her spine and its axon runs down her arm to a muscle fiber (the map skips most of that length). A cell body with the
   nucleus, a long axon wrapped in myelin, and a terminal across a tiny gap from the muscle fiber. A
   signal: sodium ions rush in, potassium ions flow out, patch by patch down the axon; at the end, chemical messengers
   cross the gap. (The fast reset is potassium flowing out; the ATP-powered pump keeps the ions ready over time.)
   Optional, after the ending. Flags nerveArrive, nerveOrderDone, nerveGapDone; the "nerveex" badge with the second. */
const NERVE_NODES = [9, 12, 16, 20, 22]; // where the signal flashes: the start of the axon, the gaps in the myelin, the end
function nerveOrder() {
  if (S.flags.nerveOrderDone) return say([['sign', 'A NERVE SIGNAL: branches → sodium rushes in → potassium flows out to reset that patch → meanwhile, on down the axon → messengers across the gap.']]);
  orderPuzzle({ eyebrow: 'Nerve cell expedition', title: 'Send a signal', prompt: 'Put a nerve signal in order, from the moment it arrives to the moment it’s passed on.',
    steps: ['A signal reaches the nerve cell’s branches', 'In one patch of the axon, sodium channels open and sodium ions rush in', 'In that same patch, potassium channels open and potassium ions flow out, resetting it', 'Meanwhile the rushing sodium has set off the next patch, and the next, so the signal travels down the axon', 'At the end, chemical messengers cross a tiny gap to the next cell'],
    hints: ['It starts at the branches and ends at the next cell.', 'Follow one patch of the axon first: sodium rushes in, then potassium flows out to reset it. Meanwhile, the signal has already moved on.', 'Branches → sodium in → potassium out (reset) → meanwhile, on down the axon → messengers cross the gap.'],
    explain: i => ['It starts where the signal comes in: the branches.', 'First, sodium channels open and sodium rushes in.', 'Right after sodium rushes in, potassium channels open and potassium flows out, resetting that patch.', 'Meanwhile the rushing sodium has set off the next patch, so the signal moves along.', 'At the very end, the signal is passed on as chemical messengers.'][i],
    success: 'Signal sent! In, out, and on down the axon.',
    onDone: () => tripGrant('nerve', 'nerveOrderDone', 10, 'nerveOrderReward') });
}
function nerveGap() {
  if (S.flags.nerveGapDone) return say([['sign', 'The messengers drift across the gap and land on the next cell. Signal passed on.']]);
  choicePanel({ eyebrow: 'Nerve cell expedition', title: 'Across the gap', prompt: '<p>The signal has reached the end of the axon. Across a tiny gap is the next cell: a muscle fiber in Mom’s arm. How does the signal get across?</p>',
    choices: [{ label: 'The two cells are joined into one, so there’s no real gap', why: 'There is a gap, even if it’s tiny. The muscle fiber’s membrane is right over there.' },
      { label: 'Chemical messengers are released, cross the gap and land on the next cell', ok: true, why: 'Right! The messengers drift across and land on the muscle fiber, which starts a signal of its own: calcium is released inside it, and it pulls. That’s a button press!' },
      { label: 'The axon grows until it reaches the next cell', why: 'The axon doesn’t grow for every signal. The messengers do the crossing.' }],
    hints: ['Look at the little dots drifting across the gap.', 'For the trip across, the signal changes from moving ions to moving chemicals.', 'Chemical messengers are released, cross the gap and land on the next cell.'],
    onDone: () => tripGrant('nerve', 'nerveGapDone', 5, 'nerveGapReward') });
}
defArea('nerve', {
  act: 'Expedition', name: 'Nerve Cell Expedition', theme: 'nerve', arrive: 'nerveArrive', need: 'gloomDone', camp: { x: 3, y: 10, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW', 'W......s.WWWWWWWWWWWWW....WIWW', 'W........WWWWWWWWWWWWW....WIWW', 'W..OO....WWWWWWWWWWWWW..m.WIWW', 'W..OO....EEEWEEEWEEEWE....WIWW', 'W.........................WIWW', '>.........................WIWW', 'W.........................WIWW', 'W........EEEWEEEWEEEWE....WIWW', 'W......m.WWWWWWWWWWWWW....WIWW', 'W.c......WWWWWWWWWWWWW.m..WIWW', 'W........WWWWWWWWWWWWW....WIWW', 'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '7,1': 'A NERVE CELL. Its cell body sits near Mom’s spine; its axon runs all the way down her arm. Signals travel this way →' },
  use: { '7,9': nerveOrder, '24,3': nerveGap, '23,10': () => say([['sign', 'The pale bands around the axon are myelin. The signal skips from gap to gap between them, which makes it much faster.'], ['sign', 'Some axons are very long: this one runs from near Mom’s spine down her arm, and the ones that reach from the bottom of your spine to your toes can be about a meter long. Each is part of a single cell!'], ['sign', 'Between signals, the sodium-potassium pump uses ATP to keep sodium mostly outside and potassium mostly inside, ready for the next one.']]) },
  tiles: { W: () => say([['sign', 'The nerve cell’s membrane, full of channels that let ions through when a signal comes. At the far end, a tiny gap separates it from a muscle fiber.']]), E: () => say([['sign', 'Myelin: pale, fatty wrapping around the axon. The signal skips between its gaps.']]), I: () => say([['sign', 'The tiny gap between this nerve cell and a muscle fiber. Chemical messengers drift across it.']]), O: () => say([['sign', 'The nerve cell’s nucleus, in the cell body.']]) },
  ents: (f, add) => {
    add({ id: 'messenger', x: 23, y: 4, spr: 'blob', pal: blobPal('#78f0c6', '#d7fff0'), float: true, talk: () => say([['res', 'I’m a chemical messenger! I wait at the end of the axon, then I float across the gap to the muscle fiber. Very important. Very small.']]) });
    const bud = buddySym();
    if (S.friends.Na && bud !== 'Na') add({ id: 'nerveNa', x: 24, y: 6, spr: 'blob', pal: blobPal(...FRIENDS.Na.pix), label: 'Na', name: FRIENDS.Na.name, talk: () => say([['Na', 'Every signal starts with ME rushing in! In! In! The pump keeps sending me back out, all the time, so the cell is always ready.']]) });
    if (S.friends.K && bud !== 'K') add({ id: 'nerveK', x: 24, y: 8, spr: 'blob', pal: blobPal(...FRIENDS.K.pix), label: 'K', name: FRIENDS.K.name, talk: () => say([['K', 'And right after Sodium rushes in, I flow out. In, out, in, out: I told you I never stay still.']]) });
  },
  // the signal, flashing from gap to gap down the axon (none with Reduce motion)
  fx: (c, t, cx, cy, ox, oy) => {
    if (S.set.reduced) return;
    const ph = (t % 2600) / 2600, k = Math.floor(ph * NERVE_NODES.length), a = 1 - (ph * NERVE_NODES.length - k);
    const x = NERVE_NODES[k] * TS + 8 - cx + ox, y = 6 * TS + 8 - cy + oy;
    c.fillStyle = `rgba(255,240,160,${(.35 * a).toFixed(2)})`; c.fillRect(x - 7, y - 7, 14, 14);
    c.fillStyle = `rgba(255,250,210,${(.9 * a).toFixed(2)})`; c.fillRect(x - 2, y - 2, 4, 4); c.fillRect(x - 4, y - 1, 8, 2); c.fillRect(x - 1, y - 4, 2, 8);
  },
  onArrive: () => say([['sign', 'A big round cell body on the left, and a long, narrow axon stretching away to the right, wrapped in pale bands.'], ['bro', 'This is the nerve cell that tells Mom’s radio-button finger to press. Its cell body is up near her spine, and its axon runs all the way down her arm to a muscle.'], ['bro', 'The real axon is way longer than this. The Shrink Drive is skipping most of it.'], ['mom', 'I can feel you in there. No, I can’t. I’m imagining it.'], ['dad', 'Send a signal, Mom! Press the button!'], ['mom', 'Not while the Captain is inside it. Captain, follow the signal: from the cell body, down the axon, to the very end.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.nerveOrderDone) o.push('Send a signal at the console (cell body, west).'); if (!f.nerveGapDone) o.push('Cross the gap at the far end of the axon (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.nerveOrderDone ? ['The signal console is in the cell body, on the left.', 'Sodium rushes in first, then potassium flows out to reset that patch; meanwhile the signal moves on.', 'Branches → sodium in → potassium out (reset) → meanwhile, on down the axon → messengers cross the gap.'] : !f.nerveGapDone ? ['Walk down the axon to the far end.', 'Look at the little dots in the gap.', 'Chemical messengers are released, cross the gap and land on the next cell.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Talk to Sodium and Potassium at the end of the axon.', 'Walk left to the exit.'],
});

/* ---------- the sixth beacon: Bro's cheek, a swab from inside it on a microscope slide with a drop of blue stain
   A cheek cell: a flat, scale-like animal cell from the lining of the mouth, with a nucleus, membrane and mitochondria,
   and no cell wall, chloroplasts or large central vacuole. The stain clings to DNA, so the nucleus shows up dark; the
   tiny blue dots near the edges are bacteria from his mouth. Flags cheekArrive, cheekSortDone, cheekStainDone. */
function cheekSort() {
  if (S.flags.cheekSortDone) return say([['sign', 'CHEEK OR PLANT? Both: nucleus, membrane, mitochondria. Plant only: cell wall, chloroplasts, a large central vacuole. Cheek: flat and scale-like.']]);
  sortPuzzle({ eyebrow: 'Cheek cell expedition', title: 'Cheek cell, plant cell, or both?', prompt: 'Bro’s cheek cell next to the leaf cell from the garden. Sort each feature.',
    bins: [{ id: 'cheek', label: 'Cheek cell' }, { id: 'plant', label: 'Plant cell' }, { id: 'both', label: 'Both' }],
    items: [{ id: 'a', label: 'A nucleus', bin: 'both' }, { id: 'b', label: 'A cell membrane', bin: 'both' }, { id: 'c', label: 'Mitochondria', bin: 'both' },
      { id: 'd', label: 'A cell wall', bin: 'plant' }, { id: 'e', label: 'Chloroplasts', bin: 'plant' }, { id: 'f', label: 'A large central vacuole', bin: 'plant' },
      { id: 'g', label: 'Flat and scale-like', sub: 'lining the inside of the mouth', bin: 'cheek' }],
    hints: ['Which parts do both of these cells have? Which are only in the plant cell?', 'Both have a nucleus, a membrane and mitochondria. Of these two, only the plant cell has a wall, chloroplasts and a large central vacuole.', 'Both: nucleus, membrane, mitochondria. Plant: wall, chloroplasts, large vacuole. Cheek: flat and scale-like.'],
    explain: it => ({ a: 'Both have a nucleus. In the cheek cell it’s the dark blue spot.', b: 'Every cell has a membrane.', c: 'Plant cells have mitochondria too, just like animal cells.', d: 'Of these two, only the plant cell has a cell wall. The cheek cell’s edge is just its membrane.', e: 'Chloroplasts are for capturing light: plant cells only.', f: 'The big water-filled sac is a plant cell thing.', g: 'That’s the cheek cell: flat cells that line the inside of your mouth.' })[it.id],
    success: 'Plant and animal cells: a lot in common, a few big differences!',
    onDone: () => tripGrant('cheek', 'cheekSortDone', 10, 'cheekSortReward') });
}
function cheekStain() {
  if (S.flags.cheekStainDone) return say([['sign', 'The blue stain clings to DNA, so the nucleus shows up dark blue.']]);
  choicePanel({ eyebrow: 'Cheek cell expedition', title: 'Why the blue?', prompt: '<p>Before looking, Bro added one drop of blue stain to the slide. Why?</p>',
    choices: [{ label: 'To keep the cells alive on the slide', why: 'The stain doesn’t keep anything alive. It just makes parts easier to see.' },
      { label: 'Because cheek cells are blue anyway', why: 'Cheek cells are almost see-through. The blue is all stain.' },
      { label: 'To make the nucleus easy to see: the stain clings to DNA, so the nucleus turns dark blue', ok: true, why: 'Right! Cells are almost see-through. The stain clings to DNA and RNA, so the nucleus shows up much darker than the rest.' }],
    hints: ['What does a cell look like under a microscope without any stain?', 'The stain sticks to some parts of the cell more than others.', 'To make the nucleus easy to see: the stain clings to DNA, so the nucleus turns dark blue.'],
    onDone: () => tripGrant('cheek', 'cheekStainDone', 5, 'cheekStainReward') });
}
defArea('cheek', {
  act: 'Expedition', name: 'Cheek Cell Expedition', theme: 'cheek', arrive: 'cheekArrive', need: 'gloomDone', camp: { x: 3, y: 10, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWWWWW', 'W...........s............W', 'W....hh..................W', 'W........................W', 'W....m..............m....W', 'W...........OO...........W', '>...........OO...........W', 'W........................W', 'W..................hh....W', 'W......hh................W', 'W.c.............m........W', 'W........................W', 'WWWWWWWWWWWWWWWWWWWWWWWWWW'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '12,1': 'BRO’S CHEEK CELL, on a microscope slide, stained blue. Working title: “CELLS: they’re also small.”' },
  use: { '5,4': cheekSort, '20,4': cheekStain, '16,10': () => say([['sign', 'Cheek cells are flat, scale-like cells that line the inside of your mouth. They wear away all the time, and new ones keep replacing them.'], ['sign', 'The tiny blue dots near the edges are bacteria from Bro’s mouth. Most of them are harmless.'], ['sign', 'A note from Bro: lab stain is for slides, not for drinking.']]) },
  tiles: { W: () => say([['sign', 'The cheek cell’s membrane. No wall here: animal cells don’t have one.']]), O: () => say([['sign', 'The nucleus, stained dark blue. The stain clings to the DNA inside.']]), h: () => say([['sign', 'A mitochondrion. Cheek cells have them too.']]) },
  ents: (f, add) => {
    add({ id: 'stain', x: 9, y: 7, spr: 'blob', pal: blobPal('#3a5ad0', '#c0d0ff'), talk: () => say([['res', 'I’m a drop of blue stain! I cling to DNA, so the nucleus gets all the attention. Typical.']]) });
    add({ id: 'mouthbact', x: 22, y: 2, spr: 'blob', pal: blobPal('#3a4ab0', '#a0b0f0'), float: true, talk: () => say([['res', 'We’re bacteria from Bro’s mouth. Don’t worry, most of us are harmless. We just live here.']]) });
  },
  onArrive: () => say([['sign', 'A wide, flat cell, stained pale blue, with a dark blue nucleus in the middle. Tiny blue dots drift near the edges.'], ['bro', 'Behold: my cheek, on a microscope slide! I swabbed the inside of it and added one drop of blue stain.'], ['dad', 'He’s been waiting all day to say “behold.”'], ['mom', 'A cheek cell, Captain. Compare it with the plant cell from the garden.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.cheekSortDone) o.push('Compare the cells at the board (west).'); if (!f.cheekStainDone) o.push('Answer the stain console (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.cheekSortDone ? ['The comparison board is on the left.', 'Plant cells have mitochondria too.', 'Both: nucleus, membrane, mitochondria. Plant: wall, chloroplasts, large vacuole. Cheek: flat and scale-like.'] : !f.cheekStainDone ? ['The stain console is on the right.', 'Without stain, cells are almost see-through.', 'To make the nucleus easy to see: the stain clings to DNA, so the nucleus turns dark blue.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Talk to the drop of stain, or to the bacteria.', 'Walk left to the exit.'],
});

/* ---------- the seventh beacon: a yeast cell in Mom's bread dough, rising on the station counter
   Baker's yeast: a single-celled fungus, a few micrometers across, with a nucleus, mitochondria, a vacuole and a tough
   cell wall (sugar chains and proteins with a little chitin, not cellulose), and no chloroplasts: it takes in sugar from
   around it. In dough it breaks sugar down and gives off carbon dioxide (and alcohol, which bakes off); the gas
   bubbles make the dough rise. New cells come from budding. Not one of the family trips (the family tour stays four).
   Flags yeastArrive, yeastSortDone, yeastRiseDone. ---------- */
const yeastBudWall = (x, y) => x >= 22 && y >= 3 && y <= 9; // the bud's own walls (no bud scars yet); the wall it shares with the mother cell is the mother's
function yeastSort() {
  if (S.flags.yeastSortDone) return say([['sign', 'YEAST OR PLANT? Both: nucleus, mitochondria, a cell wall (made of different stuff). Plant only: chloroplasts, food from light. Yeast: takes in sugar from around it, and buds.']]);
  sortPuzzle({ eyebrow: 'Yeast cell expedition', title: 'Yeast, plant cell, or both?', prompt: 'Yeast is a fungus. Compare it with the leaf cell from the garden. Sort each feature.',
    bins: [{ id: 'yeast', label: 'Yeast' }, { id: 'plant', label: 'Plant cell' }, { id: 'both', label: 'Both' }],
    items: [{ id: 'a', label: 'A nucleus', bin: 'both' }, { id: 'b', label: 'Mitochondria', bin: 'both' }, { id: 'c', label: 'A cell wall', sub: 'a tough outer layer', bin: 'both' },
      { id: 'd', label: 'Chloroplasts', bin: 'plant' }, { id: 'e', label: 'Makes its own food from light', bin: 'plant' },
      { id: 'f', label: 'Takes in sugar from around it', sub: 'like the sugar in bread dough', bin: 'yeast' }, { id: 'g', label: 'Makes new cells by budding', sub: 'a bump grows out and pinches off', bin: 'yeast' }],
    hints: ['Look around this cell: is there a wall? A nucleus? Any chloroplasts?', 'Both have a nucleus, mitochondria and a wall. Only the plant cell has chloroplasts, so only it makes food from light.', 'Both: nucleus, mitochondria, wall. Plant: chloroplasts, food from light. Yeast: takes in sugar, budding.'],
    explain: it => ({ a: 'Both have a nucleus, like your own cells.', b: 'Both have mitochondria.', c: 'Both have a wall, built from different stuff. A plant’s is mostly cellulose. Yeast’s is other sugar chains and proteins, plus a little chitin, the stuff in a mushroom’s wall.', d: 'Yeast has no chloroplasts, so it can’t make food from light.', e: 'Only the plant cell can do that. Yeast has to find its food.', f: 'That’s yeast: it takes in sugar from around it, like the sugar in the dough.', g: 'That’s yeast: a bud grows out of the cell, then pinches off as a new cell. Plant cells divide in two instead.' })[it.id],
    success: 'Yeast is a fungus: it has a wall like a plant, but it has to find its food, like you!',
    onDone: () => tripGrant('yeast', 'yeastSortDone', 10, 'yeastSortReward') });
}
function yeastRise() {
  if (S.flags.yeastRiseDone) return say([['sign', 'Yeast breaks down sugar and gives off carbon dioxide gas. The bubbles get trapped in the stretchy dough, so it rises.']]);
  choicePanel({ eyebrow: 'Yeast cell expedition', title: 'Why does the dough rise?', prompt: '<p>Mom left the dough on the counter for an hour, and now it’s twice as big. What happened?</p>',
    choices: [{ label: 'The yeast cells grew as big as marbles', why: 'Each yeast cell stays tiny, about 5 to 10 micrometers across. They don’t blow up like balloons.' },
      { label: 'The yeast breathed out oxygen', why: 'Giving off oxygen is what plants do in light, and yeast has no chloroplasts. It gives off a different gas.' },
      { label: 'The yeast broke down sugar and gave off carbon dioxide gas, and the bubbles got trapped in the dough', ok: true, why: 'Right! The yeast breaks down sugar and gives off carbon dioxide. The stretchy dough traps the bubbles, so it puffs up.' }],
    hints: ['What do you see outside the cell, in the dough?', 'The bubbles are a gas. The yeast makes it while breaking down sugar.', 'The yeast broke down sugar and gave off carbon dioxide gas, and the bubbles got trapped in the dough.'],
    onDone: () => tripGrant('yeast', 'yeastRiseDone', 5, 'yeastRiseReward') });
}
defArea('yeast', {
  act: 'Expedition', name: 'Yeast Cell Expedition', theme: 'yeast', arrive: 'yeastArrive', need: 'gloomDone', camp: { x: 3, y: 10, dir: 'right' },
  rows: ['WWWWWWWWWWWWWWWWWWWWWWUUUUUUUU', 'W..........s.........WUUUUUUUU', 'W...hh...............WUUUUUUUU', 'W....................WWWWWWUUU', 'W....m.......eee.m...W....WUUU', 'W............eee.....W....WUUU', '>.......OO................WUUU', 'W.......OO................WUUU', 'W....................W.O..WUUU', 'W......hh............WWWWWWUUU', 'W.c.............m....WUUUUUUUU', 'W....................WUUUUUUUU', 'WWWWWWWWWWWWWWWWWWWWWWUUUUUUUU'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '11,1': 'MOM’S BREAD DOUGH, rising on the station counter. One yeast cell, enlarged a great deal. Do not poke the dough.' },
  use: { '5,4': yeastSort, '17,4': yeastRise, '16,10': () => say([['sign', 'Yeast is a fungus, like a mushroom, but just one cell: an oval about 5 to 10 micrometers across, close to the size of a red blood cell. One gram of dry baker’s yeast holds billions of them.'], ['sign', 'In the dough, yeast breaks down sugar. It gives off carbon dioxide, which puffs up the bubbles, and alcohol, which bakes away in the oven.'], ['sign', 'New yeast cells come from budding: a bump grows out of the cell, gets a nucleus of its own and pinches off. Each bud leaves a ring-shaped scar on the wall.']]) },
  tiles: { W: (x, y) => say([['sign', yeastBudWall(x, y) ? 'The bud’s new wall. No scars yet: this bud hasn’t made any buds of its own.' : 'The yeast’s cell wall: thick and tough. The rings are bud scars, one for every bud this cell has made.']]), O: (x) => say([['sign', x >= 22 ? 'The bud’s own nucleus, a copy of the mother cell’s, ready for when the bud pinches off.' : 'The nucleus. Yeast keeps its DNA inside one, just like your cells do.']]), h: () => say([['sign', 'A mitochondrion. Yeast has them too.']]), e: () => say([['sign', 'The vacuole: a sac for storing things and breaking old parts down.']]), U: () => say([['sign', 'Bread dough, outside the cell: flour, water, and bubbles of carbon dioxide getting bigger.']]) },
  ents: (f, add) => {
    add({ id: 'bud', x: 24, y: 6, spr: 'blob', pal: blobPal('#e8c060', '#fff0c0'), talk: () => say([['res', 'I’m the bud! I’m growing out of this cell. When I’m big enough, I’ll pinch off and be a whole new yeast cell.'], ['res', 'I already got my own nucleus. I’m very grown up.']]) });
    add({ id: 'sugar', x: 18, y: 7, spr: 'blob', pal: blobPal('#f4f0e8', '#ffffff'), talk: () => say([['res', 'I’m a sugar molecule from the flour. The yeast is going to break me down. I’ve made my peace with it.']]) });
    if (S.friends.C && buddySym() !== 'C') add({ id: 'yeastC', x: 11, y: 9, spr: 'blob', pal: blobPal(...FRIENDS.C.pix), label: 'C', name: FRIENDS.C.name, talk: () => say([['C', 'See the bubbles in the dough? Every carbon dioxide molecule is one of me and two oxygen atoms. The yeast takes me out of sugar and lets me go.']]) });
  },
  onArrive: () => say([['sign', 'An oval, golden cell with a thick wall, in bread dough full of bubbles. On the east side, a small bump is growing.'], ['mom', 'Welcome to my bread dough, Captain! It’s rising on the station counter.'], ['bro', 'Yeast is a fungus. Same big group as mushrooms, just one cell.'], ['dad', 'So the bread is alive?'], ['mom', 'The yeast is, until it goes in the oven. Go and see what it’s up to.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.yeastSortDone) o.push('Compare the cells at the board (west).'); if (!f.yeastRiseDone) o.push('Answer the rise console (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.yeastSortDone ? ['The comparison board is on the left.', 'Yeast has a wall too, but no chloroplasts.', 'Both: nucleus, mitochondria, wall. Plant: chloroplasts, food from light. Yeast: takes in sugar, budding.'] : !f.yeastRiseDone ? ['The rise console is near the top, east of the vacuole.', 'Look at the dough outside the cell: what are the bubbles made of?', 'The yeast broke down sugar and gave off carbon dioxide gas, and the bubbles got trapped in the dough.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Walk through the narrow gap on the east side, into the bud.', 'Walk left to the exit.'],
});

/* ---------- the eighth beacon: a paramecium, in a drop of water from Dad's rain barrel in the station garden
   A single-celled protist about a quarter of a millimeter long (P. caudatum is usually 0.2–0.3 mm): a pellicle covered in
   thousands of cilia (for swimming and for sweeping food into the oral groove), food vacuoles where swallowed bacteria,
   algae and yeast are digested, two contractile vacuoles that collect water through star-shaped canals and pump it out
   (pond water keeps seeping in by osmosis), a large macronucleus and a small micronucleus. No cell wall. It reproduces
   by splitting in two. Not a family trip. Flags pondArrive, pondSortDone, pondPumpDone. ---------- */
function pondSort() {
  if (S.flags.pondSortDone) return say([['sign', 'WHAT IS EACH PART FOR? Food: cilia, the oral groove, food vacuoles. Water: contractile vacuoles and their star-shaped canals. DNA: the macronucleus and the micronucleus.']]);
  sortPuzzle({ eyebrow: 'Paramecium expedition', title: 'What is each part for?', prompt: 'A paramecium is one cell that swims, eats, and keeps itself from filling up with water. Sort each part by its job.',
    bins: [{ id: 'food', label: 'Getting food' }, { id: 'water', label: 'Pumping out extra water' }, { id: 'dna', label: 'Holding the DNA' }],
    items: [{ id: 'a', label: 'Cilia', sub: 'thousands of tiny beating hairs (they also row it along)', bin: 'food' }, { id: 'b', label: 'The oral groove', sub: 'a funnel in its side', bin: 'food' }, { id: 'c', label: 'Food vacuoles', bin: 'food' },
      { id: 'd', label: 'Contractile vacuoles', bin: 'water' }, { id: 'e', label: 'Star-shaped canals', sub: 'around each contractile vacuole', bin: 'water' },
      { id: 'f', label: 'The macronucleus', sub: 'the big nucleus', bin: 'dna' }, { id: 'g', label: 'The micronucleus', sub: 'the small nucleus', bin: 'dna' }],
    hints: ['Look around: where does food go in (the funnel at the bottom)? Which parts squeeze?', 'Cilia, the oral groove and food vacuoles are about food. The contractile vacuoles and their canals pump water. Both nuclei hold DNA.', 'Food: cilia, oral groove, food vacuoles. Water: contractile vacuoles, canals. DNA: macronucleus, micronucleus.'],
    explain: it => ({ a: 'Cilia sweep food into the oral groove. They’re how it swims, too.', b: 'The oral groove is where food goes in: the cilia sweep bacteria down it.', c: 'Food vacuoles are bubbles of swallowed food, digested as they travel around the cell.', d: 'Contractile vacuoles fill with extra water, then squeeze it out of the cell.', e: 'The star-shaped canals collect water from all over the cell and pass it to a contractile vacuole.', f: 'The big nucleus holds DNA and runs the cell from day to day.', g: 'The small nucleus holds DNA too: a copy kept for passing on.' })[it.id],
    success: 'One cell, and it does everything: swims, eats, pumps and runs itself!',
    onDone: () => tripGrant('pond', 'pondSortDone', 10, 'pondSortReward') });
}
function pondPump() {
  if (S.flags.pondPumpDone) return say([['sign', 'Pond water keeps seeping in, because the inside of the cell has more stuff dissolved in it. The contractile vacuoles keep pumping it back out.']]);
  choicePanel({ eyebrow: 'Paramecium expedition', title: 'Why does it keep pumping?', prompt: '<p>Every few seconds, each contractile vacuole fills up and squeezes. Why does the paramecium have to pump water out all the time?</p>',
    choices: [{ label: 'To swim, like a jet', why: 'It swims with its cilia. The pumping is about water, not speed.' },
      { label: 'To breathe out old air', why: 'Oxygen and carbon dioxide slip straight through the membrane. The pump moves water.' },
      { label: 'Pond water keeps seeping in, because the inside of the cell has more stuff dissolved in it. Without pumping, it would swell up and could burst', ok: true, why: 'Right! Water moves toward the side with more stuff dissolved in it (that’s osmosis). Pond water keeps seeping in, so the contractile vacuoles keep pumping it back out.' }],
    hints: ['Pond water is almost all water. What’s inside the cell?', 'Water moves through a membrane toward the side with more stuff dissolved in it.', 'Pond water keeps seeping in, because the inside of the cell has more stuff dissolved in it. Without pumping, it would swell up and could burst.'],
    onDone: () => tripGrant('pond', 'pondPumpDone', 5, 'pondPumpReward') });
}
defArea('pond', {
  act: 'Expedition', name: 'Paramecium Expedition', theme: 'pond', arrive: 'pondArrive', need: 'gloomDone', camp: { x: 4, y: 10, dir: 'right' },
  rows: ['wwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwWWWWWWWWWWWWWWWWWWWWWWWWWWww', 'wWW.A...s.....SS........A..WWw', 'wW............SS............Ww', 'wW...m.................m....Ww', 'wW.........OOOO.............Ww', '>..........OOOO..z..........Ww', 'wW..........................Ww', 'wW.....S...........SS.......Ww', 'wW.................SS.......Ww', 'wWWc............m..........WWw', 'wwWWWWWWWWllWWWWWWWWWWWWWWWWww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '8,2': 'A DROP FROM DAD’S RAIN BARREL, in the station garden. One paramecium, enlarged a great deal. Please keep clear of the food vacuoles.' },
  use: { '5,4': pondSort, '23,4': pondPump, '16,10': () => say([['sign', 'A paramecium is a single cell about a quarter of a millimeter long: a giant among single cells. It’s a protist: it has a nucleus (two, in fact), but it isn’t a plant, an animal or a fungus.'], ['sign', 'Thousands of cilia beat in waves to row it through the water and sweep bacteria, algae and yeast into its oral groove.'], ['sign', 'When it’s grown big enough, it splits across the middle into two new paramecia. Both nuclei divide too.']]) },
  tiles: { W: () => say([['sign', 'The outer layer, covered in thousands of tiny hairs called cilia that wave out into the pond. They beat in waves, like wind across a field of grass. No cell wall here.']]), w: () => say([['sign', 'Pond water from Dad’s rain barrel, outside the cell. The cilia row through it.']]), l: () => say([['sign', 'The oral groove: a funnel in the side, lined with cilia that sweep bacteria and algae in. Keep clear, Captain.']]), A: () => say([['sign', 'A contractile vacuole. Its star-shaped canals collect extra water, then it squeezes and pumps the water out of the cell. Over and over.']]), S: () => say([['sign', 'A food vacuole: a bubble of swallowed bacteria and algae, being digested.']]), O: () => say([['sign', 'The macronucleus, the big nucleus. It runs the cell from day to day.']]), z: () => say([['sign', 'The micronucleus, the small nucleus. It keeps a copy of the DNA for passing on.']]) },
  ents: (f, add) => {
    add({ id: 'pondbact', x: 11, y: 10, spr: 'blob', pal: blobPal('#8a7a4a', '#e0d4a0'), float: true, talk: () => say([['res', 'I’m a bacterium from the rain barrel. I got swept in through the oral groove, right behind me. Next stop: a food vacuole. I’ve had better days.']]) });
    if (S.friends.O && buddySym() !== 'O') add({ id: 'pondO', x: 9, y: 9, spr: 'blob', pal: blobPal(...FRIENDS.O.pix), label: 'O', name: FRIENDS.O.name, talk: () => say([['O', 'Every water molecule that seeps in is one of me and two hydrogen atoms. And every few seconds, out we go again. Rude, but fair.']]) });
  },
  onArrive: () => say([['sign', 'A long, slipper-shaped cell, rowing through pond water with thousands of tiny beating hairs.'], ['dad', 'A drop from my rain barrel in the station garden. I collect rainwater for the flowers.'], ['bro', 'And it collected a paramecium! One cell that swims, eats and pumps. It’s a protist.'], ['mom', 'Stay clear of the food vacuoles, Captain. Those bubbles are where it digests its lunch.'], ['dad', 'Noted. Not lunch.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.pondSortDone) o.push('Sort the parts at the board (west).'); if (!f.pondPumpDone) o.push('Answer the pump console (east).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.pondSortDone ? ['The board is on the left.', 'Cilia sweep food in. The contractile vacuoles pump.', 'Food: cilia, oral groove, food vacuoles. Water: contractile vacuoles, canals. DNA: macronucleus, micronucleus.'] : !f.pondPumpDone ? ['The pump console is on the right.', 'Water moves through a membrane toward the side with more stuff dissolved in it.', 'Pond water keeps seeping in, because the inside of the cell has more stuff dissolved in it.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Watch a contractile vacuole fill and squeeze.', 'Walk left to the exit.'],
});

/* ---------- the ninth beacon: the Captain's own skin, a tiny patch from the back of the hand, bottom layer to top
   The epidermis: new cells are made when cells in the bottom layer divide; they're pushed up, fill with keratin and
   flatten, lose their nucleus and die, and the tough, flat dead scales on top flake off (estimates vary widely) as
   new ones come up from below; the layer renews every few weeks. Melanocytes at the bottom hand melanin to the cells
   around them, and it gathers over each nucleus like an umbrella, soaking up much of the sun's ultraviolet light. Not one
   of the family-tour trips, but it puts the Captain on the trophy wall's family collage. Flags skinArrive, skinOrderDone,
   skinSunDone. ---------- */
function skinOrder() {
  if (S.flags.skinOrderDone) return say([['sign', 'THE LIFE OF A SKIN CELL: made at the bottom → pushed up → fills with keratin and flattens → loses its nucleus and dies → flakes off the top.']]);
  orderPuzzle({ eyebrow: 'Skin expedition', title: 'The life of a skin cell', prompt: 'Put a skin cell’s life in order, from the bottom layer to the very top.',
    steps: ['A cell in the bottom layer divides, and a new skin cell is made', 'Newer cells form beneath it and push it upward', 'It fills up with tough keratin and gets flatter', 'It loses its nucleus and dies, becoming a flat, tough scale', 'It flakes off the surface, and a cell from below takes its place'],
    hints: ['It starts in the bottom layer and ends at the very top.', 'On the way up, it fills with keratin and flattens. Only near the top does it lose its nucleus.', 'Made at the bottom → pushed up → keratin, flatter → no nucleus, dead → flakes off.'],
    explain: i => ['It starts at the bottom, where cells divide.', 'Next it’s pushed upward by newer cells beneath it.', 'On the way up it fills with keratin and flattens.', 'Near the top it loses its nucleus and dies: a flat, tough scale.', 'Last of all, it flakes off the surface.'][i],
    success: 'From the bottom to the top in a few weeks!',
    onDone: () => tripGrant('skin', 'skinOrderDone', 10, 'skinOrderReward') });
}
function skinSun() {
  if (S.flags.skinSunDone) return say([['sign', 'Melanin gathers over the nucleus and soaks up much of the sun’s ultraviolet light before it reaches the DNA.']]);
  choicePanel({ eyebrow: 'Skin expedition', title: 'The umbrella', prompt: '<p>In the skin cells near the bottom, dark melanin gathers in a cap right on top of each nucleus. Why there?</p>',
    choices: [{ label: 'To color the skin, and that’s all', why: 'Melanin does give skin its color, but sitting over the nucleus is about protection.' },
      { label: 'It’s food the cell is saving for later', why: 'Melanin isn’t food. It’s a pigment: it soaks up light.' },
      { label: 'It soaks up ultraviolet light from the sun, like an umbrella over the DNA in the nucleus', ok: true, why: 'Right! Melanin soaks up much of the sun’s ultraviolet light before it reaches the DNA. It can’t stop all of it, which is why shade and sunscreen still matter.' }],
    hints: ['What’s inside the nucleus that’s worth protecting?', 'Melanin is a dark pigment. Dark things soak up light.', 'It soaks up ultraviolet light from the sun, like an umbrella over the DNA in the nucleus.'],
    onDone: () => tripGrant('skin', 'skinSunDone', 5, 'skinSunReward') });
}
defArea('skin', {
  act: 'Expedition', name: 'Skin Expedition', theme: 'skin', arrive: 'skinArrive', need: 'gloomDone', camp: { x: 3, y: 10, dir: 'right' },
  rows: ['111111111111111111111111111111', '11..11..11..11..11..11..11..11', '5.......s....m...............5', '5.22..22..22..22..22..22..22.5', '5.22..22..22..22..22..22..22.5', '5............................5', '>............................5', '5.33..33..44..33..33..33..33.5', '5.33..33..44..33..33..33..33.5', '5............................5', '5.c.........m..........m.....5', '5............................5', '999999999999999999999999999999'],
  start: { x: 1, y: 6 },
  exits: [{ x: 0, y: 6, to: 'gate', tx: 26, ty: 10, dir: 'left', note: 'Back to the Carbon Gate' }],
  signs: { '8,2': 'THE CAPTAIN’S SKIN, the back of the hand, its outer layer from bottom to top. Enlarged a great deal. No tickling.' },
  use: { '13,2': skinOrder, '12,10': skinSun, '23,10': () => say([['sign', 'Your skin’s outer layer renews itself every few weeks: new cells start at the bottom and work their way up.'], ['sign', 'The top layer is dead, flat cells packed with keratin, with fats sealing the gaps between them: tough and waterproof. You shed huge numbers of them every minute (estimates run from tens of thousands to millions), and never notice.'], ['sign', 'Melanin is made by melanocytes, the cells with long arms in the bottom layer. They hand it out to the skin cells around them.']]) },
  tiles: { '1': () => say([['sign', 'Flat, dead skin cells, packed with keratin and stacked like roof tiles, with fats sealing the gaps: a tough, waterproof shield. They’ll flake off soon.']]), '5': () => say([['sign', 'The Captain’s skin goes on and on this way. The expedition only covers this tiny patch.']]), '2': () => say([['sign', 'Skin cells on their way up, filling with keratin and getting flatter. Each still has its nucleus, with a cap of melanin on top.']]), '3': () => say([['sign', 'Cells in the bottom layer. When one divides, a new skin cell starts its trip to the top.']]), '4': () => say([['sign', 'A melanocyte: it makes melanin and reaches out with long arms to hand it to the skin cells around it.']]), '9': () => say([['sign', 'The bottom of the outer layer. Below it is the dermis, with blood vessels that bring food and oxygen.']]) },
  ents: (f, add) => {
    add({ id: 'deadcell', x: 2, y: 1, spr: 'blob', pal: blobPal('#e8d8c8', '#fff4ea'), talk: () => say([['res', 'I’m a flat, dead skin cell at the top. Don’t be sad! This is my job: tough, waterproof, on guard. Any day now, I’ll flake off.']]) });
    add({ id: 'melanin', x: 9, y: 7, spr: 'blob', pal: blobPal('#5a3a2a', '#a07858'), talk: () => say([['res', 'I’m a melanin granule, on my way from the melanocyte to a skin cell. Once I’m there, I sit on top of its nucleus and soak up sunlight. Basically, a tiny umbrella.']]) });
    if (S.friends.S && buddySym() !== 'S') add({ id: 'skinS', x: 20, y: 5, spr: 'blob', pal: blobPal(...FRIENDS.S.pix), label: 'S', name: FRIENDS.S.name, talk: () => say([['S', 'Keratin gets some of its toughness from bonds between my atoms. Hair and nails have even more of them. Finally, some respect.']]) });
  },
  onArrive: () => say([['sign', 'Layers of cells, stacked like a wall: rounder ones at the bottom, flatter ones higher up, and flat, tough scales on top.'], ['bro', S.cos.includes('familytour') ? 'The family tour missed someone. Everyone’s cells, except the Captain’s!' : 'Today it’s the Captain’s turn. Very, very up close.'], ['mom', 'We’re in a tiny patch on the back of the Captain’s hand, from the bottom layer to the top.'], ['dad', 'Don’t worry, Captain, you won’t feel a thing. You shed thousands of these every minute anyway.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.skinOrderDone) o.push('Answer the console at the top (north).'); if (!f.skinSunDone) o.push('Answer the console near the melanocyte (south).'); if (!o.length) o.push('Head back to the Carbon Gate whenever you like.'); return o; },
  hints: f => !f.skinOrderDone ? ['The console is in the top corridor, under the flat cells.', 'Cells start at the bottom and end at the top.', 'Made at the bottom → pushed up → keratin, flatter → no nucleus, dead → flakes off.'] : !f.skinSunDone ? ['The console is in the bottom corridor, near the dark cell with long arms.', 'What’s inside the nucleus that’s worth protecting from sunlight?', 'It soaks up ultraviolet light from the sun, like an umbrella over the DNA in the nucleus.'] : ['You’ve finished this expedition. The exit back to the Carbon Gate is on the left.', 'Talk to the melanin granule, or the flat cell at the top.', 'Walk left to the exit.'],
});

// where the family trips simplify (shown in the Journal's "How this game models science")
MODEL_NOTES.push(
  ['Red blood cells', 'The expedition shows a human red blood cell. A mature one in a mammal has no nucleus, but birds, reptiles, amphibians and fish keep the nucleus in theirs.'],
  ['Muscle fibers', 'The muscle expedition shows skeletal muscle, the kind you move on purpose, with many nuclei in each long cell. Heart muscle and the smooth muscle in your stomach are built differently.'],
  ['Nerve signals', 'The nerve expedition shows sodium rushing in and potassium flowing out, patch by patch, and chemical messengers crossing the gap. Real signals involve more kinds of channels, and at a few connections the signal crosses electrically instead.'],
  ['Yeast and bread', 'The yeast expedition shows the carbon dioxide that makes dough rise. Yeast also makes about as much alcohol, most of which bakes off, and in the oven, steam and the heated gas puff the bread up more. The bubbles themselves start as tiny pockets of air worked in by kneading.'],
  ['Paramecium', 'The paramecium expedition shows one contractile vacuole near each end and a few food vacuoles. A real one has many food vacuoles at once, and far more cilia than any map can show.'],
  ['Skin', 'The skin expedition shows a few layers of cells with corridors to walk through. Real skin cells are tightly joined, with many more layers, and the outer layer’s thickness varies a lot over the body.'],
  ['Map sizes', 'Expedition maps are squeezed to fit a screen. A real axon can be a meter long, and a real cell holds far more parts than any map can show.'],
  ['Fuel in the cell', 'In this game the mitochondria run on glucose, and ATP stands in for all the energy the cell spends. Real cells also burn fats and pieces of proteins, and some jobs use other energy carriers too.'],
  ['Glucose at the membrane', 'At the Membrane Gate, glucose always goes in through a carrier, from more to less. Some cells, in the gut and kidneys, also pull glucose in toward where there is already more, by letting sodium carry it along.'],
  ['Typical sizes', 'Cells, earthworms and people come in many sizes. The game gives one typical, rounded number for each, so a real one may be bigger or smaller.']);

Object.assign(FLAG_FRIENDS, { fogDone: ['K'], copyDone: ['P'] });
Object.assign(LESSON_REVIEW, {
  life: ['<p>Carbon is in living and nonliving things: diamonds, graphite and carbon dioxide have it too. Being carbon doesn’t make something alive. Living things are made of cells, built from carbohydrates, lipids, proteins and nucleic acids, plus water and ions, all working together.</p>'],
  transport: ['<p>Small, uncharged molecules like O₂ and CO₂ slip through the membrane. Ions and molecules like glucose use protein channels or carriers when moving from more to less. Moving something toward where there’s already more takes a pump powered by ATP.</p>'],
  genes: ['<p>A gene in the nucleus stays there; it is copied into messenger RNA (DNA A→U, T→A, C→G, G→C). Mitochondria keep a small amount of DNA of their own. Ribosomes read the RNA three bases at a time, from the start codon AUG to a stop codon, linking amino acids into a protein.</p><p>The protein folds, goes to the Golgi to be tagged and sorted, and is shipped in a vesicle to where it’s needed.</p>'],
  respiration: ['<p>Glucose breakdown starts in the cytoplasm (glycolysis) and finishes in the mitochondria. Overall: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. The energy released from glucose is captured in ATP (the rest becomes heat). Energy is transferred, not created.</p>'],
  cells: ['<p>Animal and plant cells both have a membrane, nucleus, mitochondria and ribosomes. Plant cells add chloroplasts, a cell wall and a large central vacuole. Bacteria have DNA, ribosomes, a membrane and usually a wall, but no nucleus and no mitochondria.</p>'],
});
