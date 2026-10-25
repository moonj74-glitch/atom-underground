// Regression checks for the save/progression problems found in the October 16 build. Run against any build:
//   node tests/regress.js                      (this repo's build)
//   AU_SITE=path/to/old/index.html node tests/regress.js   (an older build, to show which checks it fails)
// The R1–R5 checks failed on the Oct 16 build and pass after the fix; R6–R8 were fixed on Oct 11 and must stay passing.
// These are focused tests: they use the #autest hook to set up a situation, then reload the page like a player would.
const { start } = require('./lib');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const adv = async () => { for (let i = 0; i < 80; i++) { if (await ev(() => __au.MODE) !== 'dialog') return; if (await ev(() => !!(__au.DLG.cur && __au.DLG.cur.choices))) return; await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); }); await p.waitForTimeout(40); } };
  const reload = async () => { await p.reload(); await p.waitForTimeout(500); await p.click('.plb'); await p.waitForTimeout(800); };
  await p.click('[data-k=new]'); await p.fill('.nm', 'Regress'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
  await ev(() => { __au.DLG.q = []; }); await adv();
  // ---------- R1: Save Codes with a valid checksum but malformed contents are refused ----------
  const mk = mut => ev(src => { const s = JSON.parse(JSON.stringify(__au.S)); eval(src)(s); const json = JSON.stringify(s).replace('"PROTO"', '"__proto__"'); return 'AU1-' + checksum(json) + '-' + btoa(unescape(encodeURIComponent(json))); }, mut.toString());
  const bad = {
    'unknown top-level key': s => { s.hack = 'x'.repeat(5000); },
    '__proto__ key': s => { s.PROTO = { flags: { bossDone: true } }; },
    'unknown settings key': s => { s.set.evil = 1; },
    'unknown position key': s => { s.pos.z = 9; },
    'extra field on a friend': s => { s.friends.H = { shiny: false, at: 1, extra: 'x' }; },
    'friend that is not an element': s => { s.friends.Xx = { shiny: false, at: 1 }; },
    'position inside a wall': s => { s.pos = { map: 'station', x: 0, y: 0, dir: 'up' }; },
    'flag name with symbols': s => { s.flags['bad flag!'] = true; },
  };
  let refused = 0;
  for (const [name, mut] of Object.entries(bad)) {
    const code = await mk(mut);
    const r = await ev(c => { const o = __au.readSaveCode(c); return o.err ? 'refused' : 'ACCEPTED'; }, code);
    if (r === 'refused') refused++; else console.log('    accepted: ' + name);
  }
  check(refused === Object.keys(bad).length, `R1 malformed Save Codes with a valid checksum are refused (${refused} of ${Object.keys(bad).length})`);
  // ---------- R2: Settings (difficulty, no-damage) can be opened from inside an encounter ----------
  await ev(() => { __au.S.flags.leftStation = true; __au.loadMap('town', 5, 12, 'up'); __au.setMode('world'); __au.startEncounter('sodium'); }); await p.waitForTimeout(300); await adv();
  const hasBtn = await p.$('#encSet');
  if (hasBtn && await hasBtn.isVisible()) {
    await hasBtn.click(); await p.waitForTimeout(200);
    const open = await p.isVisible('#panel.on [data-s=nodmg]');
    if (open) { await p.check('#panel.on [data-s=nodmg]'); await p.click('#panel.on [data-k=back]'); await p.waitForTimeout(200); }
    const st = await ev(() => ({ mode: __au.MODE, nodmg: __au.S.set.nodmg }));
    check(open && st.mode === 'enc' && st.nodmg, 'R2 Settings open from inside an encounter, change no-damage, and return to the encounter');
  } else check(false, 'R2 Settings open from inside an encounter (no settings control in the encounter)');
  await ev(() => { document.querySelector('#enc').classList.remove('on'); __au.setMode('world'); __au.S.set.nodmg = false; });
  // ---------- R3: reloading during Drab's outpost defeat scene keeps the win ----------
  await ev(() => { Object.assign(__au.S.flags, { intro: true, stardust: true, hydrogen: true, leftStation: true, arrived: true, naDone: true, theaterDone: true, clDone: true }); ['H', 'Na', 'Ne', 'C', 'Cl'].forEach(k => __au.S.friends[k] = { shiny: false, at: 1 }); __au.saveGame(); __au.loadMap('town', 26, 5, 'up'); __au.setMode('world'); __au.startEncounter('drab'); });
  await adv(); await ev(() => { __au.ENC.phase = 2; bossWin(); }); await p.waitForTimeout(200);
  await reload();
  check(await ev(() => !!__au.S.flags.bossDone), 'R3 reload during the outpost boss victory keeps the win');
  // ---------- R4: reloading at the Mendeleev card after unmasking Sodium keeps Sodium ----------
  await ev(() => { delete __au.S.friends.Na; __au.S.flags.naDone = false; __au.S.lums = __au.S.lums.filter(l => l !== 'mendeleev'); __au.saveGame(); __au.loadMap('town', 5, 12, 'up'); __au.setMode('world'); __au.startEncounter('sodium'); });
  await adv(); await ev(() => { __au.encCommand('scan'); }); await ev(() => encWin()); await adv(); await p.waitForTimeout(200);
  await reload();
  check(await ev(() => !!__au.S.friends.Na && !!__au.S.flags.naDone), 'R4 reload at the Mendeleev card keeps Sodium');
  // ---------- R5: the end of Phase Zero leads on into Act I (no dead end) ----------
  await ev(() => { __au.S.flags.bossDone = true; __au.saveGame(); __au.loadMap('town', 26, 5, 'up'); __au.setMode('world'); __au.interact(); });
  await adv();
  const gate = await ev(() => ({ text: __au.DLG.cur && __au.DLG.cur.text, choices: (__au.DLG.cur && __au.DLG.cur.choices || []).map(c => c.label), obj: document.querySelector('#objective').textContent }));
  check(gate.choices.some(c => /lift/i.test(c)) && !/Mission complete/i.test(gate.obj), `R5 after Phase Zero the factory gate offers the way on (${gate.choices.join(' / ') || gate.text})`);
  await ev(() => { __au.DLG.q = []; __au.setMode('world'); });
  // ---------- R6 (Oct 11): reloading during Neon's welcome card keeps Neon and Carbon ----------
  await ev(() => { const S = __au.S; delete S.friends.Ne; delete S.friends.C; S.flags.theaterDone = false; __au.saveGame(); __au.theaterSuccess(); }); await adv(); await p.waitForTimeout(200);
  await reload();
  check(await ev(() => !!__au.S.friends.Ne && !!__au.S.friends.C), 'R6 reload during the Neon card keeps Neon and Carbon');
  // ---------- R7 (Oct 11): the retry screen offers easier dodging ----------
  await ev(() => { __au.S.set.nodmg = false; __au.S.shields = 1; __au.startEncounter('sodium'); }); await p.waitForTimeout(200); await adv();
  await ev(() => { __au.AR.px = 120; __au.AR.py = 70; __au.startDodge(); __au.AR.ready = 0; __au.AR.haz.push({ k: 'col', x: 100, w: 40, tele: 0, act: 1 }); }); await p.waitForTimeout(500);
  check(await p.isVisible('.failopts [data-fd=chill]'), 'R7 the retry screen offers Chill and No-damage');
  await ev(() => { document.querySelector('#enc').classList.remove('on'); __au.setMode('world'); });
  // ---------- R8 (Oct 11): a PIN-locked Save Code loaded as a new player stays locked ----------
  await ev(() => __au.toTitle()); await p.waitForTimeout(300);
  await p.click('[data-k=new]'); await p.fill('.nm', 'Locky'); await p.check('.usepin'); await p.fill('.pin', '1234'); await p.click('[data-k=go]'); await p.waitForTimeout(600); await adv();
  const code = await ev(() => __au.makeSaveCode());
  await ev(() => __au.toTitle()); await p.waitForTimeout(300);
  await p.click('[data-k=code]'); await p.fill('.paste', code); await p.click('[data-k=chk]'); await p.waitForTimeout(150); await p.click('.preview [data-k=new]'); await p.waitForTimeout(200);
  for (const d of '1234') await p.click(`.pinpad .keys button[data-k="${d}"]`); await p.waitForTimeout(600);
  check(await ev(() => !!__au.S.lock && !!__au.plist().slice(-1)[0].lock), 'R8 a PIN-locked code loaded as a new player keeps its PIN');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
