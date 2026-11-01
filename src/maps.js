/* ===================== ATOM UNDERGROUND — MAP TILES FOR LATER AREAS ===================== */
/* Areas themselves are declared with defArea() in act1.js–act3.js; this file only teaches the renderer new tiles. */
Object.assign(THEMES, {
  cavern: { floor: '#2f4f6e', floor2: '#365a7a', wall: '#111c2e', wallFace: '#22385a', line: '#46709a' },
  mine: { floor: '#4a3a34', floor2: '#53423a', wall: '#1c1412', wallFace: '#3a2a24', line: '#7a5a48' },
  market: { floor: '#5a3f6e', floor2: '#634677', wall: '#1d1230', wallFace: '#3a2556', line: '#7a5a96' },
  factory: { floor: '#55555e', floor2: '#5d5d66', wall: '#1e1e24', wallFace: '#3a3a44', line: '#6e6e7a' },
  marsh: { floor: '#4d5a3a', floor2: '#556340', wall: '#1d2414', wallFace: '#34402a', line: '#6f7f52' },
  works: { floor: '#5c4a3a', floor2: '#654f3e', wall: '#21160f', wallFace: '#3e2c20', line: '#86684e' },
  springs: { floor: '#5d6a3e', floor2: '#667445', wall: '#202612', wallFace: '#3c4626', line: '#8a9a58' },
  refinery: { floor: '#4a4448', floor2: '#524b50', wall: '#181416', wallFace: '#332c30', line: '#6a6066' },
  cell: { floor: '#7a3f5e', floor2: '#844666', wall: '#2a0f20', wallFace: '#4e1c3a', line: '#a8618a' },
  nucleus: { floor: '#4f3f86', floor2: '#584690', wall: '#1a1236', wallFace: '#33266a', line: '#7c68c0' },
  mito: { floor: '#7a4a2e', floor2: '#845235', wall: '#2a160a', wallFace: '#4a2a16', line: '#b07a4e' },
  plant: { floor: '#3f6e3a', floor2: '#467842', wall: '#123014', wallFace: '#285a26', line: '#6aa55e' },
  bact: { floor: '#2f6a6e', floor2: '#357478', wall: '#0f2a2c', wallFace: '#1f4c50', line: '#5aa6aa' },
  blood: { floor: '#7a2a36', floor2: '#84303c', wall: '#3a0c14', wallFace: '#5a1a24', line: '#b85a66' },
  muscle: { floor: '#6a3040', floor2: '#743648', wall: '#2e0e18', wallFace: '#4e1c2a', line: '#b0687a' },
  skin: { floor: '#8e5e58', floor2: '#966660', wall: '#3a1a18', wallFace: '#5a2a28', line: '#e0b0a8' },
  pond: { floor: '#3e7c78', floor2: '#44847e', wall: '#12302e', wallFace: '#1e4a46', line: '#9ad8cc' },
  yeast: { floor: '#9a7838', floor2: '#a27e3e', wall: '#3a2808', wallFace: '#5a4012', line: '#e0c070' },
  cheek: { floor: '#5a6aa8', floor2: '#6272b2', wall: '#1e2450', wallFace: '#2e3870', line: '#9aa8e0' },
  nerve: { floor: '#3a3470', floor2: '#40397a', wall: '#14102e', wallFace: '#262058', line: '#7a70c0' },
  garden: { floor: '#2c3266', floor2: '#343b78', wall: '#141838', wallFace: '#232a5c', line: '#3e4688' },
  gate: { floor: '#3a3a48', floor2: '#424252', wall: '#121218', wallFace: '#2a2a36', line: '#5a5a70' },
});
'mZXprvyORnaL~CVDtWQheiMYJNEIUASz123459l'.split('').forEach(ch => SOLID.add(ch));
/* Recovered places look different once their act is won (sludge clears, acid turns calm, the cell glows again). */
const CELLISH = ['cell', 'nucleus', 'mito'];
/* an organelle tile that joins its neighbours of the same kind into one body: rounded outer corners and a membrane on
   every side that doesn't join (cols: body, highlight, membrane). Returns the body's box and which sides join. */
