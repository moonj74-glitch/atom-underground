/* ===================== ATOM UNDERGROUND — COLLECTING (discovery spots, lab records, events, outfits) ===================== */
/* Rarity here is a game setting chosen for fun. It is not a measurement of how common an element is in nature;
   the Dex says so on every entry. */
const STORY_FRIENDS = ['H', 'C', 'O', 'Ne', 'Na', 'Cl', 'He', 'Ar', 'Ga', 'Mg', 'Cu', 'Fe', 'N', 'S', 'Ca', 'Pt', 'P', 'K'];
const POOLS = {
  pass: { common: ['Li', 'Be', 'B', 'F', 'Br', 'Sr', 'Ba', 'Sc'], rare: ['Rb', 'Cs', 'Kr', 'Xe', 'I', 'Y'], ultra: ['Fr'] },
  mines: { common: ['Pb', 'Bi', 'Tl', 'Th', 'U', 'Zr'], rare: ['Ra', 'Rn', 'Ac', 'Pa', 'Po'], ultra: ['At', 'Tc', 'Pm'] },
  market: { common: ['Al', 'Si', 'Ti', 'Zn', 'Ni', 'Sn', 'Cr', 'Mn', 'Co'], rare: ['Ag', 'W', 'Mo', 'V', 'Ge', 'Sb', 'In', 'Te'], ultra: ['Au', 'Ir', 'Os', 'Re'] },
  factory: { common: ['Nd', 'La', 'Ce', 'Gd', 'Er', 'Nb', 'Ta'], rare: ['Pr', 'Sm', 'Eu', 'Tb', 'Dy', 'Ho', 'Yb', 'Hf'], ultra: ['Tm', 'Lu', 'Ru', 'Rh', 'Pd'] },
  marsh: { common: ['Li', 'B', 'Br', 'I', 'Sr'], rare: ['As', 'Cd', 'Se'], ultra: ['Hg'] },
  works: { common: ['Ni', 'Co', 'Mn', 'V', 'Cr'], rare: ['Pd', 'Rh', 'Ru', 'Mo'], ultra: ['Re', 'Os'] },
  springs: { common: ['Be', 'Sr', 'Ba', 'Zn', 'F'], rare: ['Ge', 'Sb', 'Te', 'Se'], ultra: ['Rn'] },
  refinery: { common: ['Pb', 'Sn', 'Zn', 'Ti', 'Al'], rare: ['Hg', 'Cd', 'As', 'Tl'], ultra: ['Ir', 'Au'] },
  gate: { common: ['Si', 'B', 'F', 'Li'], rare: ['Se', 'I', 'Br'], ultra: ['Kr'] },
  membrane: { common: ['Zn', 'Mn', 'Cu', 'Co'], rare: ['Mo', 'Se', 'I', 'Cr'], ultra: ['V', 'Ni'] },
  nucleus: { common: ['Zn', 'Mn', 'Cu', 'Co'], rare: ['Mo', 'Se', 'I'], ultra: ['W'] },
  mito: { common: ['Zn', 'Mn', 'Cu', 'Co', 'Se'], rare: ['Mo', 'I', 'Cr'], ultra: ['V'] },
  plant: { common: ['B', 'Mn', 'Zn', 'Mo', 'Cu'], rare: ['Ni', 'Co', 'Se', 'Si'], ultra: ['Ge'] },
  bact: { common: ['Ni', 'Co', 'Mo', 'Se', 'Zn'], rare: ['W', 'V', 'Cd', 'As'], ultra: ['Hg'] },
};
const TIER_ODDS = { ultra: .04, rare: .2 }; // rest common; tuned in playtests, not promised
const TIER_NAMES = { common: 'Common find', rare: 'Rare find', ultra: 'Ultra-rare find' };
/* lab records: elements made in laboratories (Np and Pu also exist in tiny natural traces) */
const LAB_RECORDS = TABLE.filter(e => e.n >= 93).map(e => e.sym);

function rollWild(area) {
  const P = POOLS[area], r = rnd();
  const tier = r < TIER_ODDS.ultra ? 'ultra' : r < TIER_ODDS.ultra + TIER_ODDS.rare ? 'rare' : 'common';
  const list = P[tier];
  return { sym: list[(rnd() * list.length) | 0], tier };
}

