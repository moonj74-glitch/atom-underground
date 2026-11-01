// New screens on small and large devices, at normal and extra-large text: every campaign activity, the biggest
// encounter menus, the ending, the Dex and the Journal, the outfit shop and the act title card. Focused test: the #autest hook opens each screen directly.
// For each screen: no sideways page overflow (only the periodic table scrolls sideways, by design),
// and every button can be scrolled to and tapped (the element at its center is the button itself).
// Also: keyboard-only completion of a puzzle, and a dodge round pausing when the page is hidden (app switch).
// This is browser emulation (Chromium with device sizes and touch). It is not a test on a real iPhone or iPad.
const { start } = require('./lib');
const DEV = [['iPhone SE (Safari, toolbars)', 'iPhone SE (3rd gen)', { viewport: { width: 375, height: 548 } }], ['iPhone 13', 'iPhone 13', {}], ['iPad (portrait)', 'iPad (gen 7)', {}]];
const SCREENS = {
  'sort, 3 bins (membrane)': () => membraneGate(),
  'balancer, 5 terms (scrubber)': () => balancer({ title: 'Scrubber', left: ['CaCO3', 'HCl'], right: ['CaCl2', 'H2O', 'CO2'], prompt: 'Balance it.', hints: ['a', 'b', 'c'], success: 'ok', onDone: () => { } }),
  'balancer, glucose (respiration)': () => balancer({ title: 'Respiration', left: ['C6H12O6', 'O2'], right: ['CO2', 'H2O'], prompt: 'Balance it.', hints: ['a', 'b', 'c'], success: 'ok', onDone: () => { } }),
  'DNA → RNA copy': () => pairPuzzle({ title: 'Copy', dna: GENE, prompt: 'Copy it.', hints: ['a', 'b', 'c'], success: 'ok', onDone: () => { } }),
  'codon reading': () => codonPuzzle({ title: 'Read', codons: ['AUG', 'GGC', 'UUU', 'UAA'], chart: CODON_CHART, prompt: 'Read it.', hints: ['a', 'b', 'c'], success: 'ok', onDone: () => { } }),
  'pH doser': () => phDoser({ hints: ['a', 'b', 'c'], onDone: () => { } }),
  'order puzzle (Golgi)': () => { S.flags.proteinDone = true; golgiShipping(); },
  'choice panel (energy)': () => choicePanel({ title: 'Where does the energy come from?', prompt: '<p>Pick one.</p>', choices: [{ label: 'Mitochondria make energy out of nothing' }, { label: 'From the chemical energy in glucose, transferred into ATP', ok: true }, { label: 'ATP is a battery that never runs out' }], onDone: () => { } }),
  'mission intro (Carbon Gate)': () => { S.flags.gateDone = false; carbonCheck(); DLG.q = []; setMode('world'); missionIntro({ eyebrow: 'Carbon Gate', title: 'Is carbon alive?', intro: '<p>' + 'Carbon is in living things and nonliving things. '.repeat(6) + '</p>', demo: ['<p>demo</p>'], run: () => { } }); },
  'zoom-out panel': () => { finale(); },
  'credits': () => { credits(() => { }); },
  'expedition beacons': () => { S.flags.gloomDone = true; expeditionConsole(); },
  'Dex (story friends)': () => openMenu('dex'),
  'Journal (Cell Atlas)': () => { Object.assign(S.flags, { transportDone: true, copyDone: true, respDone: true }); openMenu('journal'); },
  'family badge card': () => { FAM_NEWS.push({ id: 'fam-transition', gen: ACT_GEN }); if (!S.cos.includes('fam-transition')) S.cos.push('fam-transition'); famAnnounce(() => { }); },
  'element quiz': () => { ['H', 'He', 'Li', 'Be', 'Na', 'Mg'].forEach(k => S.friends[k] = S.friends[k] || { shiny: false, at: 1 }); openQuiz(() => { }); },
  'hologram sims': () => { Object.assign(S.flags, { drabDone: true, smogDone: true, gloomDone: true }); openSims(); },
  'Dad’s song requests': () => dadRequests(),
  'outfits (Bro’s workshop)': () => outfitShop(),
  'element of the day': () => elementOfDay(new Date(2026, 10, 2)),
};
(async () => {
  const report = [];
  for (const [label, dev, extra] of DEV) for (const text of ['m', 'xl']) {
    const t = await start(dev, extra);
    const { p, ev, check } = t;
    await p.click('[data-k=new]'); await p.fill('.nm', 'Dev'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
    await ev(tx => { __au.DLG.q = []; Object.assign(__au.S.flags, { intro: true, stardust: true, hydrogen: true, leftStation: true, arrived: true, act2Done: true }); __au.S.set.text = tx; document.documentElement.dataset.text = tx; ['H', 'C', 'O', 'K', 'P', 'Na'].forEach(k => __au.S.friends[k] = { shiny: false, at: 1 }); __au.setMode('world'); __au.closePanel(true); }, text);
    let bad = [];
    for (const [name, open] of Object.entries(SCREENS)) {
      await ev(() => { __au.closePanel(true); __au.DLG.q = []; __au.setMode('world'); });
      await ev(src => { eval('(' + src + ')')(); }, open.toString());
      await p.waitForTimeout(150);
      if (await ev(() => __au.MODE === 'dialog')) { await t.talkThrough(); await p.waitForTimeout(100); }
      const r = await ev(() => {
        const out = { over: false, unreachable: [] };
        if (document.documentElement.scrollWidth > innerWidth + 1) out.over = true;
        const panel = document.querySelector('#panel.on');
        if (!panel) return { none: true };
        panel.querySelectorAll('*').forEach(el => { if (el.closest('.ptwrap')) return; const cs = getComputedStyle(el); if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX !== 'visible' && cs.overflowX !== 'hidden' && el.clientWidth > 0) out.over = out.over || el.className || el.tagName; });
        panel.querySelectorAll('button').forEach(b => {
          if (b.closest('.ptwrap') || b.disabled || !b.offsetParent) return;
          b.scrollIntoView({ block: 'center', inline: 'center' });
          const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          if (!(e && (e === b || b.contains(e)))) out.unreachable.push((b.innerText || b.getAttribute('aria-label') || b.className).split('\n')[0].slice(0, 30));
        });
        return out;
      });
      if (r.none) { bad.push(`${name}: did not open`); continue; }
      if (r.over) bad.push(`${name}: sideways overflow (${r.over})`);
      if (r.unreachable.length) bad.push(`${name}: can’t tap ${r.unreachable.slice(0, 3).join(', ')}${r.unreachable.length > 3 ? '…' : ''}`);
      if (text === 'xl' && label.startsWith('iPhone SE')) await t.shot('dev-se-xl-' + name.replace(/[^a-z0-9]+/gi, '-').toLowerCase());
    }
    // the largest encounter menu: the Gloom Machine's ACT list
    await ev(() => { __au.closePanel(true); __au.DLG.q = []; __au.setMode('world'); __au.startEncounter('gloom', GLOOM_DEF); });
    await t.talkThrough(); await p.waitForTimeout(200); await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(200);
    const enc = await ev(() => { const box = document.querySelector('#encSub'), out = []; box.querySelectorAll('button').forEach(b => { b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!(e && (e === b || b.contains(e)))) out.push(b.innerText.split('\n')[0]); }); return { n: box.querySelectorAll('button').length, out }; });
    if (enc.out.length) bad.push(`Gloom Machine ACT list: can’t tap ${enc.out.join(', ')}`);
    if (text === 'xl' && label.startsWith('iPhone SE')) await t.shot('dev-se-xl-gloom-act');
    // the act title card (Act III has the longest line and three faces): inside the screen, nothing cut off
    await ev(() => { __au.closePanel(true); __au.DLG.q = []; __au.setMode('world'); actCard('membrane'); }); await p.waitForTimeout(800);
    const card = await ev(() => { const b = document.querySelector('#actcard.on .ac-band'); if (!b) return 'not shown'; const r = b.getBoundingClientRect(), cut = [...b.querySelectorAll('*')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0).map(e => e.className); return r.left < -1 || r.right > innerWidth + 1 ? 'wider than the screen' : cut.length ? 'cut off: ' + cut.join(', ') : ''; });
    if (card) bad.push(`act title card: ${card}`);
    if (text === 'xl' && label.startsWith('iPhone SE')) await t.shot('dev-se-xl-actcard');
    check(bad.length === 0, `${label}, ${text === 'xl' ? 'extra-large' : 'normal'} text: ${Object.keys(SCREENS).length} screens + the ${enc.n}-button Gloom Machine menu fit and every button can be tapped; the act title card fits` + (bad.length ? '\n    ' + bad.join('\n    ') : ''));
    report.push([label, text, bad.length]);
    await t.done();
  }
  // keyboard only: the Carbon Gate sort, with Tab and Enter
  {
    const t = await start('Desktop Chrome');
    const { p, ev, check } = t;
    await p.click('[data-k=new]'); await p.fill('.nm', 'Keys'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
    // intro marked seen so the station intro's start-up timer can't open over the puzzle on a slow run
    await ev(() => { __au.S.flags.intro = true; __au.DLG.q = []; __au.setMode('world'); __au.closePanel(true); sortPuzzle({ title: 'Living or nonliving?', prompt: 'Sort.', bins: [{ id: 'live', label: 'Living' }, { id: 'non', label: 'Nonliving' }], items: [{ id: 'a', label: 'A diamond', bin: 'non' }, { id: 'e', label: 'An earthworm', bin: 'live' }], hints: ['a', 'b', 'c'], success: 'Sorted', onDone: () => { window.__kbDone = true; } }); });
    // on a miss, record where focus went and what was on screen, so a failure explains itself
    const where = () => ev(() => { const a = document.activeElement; return a ? a.tagName + (a.id ? '#' + a.id : '') + (a.className ? '.' + String(a.className).split(' ')[0] : '') + (a.dataset.id || a.dataset.b || a.dataset.k ? '[' + (a.dataset.id || a.dataset.b || a.dataset.k) + ']' : '') : 'none'; });
    const trail = [];
    const focusOn = async sel => { const seen = []; for (let i = 0; i < 40; i++) { if (await ev(s => document.activeElement && document.activeElement.matches(s), sel)) return true; await p.keyboard.press('Tab'); seen.push(await where()); }
      const st = await ev(() => ({ mode: __au.MODE, panel: document.querySelector('#panel').classList.contains('on'), dialog: document.querySelector('#dlg').classList.contains('on'), cards: document.querySelectorAll('#panel .card2').length }));
      trail.push(`${sel}: mode ${st.mode}, panel ${st.panel ? 'open' : 'closed'}, dialog ${st.dialog ? 'on' : 'off'}, ${st.cards} cards; Tab went ${seen.slice(0, 24).join(' > ')}`); return false; };
    const missed = [];
    for (const [card, bin] of [['a', 'non'], ['e', 'live']]) { if (!await focusOn(`.card2[data-id=${card}]`)) missed.push('card ' + card); await p.keyboard.press('Enter'); if (!await focusOn(`.binh[data-b=${bin}]`)) missed.push('bin ' + bin); await p.keyboard.press('Enter'); }
    if (!await focusOn('[data-k=check]')) missed.push('Check button'); await p.keyboard.press('Enter');
    // wait for the result instead of a fixed pause: the success message itself lasts 1.3 s, and a busy machine can be slower
    let done = false; for (let i = 0; i < 60 && !done; i++) { await p.waitForTimeout(100); done = await ev(() => !!window.__kbDone); }
    check(!missed.length && done, 'keyboard only: a sorting puzzle can be finished with Tab and Enter' + (missed.length ? ' (could not reach: ' + missed.join(', ') + ')' : '') + (done ? '' : ' (not finished after 6 s)') + (trail.length ? '\n    ' + trail.join('\n    ') : ''));
    // app switch during a dodge round pauses it
    await ev(() => { __au.closePanel(true); __au.S.set.nodmg = false; __au.startEncounter('fog', { music: 'battle', pattern: 'clouds', custom: { name: () => 'x', art: () => '', start: () => encChoose('x'), command: () => { } } }); __au.startDodge(); __au.AR.ready = 0; });
    await p.waitForTimeout(300);
    await ev(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    const paused = await ev(() => __au.AR.paused);
    await ev(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    const resumed = await ev(() => ({ paused: __au.AR.paused, ready: __au.AR.ready }));
    check(paused && !resumed.paused && resumed.ready > 2, 'switching away mid-dodge pauses it; coming back gives a 3-second countdown');
    await t.done();
  }
  console.log('\nSummary: ' + report.map(([l, tx, n]) => `${l}/${tx}: ${n ? n + ' problems' : 'ok'}`).join('; '));
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
