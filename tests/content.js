// Content logic and the corrected science text, checked in the built game.
// Genuine UI: the codon chart is tapped in order and a choice panel is answered; the panels themselves are opened with the
// #autest hook. Text checks read the game's own data (Dex facts, the Hologram Lab, act scripts) from the built page.
const { start } = require('./lib');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=new]'); await p.fill('.nm', 'Facts'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
  await ev(() => { __au.DLG.q = []; __au.S.flags.intro = true; __au.setMode('world'); __au.closePanel(true); });
  // STOP ends translation and is not returned as part of the protein
  await ev(() => { window.__pep = null; codonPuzzle({ title: 'Read the message', codons: ['AUG', 'GGC', 'UUU', 'UAA'], chart: CODON_CHART, prompt: 'Tap each codon.', hints: ['a', 'b', 'c'], success: 'Done', onDone: pep => { window.__pep = pep; } }); });
  for (const c of ['AUG', 'GGC', 'UUU', 'UAA']) await p.click(`#panel .chart [data-c=${c}]`);
  check(/STOP: the ribosome lets go/.test(await p.textContent('#panel .chain')), 'STOP is shown as the end of the chain');
  await p.waitForTimeout(1900);
  check(JSON.stringify(await ev(() => window.__pep)) === '["Met","Gly","Phe"]', 'the finished protein is Met–Gly–Phe; STOP is not in it: ' + JSON.stringify(await ev(() => window.__pep)));
  // a solved activity can't be closed halfway, double taps don't finish it twice, and its timer closes only its own panel
  await ev(() => { __au.setMode('world'); window.__done = 0; choicePanel({ title: 'Pick', prompt: '<p>Pick.</p>', choices: [{ label: 'Right', ok: true }, { label: 'Wrong' }], onDone: () => window.__done++ }); });
  await p.click('#panel .opt:has-text("Right")'); await p.click('#panel .opt:has-text("Right")', { force: true }).catch(() => { });
  const xDisabled = await ev(() => document.querySelector('#panel .close').disabled);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  const stillOpen = await ev(() => document.querySelector('#panel').classList.contains('on'));
  await p.waitForTimeout(1600);
  check(xDisabled && stillOpen && await ev(() => window.__done) === 1 && await ev(() => !document.querySelector('#panel').classList.contains('on')), 'success pause: close button and Escape do nothing, a double tap finishes once, then the panel closes');
  // the corrected science text, as the built game has it
  const txt = await ev(() => ({
    F: ELFACTS.F.fact, In: ELFACTS.In.fact, Nd: ELFACTS.Nd.fact, Cm: ELFACTS.Cm.fact,
    lab: hologramLab.toString(), notes: MODEL_NOTES.map(n => n.join(' ')).join(' '), copy: libraryCopy.toString(), stat: JSON.stringify(STATIC_STEPS),
    review: JSON.stringify(LESSON_REVIEW), atlas: JSON.stringify(ATLAS), act1: document.documentElement.innerHTML.includes('purified me'),
    daly: LUMS.find(l => l.id === 'daly').story, page: document.documentElement.innerHTML,
  }));
  check(/highly reactive nonmetal/.test(txt.F) && !/most reactive of all/.test(txt.page), 'fluorine: “a highly reactive nonmetal” (no “most reactive of all”)');
  check(/Indium tin oxide/.test(txt.In), 'indium: touch screens use indium tin oxide');
  check(/neodymium, iron and boron/.test(txt.Nd), 'neodymium: the magnets are neodymium, iron and boron');
  check(/curium-244 as their source of alpha particles/.test(txt.Cm) && !/powered instruments/.test(txt.Cm), 'curium-244 supplies alpha particles; it isn’t called the instrument’s power source');
  check(!txt.act1, 'the unsupported gallium re-measure anecdote is gone');
  check(/nuclear reactions, in reactors and particle accelerators/.test(txt.lab) && !/smashing nuclei/.test(txt.page) && /Each isotope has its own half-life/.test(txt.lab) && !/last only seconds or less/.test(txt.page), 'lab-made elements: made by nuclear reactions; half-life belongs to each isotope');
  check(/reactors and particle accelerators/.test(txt.notes) && /plutonium/.test(txt.notes), 'model note: production by nuclear reactions; some made in large amounts');
  check((txt.page.match(/about 25 °C/g) || []).length >= 4, 'neutral pH 7 is qualified for water at about 25 °C (' + (txt.page.match(/about 25 °C/g) || []).length + ' places)');
  check(/teaching fragment/.test(txt.copy) && /template strand, read 3′ → 5′/.test(txt.copy) && /Mitochondria keep a little DNA/.test(txt.copy), 'gene copying: labelled a teaching fragment, template strand direction given, mitochondrial DNA acknowledged');
  check(!/The DNA never leaves the nucleus/.test(txt.page) && /gene’s DNA stays/.test(txt.stat) && /Mitochondria keep a small amount of DNA/.test(txt.review) && /most of the cell’s DNA/.test(txt.atlas), 'no claim that all DNA is confined to the nucleus');
  check(/believed to be the first Black American woman/.test(txt.daly), 'Marie Maynard Daly card keeps the hedged “believed to be the first” wording');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
