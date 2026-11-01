// A seeded "monkey": on every map, in a game halfway through and in a finished one, press arrow keys, A and B at random
// and tap whatever buttons appear, the way a curious player might, and fail on any page error or console error. It finds
// crashes the scripted suites don't reach. Reproducible: the same seed gives the same presses. Genuine input only
// (keyboard and clicks); the #autest hook only puts the Captain on each map and reads the mode.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const code = f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8').trim();
let seed = 20261102; const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296;
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const load = async c => { await ev(() => __au.toTitle()); await p.waitForTimeout(200); await p.click('[data-k=code]'); await p.fill('.paste', c); await p.click('[data-k=chk]'); await p.waitForTimeout(150); await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough(); };
  const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  const play = async (steps) => {
    for (let i = 0; i < steps; i++) {
      const m = await t.mode(), r = rnd();
      if (m === 'enc') { await ev(() => { try { __au.closePanel(true); endEncounter(); } catch (e) { } __au.setMode('world'); }); continue; } // fights are covered by their own suites
      if (await ev(() => document.querySelector('#panel.on') !== null)) {
        const n = await ev(() => document.querySelectorAll('#panel.on button:not([disabled])').length);
        if (n && r < .6) { const k = Math.floor(rnd() * n); await ev(k => { const b = document.querySelectorAll('#panel.on button:not([disabled])')[k]; if (b && !/data-k="(new|del|code|import|wipe|reset)"/.test(b.outerHTML) && !b.closest('.tabs')) b.click(); }, k); }
        else await ev(() => __au.closePanel(true));
        await p.waitForTimeout(60); continue;
      }
      if (m === 'dialog') {
        const ch = await ev(() => document.querySelectorAll('#dlgChoices button').length);
        if (ch && r < .5) await p.click(`#dlgChoices button >> nth=${Math.floor(rnd() * ch)}`); else await p.keyboard.press('z');
        await p.waitForTimeout(60); continue;
      }
      if (m !== 'world') { await p.waitForTimeout(120); continue; }
      if (r < .62) { const k = KEYS[Math.floor(rnd() * 4)]; await p.keyboard.down(k); await p.waitForTimeout(80 + Math.floor(rnd() * 220)); await p.keyboard.up(k); }
      else if (r < .9) await p.keyboard.press('z');
      else await p.keyboard.press('x');
      await p.waitForTimeout(40);
    }
    for (let i = 0; i < 20 && await t.mode() !== 'world'; i++) { await t.talkThrough(); await t.closeCards(); await ev(() => __au.closePanel(true)); await p.waitForTimeout(80); }
  };
  for (const [fixture, label, extra] of [['act1-complete.txt', 'halfway (after Act I)', null], ['act3-complete.txt', 'finished, everything after the ending open', { partyAsk: true, partyDone: true, qStamp: 3, qLily: 1, qTag: 2, foxSlide: true }]]) {
    await load(code(fixture));
    if (extra) await ev(x => { Object.assign(__au.S.flags, x); __au.saveGame(); }, extra);
    const maps = await ev(() => Object.keys(__au.MAPS).filter(m => !__au.AREAS[m] || areaUnlocked(m, __au.S.flags)));
    const errs0 = t.errs.length;
    for (const m of maps) {
      await ev(m => { const A = __au.AREAS[m], st = A ? A.start : __au.MAPS[m].start; __au.closePanel(true); __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.loadMap(m, st.x, st.y, 'right'); __au.setMode('world'); __au.buildEnts(); }, m);
      await play(50);
    }
    check(t.errs.length === errs0, `${label}: ${maps.length} maps, 50 random presses and taps on each, no page or console errors`);
  }
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
