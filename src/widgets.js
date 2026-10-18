/* ===================== ATOM UNDERGROUND — ACTIVITY WIDGETS ===================== */
/* Every field activity uses the same pattern from the pitch: a short "Show me" demonstration or
   "Let me try" (skip straight to doing it), mistakes explain what didn't fit, and Mom's radio help
   steps from a nudge to a demonstration to a worked example. Closing an activity changes nothing. */

function hintButton(hints) {
  let lv = 0;
  return { html: '<button class="btn ghost" data-k="hint">Ask Mom</button>', wire: (root, fb) => { const b = $('[data-k=hint]', root); if (b) b.onclick = () => { const i = Math.min(lv++, hints.length - 1), lab = ['A little nudge', 'Show me what to try', 'Walk me through it'][Math.min(i, 2)]; fb.innerHTML = `<b>Mom • ${lab}:</b> ${esc(hints[i])}`; SFX.blip(); if (S.set.narr) speakText(hints[i]); }; } };
}

/* "Show me" plays a few short demonstration cards, then the activity; "Let me try" goes straight to it */
function missionIntro(o) {
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Field puzzle')}</div><h2>${esc(o.title)}</h2><div class="lbody">${o.intro}</div>
    <div class="lfoot"><div class="row"><button class="btn" data-k="show">Show me</button><button class="btn ghost" data-k="try">Let me try</button></div>${voiceBar()}</div>`, 'lesson', null);
  wireVoice(p, () => $('.lbody', p).innerText);
  if (S.set.narr) speakText($('.lbody', p).innerText);
  $('[data-k=try]', p).onclick = () => { speakStop(); o.run(); };
  $('[data-k=show]', p).onclick = () => {
    speakStop();
    let i = 0;
    const step = () => {
      const last = i === o.demo.length - 1;
      const q = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Field puzzle')} • demonstration</div><h2>${esc(o.title)}</h2><div class="lbody">${o.demo[i]}</div>
        <div class="lfoot"><div class="row"><span class="sp"></span><span class="tiny muted">${i + 1} / ${o.demo.length}</span><button class="btn" data-k="next">${last ? 'Now I’ll try' : 'Next'}</button></div>${voiceBar()}</div>`, 'lesson', null);
      wireVoice(q, () => $('.lbody', q).innerText);
      if (S.set.narr) speakText($('.lbody', q).innerText);
      $('[data-k=next]', q).onclick = () => { speakStop(); if (last) o.run(); else { i++; step(); } };
    };
    step();
  };
}

