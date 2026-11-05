// Saving under bad conditions: a damaged save falls back to the backup; storage that stops working mid-game says
// "Not saved" and still offers a Save Code; storage blocked from the start lets you play and warns you; a bad code
// in Menu → Save changes nothing; replacing a game asks first and shows what it will load; a finished-campaign
// Save Code round-trips exactly.
const { start } = require('./lib');
const fs = require('fs'), path = require('path');
(async () => {
  // ---- backup recovery and mid-game storage failure
  {
    const t = await start('iPhone 13');
    const { p, ev, check } = t;
    await p.click('[data-k=new]'); await p.fill('.nm', 'Saver'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
    await ev(() => { __au.DLG.q = []; __au.setMode('world'); __au.S.flags.intro = true; __au.S.tokens = 11; __au.saveGame(); __au.S.tokens = 22; __au.saveGame(); });
    const id = await ev(() => __au.S.id);
    await ev(id => localStorage.setItem('atomUnderground.player.' + id, '{"broken":'), id);
    await t.reloadPick();
    const rec = await ev(() => ({ tok: __au.S.tokens, toast: document.body.innerText.includes('backup save was loaded') }));
    check(rec.tok === 11 && rec.toast, `damaged save: the backup loads instead (tokens ${rec.tok}) and the player is told`);
    await ev(() => { window.__realSet = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new DOMException('full', 'QuotaExceededError'); }; });
    const ok = await ev(() => __au.saveGame());
    await p.waitForTimeout(200);
    const chip = await p.textContent('#saveChip').catch(() => '');
    check(ok === false && /Not saved/.test(chip) && (await p.textContent('body')).includes('Save Code'), `storage fails mid-game: save reports failure, chip says “${chip.trim()}”, and points to Save Codes`);
    await p.click('#hudMenu'); await p.click('.tabs [data-t=save]'); await p.click('[data-k=show]');
    const code = await p.$eval('#panel .code', e => e.value);
    check(/^AU1-/.test(code), 'a Save Code can still be shown while storage is failing');
    await ev(() => { Storage.prototype.setItem = window.__realSet; });
    // ---- a bad code in Menu → Save changes nothing
    const before = await ev(() => JSON.stringify(__au.S));
    for (const bad of ['AU1-xyz-!!!', code.slice(0, -12), code.replace(/^AU1-[0-9a-z]+-/, 'AU1-abc-')]) {
      await p.fill('#panel .paste', bad); await p.click('#panel [data-k=check]'); await p.waitForTimeout(100);
    }
    check(await ev(b => JSON.stringify(__au.S) === b, before) && await p.isVisible('#panel .preview .bad'), 'damaged, truncated and wrong-checksum codes are refused and the game is unchanged');
    // ---- replacing asks first and previews
    const fin = fs.readFileSync(path.join(__dirname, 'fixtures/act3-complete.txt'), 'utf8').trim();
    await p.fill('#panel .paste', fin); await p.click('#panel [data-k=check]'); await p.waitForTimeout(100);
    const prev = await p.textContent('#panel .preview');
    p.removeAllListeners('dialog'); p.once('dialog', d => d.dismiss());
    await p.click('#panel [data-k=replace]'); await p.waitForTimeout(200);
    check(await ev(b => JSON.stringify(__au.S) === b, before), 'replace shows a preview (' + prev.replace(/\s+/g, ' ').slice(0, 70) + '…) and cancelling the confirmation changes nothing');
    p.once('dialog', d => d.accept());
    await p.click('#panel [data-k=replace]'); await p.waitForTimeout(500); await t.talkThrough();
    const now = await ev(() => ({ id: __au.S.id, gloom: __au.S.flags.gloomDone, n: Object.keys(__au.S.friends).length, list: __au.plist().length }));
    check(now.id === id && now.gloom && now.list === 1, `confirming replaces this player's game in place (same profile, ${now.n} friends, campaign finished)`);
    // round trip: export the loaded game and compare
    const again = await ev(() => __au.makeSaveCode());
    const same = await ev(([a, b]) => { const x = __au.readSaveCode(a).data, y = __au.readSaveCode(b).data; ['id', 'saved', 'playMs'].forEach(k => { delete x[k]; delete y[k]; }); return JSON.stringify(x) === JSON.stringify(y); }, [fin, again]);
    check(same, 'a finished-campaign Save Code round-trips exactly (apart from profile id, save time and play time)');
    await t.done();
  }
  // ---- saves that would not reload never replace the last good backup
  {
    const t = await start('iPhone 13');
    const { p, ev, check } = t;
    await p.click('[data-k=new]'); await p.fill('.nm', 'Guard'); await p.click('[data-k=go]'); await p.waitForTimeout(500);
    await ev(() => { __au.DLG.q = []; __au.setMode('world'); __au.S.flags.intro = true; __au.S.tokens = 11; __au.saveGame(); __au.saveGame(); });
    // simulate a bug that leaves the game state invalid for two saves in a row (negative tokens fail the check)
    await ev(() => { __au.S.tokens = -1; __au.saveGame(); __au.S.tokens = -2; __au.saveGame(); });
    const expected = t.errs.filter(e => /this save would not reload/.test(e)).length;
    t.errs.splice(0, t.errs.length, ...t.errs.filter(e => !/this save would not reload/.test(e)));
    await t.reloadPick();
    const rec = await ev(() => ({ mode: __au.MODE, tok: __au.S.tokens, toast: document.body.innerText.includes('backup save was loaded') }));
    check(expected === 2 && rec.mode !== 'title' && rec.tok === 11 && rec.toast, `two saves that would not reload: the last good save is still the backup and loads (tokens ${rec.tok}, mode ${rec.mode})`);
    await t.done();
  }
  // ---- storage blocked from the start (private browsing on some browsers)
  {
    const t = await start('iPhone 13');
    const { p, ev, check } = t;
    await t.ctx.addInitScript(() => { Storage.prototype.setItem = function () { throw new DOMException('blocked', 'SecurityError'); }; });
    await p.reload(); await p.waitForTimeout(500);
    const warn = await p.textContent('body');
    check(/isn’t letting the game save/.test(warn), 'blocked storage: the title screen warns before you start');
    await p.click('[data-k=new]'); await p.fill('.nm', 'Private'); await p.click('[data-k=go]'); await p.waitForTimeout(600); await t.talkThrough();
    check(await ev(() => __au.MODE === 'world' || __au.MODE === 'dialog'), 'blocked storage: you can still play');
    await t.done();
  }
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
