/* ===================== ATOM UNDERGROUND — ENCOUNTERS (SCAN / ACT / KIT / BUILD + dodge rounds) ===================== */
const ENCS = {
  hydrogen: { k: 'H', protons: 1, pattern: 'bubbles', music: 'battle', tutorial: true,
    intro: 'A tiny squish floats up and blinks at you. It’s barely there!',
    scan: ['Scanner: 1 proton. Atomic number 1.', 'Hydrogen (H): the smallest, simplest element. A neutral hydrogen atom has 1 proton and 1 electron.'],
    acts: [
      { label: 'Invite it along', ok: true, msg: 'Hydrogen does a happy little spin. “Me? Come WITH you? I’ve been waiting since the Big Bang!”' },
      { label: 'Ask it to grow bigger', ok: false, msg: 'Hydrogen puffs out its cheeks. Nothing happens. Adding a proton would make it a different element (helium!), and wishing can’t do that.' },
      { label: 'Tell it a joke', ok: false, msg: '“Why is hydrogen never lonely? It’s everywhere.” Hydrogen giggles, but it’s waiting for something else.' }],
    hints: ['Encounters are puzzles. SCAN first to learn about the squish.', 'Hydrogen seems to want to come with you. Look in the ACT menu.', 'Choose ACT, then “Invite it along.”'] },
  sodium: { k: 'Na', protons: 11, tag: 'Ne', pattern: 'dart', music: 'battle', identify: true,
    intro: 'The squish with the “Ne” tag is bouncing off the walls.',
    scan: ['Scanner: 11 protons. The tag says Ne (neon).', 'A neutral atom with 11 protons also has 11 electrons. Neon always has exactly 10 protons. Something doesn’t add up.'],
    acts: [
      { label: 'Check the element table', identify: true },
      { label: 'Agree it’s neon', ok: false, msg: '“Thank you! I KNEW it!” But the scanner still reads 11 protons, and neon always has 10. Tags can lie. Protons can’t.' },
      { label: 'Take away an electron to fix it', ok: false, msg: 'Changing electrons only changes an atom’s charge. It stays the same element. To find out who this is, use the proton count.' }],
    hints: ['Tags can lie. What can’t change without changing the element?', 'SCAN reads the proton count. Then ACT → Check the element table and find that number.', 'The scanner says 11 protons. On the table, number 11 is Na, sodium. Choose ACT → Check the element table → Na.'],
    reveal: [['Na', 'SODIUM! I’m SODIUM! That’s why I can’t sit still! Alkali metals are NOT chill!'], ['mom', 'Sodium is a very reactive metal. Neon is a calm noble gas. No wonder that tag felt wrong.']] },
  chlorine: { k: 'Cl', protons: 17, tag: 'Ar', pattern: 'reach', music: 'battle', identify: true,
    intro: '“Argon” is blocking the road with its arms crossed, reaching for anything that passes.',
    scan: ['Scanner: 17 protons. The tag says Ar (argon).', 'Argon has 18 protons. This one has 17. One proton makes all the difference.'],
    acts: [
      { label: 'Check the element table', identify: true },
      { label: 'Agree it’s argon', ok: false, msg: 'Argon is a calm noble gas with 18 protons. The scanner reads 17. Close isn’t the same element.' },
      { label: 'Offer it an electron', ok: false, msg: '“Ooh, gimme!” It reaches for one. But electrons don’t change who an atom is. Find its real name first.' }],
    hints: ['Argon has 18 protons. Does the scanner agree?', 'SCAN this one, then ACT → Check the element table and match the number.', 'The scanner reads 17 protons. Number 17 is Cl, chlorine. Choose ACT → Check the element table → Cl.'],
    reveal: [['Cl', '…Fine. I’m CHLORINE. I have opinions about that tag. Mostly that it was WRONG.'], ['mom', 'Chlorine sits right next to argon on the table. Argon is a calm noble gas. Chlorine is famous for reacting.']] },
  drab: { boss: true, pattern: 'stamp', music: 'boss' },
};

const ENC = { def: null, id: null, state: 'choose', scanned: false, scanDetail: false, phase: 1, power: 3, resA: false, resB: false, scanA: false, scanB: false, onDone: null, hl: 0 };
const AR = { W: 240, H: 140, cv: null, cx: null, px: 120, py: 70, haz: [], t: 0, dur: 5, spawnT: 0, ready: 0, inv: 0, paused: false, target: null, flash: 0 };

function diffK() { return S.set.diff === 'chill' ? { spd: .62, int: 1.5, dur: 4 } : S.set.diff === 'challenge' ? { spd: 1.25, int: .8, dur: 6 } : { spd: 1, int: 1, dur: 5 }; }

/* Encounters added after Phase Zero describe themselves with def.custom:
   { name(), art(), start(), command(c), after() (text after a dodge), meter(), onFail() (text), pattern(), canBuild() } */
