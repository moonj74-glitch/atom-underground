/* ===================== ATOM UNDERGROUND — FINALE: ZOOM OUT, CREDITS, THE RECOVERED GARDEN ===================== */
/* After the Gloom Machine: the view pulls back from an atom to a molecule, a cell, the earthworm, the Captain, Earth and
   space, with each step's real size. Then credits, then home to the station garden and free exploration.
   finaleDone is saved with the victory (in gloomWin), so closing the game partway through never loses the ending:
   travel home from any campfire and the homecoming plays on arrival. */

const ZOOM = [
  { t: 'An atom', size: 'about 0.1 nanometer across', line: 'Where you started: protons, neutrons and electrons. Hydrogen was your first friend down here.', art: () => squish({ id: 'el', ...elSpec('H') }, { size: 110 }) },
  { t: 'A molecule', size: 'water: about 0.3 nanometer • a protein: about 5 nanometers', line: 'Atoms joined into molecules: water, carbon dioxide, and the long protein chains you built at Ribosome Row.', art: () => `<svg viewBox="0 0 120 90" width="150" aria-hidden="true"><line x1="60" y1="40" x2="28" y2="66" stroke="#fff" stroke-width="5"/><line x1="60" y1="40" x2="92" y2="66" stroke="#fff" stroke-width="5"/><circle cx="60" cy="40" r="22" fill="#ff5d6c"/><circle cx="28" cy="66" r="14" fill="#5fd0ff"/><circle cx="92" cy="66" r="14" fill="#5fd0ff"/></svg>` },
  { t: 'A cell', size: 'about 20 micrometers: roughly 200,000 atoms side by side', line: 'Molecules working together make a living cell. You saw its membrane, nucleus, ribosomes, Golgi and mitochondria.', art: () => `<svg viewBox="0 0 120 100" width="150" aria-hidden="true"><ellipse cx="60" cy="50" rx="54" ry="44" fill="#f0a0c8" stroke="#c86ad0" stroke-width="4"/><circle cx="52" cy="46" r="16" fill="#8a6af0"/><ellipse cx="88" cy="64" rx="10" ry="5" fill="#ff8a4a"/><ellipse cx="30" cy="70" rx="9" ry="5" fill="#ff8a4a"/><circle cx="84" cy="34" r="3" fill="#6a4a9a"/><circle cx="76" cy="40" r="3" fill="#6a4a9a"/></svg>` },
  { t: 'An earthworm', size: 'about 10 centimeters: about 5,000 cells end to end', line: 'An earthworm is built from a huge number of cells of many different kinds, all working together.', art: () => `<svg viewBox="0 0 160 70" width="170" aria-hidden="true"><path d="M10 40 C30 10 50 60 70 35 S110 10 130 35 S150 50 152 40" stroke="#e08a8a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M58 30 l0 18 M64 28 l0 18" stroke="#c06a6a" stroke-width="3"/><circle cx="148" cy="38" r="2.5" fill="#1b1030"/></svg>` },
  { t: 'You, the Captain', size: 'about 1.5 meters: about 15 earthworms tall', line: 'Your body is made of cells too: tens of trillions of them.', art: () => capSquish({ size: 120 }) },
  { t: 'Earth', size: 'about 12,700 kilometers across: roughly 8 million Captains', line: 'One planet, full of living things built from the same elements you met underground.', art: () => `<svg viewBox="0 0 100 100" width="140" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#2a6cc4"/><path d="M24 34 C34 22 50 26 48 40 S30 52 26 44Z M58 58 C70 50 82 60 74 74 S56 74 58 58Z M60 20 C68 18 76 26 70 32Z" fill="#3a9a5a"/><circle cx="50" cy="50" r="44" fill="none" stroke="#9fe8ff" stroke-width="3" opacity=".6"/></svg>` },
  { t: 'Space', size: 'our galaxy: about 100,000 light-years across', line: 'Stars are mostly hydrogen and helium, just as Cecilia Payne showed. Many of the heavier elements in you were made in stars and stellar explosions long ago.', art: () => `<svg viewBox="0 0 140 90" width="170" aria-hidden="true">${[[10, 12], [40, 70], [70, 20], [100, 60], [128, 18], [20, 50], [86, 84], [116, 40], [56, 46]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 3}" fill="${i % 2 ? '#ffd76a' : '#ffffff'}"/>`).join('')}<circle cx="70" cy="45" r="5" fill="#ffd23f"/></svg>` },
];
function finale() {
  speakStop(); music('explore');
  let i = 0;
  const step = () => {
    if (i >= ZOOM.length) return credits(homecoming);
    const z = ZOOM[i], last = i === ZOOM.length - 1;
    const p = openPanel(`<div class="eyebrow">Zooming out • ${i + 1} of ${ZOOM.length}</div><div class="scale"><div class="big">${z.art()}</div><h2>${esc(z.t)}</h2><p><b>${esc(z.size)}</b></p><div class="lbody"><p>${esc(z.line)}</p></div>
      <div class="bar" aria-hidden="true"><i style="margin-left:${Math.round(i / (ZOOM.length - 1) * 96)}%"></i></div></div>
      <div class="lfoot"><div class="row"><span class="tiny muted">Sizes are rounded.</span><span class="sp"></span><button class="btn" data-k="next">${last ? 'Roll the credits' : 'Zoom out'}</button></div>${voiceBar()}</div>`, 'lesson', null);
    wireVoice(p, () => `${z.t}. ${z.size}. ${z.line}`);
    if (S.set.narr) speakText(`${z.t}. ${z.size}. ${z.line}`);
    $('[data-k=next]', p).onclick = () => { speakStop(); SFX.blip(); i++; step(); };
  };
  step();
}
function credits(done) {
  const tracks = Object.values(ALL_TRACKS).map(t => `<p>${esc(t.name)} • ${esc(t.by)}</p>`).join('');
  const n = Object.keys(S.friends).length;
  const p = openPanel(`<div class="eyebrow">Squish Cosmos</div><h2>Atom Underground</h2><div class="credits">
    <h3>Starring</h3><canvas class="cast" data-cast="crew" width="300" height="56" aria-hidden="true"></canvas><p>The Captain (that’s you)</p><p>Mom, on the radio</p><p>Dad, with his guitar</p><p>Bro, with the Shrink Drive</p><p>The Cuddle Fox</p><p>…and ${n} element friends</p>
    <h3>Villains</h3><canvas class="cast" data-cast="villains" width="300" height="22" aria-hidden="true"></canvas><p>Director Drab • Baron Von Smog • the Gloom Alliance: Fog, Static and Junk</p>
    <h3>Where are they now?</h3><p>The Grayout Eraser: a tiny pink crumb under a conveyor belt in the Gray Factory</p><p>Director Drab: back at full size, very far away, in a gray room he painted himself</p><p>Baron Von Smog: back at full size, very far away, complaining about the clean air</p><p>Fog, Static and Junk: back at full size, very far away. Still defeated.</p>
    <h3>Your adventure</h3><p>${(+S.flags.steps || 0).toLocaleString()} steps • ${(m => m + (m === 1 ? ' minute' : ' minutes'))(Math.max(1, Math.round(S.playMs / 60000)))} • ${n} elements met • ${CAMP_TALKS.filter(c => S.flags[c.id]).length} campfire talks</p>
    <h3>Special thanks</h3><p>One earthworm, and one particular cell inside it</p><p>Bro’s one slide</p>
    <h3>Scientists on the Luminary cards</h3><p>${LUMS.map(l => esc(l.name)).join(' • ')}</p>
    <h3>Music</h3><p class="tiny muted">Public-domain compositions in new synthesized arrangements</p>${tracks}
    <h3>Science sources</h3><p>IUPAC • Royal Society of Chemistry • American Chemical Society • OpenStax Chemistry 2e and Biology 2e • US EPA • NASA • NIH NCBI Bookshelf</p>
    <p class="tiny muted">The game simplifies real science into models. Where a model stops working, the game says so.</p>
    <h3>Thank you for playing</h3><p>The garden is waiting.</p></div>
    <div class="row c"><button class="btn big" data-k="ok">Go home</button></div>`, 'lesson', null);
  $$('canvas.cast', p).forEach(drawCast);
  $('[data-k=ok]', p).onclick = () => { closePanel(true); done(); };
}
/* the cast line-up in the credits, in pixels: the crew, then every story friend the Captain met; and the villains in a
   row of their own (still defeated) */
function drawCast(cv) {
  const x = cv.getContext('2d'), W = cv.width, row = (n, step) => Math.round((W - (n - 1) * step - 16) / 2);
  x.imageSmoothingEnabled = false; x.clearRect(0, 0, W, cv.height);
  if (cv.dataset.cast === 'villains') {
    const vs = [['villain', PAL_DRAB], ['eraser', FX_VPAL.eraser], ['villain', PAL_SMOG], ['fog', FX_VPAL.fog], ['static', FX_VPAL.static], ['junk', FX_VPAL.junk]];
    let px = row(vs.length, 22);
    vs.forEach(([k, pal]) => { const rows = SPR[k]; drawSprite(x, rows, px, 3 + (rows.length >= 16 ? 0 : 2), pal, false); px += 22; });
    return;
  }
  let px = row(5, 22);
  const crew = [d => { drawSprite(x, SPR.personDown, d, 2, PALS.mom, false); fxCrew(x, 'mom', 'down', d, 2, false); },
    d => { drawSprite(x, SPR.personDown, d, 2, PALS.dad, false); fxCrew(x, 'dad', 'down', d, 2, false); },
    d => { if (S.style === 'rockstar') { drawSprite(x, SPR.personDown, d, 2, capPal(), false); x.fillStyle = '#ff7fbf'; x.fillRect(d + 2, 7, 2, 3); x.fillRect(d + 12, 7, 2, 3); fxCrew(x, 'cap', 'down', d, 2, false); }
      else { const [m, l] = CAPTAIN_COLORS[S.color] || CAPTAIN_COLORS.pink; drawSprite(x, SPR.blob, d, 4, blobPal(m, l), false); x.fillStyle = '#ffffff'; x.fillRect(d + 4, 3, 8, 2); } },
    d => { drawSprite(x, SPR.personDown, d, 2, PALS.bro, false); fxCrew(x, 'bro', 'down', d, 2, false); },
    d => drawSprite(x, SPR.fox, d, 6, PALS.fox, false)];
  crew.forEach(f => { f(px); px += 22; });
  const met = STORY_FRIENDS.filter(k => S.friends[k]);
  px = row(met.length, 16);
  met.forEach(k => { drawSprite(x, SPR.blob, px, 36, blobPal(...FRIENDS[k].pix), false); fxFamily(x, k, px, 36); px += 16; });
}
function homecoming() {
  closePanel(true);
  setMode('trans');
  const el = $('#trans'); el.classList.add('on');
  el.innerHTML = `<div class="tr-ring" style="--k:3"></div><div class="tr-txt"><b>${esc(MAPS.station.name)}</b><span>back to full size</span></div>`;
  setTimeout(() => {
    el.classList.remove('on');
    S.flags.homeSeen = true; loadMap('station', 7, 9, 'up'); setMode('world'); music('explore'); saveGame(); updateObjective(); actCard('epilogue');
    say([['sign', 'Back at full size. The station garden is green again, and the soil is moving.'],
      ['bro', 'Look! The earthworm! Its cells are working again, and so is the soil it keeps loose.'],
      ['mom', 'Atoms make molecules. Molecules make cells. Cells make the earthworm, and the earthworm helps the whole garden. Everything’s connected, Captain.'],
      ['dad', 'So… campfire song? I’ve been saving one.']], () => {
      // the song he saved is Beethoven's Ode to Joy (crew.js playRequest; hummed if music is off)
      const played = playRequest('ode');
      say([['dad', played ? 'Beethoven’s Ode to Joy. For the Captain.' : 'Music’s off, so I’ll hum it. Hmm-hmm-hmmm, hmm-hmm-hmmm…'],
      ['fox', 'The Cuddle Fox flops down in the flowers, very pleased with everybody.'],
      ['bro', 'The Shrink Drive pad can take you back to anywhere we’ve been. And the expedition beacons at the Carbon Gate are online now: a plant cell, a bacterium, a red blood cell, a muscle fiber, a nerve cell, a cheek cell, a yeast cell, a paramecium and the Captain’s own skin.'],
      ['mom', 'There are still elements out there to meet, Captain. All 118 of them. And a few Luminary cards you might have missed.']], () => updateObjective());
    });
  }, S.set.reduced ? 500 : 1200);
}
/* the station after the story: the pad becomes a travel beacon */
function stationTravel() {
  say([{ who: 'bro', text: 'Shrink Drive’s warm. Where to, Captain? Or I can load a hologram sim of a boss you’ve beaten.', choices: [{ label: 'Pick a place', fn: openTravel }, { label: 'Hologram sims', fn: openSims }, { label: 'Not now', fn: () => { } }] }]);
}

/* ---------- Bro's element of the day (in his hologram panel, after the finale): one element per calendar day, the same all day, a different
   one tomorrow (stepping through the table 37 at a time, so neighbours don't follow each other). Its Dex fact, and
   whether the Captain has met it yet. Nothing is saved. ---------- */
function dayElement(date) { const d = date || today(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); return TABLE[((day * 37) % 118 + 118) % 118]; }
function elementOfDay(date) {
  const e = dayElement(date), k = e.sym, met = !!S.friends[k], info = friendInfo(k), D = ELFACTS[k];
  const p = openPanel(`${X}<div class="eyebrow">Bro’s element of the day</div><h2>${esc(e.name)} (${esc(k)})</h2>
    <div class="reveal">${squish(Object.assign({ id: 'el' }, elSpec(k)), { size: 110, bob: true })}</div>
    <p><b>Atomic number ${e.n}</b>: every ${esc(e.name.toLowerCase())} atom has ${e.n} proton${e.n === 1 ? '' : 's'}.</p><p>${esc(info.fact)}</p>
    ${D && D.pred ? '<p class="tiny muted">Some of its properties have never been measured. Those are predictions, and its family is the column it sits in.</p>' : ''}
    <p class="${met ? 'good' : 'muted'}">${met ? 'You’ve met this one! It’s in your Dex.' : 'Not met yet. ' + esc(dexWhere(k).text)}</p>
    <p class="tiny muted">A new element every day. Come back tomorrow!</p><div class="row"><button class="btn" data-k="ok">Close</button></div>`, 'lesson', null);
  $('[data-k=ok]', p).onclick = () => closePanel(true);
  return k;
}

/* ---------- Bro's hologram sims (after the finale) ----------
   Replay a beaten boss as a hologram, with the same phases, hints and difficulty settings as the real fight. The villains
   stay defeated: a sim never changes the story. The first win of each sim earns its badge and 20 Discovery Tokens, in one
   save (grant). While a sim runs, the boss's own victory routine hands over to simWin(); the guard checks the player,
   the loaded game and the encounter, so a stale sim can never take over a real fight. */
const SIMS = [
  { id: 'eraser', name: 'The Grayout Eraser', where: 'Gray Factory floor', need: 'eraserDone', flag: 'simEraser', def: () => eraserDef() },
  { id: 'drab', name: 'Director Drab', where: 'Gray Factory', need: 'drabDone', flag: 'simDrab', def: () => DRAB2_DEF },
  { id: 'smog', name: 'Baron Von Smog', where: 'Refinery', need: 'smogDone', flag: 'simSmog', def: () => SMOG_DEF },
  { id: 'gloom', name: 'The Gloom Machine', where: 'Cell Center', need: 'gloomDone', flag: 'simGloom', def: () => GLOOM_DEF },
];
SIMS.forEach(s => { BADGES['sim-' + s.id] = { icon: '◈', name: `Hologram sim: ${s.name} beaten again` }; });
let SIM = null;
function simActive(id) { return !!(SIM && SIM.id === id && SIM.live() && ENC.def === SIM.def && MODE === 'enc'); }
function openSims() {
  const p = openPanel(`${X}<div class="eyebrow">Bro’s hologram sims</div><h2>Replay a boss</h2>
    <p>A hologram replays the fight exactly as it happened: same phases, same science. The real villains stay defeated.</p>
    <div class="opts">${SIMS.map(s => { const ok = S.flags[s.need], won = S.cos.includes('sim-' + s.id); return `<button class="opt" data-sim="${s.id}" ${ok ? '' : 'disabled'}>${esc(s.name)} <small>${esc(s.where)} • ${!ok ? 'beat the real one first' : won ? 'beaten in the sim ◈' : 'first win: badge + 20 tokens'}</small></button>`; }).join('')}</div>
    <h3>Dodge marathon</h3><div class="opts"><button class="opt" data-k="marathon">Waves until five hits<small>Best: ${+S.flags.marathonBest || 0} wave${(+S.flags.marathonBest || 0) === 1 ? '' : 's'}${S.cos.includes('marathon') ? ' ✦' : ' • reach 10 for a badge'}</small></button></div>
    <p class="tiny muted">Want it tougher? Settings → Challenge → Challenge. Chill, No-damage and Mom’s hints work here too.</p>
    <h3>Element of the day</h3><div class="opts"><button class="opt" data-k="eod">${esc(dayElement().name)}<small>a new one every day</small></button></div>`, 'lesson', null);
  $('[data-k=eod]', p).onclick = () => { closePanel(true); elementOfDay(); };
  $('[data-k=marathon]', p).onclick = () => { closePanel(true); startMarathon(); };
  $$('[data-sim]', p).forEach(b => b.onclick = () => { const s = SIMS.find(x => x.id === b.dataset.sim); closePanel(true); startSim(s); });
}
function startSim(s) {
  if (!S.flags[s.need] || MODE !== 'world') return;
  const def = s.def();
  S.shields = MAX_SHIELDS; updateHud();
  say([['bro', `Loading the ${s.name} hologram… The real one is still very defeated. This is just practice. Really intense practice.`]], () => {
    SIM = { id: s.id, def, live: activationScope() };
    startEncounter('sim-' + s.id, def);
  });
}
function simWin() {
  const s = SIMS.find(x => x.id === SIM.id); SIM = null;
  grant({ cos: ['sim-' + s.id], tokens: 20, once: s.flag }, () => endEncounter(() => say([
    ['bro', `Sim complete! The ${s.name} hologram fizzles out. You still remember every move, Captain.`],
    ['mom', 'Same science, second time faster. That’s what practice is for.']], () => { buildEnts(); updateObjective(); })));
}
function simLeave() { if (ENC.def === MARATHON_DEF && !ENC.data.over) marathonOver(); SIM = null; FX.leaving = true; endEncounter(() => say([['bro', 'Sim stopped. The hologram will be here whenever you want another go.']])); }

/* ---------- Bro's dodge marathon (in the hologram sims): dodge waves for as long as you can ----------
   Waves chain on their own and speed up. Five hits end the run, even in No-damage mode, so the score means something.
   The best run is kept in flags.marathonBest; reaching wave 10 earns a badge once. No story change. */
BADGES.marathon = { icon: '✦', name: 'Dodge marathon: 10 waves' };
const MARATHON_PATTERNS = ['bubbles', 'sparks', 'dart', 'drops', 'rings', 'reach', 'clouds', 'orbit', 'spot', 'flicker', 'beams'];
const MARATHON_DEF = {
  music: 'battle',
  custom: {
    name: () => 'Bro’s dodge marathon', art: () => portrait('bro'),
    meter: () => { const D = ENC.data; return `<span class="tiny">Wave ${(D.wave || 0) + 1} • hits left ${Math.max(0, 5 - (D.hits || 0))} • best ${+S.flags.marathonBest || 0}</span>`; },
    start: () => { Object.assign(ENC.data, { wave: 0, hits: 0, over: false }); encMeter(); say([['bro', 'Welcome to the dodge marathon! Waves keep coming, faster every time. Five hits and the run is over. Ready?']], () => encChoose('Tap ACT to start the first wave.')); },
    pattern: () => MARATHON_PATTERNS[(ENC.data.wave || 0) % MARATHON_PATTERNS.length],
    after: () => {
      const D = ENC.data;
      if (D.over) { Object.assign(D, { wave: 0, hits: 0, over: false }); encMeter(); return 'New run! Tap ACT to start.'; }
      D.wave++; encMeter(); setTimeout(() => { if (ENC.def === MARATHON_DEF && ENC.state === 'choose' && MODE === 'enc' && !D.over) marathonWave(); }, 900);
      return `Wave ${D.wave} cleared! Wave ${D.wave + 1} is coming…`;
    },
    onHit: () => { const D = ENC.data; if (D.over || ENC.state !== 'dodge') return; D.hits = (D.hits || 0) + 1; encMeter(); if (D.hits >= 5) arenaFail(); },
    onFail: () => marathonOver(),
    command: c => {
      if (c === 'act') return marathonWave();
      if (c === 'mom') return encHint(['Watch the dashed outlines: they show where danger is about to be.', 'Stay near the middle so you can move any way.', 'Drag your finger or hold the arrow keys; small moves are safer than big ones.']);
      SFX.no(); encResult('This is a dodge marathon: ACT starts the next wave.', null);
    },
  },
};
function marathonWave() {
  if (ENC.def !== MARATHON_DEF || ENC.state === 'dodge') return;
  const w = ENC.data.wave || 0;
  startDodge();
  const k = AR.k; AR.k = { spd: k.spd * (1 + .07 * w), int: k.int * Math.max(.55, 1 - .04 * w), dur: k.dur };
}
function marathonOver() {
  const D = ENC.data, waves = D.wave || 0, best = Math.max(waves, +S.flags.marathonBest || 0);
  D.over = true; D.hits = Math.max(D.hits || 0, 5); encMeter(); S.flags.marathonBest = best;
  if (waves >= 10 && !S.cos.includes('marathon')) grant({ cos: ['marathon'] }); else saveGame();
  return ` Run over: you cleared ${waves} wave${waves === 1 ? '' : 's'}. Best: ${best}.`;
}
function startMarathon() {
  if (MODE !== 'world') return;
  S.shields = MAX_SHIELDS; updateHud();
  SIM = { id: 'marathon', def: MARATHON_DEF, live: activationScope() };
  startEncounter('marathon', MARATHON_DEF);
}
