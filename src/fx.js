/* ===================== ATOM UNDERGROUND — OVERWORLD EFFECTS ===================== */
/* Purely visual: floor texture, shading where floor meets wall, shadows under people, ambient particles, and light
   (glows around fires, consoles and crystals, darker edges in caves). Nothing here reads or changes progress beyond the
   same story flags the tiles already show. Reduce motion turns every moving effect off. Uses Math.random, not rnd(),
   so effects never shift the seeded luck the tests rely on (in normal play rnd() is plain random anyway). */

const FXA = a => `rgba(255,255,255,${a})`, FXD = a => `rgba(0,0,0,${a})`;
/* each theme's floor texture, drawn over the plain floor; h and h2 are two stable random numbers for the tile */
const FLOOR_DECOR = {
  station: (R, h, h2) => { if (h2 > .72) { R(FXA(.1), 2, 2, 1, 1); R(FXA(.1), 13, 2, 1, 1); R(FXA(.1), 2, 13, 1, 1); R(FXA(.1), 13, 13, 1, 1); } },
  under: (R, h, h2) => {
    const a = 1 + (h2 * 20 | 0) % 5, b = 8 + (h * 10 | 0) % 3;
    if (h2 < .6) { R(FXA(.06), a, 3, 5, 3); R(FXD(.14), a, 6, 5, 1); }
    if (h2 > .4) { R(FXA(.05), b, 9, 6, 3); R(FXD(.14), b, 12, 6, 1); }
  },
  cavern: (R, h, h2) => {
    const x = 2 + (h2 * 97 | 0) % 11, y = 3 + (h * 53 | 0) % 9;
    if (h2 < .14) { R('#6fe8ff', x, y, 1, 3); R('#5ab8d8', x + 1, y + 1, 1, 2); R('#e9fbff', x, y, 1, 1); }
    else if (h2 < .5) { R(FXD(.18), x, y + 1, 3, 2); R(FXA(.08), x, y, 2, 1); }
  },
  mine: (R, h, h2) => {
    const x = 1 + (h2 * 89 | 0) % 11, y = 2 + (h * 71 | 0) % 11;
    if (h2 < .35) { R(FXD(.22), x, y, 4, 1); R(FXD(.22), x + 3, y + 1, 3, 1); }
    if (h2 > .55) { R(FXD(.2), x, y, 2, 2); R(FXA(.1), x, y, 1, 1); R(FXD(.18), (x + 7) % 14, (y + 5) % 14, 2, 1); }
  },
  market: (R, h, h2) => { R(FXA(.035), 0, 0, 8, 8); R(FXA(.035), 8, 8, 8, 8); if (h2 > .8) R('rgba(255,200,120,.18)', 7, 7, 2, 2); },
  factory: (R, h, h2) => { R(FXD(.16), 0, 0, 16, 1); R(FXD(.16), 0, 0, 1, 16); if (h2 > .5) { R(FXA(.14), 2, 2, 1, 1); R(FXA(.14), 13, 2, 1, 1); R(FXA(.14), 2, 13, 1, 1); R(FXA(.14), 13, 13, 1, 1); } },
  marsh: (R, h, h2) => {
    const ok = S.flags.smogDone, g = ok ? '#7ab84a' : '#7a7a52', x = 2 + (h2 * 83 | 0) % 10, y = 4 + (h * 37 | 0) % 8;
    if (h2 < .12) { R(ok ? 'rgba(80,150,220,.35)' : 'rgba(40,40,20,.4)', 3, 9, 9, 3); R(ok ? 'rgba(160,210,255,.3)' : 'rgba(90,90,50,.3)', 4, 9, 4, 1); }
    else if (h2 < .55) { R(g, x, y, 1, 3); R(g, x + 2, y + 1, 1, 2); R(g, x - 1, y + 1, 1, 2); }
  },
  works: (R, h, h2) => { for (let i = 0; i < 3; i++) { const k = hash(i * 31 + (h * 1e3 | 0), (h2 * 1e3 | 0)); R(i % 2 ? FXA(.08) : FXD(.2), 1 + (k * 13 | 0), 1 + (k * 131 | 0) % 14, 2, 1); } },
  springs: (R, h, h2) => { const x = 1 + (h2 * 67 | 0) % 11, y = 2 + (h * 43 | 0) % 12; if (h2 < .45) { R(S.flags.smogDone ? 'rgba(90,200,120,.28)' : 'rgba(216,232,90,.26)', x, y, 4, 1); R(S.flags.smogDone ? 'rgba(90,200,120,.2)' : 'rgba(216,232,90,.18)', x + 1, y + 1, 3, 1); } },
  refinery: (R, h, h2) => {
    if (!S.flags.smogDone) { if (h2 < .22) { R('rgba(10,8,12,.35)', 3, 6, 8, 4); R('rgba(10,8,12,.3)', 5, 5, 4, 6); R('rgba(120,90,160,.18)', 5, 7, 2, 1); } }
    else if (h2 < .1) { R('#4ac87a', 7, 9, 1, 3); R('#4ac87a', 8, 8, 2, 1); }
  },
  gate: (R, h, h2) => { const x = 2 + (h2 * 79 | 0) % 11, y = 3 + (h * 59 | 0) % 10; if (h2 < .3) { R(FXD(.25), x, y, 3, 1); R(FXD(.25), x + 2, y + 1, 1, 2); } else if (h2 > .9) { R('#c39bff', x, y, 1, 2); R('#e9dcff', x, y, 1, 1); } },
  cell: (R, h, h2) => fxGranules(R, h, h2, S.flags.gloomDone ? .2 : .1),
  mito: (R, h, h2) => fxGranules(R, h, h2, S.flags.gloomDone ? .18 : .09),
  nucleus: (R, h, h2) => { const x = 2 + (h2 * 61 | 0) % 9, y = 3 + (h * 47 | 0) % 10, c = `rgba(210,190,255,${S.flags.gloomDone ? .22 : .12})`; if (h2 < .4) { R(c, x, y, 3, 1); R(c, x + 2, y + 1, 3, 1); R(c, x + 4, y, 2, 1); } },
  plant: (R, h, h2) => fxGranules(R, h, h2, .14),
  bact: (R, h, h2) => fxGranules(R, h, h2, .14),
  // the four family trips (texture only, like the rest): a red blood cell packed with hemoglobin, and nothing else
  blood: (R, h, h2) => { for (let i = 0; i < 3; i++) { const k = hash((h * 977 | 0) + i * 29, (h2 * 619 | 0)); if (k > .6) continue; const x = 1 + (k * 23 | 0) % 12, y = 1 + (k * 151 | 0) % 12; R('rgba(190,30,55,.4)', x, y, 2, 2); R('rgba(255,160,170,.2)', x, y, 1, 1); } },
  // a muscle fiber looks striped all the way across, in step with the myofibrils' repeating units
  muscle: (R, h, h2) => { R(FXD(.07), 3, 0, 10, 16); R(FXD(.06), 6, 0, 4, 16); R('rgba(255,200,210,.07)', 0, 0, 1, 16); if (h2 < .25) R('rgba(255,220,180,.18)', 1 + (h * 37 | 0) % 12, 2 + (h2 * 211 | 0) % 12, 1, 1); },
  // a nerve cell: faint filaments running the length of the axon (east to west)
  nerve: (R, h, h2) => { R('rgba(200,190,255,.08)', 0, 4, 16, 1); R('rgba(200,190,255,.06)', 0, 11, 16, 1); if (h2 < .3) R('rgba(200,190,255,.1)', 0, 7 + (h * 3 | 0), 16, 1); },
  cheek: (R, h, h2) => fxGranules(R, h, h2, .13),
  yeast: (R, h, h2) => fxGranules(R, h, h2, .14),
  pond: (R, h, h2) => fxGranules(R, h, h2, .1),
  skin: (R, h, h2) => { if (h2 < .3) R('rgba(255,220,210,.12)', 2 + (h * 61 | 0) % 11, 3 + (h2 * 97 | 0) % 10, 2, 1); },
};
FLOOR_DECOR.garden = FLOOR_DECOR.station;
/* small round specks in a cell's cytoplasm (texture only; not meant as any particular structure) */
function fxGranules(R, h, h2, a) {
  const c = FXA(a);
  for (let i = 0; i < 2; i++) { const k = hash((h * 977 | 0) + i * 17, (h2 * 619 | 0)); if (k > .55) continue; const x = 1 + (k * 23 | 0) % 12, y = 1 + (k * 151 | 0) % 12; R(c, x + 1, y, 1, 3); R(c, x, y + 1, 3, 1); }
}
/* cobbled paths on a map's plain floor (ground only: nobody is blocked), as runs of tiles [x1, y1, x2, y2]. Tag Town's
   join the pad to the theater, the old Grayout outpost, Tag Square and the bridge. PATH_MAP names the map being drawn when that
   isn't the one the Captain is on (postcards). */