/* ---------- event-only finds (calendar windows, device date) ---------- */
const EVENTS = [
  { id: 'moleday', name: 'Mole Day', month: 10, from: 22, to: 24, sym: 'C', note: 'Mole Day (23 October) celebrates the mole, chemistry’s counting unit: about 6.022 × 10²³ particles.' },
  { id: 'tableday', name: 'Periodic Table Day', month: 2, from: 6, to: 8, sym: 'Ga', note: 'National Periodic Table Day in the US is 7 February.' },
  { id: 'scienceday', name: 'Women and Girls in Science Day', month: 2, from: 10, to: 12, sym: 'Ra', note: 'The United Nations’ International Day of Women and Girls in Science is 11 February.' },
  { id: 'earthday', name: 'Earth Day', month: 4, from: 21, to: 23, sym: 'O', note: 'Earth Day is 22 April.' },
];
EVENTS.forEach(ev => { EVENT_FINDS[ev.id] = { name: `${ev.name} ${BYSYM[ev.sym].name}`, sym: ev.sym, event: ev.name }; });
function activeEvent() { const d = today(), m = d.getMonth() + 1, day = d.getDate(); return EVENTS.find(ev => ev.month === m && day >= ev.from && day <= ev.to) || null; }

/* ---------- discovery spots: sparkles on the map that start a short wild encounter ---------- */
function wildSpot(area, x, y) { return { id: 'wild' + x + '_' + y, x, y, spr: 'spark', solid: true, event: !!activeEvent(), talk: () => startWild(area) }; }
function startWild(area) {
  const ev = activeEvent();
  if (ev && !S.events.includes(ev.id)) return startEventVisitor(ev);
  const { sym, tier } = rollWild(area);
  startEncounter('wild', wildDef(sym, tier));
}
function wildDef(sym, tier) {
  const e = BYSYM[sym], cat = CATS[e.cat];
  const know = () => ENC.data.id;
  return {
    k: sym, music: 'battle', pattern: cat.pattern, col: cat.pix[0],
    custom: {
      name: () => know() ? `${e.name} • ${TIER_NAMES[tier]}` : `A wild squish • ${TIER_NAMES[tier]}`,
      art: () => { const sq = squish({ id: 'el', ...elSpec(sym), label: know() ? sym : '?' }); return sq; },
      start: () => encChoose(`A ${cat.name.toLowerCase()} squish pops out of the sparkle! <span class="tiny muted">(${TIER_NAMES[tier]}. Rarity is a game setting, not how common ${know() ? e.name : 'this element'} is in nature.)</span>`),
      command: c => {
        if (c === 'scan') { SFX.scan(); ENC.scanned = true; return encResult(`<b>SCAN</b><br>Scanner reads <b>${e.n} protons</b>. Family: ${cat.name.toLowerCase()}.`, 'dodge'); }
        if (c === 'act') return encSub([
          { label: 'Check the element table', fn: () => openIdentify(e.n, n => {
            if (n === e.n) { SFX.ok(); ENC.data.id = true; $('#encArt').innerHTML = squish({ id: 'el', ...elSpec(sym) }); $('#encName').textContent = `${e.name} • ${TIER_NAMES[tier]}`; return encResult(`<b>${e.name} (${sym})!</b> Atomic number ${e.n}. It likes being called by its real name.`, () => wildWin(sym)); }
            SFX.no(); encResult(`That’s ${TABLE[n - 1].name}, number ${n}. ${ENC.scanned ? `The scanner reads ${e.n}.` : 'SCAN first to get the proton count.'}`, 'dodge');
          }) },
          { label: 'Wave hello', fn: () => { SFX.blip(); encResult('It waves back… then waits. It wants you to know who it really is.', 'dodge'); } }]);
        if (c === 'kit') return encSub(S.items.map(i => ({ label: ITEMS[i].name, fn: () => encResult(i === 'scanner' ? 'Use SCAN to point the Proton Scanner at it.' : `${ITEMS[i].name}: not needed here.`, 'dodge') })));
        if (c === 'build') { SFX.no(); return encResult('Nothing to build here.', null); }
        if (c === 'mom') return encHint(['Every element has its own proton count.', 'SCAN it, then ACT → Check the element table.', `It has ${e.n} protons. Find number ${e.n} on the table: ${e.sym}, ${e.name}.`]);
      },
    },
  };
}
function wildWin(sym) {
  const had = !!S.friends[sym];
  if (had) { S.tokens += 2; updateHud(); saveGame(); return endEncounter(() => say([[sym, `Hi again! I’m already in your Dex. Here, have 2 Discovery Tokens for saying hi.`]])); }
  const first = grantFriend(sym); updateHud(); saveGame(); // saved before any card is shown
  endEncounter(() => openJoin(sym, first && S.friends[sym].shiny, () => { buildEnts(); updateObjective(); }));
}
function startEventVisitor(ev) {
  const e = BYSYM[ev.sym];
  say([['sign', `It’s ${ev.name}! A special visitor squish is here today only.`], [ev.sym, `Happy ${ev.name}! I’m ${e.name}, dressed up for the occasion.`], ['mom', ev.note]], () => {
    if (!S.events.includes(ev.id)) S.events.push(ev.id);
    S.tokens += 5; updateHud(); saveGame();
    toast(`Event find: ${EVENT_FINDS[ev.id].name}! (+5 Discovery Tokens)`, 3600);
    buildEnts();
  });
}

