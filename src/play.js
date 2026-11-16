/* ===================== ATOM UNDERGROUND — WORLD PLAY (movement, render, story) ===================== */
let MODE = 'title';       // title | world | dialog | enc | panel | trans
let GRID = null, MAPW = 0, MAPH = 0, ENTS = [];
const P = { x: 0, y: 0, fx: 0, fy: 0, tx: 0, ty: 0, moving: false, prog: 0, dir: 'down', frame: 0, trail: [] };
const FOL = [];           // followers {kind, x, y, tx, ty}
let LC = null, lctx = null, DC = null, dctx = null, CAM = { x: 0, y: 0, ox: 0, oy: 0, scale: 1 };
let lastT = 0, foxSeek = null;

/* ---------- palettes ---------- */
function capPal() { const hc = (HAIRC[S.color] || HAIRC.pink)[0]; return { h: hc, s: '#f4cdb6', e: '#3a2a3a', k: '#17141f', a: '#ffd23f', p: '#24202e', o: '#111015' }; }
const PALS = {
  mom: { h: '#8b6b4c', s: '#f1c6a8', e: '#3a3020', k: '#f4f1ea', a: '#ffb43a', p: '#7fa3c9', o: '#c9a27a' },
  bro: { h: '#141018', s: '#f3d4ba', e: '#3a2a24', k: '#17141f', a: '#e8e8ee', p: '#3a3a46', o: '#e8e8ee' },
  dad: { h: '#d6cfc4', s: '#ecb69a', e: '#33404a', k: '#1f2b4d', a: '#c98a4a', p: '#3b5a8a', o: '#3a2a20' },
  fox: { m: '#ff9a5c', l: '#ffeadb', e: '#1b1030', t: '#ffeadb' },
};
function blobPal(main, light) { return { m: main, l: light, e: '#1b1030', d: 'rgba(0,0,0,.25)' }; }
const GRAY = ['#8a8a92', '#c9c9d0'];

/* ---------- map + entities ---------- */
function loadMap(id, x, y, dir) {
  autoCancel(); AUTO.miss = null;
  const fromMap = S.pos && S.pos.map;
  GRID = areaRows(id, S.flags);
  MAPH = GRID.length; MAPW = GRID[0].length;
  S.pos = { map: id, x, y, dir: dir || 'down' };
  P.x = P.tx = x; P.y = P.ty = y; P.fx = x * TS; P.fy = y * TS; P.dir = dir || 'down'; P.moving = false; P.trail = [];
  FOL.length = 0;
  buildEnts();
  if (id !== 'station') {
    // a reloaded save can put the player above a wall, the stream or the wish pool, so start the fox and Dad on an open tile
    const [fx, fy] = [[x, y + 1], [x - 1, y], [x + 1, y], [x, y - 1]].find(([a, b]) => passable(a, b)) || [x, y];
    ['fox', 'dad'].forEach(kind => FOL.push({ kind, x: fx, y: fy, fx: fx * TS, fy: fy * TS }));
    buddyFollow(); // a friend chosen in the Dex walks behind Dad
    if (fromMap !== id) buddyArrive();
  }
}
function cell(x, y) { return (y >= 0 && y < MAPH && x >= 0 && x < MAPW) ? GRID[y][x] : '#'; }
function entAt(x, y) { return ENTS.find(e => e.x === x && e.y === y && !e.hidden); }
function passable(x, y) { if (SOLID.has(cell(x, y))) return false; const e = entAt(x, y); return !(e && e.solid !== false); }

function buildEnts() {
  const f = S.flags, map = S.pos.map;
  ENTS = [];
  const add = e => ENTS.push(Object.assign({ solid: true, bob: 0 }, e));
  if (map === 'station') {
    add({ id: 'mom', x: 3, y: 5, spr: 'person', pal: PALS.mom, dir: 'down', name: 'Mom', talk: talkMomStation, mark: () => f.homeSeen && !f.partyAsk });
    add({ id: 'bro', x: 12, y: 5, spr: 'person', pal: PALS.bro, dir: 'down', name: 'Bro', talk: talkBro, mark: () => f.intro && !f.stardust });
    add({ id: 'dad', x: 10, y: 9, spr: 'person', pal: PALS.dad, dir: 'left', name: 'Dad', talk: talkDadStation });
    add({ id: 'fox', x: 4, y: 9, spr: 'fox', pal: PALS.fox, name: 'Cuddle Fox', talk: foxFind, mark: () => f.finaleDone && !f.foxSlide });
    if (f.finaleDone) add({ id: 'worm', x: 13, y: 2, spr: 'blob', pal: blobPal('#e08a8a', '#ffd0d0'), name: 'Earthworm', talk: () => say([['sign', 'The earthworm wriggles happily through the soil. Somewhere inside it, one particular cell is doing just fine.']]) });
    if (f.stardust && !f.hydrogen) add({ id: 'H', x: 11, y: 7, spr: 'blob', pal: blobPal(...FRIENDS.H.pix), label: 'H', float: true, talk: () => startEncounter('hydrogen'), mark: () => true });
  }
  if (map === 'town') {
    if (!f.naDone) add({ id: 'Na', x: 5, y: 11, spr: 'blob', pal: blobPal(...GRAY), tag: 'Ne', jitter: true, talk: talkSodium, mark: () => true });
    add({ id: 'r1', x: 2, y: 13, spr: 'blob', pal: f.bossDone ? blobPal('#ffb86b', '#ffe9cf') : blobPal(...GRAY), tag: f.bossDone ? null : 'BORING', talk: () => say(f.finaleDone ? [['res', AFTER_RES.r1]] : f.bossDone ? [['res', 'The stamps stopped! I’m still into gray rocks, though. By choice now.']] : [['res:BORING', 'Drab stamped me “BORING.” I’m not boring! I collect rocks. Gray ones. …Okay, he may have had a point.']]) });
    add({ id: 'r2', x: 8, y: 9, spr: 'blob', pal: f.bossDone ? blobPal('#78f0c6', '#d7fff0') : blobPal(...GRAY), tag: f.bossDone ? null : 'FILE', talk: () => say(f.finaleDone ? [['res', AFTER_RES.r2]] : f.bossDone ? [['res', 'No more fake tags! I’m going to stand around being myself all day.']] : [['res:FILE', 'My tag says FILE CABINET. I’m an atom! I don’t even have drawers.'], ['res:FILE', 'Neon’s been sulking in that dark theater up north. Someone should help.']]) });
    add({ id: 'r3', x: 8, y: 14, spr: 'blob', pal: f.bossDone ? blobPal('#82c9ff', '#e2f3ff') : blobPal(...GRAY), tag: f.bossDone ? null : '???', talk: () => say(f.finaleDone ? [['res', AFTER_RES.r3]] : f.bossDone ? [['res', 'You shut down the stamper! Tag Town has its names back.']] : [['res:???', 'Drab’s factory stamps new fake tags all day long. Shut it down and we’d all get our real names back.']]) });
    if (!f.theaterDone) add({ id: 'C', x: 14, y: 4, spr: 'blob', pal: blobPal(...FRIENDS.C.pix), label: 'C', talk: talkCarbon, mark: () => !f.carbonMet });
    if (!f.oxygenDone) add({ id: 'O', x: 26, y: 11, spr: 'blob', pal: blobPal(...FRIENDS.O.pix), label: 'O', talk: talkOxygen, mark: () => f.benchDone });
    if (!f.clDone) add({ id: 'Cl', x: 26, y: 5, spr: 'blob', pal: blobPal(...GRAY), tag: 'Ar', talk: talkChlorine, mark: () => f.naDone && f.theaterDone });
  }
  const A = AREAS[map];
  if (A && A.ents) A.ents(f, add);
  crewEnts(map, f, add);
  questEnts(map, f, add);
  partyEnts(map, f, add);
}
/* a pixel squish for any element, in its friend colors if it has them */
function elBlob(sym) { const F = FRIENDS[sym]; return blobPal(...(F ? F.pix : catPix(sym))); }

