/* ===================== ATOM UNDERGROUND — CORE (state, saves, audio, voice, input) ===================== */
const APP = 'atom-underground', SAVE_V = 1;
const PKEY = 'atomUnderground.players', SKEY = id => 'atomUnderground.player.' + id, BKEY = id => 'atomUnderground.player.' + id + '.bak';
const MAX_SHIELDS = 5;
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
// one random source for the whole game; tests can seed it so luck-based finds are repeatable
let RSEED = null;
function rnd() { if (RSEED === null) return Math.random(); RSEED = (Math.imul(RSEED, 1664525) + 1013904223) >>> 0; return RSEED / 4294967296; }
function today() { return window.__auDate ? new Date(window.__auDate) : new Date(); }

function defaultSet() { return { music: true, vol: 5, sfx: true, sfxVol: 6, narr: false, voiceVol: 8, text: 'm', instant: false, reduced: false, diff: 'normal', nodmg: false, lefty: false, track: 'mix' }; }
function defaultState() {
  return { v: SAVE_V, app: APP, id: null, lock: null, name: 'Captain', color: 'pink', style: 'rockstar',
    flags: {}, friends: {}, tested: {}, items: ['scanner'], tokens: 0, lums: [], lessons: [], cos: [],
    feedback: { more: [], note: '' }, set: defaultSet(), pos: { map: 'station', x: 7, y: 9, dir: 'up' },
    shields: MAX_SHIELDS, created: Date.now(), saved: 0, playMs: 0, wishes: 0, events: [], wear: null };
}
// every key a save may contain; anything else (including "__proto__") makes a Save Code invalid
const TOP_KEYS = Object.keys(defaultState());
let S = defaultState();
let PID = null, STORAGE_OK = true, LAST_SAVE_OK = true;

