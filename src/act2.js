/* ===================== ATOM UNDERGROUND — ACT II: THE REACTION WASTES (Baron Von Smog) ===================== */
/* The Captain follows Smog's pollution downstream: separating a mixture, telling physical from chemical change,
   balancing reactions, tracking energy, testing acids, and finally diagnosing and stopping Smog's releases.
   Science safeguards: one filter can't remove everything; neutral pH doesn't mean safe to drink; smog, particles and
   acid rain are different problems; equations balance by changing amounts, never formulas. */

Object.assign(FRIENDS, {
  S: { sym: 'S', name: 'Sulfur', n: 16, group: 'Group 16. A nonmetal.',
    personality: 'Bright yellow and a little defensive. Tired of being blamed for every bad smell.',
    fact: 'Sulfur is a yellow nonmetal. Burning fuels that contain sulfur releases sulfur dioxide, one of the main causes of acid rain.',
    spec: { shape: 'round', body: ['#ffd23f', '#fff6c0'], eyes: 'grumpy', mouth: 'flat', f: ['label', 'crystal'], label: 'S' }, pix: ['#e8c020', '#fff2a0'], pattern: 'clouds' },
  Ca: { sym: 'Ca', name: 'Calcium', n: 20, group: 'Group 2, the alkaline earth metals.',
    personality: 'Solid, dependable, and very proud of bones everywhere.',
    fact: 'Calcium is a metal, but you mostly meet it in compounds: calcium phosphate in bones and teeth, and calcium carbonate in seashells, chalk and limestone.',
    spec: { shape: 'big', body: ['#f2ead8', '#ffffff'], eyes: 'happy', mouth: 'smile', f: ['label'], label: 'Ca' }, pix: ['#e0d6c0', '#ffffff'], pattern: 'bubbles' },
  Pt: { sym: 'Pt', name: 'Platinum', n: 78, group: 'A transition metal.',
    personality: 'Helps every reaction go faster, then leaves exactly as it arrived. Very smug about it.',
    fact: 'Platinum is a precious metal and a catalyst: it speeds up some reactions without being used up. Catalytic converters use it to help clean car exhaust.',
    spec: { shape: 'tall', body: ['#c8ccd8', '#ffffff'], eyes: 'lash', mouth: 'smile', f: ['metal', 'sparkle', 'label'], label: 'Pt' }, pix: ['#b8bccc', '#f4f6ff'], pattern: 'beams' },
});
Object.assign(ITEMS, {
  indicator: { name: 'Cabbage indicator', desc: 'Red cabbage juice. It turns pink-red in acids, stays purple in neutral water, and turns blue-green in bases.' },
  limestone: { name: 'Limestone', desc: 'Crushed limestone (calcium carbonate). It neutralizes acids, and power plants use it in scrubbers to catch sulfur dioxide.' },
});
Object.assign(LESSONS, {
  mixtures: { title: 'Mixtures and separating them', tokens: 5, lum: null },
  changes: { title: 'Physical and chemical changes', tokens: 5, lum: null },
  balancing: { title: 'Balancing reactions', tokens: 5, lum: null },
  acids: { title: 'Acids, bases and pH', tokens: 5, lum: null },
  pollution: { title: 'Three kinds of air pollution', tokens: 5, lum: null },
});
Object.assign(BADGES, { act2: { icon: '☁', name: 'Smog’s releases shut down' } });
const PAL_SMOG = { a: '#4a403a', b: '#786a60', w: '#ff4d4d', k: '#2a221e', c: '#5b514b', d: '#3e3632' };
const learn = id => { const first = !S.lessons.includes(id); if (first) S.lessons.push(id); return first; };