/* ---------- Hologram Lab: records of elements made in laboratories ---------- */
function hologramLab() {
  const first = !S.lums.includes('meitner');
  const intro = first ? [
    ['sign', 'The Hologram Lab. Glowing records line the walls: elements that scientists made with nuclear reactions, in reactors and particle accelerators.'],
    ['mom', 'Changing a nucleus takes a nuclear process, like a particle accelerator or a reactor. Chemistry and the Bond Bench can’t do it.'],
    ['mom', 'Each isotope has its own half-life. For the very heaviest elements, even the longest-lasting known isotopes break down within minutes or less, and only a few atoms have been made, so the lab keeps holograms. Some of their properties are only predictions.']] : [];
  const open = () => {
    const have = LAB_RECORDS.filter(s => S.friends[s]).length;
    const p = openPanel(`${X}<div class="eyebrow">Hologram Lab</div><h2>Lab record printer</h2>
      <p>Print a hologram record of an element made in a laboratory. Each print costs 5 Discovery Tokens. You might get one you already have.</p>
      <p class="muted">${have} of ${LAB_RECORDS.length} lab records collected. You have ${S.tokens} tokens.</p>
      <div class="row"><button class="btn" data-k="print" ${S.tokens < 5 ? 'disabled' : ''}>Print a record (5 tokens)</button></div><p class="fb" aria-live="polite"></p>
      <p class="tiny muted">Holograms are records, not real atoms. A shiny hologram is just a rare color, not a different isotope.</p>`, 'lesson', null);
    $('[data-k=print]', p).onclick = () => {
      if (S.tokens < 5) return;
      S.tokens -= 5;
      const sym = LAB_RECORDS[(rnd() * LAB_RECORDS.length) | 0];
      if (S.friends[sym]) { S.tokens += 2; updateHud(); saveGame(); $('.fb', p).textContent = `${BYSYM[sym].name} again. The printer refunds 2 tokens.`; return; }
      const firstF = grantFriend(sym, 0); updateHud(); saveGame(); // a bought record doesn't also pay the new-friend bonus
      closePanel(true); openJoin(sym, firstF && S.friends[sym].shiny, () => open());
    };
  };
  if (first) say(intro, () => grant({ lums: ['meitner'] }, open)); else open();
}

