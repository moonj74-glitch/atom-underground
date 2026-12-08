// Act III, the finale and the expeditions, end to end: continue the Act II save made by tests/act2.js (real play)
// through the Carbon Gate, the Living Layer and the Gloom Machine, the ending (with a reload in the middle of it),
// the homecoming, and both post-story expeditions. Real controls throughout; deliberate mistakes check the feedback.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act2-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  check(await ev(() => __au.S.pos.map === 'refinery' && __au.S.flags.act2Done), 'Act II save continues in Smog’s Refinery');
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  const fb = () => p.textContent('#panel .fb'), msg = () => p.textContent('#encMsg');
  // ---- Carbon Gate
  check(await t.travelExit(29, 13, 'gate'), 'east from the refinery to the Carbon Gate'); await t.talkThrough();
  check(await t.use(11, 7), 'talked to Carbon'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  const life = { a: 'non', b: 'non', c: 'non', d: 'live', e: 'live', f: 'live', g: 'live' }; // coal deliberately wrong
  for (const [id, bin] of Object.entries(life)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/Coal came from plants/.test(await fb()), 'coal in “living” is explained: once living, not made of working cells now');
  await p.click('.card2[data-id=d]'); await p.click('.binh[data-b=non]'); await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.talkThrough();
  check(await ev(() => __au.S.flags.gateDone && __au.S.lessons.includes('life')), 'Carbon Gate check done: carbon alone isn’t alive');
  check(await t.use(21, 5), 'read the Bertozzi exhibit'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.lums.includes('bertozzi')), 'Carolyn Bertozzi card unlocked');
  await t.walkTo(24, 8, { talk: false }); await t.walkTo(25, 8, { talk: false });
  await t.choose('Grow!'); await t.talkThrough(); await t.waitMode('dialog', 9000); await t.talkThrough();
  check((await t.where()).map === 'membrane', 'grew up to the Living Layer: outside the earthworm cell’s membrane');
  // ---- Membrane
  check(await t.use(8, 8), 'reached the Membrane Gate console'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  const tr = { a: 'thru', b: 'thru', c: 'door', d: 'door', e: 'door', f: 'pump' }; // e deliberately wrong
  for (const [id, bin] of Object.entries(tr)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/uphill, so it needs the pump/.test(await fb()), 'pushing potassium in where there’s more is explained as uphill (pump + ATP)');
  await p.click('.card2[data-id=e]'); await p.click('.binh[data-b=pump]'); await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.talkThrough();
  check(await ev(() => __au.S.flags.transportDone && __au.cell(8, 10) === 'u'), 'membrane transport fixed; a vesicle carries the crew inside');
  check(await t.use(20, 9), 'found Fog in the cytoplasm'); await t.talkThrough();
  await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('Open the membrane to everything'); await p.waitForTimeout(100);
  check(/choosy/.test(await msg()), 'opening the membrane to everything is rejected: a membrane works because it’s choosy');
  await t.settle();
  await t.cmd('act'); await t.sub('Route: a sodium ion'); await t.sub('Keep it outside'); await p.waitForTimeout(100);
  check(/upset its balance|starve/.test(await msg()), 'keeping leaked sodium outside is rejected (it’s already inside; it must be pumped)'); await t.settle();
  for (const [who, how] of [['an oxygen molecule', 'Let it slip through'], ['a glucose molecule', 'Open the glucose carrier'], ['a sodium ion', 'Run the sodium pump']]) { await t.cmd('act'); await t.sub('Route: ' + who); await t.sub(how); await t.settle(); }
  await t.cmd('act'); await t.sub('Route: a whole soil bacterium'); await t.sub('Keep it outside'); await t.cont(); await t.closeCards(); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.membraneDone && !!__au.S.friends.K && __au.S.lums.includes('just')), 'Fog cleared: Potassium joined, Ernest Everett Just card');
  check(await t.travelExit(29, 14, 'nucleus'), 'deeper in: the nucleus'); await t.talkThrough();
  // ---- Nucleus: copy the gene
  check(await t.use(5, 4), 'entered the nucleus and reached the library'); await t.talkThrough(); await t.panelClick('[data-k=show]'); await t.panelClick('[data-k=next]');
  const rna = 'AUGGGCUAUUAA'; // spot 8 deliberately wrong (A instead of U)
  for (const b of rna) await p.click(`.bsb[data-b=${b}]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/Spot 8: DNA A pairs with RNA U/.test(await fb()), 'a wrong base names the pairing rule: ' + await fb());
  await p.click('.bsb[data-b=U]'); await p.click('[data-k=check]'); await p.waitForTimeout(1800); await t.closeCards(); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.copyDone && !!__au.S.friends.P && __au.S.lums.includes('franklin')), 'gene copied to RNA: Phosphorus joined, Rosalind Franklin card');
  // Static in the pore
  check(await t.use(12, 6), 'reached Static in the nuclear pore'); await t.talkThrough();
  await t.cmd('act'); await t.sub('The DNA itself'); await p.waitForTimeout(100);
  check(/DNA stays in the nucleus/.test(await msg()), 'sending the DNA itself out is rejected'); await t.settle();
  for (const a of ['The messenger RNA copy', 'At the start codon', 'A stop codon']) { await t.cmd('act'); await t.sub(a); await t.settle(); }
  await t.talkThrough();
  check(await ev(() => __au.S.flags.staticDone), 'Static cleared: the message leaves the nucleus');
  // Ribosome Row
  check(await t.use(19, 6), 'reached Ribosome Row'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  await p.click('.chart [data-c=GGC]'); await p.waitForTimeout(100);
  check(/reading AUG/.test(await fb()), 'starting at the wrong codon is caught: the ribosome reads AUG first');
  for (const c of ['AUG', 'GGC', 'UUU', 'UAA']) await p.click(`.chart [data-c=${c}]`);
  await p.waitForTimeout(1900); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.proteinDone && __au.S.lums.includes('hodgkin')), 'protein built (Met–Gly–Phe, stop): Dorothy Hodgkin card');
  // Golgi
  check(await t.use(24, 8), 'reached the Golgi'); await p.waitForSelector('#panel.on .ord');
  for (const i of [2, 0, 1, 3, 4]) await p.click(`.card2[data-i="${i}"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(100);
  check(/Step 1 isn’t right/.test(await fb()), 'a wrong first step is caught');
  for (const i of [0, 1, 2, 3, 4]) await p.click(`.card2[data-i="${i}"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough();
  check(await ev(() => __au.S.flags.nucleusDone && __au.S.lessons.includes('genes')), 'protein shipped to the membrane: nucleus done');
  check(await t.travelExit(29, 14, 'mito'), 'on to the Powerhouse'); await t.talkThrough();
  // ---- Powerhouse
  check(await t.use(12, 3), 'the Splitter is buried until Junk is cleared'); await t.talkThrough();
  check(!(await ev(() => __au.S.flags.glycoDone)), 'Splitter waits for Junk');
  check(await t.use(20, 8), 'found Junk'); await t.talkThrough();
  await t.cmd('act'); await t.sub('Deal with a pile of worn-out proteins'); await t.sub('Burn it all'); await p.waitForTimeout(100);
  check(/broken down in a lysosome first/.test(await msg()), '“burn the junk for energy” is rejected'); await t.settle();
  for (const j of ['a pile of worn-out proteins', 'a broken old mitochondrion', 'a sticky clump']) { await t.cmd('act'); await t.sub('Deal with ' + j); await t.sub('lysosome'); await t.settle(); }
  await t.talkThrough();
  check(await ev(() => __au.S.flags.junkDone), 'Junk recycled by lysosomes');
  check(await t.use(12, 3), 'reached the Splitter in the cytoplasm');
  await p.click('#panel .opt:has-text("Nothing")'); await p.waitForTimeout(100);
  check(/first steps happen out here/.test(await fb()), '“all breakdown happens in mitochondria” is corrected');
  await p.click('#panel .opt:has-text("split into two")'); await p.waitForTimeout(1700);
  check(await t.use(5, 4), 'reached a mitochondrion’s control console'); await t.talkThrough(); await p.waitForSelector('#panel.on .stp');
  for (let k = 0; k < 5; k++) for (const i of [1, 2, 3]) await p.click(`.stp button[data-i="${i}"][data-d="1"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1900);
  await p.click('#panel .opt:has-text("out of nothing")'); await p.waitForTimeout(100);
  check(/transform energy/.test(await fb()), '“mitochondria make energy from nothing” is corrected');
  await p.click('#panel .opt:has-text("chemical energy in glucose")'); await p.waitForTimeout(1700); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.mitoDone && __au.S.lums.includes('margulis')), 'respiration balanced, ATP flowing: Lynn Margulis card');
  check(await t.use(14, 0), 'looked through the Neighbor Window'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.lums.includes('barres')), 'Ben Barres card unlocked');
  check(await t.travelExit(29, 13, 'core'), 'into the center of the cell'); await t.talkThrough();
  // ---- The Gloom Machine
  check(await t.use(13, 6), 'faced the Gloom Machine'); await t.choose('Let’s go!'); await t.talkThrough();
  await t.cmd('act'); await t.sub('Restart the mitochondria'); await p.waitForTimeout(100);
  check(/nothing to work with/.test(await msg()), 'restarting mitochondria first fails: no glucose and no oxygen'); await t.settle();
  await t.cmd('act'); await t.sub('Install brand-new parts'); await p.waitForTimeout(100);
  check(/repairs itself/.test(await msg()), 'swapping in spare parts is rejected: a living cell repairs itself'); await t.settle();
  await t.cmd('act'); await t.sub('Open the glucose carriers'); await t.settle();
  await t.cmd('act'); await t.sub('Copy the repair gene'); await p.waitForTimeout(100);
  check(/takes energy/.test(await msg()), 'copying the gene before there’s ATP stalls'); await t.settle();
  await t.cmd('kit'); await t.sub('Oxygen: slip into the cell'); await t.settle();
  await t.cmd('act'); await t.sub('Restart the mitochondria'); await t.settle();
  await t.cmd('act'); await t.sub('Power the pumps'); await p.waitForTimeout(100);
  check(/still broken/.test(await msg()), 'powering pumps before repair proteins are delivered fails'); await t.settle();
  await t.cmd('act'); await t.sub('Copy the repair gene'); await t.settle();
  await t.cmd('build'); await p.waitForSelector('#panel.on .ord'); for (const i of [0, 1, 2, 3]) await p.click(`.card2[data-i="${i}"]`); await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.settle();
  check(await ev(() => __au.ENC.data.prot && __au.MODE === 'enc'), 'BUILD: repair proteins built and shipped, back in the fight');
  await t.cmd('kit'); await t.sub('Potassium'); await t.cont(); await p.waitForTimeout(300);
  check(await ev(() => __au.S.flags.gloomDone && __au.S.flags.finaleDone && __au.S.cos.includes('act3')), 'Gloom Machine defeated; the win and the ending are saved at once');
  await t.talkThrough();
  for (let i = 0; i < 3; i++) await t.panelClick('[data-k=next]');
  // reload in the middle of the zoom-out
  await t.reloadPick();
  const mid = await ev(() => ({ map: __au.S.pos.map, home: !!__au.S.flags.homeSeen, obj: document.querySelector('#objective').textContent }));
  check(mid.map === 'core' && !mid.home, 'reload mid-ending resumes in the saved cell with the win kept: ' + mid.obj);
  check(await t.use(13, 6), 'the switched-off machine offers the ending again'); await t.choose('Watch the ending again');
  for (let i = 0; i < 7; i++) await t.panelClick('[data-k=next]');
  check(await p.isVisible('#panel .credits'), 'credits roll after the zoom-out');
  await t.shot('a3-credits');
  await t.panelClick('[data-k=ok]'); await t.waitMode('dialog', 6000); await t.talkThrough();
  const home = await ev(() => ({ map: __au.S.pos.map, home: __au.S.flags.homeSeen, worm: __au.cell(13, 2), obj: document.querySelector('#objective').textContent }));
  check(home.map === 'station' && home.home && /Garden saved/.test(home.obj), 'home to the recovered station garden: ' + home.obj);
  await t.shot('a3-garden');
  // ---- return to exploration: the pad is a travel beacon
  await t.walkTo(7, 8, { talk: false }); await t.choose('Pick a place');
  await t.panelClick('.opt:has-text("Carbon Gate")'); await t.waitWorld(6000); await t.talkThrough();
  check((await t.where()).map === 'gate', 'the station pad travels to the Carbon Gate');
  check(await t.use(27, 11), 'opened the expedition beacons'); await t.panelClick('[data-k=plant]'); await t.waitMode('dialog', 9000); await t.talkThrough();
  check((await t.where()).map === 'plant', 'plant cell expedition');
  check(await t.use(5, 6), 'reached the comparison board');
  const pl = { a: 'both', b: 'both', c: 'plant', d: 'both', e: 'plant', f: 'plant', g: 'plant' }; // mitochondria deliberately wrong
  for (const [id, bin] of Object.entries(pl)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/mitochondria too/.test(await fb()), 'putting mitochondria as plant-only is corrected: plants have mitochondria');
  await p.click('.card2[data-id=c]'); await p.click('.binh[data-b=both]'); await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.talkThrough();
  check(await t.use(21, 6), 'reached the chloroplast console'); await t.talkThrough(); await p.waitForSelector('#panel.on .stp');
  for (let k = 0; k < 5; k++) for (const i of [0, 1, 3]) await p.click(`.stp button[data-i="${i}"][data-d="1"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1900); await t.talkThrough();
  check(await t.use(11, 11), 'Tu Youyou exhibit'); await t.talkThrough(); await t.closeCards();
  check(await t.use(17, 10), 'Turing exhibit'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.flags.plantSortDone && __au.S.flags.photoDone && __au.S.lums.includes('tu') && __au.S.lums.includes('turing')), 'plant expedition: comparison, photosynthesis, Tu Youyou and Turing cards');
  check(await t.travelExit(0, 7, 'gate'), 'back to the Carbon Gate'); await t.talkThrough();
  check(await t.use(27, 11), 'beacons again'); await t.panelClick('[data-k=bact]'); await t.waitMode('dialog', 9000); await t.talkThrough();
  check(await t.use(5, 4), 'bacterium checklist');
  const bc = { a: 'yes', b: 'no', c: 'yes', d: 'yes', e: 'no', f: 'no' }; // DNA deliberately wrong
  for (const [id, bin] of Object.entries(bc)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/do have DNA/.test(await fb()), '“bacteria have no DNA” is corrected: no nucleus, but DNA');
  await p.click('.card2[data-id=b]'); await p.click('.binh[data-b=yes]'); await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.talkThrough();
  check(await t.use(18, 4), 'ribosome console');
  await p.click('#panel .opt:has-text("Yes")'); await p.waitForTimeout(1700); await t.talkThrough(); await t.talkThrough();
  const fin = await ev(() => ({ cos: __au.S.cos.slice(), lums: __au.S.lums.length, friends: Object.keys(__au.S.friends).length, lessons: __au.S.lessons.length }));
  check(fin.cos.includes('explorer'), 'both expeditions finished: Cell explorer badge');
  check(fin.lums === 17, `all 17 Luminary cards found along the story and expeditions (${fin.lums})`);
  console.log(`  friends ${fin.friends}, lessons ${fin.lessons}, badges ${fin.cos.join(',')}`);
  fs.writeFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), await ev(() => __au.makeSaveCode()));
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