/* ---------- sort cards into bins (tap a card, then tap a bin) ---------- */
function sortPuzzle(o) {
  const place = {}; let sel = null;
  const hb = hintButton(o.hints);
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Field puzzle')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <div class="cards" role="group" aria-label="Cards">${o.items.map(it => `<button class="card2" data-id="${it.id}"><b>${it.label}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</button>`).join('')}</div>
    <div class="bins">${o.bins.map(b => `<div class="bin" data-b="${b.id}"><button class="binh" data-b="${b.id}"><b>${esc(b.label)}</b>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}</button><div class="binin"></div></div>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<button class="btn ghost" data-k="reset">Start over</button><span class="sp"></span><button class="btn" data-k="check">Check</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => {
    $$('.card2', p).forEach(c => { const id = c.dataset.id; c.classList.toggle('sel', sel === id); c.classList.toggle('placed', !!place[id]); c.setAttribute('aria-pressed', sel === id); });
    $$('.bin', p).forEach(bn => { const ins = o.items.filter(it => place[it.id] === bn.dataset.b); $('.binin', bn).innerHTML = ins.map(it => `<button class="chip2" data-id="${it.id}">${it.label}</button>`).join(''); });
    $$('.chip2', p).forEach(ch => ch.onclick = () => { delete place[ch.dataset.id]; SFX.blip(); draw(); });
  };
  $$('.card2', p).forEach(c => c.onclick = () => { if (place[c.dataset.id]) { delete place[c.dataset.id]; } sel = sel === c.dataset.id ? null : c.dataset.id; SFX.blip(); draw(); });
  $$('.binh', p).forEach(b => b.onclick = () => { if (!sel) { fb.textContent = 'Tap a card first, then tap where it belongs.'; return; } place[sel] = b.dataset.b; sel = null; SFX.blip(); fb.textContent = ''; draw(); });
  $('[data-k=reset]', p).onclick = () => { for (const k in place) delete place[k]; sel = null; fb.textContent = ''; draw(); };
  $('[data-k=check]', p).onclick = () => {
    const missing = o.items.filter(it => !place[it.id]);
    if (missing.length) { SFX.no(); fb.textContent = `Place every card first (${missing.length} left).`; return; }
    const wrong = o.items.filter(it => place[it.id] !== it.bin);
    if (!wrong.length) { SFX.ok(); fb.innerHTML = `<span class="good">${o.success || 'All sorted!'}</span>`; $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; }); setTimeout(() => { closePanel(true); o.onDone(); }, 1300); return; }
    SFX.no();
    const w = wrong[0];
    fb.innerHTML = `${wrong.length} card${wrong.length > 1 ? 's don’t' : ' doesn’t'} fit yet. ${o.explain ? o.explain(w, place[w.id]) : ''}`;
    wrong.forEach(it => { delete place[it.id]; }); draw();
  };
  draw();
  return p;
}

/* ---------- place elements on a mini periodic table by atomic number ---------- */
function tableSlots(o) {
  // o.rows (1..n), o.cols (column numbers to show), o.anchors (symbols already in place), o.cards (symbols to place)
  const place = {}; let sel = null;
  const hb = hintButton(o.hints);
  const cell = (r, c) => TABLE.find(e => e.row === r && e.col === c && e.row <= 7);
  const slots = [];
  o.rows.forEach(r => o.cols.forEach(c => { const e = cell(r, c); if (e && e.n <= o.maxN) slots.push(e); }));
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Field puzzle')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <div class="mt" style="grid-template-columns:repeat(${o.cols.length},1fr)">${o.rows.map(r => o.cols.map(c => { const e = cell(r, c); if (!e || e.n > o.maxN) return '<span class="mtx"></span>'; const anchor = o.anchors.includes(e.sym); return `<button class="mts ${anchor ? 'anc' : ''}" data-n="${e.n}" ${anchor ? 'disabled' : ''}>${anchor ? `<i>${e.n}</i><b>${e.sym}</b>` : '<i>?</i>'}</button>`; }).join('')).join('')}</div>
    <p class="tiny muted">Columns shown: ${o.cols.join(', ')}. The middle of the table is folded away here.</p>
    <div class="cards">${o.cards.map(s => `<button class="card2" data-s="${s}"><b>${s}</b><small>${BYSYM[s].name} • ${BYSYM[s].n}</small></button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<span class="sp"></span><button class="btn" data-k="check">Check</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => {
    $$('.card2', p).forEach(c => { c.classList.toggle('sel', sel === c.dataset.s); c.classList.toggle('placed', Object.values(place).includes(c.dataset.s)); });
    $$('.mts:not(.anc)', p).forEach(b => { const s = place[b.dataset.n]; b.innerHTML = s ? `<i>${BYSYM[s].n}</i><b>${s}</b>` : '<i>?</i>'; b.classList.toggle('fill', !!s); });
  };
  $$('.card2', p).forEach(c => c.onclick = () => { const s = c.dataset.s; for (const k in place) if (place[k] === s) delete place[k]; sel = sel === s ? null : s; SFX.blip(); draw(); });
  $$('.mts:not(.anc)', p).forEach(b => b.onclick = () => { if (!sel) { if (place[b.dataset.n]) { delete place[b.dataset.n]; draw(); } else fb.textContent = 'Tap an element card first, then its spot.'; return; } place[b.dataset.n] = sel; sel = null; SFX.blip(); fb.textContent = ''; draw(); });
  $('[data-k=check]', p).onclick = () => {
    const placed = Object.values(place);
    if (o.cards.some(s => !placed.includes(s))) { SFX.no(); fb.textContent = 'Place every card first.'; return; }
    const wrong = Object.entries(place).filter(([n, s]) => BYSYM[s].n !== +n);
    if (!wrong.length) { SFX.ok(); fb.innerHTML = `<span class="good">${o.success}</span>`; $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; }); setTimeout(() => { closePanel(true); o.onDone(); }, 1400); return; }
    SFX.no(); const [n, s] = wrong[0];
    fb.textContent = `${BYSYM[s].name} is atomic number ${BYSYM[s].n}, but that spot is number ${n}. Count along the rows: numbers go left to right, then wrap to the next row.`;
    wrong.forEach(([n]) => delete place[n]); draw();
  };
  draw();
}

