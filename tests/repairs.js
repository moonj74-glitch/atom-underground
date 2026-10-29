const { chromium, devices } = (()=>{try{return require('playwright')}catch(e){return require('/opt/npm-tools/node_modules/playwright')}})();
require('fs').mkdirSync(require('path').resolve(__dirname,'shots'),{recursive:true});
const URL = 'file://' + require('path').resolve(__dirname, '../atom-underground-site/index.html') + '#autest';
const OUT = require('path').resolve(__dirname, 'shots') + '/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('dialog', d => d.accept());
  const ev = (f, a) => p.evaluate(f, a);
  const check = (c, m) => { console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) errs.push('FAIL ' + m); };
  const adv = async () => { for (let i = 0; i < 60; i++) { const m = await ev(() => __au.MODE); if (m !== 'dialog') return; await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); }); await p.waitForTimeout(30); } };
  const pin = async digits => { for (const d of digits) await p.click(`.pinpad .keys button[data-k="${d}"]`); await p.waitForTimeout(600); };
  const newPlayer = async (name, pinCode) => {
    await p.click('[data-k=new]'); await p.fill('.nm', name);
    if (pinCode) { await p.check('.usepin'); await p.fill('.pin', pinCode); }
    await p.click('[data-k=go]'); await p.waitForTimeout(600); await adv();
  };
  await p.goto(URL); await p.waitForTimeout(500);

  // ---------- Bug 1: Carbon after reload mid-reward ----------
  await newPlayer('Theo');
  await ev(() => { const S = __au.S; Object.assign(S.flags, { intro: 1, stardust: 1, hydrogen: 1, leftStation: 1, arrived: 1, carbonMet: 1, neonMet: 1 }); S.friends.H = { shiny: false }; S.items.push('tester', 'graphite', 'rubber', 'glass', 'wood'); __au.loadMap('town', 6, 5, 'up'); __au.setMode('world'); __au.theaterSuccess(); });
  await adv(); await p.waitForTimeout(200);
  check(await ev(() => __au.MODE === 'panel' && !!document.querySelector('.joincard')), 'Neon welcome card showing');
  await p.reload(); await p.waitForTimeout(500); await p.click('.plb'); await p.waitForTimeout(800);
  check(await ev(() => __au.S.flags.theaterDone && !!__au.S.friends.Ne && !!__au.S.friends.C), 'reload during Neon card: Neon AND Carbon both kept');
  // repair of an old broken save (theaterDone, Ne only)
  await ev(() => { const S = __au.S; delete S.friends.C; S.tokens -= 10; __au.saveGame(); });
  await p.reload(); await p.waitForTimeout(500); await p.click('.plb'); await p.waitForTimeout(900);
  check(await ev(() => !!__au.S.friends.C), 'old save missing Carbon is repaired on load');

  // ---------- Bug 2: difficulty controls on the retry screen ----------
  await ev(() => { __au.S.set.diff = 'normal'; __au.S.set.nodmg = false; __au.S.shields = 1; __au.startEncounter('sodium'); }); await p.waitForTimeout(200); await adv();
  await ev(() => { __au.AR.px = 120; __au.AR.py = 70; __au.startDodge(); __au.AR.ready = 0; __au.AR.haz.push({ k: 'col', x: 100, w: 40, tele: 0, act: 1 }); }); await p.waitForTimeout(400);
  check(await p.isVisible('.failopts [data-fd=chill]'), 'retry screen shows difficulty buttons');
  await p.screenshot({ path: OUT + 'fix-retry.png' });
  await p.click('.failopts [data-fd=chill]'); await p.check('.failopts .fnd');
  const stored = await ev(() => JSON.parse(localStorage.getItem('atomUnderground.player.' + __au.S.id)).set);
  check(stored.diff === 'chill' && stored.nodmg === true, 'Chill + No-damage set from the retry screen and saved');
  await p.click('#encCont'); await p.waitForTimeout(150);
  check(await ev(() => __au.ENC.state === 'choose'), 'Try again returns to the encounter');
  await ev(() => { document.querySelector('#enc').classList.remove('on'); __au.setMode('world'); });

  // ---------- Bug 3: PIN lock survives transfer ----------
  await ev(() => __au.toTitle()); await p.waitForTimeout(300);
  await newPlayer('Locky', '1234');
  await ev(() => { __au.S.tokens = 77; __au.saveGame(); });
  const code = await ev(() => __au.makeSaveCode());
  check(await ev(c => !!__au.readSaveCode(c).data.lock, code), 'exported code carries the PIN lock');
  await ev(() => __au.toTitle()); await p.waitForTimeout(300);
  const before = await ev(() => __au.plist().length);
  await p.click('[data-k=code]'); await p.fill('.paste', code); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  check(await p.isVisible('text=This save is PIN-locked'), 'preview says the save is PIN-locked');
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(200);
  check(await p.isVisible('.pinpad'), 'loading as new player asks for the PIN');
  await pin('0000');
  check(await ev(() => __au.plist().length) === before && await p.isVisible('.pinpad'), 'wrong PIN: nothing loaded');
  await p.screenshot({ path: OUT + 'fix-pin.png' });
  await pin('1234');
  const after = await ev(() => ({ n: __au.plist().length, mode: __au.MODE, tok: __au.S.tokens, lock: __au.S.lock, entry: __au.plist().slice(-1)[0] }));
  check(after.n === before + 1 && after.tok === 77 && after.lock && after.entry.lock === after.lock && !after.entry.pin, 'right PIN: loaded as new player, still locked');
  await ev(() => __au.toTitle()); await p.waitForTimeout(300);
  const ids = await ev(() => __au.plist().map(x => x.id));
  await ev(id => __au.pickPlayer(id), ids[ids.length - 1]); await p.waitForTimeout(200);
  check(await p.isVisible('.pinpad'), 'the transferred copy still asks for its PIN on the title screen');
  await p.click('.pinpad [data-x=cancel]');
  // Forgot path on import refuses
  await p.click('[data-k=code]'); await p.fill('.paste', code); await p.click('[data-k=chk]'); await p.click('.preview [data-k=new]'); await p.waitForTimeout(150);
  await p.click('.pinpad [data-x=forgot]'); await p.waitForTimeout(150);
  check(await ev(() => __au.plist().length) === before + 1 && await ev(() => __au.MODE) === 'title', 'Forgot PIN on import loads nothing');
  // legacy plaintext-PIN profile still opens with its PIN and migrates
  await ev(() => { const l = __au.plist(); l[0].pin = '4321'; delete l[0].lock; localStorage.setItem('atomUnderground.players', JSON.stringify(l)); __au.toTitle(); }); await p.waitForTimeout(200);
  await ev(id => __au.pickPlayer(id), ids[0]); await pin('4321');
  check(await ev(() => __au.MODE === 'world' && !__au.plist()[0].pin && !!__au.plist()[0].lock && __au.S.lock === __au.plist()[0].lock), 'older plaintext PIN profile opens and migrates to the new lock');

  // ---------- Bug 4: validation ----------
  const base = await ev(() => JSON.parse(JSON.stringify(__au.S)));
  const cases = {
    'items not a list': s => { s.items = 'scanner'; },
    'unknown item': s => { s.items = ['scanner', 'laser'] },
    'negative tokens': s => { s.tokens = -5; },
    'text tokens': s => { s.tokens = 'lots'; },
    'huge x': s => { s.pos.x = 999; },
    'fractional y': s => { s.pos.y = 2.5; },
    'inside a wall': s => { s.pos = { map: 'town', x: 0, y: 0, dir: 'up' }; },
    'locked secret corner': s => { s.flags.secretOpen = false; s.pos = { map: 'town', x: 2, y: 20, dir: 'up' }; },
    'unknown map': s => { s.pos.map = 'moon'; },
    'fake friend': s => { s.friends.Xx = { shiny: true }; }, // every real element can be a friend now, so use a non-element
    'friend not an object': s => { s.friends.H = 5; },
    'proto color': s => { s.color = '__proto__'; },
    'volume 50': s => { s.set.vol = 50; },
    'shields 99': s => { s.shields = 99; },
    'flags array': s => { s.flags = []; },
    'bad lock': s => { s.lock = { x: 1 }; },
    'null state': s => null,
  };
  for (const [name, mut] of Object.entries(cases)) {
    const r = await ev(([b, src]) => { try { const s = JSON.parse(JSON.stringify(b)); const m = eval(src)(s); const obj = m === null ? null : s; const json = JSON.stringify(obj); const c = 'AU1-' + checksum(json) + '-' + btoa(unescape(encodeURIComponent(json))); const out = __au.readSaveCode(c); return out.err || 'ACCEPTED'; } catch (e) { return 'THREW ' + e.message; } }, [base, mut.toString()]);
    check(r !== 'ACCEPTED' && !r.startsWith('THREW'), `rejects ${name}: ${r}`);
  }
  check(await ev(b => !__au.readSaveCode((() => { const json = JSON.stringify(b); return 'AU1-' + checksum(json) + '-' + btoa(unescape(encodeURIComponent(json))); })()).err, base), 'a real save still loads');
  // corrupted local save falls back safely
  await ev(() => { const id = __au.S.id; localStorage.setItem('atomUnderground.player.' + id, JSON.stringify(Object.assign({}, __au.S, { items: 'x' }))); }); 
  check(await ev(() => { try { const r = loadProfile(__au.S.id); return r === null || Array.isArray(r.items); } catch (e) { return false; } }), 'damaged local save does not crash loading');

  // ---------- consistency: crossover bonus is cosmetic only ----------
  await ev(() => { __au.S.tokens = 10; }); await ev(() => __au.openMenu('save')); await p.waitForTimeout(150);
  const sc = await ev(() => btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, cr: { captain: { n: 1 } }, color: 'sky' })))));
  await p.fill('.paste', sc); await p.click('[data-k=check]'); await p.click('[data-k=bonus]');
  check(await ev(() => __au.S.cos.includes('cosmos') && __au.S.tokens === 10), 'Squish Cosmos bonus gives the badge, no tokens');
  console.log('\n' + (errs.join('\n') || 'NO ERRORS'));
  await b.close();
  if (errs.length) process.exitCode = 1;
})().catch(e => { console.log('CRASH', e.message); process.exit(1); });
