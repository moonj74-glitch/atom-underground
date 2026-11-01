// Bro's hologram sims (after the finale): replay a beaten boss. A sim never changes the story; its first win earns a
// badge and 20 Discovery Tokens in one save; leaving a sim gives nothing and changes nothing.
// Genuine UI: loading the finished campaign's Save Code, walking to Bro and talking, choosing "Hologram sims", picking a
// sim, the whole Smog fight with its own buttons (dodge rounds play out in real time), the encounter's settings button
// and "Leave the sim", real reloads. Set up with the #autest hook: the Captain is placed at the station (written into the
// save), and one locked-sim check hides a flag in memory for a moment.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  const id = await ev(() => __au.S.id);
  await ev(id => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); s.pos = { map: 'station', x: 12, y: 9, dir: 'up' }; localStorage.setItem(k, JSON.stringify(s)); }, id);
  await t.reloadPick();
  const before = await ev(() => ({ flags: JSON.stringify(Object.assign({}, __au.S.flags, { steps: undefined })), tokens: __au.S.tokens, friends: Object.keys(__au.S.friends).length, map: __au.S.pos.map }));
  check(before.map === 'station', 'finished campaign loaded at the station');
  const bro = await ev(() => { const e = ENTS.find(e => e.id === 'bro'); return e && [e.x, e.y]; });
  const talkBro = async () => { await ev(() => { window.__who = null; const o = say; window.say = (l, a) => { if (!window.__who && l[0]) window.__who = Array.isArray(l[0]) ? l[0][0] : l[0].who; return o(l, a); }; }); check(await t.use(bro[0], bro[1]) && await ev(() => window.__who === 'bro'), 'walked to Bro and talked (not via the pad)'); await t.choose('Hologram sims'); await p.waitForSelector('#panel.on [data-sim]'); };

  // ---- locked until the real boss is beaten
  await talkBro();
  const list = await ev(() => [...document.querySelectorAll('#panel [data-sim]')].map(b => ({ id: b.dataset.sim, off: b.disabled, txt: b.innerText })));
  check(list.length === 4 && list.every(x => !x.off && /first win: badge \+ 20 tokens/.test(x.txt)), 'four sims offered (the Grayout Eraser, Drab, Smog, the Gloom Machine), each new: “first win: badge + 20 tokens”');
  await ev(() => { __au.closePanel(true); __au.S.flags.gloomDone = false; openSims(); });
  check(await ev(() => document.querySelector('#panel [data-sim=gloom]').disabled && /beat the real one first/.test(document.querySelector('#panel [data-sim=gloom]').innerText)), 'a sim stays locked until its real boss is beaten');
  await ev(() => { __au.S.flags.gloomDone = true; __au.closePanel(true); openSims(); });

  // ---- the Smog sim, played with the real buttons
  await p.click('#panel [data-sim=smog]'); await p.waitForTimeout(200); await t.talkThrough();
  check(await t.mode() === 'enc' && await ev(() => __au.ENC.def === SMOG_DEF), 'the sim starts the real Smog fight');
  await t.talkThrough();
  await t.cmd('scan'); await t.settle();
  for (const [s, d] of [['Stack A', 'Particle pollution'], ['Stack B', 'Acid-rain gas'], ['Pipe C', 'Acidic, metal-laden']]) { await t.cmd('act'); await t.sub('Diagnose ' + s); await t.sub(d); await t.settle(); }
  for (const [s, f] of [['Stack A', 'Particle filter'], ['Stack B', 'Limestone scrubber'], ['Pipe C', 'Neutralize, remove metals']]) { await t.cmd('kit'); await t.sub('Treat ' + s); await t.sub(f); await t.settle(); }
  for (const v of [1, 2]) { await t.cmd('act'); await t.sub('Close release valve ' + v); await t.settle(); }
  await t.cmd('act'); await t.sub('Close release valve 3'); await t.cont(); await p.waitForTimeout(300);
  const lines = [];
  for (let i = 0; i < 30 && await t.mode() !== 'world'; i++) { const l = await ev(() => __au.DLG.cur && __au.DLG.cur.text); if (l && lines[lines.length - 1] !== l) lines.push(l); await t.talkThrough(1); await t.closeCards(); await p.waitForTimeout(120); }
  const after = await ev(() => ({ flags: __au.S.flags, tokens: __au.S.tokens, cos: __au.S.cos.slice(), map: __au.S.pos.map, mode: __au.MODE, sim: SIM }));
  const disk = await ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)), id);
  check(after.mode === 'world' && after.map === 'station' && lines.some(l => /Sim complete/.test(l)) && !lines.some(l => /dives into his own particle filter/.test(l)), 'winning the sim: Bro’s “Sim complete!”, still at the station, Smog’s real defeat scene isn’t replayed');
  check(after.tokens === before.tokens + 20 && after.cos.includes('sim-smog') && after.flags.simSmog === true && disk.tokens === before.tokens + 20 && disk.cos.includes('sim-smog'), `first sim win: badge + 20 tokens, saved (${before.tokens} → ${after.tokens})`);
  const storyNow = Object.assign({}, after.flags, { steps: undefined }); delete storyNow.simSmog; // the step counter isn't story
  check(JSON.stringify(storyNow) === before.flags && after.sim === null, 'no story flag changed by the sim');

  // ---- leaving a sim from the encounter's settings: nothing paid, nothing changed
  await talkBro();
  check(/beaten in the sim/.test(await p.textContent('#panel [data-sim=smog]')), 'the sim list marks Smog as beaten in the sim');
  await p.click('#panel [data-sim=gloom]'); await p.waitForTimeout(200); await t.talkThrough();
  check(await t.mode() === 'enc', 'Gloom Machine sim started');
  await t.talkThrough(); await p.waitForSelector('#encCmds button:not([disabled])');
  await p.click('#encSet'); await p.waitForSelector('#panel.on [data-k=leavesim]'); await p.click('#panel [data-k=leavesim]'); await p.waitForTimeout(250); await t.talkThrough();
  const left = await ev(() => ({ mode: __au.MODE, tokens: __au.S.tokens, sim: SIM, gloomSim: __au.S.cos.includes('sim-gloom'), finale: document.querySelector('#credits, .credits') ? 'credits' : '' }));
  check(left.mode === 'world' && left.tokens === after.tokens && left.sim === null && !left.gloomSim, 'Leave the sim: back at the station, no reward, nothing changed');

  // ---- the Grayout Eraser sim (added Nov 2), played with the real buttons
  const tokE = await ev(() => __au.S.tokens);
  await talkBro();
  await p.click('#panel [data-sim=eraser]'); await p.waitForTimeout(200); await t.talkThrough();
  check(await t.mode() === 'enc' && await ev(() => __au.ENC.def.custom.name() === 'The Grayout Eraser' && SIM && SIM.id === 'eraser'), 'the Eraser sim starts the real Eraser fight');
  await ev(() => { window.__heard = []; const o = window.say; window.say = (l, a) => { l.forEach(x => window.__heard.push(Array.isArray(x) ? x[1] : x.text)); return o(l, a); }; }); // record every line said from here
  for (let i = 1; i <= 3; i++) { await t.cmd('scan'); await t.sub(`Scan crate ${i}`); await t.settle(); }
  for (const n of [26, 29, 31]) { await t.cmd('act'); await p.click('#encSub button >> nth=0'); await t.pick(n); await t.settle(); }
  for (let i = 0; i < 30 && await t.mode() !== 'world'; i++) { await t.talkThrough(1); await t.closeCards(); await p.waitForTimeout(80); }
  const linesE = await ev(() => window.__heard);
  const er = await ev(() => ({ mode: __au.MODE, tokens: __au.S.tokens, cos: __au.S.cos.includes('sim-eraser'), flag: __au.S.flags.simEraser, sim: SIM }));
  check(er.mode === 'world' && linesE.some(l => /Sim complete/.test(l)) && !linesE.some(l => /pink crumb/.test(l)) && er.cos && er.flag === true && er.tokens === tokE + 20 && er.sim === null, `the Eraser sim won: “Sim complete!”, not the story's ending for the Eraser; badge + 20 tokens (${tokE} → ${er.tokens})`);

  // ---- a sim begun in one visit can't take over anything after leaving the game (A → title → A)
  await ev(() => { SIM = { id: 'drab', def: DRAB2_DEF, live: __au.activationScope() }; });
  await ev(() => __au.toTitle()); await p.click(`.plb[data-id="${id}"]`); await t.waitWorld(5000); await t.talkThrough();
  check(await ev(() => { ENC.def = DRAB2_DEF; const r = simActive('drab'); ENC.def = null; return r === false; }), 'guard: a sim from before leaving the game is ignored');
  await ev(() => { __au.startEncounter('wild', wildDef('Fe', 'common')); });
  check(await ev(() => SIM === null), 'any other encounter clears a leftover sim');
  // ---- Bro's dodge marathon: waves chain and speed up; five hits end the run (even with No-damage); best kept
  await ev(() => { endEncounter(); __au.S.set.diff = 'chill'; __au.loadMap('station', 12, 9, 'up'); __au.setMode('world'); __au.buildEnts(); }); await t.talkThrough();
  await talkBro();
  await p.click('#panel [data-k=marathon]'); await p.waitForTimeout(250); await t.talkThrough();
  check(await t.mode() === 'enc' && await ev(() => __au.ENC.def === MARATHON_DEF), 'Bro’s list offers the dodge marathon, and it starts');
  await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(300);
  const w1 = await ev(() => ({ st: __au.ENC.state, spd: AR.k.spd }));
  for (let i = 0; i < 80 && await ev(() => (__au.ENC.data.wave || 0) < 1 || __au.ENC.state !== 'dodge'); i++) await p.waitForTimeout(100);
  const w2 = await ev(() => ({ st: __au.ENC.state, wave: __au.ENC.data.wave, spd: AR.k.spd }));
  check(w1.st === 'dodge' && w2.st === 'dodge' && w2.wave === 1 && w2.spd > w1.spd, `a wave cleared → the next starts by itself, faster (${w1.spd.toFixed(2)} → ${w2.spd.toFixed(2)})`);
  for (let i = 0; i < 5; i++) await ev(() => ENC.def.custom.onHit());
  await p.waitForTimeout(200);
  const over = await ev(id => ({ msg: document.querySelector('#encMsg').innerText, best: __au.S.flags.marathonBest, disk: JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).flags.marathonBest, story: __au.S.flags.gloomDone }), id);
  check(/Run over: you cleared 1 wave\. Best: 1\./.test(over.msg) && over.best === 1 && over.disk === 1 && over.story === true, 'five hits (No-damage on): run over after 1 wave, best 1 saved, story untouched');
  check(/hits left 0/.test(await p.textContent('#encMeter')), 'the run-over screen shows no hits left');
  await p.click('#encMsg [data-k=leavesim]'); await p.waitForTimeout(250); await t.talkThrough();
  check(await t.mode() === 'world' && await ev(() => SIM === null), 'Leave the sim from the run-over screen: back at the station');
  // leaving in the middle of a run (from the encounter's settings) still records it
  await ev(() => { __au.S.flags.marathonBest = 0; }); await talkBro();
  await p.click('#panel [data-k=marathon]'); await p.waitForTimeout(250); await t.talkThrough();
  await p.click('#encCmds [data-c=act]'); await p.waitForTimeout(300);
  for (let i = 0; i < 80 && await ev(() => (__au.ENC.data.wave || 0) < 1); i++) await p.waitForTimeout(100);
  await p.click('#encSet'); await p.waitForSelector('#panel.on [data-k=leavesim]'); await p.click('#panel [data-k=leavesim]'); await p.waitForTimeout(250); await t.talkThrough();
  check(await t.mode() === 'world' && await ev(() => __au.S.flags.marathonBest) === 1, 'leaving mid-run from the settings still records the waves cleared (best 1)');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
