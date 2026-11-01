// The seventh Carbon Gate expedition (src/act3.js): a yeast cell in Mom's bread dough, after the ending. Played with the
// real UI: the beacon panel, the sort cards and bins, the choice buttons, walking and pressing A (into the bud, too), the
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
  const talkBefore = await ev(() => CAMP_TALKS.find(c => c.id === 'ct30').when(__au.S.flags));

  // ---- the seventh beacon
  check(await t.use(27, 11), 'walked to the expedition beacons');
  const opts = await ev(() => [...document.querySelectorAll('#panel .opt')].map(b => b.dataset.k).join());
  check(opts.startsWith('plant,bact,blood,muscle,nerve,cheek,yeast'), `a beacon for a yeast cell in Mom’s bread dough (${opts})`);
  const fits = await ev(() => { const b = document.querySelector('#panel .opt[data-k=yeast]'), r = b.getBoundingClientRect(), pr = document.querySelector('#panel').getBoundingClientRect(); return r.width > 0 && r.left >= pr.left - 1 && r.right <= pr.right + 1; });
  check(fits, 'its button fits the panel');
  await t.panelClick('[data-k=yeast]'); await t.waitMode('dialog', 9000);
  const arrive = await heard();
  const where = await t.where(), d0 = await disk();
  check(where.map === 'yeast' && d0.flags.yeastArrive === true && arrive.some(l => /^mom\|.*my bread dough/.test(l)) && arrive.some(l => /^bro\|.*fungus/.test(l)), 'the Shrink Drive arrives in a yeast cell in Mom’s bread dough (Mom and Bro explain); saved');
  check(/board/.test(await p.textContent('#objective')), 'objective: ' + await p.textContent('#objective'));
  check(!talkBefore && await ev(() => !CAMP_TALKS.find(c => c.id === 'ct30').when(__au.S.flags, __au.S)), 'the “Bread day” campfire talk waits: the bread isn’t baked yet');
  await t.shot('yeast-arrive');
  const layout = await ev(() => { const bad = [], seen = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(k); seen[k] = 1; if (SOLID.has(GRID[e.y][e.x])) bad.push(e.id + ' on a wall'); }); return bad; });
  check(!layout.length, 'its characters stand on open floor, one to a tile' + (layout.length ? ': ' + layout.join(', ') : ''));

  // ---- yeast, plant cell, or both (the wall deliberately wrong first)
  check(await t.use(5, 4), 'walked to the comparison board');
  const sortIt = { a: 'both', b: 'both', c: 'plant', d: 'plant', e: 'plant', f: 'yeast', g: 'yeast' };
  for (const [k, bin] of Object.entries(sortIt)) { await p.click(`.card2[data-id=${k}]`); await p.click(`.binh[data-b=${bin}]`); }
  await p.click('[data-k=check]'); await p.waitForTimeout(150);
  check(/chitin/.test(await p.textContent('#panel .fb')), '“a cell wall: plant only” is corrected: yeast has a wall too, built from different stuff (a little chitin, like a mushroom)');
  await p.click('.card2[data-id=c]'); await p.click('.binh[data-b=both]'); await p.click('[data-k=check]'); await p.waitForTimeout(1700); await t.talkThrough(); await t.closeCards();
  const d1 = await disk();
  check(d1.flags.yeastSortDone === true && d1.tokens === tok0 + 10 && !d1.cos.includes('yeastex'), `sorted: saved with 10 tokens (${tok0} → ${d1.tokens}); no badge yet`);

  // ---- why the dough rises (a wrong answer first)
  check(await t.use(17, 4), 'walked to the rise console');
  await p.click('#panel .opt:has-text("breathed out oxygen")'); await p.waitForTimeout(150);
  check(/no chloroplasts/.test(await p.textContent('#panel .fb')) && !(await disk()).flags.yeastRiseDone, 'a wrong answer explains itself and nothing is saved');
  await p.click('#panel .opt:has-text("carbon dioxide gas")'); await p.waitForTimeout(1700);
  const done = await heard(); await t.closeCards();
  const d2 = await disk();
  check(await ev(() => CAMP_TALKS.find(c => c.id === 'ct30').when(__au.S.flags, __au.S)), 'once the trip is finished, the “Bread day” campfire talk opens up');
  check(d2.flags.yeastRiseDone === true && d2.cos.includes('yeastex') && d2.tokens === tok0 + 15 && done.some(l => /^mom\|Expedition complete/.test(l)) && !d2.cos.includes('familytour') && !done.some(l => /all four/.test(l)), `answered: saved with the expedition badge in the same save (${d2.tokens} tokens); Mom: expedition complete; it doesn’t count toward the family tour`);

  // ---- the rest of the cell, and the bud
  check(await t.use(16, 10), 'walked to the information console'); const info = await heard();
  check(info.some(l => /fungus/.test(l)) && info.some(l => /billions/.test(l)) && info.some(l => /alcohol, which bakes away/.test(l)) && info.some(l => /budding/.test(l)), 'the information console: a one-celled fungus, billions in a gram, carbon dioxide and a little alcohol, and budding');
  check(await t.use(24, 6), 'walked through the narrow gap into the bud'); const bud = await heard();
  check(bud.length && /pinch off/.test(bud[0]), 'the bud: “I’ll pinch off and be a whole new yeast cell”');
  check(await t.use(18, 7), 'walked to the sugar'); const sug = await heard();
  check(sug.length && /sugar molecule/.test(sug[0]), 'a sugar molecule from the flour has a word too');
  check(await t.use(11, 9), 'walked to Carbon'); const c = await heard();
  check(c.length && /^C\|.*two oxygen atoms/.test(c[0]), 'Carbon: “Every carbon dioxide molecule is one of me and two oxygen atoms”');
  const walls = await ev(() => { const out = {}; for (const ch of 'WUOhe') { const fn = AREAS.yeast.tiles[ch]; out[ch] = typeof fn === 'function'; } return out; });
  check(Object.values(walls).every(Boolean), 'the wall (bud scars), the dough, the nucleus, a mitochondrion and the vacuole each have a line');
  const bud2 = await ev(() => { let lines = []; const o = window.say; window.say = (l, a) => { lines = lines.concat(l.map(x => x[1])); }; AREAS.yeast.tiles.W(26, 6); AREAS.yeast.tiles.W(10, 0); AREAS.yeast.tiles.O(23, 8); window.say = o; return { lines, budO: GRID[8][23] === 'O' }; });
  check(/No scars yet/.test(bud2.lines[0]) && /bud scars/.test(bud2.lines[1]) && /bud’s own nucleus/.test(bud2.lines[2]) && bud2.budO, 'the bud has its own nucleus and a new wall with no scars; the mother cell’s wall has the bud scars');
  check(await ev(e0 => JSON.stringify(EXPLORER) === e0, explorer0), 'the Cell explorer badge rules are unchanged');

  // ---- the Journal and travel
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const j = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=yeast]'); let lit = 0; if (c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; lit /= c.width * c.height; } return { atlas: /Yeast cell/.test(document.querySelector('#panel .atlas').textContent), pc: lit, badge: /Yeast cell expedition/.test(document.querySelector('#panel').textContent), note: [...document.querySelectorAll('#panel details summary')].some(s => /Yeast and bread/.test(s.textContent)) }; });
  check(j.atlas && j.pc > .9 && j.badge && j.note, 'the Journal: a Cell Atlas card, a postcard from Mom, the badge, and a note on where the level simplifies');
  const sizes = await ev(() => { const h = [...document.querySelectorAll('#panel h3')].find(x => x.textContent === 'Cell sizes'); if (!h) return null; const box = h.nextElementSibling.nextElementSibling;
    const rows = [...box.querySelectorAll('.szr')].map(r => { const tr = r.querySelector('.szt').getBoundingClientRect(), b = r.querySelector('.szt i').getBoundingClientRect(); return { name: r.querySelector('b').textContent, inside: b.left >= tr.left - .5 && b.right <= tr.right + .5 && b.width >= 4 }; });
    return { rows, ticks: box.querySelectorAll('.szax span').length, jump: [...document.querySelectorAll('#panel .jump button')].some(b => b.textContent === 'Sizes') }; });
  check(sizes && sizes.rows.some(r => r.name === 'Yeast cell') && sizes.rows.every(r => r.inside) && sizes.ticks === 7 && sizes.jump && !sizes.rows.some(r => r.name === 'Paramecium'), `the Journal’s “Cell sizes” ruler: the cells visited so far, every bar on the ruler, seven marks from 1 µm to 1 m, a Sizes link (${sizes && sizes.rows.map(r => r.name).join(', ')})`);
  await ev(() => __au.closePanel(true));
  check(await ev(() => travelSpots().some(s => s.map === 'yeast') && expeditionsDone() >= 3 && TRIP_IDS.includes('yeast')), 'campfire and pad travel include the yeast cell; the Journal counts it as an expedition');

  // ---- after a reload: done stays done, no second reward
  await t.reloadPick();
  check(await t.use(5, 4), 'comparison board again'); const again = await heard();
  const d3 = await disk();
  check(again.some(l => /YEAST OR PLANT/.test(l)) && d3.tokens === d2.tokens && d3.cos.filter(c => c === 'yeastex').length === 1, 'after a reload the board just reads back the answer; no second reward');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