function organelle(R, ch, tx, ty, col) {
  const O = (dx, dy) => cell(tx + dx, ty + dy) === ch, u = O(0, -1), d = O(0, 1), l = O(-1, 0), r = O(1, 0);
  const x0 = l ? 0 : 1, x1 = r ? 16 : 15, y0 = u ? 0 : 2, y1 = d ? 16 : 14, w = x1 - x0, hh = y1 - y0;
  R(col[0], x0, y0 + 1, w, hh - 2); R(col[0], x0 + (l || u ? 0 : 1), y0, w - (l || u ? 0 : 1) - (r || u ? 0 : 1), 1); R(col[0], x0 + (l || d ? 0 : 1), y1 - 1, w - (l || d ? 0 : 1) - (r || d ? 0 : 1), 1);
  if (!u) R(col[2], x0 + (l ? 0 : 1), y0, w - (l ? 0 : 1) - (r ? 0 : 1), 1);
  if (!d) R(col[2], x0 + (l ? 0 : 1), y1 - 1, w - (l ? 0 : 1) - (r ? 0 : 1), 1);
  if (!l) R(col[2], x0, y0 + (u ? 0 : 1), 1, hh - (u ? 0 : 1) - (d ? 0 : 1));
  if (!r) R(col[2], x1 - 1, y0 + (u ? 0 : 1), 1, hh - (u ? 0 : 1) - (d ? 0 : 1));
  return { x0, x1, y0, y1, u, d, l, r };
}
function skinCell(R, ch, tx, ty, col, nuc, keratin) {
  const T = THEMES.skin; R(hash(tx, ty) < .5 ? T.floor : T.floor2, 0, 0, 16, 16);
  const O = (dx, dy) => cell(tx + dx, ty + dy) === ch, u = O(0, -1), d = O(0, 1), l = O(-1, 0), r = O(1, 0), flat = keratin ? 3 : 0; // cells on their way up are flatter
  const b = { l, r, u, d, x0: l ? 0 : 1, x1: r ? 16 : 15, y0: u ? 0 : 2 + flat, y1: d ? 16 : 14 - flat }, cx = r ? 16 : 0, cy = d ? 16 : 0;
  R(col[0], b.x0, b.y0 + 1, b.x1 - b.x0, b.y1 - b.y0 - 2); R(col[0], b.x0 + (l ? 0 : 1), b.y0, b.x1 - b.x0 - (l ? 0 : 1) - (r ? 0 : 1), b.y1 - b.y0);
  if (!u) R(col[2], b.x0 + (l ? 0 : 1), b.y0, b.x1 - b.x0 - (l ? 0 : 1) - (r ? 0 : 1), 1); if (!d) R(col[2], b.x0 + (l ? 0 : 1), b.y1 - 1, b.x1 - b.x0 - (l ? 0 : 1) - (r ? 0 : 1), 1);
  if (!l) R(col[2], b.x0, b.y0 + 1, 1, b.y1 - b.y0 - 2); if (!r) R(col[2], b.x1 - 1, b.y0 + 1, 1, b.y1 - b.y0 - 2);
  if (!u && !l) R(col[1], b.x0 + 2, b.y0 + 1, 3, 1); // a highlight
  const box = (x0, y0, x1, y1, cl) => { x0 = Math.max(x0, b.l ? 0 : b.x0 + 1); y0 = Math.max(y0, b.u ? 0 : b.y0 + 1); x1 = Math.min(x1, b.r ? 16 : b.x1 - 1); y1 = Math.min(y1, b.d ? 16 : b.y1 - 1); if (x1 > x0 && y1 > y0) R(cl, x0, y0, x1 - x0, y1 - y0); }; // clipped to the cell, seamless across its own tiles
  if (keratin) for (let i = 0; i < 3; i++) box(2 + i * 5, 3 + i * 3, 6 + i * 5, 4 + i * 3, 'rgba(160,90,80,.45)');
  box(cx - 6, cy - 4, cx + 6, cy + 5, nuc); box(cx - 4, cy - 2, cx + 1, cy, 'rgba(255,255,255,.25)'); // the nucleus
  box(cx - 5, cy - 7, cx + 5, cy - 4, '#5a3a2a'); box(cx - 3, cy - 8, cx + 3, cy - 7, '#5a3a2a'); // its melanin cap
}
const recovered = th => (['marsh', 'works', 'springs', 'refinery'].includes(th) && S.flags.smogDone) || (['cell', 'nucleus', 'mito'].includes(th) && S.flags.gloomDone) || (th === 'factory' && S.flags.drabDone);