/* ---------- balance an equation by changing how many of each, never the formulas ---------- */
function parseFormula(f) { // 'H2O' -> {H:2,O:1}; 'CO2' -> {C:1,O:2}; 'CaCO3' -> {Ca:1,C:1,O:3}
  const out = {}; const re = /([A-Z][a-z]?)(\d*)/g; let m;
  while ((m = re.exec(f))) { if (!m[1]) break; out[m[1]] = (out[m[1]] || 0) + (m[2] ? +m[2] : 1); }
  return out;
}
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const pretty = f => f.replace(/\d/g, d => SUB[d]);
function tally(side, co) { const t = {}; side.forEach((f, i) => { const p = parseFormula(f); for (const k in p) t[k] = (t[k] || 0) + p[k] * co[i]; }); return t; }
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function balancer(o) {
  // o.left, o.right: formulas; o.answer: coefficient list (smallest whole numbers)
  const L = o.left, R = o.right, co = L.concat(R).map(() => 1);
  const hb = hintButton(o.hints);
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Reaction bench')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <div class="eq"></div><div class="tally"></div>
    <p class="tiny muted">You can change how many of each molecule (the big number in front). The small numbers inside a formula are locked: changing them would make a different substance.</p>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<span class="sp"></span><button class="btn" data-k="check">Check</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const all = L.concat(R);
  const draw = () => {
    const term = (f, i) => `<span class="term"><span class="stp"><button data-i="${i}" data-d="1" aria-label="More ${f}">+</button><b>${co[i]}</b><button data-i="${i}" data-d="-1" aria-label="Fewer ${f}">−</button></span><span class="fml">${pretty(f)}</span></span>`;
    $('.eq', p).innerHTML = L.map((f, i) => term(f, i)).join('<span class="op">+</span>') + '<span class="op">→</span>' + R.map((f, j) => term(f, L.length + j)).join('<span class="op">+</span>');
    const tl = tally(L, co.slice(0, L.length)), tr = tally(R, co.slice(L.length));
    const els = [...new Set(Object.keys(tl).concat(Object.keys(tr)))];
    $('.tally', p).innerHTML = `<table><tr><th>Atom</th><th>Left</th><th>Right</th></tr>${els.map(e => `<tr class="${tl[e] === tr[e] ? 'ok' : 'off'}"><td>${e}</td><td>${tl[e] || 0}</td><td>${tr[e] || 0}</td></tr>`).join('')}</table>`;
    $$('.stp button', p).forEach(b => b.onclick = () => { const i = +b.dataset.i; co[i] = Math.max(1, Math.min(9, co[i] + +b.dataset.d)); SFX.blip(); fb.textContent = ''; draw(); });
  };
  $('[data-k=check]', p).onclick = () => {
    const tl = tally(L, co.slice(0, L.length)), tr = tally(R, co.slice(L.length));
    const els = [...new Set(Object.keys(tl).concat(Object.keys(tr)))];
    const off = els.filter(e => tl[e] !== tr[e]);
    if (off.length) { SFX.no(); fb.textContent = `Not balanced yet: ${off.map(e => `${e} has ${tl[e] || 0} on the left and ${tr[e] || 0} on the right`).join('; ')}. Atoms aren’t created or destroyed, so every count must match.`; return; }
    const g = co.reduce((a, b) => gcd(a, b));
    if (g > 1) { SFX.no(); fb.textContent = `That balances! Chemists use the smallest whole numbers, though. Every number here can be divided by ${g}.`; return; }
    SFX.ok(); fb.innerHTML = `<span class="good">${o.success}</span>`; $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; });
    setTimeout(() => { closePanel(true); o.onDone(); }, 1600);
  };
  draw();
}

