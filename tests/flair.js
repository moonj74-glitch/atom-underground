// Small story and graphics touches.
// Emotes (src/fx.js fxEmote): every few seconds someone in view shows a little feeling above their head. Pure decoration,
// so this checks the choices it makes and that it never picks anyone off screen, never the same one twice running, and
// stays out of dialogue. Set up by loading real Save Codes; the clock is driven by calling fxEmote with chosen times.
// Act title cards (src/engine.js actCard): the first arrival in each act's first area, through the same travel call the
// campfire beacons use; the card takes no taps and the arrival talk runs underneath.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const code = f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const load = async c => { await ev(() => __au.toTitle()); await p.waitForTimeout(200); await p.click('[data-k=code]'); await p.fill('.paste', c); await p.click('[data-k=chk]'); await p.waitForTimeout(150); await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough(); };
  const town = async () => { await ev(() => { __au.loadMap('town', 8, 11, 'down'); __au.setMode('world'); __au.buildEnts(); }); await p.waitForTimeout(250); }; // a frame or two, so the camera has moved
  const kinds = () => ev(() => Object.fromEntries(ENTS.filter(e => ['r1', 'r2', 'r3', 'Na'].includes(e.id)).map(e => [e.id, fxEmoteKind(e)])));

  await load(code('phase0-mid.txt')); await town(); // in Tag Town after Sodium, before Drab's stamper is shut down
  const gray = await kinds(), fake = await ev(() => fxEmoteKind({ spr: 'blob', jitter: true, tag: 'Ne' }));
  check(gray.r1 === 'sweat' && gray.r2 === 'sweat' && gray.r3 === 'sweat' && fake === 'sweat', `before the stamper is shut down, Tag Town's gray-tagged residents (and a jittery fake tag) only sweat: ${JSON.stringify(gray)}`);
  const sim = await ev(() => {
    const out = [], V = VIEW * TS; let prev = null, bad = 0, again = 0;
    for (let k = 0; k < 60; k++) {
      const now = 1e7 + k * 7100; EMO.next = 0; fxEmote(lctx, now, CAM.x, CAM.y, CAM.ox, CAM.oy);
      const e = EMO.e; if (!e) continue;
      const sx = e.x * TS - CAM.x + CAM.ox, sy = e.y * TS - CAM.y + CAM.oy;
      if (!ENTS.includes(e) || sx <= 0 || sy <= 8 || sx >= V - 16 || sy >= V - 16) bad++;
      if (e === prev) again++; prev = e; out.push(e.id);
    }
    return { n: out.length, ids: [...new Set(out)].sort().join(), bad, again };
  });
  check(sim.n > 40 && !sim.bad && !sim.again, `60 picks: always someone on screen, never the same one twice running (${sim.ids})`);
  const dlg = await ev(() => { EMO.next = 0; __au.say([['mom', 'Testing.']]); const before = EMO.e; fxEmote(lctx, 2e7, CAM.x, CAM.y, CAM.ox, CAM.oy); const same = EMO.e === before && EMO.next === 0; __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); return same; });
  check(dlg, 'nothing is picked or drawn during dialogue');

  await load(code('act3-complete.txt')); await town();
  const happy = await kinds();
  check(['r1', 'r2', 'r3'].every(k => ['heart', 'note', 'spark'].includes(happy[k])), `after the campaign the same residents are happy (hearts, notes, sparkles): ${JSON.stringify(happy)}`);
  const other = await ev(() => {
    __au.loadMap('factory', 24, 10, 'down'); __au.setMode('world'); __au.buildEnts();
    const crate = ENTS.find(e => e.id === 'crate');
    return { crate: crate && fxEmoteKind(crate), villain: ['eraser', 'fog', 'static', 'junk'].map(s => fxEmoteKind({ spr: s })).join(), spark: fxEmoteKind({ spr: 'spark' }) };
  });
  check(other.crate === 'dots' && other.villain === 'anger,anger,anger,anger' && other.spark === null, `Drab's crate just goes “…”, a waiting villain gets an angry mark, a sparkle gets nothing (${JSON.stringify(other)})`);
  const still = await ev(() => { __au.S.set.reduced = true; let ok = true; try { for (let k = 0; k < 20; k++) { EMO.next = 0; fxEmote(lctx, 3e7 + k * 900, CAM.x, CAM.y, CAM.ox, CAM.oy); } } catch (e) { ok = false; } __au.S.set.reduced = false; return ok; });
  check(still, 'with Reduce motion emotes still appear, without the pop or fade');

  // ---- after the ending the friends hang out where the Captain met them
  const hang = await ev(() => {
    const bad = [], maps = [...new Set(FRIEND_HANGOUTS.map(h => h.map))], seen = [];
    for (const m of maps) {
      const A = __au.AREAS[m], st = A ? A.start : __au.MAPS[m].start;
      __au.loadMap(m, st.x, st.y, 'down'); __au.buildEnts();
      const occ = {}; ENTS.forEach(e => { const k = e.x + ',' + e.y; if (occ[k]) bad.push(`${m}: ${occ[k]} and ${e.id} share ${k}`); occ[k] = e.id; });
      const W = MAPW, H = MAPH, q = [[__au.P.x, __au.P.y]], vis = new Set([__au.P.x + ',' + __au.P.y]);
      while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= W || ny >= H || vis.has(k) || !__au.passable(nx, ny)) continue; vis.add(k); q.push([nx, ny]); } }
      const reach = (x, y) => vis.has(x + ',' + y) || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vis.has((x + dx) + ',' + (y + dy)));
      ((A && A.exits) || []).forEach(ex => { if (!reach(ex.x, ex.y)) bad.push(`${m}: exit ${ex.x},${ex.y} blocked`); });
      ENTS.forEach(e => { if (!reach(e.x, e.y)) bad.push(`${m}: ${e.id} can't be reached`); });
      ENTS.filter(e => e.id.startsWith('hang')).forEach(e => { seen.push(e.id.slice(4)); if (SOLID.has(GRID[e.y][e.x])) bad.push(`${m}: ${e.id} not on floor`); });
      // every console, sign, door or gate that could be used without the hangouts can still be used with them
      const keep = ENTS.slice(); ENTS.splice(0, ENTS.length, ...keep.filter(e => !e.id.startsWith('hang')));
      const q2 = [[__au.P.x, __au.P.y]], vis2 = new Set([__au.P.x + ',' + __au.P.y]);
      while (q2.length) { const [x, y] = q2.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= W || ny >= H || vis2.has(k) || !__au.passable(nx, ny)) continue; vis2.add(k); q2.push([nx, ny]); } }
      ENTS.splice(0, ENTS.length, ...keep);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = GRID[y][x]; if (!SOLID.has(c) || c === '#' || c === 'X') continue; const before = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vis2.has((x + dx) + ',' + (y + dy))), after = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vis.has((x + dx) + ',' + (y + dy))); if (before && !after) bad.push(`${m}: the ${c} at ${x},${y} can't be used any more`); }
    }
    return { bad, seen: seen.sort().join() };
  });
  check(!hang.bad.length && hang.seen === 'Ar,C,Ca,Cl,Cu,Fe,Ga,He,K,Mg,N,O,P,Pt,S', `15 friends hang out in 9 areas, on open floor, reachable, blocking no exit, character, console, sign or gate (${hang.seen})${hang.bad.length ? ': ' + hang.bad.join('; ') : ''}`);
  await ev(() => { __au.loadMap('market', 15, 12, 'up'); __au.setMode('world'); __au.buildEnts(); }); await p.waitForTimeout(200);
  check(await t.use(12, 6), 'walked to Iron in the market, where it was met'); await p.waitForTimeout(150);
  const fe = await ev(() => __au.DLG.cur && [__au.DLG.cur.who, __au.DLG.cur.text]); await t.talkThrough();
  check(fe && fe[0] === 'Fe' && /wrong job tag/.test(fe[1]), `Iron has something to say about the market (“${fe && fe[1]}”)`);
  const rules = await ev(() => { const ids = (map, fl) => { const a = []; hangoutEnts(map, fl, e => a.push(e.id)); return a.join(); };
    const all = ids('market', __au.S.flags), early = ids('market', Object.assign({}, __au.S.flags, { finaleDone: false }));
    __au.S.flags.buddy = 26; const walking = ids('market', __au.S.flags); delete __au.S.flags.buddy;
    const pa = Object.assign({}, __au.S.flags, { partyAsk: true, partyDone: false }), party = ids('town', pa) + '|' + ids('market', pa);
    __au.S.pos.map = 'market'; PARTY.here = true; const after = ids('market', Object.assign({}, __au.S.flags, { partyAsk: true, partyDone: true })); PARTY.here = false;
    return { all, early, walking, party, after }; });
  check(rules.after === 'hangCu,hangFe,hangN', 'right after the party (the crowd still counted as in Tag Town), the market already has Iron back');
  const pick = await ev(() => { setBuddy('Fe'); const a = ENTS.some(e => e.id === 'hangFe'); setBuddy('Fe'); const b = ENTS.some(e => e.id === 'hangFe'); return !a && b; });
  check(pick, 'choosing Iron in the Dex while it hangs out here: it steps out to walk with you at once, and back when it goes home');
  check(rules.all === 'hangCu,hangFe,hangN' && rules.early === '' && rules.walking === 'hangCu,hangN' && rules.party === '|hangCu,hangN', `only after the ending; never the friend walking with you; not while they're at the party: Carbon, Oxygen and Chlorine leave Tag Town's streets for Tag Square, Iron leaves the market (${JSON.stringify(rules)})`);

  // ---- standing still: hearts from the fox at first, then a nap
  const nap = await ev(() => {
    const look = idleFor => { const used = new Set(), c = { set fillStyle(v) { this._s = v; }, get fillStyle() { return this._s; }, fillRect() { used.add(this._s.replace(/,[\d.]+\)$/, ')')); } };
      const now = performance.now(); FX.idle = now - idleFor; FX.idleSeen = now - 10; fxIdle(c, now, CAM.x, CAM.y, CAM.ox, CAM.oy); return [...used].join(' '); };
    return { awake: look(6300), asleep: look(31300), mode: __au.MODE };
  });
  check(/255,127,191/.test(nap.awake) && !/200,220,255/.test(nap.awake) && /200,220,255/.test(nap.asleep) && !/255,127,191/.test(nap.asleep), `after 5 s still the fox shows a heart; after 30 s it naps (z z z)`);

  // ---- the crew notice the Captain's outfit (after the ending, once per outfit)
  const looks = await ev(() => {
    __au.loadMap('station', 7, 6, 'up'); __au.setMode('world'); __au.buildEnts();
    if (!__au.S.cos.includes('tophat')) __au.S.cos.push('tophat'); __au.S.wear = 'tophat'; const hadAsk = __au.S.flags.partyAsk; __au.S.flags.partyAsk = true; // (Mom's invitation already given)
    const hear = fn => { fn(); const l = __au.DLG.cur && __au.DLG.cur.text; __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.closePanel(true); __au.setMode('world'); return l; };
    const first = [hear(talkMomStation), hear(talkDadStation), hear(talkBro)], again = [hear(talkMomStation), hear(talkDadStation), hear(talkBro)];
    __au.S.wear = null; const none = hear(talkMomStation); __au.S.flags.partyAsk = hadAsk;
    return { first, again, none };
  });
  check(looks.first.every(l => /top hat/i.test(l || '')) && !looks.again.some(l => /top hat/i.test(l || '')) && !/top hat/i.test(looks.none || ''), `wearing the top hat after the ending, Mom, Dad and Bro each mention it once (“${looks.first.join('” / “')}”), then go back to their usual lines`);

  // ---- residents with a word about the whole journey
  const res = await ev(() => { const out = {}; for (const [m, id] of [['town', 'r1'], ['town', 'r2'], ['town', 'r3'], ['marsh', 'frog'], ['works', 'worker'], ['core', 'cellv']]) {
    const A = __au.AREAS[m], st = A ? A.start : __au.MAPS[m].start; __au.loadMap(m, st.x, st.y, 'down'); __au.buildEnts();
    const e = ENTS.find(x => x.id === id); if (!e) { out[id] = 'missing'; continue; } e.talk(e); out[id] = __au.DLG.cur && __au.DLG.cur.text === AFTER_RES[id]; __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); }
    return out; });
  check(Object.values(res).every(v => v === true), `after the ending six residents talk about the whole journey (${JSON.stringify(res)})`);

  // ---- Bro's element of the day: the same all day, different the next, with whether it's been met
  const eod = await ev(() => { const a = new Date(2026, 10, 2, 8), b = new Date(2026, 10, 2, 22), c = new Date(2026, 10, 3, 8);
    const ka = dayElement(a).sym, kb = dayElement(b).sym, kc = dayElement(c).sym, seen = new Set();
    for (let i = 0; i < 118; i++) seen.add(dayElement(new Date(2026, 0, 1 + i)).sym);
    const shown = elementOfDay(a), txt = document.querySelector('#panel').textContent; __au.closePanel(true);
    return { ka, kb, kc, all: seen.size, shown, txt, met: !!__au.S.friends[ka] }; });
  check(await ev(() => { openSims(); const b = document.querySelector('#panel [data-k=eod]'); const ok = !!b && b.textContent.includes(dayElement().name); __au.closePanel(true); return ok; }), 'Bro’s hologram panel has today’s element (his station menu keeps three choices, so it fits small phones)');
  check(eod.ka === eod.kb && eod.ka !== eod.kc && eod.all === 118 && eod.shown === eod.ka && eod.txt.includes('element of the day') && (eod.met ? /You’ve met this one/ : /Not met yet/).test(eod.txt), `Bro's element of the day (${eod.ka} today, ${eod.kc} tomorrow): the same all day, a new one each day, all 118 over 118 days, and whether it's been met`);

  // ---- the station's trophy wall
  const wall = await ev(() => { const keep = { f: Object.assign({}, __au.S.flags), cos: __au.S.cos.slice() };
    const read = () => [6, 7, 8, 9].map(x => SIGNS.station[x + ',0']());
    __au.S.flags.foxSlide = false; __au.S.flags.partyDone = false; __au.S.cos = __au.S.cos.filter(c => c !== 'cheekex' && c !== 'familytour');
    const empty = read(); __au.S.flags.foxSlide = true; __au.S.flags.partyDone = true; __au.S.cos.push('cheekex', 'familytour'); const full = read();
    let ok = true; try { __au.loadMap('station', 7, 1, 'up'); render(performance.now()); } catch (e) { ok = false; }
    __au.S.flags = keep.f; __au.S.cos = keep.cos; return { empty, full, ok }; });
  check(wall.ok && wall.empty.every(s => /empty picture frame/.test(s)) && /ATOMS/.test(wall.full[0]) && /Noble Evening/.test(wall.full[1]) && /CELLS/.test(wall.full[2]) && /cell by cell/.test(wall.full[3]), 'the station’s trophy wall: four empty frames that fill in with Bro’s first slide, the party photo, his cheek slide and the family tour');
  await ev(() => { __au.S.flags.foxSlide = true; __au.loadMap('station', 7, 1, 'up'); __au.setMode('world'); __au.buildEnts(); }); await p.waitForTimeout(300); await t.shot('trophy-wall');
  check(await ev(() => { __au.P.dir = 'up'; __au.interact(); const s = __au.DLG.cur && __au.DLG.cur.text; __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); return /Noble Evening|empty picture frame/.test(s || ''); }), 'facing the wall and pressing A reads the frame');

  // ---- the Journal's section links
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const goals = await ev(() => { const h = [...document.querySelectorAll('#panel h3')].find(x => x.textContent === 'Goals'); return h ? { items: h.nextElementSibling.nextElementSibling.querySelectorAll('li').length, text: h.parentElement.querySelector('.goals').textContent } : null; });
  check(goals && goals.items === 8 && /Expeditions/.test(goals.text) && /of 9/.test(goals.text) && /Hologram sims won/.test(goals.text), `after the ending the Journal lists 8 goals with what's left and where to look (${goals && goals.items})`);
  const jump = await ev(() => ({ links: [...document.querySelectorAll('#panel .jump button')].map(b => b.textContent), h3: document.querySelectorAll('#panel h3').length }));
  await p.click('#panel .jump button:has-text("Postcards")'); await p.waitForTimeout(900);
  const landed = await ev(() => { const h = [...document.querySelectorAll('#panel h3')].find(x => x.textContent === 'Postcards'), r = h.getBoundingClientRect(); return r.top >= -2 && r.top < innerHeight / 3; });
  check(jump.links.length === jump.h3 && jump.links.includes('Postcards') && jump.links[0] === 'Log' && landed, `the Journal opens with a link to each of its ${jump.h3} sections (${jump.links.join(', ')}); “Postcards” jumps there`);
  await ev(() => __au.closePanel(true));

  // ---- the credits' cast line-up (the finished campaign has met every story friend)
  await ev(() => credits(() => { })); await p.waitForTimeout(300);
  const cast = await ev(() => [...document.querySelectorAll('#panel canvas.cast')].map(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; return [c.dataset.cast, lit]; }));
  const met = await ev(() => STORY_FRIENDS.filter(k => __au.S.friends[k]).length);
  check(cast.length === 2 && cast[0][0] === 'crew' && cast[0][1] > 1500 && cast[1][0] === 'villains' && cast[1][1] > 600 && met === 18, `the credits draw the cast: the crew and all ${met} story friends, then the villains (${cast.map(c => c.join(' ')).join(', ')} pixels)`);
  await p.evaluate(() => document.querySelector('#panel .credits').scrollTop = 0); await t.shot('credits-cast');
  await ev(() => __au.closePanel(true));

  // ---- the title: each player's button says where that game is (PIN-locked players excepted)
  await ev(() => __au.toTitle()); await p.waitForTimeout(400);
  const lines = await ev(() => { const out = {}; document.querySelectorAll('.plb').forEach(b => { out[b.dataset.id] = (b.querySelector('.plsub') || {}).textContent || ''; });
    const any = __au.plist()[0].id, s = JSON.parse(localStorage.getItem('atomUnderground.player.' + any)); s.lock = 'h'; localStorage.setItem('atomUnderground.player.zzlock', JSON.stringify(s));
    const savedLock = playerLine({ id: 'zzlock' }); localStorage.removeItem('atomUnderground.player.zzlock');
    return { out, locked: playerLine({ id: 'x', lock: 'h' }) + savedLock + playerLine({ id: 'nosuchplayer' }) }; });
  check(Object.values(lines.out).some(l => /Campaign finished • \d+ of 118 elements/.test(l)) && lines.locked === '', `the title shows each game's progress under the player's name (${Object.values(lines.out).join(' | ')}); none for a PIN-locked player (locked in the list or in the save) or an unreadable save`);
  await p.click('.plb >> nth=-1'); await t.waitWorld(5000); await t.talkThrough();

  // ---- the Act II title card, on the first arrival in the marsh
  await load(code('act1-complete.txt'));
  const before = await ev(() => ({ act1: __au.S.flags.act1Done, marsh: !!__au.S.flags.marshArrive, camp: __au.AREAS.marsh.camp }));
  check(before.act1 && !before.marsh, 'Act I is finished and the marsh not reached yet');
  await ev(c => __au.travel('marsh', c.x, c.y, 'down'), before.camp);
  await p.waitForSelector('#actcard.on', { timeout: 4000 }); await p.waitForTimeout(700);
  const card = await ev(() => ({ text: document.querySelector('#actcard').innerText.replace(/\s+/g, ' '), faces: document.querySelectorAll('#actcard .sq svg').length, mode: __au.MODE, who: __au.DLG.cur && __au.DLG.cur.who, pe: getComputedStyle(document.querySelector('#actcard')).pointerEvents }));
  check(/Act II/i.test(card.text) && /Reaction Wastes/.test(card.text) && card.faces === 1 && card.pe === 'none', `“${card.text}” with Smog's face; it takes no taps`);
  check(card.mode === 'dialog', 'the marsh arrival talk runs underneath');
  check(await ev(() => +getComputedStyle(document.querySelector('#actcard')).zIndex < +getComputedStyle(document.querySelector('#dlg')).zIndex), 'the dialogue box stays on top of the card');
  await t.shot('actcard-2');
  await t.talkThrough(); await t.closeCards();
  await p.waitForTimeout(3600);
  check(await ev(() => !document.querySelector('#actcard').classList.contains('on')), 'the card is gone a few seconds later');
  const camp = await ev(() => __au.AREAS.marsh.camp);
  await ev(() => __au.travel('town', 13, 19, 'left')); await t.waitWorld(5000); await t.talkThrough();
  await ev(c => __au.travel('marsh', c.x, c.y, 'down'), camp); await p.waitForTimeout(1600);
  check(await ev(() => !document.querySelector('#actcard').classList.contains('on')), 'coming back to the marsh later: no card');
  check(await ev(() => Object.keys(ACT_CARDS).sort().join() === 'epilogue,marsh,membrane,pass,prologue' && ['pass', 'marsh', 'membrane'].every(m => __au.AREAS[m] && __au.AREAS[m].arrive)), 'there is one card per act, each on an area with its own arrival, plus a prologue and an epilogue');
  const frame = await ev(() => { actCard('epilogue'); const ep = { text: document.querySelector('#actcard').innerText.replace(/\s+/g, ' '), faces: document.querySelectorAll('#actcard .ac-faces .sq').length }; actCard('prologue'); const pr = { text: document.querySelector('#actcard').innerText.replace(/\s+/g, ' '), faces: document.querySelectorAll('#actcard .ac-faces svg').length }; return { ep, pr }; });
  check(/Epilogue/i.test(frame.ep.text) && frame.ep.faces === 4 && /Prologue/i.test(frame.pr.text) && frame.pr.faces === 2, `the frame: “${frame.pr.text}” with Drab and Smog; “${frame.ep.text}” with the crew`);
  await t.shot('actcard-epilogue');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
