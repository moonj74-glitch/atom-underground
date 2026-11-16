// The "A" bubble (src/play.js facedThing / drawFacePrompt): shown over someone or something the Captain faces that
// does something on A, never over plain walls or scenery, and not while walking or in a dialog. Real arrow keys turn
// and walk; the #autest hook only reads facedThing() and state. Start: tests/fixtures/auv43-act3-exported.txt (bacterium).
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', fs.readFileSync(path.join(__dirname, 'fixtures/auv43-act3-exported.txt'), 'utf8').trim());
  await p.click('[data-k=chk]'); await p.click('.preview [data-k=new]');
  for (let i = 0; i < 6 && await t.mode() !== 'world'; i++) { await t.talkThrough(); await p.waitForTimeout(300); }
  const turn = async d => { const k = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[d]; await p.keyboard.down(k); await p.waitForTimeout(60); await p.keyboard.up(k); await p.waitForTimeout(400); };
  const faced = () => ev(() => __au.facedThing());
  const at = async (x, y, d) => { await t.walkTo(x, y); await turn(d); return faced(); };
  let f = await at(10, 6, 'right'); check(f && f.x === 11 && f.y === 6, 'a sign gets the bubble');
  f = await at(5, 5, 'up'); check(f && f.x === 5 && f.y === 4, 'a console gets the bubble');
  f = await at(3, 9, 'left'); check(f && f.x === 2 && f.y === 9, 'the campfire gets the bubble');
  f = await at(1, 1, 'up'); check(f === null, 'a plain wall gets no bubble');
  f = await at(3, 3, 'up'); check(f === null, 'scenery with only a line (ribosomes) gets no bubble');
  await t.walkTo(14, 6); await turn('down');
  const fr = await faced();
  check(fr && fr.x === 14 && fr.y === 7, 'a friend gets the bubble');
  // the bubble disappears while walking and during the conversation it opens
  await p.keyboard.down('ArrowLeft'); let moving = null;
  for (let i = 0; i < 20; i++) { await p.waitForTimeout(15); const w = await t.where(); if (w.moving) { moving = await faced(); break; } }
  await p.keyboard.up('ArrowLeft'); await t.waitWorld(); await p.waitForTimeout(300);
  check(moving === null, 'no bubble while walking');
  await t.walkTo(10, 6); await turn('right'); await p.keyboard.press('z'); await p.waitForTimeout(200);
  check(await t.mode() === 'dialog' && await faced() === null, 'pressing A opens the sign, and the bubble hides during the dialog');
  await t.talkThrough();
  check(!!(await faced()), 'the bubble comes back after the dialog');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