function startEncounter(id, def) {
  def = def || ENCS[id];
  if (typeof SIM !== 'undefined' && SIM && SIM.def !== def) SIM = null;
  const C = def.custom;
  Object.assign(ENC, { def, id, state: 'choose', scanned: false, scanDetail: false, phase: 1, power: 3, resA: false, resB: false, scanA: false, scanB: false, hl: 0, stampN: null, data: {} });
  speakStop();
  const el = $('#enc'); el.classList.add('on'); arenaResize(); requestAnimationFrame(arenaResize);
  $('#encMsg').innerHTML = ''; $('#encSub').hidden = true; $('#encPick').hidden = true; $('#encNext').hidden = true; $('#encCmds').hidden = false; AR.target = null;
  setMode('enc'); music(def.music);
  $('#encName').textContent = C ? C.name() : def.boss ? 'Director Drab • Disguise Stamper' : (def.tag ? `“${FRIENDS[def.tag] ? FRIENDS[def.tag].name : def.tag}” (tag: ${def.tag})` : FRIENDS[def.k].name);
  $('#encArt').innerHTML = C ? C.art() : def.boss ? `<span class="sq big">${villainSVG('gray')}</span>` : portrait(def.tag ? 'res:' + def.tag : def.k);
  AR.px = AR.W / 2; AR.py = AR.H / 2; AR.haz = [];
  encMeter();
  fxVersus(id, def);
  if (C) return C.start();
  if (def.boss) {
    say([['drab', 'Welcome to Grayout Corp.’s newest outpost! Down here, nobody can tell anybody apart. Same gray. Same tag. So efficient!'],
      ['drab', 'My Disguise Stamper never stops. Ka-CHUNK! Everyone is whoever I SAY they are!'],
      ['mom', 'His stamps change the tags, not the atoms. Scan the residents stuck in the machine and identify them to jam it.']], () => encChoose(phaseIntro()));
  } else if (def.tutorial) {
    encChoose(`${def.intro} <br><br><b>How encounters work:</b> pick a command below. Nothing can hit you while you’re choosing. After each turn comes a short dodge round: move your star with the arrows, or drag your finger in this box.`);
  } else encChoose(def.intro);
}
function phaseIntro() {
  return ENC.phase === 1 ? 'Two residents are trapped in the stamper with fake tags: Resident A (“Au”) and Resident B (“Ne”). Identify both to jam the machine.'
    : 'The stamper is jammed, but the stamping arm runs on Drab’s override. The shutdown circuit has a gap. Close it with something that conducts.';
}
function encMeter() {
  const m = $('#encMeter');
  const C = ENC.def.custom;
  if (C) { const h = C.meter ? C.meter() : ''; m.innerHTML = h; m.hidden = !h; }
  else if (ENC.def.boss) { m.innerHTML = `<span class="tiny">Machine power</span><div class="pw">${[1, 2, 3].map(i => `<i class="${i <= ENC.power ? 'on' : ''}"></i>`).join('')}</div>`; m.hidden = false; }
  else m.hidden = true;
  $('#encShields').innerHTML = shieldIcons(S.shields, MAX_SHIELDS);
}
function encMsg(html, cont) {
  $('#encSub').hidden = true;
  const box = $('#encMsg'); box.innerHTML = `<div class="em-text">${html}</div>`; box.hidden = false; box.scrollTop = 0;
  const nx = $('#encNext'); nx.innerHTML = cont ? `<button class="btn big" id="encCont">${cont}</button>` : ''; nx.hidden = !cont;
  $('#encCmds').hidden = !!cont;
  if (S.set.narr) speakText(box.querySelector('.em-text').innerText);
  const b = $('#encCont'); if (b) setTimeout(() => b.focus({ preventScroll: true }), 30);
  return b;
}
function encChoose(text) {
  ENC.state = 'choose'; $('#encSub').innerHTML = ''; $('#encSub').hidden = true;
  encMsg(text || 'What will you do?');
  $('#enc').dataset.st = 'choose';
  $$('#encCmds button').forEach(b => { b.disabled = false; });
  const C = ENC.def.custom, build = $('#encCmds [data-c=build]');
  build.classList.toggle('dim', C ? !(C.canBuild && C.canBuild()) : !(ENC.def.boss && ENC.phase === 2));
  encMeter();
  setTimeout(() => { const b = $('#encCmds button'); if (b && MODE === 'enc') b.focus({ preventScroll: true }); }, 30);
}
function encA() {
  if (ENC.state === 'result') { const b = $('#encCont'); if (b) b.click(); }
}
function encB() { if (ENC.state === 'sub') encSubClose(); }

function encSub(items, head) {
  ENC.state = 'sub';
  const s = $('#encSub'); s.hidden = false; s.scrollTop = 0;
  s.innerHTML = (head ? `<div class="sub-q">${head}</div>` : '') + items.map((it, i) => `<button class="opt ${it.dim ? 'dim' : ''}" data-i="${i}">${esc(it.label)}${it.note ? `<small>${esc(it.note)}</small>` : ''}</button>`).join('') + '<button class="opt back" data-i="-1">← Back</button>';
  $$('button', s).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i < 0) return encSubClose(); s.hidden = true; items[i].fn(); });
  setTimeout(() => { const b = $('button', s); if (b) b.focus({ preventScroll: true }); }, 30);
}
/* Back leaves the last message showing instead of replacing it */
function encSubClose() {
  $('#encSub').hidden = true; $('#encPick').hidden = true; ENC.state = 'choose';
  setTimeout(() => { const b = $('#encCmds button'); if (b && MODE === 'enc') b.focus({ preventScroll: true }); }, 30);
}
/* show a result; ok=true ends, otherwise a dodge round follows */
function encResult(html, after) {
  ENC.state = 'result'; $$('#encCmds button').forEach(b => b.disabled = true);
  const b = encMsg(html, after === 'dodge' ? 'Dodge!' : 'Continue');
  b.onclick = () => { speakStop(); if (after === 'dodge') startDodge(); else if (typeof after === 'function') after(); else encChoose(); };
}