/* ---------- outfits: optional cosmetics bought with Discovery Tokens ---------- */
Object.assign(OUTFITS, {
  goggles: { name: 'Lab goggles', cost: 20 },
  partyhat: { name: 'Party hat', cost: 30 },
  scarf: { name: 'Star scarf', cost: 40 },
  crown: { name: 'Crystal crown', cost: 60 },
  labcoat: { name: 'Lab coat', cost: 80 },
  tophat: { name: 'Top hat', cost: 90 },
  cape: { name: 'Star cape', cost: 120 },
  helmet: { name: 'Space helmet (a Squish Cosmos classic)', cost: 150 },
});
function outfitShop() {
  const p = openPanel(`${X}<div class="eyebrow">Bro’s workshop</div><h2>Outfits</h2><p>Optional looks for your Captain. Outfits are just for fun: they don’t change the game.</p>
    <p class="muted">You have ${S.tokens} Discovery Tokens.</p>
    <div class="opts">${Object.entries(OUTFITS).map(([id, o]) => { const own = S.cos.includes(id), on = S.wear === id; return `<button class="opt" data-id="${id}">${o.name}<small>${on ? 'Wearing • tap to take off' : own ? 'Owned • tap to wear' : `${o.cost} tokens`}</small></button>`; }).join('')}</div>`, 'lesson', null);
  $$('.opt', p).forEach(b => b.onclick = () => {
    const id = b.dataset.id, o = OUTFITS[id];
    if (S.cos.includes(id)) { S.wear = S.wear === id ? null : id; saveGame(); SFX.blip(); closePanel(true); return outfitShop(); }
    if (S.tokens < o.cost) { SFX.no(); toast(`You need ${o.cost} tokens for the ${o.name.toLowerCase()}.`); return; }
    S.tokens -= o.cost; S.cos.push(id); S.wear = id; updateHud(); saveGame(); SFX.join(); closePanel(true); outfitShop();
  });
}
function drawOutfit(x, y, bob) {
  const w = S.wear; if (!w || P.dir === 'up' && w === 'goggles') return;
  const c = lctx;
  if (w === 'goggles') { c.fillStyle = '#78f0c6'; c.fillRect(x + 4, y + 4 + bob, 8, 2); c.fillStyle = '#1b1030'; c.fillRect(x + 7, y + 4 + bob, 2, 2); }
  if (w === 'partyhat') { c.fillStyle = '#ff7ab8'; c.fillRect(x + 7, y - 3 + bob, 2, 2); c.fillRect(x + 6, y - 1 + bob, 4, 2); c.fillStyle = '#ffd23f'; c.fillRect(x + 7, y - 4 + bob, 2, 1); }
  if (w === 'scarf') { c.fillStyle = '#ffd23f'; c.fillRect(x + 4, y + 8 + bob, 8, 2); c.fillRect(x + 10, y + 9 + bob, 2, 3); }
  const side = P.dir === 'left' || P.dir === 'right', back = P.dir === 'up', fl = P.dir === 'left', X = (rx, wd) => fl ? x + 16 - rx - wd : x + rx;
  if (w === 'labcoat') { c.fillStyle = '#f4f6fb'; if (back) c.fillRect(x + 4, y + 8 + bob, 8, 5); else if (side) { c.fillRect(X(4, 3), y + 8 + bob, 3, 5); c.fillRect(X(4, 6), y + 12 + bob, 6, 1); } else { c.fillRect(x + 3, y + 8 + bob, 3, 5); c.fillRect(x + 10, y + 8 + bob, 3, 5); c.fillStyle = '#c8cfe0'; c.fillRect(x + 6, y + 8 + bob, 1, 2); c.fillRect(x + 9, y + 8 + bob, 1, 2); } }
  if (w === 'tophat') { c.fillStyle = '#1b1030'; c.fillRect(x + 3, y + 1 + bob, 10, 1); c.fillRect(x + 5, y - 4 + bob, 6, 5); c.fillStyle = '#ff7ab8'; c.fillRect(x + 5, y - 1 + bob, 6, 1); }
  if (w === 'cape') { c.fillStyle = '#5a3bb0'; if (back) { c.fillRect(x + 3, y + 8 + bob, 10, 6); c.fillStyle = '#ffd23f'; c.fillRect(x + 7, y + 10 + bob, 2, 2); } else if (side) { c.fillRect(X(2, 3), y + 8 + bob, 3, 6); c.fillStyle = '#ffd23f'; c.fillRect(X(3, 1), y + 11 + bob, 1, 1); } else { c.fillRect(x + 2, y + 8 + bob, 1, 6); c.fillRect(x + 13, y + 8 + bob, 1, 6); c.fillStyle = '#ffd23f'; c.fillRect(x + 7, y + 8 + bob, 2, 1); } }
  if (w === 'helmet') { c.fillStyle = 'rgba(160,230,255,.85)'; c.fillRect(x + 4, y - 1 + bob, 8, 1); c.fillRect(x + 2, y + 1 + bob, 1, 7); c.fillRect(x + 13, y + 1 + bob, 1, 7); c.fillRect(x + 3, y + bob, 1, 1); c.fillRect(x + 12, y + bob, 1, 1); c.fillRect(x + 3, y + 8 + bob, 10, 1); c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(x + 4, y + 1 + bob, 1, 2); }
  if (w === 'crown') { c.fillStyle = '#9fe8ff'; c.fillRect(x + 4, y - 1 + bob, 8, 2); c.fillRect(x + 4, y - 3 + bob, 2, 2); c.fillRect(x + 7, y - 4 + bob, 2, 3); c.fillRect(x + 10, y - 3 + bob, 2, 2); }
}

/* ---------- family badges: every element of one family on the table found (cosmetic; pitch: "finish a family set") ----------
   A family badge follows from the elements already met, so it is added in the same save as the friend that completes
   it, and added on load to any game that already has a complete family. */
