// The sixth Carbon Gate expedition (src/act3.js): Bro's second slide, a cheek cell, after the ending. Played with the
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

  // ---- onto Bro's second slide
  check(await t.use(27, 11), 'walked to the expedition beacons');
  await t.panelClick('[data-k=cheek]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'cheek' && d0.flags.cheekArrive === true && arrive.some(l => /^bro\|.*my cheek, on a microscope slide/.test(l)) && arrive.some(l => /^dad\|.*behold/.test(l)), 'the Shrink Drive arrives in Bro’s cheek cell, on a microscope slide; saved');
  await t.shot('cheek-arrive');
  const layout = await ev(() => { const bad = [], seen = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(k); seen[k] = 1; if (SOLID.has(GRID[e.y][e.x])) bad.push(e.id + ' on a wall'); }); return bad; });
  check(!layout.length, 'its characters stand on open floor, one to a tile' + (layout.length ? ': ' + layout.join(', ') : ''));

  // ---- cheek cell, plant cell, or both (mitochondria deliberately wrong first)
  check(await t.use(5, 4), 'walked to the comparison board');
  const sortIt = { a: 'both', b: 'both', c: 'cheek', d: 'plant', e: 'plant', f: 'plant', g: 'cheek' };
  for (const [k, bin] of Object.entries(sortIt)) { await p.click(`.card2[data-id=${k}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/Plant cells have mitochondria too/.test(await p.textContent('#panel .fb')), '“mitochondria: cheek only” is corrected: plant cells have them too');
  await p.click('.card2[data-id=c]'); await p.click('.binh[data-b=both]'); await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.cheekSortDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('cheekex'), `sorted: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- why the blue stain (a wrong answer first)
  check(await t.use(20, 4), 'walked to the stain console');
  await p.click('#panel .opt:has-text("blue anyway")'); await p.waitForTimeout(150);
  check(/see-through/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.cheekStainDone, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("clings to DNA")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(d2.flags.cheekStainDone === true && d2.cos.includes('cheekex') && d2.tokens === tok0 + 15 && done.some(l => /CELLS: they’re also small/.test(l)), `answered: saved with the expedition badge in the same save (${d2.tokens} tokens); Bro names his slide`);

  // ---- the rest of the slide
  check(await t.use(16, 10), 'walked to the information console'); const info = await heard();
  check(info.some(l => /flat, scale-like/.test(l)) && info.some(l => /bacteria from Bro’s mouth/.test(l)) && info.some(l => /not for drinking/.test(l)), 'the information console: what cheek cells are, the blue dots are mouth bacteria, and stain is not for drinking');
  check(await t.use(9, 7), 'walked to the drop of stain'); const st = await heard();
  check(st.length && /cling to DNA/.test(st[0]), 'the drop of stain: “I cling to DNA”');
  check(await t.use(22, 2), 'walked to the mouth bacteria'); const mb = await heard();
  check(mb.length && /mostly|most of us are harmless/.test(mb[0]), 'the bacteria from Bro’s mouth: “most of us are harmless”');
  check(await ev(() => { const T = CAMP_TALKS.find(c => c.id === 'ct29'); return !T.when(Object.assign({}, __au.S.flags, { foxSlide: false })) && T.when(Object.assign({}, __au.S.flags, { foxSlide: true })); }), 'a campfire talk, “Two slides”, opens up once the fox has also dug up Bro’s first slide');

  // ---- a save from an earlier build that already had the three-trip family tour still hears "all four", with one badge
  const old = await ev(() => { const keep = { cos: __au.S.cos.slice(), flags: Object.assign({}, __au.S.flags) };
    __au.S.cos.push('bloodex', 'muscleex', 'nerveex', 'familytour'); __au.S.cos = __au.S.cos.filter(c => c !== 'cheekex'); __au.S.flags.cheekStainDone = false;
    let lines = []; const o = window.say; window.say = (l, a) => { lines = lines.concat(l.map(x => Array.isArray(x) ? x[1] : x.text)); return o(l, a); };
    tripGrant('cheek', 'cheekStainDone', 5, 'cheekStainReward'); window.say = o;
    const r = { allFour: lines.some(l => /all four/.test(l)), tours: __au.S.cos.filter(c => c === 'familytour').length };
    __au.S.cos = keep.cos; __au.S.flags = keep.flags; __au.saveGame(); return r; });
  await t.talkThrough(); await t.closeCards(); await t.talkThrough();
  check(old.allFour && old.tours === 1, 'a save that already had the old three-trip family tour badge still hears “all four”, and keeps one badge');
  // the station objective once everything is done
  const obj = await ev(() => { const keep = JSON.stringify({ f: __au.S.flags, fr: __au.S.friends, cos: __au.S.cos, pos: __au.S.pos });
    QUESTS.forEach(q => __au.S.flags[q.flag] = 3); ['bloodex', 'muscleex', 'nerveex', 'cheekex', 'yeastex', 'pondex', 'skinex'].forEach(b => __au.S.cos.includes(b) || __au.S.cos.push(b)); Object.assign(__au.S.flags, { plantSortDone: true, photoDone: true, bactSortDone: true, bactRiboDone: true });
    TABLE.forEach(e => { __au.S.friends[e.sym] = __au.S.friends[e.sym] || { shiny: false, at: 1 }; }); __au.S.pos = { map: 'station', x: 7, y: 9, dir: 'up' };
    const all = __au.objectives()[1]; __au.S.flags.qLily = 1; const one = __au.objectives()[1];
    const k = JSON.parse(keep); __au.S.flags = k.f; __au.S.friends = k.fr; __au.S.cos = k.cos; __au.S.pos = k.pos; return { all, one }; });
  check(/done it all/.test(obj.all) && /side quests \(1 left\)/.test(obj.one) && !/elements/.test(obj.one), `the station objective with nothing left: “${obj.all}”; with one quest left: “${obj.one}”`);

  // ---- the Journal, and a reload
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=cheek]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Cheek cell/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Cheek cell expedition/.test(document.querySelector('#panel').textContent) }; });
  check(j.atlas && j.pc > .9 && j.badge, 'the Journal: a Cell Atlas card, a postcard from Bro, and the badge');
  await ev(() => __au.closePanel(true));
  await t.reloadPick();
  check(await t.use(5, 4), 'comparison board again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /CHEEK OR PLANT/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'cheekex').length === 1, 'after a reload the board just reads back the answer; no second reward');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