const PATHS = { town: [[15, 5, 15, 17], [6, 5, 26, 5], [10, 11, 20, 11], [22, 11, 26, 11]] }, PATH_SET = {};
let PATH_MAP = null;
function fxOnPath(tx, ty) {
  const m = PATH_MAP || S.pos.map; if (!PATHS[m]) return false;
  const set = PATH_SET[m] || (PATH_SET[m] = new Set(PATHS[m].flatMap(([x1, y1, x2, y2]) => { const out = []; for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) out.push(x + ',' + y); return out; })));
  return set.has(tx + ',' + ty) && cell(tx, ty) === '.';
}
function fxPath(R, h, tx, ty) {
  R('rgba(40,30,70,.22)', 0, 0, 16, 16); // grout
  const off = ty % 2 ? 4 : 0;
  for (const [x, y] of [[off - 7, 1], [off + 1, 1], [off + 9, 1], [-4 + off + 1, 9], [off + 5, 9], [off + 13, 9]]) {
    const x0 = Math.max(0, x), x1 = Math.min(16, x + 7); if (x1 - x0 < 2) continue;
    const k = hash(tx * 31 + x + 40, ty * 17 + y), lit = S.flags.bossDone, c = k < .5 ? (lit ? 'rgba(196,184,236,.5)' : 'rgba(178,178,186,.45)') : (lit ? 'rgba(176,164,222,.5)' : 'rgba(160,160,170,.45)'); // gray until Tag Town's colors come back
    R(c, x0, y + 1, x1 - x0, 5); R(c, Math.max(x0, x + 1), y, Math.min(x1, x + 6) - Math.max(x0, x + 1), 7);
    if (x + 1 >= 0 && x + 3 <= 16) R('rgba(255,255,255,.22)', x + 1, y + 1, 2, 1);
    R('rgba(30,20,60,.25)', Math.max(x0, x + 1), y + 6, Math.min(x1, x + 6) - Math.max(x0, x + 1), 1);
  }
}
function fxFloor(R, theme, h, tx, ty) {
  if (fxOnPath(tx, ty)) return fxPath(R, h, tx, ty);
  const f = FLOOR_DECOR[theme]; if (f) f(R, h, hash(tx * 7 + 3, ty * 13 + 11));
  // inside a cell: faint fibres that run on across the floor (texture only)
  if (CELLISH.includes(theme) || theme === 'plant' || theme === 'bact' || theme === 'cheek' || theme === 'yeast') {
    const a = S.flags.gloomDone || !CELLISH.includes(theme) ? .1 : .065;
    if ((tx - ty) % 9 === 0) for (let i = 0; i < 16; i += 2) R(FXA(a), i, i, 2, 1);
    if ((tx + ty) % 11 === 0) for (let i = 0; i < 16; i += 2) R(FXA(a), 15 - i, i, 1, 2);
  }
}

/* shading where floor meets wall; on water, a bright edge where it meets land, foam along the other banks, darker water
   in the middle of a pool, and now and then a glint on clean water. Worked out once per map, not every frame. */
const FX_WALL = new Set(['#', 'X']), FX_WATER = new Set(['w', '~', 'e', 'a']);
const FXE = { grid: null, key: '', top: [], left: [], right: [], water: [], wb: [], wl: [], wr: [], deep: [], glint: [] };
const FX_STYLE = { w1: FXA(.32), w2: FXA(.12), wb: FXA(.2), ws: FXA(.14), deep: FXD(.1), t1: FXD(.26), t2: FXD(.12), l: FXD(.16), r: FXD(.1) };
function fxEdgeCache() {
  const key = MAPW + 'x' + MAPH + (S.flags.secretOpen ? 's' : '');
  if (FXE.grid === GRID && FXE.key === key) return FXE;
  Object.assign(FXE, { grid: GRID, key, top: [], left: [], right: [], water: [], wb: [], wl: [], wr: [], deep: [], glint: [] });
  for (let y = 0; y < MAPH; y++) for (let x = 0; x < MAPW; x++) {
    const ch = GRID[y][x], px = x * TS, py = y * TS;
    if (FX_WATER.has(ch)) {
      const up = cell(x, y - 1), dn = cell(x, y + 1), lf = cell(x - 1, y), rt = cell(x + 1, y), W = c => FX_WATER.has(c);
      if (!W(up) && !FX_WALL.has(up)) FXE.water.push(px, py);
      if (!W(dn)) FXE.wb.push(px, py);
      if (!W(lf)) FXE.wl.push(px, py);
      if (!W(rt)) FXE.wr.push(px, py);
      if (W(up) && W(dn) && W(lf) && W(rt)) FXE.deep.push(px, py);
      FXE.glint.push(px, py, ch);
      continue;
    }
    if (SOLID.has(ch)) continue;
    if (FX_WALL.has(cell(x, y - 1))) FXE.top.push(px, py);
    if (FX_WALL.has(cell(x - 1, y))) FXE.left.push(px, py);
    if (FX_WALL.has(cell(x + 1, y))) FXE.right.push(px, py);
  }
  return FXE;
}
function fxEdges(ctx, x0, y0, cx, cy, ox, oy) {
  const E = fxEdgeCache(), dx = ox - cx, dy = oy - cy, V = VIEW * TS;
  const draw = (list, style, x, y, w, h) => { ctx.fillStyle = style; for (let i = 0; i < list.length; i += 2) { const px = list[i] + dx, py = list[i + 1] + dy; if (px > -16 && py > -16 && px < V && py < V) ctx.fillRect(px + x, py + y, w, h); } };
  draw(E.deep, FX_STYLE.deep, 0, 0, 16, 16);
  draw(E.water, FX_STYLE.w1, 0, 0, 16, 1); draw(E.water, FX_STYLE.w2, 0, 1, 16, 1);
  draw(E.wb, FX_STYLE.wb, 0, 15, 16, 1); draw(E.wl, FX_STYLE.ws, 0, 0, 1, 16); draw(E.wr, FX_STYLE.ws, 15, 0, 1, 16);
  if (!S.set.reduced) { // a glint now and then on clean water, each tile on its own rhythm
    const t = performance.now(), th = MAPS[S.pos.map].theme, clean = { w: true, e: true, '~': recovered(th), a: !!S.flags.springsDone };
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    for (let i = 0; i < E.glint.length; i += 3) {
      if (!clean[E.glint[i + 2]]) continue;
      const px = E.glint[i] + dx, py = E.glint[i + 1] + dy; if (px < -16 || py < -16 || px >= V || py >= V) continue;
      const h = (E.glint[i] * 7 + E.glint[i + 1] * 13) % 2600, k = (t + h * 1.7) % 2600; if (k > 260) continue;
      const gx = px + 3 + (h % 10), gy = py + 3 + ((h >> 3) % 10);
      ctx.fillRect(gx, gy, 2, 1); if (k > 80 && k < 180) { ctx.fillRect(gx + 1, gy - 1, 1, 3); ctx.fillRect(gx - 1, gy, 4, 1); }
    }
  }
  draw(E.top, FX_STYLE.t1, 0, 0, 16, 2); draw(E.top, FX_STYLE.t2, 0, 2, 16, 2);
  draw(E.left, FX_STYLE.l, 0, 0, 2, 16); draw(E.right, FX_STYLE.r, 14, 0, 2, 16);
}

