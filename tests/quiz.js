// The optional element quiz in the Dex: ten questions about elements already met; a wrong answer shows the right one;
// a perfect round earns a badge once (saved); the best score is kept; the quiz never uses the game's seeded luck.
// Genuine UI: Menu → Dex → Element quiz, every answer and Next button clicked; the test works out each answer from the
// game's own periodic table, as a player who knows it would. Set up with the #autest hook: the elements met (in memory),
// and the seeded luck function wrapped to count calls (sounds muted while counting).
const { start } = require('./lib');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=new]'); await p.fill('.nm', 'Quizzer'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
  await ev(() => { __au.S.flags.intro = true; __au.DLG.q = []; __au.setMode('world'); __au.closePanel(true); ['H', 'He', 'C', 'N', 'O', 'Na', 'Cl', 'Fe', 'Cu', 'K'].forEach(k => __au.S.friends[k] = { shiny: false, at: 1 }); __au.saveGame(); });
  const id = await ev(() => __au.S.id);
  await ev(() => { window.__rndCalls = 0; const real = rnd; window.rnd = () => { window.__rndCalls++; return real(); }; });
  const solve = () => ev(() => {
    const q = document.querySelector('#panel .quiz h2').textContent, opts = [...document.querySelectorAll('#panel .quiz .opt')].map(b => b.textContent);
    let m, a;
    if ((m = /symbol (\w+)\?$/.exec(q))) a = BYSYM[m[1]].name;
    else if ((m = /every (.+) atom have\?$/.exec(q))) a = String(TABLE.find(e => e.name.toLowerCase() === m[1]).n);
    else if ((m = /^Which family is (.+) in/.exec(q))) a = CATS[TABLE.find(e => e.name === m[1]).cat].name;
    else if ((m = /symbol for (.+)\?$/.exec(q))) a = TABLE.find(e => e.name === m[1]).sym;
    return { q, opts, right: opts.indexOf(a) };
  });
  const openQuizUI = async () => { await p.click('#hudMenu'); await p.click('.tabs [data-t=dex]'); await p.waitForTimeout(150); await p.click('#panel [data-k=quiz]'); await p.waitForSelector('#panel .quiz .opt'); };
  const round = async wrongFirst => {
    const seen = [];
    for (let i = 0; i < 10; i++) {
      const s = await solve(); seen.push(s);
      const pickIdx = wrongFirst && i === 0 ? (s.right + 1) % s.opts.length : s.right;
      await p.click(`#panel .quiz .opt[data-o="${pickIdx}"]`); await p.waitForTimeout(80);
      if (wrongFirst && i === 0) { const fb = await ev(() => ({ fb: document.querySelector('#panel .quiz .fb').textContent, right: [...document.querySelectorAll('#panel .quiz .opt')].findIndex(b => b.classList.contains('right')), dis: [...document.querySelectorAll('#panel .quiz .opt')].every(b => b.disabled) })); seen.wrong = fb; }
      await p.click('#panel .quiz [data-k=next]'); await p.waitForTimeout(80);
    }
    return seen;
  };

  // ---- a perfect round
  await openQuizUI(); await ev(() => { window.__sfx = Object.assign({}, SFX); Object.keys(SFX).forEach(k => SFX[k] = () => { }); window.__rndCalls = 0; }); // sounds jitter their pitch with rnd(), so they are muted for this count
  const r1 = await round(false);
  check(r1.every(s => s.right >= 0 && new Set(s.opts).size === 4), 'ten questions, each with four different choices and exactly one right answer');
  check(new Set(r1.map(s => s.q)).size === 10, 'no question repeats within a round');
  const aboutMet = await ev(qs => qs.every(q => Object.keys(__au.S.friends).some(k => { const e = BYSYM[k]; return q.endsWith(' ' + e.sym + '?') || q.includes(e.name) || q.includes(e.name.toLowerCase()); })), r1.map(s => s.q));
  check(aboutMet, 'every question is about an element already met');
  const end1 = await ev(() => document.querySelector('#panel .quiz').innerText);
  const disk1 = await ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)), id);
  check(/10 of 10/.test(end1) && disk1.cos.includes('quiz') && disk1.flags.quizBest === 10, 'a perfect round: 10 of 10, the quiz badge and best score saved');
  // ---- another round with one wrong answer
  await p.click('#panel .quiz [data-k=again]'); await p.waitForSelector('#panel .quiz .opt');
  const r2 = await round(true);
  check(/^Not quite: /.test(r2.wrong.fb) && r2.wrong.right === r2[0].right && r2.wrong.dis, `a wrong answer shows the right one and locks the choices (“${r2.wrong.fb}”)`);
  const end2 = await ev(() => ({ txt: document.querySelector('#panel .quiz').innerText, badges: __au.S.cos.filter(c => c === 'quiz').length, best: __au.S.flags.quizBest }));
  check(/9 of 10/.test(end2.txt) && /best: 10 of 10/i.test(end2.txt) && end2.badges === 1 && end2.best === 10, 'next round 9 of 10: best stays 10, still one badge');
  const quizRnd = await ev(() => { Object.assign(SFX, window.__sfx); return window.__rndCalls; });
  await p.click('#panel .quiz [data-k=done]'); await p.waitForTimeout(200);
  check(await ev(() => /Best: 10 of 10/.test(document.querySelector('#panel .tabbody').innerText)), '“Back to the Dex” returns to the Dex, which shows the best score');
  check(quizRnd === 0, 'two whole quiz rounds never call rnd() (the tests’ seeded luck stays in step)');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
