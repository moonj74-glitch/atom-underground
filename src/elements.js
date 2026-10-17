/* ===================== ATOM UNDERGROUND — ELEMENTS (categories, looks, Dex facts) ===================== */
/* Category groupings follow the common classroom periodic table. Elements 104 and up are too short-lived
   to study in bulk, so their category is the column they sit in, and their chemistry is labeled "predicted". */
const CATS = {
  alkali: { name: 'Alkali metal', pix: ['#9b6bff', '#e6dcff'], pattern: 'dart' },
  alkaline: { name: 'Alkaline earth metal', pix: ['#ff9a5c', '#ffe2cc'], pattern: 'bubbles' },
  transition: { name: 'Transition metal', pix: ['#8fa6c8', '#e2ebf7'], pattern: 'stamp' },
  post: { name: 'Post-transition metal', pix: ['#7fb3a8', '#d9f2ec'], pattern: 'beams' },
  metalloid: { name: 'Metalloid', pix: ['#b8a36a', '#f2e9cc'], pattern: 'flicker' },
  nonmetal: { name: 'Nonmetal', pix: ['#5fd0a0', '#d6fff0'], pattern: 'sparks' },
  halogen: { name: 'Halogen', pix: ['#c6e05a', '#f6ffd2'], pattern: 'reach' },
  noble: { name: 'Noble gas', pix: ['#ff7ab8', '#ffe0ef'], pattern: 'spot' },
  lanthanide: { name: 'Lanthanide', pix: ['#5ec8e8', '#dcf6ff'], pattern: 'orbit' },
  actinide: { name: 'Actinide', pix: ['#e86a6a', '#ffdada'], pattern: 'orbit' },
};
function elCat(n) {
  if ([3, 11, 19, 37, 55, 87].includes(n)) return 'alkali';
  if ([4, 12, 20, 38, 56, 88].includes(n)) return 'alkaline';
  if ([2, 10, 18, 36, 54, 86, 118].includes(n)) return 'noble';
  if ([9, 17, 35, 53, 85, 117].includes(n)) return 'halogen';
  if ([5, 14, 32, 33, 51, 52].includes(n)) return 'metalloid';
  if ([1, 6, 7, 8, 15, 16, 34].includes(n)) return 'nonmetal';
  if (n >= 57 && n <= 71) return 'lanthanide';
  if (n >= 89 && n <= 103) return 'actinide';
  if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(n)) return 'post';
  return 'transition';
}
TABLE.forEach(e => { e.cat = elCat(e.n); });
/* made in laboratories (or present in nature only in tiny traces); shown as lab records / holograms */
const SYNTHETIC = n => n === 43 || n === 61 || n >= 93;
function catPix(sym) { return CATS[BYSYM[sym].cat].pix; }
function elSpec(sym) {
  const F = FRIENDS[sym]; if (F) return F.spec;
  const e = BYSYM[sym], c = CATS[e.cat];
  const feat = { alkali: ['spiral'], alkaline: ['sparkle'], transition: ['metal'], post: ['metal'], metalloid: ['grid'], nonmetal: ['bubbles'], halogen: ['swirl'], noble: ['halo'], lanthanide: ['orbit'], actinide: ['rays'] }[e.cat];
  const shape = ['round', 'tall', 'wide', 'small', 'big'][e.n % 5];
  return { shape, body: c.pix, eyes: ['happy', 'big', 'star', 'sleepy', 'lash'][e.n % 5], mouth: ['smile', 'o', 'w', 'open', 'flat'][(e.n >> 1) % 5], f: [...feat, 'label', ...(SYNTHETIC(e.n) ? ['ghost'] : [])], label: e.sym };
}
/* name, symbol, number, a short fact and the look for any element friend */
function friendInfo(sym) {
  const F = FRIENDS[sym], e = BYSYM[sym], D = (typeof ELFACTS !== 'undefined' && ELFACTS[sym]) || null;
  return { sym, name: e.name, n: e.n, fact: F ? F.fact : D ? D.fact : `${e.name} has atomic number ${e.n}.`, spec: elSpec(sym), cat: e.cat };
}