/* ---------- movement ---------- */
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
function heldDir() { for (const d of ['up', 'down', 'left', 'right']) if (KEYS[d]) return d; return null; }
function updateWorld(dt) {
  if (P.moving) {
    P.prog += dt / 0.15;
    if (P.prog >= 1) {
      P.prog = 1; P.moving = false;
      P.trail.unshift({ x: P.x, y: P.y }); if (P.trail.length > 4) P.trail.pop();
      P.x = P.tx; P.y = P.ty; S.pos.x = P.x; S.pos.y = P.y; S.pos.dir = P.dir; P.stillAt = performance.now();
      FOL.forEach((fo, i) => { const t = P.trail[i]; if (t) { fo.x = t.x; fo.y = t.y; } });
      onStep(P.x, P.y);
    }
    P.fx = (P.x + (P.tx - P.x) * P.prog) * TS; P.fy = (P.y + (P.ty - P.y) * P.prog) * TS;
  }
  if (!P.moving && MODE === 'world') {
    const d = heldDir();
    if (d) autoCancel(); else autoStep();
    if (d) {
      P.dir = d; const [dx, dy] = DIRS[d], nx = P.x + dx, ny = P.y + dy;
      if (passable(nx, ny)) { P.tx = nx; P.ty = ny; P.moving = true; P.prog = 0; P.frame ^= 1; if (P.frame) SFX.step(); }
    }
  }
  FOL.forEach(fo => { const tx = fo.x * TS, ty = fo.y * TS; fo.fx += (tx - fo.fx) * Math.min(1, dt * 9); fo.fy += (ty - fo.fy) * Math.min(1, dt * 9); });
  if (foxSeek) { const fo = FOL[0]; if (fo) { fo.x = foxSeek.x; fo.y = foxSeek.y; } }
  S.playMs += dt * 1000;
}
/* ---------- tap to walk: on a phone (or with a mouse) tap a spot and the Captain walks there, around walls and
   people; tap someone or something and the Captain walks up to it, turns to it and presses A. The pad, the arrow keys,
   any dialog or a change of map cancel it. A path never crosses an exit or a Shrink Drive pad unless that is where
   the tap was, so a walk never travels by accident. ---------- */