/* ===================== MUDDLE MARSH ===================== */
const MUCK_PARTS = [
  { id: 'oil', name: 'oil', tool: 'skim', how: 'The skimmer lifts the oil off the top. Oil floats on water, so it skims right off.' },
  { id: 'iron', name: 'iron filings', tool: 'magnet', how: 'The magnet pulls the iron filings out. Iron is magnetic; nothing else in the muck is.' },
  { id: 'sand', name: 'sand', tool: 'filter', how: 'The sand filter catches the sand. The grains are too big to pass through.' },
  { id: 'salt', name: 'dissolved salt', tool: 'evap', how: 'The evaporator warms the clear salty water. The water leaves as vapor and salt crystals stay behind.' },
];
const MUCK_TOOLS = { skim: 'Skimmer', magnet: 'Magnet', filter: 'Sand filter', evap: 'Evaporator' };
function muckEncounter() {
  if (S.flags.muckDone) return say([['sign', 'Where the Muck Monster sat, four tidy jars: oil, iron filings, sand and salt. The water runs clearer.']]);
  startEncounter('muck', {
    music: 'battle', pattern: 'drops', col: '#8a7a4a',
    custom: {
      name: () => 'The Muck Monster', art: () => squish({ id: 'muck', shape: 'big', body: ['#6a5a3a', '#a89a6a'], eyes: 'grumpy', mouth: 'open', f: ['bubbles', 'spots'] }),
      meter: () => `<span class="tiny">Parts separated</span><div class="pw">${MUCK_PARTS.map(m => `<i class="${ENC.data[m.id] ? 'on' : ''}"></i>`).join('')}</div>`,
      start: () => say([['res', 'GLORP. I am the Muck Monster. Baron Von Smog dumped me here. I am made of… stuff.'], ['bro', 'I packed a separation kit: a skimmer, a sand filter and an evaporator. Plus the magnet from the market.'], ['mom', 'SCAN it to see what it’s made of, then use KIT to separate each part.']], () => encChoose('A gloopy monster of mixed-up stuff. SCAN it, then use your KIT.')),
      after: () => { const left = MUCK_PARTS.filter(m => !ENC.data[m.id]).map(m => m.name); return left.length ? `Your turn. Still mixed in: ${left.join(', ')}.` : ''; },
      onFail: () => ' Parts you separated stay separated.',
      command: c => {
        const D = ENC.data;
        if (c === 'scan') { SFX.scan(); D.scanned = true; const left = MUCK_PARTS.filter(m => !D[m.id]); return encResult(`<b>SCAN • Muck Monster</b><br>A <b>mixture</b>: its parts are just mixed together, not chemically joined. Still in it: ${left.map(m => m.name).join(', ')}.${D.sand && !D.salt ? '<br>The water looks clear now, but it still tastes salty: the salt is <b>dissolved</b>, so it went right through the filter.' : ''}`, 'dodge'); }
        if (c === 'kit') return encSub(Object.entries(MUCK_TOOLS).map(([k, label]) => ({ label, note: k === 'magnet' && !S.items.includes('magnet') ? 'from the Material Market' : '', fn: () => muckTool(k) })).concat([{ label: 'One big filter for everything', note: 'Smog’s “universal” filter', fn: () => { SFX.no(); encResult('Smog’s “universal” filter catches the sand, but the oil smears through it and the dissolved salt passes right through. There’s no single filter for every kind of mess.', 'dodge'); } }]));
        if (c === 'act') return encSub([{ label: 'Ask the Muck what it’s made of', fn: () => encResult('“Oil. Iron bits. Sand. Salt. Water. We’re not JOINED, we’re just… hanging out.” A mixture!', 'dodge') }, { label: 'Stir it really hard', fn: () => { SFX.no(); encResult('Stirring mixes it even more. To separate a mixture, use the different properties of its parts.', 'dodge'); } }]);
        if (c === 'build') { SFX.no(); return encResult('Nothing to build here. Try KIT.', null); }
        if (c === 'mom') return encHint(['Each part of a mixture keeps its own properties. Which property does each part have?', 'Oil floats, iron is magnetic, sand grains are big, salt is dissolved. Use the tool that matches each one.', 'KIT → Skimmer for oil, Magnet for iron, Sand filter for sand, then Evaporator for the salt.']);
      },
    },
  });
}
function muckTool(k) {
  const D = ENC.data, part = MUCK_PARTS.find(m => m.tool === k);
  if (D[part.id]) { SFX.no(); return encResult(`The ${part.name} is already out.`, null); }
  if (k === 'filter' && !D.oil) { SFX.no(); return encResult('The oil gums up the sand filter. Skim the oil off first.', 'dodge'); }
  if (k === 'evap' && (!D.sand || !D.iron)) { SFX.no(); return encResult('Evaporating now would leave the salt mixed with sand and iron. Take the solid bits out first.', 'dodge'); }
  SFX.ok(); D[part.id] = true; encMeter();
  if (MUCK_PARTS.every(m => D[m.id])) return encResult(`${part.how}<br><b>All four parts separated!</b> The Muck Monster is just clean water now.`, () => muckWin());
  encResult(part.how + (k === 'filter' ? ' <span class="tiny muted">(The water looks clear, but SCAN it again…)</span>' : ''), 'dodge');
}
function muckWin() {
  const first = learn('mixtures');
  grant({ flags: { muckDone: true }, tokens: first ? 10 : 0, once: 'muckReward' }, () => endEncounter(() => say([
    ['res', '…blub. I feel so much clearer.'],
    ['mom', 'That was a mixture: the parts were never chemically joined, so each kept its own properties. That’s why you could pull them apart one by one.'],
    ['mom', 'And notice the filter couldn’t catch the salt. When salt dissolves, its ions spread out among the water molecules. A filter catches bits of solid, not things dissolved in the water.']], () => { buildEnts(); updateObjective(); afterMarshStep(); })));
}
function changeChecker() {
  if (S.flags.changeDone) return say([['sign', 'THE CHANGE CHECKER. Every card is in the right column. Someone added a sticker: “Still water!” next to boiling.']]);
  say([['sign', 'SMOG’S CHANGE CHECKER. Every card is in the wrong column, of course.'], ['mom', 'A physical change changes how a substance looks or what state it’s in. A chemical change makes new substances.']], () => missionIntro({
    eyebrow: 'Muddle Marsh', title: 'Physical or chemical?',
    intro: '<p>In a <b>physical change</b>, the substance stays the same substance: ice melting is still water. In a <b>chemical change</b>, atoms rearrange into new substances: iron rusting becomes iron oxide.</p><p>Clues to a chemical change: a new color, a new gas, light or heat given off, or a new solid appearing. But clues can fool you, so ask: <b>is there a new substance?</b></p>',
    demo: ['<p>Melting ice: solid water becomes liquid water. Same molecules, H₂O. <b>Physical.</b></p><p>Burning wood: the wood and oxygen turn into ash, carbon dioxide and water vapor. New substances. <b>Chemical.</b></p>', '<p>Tricky one: boiling water makes bubbles. But the bubbles are water vapor, still H₂O. <b>Physical.</b></p>'],
    run: () => sortPuzzle({
      eyebrow: 'Muddle Marsh', title: 'Sort the changes', prompt: 'Does each change make a new substance? Sort them.',
      bins: [{ id: 'phys', label: 'Physical change', sub: 'same substance' }, { id: 'chem', label: 'Chemical change', sub: 'new substances' }],
      items: [
        { id: 'a', label: 'Ice melting into water', bin: 'phys' }, { id: 'b', label: 'Salt dissolving in water', bin: 'phys' },
        { id: 'c', label: 'Water boiling (bubbles!)', bin: 'phys' }, { id: 'd', label: 'Sand settling to the bottom', bin: 'phys' },
        { id: 'e', label: 'Iron rusting', bin: 'chem' }, { id: 'f', label: 'Wood burning', bin: 'chem' },
        { id: 'g', label: 'Baking soda and vinegar fizzing', bin: 'chem' }, { id: 'h', label: 'An egg cooking', bin: 'chem' }],
      hints: ['Ask: is there a new substance afterward?', 'Melting, boiling and dissolving change the state or mix things, but it’s the same substance. Rusting, burning, baking soda fizzing in vinegar and cooking make new ones.', 'Physical: ice melting, salt dissolving, water boiling, sand settling. Chemical: rusting, burning, baking soda + vinegar, cooking an egg.'],
      explain: it => it.bin === 'phys' ? `“${it.label}” keeps the same substance, so it’s physical.` : `“${it.label}” makes new substances, so it’s chemical.`,
      success: 'Every change in its place!',
      onDone: () => { const first = learn('changes'); grant({ flags: { changeDone: true }, tokens: first ? 5 : 0, once: 'changeReward' }, afterMarshStep); },
    }),
  }));
}
function afterMarshStep() {
  const f = S.flags; buildEnts(); updateObjective();
  if (f.marshDone && !f.marshOpenSeen) {
    f.marshOpenSeen = true; saveGame();
    grant({ friends: ['S'] }, () => say([['S', 'You cleaned up the marsh! Everyone blames ME for the smell around here. Sulfur this, sulfur that.'], ['S', 'Smog is the real problem. Burning sulfur-rich fuel makes sulfur dioxide, and that turns rain acidic. Let me help you stop him.'], ['sign', 'The barricade on the east path washes away.']], () => { loadMap('marsh', P.x, P.y, P.dir); buildEnts(); updateObjective(); }));
  }
}
defArea('marsh', {
  act: 2, name: 'Muddle Marsh', theme: 'marsh', arrive: 'marshArrive', need: 'act1Done', camp: { x: 9, y: 3, dir: 'left' },
  rows: ['##############################', '#yy~~~~.....p.......~~~~~yyy.#', '#y~~~~~.....p.....~~~~~~~~~y.#', '>.......c...p................#', '#...........pppppp...........#', '#.....yy.........p.....s.....#', '#~~~.............p...........#', '#~~~~.....m......v...........#', '#~~~~...........~~~...~~~~~..#', '#~~~.....,,,,...~~~~...~~~...#', '#........,,,,....~~..........#', '#..y.....,,,,................#', '#.............*.........yy...#', '#..~~~~...............s.....Z>', '#.~~~~~~.....yy..............#', '#..~~~~......................#', '#y.........~~~~~.........yyy.#', '##############################'],
  start: { x: 1, y: 3 },
  opens: [{ x: 28, y: 13, flag: 'marshDone' }],
  exits: [{ x: 0, y: 3, to: 'factory', tx: 26, ty: 13, dir: 'up', note: 'Up the drain pipe to the Gray Factory' }, { x: 29, y: 13, to: 'works', tx: 1, ty: 8, dir: 'right', note: 'East to the Rearrangement Works' }],
  signs: { '23,5': 'MUDDLE MARSH. Population: frogs (worried), reeds (worried), one Muck Monster (gloopy).', '22,13': () => S.flags.marshDone ? 'EAST PATH → THE REARRANGEMENT WORKS.' : 'EAST PATH. Blocked by sludge. Clean up the marsh first.' },
  use: { '10,7': changeChecker, '17,7': () => say([['sign', S.flags.smogDone ? 'The outfall pipe drips clean water now.' : 'An outfall pipe from Smog’s works. It gurgles.']]) },
  tiles: { b: () => benchAnywhere() },
  ents: (f, add) => {
    if (!f.muckDone) add({ id: 'muck', x: 18, y: 7, spr: 'blob', pal: blobPal('#6a5a3a', '#a89a6a'), talk: muckEncounter, mark: () => true });
    if (!f.marshDone) add(Object.assign({ id: 'S', x: 24, y: 10, talk: () => say([['S', 'Don’t look at me. I didn’t make this mess. Well, my compounds did, but SMOG burned them!']]) }, friendly('S')));
    add({ id: 'frog', x: 6, y: 10, spr: 'blob', pal: blobPal('#5ac87a', '#d0ffd8'), talk: () => say([['res', f.finaleDone ? AFTER_RES.frog : f.smogDone ? 'Ribbit! The water’s clean enough to see my own feet!' : 'Ribbit. The water used to be clear. Now it’s… a mixture.']]) });
    add(wildSpot('marsh', 20, 3)); add(wildSpot('marsh', 14, 15));
  },
  onArrive: () => say([['sign', 'The drain pipe empties into a brown, bubbling marsh.'], ['dad', 'Whew. That smell. Definitely Smog.'], ['mom', 'This is the Reaction Wastes, Captain. Smog’s pollution flows through here. Let’s follow it back to its source.'], ['bro', 'Campfire’s up. My separation kit is in your pack.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.muckDone) o.push('Separate the Muck Monster (by the outfall).'); if (!f.changeDone) o.push('Fix the Change Checker board.'); if (f.marshDone) o.push('Take the east path to the Rearrangement Works.'); return o; },
  hints: f => !f.muckDone ? ['A gloopy monster sits by the outfall pipe.', 'Talk to it, SCAN it, then use KIT tools that match each part’s properties.', 'Skimmer for oil, Magnet for iron, Sand filter for sand, then Evaporator for the dissolved salt.']
    : !f.changeDone ? ['The Change Checker is a console in the middle of the marsh.', 'Sort each change by asking whether a new substance forms.', 'Physical: melting, dissolving, boiling, settling. Chemical: rusting, burning, baking soda + vinegar, cooking.']
      : ['The east path is open.', 'Head to the right edge of the marsh.', 'Walk out through the opening at the bottom right.'],
});

/* ===================== REARRANGEMENT WORKS ===================== */
function reactorLog() {
  if (S.flags.balanceDone) return say([['sign', 'THE REACTOR LOG. Every equation balances now. Atoms in = atoms out.']]);
  say([['sign', 'SMOG’S REACTOR LOG: “2 H₂ + O₂ → H₂O. One water molecule’s worth of atoms just… vanished. Efficient!”'], ['mom', 'Atoms don’t vanish. In a reaction, they rearrange. Let’s fix his log.']], () => missionIntro({
    eyebrow: 'Rearrangement Works', title: 'Balance the reactions',
    intro: '<p>In a chemical reaction, atoms are rearranged into new substances. None are created or destroyed, so every atom on the left must show up on the right.</p><p>To balance an equation, change <b>how many</b> of each molecule there are (the big numbers in front). Never change a formula’s small numbers: that would make a different substance.</p>',
    demo: ['<p>H₂ + O₂ → H₂O has 2 oxygen atoms on the left but only 1 on the right.</p><p>Make it 2 H₂O: now 2 oxygens on each side… but 4 hydrogens on the right and only 2 on the left.</p><p>Make it 2 H₂: 2 H₂ + O₂ → 2 H₂O. Four H and two O on each side. All six atoms are still there!</p>'],
    run: () => balancer({ eyebrow: 'Reactor Log 1 of 2', title: 'Hydrogen burns in oxygen', left: ['H2', 'O2'], right: ['H2O'], prompt: 'Make the atom counts match on both sides.',
      hints: ['Count oxygen atoms first.', 'You need 2 water molecules to use both oxygen atoms. Then fix the hydrogen.', '2 H₂ + 1 O₂ → 2 H₂O.'], success: 'Balanced! All six atoms are still there, just rearranged.',
      onDone: () => grant({ lums: ['lavoisier'] }, () => balancer({ eyebrow: 'Reactor Log 2 of 2', title: 'Methane burns in oxygen', left: ['CH4', 'O2'], right: ['CO2', 'H2O'], prompt: 'This is what happens when natural gas burns.',
        hints: ['Carbon is already balanced. Look at hydrogen next.', 'CH₄ has 4 hydrogens, so you need 2 H₂O. Now count the oxygens on the right.', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O.'], success: 'Balanced! One carbon, four hydrogens and four oxygens on each side.',
        onDone: () => { const first = learn('balancing'); grant({ flags: { balanceDone: true }, tokens: first ? 10 : 0, once: 'balanceReward' }, afterWorksStep); } })) }),
  }));
}
function energyLedger() {
  if (S.flags.energyDone) return say([['sign', 'THE ENERGY LEDGER. Energy in, energy out, nothing made from nothing.']]);
  say([['sign', 'SMOG’S ENERGY LEDGER: “Burning makes energy out of NOTHING! Free energy forever!”'], ['mom', 'Not quite. Energy is never made from nothing. In a reaction, it’s transferred. Let’s track where it goes.']], () => missionIntro({
    eyebrow: 'Rearrangement Works', title: 'The Energy Ledger',
    intro: '<p><b>Breaking</b> chemical bonds takes energy. <b>Forming</b> new bonds releases energy.</p><p>When methane burns, forming the new bonds in carbon dioxide and water releases more energy than breaking the old bonds took. The extra leaves as heat and light. The energy was stored in the chemicals; it wasn’t created.</p>',
    demo: ['<p>Think of it like this: pulling magnets apart takes effort (energy in). Letting magnets snap together gives energy back (energy out).</p><p>A reaction “gives off” energy overall when the snapping-together part releases more than the pulling-apart part used.</p>'],
    run: () => sortPuzzle({ eyebrow: 'Rearrangement Works', title: 'Energy in or energy out?', prompt: 'For burning methane (CH₄ + 2 O₂ → CO₂ + 2 H₂O), sort each step.',
      bins: [{ id: 'in', label: 'Takes in energy' }, { id: 'out', label: 'Releases energy' }],
      items: [{ id: 'a', label: 'Breaking the bonds in methane (CH₄)', bin: 'in' }, { id: 'b', label: 'Breaking the bonds in oxygen (O₂)', bin: 'in' }, { id: 'c', label: 'Forming the bonds in carbon dioxide (CO₂)', bin: 'out' }, { id: 'd', label: 'Forming the bonds in water (H₂O)', bin: 'out' }],
      hints: ['Breaking costs energy; forming gives energy back.', 'The methane and oxygen bonds break. The carbon dioxide and water bonds form.', 'Breaking CH₄ and O₂ bonds: takes in. Forming CO₂ and H₂O bonds: releases.'],
      explain: it => it.bin === 'in' ? 'Breaking bonds always takes energy.' : 'Forming bonds always releases energy.',
      success: 'Breaking takes energy, forming releases it.',
      onDone: () => choicePanel({ eyebrow: 'Energy Ledger', title: 'So where does the heat come from?', prompt: '<p>Burning methane gives off heat and light overall. Why?</p>',
        choices: [{ label: 'The reaction makes brand-new energy out of nothing', why: 'Energy can’t be made from nothing. It was already stored in the chemicals.' },
          { label: 'Forming the new bonds releases more energy than breaking the old ones took', ok: true, why: 'Exactly. The difference leaves as heat and light: energy transferred, not created.' },
          { label: 'Breaking bonds releases energy', why: 'Breaking bonds takes energy in. It’s forming bonds that releases it.' }],
        hints: ['Compare energy in and energy out.', 'More energy comes out when bonds form than goes in when they break.', 'Pick: forming the new bonds releases more energy than breaking the old ones took.'],
        onDone: () => grant({ flags: { energyDone: true }, tokens: 5, once: 'energyReward' }, afterWorksStep) }) }),
  }));
}
function catalystLab() {
  if (S.flags.catalystDone) return say([['Pt', 'Still here. Still exactly the same. That’s what catalysts do.']]);
  say([['res:ON STRIKE', 'The catalytic converter test is stuck. Smog says the platinum “gets used up,” so he keeps throwing it away!'], ['mom', 'A catalyst speeds up a reaction and comes out unchanged. Let’s prove it.']], () => missionIntro({
    eyebrow: 'Catalyst Lab', title: 'The catalyst test',
    intro: '<p>A <b>catalyst</b> helps a reaction happen faster, often at a lower temperature, by giving it an easier path. The catalyst isn’t used up: it’s still there at the end.</p><p>Cars’ catalytic converters use metals like platinum to turn poisonous carbon monoxide (CO) into carbon dioxide (CO₂).</p>',
    demo: ['<p>Without a catalyst, carbon monoxide and oxygen react only very slowly at exhaust temperatures.</p><p>On a platinum surface, the reaction goes much faster. Afterward, the platinum is still there, ready for the next molecules.</p>'],
    run: () => balancer({ eyebrow: 'Catalyst Lab', title: 'Balance the converter reaction', left: ['CO', 'O2'], right: ['CO2'], prompt: 'Platinum helps this reaction along. Balance it first.',
      hints: ['Count the oxygens on each side.', 'Two CO₂ molecules use 4 oxygens: 2 from the CO and 2 from O₂.', '2 CO + O₂ → 2 CO₂.'], success: 'Balanced: 2 CO + O₂ → 2 CO₂.',
      onDone: () => choicePanel({ eyebrow: 'Catalyst Lab', title: 'After the reaction', prompt: '<p>The converter ran all day on 1 gram of platinum. How much platinum is left at the end?</p>',
        choices: [{ label: 'None: it got used up', why: 'A catalyst isn’t a reactant. It isn’t used up.' }, { label: 'About 1 gram: it’s unchanged', ok: true, why: 'Right! A catalyst speeds up the reaction and comes out unchanged.' }, { label: 'More than 1 gram', why: 'Catalysts don’t multiply. It’s the same platinum.' }],
        hints: ['Is a catalyst one of the reactants in the equation?', 'Notice platinum doesn’t appear in 2 CO + O₂ → 2 CO₂.', 'About 1 gram: a catalyst comes out unchanged.'],
        onDone: () => grant({ flags: { catalystDone: true }, friends: ['Pt'] }, () => say([['Pt', 'Platinum! Speeding things up since forever, never used up. You can’t get rid of me now.']], afterWorksStep)) }) }),
  }));
}
function julianNotebook() {
  const lines = [['sign', 'A lab bench covered in soybeans, flasks and a well-worn notebook.'], ['mom', 'Chemists have learned to turn plant molecules into medicines, step by careful step. Percy Julian was a master of it.']];
  if (S.lums.includes('julian')) return say(lines);
  say(lines, () => grant({ lums: ['julian'] }));
}
function afterWorksStep() {
  const f = S.flags; buildEnts(); updateObjective();
  if (f.worksDone && !f.worksOpenSeen) { f.worksOpenSeen = true; saveGame(); loadMap('works', P.x, P.y, P.dir); say([['sign', 'The east gate grinds open. Beyond it: steaming, yellow-green springs.'], ['mom', 'Acid Springs. That’s where Smog’s runoff ends up.']]); }
}
defArea('works', {
  act: 2, name: 'Rearrangement Works', theme: 'works', arrive: 'worksArrive', need: 'marshDone', camp: { x: 4, y: 7, dir: 'left' },
  rows: ['##############################', '#HHHH..pppppppp..HHHH...vvv..#', '#HHHH..p......p..HHHH...vvv..#', '#..s...p..mm..p....s.........#', '#......p......p..............#', '#......ppp..ppp.....t.t......#', '#...........................*#', '#..c................mm.......#', '>............................#', '#....tt......*...............#', '#............................#', '#..HHHH.....HHH.....pppp.....#', '#..HHHH.....HmH.....p..p...s.#', '#...........................Z>', '#*..........................*#', '##############################'],
  start: { x: 1, y: 8 },
  opens: [{ x: 28, y: 13, flag: 'worksDone' }],
  exits: [{ x: 0, y: 8, to: 'marsh', tx: 28, ty: 13, dir: 'left', note: 'West to Muddle Marsh' }, { x: 29, y: 13, to: 'springs', tx: 1, ty: 4, dir: 'right', note: 'East to Acid Springs' }],
  signs: { '3,3': 'SMOG’S REARRANGEMENT WORKS. “Making a mess, efficiently.”', '19,3': 'CATALYST LAB. Platinum handling area.', '27,12': () => S.flags.worksDone ? 'EAST GATE → ACID SPRINGS.' : 'EAST GATE. Locked until the Works are fixed: the Reactor Log, the Energy Ledger and the Catalyst Lab.' },
  use: { '10,3': reactorLog, '11,3': reactorLog, '21,7': energyLedger, '22,7': energyLedger, '20,5': catalystLab, '22,5': catalystLab, '5,9': julianNotebook, '6,9': julianNotebook, '13,12': () => say([['sign', 'A storage room. Crates labeled “REACTANTS” and “PRODUCTS.” Same atoms in both, just rearranged.']]) },
  tiles: { b: () => benchAnywhere() },
  ents: (f, add) => {
    if (!f.catalystDone) add(Object.assign({ id: 'Pt', x: 24, y: 8, talk: catalystLab, mark: () => true }, friendly('Pt')));
    add({ id: 'worker', x: 9, y: 6, spr: 'blob', pal: blobPal('#c08a5a', '#ffe0c0'), talk: () => say([['res', f.finaleDone ? AFTER_RES.worker : f.worksDone ? 'Every equation balances now. The boss would hate it.' : 'Smog’s reactor log says atoms disappear. I counted. They don’t.']]) });
    add(wildSpot('works', 17, 9)); add(wildSpot('works', 16, 13));
  },
  onArrive: () => say([['sign', 'Pipes, tanks and stacks. Everything here is rearranging something.'], ['mom', 'The Rearrangement Works: Smog’s chemical plant. His logs are full of mistakes.'], ['dad', 'Camp’s by the entrance. There’s a lab bench with soybeans on it, if you’re curious.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.balanceDone) o.push('Fix the Reactor Log (north).'); if (!f.energyDone) o.push('Fix the Energy Ledger (east).'); if (!f.catalystDone) o.push('Run the catalyst test with Platinum.'); if (f.worksDone) o.push('Take the east gate to Acid Springs.'); return o.slice(0, 2); },
  hints: f => !f.balanceDone ? ['The Reactor Log is inside the pipe loop in the north.', 'Change only the big numbers in front of each formula until the atom counts match.', '2 H₂ + O₂ → 2 H₂O, then CH₄ + 2 O₂ → CO₂ + 2 H₂O.']
    : !f.energyDone ? ['The Energy Ledger console is on the east side.', 'Breaking bonds takes in energy; forming bonds releases it.', 'Breaking CH₄ and O₂ bonds: takes in. Forming CO₂ and H₂O bonds: releases. Overall, forming releases more.']
      : !f.catalystDone ? ['Platinum is waiting at the Catalyst Lab benches.', 'Balance 2 CO + O₂ → 2 CO₂, then think about what happens to a catalyst.', 'A catalyst comes out unchanged: about 1 gram of platinum is still there.']
        : ['The east gate is open.', 'Head to the bottom right.', 'Walk out the opening at the bottom right.'],
});

/* ===================== ACID SPRINGS ===================== */
function indicatorStation() {
  if (S.flags.indicatorDone) return say([['sign', 'THE TESTING STATION. Every sample is labeled acidic, neutral or basic.']]);
  say([['res', 'I run the testing station. Smog swapped all my labels! Can you test the samples again?'], ['mom', 'Red cabbage juice is a natural pH indicator. It changes color in acids and bases.']], () => missionIntro({
    eyebrow: 'Acid Springs', title: 'The pH test',
    intro: '<p>The <b>pH scale</b> tells how acidic or basic a water solution is. For water solutions at about 25 °C (room temperature), below 7 is <b>acidic</b>, 7 is <b>neutral</b>, above 7 is <b>basic</b>. Each step of 1 means about 10 times more (or less) acidic.</p><p>Red cabbage indicator turns pink-red in acids, stays purple near neutral, and turns blue-green to yellow in bases. (Colors are a rough guide, not an exact measurement.)</p>',
    demo: ['<p>Lemon juice turns the indicator pink-red: acidic, about pH 2.</p><p>Baking soda dissolved in water turns it blue-green: basic, about pH 8 to 9.</p>'],
    run: () => grant({ items: ['indicator'] }, () => sortPuzzle({ eyebrow: 'Acid Springs', title: 'Test the samples', prompt: 'Each card shows what the indicator did and the pH meter reading. Sort them.',
      bins: [{ id: 'acid', label: 'Acidic', sub: 'pH below 7' }, { id: 'neu', label: 'Neutral', sub: 'pH 7' }, { id: 'base', label: 'Basic', sub: 'pH above 7' }],
      items: [{ id: 'a', label: 'Lemon juice', sub: 'pink-red • pH 2', bin: 'acid' }, { id: 'b', label: 'Smog’s runoff', sub: 'red • pH 3', bin: 'acid' }, { id: 'c', label: 'Rain near the stacks', sub: 'pink • pH 4.5', bin: 'acid' },
        { id: 'd', label: 'Pure water', sub: 'purple • pH 7', bin: 'neu' }, { id: 'e', label: 'Baking soda water', sub: 'blue-green • pH 8.5', bin: 'base' }, { id: 'f', label: 'Soapy water', sub: 'green • pH 10', bin: 'base' }],
      hints: ['Look at the pH number on each card.', 'At about 25 °C: below 7 is acidic, exactly 7 is neutral, above 7 is basic.', 'Lemon, runoff and the rain are acidic. Pure water is neutral. Baking soda water and soapy water are basic.'],
      explain: it => `${it.label} reads ${it.sub.split('• ')[1]}.`,
      success: 'All tested! And the rain near Smog’s stacks is acidic. That’s acid rain.',
      onDone: () => { const first = learn('acids'); grant({ flags: { indicatorDone: true }, tokens: first ? 5 : 0, once: 'indicatorReward' }, afterSpringsStep); } })),
  }));
}
function phDoser(o) {
  const steps = [3.0, 4.2, 5.3, 6.3, 7.0, 7.6, 8.1, 8.3]; let i = 0;
  const hb = hintButton(o.hints);
  const col = ph => ph < 4 ? '#e8406a' : ph < 6 ? '#ff7ab8' : ph < 7.6 ? '#9a6ad8' : ph < 9 ? '#4aa0d8' : '#4ac8a0';
  const p = openPanel(`${X}<div class="eyebrow">Acid Springs</div><h2>Neutralize the runoff</h2><p>Add crushed limestone (calcium carbonate) one scoop at a time. It reacts with the acid. Stop when the pH is close to 7.</p>
    <div class="phbox"><div class="phval"></div><div class="phbar"><i></i></div><div class="tiny muted phlab"><span>0 acidic</span><span>7 neutral</span><span>14 basic</span></div></div>
    <div class="row c"><button class="btn" data-k="add">Add a scoop of limestone</button><button class="btn ghost" data-k="reset">Start over</button></div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<span class="sp"></span><button class="btn" data-k="done">Done</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => { const ph = steps[i]; $('.phval', p).innerHTML = `<b style="color:${col(ph)}">pH ${ph.toFixed(1)}</b> • ${i} scoop${i === 1 ? '' : 's'}`; $('.phbar i', p).style.left = (ph / 14 * 100) + '%'; };
  $('[data-k=add]', p).onclick = () => { if (i < steps.length - 1) i++; SFX.blip(); fb.textContent = steps[i] >= 7.6 ? 'Getting basic now. Limestone alone won’t push it much further, but you’ve added more than needed.' : ''; draw(); };
  $('[data-k=reset]', p).onclick = () => { i = 0; fb.textContent = ''; draw(); };
  $('[data-k=done]', p).onclick = () => {
    const ph = steps[i];
    if (ph < 6.5) { SFX.no(); fb.textContent = `pH ${ph.toFixed(1)} is still acidic. Add more limestone.`; return; }
    if (ph > 7.5) { SFX.no(); fb.textContent = `pH ${ph.toFixed(1)} is slightly basic now. Start over and stop closer to 7.`; return; }
    SFX.ok(); fb.innerHTML = '<span class="good">pH 7.0: neutral (for water at about 25 °C)!</span>'; finishSolved(p, 1300, () => o.onDone());
  };
  draw();
}
function neutralizer() {
  if (S.flags.neutralDone) return say([['sign', 'THE NEUTRALIZER. The runoff reads pH 7.0, and a sign says “NEUTRAL ≠ DRINKABLE. KEEP TESTING.”']]);
  if (!S.flags.indicatorDone) return say([['sign', 'THE NEUTRALIZER. A tank of Smog’s acidic runoff.'], ['mom', 'Test the samples at the testing station first, so we know what we’re dealing with.']]);
  say([['Ca', 'Need to calm down some acid? That’s my specialty. Well, calcium carbonate’s specialty. Limestone!'], ['mom', 'Farmers add limestone to acidic soil, and lake managers add it to acidic lakes. It reacts with the acid and raises the pH.']], () => grant({ items: ['limestone'] }, () => phDoser({
    hints: ['Each scoop raises the pH a little.', 'Keep adding scoops until the reading is between 6.5 and 7.5.', 'Four scoops brings it from 3.0 to 7.0. Then press Done.'],
    onDone: () => choicePanel({ eyebrow: 'Acid Springs', title: 'Neutral now. Is it safe to drink?', prompt: '<p>The runoff now reads pH 7.0. Smog’s note says: “Neutral = clean. Drink up!” Is he right?</p>',
      choices: [{ label: 'Yes: pH 7 means it’s clean', why: 'pH only measures how acidic or basic it is. Dissolved metals, salts or germs can still be in neutral water.' },
        { label: 'No: neutral only means it isn’t acidic or basic', ok: true, why: 'Right. It may still hold dissolved metals, other chemicals or germs. It needs more testing and treatment before anyone drinks it.' }],
      hints: ['What does pH actually measure?', 'pH tells acidic or basic. Does it tell you about metals or germs?', 'No: neutral only means it isn’t acidic or basic.'],
      onDone: () => grant({ flags: { neutralDone: true }, friends: ['Ca'], tokens: 5, once: 'neutralReward' }, () => say([['Ca', 'Good call. Neutral is a start, not a finish. Now let’s go stop Smog from making more of this.']], afterSpringsStep)) }),
  })));
}
function fieldClinic() {
  const lines = [['res', 'Welcome to the field clinic! We test the water and look after anyone who gets sick from Smog’s mess.'], ['res', 'Our hero is a chemist named Alice Ball. She turned a plant oil into a medicine people could actually use.']];
  if (S.lums.includes('ball')) return say(lines);
  say(lines, () => grant({ lums: ['ball'] }));
}
function afterSpringsStep() {
  const f = S.flags; buildEnts(); updateObjective();
  if (f.springsDone && !f.springsOpenSeen) { f.springsOpenSeen = true; saveGame(); loadMap('springs', P.x, P.y, P.dir); say([['sign', 'The sour-smelling fog lifts from the east path.'], ['mom', 'That path leads to Smog’s Refinery. His smokestacks are right there.'], ['dad', 'Rest first, Captain. This is the big one.']]); }
}
defArea('springs', {
  act: 2, name: 'Acid Springs', theme: 'springs', arrive: 'springsArrive', need: 'worksDone', camp: { x: 5, y: 4, dir: 'left' },
  rows: ['##############################', '#rrrr.....aaaa.......rrrrrr..#', '#rrr.....aaaaaa.......rrrr...#', '#.........aaaa...............#', '>...c..................s.....#', '#..........m.................#', '#....aaa.........aaa.........#', '#...aaaaa.......aaaaa....HHH.#', '#....aaa.........aaa.....HHH.#', '#........................s...#', '#..s........m.......r........#', '#..................rrr.......#', '#.....aaaa.........r.........#', '#....aaaaaa..............s..Z>', '#.....aaaa...................#', '#*..........................*#', '##############################'],
  start: { x: 1, y: 4 },
  opens: [{ x: 28, y: 13, flag: 'springsDone' }],
  exits: [{ x: 0, y: 4, to: 'works', tx: 28, ty: 13, dir: 'left', note: 'West to the Rearrangement Works' }, { x: 29, y: 13, to: 'refinery', tx: 1, ty: 9, dir: 'right', note: 'East to Smog’s Refinery' }],
  signs: { '23,4': 'ACID SPRINGS. Do not swim. Do not drink. Do not let Smog near them.', '3,10': 'TESTING STATION ↗. NEUTRALIZER →.', '25,9': 'FIELD CLINIC. Water tests and first aid.', '25,13': () => S.flags.springsDone ? 'EAST PATH → SMOG’S REFINERY.' : 'EAST PATH. Too foggy to pass. Test and neutralize the runoff first.' },
  use: { '11,5': indicatorStation, '12,10': neutralizer, '26,8': fieldClinic, '25,8': fieldClinic, '27,8': fieldClinic },
  tiles: { b: () => benchAnywhere(), a: () => say([['sign', S.flags.springsDone ? 'The spring is calmer now. Still not for drinking: neutral isn’t the same as clean.' : 'A bubbling acidic spring. The cabbage indicator would turn red in this.']]) },
  ents: (f, add) => {
    if (!f.neutralDone) add(Object.assign({ id: 'Ca', x: 21, y: 12, talk: neutralizer, mark: () => f.indicatorDone }, friendly('Ca')));
    add({ id: 'tester', x: 8, y: 9, spr: 'blob', pal: blobPal('#c86ad0', '#f0c0f4'), talk: indicatorStation, mark: () => !f.indicatorDone });
    add({ id: 'nurse', x: 24, y: 10, spr: 'blob', pal: blobPal('#ff9a9a', '#ffe0e0'), talk: fieldClinic });
    add(wildSpot('springs', 16, 3)); add(wildSpot('springs', 14, 14));
  },
  onArrive: () => say([['sign', 'Steam curls up from yellow-green pools. The air smells sour.'], ['mom', 'Acid Springs. Smog’s acidic runoff collects here, and so does the rain from his stacks.'], ['S', 'Sulfur dioxide from his stacks reacts with water and oxygen in the air and makes the rain acidic. I’m not proud of my compounds right now.']], () => updateObjective()),
  objectives: f => { const o = []; if (!f.indicatorDone) o.push('Test the samples at the testing station.'); else if (!f.neutralDone) o.push('Neutralize the runoff with Calcium (south).'); if (f.springsDone) o.push('Take the east path to Smog’s Refinery.'); return o; },
  hints: f => !f.indicatorDone ? ['The testing station is near the top middle of the springs.', 'Sort samples by their pH: below 7, 7, above 7.', 'Lemon, runoff and rain are acidic; pure water is neutral; baking soda and soapy water are basic.']
    : !f.neutralDone ? ['Calcium is by the rocks in the south, near the Neutralizer console.', 'Add limestone a scoop at a time until the pH is close to 7. Then think about what pH 7 really means.', 'Four scoops reaches pH 7.0. Neutral doesn’t mean safe to drink.']
      : ['The east path is clear.', 'Head to the bottom right.', 'Walk out the opening at the bottom right.'],
});

/* ===================== SMOG'S REFINERY ===================== */
function airMonitor() {
  if (S.flags.monitorDone) return say([['sign', 'THE AIR MONITOR. Three plumes, three different problems, all labeled.']]);
  say([['sign', 'An air-quality monitor, half-buried in soot. Its screen shows three plumes over the refinery.'], ['mom', 'Smog says it’s all just “smoke.” But smog, soot and acid rain are different problems with different fixes.']], () => missionIntro({
    eyebrow: 'Smog’s Refinery', title: 'Read the air monitor',
    intro: '<p><b>Ground-level ozone smog</b> isn’t blown out of a chimney. It forms when nitrogen oxides (NOx) and volatile organic compounds (VOCs) react in sunlight.</p><p><b>Particle pollution</b>, like soot, is tiny bits of solid or liquid in the air.</p><p><b>Acid rain</b> forms mainly when sulfur dioxide and nitrogen oxides react with water in the air to make acids.</p>',
    demo: ['<p>Different problems need different fixes: a filter can trap soot particles, but ozone-forming gases and sulfur dioxide are gases, so they need other tools, like cleaner burning, catalytic converters and scrubbers. And the best fix of all is stopping the pollution at the source.</p>'],
    run: () => sortPuzzle({ eyebrow: 'Air monitor', title: 'Which problem is it?', prompt: 'Sort each clue to the problem it describes.',
      bins: [{ id: 'oz', label: 'Ground-level ozone smog' }, { id: 'pm', label: 'Particle pollution (soot)' }, { id: 'ar', label: 'Acid rain' }],
      items: [{ id: 'a', label: 'Worst on hot, sunny afternoons', bin: 'oz' }, { id: 'b', label: 'Forms when NOx and VOCs react in sunlight', bin: 'oz' },
        { id: 'c', label: 'Black specks on every surface', bin: 'pm' }, { id: 'd', label: 'Bits small enough to breathe deep into lungs', bin: 'pm' },
        { id: 'e', label: 'Rain at the springs tested pH 4.5', bin: 'ar' }, { id: 'f', label: 'Stack gas full of sulfur dioxide', bin: 'ar' }],
      hints: ['Think about sunlight, solid bits, and rain.', 'Ozone smog needs sunlight. Soot is solid particles. Acid rain is about sulfur dioxide and rainwater.', 'Sunny afternoons and NOx + VOCs: ozone. Black specks and tiny bits: particles. Acidic rain and sulfur dioxide: acid rain.'],
      explain: it => `Think about what “${it.label}” is really describing.`,
      success: 'Three different problems. Now we know what we’re fighting.',
      onDone: () => { const first = learn('pollution'); grant({ flags: { monitorDone: true }, lums: ['molina'], tokens: first ? 5 : 0, once: 'monitorReward' }, () => { buildEnts(); updateObjective(); }); } }),
  }));
}
const SMOG_STREAMS = [
  { id: 'A', what: 'Stack A', scan: 'black soot: tiny solid particles', problem: 'pm', fix: 'filter', fixWhy: 'A particle filter (a big fabric “baghouse”) traps the soot.' },
  { id: 'B', what: 'Stack B', scan: 'clear gas full of sulfur dioxide (SO₂)', problem: 'ar', fix: 'scrubber', fixWhy: 'A limestone scrubber sprays a limestone slurry that catches the sulfur dioxide gas.' },
  { id: 'C', what: 'Pipe C', scan: 'acidic wastewater (pH 3) with dissolved metals', problem: 'water', fix: 'treat', fixWhy: 'Neutralize it with limestone, then remove the dissolved metals and test it before release.' },
];
const SMOG_PROB = { pm: 'Particle pollution', ar: 'Acid-rain gas', water: 'Acidic, metal-laden wastewater', oz: 'Ground-level ozone' };
const SMOG_FIX = { filter: 'Particle filter', scrubber: 'Limestone scrubber', treat: 'Neutralize, remove metals, test', mega: 'Smog’s Universal Mega-Filter' };
function smogBoss() {
  const f = S.flags;
  if (f.smogDone) return say([['sign', 'Smog’s control room. The levers are labeled now: “OFF,” “OFF,” and “VERY OFF.”']]);
  if (!f.monitorDone) return say([['sign', 'The control room door is locked with a sooty padlock.'], ['mom', 'Read the air monitor first. We need to know exactly what Smog is releasing.']]);
  say([{ who: 'mom', text: `Baron Von Smog is in that control room. Your shields: ${S.shields} of ${MAX_SHIELDS}. Ready?`, choices: [{ label: 'Let’s go!', fn: () => startEncounter('smog', SMOG_DEF) }, { label: 'Not yet', fn: () => say([['dad', 'Campfire’s by the entrance.']]) }] }]);
}
const SMOG_DEF = {
  music: 'boss', col: 'rgba(150,140,130,.85)',
  custom: {
    name: () => 'Baron Von Smog • Refinery', art: () => `<span class="sq big">${villainSVG('smog')}</span>`,
    meter: () => { const D = ENC.data; return `<span class="tiny">${['Diagnose the streams', 'Fix the treatment', 'Stop the releases'][Math.min(D.phase || 0, 2)]}</span><div class="pw">${[0, 1, 2].map(i => `<i class="${(D.phase || 0) > i ? 'on' : ''}"></i>`).join('')}</div>`; },
    start: () => { ENC.data.phase = 0; say([['smog', 'The CAPTAIN. You cleaned my marsh, fixed my logs AND neutralized my springs. Do you know how hard it is to make a mess that big?'], ['smog', 'Behold my refinery! Three streams of glorious pollution. And one Universal Mega-Filter for show. It filters… some things.'], ['mom', 'Three phases, Captain: figure out what each stream is, fix the right treatment for each one, then shut off the releases at the source.']], () => encChoose(smogStatus())); },
    after: () => 'Your turn. ' + smogStatus(),
    onFail: () => ' Finished phases stay finished.',
    pattern: () => ['clouds', 'drops', 'dart'][Math.min(ENC.data.phase || 0, 2)],
    canBuild: () => (ENC.data.phase || 0) === 1,
    command: c => smogCommand(c),
  },
};
function smogStatus() {
  const D = ENC.data, ph = D.phase || 0;
  if (ph === 0) return 'Phase 1: diagnose each stream. ' + SMOG_STREAMS.filter(s => !D['dx' + s.id]).map(s => s.what).join(', ') + ' still unknown.';
  if (ph === 1) return 'Phase 2: give each stream the right treatment. ' + SMOG_STREAMS.filter(s => !D['fx' + s.id]).map(s => s.what).join(', ') + ' still untreated.';
  return 'Phase 3: shut the release valves. ' + [1, 2, 3].filter(v => !D['v' + v]).length + ' still open.';
}
function smogNext(text) {
  const D = ENC.data, ph = D.phase || 0;
  const done = ph === 0 ? SMOG_STREAMS.every(s => D['dx' + s.id]) : ph === 1 ? SMOG_STREAMS.every(s => D['fx' + s.id]) : [1, 2, 3].every(v => D['v' + v]);
  if (!done) return encResult(text, 'dodge');
  if (ph === 2) return encResult(text + '<br><b>Every valve is shut. The stacks go quiet.</b>', () => smogWin());
  const lines = ph === 0 ? [['smog', 'Fine, you can READ my pollution. You can’t STOP it.'], ['mom', 'Phase 2: each stream needs its own treatment. Watch out for his “universal” filter.']] : [['smog', 'My treatment equipment is WORKING? That’s the opposite of what I built it for!'], ['mom', 'Treating pollution is good. Stopping it is better. Phase 3: shut the release valves.']];
  encResult(text, () => say(lines, () => { D.phase = ph + 1; ENC.hl = 0; encMeter(); encChoose(smogStatus()); }));
}
function smogCommand(c) {
  const D = ENC.data, ph = D.phase || 0;
  if (c === 'mom') return encHint(ph === 0 ? ['SCAN the streams first.', 'Solid specks are particles; a sulfur dioxide gas is an acid-rain gas; acidic water with metals is a water problem.', 'Stack A: particle pollution. Stack B: acid-rain gas. Pipe C: acidic, metal-laden wastewater.']
    : ph === 1 ? ['Each stream needs its own fix. One filter can’t do everything.', 'Particles get a filter; sulfur dioxide gets a limestone scrubber; acidic water gets neutralized, cleaned and tested.', 'KIT: Stack A → Particle filter. Stack B → Limestone scrubber. Pipe C → Neutralize, remove metals, test.']
      : ['Treating is good. Stopping the release is better.', 'Use ACT to close each valve.', 'ACT → Close valve 1, then 2, then 3.']);
  if (c === 'scan') { SFX.scan(); D.scanned = true; return encResult('<b>SCAN • Refinery</b><br>' + SMOG_STREAMS.map(s => `${s.what}: ${s.scan}.`).join('<br>') + (ph === 2 ? '<br>Three release valves are wide open.' : ''), 'dodge'); }
  if (ph === 0) {
    if (c === 'act') return encSub(SMOG_STREAMS.filter(s => !D['dx' + s.id]).map(s => ({ label: `Diagnose ${s.what}`, fn: () => {
      if (!D.scanned) { SFX.no(); return encResult('You need evidence first. SCAN the refinery.', 'dodge'); }
      encSub(Object.entries(SMOG_PROB).map(([k, label]) => ({ label, fn: () => {
        if (k === s.problem) { SFX.ok(); D['dx' + s.id] = true; return smogNext(`<b>${s.what}: ${label}.</b> Diagnosis logged.`); }
        SFX.no(); encResult(k === 'oz' ? 'Ozone smog isn’t blown out of a stack: it forms later, from NOx and VOCs in sunlight. Look at what this stream actually contains.' : `That doesn’t match: ${s.what} is ${s.scan}.`, 'dodge');
      } })), `What is ${s.what}? (${s.scan})`);
    } })).concat([{ label: 'Argue with Smog', fn: () => { SFX.no(); say([['smog', 'Argue? I LOVE arguing. It’s practically pollution.']], () => encResult('Smog just puffs out more smoke. Evidence works better.', 'dodge')); } }]));
    if (c === 'kit' || c === 'build') { SFX.no(); return encResult('Diagnose the streams first. You can’t pick a fix until you know the problem.', null); }
  }
  if (ph === 1) {
    if (c === 'kit') return encSub(SMOG_STREAMS.filter(s => !D['fx' + s.id]).map(s => ({ label: `Treat ${s.what}`, note: SMOG_PROB[s.problem], fn: () => encSub(Object.entries(SMOG_FIX).map(([k, label]) => ({ label, fn: () => {
      if (k === s.fix) { SFX.ok(); D['fx' + s.id] = true; return smogNext(`<b>${s.what}: ${label}.</b> ${s.fixWhy}`); }
      SFX.no();
      if (k === 'mega') return encResult('The Mega-Filter is just a big particle filter. Gases like sulfur dioxide and anything dissolved in water pass right through it.', 'dodge');
      if (k === 'filter') return encResult(s.problem === 'ar' ? 'Sulfur dioxide is a gas. It slips through a particle filter.' : 'The metals are dissolved and the water is acidic. A particle filter can’t fix either.', 'dodge');
      if (k === 'scrubber') return encResult(s.problem === 'pm' ? 'A scrubber is built to catch sulfur dioxide gas. Soot needs a particle filter.' : 'The scrubber cleans stack gas, not wastewater.', 'dodge');
      encResult('That treatment is for wastewater, not stack gases.', 'dodge');
    } })), `Pick a treatment for ${s.what} (${SMOG_PROB[s.problem]}).`) })));
    if (c === 'act') return encSub([{ label: 'Accept the Universal Mega-Filter', fn: () => { SFX.no(); say([['smog', 'One filter for EVERYTHING! Bargain!']], () => encResult('A particle filter catches solid and liquid bits. Gases and dissolved metals go straight through. Each stream needs its own treatment.', 'dodge')); } }]);
    if (c === 'build') return balancer({ eyebrow: 'Neutralizer tune-up (optional)', title: 'How limestone neutralizes acid', left: ['CaCO3', 'HCl'], right: ['CaCl2', 'H2O', 'CO2'], prompt: 'Limestone (calcium carbonate) reacting with an acid, like the acid in Pipe C. Balance it to tune the neutralizer’s dosing.',
      hints: ['Count chlorine atoms on each side.', 'CaCl₂ has 2 chlorines, so you need 2 HCl.', 'CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂.'], success: 'Balanced! The neutralizer’s dosing is tuned. (A bonus repair: this one is optional.)',
      onDone: () => { setMode('enc'); D.tuned = true; encResult('Neutralizer dosing tuned. Now give each stream its treatment with KIT.', null); } });
  }
  if (ph === 2) {
    if (c === 'act') return encSub([1, 2, 3].filter(v => !D['v' + v]).map(v => ({ label: `Close release valve ${v}`, fn: () => { SFX.ok(); SFX.stamp(); D['v' + v] = true; smogNext(`Valve ${v} clanks shut.`); } })).concat([{ label: 'Just build taller smokestacks', fn: () => { SFX.no(); encResult('Taller stacks don’t remove pollution. They just spread it farther. Stop it at the source.', 'dodge'); } }]));
    if (c === 'kit' || c === 'build') { SFX.no(); return encResult('The treatments are running. Now stop the releases: ACT on the valves.', null); }
  }
}
function smogWin() {
  if (simActive('smog')) return simWin();
  grant({ flags: { smogDone: true }, tokens: 100, once: 'smogReward', cos: ['act2'] }, () => endEncounter(() => say([
    ['smog', 'My valves! My lovely, filthy valves! You can’t just… TURN OFF pollution!'],
    ['mom', 'She just did.'],
    ['smog', 'This isn’t over! I’ll… I’ll hide in my particle filter until you leave!'],
    ['sign', 'Baron Von Smog dives into his own particle filter. It works perfectly: he’s trapped in there with all his soot. Baron Von Smog is defeated.'],
    ['dad', 'Look outside, Captain. The springs are calming down. The marsh is clearing.'],
    ['bro', 'Uh, guys? My scanner just picked up the Gloom Alliance. They grabbed parts from Drab’s stamper and Smog’s stacks…'],
    ['mom', '…and they’re heading into a living cell: an animal cell, inside one of the earthworms in our station garden. The exit past the refinery leads to the Carbon Gate.']], () => { loadMap('refinery', P.x, P.y, P.dir); buildEnts(); updateObjective(); })));
}
defArea('refinery', {
  act: 2, name: 'Smog’s Refinery', theme: 'refinery', arrive: 'refArrive', need: 'springsDone', camp: { x: 4, y: 8, dir: 'left' },
  rows: ['##############################', '#vvv.....vvv.....vvv.....mmm.#', '#vvv.....vvv.....vvv.....mmm.#', '#.p.......p.......p..........#', '#.p.......p.......p.....s....#', '#.ppppppppppppppppp..........#', '#....V.......V.......V.......#', '#............................#', '#..c...........m.............#', '>............................#', '#....~~~~..........~~~~......#', '#...~~~~~~........~~~~~~.....#', '#....~~~~..........~~~~......#', '#...........................Z>', '#*.........s.............*...#', '##############################'],
  start: { x: 1, y: 9 },
  opens: [{ x: 28, y: 13, flag: 'smogDone' }],
  exits: [{ x: 0, y: 9, to: 'springs', tx: 28, ty: 13, dir: 'left', note: 'West to Acid Springs' }, { x: 29, y: 13, to: 'gate', tx: 1, ty: 8, dir: 'right', note: 'Toward the Carbon Gate' }],
  signs: { '24,4': 'CONTROL ROOM ↑. Baron Von Smog, Proprietor of Pollution.', '11,14': () => S.flags.smogDone ? 'Smog’s Refinery: shut down. The valves are welded closed with a note: “Nice try, Baron.”' : 'SMOG’S REFINERY. Releasing since forever.' },
  use: { '15,8': airMonitor, '25,2': smogBoss, '26,2': smogBoss, '27,2': smogBoss, '5,6': () => valveSign(1), '13,6': () => valveSign(2), '21,6': () => valveSign(3) },
  tiles: { b: () => benchAnywhere() },
  ents: (f, add) => {
    add({ id: 'smokebot', x: 8, y: 7, spr: f.smogDone ? 'blob' : 'villain', pal: f.smogDone ? blobPal('#8ab0c0', '#e0f0f8') : PAL_SMOG, talk: () => say([[f.smogDone ? 'res' : 'smog', f.smogDone ? 'I used to puff smoke. Now I puff… nothing. It’s nice.' : 'Puff puff. Smog-bot on patrol. Move along.']]) });
    add(wildSpot('refinery', 20, 13)); add(wildSpot('refinery', 12, 10));
  },
  onArrive: () => say([['sign', 'Smokestacks loom overhead. Three valves hiss. Everything is coated in soot.'], ['smog', 'WHO let the Captain into my refinery?!'], ['mom', 'Smog’s Refinery. Read the air monitor first, so we know exactly what he’s releasing.']], () => updateObjective()),
  objectives: f => f.smogDone ? ['Take the east exit toward the Carbon Gate.'] : !f.monitorDone ? ['Read the air monitor (middle).'] : ['Take on Baron Von Smog in the control room (northeast).'],
  hints: f => !f.monitorDone ? ['The air monitor is in the middle of the refinery.', 'Sort the clues into ozone smog, particles and acid rain.', 'Sunny afternoons + NOx and VOCs: ozone. Soot specks: particles. Acidic rain and sulfur dioxide: acid rain.']
    : !f.smogDone ? ['Smog’s control room is in the top right.', 'Face the console at the top right and press A. Diagnose, treat, then shut the valves.', 'Stack A: particles → filter. Stack B: sulfur dioxide → scrubber. Pipe C: acidic water → neutralize, remove metals, test. Then close all valves.']
      : ['The east exit is open.', 'Head to the bottom right.', 'Walk out the opening at the bottom right.'],
});
function valveSign(n) { say([['sign', S.flags.smogDone ? `Release valve ${n}: shut tight.` : `Release valve ${n}. Locked open from Smog’s control room.`]]); }

derive('marshDone', f => f.muckDone && f.changeDone);
derive('worksDone', f => f.balanceDone && f.energyDone && f.catalystDone);
derive('springsDone', f => f.indicatorDone && f.neutralDone);
derive('act2Done', f => f.smogDone);
Object.assign(LESSON_REVIEW, {
  mixtures: ['<p>A <b>mixture</b> is substances mixed together but not chemically joined. Each part keeps its own properties, so you can separate them: skim oil (it floats), pull iron with a magnet, filter out sand, and evaporate water to leave dissolved salt.</p><p>A filter can’t catch something dissolved: dissolved salt’s ions are spread among the water molecules.</p>'],
  changes: ['<p><b>Physical changes</b> keep the same substance: melting, boiling, dissolving. <b>Chemical changes</b> make new substances: burning, rusting, cooking. The real test is: is there a new substance?</p>'],
  balancing: ['<p>Reactions rearrange atoms; none are created or destroyed. Balance an equation by changing how many of each molecule (the big numbers), never the formulas.</p><p>2 H₂ + O₂ → 2 H₂O. CH₄ + 2 O₂ → CO₂ + 2 H₂O.</p>', '<p>Breaking bonds takes energy; forming bonds releases energy. A <b>catalyst</b> speeds up a reaction and comes out unchanged.</p>'],
  acids: ['<p>For water at about 25 °C, pH below 7 is acidic, 7 is neutral, above 7 is basic. Indicators like red cabbage juice change color with pH.</p><p>Limestone can neutralize acidic water, but <b>neutral doesn’t mean safe to drink</b>: metals, other chemicals or germs can still be there.</p>'],
  pollution: ['<p>Ground-level ozone smog forms when NOx and VOCs react in sunlight. Soot is particle pollution. Acid rain comes mainly from sulfur dioxide and nitrogen oxides. Each needs its own fix, and the best fix is stopping pollution at its source.</p>'],
});
Object.assign(FLAG_FRIENDS, { marshDone: ['S'], catalystDone: ['Pt'], neutralDone: ['Ca'] });
Object.assign(FLAG_ITEMS, { indicatorDone: ['indicator'], neutralDone: ['limestone'] });