/* ---------- storage ---------- */
// lsRead keeps "nothing stored" (ok, value null) apart from "couldn't read" (not ok): a read error is never taken as absence
function lsRead(k) { try { return { ok: true, value: localStorage.getItem(k) }; } catch (e) { STORAGE_OK = false; return { ok: false, value: null }; } }
function lsGet(k) { return lsRead(k).value; }
function lsSet(k, v) { try { localStorage.setItem(k, v); STORAGE_OK = true; return true; } catch (e) { STORAGE_OK = false; return false; } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { } }
function plist() { try { const a = JSON.parse(lsGet(PKEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function psave(list) { return lsSet(PKEY, JSON.stringify(list)); }

function mergeState(p) {
  const d = defaultState();
  p = JSON.parse(JSON.stringify(p)); // plain copies only; no shared or inherited objects
  const o = d;
  TOP_KEYS.forEach(k => { if (has(p, k)) o[k] = p[k]; });
  o.set = Object.assign(defaultSet(), p.set || {});
  o.flags = Object.assign({}, p.flags || {});
  o.friends = Object.assign({}, p.friends || {});
  o.tested = Object.assign({}, p.tested || {});
  o.feedback = Object.assign({ more: [], note: '' }, p.feedback || {});
  ['items', 'lums', 'lessons', 'cos', 'events'].forEach(k => { if (!Array.isArray(o[k])) o[k] = d[k]; });
  if (!o.items.includes('scanner')) o.items.unshift('scanner');
  if (!MAPS[o.pos && o.pos.map]) o.pos = d.pos;
  if (!(o.shields > 0)) o.shields = MAX_SHIELDS;
  return o;
}
/* full content validation: a checksum only proves the code wasn't cut off, not that its contents are sane */
const has = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const isNum = (v, lo, hi) => typeof v === 'number' && isFinite(v) && v >= lo && v <= hi;
const optNum = (v, lo, hi) => v === undefined || v === null || isNum(v, lo, hi);
const listOf = (a, allowed) => Array.isArray(a) && a.length <= 200 && a.every(x => typeof x === 'string' && allowed.includes(x)) && new Set(a).size === a.length;
const onlyKeys = (o, keys) => Object.keys(o).every(k => keys.includes(k));
function stateError(p) {
  try {
    if (!isObj(p) || p.app !== APP || p.v !== SAVE_V) return 'not an Atom Underground save';
    if (!onlyKeys(p, TOP_KEYS)) return 'unknown data';
    if (typeof p.name !== 'string' || !p.name.trim() || p.name.length > 24) return 'player name';
    if (p.id != null && (typeof p.id !== 'string' || p.id.length > 40)) return 'player id';
    if (p.lock != null && !(typeof p.lock === 'string' && /^[0-9a-z]{1,16}$/.test(p.lock))) return 'PIN lock';
    if (!has(CAPTAIN_COLORS, p.color)) return 'color';
    if (!['rockstar', 'squish'].includes(p.style)) return 'look';
    if (!isObj(p.flags) || Object.keys(p.flags).length > 400) return 'story progress';
    for (const [k, v] of Object.entries(p.flags)) if (!/^[a-zA-Z][a-zA-Z0-9]{0,31}$/.test(k) || !(typeof v === 'boolean' || isNum(v, 0, 1e6))) return 'story progress';
    if (!isObj(p.friends)) return 'friends';
    for (const [k, v] of Object.entries(p.friends)) if (!has(BYSYM, k) || !isObj(v) || !onlyKeys(v, ['shiny', 'at']) || typeof v.shiny !== 'boolean' || !optNum(v.at, 0, 1e14)) return 'friends';
    if (!isObj(p.tested)) return 'tested samples';
    for (const [k, v] of Object.entries(p.tested)) if (!SAMPLES.includes(k) || typeof v !== 'boolean') return 'tested samples';
    if (!listOf(p.items, Object.keys(ITEMS))) return 'inventory';
    if (!listOf(p.lums, LUMS.map(l => l.id))) return 'scientist cards';
    if (!listOf(p.lessons, Object.keys(LESSONS))) return 'lessons';
    if (!listOf(p.cos, Object.keys(BADGES).concat(Object.keys(OUTFITS)))) return 'badges';
    if (p.events !== undefined && !listOf(p.events, Object.keys(EVENT_FINDS))) return 'event finds';
    if (p.wear != null && !(has(OUTFITS, p.wear) && p.cos.includes(p.wear))) return 'outfit';
    if (!isInt(p.tokens, 0, 1e6)) return 'Discovery Tokens';
    if (!isInt(p.shields, 0, MAX_SHIELDS)) return 'shields';
    if (p.wishes !== undefined && !isInt(p.wishes, 0, 1e6)) return 'wishes';
    if (!optNum(p.playMs, 0, 1e12) || !optNum(p.saved, 0, 1e14) || !optNum(p.created, 0, 1e14)) return 'timestamps';
    if (p.feedback !== undefined) {
      const fb = p.feedback;
      if (!isObj(fb) || !onlyKeys(fb, ['more', 'note']) || (fb.more !== undefined && !listOf(fb.more, ['Exploring', 'Collecting', 'Experiments', 'Jokes', 'Dodging'])) || (fb.note !== undefined && (typeof fb.note !== 'string' || fb.note.length > 1200))) return 'playtest notes';
    }
    if (p.set !== undefined) {
      const st = p.set; if (!isObj(st) || !onlyKeys(st, Object.keys(defaultSet()))) return 'settings';
      for (const k of ['music', 'sfx', 'narr', 'instant', 'reduced', 'nodmg', 'lefty']) if (st[k] !== undefined && typeof st[k] !== 'boolean') return 'settings';
      for (const k of ['vol', 'sfxVol', 'voiceVol']) if (st[k] !== undefined && !isInt(st[k], 0, 10)) return 'settings';
      if (st.text !== undefined && !['s', 'm', 'l', 'xl'].includes(st.text)) return 'settings';
      if (st.diff !== undefined && !['chill', 'normal', 'challenge'].includes(st.diff)) return 'settings';
      if (st.track !== undefined && st.track !== 'mix' && !has(ALL_TRACKS, st.track)) return 'settings';
    }
    const pos = p.pos;
    if (!isObj(pos) || !onlyKeys(pos, ['map', 'x', 'y', 'dir']) || !has(MAPS, pos.map) || !['up', 'down', 'left', 'right'].includes(pos.dir)) return 'position';
    const rows = MAPS[pos.map].rows;
    if (!isInt(pos.y, 0, rows.length - 1) || !isInt(pos.x, 0, rows[pos.y].length - 1)) return 'position';
    // the spot must be one the player could actually walk to with this save's progress (covers walls, the locked secret corner and unopened areas)
    if (!areaUnlocked(pos.map, p.flags) || !posReachable(pos.map, pos.x, pos.y, p.flags)) return 'position';
    return '';
  } catch (e) { return 'unreadable data'; }
}
function validState(p) { return !stateError(p); }
function pinHash(pin) { return checksum('au-pin:' + pin); }

/* Saving never touches either slot unless the whole game is valid and serializable. Only a readable, valid primary save is
   rotated into the backup slot, so a damaged primary can't replace a usable backup. A failed write keeps the previous
   "last saved" time; whatever progress is in memory stays in memory either way. */
let LAST_JSON = null;
function saveGame(reason) {
  if (!PID) return false;
  const prevSaved = S.saved;
  S.saved = Date.now();
  const bad = stateError(S);
  let json = null;
  if (!bad) { try { json = JSON.stringify(S); } catch (e) { json = null; } }
  if (bad || typeof json !== 'string') {
    S.saved = prevSaved;
    console.error('Atom Underground: save refused (' + (bad || 'could not be written out') + ')'); // caught by the tests
    return saveFailed('This game couldn’t be saved just now. Your last save is unchanged.');
  }
  const cur = lsRead(SKEY(PID));
  if (cur.ok && cur.value) { let p = null; try { p = JSON.parse(cur.value); } catch (e) { p = null; } if (validState(p)) lsSet(BKEY(PID), cur.value); }
  if (!lsSet(SKEY(PID), json)) { S.saved = prevSaved; return saveFailed('Saving isn’t working in this browser. Open Menu → Save to copy a Save Code.'); }
  LAST_JSON = json; LAST_SAVE_OK = true; updateSaveChip();
  return true;
}
function saveFailed(msg) { LAST_SAVE_OK = false; updateSaveChip(); toast(msg, 5200); return false; }
/* a save that was written and then read back unchanged. 'unknown' when it can't be confirmed (read-back failed or differs) */
function saveVerified() {
  if (!saveGame()) return 'failed';
  const r = lsRead(SKEY(PID));
  if (r.ok && r.value === LAST_JSON) return 'ok';
  LAST_SAVE_OK = false; updateSaveChip();
  return 'unknown';
}
/* Transient guards for delayed work (notices, clipboard, rewards). A callback acts only if the same player, the same
   loaded game and, where it matters, the same screen are still active. Nothing here is saved; a reload discards it. */
let ACT_GEN = 0, VIEW_GEN = 0;
function activationScope() { const id = PID, st = S, g = ACT_GEN; return () => PID === id && S === st && ACT_GEN === g; }
function viewScope() { const live = activationScope(), v = VIEW_GEN; return () => live() && VIEW_GEN === v; }
function loadProfile(id) {
  let raw = lsGet(SKEY(id)), p = null;
  try { p = JSON.parse(raw); } catch (e) { p = null; }
  if (!validState(p)) {
    try { p = JSON.parse(lsGet(BKEY(id))); } catch (e) { p = null; }
    if (validState(p)) toast('Your last save was damaged, so the backup save was loaded.', 4500);
    else p = null;
  }
  return p ? mergeState(p) : null;
}

/* ---------- Save Codes ---------- */
function checksum(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
function makeSaveCode() {
  const json = JSON.stringify(S);
  return 'AU1-' + checksum(json) + '-' + btoa(unescape(encodeURIComponent(json)));
}
const MAX_SAVE_CODE_LENGTH = 400000, MAX_RAW_SAVE_CODE_LENGTH = 500000;
function readSaveCode(code) {
  // Bound the raw input before trimming or copying it (ordinary line-wrapped codes still fit), and never coerce a
  // non-string. Carried over from the Oct 26 security fix on main (#4).
  if (typeof code !== 'string') return { err: 'That doesn’t look like a Save Code from Atom Underground or Squish Cosmos.' };
  if (code.length > MAX_RAW_SAVE_CODE_LENGTH) return { err: 'That code is too long to be an Atom Underground Save Code.' };
  code = code.trim().replace(/\s+/g, '');
  if (code.length > MAX_SAVE_CODE_LENGTH) return { err: 'That code is too long to be an Atom Underground Save Code.' };
  const m = /^AU1-([0-9a-z]+)-([A-Za-z0-9+/=]+)$/.exec(code);
  if (m) {
    let json;
    try { json = decodeURIComponent(escape(atob(m[2]))); } catch (e) { return { err: 'That Save Code is incomplete or damaged.' }; }
    if (checksum(json) !== m[1]) return { err: 'That Save Code was changed or cut off. Copy the whole code and try again.' };
    let p; try { p = JSON.parse(json); } catch (e) { return { err: 'That Save Code is damaged.' }; }
    const bad = stateError(p);
    if (bad) return { err: bad === 'not an Atom Underground save' ? 'That isn\u2019t an Atom Underground save.' : `That Save Code has invalid game data (${bad}). Nothing was changed.` };
    return { kind: 'au', data: mergeState(p) };
  }
  // Squish Cosmos Save Code (base64 JSON with v:1)
  try {
    const p = JSON.parse(decodeURIComponent(escape(atob(code))));
    if (isObj(p) && p.v === 1 && isObj(p.cr)) return { kind: 'sc', data: { cr: p.cr, color: typeof p.color === 'string' && has(CAPTAIN_COLORS, p.color) ? p.color : null } };
  } catch (e) { }
  return { err: 'That doesn’t look like a Save Code from Atom Underground or Squish Cosmos.' };
}
/* ---------- backup files ----------
   A backup file is one player's AU1 Save Code as plain text. Downloading only asks the browser to save it: the game can't
   know whether the file was kept, so it says "requested", never "saved". Restoring reads the file's text and hands it
   to importFlow, the same check, preview, PIN and confirmation as a pasted code, so choosing a file never replaces or
   adds a player by itself. A slow read is dropped if anything relevant changed before it finished. */
const BACKUP_MAX_BYTES = 400 * 1024; // a Save Code is refused above 400,000 characters; a little room for line breaks
function backupFileName(name, t = new Date()) {
  let who = String(name || '');
  try { who = who.normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { }
  who = who.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24) || 'player';
  const n = v => String(v).padStart(2, '0');
  return `Atom-Underground-${who}-${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}.txt`;
}
function downloadSaveBackup() {
  let name;
  try {
    const code = makeSaveCode(), back = readSaveCode(code); // only a code that would load again is offered
    if (back.err || back.kind !== 'au') throw new Error(back.err || 'not an Atom Underground save');
    name = backupFileName(S.name);
    const url = URL.createObjectURL(new Blob([code + '\n'], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = name; a.hidden = true;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (e) {
    return { ok: false, msg: 'A backup file couldn’t be made just now, so nothing was downloaded. Your saved game hasn’t changed. You can still copy your Save Code below.' };
  }
  return { ok: true, name, msg: `Download requested: ${name}. Your browser decides where it goes (usually Downloads, or it asks you first). Check that the file is there, then keep it somewhere outside this browser.` };
}
function readBackupText(file) {
  if (file && typeof file.text === 'function') return file.text();
  return new Promise((ok, no) => { try { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error || new Error('unreadable')); r.readAsText(file); } catch (e) { no(e); } });
}
/* box holds .backup-file, .paste and .preview. The read acts only if it is still the latest selection, the text box
   wasn't edited, the dialog wasn't cancelled, and the same screen and player activation are live (viewScope, so leaving
   and coming back, A→B→A, doesn't revive it). */
function wireBackupRestore(box, fromTitle) {
  const input = $('.backup-file', box), paste = $('.paste', box), out = $('.preview', box);
  if (!input || !paste || !out) return;
  let seq = 0, fromFile = false;
  // dropping a pending read also clears the choice, so picking the same file again fires a new change event
  input.addEventListener('cancel', () => { seq++; input.value = ''; });
  paste.addEventListener('input', () => { seq++; input.value = ''; if (fromFile) { out.innerHTML = ''; fromFile = false; } });
  input.onchange = async () => {
    const my = ++seq, file = input.files && input.files[0], live = viewScope();
    if (!file) return; // the picker was closed without a file
    const still = () => my === seq && live() && box.isConnected && input.isConnected && paste.isConnected && out.isConnected;
    const fail = msg => { if (!still()) return; input.value = ''; fromFile = true; out.innerHTML = `<p class="bad">${esc(msg)} Nothing was changed.</p>`; SFX.no(); };
    if (!(file.size <= BACKUP_MAX_BYTES)) return fail('That file is too large to be an Atom Underground backup.');
    fromFile = true; out.innerHTML = `<p class="tiny muted">Reading ${esc(file.name || 'the file')}…</p>`;
    let text;
    try { text = await readBackupText(file); } catch (e) { return fail('That file couldn’t be read.'); }
    if (!still()) return;
    if (typeof text !== 'string' || text.length > BACKUP_MAX_BYTES) return fail('That file is too large to be an Atom Underground backup.');
    input.value = ''; // so choosing the same file again reads it again
    paste.value = text.trim(); fromFile = true;
    importFlow(text, out, fromTitle);
  };
}
function saveStage(f) { return f.finaleDone ? 'Campaign finished' : f.act2Done ? 'Act III, the Living Layer' : f.act1Done ? 'Act II, the Reaction Wastes' : f.bossDone ? 'Act I, the Element Underground' : f.leftStation ? 'Phase Zero' : 'At the station'; }
/* a line under each player's name on the title: where that game is (not for PIN-locked players; nothing if unreadable) */
function playerLine(pl) {
  if (pl.pin || pl.lock) return '';
  const read = k => { try { const s = JSON.parse(lsGet(k)); return validState(s) ? s : null; } catch (e) { return null; } };
  const s = read(SKEY(pl.id)) || read(BKEY(pl.id)); // the save the game would load (no toast here)
  if (!s || s.lock) return '';
  return `${saveStage(s.flags || {})} • ${Object.keys(s.friends || {}).length} of 118 elements`;
}
function saveSummary(p) {
  const n = Object.keys(p.friends || {}).length, f = p.flags || {};
  const stage = saveStage(f);
  const place = p.pos && MAPS[p.pos.map] ? MAPS[p.pos.map].name : '';
  return `${p.name}: ${n} of 118 elements met, ${p.tokens || 0} Discovery Tokens. ${stage}${place && stage !== 'At the station' ? ' • ' + place : ''}.`;
}

/* ---------- audio ---------- */
let AC = null;
function ac() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
  // iPhone can leave audio 'suspended' or 'interrupted' after a lock screen, a call or an app switch
  if (AC && AC.state !== 'running' && AC.state !== 'closed') { try { const r = AC.resume(); if (r && r.catch) r.catch(() => { }); } catch (e) { } }
  return AC;
}
// iPhone only lets audio restart from a real tap or key press, so retry on each one until it's running again
['touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, () => { if (AC && AC.state !== 'running') ac(); }, { capture: true, passive: true }));
function sfxVol() { return S.set.sfx ? S.set.sfxVol / 10 : 0; }
function tone(f, dur, type = 'square', vol = .1, delay = 0, slide = 0) {
  if (!S.set.sfx) return; const a = ac(); if (!a || a.state !== 'running') return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
  const v = vol * sfxVol();
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .05);
}
const SFX = {
  blip: () => tone(520 + rnd() * 60, .035, 'square', .05),
  ok: () => { tone(660, .08, 'square', .09); tone(990, .12, 'square', .09, .08); },
  no: () => { tone(220, .12, 'square', .08); tone(160, .16, 'square', .08, .1); },
  hit: () => tone(180, .22, 'sawtooth', .12, 0, -120),
  scan: () => { tone(880, .06, 'sine', .1); tone(1320, .06, 'sine', .1, .07); tone(1760, .09, 'sine', .1, .14); },
  join: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .16, 'square', .09, i * .09)),
  shiny: () => [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tone(f, .2, 'triangle', .1, i * .07)),
  step: () => tone(90, .03, 'triangle', .04),
  stamp: () => tone(70, .18, 'square', .14, 0, -30),
  open: () => { tone(392, .1, 'triangle', .1); tone(523, .14, 'triangle', .1, .1); },
};

/* music: public-domain classical arranged for the synth (Squish Cosmos tracks + three new ones) */
const ALL_TRACKS = Object.assign({}, MUSIC_TRACKS, AU_TRACKS);
// fact-checked credits (the Squish Cosmos code is unchanged; only the labels shown here are corrected)
ALL_TRACKS.twinkle = Object.assign({}, MUSIC_TRACKS.twinkle, { name: 'Twinkle theme (\u201cAh vous dirai-je, Maman\u201d)', by: 'French folk tune (printed 1761), the theme of Mozart\u2019s variations (about 1781\u201382)' });
ALL_TRACKS.canon = Object.assign({}, MUSIC_TRACKS.canon, { by: 'Johann Pachelbel (around 1680\u20131706)' });
const MUS = { timer: null, out: null, master: null, ev: null, len: 0, i: 0, base: 0, loops: 0, duck: false, want: null, cur: null, order: [] };
function musVol() { return (S.set.music ? S.set.vol / 10 : 0) * .3 * (MUS.duck ? .3 : 1); }
function musChain() {
  const a = AC, m = a.createGain(); m.gain.value = .0001; m.connect(a.destination);
  const d = a.createDelay(1); d.delayTime.value = .33; const fb = a.createGain(); fb.gain.value = .26; const wet = a.createGain(); wet.gain.value = .2;
  const inp = a.createGain(); inp.connect(m); inp.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(m);
  m.gain.setTargetAtTime(musVol(), a.currentTime + .05, .4); MUS.master = m; MUS.out = inp; MUS.nodes = [m, inp, d, fb, wet];
}
function musLoad(k) { MUS.cur = k; const b = ALL_TRACKS[k].build(); MUS.ev = b.ev; MUS.len = b.len; MUS.i = 0; MUS.loops = 0; MUS.base = AC.currentTime + .15; }
function musNote(e, T) { const a = AC, o = a.createOscillator(), g = a.createGain(); o.type = e.w; o.frequency.value = e.f; const pk = e.v * .5; g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(Math.max(.0002, pk), T + e.a); g.gain.exponentialRampToValueAtTime(.0001, T + e.d + .25); o.connect(g); g.connect(MUS.out); o.start(T); o.stop(T + e.d + .3); }
function exploreTrack() {
  if (S.set.track !== 'mix' && ALL_TRACKS[S.set.track]) return S.set.track;
  if (!MUS.order.length) MUS.order = ['twinkle', 'prelude', 'ode', 'canon'].sort(() => rnd() - .5);
  return MUS.order.shift();
}
function musTick() {
  if (!AC || !MUS.out || AC.state !== 'running') return;
  const now = AC.currentTime;
  if (MUS.base < now - 1) { MUS.base = now + .1; MUS.i = 0; }
  while (MUS.i < MUS.ev.length && MUS.base + MUS.ev[MUS.i].t < now + .45) { const e = MUS.ev[MUS.i]; if (MUS.base + e.t >= now - .05 && e.f > 0) musNote(e, MUS.base + e.t); MUS.i++; }
  if (MUS.i >= MUS.ev.length && MUS.base + MUS.len < now + .45) {
    MUS.loops++;
    if (MUS.want === 'explore' && S.set.track === 'mix' && MUS.loops >= 2) { const nb = MUS.base + MUS.len + 1.2; musLoad(exploreTrack()); MUS.base = nb; }
    else { MUS.base += MUS.len; MUS.i = 0; }
  }
}
/* mood: 'explore' | 'camp' | 'battle' | 'boss' | null */
function music(mood) {
  MUS.want = mood;
  if (!S.set.music || !mood || !PID) { musicStop(); return; }
  const a = ac(); if (!a) return;
  const k = mood === 'camp' ? 'lullaby' : mood === 'battle' ? 'turca' : mood === 'boss' ? 'mountain' : (MUS.cur && !['lullaby', 'turca', 'mountain'].includes(MUS.cur) && MUS.timer ? MUS.cur : exploreTrack());
  if (MUS.timer && MUS.cur === k) return;
  musicStop(true);
  musChain(); musLoad(k); MUS.timer = setInterval(musTick, 120); musTick();
}
function musicStop(keepWant) {
  if (MUS.timer) { clearInterval(MUS.timer); MUS.timer = null; }
  // disconnect the whole chain, not just its output: the echo's feedback loop otherwise keeps the old nodes alive
  if (MUS.master && AC) { const m = MUS.master, ns = MUS.nodes || [m]; try { m.gain.setTargetAtTime(.0001, AC.currentTime, .12); setTimeout(() => ns.forEach(n => { try { n.disconnect(); } catch (e) { } }), 800); } catch (e) { } }
  MUS.master = null; MUS.out = null; MUS.nodes = null; if (!keepWant) MUS.cur = null;
}
function musicDuck(on) { MUS.duck = on; if (MUS.master && AC) { try { MUS.master.gain.setTargetAtTime(musVol(), AC.currentTime, .25); } catch (e) { } } }
function musicRefresh() { if (MUS.master && AC) { try { MUS.master.gain.setTargetAtTime(musVol(), AC.currentTime, .2); } catch (e) { } } if (S.set.music && !MUS.timer && MUS.want) music(MUS.want); if (!S.set.music) musicStop(true); }

/* ---------- narration (optional; the game never waits for it) ---------- */
const VOICE = { ok: 'speechSynthesis' in window, last: '' };
function speakText(txt, force) {
  if (!VOICE.ok) return false;
  if (!S.set.narr && !force) return false;
  try {
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); // Safari can drop a line spoken right after an idle cancel
    const clean = String(txt).replace(/H₂O/g, 'H 2 O').replace(/Cl₂/g, 'C L 2').replace(/[←-⇿☀-➿]/g, '');
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 1; u.pitch = 1.05; u.volume = Math.max(0, Math.min(1, S.set.voiceVol / 10));
    u.onstart = () => musicDuck(true); u.onend = u.onerror = () => musicDuck(false);
    VOICE.last = txt; VOICE.u = u; speechSynthesis.speak(u); return true;
  } catch (e) { musicDuck(false); return false; }
}
function speakStop() { if (VOICE.ok) { try { speechSynthesis.cancel(); } catch (e) { } } musicDuck(false); }
function speakPause() { if (VOICE.ok) { try { speechSynthesis.speaking && !speechSynthesis.paused ? speechSynthesis.pause() : speechSynthesis.resume(); } catch (e) { } } }
function voiceBar(getText) {
  if (!VOICE.ok) return '<p class="tiny muted">Read-aloud isn’t available on this device. All text is on screen.</p>';
  return `<div class="voicebar" role="group" aria-label="Read aloud"><button class="vb" data-v="play">▶ Read</button><button class="vb" data-v="pause">⏸ Pause</button><button class="vb" data-v="replay">↻ Replay</button><button class="vb" data-v="stop">■ Stop</button></div>`;
}
function wireVoice(root, getText) {
  $$('.vb', root).forEach(b => b.onclick = e => { e.stopPropagation(); const v = b.dataset.v; if (v === 'play' || v === 'replay') speakText(getText(), true); else if (v === 'pause') speakPause(); else speakStop(); });
}

/* ---------- toast + save chip ---------- */
let toastT = null;
function toast(msg, ms = 2600) { const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
function updateSaveChip() {
  const c = $('#saveChip'); if (!c) return;
  if (!LAST_SAVE_OK || !STORAGE_OK) { c.textContent = 'Not saved'; c.classList.add('bad'); return; }
  c.classList.remove('bad');
  c.textContent = S.saved ? 'Saved ' + new Date(S.saved).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'Not saved yet';
}

/* ---------- input ---------- */
const KEYS = { up: false, down: false, left: false, right: false };
const KMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
let onA = null, onB = null; // set by whichever mode is active
document.addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  ac();
  if (KMAP[e.code]) { KEYS[KMAP[e.code]] = true; e.preventDefault(); return; }
  if (['KeyZ', 'Space', 'Enter'].includes(e.code)) {
    const ae = document.activeElement;
    if (ae && ae.tagName === 'BUTTON' && ae.offsetParent && (e.code === 'Enter' || e.code === 'Space')) return; // let focused buttons work
    e.preventDefault(); if (onA) onA();
  }
  if (['KeyX', 'Escape'].includes(e.code)) { e.preventDefault(); if (onB) onB(); }
  if (e.code === 'KeyM' && MODE === 'world') openMenu();
});
document.addEventListener('keyup', e => { if (KMAP[e.code]) KEYS[KMAP[e.code]] = false; });
window.addEventListener('blur', () => { for (const k in KEYS) KEYS[k] = false; });

function wirePad() {
  // The whole pad is one control: the direction comes from where the thumb is relative to the pad's center,
  // so sliding from one arrow to another keeps you moving (separate buttons stop when a finger slides off).
  const pad = $('#pad'); let pid = null, cur = null;
  const btn = d => $(`#pad [data-dir=${d}]`);
  const setDir = d => {
    if (cur && cur !== d) { KEYS[cur] = false; btn(cur).classList.remove('down'); }
    cur = d; if (d) { KEYS[d] = true; btn(d).classList.add('down'); }
  };
  const dirAt = e => {
    const r = pad.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < r.width * .12) return null;
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
  };
  pad.addEventListener('pointerdown', e => { e.preventDefault(); ac(); pid = e.pointerId; try { pad.setPointerCapture(pid); } catch (_) { } setDir(dirAt(e)); });
  pad.addEventListener('pointermove', e => { if (e.pointerId !== pid) return; e.preventDefault(); setDir(dirAt(e)); });
  const end = e => { if (e.pointerId !== pid) return; pid = null; setDir(null); };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => pad.addEventListener(ev, end));
  $('#btnA').addEventListener('pointerdown', e => { e.preventDefault(); ac(); if (onA) onA(); });
  $('#btnB').addEventListener('pointerdown', e => { e.preventDefault(); ac(); if (onB) onB(); });
  ['#pad', '#btnA', '#btnB'].forEach(q => $(q).addEventListener('contextmenu', e => e.preventDefault()));
}
