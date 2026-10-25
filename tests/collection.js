// Collecting: every one of the 118 elements has a way to be found; rarity tiers roll at their stated odds;
// a seeded wild find is met and identified with real controls (SCAN → ACT → element table) and survives a reload;
// shinies are visual only; repeats pay 2 tokens; lab records print; a dated event visitor appears once;
// the Dex shows all 118 with where-to-look hints. Starts from the finished-campaign save made by tests/act3.js.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  // ---- static coverage, straight from the game's own tables
  const cov = await ev(() => {
    const { POOLS, LAB_RECORDS, STORY_FRIENDS, TABLE } = __au;
    const pooled = new Set(Object.values(POOLS).flatMap(P => [...P.common, ...P.rare, ...P.ultra]));
    const none = TABLE.filter(e => !STORY_FRIENDS.includes(e.sym) && !pooled.has(e.sym) && !LAB_RECORDS.includes(e.sym)).map(e => e.sym);
    const bad = [...pooled].filter(s => !TABLE.find(e => e.sym === s));
    const naturalLeft = TABLE.filter(e => e.n <= 92 && !STORY_FRIENDS.includes(e.sym) && !pooled.has(e.sym)).map(e => e.sym);
    const facts = TABLE.filter(e => !(typeof ELFACTS !== 'undefined' ? ELFACTS : {})[e.sym]).length;
    return { none, bad, naturalLeft, story: STORY_FRIENDS.length, pooled: pooled.size, labs: LAB_RECORDS.length, facts };
  });
  check(cov.none.length === 0 && cov.bad.length === 0, `every element 1–118 has a way to be found (${cov.story} story, ${cov.pooled} at discovery sparkles, ${cov.labs} lab records)` + (cov.none.length ? ' MISSING: ' + cov.none.join(',') : ''));
  check(cov.naturalLeft.length === 0, 'every natural element up to uranium (1–92) is a story friend or a sparkle find');
  check(cov.facts === 0, 'every one of the 118 has a Dex fact');
  // ---- tier odds with a fixed seed
  const odds = await ev(() => { __au.seed(12345); const n = 40000, c = { common: 0, rare: 0, ultra: 0 }, seen = {}; for (let i = 0; i < n; i++) { const r = __au.rollWild('mines'); c[r.tier]++; seen[r.sym] = 1; } __au.seed(null); return { c, n, seen: Object.keys(seen).length, pool: [...__au.POOLS.mines.common, ...__au.POOLS.mines.rare, ...__au.POOLS.mines.ultra].length }; });
  check(Math.abs(odds.c.ultra / odds.n - .04) < .006 && Math.abs(odds.c.rare / odds.n - .2) < .01 && odds.seen === odds.pool, `seeded rolls match the stated odds (ultra ${(odds.c.ultra / odds.n * 100).toFixed(1)}%, rare ${(odds.c.rare / odds.n * 100).toFixed(1)}%) and every mines find appears`);
  // ---- load the finished game
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  check(await ev(() => __au.S.pos.map === 'bact'), 'finished save resumes on the bacterium expedition');
  // ---- a seeded wild find, identified by its scanner reading like a player would
  const meet = async (x, y, opts = {}) => {
    await ev(([s, sh]) => { __au.seed(s); window.__forceShiny = sh; }, [opts.seed || 7, !!opts.shiny]);
    await t.use(x, y); await t.talkThrough();
    const k = await ev(() => __au.ENC.def.k);
    await t.cmd('scan'); const n = +(/(\d+) protons/.exec(await p.textContent('#encMsg')) || [])[1]; await t.settle();
    await t.cmd('act'); await t.sub('Check the element table'); await t.pick(n); await t.cont(); await p.waitForTimeout(300);
    await ev(() => { __au.seed(null); window.__forceShiny = false; });
    return { k, n };
  };
  const before = await ev(() => ({ n: Object.keys(__au.S.friends).length, tok: __au.S.tokens }));
  let got = await meet(7, 6, { seed: 1 });
  let fr = await ev(k => __au.S.friends[k] || null, got.k);
  const isNew = fr && (await ev(() => Object.keys(__au.S.friends).length)) === before.n + 1;
  check(!!fr, `seeded sparkle find: ${got.k} (${got.n} protons) met through SCAN → element table`);
  await t.closeCards(); await t.talkThrough();
  await t.reloadPick();
  check(await ev(k => !!__au.S.friends[k], got.k), 'the new friend is still there after a reload');
  // the same element again pays 2 tokens and adds nothing
  const tokA = await ev(() => __au.S.tokens);
  let again = null;
  for (let s = 1; s < 400 && !again; s++) { const r = await ev(([s]) => { __au.seed(s); const r = __au.rollWild('bact'); __au.seed(null); return r; }, [s]); if (r.sym === got.k) again = s; }
  if (again) {
    const r2 = await meet(7, 6, { seed: again }); await t.talkThrough();
    check(r2.k === got.k && (await ev(() => __au.S.tokens)) === tokA + 2, `meeting ${got.k} again pays 2 tokens and duplicates nothing`);
  } else check(false, 'found a seed for a repeat');
  // a forced shiny: still the same element, and the Dex says so
  let shinySym = null;
  for (let s = 1; s < 2000 && !shinySym; s++) { const r = await ev(([s]) => { __au.seed(s); const r = __au.rollWild('bact'); __au.seed(null); return r; }, [s]); if (!(await ev(k => !!__au.S.friends[k], r.sym))) shinySym = { s, sym: r.sym }; }
  if (shinySym) {
    const r3 = await meet(16, 2, { seed: shinySym.s, shiny: true }); await t.closeCards(); await t.talkThrough();
    const sh = await ev(k => __au.S.friends[k], r3.k);
    check(sh && sh.shiny, `forced shiny join: ${r3.k} is shiny`);
    await p.click('#hudMenu'); await p.click('.tabs [data-t=dex]'); await p.click('[data-v=all]'); await p.click(`.fr[data-k=${r3.k}]`);
    check(/not a different isotope/.test(await p.textContent('.frdetail')), 'the Dex explains a shiny is a color, not an isotope');
    await p.click('#panel .close'); await p.waitForTimeout(150);
  } else console.log('  (every bacterium find already met: shiny check skipped)');
  // ---- Dex for 118
  await p.click('#hudMenu'); await p.click('.tabs [data-t=dex]'); await p.click('[data-v=table]');
  const dex = await ev(() => ({ cells: document.querySelectorAll('.pt').length, have: document.querySelectorAll('.pt.have').length, friends: Object.keys(__au.S.friends).length, head: document.querySelector('#panel h2 + p').textContent }));
  check(dex.cells === 118 && dex.have === dex.friends, `Dex table shows all 118 elements, ${dex.have} met: ${dex.head}`);
  await p.click('.pt[data-n="79"]'); const gold = await p.textContent('.frdetail');
  check(/Material Market|Smog’s Refinery/.test(gold) || /Gold \(Au\)/.test(gold), 'tapping an element shows where to look: ' + gold.slice(0, 120));
  await p.click('.pt[data-n="118"]'); const og = await p.textContent('.frdetail');
  check(/Hologram Lab|predictions/.test(og), 'element 118 points to the Hologram Lab (or shows its predicted-properties note when met)');
  await t.shot('dex-table');
  await p.click('#panel .close'); await p.waitForTimeout(150);
  // ---- Hologram Lab print (seeded): travel shortcut, then real controls
  await ev(() => { const c = __au.AREAS.mines.camp; __au.travel('mines', c.x, c.y, c.dir); }); await t.waitWorld(4000); await t.talkThrough();
  const labBefore = await ev(() => ({ tok: __au.S.tokens, recs: __au.LAB_RECORDS.filter(s => __au.S.friends[s]).length }));
  await ev(() => __au.seed(99)); check(await t.use(9, 2), 'at the Hologram Lab'); await t.talkThrough();
  await t.panelClick('[data-k=print]'); await p.waitForTimeout(300); await ev(() => __au.seed(null));
  const labAfter = await ev(() => ({ tok: __au.S.tokens, recs: __au.LAB_RECORDS.filter(s => __au.S.friends[s]).length }));
  check(labAfter.tok === labBefore.tok - 5 || labAfter.tok === labBefore.tok - 3, `a print costs 5 tokens (2 back for a repeat): ${labBefore.tok} → ${labAfter.tok}, records ${labBefore.recs} → ${labAfter.recs}`);
  await t.closeCards(); if (await t.mode() === 'panel') await p.click('#panel .close');
  // ---- event visitor on Mole Day, once
  await ev(() => { window.__auDate = '2026-10-23T12:00:00'; __au.buildEnts(); });
  const wild = await ev(() => { const A = __au.AREAS.mines; const out = []; A.ents(__au.S.flags, e => { if (/^wild/.test(e.id)) out.push([e.x, e.y]); }); return out[0]; });
  await t.use(wild[0], wild[1]); await t.talkThrough();
  const evs = await ev(() => __au.S.events.slice());
  check(evs.includes('moleday'), 'on 23 October a sparkle brings the Mole Day visitor (event-only find)');
  await t.use(wild[0], wild[1]); await t.talkThrough();
  check(await ev(() => __au.MODE === 'enc' && __au.ENC.id === 'wild'), 'after the visitor, the same sparkle goes back to normal finds');
  await ev(() => { window.__auDate = null; });
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
