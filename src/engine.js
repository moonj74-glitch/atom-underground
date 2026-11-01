/* ===================== ATOM UNDERGROUND — ENGINE (areas, travel, rewards) ===================== */
/* An area adds a map plus its people, exits, gated openings, objectives and Mom's hints.
   Station Garden and Tag Town keep their original hand-written code in play.js. */
const AREAS = {};
function defArea(id, def) {
  AREAS[id] = def;
  MAPS[id] = { name: def.name, theme: def.theme, rows: def.rows, start: def.start };
  SIGNS[id] = def.signs || {};
}

/* the map as it stands for a given set of story flags (opened crystals, bridges, barriers) */
function areaRows(map, flags) {
  const m = MAPS[map], w = Math.max(...m.rows.map(r => r.length));
  const g = m.rows.map(r => { const a = r.split(''); while (a.length < w) a.push('#'); return a; });
  if (map === 'town' && flags.secretOpen) g[21][6] = '.';
  const A = AREAS[map];
  if (A && A.opens) A.opens.forEach(o => { if (flags[o.flag]) g[o.y][o.x] = o.to || '.'; });
  return g;
}
function areaUnlocked(map, flags) {
  if (map === 'station') return true;
  if (map === 'town') return !!flags.leftStation;
  const A = AREAS[map];
  return !!A && (!A.need || !!flags[A.need]);
}
/* can a player standing at the area's entrance walk to (x, y) with these flags? */
function posReachable(map, x, y, flags) {
  const g = areaRows(map, flags), H = g.length, W = g[0].length;
  const starts = [MAPS[map].start].concat((AREAS[map] && AREAS[map].entries) || []);
  const seen = new Set(), q = [];
  starts.forEach(s => { if (!SOLID.has(g[s.y][s.x])) { q.push([s.x, s.y]); seen.add(s.x + ',' + s.y); } });
  for (let i = 0; i < q.length; i++) {
    const [cx, cy] = q[i];
    if (cx === x && cy === y) return true;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cx + dx, ny = cy + dy, k = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(k) || SOLID.has(g[ny][nx])) continue;
      seen.add(k); q.push([nx, ny]);
    }
  }
  return false;
}

/* ---------- the act title cards: the first time the Captain reaches each act's first area, a banner names the act
   and its villain for a few seconds. Nothing waits for it (it takes no taps; the arrival talk carries on underneath)
   and nothing is saved beyond the area's own arrival flag. ---------- */
const ACT_CARDS = {
  pass: { n: 'Act I', name: 'The Element Underground', sub: 'Director Drab has stamped the whole Underground gray.', faces: ['gray'] },
  marsh: { n: 'Act II', name: 'The Reaction Wastes', sub: 'Baron Von Smog’s pollution is spreading.', faces: ['smog'] },
  membrane: { n: 'Act III', name: 'The Living Layer', sub: 'The Gloom Alliance is slowing a living cell down.', faces: ['fog', 'static', 'junk'] },
  // the story's frame: at the very start, and at the homecoming (crew portraits instead of villains)
  prologue: { n: 'Prologue', name: 'The Station Garden', sub: 'Something is turning the garden gray.', faces: ['gray', 'smog'] },
  epilogue: { n: 'Epilogue', name: 'Back at Full Size', sub: 'Home, with the whole crew.', crew: ['mom', 'dad', 'bro', 'fox'] },
};
let ACT_CARD_T = 0;
function actCard(map) {
  const C = ACT_CARDS[map]; if (!C) return;
  let el = $('#actcard'); if (!el) { el = document.createElement('div'); el.id = 'actcard'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.innerHTML = `<div class="ac-band"><div class="ac-txt"><span class="ac-num">${esc(C.n)}</span><b class="ac-name">${esc(C.name)}</b><span class="ac-sub">${esc(C.sub)}</span></div><span class="ac-faces">${C.crew ? C.crew.map(w => portrait(w, '')).join('') : C.faces.map(f => `<span class="sq">${villainSVG(f)}</span>`).join('')}</span></div>`;
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); SFX.stamp();
  clearTimeout(ACT_CARD_T); ACT_CARD_T = setTimeout(() => el.classList.remove('on'), 3600);
}
function firstArrival(to) { // shared by travel and arriveAt: mark the area reached, show the act card, start its arrival talk
  const A = AREAS[to];
  if (!(A && A.arrive && !S.flags[A.arrive])) return false;
  S.flags[A.arrive] = true; saveGame(); actCard(to);
  if (A.onArrive) A.onArrive();
  return true;
}