const AUTO = { path: null, goal: null, face: null, map: null, miss: null };
function autoCancel() { AUTO.path = null; AUTO.goal = null; AUTO.face = null; }
function autoSpecial(x, y) { // a tile that does something when stepped on
  const A = AREAS[S.pos.map];
  return cell(x, y) === 'P' || !!(A && A.exits && A.exits.some(e => e.x === x && e.y === y));
}
function tilePath(sx, sy, goals) { // the shortest walk to any goal tile ("x,y"), as a list of steps; null if none
  const K = (x, y) => x + ',' + y, start = K(sx, sy), prev = new Map([[start, null]]), q = [[sx, sy]];
  for (let i = 0; i < q.length; i++) {
    const [x, y] = q[i], k = K(x, y);
    if (goals.has(k) && k !== start) { const out = []; for (let c = k; c !== start; c = prev.get(c)) out.unshift(c.split(',').map(Number)); return out; }
    for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const nx = x + dx, ny = y + dy, nk = K(nx, ny);
      if (prev.has(nk) || nx < 0 || ny < 0 || nx >= MAPW || ny >= MAPH || !passable(nx, ny)) continue;
      if (!goals.has(nk) && autoSpecial(nx, ny)) continue;
      prev.set(nk, k); q.push([nx, ny]);
    }
  }
  return null;
}
function tapTile(tx, ty) {
  if (MODE !== 'world' || !GRID || tx < 0 || ty < 0 || tx >= MAPW || ty >= MAPH) return;
  autoCancel(); AUTO.map = S.pos.map;
  const ent = entAt(tx, ty), target = !passable(tx, ty) || (ent && ent.talk);
  if (tx === P.x && ty === P.y) return;
  if (!target) { const path = tilePath(P.x, P.y, new Set([tx + ',' + ty])); if (path) { AUTO.path = path; AUTO.goal = [tx, ty]; } else AUTO.miss = { x: tx, y: ty, t: performance.now() }; return; }
  // something to use or talk to: walk to a free side of it, then face it and interact
  if (Math.abs(tx - P.x) + Math.abs(ty - P.y) === 1 && !P.moving) { autoFace(tx, ty); return; }
  const sides = new Set([[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => (tx + dx) + ',' + (ty + dy)));
  const path = tilePath(P.x, P.y, sides);
  if (path) { AUTO.path = path; AUTO.goal = [tx, ty]; AUTO.face = [tx, ty]; } else AUTO.miss = { x: tx, y: ty, t: performance.now() };
}
function autoFace(tx, ty) { const dx = tx - P.x, dy = ty - P.y; P.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up'; S.pos.dir = P.dir; autoCancel(); interact(); }
function autoStep() { // called when the Captain stands still in the world; true if a step was taken
  if (!AUTO.path) return false;
  if (AUTO.map !== S.pos.map) { autoCancel(); return false; }
  if (!AUTO.path.length) { const f = AUTO.face; autoCancel(); if (f) autoFace(f[0], f[1]); return false; }
  let [nx, ny] = AUTO.path[0];
  if (Math.abs(nx - P.x) + Math.abs(ny - P.y) !== 1 || !passable(nx, ny)) { // someone stepped in the way: find another way once
    const g = AUTO.goal, f = AUTO.face, again = f ? tilePath(P.x, P.y, new Set([[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => (g[0] + dx) + ',' + (g[1] + dy)))) : tilePath(P.x, P.y, new Set([g[0] + ',' + g[1]]));
    if (!again || !again.length) { autoCancel(); return false; }
    AUTO.path = again; [nx, ny] = again[0];
  }
  AUTO.path.shift();
  P.dir = nx > P.x ? 'right' : nx < P.x ? 'left' : ny > P.y ? 'down' : 'up';
  P.tx = nx; P.ty = ny; P.moving = true; P.prog = 0; P.frame ^= 1; if (P.frame) SFX.step();
  return true;
}
function wireTapWalk() {
  let down = null;
  DC.addEventListener('pointerdown', e => { if (MODE === 'world') down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }; });
  DC.addEventListener('pointerup', e => {
    const d = down; down = null;
    if (!d || d.id !== e.pointerId || MODE !== 'world' || performance.now() - d.t > 600 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 14) return;
    try { ac(); } catch (_) { }
    const r = DC.getBoundingClientRect(), V = VIEW * TS;
    const lx = (e.clientX - r.left) / r.width * V, ly = (e.clientY - r.top) / r.height * V;
    tapTile(Math.floor((lx + CAM.x - CAM.ox) / TS), Math.floor((ly + CAM.y - CAM.oy) / TS));
  });
  DC.addEventListener('pointercancel', () => { down = null; });
}
/* the "A" prompt: when the Captain stands facing someone or something worth pressing A for (a friend, a sign, a
   console, a campfire, a bench, a chest, the wish pool, a special door), a small A bubble shows above it. Ordinary
   walls and scenery have a line too but get no bubble, so the bubble means "something happens here". */
const PROMPT_TILES = new Set('cbxk%TGKBo'.split(''));
const PROMPT_AREA_TILES = { mines: 'C', market: 'X', core: 'M' }; // mine carts, the crystal crossing, the Gloom Machine
function facedThing() {
  if (MODE !== 'world' || P.moving || AUTO.path) return null;
  const [dx, dy] = DIRS[P.dir], x = P.x + dx, y = P.y + dy, e = entAt(x, y), key = x + ',' + y, A = AREAS[S.pos.map];
  if (e && e.talk && !e.hidden) return { x, y, h: e.spr === 'person' ? 22 : 16 };
  if ((SIGNS[S.pos.map] || {})[key] || (A && A.use && A.use[key]) || PROMPT_TILES.has(cell(x, y)) || PROMPT_AREA_TILES[S.pos.map] === cell(x, y)) return { x, y, h: 12 };
  return null;
}
function drawFacePrompt(c, t, cx, cy, ox, oy) {
  const f = facedThing(); if (!f || performance.now() - (P.stillAt || 0) < 250) return;
  // above the thing, or beside it when the Captain stands above it (facing down), so it never covers the Captain
  const side = P.dir === 'down', bob = S.set.reduced ? 0 : Math.round(Math.sin(t / 260) * 1);
  const x = f.x * TS - cx + ox + (side ? 13 : 4), y = f.y * TS - cy + oy + (side ? 2 : 6 - f.h) + bob;
  c.fillStyle = 'rgba(11,8,32,.75)'; c.fillRect(x, y + 1, 9, 7); c.fillRect(x + 1, y, 7, 9);
  c.fillStyle = '#78f0c6'; c.fillRect(x + 1, y + 1, 7, 7); c.fillRect(x + 3, y + 8, 3, 1);
  c.fillStyle = '#0b0820'; c.fillRect(x + 3, y + 2, 3, 1); c.fillRect(x + 2, y + 3, 1, 4); c.fillRect(x + 6, y + 3, 1, 4); c.fillRect(x + 3, y + 4, 3, 1); // an "A"
}
/* where a tap is heading: a soft ring on the goal tile (a brief cross where it can't go); still with Reduce motion */
function drawAutoMark(c, t, cx, cy, ox, oy) {
  const ring = (x, y, col, r) => { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.ellipse(x * TS - cx + ox + 8, y * TS - cy + oy + 13, r, r * .5, 0, 0, Math.PI * 2); c.stroke(); };
  if (AUTO.goal && AUTO.path && AUTO.map === S.pos.map) { const k = S.set.reduced ? 0 : (Math.sin(t / 180) + 1) / 2; ring(AUTO.goal[0], AUTO.goal[1], `rgba(120,240,198,${(.55 + .35 * k).toFixed(2)})`, 5 + k * 1.5); }
  const m = AUTO.miss; if (m && t - m.t < 700 && AUTO.map === S.pos.map) { const x = m.x * TS - cx + ox, y = m.y * TS - cy + oy; c.fillStyle = 'rgba(255,110,120,.8)'; for (let i = 0; i < 6; i++) { c.fillRect(x + 5 + i, y + 5 + i, 1, 1); c.fillRect(x + 10 - i, y + 5 + i, 1, 1); } }
}
function onStep(x, y) {
  countStep();
  const map = S.pos.map, c = cell(x, y);
  if (checkExit(x, y)) return;
  if (map === 'station' && c === 'P') stepPad();
  if (map === 'town') checkFoxSecret();
  const A = AREAS[map]; if (A && A.onStep) A.onStep(x, y);
}

function interact() {
  if (MODE !== 'world' || P.moving) return;
  const [dx, dy] = DIRS[P.dir], x = P.x + dx, y = P.y + dy;
  const e = entAt(x, y);
  if (e && e.talk) { e.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[P.dir]; e.talk(e); return; }
  const c = cell(x, y), key = x + ',' + y, map = S.pos.map;
  const signs = SIGNS[map] || {};
  if (signs[key]) return say([['sign', typeof signs[key] === 'function' ? signs[key]() : signs[key]]]);
  const A = AREAS[map];
  if (A && A.use && A.use[key]) return A.use[key]();
  if (A && A.tiles && A.tiles[c]) return A.tiles[c](x, y);
  switch (c) {
    case 'c': return campfire();
    case 'b': return openBench();
    case 'o': return say([['sign', S.flags.oxygenDone ? 'The well is full of clear water again. Oxygen waves from the bottom. (Oxygen is the middle of every water molecule, and it wants you to know.)' : 'An old well, dry and gray. Oxygen is sitting next to it, looking grumpy.']]);
    case 'x': return wishPool();
    case 'k': return openChest();
    case '%': return openSecret();
    case 'T': return talkTheater();
    case 'G': return talkGate();
    case 'K': return talkMomStation();
    case 'B': return talkBro();
    case 'f': case 'q': return say([['sign', S.flags.finaleDone ? 'The flowers are bright again, and the soil is soft and dark. The earthworms are busy.' : 'The flowers are fading to gray. Drab is definitely involved.']]);
    case '*': return say([['sign', MAPS[map].theme === 'under' && +S.flags.qStamp === 3 ? 'A glowing crystal with fresh polka dots: the painter’s work. It hums a little happier.' : 'A glowing crystal. It hums a little when you stand close.']]);
    case 'w': return say([['sign', 'An underground stream. The bridge is the dry way across.']]);
    case 'F': return say([['sign', S.flags.bossDone ? 'The old factory is a cozy workshop now.' : 'Gray metal walls. You can hear stamping inside: ka-CHUNK, ka-CHUNK.']]);
    case 'H': return say([['sign', 'A little house. Someone inside is reading by crystal light.']]);
    case 'd': return say([['sign', signs[key] || 'The station door.']]);
  }
  const flavor = tileFlavor(c, MAPS[map].theme); if (flavor) say([['sign', flavor]]);
}

/* ---------- camera + render ---------- */
function resizeCanvas() {
  const st = $('#stage'); if (!st || !DC) return;
  const r = st.getBoundingClientRect();
  const size = Math.max(120, Math.floor(Math.min(r.width, r.height)));
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  DC.style.width = size + 'px'; DC.style.height = size + 'px';
  DC.width = Math.round(size * dpr); DC.height = Math.round(size * dpr);
  CAM.scale = DC.width / (VIEW * TS);
}
function render(t) {
  if (!GRID) return;
  const V = VIEW * TS, mw = MAPW * TS, mh = MAPH * TS;
  const ox = mw < V ? (V - mw) / 2 : 0, oy = mh < V ? (V - mh) / 2 : 0;
  let cx = P.fx + 8 - V / 2, cy = P.fy + 8 - V / 2;
  cx = mw < V ? 0 : Math.max(0, Math.min(mw - V, cx)); cy = mh < V ? 0 : Math.max(0, Math.min(mh - V, cy));
  cx = Math.round(cx); cy = Math.round(cy);
  CAM.x = cx; CAM.y = cy; CAM.ox = ox; CAM.oy = oy;
  lctx.fillStyle = '#0b0820'; lctx.fillRect(0, 0, V, V);
  const theme = MAPS[S.pos.map].theme;
  const x0 = Math.floor(cx / TS), y0 = Math.floor(cy / TS);
  const still = fxStatic(theme); // the map's still tiles, drawn once
  lctx.drawImage(still.cv, ox - cx, oy - cy);
  if (!S.set.reduced) for (let y = y0; y <= y0 + VIEW; y++) for (let x = x0; x <= x0 + VIEW; x++) {
    if (y < 0 || x < 0 || y >= MAPH || x >= MAPW || (still.anim && !still.anim[y * MAPW + x])) continue;
    drawTile(lctx, GRID[y][x], x, y, x * TS - cx + ox, y * TS - cy + oy, theme, t, cell(x, y + 1));
  }
  fxEdges(lctx, x0, y0, cx, cy, ox, oy);
  // shadows first, so nobody's shadow falls across someone standing above them
  ENTS.forEach(e => { if (!e.hidden && FX_SHADOWED.has(e.spr)) fxShadow(lctx, e.x * TS - cx + ox, e.y * TS - cy + oy + (FX_SHADOW_DY[e.spr] || 0), e.spr === 'fox' ? 10 : 12); });
  FOL.forEach(fo => { if (fo.kind !== 'buddy') fxShadow(lctx, Math.round(fo.fx - cx + ox), Math.round(fo.fy - cy + oy), fo.kind === 'fox' ? 10 : 12); });
  if (S.style === 'rockstar') fxShadow(lctx, Math.round(P.fx - cx + ox), Math.round(P.fy - cy + oy), 12);
  fxDust(lctx, t, theme, cx, cy, ox, oy);
  const AF = AREAS[S.pos.map] || MAPS[S.pos.map]; if (AF && AF.fx) AF.fx(lctx, t, cx, cy, ox, oy); // a map's own picture under everyone (the nerve signal, the station's trophy wall)
  // actors sorted by y
  const actors = [];
  ENTS.forEach(e => { if (!e.hidden) actors.push({ y: e.y * TS, draw: () => drawEnt(e, t) }); });
  FOL.forEach(fo => actors.push({ y: fo.fy, draw: () => drawFollower(fo, t) }));
  actors.push({ y: P.fy, draw: () => drawPlayer(t) });
  drawAutoMark(lctx, t, cx, cy, ox, oy);
  actors.sort((a, b) => a.y - b.y).forEach(a => a.draw());
  drawFacePrompt(lctx, t, cx, cy, ox, oy);
  fxParty(lctx, t, cx, cy, ox, oy); // bunting, lanterns and confetti after the ending (party.js)
  fxEmote(lctx, t, cx, cy, ox, oy);
  fxIdle(lctx, t, cx, cy, ox, oy);
  fxParticles(lctx, t, theme, cx, cy, ox, oy);
  fxLight(lctx, t, theme, cx, cy, ox, oy);
  partyFlash(lctx, t);
  // upscale
  dctx.imageSmoothingEnabled = false;
  dctx.clearRect(0, 0, DC.width, DC.height);
  dctx.drawImage(LC, 0, 0, DC.width, DC.height);
  drawOverlays(t);
}
function scr(x, y) { return [(x - CAM.x + CAM.ox) * CAM.scale, (y - CAM.y + CAM.oy) * CAM.scale]; }
function drawPlayer(t) {
  const x = Math.round(P.fx - CAM.x + CAM.ox), y = Math.round(P.fy - CAM.y + CAM.oy);
  const bob = (P.moving ? (P.frame ? -1 : 0) : 0) - partyHop(t, 0);
  if (S.style === 'rockstar') {
    const rows = P.dir === 'up' ? SPR.personUp : P.dir === 'down' ? SPR.personDown : SPR.personSide;
    drawSprite(lctx, fxWalk(rows, fxPose()), x, y + bob, capPal(), P.dir === 'left');
    if (P.dir === 'down') { lctx.fillStyle = '#ff7fbf'; lctx.fillRect(x + 2, y + 5 + bob, 2, 3); lctx.fillRect(x + 12, y + 5 + bob, 2, 3); } // headphones
    fxCrew(lctx, 'cap', P.dir, x, y + bob, P.dir === 'left');
  } else {
    const [m, l] = CAPTAIN_COLORS[S.color] || CAPTAIN_COLORS.pink;
    drawSprite(lctx, SPR.blob, x, y + 2 + bob, blobPal(m, l), false);
    if (fxBlink(t, 0)) { lctx.fillStyle = l; lctx.fillRect(x + 4, y + 7 + bob, 2, 1); lctx.fillRect(x + 10, y + 7 + bob, 2, 1); }
    lctx.fillStyle = '#ffffff'; lctx.fillRect(x + 4, y + 1 + bob, 8, 2);
  }
  drawOutfit(x, y, bob);
}
function drawFollower(fo, t) {
  if (fo.kind === 'buddy' && partyCrewHere() && PARTY_GUESTS.some(g => g.k === fo.sym)) return; // a walking friend who is a party guest joins the crowd
  const x = Math.round(fo.fx - CAM.x + CAM.ox), y = Math.round(fo.fy - CAM.y + CAM.oy) - partyHop(t, fo.kind === 'fox' ? 2 : fo.kind === 'dad' ? 1 : 3);
  if (fo.kind === 'buddy') { const F = FRIENDS[fo.sym], dy = 2 + (S.set.reduced ? 0 : Math.round(Math.sin(t / 260 + 1))); drawSprite(lctx, SPR.blob, x, y + dy, blobPal(...(F ? F.pix : catPix(fo.sym))), false); fxFamily(lctx, fo.sym, x, y + dy); if (S.friends[fo.sym] && S.friends[fo.sym].shiny) fxTwinkle(lctx, x, y + dy, t); return; }
  if (fo.kind === 'fox') { const fy = y + 3 + (S.set.reduced ? 0 : Math.round(Math.sin(t / 200))); drawSprite(lctx, SPR.fox, x, fy, PALS.fox, fo.fx > P.fx); if (partyCrewHere()) partyHat(lctx, x, fy); }
  else { const dir = fo.fx < P.fx - 4 ? 'right' : fo.fx > P.fx + 4 ? 'left' : fo.fy > P.fy ? 'up' : 'down', flip = dir === 'left'; drawSprite(lctx, dir === 'right' || dir === 'left' ? SPR.personSide : dir === 'up' ? SPR.personUp : SPR.personDown, x, y, PALS.dad, flip); fxCrew(lctx, 'dad', dir, x, y, flip); }
}
function drawEnt(e, t) {
  const x = e.x * TS - CAM.x + CAM.ox, y = e.y * TS - CAM.y + CAM.oy - (e.dance ? partyHop(t, e.x * .7 + e.y * 1.3) : 0);
  if (e.spr === 'person') { const rows = e.dir === 'up' ? SPR.personUp : e.dir === 'down' ? SPR.personDown : SPR.personSide; drawSprite(lctx, rows, x, y, e.pal, e.dir === 'left'); fxCrew(lctx, e.crew || e.id, e.dir, x, y, e.dir === 'left'); }
  else if (e.spr === 'fox') drawSprite(lctx, SPR.fox, x, y + 3, e.pal, false);
  else if (e.spr === 'blob') {
    let dy = 2, dx = 0;
    if (!S.set.reduced) { if (e.float) dy += Math.round(Math.sin(t / 300) * 1.5) - 1; if (e.jitter) dx = ((t / 90 | 0) % 2) ? 1 : 0; }
    drawSprite(lctx, SPR.blob, x + dx, y + dy, e.pal, false);
    if (fxBlink(t, e.x * 977 + e.y * 331)) { lctx.fillStyle = e.pal.l; lctx.fillRect(x + dx + 4, y + dy + 5, 2, 1); lctx.fillRect(x + dx + 10, y + dy + 5, 2, 1); }
    if (e.label && !e.tag) fxFamily(lctx, e.label, x + dx, y + dy);
    if (e.id && e.id.startsWith('qg-')) fxQuestLook(lctx, e.id, x + dx, y + dy);
    if (e.holo) { lctx.fillStyle = 'rgba(120,240,255,.35)'; lctx.fillRect(x + 2, y + 4 + ((t / 120 | 0) % 10), 12, 1); }
  }
  else if (e.spr === 'spark') {
    const k = S.set.reduced ? 0 : (t / 160 | 0) % 4, c = e.event ? '#ffd23f' : '#ffffff';
    lctx.fillStyle = c; lctx.fillRect(x + 7, y + 4 + (k % 2), 2, 8); lctx.fillRect(x + 4 + (k % 2), y + 7, 8, 2);
    lctx.fillStyle = e.event ? '#ff7ab8' : '#78f0c6'; lctx.fillRect(x + 7, y + 7, 2, 2);
    if (k > 1) { lctx.fillStyle = c; lctx.fillRect(x + 3, y + 3, 1, 1); lctx.fillRect(x + 12, y + 12, 1, 1); }
  }
  else if (SPR[e.spr]) {
    const rows = SPR[e.spr], dy = (rows.length >= 16 ? 0 : 2) + (e.float && !S.set.reduced ? Math.round(Math.sin(t / 420) * 1.5) : 0);
    drawSprite(lctx, rows, x, y + dy, e.pal, e.flip);
    if (e.spr === 'static') fxStaticNoise(lctx, x, y + dy, t);
  }
}
function drawOverlays(t) {
  const sc = CAM.scale;
  dctx.textAlign = 'center'; dctx.textBaseline = 'middle';
  ENTS.forEach(e => {
    if (e.hidden) return;
    const [sx, sy] = scr(e.x * TS + 8, e.y * TS);
    if (e.label) { dctx.font = `700 ${Math.round(sc * 5.2)}px "Space Mono", ui-monospace, monospace`; dctx.fillStyle = 'rgba(25,12,50,.75)'; dctx.fillText(e.label, sx, sy + sc * 11.5); }
    if (e.tag) {
      dctx.font = `700 ${Math.round(sc * 3.6)}px "Atkinson Hyperlegible", system-ui, sans-serif`;
      const w = dctx.measureText(e.tag).width + sc * 3;
      dctx.fillStyle = '#ffffff'; dctx.strokeStyle = '#3a3a44'; dctx.lineWidth = Math.max(1, sc * .4);
      dctx.beginPath(); dctx.rect(sx - w / 2, sy + sc * 8.3, w, sc * 5.4); dctx.fill(); dctx.stroke();
      dctx.fillStyle = '#c0182a'; dctx.fillText(e.tag, sx, sy + sc * 11.1);
    }
    if (e.mark && e.mark()) {
      const b = S.set.reduced ? 0 : Math.sin(t / 180) * sc * 1.2;
      dctx.font = `800 ${Math.round(sc * 7)}px "Baloo 2", system-ui, sans-serif`; dctx.fillStyle = '#ffd23f'; dctx.strokeStyle = '#1b1030'; dctx.lineWidth = sc * .8;
      dctx.strokeText('!', sx, sy - sc * 3 + b); dctx.fillText('!', sx, sy - sc * 3 + b);
    }
  });
  fxBubble(dctx, performance.now());
  if (foxSeek && FOL[0]) {
    const [sx, sy] = scr(FOL[0].fx + 8, FOL[0].fy);
    dctx.font = `800 ${Math.round(sc * 6)}px "Baloo 2", system-ui, sans-serif`; dctx.fillStyle = '#ff9ee8'; dctx.strokeStyle = '#1b1030'; dctx.lineWidth = sc * .8;
    dctx.strokeText('!', sx, sy - sc * 1); dctx.fillText('!', sx, sy - sc * 1);
  }
}

/* ---------- main loop ---------- */
function loop(t) {
  const dt = Math.min(.05, (t - (lastT || t)) / 1000); lastT = t;
  if (!document.hidden) {
    if (MODE === 'world' || MODE === 'dialog') { if (MODE === 'world') updateWorld(dt); render(t); }
    if (MODE === 'enc') arenaTick(dt, t);
  }
  requestAnimationFrame(loop);
}

/* ---------- objectives + hints ---------- */
function objectives() {
  const f = S.flags, o = [];
  const A = AREAS[S.pos.map]; if (A && A.objectives) return A.objectives(f);
  const po = partyObjective(f); if (po) return po;
  if (S.pos.map === 'station') {
    if (f.partyAsk && !f.partyDone) return ['Tag Town is throwing you a party! Step on the pad and pick Tag Town.'];
    if (f.finaleDone) { const sq = QUESTS.filter(q => (+f[q.flag] || 0) < 3).length, ex = TRIP_IDS.length - expeditionsDone(), el = 118 - Object.keys(S.friends).length; const left = [sq ? `side quests (${sq} left)` : '', ex ? `expeditions (${ex} left)` : '', el > 0 ? `elements (${el} left)` : ''].filter(Boolean); return ['Garden saved! Step on the pad to travel.', left.length ? `Optional: ${left.join(', ')}. Menu → Journal → Goals shows everything.` : 'You’ve done it all, Captain! Menu → Journal → Goals has the full list.']; }
    if (!f.stardust) o.push('Talk to Bro at the engineering console.');
    else if (!f.hydrogen) o.push('Say hi to the tiny squish near Bro.');
    else o.push('Step onto the glowing Shrink Drive pad.');
    return o;
  }
  if (f.bossDone) {
    if (!f.passArrive) o.push('Follow Drab: ride Bro’s freight lift at the factory gate (northeast).');
    else o.push(f.act1Done ? 'Tag Town is safe. Travel from any campfire, or explore.' : 'Ride the freight lift back down (factory gate) to keep chasing Drab.');
    if (!f.oxygenDone) o.push('Optional: help Oxygen at the well (east).');
    return o;
  }
  if (!f.naDone) o.push('Unmask the fake tag in Tag Square (west).');
  if (!f.theaterDone) o.push('Get Neon’s theater glowing (north).');
  if (f.naDone && f.theaterDone && !f.clDone) o.push('Head for the Gray Factory gate (northeast).');
  if (f.clDone && !f.bossDone) o.push('Take on Director Drab at the factory gate.');
  if (!f.oxygenDone && o.length < 2) o.push('Optional: help Oxygen at the well (east).');
  return o;
}
function updateObjective() { const el = $('#objective'); if (el) el.textContent = objectives().slice(0, 2).join('  •  '); }

function worldHints() {
  const f = S.flags;
  const A = AREAS[S.pos.map]; if (A && A.hints) return A.hints(f);
  if (S.pos.map === 'station') {
    if (f.homeSeen && !f.partyAsk) return ['I have news for you, Captain! Come and find me.', 'I’m by my console on the left side of the station.', 'Walk to me at the top left of the station, face me and press A.'];
    if (f.partyAsk && !f.partyDone) return ['Tag Town is throwing you a party!', 'Step on the glowing pad and pick Tag Town.', 'Walk onto the glowing pad in the middle, choose “Pick a place”, then “Tag Town”.'];
    if (f.finaleDone) return ['Step on the glowing pad to travel anywhere you’ve been.', 'The Carbon Gate has expedition beacons: a plant cell, a bacterium, a red blood cell, a muscle fiber, a nerve cell, a cheek cell, a yeast cell, a paramecium and the Captain’s own skin. Wild spots everywhere still turn up new elements.', 'Check Menu → Dex to see which elements you haven’t met yet, and where to look.'];
    if (!f.stardust) return ['Bro is standing by the blue console on the right side of the station.', 'Walk up next to Bro so you’re facing him, then press A to talk.', 'Use the arrows to walk right until you reach Bro, then press A. He’ll teach you about stardust.'];
    if (!f.hydrogen) return ['There’s a tiny light-blue squish floating near Bro.', 'Walk up to Hydrogen and press A. That starts your first encounter.', 'Face Hydrogen, press A, then pick SCAN, then ACT → Invite it along.'];
    return ['The Shrink Drive pad is the glowing square in the middle.', 'Walk onto any of the four glowing tiles.', 'Walk down and to the middle of the room and step on the green pad.'];
  }
  if (f.partyAsk && !f.partyDone) return ['The party is in Tag Square, and Neon is hosting.', 'Tag Square is the green square in the northwest. Neon is at the top of it.', 'Walk up the middle of Tag Square to Neon, face Neon, press A and pick “Start the show!”'];
  if (!f.naDone) return ['A resident in Tag Square says its tag reads “Ne,” but it’s acting very jittery for a neon.', 'Tag Square is the gray area on the west side. Talk to the jittery one with the “Ne” tag.', 'Go west into Tag Square and talk to the squish with the “Ne” tag. In the encounter, SCAN it, then ACT → Check the table and pick the element with that many protons.'];
  if (!f.theaterDone) {
    if (!f.carbonMet) return ['Neon’s sign needs a complete circuit. Somebody nearby has samples to test.', 'Carbon is standing near the rocky mine at the top of the map.', 'Go north to the mine (the rocks near the top middle) and talk to Carbon. Carbon will give you a tester and samples.'];
    return ['Which sample made the tester’s bulb light up?', 'Talk to Neon at the theater door, then put the sample that conducts into the gap.', 'Go to the theater door (top left), press A, and put the graphite rod in the gap.'];
  }
  if (!f.clDone) return ['Someone is guarding the factory road, wearing a tag that says “Ar.”', 'The factory is in the top right. Talk to the guard in front of the gate.', 'Walk to the gate in the top right, talk to the “Ar” guard, then SCAN and match its proton count on the table.'];
  if (!f.bossDone) return ['Director Drab is behind the factory gate.', 'Stand right below the gate and press A.', 'Face the striped gate in the top right and press A. Rest at Dad’s campfire first if your shields are low.'];
  if (!f.act1Done) return ['Drab escaped down Bro’s freight lift at the factory gate.', 'Stand below the striped gate in the top right and press A.', 'Face the gate in the top right, press A, and choose “Ride the lift down.”'];
  return ['There’s a secret corner in the southwest. The Cuddle Fox knows.', 'Wishes at the sparkle pool cost 5 Discovery Tokens and can turn up shiny squishes.', 'Check the Dex in the Menu to see your friends and their chats.'];
}
const HINTSTEP = {};
function askMom(hints, key, after) {
  key = key || 'world:' + objectives()[0];
  const lv = HINTSTEP[key] || 0;
  const label = ['A little nudge', 'Show me what to try', 'Walk me through it'][lv];
  say([['mom', `${label}: ${hints[Math.min(lv, hints.length - 1)]}`]], after);
  HINTSTEP[key] = Math.min(2, lv + 1);
}

/* ---------- story: station ---------- */
function stationIntro() {
  const f = S.flags; if (f.intro) return;
  actCard('prologue');
  say([
    ['mom', 'Captain! Come look at the station garden.'],
    ['bro', 'Every plant is fading to gray. And my sensors picked up two signals I really didn’t want to see again.'],
    ['dad', 'Director Drab and Baron Von Smog. We beat them out in space.'],
    ['mom', 'They didn’t leave. They shrank. They’re hiding inside matter itself, where our starship can’t follow.'],
    { who: 'mom', text: 'Want a quick recap of how we got here?', choices: [
      { label: 'Quick recap', fn: () => say([
        ['mom', 'Out in space, you raised cosmic squishes, learned the universe orbit by orbit, and beat Baron Von Smog, Director Drab and the Gloom Alliance.'],
        ['dad', 'And you won the Cuddle Fox. Don’t forget the Cuddle Fox.'],
        ['fox', '(Proud fox noises.)'], ...introEnd()], introDone) },
      { label: 'Skip recap', fn: () => say(introEnd(), introDone) }] },
  ]);
}
function introEnd() { return [['bro', 'Good news: I built a Shrink Drive. Bad news: I’ve only tested it on a sandwich. Come talk to me when you’re ready.']]; }
function introDone() { S.flags.intro = true; saveGame(); updateObjective(); }
function talkMomStation() { if (S.flags.homeSeen && !S.flags.partyAsk) return partyInvite(); if (S.flags.finaleDone) return say([['mom', outfitNote('mom') || crewAfter('mom')]]); say([['mom', S.flags.hydrogen ? 'Mission Control is ready. I’ll be on the radio the whole time. Tap the radio button if you want help.' : 'Your brother’s been waiting all morning to show you that Shrink Drive.']]); }
function talkBro() {
  const f = S.flags;
  if (!f.intro) return stationIntro();
  if (!f.stardust) return say([
    ['bro', 'Before you shrink, you should know where you’re going. Everything down there is made of elements, and every element came from somewhere.'],
    ['bro', 'Quick lesson. I made slides. Well, one slide. It’s interactive.']], () => openLesson('stardust', () => {
      say([['bro', 'Oh, and one of the sandwich atoms followed me back. It’s floating right there. Say hi!']], () => { buildEnts(); updateObjective(); });
    }));
  if (!f.hydrogen) return say([['bro', 'Go say hi to the little one! It’s right there.']]);
  if (f.finaleDone) { const o = outfitNote('bro'); return o ? say([['bro', o]], stationTravel) : stationTravel(); }
  say([['bro', 'Shrink Drive’s warmed up. Step on the pad when you’re ready. Try not to turn into a sandwich.']]);
}
function stepPad() {
  const f = S.flags;
  if (!f.hydrogen) { say([['bro', 'Whoa, hold up! Talk to me first. The Shrink Drive needs a little prep.']]); return; }
  if (f.finaleDone) return stationTravel();
  say([
    ['dad', 'I’m coming with you. Somebody has to play the campfire songs.'],
    ['fox', 'The Cuddle Fox leaps into your arms. It’s coming too!'],
    ['bro', 'Shrink Drive engaging in three… two… sandwich… I mean one!']], () => shrinkTransition(() => {
      S.flags.leftStation = true; loadMap('town', MAPS.town.start.x, MAPS.town.start.y, 'down'); setMode('world'); music('explore'); saveGame(); updateObjective();
      townArrival();
    }));
}

/* ---------- story: town ---------- */
function townArrival() {
  if (S.flags.arrived) return;
  say([
    ['mom', 'Mission Control to Captain. You made it! You’re in the Element Underground, in a place called Tag Town.'],
    ['mom', 'Drab’s Gray Factory is stamping fake name tags on everyone, so nobody can tell who’s who.'],
    ['dad', 'I’ll set up camp right here. Rest at the fire whenever you need your shields back.'],
    ['bro', 'My Bond Bench is set up next to camp. Come build something!'],
    ['mom', 'Two jobs before you take on the factory: unmask the fake tag in Tag Square to the west, and help Neon’s theater to the north.'],
    ['mom', 'Tap the radio button any time you want a hint. I’ll start small.']], () => { S.flags.arrived = true; saveGame(); updateObjective(); });
}
function needAtomicLesson(then) {
  if (S.lessons.includes('atomic')) return then();
  say([['mom', 'Captain, Drab’s tags can lie. Want to see the one thing about an atom that can’t?']], () => openLesson('atomic', then));
}
function talkSodium() {
  say([['res:Ne', 'I-I’m Neon! See? It says Neon right here on my tag!'], ['res:Ne', 'Neon is supposed to be chill. So why can’t I sit STILL?!']], () => needAtomicLesson(() => startEncounter('sodium')));
}
function talkChlorine() {
  if (!S.flags.naDone || !S.flags.theaterDone) {
    return say([['res:Ar', 'Halt! I am ARGON. I guard this road. Argon is famously calm.'], ['res:Ar', 'I am VERY calm. Go away until you’ve done something impressive.'], ['mom', 'Let’s finish Tag Square and the theater first, Captain. Then we’ll deal with this “Argon.”']]);
  }
  say([['res:Ar', 'Halt! I am ARGON. Argon is famously calm. I am extremely, completely, VERY calm!'], ['mom', 'That doesn’t sound very calm. Scan time.']], () => needAtomicLesson(() => startEncounter('chlorine')));
}
function talkCarbon() {
  const f = S.flags;
  if (!f.carbonMet) return say([
    ['C', 'Hey, Captain. I’m Carbon. Drab painted half my mine gray, but he can’t stamp what I’m made of.'],
    ['C', 'Heard Neon’s sign is broken. A circuit needs a complete path, and whatever fills the gap has to let electricity through.']], () => openLesson('conduct', () => {
      say([['C', 'Take the whole sample box and the tester. Remember which one lit the bulb.']], () => { f.carbonMet = true; ['tester', ...SAMPLES].forEach(i => { if (!S.items.includes(i)) S.items.push(i); }); saveGame(); updateObjective(); buildEnts(); });
    }));
  say([['C', 'Want to test the samples again?']], () => openTester(null));
}
function talkTheater() {
  const f = S.flags;
  if (f.partyDone) return say([{ who: 'Ne', text: 'Every night now: “A Noble Evening.” And the Captain is always on the guest list, darling.', choices: [{ label: 'Encore!', fn: partyEncore }, { label: 'Maybe later', fn: () => { } }] }]);
  if (f.partyAsk) return say([['sign', 'A note on the theater door: “Tonight’s show is in TAG SQUARE. Don’t be late, darling! —Neon”']]);
  if (f.theaterDone) return say([['Ne', 'Tonight’s show: “A Noble Evening.” Starring me. Obviously.']]);
  const lines = f.neonMet ? [] : [['Ne', 'Who’s there? The show is CANCELED! Drab’s goons yanked the copper wire right out of my sign’s circuit.'], ['Ne', 'No electricity, no glow. No glow, no show!']];
  f.neonMet = true;
  if (!S.items.includes('graphite')) return say([...lines, ['Ne', 'Carbon at the old mine has a box of samples. Maybe something in there can close the gap.']], () => { buildEnts(); updateObjective(); });
  say([...lines, ['Ne', 'You brought samples? Put one in the gap and let’s see if this sign wakes up.']], () => openCircuit('theater'));
}
function theaterSuccess() {
  say([
    ['Ne', 'I’M GLOWING. Darling. Darling! I am GLOWING.'],
    ['mom', 'Electricity flowing through neon gas makes it glow red-orange. That’s where neon signs get their color.'],
    ['C', 'Told you graphite conducts. Same carbon as a diamond, different arrangement. Diamonds don’t conduct. Graphite does.'],
    ['Ne', 'I needed electricity. Bro brought a motivational poster.'],
    ['bro', 'It says SHINE.'],
  ], () => {
    // both rewards are written in one save, so closing the game mid-card can't lose Carbon
    S.flags.theaterDone = true; const neNew = grantFriend('Ne'), cNew = grantFriend('C');
    updateHud(); saveGame();
    openJoin('Ne', neNew && S.friends.Ne.shiny, () => openJoin('C', cNew && S.friends.C.shiny, () => { buildEnts(); updateObjective(); }));
  });
}
function talkOxygen() {
  const f = S.flags;
  if (!f.benchDone) return say([['O', 'Everyone says I’m in water. “Oxygen, you’re in water!” Fine. HOW? Nobody ever shows me.'], ['bro', 'Captain, my Bond Bench is next to camp. Build a model and show Oxygen.']]);
  say([['O', 'Wait. Two hydrogens and ME? And I’m in the MIDDLE?'], ['O', 'I’m the middle of every water molecule?! Nobody told me I was the MIDDLE!']], () => { f.oxygenDone = true; recruit('O', () => { buildEnts(); updateObjective(); saveGame(); }); });
}
function talkGate() {
  const f = S.flags;
  if (f.bossDone) return talkGateAfter(); // Bro's freight lift down to the rest of Act One
  if (!(f.naDone && f.theaterDone && f.clDone)) return say([['bro', 'The gate’s sealed. Unmask the fake tags and get the theater glowing first. You’ll need both skills in there.']]);
  say([{ who: 'mom', text: `Director Drab is behind this gate. Your shields: ${S.shields} of ${MAX_SHIELDS}. Ready?`, choices: [
    { label: 'Let’s go!', fn: () => startEncounter('drab') },
    { label: 'Not yet', fn: () => say([['dad', 'Smart. The campfire’s by the pad if you want to rest first.']]) }] }]);
}
function restAtCamp() {
  const lines = ['Pull up a log, Captain. This one’s a lullaby by Brahms.', 'Shields up, feet up. I’ll play us something.', 'You know, this fire’s made of atoms too. Everything is. Wild, right?'];
  music('camp');
  S.shields = MAX_SHIELDS; updateHud();
  const n = S.flags.rests = (S.flags.rests || 0) + 1, talk = campTalk(); // a new crew talk if there is one (crew.js), else Dad's usual line
  say([...(talk || [['dad', lines[n % lines.length]]]), ['sign', 'Your shields are full, and your game is saved.']], () => { saveGame(); music('explore'); });
}
function checkFoxSecret() {
  const f = S.flags;
  if (f.secretOpen || foxSeek) return;
  const d = Math.abs(P.x - 6) + Math.abs(P.y - 21);
  if (d <= 8) {
    foxSeek = { x: 7, y: 21 };
    if (!f.foxHint) { f.foxHint = true; say([['fox', 'The Cuddle Fox darts ahead and paws at a pink crystal. It wants you to look!']]); }
  }
}
function openSecret() {
  if (S.flags.secretOpen) return;
  SFX.open();
  say([['sign', 'The pink crystal wobbles… and slides aside! There’s a hidden corner back here.']], () => {
    S.flags.secretOpen = true; GRID[21][6] = '.'; foxSeek = null; S.tokens += 0; saveGame();
  });
}
function openChest() {
  if (S.flags.chestOpen) return say([['sign', 'An empty chest. Well, empty except for a note: “Good job finding this. — the Cuddle Fox.”']]);
  S.flags.chestOpen = true; S.tokens += 15; SFX.join(); updateHud(); saveGame();
  say([['sign', 'A hidden chest! You found 15 Discovery Tokens.'], ['mom', 'The sparkle pool next to it grants wishes for tokens. Sometimes it turns up a shiny squish!']]);
}
function wishPool() {
  const owned = Object.keys(S.friends);
  if (!owned.length) return say([['sign', 'The pool sparkles. Maybe once you’ve made some element friends…']]);
  const left = owned.filter(k => !S.friends[k].shiny);
  if (!left.length) return say([['sign', 'Every one of your friends already sparkles. The pool looks impressed.']]);
  say([{ who: 'sign', text: `Toss in 5 Discovery Tokens and make a wish? You have ${S.tokens}. (Shiny finds are rare.)`, choices: [
    { label: 'Make a wish', fn: () => {
      if (S.tokens < 5) return say([['sign', 'You need 5 Discovery Tokens. You earn them from lessons, new friends and discoveries.']]);
      S.tokens -= 5; S.wishes++; updateHud();
      if (rnd() < (window.__forceShiny ? 1 : 1 / 8)) {
        const k = left[(rnd() * left.length) | 0]; S.friends[k].shiny = true; SFX.shiny(); saveGame();
        say([['sign', `The pool erupts with sparkles… ${BYSYM[k].name} turned SHINY!`], [k + ':shiny', 'Look at me! I’m SPARKLY now!'], ['mom', 'A shiny is a rare color variant for your collection. Same element, same protons, just extra sparkle.']]);
      } else { SFX.blip(); saveGame(); say([['sign', ['Ripples… Not this time.', 'The pool hums thoughtfully. Not this time.', 'A single bubble pops. No sparkle yet.'][S.wishes % 3]]]); }
    } },
    { label: 'Not now', fn: () => { } }] }]);
}

/* ---------- recruit ---------- */
function grantFriend(k, bonus = 10) { // state only; caller saves
  if (S.friends[k]) return false;
  S.friends[k] = { shiny: rnd() < (window.__forceShiny ? 1 : 1 / 40), at: Date.now() }; S.tokens += bonus;
  if (k === 'H') S.flags.hydrogen = true;
  if (k === 'Na') S.flags.naDone = true;
  if (k === 'Cl') S.flags.clDone = true;
  famNote(familyCheck());
  return true;
}
function recruit(k, after) {
  const first = grantFriend(k);
  updateHud(); saveGame();
  openJoin(k, first && S.friends[k].shiny, after);
}
/* every story flag that promises a friend gets that friend, even if the game closed mid-reward */
/* story friends and kit items owed by a finished mission; a game closed before the reward scene still gets them on load */
const FLAG_FRIENDS = { hydrogen: ['H'], naDone: ['Na'], clDone: ['Cl'], theaterDone: ['Ne', 'C'], oxygenDone: ['O'] };
const FLAG_ITEMS = {};
function repairState() {
  deriveFlags(S.flags);
  const fixed = [], famBefore = FAM_NEWS.length;
  for (const [flag, ks] of Object.entries(FLAG_FRIENDS)) if (S.flags[flag]) ks.forEach(k => { if (grantFriend(k)) fixed.push(FRIENDS[k].name); });
  for (const [flag, is] of Object.entries(FLAG_ITEMS)) if (S.flags[flag]) is.forEach(i => { if (!S.items.includes(i)) { S.items.push(i); fixed.push(ITEMS[i].name); } });
  const ex = explorerCheck('load'); if (ex.applied && ex.label) fixed.push(ex.label);
  const fam = FAM_NEWS.splice(famBefore).map(n => n.id).concat(familyCheck()); // badges found while loading are announced here, not after a later card
  if (capstoneCos({}, []).length) { S.cos.push('allexp'); fam.push('allexp'); } // a save that finished all nine trips before this badge existed
  let changed = fixed.length > 0 || fam.length > 0;
  if ((S.flags.naDone || S.flags.clDone) && !S.lums.includes('mendeleev')) { S.lums.push('mendeleev'); changed = true; }
  if (!changed) return;
  /* "Recovered" is only said after the repaired game was saved and read back; if not, the repair stays in memory and
     the player is told it isn't saved yet. The notice is dropped if a different game or player is active by then. */
  const live = activationScope(), res = saveVerified(), what = fixed.join(', ');
  if (fam.length) setTimeout(() => { if (live()) toast(`New badge${fam.length > 1 ? 's' : ''}: ${fam.map(id => BADGES[id].name).join(', ')}`, 4000); }, what ? 4300 : 900);
  if (!what) return;
  setTimeout(() => { if (!live()) return; toast(res === 'ok' ? `Recovered: ${what}.` : `Found ${what} for this game, but couldn’t confirm it saved. Copy a Save Code from Menu → Save.`, res === 'ok' ? 3500 : 5200); }, 600);
}

/* ---------- shrink transition ---------- */
function shrinkTransition(done) {
  setMode('trans'); speakStop();
  const el = $('#trans'); el.classList.add('on');
  const steps = [['Station', 'about 1 meter'], ['Cell', 'about 10 micrometers'], ['Molecule', 'under 1 nanometer (water is about 0.3)'], ['Atom model', 'about 0.1 nanometer']];
  let i = 0;
  const tick = () => {
    if (i >= steps.length) { el.classList.remove('on'); done(); return; }
    el.innerHTML = `<div class="tr-ring" style="--k:${i}"></div><div class="tr-txt"><b>${steps[i][0]}</b><span>${steps[i][1]}</span></div><div class="tr-note">Shrink Drive • scale ${i + 1} of 4. Not to scale: the Underground is a model.</div>`;
    SFX.scan(); i++; setTimeout(tick, S.set.reduced ? 900 : 1100);
  };
  tick();
}
