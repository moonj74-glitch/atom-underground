// Oct 16 (second pass) repair checks: small-phone layout, encounter choices, picker reading, sideways phones,
// follower placement, per-player session state, iPhone audio recovery, read-aloud unlock.
const { chromium, devices } = (()=>{try{return require('playwright')}catch(e){return require('/opt/npm-tools/node_modules/playwright')}})();
const path = require('path');
require('fs').mkdirSync(path.resolve(__dirname, 'shots'), { recursive: true });
const OUT = path.resolve(__dirname, 'shots') + '/fixes-';
const URL = 'file://' + path.resolve(__dirname, '../atom-underground-site/index.html') + '#autest';
const SE = { ...devices['iPhone SE (3rd gen)'], viewport: { width: 375, height: 548 } }; // iPhone SE in Safari, toolbars showing
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const check = (c, m) => { console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) errs.push('FAIL ' + m); };
  const open = async dev => {
    const ctx = await b.newContext(dev); const p = await ctx.newPage();
    p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
    await p.goto(URL); await p.waitForTimeout(400);
    return { ctx, p, ev: (f, a) => p.evaluate(f, a) };
  };
  const newPlayer = async (p, ev, name) => {
    await p.click('[data-k=new]'); await p.fill('.nm', name); await p.click('[data-k=go]'); await p.waitForTimeout(500);
    await ev(() => { const S = __au.S; Object.assign(S.flags, { intro: true, stardust: true, hydrogen: true, leftStation: true, arrived: true }); S.friends.H = { shiny: false, at: 1 }; S.lessons.push('stardust', 'atomic'); });
    for (let i = 0; i < 30 && await ev(() => __au.MODE) === 'dialog'; i++) await ev(() => { __au.DLG.q = []; __au.dlgAdvance(); __au.dlgAdvance(); });
  };
  // everything in sel must sit inside its scroll box (if any) and above the on-screen controls
  const hidden = (ev, sel) => ev(s => { const lim = document.querySelector('#controls').getBoundingClientRect().top, out = [];
    document.querySelectorAll(s).forEach(e => { const r = e.getBoundingClientRect(), box = e.closest('#encSub,#encPick'), br = box ? box.getBoundingClientRect() : { top: 0, bottom: lim };
      if (r.width && (r.bottom > Math.min(lim, br.bottom) + 1 || r.top < br.top - 1)) out.push(e.innerText.split('\n')[0]); }); return out; }, sel);
  const mapFits = ev => ev(() => { const c = $('#world').getBoundingClientRect(), o = $('#objrow').getBoundingClientRect(), k = $('#controls').getBoundingClientRect(); return c.top >= o.bottom - 1 && c.bottom <= k.top + 1; });

  /* ---------- iPhone SE: map, encounter choices, picker ---------- */
  {
    const { ctx, p, ev } = await open(SE);
    await newPlayer(p, ev, 'Small');
    await ev(() => { __au.loadMap('town', 16, 20, 'down'); __au.setMode('world'); }); await p.waitForTimeout(300);
    check(await mapFits(ev), 'SE: map stays between the objective text and the controls after the objective grows');
    await p.screenshot({ path: OUT + 'se-town.png' });
    await ev(() => __au.startEncounter('sodium')); await p.waitForTimeout(250);
    await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(150);
    check((await hidden(ev, '#encSub button')).length === 0, 'SE: every ACT choice and Back is visible without scrolling');
    await p.screenshot({ path: OUT + 'se-act.png' });
    await p.click('#encSub .back'); await p.waitForTimeout(100);
    check(await ev(() => __au.ENC.state === 'choose' && /bouncing off the walls/.test(document.querySelector('#encMsg').innerText)), 'Back returns to the commands and keeps the last message');
    await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(100); await ev(() => __au.encCommand('mom')); await p.waitForTimeout(100);
    check(await ev(() => document.querySelector('#encSub').hidden && /Mom/.test(document.querySelector('#encMsg').innerText)), 'tapping another command closes the open choices and shows its result');
    await p.click('#encCont'); await p.waitForTimeout(100);
    await p.click('#encCmds [data-c=kit]'); await p.waitForTimeout(150);
    check(await ev(() => { const s = document.querySelector('#encSub'), f = s.querySelector('button').getBoundingClientRect(), r = s.getBoundingClientRect(); return f.top >= r.top && f.bottom <= r.bottom; }), 'SE: a long KIT list starts at the top of its box (scrolls inside it)');
    await p.screenshot({ path: OUT + 'se-kit.png' });
    await p.keyboard.press('Escape'); await p.waitForTimeout(80);
    check(await ev(() => __au.ENC.state === 'choose' && document.querySelector('#encSub').hidden), 'B / Esc closes the choices');
    await p.click('#encCmds [data-c=act]'); await p.click('#encSub button >> nth=0'); await p.waitForTimeout(150);
    check((await hidden(ev, '#encPick .pick button')).length === 0, 'SE: all 20 elements in the picker are visible (17, chlorine, was hidden)');
    check(await ev(() => /SCAN first/.test(document.querySelector('.pk-tip').innerText)), 'picker suggests SCAN before scanning');
    await p.keyboard.press('Escape'); await p.waitForTimeout(80);
    check(await ev(() => document.querySelector('#encPick').hidden && __au.ENC.state === 'choose'), 'B / Esc closes the picker too');
    await ev(() => __au.encCommand('scan')); await p.waitForTimeout(80);
    await ev(() => encChoose()); // skip the dodge round
    await p.click('#encCmds [data-c=act]'); await p.click('#encSub button >> nth=0'); await p.waitForTimeout(150);
    check(await ev(() => /Scanner reading: 11 protons/.test(document.querySelector('.pk-tip').innerText)), 'picker shows the scanner reading after a SCAN');
    await p.screenshot({ path: OUT + 'se-picker.png' });
    await p.click('#encPick [data-k=x]'); await p.waitForTimeout(80);
    // larger text setting still fits
    await ev(() => { __au.S.set.text = 'xl'; document.documentElement.dataset.text = 'xl'; }); await p.waitForTimeout(200);
    await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(150);
    check(await ev(() => { const s = document.querySelector('#encSub'), f = s.querySelector('button').getBoundingClientRect(); return f.bottom <= s.getBoundingClientRect().bottom && f.bottom <= document.querySelector('#controls').getBoundingClientRect().top; }), 'SE + extra-large text: choices still open inside the box');
    await p.screenshot({ path: OUT + 'se-act-xl.png' });
    await ctx.close();
  }

  /* ---------- iPhone 13 in Safari: boss choices ---------- */
  {
    const { ctx, p, ev } = await open(devices['iPhone 13']);
    await newPlayer(p, ev, 'Boss');
    await ev(() => { __au.loadMap('town', 26, 5, 'up'); __au.setMode('world'); __au.startEncounter('drab'); }); await p.waitForTimeout(200);
    for (let i = 0; i < 10 && await ev(() => __au.MODE) === 'dialog'; i++) await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); });
    await p.click('#encCmds [data-c=scan]'); await p.waitForTimeout(150);
    check((await hidden(ev, '#encSub button')).length === 0, 'iPhone 13: "Scan Resident B" and Back are visible (were under the controls)');
    await p.click('#encSub button >> nth=0'); await p.waitForTimeout(100); await ev(() => encChoose());
    await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(150);
    check((await hidden(ev, '#encSub button')).length === 0, 'iPhone 13: every boss ACT choice is visible');
    await p.click('#encSub button:has-text("Identify Resident A")'); await p.waitForTimeout(150);
    check(await ev(() => /Resident A scanned at 8 protons/.test(document.querySelector('.pk-tip').innerText)), 'boss picker shows Resident A’s reading');
    await p.click('#encPick [data-k=x]'); await p.click('#encCmds [data-c=act]'); await p.click('#encSub button:has-text("Identify Resident B")'); await p.waitForTimeout(150);
    check(await ev(() => /SCAN Resident B first/.test(document.querySelector('.pk-tip').innerText)), 'boss picker asks to scan Resident B when B wasn’t scanned');
    await p.click('#encPick .pick button[data-n="6"]'); await p.waitForTimeout(150);
    check(await ev(() => __au.ENC.resB === true), 'identifying from the picker still works');
    await ctx.close();
  }

  /* ---------- sideways phone ---------- */
  {
    const { ctx, p, ev } = await open(devices['iPhone 13']);
    await newPlayer(p, ev, 'Turn');
    await ev(() => { __au.loadMap('town', 5, 12, 'up'); __au.setMode('world'); __au.startEncounter('sodium'); }); await p.waitForTimeout(200);
    await ev(() => __au.startDodge()); await p.waitForTimeout(300);
    await p.setViewportSize({ width: 664, height: 390 }); await p.waitForTimeout(300);
    check(await ev(() => getComputedStyle(document.querySelector('#rotate')).display !== 'none'), 'sideways phone shows “Turn your phone upright”');
    check(await ev(() => __au.AR.paused === true), 'a dodge round pauses while the phone is sideways');
    await p.screenshot({ path: OUT + 'sideways.png' });
    const shields = await ev(() => __au.S.shields); await p.waitForTimeout(1500);
    check(await ev(() => __au.S.shields) === shields && await ev(() => __au.ENC.state === 'dodge'), 'nothing can hit you while paused');
    await p.setViewportSize({ width: 390, height: 664 }); await p.waitForTimeout(300);
    check(await ev(() => getComputedStyle(document.querySelector('#rotate')).display === 'none' && __au.AR.paused === false && __au.AR.ready > 2), 'turning upright hides the notice and resumes after a countdown');
    await ctx.close();
    const desk = await b.newContext({ viewport: { width: 900, height: 420 } }); const dp = await desk.newPage(); await dp.goto(URL); await dp.waitForTimeout(300);
    check(await dp.evaluate(() => getComputedStyle(document.querySelector('#rotate')).display === 'none'), 'a short desktop window (mouse) is not blocked');
    await desk.close();
  }

  /* ---------- followers, per-player state, audio, read-aloud ---------- */
  {
    const { ctx, p, ev } = await open(devices['iPhone 13']);
    await newPlayer(p, ev, 'Fox');
    const spots = await ev(() => [[2, 20], [21, 6], [1, 21], [12, 18], [16, 20]].map(([x, y]) => { __au.loadMap('town', x, y, 'down'); return FOL.map(f => [f.x, f.y, __au.passable(f.x, f.y) || (f.x === x && f.y === y)]); }));
    check(spots.every(s => s.every(f => f[2])), 'fox and Dad never start inside a wall, the stream, the pool or the campfire');
    check(JSON.stringify(spots[4][0].slice(0, 2)) === '[16,21]', 'arrival in Tag Town still puts them just behind the player');
    await ev(() => { __au.S.flags.secretOpen = false; __au.loadMap('town', 9, 21, 'left'); __au.setMode('world'); });
    await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(170); await p.keyboard.up('ArrowLeft'); await p.waitForTimeout(250);
    for (let i = 0; i < 5 && await ev(() => __au.MODE) === 'dialog'; i++) await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); });
    check(await ev(() => !!foxSeek), 'fox runs to the secret crystal for this player');
    await ev(() => { __au.saveGame(); __au.toTitle(); }); await p.waitForTimeout(200);
    await newPlayer(p, ev, 'Second');
    check(await ev(() => foxSeek === null && Object.keys(HINTSTEP).length === 0), 'switching players clears the fox chase and Mom’s hint level');
    // iPhone audio that was 'interrupted' (lock screen, call) restarts on the next tap
    const resumed = await ev(() => { let n = 0; const real = AC; AC = { state: 'interrupted', resume() { n++; return Promise.resolve(); } }; document.querySelector('#hudName').dispatchEvent(new Event('touchend', { bubbles: true })); document.body.click(); AC = real; return n; });
    check(resumed >= 1, 'audio stuck “interrupted” is resumed on the next tap');
    // music chain is fully released when the music changes
    await ev(() => { __au.S.set.music = true; music('battle'); }); await p.waitForTimeout(100);
    check(await ev(() => { const ns = MUS.nodes; music('boss'); return Array.isArray(ns) && ns.length === 5 && MUS.nodes !== ns; }), 'music change hands off to a new chain (old one is disconnected)');
    // read-aloud: turning it on speaks inside the tap (what iPhone needs)
    const spoken = await ev(async () => { const said = []; if (!window.speechSynthesis) return ['no-api']; const real = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = u => said.push(u.text);
      __au.S.set.narr = false; __au.openMenu('settings'); await new Promise(r => setTimeout(r, 120)); document.querySelector('[data-s=narr]').click(); await new Promise(r => setTimeout(r, 50)); speechSynthesis.speak = real; __au.closePanel(true); return said; });
    check(spoken.includes('Read aloud is on.') || spoken[0] === 'no-api', 'turning on Read aloud speaks a confirmation right away');
    await ctx.close();
  }
  console.log('\n' + (errs.join('\n') || 'NO ERRORS'));
  await b.close();
  if (errs.length) process.exitCode = 1;
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