/* ---------- travel ---------- */
function travel(to, x, y, dir, note) {
  if (MODE === 'trans' || !MAPS[to]) return;
  setMode('trans'); speakStop(); for (const k in KEYS) KEYS[k] = false;
  const el = $('#trans'); el.classList.add('on');
  el.innerHTML = `<div class="tr-ring" style="--k:2"></div><div class="tr-txt"><b>${esc(MAPS[to].name)}</b><span>${esc(note || '')}</span></div>`;
  SFX.scan();
  setTimeout(() => {
    el.classList.remove('on');
    loadMap(to, x, y, dir || 'down'); setMode('world'); music('explore'); updateObjective();
    if (to === 'station' && S.flags.finaleDone && !S.flags.homeSeen && typeof homecoming === 'function') return homecoming();
    if (firstArrival(to)) return;
    saveGame();
  }, S.set.reduced ? 500 : 1000);
}
function checkExit(x, y) {
  const A = AREAS[S.pos.map]; if (!A || !A.exits) return false;
  const ex = A.exits.find(e => e.x === x && e.y === y); if (!ex) return false;
  travel(ex.to, ex.tx, ex.ty, ex.dir, ex.note);
  return true;
}
/* every area the player has reached, for Dad's campfire travel list */
function travelSpots() {
  const out = [];
  if (S.flags.leftStation) out.push({ map: 'town', x: 13, y: 19, dir: 'left', name: MAPS.town.name });
  Object.entries(AREAS).forEach(([id, A]) => { if (A.camp && (!A.arrive || S.flags[A.arrive]) && areaUnlocked(id, S.flags)) out.push({ map: id, x: A.camp.x, y: A.camp.y, dir: A.camp.dir || 'down', name: A.name, act: A.act }); });
  if (S.flags.finaleDone) out.push({ map: 'station', x: 7, y: 9, dir: 'up', name: MAPS.station.name });
  return out;
}
function openTravel() {
  const spots = travelSpots().filter(s => s.map !== S.pos.map);
  if (!spots.length) return say([['dad', 'This is the only campfire we’ve built so far. More places will show up here as we explore.']]);
  const p = openPanel(`${X}<div class="eyebrow">Shrink Drive beacon</div><h2>Travel</h2><p class="muted">Dad’s campfires double as Shrink Drive beacons. Pick a place you’ve already visited.</p>
    <div class="opts">${spots.map((s, i) => `<button class="opt" data-i="${i}">${esc(s.name)}${s.act ? `<small>${typeof s.act === 'number' ? 'Act ' + s.act : esc(s.act)}</small>` : ''}</button>`).join('')}</div>`, 'lesson', null);
  $$('.opt', p).forEach(b => b.onclick = () => { const s = spots[+b.dataset.i]; closePanel(true); travel(s.map, s.x, s.y, s.dir, 'Shrink Drive beacon'); });
}

/* ---------- derived progress: "area finished" flags follow from the mission flags, so a game closed
   between finishing a mission and the closing scene never leaves a barricade shut ---------- */
const DERIVED = [];
function derive(flag, when) { DERIVED.push({ flag, when }); }
function deriveFlags(f) { let changed = true; while (changed) { changed = false; DERIVED.forEach(d => { if (!f[d.flag] && d.when(f)) { f[d.flag] = true; changed = true; } }); } return f; }

/* ---------- rewards: everything is written in one save before any card is shown ---------- */
function grant(spec, after) {
  const firstTime = spec.once ? !S.flags[spec.once] : true;
  const news = [];
  if (spec.flags) Object.assign(S.flags, spec.flags);
  deriveFlags(S.flags);
  (spec.items || []).forEach(i => { if (!S.items.includes(i)) { S.items.push(i); news.push({ k: 'item', id: i }); } });
  (spec.friends || []).forEach(k => { if (grantFriend(k)) news.push({ k: 'friend', id: k }); });
  (spec.lums || []).forEach(l => { if (!S.lums.includes(l)) { S.lums.push(l); news.push({ k: 'lum', id: l }); } });
  (spec.cos || []).forEach(c => { if (!S.cos.includes(c)) { S.cos.push(c); news.push({ k: 'badge', id: c }); } });
  if (spec.tokens && firstTime) { S.tokens += spec.tokens; news.push({ k: 'tokens', n: spec.tokens }); }
  if (spec.once) S.flags[spec.once] = true;
  updateHud(); saveGame(); updateObjective();
  showNews(news, after);
  return news;
}
function showNews(news, after) {
  const q = news.slice();
  const next = () => {
    const n = q.shift();
    if (!n) { if (after) after(); return; }
    if (n.k === 'friend') return openJoin(n.id, S.friends[n.id].shiny, next);
    if (n.k === 'lum') return showLum(n.id, next);
    const line = x => x.k === 'badge' ? (BADGES[x.id] ? `Badge unlocked: ${BADGES[x.id].name}` : `New outfit: ${OUTFITS[x.id].name}`) : x.k === 'item' ? `Added to your kit: ${ITEMS[x.id].name}` : x.k === 'tokens' ? `+${x.n} Discovery Tokens` : '';
    if (line(n)) { // a toast replaces the one before, so news in a row is shown in one toast
      const all = [line(n)]; while (q.length && line(q[0])) all.push(line(q.shift()));
      toast(all.join(' • '), 2600 + 700 * (all.length - 1)); return next();
    }
    next();
  };
  next();
}

/* ---------- the campfire: rest, and travel once there is somewhere to go ---------- */
function campfire() {
  const can = travelSpots().some(s => s.map !== S.pos.map);
  if (!can) return restAtCamp();
  say([{ who: 'dad', text: 'Pull up a log, Captain. Rest, or take the Shrink Drive somewhere we’ve been?', choices: [
    { label: 'Rest', fn: restAtCamp }, { label: 'Travel', fn: openTravel }, { label: 'Ask Dad for a song', fn: () => dadRequests() }, { label: 'Not now', fn: () => { } }] }]);
}

/* ---------- settings from inside an encounter (danger pauses while it’s open) ---------- */
function openEncSettings() {
  if (MODE !== 'enc') return;
  const wasDodge = ENC.state === 'dodge';
  if (wasDodge) AR.paused = true;
  const p = openPanel(`${X}<div class="tabbody"></div><div class="row c"><button class="btn" data-k="back">Back to the encounter</button>${typeof SIM !== 'undefined' && SIM ? '<button class="btn ghost" data-k="leavesim">Leave the sim</button>' : ''}</div>`, 'menu', () => {
    if (wasDodge && ENC.state === 'dodge' && AR.paused) { AR.paused = false; AR.ready = 3; AR.resume = true; setTimeout(() => AR.resume = false, 3100); }
  });
  tabSettings($('.tabbody', p));
  $('[data-k=back]', p).onclick = () => closePanel();
  const ls = $('[data-k=leavesim]', p); if (ls) ls.onclick = () => { closePanel(true); simLeave(); };
}