function encCommand(c) {
  ac();
  if (MODE !== 'enc' || (ENC.state !== 'choose' && ENC.state !== 'sub')) return;
  const d = ENC.def;
  if (d.custom) return d.custom.command(c);
  if (d.boss) return bossCommand(c);
  if (c === 'scan') {
    SFX.scan();
    const first = !ENC.scanned; ENC.scanned = true;
    encResult(`<b>SCAN</b><br>${esc(d.scan[0])}${!first || d.tutorial ? `<br>${esc(d.scan[1])}` : '<br><span class="tiny muted">Scan again for more detail.</span>'}`, 'dodge');
    if (!first) ENC.scanDetail = true;
    return;
  }
  if (c === 'act') {
    return encSub(d.acts.map(a => ({ label: a.label, fn: () => {
      if (a.identify) return openIdentify(d.protons, n => identifyResult(n));
      if (a.ok) { SFX.ok(); return encResult(esc(a.msg), () => encWin()); }
      SFX.no(); encResult(esc(a.msg), 'dodge');
    } })));
  }
  if (c === 'kit') {
    return encSub(S.items.map(i => ({ label: ITEMS[i].name, fn: () => {
      SFX.blip();
      const msg = i === 'scanner' ? 'The Proton Scanner is what SCAN uses. Try the SCAN command.' : i === 'tester' ? 'There’s no circuit to test here.' : `${ITEMS[i].name}: not useful in this encounter. Your friends and items are all safe.`;
      encResult(esc(msg), 'dodge');
    } })));
  }
  if (c === 'build') { SFX.no(); return encResult('Nothing to build here. BUILD opens when there’s a structure or circuit to work on.', null); }
  if (c === 'mom') {
    const h = d.hints[Math.min(ENC.hl, 2)], lab = ['A little nudge', 'Show me what to try', 'Walk me through it'][Math.min(ENC.hl, 2)];
    ENC.hl++;
    return encResult(`<b>Mom • ${lab}</b><br>${esc(h)}<br><span class="tiny muted">Asking for help never costs you anything.</span>`, null);
  }
}
function identifyResult(n) {
  const d = ENC.def, e = TABLE[n - 1];
  if (n === d.protons) {
    SFX.ok();
    encResult(`<b>${e.name}!</b> ${d.protons} protons means atomic number ${d.protons}: <b>${e.sym}</b>. The fake “${d.tag}” tag peels right off.`, () => encWin());
  } else { SFX.no(); encResult(`That’s <b>${e.name} (${e.sym})</b>, with ${e.n} protons. ${ENC.scanned ? `The scanner reads ${d.protons}.` : 'Try SCAN first to get the proton count.'}`, 'dodge'); }
}
function encWin() {
  const d = ENC.def;
  // the friend, the story flag and the card are saved together the moment the encounter is won,
  // so closing the game during the reveal or a card can't undo the win
  const newLum = d.identify && !S.lums.includes('mendeleev');
  if (newLum) S.lums.push('mendeleev');
  const first = grantFriend(d.k);
  updateHud(); saveGame();
  endEncounter(() => {
    const lines = d.reveal || [];
    const go = () => {
      const join = () => openJoin(d.k, first && S.friends[d.k].shiny, () => { buildEnts(); updateObjective(); if (d.k === 'H') say([['bro', 'Hydrogen’s in! Now step on the Shrink Drive pad. It’s the glowing square in the middle.']]); });
      if (newLum) showLum('mendeleev', join);
      else join();
    };
    if (lines.length) say(lines, go); else go();
  });
}
/* shared Mom hint for custom encounters: nudge, then demonstration, then worked example */
function encHint(hints) {
  const lv = Math.min(ENC.hl, 2), lab = ['A little nudge', 'Show me what to try', 'Walk me through it'][lv];
  ENC.hl++;
  encResult(`<b>Mom • ${lab}</b><br>${esc(hints[Math.min(lv, hints.length - 1)])}<br><span class="tiny muted">Asking for help never costs you anything.</span>`, null);
}
function endEncounter(after) {
  fxBeaten(ENC.id);
  speakStop(); AR.haz = []; ENC.state = 'done';
  $('#enc').classList.remove('on'); $('#encNext').hidden = true; $('#encCmds').hidden = false; setMode('world'); music('explore'); updateHud();
  if (after) after();
}

