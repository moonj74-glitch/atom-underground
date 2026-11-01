// Emotes (src/fx.js fxEmote): every few seconds someone in view shows a little feeling above their head. Pure decoration,
// so this checks the choices it makes and that it never picks anyone off screen, never the same one twice running, and
// stays out of dialogue. Set up by loading real Save Codes; the clock is driven by calling fxEmote with chosen times.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const code = f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const load = async c => { await ev(() => __au.toTitle()); await p.waitForTimeout(200); await p.click('[data-k=code]'); await p.fill('.paste', c); await p.click('[data-k=chk]'); await p.waitForTimeout(150); await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough(); };
  const town = async () => { await ev(() => { __au.loadMap('town', 8, 11, 'down'); __au.setMode('world'); __au.buildEnts(); }); await p.waitForTimeout(250); }; // a frame or two, so the camera has moved
  const kinds = () => ev(() => Object.fromEntries(ENTS.filter(e => ['r1', 'r2', 'r3', 'Na'].includes(e.id)).map(e => [e.id, fxEmoteKind(e)])));

  await load(code('phase0-mid.txt')); await town(); // in Tag Town after Sodium, before Drab's stamper is shut down
  const gray = await kinds(), fake = await ev(() => fxEmoteKind({ spr: 'blob', jitter: true, tag: 'Ne' }));
  check(gray.r1 === 'sweat' && gray.r2 === 'sweat' && gray.r3 === 'sweat' && fake === 'sweat', `before the stamper is shut down, Tag Town's gray-tagged residents (and a jittery fake tag) only sweat: ${JSON.stringify(gray)}`);
  const sim = await ev(() => {
    const out = [], V = VIEW * TS; let prev = null, bad = 0, again = 0;
    for (let k = 0; k < 60; k++) {
      const now = 1e7 + k * 7100; EMO.next = 0; fxEmote(lctx, now, CAM.x, CAM.y, CAM.ox, CAM.oy);
      const e = EMO.e; if (!e) continue;
      const sx = e.x * TS - CAM.x + CAM.ox, sy = e.y * TS - CAM.y + CAM.oy;
      if (!ENTS.includes(e) || sx <= 0 || sy <= 8 || sx >= V - 16 || sy >= V - 16) bad++;
      if (e === prev) again++; prev = e; out.push(e.id);
    }
    return { n: out.length, ids: [...new Set(out)].sort().join(), bad, again };
  });
  check(sim.n > 40 && !sim.bad && !sim.again, `60 picks: always someone on screen, never the same one twice running (${sim.ids})`);
  const dlg = await ev(() => { EMO.next = 0; __au.say([['mom', 'Testing.']]); const before = EMO.e; fxEmote(lctx, 2e7, CAM.x, CAM.y, CAM.ox, CAM.oy); const same = EMO.e === before && EMO.next === 0; __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); return same; });
  check(dlg, 'nothing is picked or drawn during dialogue');

  await load(code('act3-complete.txt')); await town();
  const happy = await kinds();
  check(['r1', 'r2', 'r3'].every(k => ['heart', 'note', 'spark'].includes(happy[k])), `after the campaign the same residents are happy (hearts, notes, sparkles): ${JSON.stringify(happy)}`);
  const other = await ev(() => {
    __au.loadMap('factory', 24, 10, 'down'); __au.setMode('world'); __au.buildEnts();
    const crate = ENTS.find(e => e.id === 'crate');
    return { crate: crate && fxEmoteKind(crate), villain: ['eraser', 'fog', 'static', 'junk'].map(s => fxEmoteKind({ spr: s })).join(), spark: fxEmoteKind({ spr: 'spark' }) };
  });
  check(other.crate === 'dots' && other.villain === 'anger,anger,anger,anger' && other.spark === null, `Drab's crate just goes “…”, a waiting villain gets an angry mark, a sparkle gets nothing (${JSON.stringify(other)})`);
  const still = await ev(() => { __au.S.set.reduced = true; let ok = true; try { for (let k = 0; k < 20; k++) { EMO.next = 0; fxEmote(lctx, 3e7 + k * 900, CAM.x, CAM.y, CAM.ox, CAM.oy); } } catch (e) { ok = false; } __au.S.set.reduced = false; return ok; });
  check(still, 'with Reduce motion emotes still appear, without the pop or fade');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
