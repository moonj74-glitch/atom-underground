// Shared driver for end-to-end tests. Movement uses real key presses along a path; talking uses the A key;
// panels and encounters are answered by clicking the real buttons. The #autest hook is used only to READ
// state (position, mode, map) and, where a test says so, to set up a starting situation.
const { chromium, devices } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const path = require('path'), fs = require('fs');
const SITE = process.env.AU_SITE ? path.resolve(process.env.AU_SITE) : path.resolve(__dirname, '../atom-underground-site/index.html');
const URL = 'file://' + SITE + '#autest';
const SHOTS = path.resolve(__dirname, 'shots'); fs.mkdirSync(SHOTS, { recursive: true });

async function start(devName = 'iPhone 13', opts = {}) {
  const b = await chromium.launch();
  const ctx = await b.newContext(Object.assign({}, devices[devName] || devName, opts));
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  p.on('dialog', d => d.accept());
  await p.goto(URL); await p.waitForTimeout(400);
  const t = { b, ctx, p, errs, log: [] };
  t.ev = (f, a) => p.evaluate(f, a);
  t.check = (c, m) => { console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) errs.push('FAIL ' + m); return c; };
  t.shot = async n => p.screenshot({ path: path.join(SHOTS, n + '.png') });
  t.mode = () => t.ev(() => __au.MODE);
  t.where = () => t.ev(() => ({ map: __au.S.pos.map, x: __au.P.x, y: __au.P.y, dir: __au.P.dir, moving: __au.P.moving }));
  t.waitMode = async (m, ms = 8000) => { const end = Date.now() + ms; while (Date.now() < end) { if (await t.mode() === m) return true; await p.waitForTimeout(60); } return false; };
  t.waitWorld = async (ms = 8000) => t.waitMode('world', ms);
  // advance dialogue with the A key; stop at a choice
  t.talkThrough = async (max = 120) => { for (let i = 0; i < max; i++) { const st = await t.ev(() => ({ m: __au.MODE, ch: !!(__au.DLG.cur && __au.DLG.cur.choices), typing: __au.DLG.typing })); if (st.m !== 'dialog') return st; if (st.ch && !st.typing) return st; await p.keyboard.press('z'); await p.waitForTimeout(st.typing ? 30 : 60); } return { m: await t.mode() }; };
  t.choose = async label => { await t.talkThrough(); await p.click(`#dlgChoices button:has-text("${label}")`); await p.waitForTimeout(150); };
  t.A = async () => { await p.keyboard.press('z'); await p.waitForTimeout(150); };
  // walk to (x, y) by holding arrow keys one tile at a time along a shortest path (avoiding exit tiles unless it is the goal)
  t.walkTo = async (x, y, opts = {}) => {
    for (let guard = 0; guard < 400; guard++) {
      const w = await t.where();
      if (w.x === x && w.y === y) return true;
      if (await t.mode() !== 'world') { if (opts.talk !== false) await t.talkThrough(); if (await t.mode() !== 'world') return false; }
      const step = await t.ev(([gx, gy]) => {
        const P = __au.P, S = __au.S, A = __au.AREAS[S.pos.map];
        const exits = new Set(((A && A.exits) || []).map(e => e.x + ',' + e.y));
        const q = [[P.x, P.y]], prev = new Map([[P.x + ',' + P.y, null]]);
        while (q.length) { const [cx, cy] = q.shift(); if (cx === gx && cy === gy) break;
          for (const [dx, dy, d] of [[0, -1, 'up'], [0, 1, 'down'], [-1, 0, 'left'], [1, 0, 'right']]) { const nx = cx + dx, ny = cy + dy, k = nx + ',' + ny; if (prev.has(k)) continue; if (!__au.passable(nx, ny)) continue; if (exits.has(k) && !(nx === gx && ny === gy)) continue; prev.set(k, [cx, cy, d]); q.push([nx, ny]); } }
        let k = gx + ',' + gy; if (!prev.has(k)) return null; let first = null;
        while (prev.get(k)) { const [px, py, d] = prev.get(k); first = d; k = px + ',' + py; }
        return first;
      }, [x, y]);
      if (!step) return false;
      const key = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[step];
      const before = await t.where();
      // press until the step starts, release (so exactly one tile is walked), then wait for the step to finish
      await p.keyboard.down(key);
      for (let i = 0; i < 20; i++) { await p.waitForTimeout(15); const n = await t.where(); if (n.moving || n.x !== before.x || n.y !== before.y || n.map !== before.map) break; }
      await p.keyboard.up(key);
      for (let i = 0; i < 40; i++) { const n = await t.where(); if (!n.moving || n.map !== before.map) break; await p.waitForTimeout(20); }
      await p.waitForTimeout(10);
    }
    return false;
  };
  // walk next to (x, y), face it, press A
  t.use = async (x, y) => {
    const spots = await t.ev(([x, y]) => [[x, y + 1, 'up'], [x, y - 1, 'down'], [x - 1, y, 'right'], [x + 1, y, 'left']].filter(([a, b]) => __au.passable(a, b) || (__au.P.x === a && __au.P.y === b)), [x, y]);
    for (const [a, b2, d] of spots) {
      if (await t.walkTo(a, b2)) {
        const key = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[d];
        await p.keyboard.down(key); await p.waitForTimeout(60); await p.keyboard.up(key); await p.waitForTimeout(80);
        await t.A(); return true;
      }
    }
    return false;
  };
  t.travelExit = async (x, y, map) => { await t.walkTo(x, y); for (let i = 0; i < 60; i++) { const w = await t.where(); if (w.map === map && await t.mode() === 'world') break; if (await t.mode() === 'dialog') await t.talkThrough(); await p.waitForTimeout(100); } return (await t.where()).map === map; };
  // encounters: real button clicks; dodge rounds play out in real time
  t.cmd = async c => { await waitEncChoose(t); await p.click(`#encCmds [data-c=${c}]`); await p.waitForTimeout(150); };
  t.sub = async label => { await p.click(`#encSub button:has-text("${label}")`); await p.waitForTimeout(150); };
  t.pick = async n => { await p.click(`#encPick .pick button[data-n="${n}"]`); await p.waitForTimeout(150); };
  t.cont = async () => { await p.waitForSelector('#encCont', { timeout: 8000 }); await p.click('#encCont'); await p.waitForTimeout(150); };
  t.settle = async () => { // after a result: continue, ride out any dodge round, return to choosing
    for (let i = 0; i < 200; i++) {
      const s = await t.ev(() => ({ m: __au.MODE, st: __au.ENC.state }));
      if (s.m === 'dialog') { await t.talkThrough(); continue; }
      if (s.m !== 'enc') return s.m;
      if (s.st === 'result') { await p.click('#encCont'); await p.waitForTimeout(120); continue; }
      if (s.st === 'choose' || s.st === 'sub') return 'choose';
      await p.waitForTimeout(150);
    }
    return 'timeout';
  };
  t.panelClick = async sel => { await p.waitForSelector('#panel.on ' + sel, { timeout: 8000 }); await p.click('#panel.on ' + sel); await p.waitForTimeout(120); };
  t.closeCards = async () => { // click through join / luminary / mission cards
    for (let i = 0; i < 20; i++) { const m = await t.mode(); if (m !== 'panel') return; const ok = await p.$('#panel.on [data-k=ok]'); if (!ok) return; await ok.click(); await p.waitForTimeout(250); if (await t.mode() === 'dialog') await t.talkThrough(); }
  };
  t.finish = async () => { for (let i = 0; i < 8; i++) { await t.talkThrough(); await t.closeCards(); await p.waitForTimeout(120); const m = await t.mode(); if (m === 'world' || m === 'enc') return m; if (m === 'dialog' && await t.ev(() => !!(__au.DLG.cur && __au.DLG.cur.choices))) return m; } return t.mode(); };
  t.reloadPick = async (nth = -1) => { await p.reload(); await p.waitForSelector('.plb', { timeout: 10000 }); await p.waitForTimeout(200); await p.click(`.plb >> nth=${nth}`); await t.waitMode('world', 6000); await p.waitForTimeout(300); await t.talkThrough(); };
  t.done = async () => { console.log('\n' + (errs.join('\n') || 'NO ERRORS')); await b.close(); if (errs.length) process.exitCode = 1; };
  return t;
}
async function waitEncChoose(t) { for (let i = 0; i < 200; i++) { const s = await t.ev(() => ({ m: __au.MODE, st: __au.ENC.state })); if (s.m === 'enc' && (s.st === 'choose' || s.st === 'sub')) return; if (s.m === 'dialog') await t.talkThrough(); else if (s.m === 'enc' && s.st === 'result') { await t.p.click('#encCont'); } await t.p.waitForTimeout(120); } }
module.exports = { start, SITE, SHOTS };
