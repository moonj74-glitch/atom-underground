// The fifth Carbon Gate expedition (src/act3.js): a nerve cell from Mom's fingertip, after the ending. Played with the
// real UI: the beacon panel, the order cards, the choice buttons, walking down the axon and pressing A, the Journal, a
// reload. The #autest hook only reads state and moves the saved start spot.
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

  // ---- into Mom's fingertip
  check(await t.use(27, 11), 'walked to the expedition beacons');
  const marks = await ev(() => [...document.querySelectorAll('#panel .opt')].map(b => b.dataset.k + (/finished ✓/.test(b.textContent) ? '✓' : '')).join());
  check(marks === 'plant✓,bact✓,blood,muscle,nerve,cheek,yeast,pond,skin', `the beacons mark the expeditions already finished (${marks})`);
  await t.panelClick('[data-k=nerve]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'nerve' && d0.flags.nerveArrive === true && arrive.some(l => /^bro\|.*near her spine/.test(l)) && arrive.some(l => /^mom\|.*imagining it/.test(l)), 'the Shrink Drive arrives in the nerve cell that moves Mom’s radio-button finger (its cell body near her spine); saved');
  const pulse = await ev(() => { const A = __au.AREAS.nerve, xs = []; const c = { set fillStyle(v) { }, get fillStyle() { return ''; }, fillRect(x) { xs.push(Math.round(x)); } }; for (const ph of [0, 700, 1400, 2100]) A.fx(c, 2600 * 10 + ph, CAM.x, CAM.y, CAM.ox, CAM.oy); return new Set(xs.map(x => Math.round(x / 16))).size; });
  check(pulse >= 4, `the signal flashes from gap to gap down the axon (${pulse} different places)`);
  await t.shot('nerve-arrive');

  // ---- send a signal (potassium before sodium first)
  check(await t.use(7, 9), 'walked to the signal console in the cell body');
  for (const i of [0, 2, 1, 3, 4]) await p.click(`#panel .card2[data-i="${i}"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/Step 2 isn’t right yet\. First, sodium channels open/.test(await p.textContent('#panel .fb')), 'potassium before sodium is corrected: sodium rushes in first');
  for (const i of [1, 2, 3, 4]) await p.click(`#panel .card2[data-i="${i}"]`);
  await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.nerveOrderDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('nerveex'), `signal sent: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- down the axon to the gap (a wrong answer first)
  check(await t.use(24, 3), 'walked down the axon to the gap console');
  await p.click('#panel .opt:has-text("joined into one")'); await p.waitForTimeout(150);
  check(/muscle fiber’s membrane/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.nerveGapDone, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("Chemical messengers are released")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(d2.flags.nerveGapDone === true && d2.cos.includes('nerveex') && d2.tokens === tok0 + 15 && done.some(l => /Expedition complete/.test(l)), `answered: saved with the expedition badge in the same save (${d2.tokens} tokens)`);
  check(!d2.cos.includes('familytour') && !done.some(l => /all four/.test(l)), 'with only one family trip done, no family tour badge yet');
  // the family tour: with the other two trips' badges already earned, finishing a trip adds it in the same save
  await ev(() => { __au.S.cos = __au.S.cos.filter(c => c !== 'nerveex'); __au.S.cos.push('bloodex', 'muscleex', 'cheekex'); __au.S.flags.nerveGapDone = false; let lines = []; const o = window.say; window.say = (l, a) => { lines = lines.concat(l.map(x => Array.isArray(x) ? x[1] : x.text)); return o(l, a); }; tripGrant('nerve', 'nerveGapDone', 5, 'nerveGapReward'); window.say = o; });
  await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  const d2b = await disk();
  check(d2b.cos.includes('familytour') && d2b.cos.includes('nerveex') && await ev(() => expeditionsDone()) === 6, 'all four family trips: the “Family tour” badge, saved with the last trip’s badge; the Captain’s log counts 6 expeditions finished (the yeast cell, the paramecium and the skin aren’t family trips)');

  // ---- the rest of the cell
  check(await t.use(23, 10), 'walked to the information console'); const info = await heard();
  check(info.some(l => /myelin/.test(l)) && info.some(l => /about a meter/.test(l)) && info.some(l => /pump uses ATP/.test(l)), 'the information console: myelin, very long axons, and the pump between signals');
  check(await t.use(24, 6), 'walked to Sodium'); const na = await heard();
  check(na.length && /^Na\|.*rushing in/.test(na[0]), 'Sodium: “Every signal starts with ME rushing in!”');
  check(await t.use(24, 8), 'walked to Potassium'); const k = await heard();
  check(k.length && /^K\|.*flow out/.test(k[0]), 'Potassium: “right after Sodium rushes in, I flow out”');
  check(await t.use(23, 4), 'walked to a chemical messenger'); const m = await heard();
  check(m.length && /across the gap/.test(m[0]), 'a chemical messenger has a word too');
  check(await ev(() => CAMP_TALKS.find(c => c.id === 'ct28').when(__au.S.flags)), 'a campfire talk, “Pressing buttons”, opens up');

  // ---- the Journal, and a reload
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=nerve]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Nerve cell/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Nerve cell expedition/.test(document.querySelector('#panel').textContent) }; });
  check(j.atlas && j.pc > .9 && j.badge, 'the Journal: a Cell Atlas card, a postcard from Bro, and the badge');
  await ev(() => __au.closePanel(true));
  await t.reloadPick();
  check(await t.use(7, 9), 'signal console again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /NERVE SIGNAL/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'nerveex').length === 1, 'after a reload the console just reads back the answer; no second reward');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
