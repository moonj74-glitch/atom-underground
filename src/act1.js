/* ===================== ATOM UNDERGROUND — ACT I: THE ELEMENT UNDERGROUND (after the outpost) ===================== */
/* Drab escaped the outpost down Bro's freight lift. The Captain follows him through the Periodic Pass, the Nucleus Mines
   and the Material Market to his real Gray Factory. Drab fakes labels and readings; he never changes an atom's nucleus. */

Object.assign(FRIENDS, {
  He: { sym: 'He', name: 'Helium', n: 2, group: 'Group 18, the noble gases.',
    personality: 'Floaty, cheerful and generally unreactive. Will not stop talking about balloons.',
    fact: 'Helium is lighter than air, so helium balloons float. On Earth it is collected from natural gas deposits deep underground.',
    spec: { shape: 'small', body: ['#ff9ad0', '#fff0f8'], eyes: 'star', mouth: 'w', f: ['halo', 'label'], label: 'He', glow: '#ffd0ea' }, pix: ['#ff9ad0', '#ffe0f0'], pattern: 'bubbles' },
  Ar: { sym: 'Ar', name: 'Argon', n: 18, group: 'Group 18, the noble gases.',
    personality: 'The REAL Argon. Extremely calm. Mildly annoyed that someone else wore its tag.',
    fact: 'Argon makes up a little under 1 percent of the air. Because it generally doesn’t react, it is used to protect hot metal during welding and inside some light bulbs.',
    spec: { shape: 'wide', body: ['#c08aff', '#f2e6ff'], eyes: 'sleepy', mouth: 'smile', f: ['halo', 'label'], label: 'Ar' }, pix: ['#c08aff', '#ecdcff'], pattern: 'spot' },
  Ga: { sym: 'Ga', name: 'Gallium', n: 31, group: 'Group 13. A metal.',
    personality: 'Melts on a warm day. Literally. Proud to have been predicted before anyone found it.',
    fact: 'Gallium melts at about 30 °C (86 °F), just above room temperature. Mendeleev predicted its properties in 1871, four years before it was discovered.',
    spec: { shape: 'round', body: ['#9fb4c8', '#eef4fa'], eyes: 'happy', mouth: 'o', f: ['metal', 'label'], label: 'Ga' }, pix: ['#9fb4c8', '#e2ebf3'], pattern: 'beams' },
  Mg: { sym: 'Mg', name: 'Magnesium', n: 12, group: 'Group 2, the alkaline earth metals.',
    personality: 'Bright and a little dramatic. Lost two electrons once and has been explaining it ever since.',
    fact: 'Magnesium is a light metal that burns with a dazzling white light. A magnesium ion sits at the center of chlorophyll, the green pigment plants use to capture light.',
    spec: { shape: 'round', body: ['#e8e8f0', '#ffffff'], eyes: 'big', mouth: 'open', f: ['sparkle', 'label'], label: 'Mg', glow: '#ffffff' }, pix: ['#c8c8d8', '#ffffff'], pattern: 'rings' },
  Cu: { sym: 'Cu', name: 'Copper', n: 29, group: 'A transition metal.',
    personality: 'A natural connector. Hates being told to block electricity.',
    fact: 'Copper conducts electricity very well, so it is used in most electrical wiring. Old copper roofs turn green as their surface slowly reacts with air and water.',
    spec: { shape: 'tall', body: ['#d9844a', '#ffd9bf'], eyes: 'happy', mouth: 'smile', f: ['metal', 'label'], label: 'Cu' }, pix: ['#d9844a', '#ffd2b0'], pattern: 'stamp' },
  Fe: { sym: 'Fe', name: 'Iron', n: 26, group: 'A transition metal.',
    personality: 'Strong, steady and very attractive. To magnets.',
    fact: 'Iron is the main ingredient in steel. It is one of the few elements a magnet strongly attracts, along with cobalt and nickel. Iron in your blood helps carry oxygen.',
    spec: { shape: 'big', body: ['#8a8f9a', '#d8dce4'], eyes: 'grumpy', mouth: 'flat', f: ['metal', 'bolts', 'label'], label: 'Fe' }, pix: ['#8a8f9a', '#d0d4dc'], pattern: 'stamp' },
  N: { sym: 'N', name: 'Nitrogen', n: 7, group: 'Group 15. A nonmetal.',
    personality: 'Mostly air, mostly chill. Secretly in every protein you’ve ever eaten.',
    fact: 'Nitrogen gas makes up about 78 percent of the air. Nitrogen atoms are part of every protein and every strand of DNA in living things.',
    spec: { shape: 'round', body: ['#6aa8ff', '#e0eeff'], eyes: 'sleepy', mouth: 'w', f: ['bubbles', 'label'], label: 'N' }, pix: ['#6aa8ff', '#d6e8ff'], pattern: 'bubbles' },
});
Object.assign(ITEMS, {
  magnet: { name: 'Magnet', desc: 'A strong magnet. It pulls on iron, nickel and cobalt, not on most other materials.' },
  hammer: { name: 'Tap hammer', desc: 'A small hammer for testing whether a material bends (malleable) or shatters (brittle).' },
});
Object.assign(LESSONS, {
  families: { title: 'Families on the table', tokens: 5, lum: null },
  isotopes: { title: 'Isotopes and ions', tokens: 5, lum: null },
  salt: { title: 'Crystal Crossing: how salt holds together', tokens: 5, lum: null },
});
Object.assign(BADGES, { act1: { icon: '⚙', name: 'Gray Factory shut down' } });
const PAL_DRAB = { a: '#6d6d78', b: '#9a9aa6', w: '#ffffff', k: '#2a2a33', c: '#5a5a66', d: '#3a3a44' };
const tagged = (sym, tag) => ({ spr: 'blob', pal: blobPal(...GRAY), tag, label: null, name: BYSYM[sym].name });
const friendly = sym => ({ spr: 'blob', pal: elBlob(sym), label: sym });

/* ---------- leaving Tag Town: Bro's freight lift at the outpost gate ---------- */
function liftChoice() {
  return { who: 'bro', text: 'The freight lift goes down to wherever Drab went. Ready?', choices: [
    { label: 'Ride the lift down', fn: () => travel('pass', 1, 3, 'right', 'Freight lift • going down') },
    { label: 'Visit Bro’s workshop', fn: outfitShop },
    { label: 'Not yet', fn: () => say([['dad', 'I’ll keep the campfire warm.']]) }] };
}
function talkGateAfter() {
  const f = S.flags;
  if (!f.liftOpen) {
    f.liftOpen = true; saveGame(); updateObjective();
    return say([
      ['bro', 'Bad news: Drab wriggled out of the Lost and Found bin.'],
      ['bro', 'Worse news: he rode the outpost’s freight lift down. Deeper into the Underground.'],
      ['mom', 'Then that’s where his real Gray Factory is. Bro, is the lift safe?'],
      ['bro', 'Define “safe.” …It goes down. Mostly on purpose.'],
      liftChoice()]);
  }
  say([liftChoice()]);
}

