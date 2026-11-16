// Tap to walk (src/play.js): on a touch screen, tapping the world walks the Captain there along a path, and tapping
// someone or something walks up to it and interacts. Real taps on the canvas (Playwright's touchscreen, iPhone 13);
// the #autest hook only reads state and puts the Captain at a starting spot.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  const put = (m, x, y) => ev(([m, x, y]) => { __au.loadMap(m, x, y, 'down'); __au.setMode('world'); __au.buildEnts(); }, [m, x, y]);
  // the screen point at the middle of a tile, in page coordinates
  const at = (x, y) => ev(([x, y]) => { const r = document.querySelector('#world').getBoundingClientRect(), [sx, sy] = scr(x * TS + 8, y * TS + 8), d = document.querySelector('#world').width / r.width; return [r.left + sx / d, r.top + sy / d]; }, [x, y]);
  const tap = async (x, y) => { const [px, py] = await at(x, y); await p.touchscreen.tap(px, py); };
  const settle = async () => { for (let i = 0; i < 80; i++) { const s = await ev(() => ({ m: __au.P.moving, a: !!AUTO.path })); if (!s.m && !s.a) return; await p.waitForTimeout(60); } };
  // the walk records every tile it stands on, to check that it never crosses the pad
  await ev(() => { window.__steps = []; const o = window.onStep; window.onStep = (x, y) => { window.__steps.push([__au.S.pos.map, x, y]); return o(x, y); }; });

  // ---- a floor tile across the room, around the Shrink Drive pad
  await put('station', 4, 9); await p.waitForTimeout(300);
  await tap(11, 9); await settle();
  let w = await t.where(), steps = await ev(() => window.__steps);
  check(w.map === 'station' && w.x === 11 && w.y === 9, `tapping a floor tile walks the Captain there (${w.x},${w.y})`);
  check(!steps.some(([m, x, y]) => m === 'station' && x >= 7 && x <= 8 && y >= 7 && y <= 8) && await t.mode() === 'world', 'the walk goes around the Shrink Drive pad instead of across it (no travel menu)');
  check(steps.length >= 7 && steps.length <= 9, `it takes a short way (${steps.length} steps)`);
  // ---- tap a person: walk up, face them, talk
  await tap(13, 5); await settle(); await t.waitMode('dialog', 4000);
  const who = await ev(() => __au.DLG.cur && __au.DLG.cur.who); w = await t.where();
  check(await t.mode() === 'dialog' && who === 'bro' && Math.abs(w.x - 13) + Math.abs(w.y - 5) === 1, `tapping Bro walks up next to him and talks to him (${who} at ${w.x},${w.y} facing ${w.dir})`);
  await t.talkThrough(); await ev(() => { __au.closePanel(true); __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); });
  // ---- the arrow keys take over at once
  await put('station', 2, 9); await p.waitForTimeout(200);
  await tap(13, 9); await p.waitForTimeout(250); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(400); await p.keyboard.up('ArrowUp'); await settle();
  w = await t.where();
  check(w.x < 8 && w.y < 9 && !(await ev(() => !!AUTO.path)), `pressing an arrow key cancels the walk (stopped at ${w.x},${w.y})`);
  // ---- the pad itself is a fine destination: tapping it travels as stepping on it always has
  await put('station', 4, 9); await p.waitForTimeout(200);
  await tap(7, 7); await settle(); await p.waitForTimeout(400);
  check(await t.mode() !== 'world', 'tapping the pad itself walks onto it (and opens the travel choice)');
  await t.talkThrough(); await ev(() => { __au.closePanel(true); __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); });
  // ---- somewhere it can't reach: nothing moves, a brief cross shows
  await put('station', 4, 9); await p.waitForTimeout(200);
  await tap(2, 1); await p.waitForTimeout(300);
  w = await t.where();
  check(w.x === 4 && w.y === 9 && await ev(() => !!AUTO.miss && AUTO.miss.x === 2 && AUTO.miss.y === 1), 'tapping a spot nobody can reach moves nothing and marks it briefly');
  // ---- a tap does nothing outside the world (a dialog is open)
  await ev(() => say([['sign', 'A test line.']])); await p.waitForTimeout(150);
  await tap(10, 9); await p.waitForTimeout(400); w = await t.where();
  check(w.x === 4 && w.y === 9, 'while a dialog is open, a tap on the world does not walk');
  await t.talkThrough();
  // ---- longer walks on a big map, and an exit is only used when tapped
  await put('town', 15, 17); await p.waitForTimeout(300); await ev(() => { window.__steps = []; });
  await tap(10, 11); await settle(); w = await t.where();
  check(w.map === 'town' && w.x === 10 && w.y === 11, `a longer walk in Tag Town, round the corner, arrives (${w.x},${w.y})`);
  // ---- a walk ends when a menu opens or the player changes (found by an independent review, Nov 15)
  await put('station', 2, 9); await p.waitForTimeout(300);
  await tap(13, 9); await p.waitForTimeout(250);
  await p.click('#hudMenu'); await p.waitForTimeout(200);
  const inMenu = await ev(() => AUTO.path);
  await p.click('#panel.on .close'); await p.waitForTimeout(2500); w = await t.where();
  check(inMenu === null && w.x < 13, `opening the menu ends the walk; closing it doesn't restart it (stopped at ${w.x},${w.y})`);
  await put('station', 2, 9); await p.waitForTimeout(300);
  await tap(7, 7); await p.waitForTimeout(200);
  await p.click('#hudMenu'); await p.click('#panel.on [data-t=save]'); await p.click('#panel.on [data-k=title]'); await p.waitForTimeout(400);
  const onTitle = await ev(() => AUTO.path);
  await p.click('.plb'); await p.waitForTimeout(3000);
  check(onTitle === null && await t.mode() === 'world' && !(await ev(() => __au.DLG.cur && /Shrink Drive’s warm/.test(__au.DLG.cur.text || ''))), 'switching player ends the walk: the reopened game doesn’t walk onto the pad by itself');
  check(t.errs.length === 0, 'no page errors');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
