// The eighth Carbon Gate expedition (src/act3.js): a paramecium in a drop of Dad's rain-barrel water, after the ending.
// Played with the real UI: the beacon panel, the sort cards and bins, the choice buttons, walking and pressing A, the
// Journal, a reload. The #autest hook only reads state and moves the saved start spot.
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
  const talkBefore = await ev(() => CAMP_TALKS.find(c => c.id === 'ct31').when(__au.S.flags));

  // ---- the eighth beacon
  check(await t.use(27, 11), 'walked to the expedition beacons');
  const opts = await ev(() => [...document.querySelectorAll('#panel .opt')].map(b => b.dataset.k).join());
  check(opts.startsWith('plant,bact,blood,muscle,nerve,cheek,yeast,pond'), `a beacon for a paramecium from Dad’s rain barrel (${opts})`);
  const fits = await ev(() => { const b = document.querySelector('#panel .opt[data-k=pond]'), r = b.getBoundingClientRect(), pr = document.querySelector('#panel').getBoundingClientRect(); return r.width > 0 && r.left >= pr.left - 1 && r.right <= pr.right + 1; });
  check(fits, 'its button fits the panel');
  await t.panelClick('[data-k=pond]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'pond' && d0.flags.pondArrive === true && arrive.some(l => /^dad\|.*rain barrel/.test(l)) && arrive.some(l => /^bro\|.*protist/.test(l)), 'the Shrink Drive arrives in a paramecium from Dad’s rain barrel (Dad and Bro explain); saved');
  check(/board/.test(await p.textContent('#objective')), 'objective: ' + await p.textContent('#objective'));
  check(!talkBefore && await ev(() => !CAMP_TALKS.find(c => c.id === 'ct31').when(__au.S.flags)), 'the “The rain barrel” campfire talk waits for the finished trip (it gives away the pump answer)');
  const ring = await ev(() => { const g = GRID; let water = 0; for (let x = 0; x < MAPW; x++) { if (g[0][x] === 'w') water++; if (g[MAPH - 1][x] === 'w') water++; } return { water, groove: g[11].includes('l'), gap: g[6][0] === '>' && g[6][1] === '.' }; });
  check(ring.water === 60 && ring.groove && ring.gap, 'pond water all round the cell, an oral groove in its side, and a gap in its outer layer by the exit');
  const hairs = await ev(() => { const c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'); const shot = (ch, x, y) => { g.clearRect(0, 0, 16, 16); drawTile(g, ch, x, y, 0, 0, 'pond', 0, cell(x, y + 1)); return g.getImageData(0, 0, 16, 16).data; }; const lit = d => { let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] > 230 && d[i + 2] > 220) n++; return n; }; return { water: lit(shot('w', 10, 0)), inside: lit(shot('.', 10, 2)) }; });
  check(hairs.water > 4 && hairs.inside === 0, `the cilia wave out into the pond water, not into the cell (${JSON.stringify(hairs)})`);
  await t.shot('pond-arrive');
  const layout = await ev(() => { const bad = [], seen = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(k); seen[k] = 1; if (SOLID.has(GRID[e.y][e.x])) bad.push(e.id + ' on a wall'); }); return bad; });
  check(!layout.length, 'its characters stand on open floor, one to a tile' + (layout.length ? ': ' + layout.join(', ') : ''));
  // the contractile vacuoles fill and squeeze (they look different a second later), and stay still with Reduce motion
  const pump = await ev(() => { const c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'); const shot = t => { g.clearRect(0, 0, 16, 16); drawTile(g, 'A', 4, 2, 0, 0, 'pond', t, '.'); return c.toDataURL(); };
    const a = shot(0), b = shot(1300); __au.S.set.reduced = true; const r1 = shot(0), r2 = shot(1300); __au.S.set.reduced = false; return { moves: a !== b, still: r1 === r2 }; });
  check(pump.moves && pump.still, 'a contractile vacuole swells and squeezes as time passes, and holds still with Reduce motion');

  // ---- what each part is for (cilia deliberately wrong first)
  check(await t.use(5, 4), 'walked to the board');
  const sortIt = { a: 'water', b: 'food', c: 'food', d: 'water', e: 'water', f: 'dna', g: 'dna' };
  for (const [k, bin] of Object.entries(sortIt)) { await p.click(`.card2[data-id=${k}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/sweep food into the oral groove/.test(await p.textContent('#panel .fb')), '“cilia: pumping water” is corrected: cilia sweep food in (and row it along)');
  await p.click('.card2[data-id=a]'); await p.click('.binh[data-b=food]'); await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.pondSortDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('pondex'), `sorted: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- why it keeps pumping (a wrong answer first)
  check(await t.use(23, 4), 'walked to the pump console');
  await p.click('#panel .opt:has-text("like a jet")'); await p.waitForTimeout(150);
  check(/cilia/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.pondPumpDone, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("keeps seeping in")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(await ev(() => CAMP_TALKS.find(c => c.id === 'ct31').when(__au.S.flags, __au.S) && /named our paramecium Pamela/.test(CAMP_TALKS.find(c => c.id === 'ct31').lines[0][1])), 'once the trip is finished, “The rain barrel” opens up, and Dad says who Pamela is');
  check(d2.flags.pondPumpDone === true && d2.cos.includes('pondex') && d2.tokens === tok0 + 15 && done.some(l => /^mom\|Expedition complete/.test(l)) && !d2.cos.includes('familytour'), `answered: saved with the expedition badge in the same save (${d2.tokens} tokens); Mom: expedition complete; not a family trip`);

  // ---- the rest of the cell
  check(await t.use(16, 10), 'walked to the information console'); const info = await heard();
  check(info.some(l => /quarter of a millimeter/.test(l)) && info.some(l => /protist/.test(l)) && info.some(l => /cilia beat in waves/.test(l)) && info.some(l => /splits across the middle/.test(l)), 'the information console: size, a protist, cilia for rowing and feeding, splitting in two');
  check(await t.use(11, 10), 'walked to the bacterium'); const b = await heard();
  check(b.length && /swept in through the oral groove/.test(b[0]), 'a bacterium from the rain barrel, swept in through the oral groove, waiting for a food vacuole');
  check(await t.use(9, 9), 'walked to Oxygen'); const o = await heard();
  check(o.length && /^O\|.*two hydrogen atoms/.test(o[0]), 'Oxygen: “Every water molecule that seeps in is one of me and two hydrogen atoms”');
  const lines = await ev(() => 'WASOzwl'.split('').every(ch => typeof AREAS.pond.tiles[ch] === 'function'));
  check(lines, 'the outer layer, the contractile and food vacuoles, both nuclei, the pond water and the oral groove each have a line');
  check(await ev(e0 => JSON.stringify(EXPLORER) === e0, explorer0), 'the Cell explorer badge rules are unchanged');

  // ---- the Journal and travel
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=pond]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Paramecium/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Paramecium expedition/.test(document.querySelector('#panel').textContent), note: [...document.querySelectorAll('#panel details summary')].some(s => /^Paramecium/.test(s.textContent)) }; });
  check(j.atlas && j.pc > .9 && j.badge && j.note, 'the Journal: a Cell Atlas card, a postcard from Dad, the badge, and a note on where the level simplifies');
  await ev(() => __au.closePanel(true));
  check(await ev(() => travelSpots().some(s => s.map === 'pond') && TRIP_IDS.includes('pond')), 'campfire and pad travel include the paramecium; the Journal counts it as an expedition');

  // ---- after a reload: done stays done, no second reward
  await t.reloadPick();
  check(await t.use(5, 4), 'the board again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /WHAT IS EACH PART FOR/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'pondex').length === 1, 'after a reload the board just reads back the answer; no second reward');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
