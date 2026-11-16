// The crew between missions (src/crew.js): campfire talks in story order, each heard once and saved with the rest;
// talks keep to their part of the story; an element friend's line only when that friend has joined; after the ending,
// Mom, Dad and the Cuddle Fox at the station have new lines, and Dad takes song requests (also from a campfire).
// Genuine UI: loading Save Codes on the title screen, walking to the campfire / crew and talking with A, choosing
// dialogue choices, picking a song, real reloads. Set up with the #autest hook: the Captain's place in the save, low
// shields before a rest, and the talk-window checks, which read the talk list directly.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const code = f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const load = async c => { await p.click('[data-k=code]'); await p.fill('.paste', c); await p.click('[data-k=chk]'); await p.waitForTimeout(150); await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough(); };
  const heard = async () => { const out = []; for (let i = 0; i < 40 && await t.mode() === 'dialog'; i++) { const l = await ev(() => __au.DLG.cur && [__au.DLG.cur.who, __au.DLG.cur.text]); if (l && (!out.length || out[out.length - 1][1] !== l[1])) out.push(l); if (await ev(() => !!(__au.DLG.cur && __au.DLG.cur.choices))) break; await t.talkThrough(1); await p.waitForTimeout(60); } return out; };

  // ---- campfire talks, at Tag Town's campfire, from the end of Phase Zero
  await load(code('phase0-fresh.txt'));
  const id = await ev(() => __au.S.id);
  const fire = await ev(() => { for (let y = 0; y < __au.MAPS.town.rows.length; y++) { const x = __au.MAPS.town.rows[y].indexOf('c'); if (x >= 0) return [x, y]; } });
  const rest = async () => { await ev(() => { __au.S.shields = 2; }); check(await t.use(fire[0], fire[1]), 'walked to Tag Town’s campfire'); await p.waitForTimeout(200); const l = await heard(); await t.talkThrough(); return l; };
  const r1 = await rest();
  const disk1 = await ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)), id);
  check(r1.some(([w, s]) => w === 'dad' && /First campfire of the trip/.test(s)) && r1.some(([w]) => w === 'fox') && r1.some(([w]) => w === 'mom'), 'first rest: the first campfire talk (Dad, Bro, the Cuddle Fox and Mom)');
  check(r1[r1.length - 1][1] === 'Your shields are full, and your game is saved.' && await ev(() => __au.S.shields) === 5 && disk1.flags.ct1 === true, 'the rest still restores shields and saves; the talk is marked heard in that save');
  const r2 = await rest();
  check(r2.some(([, s]) => /pencil core and a water model/.test(s)) && !r2.some(([, s]) => /First campfire/.test(s)), 'second rest: the next talk (the outpost), not the first one again');
  const r3 = await rest();
  check(r3.length === 2 && r3[0][0] === 'dad' && await ev(() => __au.S.flags.ct3 !== true), 'nothing new yet: Dad’s usual campfire line (the Underground talk waits for the Periodic Pass)');
  await t.reloadPick();
  const r4 = await rest();
  check(!r4.some(([, s]) => /First campfire|pencil core/.test(s)), 'after a reload, heard talks stay heard');
  // the Journal keeps every talk heard, to read again
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(200);
  const jr = await p.textContent('#panel .tabbody');
  check(/Campfire talks/.test(jr) && new RegExp('2 of ' + (await ev(() => CAMP_TALKS.length)) + ' heard').test(jr) && await p.$('#panel [data-ct=ct1]') && await p.$('#panel [data-ct=ct2]') && !(await p.$('#panel [data-ct=ct3]')), 'Journal: “Campfire talks, 2 of N heard”, with the two heard talks to replay');
  const log = await ev(() => ({ txt: document.querySelector('#panel .caplog') ? document.querySelector('#panel .caplog').innerText : '', steps: +__au.S.flags.steps || 0 }));
  check(/Steps walked/.test(log.txt) && log.steps > 5 && log.txt.includes(log.steps.toLocaleString()) && /Campfire talks heard\s*2 of \d+/.test(log.txt), `Journal: the Captain’s log counts steps (${log.steps}), rests and talks`);
  await p.click('#panel [data-ct=ct2]'); await p.waitForTimeout(200);
  const again = await heard();
  check(again.some(([, s]) => /pencil core and a water model/.test(s)), 'replaying “The outpost” from the Journal plays it again');
  await t.talkThrough(); await p.waitForTimeout(200);
  check(await t.mode() === 'panel' && await ev(() => !!document.querySelector('#panel [data-ct]')), 'and returns to the Journal');
  await ev(() => __au.closePanel(true));

  // ---- a friend walks with you (Dex → a friend → Walk with me), saved, following behind Dad, kept across a reload
  const openNa = async () => { await p.click('#hudMenu'); await p.click('.tabs [data-t=dex]'); await p.waitForTimeout(150); await p.click('#panel .tabbody [data-v=all]'); await p.waitForTimeout(150); await p.click('#panel .fr[data-k=Na]'); await p.waitForTimeout(150); };
  await openNa(); await p.click('#panel [data-k=buddy]'); await p.waitForTimeout(150);
  const b1 = await ev(id => ({ label: document.querySelector('#panel [data-k=buddy]').textContent, fol: FOL.map(f => f.kind + (f.sym || '')).join(), disk: JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).flags.buddy }), id);
  check(b1.fol === 'fox,dad,buddyNa' && b1.disk === 11 && /Stop walking together/.test(b1.label), 'Dex → Sodium → “Walk with me”: Sodium follows behind Dad, saved (buddy = 11)');
  await ev(() => __au.closePanel(true));
  for (const k of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowDown']) { await p.keyboard.down(k); await p.waitForTimeout(170); await p.keyboard.up(k); await p.waitForTimeout(120); }
  await p.waitForTimeout(300);
  check(await ev(() => { const b = FOL.find(f => f.kind === 'buddy'), tr = P.trail[2]; return !!(b && tr && b.x === tr.x && b.y === tr.y); }), 'walking: Sodium keeps to the trail, two steps behind Dad');
  await t.reloadPick();
  check(await ev(() => FOL.map(f => f.kind + (f.sym || '')).join()) === 'fox,dad,buddyNa', 'after a reload Sodium is still walking with you');
  check(await ev(() => !BUBBLE.text || BUBBLE.until < performance.now()), 'reloading the same place isn’t an arrival: no bubble');
  await ev(() => { __au.loadMap('pass', 1, 3, 'right'); __au.setMode('world'); __au.buildEnts(); });
  check(await ev(() => BUBBLE.text === BUDDY_SAYS.Na && BUBBLE.until > performance.now()), `arriving somewhere new, Sodium says something in a speech bubble (“${await ev(() => BUBBLE.text)}”)`);
  await ev(() => { __au.loadMap('pass', 1, 3, 'right'); BUBBLE.text = ''; __au.loadMap('pass', 1, 3, 'right'); });
  check(await ev(() => !BUBBLE.text), 'the same map reloaded by a story event: no second bubble');
  await ev(() => { __au.loadMap('town', 10, 9, 'down'); __au.setMode('world'); __au.buildEnts(); });
  const fam = await ev(() => Object.keys(CATS).every(c => !!BUDDY_FAMILY[c]) && STORY_FRIENDS.every(k => !!BUDDY_SAYS[k]));
  check(fam, 'every story friend has its own arrival line, and every family has one for everyone else');
  await openNa(); await p.click('#panel [data-k=buddy]'); await p.waitForTimeout(150);
  const b2 = await ev(id => ({ fol: FOL.map(f => f.kind).join(), disk: JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).flags.buddy }), id);
  check(b2.fol === 'fox,dad' && b2.disk === undefined, '“Stop walking together”: Sodium heads back to the Dex');
  await ev(() => __au.closePanel(true));

  await p.click('#hudMenu'); await p.click('.tabs [data-t=notes]'); await p.waitForTimeout(150);
  const notes = await p.textContent('#panel .tabbody ul.plain');
  check(/of 118/.test(notes) && !/of 6\b/.test(notes) && /Where: Phase Zero|Where: Act I/.test(notes), `Playtest stats count all 118 elements and say where the game is (“${notes.replace(/\s+/g, ' ').slice(0, 90)}…”)`);
  await ev(() => __au.closePanel(true));

  // ---- talk windows and friend lines (read from the talk list)
  const win = await ev(() => {
    const next = (flags, cos = []) => (CAMP_TALKS.find(c => !flags[c.id] && c.when(flags, { cos })) || {}).id;
    const ct7 = CAMP_TALKS.find(c => c.id === 'ct7'), keep = __au.S.friends;
    __au.S.friends = {}; const noPt = ct7.lines.filter(([w]) => !BYSYM[w] || __au.S.friends[w]).map(l => l[0]);
    __au.S.friends = { Pt: { shiny: false, at: 1 } }; const withPt = ct7.lines.filter(([w]) => !BYSYM[w] || __au.S.friends[w]).map(l => l[0]);
    __au.S.friends = keep;
    return { endgame: next({ gloomDone: true, finaleDone: true, smogDone: true, drabDone: true, passArrive: true, memArrive: true }), early: next({}), noPt, withPt, all: CAMP_TALKS.length };
  });
  check(win.endgame === 'ct14' && win.early === 'ct1', 'talks keep to their part of the story: after the ending the next unheard talk is the ending talk, not an old Act I one');
  check(!win.noPt.includes('Pt') && win.withPt.includes('Pt'), 'a friend’s line (Platinum) is left out until that friend has joined');

  // ---- after the ending: the station crew, and Dad's requests
  await ev(() => __au.toTitle()); await p.waitForTimeout(200);
  await load(code('act3-complete.txt'));
  const id2 = await ev(() => __au.S.id);
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); s.pos = { map: 'station', x: 7, y: 6, dir: 'up' }; localStorage.setItem(k, JSON.stringify(s)); }, id2);
  await t.reloadPick();
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const pcs = await ev(() => [...document.querySelectorAll('#panel .pc canvas')].map(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; return c.dataset.pc + ':' + (lit > c.width * c.height * .9 ? 'drawn' : 'empty'); }).join());
  check(pcs === 'town:drawn,factory:drawn,marsh:drawn,core:drawn,plant:drawn,bact:drawn' + (await ev(() => __au.S.flags.homeSeen) ? ',home:drawn' : ''), `Journal postcards after the whole campaign: ${pcs}`);
  // talks whose story moment passed can be heard from the Journal after the ending, and then count as heard
  const miss = await ev(() => CAMP_TALKS.filter(c => c.story && !__au.S.flags[c.id]).map(c => c.id));
  const shown = await ev(() => [...document.querySelectorAll('#panel [data-ct]')].map(b => b.dataset.ct));
  const jtext = await ev(() => document.querySelector('#panel').textContent);
  check(miss.length > 0 && miss.every(id => shown.includes(id)) && new RegExp('Missed during the story \\(' + miss.length + '\\)').test(jtext), `the Journal lists the ${miss.length} story talks this game missed`);
  const n0 = await ev(() => CAMP_TALKS.filter(c => __au.S.flags[c.id]).length);
  await p.click(`#panel [data-ct=${miss[0]}]`); await p.waitForTimeout(200); await t.talkThrough(); await p.waitForTimeout(300);
  const after = await ev(id => ({ n: CAMP_TALKS.filter(c => __au.S.flags[c.id]).length, stored: !!JSON.parse(localStorage.getItem('atomUnderground.player.' + __au.S.id)).flags[id], txt: document.querySelector('#panel') ? document.querySelector('#panel').textContent : '' }), miss[0]);
  check(after.n === n0 + 1 && after.stored && new RegExp('Missed during the story \\(' + (miss.length - 1) + '\\)|^(?![\\s\\S]*Missed during)').test(after.txt), `hearing a missed talk from the Journal counts it as heard and saves it (${n0} → ${after.n})`);
  await ev(() => __au.closePanel(true));
  check(await t.use(3, 5), 'walked to Mom'); const invite = await heard(); await t.talkThrough();
  check(invite.length && /message just came in/.test(invite[0][1]), 'after the homecoming, Mom’s first word is the party invitation (tests/party.js plays it)');
  check(await t.use(3, 5), 'walked to Mom again'); const mom = await heard(); await t.talkThrough();
  check(mom.length && /garden’s greener|radio on|still in your Dex|hologram sims/.test(mom[0][1]), `Mom has something new to say after the ending (“${(mom[0] || [])[1]}”)`);
  check(await ev(() => ENTS.find(e => e.id === 'fox').mark()), 'after the ending the Cuddle Fox has a “!”');
  check(await t.use(4, 9), 'walked to the Cuddle Fox'); const dig = await heard(); await t.talkThrough(); await t.closeCards(); await p.waitForTimeout(300);
  const slide = await ev(id => ({ ram: __au.S.cos.includes('slide'), disk: JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).cos.includes('slide'), mark: ENTS.find(e => e.id === 'fox').mark() }), id2);
  check(dig.some(([, s]) => /ATOMS: they’re small/.test(s)) && slide.ram && slide.disk && !slide.mark, 'the fox digs up Bro’s lost slide (“ATOMS: they’re small.”): badge saved, “!” gone');
  check(await t.use(4, 9), 'walked to the Cuddle Fox again'); const fox = await heard(); await t.talkThrough();
  check(fox.length && /flower|soil|Shrink Drive pad/.test(fox[0][1]) && await ev(() => __au.S.cos.filter(c => c === 'slide').length) === 1, 'after that, the fox has everyday after-ending moments (one badge only)');
  const trackBefore = await ev(() => __au.S.set.track);
  check(await t.use(10, 9), 'walked to Dad'); await t.choose('Play something'); await p.waitForSelector('#panel.on [data-tr]');
  const n = await ev(() => document.querySelectorAll('#panel [data-tr]').length);
  await p.click('#panel [data-tr=ode]'); await p.waitForTimeout(250);
  const dad = await ev(() => ({ text: __au.DLG.cur && __au.DLG.cur.text, cur: MUS.cur, music: __au.S.set.music, track: __au.S.set.track }));
  check(n === 7 && /Beethoven|hum it/.test(dad.text) && (dad.cur === 'ode' || /hum it/.test(dad.text)) && dad.track === trackBefore, `Dad offers all 7 pieces; asking for Ode to Joy plays it (now playing: ${dad.cur}) without changing the Music setting`);
  await t.talkThrough();
  // the outfit shop has four new looks; buying one with real taps spends tokens, saves, and puts it on
  const tok0 = await ev(() => __au.S.tokens);
  await ev(() => outfitShop()); await p.waitForSelector('#panel.on .opt[data-id=tophat]');
  const shop = await ev(() => [...document.querySelectorAll('#panel .opt')].map(b => b.dataset.id).join());
  await p.click('#panel .opt[data-id=tophat]'); await p.waitForTimeout(250);
  const hat = await ev(id => ({ wear: __au.S.wear, own: __au.S.cos.includes('tophat'), tok: __au.S.tokens, disk: JSON.parse(localStorage.getItem('atomUnderground.player.' + id)) }), id2);
  check(/labcoat/.test(shop) && /tophat/.test(shop) && /cape/.test(shop) && /helmet/.test(shop) && hat.own && hat.wear === 'tophat' && hat.tok === tok0 - 90 && hat.disk.wear === 'tophat' && hat.disk.cos.includes('tophat'), `outfit shop: 8 looks; buying the Top hat (90 tokens: ${tok0} → ${hat.tok}) puts it on and saves it`);
  await ev(() => __au.closePanel(true));
  // a campfire, once there's somewhere to travel, offers a song too
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); s.pos = { map: 'gate', x: 5, y: 7, dir: 'down' }; localStorage.setItem(k, JSON.stringify(s)); }, id2);
  await t.reloadPick();
  const camp = await ev(() => { const A = __au.AREAS.gate; for (let y = 0; y < A.rows.length; y++) { const x = A.rows[y].indexOf('c'); if (x >= 0) return [x, y]; } });
  check(await t.use(camp[0], camp[1]), 'walked to the Carbon Gate campfire'); await p.waitForTimeout(200);
  const opts = await ev(() => (__au.DLG.cur && __au.DLG.cur.choices || []).map(c => c.label));
  check(opts.includes('Rest') && opts.includes('Travel') && opts.includes('Ask Dad for a song'), `the campfire offers: ${opts.join(' / ')}`);
  await t.choose('Not now');
  // defeated, not redeemed: Drab's crate in the factory and Smog's filter in the refinery grumble, a different line each visit
  const only = await ev(() => { const got = []; crewEnts('factory', {}, e => got.push(e.id)); crewEnts('refinery', {}, e => got.push(e.id)); crewEnts('factory', { drabDone: true }, e => got.push(e.id)); crewEnts('refinery', { smogDone: true }, e => got.push(e.id)); return got.join(); });
  check(only === 'crate,filter', 'the crate and the filter appear only after Drab and Smog are beaten');
  // the world answers back: every solid tile in every area has something to say, and it changes once the area is won
  const silent = await ev(() => { const G = new Set('cboxk%TGKBfq*wFHd'.split('')), out = [];
    for (const [id, A] of Object.entries(__au.AREAS)) areaRows(id, {}).forEach((r, y) => r.forEach((c, x) => { if (!SOLID.has(c) || c === '#' || c === 'X') return; const k = x + ',' + y; if (!((SIGNS[id] || {})[k] || (A.use && A.use[k]) || (A.tiles && A.tiles[c]) || G.has(c) || tileFlavor(c, A.theme))) out.push(id + ':' + c); }));
    const keep = __au.S.flags.smogDone; __au.S.flags.smogDone = false; const before = tileFlavor('~', 'marsh'); __au.S.flags.smogDone = true; const after = tileFlavor('~', 'marsh'); __au.S.flags.smogDone = keep;
    return { out, changes: before !== after }; });
  check(silent.out.length === 0 && silent.changes, 'every solid tile in every area has something to say (and the marsh water reads differently after Smog)');
  await ev(() => { __au.loadMap('refinery', 2, 8, 'up'); __au.setMode('world'); __au.buildEnts(); });
  check(await t.use(2, 4), 'walked up to a refinery pipe'); const pipe = await heard(); await t.talkThrough();
  check(pipe.length && /pipe/.test(pipe[0][1]), `pressing A at a pipe: “${(pipe[0] || [])[1]}”`);
  const visitors = await ev(() => { const a = [], b = []; crewEnts('station', {}, e => a.push(e.id)); crewEnts('station', { homeSeen: true }, e => b.push(e.id)); return { before: a.join(), after: b.join() }; });
  check(visitors.before === '' && visitors.after === 'visitH,visitNa,visitNe', 'after the homecoming, Hydrogen, Sodium and Neon visit the garden');
  for (const [m, x, y, ex, ey, re] of [['factory', 24, 9, 26, 9, /DEFINITELY NOT DIRECTOR DRAB/], ['refinery', 26, 7, 28, 7, /particle filter/]]) {
    await ev(([m, x, y]) => { __au.loadMap(m, x, y, 'right'); __au.setMode('world'); __au.buildEnts(); }, [m, x, y]);
    const said = [];
    for (let i = 0; i < 2; i++) { check(await t.use(ex, ey), `walked up to it in the ${m}`); const l = await heard(); await t.talkThrough(); said.push(l); }
    check(re.test(said[0][0][1]) && ['drab', 'smog'].includes(said[0][1][0]) && said[0][1][1] !== said[1][1][1], `${m}: it grumbles, and says something different the second time (“${said[1][1][1]}”)`);
  }
  // before the Gloom Machine they grumble from inside; after it (Bro sent them far away) letters turn up instead
  const where = await ev(() => { const hear = (k, gloom) => { const keep = __au.S.flags.gloomDone; __au.S.flags.gloomDone = gloom; grumble(k); const q = [__au.DLG.cur].concat(__au.DLG.q).map(l => l.text); __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); __au.S.flags.gloomDone = keep; return q; };
    return { inside: hear('crate', false), letter: hear('crate', true), smogIn: hear('filter', false), smogLetter: hear('filter', true) }; });
  check(/It sighs/.test(where.inside[0]) && !/Dear Captain/.test(where.inside[1]) && /empty/.test(where.letter[0]) && /^Dear Captain/.test(where.letter[1]) && /coughing/.test(where.smogIn[0]) && /^Dear Captain/.test(where.smogLetter[1]), 'before the Gloom Machine Drab and Smog grumble from the crate and the filter; after it, since Bro sent them far away, letters turn up instead');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
