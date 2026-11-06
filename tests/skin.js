// The ninth Carbon Gate expedition (src/act3.js): the Captain's own skin, bottom layer to top, after the ending. Played
// with the real UI: the beacon panel, the order cards, the choice buttons, walking and pressing A, the Journal, the
// trophy wall, a reload. The #autest hook only reads state and moves the saved start spot.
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
  const talkBefore = await ev(() => CAMP_TALKS.find(c => c.id === 'ct32').when(__au.S.flags, __au.S));

  // ---- the ninth beacon
  check(await t.use(27, 11), 'walked to the expedition beacons');
  const opts = await ev(() => [...document.querySelectorAll('#panel .opt')].map(b => b.dataset.k).join());
  check(opts === 'plant,bact,blood,muscle,nerve,cheek,yeast,pond,skin', `nine beacons, the last the Captain’s own skin (${opts})`);
  await t.panelClick('[data-k=skin]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'skin' && d0.flags.skinArrive === true && arrive.some(l => /^bro\|.*(except the Captain’s|the Captain’s turn)/.test(l)) && arrive.some(l => /^mom\|.*back of the Captain’s hand/.test(l)), 'the Shrink Drive arrives in the Captain’s own skin (Bro: the Captain’s turn); saved');
  check(/console/.test(await p.textContent('#objective')), 'objective: ' + await p.textContent('#objective'));
  check(!talkBefore && await ev(() => !CAMP_TALKS.find(c => c.id === 'ct32').when(__au.S.flags)), 'the “Sunscreen” campfire talk waits for the finished trip');
  await t.shot('skin-arrive');
  const layout = await ev(() => { const bad = [], seen = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(k); seen[k] = 1; if (SOLID.has(GRID[e.y][e.x])) bad.push(e.id + ' on a wall'); }); return bad; });
  check(!layout.length, 'its characters stand on open floor, one to a tile' + (layout.length ? ': ' + layout.join(', ') : ''));

  // ---- the life of a skin cell (two steps swapped first)
  check(await t.use(13, 2), 'walked to the console under the flat cells');
  const wrong = [0, 2, 1, 3, 4];
  for (const i of wrong) await p.click(`#panel .card2[data-i="${i}"]`);
  await p.click('#panel [data-k=check]'); await p.waitForTimeout(150);
  check(/Step 2 isn’t right yet/.test(await p.textContent('#panel .fb')) && /pushed upward/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.skinOrderDone, 'filling with keratin before being pushed up is caught at step 2, with a reason; nothing saved');
  await p.click('#panel [data-k=reset]');
  for (const i of [0, 1, 2, 3, 4]) await p.click(`#panel .card2[data-i="${i}"]`);
  await p.click('#panel [data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.skinOrderDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('skinex'), `in order: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- the umbrella (a wrong answer first)
  check(await t.use(12, 10), 'walked to the console by the melanocyte');
  await p.click('#panel .opt:has-text("saving for later")'); await p.waitForTimeout(150);
  check(/pigment/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.skinSunDone, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("umbrella")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(d2.flags.skinSunDone === true && d2.cos.includes('skinex') && d2.tokens === tok0 + 15 && done.some(l => /^mom\|Expedition complete/.test(l)) && done.some(l => /^bro\|.*family collage/.test(l)) && done.some(l => /^bro\|.*Finish the family trips/.test(l)) === !d2.cos.includes('familytour'), `answered: saved with the badge in the same save (${d2.tokens} tokens); Bro on the family collage, true to whether the family tour is done`);
  check(await ev(() => CAMP_TALKS.find(c => c.id === 'ct32').when(__au.S.flags, __au.S)), 'now the “Sunscreen” campfire talk opens up');

  // ---- the rest of the skin
  check(await t.use(23, 10), 'walked to the information console'); const info = await heard();
  check(info.some(l => /every few weeks/.test(l)) && info.some(l => /tens of thousands/.test(l)) && info.some(l => /melanocytes/.test(l)), 'the information console: renewed every few weeks, tens of thousands shed a minute, melanocytes hand out melanin');
  check(await t.use(2, 1), 'walked to the flat cell at the top'); const dc = await heard();
  check(dc.length && /flake off/.test(dc[0]), 'a flat, dead cell at the top: “Any day now, I’ll flake off”');
  check(await t.use(9, 7), 'walked to the melanin granule'); const mg = await heard();
  check(mg.length && /umbrella/.test(mg[0]), 'a melanin granule: “I’m a tiny umbrella”');
  check(await t.use(20, 5), 'walked to Sulfur'); const s5 = await heard();
  check(s5.length && /^S\|.*keratin/i.test(s5[0]), 'Sulfur: keratin gets some of its toughness from bonds between sulfur atoms');
  check(await ev(() => '123459'.split('').every(ch => typeof AREAS.skin.tiles[ch] === 'function')), 'the flat cells, the cells on their way up, the bottom layer, the melanocyte and the base each have a line');
  check(await ev(e0 => JSON.stringify(EXPLORER) === e0, explorer0), 'the Cell explorer badge rules are unchanged');
  // the family collage on the station's trophy wall adds the Captain once this trip is done
  const wall = await ev(() => { const keep = __au.S.cos.slice(); if (!__au.S.cos.includes('familytour')) __au.S.cos.push('familytour'); const a = SIGNS.station['9,0'](); __au.S.cos = __au.S.cos.filter(c => c !== 'skinex'); const b = SIGNS.station['9,0'](); __au.S.cos = keep; return { a, b }; });
  check(/the Captain’s skin/.test(wall.a) && /whole crew/.test(wall.a) && !/Captain/.test(wall.b), 'the trophy wall’s family collage names the Captain once this trip is done');

  // ---- the Journal and travel
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=skin]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Skin cells/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Skin expedition/.test(document.querySelector('#panel').textContent), note: [...document.querySelectorAll('#panel details summary')].some(s => /^Skin/.test(s.textContent)) }; });
  check(j.atlas && j.pc > .9 && j.badge && j.note, 'the Journal: a Cell Atlas card, a postcard from Bro, the badge, and a note on where the level simplifies');
  await ev(() => __au.closePanel(true));
  check(await ev(() => travelSpots().some(s => s.map === 'skin') && TRIP_IDS.length === 9), 'campfire and pad travel include the skin; the Journal counts nine expeditions');

  // ---- after a reload: done stays done, no second reward
  await t.reloadPick();
  check(await t.use(13, 2), 'the order console again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /THE LIFE OF A SKIN CELL/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'skinex').length === 1, 'after a reload the console just reads back the answer; no second reward');
  // the nine lamps by the Carbon Gate's expedition console: one lit for each finished trip
  const lamps = await ev(() => { const cv = document.createElement('canvas'); cv.width = 9 * TS; cv.height = TS; const g = cv.getContext('2d');
    const keep = __au.S.set.reduced; __au.S.set.reduced = true; AREAS.gate.fx(g, 0, 19 * TS, 13 * TS, 0, 0); __au.S.set.reduced = keep;
    return TRIP_IDS.map((id, i) => { const d = g.getImageData(i * TS + 8, 6, 1, 1).data; return { id, done: tripDone(id), lit: !(d[0] === 0x4a && d[1] === 0x44 && d[2] === 0x58) && d[3] > 0 }; }); });
  check(lamps.length === 9 && lamps.every((l) => l.lit === l.done) && lamps.filter((l) => l.lit).length >= 3, `the Carbon Gate's nine lamps light one per finished trip (${lamps.filter((l) => l.lit).map((l) => l.id).join(', ')})`);
  // finishing the last of all nine expeditions also earns the "Every expedition" badge, in the same grant
  const cap = await ev(() => { const keep = { cos: __au.S.cos.slice(), flags: Object.assign({}, __au.S.flags) };
    ['bloodex', 'muscleex', 'nerveex', 'cheekex', 'yeastex', 'pondex'].forEach(b => __au.S.cos.includes(b) || __au.S.cos.push(b)); __au.S.cos = __au.S.cos.filter(c => c !== 'skinex' && c !== 'allexp'); __au.S.flags.skinSunDone = false;
    const before = capstoneCos({}, []).length;
    let lines = []; const o = window.say; window.say = (l, a) => { lines = lines.concat(l.map(x => Array.isArray(x) ? x[1] : x.text)); return o(l, a); };
    tripGrant('skin', 'skinSunDone', 5, 'skinSunReward'); window.say = o;
    const r = { before, cap: __au.S.cos.filter(c => c === 'allexp').length, line: lines.some(l => /All nine beacons/.test(l)), last: lines[lines.length - 1], again: capstoneCos({}, []).length };
    __au.S.cos = keep.cos; __au.S.flags = keep.flags; __au.saveGame(); return r; });
  await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(await ev(() => { const T = CAMP_TALKS.find(c => c.id === 'ct33'); return !T.when(__au.S.flags, { cos: [] }) && T.when(__au.S.flags, { cos: ['allexp'] }); }), 'a campfire talk, “Nine beacons”, opens once every expedition is finished');
  // if the plant cell (or the bacterium) is the last trip, the celebration follows Mom's Explorer line
  const plant = await ev(() => { const keep = { cos: __au.S.cos.slice(), flags: Object.assign({}, __au.S.flags) };
    ['bloodex', 'muscleex', 'nerveex', 'cheekex', 'yeastex', 'pondex', 'skinex'].forEach(b => __au.S.cos.includes(b) || __au.S.cos.push(b)); __au.S.cos = __au.S.cos.filter(c => c !== 'allexp'); __au.S.flags.photoDone = false;
    const adds = capstoneCos({ photoDone: true }, []); __au.S.flags.photoDone = true;
    let lines = []; const o = window.say; window.say = (l, a) => { lines = lines.concat(l.map(x => Array.isArray(x) ? x[1] : x.text)); return o(l, a); };
    expeditionCheck('photoDone', adds.length > 0); window.say = o;
    __au.S.cos = keep.cos; __au.S.flags = keep.flags; __au.saveGame(); return { adds, lines }; });
  await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(plant.adds.join() === 'allexp' && plant.lines.some(l => /All nine beacons/.test(l)), 'when the plant cell is the last of the nine, the badge comes with it and the celebration still plays');
  check(cap.before === 0 && cap.cap === 1 && cap.line && cap.again === 0 && /bigger chart/.test(cap.last), 'finishing the last of all nine expeditions also earns the “Every expedition” badge (once, in the same grant), and Bro and Mom celebrate');
  // a save that finished all nine trips before the badge existed gets it when it is opened, once
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k));
    ['bloodex', 'muscleex', 'nerveex', 'cheekex', 'yeastex', 'pondex', 'skinex'].forEach(b => s.cos.includes(b) || s.cos.push(b)); s.cos = s.cos.filter(c => c !== 'allexp');
    Object.assign(s.flags, { plantSortDone: true, photoDone: true, bactSortDone: true, bactRiboDone: true }); localStorage.setItem(k, JSON.stringify(s)); }, id);
  await t.reloadPick(); await p.waitForTimeout(1500);
  const old = await disk(), toastText = await ev(() => (document.querySelector('#toast') || {}).textContent || '');
  check(old.cos.filter(c => c === 'allexp').length === 1 && /Every expedition/.test(toastText), `an older save that already finished all nine gets the badge when opened, saved and announced (“${toastText.trim()}”)`);
  await t.reloadPick();
  check((await disk()).cos.filter(c => c === 'allexp').length === 1, 'opening it again does not add a second badge');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