/* ---------- identify picker (a block of 20 elements in number order) ---------- */
function openIdentify(protons, cb, res, known) {
  const p = $('#encPick'); p.hidden = false;
  if (known === undefined) known = res ? ENC['scan' + res] : ENC.scanned;
  const tip = known ? `${res ? `Resident ${res} scanned at` : 'Scanner reading:'} <b>${protons} protons</b>. Find the number that matches.`
    : `Tip: SCAN ${res ? `Resident ${res} ` : ''}first to get the proton count.`;
  const lo = Math.floor((protons - 1) / 20) * 20, block = TABLE.slice(lo, lo + 20);
  p.innerHTML = `<div class="pick-in"><div class="pk-head"><b>Element table: ${lo + 1}–${lo + block.length}</b><button class="btn ghost tiny" data-k="x">Back</button></div>
   <p class="pk-tip">${tip}</p>
   <div class="pick">${block.map(e => `<button data-n="${e.n}"><i>${e.n}</i><b>${e.sym}</b><span>${e.name}</span></button>`).join('')}</div>
   <p class="tiny muted">On the full periodic table these sit in rows (periods). Here they’re lined up in number order.</p></div>`;
  $$('.pick button', p).forEach(b => b.onclick = () => { p.hidden = true; cb(+b.dataset.n); });
  $('[data-k=x]', p).onclick = () => encSubClose();
  setTimeout(() => { const b = $('.pick button', p); if (b) b.focus({ preventScroll: true }); }, 30);
}

/* ---------- boss: Director Drab ---------- */
const RES = { A: { tag: 'Au', protons: 8 }, B: { tag: 'Ne', protons: 6 } };
const BOSS_HINTS = {
  1: ['The stamper changes tags, not protons. What does your scanner read?', 'SCAN Resident A and Resident B, then identify each one on the table.', 'Resident A has 8 protons: that’s O, oxygen. Resident B has 6 protons: that’s C, carbon. Use ACT → Identify.'],
  2: ['The shutdown circuit has a gap. What closed the gap in Neon’s sign?', 'Use KIT or BUILD to put something that conducts into the gap.', 'Choose KIT → Graphite rod, or BUILD and tap the graphite rod.'],
};
function bossCommand(c) {
  if (c === 'mom') { const h = BOSS_HINTS[ENC.phase][Math.min(ENC.hl, 2)], lab = ['A little nudge', 'Show me what to try', 'Walk me through it'][Math.min(ENC.hl, 2)]; ENC.hl++; return encResult(`<b>Mom • ${lab}</b><br>${esc(h)}`, null); }
  if (ENC.phase === 1) {
    if (c === 'scan') return encSub(['A', 'B'].map(r => ({ label: `Scan Resident ${r}`, note: `tag: “${RES[r].tag}”`, fn: () => {
      SFX.scan(); ENC['scan' + r] = true;
      const done = ENC['res' + r];
      encResult(`<b>SCAN • Resident ${r}</b><br>${done ? 'Already identified.' : `Tag says ${RES[r].tag} (${BYSYM[RES[r].tag].name}, ${BYSYM[RES[r].tag].n} protons). Scanner reads <b>${RES[r].protons} protons</b>.`}`, 'dodge');
    } })));
    if (c === 'act') return encSub([
      ...['A', 'B'].filter(r => !ENC['res' + r]).map(r => ({ label: `Identify Resident ${r}`, fn: () => openIdentify(RES[r].protons, n => bossIdentify(r, n), r) })),
      { label: 'Argue with Drab', fn: () => { SFX.no(); say([['drab', 'Arguing? With ME? I LOVE arguing. Ka-CHUNK!']], () => encResult('Drab enjoyed that way too much. Evidence works better than arguing.', 'dodge')); } }]);
    if (c === 'kit') return encSub(S.items.map(i => ({ label: ITEMS[i].name, fn: () => encResult(i === 'scanner' ? 'Use SCAN to point the Proton Scanner at a resident.' : `${ITEMS[i].name}: there’s no circuit to fix yet. Jam the stamper first.`, 'dodge') })));
    if (c === 'build') { SFX.no(); return encResult('Nothing to build yet. Jam the stamper first.', null); }
  } else {
    if (c === 'scan') { SFX.scan(); return encResult('<b>SCAN • Shutdown panel</b><br>The copper link is missing from the shutdown switch. The circuit has a gap. Whatever fills it must conduct electricity.', 'dodge'); }
    if (c === 'act') return encSub([
      { label: 'Pull the shutdown lever', fn: () => { SFX.no(); encResult('The lever clunks, but nothing happens. The circuit still has a gap, so electricity can’t get through.', 'dodge'); } },
      { label: 'Unplug the machine', fn: () => { SFX.no(); say([['drab', 'I GLUED the plug. Obviously.']], () => encResult('Drab glued the plug. Of course he did.', 'dodge')); } }]);
    if (c === 'kit') return encSub(SAMPLES.filter(s => S.items.includes(s)).map(s => ({ label: `Put the ${ITEMS[s].name.toLowerCase()} in the gap`, note: S.tested[s] === undefined ? '' : S.tested[s] ? 'conducted in the tester' : 'no light in the tester', fn: () => bossCircuit(s) }))
      .concat(S.items.includes('tester') ? [{ label: 'Circuit Tester', fn: () => encResult('You already know your samples. Put a conductor in the gap.', null) }] : []));
    if (c === 'build') return openCircuit('boss', ok => { setMode('enc'); if (ok) bossWin(); else encChoose(); });
  }
}
function bossIdentify(r, n) {
  const R = RES[r], e = TABLE[n - 1];
  if (n === R.protons) {
    SFX.ok(); SFX.stamp(); ENC['res' + r] = true; ENC.power--; encMeter();
    const both = ENC.resA && ENC.resB;
    encResult(`<b>Resident ${r} is ${e.name} (${e.sym})!</b> ${R.protons} protons. The fake “${R.tag}” tag pops off and the stamper sputters.${both ? '' : ' One stamp lane goes quiet.'}`, both ? () => {
      say([['drab', 'You can’t just SCAN your way out of… oh. You can.'], ['drab', 'Fine! The stamper is jammed, but my stamping arm runs on an OVERRIDE. Good luck with THAT.']], () => { ENC.phase = 2; ENC.hl = 0; encChoose(phaseIntro()); });
    } : 'dodge');
  } else { SFX.no(); encResult(`That’s ${e.name}, with ${e.n} protons. ${ENC['scan' + r] ? `Resident ${r} scanned at ${R.protons}.` : `SCAN Resident ${r} to get its proton count.`}`, 'dodge'); }
}
function bossCircuit(s) {
  if (ITEMS[s].conducts) { SFX.ok(); return encResult(`The ${ITEMS[s].name.toLowerCase()} closes the gap. The shutdown light glows… the stamping arm grinds to a stop!`, () => bossWin()); }
  SFX.no(); encResult(`Nothing. The ${ITEMS[s].name.toLowerCase()} is an insulator, so electricity can’t cross the gap.`, 'dodge');
}
function bossWin() {
  ENC.power = 0; encMeter();
  // the victory is saved before the closing scene, so leaving mid-scene never means fighting Drab again
  const first = !S.flags.bossDone;
  S.flags.bossDone = true; if (first) S.tokens += 50; if (!S.cos.includes('stamp')) S.cos.push('stamp');
  updateHud(); saveGame();
  endEncounter(() => {
    say([
      ['drab', 'My Disguise Stamper! My beautiful, BEAUTIFUL gray!'],
      ['mom', 'Every resident’s real name is back. Tags can lie. Protons can’t.'],
      ['drab', 'This isn\u2019t over! This was only my OUTPOST. My real Gray Factory is deeper in the Underground, and it is VERY gray!'],
      ['sign', 'Director Drab is stuck in the factory’s Lost and Found bin. He’s complaining, which is how you know he’s fine.'],
      ['bro', 'And this outpost? I\u2019m turning it into a workshop. Next we find Drab\u2019s real factory.'],
      ['sign', 'You earned 50 Discovery Tokens and Drab’s Broken Stamp (look for the ✖ badge next to your name).'],
    ], () => {
      buildEnts(); updateHud(); saveGame(); updateObjective(); missionComplete();
    });
  });
}

