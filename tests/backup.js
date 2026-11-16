// Backup files: Menu → Save → "Download save backup" writes the player's AU1 Save Code to a .txt file; the title screen and
// the Save tab restore a chosen file through the same check, preview, PIN and confirmation as a pasted code.
// Real controls: the download button (the browser's real download is captured), the file inputs (Playwright puts a real
// file in them), preview, PIN pad, confirm, campfire, pad and travel buttons, reload. The #autest hook only READS state,
// except where a check says "fault injection": an invalid setting to make export fail, a File.text() that throws, and
// File.text() held open to make a read slow. Starting save: tests/fixtures/auv43-act3-exported.txt (see fixtures/README.txt).
const { start } = require('./lib');
const path = require('path'), fs = require('fs'), os = require('os');
const FIX = path.join(__dirname, 'fixtures');
const START = fs.readFileSync(path.join(FIX, 'auv43-act3-exported.txt'), 'utf8').trim();
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'au-backup-'));
const strip = s => { const c = JSON.parse(JSON.stringify(s)); delete c.id; delete c.saved; delete c.playMs; return c; };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const diff = (a, b) => Object.keys(Object.assign({}, a, b)).filter(k => !eq(a[k], b[k]));
const file = (name, text) => { const f = path.join(TMP, name); fs.writeFileSync(f, text); return f; };
let ERRS = 0;
async function session(dev) {
  const t = await start(dev);
  const C = (c, m) => { if (!t.check(c, m)) ERRS++; return c; };
  t.C = C;
  t.state = () => t.ev(() => ({ S: JSON.parse(JSON.stringify(__au.S)), n: __au.plist().length, ls: Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)])) }));
  t.toWorld = async () => { for (let i = 0; i < 8; i++) { if (await t.mode() === 'world') return true; await t.talkThrough(); await t.closeCards(); await t.p.waitForTimeout(250); } return t.waitWorld(); };
  t.titleBox = async () => { if (!(await t.p.isVisible('#title .backup-file'))) await t.p.click('#title [data-k=code]'); await t.p.waitForTimeout(100); };
  t.pasteLoad = async code => { await t.titleBox(); await t.p.fill('#title .paste', code); await t.p.click('#title [data-k=chk]'); await t.p.waitForTimeout(150); await t.p.click('#title .preview [data-k=new]'); await t.toWorld(); };
  t.saveTab = async () => { if (await t.mode() !== 'world') await t.toWorld(); await t.p.click('#hudMenu'); await t.p.waitForTimeout(150); await t.p.click('.tabs button[data-t=save]'); await t.p.waitForTimeout(150); };
  t.pin = async digits => { for (const d of digits) await t.p.click(`.pinpad .keys button[data-k="${d}"]`); await t.p.waitForTimeout(600); };
  t.download = async () => { const [dl] = await Promise.all([t.p.waitForEvent('download', { timeout: 5000 }), t.p.click('#panel.on [data-k=download]')]); const to = path.join(TMP, 'dl-' + Date.now() + '-' + dl.suggestedFilename()); await dl.saveAs(to); return { name: dl.suggestedFilename(), path: to, text: fs.readFileSync(to, 'utf8') }; };
  t.preview = sel => t.ev(s => { const o = document.querySelector(s); return { txt: o ? o.textContent : '', bad: !!(o && o.querySelector('.bad')), rep: !!(o && o.querySelector('[data-k=replace]')), add: !!(o && o.querySelector('[data-k=new]')) }; }, sel);
  // fault injection: File.text() held open until __release(i); counts every read
  t.holdReads = () => t.ev(() => { window.__reads = 0; window.__held = []; window.__origText = window.__origText || File.prototype.text; File.prototype.text = function () { window.__reads++; const f = this; return new Promise(ok => window.__held.push(() => window.__origText.call(f).then(ok))); }; window.__release = i => { window.__held[i](); }; });
  t.countReads = () => t.ev(() => { window.__reads = 0; window.__origText = window.__origText || File.prototype.text; File.prototype.text = function () { window.__reads++; return window.__origText.call(this); }; });
  t.failReads = () => t.ev(() => { window.__origText = window.__origText || File.prototype.text; File.prototype.text = () => Promise.reject(new Error('unreadable (fault injection)')); });
  t.normalReads = () => t.ev(() => { if (window.__origText) File.prototype.text = window.__origText; });
  return t;
}
(async () => {
  /* ---------- 1. download from a disposable completed-game profile ---------- */
  const A = await session('Desktop Chrome');
  A.C(await A.ev(() => __au.plist().length) === 0, 'A: disposable browser, no players');
  await A.pasteLoad(START);
  const a0 = await A.state();
  A.C(a0.S.flags.gloomDone && a0.S.flags.finaleDone && a0.S.flags.homeSeen && a0.S.cos.includes('explorer') && a0.S.lums.length === 17, 'A: starting profile is the AUv43 completed Act III run (ending, homecoming, explorer badge, 17 cards)');
  await A.saveTab();
  const note = await A.ev(() => document.querySelector('#panel.on .tabbody').textContent);
  A.C(await A.p.isVisible('#panel.on [data-k=download]:has-text("Download save backup")'), 'A: Menu → Save shows "Download save backup"');
  A.C(/Each file holds one player/.test(note) && /outside this browser/.test(note), 'A: the Save tab says each file holds one player and to keep it outside the browser');
  const lsBefore = (await A.state()).ls;
  const d1 = await A.download();
  A.C(/^Atom-Underground-Penny-\d{4}-\d\d-\d\d-\d{4}\.txt$/.test(d1.name), 'A: the browser received a real download: ' + d1.name);
  const back = await A.ev(c => { const r = __au.readSaveCode(c); return { err: r.err, kind: r.kind, d: r.data }; }, d1.text);
  A.C(/^AU1-[0-9a-z]+-[A-Za-z0-9+/=]+\n$/.test(d1.text) && !back.err && back.kind === 'au', `A: the file holds one valid AU1 Save Code (${d1.text.length} bytes)`);
  A.C(diff(strip(a0.S), strip(back.d)).length === 0, 'A: the file restores exactly the game in memory');
  const dn = await A.ev(() => document.querySelector('#panel.on .dlnote').textContent);
  A.C(/^Download requested: Atom-Underground-Penny/.test(dn) && /Check that the file is there/.test(dn) && !/saved to|was saved/i.test(dn), 'A: the message says the download was requested, not that the file was kept');
  A.C(eq(lsBefore, (await A.state()).ls), 'A: downloading writes nothing to browser storage');
  // fault injection: an invalid setting makes the code fail its own check, so no file is offered
  const vol = await A.ev(() => { const v = __au.S.set.vol; __au.S.set.vol = '<img src=x onerror=alert(1)>'; return v; });
  let got = null; A.p.once('download', d => { got = d; });
  await A.p.click('#panel.on [data-k=download]'); await A.p.waitForTimeout(800);
  const dn2 = await A.ev(() => document.querySelector('#panel.on .dlnote').textContent);
  await A.ev(v => { __au.S.set.vol = v; }, vol);
  A.C(!got && /couldn.t be made/.test(dn2) && eq(lsBefore, (await A.state()).ls), 'A: (fault injection) a game that fails the save check gives no file and a plain message; storage unchanged');
  A.C(A.errs.length === 0, 'A: no page errors ' + A.errs.join(' | ')); await A.b.close();

  /* ---------- 2-5. a fresh phone browser restores that exact file ---------- */
  const B = await session('iPhone 13');
  B.C(eq((await B.state()).ls, {}), 'B: fresh browser, empty storage');
  await B.titleBox();
  B.C(await B.p.isVisible('#title label.filebtn:has-text("Choose a backup file")'), 'B: title screen offers "Choose a backup file"');
  await B.p.setInputFiles('#title .backup-file', d1.path); await B.p.waitForTimeout(300);
  const pv = await B.preview('#title .preview');
  B.C(pv.add && /Penny/.test(pv.txt) && /Campaign finished/.test(pv.txt), 'B: choosing the file shows its preview: ' + pv.txt.slice(0, 90));
  B.C(eq((await B.state()).ls, {}) && (await B.ev(() => __au.plist().length)) === 0, 'B: choosing the file alone adds or changes nothing');
  B.C((await B.p.inputValue('#title .paste')) === d1.text.trim(), 'B: the file\'s code is shown in the paste box');
  await B.p.click('#title .preview [data-k=new]'); await B.toWorld();
  const b1 = await B.state();
  const dk = diff(strip(a0.S), strip(b1.S));
  B.C(dk.length === 0, 'B: progress, ending flags, rewards, companions, collections and settings equal A (only id, save time, play time differ)' + (dk.length ? ' DIFF ' + dk.join(',') : ''));
  B.C(b1.n === 1, 'B: one player');
  await B.p.reload(); await B.p.waitForTimeout(500); await B.p.click('#title .plb'); await B.toWorld();
  const b2 = await B.state();
  B.C(diff(strip(b1.S), strip(b2.S)).length === 0 && b2.n === 1, 'B: after reload the same progress, no reward paid twice');
  // free travel in the restored browser: campfire → station garden, then the station pad → Carbon Gate
  const station = await B.ev(() => __au.MAPS.station.name);
  B.C(await B.use(2, 9), 'B: walked to the bacterium campfire');
  await B.choose('Travel'); await B.panelClick(`.opt:has-text("${station}")`); await B.waitWorld(6000); await B.toWorld();
  B.C((await B.where()).map === 'station', 'B: the campfire travels home to the station garden');
  await B.walkTo(7, 8, { talk: false }); await B.choose('Pick a place');
  await B.panelClick('.opt:has-text("Carbon Gate")'); await B.waitWorld(6000); await B.toWorld();
  B.C((await B.where()).map === 'gate', 'B: the station pad travels on to the Carbon Gate');
  const b3 = await B.state(), keep = s => { const c = strip(s); delete c.pos; c.flags = Object.assign({}, c.flags); delete c.flags.steps; return c; };
  const dk3 = diff(keep(b2.S), keep(b3.S));
  B.C(dk3.length === 0 || (dk3.length === 1 && dk3[0] === 'flags' && diff(b2.S.flags, b3.S.flags).every(k => !b2.S.flags[k])), 'B: travelling changed only position and the step counter' + (dk3.length ? ' (+ new visit flags ' + diff(b2.S.flags, b3.S.flags).join(',') + ')' : '') + '; tokens ' + b3.S.tokens + ', cards ' + b3.S.lums.length);
  await B.p.reload(); await B.p.waitForTimeout(500); await B.p.click('#title .plb'); await B.toWorld();
  B.C((await B.where()).map === 'gate' && (await B.ev(() => __au.S.tokens)) === a0.S.tokens, 'B: after reload the player is still at the Carbon Gate with the same tokens');

  /* ---------- Save tab: a file previews; replacing needs the confirmation ---------- */
  await B.saveTab();
  const s0 = await B.state();
  await B.p.setInputFiles('#panel.on .backup-file', d1.path); await B.p.waitForTimeout(300);
  let q = await B.preview('#panel.on .preview');
  B.C(q.rep && q.add && eq(s0.ls, (await B.state()).ls), 'B: Save tab file choice previews with Replace / Load as a new player; nothing changed yet');
  B.p.removeAllListeners('dialog'); B.p.once('dialog', d => d.dismiss());
  await B.p.click('#panel.on .preview [data-k=replace]'); await B.p.waitForTimeout(300);
  B.p.on('dialog', d => d.accept());
  B.C(eq(s0.ls, (await B.state()).ls), 'B: cancelling the Replace question changes nothing');

  /* ---------- 7. damaged, oversized, empty and unreadable files leave the player unchanged ---------- */
  const bads = [
    ['damaged (checksum changed)', file('damaged.txt', d1.text.replace(/^AU1-[0-9a-z]+/, 'AU1-zzzzzz'))],
    ['cut off', file('cutoff.txt', d1.text.slice(0, 2000))],
    ['not a save', file('notes.txt', 'Shopping list: milk, eggs\n')],
    ['empty', file('empty.txt', '')],
    ['binary', file('photo.txt', Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 74, 70, 73, 70, 0, 1, 0x9c, 0x80]))],
    ['oversized (500 KB)', file('huge.txt', 'AU1-' + 'A'.repeat(500 * 1024))],
  ];
  await B.countReads();
  for (const [what, f] of bads) {
    await B.p.setInputFiles('#panel.on .backup-file', f); await B.p.waitForTimeout(250);
    q = await B.preview('#panel.on .preview');
    const now = await B.state();
    B.C(q.bad && !q.rep && !q.add && eq(s0.ls, now.ls) && diff(strip(s0.S), strip(now.S)).length === 0, `B: ${what} file refused (“${q.txt.slice(0, 60)}”); player unchanged`);
  }
  B.C((await B.ev(() => window.__reads)) === bads.length - 1, 'B: the oversized file was refused by its size without being read');
  await B.failReads();
  await B.p.setInputFiles('#panel.on .backup-file', d1.path); await B.p.waitForTimeout(250);
  q = await B.preview('#panel.on .preview');
  B.C(q.bad && /couldn.t be read/.test(q.txt) && eq(s0.ls, (await B.state()).ls), 'B: (fault injection) an unreadable file is refused; player unchanged');
  await B.normalReads();
  // and on the title screen, with the player present
  await B.p.click('#panel.on [data-k=title]'); await B.p.waitForTimeout(300);
  await B.titleBox(); await B.p.setInputFiles('#title .backup-file', bads[0][1]); await B.p.waitForTimeout(250);
  q = await B.preview('#title .preview');
  B.C(q.bad && !q.add && (await B.state()).n === 1, 'B: title screen refuses a damaged file; still one player');

  /* ---------- 8. a slow read is dropped after another file, an edit, a cancel, a screen change or a player change ---------- */
  const good = d1.path, other = file('mid.txt', fs.readFileSync(path.join(FIX, 'phase0-mid.txt'), 'utf8'));
  await B.holdReads();
  // another selection: first (good) read finishes after the second (other) was chosen
  await B.p.setInputFiles('#title .backup-file', good); await B.p.setInputFiles('#title .backup-file', other);
  await B.ev(() => __release(1)); await B.p.waitForTimeout(200); await B.ev(() => __release(0)); await B.p.waitForTimeout(200);
  q = await B.preview('#title .preview');
  B.C(!/Penny/.test(q.txt) && q.add && (await B.p.inputValue('#title .paste')) === fs.readFileSync(other, 'utf8').trim(), 'B: (slow read) an earlier file finishing late doesn\'t replace the later choice');
  // a text edit
  await B.p.fill('#title .paste', ''); await B.p.setInputFiles('#title .backup-file', good); await B.p.type('#title .paste', 'AU1-'); await B.ev(() => __release(2)); await B.p.waitForTimeout(200);
  q = await B.preview('#title .preview');
  B.C(!q.add && (await B.p.inputValue('#title .paste')) === 'AU1-', 'B: (slow read) typing in the code box drops the pending file');
  // a cancelled picker (the cancel event a browser sends is dispatched here)
  await B.p.setInputFiles('#title .backup-file', good); await B.ev(() => document.querySelector('#title .backup-file').dispatchEvent(new Event('cancel')));
  await B.ev(() => __release(3)); await B.p.waitForTimeout(200);
  B.C(!(await B.preview('#title .preview')).add, 'B: (slow read) cancelling the picker drops the pending file');
  // player activation: choose a file, open a player, release
  await B.p.setInputFiles('#title .backup-file', good); await B.p.click('#title .plb'); await B.toWorld();
  await B.ev(() => __release(4)); await B.p.waitForTimeout(300);
  B.C((await B.mode()) === 'world' && (await B.state()).n === 1 && !(await B.preview('#title .preview')).add && !/Penny/.test(await B.p.inputValue('#title .paste')), 'B: (slow read) opening a player drops the pending title file');
  // screen change in the Save tab: choose, switch tab, come back, release
  await B.saveTab();
  const s1 = await B.state();
  await B.p.setInputFiles('#panel.on .backup-file', good); await B.p.click('.tabs button[data-t=settings]'); await B.p.click('.tabs button[data-t=save]'); await B.p.waitForTimeout(150);
  await B.ev(() => __release(5)); await B.p.waitForTimeout(300);
  q = await B.preview('#panel.on .preview');
  B.C(!q.rep && !q.add && eq(s1.ls, (await B.state()).ls), 'B: (slow read) leaving and returning to the Save tab drops the pending file');
  // A→B→A: choose a file as Penny, switch to another player and back to Penny, release
  await B.normalReads(); await B.p.click('#panel.on [data-k=title]'); await B.p.waitForTimeout(300);
  await B.pasteLoad(fs.readFileSync(path.join(FIX, 'phase0-mid.txt'), 'utf8').trim());
  await B.p.click('#hudMenu'); await B.p.click('.tabs button[data-t=save]'); await B.p.click('#panel.on [data-k=title]'); await B.p.waitForTimeout(300);
  await B.p.click('#title .plb >> nth=0'); await B.toWorld(); await B.saveTab();
  await B.holdReads();
  const penny = await B.ev(() => __au.S.name);
  await B.p.setInputFiles('#panel.on .backup-file', good);
  await B.p.click('#panel.on [data-k=title]'); await B.p.waitForTimeout(300); await B.p.click('#title .plb >> nth=1'); await B.toWorld();
  await B.p.click('#hudMenu'); await B.p.click('.tabs button[data-t=save]'); await B.p.click('#panel.on [data-k=title]'); await B.p.waitForTimeout(300);
  await B.p.click('#title .plb >> nth=0'); await B.toWorld(); await B.saveTab();
  const s2 = await B.state();
  await B.ev(() => __release(0)); await B.p.waitForTimeout(300);
  q = await B.preview('#panel.on .preview');
  B.C(penny === 'Penny' && s2.S.name === 'Penny' && !q.rep && !q.add && eq(s2.ls, (await B.state()).ls), 'B: (slow read) A→B→A: a read started before switching away is not revived on return');
  await B.normalReads();
  B.C(B.errs.length === 0, 'B: no page errors ' + B.errs.join(' | ')); await B.b.close();

  /* ---------- 6. PIN-locked transfer, and older supported saves as files ---------- */
  const P = await session('iPhone 13');
  await P.titleBox(); await P.p.fill('#title .paste', fs.readFileSync(path.join(FIX, 'phase0-locked-2468.txt'), 'utf8').trim()); await P.p.click('#title [data-k=chk]');
  await P.p.click('#title .preview [data-k=new]'); await P.pin('2468'); await P.toWorld();
  await P.saveTab(); const d2 = await P.download();
  P.C(await P.ev(c => !!__au.readSaveCode(c).data.lock, d2.text), 'P: the downloaded backup of a PIN-locked player keeps its lock');
  await P.b.close();
  const Q = await session('iPhone 13');
  await Q.titleBox(); await Q.p.setInputFiles('#title .backup-file', d2.path); await Q.p.waitForTimeout(300);
  Q.C(await Q.p.isVisible('#title >> text=This save is PIN-locked'), 'Q: a fresh browser previews the file as PIN-locked');
  await Q.p.click('#title .preview [data-k=new]'); await Q.p.waitForTimeout(200); await Q.pin('1111');
  Q.C((await Q.state()).n === 0 && await Q.p.isVisible('.pinpad'), 'Q: wrong PIN: nothing loaded');
  await Q.pin('2468'); await Q.toWorld();
  const qs = await Q.ev(() => ({ n: __au.plist().length, lock: __au.S.lock, entry: __au.plist()[0] }));
  Q.C(qs.n === 1 && qs.lock && qs.entry.lock === qs.lock && !qs.entry.pin, 'Q: right PIN: loaded as a new player that stays PIN-locked');
  await Q.p.reload(); await Q.p.waitForTimeout(500); await Q.p.click('#title .plb'); await Q.p.waitForTimeout(200);
  Q.C(await Q.p.isVisible('.pinpad'), 'Q: after reload the restored player still asks for its PIN');
  await Q.p.click('.pinpad [data-x=cancel]');
  // older saves made by earlier builds, as files (one with Windows line breaks and wrapping)
  for (const f of ['phase0-complete.txt', 'act1-complete.txt', 'act2-complete.txt']) {
    let code = fs.readFileSync(path.join(FIX, f), 'utf8').trim();
    if (f === 'act1-complete.txt') code = code.replace(/(.{76})/g, '$1\r\n') + '\r\n';
    const fp = file('old-' + f, code), n0 = (await Q.state()).n;
    await Q.titleBox(); await Q.p.setInputFiles('#title .backup-file', fp); await Q.p.waitForTimeout(300);
    await Q.p.click('#title .preview [data-k=new]'); await Q.toWorld();
    const want = await Q.ev(c => __au.readSaveCode(c).data, code), have = await Q.ev(() => JSON.parse(JSON.stringify(__au.S)));
    Q.C((await Q.state()).n === n0 + 1 && eq(want.flags, have.flags) && eq(want.cos, have.cos) && want.tokens === have.tokens && eq(Object.keys(want.friends), Object.keys(have.friends)), `Q: older save ${f}${f === 'act1-complete.txt' ? ' (wrapped, Windows line breaks)' : ''} restores from a file`);
    await Q.ev(() => __au.toTitle()); await Q.p.waitForTimeout(250);
  }
  // Menu → Save → Load as a new player keeps the current game's progress first (found by an independent review, Nov 15)
  await Q.p.click('#title .plb >> nth=-1'); await Q.toWorld();
  const qid = await Q.ev(() => { __au.S.tokens += 5; return { id: __au.S.id, tok: __au.S.tokens }; }); // setup: progress not yet saved
  await Q.saveTab(); await Q.p.setInputFiles('#panel.on .backup-file', d1.path); await Q.p.waitForTimeout(300);
  await Q.p.click('#panel.on .preview [data-k=new]'); await Q.toWorld();
  const kept = await Q.ev(id => JSON.parse(localStorage.getItem('atomUnderground.player.' + id)).tokens, qid.id);
  Q.C(kept === qid.tok && (await Q.ev(() => __au.S.name)) === 'Penny', `Q: loading a backup as a new player from the Save tab saves the current game first (${kept} tokens kept)`);
  Q.C(Q.errs.length === 0, 'Q: no page errors ' + Q.errs.join(' | ')); await Q.b.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('\n' + (ERRS ? 'FAILURES ' + ERRS : 'NO ERRORS')); process.exit(ERRS ? 1 : 0);
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
