const { chromium, devices } = (()=>{try{return require('playwright')}catch(e){return require('/opt/npm-tools/node_modules/playwright')}})();
const URL = 'file://' + require('path').resolve(__dirname, '../atom-underground-site/index.html') + '#autest';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  const ev = (f, a) => p.evaluate(f, a);
  const check = (c, m) => { console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) errs.push('FAIL ' + m); };
  await p.goto(URL); await p.waitForTimeout(500);
  await p.click('[data-k=new]'); await p.fill('.nm', 'Pad'); await p.click('[data-k=go]'); await p.waitForTimeout(600);
  for (let i = 0; i < 40 && await ev(() => __au.MODE) === 'dialog'; i++) { const ch = await ev(() => !!(__au.DLG.cur && __au.DLG.cur.choices)); if (ch) { await p.click('#dlgChoices button:has-text("Skip")'); } else await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); }); await p.waitForTimeout(40); }
  // d-pad: touch press on right side, slide to up side, release
  const r = await p.$eval('#pad', e => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width }; });
  const cdp = await ctx.newCDPSession(p);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const keys = () => ev(() => JSON.stringify(Object.entries(KEYS).filter(([k, v]) => v).map(([k]) => k)));
  await touch('touchStart', r.x + r.w * .35, r.y); await p.waitForTimeout(50);
  check(await keys() === '["right"]', 'touching the right side holds right');
  const x0 = await ev(() => __au.P.x); await p.waitForTimeout(500);
  check(await ev(() => __au.P.x) > x0, 'player walks right while held');
  await touch('touchMove', r.x + r.w * .1, r.y - r.w * .35); await p.waitForTimeout(50);
  check(await keys() === '["up"]', 'sliding the thumb to the top switches to up without lifting');
  await touch('touchMove', r.x + 2, r.y + 2); await p.waitForTimeout(50);
  check(await keys() === '[]', 'center of the pad is a dead zone');
  await touch('touchMove', r.x - r.w * .35, r.y + 4); await p.waitForTimeout(50);
  check(await keys() === '["left"]', 'sliding to the left side switches to left');
  await touch('touchEnd'); await p.waitForTimeout(50);
  check(await keys() === '[]', 'lifting the thumb stops movement');
  await p.waitForTimeout(400);
  // A and B still work by touch
  for (let i = 0; i < 60 && await ev(() => __au.MODE) !== 'world'; i++) { if (await ev(() => !!(__au.DLG.cur && __au.DLG.cur.choices))) await p.click('#dlgChoices button >> nth=-1'); else await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); }); await p.waitForTimeout(40); }
  await ev(() => __au.say([['sign', 'one'], ['sign', 'two']])); await p.waitForTimeout(100);
  const a = await p.$eval('#btnA', e => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; });
  await touch('touchStart', a.x, a.y); await touch('touchEnd'); await p.waitForTimeout(60);
  await touch('touchStart', a.x, a.y); await touch('touchEnd'); await p.waitForTimeout(60);
  check(await ev(() => __au.DLG.cur && __au.DLG.cur.text === 'two'), 'A button advances dialogue by touch');
  for (let i = 0; i < 4; i++) { await touch('touchStart', a.x, a.y); await touch('touchEnd'); await p.waitForTimeout(60); }
  // CSS checks
  check(await ev(() => getComputedStyle(document.documentElement).touchAction === 'manipulation'), 'page blocks double-tap zoom');
  await ev(() => __au.openMenu('notes')); await p.waitForTimeout(150);
  check(await p.$eval('.note', e => parseFloat(getComputedStyle(e).fontSize) >= 16), 'notes box text is 16px (no iPhone zoom on typing)');
  await p.click('.tabs [data-t=save]'); check(await p.$eval('.paste', e => parseFloat(getComputedStyle(e).fontSize) >= 16), 'Save Code box text is 16px');
  check(await ev(() => getComputedStyle(document.querySelector('#dlgText')).webkitUserSelect === 'none' || getComputedStyle(document.querySelector('#dlgText')).userSelect === 'none'), 'dialogue text cannot be accidentally selected');
  await p.click('#panel .close');
  // encounter: taps during an overlying conversation are ignored; no stale text
  await ev(() => { __au.startEncounter('hydrogen'); }); await p.waitForTimeout(150);
  await ev(() => __au.say([['mom', 'Testing a conversation over the encounter.']])); await p.waitForTimeout(80);
  await ev(() => __au.encCommand('scan'));
  check(await ev(() => __au.ENC.state === 'choose' && !__au.ENC.scanned), 'command taps are ignored while a conversation is on top');
  for (let i = 0; i < 5 && await ev(() => __au.MODE) === 'dialog'; i++) await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); });
  await ev(() => { document.querySelector('#encMsg').innerHTML = 'STALE'; document.querySelector('#enc').classList.remove('on'); __au.setMode('world'); __au.startEncounter('drab'); }); await p.waitForTimeout(150);
  check(await p.$eval('#encMsg', e => !e.innerText.includes('STALE')), 'new encounter starts without the last one’s text');
  // manifest + icons linked
  check(await ev(() => !!document.querySelector('link[rel=manifest]') && !!document.querySelector('link[rel=apple-touch-icon]')), 'home-screen icon and manifest linked');
  console.log('\n' + (errs.join('\n') || 'NO ERRORS'));
  await b.close();
  if (errs.length) process.exitCode = 1;
})().catch(e => { console.log('CRASH', e.message); process.exit(1); });
