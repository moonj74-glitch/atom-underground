// Save safety and the three handler repairs, with injected storage failures and stale callbacks.
// Focused test: the #autest hook sets up states and injects failures by replacing Storage/JSON/clipboard methods in the
// page; the Menu buttons (Save tab: Copy, Switch player) and the title screen are clicked for real.
// Injected failures (exactly): (a) an invalid state (tokens = -5); (b) JSON.stringify throwing once; (c) a damaged primary
// ('{"broken":') and an invalid-but-parseable primary; (d) localStorage.getItem throwing for the primary key;
// (e) localStorage.setItem throwing QuotaExceededError for the primary key; (f) getItem throwing after a successful write;
// (g) setItem throwing for every key while Switch player / recovery saves run; (h) clipboard writeText rejecting, with
// execCommand('copy') returning false, throwing, or returning true; (i) writeText held pending while the screen,
// the tab (A→B→A) or the player changes.
const { start } = require('./lib');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const expectConsole = re => { const i = t.errs.findIndex(e => re.test(e)); if (i >= 0) t.errs.splice(i, 1); return i >= 0; };
  const watchToasts = () => ev(() => { if (window.__toastWrapped) { window.__toasts = []; return; } const orig = toast; window.__toasts = []; window.toast = (m, ms) => { window.__toasts.push(m); return orig(m, ms); }; window.__toastWrapped = true; });
  const toasts = () => ev(() => window.__toasts.slice());
  const slots = () => ev(() => ({ pri: localStorage.getItem('atomUnderground.player.' + __au.S.id), bak: localStorage.getItem('atomUnderground.player.' + __au.S.id + '.bak') }));
  const newPlayer = async name => { await p.click('[data-k=new]'); await p.fill('.nm', name); await p.click('[data-k=go]'); await p.waitForTimeout(500); await ev(() => { __au.DLG.q = []; __au.S.flags.intro = true; __au.setMode('world'); __au.closePanel(true); }); };
  await newPlayer('Bee'); await ev(() => __au.saveGame());              // a second player, used for A→B→A
  await ev(() => __au.toTitle()); await p.waitForTimeout(200);
  await newPlayer('Ada');
  await ev(() => { __au.S.tokens = 11; __au.saveGame(); __au.S.tokens = 22; __au.saveGame(); });
  let s0 = await slots();
  check(JSON.parse(s0.pri).tokens === 22 && JSON.parse(s0.bak).tokens === 11, 'baseline: primary holds the latest save, backup the one before');

  // (a) invalid state
  const a = await ev(() => { const before = __au.S.saved; __au.S.tokens = -5; const ok = __au.saveGame(); return { ok, savedKept: __au.S.saved === before, ram: __au.S.tokens }; });
  let s1 = await slots();
  check(!a.ok && a.savedKept && a.ram === -5 && s1.pri === s0.pri && s1.bak === s0.bak && expectConsole(/save refused \(Discovery Tokens\)/), 'invalid state: save refused, both slots untouched, “last saved” time unchanged, memory left as it was');
  check(/Not saved/.test(await p.textContent('#saveChip')), 'the save chip says “Not saved” after a refused save');
  await ev(() => { __au.S.tokens = 22; });

  // (b) serialization failure
  const b = await ev(() => { const real = JSON.stringify; let once = true; JSON.stringify = function (...x) { if (once) { once = false; throw new Error('injected'); } return real.apply(this, x); }; const ok = __au.saveGame(); JSON.stringify = real; return ok; });
  s1 = await slots();
  check(!b && s1.pri === s0.pri && s1.bak === s0.bak && expectConsole(/save refused \(could not be written out\)/), 'a save that can’t be serialized is refused; both slots untouched');

  // (c) damaged primary never replaces a usable backup; an invalid-but-parseable one doesn't either
  await ev(() => localStorage.setItem('atomUnderground.player.' + __au.S.id, '{"broken":'));
  const c1 = await ev(() => { __au.S.tokens = 33; return __au.saveGame(); });
  let s2 = await slots();
  check(c1 && s2.bak === s0.bak && JSON.parse(s2.pri).tokens === 33, 'damaged primary: new save written, the usable backup kept (not replaced by the damaged one)');
  await ev(() => { const st = JSON.parse(localStorage.getItem('atomUnderground.player.' + __au.S.id)); st.tokens = -1; localStorage.setItem('atomUnderground.player.' + __au.S.id, JSON.stringify(st)); });
  const c2 = await ev(() => { __au.S.tokens = 34; return __au.saveGame(); });
  s2 = await slots();
  check(c2 && s2.bak === s0.bak && JSON.parse(s2.pri).tokens === 34, 'invalid-but-readable primary: not rotated into the backup');
  await ev(() => { __au.S.tokens = 35; __au.saveGame(); });
  s2 = await slots();
  check(JSON.parse(s2.bak).tokens === 34 && JSON.parse(s2.pri).tokens === 35, 'a valid primary is still rotated into the backup as before');

  // (d) a read error is not taken as "no save": the backup is left alone
  const d = await ev(() => { const key = 'atomUnderground.player.' + __au.S.id, real = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { if (k === key) throw new DOMException('injected', 'SecurityError'); return real.call(this, k); }; __au.S.tokens = 36; const ok = __au.saveGame(); Storage.prototype.getItem = real; return ok; });
  let s3 = await slots();
  check(d && JSON.parse(s3.bak).tokens === 34 && JSON.parse(s3.pri).tokens === 36, 'primary unreadable: backup left untouched, new primary written');

  // (e) a failed primary write: false, old “last saved” time, memory kept, disk unchanged
  s0 = await slots();
  const e = await ev(() => { const key = 'atomUnderground.player.' + __au.S.id, real = Storage.prototype.setItem; const before = __au.S.saved; Storage.prototype.setItem = function (k, v) { if (k === key) throw new DOMException('injected', 'QuotaExceededError'); return real.call(this, k, v); }; __au.S.tokens = 77; const ok = __au.saveGame(); Storage.prototype.setItem = real; return { ok, savedKept: __au.S.saved === before, ram: __au.S.tokens }; });
  s3 = await slots();
  check(!e.ok && e.savedKept && e.ram === 77 && JSON.parse(s3.pri).tokens === 36, 'failed write: reports failure, keeps the previous “last saved” time and the unsaved progress in memory; disk unchanged');
  check(/Not saved/.test(await p.textContent('#saveChip')), 'the chip says “Not saved” after the failed write');
  check(await ev(() => __au.saveGame()) && /Saved/.test(await p.textContent('#saveChip')), 'the next successful save clears “Not saved”');

  // (f) verification: a read-back failure is "unknown", never success
  const f = await ev(() => { const key = 'atomUnderground.player.' + __au.S.id, real = Storage.prototype.getItem; let n = 0; Storage.prototype.getItem = function (k) { if (k === key && ++n === 2) throw new DOMException('injected', 'SecurityError'); return real.call(this, k); }; const r = __au.saveVerified(); Storage.prototype.getItem = real; return r; });
  check(f === 'unknown' && await ev(() => __au.saveVerified()) === 'ok', 'saveVerified: “unknown” when the read-back fails, “ok” when the save reads back unchanged');

  // (g) Switch player
  await watchToasts();
  await p.click('#hudMenu'); await p.click('.tabs [data-t=save]');
  const g1 = await ev(() => { window.__realSet = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new DOMException('injected', 'QuotaExceededError'); }; __au.S.tokens = 88; return { pid: __au.S.id }; });
  await p.click('#panel [data-k=title]'); await p.waitForTimeout(150);
  const g2 = await ev(() => ({ mode: __au.MODE, title: !document.querySelector('#title').hidden, pid: __au.S.id, ram: __au.S.tokens, panel: !!document.querySelector('#panel.on [data-k=title]') }));
  check(g2.mode === 'panel' && !g2.title && g2.pid === g1.pid && g2.ram === 88 && g2.panel && (await toasts()).some(m => /stays open/.test(m)), 'Switch player with a failing save: stays in this game, on the Save tab, progress in memory kept');
  await ev(() => { Storage.prototype.setItem = window.__realSet; });
  await p.click('#panel [data-k=title]'); await p.waitForTimeout(250);
  check(await ev(() => __au.MODE === 'title' && JSON.parse(localStorage.getItem('atomUnderground.player.' + __au.plist().find(x => x.name === 'Ada').id)).tokens === 88), 'Switch player with a working save: saves (88 tokens) and goes to the title screen');

  // recovery notice: success, failed save, and stale callbacks
  const ada = await ev(() => __au.plist().find(x => x.name === 'Ada').id), bee = await ev(() => __au.plist().find(x => x.name === 'Bee').id);
  const dropH = id => ev(id => { const k = 'atomUnderground.player.' + id, st = JSON.parse(localStorage.getItem(k)); st.flags.hydrogen = true; delete st.friends.H; localStorage.setItem(k, JSON.stringify(st)); }, id);
  const pick = async id => { await p.click(`.plb[data-id="${id}"]`); await p.waitForTimeout(80); };
  await dropH(ada); await p.reload(); await p.waitForTimeout(500); await watchToasts();
  await pick(ada); await p.waitForTimeout(900);
  check((await toasts()).includes('Recovered: Hydrogen.') && await ev(id => !!JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).friends.H, ada), 'recovery with a working save: “Recovered: Hydrogen.” only after it was saved and read back');
  await ev(() => __au.toTitle());
  await dropH(ada); await p.reload(); await p.waitForTimeout(500); await watchToasts();
  await ev(() => { window.__realSet = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new DOMException('injected', 'QuotaExceededError'); }; });
  await pick(ada); await p.waitForTimeout(900);
  const r2 = await ev(id => ({ toasts: window.__toasts.slice(), ram: !!__au.S.friends.H, disk: !!JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).friends.H }), ada);
  check(!r2.toasts.some(m => /^Recovered/.test(m)) && r2.toasts.some(m => /couldn’t confirm it saved/.test(m)) && r2.ram && !r2.disk, 'recovery with a failing save: no “Recovered” claim, the player is told it isn’t confirmed, Hydrogen kept in memory');
  await ev(() => { Storage.prototype.setItem = window.__realSet; __au.toTitle(); });
  await dropH(ada); await p.reload(); await p.waitForTimeout(500); await watchToasts();
  await pick(ada); await ev(() => __au.toTitle()); await p.waitForTimeout(900);
  check(!(await toasts()).some(m => /Recovered/.test(m)), 'recovery notice dropped when the player leaves for the title screen first');
  await dropH(ada); await p.reload(); await p.waitForTimeout(500); await watchToasts();
  await pick(ada); await ev(() => __au.toTitle()); await pick(bee); await ev(() => __au.toTitle()); await pick(ada); await p.waitForTimeout(900);
  check(!(await toasts()).some(m => /Recovered/.test(m)), 'A→B→A: the first visit’s recovery notice never shows up in the later visit');
  await t.talkThrough();

  // clipboard
  await ev(() => { __au.closePanel(true); __au.setMode('world'); });
  const openCopy = async () => { await ev(() => { __au.closePanel(true); __au.setMode('world'); __au.openMenu('save'); }); await p.click('#panel [data-k=show]'); };
  const clip = mode => ev(mode => {
    window.__exec = 0; window.__resolveClip = null;
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => mode === 'ok' ? Promise.resolve() : mode === 'pending' ? new Promise((res, rej) => { window.__resolveClip = res; window.__rejectClip = rej; }) : Promise.reject(new Error('denied')) } });
    document.execCommand = cmd => { window.__exec++; if (mode === 'exec-throw') throw new Error('injected'); return mode === 'exec-true'; };
  }, mode);
  await watchToasts();
  for (const [mode, want, label] of [['ok', /^Save Code copied\.$/, 'clipboard works: “Save Code copied.”'], ['exec-false', /copy it by hand/, 'clipboard refused and execCommand returns false: manual-copy guidance, never “copied”'], ['exec-throw', /copy it by hand/, 'clipboard refused and execCommand throws: manual-copy guidance'], ['exec-true', /^Save Code copied\.$/, 'clipboard refused, execCommand returns true: “Save Code copied.”']]) {
    await openCopy(); await clip(mode); await ev(() => { window.__toasts = []; }); await p.click('#panel [data-k=copy]'); await p.waitForTimeout(150);
    const ts = await toasts();
    check(ts.length === 1 && want.test(ts[0]), label + ` (${ts.join(' | ')})`);
  }
  // stale: tab change, A→B→A on the tab, and player change while the copy is pending; then the clipboard rejects
  for (const [label, change] of [['switching to another tab', async () => { await p.click('.tabs [data-t=dex]'); }], ['Save → Dex → Save (A→B→A)', async () => { await p.click('.tabs [data-t=dex]'); await p.click('.tabs [data-t=save]'); }], ['switching player', async () => { await p.click('#panel [data-k=title]'); await p.waitForTimeout(200); }]]) {
    await openCopy(); await clip('pending'); await ev(() => { window.__toasts = []; if (!window.__selSpy) { const rs = HTMLTextAreaElement.prototype.select; HTMLTextAreaElement.prototype.select = function () { window.__sel++; return rs.call(this); }; window.__selSpy = true; } window.__sel = 0; });
    await p.click('#panel [data-k=copy]'); await change();
    await ev(() => window.__rejectClip(new Error('late'))); await p.waitForTimeout(150);
    const st = await ev(() => ({ toasts: window.__toasts.slice(), exec: window.__exec, sel: window.__sel }));
    check(st.toasts.length === 0 && st.exec === 0 && st.sel === 0, `stale copy after ${label}: no fallback copy, no selection, no message`);
    if (label === 'switching player') { await pick(ada); await t.talkThrough(); }
  }
  await openCopy(); await clip('pending'); await ev(() => { window.__toasts = []; });
  await p.click('#panel [data-k=copy]'); await ev(() => window.__resolveClip()); await p.waitForTimeout(150);
  check((await toasts()).join() === 'Save Code copied.', 'a pending copy that finishes on the same screen still reports success');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