const FAM_NAMES = { alkali: 'Alkali metals', alkaline: 'Alkaline earth metals', transition: 'Transition metals', post: 'Post-transition metals', metalloid: 'Metalloids', nonmetal: 'Nonmetals', halogen: 'Halogens', noble: 'Noble gases', lanthanide: 'Lanthanides', actinide: 'Actinides' };
Object.keys(CATS).forEach(c => { BADGES['fam-' + c] = { icon: '⬢', name: `${FAM_NAMES[c]}: the whole family`, fam: c }; });
const famMembers = c => TABLE.filter(e => e.cat === c).map(e => e.sym);
function famProgress(c) { const m = famMembers(c); return { have: m.filter(k => S.friends[k]).length, of: m.length }; }
/* state only (the caller saves): adds the badge for every family now complete */
function familyCheck() {
  const out = [];
  for (const c of Object.keys(CATS)) { const id = 'fam-' + c, p = famProgress(c); if (p.have === p.of && !S.cos.includes(id)) { S.cos.push(id); out.push(id); } }
  return out;
}
/* badges earned in this game session, shown after the new-friend card that completed them */
let FAM_NEWS = [];
function famNote(ids) { if (ids.length) FAM_NEWS.push(...ids.map(id => ({ id, gen: ACT_GEN }))); }
function famAnnounce(after) {
  const n = FAM_NEWS.shift();
  if (!n) { if (after) after(); return; }
  if (n.gen !== ACT_GEN || !S.cos.includes(n.id)) return famAnnounce(after);
  const c = BADGES[n.id].fam, els = famMembers(c).map(k => BYSYM[k]);
  SFX.shiny();
  const p = openPanel(`<div class="join famjoin"><div class="eyebrow">Family badge</div><div class="reveal">${fxBurst(22)}<span class="fambadge" aria-hidden="true">⬢</span></div>
    <h2>${esc(FAM_NAMES[c])}: the whole family!</h2>
    <p>You’ve met every one of the ${els.length} ${esc(FAM_NAMES[c].toLowerCase())} on the periodic table.</p>
    <div class="famrow">${els.map(e => `<span><b>${e.sym}</b><i>${e.n}</i></span>`).join('')}</div>
    <p class="tiny muted">A family badge is a collection reward. It doesn’t change the story.</p>
    <div class="row c"><button class="btn" data-k="ok">Brilliant!</button></div></div>`, 'joincard', null);
  if (S.set.narr) speakText(`Family badge! ${FAM_NAMES[c]}: the whole family.`);
  $('[data-k=ok]', p).onclick = () => { closePanel(true); famAnnounce(after); };
  onA = () => $('[data-k=ok]', p).click();
}
/* the Journal's badge list: earned badges, then how far along each family is */
function badgesHtml() {
  const mine = S.cos.filter(id => BADGES[id]);
  const fams = Object.keys(CATS).map(c => { const p = famProgress(c), done = S.cos.includes('fam-' + c); return `<li class="${done ? 'done' : ''}"><b>${done ? '⬢' : '⬡'} ${esc(FAM_NAMES[c])}</b> <span class="muted">${p.have} of ${p.of}</span></li>`; }).join('');
  return `<h3>Badges</h3>${mine.length ? `<ul class="plain badges">${mine.map(id => `<li><span class="bi">${BADGES[id].icon}</span> ${esc(BADGES[id].name)}</li>`).join('')}</ul>` : '<p class="muted">No badges yet.</p>'}
    <h3>Element families</h3><p class="tiny muted">Meet every element in a family to earn its badge.</p><ul class="plain fams">${fams}</ul>`;
}

/* ---------- element quiz: optional practice from the Dex (pitch: "optional quizzes may offer extra practice") ----------
   Ten questions about elements you've met: symbol ↔ name, proton count, and family. Only facts the game already shows
   (the table's names, symbols and numbers, and its family groups). A perfect score earns a badge; the best score is kept.
   Questions are picked with Math.random, not rnd(), so a quiz never shifts the seeded luck the tests rely on. */