/* ===================== PERIODIC PASS ===================== */
const FAMILY = [['Li', 8, 4, 'GAS'], ['K', 16, 5, 'GLOW'], ['Be', 12, 5, 'SALT'], ['Ca', 24, 4, 'BALLOON'], ['F', 10, 9, 'NAP'], ['Br', 20, 9, 'FLOAT'], ['He', 26, 7, 'METAL'], ['Ar', 5, 9, 'REACT']];
const FAMILY_TALK = {
  Li: ['My tag says GAS. I’m a metal! A soft one. You could cut me with a knife.', 'Group 1 forever! We react with water and air, so we’re kept sealed away from both.'],
  K: ['GLOW? I don’t glow. I fizz! Ask anyone who dropped me in water. Actually, don’t.', 'Back with my family. Lithium, sodium and me: all soft, all splashy.'],
  Be: ['SALT? I’m beryllium. Light and tough. Drab clearly guessed.', 'Group 2! We’re metals too, just calmer in water than group 1.'],
  Ca: ['BALLOON?! I’m calcium. I hold up skeletons. Well, calcium compounds do.', 'Calcium compounds are in bones, teeth and seashells. Proud family.'],
  F: ['NAP? I have never napped in my LIFE. I’m fluorine. I react with almost everything!', 'Halogen means “salt-former.” Fluorine, chlorine, bromine: we team up with metals.'],
  Br: ['FLOAT? I’m bromine. I’m a dark red liquid at room temperature. Floating is not my thing.', 'One of only two elements that are liquid at room temperature. The other is mercury.'],
  He: ['Drab says I’m a METAL. I’m HELIUM. I float. Look, I’m floating right now.', 'Noble gas family reunion! Generally unreactive, extremely fun at parties.'],
  Ar: ['REACT? I’m argon. I generally don’t. Also, someone in Tag Town was wearing MY tag.', 'Calm, quiet, noble. That’s argon.'],
};
function talkFamily(sym) {
  const f = S.flags, done = f.famDone;
  const lines = [[done ? sym : 'res:' + FAMILY.find(x => x[0] === sym)[3], FAMILY_TALK[sym][done ? 1 : 0]]];
  if (!done) lines.push(['mom', 'Drab’s Job Board scrambled everyone. The board is in the middle of the plaza.']);
  say(lines);
}
function familyReunion() {
  const f = S.flags;
  if (f.famDone) return say([['sign', 'THE JOB BOARD. Every family is back in its own hall. Somebody drew a smiley face on Drab’s name.']]);
  say([['sign', 'DRAB’S JOB BOARD. Every name is stamped GRAY. Every family is scrambled.'], ['mom', 'An element’s spot on the periodic table comes from its atomic number. Let’s put these residents back where they belong.']], () => missionIntro({
    eyebrow: 'Periodic Pass', title: 'Family Reunion',
    intro: `<p>The periodic table lists elements in order of atomic number (their proton count), left to right and row by row. Elements in the same column are a <b>family</b> (a group). Families often behave in similar ways.</p><p class="muted">Already know it? <b>Let me try</b> skips the demonstration.</p>`,
    demo: [
      `<p>Row 1 has only two elements: hydrogen (1) and helium (2). Hydrogen sits at the far left and helium at the far right.</p><p>Row 2 starts again at the left with lithium (3), then beryllium (4)…</p>`,
      `<p>Neon is number 10, at the end of row 2. So sodium, number 11, starts row 3 on the left, right under lithium.</p><p>Same column = same family. Lithium and sodium are both soft metals that react with water.</p>`],
    run: () => tableSlots({
      eyebrow: 'Periodic Pass', title: 'Put the families back',
      prompt: 'Tap a resident card, then tap its spot. Use the atomic numbers: they go left to right, then wrap to the next row. Grey spots are already filled.',
      rows: [1, 2, 3, 4], cols: [1, 2, 17, 18], maxN: 36, anchors: ['H', 'Ne', 'Na', 'Mg', 'Cl', 'Kr'], cards: ['He', 'Li', 'Be', 'F', 'Ar', 'K', 'Ca', 'Br'],
      hints: ['Atomic numbers count up across each row, then wrap to the next row.', 'Row 1 is just H (1) and He (2). Row 2 runs from Li (3) to Ne (10). Row 3 runs from Na (11) to Ar (18).', 'He goes at the end of row 1. Li and Be start row 2; F is next to Ne. Ar ends row 3. K and Ca start row 4; Br is next to Kr.'],
      success: 'Every resident is back in its column!',
      onDone: () => sortPuzzle({
        eyebrow: 'Periodic Pass', title: 'What does each family have in common?',
        prompt: 'Now match each family to what its members share.',
        bins: [{ id: 'g1', label: 'Group 1', sub: 'Li, Na, K' }, { id: 'g2', label: 'Group 2', sub: 'Be, Mg, Ca' }, { id: 'g17', label: 'Group 17', sub: 'F, Cl, Br' }, { id: 'g18', label: 'Group 18', sub: 'He, Ne, Ar' }],
        items: [
          { id: 'a', label: 'Soft metals kept sealed away because they react quickly with air and water', bin: 'g1' },
          { id: 'b', label: 'Soft enough to cut with a knife', bin: 'g1' },
          { id: 'c', label: 'Metals that react with water more gently than group 1, or (like beryllium) hardly at all', bin: 'g2' },
          { id: 'd', label: 'Calcium compounds from this family are in bones and shells', bin: 'g2' },
          { id: 'e', label: 'Their name means “salt-former”: they team up with metals to make salts', bin: 'g17' },
          { id: 'f', label: 'Chlorine and its cousins: reactive nonmetals', bin: 'g17' },
          { id: 'g', label: 'Generally unreactive gases under ordinary conditions', bin: 'g18' },
          { id: 'h', label: 'Glow in electric signs; helium balloons float', bin: 'g18' }],
        hints: ['Think about what you saw in Tag Town: sodium couldn’t sit still, neon wouldn’t join any argument.', 'Group 1 and group 2 are metals. Group 17 makes salts with metals. Group 18 stays calm.', 'Under oil and cut with a knife: group 1. Gentler in water, bones and shells: group 2. Salt-formers: group 17. Unreactive and glowing: group 18.'],
        explain: (it, b) => 'Look again at that family’s members and how they behaved.',
        success: 'Families share patterns. That’s what makes the periodic table so useful!',
        onDone: () => {
          const lesson = !S.lessons.includes('families'); if (lesson) S.lessons.push('families');
          grant({ flags: { famDone: true }, friends: ['He', 'Ar'], tokens: lesson ? 5 : 0, once: 'famReward' }, () => {
            say([['He', 'I’m free! Floating away with you, Captain. Noble gases stick together. Well, generally.'], ['Ar', 'I’ll come too. Calmly.']], afterPassStep);
          });
        },
      }),
    }),
  }));
}
function hallOfPredictions() {
  const f = S.flags;
  if (f.gapDone) return say([['sign', 'HALL OF PREDICTIONS. A plaque reads: “Predicted 1871. Found 1875. Measured: about 5.9, as predicted.”']]);
  say([['sign', 'HALL OF PREDICTIONS. A table of elements with one dark gap below aluminium.'], ['mom', 'In 1869, Dmitri Mendeleev left gaps in his table for elements nobody had found yet. By 1871 he had predicted what they’d be like.']], () => missionIntro({
    eyebrow: 'Hall of Predictions', title: 'Mendeleev’s Gap',
    intro: `<p>A <b>prediction</b> is a careful guess based on patterns. A <b>measurement</b> is what you get when you actually test something. Science needs both, and keeps them labeled.</p>`,
    demo: [`<p>Elements in a column often have properties that change step by step. Aluminium (density 2.7 g/cm³) sits above the gap. Indium (7.3 g/cm³) sits below it.</p><p>So the missing element’s density is probably somewhere in between.</p>`],
    run: () => choicePanel({
      eyebrow: 'Hall of Predictions', title: 'Predict the missing element',
      prompt: `<p>Above the gap: aluminium, 2.7 g/cm³. Below the gap: indium, 7.3 g/cm³. What density would you predict for the missing metal?</p>`,
      choices: [{ label: 'About 1 g/cm³', why: 'That’s lighter than aluminium above it. Patterns in a column usually change step by step.' },
        { label: 'About 6 g/cm³', ok: true, why: 'Between its neighbors. Mendeleev predicted 5.9 g/cm³ for this missing element.' },
        { label: 'About 20 g/cm³', why: 'That’s heavier than the element below it. Look for a value in between.' }],
      hints: ['Look at the neighbors above and below the gap.', 'The answer should fall between 2.7 and 7.3.', 'About 6 is between aluminium (2.7) and indium (7.3). Pick that one.'],
      onDone: () => say([['Ga', 'Did someone predict me? Hi! I’m gallium. Found in 1875!'], ['Ga', 'My measured density is about 5.9 g/cm³. Just like the prediction!'], ['mom', 'That’s how science works: a prediction is tested against careful measurements.']], () => sortPuzzle({
        eyebrow: 'Hall of Predictions', title: 'Measured or predicted?',
        prompt: 'Sort each statement. Measured means it has been tested. Predicted means it was worked out from patterns or calculations but not yet tested.',
        bins: [{ id: 'meas', label: 'Measured', sub: 'Tested in a lab' }, { id: 'pred', label: 'Predicted', sub: 'From patterns or calculations' }],
        items: [
          { id: 'a', label: 'Mendeleev’s 1871 guess: the missing element’s density is 5.9', bin: 'pred' },
          { id: 'b', label: 'Gallium’s density is about 5.9 g/cm³', bin: 'meas' },
          { id: 'c', label: 'Gallium melts at about 30 °C', bin: 'meas' },
          { id: 'd', label: 'Oganesson (element 118) might be a solid at room temperature', bin: 'pred' },
          { id: 'e', label: 'Only a few atoms of oganesson have ever been made', bin: 'meas' }],
        hints: ['Ask: has someone actually tested this?', 'Gallium has been studied for 150 years. The few oganesson atoms ever made broke apart in under a thousandth of a second.', 'Mendeleev’s guess and oganesson being solid are predictions. The rest were measured or observed.'],
        explain: () => 'Has anyone actually tested it? Oganesson atoms vanish far too quickly to test their bulk properties.',
        success: 'Predictions and measurements, each in their place.',
        onDone: () => grant({ flags: { gapDone: true }, friends: ['Ga'] }, afterPassStep),
      })),
    }),
  }));
}
function afterPassStep() {
  const f = S.flags; buildEnts(); updateObjective();
  if (f.passDone && !f.passOpenSeen) {
    f.passOpenSeen = true; loadMap('pass', P.x, P.y, P.dir); saveGame(); updateObjective();
    say([['sign', 'Ka-CHUNK. The gray barricade at the east tunnel slides away.'], ['mom', 'The tunnel leads down to the Nucleus Mines. Drab’s scanners are down there, Captain.']]);
  }
}
defArea('pass', {
  act: 1, name: 'Periodic Pass', theme: 'cavern', arrive: 'passArrive', need: 'liftOpen', camp: { x: 4, y: 6, dir: 'left' },
  rows: ['##############################',
    '#*..HHHH...HHHH...HHHH...HHHH#',
    '#...HHHH...HHHH...HHHH...HHHH#',
    '>.....s......s......s......s.#',
    '#............................#',
    '#..,,,,......................#',
    '#..c,b,...........*.........*#',
    '#..,,,,......................#',
    '#*............mm.............#',
    '#............................#',
    '#.........#rrrrr#............#',
    '#...*.....#rrrrr#.....LLLL...#',
    '#.........#rrrrr#.....LmLL...#',
    '#............................#',
    '#..........................sZ>',
    '##############################'],
  start: { x: 1, y: 3 },
  opens: [{ x: 28, y: 14, flag: 'passDone' }],
  exits: [{ x: 0, y: 3, to: 'town', tx: 25, ty: 6, dir: 'down', note: 'Freight lift • going up' }, { x: 29, y: 14, to: 'mines', tx: 1, ty: 2, dir: 'right', note: 'Tunnel to the Nucleus Mines' }],
  signs: { '6,3': 'GROUP 1 HALL. Alkali metals: lithium, sodium, potassium and cousins.', '13,3': 'GROUP 2 HALL. Alkaline earth metals: beryllium, magnesium, calcium and cousins.', '20,3': 'GROUP 17 HALL. Halogens: fluorine, chlorine, bromine and cousins.', '27,3': 'GROUP 18 HALL. Noble gases: helium, neon, argon and cousins. Please use indoor voices. Or none.', '27,14': () => S.flags.passDone ? 'EAST TUNNEL → NUCLEUS MINES.' : 'EAST TUNNEL. Barricaded by order of Director Drab. “Fix the Job Board and the Hall of Predictions first,” someone scribbled underneath.' },
  use: { '14,8': familyReunion, '15,8': familyReunion, '23,12': hallOfPredictions },
  tiles: { b: () => benchAnywhere() },
  ents: (f, add) => {
    FAMILY.forEach(([sym, x, y, tag]) => {
      if (f.famDone && (sym === 'He' || sym === 'Ar')) return;
      add(Object.assign({ id: sym, x, y, talk: () => talkFamily(sym), mark: () => false }, f.famDone ? friendly(sym) : tagged(sym, tag)));
    });
    add(wildSpot('pass', 19, 13)); add(wildSpot('pass', 9, 13));
  },
  onArrive: () => say([
    ['sign', 'The freight lift clanks to a stop in a cavern lined with family halls.'],
    ['mom', 'Mission Control to Captain. This is the Periodic Pass. The residents here are sorted by families… or they were.'],
    ['dad', 'I’ll set up camp by the moss. Holler if you need a song.'],
    ['bro', 'I packed a portable Bond Bench too. It’s by the campfire.']], () => updateObjective()),
  objectives: f => {
    const o = [];
    if (!f.famDone) o.push('Fix Drab’s Job Board in the plaza.');
    if (!f.gapDone) o.push('Visit the Hall of Predictions (southeast).');
    if (f.passDone) o.push('Take the east tunnel to the Nucleus Mines.');
    return o;
  },
  hints: f => !f.famDone ? ['The Job Board is the console in the middle of the plaza.', 'Walk to the console in the middle and press A. Place each resident by atomic number.', 'Press A at the plaza console. Numbers go left to right, then wrap: He is 2, Li 3, Be 4, F 9, Ar 18, K 19, Ca 20, Br 35.']
    : !f.gapDone ? ['There’s a lab building in the southeast corner.', 'Face the console inside the lab building and press A.', 'Go to the lab in the southeast, press A at its console, and predict a density between aluminium’s and indium’s.']
      : ['The east tunnel is open now.', 'Walk to the bottom right corner of the cavern.', 'Head to the bottom right and walk through the tunnel opening.'],
});