/* ---------- dodge rounds ---------- */
function startDodge() {
  ENC.state = 'dodge'; $('#encMsg').hidden = true; $('#encSub').hidden = true; $('#encNext').hidden = true; $('#encCmds').hidden = false; $('#enc').dataset.st = 'dodge';
  $$('#encCmds button').forEach(b => b.disabled = true);
  const k = diffK();
  AR.t = 0; AR.dur = k.dur; AR.spawnT = 0; AR.ready = .9; AR.haz = []; AR.inv = 0; AR.k = k; AR.paused = false;
  const C = ENC.def.custom;
  AR.pattern = C && C.pattern ? C.pattern() : ENC.def.pattern;
  AR.col = ENC.def.col || null;
}
function endDodge() {
  AR.haz = [];
  if (ENC.state !== 'dodge') return;
  const C = ENC.def.custom;
  encChoose(C ? (C.after ? C.after() : 'Your turn. What will you do?') : ENC.def.boss ? 'Your turn. ' + (ENC.phase === 1 ? 'Scan and identify the residents.' : 'Close the shutdown circuit.') : 'Your turn. What will you do?');
}
function arenaFail() {
  ENC.state = 'fail'; AR.haz = [];
  S.shields = MAX_SHIELDS; updateHud();
  const C = ENC.def.custom;
  let note = '';
  if (C) note = C.onFail ? C.onFail() : '';
  else if (ENC.def.boss) { if (ENC.phase === 1) { ENC.resA = ENC.resB = false; ENC.power = 3; } note = ` This phase starts over${ENC.phase === 2 ? ', but the stamper stays jammed' : ''}.`; }
  encMeter();
  ENC.state = 'result'; $$('#encCmds button').forEach(b => b.disabled = true);
  const b = encMsg(`<b>Shields down!</b> Dad pulls you back to regroup. Shields restored.${note}
    <div class="failopts"><span class="tiny">Make dodging easier? Rewards stay the same.</span>
    <div class="seg mini" role="radiogroup" aria-label="Dodge difficulty">${[['chill', 'Chill'], ['normal', 'Normal'], ['challenge', 'Challenge']].map(([v, l]) => `<button role="radio" aria-checked="${S.set.diff === v}" data-fd="${v}">${l}</button>`).join('')}</div>
    <label class="tog"><input type="checkbox" class="fnd" ${S.set.nodmg ? 'checked' : ''}> No-damage mode</label></div>${typeof SIM !== 'undefined' && SIM ? '<div class="row c"><button class="btn ghost" data-k="leavesim">Leave the sim</button></div>' : ''}`, 'Try again');
  const box = $('#encMsg');
  $$('[data-fd]', box).forEach(x => x.onclick = () => { S.set.diff = x.dataset.fd; $$('[data-fd]', box).forEach(y => y.setAttribute('aria-checked', y === x)); saveGame(); SFX.blip(); });
  $('.fnd', box).onchange = e => { S.set.nodmg = e.target.checked; saveGame(); SFX.blip(); };
  const ls = $('[data-k=leavesim]', box); if (ls) ls.onclick = () => simLeave();
  b.onclick = () => encChoose(C ? (C.after ? C.after() : 'Let\u2019s try that again.') : ENC.def.boss ? phaseIntro() : 'Let\u2019s try that again.');
}
const PAT = {
  bubbles: { every: .55, spawn: (A, s) => A.haz.push({ k: 'circle', x: 14 + rnd() * (A.W - 28), y: A.H + 8, r: 5 + rnd() * 3, vx: 0, vy: -48 * s, tele: .35 }) },
  sparks: { every: .5, spawn: (A, s) => A.haz.push({ k: 'circle', x: 14 + rnd() * (A.W - 28), y: -8, r: 5, vx: 0, vy: 62 * s, tele: .35, hex: true }) },
  dart: { every: .75, spawn: (A, s) => { const y = 14 + rnd() * (A.H - 28), L = rnd() < .5; A.haz.push({ k: 'circle', x: L ? -10 : A.W + 10, y, r: 6, vx: (L ? 1 : -1) * 175 * s, vy: 0, tele: .6, lineY: y }); } },
  reach: { every: 1.15, spawn: (A, s) => { const y = 10 + rnd() * (A.H - 44), L = rnd() < .5; A.haz.push({ k: 'arm', y, h: 22, L, len: 0, max: A.W * .66, phase: 0, tele: .75, life: 0, s }); } },
  rings: { every: 1.4, spawn: (A, s) => A.haz.push({ k: 'ring', x: A.W / 2, y: A.H / 2, r: 6, gap: rnd() * Math.PI * 2, vr: 62 * s, tele: .55 }) },
  spot: { every: 1, spawn: (A, s) => { const w = 28, x = rnd() * (A.W - w); A.haz.push({ k: 'col', x, w, tele: .7, act: .45 }); } },
  stamp: { every: 1.15, spawn: (A, s) => {
    const n = ENC.stampN != null ? ENC.stampN : ENC.phase === 2 ? 2 : Math.max(1, ENC.power), cols = [0, 1, 2, 3, 4].sort(() => rnd() - .5).slice(0, n), w = A.W / 5;
    cols.forEach(c => A.haz.push({ k: 'col', x: c * w + 2, w: w - 4, tele: .8, act: .35, stamp: true }));
  } },
  // electrons circling the middle; character flavor, not a picture of real orbits
  orbit: { every: .9, spawn: (A, s) => A.haz.push({ k: 'orb', cx: A.W / 2, cy: A.H / 2, rad: 22 + rnd() * 40, ang: rnd() * 7, va: (rnd() < .5 ? -1 : 1) * 2.1 * s, r: 5, tele: .5, life: 0 }) },
  drops: { every: .32, spawn: (A, s) => A.haz.push({ k: 'circle', x: 10 + rnd() * (A.W - 20), y: -6, r: 3.5, vx: 0, vy: 85 * s, tele: .3, drop: true }) },
  clouds: { every: 1.2, spawn: (A, s) => A.haz.push({ k: 'cloud', x: 20 + rnd() * (A.W - 40), y: 20 + rnd() * (A.H - 40), r: 4, max: 20 + rnd() * 10, vr: 16 * s, tele: .6, life: 0 }) },
  flicker: { every: .7, spawn: (A, s) => { for (let i = 0; i < 2; i++) { const w = 22, x = rnd() * (A.W - w), y = rnd() * (A.H - w); A.haz.push({ k: 'box', x, y, w, h: w, tele: .6, act: .4 }); } } },
  beams: { every: 1.6, spawn: (A, s) => { const w = 54, x = rnd() * (A.W - w); A.haz.push({ k: 'col', x, w, tele: 1.1, act: .5, gold: true }); } },
};
function arenaTick(dt, t) {
  if (!AR.cx) return;
  const A = AR;
  if (ENC.state === 'dodge' && !A.paused) {
    if (A.ready > 0) A.ready -= dt;
    else {
      A.t += dt; A.spawnT -= dt;
      const pat = PAT[A.pattern];
      if (A.spawnT <= 0 && A.t < A.dur - .6) { pat.spawn(A, A.k.spd); A.spawnT = pat.every * A.k.int; }
      // move player
      const sp = 95 * dt; let dx = 0, dy = 0;
      if (KEYS.left) dx -= 1; if (KEYS.right) dx += 1; if (KEYS.up) dy -= 1; if (KEYS.down) dy += 1;
      if (A.target && !dx && !dy) { const vx = A.target.x - A.px, vy = A.target.y - A.py, d = Math.hypot(vx, vy); if (d > 1) { dx = vx / d * Math.min(1, d / sp); dy = vy / d * Math.min(1, d / sp); } }
      else if (dx && dy) { dx *= .7071; dy *= .7071; }
      A.px = Math.max(6, Math.min(A.W - 6, A.px + dx * sp)); A.py = Math.max(6, Math.min(A.H - 6, A.py + dy * sp));
      // hazards
      let hit = false;
      A.haz.forEach(h => {
        if (h.tele > 0) { h.tele -= dt; return; }
        if (h.k === 'circle') { h.x += h.vx * dt; h.y += h.vy * dt; if (Math.hypot(h.x - A.px, h.y - A.py) < h.r + 3.5) hit = true; if (h.y < -20 || h.y > A.H + 20 || h.x < -20 || h.x > A.W + 20) h.dead = true; }
        if (h.k === 'arm') { h.life += dt; const ext = h.life < .25 ? h.life / .25 : h.life < .7 ? 1 : Math.max(0, 1 - (h.life - .7) / .25); h.len = h.max * ext; if (h.life > .95) h.dead = true; const x0 = h.L ? 0 : A.W - h.len, x1 = h.L ? h.len : A.W; if (A.px > x0 - 3 && A.px < x1 + 3 && A.py > h.y - 3 && A.py < h.y + h.h + 3) hit = true; }
        if (h.k === 'ring') { h.r += h.vr * dt; if (h.r > 160) h.dead = true; const d = Math.hypot(A.px - h.x, A.py - h.y); if (Math.abs(d - h.r) < 5) { let a = Math.atan2(A.py - h.y, A.px - h.x) - h.gap; a = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(a) > .55) hit = true; } }
        if (h.k === 'col') { h.act -= dt; if (h.act <= 0) h.dead = true; if (A.px > h.x - 3 && A.px < h.x + h.w + 3) hit = true; if (h.stamp && !h.sfx) { h.sfx = 1; SFX.stamp(); } }
        if (h.k === 'orb') { h.life += dt; h.ang += h.va * dt; h.x = h.cx + Math.cos(h.ang) * h.rad * 1.6; h.y = h.cy + Math.sin(h.ang) * h.rad; if (h.life > 2.6) h.dead = true; if (Math.hypot(h.x - A.px, h.y - A.py) < h.r + 3.5) hit = true; }
        if (h.k === 'cloud') { h.life += dt; h.r = Math.min(h.max, h.r + h.vr * dt); if (h.life > 2.2) h.dead = true; if (Math.hypot(h.x - A.px, h.y - A.py) < h.r * .8 + 2) hit = true; }
        if (h.k === 'box') { h.act -= dt; if (h.act <= 0) h.dead = true; if (A.px > h.x - 3 && A.px < h.x + h.w + 3 && A.py > h.y - 3 && A.py < h.y + h.h + 3) hit = true; }
      });
      A.haz = A.haz.filter(h => !h.dead);
      if (A.inv > 0) A.inv -= dt;
      else if (hit) {
        A.inv = 1.1; SFX.hit(); A.flash = .25;
        if (!S.set.nodmg) { S.shields = Math.max(0, S.shields - 1); updateHud(); encMeter(); }
        if (S.shields <= 0) { arenaFail(); }
        else if (ENC.def.custom && ENC.def.custom.onHit) ENC.def.custom.onHit();
      }
      if (A.t >= A.dur && ENC.state === 'dodge') endDodge();
    }
  }
  drawArena(t);
}
function drawArena(t) {
  const A = AR, c = A.cx, sc = A.cv.width / A.W;
  c.setTransform(sc, 0, 0, sc, 0, 0);
  fxArenaBack(c, A, t);
  const flashOK = !S.set.reduced;
  A.haz.forEach(h => {
    const tele = h.tele > 0;
    c.lineWidth = 1.5;
    if (h.k === 'circle') {
      if (tele) { c.strokeStyle = 'rgba(255,255,255,.55)'; c.setLineDash([3, 3]); if (h.lineY !== undefined) { c.beginPath(); c.moveTo(0, h.lineY); c.lineTo(A.W, h.lineY); c.stroke(); } else { c.beginPath(); c.arc(h.x, Math.min(A.H - 6, Math.max(6, h.y)), h.r, 0, 7); c.stroke(); } c.setLineDash([]); }
      else { c.fillStyle = h.drop ? '#c8ff6a' : h.hex ? '#a9acc8' : A.col || (ENC.def.k === 'Na' ? '#b892ff' : '#7fd8ff'); c.beginPath(); if (h.hex) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.lineTo(h.x + Math.cos(a) * h.r, h.y + Math.sin(a) * h.r); } } else c.arc(h.x, h.y, h.r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.stroke(); }
    }
    if (h.k === 'arm') {
      const x0 = h.L ? 0 : A.W - h.len;
      if (tele) { c.strokeStyle = 'rgba(180,255,120,.7)'; c.setLineDash([4, 3]); c.strokeRect(1, h.y, A.W - 2, h.h); c.setLineDash([]); }
      else { c.fillStyle = '#9fd640'; c.fillRect(x0, h.y, h.len, h.h); c.fillStyle = '#e6ffb0'; c.fillRect(h.L ? h.len - 6 : x0, h.y + 3, 6, h.h - 6); }
    }
    if (h.k === 'ring') {
      if (tele) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(h.x, h.y); c.arc(h.x, h.y, 26, h.gap - .5, h.gap + .5); c.fill(); }
      else { c.strokeStyle = '#ff6f7d'; c.lineWidth = 4; c.beginPath(); c.arc(h.x, h.y, h.r, h.gap + .55, h.gap - .55 + Math.PI * 2); c.stroke(); }
    }
    if (h.k === 'col') {
      if (tele) { c.strokeStyle = h.stamp ? 'rgba(255,210,63,.85)' : 'rgba(255,180,140,.8)'; c.setLineDash([5, 4]); c.strokeRect(h.x, 1, h.w, A.H - 2); c.setLineDash([]); if (h.stamp) { c.fillStyle = 'rgba(255,210,63,.25)'; c.fillRect(h.x, 1, h.w, 10); } }
      else { c.fillStyle = h.stamp ? '#8a8a92' : h.gold ? 'rgba(255,210,63,.8)' : A.col || 'rgba(255,106,46,.85)'; c.fillRect(h.x, 0, h.w, A.H); if (h.stamp) { c.fillStyle = '#5d5d68'; for (let y = 6; y < A.H; y += 14) c.fillRect(h.x + 3, y, h.w - 6, 4); } }
    }
    if (h.k === 'orb') {
      if (tele) { c.strokeStyle = 'rgba(255,255,255,.35)'; c.setLineDash([2, 4]); c.beginPath(); c.ellipse(h.cx, h.cy, h.rad * 1.6, h.rad, 0, 0, 7); c.stroke(); c.setLineDash([]); }
      else { c.fillStyle = A.col || '#78f0c6'; c.beginPath(); c.arc(h.x, h.y, h.r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.stroke(); }
    }
    if (h.k === 'cloud') {
      if (tele) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.setLineDash([3, 3]); c.beginPath(); c.arc(h.x, h.y, h.max * .8, 0, 7); c.stroke(); c.setLineDash([]); }
      else { c.fillStyle = A.col || 'rgba(160,150,140,.85)'; c.beginPath(); c.arc(h.x, h.y, h.r, 0, 7); c.arc(h.x - h.r * .6, h.y + 2, h.r * .7, 0, 7); c.arc(h.x + h.r * .6, h.y + 2, h.r * .7, 0, 7); c.fill(); }
    }
    if (h.k === 'box') {
      if (tele) { c.strokeStyle = 'rgba(200,220,255,.8)'; c.setLineDash([3, 3]); c.strokeRect(h.x, h.y, h.w, h.h); c.setLineDash([]); }
      else { c.fillStyle = A.col || 'rgba(200,210,255,.85)'; c.fillRect(h.x, h.y, h.w, h.h); }
    }
  });
  // player star
  const blink = A.inv > 0 && flashOK && ((t / 90 | 0) % 2);
  if (!blink) { c.fillStyle = '#ffd23f'; c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 2.6 : 6.5, a = i * Math.PI / 4 - Math.PI / 2; c.lineTo(A.px + Math.cos(a) * r, A.py + Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); }
  if (A.flash > 0 && flashOK) { A.flash -= 1 / 60; c.fillStyle = 'rgba(255,80,80,.12)'; c.fillRect(0, 0, A.W, A.H); }
  if (ENC.state === 'dodge') {
    c.font = '700 9px "Atkinson Hyperlegible", system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#c4b8ef';
    if (A.paused) { c.font = '800 16px "Baloo 2", system-ui'; c.fillStyle = '#fff'; c.fillText('Paused', A.W / 2, A.H / 2); }
    else if (A.ready > 0) { c.font = '800 16px "Baloo 2", system-ui'; c.fillStyle = '#fff'; c.fillText(A.resume ? Math.ceil(A.ready) + '' : 'Ready…', A.W / 2, A.H / 2 - 18); }
    else { const left = Math.max(0, A.dur - A.t); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, A.H - 3, A.W * left / A.dur, 3); }
  }
  c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(1, 1, A.W - 2, A.H - 2);
}
function arenaResize() {
  const cv = AR.cv; if (!cv) return;
  const w = cv.parentElement.getBoundingClientRect().width, dpr = Math.min(3, window.devicePixelRatio || 1);
  cv.style.height = (w * AR.H / AR.W) + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr * AR.H / AR.W);
}
function wireArena() {
  AR.cv = $('#arena'); AR.cx = AR.cv.getContext('2d');
  const pos = e => { const r = AR.cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * AR.W, y: (e.clientY - r.top) / r.height * AR.H }; };
  AR.cv.addEventListener('pointerdown', e => { if (ENC.state !== 'dodge') return; AR.cv.setPointerCapture(e.pointerId); AR.target = pos(e); e.preventDefault(); });
  AR.cv.addEventListener('pointermove', e => { if (AR.target) AR.target = pos(e); });
  ['pointerup', 'pointercancel'].forEach(ev => AR.cv.addEventListener(ev, () => { AR.target = null; }));
  $$('#encCmds button').forEach(b => b.onclick = () => encCommand(b.dataset.c));
  $('#encSet').onclick = () => openEncSettings();
  // a dodge round pauses while the game is hidden or the phone is sideways (the "turn upright" screen covers it)
  const ROT = window.matchMedia ? matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)') : null;
  const blocked = () => document.hidden || !!(ROT && ROT.matches);
  const pause = () => { if (ENC.state === 'dodge') AR.paused = true; AR.target = null; for (const k in KEYS) KEYS[k] = false; };
  const resume = () => { if (ENC.state === 'dodge' && AR.paused) { AR.paused = false; AR.ready = 3; AR.resume = true; setTimeout(() => AR.resume = false, 3100); } };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { pause(); speakStop(); try { AC && AC.suspend(); } catch (e) { } }
    else { if (AC) ac(); if (!blocked()) resume(); }
  });
  if (ROT) { const f = () => { if (blocked()) pause(); else resume(); }; if (ROT.addEventListener) ROT.addEventListener('change', f); else if (ROT.addListener) ROT.addListener(f); }
}
