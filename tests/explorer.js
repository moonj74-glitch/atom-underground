// The Cell explorer reward (flags plantSortDone, photoDone, bactSortDone, bactRiboDone; badge "explorer"; receipt flag
// "explorerReward"; 25 Discovery Tokens), through the real expedition console and through loading a game.
// Genuine UI: walking to the bacterium's ribosome console and answering it, the title screen, Save Code import.
// Set up with the #autest hook: the starting records (flags/badge/receipt/tokens written into the save), and one
// injected failure: localStorage.setItem throws QuotaExceededError for any write that contains "explorerReward":true.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
const CODE = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
(async () => {
  const t = await start('iPhone 13');
  const { p, ev, check } = t;
  const watchToasts = () => ev(() => { const orig = toast; window.__toasts = []; window.toast = (m, ms) => { window.__toasts.push(m); return orig(m, ms); }; });
  // ---- the rules, as pure functions
  const table = await ev(() => {
    const base = () => ({ flags: { plantSortDone: true, photoDone: true, bactSortDone: true, bactRiboDone: true }, cos: [], tokens: 100 });
    const k = mod => { const s = base(); mod(s); return __au.explorerStatus(s); };
    const unpaid = base(), frozen = JSON.stringify(unpaid);
    const sess = __au.explorerCandidate(unpaid, 'session'), load = __au.explorerCandidate(unpaid, 'load');
    const rep = base(); rep.flags.explorerReward = true; const repC = __au.explorerCandidate(rep, 'session');
    return {
      incomplete: k(s => delete s.flags.photoDone), numericFlag: k(s => s.flags.photoDone = 1), numericReceipt: k(s => s.flags.explorerReward = 1),
      paid: k(s => { s.cos.push('explorer'); s.flags.explorerReward = true; }), badgeRepair: k(s => s.flags.explorerReward = true),
      badgeNoReceipt: k(s => s.cos.push('explorer')), badgeReceiptFalse: k(s => { s.cos.push('explorer'); s.flags.explorerReward = false; }), unpaid: k(() => { }),
      sessionNext: sess.next && { tokens: sess.next.tokens, badge: sess.next.cos.includes('explorer'), receipt: sess.next.flags.explorerReward }, loadNext: load.next,
      pure: JSON.stringify(unpaid) === frozen, repair: repC.next && { tokens: repC.next.tokens, badge: repC.next.cos.includes('explorer') },
    };
  });
  check(table.incomplete === 'incomplete' && table.numericFlag === 'ambiguous' && table.numericReceipt === 'ambiguous' && table.paid === 'paid' && table.badgeRepair === 'badge-repair' && table.badgeNoReceipt === 'badge-unproven' && table.badgeReceiptFalse === 'badge-unproven' && table.unpaid === 'unpaid',
    'classifier: incomplete / numeric flag or receipt = ambiguous / paid / receipt-only = badge repair / badge without receipt = left alone / neither = unpaid');
  check(table.sessionNext && table.sessionNext.tokens === 125 && table.sessionNext.badge && table.sessionNext.receipt === true && table.loadNext === null && table.pure,
    'candidate: a completion made now pays 25 + badge + receipt; an unpaid record found on load gets nothing; the input record is never changed');
  check(table.repair && table.repair.tokens === 100 && table.repair.badge, 'candidate: receipt without badge gets the badge only, no tokens');

  // ---- load the finished campaign, then make it "one expedition step before the end"
  await p.click('[data-k=code]'); await p.fill('.paste', CODE); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  await p.click('#hudMenu'); await p.click('.tabs [data-t=settings]'); await p.check('[data-s=nodmg]'); await p.click('#panel .close'); await p.waitForTimeout(150);
  const id = await ev(() => __au.S.id);
  const disk = () => ev(id => { const s = JSON.parse(localStorage.getItem('atomUnderground.player.' + id)); return { tokens: s.tokens, badge: s.cos.includes('explorer'), receipt: s.flags.explorerReward, ribo: s.flags.bactRiboDone }; }, id);
  const ram = () => ev(() => ({ tokens: __au.S.tokens, badge: __au.S.cos.includes('explorer'), receipt: __au.S.flags.explorerReward, ribo: __au.S.flags.bactRiboDone }));
  const setRecord = mod => ev(([id, src]) => { const k = 'atomUnderground.player.' + id, s = JSON.parse(localStorage.getItem(k)); eval('(' + src + ')')(s); localStorage.setItem(k, JSON.stringify(s)); }, [id, mod.toString()]);
  const reloadAs = async () => { await p.reload(); await p.waitForTimeout(500); await watchToasts(); await p.click(`.plb[data-id="${id}"]`); await t.waitWorld(5000); await t.talkThrough(); };
  const beforeEnd = s => { delete s.flags.bactRiboDone; delete s.flags.bactRiboReward; delete s.flags.explorerReward; s.cos = s.cos.filter(c => c !== 'explorer'); s.tokens = 500; s.pos = { map: 'bact', x: 3, y: 9, dir: 'right' }; };
  const answerRibosome = async () => { check(await t.use(18, 4), 'walked to the bacterium’s ribosome console'); await p.waitForSelector('#panel.on .opt'); await p.click('#panel .opt:has-text("Yes")'); await p.waitForTimeout(1700); await t.finish(); };

  // ---- 1. ordinary completion through the console: paid once, saved
  await setRecord(beforeEnd); await reloadAs();
  await answerRibosome();
  let r = await ram(), d = await disk();
  check(r.tokens === 530 && r.badge && r.receipt === true && d.tokens === 530 && d.badge && d.receipt === true, `final expedition step: +5 for the step and +25 explorer reward, badge and receipt, all saved (tokens ${r.tokens})`);
  const again = await ev(() => __au.explorerCheck('session', 'bactRiboDone'));
  check(again.kind === 'paid' && !again.applied && (await ram()).tokens === 530, 'checking again changes nothing (already paid)');

  // ---- 2. the reward write fails → real reload → permitted recovery → no duplicate
  await setRecord(beforeEnd); await reloadAs();
  await ev(() => { const real = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (String(v).includes('"explorerReward":true')) throw new DOMException('injected', 'QuotaExceededError'); return real.call(this, k, v); }; });
  await answerRibosome();
  r = await ram(); d = await disk();
  check(r.tokens === 530 && r.badge && r.receipt === true, 'reward write failed: the reward stays applied once in memory (530 tokens, badge, receipt)');
  check(d.tokens === 505 && d.ribo === true && !d.badge && d.receipt === undefined, 'on disk: the expedition step is saved (505 tokens), the reward is not');
  for (let i = 0; i < 3; i++) await ev(() => __au.explorerCheck('session', 'bactRiboDone'));
  check((await ram()).tokens === 530, 'checking three more times in memory: still 530 (no double reward)');
  await reloadAs();
  r = await ram(); await p.waitForTimeout(4600);
  check(r.tokens === 505 && !r.badge && r.receipt === undefined, 'after a real reload: the unproven unpaid record is not paid automatically (505 tokens)');
  check((await ev(() => window.__toasts.slice())).some(m => /wasn’t saved last time/.test(m)), 'the player is told to play an expedition console again to confirm the badge');
  await answerRibosome();
  r = await ram(); d = await disk();
  check(r.tokens === 530 && r.badge && r.receipt === true && d.tokens === 530 && d.badge && d.receipt === true, 'replaying the console in this session pays the reward once and saves it (530)');
  await reloadAs();
  r = await ram();
  check(r.tokens === 530 && r.badge && r.receipt === true, 'reload again: still 530, paid exactly once');
  check(await t.use(18, 4) && await t.mode() === 'dialog', 'the console is back to its finished sign (no replay offered)'); await t.talkThrough();

  // ---- 3. determinate load cases
  await setRecord(s => { s.cos = s.cos.filter(c => c !== 'explorer'); s.flags.explorerReward = true; s.tokens = 600; }); await reloadAs(); await p.waitForTimeout(800);
  r = await ram(); d = await disk();
  check(r.badge && r.tokens === 600 && d.badge && (await ev(() => window.__toasts.slice())).includes('Recovered: the Cell explorer badge.'), 'receipt without badge: badge restored on load, no tokens, saved and announced');
  await setRecord(s => { delete s.flags.explorerReward; s.tokens = 600; }); await reloadAs();
  r = await ram(); d = await disk();
  check(r.badge && r.receipt === undefined && r.tokens === 600 && d.receipt === undefined, 'badge without receipt: left as it is (no receipt invented, no tokens)');
  await setRecord(s => { s.flags.photoDone = 1; s.cos = s.cos.filter(c => c !== 'explorer'); s.tokens = 600; }); await reloadAs();
  const amb = await ev(() => __au.explorerCheck('session', 'bactRiboDone'));
  r = await ram();
  check(amb.kind === 'ambiguous' && !amb.applied && !r.badge && r.tokens === 600 && await ev(() => __au.S.flags.photoDone === 1), 'a numeric completion flag is ambiguous: nothing paid, nothing changed, the odd value is kept');
  await setRecord(s => { s.flags.photoDone = true; s.flags.explorerReward = 1; s.tokens = 600; }); await reloadAs();
  r = await ram();
  check(!r.badge && r.receipt === 1 && r.tokens === 600, 'a numeric receipt is ambiguous: left exactly as it is');
  await setRecord(s => { delete s.flags.bactRiboDone; delete s.flags.explorerReward; s.cos = s.cos.filter(c => c !== 'explorer'); s.tokens = 600; }); await reloadAs();
  check((await ram()).tokens === 600 && !(await ram()).badge, 'incomplete expeditions: nothing paid');

  // ---- 4. overflow is refused before anything changes
  await setRecord(s => { s.flags.bactRiboDone = true; delete s.flags.explorerReward; s.cos = s.cos.filter(c => c !== 'explorer'); s.tokens = 999990; }); await reloadAs();
  const of = await ev(() => __au.explorerCheck('session', 'bactRiboDone'));
  r = await ram();
  check(of.refused === 'Discovery Tokens' && r.tokens === 999990 && !r.badge && r.receipt === undefined, 'a reward that would pass the token limit is refused whole: nothing applied');

  // ---- 5. an imported save with an unpaid record (unknown history) gets nothing automatically
  const imported = await ev(() => { const s = JSON.parse(JSON.stringify(__au.S)); s.tokens = 700; const json = JSON.stringify(s); return 'AU1-' + checksum(json) + '-' + btoa(unescape(encodeURIComponent(json))); });
  await ev(() => __au.toTitle()); await p.waitForTimeout(200);
  await p.click('[data-k=code]'); await p.fill('.paste', imported); await p.click('[data-k=chk]'); await p.waitForTimeout(150);
  await p.click('.preview [data-k=new]'); await p.waitForTimeout(900); await t.talkThrough();
  r = await ram();
  check(r.tokens === 700 && !r.badge && r.receipt === undefined, 'imported save with all four flags but no reward: not paid on load (its history is unknown)');

  // ---- 6. guards: a callback from player A's first visit is dead after A → B → A
  const ids = await ev(() => __au.plist().map(x => x.id));
  const A = ids[0], B = ids[1];
  await ev(() => __au.toTitle()); await p.click(`.plb[data-id="${A}"]`); await t.waitWorld(5000); await t.talkThrough();
  await ev(() => { window.__scopeA = __au.activationScope(); });
  const live1 = await ev(() => window.__scopeA());
  await ev(() => __au.toTitle()); await p.click(`.plb[data-id="${B}"]`); await t.waitWorld(5000); await t.talkThrough();
  await ev(() => __au.toTitle()); await p.click(`.plb[data-id="${A}"]`); await t.waitWorld(5000); await t.talkThrough();
  check(live1 && !(await ev(() => window.__scopeA())), 'guard: live during the visit, dead after A → B → A (same player id, new game in memory)');
  await t.done();
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