/* ===================== NUCLEUS MINES ===================== */
function twinsEncounter() {
  if (S.flags.twinsDone) return say([['C', 'We’re both carbon! I just carry two extra neutrons.'], ['sign', 'The carbon twins are arguing about who has the better hat instead.']]);
  startEncounter('twins', {
    k: 'C', music: 'battle', pattern: 'orbit', col: '#a9acc8',
    custom: {
      name: () => 'The Carbon Twins', art: () => portrait('C'),
      start: () => say([['res:N?', 'Drab’s scanner says I’m NITROGEN now. My twin says I’m carbon. I’m so confused!'], ['C', 'You’re carbon! You’re just… heavier.'], ['mom', 'Let’s find out. SCAN both of them and compare.']], () => encChoose('Two carbon-looking squishes, one wearing a gray “N” tag. SCAN to compare their particles.')),
      command: c => {
        const D = ENC.data;
        if (c === 'scan') { SFX.scan(); D.scanned = true; ENC.scanned = true; return encResult('<b>SCAN</b><br>Twin 1: <b>6 protons</b>, 6 neutrons, 6 electrons. Mass number 6 + 6 = 12.<br>Twin 2: <b>6 protons</b>, 8 neutrons, 6 electrons. Mass number 6 + 8 = 14.', 'dodge'); }
        if (c === 'act') return encSub([
          { label: 'They’re different elements', fn: () => { SFX.no(); encResult('Both have 6 protons. The proton count decides the element, so they’re the same element.', 'dodge'); } },
          { label: 'They’re both carbon: isotopes', fn: () => { if (!D.scanned) { SFX.no(); return encResult('You haven’t compared their particles yet. SCAN first.', 'dodge'); } SFX.ok(); encResult('<b>Both carbon!</b> Same 6 protons, different numbers of neutrons. Atoms of one element with different neutron counts are called <b>isotopes</b>: carbon-12 and carbon-14.', () => twinsWin()); } },
          { label: 'Twin 2 is an ion', fn: () => { SFX.no(); encResult('An ion has a different number of electrons than protons. Both twins have 6 electrons and 6 protons, so neither has a charge.', 'dodge'); } }]);
        if (c === 'kit') return encSub(S.items.map(i => ({ label: ITEMS[i].name, fn: () => encResult(i === 'scanner' ? 'Use SCAN to compare their particles.' : `${ITEMS[i].name}: not needed here.`, 'dodge') })));
        if (c === 'build') { SFX.no(); return encResult('Nothing to build here.', null); }
        if (c === 'mom') return encHint(['What decides which element an atom is?', 'SCAN them. Compare protons first, then neutrons.', 'Both have 6 protons, so both are carbon. They differ only in neutrons: that makes them isotopes. ACT → They’re both carbon: isotopes.']);
      },
    },
  });
}
function twinsWin() {
  const lesson = !S.lessons.includes('isotopes'); if (lesson) S.lessons.push('isotopes');
  grant({ flags: { twinsDone: true }, tokens: 5, once: 'twinsReward' }, () => endEncounter(() => say([
    ['C', 'I KNEW it. We’re carbon. Carbon-14 here just has two extra neutrons.'],
    ['mom', 'Carbon-14 is also radioactive: very slowly, over thousands of years, its nucleus changes. That’s a nuclear change.'],
    ['mom', 'But radioactive doesn’t mean extra reactive. In chemistry, carbon-14 behaves almost exactly like carbon-12. Chemical reactions involve electrons, not the nucleus.'],
    ['sign', 'There’s an exhibit about radioactivity near the middle of the mine, if you’re curious.']], () => { buildEnts(); updateObjective(); afterMinesStep(); })));
}
function sortingCarts() {
  const f = S.flags;
  if (f.cartsDone) return say([['sign', 'Every mine cart is labeled by proton count now. Much less shouting.']]);
  say([['res:???', 'Drab’s scanner sorted us by NEUTRONS and ELECTRONS. Nobody’s in the right cart!'], ['mom', 'Sort them by the one thing that decides the element: protons. Then notice what else is different.']], () => missionIntro({
    eyebrow: 'Nucleus Mines', title: 'Sorting Carts',
    intro: '<p>Every atom has <b>protons</b> and <b>neutrons</b> in its nucleus, and <b>electrons</b> around it. Protons decide the element. Changing neutrons makes an <b>isotope</b> of the same element. Changing electrons makes an <b>ion</b>: the same element with an electric charge.</p>',
    demo: [`<p>A sodium atom has 11 protons and 11 electrons: no charge.</p><p>If it loses one electron, it has 11 protons and 10 electrons. It’s still sodium, now a sodium ion with a +1 charge: Na⁺.</p>`, `<p>A chlorine atom with one extra electron has 17 protons and 18 electrons: a chloride ion, Cl⁻. Still chlorine, now with a −1 charge.</p>`],
    run: () => sortPuzzle({
      eyebrow: 'Nucleus Mines', title: 'Put each miner in the right cart',
      prompt: 'Each card shows a miner’s particles: protons (p), neutrons (n) and electrons (e). Put each miner in its element’s cart.',
      bins: [{ id: 'C', label: 'Carbon cart', sub: '6 protons' }, { id: 'Mg', label: 'Magnesium cart', sub: '12 protons' }, { id: 'Cl', label: 'Chlorine cart', sub: '17 protons' }],
      items: [
        { id: 'a', label: '6p · 6n · 6e', sub: 'carbon-12 atom', bin: 'C' },
        { id: 'b', label: '6p · 8n · 6e', sub: 'carbon-14 (isotope)', bin: 'C' },
        { id: 'c', label: '12p · 12n · 12e', sub: 'magnesium atom', bin: 'Mg' },
        { id: 'd', label: '12p · 12n · 10e', sub: 'ion with +2 charge', bin: 'Mg' },
        { id: 'e', label: '17p · 18n · 17e', sub: 'chlorine atom', bin: 'Cl' },
        { id: 'f', label: '17p · 18n · 18e', sub: 'ion with −1 charge', bin: 'Cl' },
        { id: 'g', label: '17p · 20n · 17e', sub: 'chlorine-37 (isotope)', bin: 'Cl' }],
      hints: ['Only one number decides which cart: the first one.', 'Look at the protons (p). 6 is carbon, 12 is magnesium, 17 is chlorine.', 'Cards starting 6p go to carbon, 12p to magnesium, 17p to chlorine, no matter the neutrons or electrons.'],
      explain: (it, b) => `That miner has ${it.label.split('p')[0]} protons. Neutrons and electrons can change without changing the element.`,
      success: 'Every miner is home. Isotopes and ions stay in their own element’s cart!',
      onDone: () => grant({ flags: { cartsDone: true }, friends: ['Mg'] }, () => say([['Mg', 'Thank you! I lost two electrons once and Drab’s scanner said I wasn’t magnesium anymore.'], ['Mg', 'Twelve protons. Still me. Now, about that scanner tower…']], () => { buildEnts(); updateObjective(); afterMinesStep(); })),
    }),
  }));
}
function scanFalsifier() {
  const f = S.flags;
  if (f.falsDone) return say([['sign', 'THE SCAN FALSIFIER. Switched off. A sticky note says “Protons can’t lie.”']]);
  if (!(f.twinsDone && f.cartsDone)) return say([['sign', 'DRAB’S SCAN FALSIFIER. Its screen flashes: “DIFFERENT NEUTRONS = DIFFERENT ELEMENT!”'], ['mom', 'To shut this down, we need evidence. Help the carbon twins and sort the mine carts first.']]);
  const claims = [
    { title: 'Falsifier claim 1 of 3', prompt: '<p>The screen says: <b>“An atom that gains or loses electrons becomes a different element.”</b></p>', choices: [{ label: 'True', why: 'Remember the magnesium miner: it lost 2 electrons and stayed magnesium.' }, { label: 'False: it becomes an ion of the same element', ok: true, why: 'Right. Changing electrons gives an atom a charge. The proton count, and so the element, stays the same.' }] },
    { title: 'Falsifier claim 2 of 3', prompt: '<p>The screen says: <b>“Carbon-14 has 8 neutrons, so it’s really nitrogen.”</b></p>', choices: [{ label: 'False: it has 6 protons, so it’s carbon (an isotope)', ok: true, why: 'Exactly. Different neutron counts make isotopes of the same element.' }, { label: 'True', why: 'Count the protons: 6. Nitrogen would need 7.' }] },
    { title: 'Falsifier claim 3 of 3', prompt: '<p>The screen says: <b>“Radioactive atoms react more in chemistry, so carbon-14 is dangerous to touch.”</b></p>', choices: [{ label: 'True', why: 'Radioactivity is about changes in the nucleus. Chemical reactions involve electrons, and carbon-14’s electrons behave like carbon-12’s.' }, { label: 'False: radioactivity and chemical reactivity are different things', ok: true, why: 'Right. Radioactive decay happens in the nucleus. Chemistry happens with electrons. (Carbon-14 is also present in tiny amounts in every living thing.)' }] },
  ];
  let i = 0;
  const next = () => { if (i >= claims.length) return grant({ flags: { falsDone: true }, tokens: 10, once: 'falsReward' }, () => say([['sign', 'The Scan Falsifier sputters, sparks and switches off.'], ['mom', 'Every reading in the mine is honest again. Nice work, Captain.']], () => { buildEnts(); afterMinesStep(); })); const c = claims[i++]; choicePanel(Object.assign({ eyebrow: 'Scan Falsifier' }, c, { hints: ['Think about which particle decides the element.', 'Protons decide the element; electrons decide the charge; neutrons make isotopes.', 'Pick the choice that keeps the element the same: ' + c.choices.find(x => x.ok).label], onDone: next })); };
  say([['sign', 'The Scan Falsifier’s screen flickers: “PROVE ME WRONG.”'], ['mom', 'Happy to.']], next);
}
function afterMinesStep() {
  const f = S.flags; buildEnts(); updateObjective();
  if (f.minesDone && !f.minesOpenSeen) {
    f.minesOpenSeen = true; loadMap('mines', P.x, P.y, P.dir); saveGame(); updateObjective();
    say([['sign', 'The gray barricade by the east tracks rolls aside.'], ['bro', 'Those tracks lead up to a market. My scanner says Drab’s factory is just past it.']]);
  }
}
function curieExhibit() {
  const lines = [['sign', 'EXHIBIT: RADIOACTIVITY. In the 1890s, scientists found that some elements give off radiation all by themselves. Later they learned it comes from the nucleus.'],
    ['sign', 'Marie Curie and Pierre Curie discovered two new radioactive elements, polonium and radium, in 1898.'],
    ['mom', 'Radioactivity comes from changes in an atom’s nucleus. That’s a different thing from how reactive an element is in chemistry.']];
  if (S.lums.includes('curie')) return say(lines.slice(0, 2));
  say(lines, () => grant({ lums: ['curie'] }));
}
defArea('mines', {
  act: 1, name: 'Nucleus Mines', theme: 'mine', arrive: 'minesArrive', need: 'passDone', camp: { x: 4, y: 4, dir: 'left' },
  rows: ['##############################',
    '#rr.....LLLL.......mmm.....rr#',
    '>.......LmLL.......mmm.......#',
    '#............................#',
    '#..c.........*...........s...#',
    '#............................#',
    '#jjjjjjjjjjjjjjjjjjjjjjjjj...#',
    '#...C.......C.......C....j...#',
    '#........................j...#',
    '#..rr........m.s.........j...#',
    '#..rr....................j...#',
    '#...........*.......rr...j...#',
    '#...................rr.......#',
    '#.....s....................sZ>',
    '#*..........................*#',
    '##############################'],
  start: { x: 1, y: 2 },
  opens: [{ x: 28, y: 13, flag: 'minesDone' }],
  exits: [{ x: 0, y: 2, to: 'pass', tx: 28, ty: 13, dir: 'left', note: 'Tunnel to the Periodic Pass' }, { x: 29, y: 13, to: 'market', tx: 1, ty: 5, dir: 'right', note: 'Up the tracks to the Material Market' }],
  signs: { '15,9': 'EXHIBIT: RADIOACTIVITY. Press A at the exhibit console to read it.', '25,4': 'DRAB’S SCAN FALSIFIER. “Every reading is whatever I say it is.” — Director Drab', '6,13': 'THE MINE CARTS. Sort miners by element. (The carts are by the tracks.)', '27,13': () => S.flags.minesDone ? 'EAST TRACKS → MATERIAL MARKET.' : 'EAST TRACKS. Barricaded. Shut down the Scan Falsifier to open them.' },
  use: { '9,2': hologramLab, '19,2': scanFalsifier, '20,2': scanFalsifier, '21,2': scanFalsifier, '13,9': curieExhibit },
  tiles: { C: sortingCarts, b: () => benchAnywhere() },
  ents: (f, add) => {
    add(Object.assign({ id: 'twin1', x: 7, y: 9, talk: twinsEncounter, mark: () => !f.twinsDone }, friendly('C')));
    add(Object.assign({ id: 'twin2', x: 8, y: 10, talk: twinsEncounter, mark: () => false }, f.twinsDone ? friendly('C') : tagged('C', 'N')));
    if (!f.cartsDone) add(Object.assign({ id: 'Mg', x: 17, y: 12, talk: sortingCarts, mark: () => !f.cartsDone }, tagged('Mg', 'Ne?')));
    add({ id: 'miner', x: 6, y: 4, spr: 'blob', pal: blobPal('#b08a5a', '#f0dcc0'), talk: () => say([['res', 'Welcome to the Nucleus Mines! Down here, we keep track of particles: protons, neutrons, electrons.'], ['res', 'The Hologram Lab up north keeps records of elements people made in labs. Fancy.']]) });
    add(wildSpot('mines', 22, 3)); add(wildSpot('mines', 23, 10));
  },
  onArrive: () => say([['sign', 'Rails crisscross a glowing mine. A gray tower hums in the distance.'], ['mom', 'This is the Nucleus Mines. Drab’s Scan Falsifier is changing what scanners report, not what atoms really are.'], ['dad', 'Campfire’s up by the entrance.']], () => updateObjective()),
  objectives: f => {
    const o = [];
    if (!f.twinsDone) o.push('Help the carbon twins (west, by the rocks).');
    if (!f.cartsDone) o.push('Sort the mine carts (along the tracks).');
    if (f.twinsDone && f.cartsDone && !f.falsDone) o.push('Shut down the Scan Falsifier (north).');
    if (f.minesDone) o.push('Ride the east tracks to the Material Market.');
    return o;
  },
  hints: f => !f.twinsDone ? ['Two carbon squishes by the rocks are arguing.', 'Talk to them, SCAN, then compare protons and neutrons.', 'Talk to the twins by the western rocks. SCAN, then ACT → They’re both carbon: isotopes.']
    : !f.cartsDone ? ['The mine carts sit on the tracks.', 'Face a mine cart and press A, then sort the miners by protons.', 'Press A at any cart. 6p → carbon, 12p → magnesium, 17p → chlorine.']
      : !f.falsDone ? ['The gray tower in the north is the Scan Falsifier.', 'Face the tower and press A, then correct each false claim.', 'Electrons make ions, neutrons make isotopes, and radioactivity is about the nucleus, not chemistry.']
        : ['The east tracks are open.', 'Go to the bottom right corner.', 'Walk through the opening at the bottom right of the mine.'],
});

