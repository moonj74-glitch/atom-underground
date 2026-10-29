const { chromium, devices } = (()=>{try{return require('playwright')}catch(e){return require('/opt/npm-tools/node_modules/playwright')}})();
require('fs').mkdirSync(require('path').resolve(__dirname,'shots'),{recursive:true});
const OUT = require('path').resolve(__dirname, 'shots') + '/';
const URL = 'file://' + require('path').resolve(__dirname, '../atom-underground-site/index.html') + '#autest';
let step = 0;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  const shot = async n => { await p.screenshot({ path: OUT + String(++step).padStart(2, '0') + '-' + n + '.png' }); };
  const ev = (f, ...a) => p.evaluate(f, ...a);
  const mode = () => ev(() => __au.MODE);
  const adv = async (max = 40) => { for (let i = 0; i < max; i++) { const st = await ev(() => ({ m: __au.MODE, ch: !!(__au.DLG.cur && __au.DLG.cur.choices) })); if (st.m !== 'dialog' || st.ch) return st; await ev(() => { __au.dlgAdvance(); __au.dlgAdvance(); }); await p.waitForTimeout(40); } };
  const clickChoice = async label => { await p.click(`#dlgChoices button:has-text("${label}")`); await p.waitForTimeout(150); };
  const at = async (map, x, y, dir) => { await ev(([m, x, y, d]) => { __au.loadMap(m, x, y, d); __au.setMode('world'); }, [map, x, y, dir]); await p.waitForTimeout(80); };
  const talk = async () => { await ev(() => __au.interact()); await p.waitForTimeout(120); };
  const cont = async () => { await p.click('#encCont'); await p.waitForTimeout(120); };
  const waitChoose = async () => { for (let i = 0; i < 120; i++) { const s = await ev(() => __au.ENC.state); if (s === 'choose') return true; if (s === 'result') { const t = await p.$eval('#encMsg', e => e.innerText); if (/Shields down/.test(t)) { console.log('  (shields ran out; retrying phase)'); await cont(); continue; } } await p.waitForTimeout(100); } throw new Error('dodge never ended'); };
  const cmd = async c => { await p.click(`#encCmds [data-c=${c}]`); await p.waitForTimeout(120); };
  const sub = async label => { await p.click(`#encSub button:has-text("${label}")`); await p.waitForTimeout(150); };
  const pick = async n => { await p.click(`#encPick .pick button[data-n="${n}"]`); await p.waitForTimeout(150); };
  const check = (c, m) => { if (!c) { errs.push('FAIL: ' + m); console.log('FAIL: ' + m); } else console.log('ok: ' + m); };

  await p.goto(URL); await p.waitForTimeout(600);
  await p.click('[data-k=new]'); await p.fill('.nm', 'Penny'); await p.click('.swb[data-c=mint]'); await p.click('[data-k=go]'); await p.waitForTimeout(700);
  let st = await adv(); check(st.ch, 'intro reaches recap choice'); await shot('recap-choice');
  await clickChoice('Quick recap'); await adv();
  check(await ev(() => __au.S.flags.intro), 'intro flag set');
  // Bro + stardust
  await at('station', 11, 5, 'right'); await talk(); await adv();
  check(await mode() === 'panel', 'stardust lesson opened'); await shot('lesson-start');
  await p.click('[data-k=show]'); await p.waitForTimeout(150);
  for (const k of ['bang', 'stars', 'merge']) { await p.click(`.src[data-k=${k}]`); await p.waitForTimeout(80); }
  await shot('stardust-sources');
  await p.click('[data-k=next]'); await p.waitForTimeout(100); await p.click('[data-k=next]'); await p.waitForTimeout(200);
  await shot('lum-payne'); await p.click('[data-k=ok]'); await p.waitForTimeout(150); await adv();
  check(await ev(() => __au.S.lums.includes('payne') && __au.S.flags.stardust), 'stardust done + Payne card');
  // Hydrogen encounter
  await at('station', 11, 6, 'down'); await talk();
  check(await mode() === 'enc', 'hydrogen encounter started'); await shot('enc-hydrogen');
  await cmd('scan'); await shot('enc-scan'); await cont(); await p.waitForTimeout(1600); await shot('enc-dodge'); await waitChoose();
  await cmd('mom'); await cont();
  await cmd('act'); await sub('Ask it to grow bigger'); await cont(); await waitChoose();
  await cmd('act'); await sub('Invite it along'); await cont(); await p.waitForTimeout(200);
  await shot('join-hydrogen'); await p.click('[data-k=ok]'); await p.waitForTimeout(150); await adv();
  check(await ev(() => !!__au.S.friends.H), 'Hydrogen joined');
  // pad
  await at('station', 7, 9, 'up'); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(170); await p.keyboard.up('ArrowUp'); await p.waitForTimeout(300);
  await adv(); await p.waitForTimeout(1500); await shot('shrink'); await p.waitForTimeout(3600); await adv();
  check(await ev(() => __au.S.pos.map === 'town' && __au.S.flags.arrived), 'arrived in town'); await shot('town');
  // Sodium
  await at('town', 5, 12, 'up'); await talk(); await adv();
  check(await mode() === 'panel', 'atomic lesson opened');
  await p.click('[data-k=show]'); await p.waitForTimeout(100); await p.fill('.pr', '11'); await p.$eval('.pr', e => e.dispatchEvent(new Event('input'))); await shot('atomic-slider');
  await p.click('[data-k=next]'); await p.click('[data-e="-1"]'); await shot('atomic-electron'); await p.click('[data-k=next]'); await p.click('[data-k=next]'); await p.waitForTimeout(300);
  check(await mode() === 'enc', 'sodium encounter'); await shot('enc-sodium');
  await cmd('act'); await sub('Check the element table'); await shot('picker'); await pick(10); await shot('wrong-pick'); await cont(); await waitChoose();
  await cmd('scan'); await cont(); await waitChoose();
  await cmd('act'); await sub('Check the element table'); await pick(11); await cont(); await adv();
  await shot('lum-mendeleev'); await p.click('[data-k=ok]'); await p.waitForTimeout(150); await p.click('[data-k=ok]'); await p.waitForTimeout(150); await adv();
  check(await ev(() => __au.S.flags.naDone && __au.S.lums.includes('mendeleev')), 'sodium identified + Mendeleev');
  // Carbon + tester
  await at('town', 14, 5, 'up'); await talk(); await adv();
  await p.click('[data-k=show]'); await p.click('[data-d=copper]'); await shot('conduct-demo'); await p.click('[data-k=next]'); await p.click('[data-k=next]'); await p.waitForTimeout(150);
  for (const s of ['rubber', 'glass', 'wood', 'graphite']) { await p.click(`.samp[data-s=${s}]`); await p.waitForTimeout(60); }
  await shot('tester'); await p.click('[data-k=done]'); await p.waitForTimeout(200); await adv();
  check(await ev(() => __au.S.flags.carbonMet && __au.S.items.includes('graphite')), 'carbon met, samples received');
  // Theater
  await at('town', 6, 5, 'up'); await talk(); await adv();
  await p.click('.samp[data-s=rubber]'); await shot('theater-wrong'); await p.click('.samp[data-s=graphite]'); await p.waitForTimeout(1500); await shot('theater-lit');
  await adv(); for (let i = 0; i < 2; i++) { await p.click('[data-k=ok]'); await p.waitForTimeout(150); }
  check(await ev(() => __au.S.flags.theaterDone && __au.S.friends.Ne && __au.S.friends.C), 'theater fixed, Neon + Carbon joined');
  // Bench + Oxygen
  await at('town', 19, 20, 'up'); await talk(); await adv(); await p.click('[data-k=try]'); await p.waitForTimeout(150);
  await p.click('.tok[data-i="1"]'); await p.click('.slot[data-s=L]'); await p.click('.tok[data-i="0"]'); await p.click('.slot[data-s=M]'); await p.click('.tok[data-i="3"]'); await p.click('.slot[data-s=R]');
  await p.click('[data-k=check]'); await shot('bench-wrong');
  await p.click('[data-k=clear]'); await p.click('.tok[data-i="1"]'); await p.click('.slot[data-s=M]'); await p.click('.tok[data-i="0"]'); await p.click('.slot[data-s=L]'); await p.click('.tok[data-i="3"]'); await p.click('.slot[data-s=R]');
  await p.click('[data-k=check]'); await shot('bench-right'); await p.waitForTimeout(1400); await p.click('[data-k=ok]'); await p.waitForTimeout(150); await adv();
  check(await ev(() => __au.S.flags.benchDone && __au.S.lums.includes('daly')), 'bench done + Daly');
  await at('town', 26, 12, 'up'); await talk(); await adv(); await p.click('[data-k=ok]'); await p.waitForTimeout(150); await adv();
  check(await ev(() => !!__au.S.friends.O), 'Oxygen joined');
  // Chlorine
  await at('town', 26, 6, 'up'); await talk(); await adv();
  check(await mode() === 'enc', 'chlorine encounter');
  await cmd('scan'); await cont(); await p.waitForTimeout(1500); await shot('dodge-reach'); await waitChoose();
  await cmd('act'); await sub('Check the element table'); await pick(17); await cont(); await adv();
  await p.click('[data-k=ok]'); await p.waitForTimeout(150); await adv();
  check(await ev(() => __au.S.flags.clDone), 'Chlorine joined');
  // camp
  await ev(() => { __au.S.shields = 2; }); await at('town', 12, 20, 'up'); await talk(); await adv();
  check(await ev(() => __au.S.shields === 5), 'campfire restores shields');
  // boss
  await ev(() => { __au.S.set.nodmg = true; });
  await at('town', 26, 5, 'up'); await talk(); await adv(); await clickChoice('Let’s go!'); await adv();
  check(await mode() === 'enc', 'boss started'); await shot('boss');
  await cmd('scan'); await sub('Scan Resident A'); await cont(); await p.waitForTimeout(1700); await shot('boss-stamp'); await waitChoose();
  await cmd('act'); await sub('Identify Resident A'); await pick(8); await cont(); await waitChoose();
  await cmd('act'); await sub('Identify Resident B'); await pick(6); await cont(); await adv();
  check(await ev(() => __au.ENC.phase === 2), 'boss phase 2'); await shot('boss-p2');
  await cmd('kit'); await sub('rubber'); await cont(); await waitChoose();
  await cmd('build'); await p.waitForTimeout(150); await p.click('.samp[data-s=graphite]'); await p.waitForTimeout(1600); await adv();
  check(await ev(() => __au.S.flags.bossDone && __au.S.cos.includes('stamp')), 'boss defeated'); await shot('mission-complete');
  await p.click('.moreb[data-m=Collecting]'); await p.click('.moreb[data-m=Jokes]'); await p.click('[data-k=ok]'); await p.waitForTimeout(150);
  check(await ev(() => __au.S.feedback.more.join() === 'Collecting,Jokes'), 'feedback saved');
  await shot('town-after');
  // secret + chest + shiny wish
  await at('town', 9, 21, 'left'); await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(170); await p.keyboard.up('ArrowLeft'); await p.waitForTimeout(250); await adv(); await shot('fox-hint');
  await at('town', 7, 21, 'left'); await talk(); await adv();
  check(await ev(() => __au.S.flags.secretOpen && __au.passable(6, 21)), 'secret opened');
  await at('town', 4, 21, 'up'); await talk(); await adv();
  check(await ev(() => __au.S.flags.chestOpen), 'chest opened');
  await ev(() => { window.__forceShiny = true; }); await at('town', 3, 21, 'left'); await talk(); await adv(); await clickChoice('Make a wish'); await adv(); await ev(() => { window.__forceShiny = false; });
  check(await ev(() => Object.values(__au.S.friends).some(f => f.shiny)), 'shiny from wish');
  // menu tabs
  await at('town', 16, 20, 'down'); await ev(() => __au.openMenu('dex')); await p.waitForTimeout(200); await shot('dex');
  await p.click('.fr[data-k=Na]'); await p.waitForTimeout(100); await shot('dex-detail');
  for (const t of ['journal', 'lums', 'settings', 'save', 'notes']) { await p.click(`.tabs [data-t=${t}]`); await p.waitForTimeout(120); await shot('menu-' + t); }
  await p.click('.tabs [data-t=save]'); await p.click('[data-k=show]'); const code = await p.$eval('.code', e => e.value);
  const rt = await ev(c => { const r = __au.readSaveCode(c); return r.kind === 'au' && r.data.flags.bossDone && Object.keys(r.data.friends).length === 6; }, code);
  check(rt, 'save code round trip');
  const bad = await ev(c => __au.readSaveCode(c.slice(0, -10)).err || '', code); check(bad.length > 0, 'damaged code rejected: ' + bad);
  const sc = await ev(() => btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, cr: { captain: { n: 1 } }, color: 'sky' })))));
  await p.fill('.paste', sc); await p.click('[data-k=check]'); await p.click('[data-k=bonus]'); check(await ev(() => __au.S.cos.includes('cosmos')), 'Squish Cosmos bonus');
  await p.click('#panel .close'); await p.waitForTimeout(100);
  // damage + fail path
  await ev(() => { __au.S.set.nodmg = false; __au.S.shields = 1; __au.startEncounter('sodium'); }); await p.waitForTimeout(150);
  await ev(() => { __au.AR.px = 120; __au.AR.py = 70; __au.startDodge(); __au.AR.ready = 0; __au.AR.haz.push({ k: 'col', x: 100, w: 40, tele: 0, act: 1 }); }); await p.waitForTimeout(400);
  const failTxt = await p.$eval('#encMsg', e => e.innerText); check(/Shields down/.test(failTxt) && await ev(() => __au.S.shields === 5), 'damage lowers shields and fail screen restores them');
  await shot('fail'); await cont(); await ev(() => { document.querySelector('#enc').classList.remove('on'); __au.setMode('world'); });
  // reload resume
  await ev(() => __au.saveGame()); await p.reload(); await p.waitForTimeout(600); await shot('title-return');
  await p.click('.plb'); await p.waitForTimeout(500);
  check(await ev(() => __au.S.flags.bossDone && __au.S.pos.map === 'town' && Object.keys(__au.S.friends).length === 6), 'resume after reload');
  console.log('\n' + (errs.join('\n') || 'NO ERRORS'));
  await b.close();
  if (errs.length) process.exitCode = 1;
})().catch(e => { console.log('CRASH', e.message); process.exit(1); });