/* ---------- build an alternating ion lattice (one flat layer of a 3D crystal) ---------- */
function latticeBuilder(o) {
  const N = o.size || 4, grid = Array(N * N).fill(null); let tok = '+';
  const hb = hintButton(o.hints);
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Crystal Crossing')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <div class="row c"><button class="ion na" data-t="+" aria-pressed="true">Na<sup>+</sup> sodium ion</button><button class="ion cl" data-t="-" aria-pressed="false">Cl<sup>−</sup> chloride ion</button></div>
    <div class="lat" style="grid-template-columns:repeat(${N},1fr)">${grid.map((_, i) => `<button class="lc" data-i="${i}" aria-label="Spot ${i + 1}"></button>`).join('')}</div>
    <p class="tiny muted">${o.note || ''}</p><p class="fb" aria-live="polite"></p><div class="row">${hb.html}<button class="btn ghost" data-k="clear">Clear</button><span class="sp"></span><button class="btn" data-k="check">Check crystal</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => { $$('.lc', p).forEach(b => { const v = grid[+b.dataset.i]; b.className = 'lc' + (v === '+' ? ' na' : v === '-' ? ' cl' : ''); b.innerHTML = v === '+' ? 'Na<sup>+</sup>' : v === '-' ? 'Cl<sup>−</sup>' : ''; }); $$('.ion', p).forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tok)); };
  $$('.ion', p).forEach(b => b.onclick = () => { tok = b.dataset.t; SFX.blip(); draw(); });
  $$('.lc', p).forEach(b => b.onclick = () => { const i = +b.dataset.i; grid[i] = grid[i] === tok ? null : tok; SFX.blip(); fb.textContent = ''; draw(); });
  $('[data-k=clear]', p).onclick = () => { grid.fill(null); draw(); };
  $('[data-k=check]', p).onclick = () => {
    if (grid.some(v => !v)) { SFX.no(); fb.textContent = 'Fill every spot first.'; return; }
    for (let i = 0; i < N * N; i++) { const r = (i / N) | 0, c = i % N;
      if ((c < N - 1 && grid[i] === grid[i + 1]) || (r < N - 1 && grid[i] === grid[i + N])) { SFX.no(); fb.textContent = `Two ${grid[i] === '+' ? 'sodium' : 'chloride'} ions are side by side in row ${r + 1}. Ions with the same charge push apart; opposite charges attract. Alternate them.`; return; } }
    SFX.ok(); fb.innerHTML = `<span class="good">${o.success}</span>`; $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; });
    setTimeout(() => { closePanel(true); o.onDone(); }, 1600);
  };
  draw();
}