/* ===================== MATERIAL MARKET ===================== */
const MATERIALS = [
  { id: 'cu', name: 'Copper', conducts: true, hammer: 'bends', magnet: false },
  { id: 'fe', name: 'Iron', conducts: true, hammer: 'bends', magnet: true },
  { id: 'gr', name: 'Graphite', conducts: true, hammer: 'crumbles', magnet: false },
  { id: 'ru', name: 'Rubber', conducts: false, hammer: 'squishes back', magnet: false },
  { id: 'gl', name: 'Glass', conducts: false, hammer: 'shatters', magnet: false },
];
function propertyLab() {
  const f = S.flags;
  if (f.jobsDone) return say([['sign', 'THE PROPERTY LAB. Every material has the right job now. The copper stall is buzzing. Literally.']]);
  const got = {};
  say([['res:WIRE', 'Drab made ME the wire. I’m rubber! Electricity can’t get through me!'], ['mom', 'Let’s test each material before giving out jobs. Evidence first.']], () => missionIntro({
    eyebrow: 'Material Market', title: 'Wrong Jobs',
    intro: '<p>A material’s <b>properties</b> decide what it’s good for. Does it conduct electricity? Does it bend when tapped (malleable) or shatter (brittle)? Does a magnet pull on it?</p><p>Remember: graphite is carbon, a nonmetal, and it still conducts.</p>',
    demo: ['<p>Copper: the bulb lights (conducts), it bends when tapped, and a magnet doesn’t pull on it. Copper makes great wire.</p>', '<p>Iron also conducts and bends, and a magnet pulls on it strongly. Most metals aren’t magnetic: iron, nickel and cobalt are the famous ones.</p>'],
    run: () => {
      const tests = [['conducts', 'Circuit tester'], ['hammer', 'Tap hammer'], ['magnet', 'Magnet']];
      const p = openPanel(`${X}<div class="eyebrow">Property Lab</div><h2>Test the materials</h2><p>Tap a cell to run that test. You need at least one result for every material before assigning jobs.</p>
        <div class="ptab"><table><tr><th>Material</th>${tests.map(t => `<th>${t[1]}</th>`).join('')}</tr>${MATERIALS.map(m => `<tr><th>${m.name}</th>${tests.map(t => `<td><button class="tst" data-m="${m.id}" data-t="${t[0]}">Test</button></td>`).join('')}</tr>`).join('')}</table></div>
        <p class="fb" aria-live="polite"></p><div class="row"><span class="sp"></span><button class="btn" data-k="jobs" disabled>Assign jobs</button></div>`, 'lesson', null);
      $$('.tst', p).forEach(b => b.onclick = () => {
        const m = MATERIALS.find(x => x.id === b.dataset.m), t = b.dataset.t;
        const res = t === 'conducts' ? (m.conducts ? 'Bulb lights' : 'No light') : t === 'hammer' ? m.hammer : (m.magnet ? 'Pulled!' : 'No pull');
        b.textContent = res; b.classList.add('done'); b.disabled = true; got[m.id] = true; SFX.blip();
        $('[data-k=jobs]', p).disabled = MATERIALS.some(x => !got[x.id]);
      });
      $('[data-k=jobs]', p).onclick = () => sortPuzzle({
        eyebrow: 'Material Market', title: 'Give every material the right job',
        prompt: 'Use your test results. Tap a material, then tap its job.',
        bins: [{ id: 'cu', label: 'Electric wire', sub: 'must conduct and bend' }, { id: 'gr', label: 'Pencil core & battery electrode', sub: 'the electrode must conduct; neither needs to bend' }, { id: 'fe', label: 'Magnet latch', sub: 'a magnet must grab it' }, { id: 'ru', label: 'Wire insulation', sub: 'must NOT conduct; must flex' }, { id: 'gl', label: 'Window', sub: 'clear; doesn’t need to conduct' }],
        items: MATERIALS.map(m => ({ id: m.id, label: m.name, sub: `${m.conducts ? 'conducts' : 'insulator'} • ${m.hammer}${m.magnet ? ' • magnetic' : ''}`, bin: m.id })),
        hints: ['Match each job’s needs to the test results.', 'Only one material is magnetic. Only two insulators: one flexes, one is clear.', 'Copper → wire. Graphite → pencil core. Iron → magnet latch. Rubber → insulation. Glass → window.'],
        explain: it => `Check ${it.label.toLowerCase()}’s test results against what that job needs.`,
        success: 'Every material has a job that fits its properties!',
        onDone: () => grant({ flags: { jobsDone: true }, items: ['magnet', 'hammer'], friends: ['Cu', 'Fe'] }, () => say([['Cu', 'Finally! I’m a wire again. Electrons, flow!'], ['Fe', 'Magnet latch. Strong. Steady. Correct.'], ['C', 'And graphite gets to work in pencils, and to conduct in battery electrodes. Carbon: not a metal, still useful.']], () => { buildEnts(); updateObjective(); })),
      });
    },
  }));
}
const modelFlag = m => 'model' + m[0].toUpperCase() + m.slice(1);
function benchOrders() {
  const f = S.flags;
  const order = ['co2', 'methane', 'ammonia'].find(m => !f[modelFlag(m)]);
  if (!order) return openBenchMenu();
  const talk = { co2: [['bro', 'Bench order 1: carbon dioxide. It’s in every breath you breathe out.']], methane: [['bro', 'Bench order 2: methane. Natural gas, mostly.']], ammonia: [['bro', 'Last order: ammonia. Nitrogen with three hydrogens.']] }[order];
  say(talk, () => modelBuilder({
    model: order,
    hints: { co2: ['How many oxygen atoms does CO₂ have?', 'Carbon goes in the middle. Put one oxygen on each side.', 'Put C in the middle spot, then O in the left spot and O in the right spot.'], methane: ['CH₄ means one carbon and four hydrogens.', 'Carbon goes in the middle, with a hydrogen in every outer spot.', 'Put C in the middle, then H in all four outer spots.'], ammonia: ['NH₃ means one nitrogen and three hydrogens.', 'Nitrogen goes in the middle, with three hydrogens around it.', 'Put N in the middle and H in any three outer spots.'] }[order],
    onDone: () => {
      const g = { flags: { [modelFlag(order)]: true } };
      if (order === 'ammonia') { g.friends = ['N']; g.flags.modelsDone = true; }
      grant(g, () => { if (order === 'ammonia') say([['N', 'You built ammonia, so I had to come see. Nitrogen! Mostly air, secretly in all your proteins.']], () => { buildEnts(); updateObjective(); }); else { updateObjective(); benchOrders(); } });
    },
  }));
}
function openBenchMenu() {
  const built = ['water', 'co2', 'methane', 'ammonia'].filter(m => m === 'water' ? S.flags.benchDone : S.flags[modelFlag(m)]);
  const p = openPanel(`${X}<div class="eyebrow">Bro’s Bond Bench</div><h2>Models</h2><p class="muted">Models show which atoms connect. They aren’t real reactions, and they never use up your friends.</p>
    <div class="opts">${Object.entries(MODELS).map(([id, M]) => `<button class="opt" data-m="${id}">${M.name} (${pretty(M.formula)})<small>${built.includes(id) ? 'Built ✓ • tap to build again' : 'Tap to build'}</small></button>`).join('')}</div>`, '', null);
  $$('.opt', p).forEach(b => b.onclick = () => { const m = b.dataset.m; if (m === 'water') return openBuild(null); modelBuilder({ model: m, hints: ['Look at the formula.', 'The single atom usually goes in the middle.', 'Put the single atom in the middle and the rest around it.'], onDone: () => { } }); });
}
function benchAnywhere() {
  if (S.pos.map === 'market' && S.flags.jobsDone && !S.flags.modelsDone) return benchOrders();
  if (!S.lessons.includes('water')) return say([['bro', 'Build your first model at the Bond Bench in Tag Town first. Water is the classic!']]);
  openBenchMenu();
}
function crystalCrossing() {
  const f = S.flags;
  if (f.crossDone) return say([['sign', 'The salt-crystal bridge glitters. It’s much sturdier than it looks.']]);
  if (!S.friends.Na || !S.friends.Cl) return say([['sign', 'A deep chasm. Bro’s crossing kit needs sodium and chlorine friends to show how salt holds together.']]);
  say([['Na', 'Remember when I offered Chlorine my outer electron in Tag Town?'], ['Cl', 'I said ask me at the right time. This is the right time.'], ['bro', 'The Crossing Kit grows a bridge from a salt crystal. Show it how salt really holds together!']], () => missionIntro({
    eyebrow: 'Crystal Crossing', title: 'Build a salt-crystal bridge',
    intro: '<p>When sodium meets chlorine, an electron moves from each sodium atom to a chlorine atom. Then they aren’t neutral atoms anymore: they’re <b>ions</b>, Na⁺ and Cl⁻. Opposite charges attract.</p><p>Solid table salt is a repeating pattern of these ions, called a <b>lattice</b>. There are no separate “NaCl molecules” in it.</p>',
    demo: ['<p><b>Before:</b> sodium atom: 11 protons, 11 electrons (no charge). Chlorine atom: 17 protons, 17 electrons (no charge).</p><p><b>One electron moves</b> from sodium to chlorine.</p><p><b>After:</b> Na⁺ has 11 protons and 10 electrons (+1). Cl⁻ has 17 protons and 18 electrons (−1).</p>', '<p>In the crystal, every sodium ion is surrounded by chloride ions, and every chloride ion by sodium ions. The pattern repeats in all three directions.</p><p class="tiny muted">The real reaction between sodium metal and chlorine gas is fast and hot. This is a model of what happens to the particles.</p>'],
    run: () => choicePanel({
      eyebrow: 'Crystal Crossing', title: 'Follow the electron',
      prompt: '<p>One electron moves from a sodium atom to a chlorine atom. What are they now?</p>',
      choices: [{ label: 'Na⁺ (11p, 10e) and Cl⁻ (17p, 18e)', ok: true, why: 'Yes! Sodium lost an electron (+1), chlorine gained one (−1). Both kept their protons, so they’re still sodium and chlorine.' },
        { label: 'Neon and argon', why: 'Protons didn’t change, so the elements didn’t change. Only the electrons moved.' },
        { label: 'One NaCl molecule', why: 'Salt doesn’t form separate molecules. The ions stack into a lattice.' }],
      hints: ['Only an electron moved. Did the protons change?', 'Losing a negative electron leaves a positive charge. Gaining one gives a negative charge.', 'Sodium becomes Na⁺ with 10 electrons; chlorine becomes Cl⁻ with 18 electrons.'],
      onDone: () => latticeBuilder({
        title: 'Grow the crystal bridge', prompt: 'Fill the grid with Na⁺ and Cl⁻ so that no two ions with the same charge are side by side.',
        note: 'This is one flat layer. A real salt crystal repeats this pattern up and down too, in 3D.',
        hints: ['Opposite charges attract; same charges push apart.', 'Make a checkerboard pattern.', 'Start the top row with Na⁺, Cl⁻, Na⁺, Cl⁻. Start the next row with Cl⁻, and keep alternating.'],
        success: 'A perfect lattice! The bridge grows across the chasm.',
        onDone: () => {
          const lesson = !S.lessons.includes('salt'); if (lesson) S.lessons.push('salt');
          grant({ flags: { crossDone: true }, tokens: 5, once: 'crossReward', lums: [] }, () => { loadMap('market', P.x, P.y, P.dir); say([['sign', 'Crystal by crystal, a glittering bridge stretches across the chasm.'], ['Na', 'We make a great team.'], ['Cl', '…Fine. We do.'], ['mom', 'Fun fact: when salt dissolves in water, the ions spread out among the water molecules. It doesn’t turn back into sodium metal and chlorine gas.']], () => { buildEnts(); updateObjective(); }); });
        },
      }),
    }),
  }));
}
defArea('market', {
  act: 1, name: 'Material Market', theme: 'market', arrive: 'marketArrive', need: 'minesDone', camp: { x: 4, y: 7, dir: 'up' },
  rows: ['##############################',
    '#HHH.HHH.HHH....X.........HHH#',
    '#HHH.HHH.HHH....X.........HHH#',
    '#.s...s...s.....X..........s.#',
    '#...............X............#',
    '>...............X............#',
    '#...c.b.........X.....*......#',
    '#...............X............#',
    '#..mm...........X............#',
    '#...............X............>',
    '#.....*.........X............#',
    '#...............X.....HHH....#',
    '#..HHH..........X.....HHH....#',
    '#..HHH..s.......X............#',
    '#...............X............#',
    '#*..............X...........*#',
    '#...............X............#',
    '##############################'],
  start: { x: 1, y: 5 },
  opens: [{ x: 16, y: 8, flag: 'crossDone', to: '=' }, { x: 16, y: 9, flag: 'crossDone', to: '=' }, { x: 16, y: 10, flag: 'crossDone', to: '=' }],
  exits: [{ x: 0, y: 5, to: 'mines', tx: 28, ty: 13, dir: 'left', note: 'Down the tracks to the Nucleus Mines' }, { x: 29, y: 9, to: 'factory', tx: 1, ty: 4, dir: 'right', note: 'Into Drab’s Gray Factory' }],
  signs: { '2,3': 'COPPER & CO. Wires, pipes, pennies. (Currently selling: “insulation,” by order of Drab.)', '6,3': 'IRON WORKS. Steel starts here.', '10,3': 'GRAPHITE GOODS. Pencils! Electrodes! Carbon, but conductive!', '8,13': 'CRYSTAL CROSSING → Walk to the chasm edge and press A.', '27,3': 'GRAY FACTORY →. You can hear it from here: ka-CHUNK.' },
  use: { '3,8': propertyLab, '4,8': propertyLab },
  tiles: { b: () => benchAnywhere(), X: crystalCrossing },
  ents: (f, add) => {
    if (!f.jobsDone) { add(Object.assign({ id: 'Cu', x: 8, y: 5, talk: () => say([['res:INSULATOR', 'Drab says I’m an INSULATOR. I’ve been blocking electricity all week. It’s exhausting.']]), mark: () => true }, tagged('Cu', 'INSULATOR'))); add(Object.assign({ id: 'Fe', x: 12, y: 6, talk: () => say([['res:WINDOW', 'I’m supposed to be a WINDOW. Nobody can see through me. Nobody.']]) }, tagged('Fe', 'WINDOW'))); }
    add({ id: 'rubber', x: 9, y: 10, spr: 'blob', pal: f.jobsDone ? blobPal('#e8a33a', '#ffe0b0') : blobPal(...GRAY), tag: f.jobsDone ? null : 'WIRE', talk: () => say([[f.jobsDone ? 'res' : 'res:WIRE', f.jobsDone ? 'I’m insulation now. I keep wires safe. Very satisfying.' : 'They made me the WIRE. I don’t conduct! Everyone keeps getting stuck at my stall!']]) });
    add(wildSpot('market', 13, 14));
    add({ id: 'crossfan', x: 20, y: 5, spr: 'blob', pal: blobPal('#78f0c6', '#d7fff0'), talk: () => say([['res', 'You crossed on a SALT bridge? Wild. The factory gate is just east of here.']]) });
    add(wildSpot('market', 24, 8));
  },
  onArrive: () => say([['sign', 'A bustling market of materials. Every stall has a gray “JOB” stamp on it.'], ['mom', 'The Material Market. Drab gave every material the wrong job. Past the chasm is his factory.'], ['bro', 'My Bond Bench is set up by the campfire. I’ve got model orders for you after you fix the jobs.']], () => updateObjective()),
  objectives: f => {
    const o = [];
    if (!f.jobsDone) o.push('Test materials at the Property Lab (west).');
    else if (!f.modelsDone) o.push('Fill Bro’s model orders at the Bond Bench.');
    if (!f.crossDone) o.push('Grow a salt-crystal bridge at the chasm.');
    if (f.crossDone && f.jobsDone && f.modelsDone) o.push('Cross the bridge to Drab’s Gray Factory (east).');
    return o;
  },
  hints: f => !f.jobsDone ? ['The Property Lab console is on the west side.', 'Test every material, then assign jobs that match the results.', 'Copper → wire. Graphite → pencil core. Iron → magnet latch. Rubber → insulation. Glass → window.']
    : !f.modelsDone ? ['Bro has model orders at the Bond Bench by the campfire.', 'Press A at the bench. Put the single atom in the middle.', 'CO₂: C in the middle, O on two sides. CH₄: C in the middle, H in all four spots. NH₃: N in the middle, three H.']
      : !f.crossDone ? ['The chasm is in the middle of the market.', 'Walk up to the chasm and press A.', 'At the chasm: Na loses an electron and Cl gains one. Then build a checkerboard of Na⁺ and Cl⁻.']
        : ['The bridge is ready.', 'Cross the bridge and head east.', 'Walk across the bridge and out the opening on the right.'],
});

