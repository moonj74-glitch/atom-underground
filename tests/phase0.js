// Phase Zero from a brand-new game with real controls only: arrow keys to walk, A to talk, taps on panels and
// encounter buttons. Nothing is set through the test hook except reading state. At the end the save is written to
// tests/fixtures/phase0-fresh.txt so the Act I test can continue the same game (AU_FIXTURE=phase0-fresh.txt).
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=new]'); await p.fill('.nm', 'Captain'); await p.click('[data-k=go]'); await p.waitForTimeout(700);
  await t.choose('Quick recap'); await t.talkThrough();
  check(await ev(() => __au.S.flags.intro), 'new game: intro and recap');
  // Bro's stardust lesson
  check(await t.use(12, 5), 'walked to Bro'); await t.talkThrough();
  await t.panelClick('[data-k=show]');
  for (const k of ['bang', 'stars', 'merge']) await p.click(`.src[data-k=${k}]`);
  await p.click('[data-k=next]'); await p.waitForTimeout(100); await p.click('[data-k=next]'); await p.waitForTimeout(200);
  await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.stardust && __au.S.lums.includes('payne')), 'stardust lesson: Cecilia Payne card');
  // Hydrogen
  check(await t.use(11, 7), 'walked to Hydrogen'); await t.talkThrough();
  await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('Invite it along'); await t.cont(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => !!__au.S.friends.H), 'Hydrogen joined');
  // Shrink Drive pad
  await t.walkTo(7, 8, { talk: false }); await t.talkThrough(); await t.waitMode('dialog', 9000); await t.talkThrough();
  check((await t.where()).map === 'town', 'stepped on the pad: shrank down to Tag Town');
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  // Sodium in Tag Square
  check(await t.use(5, 11), 'walked to the tagged resident'); await t.talkThrough();
  await t.panelClick('[data-k=show]'); await p.fill('.pr', '11'); await p.$eval('.pr', e => e.dispatchEvent(new Event('input')));
  await p.click('[data-k=next]'); await p.click('[data-e="-1"]'); await p.click('[data-k=next]'); await p.click('[data-k=next]'); await p.waitForTimeout(300);
  await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('Check the element table'); await t.pick(11); await t.cont(); await t.closeCards(); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.naDone && !!__au.S.friends.Na && __au.S.lums.includes('mendeleev')), 'Sodium unmasked: Mendeleev card');
  // Carbon's conductor test
  check(await t.use(14, 4), 'walked to Carbon'); await t.talkThrough();
  await t.panelClick('[data-k=show]'); await p.click('[data-d=copper]'); await p.click('[data-k=next]'); await p.click('[data-k=next]'); await p.waitForTimeout(150);
  for (const s of ['rubber', 'glass', 'wood', 'graphite']) { await p.click(`.samp[data-s=${s}]`); await p.waitForTimeout(60); }
  await p.click('[data-k=done]'); await p.waitForTimeout(200); await t.talkThrough();
  check(await ev(() => __au.S.flags.carbonMet && __au.S.items.includes('graphite')), 'conductor test done; graphite in the kit');
  // Neon's theater
  check(await t.use(6, 4), 'walked to the theater'); await t.talkThrough();
  await p.click('.samp[data-s=rubber]'); await p.click('.samp[data-s=graphite]'); await p.waitForTimeout(1500); await t.talkThrough(); await t.closeCards(); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.theaterDone && !!__au.S.friends.Ne && !!__au.S.friends.C), 'theater lit: Neon and Carbon joined');
  // Bond Bench (water)
  check(await t.use(19, 19), 'walked to the Bond Bench'); await t.talkThrough(); await t.panelClick('[data-k=try]');
  await p.click('.tok[data-i="1"]'); await p.click('.slot[data-s=M]'); await p.click('.tok[data-i="0"]'); await p.click('.slot[data-s=L]'); await p.click('.tok[data-i="3"]'); await p.click('.slot[data-s=R]');
  await p.click('[data-k=check]'); await p.waitForTimeout(1500); await t.closeCards(); await t.talkThrough();
  check(await ev(() => __au.S.flags.benchDone && __au.S.lums.includes('daly')), 'water model built: Marie Maynard Daly card');
  // Oxygen (optional, but taken here)
  check(await t.use(26, 11), 'walked to Oxygen'); await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => !!__au.S.friends.O), 'Oxygen joined');
  // Chlorine
  check(await t.use(26, 5), 'walked to the calm-tagged resident'); await t.talkThrough();
  await t.cmd('scan'); await t.settle();
  await t.cmd('act'); await t.sub('Check the element table'); await t.pick(17); await t.cont(); await t.finish();
  check(await ev(() => __au.S.flags.clDone && !!__au.S.friends.Cl), 'Chlorine identified');
  // Director Drab's outpost
  check(await t.use(26, 4), 'walked to the factory gate'); await t.choose('Let’s go!'); await t.talkThrough();
  await t.cmd('scan'); await t.sub('Scan Resident A'); await t.settle();
  await t.cmd('act'); await t.sub('Identify Resident A'); await t.pick(8); await t.settle();
  await t.cmd('act'); await t.sub('Identify Resident B'); await t.pick(6); await t.settle();
  await t.cmd('kit'); await t.sub('rubber'); await t.settle();
  await t.cmd('build'); await p.waitForTimeout(150); await p.click('.samp[data-s=graphite]'); await p.waitForTimeout(1700); await t.talkThrough();
  await t.closeCards(); await t.talkThrough();
  const s = await ev(() => ({ boss: __au.S.flags.bossDone, friends: Object.keys(__au.S.friends).length, obj: document.querySelector('#objective').textContent }));
  check(s.boss && s.friends === 6, `Phase Zero finished with ${s.friends} friends; next: ${s.obj}`);
  check(/freight lift/.test(s.obj), 'the objective points on to Act I, not to “mission complete”');
  fs.writeFileSync(path.join(__dirname, 'fixtures/phase0-fresh.txt'), await ev(() => __au.makeSaveCode()));
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