/* ---------- molecule models from atom tokens (supported shapes only) ---------- */
const MODELS = {
  water: { name: 'Water', formula: 'H2O', center: 'O', arms: ['H', 'H'], bonds: 1, note: 'Bent, with oxygen in the middle.' },
  co2: { name: 'Carbon dioxide', formula: 'CO2', center: 'C', arms: ['O', 'O'], bonds: 2, note: 'Straight: O=C=O. Each line pair is a double bond.' },
  methane: { name: 'Methane', formula: 'CH4', center: 'C', arms: ['H', 'H', 'H', 'H'], bonds: 1, note: 'Really a 3D pyramid shape (a tetrahedron). This flat model shows the connections.' },
  ammonia: { name: 'Ammonia', formula: 'NH3', center: 'N', arms: ['H', 'H', 'H'], bonds: 1, note: 'Really a low 3D pyramid. This flat model shows the connections.' },
};
function modelBuilder(o) {
  const M = MODELS[o.model], arms = M.arms.length, slots = { M: null }; for (let i = 0; i < 4; i++) slots['a' + i] = null;
  const tray = ['H', 'H', 'H', 'H', 'O', 'O', 'C', 'N'], col = { H: '#5fd0ff', O: '#ff5d6c', C: '#6b6e8a', N: '#6aa8ff' };
  let sel = null; const hb = hintButton(o.hints);
  const pos = [[120, 26], [210, 70], [120, 114], [30, 70]];
  const p = openPanel(`${X}<div class="eyebrow">Bond Bench</div><h2>Build ${M.name} (${pretty(M.formula)})</h2><p>${o.prompt || 'Tap an atom token, then a spot. The middle spot is the atom the others connect to.'}</p>
    <div class="bench"><svg viewBox="0 0 240 140" class="benchsvg" aria-hidden="true"></svg>
      <button class="slot" data-s="M" style="left:50%;top:50%" aria-label="Middle spot"></button>${pos.map((q, i) => `<button class="slot" data-s="a${i}" style="left:${q[0] / 2.4}%;top:${q[1] / 1.4}%" aria-label="Outer spot ${i + 1}"></button>`).join('')}</div>
    <div class="tray">${tray.map((t, i) => `<button class="tok" data-i="${i}" style="--c:${col[t]}" aria-label="${BYSYM[t].name} token">${t}</button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<button class="btn ghost" data-k="clear">Clear</button><span class="sp"></span><button class="btn" data-k="check">Check model</button></div>
    <p class="tiny muted">Tokens are building pieces, not your element friends. Nothing here uses up a friend. A model shows which atoms connect; it isn’t a real reaction.</p>`, 'lesson', null);
  const svg = $('.benchsvg', p), fb = $('.fb', p); hb.wire(p, fb);
  const used = () => new Set(Object.values(slots).filter(Boolean).map(v => v.i));
  const draw = () => {
    let s = '';
    pos.forEach((q, i) => { const a = slots['a' + i]; if (a && slots.M) { const n = M.bonds === 2 && slots.M.t === 'C' && a.t === 'O' ? 2 : 1; for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 6, dx = q[1] === 70 ? 0 : off, dy = q[1] === 70 ? off : 0; s += `<line x1="${120 + dx}" y1="${70 + dy}" x2="${q[0] + dx}" y2="${q[1] + dy}" stroke="#fff" stroke-width="4"/>`; } } });
    [['M', [120, 70]], ...pos.map((q, i) => ['a' + i, q])].forEach(([k, [x, y]]) => { const v = slots[k]; s += v ? `<circle cx="${x}" cy="${y}" r="${k === 'M' ? 22 : 16}" fill="${col[v.t]}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#1b1030">${v.t}</text>` : `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#c4b8ef" stroke-width="2" stroke-dasharray="4 4"/>`; });
    svg.innerHTML = s;
    const u = used(); $$('.tok', p).forEach(b => { const i = +b.dataset.i; b.classList.toggle('used', u.has(i)); b.classList.toggle('sel', sel === i); });
  };
  $$('.tok', p).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (used().has(i)) return; sel = sel === i ? null : i; SFX.blip(); draw(); });
  $$('.slot', p).forEach(b => b.onclick = () => { const k = b.dataset.s; if (sel === null) { if (slots[k]) { slots[k] = null; draw(); } else fb.textContent = 'Tap an atom token first, then a spot.'; return; } slots[k] = { t: tray[sel], i: sel }; sel = null; SFX.blip(); fb.textContent = ''; draw(); });
  $('[data-k=clear]', p).onclick = () => { for (const k in slots) slots[k] = null; sel = null; draw(); };
  $('[data-k=check]', p).onclick = () => {
    const outer = Object.keys(slots).filter(k => k !== 'M' && slots[k]).map(k => slots[k].t).sort();
    const want = M.arms.slice().sort();
    if (!slots.M && !outer.length) { SFX.no(); fb.textContent = 'Place some atoms first.'; return; }
    if (slots.M && slots.M.t === M.center && outer.join() === want.join()) {
      SFX.ok(); fb.innerHTML = `<span class="good">That’s ${M.name}, ${pretty(M.formula)}! ${M.note}</span>`;
      $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; });
      setTimeout(() => { closePanel(true); o.onDone(); }, 1600); return;
    }
    SFX.no();
    const all = (slots.M ? [slots.M.t] : []).concat(outer), cnt = t => all.filter(x => x === t).length;
    const wantAll = [M.center].concat(M.arms), need = t => wantAll.filter(x => x === t).length;
    const extra = [...new Set(all)].filter(t => cnt(t) > need(t)), short = [...new Set(wantAll)].filter(t => cnt(t) < need(t));
    if (extra.length || short.length) fb.textContent = `${M.formula.replace(/\d/g, d => SUB[d])} has ${[...new Set(wantAll)].map(t => `${need(t)} ${BYSYM[t].name.toLowerCase()}`).join(' and ')}. ${extra.length ? `This model has too many ${extra.map(t => BYSYM[t].name.toLowerCase()).join(' and ')}. ` : ''}${short.length ? `It needs more ${short.map(t => BYSYM[t].name.toLowerCase()).join(' and ')}.` : ''} Other arrangements may exist in chemistry, but they aren’t supported by this model.`;
    else fb.textContent = `Right atoms! In ${M.name}, ${BYSYM[M.center].name.toLowerCase()} goes in the middle with the others connected to it.`;
  };
  draw();
}