/* ===================== DRAB'S GRAY FACTORY ===================== */
function eraserFight() {
  if (S.flags.eraserDone) return;
  startEncounter('eraser', eraserDef());
}
/* the fight's definition, a fresh one each time (the real fight and Bro's hologram sim) */
function eraserDef() {
  const crates = [{ n: 26, s: 'Fe' }, { n: 29, s: 'Cu' }, { n: 31, s: 'Ga' }];
  return {
    music: 'boss', pattern: 'flicker', col: '#ff8fb5',
    custom: {
      name: () => 'The Grayout Eraser', art: () => `<span class="sq big">${villainSVG('eraser')}</span>`,
      meter: () => `<span class="tiny">Crates relabeled</span><div class="pw">${crates.map((c, i) => `<i class="${ENC.data['ok' + i] ? 'on' : ''}"></i>`).join('')}</div>`,
      start: () => say([['eraser', 'Scrub, scrub, scrub! Labels are so… LABEL-Y. Everything should just be GRAY.'], ['mom', 'It’s rubbing the labels off Drab’s shipping crates. SCAN each crate and label it again.']], () => encChoose('Three blank crates. SCAN them, then ACT to label each one.')),
      after: () => 'Your turn. Relabel the crates.',
      onFail: () => ' Labeled crates stay labeled.',
      command: c => {
        const D = ENC.data;
        if (c === 'scan') return encSub(crates.map((cr, i) => ({ label: `Scan crate ${i + 1}`, note: D['ok' + i] ? 'labeled ✓' : '', fn: () => { SFX.scan(); D['s' + i] = true; encResult(`<b>SCAN • crate ${i + 1}</b><br>The sample inside has <b>${cr.n} protons</b>.`, 'dodge'); } })));
        if (c === 'act') return encSub(crates.map((cr, i) => ({ i, cr })).filter(x => !D['ok' + x.i]).map(({ i, cr }) => ({ label: `Label crate ${i + 1}`, fn: () => openIdentify(cr.n, n => {
          if (n !== cr.n) { SFX.no(); return encResult(`That’s ${TABLE[n - 1].name}. ${D['s' + i] ? `Crate ${i + 1} scanned at ${cr.n} protons.` : 'SCAN that crate first.'}`, 'dodge'); }
          SFX.ok(); D['ok' + i] = true; encMeter();
          if (crates.every((_, k) => D['ok' + k])) return encResult(`<b>Crate ${i + 1}: ${BYSYM[cr.s].name}!</b> The Eraser’s last smudge fails.`, () => eraserWin());
          encResult(`<b>Crate ${i + 1}: ${BYSYM[cr.s].name}!</b> The label sticks.`, 'dodge');
        }, null, !!D['s' + i]) })));
        if (c === 'kit') return encSub(S.items.map(it => ({ label: ITEMS[it].name, fn: () => encResult(it === 'scanner' ? 'Use SCAN to read each crate.' : `${ITEMS[it].name}: the labels need proton counts, not this.`, 'dodge') })));
        if (c === 'build') { SFX.no(); return encResult('Nothing to build here.', null); }
        if (c === 'mom') return encHint(['The Eraser can rub off a label, but not protons.', 'SCAN each crate, then ACT → Label crate and find its number.', 'Crate 1 has 26 protons (Fe, iron). Crate 2 has 29 (Cu, copper). Crate 3 has 31 (Ga, gallium).']);
      },
    },
  };
}
function eraserWin() {
  if (simActive('eraser')) return simWin();
  grant({ flags: { eraserDone: true }, tokens: 10, once: 'eraserReward' }, () => endEncounter(() => say([['eraser', 'My smudges! They don’t WORK on protons!'], ['sign', 'The Grayout Eraser rubs itself into a tiny pink crumb and rolls under a conveyor belt. Defeated.'], ['mom', 'Drab’s control room is at the top of the factory. Rest first if you need to.']], () => { buildEnts(); updateObjective(); })));
}
const DRAB2 = { scan: 'Scan Falsifier', jobs: 'Job Assigner', press: 'Stamp Press' };
function drabFactoryBoss() {
  const f = S.flags;
  if (f.drabDone) return say([['sign', 'The control room is quiet. A crate in the corner is labeled “DEFINITELY NOT DIRECTOR DRAB.” It sulks.']]);
  if (!f.eraserDone) return say([['sign', 'The control room door is sealed.'], ['mom', 'The Grayout Eraser is guarding the factory floor. Deal with it first.']]);
  say([{ who: 'mom', text: `Director Drab is behind this door. Your shields: ${S.shields} of ${MAX_SHIELDS}. Ready?`, choices: [{ label: 'Let’s go!', fn: () => startEncounter('drab2', DRAB2_DEF) }, { label: 'Not yet', fn: () => say([['dad', 'Smart. The campfire’s by the entrance.']]) }] }]);
}
const DRAB2_DEF = {
  music: 'boss', pattern: 'stamp',
  custom: {
    name: () => 'Director Drab • Gray Factory',
    art: () => `<span class="sq big">${villainSVG('gray')}</span>`,
    meter: () => { const D = ENC.data; return `<span class="tiny">Control systems repaired</span><div class="pw">${['scan', 'jobs', 'press'].map(k => `<i class="${D[k] ? 'on' : ''}" title="${DRAB2[k]}"></i>`).join('')}</div>`; },
    start: () => { ENC.stampN = 3; say([['drab', 'YOU. You fixed my families, my mines AND my market. Do you know how much GRAY that undid?'], ['drab', 'This is my real factory. Three control systems. Three stamp lanes. Ka-CHUNK, ka-CHUNK, ka-CHUNK!'], ['mom', 'Each control system runs one stamp lane. Repair a system and its lane shuts off. You’ve practiced everything you need.']], () => encChoose(drab2Status())); },
    after: () => 'Your turn. ' + drab2Status(),
    onFail: () => ' Repaired systems stay repaired.',
    pattern: () => 'stamp',
    canBuild: () => true,
    command: c => drab2Command(c),
  },
};
function drab2Status() { const D = ENC.data, left = ['scan', 'jobs', 'press'].filter(k => !D[k]).map(k => DRAB2[k]); return left.length ? `Still running: ${left.join(', ')}.` : ''; }
function drab2Repaired(k, text) {
  const D = ENC.data; D[k] = true; ENC.stampN = Math.max(1, 3 - ['scan', 'jobs', 'press'].filter(x => D[x]).length); encMeter(); SFX.stamp();
  if (D.scan && D.jobs && D.press) return encResult(text + '<br><b>All three systems repaired!</b> The last stamp lane grinds to a halt.', () => drab2Win());
  encResult(text + ' One stamp lane shuts off.', 'dodge');
}
function drab2Command(c) {
  const D = ENC.data;
  if (c === 'mom') return encHint(!D.scan ? ['The Scan Falsifier shows fake names. Trust the particle counts.', 'SCAN the samples, then ACT → Correct the Scan Falsifier.', 'Sample 1 (6p, 8n, 6e) is carbon, an isotope. Sample 2 (12p, 12n, 10e) is magnesium, an ion.']
    : !D.jobs ? ['The Job Assigner gave materials the wrong jobs again.', 'Use KIT → tester and magnet to check, then ACT → Fix the Job Assigner.', 'Copper → wire, rubber → insulation, iron → magnet latch.']
      : ['The Stamp Press wants to stamp salt into fake “NaCl molecules.”', 'BUILD a proper salt lattice to jam the press.', 'BUILD, then make a checkerboard of Na⁺ and Cl⁻ ions.']);
  if (c === 'scan') { SFX.scan(); ENC.scanned = true; D.scanned = true; return encResult(`<b>SCAN • Control room</b><br>Scan Falsifier screen: “Sample 1: NITROGEN. Sample 2: NEON.” Your scanner: sample 1 has <b>6 protons, 8 neutrons, 6 electrons</b>; sample 2 has <b>12 protons, 12 neutrons, 10 electrons</b>.<br>Job Assigner: “Copper → insulation. Rubber → wire. Iron → window.”<br>Stamp Press: loaded with a salt crystal labeled “NaCl MOLECULES.”`, 'dodge'); }
  if (c === 'act') {
    const opts = [];
    if (!D.scan) opts.push({ label: 'Correct the Scan Falsifier', fn: () => {
      if (!D.scanned) { SFX.no(); return encResult('You need the real particle counts first. SCAN the control room.', 'dodge'); }
      choiceInEnc('Sample 1 has 6 protons, 8 neutrons and 6 electrons. What is it?', [['Carbon (an isotope: carbon-14)', true], ['Nitrogen', false, 'Nitrogen has 7 protons. This has 6.'], ['A carbon ion', false, 'Its electrons match its protons (6 and 6), so it has no charge.']], () =>
        choiceInEnc('Sample 2 has 12 protons, 12 neutrons and 10 electrons. What is it?', [['Neon', false, 'Neon has 10 protons. Count protons, not electrons.'], ['A magnesium ion with a +2 charge', true], ['A magnesium isotope', false, 'An isotope differs in neutrons. Here the electrons differ, so it’s an ion.']], () =>
          drab2Repaired('scan', '<b>Scan Falsifier corrected!</b> Carbon-14 and Mg²⁺ show their real names.')));
    } });
    if (!D.jobs) opts.push({ label: 'Fix the Job Assigner', fn: () => {
      choiceInEnc('Which material should be the wire?', [['Copper: conducts and bends', true], ['Rubber', false, 'Rubber is an insulator. It can’t carry electricity.'], ['Iron', false, 'Iron conducts, but copper is the wire material you tested. (The latch needs the magnetic one.)']], () =>
        choiceInEnc('And the insulation around the wire?', [['Rubber: doesn’t conduct, and it flexes', true], ['Copper', false, 'Insulation must block electricity. Copper conducts.'], ['Glass', false, 'Glass doesn’t conduct, but it shatters instead of flexing.']], () =>
          drab2Repaired('jobs', '<b>Job Assigner fixed!</b> Copper carries the current; rubber keeps it safe.')));
    } });
    opts.push({ label: 'Argue with Drab', fn: () => { SFX.no(); say([['drab', 'You can’t out-argue me. I have a FILING SYSTEM.']], () => encResult('Drab really loves arguing. Repairs work better.', 'dodge')); } });
    return encSub(opts);
  }
  if (c === 'kit') return encSub(S.items.map(i => ({ label: ITEMS[i].name, fn: () => {
    const msg = i === 'tester' ? 'The tester lights up for copper and graphite, not for rubber or glass.' : i === 'magnet' ? 'The magnet grabs iron, not copper, rubber or glass.' : i === 'hammer' ? 'Copper and iron bend; glass shatters; rubber squishes back.' : i === 'scanner' ? 'Use SCAN to read the samples.' : `${ITEMS[i].name}: not useful here.`;
    encResult(msg, 'dodge');
  } })));
  if (c === 'build') {
    if (D.press) { SFX.no(); return encResult('The Stamp Press is already jammed.', null); }
    return latticeBuilder({ eyebrow: 'Stamp Press', title: 'Jam the press with real salt', prompt: 'Drab wants to stamp salt into separate “NaCl molecules.” Load the press with a proper lattice of alternating ions.', note: 'Solid salt is a lattice of Na⁺ and Cl⁻ ions, not separate molecules.', hints: ['Opposite charges sit side by side.', 'Make a checkerboard.', 'Alternate Na⁺ and Cl⁻ along every row, starting each new row with the opposite ion.'], success: 'Real salt! The press can’t stamp a lattice into molecules. It jams.',
      onDone: () => { setMode('enc'); drab2Repaired('press', '<b>Stamp Press jammed!</b> A lattice isn’t made of molecules, and the press can’t pretend it is.'); } });
  }
}
/* a quick question inside an encounter (wrong answers lead to a dodge round; nothing already repaired is lost) */
function choiceInEnc(q, opts, then) {
  encSub(opts.map(([label, ok, why]) => ({ label, fn: () => { if (ok) { SFX.ok(); then(); } else { SFX.no(); encResult(why || 'Not quite.', 'dodge'); } } })), esc(q));
}
function drab2Win() {
  if (simActive('drab')) return simWin();
  grant({ flags: { drabDone: true }, tokens: 75, once: 'drab2Reward', cos: ['act1'] }, () => endEncounter(() => say([
    ['drab', 'No. NO. My Scan Falsifier, my Job Assigner, my beautiful Stamp Press!'],
    ['drab', 'Fine! I’ll just ship myself out of here in a crate. A crate labeled… “DEFINITELY NOT DIRECTOR DRAB.”'],
    ['mom', 'Captain, the factory workers are reading the crate label.'],
    ['Cu', 'Tags can lie. Let’s scan it.'],
    ['sign', 'The scan reads: one very grumpy villain. The workers stack the crate in the Lost and Found, right next to the Grayout Eraser crumb. Director Drab is defeated.'],
    ['bro', 'The factory’s yours now, everybody. Make it colorful.'],
    ['mom', 'Wait. I’m picking up something downstream. The factory drain leads into a polluted waterway…'],
    ['dad', 'Baron Von Smog. I’d know that smell anywhere.'],
    ['mom', 'The drain pipe at the southeast corner leads to the Reaction Wastes. Rest up, Captain. Then we follow the pollution.']], () => { loadMap('factory', P.x, P.y, P.dir); buildEnts(); updateObjective(); })));
}
defArea('factory', {
  act: 1, name: 'Gray Factory', theme: 'factory', arrive: 'factArrive', need: 'crossDone', camp: { x: 3, y: 11, dir: 'left' },
  rows: ['############################',
    '#mm..mm..#DDDD#..mm..mm..mm#',
    '#........#mmmm#............#',
    '#..............jjjjjjjjj...#',
    '>..............j.......j...#',
    '#..jjjjjjjjjjjjj.......j...#',
    '#..j.....................s.#',
    '#..j...rr.....mm......rr...#',
    '#..j...rr.....mm......rr...#',
    '#..jjjjjjjjjjjjjjjj........#',
    '#.................j........#',
    '#.c...............j.....pp.#',
    '#.................j.....pp.#',
    '#......s..........j.....pp.#',
    '#*.......................pZ>',
    '############################'],
  start: { x: 1, y: 4 },
  opens: [{ x: 26, y: 14, flag: 'act1Done' }],
  exits: [{ x: 0, y: 4, to: 'market', tx: 28, ty: 9, dir: 'left', note: 'Back to the Material Market' }, { x: 27, y: 14, to: 'marsh', tx: 1, ty: 3, dir: 'right', note: 'Down the drain pipe to the Reaction Wastes' }],
  signs: { '7,13': 'GRAYOUT CORP. FACTORY FLOOR. Today’s quota: 10,000 identical tags.', '25,6': () => S.flags.drabDone ? 'UNDER NEW MANAGEMENT. (Everyone.)' : 'CONTROL ROOM ↑. Authorized grays only.' },
  use: { '11,2': drabFactoryBoss, '12,2': drabFactoryBoss, '10,2': drabFactoryBoss, '13,2': drabFactoryBoss, '14,7': () => say([['sign', S.flags.drabDone ? 'The machine now prints name tags. Real ones.' : 'A stamping machine. Every stamp says GRAY.']]), '15,7': () => say([['sign', 'Same machine, other side. Still stamping.']]), '1,1': () => say([['sign', 'A dusty console. Its screen says: “Error: too many colors detected.”']]), '5,1': () => say([['sign', 'Inventory: 9,999 gray tags. 1 “definitely not Drab” label (reserved).']]) },
  tiles: { b: () => benchAnywhere() },
  ents: (f, add) => {
    if (!f.eraserDone) add({ id: 'eraser', x: 12, y: 5, spr: 'eraser', pal: FX_VPAL.eraser, talk: eraserFight, mark: () => true });
    const happy = f.drabDone;
    [[6, 10, 'Ti'], [20, 10, 'Ni'], [22, 4, 'Zn']].forEach(([x, y, s]) => add(Object.assign({ id: 'w' + s, x, y, talk: () => say([[happy ? s : 'res:GRAY', happy ? `I’m ${BYSYM[s].name}! I get to be ${BYSYM[s].name} at work now!` : 'Can’t talk. Must stamp. Gray, gray, gray.']]) }, happy ? friendly(s) : tagged(s, 'GRAY'))));
    add(wildSpot('factory', 10, 12));
  },
  onArrive: () => say([['sign', 'Conveyor belts rumble. Stamps thunder. Everything is gray.'], ['drab', 'Is that the CAPTAIN? Eraser! Scrub everything!'], ['mom', 'This is it: Drab’s real Gray Factory. His control room is at the top. Dad set up camp by the door.']], () => updateObjective()),
  objectives: f => {
    if (!f.eraserDone) return ['Stop the Grayout Eraser on the factory floor.'];
    if (!f.drabDone) return ['Take on Director Drab at the control room (top).'];
    return ['Follow the pollution: take the drain pipe (southeast).'];
  },
  hints: f => !f.eraserDone ? ['The pink Eraser is on the factory floor.', 'Talk to it, then SCAN and label each crate.', 'Crates: 26 protons → iron, 29 → copper, 31 → gallium. SCAN, then ACT → Label crate.']
    : !f.drabDone ? ['Drab’s control room is at the top of the factory.', 'Face the console below the control room door and press A. Repair all three systems.', 'Scan Falsifier: carbon isotope, magnesium ion. Job Assigner: copper wire, rubber insulation. Stamp Press: BUILD a salt lattice.']
      : ['The drain pipe is in the bottom right corner.', 'Walk to the bottom right corner.', 'Go through the opening at the bottom right, past the pipes.'],
});

