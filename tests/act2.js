// Act II end to end: continue the Act I save made by tests/act1.js (real play) through the Reaction Wastes
// and Baron Von Smog, with real controls. Deliberate mistakes are made at most stations to check the feedback.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act1-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  check(await ev(() => __au.S.pos.map === 'factory' && __au.S.flags.act1Done), 'Act I save continues in the Gray Factory');
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  const tok0 = await ev(() => __au.S.tokens);
  // down the drain pipe
  check(await t.travelExit(27, 14, 'marsh'), 'down the drain pipe to Muddle Marsh'); await t.talkThrough();
  // Muck Monster: separate a mixture
  check(await t.use(18, 7), 'reached the Muck Monster'); await t.talkThrough();
  await t.cmd('kit'); await t.sub('Sand filter'); await p.waitForTimeout(100);
  check(/Skim the oil off first/.test(await p.textContent('#encMsg')), 'filtering before skimming explains the oil clogs the filter');
  await t.settle();
  await t.cmd('kit'); await t.sub('One big filter'); await p.waitForTimeout(100);
  check(/no single filter/i.test(await p.textContent('#encMsg')), 'Smog’s universal filter is rejected: no single filter for every mess');
  await t.settle();
  for (const tool of ['Skimmer', 'Magnet', 'Sand filter']) { await t.cmd('kit'); await t.sub(tool); await t.settle(); }
  await t.cmd('scan'); await p.waitForTimeout(100);
  check(/dissolved/.test(await p.textContent('#encMsg')), 'scanning the clear water shows the salt is still dissolved in it');
  await t.settle();
  await t.cmd('kit'); await t.sub('Evaporator'); await t.cont(); await t.settle(); await t.talkThrough();
  check(await ev(() => __au.S.flags.muckDone && __au.S.lessons.includes('mixtures')), 'Muck Monster separated: mixtures learned');
  // Change Checker
  check(await t.use(10, 7), 'reached the Change Checker'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  const ch = { a: 'phys', b: 'phys', c: 'chem', d: 'phys', e: 'chem', f: 'chem', g: 'chem', h: 'chem' }; // c (boiling) deliberately wrong
  for (const [id, bin] of Object.entries(ch)) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/same substance/.test(await p.textContent('#panel .fb')), 'boiling in the chemical column is explained as the same substance: ' + await p.textContent('#panel .fb'));
  await p.click('.card2[data-id=c]'); await p.click('.binh[data-b=phys]');
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.marshDone && !!__au.S.friends.S), 'marsh cleaned: Sulfur joined, east path open');
  check(await t.travelExit(29, 13, 'works'), 'east to the Rearrangement Works'); await t.talkThrough();
  // Reactor Log: balancing
  check(await t.use(10, 3), 'reached the Reactor Log inside the pipe loop'); await t.talkThrough(); await t.panelClick('[data-k=show]'); await t.panelClick('[data-k=next]');
  await p.click('[data-k=check]'); await p.waitForTimeout(100);
  check(/O has 2 on the left and 1 on the right/.test(await p.textContent('#panel .fb')), 'unbalanced H₂ + O₂ → H₂O names the oxygen mismatch');
  for (const i of [0, 0, 0, 1, 2, 2, 2]) await p.click(`.stp button[data-i="${i}"][data-d="1"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(100);
  check(/smallest whole numbers/.test(await p.textContent('#panel .fb')), '4 H₂ + 2 O₂ → 4 H₂O balances but asks for smallest whole numbers');
  for (const i of [0, 0, 1, 2, 2]) await p.click(`.stp button[data-i="${i}"][data-d="-1"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1800); await t.closeCards();
  await p.waitForSelector('#panel.on .stp'); for (const i of [1, 3]) await p.click(`.stp button[data-i="${i}"][data-d="1"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1800); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.balanceDone && __au.S.lums.includes('lavoisier')), 'reactor log balanced; the Lavoisiers’ card unlocked');
  // Energy Ledger
  check(await t.use(21, 7), 'reached the Energy Ledger'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  for (const [id, bin] of Object.entries({ a: 'in', b: 'in', c: 'out', d: 'out' })) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1600);
  await p.click('#panel .opt:has-text("out of nothing")'); await p.waitForTimeout(100);
  check(/can’t be made from nothing/.test(await p.textContent('#panel .fb')), '“energy from nothing” is corrected');
  await p.click('#panel .opt:has-text("Forming the new bonds")'); await p.waitForTimeout(1700); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.energyDone), 'energy ledger fixed');
  // Julian (optional card)
  check(await t.use(5, 9), 'reached the soybean bench'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.lums.includes('julian')), 'Percy Julian card unlocked');
  // Catalyst Lab with Platinum
  check(await t.use(24, 8), 'talked to Platinum at the Catalyst Lab'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  for (const i of [0, 2]) await p.click(`.stp button[data-i="${i}"][data-d="1"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1800);
  await p.click('#panel .opt:has-text("None")'); await p.waitForTimeout(100);
  check(/isn’t used up/.test(await p.textContent('#panel .fb')), '“the catalyst gets used up” is corrected');
  await p.click('#panel .opt:has-text("About 1 gram")'); await p.waitForTimeout(1700); await t.closeCards(); await t.talkThrough(); await t.talkThrough();
  check(await ev(() => __au.S.flags.worksDone && !!__au.S.friends.Pt), 'catalyst test done: Platinum joined, east gate open');
  check(await t.travelExit(29, 13, 'springs'), 'east to Acid Springs'); await t.talkThrough();
  // Neutralizer refuses before testing
  check(await t.use(12, 10), 'reached the Neutralizer'); const msg = await t.talkThrough();
  check(!(await ev(() => __au.S.flags.neutralDone)), 'Neutralizer waits until the samples are tested');
  // Indicator station
  check(await t.use(11, 5), 'reached the testing station'); await t.talkThrough(); await t.panelClick('[data-k=try]'); await p.waitForTimeout(400);
  for (const [id, bin] of Object.entries({ a: 'acid', b: 'acid', c: 'neu', d: 'neu', e: 'base', f: 'base' })) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/pH 4.5/.test(await p.textContent('#panel .fb')), 'acid rain at pH 4.5 placed as neutral is explained by its reading');
  await p.click('.card2[data-id=c]'); await p.click('.binh[data-b=acid]');
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.talkThrough();
  check(await ev(() => __au.S.flags.indicatorDone && __au.S.items.includes('indicator')), 'samples tested; cabbage indicator in the kit');
  // Neutralizer with Calcium
  check(await t.use(21, 12), 'talked to Calcium'); await t.talkThrough(); await p.waitForTimeout(400);
  await p.waitForSelector('#panel.on [data-k=add]');
  for (let i = 0; i < 6; i++) await p.click('[data-k=add]');
  await p.click('#panel [data-k=done]'); await p.waitForTimeout(100);
  check(/slightly basic/.test(await p.textContent('#panel .fb')), 'overshooting past neutral is caught: ' + await p.textContent('#panel .fb'));
  await p.click('[data-k=reset]'); for (let i = 0; i < 2; i++) await p.click('[data-k=add]');
  await p.click('#panel [data-k=done]'); await p.waitForTimeout(100);
  check(/still acidic/.test(await p.textContent('#panel .fb')), 'stopping early is caught as still acidic');
  for (let i = 0; i < 2; i++) await p.click('[data-k=add]');
  await p.click('#panel [data-k=done]'); await p.waitForTimeout(1500);
  await p.click('#panel .opt:has-text("Yes")'); await p.waitForTimeout(100);
  check(/metals|germs/.test(await p.textContent('#panel .fb')), '“neutral means safe to drink” is rejected');
  await p.click('#panel .opt:has-text("No")'); await p.waitForTimeout(1700); await t.closeCards(); await t.talkThrough(); await t.talkThrough();
  check(await ev(() => __au.S.flags.springsDone && !!__au.S.friends.Ca && __au.S.items.includes('limestone')), 'runoff neutralized: Calcium joined, limestone in the kit');
  check(await t.use(26, 8), 'visited the field clinic'); await t.talkThrough(); await t.closeCards();
  check(await ev(() => __au.S.lums.includes('ball')), 'Alice Ball card unlocked');
  check(await t.travelExit(29, 13, 'refinery'), 'east to Smog’s Refinery'); await t.talkThrough();
  // Smog's door is locked until the monitor is read
  check(await t.use(26, 2), 'tried Smog’s control room'); await t.talkThrough();
  check(await t.mode() === 'world', 'control room stays locked before reading the air monitor');
  check(await t.use(15, 8), 'reached the air monitor'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  for (const [id, bin] of Object.entries({ a: 'oz', b: 'oz', c: 'pm', d: 'pm', e: 'ar', f: 'ar' })) { await p.click(`.card2[data-id=${id}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(1600); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.monitorDone && __au.S.lums.includes('molina')), 'air monitor read: three pollution types; Mario Molina card');
  // Baron Von Smog
  check(await t.use(26, 2), 'entered the control room'); await t.choose('Let’s go!'); await t.talkThrough();
  await t.cmd('act'); await t.sub('Diagnose Stack A'); await p.waitForTimeout(100);
  check(/evidence first/.test(await p.textContent('#encMsg')), 'diagnosing before scanning asks for evidence');
  await t.settle(); await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('Diagnose Stack B'); await t.sub('Ground-level ozone'); await p.waitForTimeout(100);
  check(/isn’t blown out of a stack/.test(await p.textContent('#encMsg')), 'calling a stack “ozone smog” explains ozone forms later in sunlight');
  await t.settle();
  for (const [s, d] of [['Stack A', 'Particle pollution'], ['Stack B', 'Acid-rain gas'], ['Pipe C', 'Acidic, metal-laden']]) { await t.cmd('act'); await t.sub('Diagnose ' + s); await t.sub(d); await t.settle(); }
  check(await ev(() => __au.ENC.data.phase === 1), 'phase 1 (diagnosis) complete');
  await t.cmd('kit'); await t.sub('Treat Stack B'); await t.sub('Universal Mega-Filter'); await p.waitForTimeout(100);
  check(/pass right through/.test(await p.textContent('#encMsg')), 'the Universal Mega-Filter fails on a gas');
  await t.settle();
  await t.cmd('build'); await p.waitForSelector('#panel.on .stp'); await p.click('.stp button[data-i="1"][data-d="1"]'); await p.click('[data-k=check]'); await p.waitForTimeout(1900); await t.settle();
  check(await ev(() => __au.ENC.data.tuned && __au.MODE === 'enc'), 'optional scrubber balancing (CaCO₃ + 2 HCl) returns to the encounter');
  for (const [s, f] of [['Stack A', 'Particle filter'], ['Stack B', 'Limestone scrubber'], ['Pipe C', 'Neutralize, remove metals']]) { await t.cmd('kit'); await t.sub('Treat ' + s); await t.sub(f); await t.settle(); }
  check(await ev(() => __au.ENC.data.phase === 2), 'phase 2 (treatment) complete');
  await t.cmd('act'); await t.sub('taller smokestacks'); await p.waitForTimeout(100);
  check(/source/.test(await p.textContent('#encMsg')), 'taller stacks are rejected: stop pollution at the source');
  await t.settle();
  for (const v of [1, 2]) { await t.cmd('act'); await t.sub('Close release valve ' + v); await t.settle(); }
  await t.cmd('act'); await t.sub('Close release valve 3'); await t.cont(); await p.waitForTimeout(300);
  await t.talkThrough(3);
  await t.reloadPick();
  const fin = await ev(() => ({ smog: __au.S.flags.smogDone, act2: __au.S.flags.act2Done, badge: __au.S.cos.includes('act2'), open: __au.cell(28, 13) === '.', map: __au.S.pos.map, friends: Object.keys(__au.S.friends), lums: __au.S.lums.slice(), tok: __au.S.tokens, lessons: __au.S.lessons.slice() }));
  check(fin.smog && fin.act2 && fin.badge && fin.open && fin.map === 'refinery', 'reload during Smog’s defeat scene keeps the win, the badge and the open exit');
  check(['lavoisier', 'julian', 'ball', 'molina'].every(l => fin.lums.includes(l)), 'Reaction Wastes cards: the Lavoisiers, Julian, Ball, Molina');
  check(['mixtures', 'changes', 'balancing', 'acids', 'pollution'].every(l => fin.lessons.includes(l)), 'Act II lessons recorded for review');
  check(['S', 'Pt', 'Ca'].every(k => fin.friends.includes(k)), `friends after Act II: ${fin.friends.length}; tokens ${tok0} → ${fin.tok}`);
  // the recovered marsh looks different now
  await t.shot('a2-refinery-done');
  fs.writeFileSync(path.join(__dirname, 'fixtures/act2-complete.txt'), await ev(() => __au.makeSaveCode()));
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
