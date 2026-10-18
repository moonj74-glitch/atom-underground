// Act I end to end: continue a genuine Phase Zero save (made by the Oct 16 build) through the rest of Act I
// with real controls: arrow keys to walk, A to talk, taps on puzzle and encounter buttons.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const FIX = process.env.AU_FIXTURE || 'phase0-complete.txt'; // default: a real save made by the Oct 16 build
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures', FIX), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  // load the old save from the title screen, as a player would
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  check(/Act I, the Element Underground • Tag Town/.test(await p.textContent('.preview')), 'the Phase Zero save previews as the start of Act I in Tag Town');
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  const s0 = await ev(() => ({ map: __au.S.pos.map, bossDone: __au.S.flags.bossDone, friends: Object.keys(__au.S.friends).length, obj: document.querySelector('#objective').textContent }));
  check(s0.map === 'town' && s0.bossDone && s0.friends === 6, `${FIX}: continues in Tag Town with 6 friends`);
  check(/freight lift/i.test(s0.obj), 'objective now points to the freight lift (Act I continues): ' + s0.obj);
  // turn on no-damage through the real Settings menu so dodge rounds can't end the run
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  // Tag Town gate → lift
  check(await t.use(26, 4), 'walked to the outpost gate');
  await t.choose('Ride the lift down');
  await t.waitMode('dialog', 4000); await t.talkThrough();
  check((await t.where()).map === 'pass', 'rode the freight lift to the Periodic Pass');
  await t.shot('a1-pass');
  // Family Reunion at the Job Board
  check(await t.use(14, 8), 'reached the Job Board'); await t.talkThrough();
  await t.panelClick('[data-k=show]'); await t.panelClick('[data-k=next]'); await t.panelClick('[data-k=next]');
  const slots = { He: 2, Li: 3, Be: 4, F: 9, Ar: 18, K: 19, Ca: 20, Br: 35 };
  // one deliberate mistake first: Li and Be swapped
  await p.click('.card2[data-s=Li]'); await p.click('.mts[data-n="4"]'); await p.click('.card2[data-s=Be]'); await p.click('.mts[data-n="3"]');
  for (const [s, n] of Object.entries(slots)) if (s !== 'Li' && s !== 'Be') { await p.click(`.card2[data-s=${s}]`); await p.click(`.mts[data-n="${n}"]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/atomic number [34]/.test(await p.textContent('#panel .fb')), 'a misplaced card explains its atomic number: ' + await p.textContent('#panel .fb'));
  await p.click('.card2[data-s=Li]'); await p.click('.mts[data-n="3"]'); await p.click('.card2[data-s=Be]'); await p.click('.mts[data-n="4"]');
  await p.click('[data-k=hint]'); check((await p.textContent('#panel .fb')).includes('Mom'), 'Ask Mom gives a hint inside the puzzle');
  await p.click('[data-k=check]'); await p.waitForTimeout(1700);
  const fam = { a: 'g1', b: 'g1', c: 'g2', d: 'g2', e: 'g17', f: 'g17', g: 'g18', h: 'g18' };
  for (const [id, bin] of Object.entries(fam)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.famDone && !!__au.S.friends.He && !!__au.S.friends.Ar), 'Family Reunion done: Helium and Argon joined');
  // Hall of Predictions (Let me try path)
  check(await t.use(23, 12), 'reached the Hall of Predictions'); await t.talkThrough();
  await t.panelClick('[data-k=try]');
  await p.click('#panel .opt:has-text("About 20")'); await p.waitForTimeout(150);
  check(await p.isVisible('#panel .opt.wrong'), 'a wrong prediction is marked and explained');
  await p.click('#panel .opt:has-text("About 6")'); await p.waitForTimeout(1700); await t.talkThrough();
  const mp = { a: 'pred', b: 'meas', c: 'meas', d: 'pred', e: 'meas' };
  for (const [id, bin] of Object.entries(mp)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.passDone && !!__au.S.friends.Ga), 'Hall of Predictions done: Gallium joined, east tunnel open');
  check(await t.travelExit(29, 14, 'mines'), 'walked through the east tunnel to the Nucleus Mines'); await t.talkThrough();
  // reload mid-act and continue (save survives)
  await t.reloadPick();
  check((await t.where()).map === 'mines', 'reload in the Mines resumes in the Mines');
  // Carbon twins encounter
  check(await t.use(7, 9), 'talked to the carbon twins'); await t.talkThrough();
  await t.cmd('act'); await t.sub('They’re both carbon'); await p.waitForTimeout(150);
  check(/SCAN first/.test(await p.textContent('#encMsg')), 'claiming isotopes before scanning asks for evidence');
  await t.settle();
  await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('They’re both carbon'); await t.cont(); await t.talkThrough();
  check(await ev(() => __au.S.flags.twinsDone && __au.S.lessons.includes('isotopes')), 'twins: isotopes learned');
  // Sorting carts
  check(await t.use(12, 7), 'reached a mine cart'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  const carts = { a: 'C', b: 'C', c: 'Mg', d: 'Mg', e: 'Cl', f: 'Cl', g: 'Cl' };
  for (const [id, bin] of Object.entries(carts)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.cartsDone && !!__au.S.friends.Mg), 'carts sorted: Magnesium joined');
  // Curie exhibit (optional card)
  check(await t.use(13, 9), 'reached the radioactivity exhibit'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.lums.includes('curie')), 'Marie Curie card unlocked at the exhibit');
  // Scan Falsifier
  check(await t.use(20, 2), 'reached the Scan Falsifier'); await t.talkThrough();
  for (const label of ['becomes an ion', 'it’s carbon (an isotope)', 'different things']) { await p.click(`#panel .opt:has-text("${label}")`); await p.waitForTimeout(1600); }
  await t.talkThrough();
  check(await ev(() => __au.S.flags.minesDone), 'Scan Falsifier shut down: tracks open');
  // Hologram Lab (optional): Meitner card + a lab record
  check(await t.use(9, 2), 'reached the Hologram Lab'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.lums.includes('meitner')), 'Lise Meitner card unlocked in the Hologram Lab');
  const tokBefore = await ev(() => __au.S.tokens);
  await t.panelClick('[data-k=print]'); await p.waitForTimeout(300); await t.closeCards();
  const lab = await ev(() => ({ tok: __au.S.tokens, recs: __au.LAB_RECORDS.filter(s => !!__au.S.friends[s]) }));
  check(lab.tok === tokBefore - 5 && lab.recs.length === 1, `printed a lab record for 5 tokens (tokens ${tokBefore} → ${lab.tok}, records ${lab.recs.join(',')})`);
  if (await t.mode() === 'panel') await p.click('#panel .close');
  check(await t.travelExit(29, 13, 'market'), 'rode the tracks to the Material Market'); await t.talkThrough();
  // Property lab
  check(await t.use(3, 8), 'reached the Property Lab'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  for (const b of await p.$$('#panel .tst')) await b.click();
  await t.panelClick('[data-k=jobs]');
  for (const id of ['cu', 'fe', 'gr', 'ru', 'gl']) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${id}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.jobsDone && !!__au.S.friends.Cu && !!__au.S.friends.Fe && __au.S.items.includes('magnet')), 'jobs fixed: Copper and Iron joined, magnet and hammer in the kit');
  // Bench orders: CO2, CH4, NH3 (one unsupported attempt first)
  check(await t.use(6, 6), 'reached the Bond Bench'); await t.talkThrough();
  const tokI = { H: [0, 1, 2, 3], O: [4, 5], C: [6], N: [7] };
  const build = async (center, arms) => { const used = { H: 0, O: 0, C: 0, N: 0 }; const tk = s => tokI[s][used[s]++]; await p.click(`.tok[data-i="${tk(center)}"]`); await p.click('.slot[data-s=M]'); for (let i = 0; i < arms.length; i++) { await p.click(`.tok[data-i="${tk(arms[i])}"]`); await p.click(`.slot[data-s=a${i}]`); } await p.click('[data-k=check]'); await p.waitForTimeout(200); };
  await build('C', ['O', 'O', 'H']);
  check(/supported by this model/.test(await p.textContent('#panel .fb')), 'a wrong set of atoms is “not supported by this model”, not “impossible”');
  await p.click('[data-k=clear]'); await build('C', ['O', 'O']); await p.waitForTimeout(1600); await t.talkThrough();
  await build('C', ['H', 'H', 'H', 'H']); await p.waitForTimeout(1600); await t.talkThrough();
  await build('N', ['H', 'H', 'H']); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.modelsDone && !!__au.S.friends.N), 'bench orders filled: Nitrogen joined');
  // Crystal Crossing
  check(await t.use(16, 9), 'reached the chasm'); await t.talkThrough(); await t.panelClick('[data-k=show]'); await t.panelClick('[data-k=next]'); await t.panelClick('[data-k=next]');
  await p.click('#panel .opt:has-text("One NaCl molecule")'); await p.waitForTimeout(100);
  check(/lattice/.test(await p.textContent('#panel .fb')), 'choosing “one NaCl molecule” explains the lattice');
  await p.click('#panel .opt:has-text("Na⁺ (11p")'); await p.waitForTimeout(1600);
  await p.click('.ion.na'); for (let i = 0; i < 16; i++) { const r = (i / 4) | 0, c = i % 4; if ((r + c) % 2 === 0) await p.click(`.lc[data-i="${i}"]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(100);
  check(/Fill every spot/.test(await p.textContent('#panel .fb')), 'half a crystal is not accepted');
  await p.click('.ion.cl'); for (let i = 0; i < 16; i++) { const r = (i / 4) | 0, c = i % 4; if ((r + c) % 2 === 1) await p.click(`.lc[data-i="${i}"]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough();
  check(await ev(() => __au.S.flags.crossDone && __au.cell(16, 9) === '='), 'salt bridge grown across the chasm');
  check(await t.travelExit(29, 9, 'factory'), 'crossed into the Gray Factory'); await t.talkThrough();
  // Grayout Eraser
  check(await t.use(12, 5), 'met the Grayout Eraser'); await t.talkThrough();
  for (let i = 1; i <= 3; i++) { await t.cmd('scan'); await t.sub(`Scan crate ${i}`); await t.settle(); }
  for (const n of [26, 29, 31]) { await t.cmd('act'); await p.click('#encSub button >> nth=0'); await t.pick(n); await t.settle(); }
  await t.talkThrough();
  check(await ev(() => __au.S.flags.eraserDone), 'Grayout Eraser defeated');
  // Drab: three systems
  check(await t.use(11, 2), 'reached the control room'); await t.choose('Let’s go!'); await t.talkThrough();
  await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('Correct the Scan Falsifier'); await t.sub('Carbon (an isotope'); await t.sub('magnesium ion'); await t.settle();
  check(await ev(() => __au.ENC.data.scan && __au.ENC.stampN === 2), 'Scan Falsifier repaired: one stamp lane off');
  await t.cmd('act'); await t.sub('Fix the Job Assigner'); await t.sub('Copper'); await t.sub('Rubber'); await t.settle();
  check(await ev(() => __au.ENC.data.jobs && __au.ENC.stampN === 1), 'Job Assigner repaired: second lane off');
  await t.cmd('build'); await p.waitForSelector('.lat');
  for (let i = 0; i < 16; i++) { const r = (i / 4) | 0, c = i % 4; await p.click((r + c) % 2 ? '.ion.cl' : '.ion.na'); await p.click(`.lc[data-i="${i}"]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1800);
  await p.click('#encCont'); await p.waitForTimeout(300);
  // reload in the middle of the victory scene
  await t.talkThrough(4);
  await t.reloadPick();
  const fin = await ev(() => ({ drab: __au.S.flags.drabDone, act1: __au.S.flags.act1Done, open: __au.cell(26, 14) === '.', badge: __au.S.cos.includes('act1'), friends: Object.keys(__au.S.friends).length, lums: __au.S.lums.slice() }));
  check(fin.drab && fin.act1 && fin.open && fin.badge, 'reload during Drab’s defeat scene keeps the win, the badge and the open drain pipe');
  check(fin.friends >= 13, `friends after Act I: ${fin.friends}`);
  check(['payne', 'mendeleev', 'daly', 'curie', 'meitner'].every(l => fin.lums.includes(l)), 'Element Underground cards: Payne, Mendeleev, Daly, Curie, Meitner');
  await t.shot('a1-factory-done');
  // hand the finished Act I save to the Act II test (made by real play, not by editing state)
  fs.writeFileSync(path.join(__dirname, 'fixtures/act1-complete.txt'), await ev(() => __au.makeSaveCode()));
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
