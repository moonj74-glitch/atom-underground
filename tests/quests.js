// Side quests (src/quests.js): one per act, open after that act's villain; ask → find the lost thing in another area →
// bring it back for 15 Discovery Tokens and a badge, once. Saved as a number in flags (0–3).
// Genuine UI: loading the finished campaign's Save Code, walking to the quest giver and the gold sparkle and pressing A,
// the Journal, real reloads. Set up with the #autest hook: the Captain's place in the save, and moving between areas
// with loadMap (the same call travel makes) to keep the test short.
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
  const goto = (m, x, y) => ev(([m, x, y]) => { __au.loadMap(m, x, y, 'down'); __au.setMode('world'); __au.buildEnts(); }, [m, x, y]);
  const lines = async () => { const out = []; for (let i = 0; i < 20 && await t.mode() === 'dialog'; i++) { const l = await ev(() => __au.DLG.cur && __au.DLG.cur.who + '|' + __au.DLG.cur.text); if (l && out[out.length - 1] !== l) out.push(l); await t.talkThrough(1); await p.waitForTimeout(60); } await t.talkThrough(); return out; };

  // ---- placement: quest characters and sparkles stand on open floor, reachable, never on top of anyone else
  const place = await ev(() => {
    const bad = [], keep = JSON.stringify(__au.S.flags);
    for (const stage of [0, 1, 2, 3]) {
      QUESTS.forEach(q => { __au.S.flags[q.need] = true; __au.S.flags[q.flag] = stage; });
      for (const q of QUESTS) for (const spot of [q.giver, q.item]) {
        const m = spot.map, A = __au.AREAS[m], g = A ? areaRows(m, __au.S.flags) : __au.MAPS[m].rows.map(r => r.split(''));
        if (SOLID.has(g[spot.y][spot.x])) bad.push(`${q.id}: ${m} ${spot.x},${spot.y} is not floor`);
        const keepMap = __au.S.pos.map; __au.loadMap(m, A ? A.start.x : __au.MAPS[m].start.x, A ? A.start.y : __au.MAPS[m].start.y, 'down');
        const seen = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(`${m}: ${seen[k]} and ${e.id} share ${k}`); seen[k] = e.id; });
        // reachable: some open neighbour of the spot can be walked to from the area's start
        const W = g[0].length, H = g.length, q0 = [[P.x, P.y]], vis = new Set([P.x + ',' + P.y]);
        while (q0.length) { const [x, y] = q0.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= W || ny >= H || vis.has(k) || !passable(nx, ny)) continue; vis.add(k); q0.push([nx, ny]); } }
        if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vis.has((spot.x + dx) + ',' + (spot.y + dy)))) bad.push(`${q.id}: ${m} ${spot.x},${spot.y} can't be reached`);
        __au.loadMap(keepMap, __au.S.pos.x, __au.S.pos.y, 'down');
      }
    }
    __au.S.flags = JSON.parse(keep); __au.buildEnts();
    return [...new Set(bad)];
  });
  check(place.length === 0, 'every quest giver and lost item is on open floor, reachable, sharing no tile with anyone' + (place.length ? ': ' + place.join('; ') : ''));

  // ---- "The color stamp", played through
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); s.pos = { map: 'town', x: 25, y: 15, dir: 'right' }; localStorage.setItem(k, JSON.stringify(s)); }, id);
  await t.reloadPick();
  const tok0 = await ev(() => __au.S.tokens);
  check(await ev(() => ENTS.find(e => e.id === 'qg-stamp').mark()), 'the Tag Town painter has a “!” once Drab is beaten');
  check(await t.use(27, 15), 'walked to the painter'); const ask = await lines();
  check(ask.some(l => /color stamp/.test(l) && l.startsWith('q:stamp|')) && (await disk()).flags.qStamp === 1, 'the painter asks for the color stamp (own portrait and name); the quest is saved as started');
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(200);
  check(/Find the color stamp in Gray Factory/.test(await p.textContent('#panel .quests')), 'the Journal lists it: “Find the color stamp in Gray Factory.”');
  await ev(() => __au.closePanel(true));
  await goto('factory', 24, 10);
  check(await ev(() => !!ENTS.find(e => e.id === 'qi-stamp')), 'a gold sparkle waits in the factory’s Lost and Found');
  check(await t.use(26, 10), 'walked to it'); const found = await lines();
  check(found.some(l => /rainbow ink/.test(l)) && (await disk()).flags.qStamp === 2 && await ev(() => !ENTS.find(e => e.id === 'qi-stamp')), 'found the stamp: saved, and the sparkle is gone');
  await goto('town', 25, 15);
  check(await t.use(27, 15), 'back to the painter'); const done = await lines(); await t.closeCards(); await p.waitForTimeout(200);
  const d1 = await disk();
  check(done.some(l => /ALL the colors/.test(l)) && d1.flags.qStamp === 3 && d1.tokens === tok0 + 15 && d1.cos.includes('q-stamp'), `returned: 15 tokens (${tok0} → ${d1.tokens}) and the quest badge, saved`);
  check(await t.use(27, 15), 'talked again'); const after = await lines();
  check(after.some(l => /Polka dots/.test(l)) && (await disk()).tokens === tok0 + 15, 'afterwards the painter just chats; no second reward');
  await p.waitForTimeout(200);
  const dots = await ev(() => { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); const draw = v => { const k = __au.S.flags.qStamp; __au.S.flags.qStamp = v; x.clearRect(0, 0, 16, 16); drawTile(x, '*', 1, 1, 0, 0, 'under', 0, '.'); __au.S.flags.qStamp = k; return c.toDataURL(); }; return { differ: draw(1) !== draw(3), redrawn: FXS.key.endsWith('|dots') }; });
  check(await t.use(29, 15), 'walked to a Tag Town crystal'); const cr = await lines();
  check(dots.differ && dots.redrawn && cr.some(l => /polka dots/.test(l)), 'the painter’s payoff: Tag Town’s crystals get polka dots, the map is redrawn straight away, and the crystal says so');
  await t.reloadPick();
  check(await ev(() => !ENTS.find(e => e.id === 'qg-stamp').mark()) && await ev(() => __au.S.flags.qStamp) === 3, 'after a reload: done, no “!”');

  // ---- the other two, through the same functions the map calls
  const other = await ev(() => {
    const out = {}, t0 = __au.S.tokens;
    for (const id of ['lily', 'tag']) {
      const q = QUESTS.find(x => x.id === id);
      questTalk(q); __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world');
      const s1 = qStage(q); questFind(q); __au.DLG.q = []; __au.setMode('world');
      const s2 = qStage(q);
      out[id] = [s1, s2];
    }
    return { out, t0 };
  });
  for (const id of ['lily', 'tag']) {
    await ev(id => questTalk(QUESTS.find(x => x.id === id)), id); for (let i = 0; i < 10 && await t.mode() === 'dialog'; i++) await t.talkThrough(); await t.closeCards();
    await ev(id => questTalk(QUESTS.find(x => x.id === id)), id); await t.talkThrough();
  }
  const fin = await ev(() => ({ tok: __au.S.tokens, lily: __au.S.flags.qLily, tag: __au.S.flags.qTag, cos: __au.S.cos.filter(c => c.startsWith('q-')).sort().join() }));
  check(JSON.stringify(other.out) === '{"lily":[1,2],"tag":[1,2]}' && fin.lily === 3 && fin.tag === 3 && fin.tok === other.t0 + 30 && fin.cos === 'q-lily,q-stamp,q-tag', `the frog’s lily pad and the vesicle’s cargo tag: asked → found → returned, 15 tokens each, once (${fin.cos})`);
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