BADGES.quiz = { icon: '✔', name: 'Element quiz: 10 out of 10' };
function quizQuestions(n) {
  const R = Math.random, pick = a => a[(R() * a.length) | 0];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const met = Object.keys(S.friends).map(k => BYSYM[k]).filter(Boolean), pool = met.length >= 4 ? met : TABLE.slice(0, 20);
  const wrong = (right, gen) => { const out = new Set(); for (let g = 0; out.size < 3 && g < 200; g++) { const w = gen(); if (w !== right) out.add(w); } return [...out]; };
  const qs = [], used = new Set();
  for (let i = 0; i < n; i++) {
    let e, type, key, g = 0;
    do { e = pick(pool); type = (i + g) % 4; key = e.sym + type; g++; } while (used.has(key) && g < 40);
    used.add(key);
    let q, a, opts;
    if (type === 0) { q = `Which element has the symbol ${e.sym}?`; a = e.name; opts = wrong(a, () => pick(R() < .6 ? pool : TABLE).name); }
    else if (type === 1) { q = `How many protons does every ${e.name.toLowerCase()} atom have?`; a = String(e.n); opts = wrong(a, () => String(Math.max(1, Math.min(118, e.n + pick([-6, -4, -2, -1, 1, 2, 4, 6]))))); }
    else if (type === 2) { q = `Which family is ${e.name} in on the periodic table?`; a = CATS[e.cat].name; opts = wrong(a, () => CATS[pick(Object.keys(CATS))].name); }
    else { q = `What is the symbol for ${e.name}?`; a = e.sym; const same = TABLE.filter(x => x.sym[0] === e.sym[0] && x.sym !== e.sym); opts = wrong(a, () => pick(same.length >= 3 && R() < .7 ? same : TABLE).sym); }
    qs.push({ q, a, opts: shuffle([a, ...opts]), type, e });
  }
  return qs;
}
function openQuiz(back) {
  const qs = quizQuestions(10); let i = 0, score = 0;
  const p = openPanel(`${X}<div class="quiz"></div>`, 'lesson', null), box = $('.quiz', p);
  const show = () => {
    const Q = qs[i];
    box.innerHTML = `<div class="eyebrow">Element quiz • ${i + 1} of ${qs.length} • score ${score}</div><h2>${esc(Q.q)}</h2>
      <div class="opts">${Q.opts.map((o, k) => `<button class="opt" data-o="${k}">${esc(o)}</button>`).join('')}</div>
      <p class="fb" aria-live="polite"></p><div class="row c"><button class="btn" data-k="next" hidden>${i + 1 < qs.length ? 'Next question' : 'See my score'}</button></div>`;
    if (S.set.narr) speakText(Q.q);
    $$('.opt', box).forEach(b => b.onclick = () => {
      const pickd = Q.opts[+b.dataset.o], ok = pickd === Q.a;
      $$('.opt', box).forEach(x => { x.disabled = true; if (Q.opts[+x.dataset.o] === Q.a) x.classList.add('right'); });
      if (ok) { score++; SFX.ok(); } else { SFX.no(); b.classList.add('wrong'); }
      $('.fb', box).innerHTML = ok ? '<span class="good">Right!</span>' : `Not quite: ${esc(Q.type === 1 ? `${Q.e.name} has ${Q.a} protons (its atomic number).` : Q.type === 2 ? `${Q.e.name} is ${/^[AEIOU]/.test(Q.a) ? 'an' : 'a'} ${Q.a.toLowerCase()}.` : Q.type === 0 ? `${Q.e.sym} is ${Q.a}.` : `${Q.e.name} is ${Q.a}.`)}`;
      const nb = $('[data-k=next]', box); nb.hidden = false; nb.focus({ preventScroll: true });
      nb.onclick = () => { i++; if (i < qs.length) show(); else end(); };
    });
  };
  const end = () => {
    const best = Math.max(score, +S.flags.quizBest || 0), perfect = score === qs.length;
    box.innerHTML = `<div class="eyebrow">Element quiz</div><h2>${score} of ${qs.length}${perfect ? '!' : ''}</h2>
      <p>${perfect ? 'A perfect round!' : score >= 7 ? 'Great work. A few more friends and you’ll know them all.' : 'Every round is practice. The Dex has every answer.'} Your best: ${best} of ${qs.length}.</p>
      <div class="row c"><button class="btn ghost" data-k="again">Another round</button><button class="btn" data-k="done">Back to the Dex</button></div>`;
    $('[data-k=again]', box).onclick = () => { closePanel(true); openQuiz(back); };
    $('[data-k=done]', box).onclick = () => { closePanel(true); if (back) back(); };
    if (perfect && !S.cos.includes('quiz')) { S.flags.quizBest = best; grant({ cos: ['quiz'] }); }
    else if (best !== (+S.flags.quizBest || 0)) { S.flags.quizBest = best; saveGame(); }
  };
  show();
}
