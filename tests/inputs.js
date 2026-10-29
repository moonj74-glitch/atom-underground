// Editable controls never render below 16px, at every text size, so iPhone Safari doesn't zoom the page when
// one is focused; larger chosen text still makes them larger. Text size is chosen with the real Settings control;
// screens are opened with the #autest hook. Covers the title screen after switching away from a small-text player.
const { start } = require('./lib');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const px = sel => ev(s => { const e = document.querySelector(s); return e && e.offsetParent ? parseFloat(getComputedStyle(e).fontSize) : null; }, sel);
  const root = () => ev(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  await p.click('[data-k=new]'); await p.fill('.nm', 'Sizes'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
  await ev(() => { __au.DLG.q = []; __au.S.flags.intro = true; __au.setMode('world'); __au.closePanel(true); __au.saveGame(); });
  const rows = [], bad = [];
  for (const size of ['s', 'm', 'l', 'xl']) {
    await ev(() => { __au.closePanel(true); __au.setMode('world'); __au.openMenu('settings'); });
    await p.selectOption('#panel.on [data-sel=text]', size); await p.waitForTimeout(150);
    const r = await root(), got = {};
    got['Settings menus'] = await px('#panel.on [data-sel=text]');
    await p.click('.tabs [data-t=notes]'); await p.waitForTimeout(100); got['Playtest notes'] = await px('#panel.on textarea.note');
    await p.click('.tabs [data-t=save]'); await p.waitForTimeout(100); got['Save Code box'] = await px('#panel.on textarea.paste');
    await ev(() => { __au.closePanel(true); __au.toTitle(); }); await p.waitForTimeout(300);
    await p.click('[data-k=code]'); await p.waitForTimeout(100); got['title: Save Code box'] = await px('.paste');
    await ev(() => __au.toTitle()); await p.waitForTimeout(200);
    await p.click('[data-k=new]'); await p.waitForTimeout(100); got['title: name'] = await px('.nm');
    await p.check('.usepin'); await p.waitForTimeout(100); got['title: PIN'] = await px('.pin');
    await ev(() => __au.toTitle()); await p.waitForTimeout(200);
    await p.click('.plb >> nth=0'); await t.waitWorld(4000); await t.talkThrough();
    const low = Object.entries(got).filter(([, v]) => v === null || v < 16), small = Object.entries(got).filter(([, v]) => v !== null && size !== 's' && v < Math.min(r, 16) - .5);
    rows.push(`${size}: root ${r}px • ` + Object.entries(got).map(([k, v]) => `${k} ${v}px`).join(', '));
    low.forEach(([k, v]) => bad.push(`${size}: ${k} is ${v}px`));
    small.forEach(([k, v]) => bad.push(`${size}: ${k} ignores the larger text (${v}px vs root ${r}px)`));
    if (size === 'xl' && Object.values(got).some(v => v !== null && v < r - .5)) bad.push(`xl: some controls stay smaller than the chosen text (${Object.entries(got).filter(([, v]) => v < r - .5).map(([k]) => k).join(', ')})`);
  }
  rows.forEach(r => console.log('  ' + r));
  check(bad.length === 0, 'every editable control is at least 16px at every text size and grows with larger text' + (bad.length ? '\n    ' + bad.join('\n    ') : ''));
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
