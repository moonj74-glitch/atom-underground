/* ===================== ATOM UNDERGROUND — TITLE, PLAYERS, BOOT ===================== */
function toTitle() {
  ACT_GEN++; VIEW_GEN++;
  musicStop(); speakStop(); PID = null; MODE = 'title'; autoCancel(); AUTO.miss = null; document.body.dataset.mode = 'title';
  $('#enc').classList.remove('on'); $('#dlg').classList.remove('on'); $('#panel').className = '';
  const list = plist();
  const t = $('#title'); t.hidden = false;
  const sky = ['H', 'He', 'C', 'O', 'Ne', 'Na', 'Cl', 'Fe', 'Cu', 'Au', 'K', 'P', 'Og', 'N'].map((s, i) => { const c = ['#78f0c6', '#ff9ee8', '#ffd23f', '#6fe8ff', '#c39bff'][i % 5]; return `<i style="--x:${(i * 37 + 7) % 94}%;--y:${(i * 53 + 11) % 90}%;--f:${12 + (i * 7) % 12}px;--c:${c};--d:${14 + (i * 5) % 11}s;--dl:-${(i * 2.3).toFixed(1)}s">${s}</i>`; }).join('');
  t.innerHTML = `<div class="ti-sky" aria-hidden="true">${sky}</div><div class="ti-in">
    <div class="logo"><span class="l1">Squish Cosmos</span><span class="l2">ATOM UNDERGROUND</span></div>
    <div class="ti-art">${squish({ id: 'captain' }, { size: 110, bob: true })}${squish(FOX, { size: 84, bob: true })}${squish({ id: 'el', ...FRIENDS.Na.spec }, { size: 70, bob: true })}</div>
    <div class="ti-crew" aria-label="The crew: Mom, Dad and Bro">${['mom', 'dad', 'bro'].map(w => `<span>${squish({ id: w }, { size: 58 })}<i>${w === 'mom' ? 'Mom' : w === 'dad' ? 'Dad' : 'Bro'}</i></span>`).join('')}</div>
    <p class="tag">The villains got small. Time to follow them all the way down.</p>
    ${STORAGE_OK ? '' : '<p class="bad">This browser isn’t letting the game save (private browsing?). You can still play and use a Save Code to keep progress.</p>'}
    <div class="players">${list.map(p => `<div class="pl"><button class="btn big plb" data-id="${p.id}">${esc(p.name)}${p.pin || p.lock ? ' 🔒' : ''}${(l => l ? `<small class="plsub">${esc(l)}</small>` : '')(playerLine(p))}</button><button class="btn ghost tiny del" data-id="${p.id}" aria-label="Delete ${esc(p.name)}">Delete</button></div>`).join('')}</div>
    <div class="row c"><button class="btn big" data-k="new">${list.length ? 'New player' : 'Start a new game'}</button><button class="btn ghost" data-k="code">Restore a backup or Save Code</button></div>
    <p class="tiny muted">Free to play. A standalone sequel to Squish Cosmos. Music: public-domain classical. Full campaign • build ${esc(BUILD_ID)}.</p></div>`;
  $$('.plb', t).forEach(b => b.onclick = () => pickPlayer(b.dataset.id));
  $$('.del', t).forEach(b => b.onclick = () => { const p = plist().find(x => x.id === b.dataset.id); if (p && confirm(`Delete ${p.name}’s game? This can’t be undone.`)) { deletePlayer(p.id); toTitle(); } });
  $('[data-k=new]', t).onclick = newPlayer;
  $('[data-k=code]', t).onclick = () => {
    const box = document.createElement('div'); box.className = 'card';
    box.innerHTML = `<div class="row c"><label class="btn ghost filebtn">Choose a backup file<input class="backup-file" type="file" accept=".txt,text/plain" aria-label="Choose a backup file"></label></div><p class="tiny muted">A backup file holds one player. You’ll see what’s in it first; nothing loads until you choose to.</p><label class="sl block">Or paste a Save Code<textarea class="paste" maxlength="${MAX_RAW_SAVE_CODE_LENGTH}"></textarea></label><div class="row"><button class="btn" data-k="chk">Check code</button></div><div class="preview" aria-live="polite"></div>`;
    $('[data-k=code]', t).replaceWith(box);
    $('[data-k=chk]', box).onclick = () => importFlow($('.paste', box).value, $('.preview', box), true);
    wireBackupRestore(box, true);
  };
}
function deletePlayer(id) { psave(plist().filter(x => x.id !== id)); lsDel(SKEY(id)); lsDel(BKEY(id)); }
function pickPlayer(id) {
  const p = plist().find(x => x.id === id); if (!p) return;
  const st = loadProfile(id);
  if (!st) { toast(STORAGE_OK ? 'That save couldn\u2019t be read. Try loading a Save Code.' : 'This browser isn\u2019t letting the game read its saves right now. Nothing has been deleted.', 4500); return; }
  const lock = p.lock || (p.pin ? pinHash(p.pin) : null) || st.lock || null;
  const go = () => {
    PID = id; S = st; S.id = id;
    if (lock && S.lock !== lock) S.lock = lock;
    if (p.pin || p.lock !== lock) { const list = plist(), me = list.find(x => x.id === id); if (me) { delete me.pin; me.lock = lock; psave(list); } }
    startGame();
  };
  if (!lock) return go();
  pinPad(`Enter ${esc(p.name)}\u2019s PIN`, pin => {
    if (pinHash(pin) === lock) { go(); return true; }
    return false;
  }, () => {
    if (confirm(`Forgot ${p.name}’s PIN? There’s no reset: the only way back in is to start over. Delete ${p.name}’s game and start a new one?`)) { deletePlayer(id); toTitle(); newPlayer(); }
  });
}
function pinPad(label, check, forgot) {
  let val = '';
  const box = document.createElement('div'); box.className = 'pinpad';
  box.innerHTML = `<div class="pp-in"><b>${label}</b><div class="dots">${'<i></i>'.repeat(4)}</div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button data-k="${k}">${k}</button>`).join('')}</div>
   <div class="row c"><button class="btn ghost" data-x="cancel">Cancel</button><button class="btn ghost" data-x="forgot">Forgot PIN?</button></div></div>`;
  document.body.appendChild(box);
  const dots = () => $$('.dots i', box).forEach((d, i) => d.classList.toggle('on', i < val.length));
  let kh = null;
  const close = () => { box.remove(); if (kh) document.removeEventListener('keydown', kh); };
  const press = k => {
    if (k === '\u232B') val = val.slice(0, -1); else if (val.length < 4) val += k;
    dots();
    if (val.length === 4) { if (check(val)) close(); else { SFX.no(); box.classList.add('shake'); setTimeout(() => { box.classList.remove('shake'); val = ''; dots(); }, 450); } }
  };
  $$('.keys button', box).forEach(b => b.onclick = () => press(b.dataset.k));
  kh = e => { if (/^Digit\d$/.test(e.code)) press(e.code.slice(5)); if (e.code === 'Backspace') press('\u232B'); };
  document.addEventListener('keydown', kh);
  $('[data-x=cancel]', box).onclick = close;
  $('[data-x=forgot]', box).onclick = () => { close(); forgot(); };
}
function newPlayer() {
  const t = $('#title');
  let color = 'pink', style = 'rockstar';
  t.innerHTML = `<div class="ti-in np"><h2>New player</h2>
    <div class="np-prev"></div>
    <label class="sl block">Your name<input class="nm" maxlength="16" placeholder="Captain…" autocomplete="off"></label>
    <p class="lbl">Color</p><div class="sw">${Object.keys(CAPTAIN_COLORS).map(c => `<button class="swb" data-c="${c}" aria-label="${c}" style="--c:${CAPTAIN_COLORS[c][0]}"></button>`).join('')}</div>
    <p class="lbl">Look</p><div class="seg" role="radiogroup"><button role="radio" data-st="rockstar" aria-checked="true"><b>Rock star</b><span>From Squish Cosmos</span></button><button role="radio" data-st="squish" aria-checked="false"><b>Classic squish</b><span>Round and bouncy</span></button></div>
    <label class="tog"><input type="checkbox" class="usepin"> Lock this player with a 4-digit PIN</label>
    <div class="pinrow" hidden><input class="pin" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="4 digits" autocomplete="off"><p class="tiny warn">Remember it! If you forget your PIN, there’s no reset. You’d have to start over. (The PIN is a friendly lock, not real security.)</p></div>
    <div class="row c"><button class="btn ghost" data-k="back">Back</button><button class="btn big" data-k="go">Let’s go!</button></div></div>`;
  const prev = () => { const keep = { color: S.color, style: S.style }; S.color = color; S.style = style; $('.np-prev', t).innerHTML = capSquish({ size: 120, bob: true }); Object.assign(S, keep); $$('.swb', t).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === color)); };
  $$('.swb', t).forEach(b => b.onclick = () => { color = b.dataset.c; prev(); });
  $$('[data-st]', t).forEach(b => b.onclick = () => { style = b.dataset.st; $$('[data-st]', t).forEach(x => x.setAttribute('aria-checked', x === b)); prev(); });
  $('.usepin', t).onchange = e => { $('.pinrow', t).hidden = !e.target.checked; };
  $('[data-k=back]', t).onclick = toTitle;
  $('[data-k=go]', t).onclick = () => {
    const name = ($('.nm', t).value || '').trim().slice(0, 16) || 'Captain';
    let pin = null;
    if ($('.usepin', t).checked) { pin = $('.pin', t).value.trim(); if (!/^\d{4}$/.test(pin)) { toast('A PIN needs exactly 4 digits.'); return; } }
    if (plist().some(p => p.name.toLowerCase() === name.toLowerCase())) { toast('There’s already a player with that name. Try another.'); return; }
    const id = 'p' + Date.now().toString(36) + (rnd() * 1e4 | 0);
    S = defaultState(); S.id = id; S.name = name; S.color = color; S.style = style; S.lock = pin ? pinHash(pin) : null;
    const list = plist(); list.push({ id, name, lock: S.lock }); psave(list);
    PID = id; saveGame(); startGame();
  };
  prev(); setTimeout(() => $('.nm', t).focus(), 50);
}

function startGame() {
  ACT_GEN++; VIEW_GEN++;
  $('#title').hidden = true;
  foxSeek = null; for (const k in HINTSTEP) delete HINTSTEP[k]; Object.assign(PARTY, { here: false, dance: 0, flash: 0, encore: false }); for (const k in GRUMBLE_PARTY) delete GRUMBLE_PARTY[k]; for (const k in OUTFIT_SEEN) delete OUTFIT_SEEN[k]; // don't carry the last player's fox chase or hint level over
  applySettings(); ac();
  loadMap(S.pos.map, S.pos.x, S.pos.y, S.pos.dir);
  repairState();
  setMode('world'); updateHud(); updateObjective(); resizeCanvas(); arenaResize();
  music('explore');
  if (S.pos.map === 'station' && !S.flags.intro) setTimeout(stationIntro, 350);
  else if (S.pos.map === 'town' && !S.flags.arrived) setTimeout(townArrival, 350);
}

function boot() {
  LC = document.createElement('canvas'); LC.width = VIEW * TS; LC.height = VIEW * TS; lctx = LC.getContext('2d');
  DC = $('#world'); dctx = DC.getContext('2d');
  wirePad(); wireArena(); wireTapWalk();
  $('#dlg').addEventListener('click', e => { if (e.target.closest('button')) return; dlgAdvance(); });
  $('#hudMom').onclick = () => { if (MODE === 'world') askMom(worldHints()); };
  $('#hudMenu').onclick = () => openMenu();
  window.addEventListener('resize', () => { resizeCanvas(); arenaResize(); });
  // the stage also shrinks when the objective text wraps to more lines, which isn't a window resize
  if (window.ResizeObserver) new ResizeObserver(() => resizeCanvas()).observe($('#stage'));
  if (!lsSet('atomUnderground.test', '1')) STORAGE_OK = false; else lsDel('atomUnderground.test');
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); } catch (e) { }
  toTitle();
  requestAnimationFrame(loop);
  // offline support (static/sw.js): only on the real site or a local test server, never from a file
  try { if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { }
  if (location.hash === '#autest') exposeTest();
}
function exposeTest() {
  window.__au = { get S() { return S; }, get MODE() { return MODE; }, get ENC() { return ENC; }, get P() { return P; }, get DLG() { return DLG; },
    saveVerified, activationScope, viewScope, explorerStatus, explorerCandidate, explorerCheck, explorerNeedsProof, EXPLORER, toTitle, startGame, pickPlayer,
    AREAS, POOLS, LAB_RECORDS, STORY_FRIENDS, EVENTS, LUMS, LESSONS, ITEMS, rollWild, wildDef, grant, deriveFlags, travel, areaRows, posReachable, stateError, travelSpots,
    seed: n => { RSEED = n == null ? null : n >>> 0; },
    MAPS, FRIENDS, TABLE, facedThing, loadMap, buildEnts, interact, startEncounter, encCommand, identifyResult, bossIdentify, bossCircuit, openBuild, openTester, openCircuit, theaterSuccess, recruit, dlgAdvance, closePanel, openMenu, saveGame, makeSaveCode, readSaveCode, passable, cell, objectives, setMode, say, AR, startDodge, endDodge, openLesson, finishLesson, wishPool, restAtCamp, stepPad, toTitle, pickPlayer, plist };
}
boot();