/* ---------- progress that follows from mission flags (recomputed on every reward and every load) ---------- */
derive('passDone', f => f.famDone && f.gapDone);
derive('minesDone', f => f.twinsDone && f.cartsDone && f.falsDone);
derive('act1Done', f => f.drabDone);
Object.assign(LESSON_REVIEW, {
  families: ['<p>The periodic table lists elements by atomic number (proton count), left to right, row by row.</p><p>Each column is a <b>family</b> (group). Family members often behave alike: group 1 metals react quickly with water, group 17 halogens form salts with metals, and group 18 noble gases are generally unreactive.</p>',
    '<p><b>Predictions and measurements</b> are different. Mendeleev predicted the properties of missing elements from patterns. Gallium was found in 1875, and careful measurements matched his prediction.</p>'],
  isotopes: ['<p>Protons decide the element. <b>Isotopes</b> are atoms of the same element with different numbers of neutrons, like carbon-12 and carbon-14.</p>', '<p><b>Ions</b> are atoms with more or fewer electrons than protons, which gives them a charge, like Na⁺ or Cl⁻. They are still the same element.</p><p>Radioactivity is about changes in the nucleus; it is separate from how reactive an element is in chemistry.</p>'],
  salt: ['<p>When sodium meets chlorine, an electron moves from each sodium atom to a chlorine atom, making Na⁺ and Cl⁻ ions.</p><p>Solid salt is a repeating 3D <b>lattice</b> of these ions, not a collection of separate “NaCl molecules.” Dissolving salt spreads the ions out in water; it doesn’t make sodium metal or chlorine gas.</p>'],
});
Object.assign(FLAG_FRIENDS, { famDone: ['He', 'Ar'], gapDone: ['Ga'], cartsDone: ['Mg'], jobsDone: ['Cu', 'Fe'], modelsDone: ['N'] });
Object.assign(FLAG_ITEMS, { jobsDone: ['magnet', 'hammer'] });