const TILE_EXT = {
  '>': (c, R, floor, h, t) => { floor(); R('#0b0820', 3, 1, 10, 15); R('#78f0c6', 3, 1, 10, 1); R('#78f0c6', 3, 1, 1, 15); R('#78f0c6', 12, 1, 1, 15); if ((t / 300 | 0) % 2) R('#c9fff0', 7, 6 + ((t / 150 | 0) % 6), 2, 2); },
  'm': (c, R, floor, h, t, th) => { floor(); const on = recovered(th) || ((t / 500 | 0) % 2); R('#3d4a7a', 1, 2, 14, 13); R(th === 'factory' && !S.flags.drabDone ? '#8a8a92' : '#6fe8ff', 3, 4, 10, 5); R('#1a1f40', 3, 11, 10, 2); if (on) R('#ffffff', 4 + (h * 6 | 0), 6, 2, 1); R('#ffd23f', 12, 11, 2, 2); },
  'Z': (c, R, floor, h, t, th) => { if (CELLISH.includes(th)) { floor(); R('#4a4a58', 1, 3, 14, 11); R('#6a6a7a', 3, 1, 9, 5); R('#2a2a34', 4, 7, 2, 2); R('#2a2a34', 10, 7, 2, 2); R('#2a2a34', 6, 11, 4, 1); return; } R('#4b4b55', 0, 0, 16, 16); for (let i = 0; i < 4; i++) R(i % 2 ? '#c0182a' : '#e8e8ee', 0, 2 + i * 3, 16, 2); R('#2a2a30', 7, 0, 2, 16); },
  'X': (c, R, floor, h, t) => { R('#05030f', 0, 0, 16, 16); R('#120b30', 0, 0, 16, 3); if (h > .7) R('#2a1f5e', (h * 13 | 0), 8, 2, 1); },
  'r': (c, R, floor, h) => { floor(); R('#5a4a40', 2, 4, 12, 10); R('#7a6656', 3, 4, 8, 4); R('#3a2e28', 2, 12, 12, 2); },
  'j': (c, R, floor, h, t, th) => { floor(); if (th === 'factory') { R('#3a3a44', 0, 3, 16, 10); for (let i = 0; i < 4; i++) R('#6e6e7a', ((i * 4 + (S.set.reduced ? 0 : (t / 120 | 0))) % 16), 5, 2, 6); } else { R('#6a4a30', 2, 0, 2, 16); R('#6a4a30', 12, 0, 2, 16); for (let i = 0; i < 4; i++) R('#8a6a48', 1, i * 4 + 1, 14, 2); } },
  'C': (c, R, floor) => { floor(); R('#3a3a44', 2, 5, 12, 8); R('#8a8a92', 2, 5, 12, 2); R('#1a1a20', 3, 13, 3, 3); R('#1a1a20', 10, 13, 3, 3); R('#ffcf6a', 4, 7, 8, 3); },
  'L': (c, R, floor, h, t) => { R('#4a5a8a', 0, 0, 16, 16); R('#2a3560', 0, 7, 16, 1); R('#9fe8ff', 3, 2, 4, 3); R('#9fe8ff', 9, 2, 4, 3); if ((t / 600 | 0) % 2) R('#ffffff', 4, 3, 1, 1); },
  'D': (c, R) => { const open = S.flags.drabDone; R('#2a2a30', 0, 0, 16, 16); R(open ? '#ffcf6a' : '#5d5d68', 2, 2, 12, 14); R('#1a1a20', 7, 2, 2, 14); },
  'p': (c, R, floor, h, t, th) => { floor(); R(recovered(th) ? '#6a8a9a' : '#5b514b', 4, 0, 8, 16); R(recovered(th) ? '#8ab0c0' : '#786a60', 5, 0, 2, 16); R('#3e3632', 3, 6, 10, 3); },
  'v': (c, R, floor, h, t, th) => { floor(); R('#5b514b', 3, 2, 10, 14); R('#3e3632', 2, 2, 12, 3); if (!recovered(th) && !S.set.reduced) { const k = (t / 200 | 0) % 3; R('rgba(160,150,140,.8)', 4 + k, 0, 6, 2); } },
  '~': (c, R, floor, h, t, th) => { const ok = recovered(th); R(ok ? '#2a6cc4' : '#4a4a2a', 0, 0, 16, 16); const o = (t / 300 | 0) % 4; R(ok ? '#5aa0f0' : '#6a6a3a', (o * 4 + (h * 8 | 0)) % 14, 4, 3, 1); R(ok ? '#5aa0f0' : '#7a5a8a', (o * 3 + 6) % 14, 11, 3, 1); },
  'a': (c, R, floor, h, t, th) => { const ok = S.flags.springsDone; R(ok ? '#2a8a8a' : '#9aaa2a', 0, 0, 16, 16); if ((t / 400 | 0) % 2) R(ok ? '#6ad0d0' : '#d8e85a', (h * 12 | 0), 5, 2, 2); },
  'y': (c, R, floor, h, t, th) => { floor(); const ok = recovered(th) || th === 'plant' || th === 'garden'; R(ok ? '#3a9a5a' : '#6a6a50', 7, 4, 2, 12); R(ok ? '#5ac87a' : '#8a8a68', 3, 2, 5, 4); R(ok ? '#5ac87a' : '#8a8a68', 8, 5, 5, 4); },
  'O': (c, R, floor, h, t, th, tx, ty) => {
    floor();
    const col = { pond: ['#7a6ad8', '#c8c0f8', '#4a3aa0'], yeast: ['#9a6ad0', '#d8c0f8', '#6a40a0'], cheek: ['#203a9a', '#5a7ae0', '#14256a'], nerve: ['#7a5ad0', '#b8a0f0', '#4a3090'], mito: ['#ff8a4a', '#ffc49c', '#c4552a'], plant: ['#3aa84a', '#9ae8a0', '#23803a'], cell: ['#c86ad0', '#f0c0f4', '#9a4aa8'], nucleus: ['#8a6af0', '#d0c4ff', '#5a44c0'], bact: ['#3ab8a8', '#a0f0e8', '#22887a'] }[th] || ['#c86ad0', '#f0c0f4', '#9a4aa8'];
    const b = organelle(R, 'O', tx, ty, col);
    if (th === 'plant') { for (const [gx, gy] of [[3, 4], [9, 8]]) for (let k = 0; k < 3; k++) R(col[1], gx, gy + k * 2, 4, 1); } // grana stacks
    else { R(col[1], 3, b.y0 + 3, 10, 1); R(col[1], 3, b.y0 + 6, 10, 1); if (b.y1 - b.y0 > 10) R(col[1], 3, b.y0 + 9, 10, 1); }
  },
  'R': (c, R, floor, h) => { floor(); R('#4a2a6a', 3, 5, 6, 6); R('#6a4a9a', 7, 3, 7, 7); R('#ffffff', 9, 5, 2, 1); },
  'n': (c, R, floor, h, t, th) => { const lit = S.flags.gloomDone || th === 'plant' || th === 'bact'; R(th === 'plant' ? '#1e5a20' : th === 'bact' ? '#1f5a5a' : '#5a1c4a', 0, 0, 16, 16); R(lit ? '#ffd76a' : '#a06a90', 0, 3, 16, 2); R(lit ? '#ffd76a' : '#a06a90', 0, 11, 16, 2); for (let i = 0; i < 4; i++) R('#2a0f20', i * 4 + 1, 6, 2, 4); },
  'V': (c, R, floor) => { floor(); R('#5b514b', 6, 6, 4, 10); R(S.flags.smogDone ? '#4ac87a' : '#c0182a', 2, 2, 12, 4); R('#2a221e', 7, 3, 2, 2); },
  't': (c, R, floor) => { floor(); R('#7a4f2e', 1, 6, 14, 4); R('#5a3a20', 2, 10, 2, 6); R('#5a3a20', 12, 10, 2, 6); R('#9fe8ff', 3, 3, 3, 3); R('#ffd76a', 9, 4, 3, 2); },
  'W': (c, R, floor, h, t, th, tx, ty) => {
    if (th === 'pond') { R('#7ac4b8', 0, 0, 16, 16); R('#a0e0d4', 0, 0, 16, 2); R('#5a9a90', 0, 14, 16, 2); return; } // the outer layer (its cilia are drawn out in the water)
    if (th === 'yeast') { // a thick wall, with a ring-shaped bud scar here and there (not on the bud)
      R('#d0a650', 0, 0, 16, 16); R('#ecc878', 0, 0, 16, 3); R('#a87a30', 0, 13, 16, 3); R('#f8e0a0', (h * 12 | 0), 1, 3, 1);
      if (h > .78 && !yeastBudWall(tx, ty)) { const x = 3 + (h * 50 | 0) % 8; R('#8a5e22', x + 1, 5, 3, 1); R('#8a5e22', x + 1, 9, 3, 1); R('#8a5e22', x, 6, 1, 3); R('#8a5e22', x + 4, 6, 1, 3); }
      return;
    }
    if (th === 'cheek') { R('#8a9ad8', 0, 0, 16, 16); R('#aab8f0', 0, 0, 16, 3); R('#6070b0', 0, 13, 16, 3); R('#d0d8ff', (h * 12 | 0), 1, 3, 1); return; }
    if (th === 'nerve') { R('#4a3c8a', 0, 0, 16, 16); R('#6a5cb0', 0, 0, 16, 3); R('#30285e', 0, 13, 16, 3); R('#9a8ae0', (h * 12 | 0), 1, 3, 1); return; }
    if (th === 'blood' || th === 'muscle') { R('#a8384a', 0, 0, 16, 16); R('#c8586a', 0, 0, 16, 3); R('#8a2a3a', 0, 13, 16, 3); R('#e07a8a', (h * 12 | 0), 1, 3, 1); return; } // a soft membrane, no wall
    R(th === 'plant' ? '#6a8a3a' : '#2a6a5a', 0, 0, 16, 16); R(th === 'plant' ? '#8aaa52' : '#3a8a7a', 0, 0, 16, 2); R(th === 'plant' ? '#8aaa52' : '#3a8a7a', 0, 8, 16, 2);
  },
  // a myofibril: protein filaments in repeating units, dark (thick filaments) and light (thin only), joined end to end
  'J': (c, R, floor, h, t, th, tx, ty) => {
    floor(); const u = cell(tx, ty - 1) === 'J', d = cell(tx, ty + 1) === 'J', y0 = u ? 0 : 3, y1 = d ? 16 : 13;
    R('#e8a0ac', 0, y0, 16, y1 - y0); R('#b0405a', 3, y0, 10, y1 - y0); R('#8a2a40', 6, y0, 4, y1 - y0); R('#5a1a28', 0, y0, 1, y1 - y0);
    if (!u) R('rgba(255,255,255,.25)', 0, y0, 16, 1); if (!d) R('rgba(0,0,0,.25)', 0, y1 - 1, 16, 1);
  },
  // myelin wrapped around an axon: pale segments, rounded where a gap (a node) comes next
  'E': (c, R, floor, h, t, th, tx, ty) => {
    floor(); const l = cell(tx - 1, ty) === 'E', r = cell(tx + 1, ty) === 'E';
    R('#efe6c8', l ? 0 : 2, 3, 16 - (l ? 0 : 2) - (r ? 0 : 2), 10); R('#efe6c8', l ? 0 : 1, 4, 16 - (l ? 0 : 1) - (r ? 0 : 1), 8);
    R('#fffaf0', l ? 0 : 3, 4, 16 - (l ? 0 : 3) - (r ? 0 : 3), 2); R('#c8bc98', l ? 0 : 2, 11, 16 - (l ? 0 : 2) - (r ? 0 : 2), 1);
  },
  // the gap between two nerve cells, with chemical messengers drifting across it
  'I': (c, R, floor, h, t) => { R('#120e28', 0, 0, 16, 16); for (let i = 0; i < 3; i++) { const k = S.set.reduced ? i * 5 : ((t / 90 | 0) + i * 5 + (h * 16 | 0)) % 14; R('#78f0c6', 1 + k, 3 + i * 5, 2, 2); } },
  // the Captain's skin: flat, dead cells stacked like roof tiles at the top (a few lifting at the surface)
  '1': (c, R, floor, h, t, th, tx, ty) => {
    R('#d8c2aa', 0, 0, 16, 16);
    for (let r = 0; r < 3; r++) { const off = (tx + r + ty) % 2 ? 4 : 0, y = r * 5 + 1;
      for (const x of [off - 8, off, off + 8]) { const x0 = Math.max(0, x), x1 = Math.min(16, x + 7); if (x1 - x0 < 1) continue; R('#efe0cc', x0, y, x1 - x0, 3); R('#c8ae94', x0, y + 3, x1 - x0, 1); if (x >= 0) R('#fff6ea', x0, y, 2, 1); } }
    if (ty === 0 && h > .7) { R('rgba(60,30,20,.25)', 3, 13, 8, 2); R('#fff8f0', 2, 11, 9, 2); } // one lifting off
  },
  // skin cells on their way up (2) and the bottom layer (3): each 2x2 block is one cell, with its nucleus in the middle
  // and a cap of melanin on top of the nucleus; the way-up cells show keratin filaments
  '2': (c, R, floor, h, t, th, tx, ty) => skinCell(R, '2', tx, ty, ['#e8b0a0', '#f6d0c4', '#a86a5c'], '#7a4a8a', true),
  '3': (c, R, floor, h, t, th, tx, ty) => skinCell(R, '3', tx, ty, ['#d8907e', '#f0b8a8', '#9a5a50'], '#5a3a8a', false),
  // a melanocyte: dark, with long arms reaching out to the cells around it
  '4': (c, R, floor, h, t, th, tx, ty) => {
    floor(); const O = (dx, dy) => cell(tx + dx, ty + dy) === '4', cx = O(1, 0) ? 16 : 0, cy = O(0, 1) ? 16 : 0, sx = cx ? -1 : 1, sy = cy ? -1 : 1;
    for (let i = 0; i < 8; i++) { R('#5a3a2a', cx - sx * (i * 2 + 2) - (sx < 0 ? 2 : 0), cy - sy * (i * 2 + 2) - (sy < 0 ? 2 : 0), 2, 2); } // a long arm out to the corner
    R('#5a3a2a', cx ? 0 : 2, cy ? 10 : 4, 14, 2); R('#5a3a2a', cx ? 10 : 4, cy ? 0 : 2, 2, 14); // and two more along the sides
    R('#6a4a3a', cx ? 8 : 0, cy ? 8 : 0, 8, 8); R('#3a2418', cx ? 8 : 7, cy ? 8 : 0, 1, 8); R('#3a2418', cx ? 8 : 0, cy ? 8 : 7, 8, 1); // the cell body, round the middle
    R('#9a7a62', cx ? 9 : 2, cy ? 9 : 2, 2, 1); for (let i = 0; i < 3; i++) { const k = hash(tx * 5 + i, ty * 9 + i); R('#2a1810', (cx ? 8 : 1) + (k * 97 | 0) % 6, (cy ? 8 : 1) + (k * 53 | 0) % 6, 2, 2); } // melanin
  },
  // the skin carrying on past the edge of the map (each band in its own layer's colors)
  '5': (c, R, floor, h, t, th, tx, ty) => { R(ty < 5 ? '#d8a898' : ty < 9 ? '#c88878' : '#b87868', 0, 0, 16, 16); R('rgba(255,255,255,.12)', 0, (ty * 5) % 12 + 2, 16, 1); R('rgba(0,0,0,.12)', tx ? 0 : 14, 0, 2, 16); },
  // the bottom of the outer layer, with the dermis below it
  '9': (c, R, floor, h, t, th, tx, ty) => { R('#c86878', 0, 0, 16, 16); R('#e09098', 0, (tx % 2) ? 1 : 2, 16, 2); R('#a84858', 0, 9, 16, 1); if (h > .55) R('#d83848', 3 + (h * 50 | 0) % 9, 12, 4, 2); },
  // the oral groove: a funnel in the paramecium's side, lined with cilia that sweep food in
  'l': (c, R, floor, h, t, th, tx, ty) => {
    R('#7ac4b8', 0, 0, 16, 16); const left = cell(tx - 1, ty) !== 'l', k = S.set.reduced ? 0 : Math.round(Math.sin(t / 160 + tx) * 1.2);
    for (let y = 0; y < 16; y++) { const d = Math.round((16 - y) * .55); R('#3e7c78', left ? 16 - d : 0, y, d, 1); } // the funnel narrows toward the inside
    for (let i = 0; i < 4; i++) R('#e8fffa', left ? 13 - i * 2 + k : 2 + i * 2 + k, 4 + i * 3, 1, 2);
  },
  // a contractile vacuole: water gathers in its star-shaped canals, the middle swells, then it squeezes empty
  'A': (c, R, floor, h, t) => {
    floor(); const p = S.set.reduced ? .6 : ((t / 2600 + h) % 1), fill = p < .85 ? p / .85 : 0, r = 1 + Math.round(fill * 5), canal = fill < .5 ? .8 : .8 - (fill - .5);
    const cv = `rgba(200,250,255,${canal.toFixed(2)})`;
    R(cv, 7, 0, 2, 6); R(cv, 7, 10, 2, 6); R(cv, 0, 7, 6, 2); R(cv, 10, 7, 6, 2); R(cv, 3, 3, 2, 2); R(cv, 11, 3, 2, 2); R(cv, 3, 11, 2, 2); R(cv, 11, 11, 2, 2);
    R('#5ac0d0', 8 - r - 1, 8 - r, 2 * r + 2, 2 * r); R('#5ac0d0', 8 - r, 8 - r - 1, 2 * r, 2 * r + 2);
    R('#e8fdff', 8 - r, 8 - r + 1, 2 * r, 2 * r - 2); R('#e8fdff', 8 - r + 1, 8 - r, 2 * r - 2, 2 * r); if (r > 2) R('#ffffff', 8 - r + 1, 8 - r + 1, 2, 1);
  },
  // a food vacuole: a round bubble of swallowed bacteria and algae (the tiles join into one bubble)
  'S': (c, R, floor, h, t, th, tx, ty) => {
    floor(); const b = organelle(R, 'S', tx, ty, ['#b8dca0', '#e0f4d0', '#6a9a5a']);
    for (let i = 0; i < 3; i++) { const k = hash(tx * 11 + i * 5, ty * 3 + i); if (k > .7) continue; R(i % 2 ? '#4a9a3a' : '#8a6a3a', Math.max(b.x0 + 2, Math.min(b.x1 - 4, 2 + (k * 97 | 0) % 12)), Math.max(b.y0 + 2, Math.min(b.y1 - 4, 2 + (k * 53 | 0) % 12)), 2, 2); }
  },
  // the micronucleus: the small nucleus
  'z': (c, R, floor) => { floor(); R('#4a3aa0', 4, 5, 8, 6); R('#4a3aa0', 5, 4, 6, 8); R('#8a7af0', 5, 5, 6, 6); R('#c8c0f8', 6, 6, 2, 1); },
  // bread dough outside the yeast cell, full of gas bubbles (some slowly swell and shrink)
  'U': (c, R, floor, h, t) => {
    R(h < .5 ? '#e8d4a4' : '#ecd9ac', 0, 0, 16, 16);
    const k = hash(h * 1e3 | 0, 7), x = 2 + (h * 97 | 0) % 9, y = 2 + (k * 89 | 0) % 9, g = h > .6 && !S.set.reduced ? Math.floor((t / 1400 + h * 7) % 3) : 1; // grows, then pops back
    R('#c8a468', x, y + 1, 3 + g, 2 + g); R('#c8a468', x + 1, y, 1 + g, 4 + g); R('#a8844a', x + 1, y + 1, 1 + g, 2 + g); R('#fff6dc', x + 1, y + 1, 1, 1);
    if (k > .55) { const x2 = (x + 7) % 12 + 1, y2 = (y + 6) % 11 + 2; R('#c8a468', x2, y2, 2, 2); R('#fff6dc', x2, y2, 1, 1); }
  },
  // one of a muscle fiber's many nuclei
  'N': (c, R, floor) => { floor(); R('#7a5ad0', 3, 4, 10, 8); R('#7a5ad0', 2, 5, 12, 6); R('#a890f0', 4, 5, 4, 2); R('#4a3090', 9, 8, 2, 2); },
  // hemoglobin, packed in: four subunits, each with its iron (gold) in the middle
  'Y': (c, R, floor, h) => { floor(); for (const [x, y] of [[2, 2], [9, 2], [2, 9], [9, 9]]) { R('#d8384e', x + 1, y, 3, 5); R('#d8384e', x, y + 1, 5, 3); R('#f07888', x + 1, y + 1, 1, 1); R('#ffd76a', x + 2, y + 2, 1, 1); } },
  'Q': (c, R, floor, h, t) => { floor(); R('#1a3c6e', 1, 1, 14, 14); R('#5ae8ff', 3, 3, 10, 10); if (!S.set.reduced) R('#ffffff', 4 + ((t / 200 | 0) % 8), 7, 2, 2); },
  /* the Gloom Machine: riveted gray hulk with blinking red lights; after its defeat it cools down to one green light */
  'M': (c, R, floor, h, t, th) => { const on = !S.flags.gloomDone, k = S.set.reduced ? 0 : (t / 280 | 0) % 3; R('#2a2a34', 0, 0, 16, 16); R('#4a4a58', 1, 1, 14, 14); R('#6a6a7a', 1, 1, 14, 2); R('#1a1a24', 1, 13, 14, 2); R('#8a8a96', 2, 4, 1, 1); R('#8a8a96', 13, 4, 1, 1); R('#8a8a96', 2, 11, 1, 1); R('#8a8a96', 13, 11, 1, 1); R('#3a3a46', 4, 6, 8, 5); if (on) { R(k === (h * 3 | 0) ? '#ff4d4d' : '#7a2020', 5, 7, 2, 2); R(k === ((h * 3 | 0) + 1) % 3 ? '#ffd23f' : '#6a5a20', 9, 7, 2, 2); if (!S.set.reduced && h > .6) R('rgba(160,160,180,.7)', 6 + k, 0, 4, 1); } else R('#4ac87a', 7, 8, 2, 2); },
  /* a mitochondrion (orange, folded inner membrane) in any cell */
  // a mitochondrion: the tiles join into one band with the outer membrane round the outside and folded inner
  // membranes (cristae) across it
  'h': (c, R, floor, h, t, th, tx, ty) => {
    floor();
    const col = ['#ff8a4a', '#ffc49c', '#c4552a'], b = organelle(R, 'h', tx, ty, col), across = !(b.l || b.r) || (b.u && b.d); // a vertical run folds sideways
    if (across) for (let k = 0; k < 3; k++) { const y = 3 + k * 5; if (k % 2) R(col[1], b.x1 - 9, y, 7, 1); else R(col[1], b.x0 + 2, y, 7, 1); }
    else for (let k = 0; k < 3; k++) { const x = 3 + k * 5; if (k % 2) R(col[1], x, b.y1 - 8, 1, 6); else R(col[1], x, b.y0 + 2, 1, 6); }
    if (S.flags.gloomDone || th !== 'mito') R('#fff2c0', 13, 4, 1, 1);
  },
  /* a plant cell's large central vacuole */
  'e': (c, R, floor, h, t) => { R('#3a86c8', 0, 0, 16, 16); R('#6ab4f0', (h * 10 | 0) + 1, 3, 3, 1); if (!S.set.reduced && (t / 500 | 0) % 2) R('#a8dcff', (h * 7 | 0) + 4, 10, 2, 1); },
  /* a bacterium's DNA in its nucleoid: no nucleus around it */
  'i': (c, R, floor, h, t) => { floor(); R('#ffd76a', 2, 3 + (h * 3 | 0), 12, 2); R('#ff9ad0', 3, 8, 10, 2); R('#ffd76a', 5, 12 - (h * 3 | 0), 8, 2); R('#ff9ad0', 2, 3, 2, 9); },
  'u': (c, R, floor, h, t, th) => { const T = THEMES[th]; R(h < .5 ? T.floor2 : T.floor, 0, 0, 16, 16); if (h > .6) R(T.line, (h * 9 | 0) + 2, (h * 13 | 0) % 12 + 2, 3, 3); },
};