/* a soft oval shadow under someone standing at (x, y) in low-res pixels */
function fxShadow(ctx, x, y, w) {
  w = w || 12; const l = x + (16 - w) / 2;
  ctx.fillStyle = FXD(.24); ctx.fillRect(l + 1, y + 14, w - 2, 1); ctx.fillRect(l, y + 15, w, 1); ctx.fillStyle = FXD(.14); ctx.fillRect(l + 2, y + 16, w - 4, 1);
}

/* ---------- ambient particles ---------- */
const FX = { parts: [], key: '', last: 0 }, FX_RGBA = {};
function fxRGBA(rgb, a) { const k = rgb + (a * 10 | 0); return FX_RGBA[k] || (FX_RGBA[k] = `rgba(${rgb},${(a * 10 | 0) / 10})`); }
function fxKind(theme) {
  const f = S.flags;
  switch (theme) {
    case 'station': case 'garden': return f.finaleDone ? 'petal' : null;
    case 'under': return 'mote:255,233,168';
    case 'cavern': return 'mote:150,235,255';
    case 'mine': return 'mote:255,214,170';
    case 'market': return 'mote:255,190,235';
    case 'gate': return 'mote:200,170,255';
    case 'factory': return f.drabDone ? 'mote:255,214,140' : 'ash';
    case 'marsh': case 'works': case 'springs': case 'refinery': return f.smogDone ? 'firefly' : 'smog';
    case 'cell': case 'nucleus': case 'mito': return f.gloomDone ? 'vesicle:255,225,245' : 'vesicle:180,160,175';
    case 'plant': return 'mote:200,255,170';
    case 'bact': return 'bubble';
    case 'blood': return 'mote:255,200,210';
    case 'muscle': return 'mote:255,220,180';
    case 'nerve': return 'mote:200,220,255';
    case 'cheek': return 'mote:120,150,255';
    case 'yeast': return 'bubble';
    case 'pond': return 'mote:200,255,240';
    case 'skin': return 'mote:255,230,220';
  }
  return null;
}
function fxSpawn(kind, w, h, anywhere) {
  const [k, rgb] = kind.split(':'), r = Math.random;
  const p = { k, rgb: rgb || '', x: r() * w, y: anywhere ? r() * h : (k === 'petal' || k === 'ash' ? -4 : k === 'smog' ? r() * h : h + 4), ph: r() * 6.28, s: .6 + r() * .8 };
  if (k === 'smog') { p.x = anywhere ? r() * w : -8; p.vx = 4 + r() * 5; p.vy = (r() - .5) * 2; }
  else if (k === 'petal') { p.vx = (r() - .5) * 4; p.vy = 5 + r() * 4; }
  else if (k === 'ash') { p.vx = (r() - .5) * 3; p.vy = 4 + r() * 3; }
  else if (k === 'firefly') { p.vx = (r() - .5) * 6; p.vy = (r() - .5) * 6; }
  else { p.vx = (r() - .5) * 3; p.vy = -(2 + r() * 4); }
  return p;
}
function fxParticles(ctx, t, theme, cx, cy, ox, oy) {
  if (S.set.reduced) { FX.parts.length = 0; FX.key = ''; return; }
  const kind = fxKind(theme), W = MAPW * TS, H = MAPH * TS;
  const key = S.pos.map + '|' + kind;
  if (key !== FX.key) { FX.key = key; FX.parts = []; if (kind) { const n = Math.min(36, Math.round(MAPW * MAPH / 12)); for (let i = 0; i < n; i++) FX.parts.push(fxSpawn(kind, W, H, true)); } FX.last = t; }
  const dt = Math.min(.05, Math.max(0, (t - FX.last) / 1000)); FX.last = t;
  FX.parts.forEach((p, i) => {
    p.ph += dt * p.s * 2;
    p.x += (p.vx + Math.sin(p.ph) * (p.k === 'petal' ? 6 : p.k === 'firefly' ? 4 : 1.5)) * dt; p.y += p.vy * dt;
    if (p.k === 'firefly' && Math.random() < dt * .5) { p.vx = (Math.random() - .5) * 6; p.vy = (Math.random() - .5) * 6; }
    if (p.y < -6 || p.y > H + 6 || p.x < -10 || p.x > W + 10) FX.parts[i] = fxSpawn(kind, W, H, false);
    const sx = Math.round(p.x - cx + ox), sy = Math.round(p.y - cy + oy);
    if (sx < -6 || sy < -6 || sx > VIEW * TS + 6 || sy > VIEW * TS + 6) return;
    const tw = .5 + .5 * Math.sin(p.ph * 1.7);
    switch (p.k) {
      case 'mote': ctx.fillStyle = fxRGBA(p.rgb, .25 + .5 * tw); ctx.fillRect(sx, sy, 1, 1); break;
      case 'ash': ctx.fillStyle = 'rgba(170,170,178,.55)'; ctx.fillRect(sx, sy, 1, 1); break;
      case 'smog': ctx.fillStyle = 'rgba(150,140,130,.22)'; ctx.fillRect(sx, sy, 5, 2); ctx.fillRect(sx + 1, sy - 1, 3, 1); break;
      case 'firefly': ctx.fillStyle = fxRGBA('232,255,138', .15 + .75 * tw); ctx.fillRect(sx, sy, 1, 1); if (tw > .8) { ctx.fillStyle = 'rgba(232,255,138,.2)'; ctx.fillRect(sx - 1, sy, 3, 1); ctx.fillRect(sx, sy - 1, 1, 3); } break;
      case 'petal': ctx.fillStyle = (i % 3) ? 'rgba(255,127,191,.8)' : 'rgba(255,210,63,.8)'; ctx.fillRect(sx, sy, 2, 1); break;
      case 'vesicle': ctx.fillStyle = fxRGBA(p.rgb, .18 + .2 * tw); ctx.fillRect(sx + 1, sy, 2, 1); ctx.fillRect(sx + 1, sy + 3, 2, 1); ctx.fillRect(sx, sy + 1, 1, 2); ctx.fillRect(sx + 3, sy + 1, 1, 2); break;
      case 'bubble': ctx.fillStyle = 'rgba(170,240,240,.35)'; ctx.fillRect(sx, sy, 2, 1); ctx.fillRect(sx, sy + 2, 2, 1); ctx.fillRect(sx - 1, sy + 1, 1, 1); ctx.fillRect(sx + 2, sy + 1, 1, 1); break;
    }
  });
}

/* ---------- light: darker edges in caves, glows around fires, consoles, crystals and sparkles ---------- */
const FX_DARK = { cavern: .32, mine: .4, under: .2, gate: .28, factory: .3, refinery: .3, station: .14, garden: .14 };
const FX_GLOW = {
  c: ['255,170,80', 2.4, 1], '*': ['120,230,255', 1.5], '%': ['255,160,230', 1.5], x: ['120,220,255', 1.8], P: ['120,240,200', 1.6], '>': ['120,240,200', 1.2],
  b: ['110,230,255', 1.3], K: ['255,215,106', 1.3], B: ['110,230,255', 1.3], m: ['110,230,255', 1.2], Q: ['90,230,255', 1.4],
};
/* light is drawn from small pictures made once (a soft glow per color, one edge-darkening ring), scaled into place:
   much cheaper each frame than painting gradients across the whole screen */
