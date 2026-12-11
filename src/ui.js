/* ===================== ATOM UNDERGROUND — UI (dialogue, lessons, activities, menus) ===================== */
let PREV_MODE = 'world';
function setMode(m) {
  if (m === 'world' && (MODE === 'world')) { /* nothing */ }
  MODE = m;
  if (m !== 'world') { autoCancel(); AUTO.miss = null; } // a dialog, fight, menu or trip ends a tap walk (play.js)
  document.body.dataset.mode = m;
  if (m === 'world') { onA = interact; onB = null; updateObjective(); updateHud(); }
  else if (m === 'dialog') { onA = dlgAdvance; onB = dlgAdvance; }
  else if (m === 'panel') { onA = null; onB = () => { const c = $('#panel .close'); if (c) c.click(); }; }
  else if (m === 'enc') { onA = encA; onB = encB; }
  else { onA = null; onB = null; }
}

/* ---------- portraits ---------- */
function capSquish(o = {}) { return S.style === 'rockstar' ? squish({ id: 'captain' }, o) : squish(CAPTAIN_SQUISH, o); }
/* an element squish's mouth follows its line: open for an exclamation, "o" for a question, flat for a trailing "…" */
function moodMouth(text) {
  const s = String(text || '').trim().replace(/[”’"')\]]+$/, '');
  return /!$/.test(s) ? 'open' : /\?$/.test(s) ? 'o' : /…$|\.\.\.$/.test(s) ? 'flat' : null;
}
function portrait(who, text) {
  if (who.startsWith('q:')) return questPortrait(who.slice(2));
  if (who === 'cap') return capSquish();
  if (who === 'dad' || who === 'mom' || who === 'bro') return squish({ id: who });
  if (who === 'fox') return squish(FOX);
  if (who === 'cell') return squish({ id: 'res', shape: 'big', body: S.flags.gloomDone ? ['#f0a0c8', '#ffe0f0'] : ['#9a8a96', '#d8ccd4'], eyes: S.flags.gloomDone ? 'happy' : 'sleepy', mouth: S.flags.gloomDone ? 'smile' : 'flat', f: [] });
  if (who === 'drab') return `<span class="sq">${villainSVG('gray')}</span>`;
  if (VILLAINS[who]) return `<span class="sq">${villainSVG(VILLAINS[who].art)}</span>`;
  if (who.startsWith('res')) { const tag = who.split(':')[1]; return squish({ id: 'res', shape: 'round', body: tag ? ['#8a8a92', '#d0d0d6'] : ['#ffb86b', '#ffe9cf'], eyes: tag ? 'sleepy' : 'happy', mouth: tag ? 'flat' : 'smile', f: tag ? ['label'] : [], label: tag || '' }); }
  const [k, mod] = who.split(':');
  if (BYSYM[k]) { const m = moodMouth(text), sq = squish(Object.assign({ id: 'el' }, elSpec(k), m ? { mouth: m } : {})); return mod === 'shiny' || (S.friends[k] && S.friends[k].shiny) ? sq.replace('class="sq', 'class="sq shiny') : sq; }
  return '';
}
/* villains who speak in later acts; art comes from the Squish Cosmos villain drawings */
const VILLAINS = {
  eraser: { art: 'eraser', name: 'The Grayout Eraser' },
  smog: { art: 'smog', name: 'Baron Von Smog' },
  fog: { art: 'fog', name: 'Gloom Alliance: Fog' },
  static: { art: 'static', name: 'Gloom Alliance: Static' },
  junk: { art: 'junk', name: 'Gloom Alliance: Junk' },
  gloom: { art: 'mecha', name: 'The Gloom Machine' },
};
function whoName(who) {
  const [k, mod] = who.split(':');
  if (k === 'cap') return 'Captain ' + S.name;
  if (k === 'mom') return S.pos.map === 'town' && !partyCrewHere() ? 'Mom • radio' : 'Mom';
  if (k === 'dad') return 'Dad';
  if (k === 'bro') return S.pos.map === 'town' && !partyCrewHere() ? 'Bro • radio' : 'Bro';
  if (k === 'fox') return 'Cuddle Fox';
  if (k === 'drab') return 'Director Drab';
  if (k === 'res') return mod ? `Resident (tag: “${mod}”)` : 'Resident';
  if (k === 'q') return questName(mod);
  if (k === 'sign') return '';
  if (VILLAINS[k]) return VILLAINS[k].name;
  if (k === 'cell') return 'Cell';
  if (BYSYM[k]) return BYSYM[k].name + (mod === 'shiny' ? ' ✨' : '');
  return '';
}

/* ---------- dialogue ---------- */
const DLG = { q: [], after: null, i: 0, typing: false, full: '', shown: 0, timer: null, cur: null };
function say(lines, after) {
  const q = lines.map(l => Array.isArray(l) ? { who: l[0], text: l[1] } : l);
  if (MODE === 'dialog') { DLG.q.push(...q); const prevAfter = DLG.after; DLG.after = () => { if (prevAfter) prevAfter(); if (after) after(); }; return; }
  PREV_MODE = MODE === 'trans' ? 'world' : MODE;
  DLG.q = q; DLG.after = after || null; setMode('dialog'); $('#dlg').classList.add('on'); dlgNext();
}
function dlgNext() {
  const box = $('#dlg');
  if (!DLG.q.length) {
    box.classList.remove('on'); clearInterval(DLG.timer); speakStop();
    const after = DLG.after; DLG.after = null;
    setMode(PREV_MODE === 'dialog' ? 'world' : PREV_MODE);
    if (after) after();
    return;
  }
  const prev = DLG.cur && DLG.cur.who, l = DLG.q.shift(); DLG.cur = l;
  const pt = portrait(l.who, l.text);
  // Mom (and Bro, except where he's standing with you) talk over the radio from the station
  const radio = ((l.who === 'mom' && S.pos.map !== 'station') || (l.who === 'bro' && !['station', 'gate'].includes(S.pos.map))) && !partyCrewHere(); // at the party they're there in person
  box.className = 'on' + (l.who === 'sign' ? ' sign' : '') + (radio && MODE !== 'title' ? ' radio' : '');
  const pp = $('#dlgPortrait'); pp.innerHTML = pt; pp.style.display = pt ? '' : 'none';
  if (pt && l.who !== prev) { pp.classList.remove('talkpop'); void pp.offsetWidth; pp.classList.add('talkpop'); } // a new speaker bounces in
  $('#dlgName').textContent = whoName(l.who);
  $('#dlgChoices').innerHTML = '';
  DLG.full = l.text; DLG.shown = 0; DLG.typing = true;
  const tx = $('#dlgText'); tx.textContent = '';
  clearInterval(DLG.timer);
  if (S.set.narr) speakText(l.text);
  if (S.set.instant) { finishTyping(); return; }
  DLG.timer = setInterval(() => {
    DLG.shown += 2; tx.textContent = DLG.full.slice(0, DLG.shown);
    if (DLG.shown % 4 === 0 && l.who !== 'sign') SFX.blip();
    if (DLG.shown >= DLG.full.length) finishTyping();
  }, 28);
}
function finishTyping() {
  clearInterval(DLG.timer); DLG.typing = false; $('#dlgText').textContent = DLG.full;
  const l = DLG.cur;
  if (l.choices) {
    const c = $('#dlgChoices');
    c.innerHTML = l.choices.map((ch, i) => `<button class="btn ${i ? 'ghost' : ''}" data-i="${i}">${esc(ch.label)}</button>`).join('');
    $$('button', c).forEach(b => b.onclick = e => { e.stopPropagation(); const ch = l.choices[+b.dataset.i]; DLG.q = []; const after = DLG.after; DLG.after = null; $('#dlg').classList.remove('on'); speakStop(); setMode(PREV_MODE === 'dialog' ? 'world' : PREV_MODE); ch.fn(); if (after && !l.dropAfter) { /* choices replace the rest of the conversation */ } });
    setTimeout(() => { const b = $('button', c); if (b) b.focus(); }, 30);
  }
  $('#dlgMore').style.visibility = l.choices ? 'hidden' : 'visible';
}
function dlgAdvance() {
  if (DLG.typing) { finishTyping(); return; }
  if (DLG.cur && DLG.cur.choices) return;
  dlgNext();
}

/* ---------- HUD ---------- */
function shieldIcons(n, max) { let s = ''; for (let i = 0; i < max; i++) s += `<svg class="shield ${i < n ? '' : 'off'}" viewBox="0 0 20 22" aria-hidden="true"><path d="M10 1 L18 4 V11 C18 16 14 19.5 10 21 C6 19.5 2 16 2 11 V4 Z"/></svg>`; return s; }
function updateHud() {
  const h = $('#hudShields'); if (h) { h.innerHTML = shieldIcons(S.shields, MAX_SHIELDS); h.setAttribute('aria-label', `Shields ${S.shields} of ${MAX_SHIELDS}`); }
  const t = $('#hudTokens'); if (t) t.textContent = S.tokens;
  const n = $('#hudName'); if (n) n.innerHTML = esc(S.name) + (S.cos.includes('cosmos') ? ' <span class="badge" title="Squish Cosmos crew">★</span>' : '') + (S.cos.includes('stamp') ? ' <span class="badge" title="Drab’s broken stamp">✖</span>' : '');
  updateSaveChip();
}

/* ---------- panels ---------- */
let panelClose = null;
function openPanel(html, cls, onClose) {
  VIEW_GEN++;
  const p = $('#panel'); p.className = 'on ' + (cls || '');
  p.innerHTML = `<div class="pin">${html}</div>`;
  PREV_MODE = MODE === 'panel' ? PREV_MODE : MODE;
  panelClose = onClose || null;
  setMode('panel');
  p.scrollTop = 0;
  const c = $('.close', p); if (c) c.onclick = () => closePanel();
  setTimeout(() => { const f = $('[autofocus]', p) || $('button', p); if (f) f.focus({ preventScroll: true }); }, 40);
  return p;
}
function closePanel(silent) {
  VIEW_GEN++;
  const p = $('#panel'); p.className = ''; p.innerHTML = ''; speakStop();
  const cb = panelClose; panelClose = null;
  setMode(PREV_MODE === 'panel' ? 'world' : PREV_MODE);
  if (cb && !silent) cb();
}
const X = '<button class="close" aria-label="Close">✕</button>';

/* ---------- lessons ---------- */
function finishLesson(id, after) {
  const L = LESSONS[id], first = !S.lessons.includes(id);
  if (first) { S.lessons.push(id); S.tokens += L.tokens; if (id === 'stardust') S.flags.stardust = true; }
  saveGame(); updateHud();
  const go = () => { closePanel(true); if (after) after(); };
  if (first && L.lum && !S.lums.includes(L.lum)) { S.lums.push(L.lum); saveGame(); showLum(L.lum, go, `+${L.tokens} Discovery Tokens for finishing the lesson.`); }
  else if (first) { toast(`Lesson complete! +${L.tokens} Discovery Tokens`); go(); }
  else go();
}
function lessonShell(id, body, foot) {
  return `${X}<div class="eyebrow">Lesson</div><h2>${esc(LESSONS[id].title)}</h2><div class="lbody">${body}</div><div class="lfoot">${foot}</div>`;
}
function openLesson(id, after) {
  const fn = ({ stardust: lessonStardust, atomic: lessonAtomic, conduct: lessonConduct, water: lessonWater })[id];
  if (fn) return fn(after);
  if (LESSON_REVIEW[id]) return reviewCards(LESSONS[id].title, LESSON_REVIEW[id], after);
}
/* later lessons are learned in the field; the Journal replays their key ideas as short cards */
const LESSON_REVIEW = {};
function reviewCards(title, cards, after) {
  let i = 0;
  const show = () => {
    const last = i === cards.length - 1;
    const p = openPanel(`${X}<div class="eyebrow">Journal review</div><h2>${esc(title)}</h2><div class="lbody">${cards[i]}</div>
      <div class="lfoot"><div class="row">${i ? '<button class="btn ghost" data-k="back">Back</button>' : ''}<span class="sp"></span><span class="tiny muted">${i + 1} / ${cards.length}</span><button class="btn" data-k="next">${last ? 'Done' : 'Next'}</button></div>${voiceBar()}</div>`, 'lesson', null);
    wireVoice(p, () => $('.lbody', p).innerText);
    $('[data-k=next]', p).onclick = () => { speakStop(); if (last) { closePanel(true); if (after) after(); } else { i++; show(); } };
    const b = $('[data-k=back]', p); if (b) b.onclick = () => { speakStop(); i--; show(); };
  };
  show();
}
/* quick "Let me try" check */
function tryCheck(id, q, opts, right, why, onPass, onFail) {
  const html = lessonShell(id, `<p class="big">${esc(q)}</p><div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>`, '');
  const p = openPanel(html, 'lesson', null);
  $$('.opt', p).forEach(b => b.onclick = () => {
    if (+b.dataset.i === right) { SFX.ok(); b.classList.add('right'); $('.fb', p).textContent = 'Exactly right! You already know this one.'; setTimeout(onPass, 900); }
    else { SFX.no(); b.classList.add('wrong'); $('.fb', p).textContent = why + ' Let’s look at it together.'; setTimeout(onFail, 1900); }
  });
}
function stepper(id, steps, after, onDone) {
  let i = 0;
  const show = () => {
    const st = steps[i];
    const foot = `<div class="row">${i > 0 ? '<button class="btn ghost" data-k="back">Back</button>' : ''}<span class="sp"></span><span class="tiny muted">${i + 1} / ${steps.length}</span><button class="btn" data-k="next" ${st.lock ? 'disabled' : ''}>${i === steps.length - 1 ? (st.doneLabel || 'Done') : 'Next'}</button></div>${voiceBar()}`;
    const p = openPanel(lessonShell(id, st.html(), foot), 'lesson', null);
    wireVoice(p, () => st.say || $('.lbody', p).innerText);
    if (S.set.narr) speakText(st.say || $('.lbody', p).innerText);
    const next = $('[data-k=next]', p);
    if (st.wire) st.wire(p, () => { next.disabled = false; });
    next.onclick = () => { speakStop(); if (i < steps.length - 1) { i++; show(); } else onDone ? onDone() : finishLesson(id, after); };
    const back = $('[data-k=back]', p); if (back) back.onclick = () => { speakStop(); i--; show(); };
  };
  show();
}
function startOrTry(id, intro, tryFn, showFn) {
  const p = openPanel(lessonShell(id, intro, `<div class="row"><button class="btn" data-k="show">Show me</button><button class="btn ghost" data-k="try">Let me try</button></div>${voiceBar()}`), 'lesson', null);
  wireVoice(p, () => $('.lbody', p).innerText);
  if (S.set.narr) speakText($('.lbody', p).innerText);
  $('[data-k=show]', p).onclick = () => { speakStop(); showFn(); };
  $('[data-k=try]', p).onclick = () => { speakStop(); tryFn(); };
}

/* Stardust */
function lessonStardust(after) {
  const SRC = {
    bang: { t: 'The Big Bang', els: ['H', 'He', 'Li'], txt: 'In the first few minutes after the Big Bang, the universe made hydrogen, helium and a tiny bit of lithium. That’s where almost all hydrogen comes from.' },
    stars: { t: 'Inside stars', els: ['C', 'O', 'Ne'], txt: 'Stars squeeze light nuclei together into heavier ones. Carbon, oxygen and neon are made inside stars, and dying stars scatter them into space.' },
    merge: { t: 'Neutron-star collisions', els: ['Au'], txt: 'When two neutron stars collide, they can make heavy elements like gold. Scientists think collisions like this are an important source of gold, along with other possible sources.' },
  };
  const seen = new Set();
  const showSteps = () => stepper('stardust', [
    { html: () => `<p>Everything around you, and everything inside you, is made of elements. But where did the elements come from?</p><p><b>Tap each source.</b></p>
      <div class="srcs">${Object.entries(SRC).map(([k, s]) => `<button class="src" data-k="${k}"><span class="src-ic src-${k}"></span>${s.t}</button>`).join('')}</div><div class="srcout" aria-live="polite"><p class="muted">Tap a source to see what it made.</p></div>`,
      lock: true,
      wire: (p, unlock) => $$('.src', p).forEach(b => b.onclick = () => {
        const s = SRC[b.dataset.k]; seen.add(b.dataset.k); b.classList.add('seen'); SFX.scan();
        $('.srcout', p).innerHTML = `<p>${s.txt}</p><div class="chips">${s.els.map(e => `<span class="chip el">${e} <small>${BYSYM[e].name}</small></span>`).join('')}</div>`;
        if (S.set.narr) speakText(s.txt);
        if (seen.size === 3) unlock();
      }) },
    { html: () => `<p>So the hydrogen in your body is about as old as the universe, and much of the rest of you was made in stars long ago.</p><p>That’s what people mean when they say we’re made of <b>star stuff</b>.</p><p class="tiny muted">“Star stuff” is a poetic way to say it. Not every atom was made inside a star: hydrogen came from the Big Bang.</p>`, doneLabel: 'Got it' },
  ], after);
  startOrTry('stardust', `<p>Before you shrink down, Bro wants you to know where elements come from.</p><p class="muted">Already know? Tap <b>Let me try</b> to answer one question and skip ahead.</p>`,
    () => tryCheck('stardust', 'Where did almost all of the universe’s hydrogen come from?', ['Inside the Sun', 'The Big Bang', 'Neutron-star collisions'], 1,
      'Stars do use hydrogen as fuel, but almost all hydrogen was made in the Big Bang.', () => finishLesson('stardust', after), showSteps), showSteps);
}

/* Atomic number */
function lessonAtomic(after) {
  let prot = 1, elec = 1;
  const view = () => { const e = TABLE[prot - 1], ch = prot - elec; return `<div class="atomview"><svg viewBox="0 0 200 120" class="atomsvg" aria-hidden="true"><circle cx="100" cy="60" r="${12 + Math.min(prot, 20) * .7}" fill="#ff8fc8"/><text x="100" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#2b0a2a">${prot}+</text>${Array.from({ length: Math.min(elec, 20) }, (_, i) => { const a = i / Math.max(1, Math.min(elec, 20)) * Math.PI * 2, r = i < 2 ? 34 : i < 10 ? 46 : 56; return `<circle cx="${100 + Math.cos(a) * r * 1.4}" cy="${60 + Math.sin(a) * r * .85}" r="3.5" fill="#78f0c6"/>`; }).join('')}</svg>
    <div class="atomread"><div class="bigsym">${e.sym}</div><div><b>${e.name}</b><br>${prot} proton${prot > 1 ? 's' : ''} • atomic number ${prot}<br>${elec} electron${elec !== 1 ? 's' : ''} • charge ${ch === 0 ? '0 (neutral)' : (ch > 0 ? '+' + ch : '−' + (-ch))}</div></div></div>`; };
  const showSteps = () => stepper('atomic', [
    { html: () => `<p>Every atom has a tiny center called the <b>nucleus</b>. Inside it are <b>protons</b>.</p><p>The number of protons is the <b>atomic number</b>, and it decides which element an atom is. Slide it and watch.</p>
       <div class="atomwrap">${view()}</div><label class="slab">Protons: <input type="range" min="1" max="20" value="${prot}" class="pr"></label>`,
      wire: p => { const r = $('.pr', p); r.oninput = () => { prot = +r.value; elec = prot; $('.atomwrap', p).innerHTML = view(); }; } },
    { html: () => `<p><b>Electrons</b> are different. An atom can gain or lose electrons and stay the same element. It just gets an electric charge.</p><p>Try it: change the electrons and watch the name.</p>
       <div class="atomwrap">${view()}</div><div class="row c"><button class="btn ghost" data-e="-1">− electron</button><button class="btn ghost" data-e="1">+ electron</button></div>`,
      wire: p => $$('[data-e]', p).forEach(b => b.onclick = () => { elec = Math.max(0, Math.min(prot + 3, elec + +b.dataset.e)); $('.atomwrap', p).innerHTML = view(); SFX.blip(); }) },
    { html: () => `<p>So: <b>tags can lie, protons can’t.</b></p><p>Your scanner reads the proton count. Then find that number on the element table, and you know who you’re really talking to.</p><p class="tiny muted">Changing the number of protons would turn an atom into a different element, but that takes a nuclear process. Nobody does that at the Bond Bench.</p>`, doneLabel: 'Ready to scan' },
  ], after);
  prot = 6; elec = 6;
  startOrTry('atomic', `<p>Drab’s factory sticks fake tags on everyone. Here’s the one thing about an atom that a tag can’t fake.</p><p class="muted">Already know it? <b>Let me try</b> asks one question.</p>`,
    () => tryCheck('atomic', 'A tag says “Neon.” The scanner reads 11 protons. Who is it really?', ['Neon (10 protons)', 'Sodium (11 protons)', 'You can’t tell from protons'], 1,
      'The number of protons decides the element, and 11 protons is always sodium.', () => finishLesson('atomic', after), showSteps), () => { prot = 1; elec = 1; showSteps(); });
}

/* Conductors */
function circuitSVG(sample, lit, label) {
  const glow = lit ? (label === 'neon' ? '#ff6a2e' : '#ffe066') : '#3a335c';
  return `<svg viewBox="0 0 240 130" class="circ" aria-hidden="true">
   <rect x="14" y="50" width="34" height="50" rx="4" fill="#3d4a7a"/><rect x="24" y="44" width="14" height="6" fill="#9aa6d8"/><text x="31" y="80" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">+−</text>
   <path d="M31 44 V20 H96" stroke="${lit ? '#ffd23f' : '#9aa6d8'}" stroke-width="4" fill="none"/><path d="M31 100 V118 H200 V${label === 'neon' ? 92 : 60}" stroke="${lit ? '#ffd23f' : '#9aa6d8'}" stroke-width="4" fill="none"/>
   <circle cx="96" cy="20" r="5" fill="#c9c9d0"/><circle cx="150" cy="20" r="5" fill="#c9c9d0"/>
   <path d="M150 20 H200 V${label === 'neon' ? 40 : 34}" stroke="${lit ? '#ffd23f' : '#9aa6d8'}" stroke-width="4" fill="none"/>
   ${sample ? sampleSVG(sample, 123, 20) : '<text x="123" y="40" text-anchor="middle" font-size="10" fill="#c4b8ef">gap</text><path d="M101 20 H145" stroke="#c4b8ef" stroke-width="2" stroke-dasharray="3 4"/>'}
   ${label === 'neon' ? `<rect x="180" y="40" width="40" height="52" rx="8" fill="#1d0f24" stroke="${glow}" stroke-width="3"/><text x="200" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="${glow}">SHOW</text>` :
      `<circle cx="200" cy="48" r="15" fill="${glow}" stroke="#c9c9d0" stroke-width="2"/>${lit ? '<g stroke="#ffe066" stroke-width="2"><path d="M200 26 V18"/><path d="M220 48 H228"/><path d="M180 48 H172"/><path d="M214 33 L220 27"/><path d="M186 33 L180 27"/></g>' : ''}`}
  </svg>`;
}
function sampleSVG(s, x, y) {
  if (s === 'graphite') return `<rect x="${x - 24}" y="${y - 5}" width="48" height="10" rx="3" fill="#4a4d66"/><rect x="${x - 20}" y="${y - 3}" width="40" height="2" fill="#a9acc8"/>`;
  if (s === 'rubber') return `<ellipse cx="${x}" cy="${y}" rx="24" ry="6" fill="none" stroke="#e8a33a" stroke-width="4"/>`;
  if (s === 'glass') return `<circle cx="${x}" cy="${y}" r="9" fill="#a9e8ff" opacity=".8"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff"/>`;
  if (s === 'wood') return `<rect x="${x - 24}" y="${y - 4}" width="48" height="8" rx="3" fill="#8a5a30"/>`;
  if (s === 'copper') return `<rect x="${x - 24}" y="${y - 3}" width="48" height="6" rx="3" fill="#d9844a"/>`;
  return '';
}
function lessonConduct(after) {
  let demo = null;
  const showSteps = () => stepper('conduct', [
    { html: () => `<p>A steady flow of electricity, like the kind that lights a bulb, needs a <b>complete path</b>, called a circuit. If there’s a gap, the bulb stays dark.</p><p>Whatever fills the gap has to let electricity through. Materials that do are <b>conductors</b>. Materials that don’t are <b>insulators</b>.</p>
       <div class="demo">${circuitSVG(demo, demo === 'copper')}</div><div class="row c"><button class="btn ghost" data-d="copper">Try copper</button><button class="btn ghost" data-d="rubber">Try rubber</button></div><p class="fb" aria-live="polite"></p>`,
      wire: p => $$('[data-d]', p).forEach(b => b.onclick = () => { demo = b.dataset.d; $('.demo', p).innerHTML = circuitSVG(demo, demo === 'copper'); $('.fb', p).textContent = demo === 'copper' ? 'Copper conducts. The bulb lights.' : 'Rubber is an insulator. No light.'; SFX[demo === 'copper' ? 'ok' : 'no'](); }) },
    { html: () => `<p>All metals conduct, like the copper wire Drab stole. But it isn’t only metals.</p><p><b>Graphite</b>, a form of carbon, conducts too, even though carbon isn’t a metal. Diamond is also carbon, and it doesn’t conduct.</p><p>The only way to know for sure is to <b>test it</b>.</p>`, doneLabel: 'Open the tester' },
  ], after, () => openTester(after, true));
  startOrTry('conduct', `<p>Neon’s sign needs electricity. Carbon has a tester and a box of samples.</p><p class="muted"><b>Let me try</b> skips straight to testing.</p>`, () => openTester(after, true), showSteps);
}
function openTester(after, isLesson) {
  let cur = null;
  const draw = p => {
    $('.demo', p).innerHTML = circuitSVG(cur, cur && ITEMS[cur].conducts);
    $('.res', p).innerHTML = SAMPLES.map(s => `<li class="${S.tested[s] === undefined ? '' : S.tested[s] ? 'yes' : 'no'}"><b>${ITEMS[s].name}</b>: ${S.tested[s] === undefined ? 'not tested' : S.tested[s] ? 'conducts (bulb lit)' : 'insulator (no light)'}</li>`).join('');
    $('[data-k=done]', p).disabled = !S.tested.graphite;
  };
  const p = openPanel(`${X}<div class="eyebrow">Activity</div><h2>Circuit Tester</h2><p>Tap a sample to clip it into the tester.</p>
    <div class="demo"></div><div class="samples">${SAMPLES.map(s => `<button class="samp" data-s="${s}"><svg viewBox="70 0 106 40" aria-hidden="true">${sampleSVG(s, 123, 20)}</svg>${ITEMS[s].name}</button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><ul class="res"></ul><div class="row"><span class="sp"></span><button class="btn" data-k="done">${isLesson ? 'Finish' : 'Done'}</button></div>`, 'lesson', null);
  $$('.samp', p).forEach(b => b.onclick = () => {
    cur = b.dataset.s; const c = ITEMS[cur].conducts; S.tested[cur] = c; SFX[c ? 'ok' : 'no']();
    $('.fb', p).textContent = c ? `${ITEMS[cur].name}: the bulb lights! It conducts.` : `${ITEMS[cur].name}: no light. It’s an insulator.`;
    draw(p); saveGame();
  });
  draw(p);
  $('[data-k=done]', p).onclick = () => { if (isLesson) finishLesson('conduct', after); else { closePanel(true); if (after) after(); } };
  p.querySelector('.close').onclick = () => { closePanel(true); if (isLesson && S.tested.graphite) finishLesson('conduct', after); };
}
/* the theater + boss circuit: place a sample in the gap */
function openCircuit(kind, onResult) {
  const owned = SAMPLES.filter(s => S.items.includes(s));
  const neon = kind === 'theater';
  const p = openPanel(`${X}<div class="eyebrow">${neon ? 'Neon’s Theater' : 'Factory shutdown panel'}</div><h2>${neon ? 'Fix the sign circuit' : 'Close the shutdown circuit'}</h2>
    <p>${neon ? 'The copper wire is gone. Tap a sample to put it in the gap.' : 'Drab pulled the copper link out of the shutdown switch. Tap a sample to put it in the gap.'}</p>
    <div class="demo">${circuitSVG(null, false, neon ? 'neon' : null)}</div>
    <div class="samples">${owned.map(s => `<button class="samp" data-s="${s}"><svg viewBox="70 0 106 40" aria-hidden="true">${sampleSVG(s, 123, 20)}</svg>${ITEMS[s].name}${S.tested[s] !== undefined ? `<small>${S.tested[s] ? 'conducted' : 'no light'}</small>` : ''}</button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row"><button class="btn ghost" data-k="hint">Ask Mom</button><span class="sp"></span></div>`, 'lesson', null);
  let hl = 0;
  $('[data-k=hint]', p).onclick = () => { const h = ['Which sample made the tester’s bulb light up?', 'Only a conductor can close the gap. Rubber, glass and dry wood are insulators.', 'Tap the graphite rod. Graphite is a form of carbon that conducts.'][Math.min(hl++, 2)]; $('.fb', p).textContent = 'Mom: ' + h; if (S.set.narr) speakText(h); };
  $$('.samp', p).forEach(b => b.onclick = () => {
    const s = b.dataset.s, ok = ITEMS[s].conducts;
    $('.demo', p).innerHTML = circuitSVG(s, ok, neon ? 'neon' : null);
    if (ok) { SFX.ok(); $('.fb', p).textContent = neon ? 'The circuit is complete. The sign is warming up…' : 'The shutdown light comes on!'; finishSolved(p, 1300, () => { if (neon) theaterSuccess(); else onResult(true); }); }
    else { SFX.no(); $('.fb', p).textContent = `Nothing. ${ITEMS[s].name} doesn’t let electricity through: it’s an insulator.`; if (!neon) { b.disabled = true; } }
  });
  p.querySelector('.close').onclick = () => { closePanel(true); if (!neon && onResult) onResult(false); };
}

/* Bond Bench: water model */
function lessonWater(after) {
  const showSteps = () => stepper('water', [
    { html: () => `<p>Water is a <b>molecule</b>: atoms joined together by bonds.</p><p>One water molecule is <b>two hydrogen atoms bonded to one oxygen atom</b>. Chemists write it H₂O. The small 2 means “two hydrogen atoms.”</p>
      <svg viewBox="0 0 200 110" class="h2o" aria-hidden="true"><line x1="100" y1="50" x2="58" y2="82" stroke="#fff" stroke-width="5"/><line x1="100" y1="50" x2="142" y2="82" stroke="#fff" stroke-width="5"/><circle cx="100" cy="48" r="26" fill="#ff5d6c"/><text x="100" y="54" text-anchor="middle" font-size="18" font-weight="800" fill="#2b0a2a">O</text><circle cx="54" cy="86" r="16" fill="#5fd0ff"/><text x="54" y="91" text-anchor="middle" font-size="14" font-weight="800" fill="#08243a">H</text><circle cx="146" cy="86" r="16" fill="#5fd0ff"/><text x="146" y="91" text-anchor="middle" font-size="14" font-weight="800" fill="#08243a">H</text></svg>
      <p class="tiny muted">The molecule is bent, not a straight line. Oxygen sits in the middle with a hydrogen on each side.</p>`, doneLabel: 'Build it' },
  ], after, () => openBuild(after));
  startOrTry('water', `<p>Bro’s Bond Bench builds <b>models</b> out of atom tokens. Your element friends stay with you; tokens are just building pieces.</p><p class="muted"><b>Let me try</b> skips straight to building.</p>`, () => openBuild(after), showSteps);
}
function openBench() {
  if (!S.lessons.includes('water')) return say([['bro', 'Welcome to the Bond Bench! First model on the list: water. Ready?']], () => lessonWater(() => {
    if (!S.flags.oxygenDone) say([['bro', 'Nice model! Go show Oxygen at the well. Oxygen’s been asking about water forever.']], updateObjective);
  }));
  openPanel(`${X}<div class="eyebrow">Bro’s Bond Bench</div><h2>Models</h2>
    <div class="models"><div class="model done"><svg viewBox="20 20 160 90" aria-hidden="true"><line x1="100" y1="50" x2="58" y2="82" stroke="#fff" stroke-width="5"/><line x1="100" y1="50" x2="142" y2="82" stroke="#fff" stroke-width="5"/><circle cx="100" cy="48" r="24" fill="#ff5d6c"/><circle cx="54" cy="86" r="15" fill="#5fd0ff"/><circle cx="146" cy="86" r="15" fill="#5fd0ff"/></svg><b>Water • H₂O</b><span>Built ✓</span></div>
    <div class="model soon"><b>More models</b><span>Unlock in later missions</span></div></div>
    <div class="row"><button class="btn ghost" data-k="again">Build water again</button></div>
    <p class="tiny muted">Models show which atoms are in a molecule and how they connect. Building one here isn’t a real chemical reaction.</p>`, '', null);
  $('[data-k=again]').onclick = () => openBuild(null);
}
function openBuild(after) {
  const tray = ['H', 'O', 'C', 'H', 'Na'];
  const slots = { L: null, M: null, R: null };
  let sel = null;
  const tokCol = { H: '#5fd0ff', O: '#ff5d6c', C: '#6b6e8a', Na: '#9b6bff' };
  const p = openPanel(`${X}<div class="eyebrow">Bond Bench</div><h2>Build a water model (H\u2082O)</h2><p>Tap an atom token, then tap a spot. Build two hydrogens bonded to one oxygen. Tap a filled spot to take its token back.</p>
    <div class="bench"><svg viewBox="0 0 240 140" class="benchsvg" aria-hidden="true"></svg>
      <button class="slot" data-s="L" style="left:18%;top:71%" aria-label="Left spot"></button><button class="slot" data-s="M" style="left:50%;top:34%" aria-label="Middle spot"></button><button class="slot" data-s="R" style="left:82%;top:71%" aria-label="Right spot"></button></div>
    <div class="tray">${tray.map((t, i) => `<button class="tok" data-i="${i}" style="--c:${tokCol[t]}" aria-label="${BYSYM[t].name} token">${t}</button>`).join('')}</div>
    <p class="fb" aria-live="polite"></p><div class="row"><button class="btn ghost" data-k="hint">Ask Mom</button><button class="btn ghost" data-k="clear">Clear</button><span class="sp"></span><button class="btn" data-k="check">Check model</button></div>
    <p class="tiny muted">Tokens are building pieces. They aren\u2019t your element friends, and nothing here uses them up.</p>`, 'lesson', null);
  const svg = $('.benchsvg', p), fb = $('.fb', p);
  const usedIdx = () => new Set(Object.values(slots).filter(Boolean).map(v => v.i));
  const draw = () => {
    const pos = { L: [44, 100], M: [120, 48], R: [196, 100] };
    let s = '';
    if (slots.M && slots.L) s += '<line x1="120" y1="48" x2="44" y2="100" stroke="#fff" stroke-width="5"/>';
    if (slots.M && slots.R) s += '<line x1="120" y1="48" x2="196" y2="100" stroke="#fff" stroke-width="5"/>';
    Object.entries(slots).forEach(([k, v]) => { const [x, y] = pos[k]; s += v ? `<circle cx="${x}" cy="${y}" r="${v.t === 'O' ? 24 : 17}" fill="${tokCol[v.t]}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#1b1030">${v.t}</text>` : `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="#c4b8ef" stroke-width="2" stroke-dasharray="4 4"/>`; });
    svg.innerHTML = s;
    const u = usedIdx();
    $$('.tok', p).forEach(b => { const i = +b.dataset.i; b.classList.toggle('used', u.has(i)); b.classList.toggle('sel', sel === i); b.setAttribute('aria-pressed', sel === i); });
  };
  $$('.tok', p).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (usedIdx().has(i)) return; sel = sel === i ? null : i; SFX.blip(); draw(); });
  $$('.slot', p).forEach(b => b.onclick = () => {
    const k = b.dataset.s;
    if (sel === null) { if (slots[k]) { slots[k] = null; SFX.blip(); draw(); } else fb.textContent = 'Tap an atom token first, then tap this spot.'; return; }
    slots[k] = { t: tray[sel], i: sel }; sel = null; SFX.blip(); fb.textContent = ''; draw();
  });
  $('[data-k=clear]', p).onclick = () => { slots.L = slots.M = slots.R = null; sel = null; fb.textContent = ''; draw(); };
  let hl = 0;
  $('[data-k=hint]', p).onclick = () => { const h = ['Water has three atoms. How many of them are hydrogen?', 'H\u2082O means two H and one O. Which one goes in the middle?', 'Put O in the middle spot, then an H in the left spot and an H in the right spot.'][Math.min(hl++, 2)]; fb.textContent = 'Mom: ' + h; if (S.set.narr) speakText(h); };
  $('[data-k=check]', p).onclick = () => {
    const L = slots.L && slots.L.t, M = slots.M && slots.M.t, R = slots.R && slots.R.t;
    if (!L || !M || !R) { fb.textContent = 'Fill all three spots first.'; SFX.no(); return; }
    if (M === 'O' && L === 'H' && R === 'H') {
      SFX.ok(); fb.textContent = 'That\u2019s water! Two hydrogens, with oxygen in the middle. H\u2082O.';
      S.flags.benchDone = true; saveGame(); updateObjective();
      $$('button', p).forEach(b => b.disabled = true); // the success can't be closed halfway
      setTimeout(() => { if (!S.lessons.includes('water')) finishLesson('water', after); else { closePanel(true); if (after) after(); } }, 1200);
      return;
    }
    SFX.no();
    const atoms = [L, M, R], nH = atoms.filter(a => a === 'H').length, nO = atoms.filter(a => a === 'O').length;
    if (atoms.some(a => a !== 'H' && a !== 'O')) fb.textContent = 'Water is only hydrogen and oxygen. Carbon and sodium aren\u2019t part of a water molecule.';
    else if (nO !== 1) fb.textContent = `That model has ${nO} oxygen atoms. Water has exactly one.`;
    else if (nH !== 2) fb.textContent = `That model has ${nH} hydrogen atoms. Water has two.`;
    else fb.textContent = 'Right atoms! But oxygen goes in the middle, with a hydrogen bonded on each side.';
  };
  draw();
}

/* ---------- join + luminary cards ---------- */
function openJoin(k, shiny, after) {
  const fr = friendInfo(k);
  SFX[shiny ? 'shiny' : 'join']();
  const sq = squish({ id: 'el', ...fr.spec }, { size: 150 });
  const p = openPanel(`<div class="join"><div class="eyebrow">New element friend</div><div class="reveal">${fxBurst(shiny ? 24 : 16, shiny ? ['#ffd23f', '#fff6c4', '#ff9ee8', '#9ff3ff'] : null)}${shiny ? sq.replace('class="sq', 'class="sq shiny pop') : sq.replace('class="sq', 'class="sq pop')}</div>
    <h2>${fr.name} joined your crew!${shiny ? ' <span class="shinytag">✨ SHINY</span>' : ''}</h2>
    <div class="stats3"><div><b>${fr.sym}</b><span>symbol</span></div><div><b>${fr.n}</b><span>protons</span></div><div><b>+10</b><span>tokens</span></div></div>
    <p>${esc(fr.fact)}</p>${shiny ? '<p class="tiny muted">A shiny is a rare color variant. Same element, same protons, extra sparkle.</p>' : ''}
    <div class="row c"><button class="btn" autofocus data-k="ok">Awesome!</button></div></div>`, 'joincard', null);
  if (S.set.narr) speakText(`${fr.name} joined your crew! ${fr.fact}`);
  $('[data-k=ok]', p).onclick = () => { closePanel(true); famAnnounce(after); };
  onA = () => $('[data-k=ok]', p).click();
}
function lumCard(L, locked) {
  return `<article class="lum ${locked ? 'locked' : ''}"><div class="lum-top"><b>${esc(L.name)}</b><span>${esc(L.years)} • ${esc(L.who)}</span></div>${locked ? `<p class="muted">Locked. ${esc(L.unlock)}.</p>` : `<p>${esc(L.story)}</p><a href="${L.link}" target="_blank" rel="noopener">Read more about ${esc(L.short || L.name.split(' ').slice(-1)[0])}</a>`}</article>`;
}
function showLum(id, after, extra) {
  const L = LUMS.find(l => l.id === id); SFX.join();
  const p = openPanel(`<div class="join lumjoin">${fxBurst(14, ['#ffd23f', '#ffe9a8', '#ff7fbf'])}<div class="eyebrow">Luminary card unlocked</div>${lumCard(L)}${extra ? `<p class="tiny muted">${esc(extra)}</p>` : ''}${voiceBar()}<div class="row c"><button class="btn" data-k="ok">Collect card</button></div></div>`, 'joincard', null);
  wireVoice(p, () => L.name + '. ' + L.story);
  $('[data-k=ok]', p).onclick = () => { closePanel(true); if (after) after(); };
}

/* ---------- menu ---------- */
let MENU_TAB = 'dex';
function openMenu(tab) {
  if (MODE !== 'world') return;
  MENU_TAB = tab || MENU_TAB;
  const tabs = [['dex', 'Dex'], ['journal', 'Journal'], ['lums', 'Scientists'], ['save', 'Save'], ['settings', 'Settings'], ['notes', 'Playtest']];
  const p = openPanel(`${X}<nav class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-t="${k}" aria-selected="${k === MENU_TAB}">${l}</button>`).join('')}</nav><div class="tabbody"></div>`, 'menu', null);
  $$('.tabs button', p).forEach(b => b.onclick = () => { MENU_TAB = b.dataset.t; $$('.tabs button', p).forEach(x => x.setAttribute('aria-selected', x === b)); renderTab(p); });
  renderTab(p);
}
function renderTab(p) {
  VIEW_GEN++;
  const tb = $('.tabbody', p);
  ({ dex: tabDex, journal: tabJournal, lums: tabLums, save: tabSave, settings: tabSettings, notes: tabNotes })[MENU_TAB](tb);
}
/* where each element can be found, for the Dex: story friends by place, wild finds by area and rarity, lab records */
const STORY_WHERE = { H: 'the Station Garden, at the very start', C: 'Tag Town: Neon’s theater', O: 'Tag Town: the old well (optional)', Ne: 'Tag Town: Neon’s theater', Na: 'Tag Town: Tag Square', Cl: 'Tag Town: the factory road',
  He: 'Periodic Pass: the Job Board', Ar: 'Periodic Pass: the Job Board', Ga: 'Periodic Pass: the Hall of Predictions', Mg: 'Nucleus Mines: the mine carts', Cu: 'Material Market: the Property Lab', Fe: 'Material Market: the Property Lab',
  N: 'Material Market: the Bond Bench', S: 'Muddle Marsh', Pt: 'Rearrangement Works: the Catalyst Lab', Ca: 'Acid Springs: the Neutralizer', K: 'The Membrane', P: 'The Nucleus' };
function dexWhere(sym) {
  if (STORY_WHERE[sym]) return { k: 'story', text: `Joins the crew in the story: ${STORY_WHERE[sym]}.` };
  const spots = Object.entries(POOLS).map(([a, P]) => ({ a, tier: ['ultra', 'rare', 'common'].find(t => P[t].includes(sym)) })).filter(x => x.tier);
  if (spots.length) return { k: 'wild', text: `Turns up at discovery sparkles: ${spots.map(x => `${AREAS[x.a] ? AREAS[x.a].name : x.a} (${TIER_NAMES[x.tier].toLowerCase()})`).join(', ')}.` };
  if (LAB_RECORDS.includes(sym)) return { k: 'lab', text: 'A lab record: print it at the Hologram Lab in the Nucleus Mines (5 Discovery Tokens a print).' };
  return { k: 'none', text: '' };
}
function tabDex(tb, view) {
  view = view || tabDex.view || 'friends'; tabDex.view = view;
  const have = TABLE.filter(e => S.friends[e.sym]), shinies = have.filter(e => S.friends[e.sym].shiny).length;
  const story = STORY_FRIENDS.filter(k => S.friends[k]).length, labs = LAB_RECORDS.filter(k => S.friends[k]).length;
  const cellHtml = e => {
    const mine = S.friends[e.sym], w = dexWhere(e.sym).k;
    const cls = mine ? 'have' : w === 'story' ? 'mission' : w === 'lab' ? 'lab' : 'future';
    return `<button class="pt ${cls} ${mine && mine.shiny ? 'shn' : ''} ${S.cos.includes('fam-' + e.cat) ? 'famdone' : ''}" style="grid-row:${e.row + (e.row >= 9 ? 1 : 0)};grid-column:${e.col}" data-n="${e.n}" aria-label="${e.name}, ${mine ? 'found' : 'not found yet'}"><i>${e.n}</i><b>${mine || w !== 'story' ? e.sym : '?'}</b></button>`;
  };
  const sq = (k, sil) => { const f = S.friends[k], q = squish({ id: 'el', ...elSpec(k) }, { size: 56, sil }); return f && f.shiny ? q.replace('class="sq', 'class="sq shiny') : q; };
  const list = view === 'friends' ? STORY_FRIENDS.map(k => BYSYM[k]).sort((a, b) => a.n - b.n) : have;
  tb.innerHTML = `<h2>Element Dex</h2><p class="muted">${have.length} of 118 elements met • ${story} of ${STORY_FRIENDS.length} story friends • ${labs} of ${LAB_RECORDS.length} lab records • ${shinies} shiny</p>
    <div class="seg mini" role="radiogroup" aria-label="Dex view">${[['friends', 'Story friends'], ['all', 'Everyone I’ve met'], ['table', 'Periodic table']].map(([v, l]) => `<button role="radio" aria-checked="${view === v}" data-v="${v}">${l}</button>`).join('')}</div>
    ${have.length >= 4 ? `<div class="row"><button class="btn ghost" data-k="quiz">Element quiz</button><span class="tiny muted">${S.flags.quizBest ? `Best: ${S.flags.quizBest} of 10` : 'Ten quick questions about elements you’ve met'}</span></div>` : ''}
    <div class="frdetail" aria-live="polite"></div>
    ${view === 'table' ? `<p class="tiny muted">Bright: met. Dashed “?”: a story friend still ahead. Blue-edged: a lab record. Faint: waiting at discovery sparkles. Tap any square to see where to look. Scroll sideways to see it all.</p>
    <div class="ptwrap"><div class="ptable">${TABLE.map(cellHtml).join('')}<div class="ptgap" style="grid-row:6;grid-column:3">57–71</div><div class="ptgap" style="grid-row:7;grid-column:3">89–103</div></div></div>`
    : `<div class="friends">${list.map(e => { const f = S.friends[e.sym]; return `<button class="fr" data-k="${e.sym}" ${f ? '' : 'aria-label="Not found yet"'}>${sq(e.sym, !f)}<span>${f ? e.sym + ' • ' + e.name : '???'}</span>${f && S.flags.buddy === e.n ? '<small class="walking">walking with you</small>' : ''}</button>`; }).join('') || '<p class="muted">No friends yet.</p>'}</div>`}
    ${S.events.length ? `<h3>Event visitors</h3><ul class="plain">${S.events.filter(id => EVENT_FINDS[id]).map(id => `<li>✨ ${esc(EVENT_FINDS[id].name)}</li>`).join('')}</ul>` : ''}
    <p class="tiny muted">How rare a find is in this game is a game setting for fun. It is not how common an element is in nature.</p>`;
  $$('[data-v]', tb).forEach(b => b.onclick = () => tabDex(tb, b.dataset.v));
  const qz = $('[data-k=quiz]', tb); if (qz) qz.onclick = () => { closePanel(true); openQuiz(() => openMenu('dex')); };
  $$('.fr', tb).forEach(b => b.onclick = () => showFriend(tb, b.dataset.k));
  $$('.pt', tb).forEach(b => b.onclick = () => { showFriend(tb, TABLE[+b.dataset.n - 1].sym); tb.querySelector('.frdetail').scrollIntoView({ block: 'nearest' }); });
}
function showFriend(tb, k) {
  const d = $('.frdetail', tb), f = S.friends[k], e = BYSYM[k], fr = FRIENDS[k], info = friendInfo(k), w = dexWhere(k);
  if (!f) { d.innerHTML = `<div class="card"><b>${w.k === 'story' ? '??? (a story friend)' : `${e.name} (${e.sym}) • atomic number ${e.n}`}</b><p class="muted">Not met yet. ${esc(w.text)}</p></div>`; return; }
  const chats = CHATS.filter(c => S.friends[c[0]] && S.friends[c[1]] && (c[0] === k || c[1] === k));
  const D = ELFACTS[k], lab = LAB_RECORDS.includes(k);
  d.innerHTML = `<div class="card"><h3>${e.name} (${e.sym})${f.shiny ? ' <span class="shinytag">✨ shiny</span>' : ''}${lab ? ' <span class="tiny">• lab record (hologram)</span>' : ''}</h3>
    <p><b>Atomic number ${e.n}</b>: every ${e.name.toLowerCase()} atom has ${e.n} proton${e.n === 1 ? '' : 's'}. ${fr ? esc(fr.group) : esc(CATS[e.cat].name) + '.'}</p>
    ${fr ? `<p>${esc(fr.personality)}</p>` : ''}<p>${esc(info.fact)}</p>
    ${D && D.pred ? '<p class="tiny muted">Some of this element’s properties have never been measured, because only a few atoms have ever been made. Those are predictions. Its family here is the column it sits in.</p>' : ''}
    ${f.shiny ? '<p class="tiny muted">Shiny is a rare color for your collection. It’s the same element with the same protons, not a different isotope.</p>' : ''}
    <p class="tiny muted">Source: <a href="${srcFor(k)}" target="_blank" rel="noopener">Royal Society of Chemistry periodic table</a>. ${esc(w.text)}</p>
    <div class="row">${aiFriendReady() ? `<button class="btn ghost" data-k="talk">Talk with ${esc(e.name)}</button>` : ''}${chats.length ? `<button class="btn ghost" data-k="chat">Hear a chat</button>` : ''}<button class="btn ghost" data-k="buddy">${S.flags.buddy === e.n ? 'Stop walking together' : 'Walk with me'}</button></div>${!chats.length && fr ? `<p class="tiny muted">Make more friends to hear ${e.name} chat with them.</p>` : ''}</div>`;
  const bb = $('[data-k=buddy]', d); if (bb) bb.onclick = () => { setBuddy(k); showFriend(tb, k); };
  const tk = $('[data-k=talk]', d); if (tk) tk.onclick = () => openFriendTalk(k, () => openMenu('dex'));
  const cb = $('[data-k=chat]', d);
  if (cb) cb.onclick = () => { const c = chats[(rnd() * chats.length) | 0]; closePanel(true); say([[c[0], c[2]], [c[1], c[3]]], () => openMenu('dex')); };
}
const ATLAS = [
  { flag: 'transportDone', name: 'Cell membrane', desc: 'A thin, oily double layer with protein channels, carriers and pumps. It decides what gets in and out.', where: 'Animal, plant and bacterial cells' },
  { flag: 'fogDone', name: 'Cytoplasm', desc: 'The jelly-like inside of a cell, where many jobs happen, including the first steps of breaking down glucose.', where: 'Animal, plant and bacterial cells' },
  { flag: 'copyDone', name: 'Nucleus', desc: 'Holds most of the cell’s DNA behind a double envelope with pores. (Mitochondria keep a little DNA of their own.)', where: 'Animal, plant and fungus cells, and protists (not bacteria)' },
  { flag: 'proteinDone', name: 'Ribosomes and rough ER', desc: 'Ribosomes read RNA and build proteins. Many sit on the rough endoplasmic reticulum.', where: 'Ribosomes: almost every kind of cell (a mature red blood cell has lost its own)' },
  { flag: 'deliverDone', name: 'Golgi and vesicles', desc: 'The Golgi tags and sorts proteins; vesicles carry them where they’re needed.', where: 'Animal, plant and fungus cells, and most protists (not bacteria)' },
  { flag: 'junkDone', name: 'Lysosome', desc: 'A recycling center that breaks worn-out parts into reusable building blocks.', where: 'Animal cells (plants use their vacuole for some of this)' },
  { flag: 'respDone', name: 'Mitochondrion', desc: 'Releases energy from food molecules and captures it in ATP.', where: 'Animal, plant and fungus cells, and most protists (not bacteria)' },
  { flag: 'photoDone', name: 'Chloroplast', desc: 'Captures light energy and stores it in sugar (photosynthesis).', where: 'Plant cells (not animal cells)' },
  { flag: 'plantSortDone', name: 'Cell wall and central vacuole', desc: 'A tough outer wall and a big water-filled sac that keep a plant cell firm.', where: 'Plant cells (bacteria and fungi have their own kinds of wall)' },
  { flag: 'bactSortDone', name: 'Nucleoid', desc: 'The region where a bacterium’s DNA sits, with no envelope around it.', where: 'Bacteria' },
  { flag: 'skinOrderDone', name: 'Skin cells', desc: 'Made in the bottom layer of the skin, pushed up, filled with keratin and flattened, then a tough, dead scale that flakes off. Melanin sits over each nucleus like an umbrella.', where: 'Your skin (the Captain’s)' },
  { flag: 'pondSortDone', name: 'Paramecium', desc: 'A single-celled protist from pond water: two nuclei, food vacuoles, contractile vacuoles that pump out extra water, and thousands of cilia for swimming and feeding. No cell wall.', where: 'In pond water (Dad’s rain barrel)' },
  { flag: 'yeastSortDone', name: 'Yeast cell', desc: 'A single-celled fungus: nucleus, mitochondria, a vacuole and a tough cell wall (not made of cellulose), but no chloroplasts. It takes in sugar and makes new cells by budding.', where: 'In bread dough (Mom’s)' },
  { flag: 'cheekSortDone', name: 'Cheek cell', desc: 'A flat, scale-like animal cell from the lining of the mouth: nucleus, membrane, mitochondria, and no cell wall.', where: 'Inside your cheek (Bro’s)' },
  { flag: 'nerveOrderDone', name: 'Nerve cell', desc: 'A cell body with the nucleus, branches that pick up signals, and a long axon that sends them on. A signal is sodium rushing in and potassium flowing out, patch by patch.', where: 'Nerves (the one that moves Mom’s radio-button finger)' },
  { flag: 'muscleSortDone', name: 'Muscle fiber', desc: 'One long cell with many nuclei and lots of mitochondria, packed with protein filaments that slide to make it contract.', where: 'Skeletal muscle (Dad’s forearm)' },
  { flag: 'bloodSortDone', name: 'Red blood cell', desc: 'A flexible disc packed with hemoglobin, which carries oxygen. A mature one has no nucleus, no mitochondria and no ribosomes.', where: 'Human blood' },
];
function tabJournal(tb) {
  const L = S.lessons.map(id => `<li><b>${esc(LESSONS[id].title)}</b> ✓</li>`).join('') || '<li class="muted">No lessons yet.</li>';
  tb.innerHTML = `<h2>Journal</h2>${logHtml()}${goalsHtml()}<h3>Lessons</h3><ul class="plain">${L}</ul>
    ${S.lessons.length ? `<div class="row"><select class="relearn">${S.lessons.map(id => `<option value="${id}">${esc(LESSONS[id].title)}</option>`).join('')}</select><button class="btn ghost" data-k="again">Replay lesson</button></div>` : ''}
    <h3>Kit</h3><ul class="plain">${S.items.map(i => `<li><b>${ITEMS[i].name}</b>: ${esc(ITEMS[i].desc)}${S.tested[i] !== undefined ? ` <em>Tested: ${S.tested[i] ? 'conducts' : 'insulator'}.</em>` : ''}</li>`).join('')}</ul>
    ${badgesHtml()}
    ${questsHtml()}
    ${campHtml()}
    ${postcardsHtml()}
    <h3>Cell Atlas</h3><p class="tiny muted">Cell parts you’ve repaired or explored.</p><div class="atlas">${ATLAS.map(a => { const got = S.flags[a.flag]; return `<div class="card ${got ? '' : 'no'}"><b>${got ? esc(a.name) : '???'}</b><p class="tiny">${got ? esc(a.desc) : 'Not found yet.'}</p>${got ? `<p class="tiny muted">${esc(a.where)}</p>` : ''}</div>`; }).join('')}</div>
    ${sizesHtml()}
    <h3>How this game models science</h3>${MODEL_NOTES.map(([t, d]) => `<details><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join('')}`;
  const a = $('[data-k=again]', tb); if (a) a.onclick = () => { const id = $('.relearn', tb).value; closePanel(true); openLesson(id, () => { }); };
  $$('[data-ct]', tb).forEach(b => b.onclick = () => replayCamp(b.dataset.ct, () => openMenu('journal')));
  drawPostcards(tb);
  journalJump(tb);
}
/* the Journal's size lineup: every cell the Captain has visited on one ruler, from a micrometer to a meter, where each
   step is ten times the one before (sizes as on the Shrink Drive screens; see docs/SCIENCE.md) */
const CELL_SIZES = [
  { need: 'bactArrive', name: 'Bacterium', lo: 1, hi: 2, text: '1 to 2 µm long', col: '#3ab8a8' },
  { need: 'yeastArrive', name: 'Yeast cell', lo: 5, hi: 10, text: '5 to 10 µm across', col: '#d0a650' },
  { need: 'bloodArrive', name: 'Red blood cell', lo: 7, hi: 8, text: '7 to 8 µm across', col: '#d8384e' },
  { need: 'plantArrive', name: 'Leaf cell', lo: 20, hi: 100, text: '20 to 100 µm long', col: '#3aa84a' },
  { need: 'cheekArrive', name: 'Cheek cell', lo: 54, hi: 77, text: 'tens of µm across; sizes vary (one study’s group averages: about 54 to 77 µm)', col: '#5a7ae0' }, // the bar spans those averages, not every cheek cell
  { need: 'pondArrive', name: 'Paramecium', lo: 200, hi: 300, text: '0.2 to 0.3 mm long', col: '#7ac4b8' },
  { need: 'muscleArrive', name: 'Muscle fiber', lo: 1000, hi: 300000, text: 'millimeters to tens of centimeters long', col: '#b0405a' },
  { need: 'nerveArrive', name: 'Nerve cell', lo: 500000, hi: 1000000, text: 'long axons: up to about a meter (spine to toe)', col: '#7a5ad0' }];
const SIZE_TICKS = ['1 µm', '10 µm', '0.1 mm', '1 mm', '1 cm', '10 cm', '1 m'];
function sizesHtml() {
  const got = CELL_SIZES.filter(c => S.flags[c.need]); if (!got.length) return '';
  const at = v => (Math.log10(v) / 6 * 100).toFixed(2);
  return `<h3>Cell sizes</h3><p class="tiny muted">The cells you’ve measured so far, on one ruler (${got.length} of ${CELL_SIZES.length}). Each step along it is ten times bigger than the one before. The dashed line is about the smallest thing you can see without a microscope (0.1 mm).</p>
    <div class="sizes">${got.map(c => `<div class="szr"><div><b>${esc(c.name)}</b> <span class="tiny muted">${esc(c.text)}</span></div><div class="szt" aria-hidden="true"><i style="left:${at(c.lo)}%;width:${(at(c.hi) - at(c.lo)).toFixed(2)}%;background:${c.col}"></i></div></div>`).join('')}
    <div class="szax" aria-hidden="true">${SIZE_TICKS.map((l, i) => `<span style="left:${(i / 6 * 100).toFixed(2)}%">${l}</span>`).join('')}</div></div>`;
}
/* the Journal grows long after the campaign, so a row of links at the top jumps to each section */
const JUMP_NAMES = { 'Captain’s log': 'Log', 'Goals': 'Goals', 'Cell sizes': 'Sizes', 'Element families': 'Families', 'Side quests': 'Quests', 'Campfire talks': 'Talks', 'How this game models science': 'Science' };
function journalJump(tb) {
  const hs = $$('h3', tb); if (hs.length < 4) return;
  const nav = document.createElement('nav'); nav.className = 'jump'; nav.setAttribute('aria-label', 'Journal sections');
  nav.innerHTML = hs.map((h, i) => `<button type="button" data-j="${i}">${esc(JUMP_NAMES[h.textContent] || h.textContent)}</button>`).join('');
  $('h2', tb).after(nav);
  $$('button', nav).forEach(b => b.onclick = () => hs[+b.dataset.j].scrollIntoView({ block: 'start', behavior: S.set.reduced ? 'auto' : 'smooth' }));
}
function tabLums(tb) {
  tb.innerHTML = `<h2>Luminary cards</h2><p class="muted">Real scientists connected to what you’re discovering. ${S.lums.length} of ${LUMS.length} found. Cards are optional discoveries; tap a locked card to see where to look.</p>${LUMS.map(L => lumCard(L, !S.lums.includes(L.id))).join('')}`;
}
function tabSave(tb) {
  VIEW_GEN++;
  tb.innerHTML = `<h2>Save</h2><p>Your game saves itself after big moments and every time you rest at the campfire. <b id="saveWhen"></b></p>
    <div class="row"><button class="btn" data-k="now">Save now</button></div>
    <h3>Backup file</h3><p class="tiny muted">Download a backup file of ${esc(S.name)}’s game. Each file holds one player, so back up each player separately. Keep it outside this browser (Files, Downloads or a cloud drive): clearing website data or private browsing can erase saves kept in the browser. Restore it from the title screen or below, even in a new browser.</p>
    <div class="row"><button class="btn" data-k="download">Download save backup</button></div><p class="tiny dlnote" aria-live="polite"></p>
    <p class="tiny muted">No internet? After you’ve opened the game once online, it opens without internet on this device too.</p>
    <h3>Save Code</h3><p class="tiny muted">A Save Code moves your game to another device or browser. Saves live in this browser only, and clearing website data or private browsing can erase them, so keeping a code is a good backup.</p>
    <div class="row"><button class="btn ghost" data-k="show">Show my Save Code</button><button class="btn ghost" data-k="copy" hidden>Copy</button></div><textarea class="code" readonly hidden aria-label="Your Save Code"></textarea>
    <h3>Load a backup or code</h3><p class="tiny muted">Choose a backup file or paste an Atom Underground Save Code to load it, or paste a Squish Cosmos Save Code to unlock a crew bonus. You’ll see what’s in it first; nothing changes until you choose. Squish Cosmos codes don’t change this game’s progress or your Squish Cosmos game.</p>
    <div class="row"><label class="btn ghost filebtn">Choose a backup file<input class="backup-file" type="file" accept=".txt,text/plain" aria-label="Choose a backup file"></label></div>
    <textarea class="paste" maxlength="${MAX_RAW_SAVE_CODE_LENGTH}" aria-label="Paste a Save Code" placeholder="Paste a code here"></textarea><div class="row"><button class="btn ghost" data-k="check">Check code</button></div><div class="preview" aria-live="polite"></div>
    <h3>Player</h3><div class="row"><button class="btn ghost" data-k="title">Switch player</button></div>`;
  $('#saveWhen').textContent = S.saved ? 'Last saved ' + new Date(S.saved).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' }) + '.' : 'Not saved yet.';
  $('[data-k=now]', tb).onclick = () => { if (saveGame()) { toast('Saved!'); tabSave(tb); } };
  $('[data-k=show]', tb).onclick = () => { const ta = $('.code', tb); ta.hidden = false; ta.value = makeSaveCode(); ta.select(); $('[data-k=copy]', tb).hidden = false; };
  /* the copy finishes later: it only selects, falls back or reports if this screen, this player and these controls are still current */
  $('[data-k=copy]', tb).onclick = async () => {
    const ta = $('.code', tb), btn = $('[data-k=copy]', tb), code = ta.value, live = viewScope();
    const still = () => live() && ta.isConnected && btn.isConnected && ta.value === code;
    let ok = false;
    try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(code); ok = true; } } catch (e) { ok = false; }
    if (!still()) return;
    if (!ok) { try { ta.focus(); ta.select(); ok = document.execCommand('copy') === true; } catch (e) { ok = false; } }
    if (!still()) return;
    if (ok) toast('Save Code copied.');
    else { try { ta.select(); } catch (e) { } toast('Couldn’t copy it automatically. The code is selected: copy it by hand (press and hold, then Copy).', 5200); }
  };
  $('[data-k=check]', tb).onclick = () => importFlow($('.paste', tb).value, $('.preview', tb), false);
  $('[data-k=download]', tb).onclick = () => {
    const r = downloadSaveBackup(), n = $('.dlnote', tb);
    if (n) { n.textContent = r.msg; n.className = 'tiny dlnote ' + (r.ok ? 'good' : 'bad'); }
    if (r.ok) toast('Backup download requested.'); else { SFX.no(); toast(r.msg, 5200); }
  };
  wireBackupRestore(tb, false);
  $('[data-k=title]', tb).onclick = () => { if (!saveGame()) { toast('Couldn’t save, so this game stays open. Copy a Save Code here before switching players.', 5200); return; } closePanel(true); toTitle(); };
}
function importFlow(code, out, fromTitle) {
  const r = readSaveCode(code);
  if (r.err) { out.innerHTML = `<p class="bad">${esc(r.err)}</p>`; SFX.no(); return; }
  if (r.kind === 'sc') {
    out.innerHTML = `<div class="card"><b>Squish Cosmos Save Code found!</b><p>${Object.keys(r.data.cr || {}).length} squishes collected out in space.</p>${fromTitle ? '<p>Start or pick an Atom Underground player first, then load this code from Menu → Save to unlock the bonus.</p>' : '<div class="row"><button class="btn" data-k="bonus">Unlock the Cosmos Crew bonus</button></div>'}</div>`;
    const b = $('[data-k=bonus]', out);
    if (b) b.onclick = () => {
      if (!S.cos.includes('cosmos')) S.cos.push('cosmos');
      if (r.data.color && CAPTAIN_COLORS[r.data.color]) S.color = r.data.color;
      S.flags.cosmosBonus = true; saveGame(); updateHud(); SFX.shiny();
      out.innerHTML = '<p class="good">Cosmos Crew badge unlocked! Look for the \u2605 next to your name.</p>';
    };
    return;
  }
  const d = r.data;
  /* a PIN-locked save stays locked when it moves: the same PIN is needed to load it anywhere */
  const unlock = then => {
    if (!d.lock) return then();
    pinPad(`${esc(d.name)}\u2019s save is PIN-locked. Enter its PIN`, pin => { if (pinHash(pin) === d.lock) { then(); return true; } return false; },
      () => toast('There\u2019s no PIN reset. Without the PIN, this save can\u2019t be loaded, so start a new game instead.', 5000));
  };
  out.innerHTML = `<div class="card"><b>Atom Underground save${d.lock ? ' \uD83D\uDD12' : ''}</b><p>${esc(saveSummary(d))}</p>${d.lock ? '<p class="tiny muted">This save is PIN-locked. You\u2019ll need its PIN to load it.</p>' : ''}<p class="tiny muted">Saved ${d.saved ? new Date(d.saved).toLocaleString() : 'unknown time'}.</p>
    <div class="row">${fromTitle ? '<button class="btn" data-k="new">Load as a new player</button>' : `<button class="btn" data-k="replace">Replace ${esc(S.name)}’s game</button><button class="btn ghost" data-k="new">Load as a new player</button>`}</div></div>`;
  const rep = $('[data-k=replace]', out);
  if (rep) rep.onclick = () => {
    if (!confirm(`Replace ${S.name}\u2019s game with ${d.name}\u2019s save? ${S.name}\u2019s current progress will be replaced (the previous save is kept as a backup until the next save).`)) return;
    unlock(() => {
      const keepId = PID; S = mergeState(d); S.id = keepId;
      const list = plist(), me = list.find(x => x.id === keepId); if (me) { me.name = S.name; delete me.pin; me.lock = S.lock || null; } psave(list);
      saveGame(); closePanel(true); startGame();
    });
  };
  $('[data-k=new]', out).onclick = () => unlock(() => {
    if (!fromTitle && PID && !saveGame()) { toast('Couldn’t save this game first, so nothing was loaded. Copy a Save Code before switching.', 5200); return; }
    const id = 'p' + Date.now().toString(36); const list = plist(); list.push({ id, name: d.name, lock: d.lock || null }); psave(list);
    PID = id; S = mergeState(d); S.id = id; saveGame(); closePanel(true); startGame();
  });
}
function tabSettings(tb) {
  const st = S.set;
  const tracks = Object.entries(ALL_TRACKS).map(([k, t]) => `<option value="${k}" ${st.track === k ? 'selected' : ''}>${esc(t.name)} • ${esc(t.by)}</option>`).join('');
  tb.innerHTML = `<h2>Settings</h2>
   <fieldset><legend>Sound</legend>
    <label class="tog"><input type="checkbox" data-s="music" ${st.music ? 'checked' : ''}> Music</label>
    <label class="sl">Music volume <input type="range" min="0" max="10" data-r="vol" value="${st.vol}"></label>
    <label class="sl">Music <select data-sel="track"><option value="mix" ${st.track === 'mix' ? 'selected' : ''}>Mix (changes with the scene)</option>${tracks}</select></label>
    <label class="tog"><input type="checkbox" data-s="sfx" ${st.sfx ? 'checked' : ''}> Sound effects</label>
    <label class="sl">Effects volume <input type="range" min="0" max="10" data-r="sfxVol" value="${st.sfxVol}"></label>
    <label class="tog"><input type="checkbox" data-s="narr" ${st.narr ? 'checked' : ''} ${VOICE.ok ? '' : 'disabled'}> Read text aloud${VOICE.ok ? '' : ' (not available here)'}</label>
    <label class="sl">Voice volume <input type="range" min="0" max="10" data-r="voiceVol" value="${st.voiceVol}"></label>
    <p class="tiny muted">All music is public-domain classical, played by the game\u2019s own synthesizer. Voices depend on your device. On iPhone and iPad, game sound is muted while the silent switch is on.</p></fieldset>
   <fieldset><legend>Reading</legend>
    <label class="sl">Text size <select data-sel="text">${[['s', 'Small'], ['m', 'Medium'], ['l', 'Large'], ['xl', 'Extra large']].map(([v, l]) => `<option value="${v}" ${st.text === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="tog"><input type="checkbox" data-s="instant" ${st.instant ? 'checked' : ''}> Show text instantly</label>
    <label class="tog"><input type="checkbox" data-s="reduced" ${st.reduced ? 'checked' : ''}> Reduce motion and flashing</label></fieldset>
   <fieldset><legend>Challenge</legend>
    <div class="seg" role="radiogroup" aria-label="Dodge difficulty">${[['chill', 'Chill', 'Slower dodging'], ['normal', 'Normal', 'Just right'], ['challenge', 'Challenge', 'Faster dodging']].map(([v, l, d]) => `<button role="radio" aria-checked="${st.diff === v}" data-d="${v}"><b>${l}</b><span>${d}</span></button>`).join('')}</div>
    <label class="tog"><input type="checkbox" data-s="nodmg" ${st.nodmg ? 'checked' : ''}> No-damage mode (hazards can’t lower your shields)</label>
    <p class="tiny muted">Difficulty only changes the dodging. The science and your rewards stay the same.</p></fieldset>
   <fieldset><legend>Controls</legend><label class="tog"><input type="checkbox" data-s="lefty" ${st.lefty ? 'checked' : ''}> Left-handed (buttons on the left)</label>
    <p class="tiny muted">Touch: tap the map to walk there; tap someone or something to walk up to it and press A. The pad and buttons work too.</p>
    <p class="tiny muted">Keyboard: arrows or WASD to move, Z / Space / Enter for A, X / Esc for B, M for menu. A mouse click walks like a tap.</p>
    <p class="tiny muted">A small green <b>A</b> bubble shows over someone or something you’re facing that you can talk to or use.</p></fieldset>`;
  // speaking inside the tap that turns read-aloud on is what lets iPhone voice later lines automatically
  $$('[data-s]', tb).forEach(i => i.onchange = () => { st[i.dataset.s] = i.checked; applySettings(); saveGame(); if (i.dataset.s === 'narr' && i.checked) speakText('Read aloud is on.', true); });
  $$('[data-r]', tb).forEach(i => i.oninput = () => { st[i.dataset.r] = +i.value; applySettings(); });
  $$('[data-r]', tb).forEach(i => i.onchange = () => saveGame());
  $$('[data-sel]', tb).forEach(i => i.onchange = () => { st[i.dataset.sel] = i.value; if (i.dataset.sel === 'track') { musicStop(); music(MUS.want || 'explore'); } applySettings(); saveGame(); });
  $$('[data-d]', tb).forEach(b => b.onclick = () => { st.diff = b.dataset.d; $$('[data-d]', tb).forEach(x => x.setAttribute('aria-checked', x === b)); saveGame(); });
}
function applySettings() {
  document.documentElement.dataset.text = S.set.text;
  document.body.classList.toggle('reduced', !!S.set.reduced);
  document.body.classList.toggle('lefty', !!S.set.lefty);
  if (!S.set.narr) speakStop();
  musicRefresh();
}
const MORE = ['Exploring', 'Collecting', 'Experiments', 'Jokes', 'Dodging'];
function feedbackBlock() {
  return `<p><b>What do you want more of?</b> Pick as many as you like.</p><div class="more">${MORE.map(m => `<button class="moreb" aria-pressed="${S.feedback.more.includes(m)}" data-m="${m}">${m}</button>`).join('')}</div>
    <label class="sl block">Anything else? (confusing parts, ideas, favorite moments)<textarea class="note" maxlength="1200">${esc(S.feedback.note || '')}</textarea></label>`;
}
function wireFeedback(root) {
  $$('.moreb', root).forEach(b => b.onclick = () => { const m = b.dataset.m, a = S.feedback.more; const i = a.indexOf(m); if (i >= 0) a.splice(i, 1); else a.push(m); b.setAttribute('aria-pressed', i < 0); saveGame(); });
  const n = $('.note', root); if (n) n.onchange = () => { S.feedback.note = n.value; saveGame(); };
}
function tabNotes(tb) {
  const mins = Math.round(S.playMs / 60000);
  tb.innerHTML = `<h2>Playtest notes</h2>${feedbackBlock()}
    <h3>Stats</h3><ul class="plain"><li>Time played: about ${mins} minute${mins === 1 ? '' : 's'}</li><li>Elements met: ${Object.keys(S.friends).length} of 118 (${Object.values(S.friends).filter(x => x.shiny).length} shiny); story friends ${STORY_FRIENDS.filter(k => S.friends[k]).length} of ${STORY_FRIENDS.length}</li><li>Lessons: ${S.lessons.length} of ${Object.keys(LESSONS).length}</li><li>Wishes made: ${S.wishes}</li><li>Where: ${esc(saveSummary(S).split('. ').slice(1).join('. ').replace(/\.$/, ''))}</li></ul>
    <div class="row"><button class="btn ghost" data-k="copy">Copy notes</button></div>`;
  wireFeedback(tb);
  $('[data-k=copy]', tb).onclick = async () => {
    const txt = `Atom Underground playtest (${S.name})\nWants more: ${S.feedback.more.join(', ') || '(none picked)'}\nNotes: ${S.feedback.note || '(none)'}\nTime: ${mins} min | Elements ${Object.keys(S.friends).length}/118 | Lessons ${S.lessons.length}/${Object.keys(LESSONS).length} | Wishes ${S.wishes} | ${saveSummary(S).split('. ').slice(1).join('. ').replace(/\.$/, '')}`;
    try { await navigator.clipboard.writeText(txt); toast('Notes copied.'); } catch (e) { toast('Couldn’t copy here. Notes are saved with this player.'); }
  };
}

/* ---------- mission complete ---------- */
function missionComplete() {
  S.flags.missionDone = true; saveGame();
  const have = Object.keys(S.friends).length;
  const p = openPanel(`<div class="join"><div class="eyebrow">Mission complete</div><h2>Drab\u2019s outpost is shut down!</h2>
    <div class="reveal">${capSquish({ size: 120, bob: true })}${squish(FOX, { size: 90, bob: true })}</div>
    <div class="stats3"><div><b>${have}/6</b><span>friends</span></div><div><b>${S.tokens}</b><span>tokens</span></div><div><b>${S.lessons.length}/4</b><span>lessons</span></div></div>
    ${feedbackBlock()}
    <p class="tiny muted">Next: talk to Bro at the factory gate. His freight lift goes deeper into the Element Underground, toward Drab\u2019s real factory${have < 6 ? '. You can also find the friends you missed first' : ''}.</p>
    <div class="row c"><button class="btn" data-k="ok">Keep going</button></div></div>`, 'joincard', null);
  wireFeedback(p);
  $('[data-k=ok]', p).onclick = () => { closePanel(true); setMode('world'); music('explore'); updateObjective(); };
}
