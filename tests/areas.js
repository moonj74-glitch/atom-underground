// Static integrity check for every area declared with defArea(): run in the built page, no play needed.
// For each area, with the flags a player has on arrival and with the area finished:
// start/camp/exit landing tiles are walkable and reachable; every console, sign and person can be reached
// and faced; every sign tile has text; every exit leads to a defined area and lands on a walkable tile;
// every gated opening is shut before its flag and reachable after.
const { start } = require('./lib');
(async () => {
  const t = await start('Desktop Chrome');
  const out = await t.ev(() => {
    const { AREAS, MAPS, areaRows, posReachable } = __au;
    const probs = [], notes = [];
    const allFlags = {}; // every flag any area opens with, plus the area's own "need"
    Object.values(AREAS).forEach(A => { (A.opens || []).forEach(o => allFlags[o.flag] = true); if (A.need) allFlags[A.need] = true; });
    for (const [id, A] of Object.entries(AREAS)) {
      const need = A.need ? { [A.need]: true } : {};
      const finished = Object.assign({}, allFlags);
      const g0 = areaRows(id, need), g1 = areaRows(id, finished), H = g0.length, W = g0[0].length;
      const reach = (x, y, f) => posReachable(id, x, y, f);
      const nbr = (x, y, f) => [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dx, dy]) => reach(x + dx, y + dy, f));
      const P = (m) => probs.push(id + ': ' + m);
      if (!reach(A.start.x, A.start.y, need)) P(`start ${A.start.x},${A.start.y} not reachable`);
      if (A.camp && !reach(A.camp.x, A.camp.y, need)) P(`camp ${A.camp.x},${A.camp.y} not reachable on arrival`);
      (A.exits || []).forEach(e => {
        if (!MAPS[e.to]) P(`exit ${e.x},${e.y} leads to undefined map ${e.to}`);
        else if (AREAS[e.to] && !posReachable(e.to, e.tx, e.ty, Object.assign({}, finished, AREAS[e.to].need ? { [AREAS[e.to].need]: true } : {}))) P(`exit ${e.x},${e.y} lands on unreachable ${e.to} ${e.tx},${e.ty}`);
        if (!nbr(e.x, e.y, finished) && !reach(e.x, e.y, finished)) P(`exit ${e.x},${e.y} cannot be walked onto even with the area finished`);
      });
      (A.opens || []).forEach(o => { if (reach(o.x, o.y, need) && A.need !== o.flag) P(`opening ${o.x},${o.y} (${o.flag}) already passable on arrival`); if (!reach(o.x, o.y, finished)) P(`opening ${o.x},${o.y} (${o.flag}) not reachable when open`); });
      for (const k of Object.keys(A.use || {})) { const [x, y] = k.split(',').map(Number); if (!nbr(x, y, finished)) P(`use ${k} '${g1[y][x]}' has no reachable neighbor`); }
      for (const k of Object.keys(A.signs || {})) { const [x, y] = k.split(',').map(Number); if (g0[y][x] !== 's') P(`sign text at ${k} but tile is '${g0[y][x]}'`); else if (!nbr(x, y, finished)) P(`sign ${k} unreachable`); }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g0[y][x] === 's' && !(A.signs || {})[x + ',' + y]) P(`sign tile ${x},${y} has no text`);
      // people: collect ents with all flags off and all flags on
      [need, finished].forEach((f, fi) => {
        const ents = []; try { A.ents && A.ents(Object.assign({}, f), e => ents.push(e)); } catch (e) { P('ents() threw: ' + e.message); }
        ents.forEach(e => { if (!e || e.x == null) return; if (!nbr(e.x, e.y, finished)) P(`ent ${e.id} at ${e.x},${e.y} unreachable (present ${fi ? 'when finished' : 'on arrival'})`); });
      });
      notes.push(`${id}: ${W}x${H}, ${Object.keys(A.use || {}).length} consoles, ${(A.exits || []).length} exits`);
    }
    return { probs, notes };
  });
  out.notes.forEach(n => console.log('  ' + n));
  t.check(out.probs.length === 0, `area integrity (${out.notes.length} areas)` + (out.probs.length ? '\n    ' + out.probs.join('\n    ') : ''));
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
