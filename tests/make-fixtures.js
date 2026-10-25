// Makes real Save Codes with an OLDER build (the Oct 16 Phase Zero build), so the current build can be
// tested against genuine old saves. Usage: node tests/make-fixtures.js <path to old index.html>
// The old build's own functions run every step (encounters, puzzles, boss); nothing is hand-written into the save.
const { chromium, devices } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const path = require('path'), fs = require('fs');
const OLD = 'file://' + path.resolve(process.argv[2]) + '#autest';
const OUT = path.resolve(__dirname, 'fixtures'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage(); p.on('dialog', d => d.accept());
  const ev = (f, a) => p.evaluate(f, a);
  const adv = async () => { for (let i = 0; i < 200; i++) { const s = await ev(() => ({ m: __au.MODE, ch: !!(__au.DLG.cur && __au.DLG.cur.choices) })); if (s.m !== 'dialog') return s; if (s.ch) return s; await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); }); await p.waitForTimeout(15); } };
  const pick = async label => { await p.click(`#dlgChoices button:has-text("${label}")`); await p.waitForTimeout(100); };
  const cards = async () => { for (let i = 0; i < 10; i++) { const ok = await p.$('#panel.on [data-k=ok]'); if (!ok) break; await ok.click(); await p.waitForTimeout(150); await adv(); } };
  const at = (m, x, y, d) => ev(([m, x, y, d]) => { __au.loadMap(m, x, y, d); __au.setMode('world'); }, [m, x, y, d]);
  const play = async (name, pin, stopAfter) => {
    await ev(() => __au.toTitle()); await p.waitForTimeout(200);
    await p.click('[data-k=new]'); await p.fill('.nm', name); if (pin) { await p.check('.usepin'); await p.fill('.pin', pin); } await p.click('[data-k=go]'); await p.waitForTimeout(600);
    await adv(); await pick('Skip recap'); await adv();
    await at('station', 11, 5, 'right'); await ev(() => __au.interact()); await adv();
    await p.click('#panel [data-k=try]'); await p.click('#panel .opt[data-i="1"]'); await p.waitForTimeout(1400); await cards(); await adv();
    await at('station', 11, 6, 'down'); await ev(() => __au.interact()); await p.waitForTimeout(200);
    await ev(() => __au.encCommand('act')); await p.click('#encSub button:has-text("Invite it along")'); await p.click('#encCont'); await p.waitForTimeout(200); await cards(); await adv();
    await at('station', 7, 9, 'up'); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(170); await p.keyboard.up('ArrowUp'); await p.waitForTimeout(300); await adv();
    await p.waitForTimeout(5200); await adv();
    // Sodium
    await at('town', 5, 12, 'up'); await ev(() => __au.interact()); await adv();
    await p.click('#panel [data-k=try]'); await p.click('#panel .opt[data-i="1"]'); await p.waitForTimeout(1400); await cards(); await adv();
    await ev(() => __au.encCommand('scan')); await ev(() => { __au.ENC.state = 'choose'; }); await ev(() => __au.identifyResult(11)); await p.click('#encCont'); await p.waitForTimeout(200); await adv(); await cards(); await adv();
    if (stopAfter === 'sodium') return;
    // Carbon + theater
    await at('town', 14, 5, 'up'); await ev(() => __au.interact()); await adv(); await p.click('#panel [data-k=try]'); await p.waitForTimeout(150);
    for (const s of ['graphite', 'rubber', 'glass', 'wood']) await p.click(`.samp[data-s=${s}]`);
    await p.click('[data-k=done]'); await p.waitForTimeout(200); await cards(); await adv();
    await at('town', 6, 5, 'up'); await ev(() => __au.interact()); await adv(); await p.click('.samp[data-s=graphite]'); await p.waitForTimeout(1600); await adv(); await cards(); await adv();
    // bench + oxygen
    await at('town', 19, 18, 'down'); await ev(() => __au.interact()); await adv(); await p.click('#panel [data-k=try]'); await p.waitForTimeout(100);
    const tok = async (i, s) => { await p.click(`.tok[data-i="${i}"]`); await p.click(`.slot[data-s=${s}]`); };
    await tok(1, 'M'); await tok(0, 'L'); await tok(3, 'R'); await p.click('[data-k=check]'); await p.waitForTimeout(1500); await cards(); await adv();
    await at('town', 26, 12, 'up'); await ev(() => __au.interact()); await adv(); await cards(); await adv();
    // Chlorine
    await at('town', 26, 6, 'up'); await ev(() => __au.interact()); await adv();
    await ev(() => __au.encCommand('scan')); await ev(() => { __au.ENC.state = 'choose'; }); await ev(() => __au.identifyResult(17)); await p.click('#encCont'); await p.waitForTimeout(200); await adv(); await cards(); await adv();
    // boss
    await ev(() => { __au.S.shields = 5; __au.S.set.nodmg = true; }); await at('town', 26, 5, 'up'); await ev(() => __au.interact()); await adv(); await pick('Let’s go!'); await adv();
    await ev(() => { __au.ENC.scanA = __au.ENC.scanB = true; __au.ENC.state = 'choose'; __au.bossIdentify('A', 8); }); await p.click('#encCont'); await ev(() => { __au.ENC.state = 'choose'; __au.bossIdentify('B', 6); }); await p.click('#encCont'); await adv();
    await ev(() => { __au.ENC.state = 'choose'; __au.bossCircuit('graphite'); }); await p.click('#encCont'); await p.waitForTimeout(200); await adv(); await p.waitForTimeout(300);
    const mc = await p.$('#panel.on [data-k=ok]'); if (mc) await mc.click(); await p.waitForTimeout(200);
    await ev(() => __au.saveGame());
  };
  await p.goto(OLD); await p.waitForTimeout(500);
  await play('Penny', null, null);
  const done = await ev(() => ({ code: __au.makeSaveCode(), flags: __au.S.flags, friends: Object.keys(__au.S.friends), tokens: __au.S.tokens }));
  fs.writeFileSync(path.join(OUT, 'phase0-complete.txt'), done.code);
  console.log('complete:', JSON.stringify({ flags: Object.keys(done.flags).filter(k => done.flags[k]), friends: done.friends, tokens: done.tokens }));
  await play('Mid', null, 'sodium');
  const mid = await ev(() => ({ code: __au.makeSaveCode(), flags: __au.S.flags, friends: Object.keys(__au.S.friends) }));
  fs.writeFileSync(path.join(OUT, 'phase0-mid.txt'), mid.code);
  console.log('mid:', JSON.stringify({ flags: Object.keys(mid.flags).filter(k => mid.flags[k]), friends: mid.friends }));
  await play('Locked', '2468', null);
  const lk = await ev(() => ({ code: __au.makeSaveCode(), lock: __au.S.lock, bossDone: __au.S.flags.bossDone }));
  fs.writeFileSync(path.join(OUT, 'phase0-locked-2468.txt'), lk.code);
  console.log('locked:', JSON.stringify({ lock: lk.lock, bossDone: lk.bossDone }));
  fs.writeFileSync(path.join(OUT, 'README.txt'), 'Save Codes made by the Oct 16 2026 Phase Zero build (commit b5bdba8) with tests/make-fixtures.js.\nphase0-complete: Phase Zero finished. phase0-mid: in Tag Town after Sodium. phase0-locked-2468: finished, PIN 2468.\n');
  await b.close();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
