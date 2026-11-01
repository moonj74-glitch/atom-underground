/* ===================== ATOM UNDERGROUND — WORLD (maps, tiles, sprites) ===================== */
const TS = 16, VIEW = 15; // 16px tiles, 15x15 tile view (240x240 low-res)

const MAPS = {
  station: {
    name: 'Station Garden', theme: 'station',
    rows: [
      '################',
      '#ffff#....#ffff#',
      '#ffff#....#ffff#',
      '#..............#',
      '#..............#',
      '#.K..........B.#',
      '#..............#',
      '#......PP......#',
      '#......PP......#',
      '#..............#',
      '#......dd......#',
      '################',
    ],
    start: { x: 7, y: 9, dir: 'up' },
  },
  town: {
    name: 'Tag Town', theme: 'under',
    rows: [
      '################################',
      '#*.HHHHHH.*.#####.*....FFFFFFF*#',
      '#..HHHHHH...#####......FFFFFFF.#',
      '#..HHHHHH....###.......FFFFFFF.#',
      '#..HHHTHH..............FFFGFFF*#',
      '#...s..........................#',
      '#*.......,,,,,,.........s......#',
      '#........,,,,,,......w.........#',
      '#ggggggggg,,,,,......w.......*.#',
      '#gHHgggggg...........w.........#',
      '#gHHgggggg.s.........w....o....#',
      '#ggggggggg...........=.........#',
      '#ggggggHHg...*.......w.........#',
      '#ggggggHHg...........w.*.......#',
      '#ggggggggg........*..w.........#',
      '#....................w.......*.#',
      '#.............s.......,,,,,,,..#',
      '#.........*...........,,,,,,,..#',
      '#..............PP.....,,,,,,,..#',
      '#######.....c..PP..b..,,,,,,,..#',
      '#...k.#...............,,,,,,,.*#',
      '#.x...%..*............,,,,,,,..#',
      '#*...*#........................#',
      '################################',
    ],
    start: { x: 16, y: 20, dir: 'down' },
  },
};
const SOLID = new Set('#*%wHTFGscboxkfqKBd'.split(''));

/* signs: map -> "x,y" -> text */
const SIGNS = {
  station: { '7,10': 'Station door. Not today, Captain: the trouble is inside matter.', '8,10': 'Station door. Not today, Captain: the trouble is inside matter.' },
  town: {
    '4,5': () => S.flags.partyDone ? 'NEON’S THEATER. Every night: “A Noble Evening.” (Back by popular demand.)' : S.flags.partyAsk ? 'NEON’S THEATER. Tonight, in Tag Square: “A Noble Evening,” starring the Captain!' : 'NEON’S THEATER. Tonight: “A Noble Evening.” (Show canceled until further notice.)',
    '24,6': 'GRAYOUT CORP. OUTPOST. Keep out. Keep gray. Keep identical.',
    '14,16': 'Welcome to TAG TOWN. Everyone here wears a name tag. (Please wear your real one.)',
    '11,10': 'TAG SQUARE. Lost your name? Drab says you never had one. Drab is wrong.',
  },
};