const FX_SPR = {};
function fxSprite(id, paint) { if (!FX_SPR[id]) { const cv = document.createElement('canvas'); cv.width = cv.height = 128; paint(cv.getContext('2d'), 128); FX_SPR[id] = cv; } return FX_SPR[id]; }
const fxGlowSpr = rgb => fxSprite('g' + rgb, (c, n) => { const g = c.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(0, 0, n, n); });
const fxEdgeSpr = () => fxSprite('edge', (c, n) => { const g = c.createRadialGradient(n / 2, n / 2, n * .14, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(8,4,24,0)'); g.addColorStop(1, 'rgba(8,4,24,1)'); c.fillStyle = g; c.fillRect(0, 0, n, n); });
const FX_VIG = {};
function fxVignette(V, dark) {
  const k = V + ':' + dark.toFixed(3);
  if (!FX_VIG[k]) { const cv = document.createElement('canvas'); cv.width = cv.height = V; const g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.globalAlpha = dark; g.drawImage(fxEdgeSpr(), -V * .6, -V * .6, V * 2.2, V * 2.2); FX_VIG[k] = cv; }
  return FX_VIG[k];
}
/* drawn on the small pixel canvas before it is enlarged, so light costs almost nothing and keeps the pixel look */
function fxLight(c, t, theme, cx, cy, ox, oy) {
  const V = VIEW * TS;
  let dark = FX_DARK[theme] || .12;
  if ((theme === 'factory' && S.flags.drabDone) || (theme === 'refinery' && S.flags.smogDone)) dark *= .5;
  c.save(); c.imageSmoothingEnabled = true;
  // darker toward the edges of the view (the camera keeps the Captain near the middle); drawn once per darkness level
  c.drawImage(fxVignette(V, dark), 0, 0);
  // glows
  c.globalCompositeOperation = 'lighter';
  const x0 = Math.floor(cx / TS), y0 = Math.floor(cy / TS), still = S.set.reduced;
  const glow = (wx, wy, rgb, rad, flick, a) => {
    const sx = wx - cx + ox, sy = wy - cy + oy, r = rad * TS * (flick && !still ? .92 + .08 * Math.sin(t / 90 + wx) : 1);
    if (sx < -r || sy < -r || sx > V + r || sy > V + r) return;
    c.globalAlpha = a || .2; c.drawImage(fxGlowSpr(rgb), sx - r, sy - r, r * 2, r * 2);
  };
  for (let y = y0 - 2; y <= y0 + VIEW + 2; y++) for (let x = x0 - 2; x <= x0 + VIEW + 2; x++) {
    if (y < 0 || x < 0 || y >= MAPH || x >= MAPW) continue;
    const ch = GRID[y][x];
    if (ch === 'M' && !S.flags.gloomDone) { glow(x * TS + 8, y * TS + 8, '255,70,70', 1.2, true, .16); continue; }
    const L = FX_GLOW[ch]; if (L) glow(x * TS + 8, y * TS + 8, L[0], L[1], L[2]);
  }
  ENTS.forEach(e => { if (!e.hidden && e.spr === 'spark') glow(e.x * TS + 8, e.y * TS + 8, e.event ? '255,210,63' : '200,255,240', 1.3, true, .24); });
  partyGlows(glow);
  c.restore();
}

/* squishes blink now and then (each on its own rhythm) */
function fxBlink(t, seed) { return !S.set.reduced && ((t + seed) % 3700) < 140; }

/* two walking poses for people: the last three rows (legs and feet) change, the rest of the sprite stays */
const FX_LEGS = {
  front: { A: ['....ppp..ppp....', '....ppp..ooo....', '....ooo.........'], B: ['....ppp..ppp....', '....ooo..ppp....', '.........ooo....'] },
  side: { A: ['.....pp..pp.....', '....pp....pp....', '....oo....ooo...'], B: ['.....pp..pp.....', '......pppp......', '......oooo......'] },
};
const FX_WALK = new Map();
function fxWalk(rows, pose) {
  if (!pose || rows.length !== 16) return rows;
  let m = FX_WALK.get(rows); if (!m) { m = {}; FX_WALK.set(rows, m); }
  if (!m[pose]) { const legs = FX_LEGS[rows === SPR.personSide ? 'side' : 'front'][pose]; m[pose] = rows.slice(0, 13).concat(legs); }
  return m[pose];
}
function fxPose() { return !S.set.reduced && P.moving && P.prog < .6 ? (P.frame ? 'A' : 'B') : null; }

/* ---------- the map's still picture, drawn once; only tiles that actually move are redrawn each frame ---------- */
/* Which tiles move is measured, not listed: in the background, two map rows per timer tick, each tile is drawn at a few
   clock times and any tile whose pixels change is marked. Until that finishes every tile is redrawn each frame, as
   before. The picture is redrawn when the map, its story flags (barriers, recovered areas) or Reduce motion change;
   the measurement is remembered for the rest of the session. */
const FXS = { key: '', grid: null, cv: null, anim: null, job: 0 }, FX_ANIM = new Map();
function fxFlagSig() { let s = 0; for (const k in S.flags) if (S.flags[k]) s = (s * 31 + k.length * 7 + k.charCodeAt(0) * 3 + k.charCodeAt(k.length - 1)) | 0; return s; }
function fxStatic(theme) {
  const key = S.pos.map + '|' + theme + '|' + MAPW + 'x' + MAPH + '|' + fxFlagSig() + '|' + (S.set.reduced ? 1 : 0) + (+S.flags.qStamp === 3 ? '|dots' : ''); // the painter's dots (a counter, so not in fxFlagSig)
  if (FXS.key === key && FXS.grid === GRID) return FXS;
  const W = MAPW * TS, H = MAPH * TS, grid = GRID, job = ++FXS.job;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c0 = cv.getContext('2d');
  for (let y = 0; y < MAPH; y++) for (let x = 0; x < MAPW; x++) drawTile(c0, GRID[y][x], x, y, x * TS, y * TS, theme, 0, cell(x, y + 1));
  Object.assign(FXS, { key, grid, cv, anim: S.set.reduced ? new Uint8Array(MAPW * MAPH) : FX_ANIM.get(key) || null });
  if (FXS.anim) return FXS;
  const BAND = 2, sc = document.createElement('canvas'); sc.width = W; sc.height = BAND * TS; const c = sc.getContext('2d', { willReadFrequently: true });
  const anim = new Uint8Array(MAPW * MAPH); let y0 = 0;
  const step = () => {
    if (FXS.job !== job || GRID !== grid) return;
    const rows = Math.min(BAND, MAPH - y0);
    const shot = t => { c.clearRect(0, 0, W, BAND * TS); for (let y = y0; y < y0 + rows; y++) for (let x = 0; x < MAPW; x++) drawTile(c, GRID[y][x], x, y, x * TS, (y - y0) * TS, theme, t, cell(x, y + 1)); return c.getImageData(0, 0, W, rows * TS).data; };
    const d0 = shot(0);
    for (const t of [411, 950, 1733]) {
      const d = shot(t);
      for (let y = 0; y < rows; y++) for (let x = 0; x < MAPW; x++) {
        const n = (y0 + y) * MAPW + x; if (anim[n]) continue;
        for (let py = 0; py < TS && !anim[n]; py++) { const o = ((y * TS + py) * W + x * TS) * 4; for (let k = 0; k < TS * 4; k++) if (d[o + k] !== d0[o + k]) { anim[n] = 1; break; } }
      }
    }
    y0 += rows;
    if (y0 < MAPH) setTimeout(step, 20); else { FXS.anim = anim; FX_ANIM.set(key, anim); }
  };
  setTimeout(step, 80);
  return FXS;
}

/* ---------- the encounter arena: a backdrop tinted by the area you're in, instead of plain black ---------- */
/* Kept dark so every hazard and its warning outline stay as easy to see as before. */
const FXAR = { key: '', cv: null, motes: [] };
function fxHex(h) { const n = parseInt(h.slice(1), 16); return ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
function fxArenaBack(c, A, t) {
  const W = A.cv.width, H = A.cv.height, theme = (MAPS[S.pos.map] || {}).theme, T = THEMES[theme] || THEMES.station;
  const key = W + 'x' + H + '|' + theme;
  if (FXAR.key !== key) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    g.fillStyle = '#05030f'; g.fillRect(0, 0, W, H);
    const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, `rgba(${fxHex(T.wallFace)},.7)`); sky.addColorStop(.7, `rgba(${fxHex(T.wall)},.25)`); sky.addColorStop(1, 'rgba(5,3,15,0)');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    const step = W / 18; g.fillStyle = 'rgba(255,255,255,.035)';
    for (let x = step; x < W - 1; x += step) g.fillRect(Math.round(x), 0, 1, H);
    for (let y = step; y < H - 1; y += step) g.fillRect(0, Math.round(y), W, 1);
    const fl = g.createLinearGradient(0, H * .7, 0, H); fl.addColorStop(0, 'rgba(0,0,0,0)'); fl.addColorStop(1, `rgba(${fxHex(T.line)},.2)`);
    g.fillStyle = fl; g.fillRect(0, H * .7, W, H * .3);
    FXAR.key = key; FXAR.cv = cv;
    FXAR.motes = Array.from({ length: 22 }, () => ({ x: Math.random() * A.W, y: Math.random() * A.H, v: 2 + Math.random() * 5, p: Math.random() * 6.3 }));
  }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(FXAR.cv, 0, 0); c.restore();
  if (S.set.reduced) return;
  FXAR.motes.forEach(m => {
    if (!A.paused) { m.y -= m.v / 60; m.p += 1 / 30; }
    if (m.y < -2) { m.y = A.H + 2; m.x = Math.random() * A.W; }
    c.fillStyle = fxRGBA('255,255,255', .1 + .15 * (.5 + .5 * Math.sin(m.p))); c.fillRect(m.x, m.y, 1.2, 1.2);
  });
}

/* ---------- a burst of confetti behind a new friend or card (CSS; hidden with Reduce motion) ---------- */
function fxBurst(n, colors) {
  colors = colors || ['#ffd23f', '#ff7fbf', '#78f0c6', '#6fe8ff', '#c39bff'];
  let h = '<div class="burst" aria-hidden="true">';
  for (let i = 0; i < n; i++) {
    const a = Math.round(i * 360 / n + Math.random() * 14 - 7), d = 70 + Math.round(Math.random() * 55);
    h += `<i style="--a:${a}deg;--d:${d}px;--c:${colors[i % colors.length]};--w:${i % 3 ? 6 : 9}px;--dl:${(Math.random() * .15).toFixed(2)}s"></i>`;
  }
  return h + '</div>';
}

/* ---------- the crew's own details on their map sprites, matching their portraits ----------
   [color, x, y, w, h] in sprite pixels, for a sprite facing down, up, or sideways (facing right; mirrored for left).
   Dad: olive cap, glasses, white beard, guitar on his back. Mom: radio headset with a pink mic, star-print top.
   Bro: thick glasses and his wrench. The Captain: the lightning bolt on the shirt and pink headphones all round. */
const FXC = { cap: '#5c6138', capD: '#454a28', gold: '#ffd23f', frame: '#22202c', beard: '#ebe6de', neck: '#6b4528', head: '#3a2a20', gtr: '#e8963a', gtrD: '#b86a24', band: '#3a2a5a', cup: '#4a3a6a', mic: '#ff7fbf', star: '#e8b84a', steel: '#c8ccd8', steelD: '#8a8e9a', phone: '#ff9ad0', phoneL: '#ffe0f0', rim: '#3a3a46', lens: '#d6e8f7' };
const FX_CREW = {
  dad: {
    down: [[FXC.cap, 4, 1, 8, 2], [FXC.gold, 7, 1, 2, 1], [FXC.capD, 3, 3, 10, 1], [FXC.rim, 5, 4, 6, 1], [FXC.lens, 5, 5, 1, 1], [FXC.lens, 10, 5, 1, 1],
      [FXC.beard, 4, 6, 1, 1], [FXC.beard, 11, 6, 1, 1], [FXC.beard, 4, 7, 8, 1], [FXC.neck, 13, 6, 1, 2], [FXC.neck, 14, 4, 1, 2], [FXC.head, 14, 3, 1, 1], [FXC.gtr, 13, 11, 2, 2], [FXC.gtrD, 14, 12, 1, 1]],
    up: [[FXC.cap, 4, 1, 8, 3], [FXC.capD, 4, 3, 8, 1], [FXC.gtr, 5, 9, 4, 3], [FXC.gtrD, 5, 11, 4, 1], [FXC.head, 6, 10, 1, 1], [FXC.neck, 9, 8, 1, 1], [FXC.neck, 10, 7, 1, 1], [FXC.neck, 11, 6, 1, 1], [FXC.neck, 12, 5, 1, 1], [FXC.head, 12, 4, 1, 1]],
    side: [[FXC.cap, 5, 1, 7, 2], [FXC.capD, 8, 3, 6, 1], [FXC.gold, 9, 1, 1, 1], [FXC.rim, 8, 4, 4, 1], [FXC.lens, 9, 5, 1, 1], [FXC.lens, 11, 5, 1, 1],
      [FXC.beard, 7, 7, 5, 1], [FXC.beard, 7, 6, 1, 1], [FXC.gtr, 2, 9, 2, 3], [FXC.gtrD, 2, 11, 2, 1], [FXC.neck, 3, 8, 1, 1], [FXC.neck, 3, 7, 1, 1], [FXC.neck, 2, 6, 1, 1], [FXC.head, 2, 5, 1, 1]],
  },
  mom: {
    down: [[FXC.band, 5, 1, 6, 1], [FXC.cup, 3, 5, 1, 2], [FXC.cup, 12, 5, 1, 2], [FXC.cup, 4, 7, 1, 1], [FXC.mic, 5, 7, 1, 1], [FXC.star, 5, 9, 1, 1], [FXC.star, 10, 8, 1, 1], [FXC.star, 9, 10, 1, 1], [FXC.star, 5, 11, 1, 1], [FXC.star, 11, 11, 1, 1]],
    up: [[FXC.band, 4, 1, 8, 1], [FXC.cup, 3, 5, 1, 2], [FXC.cup, 12, 5, 1, 2], [FXC.star, 5, 9, 1, 1], [FXC.star, 9, 8, 1, 1], [FXC.star, 7, 10, 1, 1], [FXC.star, 10, 11, 1, 1]],
    side: [[FXC.band, 6, 1, 5, 1], [FXC.cup, 6, 4, 2, 2], [FXC.cup, 8, 6, 1, 1], [FXC.cup, 9, 7, 1, 1], [FXC.mic, 10, 7, 1, 1], [FXC.star, 6, 9, 1, 1], [FXC.star, 9, 10, 1, 1], [FXC.star, 7, 11, 1, 1]],
  },
  bro: {
    down: [[FXC.frame, 4, 4, 8, 1], [FXC.lens, 5, 5, 1, 1], [FXC.lens, 10, 5, 1, 1], [FXC.frame, 4, 5, 1, 1], [FXC.frame, 11, 5, 1, 1], [FXC.steel, 13, 11, 1, 2], [FXC.steel, 12, 13, 1, 1], [FXC.steel, 14, 13, 1, 1], [FXC.steelD, 13, 12, 1, 1]],
    up: [[FXC.steel, 2, 11, 1, 2], [FXC.steel, 1, 13, 1, 1], [FXC.steel, 3, 13, 1, 1]],
    side: [[FXC.frame, 7, 4, 6, 1], [FXC.lens, 9, 5, 1, 1], [FXC.lens, 11, 5, 1, 1], [FXC.frame, 12, 5, 1, 1], [FXC.steel, 9, 11, 1, 2], [FXC.steel, 8, 13, 1, 1], [FXC.steel, 10, 13, 1, 1], [FXC.steelD, 9, 12, 1, 1]],
  },
  cap: {
    down: [[FXC.gold, 8, 8, 1, 1], [FXC.gold, 7, 9, 2, 1], [FXC.gold, 7, 10, 1, 1], [FXC.gold, 6, 11, 1, 1]],
    up: [[FXC.phone, 2, 5, 2, 3], [FXC.phone, 12, 5, 2, 3], [FXC.phoneL, 2, 5, 1, 1], [FXC.phoneL, 13, 5, 1, 1]],
    side: [[FXC.phone, 6, 4, 2, 3], [FXC.phoneL, 6, 4, 1, 1], [FXC.gold, 9, 9, 1, 1], [FXC.gold, 8, 10, 1, 1]],
  },
};
function fxCrew(ctx, who, dir, x, y, flip) {
  const set = FX_CREW[who]; if (!set) return;
  const list = set[dir === 'left' || dir === 'right' ? 'side' : dir] || []; 
  for (const [c, rx, ry, w, h] of list) { ctx.fillStyle = c; ctx.fillRect(flip ? x + 16 - rx - w : x + rx, y + ry, w, h); }
}

/* ---------- villains on the map, each drawn after its own portrait (16×16, palette letters like SPR) ---------- */
Object.assign(SPR, {
  eraser: ['................', '................', '..aaaaaaaaaaad..', '..abbbbbbbccdd..', '..abkkbbkkcldd..', '..abwwbbwwccdd..', '..abwkbbwkcldd..', '..abbbbbbbccdd..',
    '..abbkkkkbcldd..', '..abkbbbbkccdd..', '..abbbbbbbccdd..', '..aaaaaaaaaddd..', '...aaaaaaaaddd..', '................', '.r..r...........', '..r.............'],
  fog: ['................', '................', '.....hhh..hhh...', '....hggghhggghh.', '..hhggggggggggh.', '.hggkkkgggkkkggh', 'hggggwwgggwwgggs', 'gggggwkgggkwgggs',
    'ggggggggggggggss', 'gggggkkkkkggggss', 'sggkggggggkgggs.', '.ssssssssssssss.', '................', '..r.......r.....', '...........r....', '................'],
  static: ['..y..........y..', '...a..y.y.y.a...', '....ayyyyyyya...', '..ffffffffffff..', '..fsnsssnssnsf..', '..fskksssskksf..', '..fsrrsnssrrsf..', '..fnssssnssssf..',
    '..fsskkkkkksnf..', '..fnsssnssssnf..', '..ffffffffffff..', '...ll......ll...', '...ll......ll...', '................', '................', '................'],
  junk: ['.....wwwww......', '.......w........', '...dddddddddd...', '...dbbbbbbrrd...', '...dbkkbbkkrd...', 'pp.dbyybbyybd...', 'pl.dbykbbkybd...', 'pp.dbbbbbbbbd...',
    'plpdbbkkkkbbd...', '...dbkbbbbkbd...', '...dnnbbbbbbd...', '...dnnbbbbbbd...', '...dddddddddd...', '................', '................', '................'],
});
const FX_VPAL = {
  eraser: { a: '#c95a84', b: '#ff8fb5', c: '#3f6fd8', d: '#2a4fa8', l: '#dfe8ff', w: '#ffffff', k: '#3a1426', r: '#e8b4c8' },
  fog: { g: '#8f8f9c', h: '#b4b4c0', s: '#6e6e7a', w: '#ffffff', k: '#2a2a34', r: '#9a9aa6' },
  static: { f: '#2a2a34', s: '#9a9aa6', n: '#d8d8e0', r: '#ff4050', k: '#141018', y: '#ffd23f', a: '#8a8a96', l: '#2a2a34' },
  junk: { b: '#8a8478', d: '#4e483f', y: '#ffd23f', k: '#1e1a16', p: '#e8eef8', l: '#3f6fd8', w: '#d0d8e8', r: '#a0623a', n: '#4a5a7a' },
};
/* Static's screen keeps flickering: a few noise pixels move around its gray screen */
function fxStaticNoise(ctx, x, y, t) {
  if (S.set.reduced) return;
  const rows = SPR.static, k = t / 110 | 0;
  for (let i = 0; i < 7; i++) { const h = hash(k + i * 13, i * 7 + 3), cx = 3 + (h * 10 | 0), cy = 4 + ((h * 977 | 0) % 6); if (rows[cy][cx] === 's' || rows[cy][cx] === 'n') { ctx.fillStyle = i % 2 ? '#d8d8e0' : '#b8b8c4'; ctx.fillRect(x + cx, y + cy, 1, 1); } }
}
const FX_SHADOWED = new Set(['person', 'villain', 'fox', 'eraser', 'fog', 'static', 'junk']);

/* ---------- idle moments: stand still for a few seconds and Dad strums (a little note) and the Cuddle Fox sends up a
   heart. Only in the world, only while nobody moves; off with Reduce motion. ---------- */
const FX_HEART = ['.x.x.', 'xxxxx', '.xxx.', '..x..'], FX_NOTE = ['..xx', '..x.', '..x.', 'xxx.', 'xx..'], FX_Z = ['xxx', '.x.', 'xxx'];
function fxIdle(ctx, t, cx, cy, ox, oy) {
  if (!FX.idleSeen || t - FX.idleSeen > 250) FX.idle = t; // the map wasn't drawn for a while: start counting again
  FX.idleSeen = t;
  if (!S.set.reduced && MUS.want === 'camp' && MODE === 'dialog') { // Dad plays during a campfire rest
    FOL.forEach((fo, i) => { if (fo.kind !== 'dad') return; const ph = (t % 1600) / 1600, x = Math.round(fo.fx - cx + ox), y = Math.round(fo.fy - cy + oy);
      ctx.fillStyle = fxRGBA('255,214,120', ph < .8 ? 1 : (1 - ph) * 5); FX_NOTE.forEach((r, j) => { for (let k = 0; k < r.length; k++) if (r[k] === 'x') ctx.fillRect(x + 11 + Math.round(Math.sin(ph * 6) * 2) + k, y - 3 - Math.round(ph * 9) + j, 1, 1); }); });
    return;
  }
  if (!FX.idle || P.moving || MODE !== 'world' || Object.values(KEYS).some(Boolean)) { FX.idle = t; return; }
  momCheckin(t - FX.idle, t);
  if (S.set.reduced || t - FX.idle < 5000) return;
  const ph = ((t - FX.idle - 5000) % 2600) / 2600, rise = Math.round(ph * 7), a = ph < .15 ? ph / .15 : ph > .75 ? (1 - ph) / .25 : 1;
  const pix = (rows, x, y, rgb) => { ctx.fillStyle = `rgba(${rgb},${a.toFixed(2)})`; rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') ctx.fillRect(x + i, y + j, 1, 1); }); };
  FOL.forEach(fo => {
    const x = Math.round(fo.fx - cx + ox), y = Math.round(fo.fy - cy + oy);
    if (fo.kind === 'fox') { // hearts at first; after half a minute of standing still, the fox naps
      if (t - FX.idle < 30000) pix(FX_HEART, x + 6, y - 2 - rise, '255,127,191');
      else { pix(FX_Z, x + 10, y - rise, '200,220,255'); if (ph > .4) pix(FX_Z, x + 13, y - 5 - rise, '200,220,255'); }
    }
    else if (fo.kind === 'dad') pix(FX_NOTE, x + 11, y - 3 - rise, '255,214,120');
  });
}

/* ---------- emotes: every few seconds someone in view shows a little feeling above their head (top right, clear of
   any "!"): hearts, notes and sparkles from happy squishes, a sweat drop from a gray-tagged or worried one, an angry
   mark from a villain still waiting for the Captain, "…" from the grumbling crate and filter. Pure decoration: no state
   is saved and nothing waits for it. Only in the world, never in dialogue. */
const FX_EMO = {
  heart: [FX_HEART, '255,127,191'], note: [FX_NOTE, '255,214,120'], spark: [['..x..', '.xxx.', 'xx.xx', '.xxx.', '..x..'], '255,246,196'],
  sweat: [['.x.', '.x.', 'xxx', 'xxx', '.x.'], '150,215,255'], anger: [['.x.x.', 'xx.xx', '.....', 'xx.xx', '.x.x.'], '255,90,90'], dots: [['x.x.x'], '235,235,245'],
};
const EMO = { e: null, kind: '', from: 0, until: 0, next: 0 };
const FX_VILLAINS = new Set(['eraser', 'fog', 'static', 'junk', 'villain']);
function fxEmoteKind(e) {
  if (FX_VILLAINS.has(e.spr)) return 'anger';
  if (e.spr === 'crate' || e.spr === 'filter') return 'dots';
  if (e.tag || e.jitter) return 'sweat';
  if (e.dance) return 'note';
  if (e.spr === 'person') return e.id === 'dad' ? 'note' : 'heart';
  if (e.spr === 'fox') return 'heart';
  if (e.spr !== 'blob') return null;
  const th = MAPS[S.pos.map].theme, worried = ['marsh', 'works', 'springs', 'refinery', 'cell', 'nucleus', 'mito', 'factory'].includes(th) && !recovered(th);
  if (worried) return 'sweat';
  return ['heart', 'note', 'spark'][Math.floor(Math.random() * 3)];
}
function fxEmote(ctx, t, cx, cy, ox, oy) {
  if (MODE !== 'world') return;
  const V = VIEW * TS, sx = e => e.x * TS - cx + ox, sy = e => e.y * TS - cy + oy;
  if (t >= EMO.next) {
    const seen = ENTS.filter(e => !e.hidden && e !== EMO.e && e.spr !== 'spark' && sx(e) > 0 && sy(e) > 8 && sx(e) < V - 16 && sy(e) < V - 16 && fxEmoteKind(e));
    const e = seen.length ? seen[Math.floor(Math.random() * seen.length)] : null;
    Object.assign(EMO, { e, kind: e ? fxEmoteKind(e) : '', from: t, until: t + 1600, next: t + 3500 + Math.random() * 3500 });
  }
  const e = EMO.e; if (!e || t > EMO.until || !ENTS.includes(e) || e.hidden) return;
  const [rows, rgb] = FX_EMO[EMO.kind], age = t - EMO.from, still = S.set.reduced;
  const a = still ? 1 : age < 120 ? age / 120 : EMO.until - t < 250 ? (EMO.until - t) / 250 : 1, lift = still ? 0 : age < 120 ? 1 : 0;
  const x = Math.round(sx(e)) + 12, y = Math.round(sy(e)) - 3 + lift - (e.spr === 'person' ? 2 : 0);
  ctx.fillStyle = `rgba(27,16,48,${(a * .55).toFixed(2)})`; ctx.fillRect(x - 1, y - 1, rows[0].length + 2, rows.length + 2); // a dark backing so it reads on any floor
  ctx.fillStyle = `rgba(${rgb},${a.toFixed(2)})`;
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') ctx.fillRect(x + i, y + j, 1, 1); });
}

/* ---------- a small family feature on element squishes shown with their symbol (never on a disguised, tagged one:
   that would give away the identification puzzle). Echoes the Dex art: noble-gas halo, alkali curl, alkaline-earth
   sparkle, metal shine, metalloid dots, nonmetal bubble, halogen wisp, orbit dots for the lanthanides/actinides. */
const FX_FAM = {
  noble: [['#fff3a8', 6, -2, 4, 1], ['#fff3a8', 5, -1, 1, 1], ['#fff3a8', 10, -1, 1, 1]],
  alkali: [['#e6dcff', 8, -2, 2, 1], ['#e6dcff', 9, -1, 1, 1], ['#e6dcff', 7, -1, 1, 1]],
  alkaline: [['#ffffff', 13, 0, 1, 3], ['#ffffff', 12, 1, 3, 1]],
  transition: [['rgba(255,255,255,.8)', 3, 11, 1, 1], ['rgba(255,255,255,.8)', 4, 10, 1, 1], ['rgba(255,255,255,.55)', 5, 9, 1, 1]],
  post: [['rgba(255,255,255,.8)', 3, 11, 1, 1], ['rgba(255,255,255,.55)', 4, 10, 1, 1]],
  metalloid: [['#f2e9cc', 5, 10, 1, 1], ['#f2e9cc', 7, 10, 1, 1], ['#f2e9cc', 9, 10, 1, 1]],
  nonmetal: [['#d6fff0', 12, -2, 2, 1], ['#d6fff0', 11, -1, 1, 1], ['#d6fff0', 14, -1, 1, 1], ['#d6fff0', 12, 0, 2, 1]],
  halogen: [['#f6ffd2', 12, -2, 1, 1], ['#f6ffd2', 13, -1, 1, 1], ['#f6ffd2', 12, 0, 1, 1]],
  lanthanide: [['#dcf6ff', 0, 6, 1, 1], ['#dcf6ff', 15, 9, 1, 1]],
  actinide: [['#ffdada', 0, 6, 1, 1], ['#ffdada', 15, 9, 1, 1]],
};
function fxFamily(ctx, sym, x, y) {
  const e = BYSYM[sym]; if (!e) return;
  for (const [c, rx, ry, w, h] of FX_FAM[e.cat] || []) { ctx.fillStyle = c; ctx.fillRect(x + rx, y + ry, w, h); }
}

/* ---------- a short "VS" splash when a villain fight starts (purely visual; taps pass through; gone in 1.5 s) ---------- */
const FX_VS = ['drab', 'drab2', 'eraser', 'muck', 'smog', 'fog', 'static', 'junk', 'gloom'];
function fxVersus(id, def) {
  const key = id.startsWith('sim-') ? id.slice(4) : id;
  if (!FX_VS.includes(key)) return;
  const el = $('#enc'), old = $('.vs', el); if (old) old.remove();
  const C = def.custom, name = $('#encName').textContent, art = $('#encArt').innerHTML;
  const v = document.createElement('div'); v.className = 'vs' + (S.set.reduced ? ' still' : ''); v.setAttribute('aria-hidden', 'true');
  v.innerHTML = `<div class="vs-side vs-cap">${capSquish()}</div><div class="vs-mid"><b>VS</b><span>${esc(name)}</span></div><div class="vs-side vs-foe">${art}</div>`;
  el.appendChild(v); SFX.stamp();
  setTimeout(() => v.remove(), S.set.reduced ? 900 : 1500);
}
/* Drab's crate and Smog's particle filter (crew.js), after their defeats */
Object.assign(SPR, {
  crate: ['................', '................', '..dddddddddddd..', '..dbbbbbbbbbbd..', '..dbllllllllbd..', '..dbkkkkkkklbd..', '..dbllllllllbd..', '..dbbbbbbbbbbd..',
    '..dddddddddddd..', '..dbbbbbbbbbbd..', '..dbbbbbbbbbbd..', '..dbbbbbbbbbbd..', '..dddddddddddd..', '................', '................', '................'],
  filter: ['................', '.....gggggg.....', '....gmmmmmmg....', '...gmhmhmhmhg...', '...gmmmmmmmmg...', '...gmhrhmhrhg...', '...gmmmmmmmmg...', '...gmhmhmhmhg...',
    '...gmmmmmmmmg...', '...gmhmhmhmhg...', '...gmmmmmmmmg...', '....gggggggg....', '.....d....d.....', '....dd....dd....', '................', '................'],
});
Object.assign(FX_VPAL, {
  crate: { d: '#5a3a20', b: '#a8744e', l: '#f4f1ea', k: '#8a8a92' },
  filter: { g: '#6a6a7a', m: '#9a9aa6', h: '#c8c8d0', r: '#ff4050', d: '#4a4a58' },
});
FX_SHADOWED.add('crate'); FX_SHADOWED.add('filter');
/* sprites whose feet are higher than a person's get their shadow raised to meet them */
const FX_SHADOW_DY = { eraser: -2, fog: -3, static: -2, junk: -2, crate: -2, filter: -1 };

/* ---------- footstep dust: a tiny puff at the Captain's feet with each step, on dusty ground (not inside cells) ---------- */
const FX_DUSTY = { under: '200,190,230', cavern: '170,200,230', mine: '190,160,140', market: '210,180,230', factory: '190,190,200', works: '200,170,140', gate: '180,180,200', marsh: '170,180,140', springs: '190,200,150', refinery: '180,170,175' };
const FX_DUST = { list: [], frame: null };
function fxDust(ctx, t, theme, cx, cy, ox, oy) {
  const rgb = FX_DUSTY[theme];
  if (S.set.reduced || !rgb) { FX_DUST.list.length = 0; return; }
  if (P.moving && FX_DUST.frame !== P.frame) { FX_DUST.list.push({ x: P.fx + (P.frame ? 5 : 10), y: P.fy + 15, t0: t }); if (FX_DUST.list.length > 8) FX_DUST.list.shift(); }
  FX_DUST.frame = P.moving ? P.frame : null;
  FX_DUST.list = FX_DUST.list.filter(d => t - d.t0 < 420);
  FX_DUST.list.forEach(d => {
    const k = (t - d.t0) / 420, x = Math.round(d.x - cx + ox), y = Math.round(d.y - cy + oy - k * 3);
    ctx.fillStyle = fxRGBA(rgb, .55 * (1 - k)); ctx.fillRect(x - 1 - Math.round(k * 2), y, 2, 1); ctx.fillRect(x + 1 + Math.round(k * 2), y, 2, 1);
  });
}

/* ---------- a beaten villain shakes, flashes and shrinks away over the map as the victory scene starts ----------
   An overlay only: the encounter ends on time underneath and taps pass through. Not when leaving a hologram sim. */
function fxBeaten(id) {
  const key = String(id || '').replace(/^sim-/, '');
  if (!FX_VS.includes(key) || FX.leaving) { FX.leaving = false; return; }
  const art = $('#encArt').innerHTML; if (!art) return;
  const old = $('#beaten'); if (old) old.remove();
  const b = document.createElement('div'); b.id = 'beaten'; b.setAttribute('aria-hidden', 'true');
  b.className = S.set.reduced ? 'still' : '';
  b.innerHTML = `<div class="bt-art">${art}</div>${S.set.reduced ? '' : fxBurst(18, ['#ffffff', '#ffd23f', '#9ff3ff', '#ff9ee8'])}`;
  document.body.appendChild(b); SFX.shiny();
  setTimeout(() => b.remove(), S.set.reduced ? 600 : 1300);
}

/* a speech bubble over the walking friend (crew.js buddyArrive), drawn at screen resolution so the words stay crisp */
function fxBubble(c, t) {
  if (typeof BUBBLE === 'undefined' || !BUBBLE.text || t > BUBBLE.until || MODE !== 'world') return;
  const b = FOL.find(f => f.kind === 'buddy'); if (!b) return;
  const sc = CAM.scale, [sx, sy] = scr(b.fx + 8, b.fy - 2), pad = 3 * sc, fs = Math.round(sc * 4.4);
  c.save(); c.font = `700 ${fs}px "Atkinson Hyperlegible", system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const maxW = c.canvas.width * .62, words = BUBBLE.text.split(' '), lines = [''];
  words.forEach(w => { const tryL = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (c.measureText(tryL).width > maxW && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = tryL; });
  const w = Math.max(...lines.map(l => c.measureText(l).width)) + pad * 2, h = lines.length * fs * 1.25 + pad * 1.4;
  const x = Math.max(4, Math.min(c.canvas.width - w - 4, sx - w / 2)), y = Math.max(4, sy - h - 3 * sc);
  const fade = Math.min(1, (BUBBLE.until - t) / 400);
  c.globalAlpha = fade; c.fillStyle = '#ffffff'; c.strokeStyle = '#1b1030'; c.lineWidth = Math.max(1, sc * .6);
  c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, 3 * sc); else c.rect(x, y, w, h); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(sx - 2 * sc, y + h); c.lineTo(sx, y + h + 3 * sc); c.lineTo(sx + 2 * sc, y + h); c.closePath(); c.fill();
  c.fillStyle = '#1b1030'; lines.forEach((l, i) => c.fillText(l, x + w / 2, y + pad * .7 + fs * .62 + i * fs * 1.25));
  c.restore();
}

/* a shiny walking friend twinkles: a small star appears at a few spots around it in turn */
function fxTwinkle(ctx, x, y, t) {
  if (S.set.reduced) { ctx.fillStyle = '#fff6c4'; ctx.fillRect(x + 13, y + 1, 1, 1); return; }
  const spots = [[13, 1], [1, 4], [12, 9], [3, 0]], k = (t / 260 | 0) % (spots.length * 2);
  if (k % 2) return;
  const [sx, sy] = spots[k / 2];
  ctx.fillStyle = '#fff6c4'; ctx.fillRect(x + sx, y + sy - 1, 1, 3); ctx.fillRect(x + sx - 1, y + sy, 3, 1);
}

/* quest characters (quests.js) get a look of their own: the painter's beret, the frog's eyes, the vesicle's membrane */
function fxQuestLook(ctx, id, x, y) {
  const R = (c, a, b, w, h) => { ctx.fillStyle = c; ctx.fillRect(x + a, y + b, w, h); };
  if (id === 'qg-stamp') { R('#7a3bb0', 4, -1, 8, 2); R('#7a3bb0', 3, 0, 10, 1); R('#5a2a88', 11, -2, 2, 1); R('#ffd23f', 13, 8, 2, 2); R('#78f0c6', 13, 10, 2, 1); }
  if (id === 'qg-lily') { R('#5ac87a', 3, -1, 4, 3); R('#5ac87a', 9, -1, 4, 3); R('#ffffff', 4, -1, 2, 2); R('#ffffff', 10, -1, 2, 2); R('#1b1030', 5, 0, 1, 1); R('#1b1030', 11, 0, 1, 1); }
  if (id === 'qg-tag') { ctx.fillStyle = 'rgba(255,224,240,.75)'; [[5, -1, 6, 1], [3, 0, 2, 1], [11, 0, 2, 1], [1, 2, 1, 2], [14, 2, 1, 2], [0, 4, 1, 6], [15, 4, 1, 6]].forEach(([a, b, w, h]) => ctx.fillRect(x + a, y + b, w, h)); }
}