/* ---------- choose one answer card (used for quick field checks) ---------- */
function choicePanel(o) {
  const hb = hintButton(o.hints || ['Read each choice carefully.', 'Think about the evidence you collected.', o.worked || 'Pick the choice that matches the evidence.']);
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Field check')}</div><h2>${esc(o.title)}</h2><div class="lbody">${o.prompt}</div>
    <div class="opts">${o.choices.map((c, i) => `<button class="opt" data-i="${i}">${c.label}${c.sub ? `<small>${c.sub}</small>` : ''}</button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}</div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  $$('.opt', p).forEach(b => b.onclick = () => {
    const c = o.choices[+b.dataset.i];
    if (c.ok) { SFX.ok(); b.classList.add('right'); fb.innerHTML = `<span class="good">${c.why || 'Yes!'}</span>`; $$('.opt', p).forEach(x => x.disabled = true); setTimeout(() => { closePanel(true); o.onDone(); }, 1500); }
    else { SFX.no(); b.classList.add('wrong'); fb.textContent = c.why || 'Not quite. Try another.'; }
  });
}

/* ---------- order steps (tap them in order) ---------- */
function orderPuzzle(o) {
  const order = []; const hb = hintButton(o.hints);
  const shuffled = o.steps.map((s, i) => ({ s, i })).sort((a, b) => ((a.i * 7 + 3) % o.steps.length) - ((b.i * 7 + 3) % o.steps.length));
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Field puzzle')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <ol class="ord"></ol><div class="cards">${shuffled.map(x => `<button class="card2" data-i="${x.i}"><b>${x.s}</b></button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<button class="btn ghost" data-k="reset">Start over</button><span class="sp"></span><button class="btn" data-k="check">Check order</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => { $('.ord', p).innerHTML = order.map(i => `<li>${o.steps[i]}</li>`).join('') || '<li class="muted">Tap the steps below in order.</li>'; $$('.card2', p).forEach(c => c.classList.toggle('placed', order.includes(+c.dataset.i))); };
  $$('.card2', p).forEach(c => c.onclick = () => { const i = +c.dataset.i; if (order.includes(i)) return; order.push(i); SFX.blip(); draw(); });
  $('[data-k=reset]', p).onclick = () => { order.length = 0; fb.textContent = ''; draw(); };
  $('[data-k=check]', p).onclick = () => {
    if (order.length < o.steps.length) { SFX.no(); fb.textContent = 'Put every step in order first.'; return; }
    const bad = order.findIndex((v, k) => v !== k);
    if (bad < 0) { SFX.ok(); fb.innerHTML = `<span class="good">${o.success}</span>`; $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; }); setTimeout(() => { closePanel(true); o.onDone(); }, 1500); return; }
    SFX.no(); fb.textContent = `Step ${bad + 1} isn’t right yet. ${o.explain ? o.explain(bad) : ''}`; order.length = bad; draw();
  };
  draw();
}

