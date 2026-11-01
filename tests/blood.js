// The third Carbon Gate expedition (src/act3.js): a human red blood cell, after the ending. Played with the real UI:
// loading the finished campaign's Save Code, walking and pressing A, the beacon panel, the sort cards and bins, the
// choice buttons, the Journal, a reload. The #autest hook only reads state and moves the saved start spot.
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
  const tok0 = await ev(() => __au.S.tokens), explorer0 = await ev(() => JSON.stringify(EXPLORER));
  const talkBefore = await ev(() => CAMP_TALKS.find(c => c.id === 'ct26').when(__au.S.flags));

  // ---- the beacons offer a third trip
  check(await t.use(27, 11), 'walked to the expedition beacons');
  const opts = await ev(() => [...document.querySelectorAll('#panel .opt')].map(b => b.dataset.k).join());
  check(opts === 'plant,bact,blood,muscle,nerve,cheek,yeast,pond,skin', `nine beacons: a plant cell, a bacterium, a red blood cell, a muscle fiber, a nerve cell, a cheek cell, a yeast cell, a paramecium and the Captain’s skin (${opts})`);
  await t.panelClick('[data-k=blood]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'blood' && d0.flags.bloodArrive === true && arrive.some(l => /^bro\|.*guitar string/.test(l)) && arrive.some(l => /^dad\|.*Totally fine/.test(l)), 'the Shrink Drive arrives in a red blood cell from Dad’s finger (Bro and Dad explain); saved');
  check(/checklist/.test(await p.textContent('#objective')), 'objective: ' + await p.textContent('#objective'));
  check(!talkBefore && await ev(() => CAMP_TALKS.find(c => c.id === 'ct26').when(__au.S.flags)), 'a campfire talk about Dad’s finger opens up once the expedition is reached');
  await t.shot('blood-arrive');

  // ---- what a mature red blood cell keeps (DNA deliberately wrong first)
  check(await t.use(5, 4), 'walked to the checklist console');
  const sortIt = { a: 'yes', b: 'yes', c: 'no', d: 'no', e: 'yes', f: 'no' };
  for (const [k, bin] of Object.entries(sortIt)) { await p.click(`.card2[data-id=${k}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/no DNA at all/.test(await p.textContent('#panel .fb')), '“it keeps its DNA” is corrected: no nucleus and no mitochondria means no DNA (unlike a bacterium)');
  await p.click('.card2[data-id=e]'); await p.click('.binh[data-b=no]'); await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.bloodSortDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('bloodex'), `sorted: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- where the oxygen goes (a wrong answer first)
  check(await t.use(18, 4), 'walked to the oxygen console');
  await p.click('#panel .opt:has-text("makes its own oxygen")'); await p.waitForTimeout(150);
  check(/don’t make oxygen/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.bloodO2Done, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("in the lungs and drops it off")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(d2.flags.bloodO2Done === true && d2.cos.includes('bloodex') && d2.tokens === tok0 + 15 && done.some(l => /Expedition complete/.test(l)), `answered: saved with the expedition badge in the same save (${d2.tokens} tokens); Mom: expedition complete`);

  // ---- the rest of the cell
  check(await t.use(10, 9), 'walked to the information console'); const info = await heard();
  check(info.some(l => /7 to 8 micrometers/.test(l)) && info.some(l => /heme/.test(l)) && info.some(l => /can’t divide or make new proteins/.test(l)), 'the information console: size and shape, why blood is red, and why it can’t divide or make proteins');
  check(await t.use(8, 5), 'walked to Iron'); const fe = await heard();
  check(fe.length && /^Fe\|.*four of me/.test(fe[0]), 'Iron is here: “Every hemoglobin has four of me”');
  check(await t.use(14, 9), 'walked to a hemoglobin'); const hb = await heard();
  check(hb.length && /hemoglobin/i.test(hb[0]), 'a hemoglobin has a word too');
  check(await ev(e0 => JSON.stringify(EXPLORER) === e0, explorer0), 'the Cell explorer badge rules are unchanged (still the plant cell and the bacterium)');

  // ---- the Journal and travel
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=blood]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Red blood cell/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Red blood cell expedition/.test(document.querySelector('#panel').textContent) }; });
  check(j.atlas && j.pc > .9 && j.badge, 'the Journal: a Cell Atlas card, a postcard from Dad, and the badge');
  check(await ev(() => [...document.querySelectorAll('#panel details summary')].map(s => s.textContent).filter(t => /Red blood cells|Muscle fibers|Nerve signals|Map sizes/.test(t)).length === 4), 'the Journal’s “How this game models science” says where the new levels simplify');
  check(await ev(() => ATLAS.some(a => /almost every kind of cell/.test(a.where)) && !ATLAS.some(a => /: every kind of cell/.test(a.where)) && ATLAS.some(a => a.flag === 'bloodSortDone' && /no ribosomes/.test(a.desc))), 'the Cell Atlas no longer says every kind of cell has ribosomes; the red blood cell card says it has none');
  await ev(() => __au.closePanel(true));
  check(await ev(() => travelSpots().some(s => s.map === 'blood')), 'campfire and pad travel now include the red blood cell');

  // ---- after a reload: done stays done, no second reward
  await t.reloadPick();
  check(await t.use(5, 4), 'checklist console again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /CHECKLIST/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'bloodex').length === 1, 'after a reload the console just reads back the answer; no second reward');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
