// The party after the ending (src/party.js): Mom's invitation at the station, Tag Square decorated with friends and the
// crew, Neon's show, the dance, Bro's group photo (a Journal postcard) and the “Guest of honor” badge, once.
// Genuine UI: loading the finished campaign's Save Code, walking and pressing A, the station pad's travel menu, choice
// buttons, the Journal, real reloads. The #autest hook only reads state and moves the saved start spot.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  const id = await ev(() => __au.S.id);
  const disk = () => ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)), id);
  const lines = async () => { const out = []; for (let i = 0; i < 40 && await t.mode() === 'dialog'; i++) { const l = await ev(() => __au.DLG.cur && { who: __au.DLG.cur.who, text: __au.DLG.cur.text, name: document.querySelector('#dlgName').textContent, radio: document.querySelector('#dlg').classList.contains('radio') }); if (l && (!out.length || out[out.length - 1].text !== l.text)) out.push(l); if (await ev(() => !!(__au.DLG.cur && __au.DLG.cur.choices))) break; await t.talkThrough(1); await p.waitForTimeout(60); } return out; };
  check(await ev(() => __au.S.flags.homeSeen && !__au.S.flags.partyAsk), 'the finished campaign is home, with no invitation yet');
  check(await ev(() => { __au.S.pos.map = 'station'; return /news/.test(worldHints()[0]); }), 'Mom’s radio hint at the station points to her news');

  // ---- the invitation
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); s.pos = { map: 'station', x: 7, y: 6, dir: 'up' }; localStorage.setItem(k, JSON.stringify(s)); }, id);
  await t.reloadPick();
  check(await ev(() => ENTS.find(e => e.id === 'mom').mark()), 'after the homecoming Mom has a “!”');
  check(await t.use(3, 5), 'walked to Mom'); const inv = await lines(); await t.talkThrough();
  check(inv.length && inv[0].who === 'mom' && inv[0].radio === false, 'at the station Mom speaks in person (no radio styling)');
  check(inv.some(l => /A Noble Evening/.test(l.text)) && inv.some(l => l.who === 'bro') && inv.some(l => l.who === 'fox') && (await disk()).flags.partyAsk === true, 'Mom passes on the invitation (Bro, Dad and the fox chime in); saved');
  check(await ev(() => !ENTS.find(e => e.id === 'mom').mark()) && /party/.test(await p.textContent('#objective')), 'the “!” is gone and the objective points to the party: ' + await p.textContent('#objective'));
  check(await t.use(3, 5), 'talked to Mom again'); const mom2 = await lines(); await t.talkThrough();
  check(mom2.length && !/A Noble Evening/.test(mom2[0].text), 'the invitation is given once; then Mom’s everyday lines');

  // ---- to Tag Town by the station pad
  await t.walkTo(7, 8, { talk: false }); await t.choose('Pick a place');
  await t.panelClick('.opt:has-text("Tag Town")'); await t.waitWorld(6000); await t.talkThrough();
  check((await t.where()).map === 'town', 'the pad travels to Tag Town');
  check(/Tag Square/.test(await p.textContent('#objective')), 'Tag Town’s objective: ' + await p.textContent('#objective'));
  const lay = await ev(() => {
    const bad = [], ids = ENTS.filter(e => e.dance).map(e => e.id), seen = {};
    ENTS.forEach(e => { const k = e.x + ',' + e.y; if (seen[k]) bad.push(`${seen[k]} and ${e.id} share ${k}`); seen[k] = e.id; });
    const W = MAPW, H = MAPH, q = [[__au.P.x, __au.P.y]], vis = new Set([__au.P.x + ',' + __au.P.y]);
    while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= W || ny >= H || vis.has(k) || !__au.passable(nx, ny)) continue; vis.add(k); q.push([nx, ny]); } }
    ENTS.filter(e => e.dance).forEach(e => { if (SOLID.has(GRID[e.y][e.x])) bad.push(e.id + ' is not on floor'); if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vis.has((e.x + dx) + ',' + (e.y + dy)))) bad.push(e.id + ' can’t be reached'); });
    return { ids: ids.sort().join(), bad, host: ENTS.find(e => e.id === 'partyNe').mark() };
  });
  check(lay.ids === 'partyC,partyCl,partyFe,partyH,partyK,partyNa,partyNe,partyO,partyPt,pbro,pmom' && !lay.bad.length && lay.host, `Tag Square: nine friends and Mom and Bro in person, each on open floor, reachable, no shared tiles; Neon has a “!”${lay.bad.length ? ': ' + lay.bad.join('; ') : ''}`);
  check(await ev(() => partyDecor() && partyLanterns().length >= 4), 'bunting and paper lanterns hang over Tag Square');
  await t.walkTo(12, 7); await p.waitForTimeout(300); await t.shot('party-square');
  check(await t.use(10, 8), 'walked to Sodium'); const na = await lines(); await t.talkThrough();
  check(na.length && na[0].who === 'Na' && /REAL name tag/.test(na[0].text), 'Sodium shows off its real name tag');
  check(await t.use(14, 5), 'walked to Mom at the party'); const pm = await lines(); await t.talkThrough();
  check(pm.length && pm[0].who === 'mom' && /radio/.test(pm[0].text) && pm[0].name && !/radio/.test(pm[0].name) && pm[0].radio === false, `Mom is there in person: no “• radio” on her name (“${pm[0] && pm[0].name}”) and no radio styling`);
  const extras = await ev(() => {
    const out = { looks: ['pmom', 'pbro'].map(id => ENTS.find(e => e.id === id).crew).join(), hint: worldHints()[0] };
    talkTheater(); out.door = __au.DLG.cur && __au.DLG.cur.text; __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world');
    const now = performance.now(); CHECKIN.last = -Infinity; const before = document.querySelector('#toast').textContent; momCheckin(200000, now); out.checkin = document.querySelector('#toast').textContent !== before;
    __au.S.flags.buddy = 8; FOL.length = 2; buddyFollow(); BUBBLE.text = ''; buddyArrive(); out.guestBubble = BUBBLE.text;
    __au.S.flags.buddy = 2; FOL.length = 2; buddyFollow(); BUBBLE.text = ''; buddyArrive(); out.otherBubble = !!BUBBLE.text;
    delete __au.S.flags.buddy; FOL.length = 2; BUBBLE.text = '';
    return out;
  });
  check(extras.looks === 'mom,bro' && /Tag Square/.test(extras.hint) && /TAG SQUARE/.test(extras.door) && !extras.checkin, `at the party Mom and Bro keep their own look, Mom’s hint points to Neon, the theater door has a note (“${extras.door}”), and no radio check-in`);
  check(extras.guestBubble === '' && extras.otherBubble, 'a walking friend who joins the crowd (Oxygen) says nothing from behind Dad; one who isn’t a guest (Helium) still does');

  // ---- the show
  check(await t.use(12, 5), 'walked up the aisle to Neon'); await t.talkThrough(); await t.choose('Mingle first'); await t.talkThrough();
  check(await ev(() => !__au.S.flags.partyDone && ENTS.find(e => e.id === 'partyNe').mark()), '“Mingle first” waits; nothing is saved yet');
  check(await t.use(12, 5), 'back to Neon'); await t.talkThrough(); await t.choose('Start the show!');
  const show = []; let danced = false, hop = 0;
  for (let i = 0; i < 40 && await t.mode() === 'dialog'; i++) {
    const l = await ev(() => __au.DLG.cur && __au.DLG.cur.who + '|' + __au.DLG.cur.text); if (l && show[show.length - 1] !== l) show.push(l);
    if (!danced && await ev(() => PARTY.dance > 0)) { danced = true; await p.waitForTimeout(400); hop = await ev(() => { let m = 0; for (let k = 0; k < 30; k++) m = Math.max(m, partyHop(performance.now() + k * 37, 1)); return m; }); await t.shot('party-dance'); }
    if (/Group photo/.test(l || '')) break;
    await t.talkThrough(1); await p.waitForTimeout(60);
  }
  check(show.some(l => /^Ne\|.*starring the Captain/.test(l)) && show.some(l => /^Na\|/.test(l)) && show.some(l => /^Cl\|.*Sodium/.test(l)) && show.some(l => /^mom\|.*proud/.test(l)) && show.some(l => /^fox\|.*party hat/.test(l)), 'the show: Neon’s introduction, Sodium and Chlorine, the fox’s party hat, Mom’s words');
  check(danced && hop > 0 && show.some(l => /everybody (dances|claps)/.test(l)), `Dad plays and everybody dances (bounce up to ${hop}px)`);
  check(!(await disk()).flags.partyDone, 'nothing is saved before the photo');
  for (let i = 0; i < 20 && await t.mode() === 'dialog' && !await ev(() => PARTY.flash > 0); i++) { await t.talkThrough(1); await p.waitForTimeout(80); }
  const flash = await ev(() => PARTY.flash > 0); await p.waitForTimeout(120); await t.shot('party-photo');
  const toastNow = await p.textContent('#toast');
  check(/Guest of honor/.test(toastNow) && /Party hat/.test(toastNow), `one toast announces both the badge and the hat (“${toastNow}”)`);
  await t.talkThrough(); await t.closeCards(); await t.talkThrough(); await p.waitForTimeout(200);
  const d1 = await disk();
  check(flash && d1.flags.partyDone === true && d1.cos.includes('party') && d1.cos.filter(c => c === 'party').length === 1, 'the group photo: a camera flash, then partyDone and the “Guest of honor” badge, saved together');
  check(d1.cos.includes('partyhat') && d1.wear === 'partyhat', `Neon gives the guest of honor a party hat, worn straight away (wearing: ${d1.wear})`);
  check(await ev(() => ENTS.filter(e => e.dance).length === 11 && !ENTS.find(e => e.id === 'partyNe').mark()), 'everyone stays for the rest of the visit; Neon’s “!” is gone');
  check(await t.use(12, 5), 'talked to Neon again'); const ne2 = await lines(); await t.talkThrough();
  check(ne2.some(l => /Bravo/.test(l.text)) && (await disk()).cos.filter(c => c === 'party').length === 1, 'afterwards Neon just says bravo; no second badge');
  check(await t.use(10, 8), 'Sodium again'); const na2 = await lines(); await t.talkThrough();
  check(na2.length && /eleven snacks/.test(na2[0].text), 'the guests have after-party lines');

  // ---- the Journal: badge and postcard
  await p.click('#hudMenu'); await p.click('.tabs [data-t=journal]'); await p.waitForTimeout(300);
  const pc = await ev(() => { const c = document.querySelector('#panel canvas[data-pc=party]'); if (!c) return null; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) lit++; return { lit: lit / (c.width * c.height), text: c.closest('figure').textContent }; });
  check(pc && pc.lit > .9 && /Encore/.test(pc.text) && /Neon/.test(pc.text), 'the Journal has the party postcard, drawn, signed by Neon');
  check(/Guest of honor/.test(await p.textContent('#panel')), 'the Journal lists the “Guest of honor” badge');
  // a walking friend who was a guest is in the photo once, among the guests (not again beside Dad)
  const sig = () => ev(() => { const c = document.querySelector('#panel canvas[data-pc=party]'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 7) h = (h * 31 + d[i]) | 0; return h; });
  const plain = await sig();
  await ev(() => { __au.S.flags.buddy = 8; drawPostcards(document.querySelector('#panel')); }); const withO = await sig();
  await ev(() => { __au.S.flags.buddy = 2; drawPostcards(document.querySelector('#panel')); }); const withHe = await sig();
  await ev(() => { delete __au.S.flags.buddy; drawPostcards(document.querySelector('#panel')); });
  check(withO === plain && withHe !== plain, 'walking with Oxygen (a guest) leaves the photo as it is; walking with Helium adds Helium beside Dad');
  await p.screenshot({ path: path.join(__dirname, 'shots', 'party-postcard.png') });
  await ev(() => __au.closePanel(true));

  // ---- after a reload: the crowd has gone home, the decorations stay, the theater sign has changed
  await t.reloadPick();
  const back = await ev(() => ({ map: __au.S.pos.map, crowd: ENTS.filter(e => e.dance).length, decor: partyDecor(), sign: SIGNS.town['4,5'](), obj: document.querySelector('#objective').textContent }));
  check(back.map === 'town' && back.crowd === 0 && back.decor && /popular demand/.test(back.sign) && !/party/.test(back.obj), `after a reload in Tag Town: guests gone, bunting up, the theater sign says “${back.sign}”`);
  check(await ev(() => { PARTY.dance = performance.now(); let on = 0; for (let k = 0; k < 30; k++) on = Math.max(on, partyHop(PARTY.dance + k * 37, 1)); __au.S.set.reduced = true; let off = 0; for (let k = 0; k < 30; k++) off = Math.max(off, partyHop(PARTY.dance + k * 37, 1)); __au.S.set.reduced = false; PARTY.dance = 0; return on > 0 && off === 0; }), 'with Reduce motion nobody bounces (and there is no flash or confetti)');
  // the villains weren't invited, and they've heard about it (once; then their usual grumbles)
  const gr = await ev(() => { const out = []; for (const k of ['crate', 'filter']) for (let i = 0; i < 2; i++) { grumble(k); out.push(__au.DLG.q.map(l => l.who + '|' + l.text).concat([__au.DLG.cur.who + '|' + __au.DLG.cur.text]).join(' / ')); __au.DLG.q = []; document.querySelector('#dlg').classList.remove('on'); __au.setMode('world'); } return out; });
  check(/drab\|.*I heard there was a party/.test(gr[0]) && !/party/.test(gr[1].split(' / ').filter(s => s.startsWith('drab')).join()) && /smog\|.*A party\? With lanterns/.test(gr[2]) && !/A party/.test(gr[3]), 'Drab’s crate and Smog’s filter each grumble about the party once (defeated, not invited)');
  // the encore from the theater door: the crowd comes back, one more dance and photo, nothing new saved
  const before = await disk();
  await ev(() => { __au.loadMap('town', 6, 5, 'up'); __au.setMode('world'); __au.buildEnts(); }); await p.waitForTimeout(200);
  await p.keyboard.press('z'); await t.talkThrough(); await t.choose('Encore!');
  const enc = []; let encDance = false;
  for (let i = 0; i < 30 && await t.mode() === 'dialog'; i++) { const l = await ev(() => __au.DLG.cur && __au.DLG.cur.text); if (l && enc[enc.length - 1] !== l) enc.push(l); if (await ev(() => PARTY.dance > 0 && performance.now() - PARTY.dance < 9000)) encDance = true; await t.talkThrough(1); await p.waitForTimeout(60); }
  const after = await disk(), crowd = await ev(() => ENTS.filter(e => e.dance).length);
  check(enc.some(l => /encore/i.test(l)) && encDance && enc.some(l => /keeping both/.test(l)) && crowd === 11 && JSON.stringify(after.cos) === JSON.stringify(before.cos) && after.tokens === before.tokens && await ev(() => !PARTY.encore), 'the theater door offers an encore: the crowd comes back, everyone dances, another photo, and nothing new is saved or paid');
  check(await ev(() => { PARTY.dance = performance.now(); const keep = __au.S.pos.map; __au.S.pos.map = 'station'; let m = 0; for (let k = 0; k < 30; k++) m = Math.max(m, partyHop(PARTY.dance + k * 37, 1)); __au.S.pos.map = keep; PARTY.dance = 0; return m === 0; }), 'the dance stays in Tag Town: nobody bounces on another map');
  // a different player loaded afterwards never inherits this party
  check(await ev(() => { PARTY.here = true; PARTY.encore = true; __au.startGame(); return PARTY.here === false && PARTY.dance === 0 && PARTY.encore === false && !Object.keys(GRUMBLE_PARTY).length; }), 'starting a game clears the party crowd, dance, flash, a half-finished encore and the villains’ party grumbles');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
