// Family badges (cosmetic): meeting every element of one family on the table earns its badge, saved in the same save
// as the friend that completed it, announced after that friend's card, added on load to a game that already has a
// complete family, and listed in the Journal. Also: every story friend has at least one Dex chat.
// Genuine UI: the new-friend card and the family card are answered with their own buttons, the Journal is opened from
// the Menu, the chat is played from the Dex, reloads are real. Set up with the #autest hook: which elements a game has
// met (written into the game or its save), and the start of a recruit (the same call the story makes).
const { start } = require('./lib');
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const watchToasts = () => ev(() => { const orig = toast; window.__toasts = []; window.toast = (m, ms) => { window.__toasts.push(m); return orig(m, ms); }; });
  await p.click('[data-k=new]'); await p.fill('.nm', 'Families'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
  await ev(() => { __au.S.flags.intro = true; __au.DLG.q = []; __au.setMode('world'); __au.closePanel(true); });
  const id = await ev(() => __au.S.id);
  const disk = () => ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)), id);

  // ---- the rule
  const rule = await ev(() => {
    const S = __au.S, save = { f: S.friends, c: S.cos.slice() }, out = {};
    out.sizes = Object.keys(CATS).map(c => famMembers(c).length); out.total = out.sizes.reduce((a, b) => a + b, 0);
    S.friends = {}; ['H', 'C', 'N', 'O', 'P', 'S'].forEach(k => S.friends[k] = { shiny: false, at: 1 });
    out.missingOne = familyCheck();
    S.friends.Se = { shiny: false, at: 1 }; out.complete = familyCheck(); out.again = familyCheck();
    S.friends = save.f; S.cos = save.c; return out;
  });
  check(rule.total === 118 && rule.missingOne.length === 0 && rule.complete.join() === 'fam-nonmetal' && rule.again.length === 0,
    `families cover all 118 elements (${rule.sizes.join('+')}); one missing → no badge; complete → its badge once`);

  // ---- completing a family through a new friend: saved with the friend, announced after the friend's card
  await ev(() => { const S = __au.S; ['H', 'C', 'N', 'O', 'P', 'S'].forEach(k => S.friends[k] = { shiny: false, at: 1 }); __au.saveGame(); window.__after = 0; __au.recruit('Se', () => { window.__after = 1; }); });
  await p.waitForSelector('#panel.on .join'); await p.waitForTimeout(300);
  const saved = await disk();
  check(!!saved.friends.Se && saved.cos.includes('fam-nonmetal'), 'the family badge is in the same save as the friend that completed it (before any card)');
  await p.click('#panel.on [data-k=ok]'); await p.waitForTimeout(400);
  const fam = await ev(() => ({ on: document.querySelector('#panel').classList.contains('on'), txt: (document.querySelector('#panel .famjoin') || {}).innerText || '' }));
  check(fam.on && /Family badge/i.test(fam.txt) && /Nonmetals: the whole family!/.test(fam.txt) && /Se/.test(fam.txt), 'after “Awesome!”, the family card shows the badge and every member');
  check(await ev(() => window.__after) === 0, 'the story waits while the family card is open');
  await p.click('#panel.on [data-k=ok]'); await p.waitForTimeout(300);
  check(await ev(() => window.__after) === 1 && await t.mode() === 'world', '“Brilliant!” closes it and the story continues');

  // ---- the Journal lists badges and how far along each family is
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(200);
  const jr = await p.textContent('#panel .tabbody');
  check(/Badges/.test(jr) && /Nonmetals: the whole family/.test(jr) && /Noble gases\s*0 of 7/.test(jr) && /Nonmetals\s*7 of 7/.test(jr), 'Journal: earned badges and family progress (Nonmetals 7 of 7, Noble gases 0 of 7)');

  // ---- a chat between two story friends met after Phase Zero, played from the Dex
  await ev(() => { __au.S.friends.K = { shiny: false, at: 1 }; __au.S.friends.Na = { shiny: false, at: 1 }; });
  await p.click('.tabs [data-t=dex]'); await p.waitForTimeout(150); await p.click('#panel .tabbody [data-v=all]'); await p.waitForTimeout(150);
  await p.click('#panel .fr[data-k=K]'); await p.waitForTimeout(150);
  await p.click('#panel [data-k=chat]'); await p.waitForTimeout(300);
  // the Dex picks one of Potassium's chats with a friend already met (Sodium, or Phosphorus from the family above)
  const chat = await ev(() => { const txt = (__au.DLG.cur && __au.DLG.cur.text) || '', mine = CHATS.filter(c => (c[0] === 'K' || c[1] === 'K') && __au.S.friends[c[0]] && __au.S.friends[c[1]]); return { txt, ok: mine.some(c => c[2] === txt), n: mine.length }; });
  check(chat.ok && chat.n >= 2, `a Dex chat between Potassium and a friend already met plays (“${chat.txt.slice(0, 40)}”; ${chat.n} possible)`);
  await t.talkThrough(); await ev(() => __au.closePanel(true));
  const per = await ev(() => STORY_FRIENDS.filter(k => !CHATS.some(c => (c[0] === k || c[1] === k) && STORY_FRIENDS.includes(c[0]) && STORY_FRIENDS.includes(c[1]))));
  check(per.length === 0, 'every one of the 18 story friends has at least one chat with another story friend');

  // ---- a game that already has a complete family gets its badge on load (announced as new, not "recovered")
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); ['F', 'Cl', 'Br', 'I', 'At', 'Ts'].forEach(e => s.friends[e] = { shiny: false, at: 1 }); s.cos = s.cos.filter(c => c !== 'fam-halogen'); localStorage.setItem(k, JSON.stringify(s)); }, id);
  await p.reload(); await p.waitForSelector('.plb'); await watchToasts(); await p.click(`.plb[data-id="${id}"]`); await t.waitWorld(5000); await t.talkThrough(); await p.waitForTimeout(1300);
  const ld = { ram: await ev(() => __au.S.cos.includes('fam-halogen')), disk: (await disk()).cos.includes('fam-halogen'), toasts: await ev(() => window.__toasts.slice()) };
  check(ld.ram && ld.disk && ld.toasts.some(m => /New badge: Halogens: the whole family/.test(m)) && !ld.toasts.some(m => /Recovered/.test(m)), 'loading a game with a complete family adds its badge, saves it, and calls it a new badge');
  await p.reload(); await p.waitForSelector('.plb'); await watchToasts(); await p.click(`.plb[data-id="${id}"]`); await t.waitWorld(5000); await t.talkThrough(); await p.waitForTimeout(1300);
  check(!(await ev(() => window.__toasts.slice())).some(m => /New badge/.test(m)) && (await ev(() => __au.S.cos.filter(c => c === 'fam-halogen').length)) === 1, 'loading again: no second badge, no second notice');

  // ---- an announcement queued in one game never shows up in another (A → B)
  await ev(() => famNote(['fam-noble']));
  await ev(() => __au.toTitle()); await p.waitForTimeout(200);
  await p.click('[data-k=new]'); await p.fill('.nm', 'Other'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
  await ev(() => { __au.S.flags.intro = true; __au.DLG.q = []; __au.setMode('world'); __au.closePanel(true); __au.recruit('He', () => { window.__afterB = 1; }); });
  await p.waitForSelector('#panel.on .join'); await p.click('#panel.on [data-k=ok]'); await p.waitForTimeout(300);
  check(await ev(() => !document.querySelector('#panel .famjoin') && window.__afterB === 1), 'a family notice from the previous game is dropped');

  // ---- Save Codes: family badges round-trip; an unknown family badge is refused
  const codes = await ev(() => { __au.S.cos.push('fam-noble'); const ok = __au.readSaveCode(__au.makeSaveCode()); const bad = JSON.parse(JSON.stringify(__au.S)); bad.cos.push('fam-unobtainium'); __au.S.cos.pop(); return { ok: !ok.err, bad: stateError(bad) }; });
  check(codes.ok && codes.bad === 'badges', 'a Save Code with a family badge loads; an unknown badge makes it invalid');

  // ---- Reduce motion hides the confetti
  await ev(() => { __au.S.set.reduced = true; applySettings(); __au.recruit('Ne', () => { }); });
  await p.waitForSelector('#panel.on .join');
  check(await ev(() => getComputedStyle(document.querySelector('#panel .burst')).display === 'none'), 'with Reduce motion the confetti is hidden');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
