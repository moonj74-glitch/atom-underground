// The fourth Carbon Gate expedition (src/act3.js): a muscle fiber in Dad's forearm, after the ending. Played with the
// real UI: the beacon panel, the sort cards and bins, the choice buttons, walking and pressing A, the Journal, a reload.
// The #autest hook only reads state and moves the saved start spot.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  const id = await ev(() => __au.S.id);
  const disk = () => ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)), id);
  const heard = async () => { const out = []; for (let i = 0; i < 30 && await t.mode() === 'dialog'; i++) { const l = await ev(() => __au.DLG.cur && __au.DLG.cur.who + '|' + __au.DLG.cur.text); if (l && out[out.length - 1] !== l) out.push(l); await t.talkThrough(1); await p.waitForTimeout(60); } await t.talkThrough(); return out; };
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); s.pos = { map: 'gate', x: 26, y: 10, dir: 'right' }; localStorage.setItem(k, JSON.stringify(s)); }, id);
  await t.reloadPick();
  const tok0 = await ev(() => __au.S.tokens);

  // ---- into Dad's arm
  check(await t.use(27, 11), 'walked to the expedition beacons');
  await t.panelClick('[data-k=muscle]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'muscle' && d0.flags.muscleArrive === true && arrive.some(l => /^bro\|.*forearm/.test(l)) && arrive.some(l => /^mom\|.*don’t strum/.test(l)), 'the Shrink Drive arrives in a muscle fiber in Dad’s forearm (and Mom asks him not to strum); saved');
  await t.shot('muscle-arrive');
  const layout = await ev(() => { const bad = [], seen = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(k); seen[k] = 1; if (SOLID.has(GRID[e.y][e.x])) bad.push(e.id + ' on a wall'); }); return bad; });
  check(!layout.length, 'its characters stand on open floor, one to a tile' + (layout.length ? ': ' + layout.join(', ') : ''));

  // ---- muscle fiber, red blood cell, or both (one deliberately wrong first)
  check(await t.use(6, 5), 'walked to the comparison board');
  const sortIt = { a: 'muscle', b: 'muscle', c: 'muscle', d: 'rbc', e: 'both', f: 'both' };
  for (const [k, bin] of Object.entries(sortIt)) { await p.click(`.card2[data-id=${k}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/mature red blood cell that has no nucleus/.test(await p.textContent('#panel .fb')), '“no nucleus” put on the muscle fiber is corrected: it has many');
  await p.click('.card2[data-id=c]'); await p.click('.binh[data-b=rbc]'); await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.muscleSortDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('muscleex'), `sorted: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- what makes it squeeze (a wrong answer first)
  check(await t.use(17, 5), 'walked to the signal console');
  await p.click('#panel .opt:has-text("nuclei squeeze")'); await p.waitForTimeout(150);
  check(/DNA/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.muscleGoDone, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("Calcium ions are released")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(d2.flags.muscleGoDone === true && d2.cos.includes('muscleex') && d2.tokens === tok0 + 15 && done.some(l => /Expedition complete/.test(l)), `answered: saved with the expedition badge in the same save (${d2.tokens} tokens)`);

  // ---- the rest of the fiber
  check(await t.use(10, 9), 'walked to the information console'); const info = await heard();
  check(info.some(l => /slide past/.test(l)) && info.some(l => /centimeters long/.test(l)), 'the information console: sliding filaments, and how long one fiber can be');
  check(await t.use(14, 6), 'walked to Calcium'); const ca = await heard();
  check(ca.length && /^Ca\|.*when to squeeze/.test(ca[0]), 'Calcium is here: “My side job: telling muscles when to squeeze.”');
  check(await t.use(19, 9), 'walked to a myosin'); const my = await heard();
  check(my.length && /one ATP/.test(my[0]), 'a myosin: “Every pull costs one ATP.”');
  check(await ev(() => CAMP_TALKS.find(c => c.id === 'ct27').when(__au.S.flags)), 'a campfire talk, “Strong arm”, opens up');

  // ---- the Journal, and a reload
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=muscle]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Muscle fiber/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Muscle fiber expedition/.test(document.querySelector('#panel').textContent) }; });
  check(j.atlas && j.pc > .9 && j.badge, 'the Journal: a Cell Atlas card, a postcard from Mom, and the badge');
  await ev(() => __au.closePanel(true));
  await t.reloadPick();
  check(await t.use(6, 5), 'comparison board again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /MUSCLE OR BLOOD/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'muscleex').length === 1, 'after a reload the board just reads back the answer; no second reward');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