/* ---------- pixel sprites (palette letters) ---------- */
const SPR = {
  personDown: [
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '...hhhhhhhhhh...',
    '...hhsssssshh...',
    '...hssessessh...',
    '...hsssssssssh..',
    '....ssssssss....',
    '....kkkkkkkk....',
    '...kkkkakkkkk...',
    '..skkkkkkkkkks..',
    '...kkkkkkkkkk...',
    '....pppppppp....',
    '....ppp..ppp....',
    '....ppp..ppp....',
    '....ooo..ooo....',
  ],
  personUp: [
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '...hhhhhhhhhh...',
    '...hhhhhhhhhh...',
    '...hhhhhhhhhh...',
    '...hhhhhhhhhh...',
    '....hhhhhhhh....',
    '....kkkkkkkk....',
    '...kkkkkkkkkk...',
    '..skkkkkkkkkks..',
    '...kkkkkkkkkk...',
    '....pppppppp....',
    '....ppp..ppp....',
    '....ppp..ppp....',
    '....ooo..ooo....',
  ],
  personSide: [
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '...hhhhhhhhhh...',
    '...hhhhssssss...',
    '...hhhhsssess...',
    '...hhhssssssss..',
    '.....ssssss.....',
    '.....kkkkkk.....',
    '....kkkkkkkk....',
    '....kkkkkskk....',
    '....kkkkkkkk....',
    '.....pppppp.....',
    '.....pp..pp.....',
    '.....pp..pp.....',
    '.....oo..ooo....',
  ],
  blob: [
    '................',
    '.....mmmmmm.....',
    '...mmllllllmm...',
    '..mllllllllllm..',
    '.mllllllllllllm.',
    '.mlleelllleellm.',
    'mmlleelllleellmm',
    'mmmllllllllllmmm',
    'mmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmm',
    '.mmmmmmmmmmmmmm.',
    '.mmmmmmmmmmmmmm.',
    '..mmmmmmmmmmmm..',
    '...dddddddddd...',
  ],
  villain: [
    '...aaaaaaaaaa...',
    '..abbbbbbbbbba..',
    '..abbbbbbbbbba..',
    '..abwwbbbbwwba..',
    '..abwkbbbbwkba..',
    '..abbbbbbbbbba..',
    '..abbbkkkkbbba..',
    '..abbbbbbbbbba..',
    '..aaaaaaaaaaaa..',
    '...cccccccccc...',
    '..cccccccccccc..',
    '..cc.cccccc.cc..',
    '..cc.cccccc.cc..',
    '....dd....dd....',
    '....dd....dd....',
    '...ddd....ddd...',
  ],
  fox: [
    '................',
    '..m..........m..',
    '..mm........mm..',
    '..mmmmmmmmmmmm..',
    '.mmmmmmmmmmmmmm.',
    '.mmmemmmmmmemmm.',
    '.mmmmmlllllmmmm.',
    '..mmmllllllmmm..',
    '...mmmmmmmmmm.tt',
    '...mmmmmmmmmmttt',
    '...mm.mm.mm.mtt.',
    '................',
  ],
};
function drawSprite(ctx, rows, x, y, pal, flip) {
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c]; if (ch === '.') continue;
      const col = pal[ch]; if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x + (flip ? row.length - 1 - c : c), y + r, 1, 1);
    }
  }
}