/* ---------- copy a DNA strand into RNA, base by base (tap a spot, then a base) ---------- */
const RNA_PAIR = { A: 'U', T: 'A', C: 'G', G: 'C' };
function pairPuzzle(o) {
  const dna = o.dna.split(''), rna = dna.map(() => null); let cur = 0;
  const hb = hintButton(o.hints);
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Nucleus Library')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <div class="strands" role="group" aria-label="DNA strand, with the RNA copy below it">${Array.from({ length: Math.ceil(dna.length / 3) }, (_, g) => `<div class="cdb"><div class="strand dna">${dna.slice(g * 3, g * 3 + 3).map(b => `<span class="bs b${b}">${b}</span>`).join('')}</div><div class="strand rna">${dna.slice(g * 3, g * 3 + 3).map((b, j) => `<button class="bs slotb" data-i="${g * 3 + j}" aria-label="RNA spot ${g * 3 + j + 1}, across from DNA ${b}">?</button>`).join('')}</div></div>`).join('')}</div>
    <p class="tiny muted">Top row: the DNA being copied. Bottom row: your RNA copy.</p>
    <div class="row c basepick">${['A', 'U', 'G', 'C'].map(b => `<button class="btn bsb b${b}" data-b="${b}">${b}</button>`).join('')}</div>
    <p class="tiny muted">DNA uses A, T, G and C. RNA uses A, U, G and C: U (uracil) takes the place of T.</p>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<button class="btn ghost" data-k="clear">Clear</button><span class="sp"></span><button class="btn" data-k="check">Check copy</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => $$('.slotb', p).forEach(b => { const i = +b.dataset.i, v = rna[i]; b.textContent = v || '?'; b.className = 'bs slotb' + (v ? ' b' + v : '') + (i === cur ? ' cur' : ''); b.setAttribute('aria-pressed', i === cur); });
  $$('.slotb', p).forEach(b => b.onclick = () => { cur = +b.dataset.i; SFX.blip(); draw(); });
  $$('.bsb', p).forEach(b => b.onclick = () => { rna[cur] = b.dataset.b; SFX.blip(); fb.textContent = ''; const nx = rna.findIndex((v, i) => !v && i > cur); cur = nx >= 0 ? nx : Math.min(cur + 1, dna.length - 1); draw(); });
  $('[data-k=clear]', p).onclick = () => { rna.fill(null); cur = 0; draw(); };
  $('[data-k=check]', p).onclick = () => {
    if (rna.some(v => !v)) { SFX.no(); fb.textContent = 'Fill every spot first.'; return; }
    const bad = rna.findIndex((v, i) => v !== RNA_PAIR[dna[i]]);
    if (bad < 0) { SFX.ok(); fb.innerHTML = `<span class="good">${o.success}</span>`; $$('button', p).forEach(b => { if (!b.classList.contains('close')) b.disabled = true; }); setTimeout(() => { closePanel(true); o.onDone(rna.join('')); }, 1600); return; }
    SFX.no(); const d = dna[bad];
    fb.textContent = `Spot ${bad + 1}: DNA ${d} pairs with RNA ${RNA_PAIR[d]}${d === 'A' ? ' (RNA has U instead of T)' : ''}, not ${rna[bad]}.`;
    cur = bad; draw();
  };
  draw();
}

/* ---------- read codons with a small codon chart and build the amino-acid chain ---------- */
function codonPuzzle(o) {
  const chain = []; const hb = hintButton(o.hints);
  const p = openPanel(`${X}<div class="eyebrow">${esc(o.eyebrow || 'Ribosome Row')}</div><h2>${esc(o.title)}</h2><p>${o.prompt}</p>
    <div class="codons">${o.codons.map((c, i) => `<span class="cdn" data-i="${i}">${c}</span>`).join('')}</div>
    <div class="chain" aria-live="polite"></div>
    <p class="tiny">Codon chart (a small part of it):</p>
    <div class="opts chart">${Object.entries(o.chart).map(([c, a]) => `<button class="opt" data-c="${c}"><b>${c}</b><small>${a}</small></button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row">${hb.html}<button class="btn ghost" data-k="reset">Start over</button></div>`, 'lesson', null);
  const fb = $('.fb', p); hb.wire(p, fb);
  const draw = () => {
    $$('.cdn', p).forEach(c => { const i = +c.dataset.i; c.classList.toggle('done', i < chain.length); c.classList.toggle('cur', i === chain.length); });
    $('.chain', p).innerHTML = chain.length ? chain.map(a => `<span class="aa">${a}</span>`).join('<i>–</i>') : '<span class="muted tiny">The chain starts here.</span>';
  };
  $$('.chart .opt', p).forEach(b => b.onclick = () => {
    const want = o.codons[chain.length]; if (!want) return;
    if (b.dataset.c !== want) { SFX.no(); fb.textContent = `The ribosome is reading ${want}, not ${b.dataset.c}. Find ${want} on the chart.`; return; }
    SFX.blip(); fb.textContent = '';
    const a = o.chart[want];
    if (/stop/i.test(a)) {
      draw(); SFX.ok(); fb.innerHTML = `<span class="good">${o.success}</span>`; $$('button', p).forEach(x => { if (!x.classList.contains('close')) x.disabled = true; });
      setTimeout(() => { closePanel(true); o.onDone(chain.slice()); }, 1700); chain.push('stop'); $$('.cdn', p).forEach(c => c.classList.add('done')); return;
    }
    chain.push(a.split(':')[0]); draw();
  });
  $('[data-k=reset]', p).onclick = () => { chain.length = 0; fb.textContent = ''; draw(); };
  draw();
}