/* ---------- tile rendering ---------- */
function hash(x, y) { let h = (x * 374761393 + y * 668265263) ^ 0x5bd1e995; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
const THEMES = {
  station: { floor: '#2c3266', floor2: '#343b78', wall: '#141838', wallFace: '#232a5c', line: '#3e4688' },
  under:   { floor: '#4b3f84', floor2: '#55498f', wall: '#1c1438', wallFace: '#33275f', line: '#5d519a' },
};
function drawTile(ctx, ch, tx, ty, px, py, theme, t, below) {
  const T = THEMES[theme], h = hash(tx, ty);
  const R = (c, x, y, w, hh) => { ctx.fillStyle = c; ctx.fillRect(px + x, py + y, w, hh); };
  const floor = () => { R(h < .5 ? T.floor : T.floor2, 0, 0, 16, 16); if (h > .7) R(T.line, (h * 97 | 0) % 13 + 1, (h * 61 | 0) % 13 + 1, 2, 1); if (theme === 'station' || theme === 'garden') { R(T.line, 0, 15, 16, 1); R(T.line, 15, 0, 1, 16); } if (typeof fxFloor === 'function') fxFloor(R, theme, h, tx, ty); };
  if (typeof TILE_EXT !== 'undefined' && TILE_EXT[ch]) { TILE_EXT[ch](ctx, R, floor, h, t, theme, tx, ty); return; }
  switch (ch) {
    case '#': {
      R(T.wall, 0, 0, 16, 16);
      if (below && !SOLID.has(below)) {
        R(T.wallFace, 0, 8, 16, 8); R('rgba(255,255,255,.1)', 0, 8, 16, 1); R('#000000', 0, 15, 16, 1);
        const j = (tx % 2) * 8; R(T.wall, 0, 11, 16, 1); R(T.wall, (j + 4) % 16, 8, 1, 3); R(T.wall, (j + 12) % 16, 12, 1, 3); R(T.line, (j + 1) % 16, 9, 2, 1); if (h > .5) R(T.line, (j + 9) % 16, 13, 3, 1);
      }
      else { if (h > .6) R(T.wallFace, (h * 9 | 0), (h * 13 | 0) % 12, 3, 2); }
      break;
    }
    case '.': floor(); break;
    case ',': R('#2f6e63', 0, 0, 16, 16); for (let i = 0; i < 4; i++) R('#4fa38f', ((h * 131 * (i + 1)) | 0) % 15, ((h * 71 * (i + 2)) | 0) % 15, 1, 2);
      if (theme === 'under' && S.flags.bossDone && h > .45) { // Tag Town's colors came back: flowers in the grass
        const k = hash(tx * 13 + 5, ty * 7 + 1), fx = 2 + (k * 97 | 0) % 11, fy = 2 + (k * 61 | 0) % 11, col = ['#ff9ee8', '#ffd23f', '#78f0c6', '#c39bff'][(k * 4) | 0];
        R(col, fx + 1, fy, 1, 1); R(col, fx, fy + 1, 3, 1); R(col, fx + 1, fy + 2, 1, 1); R('#fff6c0', fx + 1, fy + 1, 1, 1); R('#4fa38f', fx + 1, fy + 3, 1, 2);
      }
      break;
    case 'g': R(S.flags.bossDone ? (h < .5 ? '#6b5bb0' : '#7a6ac0') : (h < .5 ? '#7d7d86' : '#868690'), 0, 0, 16, 16); R(S.flags.bossDone ? '#8c7ccc' : '#9a9aa3', (h * 11 | 0), (h * 7 | 0) + 4, 2, 1); break;
    case '*': case '%': {
      floor();
      const c1 = ch === '%' ? '#ff9ee8' : (h < .5 ? '#6fe8ff' : '#c39bff'), c2 = ch === '%' ? '#ffe1f8' : '#e9fbff';
      R(c1, 6, 3, 4, 10); R(c1, 3, 7, 3, 6); R(c1, 10, 6, 3, 7); R(c2, 7, 4, 1, 5); R(c2, 4, 8, 1, 3);
      if (ch === '%' && ((t / 400 | 0) % 3 === 0)) R('#ffffff', 11, 2, 2, 2);
      if (ch === '*' && theme === 'under' && +S.flags.qStamp === 3) { // the Tag Town painter's polka dots (side quest)
        const dots = ['#ff7fbf', '#ffd23f', '#78f0c6', '#ff9a5a']; R(dots[(h * 4) | 0], 7, 9, 2, 2); R(dots[((h * 4) | 0) + 1 & 3], 4, 10, 1, 1); R(dots[((h * 4) | 0) + 2 & 3], 11, 8, 1, 2); R(dots[((h * 4) | 0) + 3 & 3], 8, 5, 1, 1);
      }
      break;
    }
    case 'w': if (theme === 'pond') { // pond water around the paramecium, with its cilia waving out into it
        R('#2c5f72', 0, 0, 16, 16); const o = (t / 300 | 0) % 4; R('#3a7a8c', (o * 4 + (h * 8 | 0)) % 14, 6, 3, 1);
        const wall = (dx, dy) => cell(tx + dx, ty + dy) === 'W' || cell(tx + dx, ty + dy) === 'l', ph = k => S.set.reduced ? 0 : Math.round(Math.sin(t / 160 - (tx + ty) * .8 - k * .7) * 1.5);
        for (let k = 0; k < 4; k++) { const p = 2 + k * 4, w = ph(k); // each hair: a root on the cell, and a tip that sways
          if (wall(0, -1)) { R('#bfeee4', p, 0, 1, 3); R('#e8fffa', p + w, 3, 1, 2); }
          if (wall(0, 1)) { R('#bfeee4', p, 13, 1, 3); R('#e8fffa', p + w, 11, 1, 2); }
          if (wall(-1, 0)) { R('#bfeee4', 0, p, 3, 1); R('#e8fffa', 3, p + w, 2, 1); }
          if (wall(1, 0)) { R('#bfeee4', 13, p, 3, 1); R('#e8fffa', 11, p + w, 2, 1); } }
        break;
      } { R('#244f93', 0, 0, 16, 16); const o = (t / 300 | 0) % 4; R('#3a73c4', (o * 4 + (h * 8 | 0)) % 14, 4, 3, 1); R('#3a73c4', (o * 3 + 6) % 14, 11, 3, 1); break; }
    case '=': R('#7a4f2e', 0, 0, 16, 16); for (let i = 0; i < 4; i++) R('#5a3a20', 0, i * 4 + 3, 16, 1); R('#244f93', 0, 0, 1, 16); R('#244f93', 15, 0, 1, 16); break;
    case 'H': {
      const theater = theme === 'under' && ty <= 4 && tx >= 3 && tx <= 8;
      R(theater ? '#5a2d6b' : '#6b5a8f', 0, 0, 16, 16); R(theater ? '#4a2259' : '#5a4a7d', 0, 7, 16, 1);
      if (theater && ty === 1) { const lit = S.flags.theaterDone; R(lit ? '#ff6a2e' : '#3a1d45', 1, 5, 14, 5); if (lit && ((t / 300 | 0) % 2)) R('#ffd8bf', 2 + ((tx * 3) % 10), 7, 2, 1); }
      else if (h > .55) { R('#2a2246', 5, 3, 6, 3); R(S.flags.bossDone || theater ? '#ffcf6a' : '#3a335c', 6, 4, 4, 1); }
      break;
    }
    case 'T': R('#5a2d6b', 0, 0, 16, 16); R('#1d0f24', 3, 3, 10, 13); R(S.flags.theaterDone ? '#ff8a4a' : '#40204d', 4, 4, 8, 2); break;
    case 'F': {
      const done = S.flags.bossDone;
      R(done ? '#8a5a3a' : '#5d5d68', 0, 0, 16, 16); R(done ? '#a8744e' : '#72727e', 0, 0, 16, 1);
      R(done ? '#6e4428' : '#4b4b55', 0, 8, 16, 1); R(done ? '#ffcf6a' : '#3b3b44', 3, 3, 2, 2); R(done ? '#ffcf6a' : '#3b3b44', 11, 11, 2, 2);
      break;
    }
    case 'G': {
      const done = S.flags.bossDone;
      R(done ? '#2a1a10' : '#4b4b55', 0, 0, 16, 16);
      if (!done) for (let i = 0; i < 4; i++) R(i % 2 ? '#ffd23f' : '#2a2a30', 0, 2 + i * 3, 16, 2);
      else { R('#ffcf6a', 3, 4, 10, 2); }
      break;
    }
    case 's': floor(); R('#6b4528', 7, 8, 2, 8); R('#a8744e', 2, 2, 12, 7); R('#5a3a20', 3, 4, 10, 1); R('#5a3a20', 3, 6, 7, 1); break;
    case 'c': {
      floor(); R('#5a3a20', 2, 11, 12, 3); R('#7a4f2e', 4, 10, 8, 2);
      const f = (t / 120 | 0) % 3; R('#ff7a2e', 5, 3 + f, 6, 8 - f); R('#ffd23f', 7, 6 + f, 3, 4 - (f > 1 ? 1 : 0)); break;
    }
    case 'b': floor(); R('#3d4a7a', 1, 3, 14, 12); R('#6fe8ff', 3, 5, 10, 5); R('#ffd23f', 4, 12, 2, 2); R('#ff7fbf', 8, 12, 2, 2); if ((t / 500 | 0) % 2) R('#ffffff', 4, 6, 3, 1); break;
    case 'o': floor(); R('#7d7d86', 1, 4, 14, 11); R(S.flags.oxygenDone ? '#3a8fe0' : '#2a2a30', 3, 6, 10, 7); R('#9a9aa3', 1, 4, 14, 2); break;
    case 'x': {
      R('#1a3c6e', 0, 0, 16, 16); R('#2a6cc4', 2, 2, 12, 12); R('#6fe8ff', 4, 4, 8, 8);
      const s = (t / 250 | 0) % 4; R('#ffffff', 4 + s * 2, 5 + (s % 2) * 3, 1, 1); R('#ff9ee8', 10 - s, 9, 1, 1); break;
    }
    case 'k': floor(); { const open = S.flags.chestOpen; R('#7a4f2e', 2, open ? 8 : 6, 12, open ? 7 : 9); R('#ffd23f', 7, open ? 9 : 9, 2, 2); if (open) R('#3a2510', 2, 6, 12, 2); else R('#5a3a20', 2, 9, 12, 1); } break;
    case 'P': R(theme === 'station' ? '#2c3266' : T.floor, 0, 0, 16, 16); R('#78f0c6', 1, 1, 14, 14); R('#2c3266', 3, 3, 10, 10); if ((t / 300 | 0) % 2) R('#c9fff0', 6, 6, 4, 4); break;
    case 'f': case 'q': {
      const gray = !S.flags.finaleDone;
      R('#5a3a20', 0, 0, 16, 16); R('#6b4528', 0, 0, 16, 2);
      const cols = gray ? ['#8a8a92', '#a0a0a8', '#6f6f78'] : ['#ff7fbf', '#ffd23f', '#78f0c6'];
      R(gray ? '#6f6f78' : '#3a9a5a', 2, 6, 12, 8); R(cols[(tx + ty) % 3], 3 + (h * 6 | 0), 3, 3, 3); R(cols[(tx + ty + 1) % 3], 9 - (h * 3 | 0), 7, 3, 3);
      break;
    }
    case 'K': case 'B': floor(); R('#3d4a7a', 1, 2, 14, 13); R(ch === 'K' ? '#ffd76a' : '#6fe8ff', 3, 4, 10, 6); R('#1a1f40', 3, 11, 10, 2); if ((t / 400 | 0) % 2) R('#ffffff', 4 + (h * 6 | 0), 6, 2, 1); break;
    case 'd': R('#141838', 0, 0, 16, 16); R('#3e4688', 2, 2, 12, 14); R('#78f0c6', 7, 8, 2, 2); break;
    default: floor();
  }
}
