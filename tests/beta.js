// Public-beta readiness checks in plain Node (Dec 8 2026): the science corrections from the independent review, save
// safety for every kept save (fresh-profile restore, damaged save -> backup, bad imports leave progress alone), the
// finished-campaign save, and static layout/offline checks. No browser or device is launched: this does NOT replace
// the Playwright suites (tests/all.sh) or a real iPhone/iPad playtest. Usage (repo root, after python3 build.py):
//   node tests/beta.js
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { load, ROOT } = require('./vm-lib');
let fails = 0, n = 0;
const check = (c, m) => { n++; console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) fails++; return c; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const quiet = { log() { }, warn() { }, error() { } };
const html = rd('atom-underground-site/index.html');

// ---------- A. Science corrections from the Dec 8 review (docs/SCIENCE-REVIEW-2026-12-08.md): new wording in, old out
const FIXED = [
  ['One water molecule’s worth of atoms just… vanished', 'Two water molecules’ worth of atoms'],
  ['kept sealed away from both', 'so we’re stored under oil'],
  ['or (like beryllium) hardly at all', 'more gently than their group 1 neighbors'],
  ['In 1869, Dmitri Mendeleev left gaps', 'In 1871, Dmitri Mendeleev left gaps'],
  ['Measured: about 5.9, as predicted.', 'Measured, and re-measured.'],
  ['Later they learned it comes from the nucleus.', 'give off radiation from their nuclei, all by themselves'],
  ['carbon-14 behaves almost exactly like carbon-12', 'carbon-14 behaves just like carbon-12'],
  ['the electrode must conduct; neither needs to bend', 'must conduct; doesn’t need to bend'],
  ['Really a 3D shape called a tetrahedron, with carbon in the center', 'Really a 3D pyramid shape (a tetrahedron)'],
  ['baking soda fizzing in vinegar', 'Rusting, burning, fizzing and cooking'],
  ['A filter catches bits of solid, not things dissolved in the water.', 'A filter only stops things bigger than its holes.'],
  ['A particle filter catches solid and liquid bits.', 'A filter only catches particles bigger than its holes.'],
  ['like the acid in Pipe C. Balance it to tune the neutralizer', 'Balance it to tune the scrubber’s dosing.'],
  ['Farmers add limestone to acidic soil', 'Farmers and lake managers add limestone to acidic water.'],
  ['react only very slowly at exhaust temperatures', 'react only very slowly in cool exhaust'],
  ['reacts with water and oxygen in the air and makes the rain acidic', 'dissolves in rain and makes it acidic'],
  ['Most lab chemistry would wreck a living cell', 'Most chemical reactions would wreck a living cell.'],
  ['It carries you through the membrane to the inside of the cell.', 'A gap opens in the wall of the cell.'],
  ['real genes are usually thousands to tens of thousands of bases long', 'real genes are hundreds or thousands of bases long'],
  ['Junk has to be broken down in a lysosome first.', 'Junk isn’t fuel.'],
  ['They make much of their ATP at their own cell membrane instead.', 'They make ATP using their own cell membrane.'],
  ['estimates run from tens of thousands to millions', 'You shed tens of thousands of them every minute, and never notice.'],
  ['long axons: up to about a meter (spine to toe)', 'its axon down the arm: up to about a meter'],
  ['Animal, plant and fungus cells, and most protists (not bacteria)', "where: 'Animal and plant cells'"],
  ['Its family here is the column it sits in.', null],
  ['Red-glowing europium made the reds on older TV screens.', 'were used to make colors in TV screens'],
  ['Lutetium is the densest of the lanthanides.', 'one of the hardest and densest lanthanides'],
  ['just soaked the herb in water and squeezed out the juice', 'soaked the herb in cold water'],
  ['nobelprize.org/prizes/medicine/2015/tu/biographical/', 'nobelprize.org/prizes/medicine/2015/tu/facts/'],
  ['A single drop holds hundreds of millions of these.', 'A single drop holds millions of these.'],
  // Dec 11 2026 (docs/SCIENCE-REVIEW-2026-12-08.md, Dec 11 answers)
  ['A real channel protein is hundreds to thousands of amino acids long.', 'A real channel protein is hundreds of amino acids long.'],
  ['Taller stacks don’t remove pollution. They just spread it farther.', 'Taller stacks only spread pollution farther.'],
  ['The cells you’ve measured so far, on one ruler (', 'Every cell you’ve visited, on one ruler ('],
];
for (const [good, bad] of FIXED) check(html.includes(good) && (!bad || !html.includes(bad)), `science fix in the built page: “${good.slice(0, 60)}”`);
{
  const { ctx } = load({ console: quiet });
  const titles = ctx.run('MODEL_NOTES.map(n => n[0])');
  for (const t of ['The Shrink Drive is make-believe', 'Fuel in the cell', 'Glucose at the membrane', 'Typical sizes'])
    check(titles.includes(t), `the Journal's "How this game models science" includes “${t}”`);
  check(titles.length === new Set(titles).size, `model notes have unique titles (${titles.length})`);
  // every Dex fact still exists and reads as one or two plain sentences
  const facts = ctx.run('TABLE.map(e => [e.sym, (ELFACTS[e.sym] || {}).fact || ""])');
  check(facts.length === 118 && facts.every(([, f]) => f.length > 20 && f.length < 260), 'all 118 Dex facts are present and short');
  check(ctx.run('TABLE.filter(e => e.n >= 104).every(e => ELFACTS[e.sym] && ELFACTS[e.sym].pred)'), 'elements 104–118 are still marked as predictions');
}

// ---------- B. Every kept save: loads, validates, survives repair, restores into a fresh profile
const FX = fs.readdirSync(path.join(ROOT, 'tests/fixtures')).filter(f => f.endsWith('.txt') && f !== 'README.txt');
for (const f of FX) {
  const A = load({ console: quiet }); A.ctx.code = rd('tests/fixtures/' + f);
  const r = A.ctx.run('readSaveCode(code)');
  if (!check(!r.err && r.kind === 'au', `${f}: reads as an Atom Underground save`)) continue;
  A.ctx.run('S = readSaveCode(code).data;');
  const before = JSON.parse(A.ctx.run('JSON.stringify(S)'));
  check(A.ctx.run('stateError(S)') === null || A.ctx.run('stateError(S)') === '', `${f}: passes the strict save check`);
  // put it in a fresh profile, let the game repair it, save, and read it back in a new session
  A.ctx.run(`PID = 'beta-${f.replace(/\W/g, '')}'; psave([{ id: PID, name: 'Tester' }]); repairState(); saveGame('test');`);
  const after = JSON.parse(A.ctx.run('JSON.stringify(S)'));
  const lost = [
    ...Object.keys(before.flags).filter(k => before.flags[k] && !after.flags[k]).map(k => 'flag ' + k),
    ...Object.keys(before.friends).filter(k => !after.friends[k]).map(k => 'friend ' + k),
    ...['items', 'lums', 'lessons', 'cos'].flatMap(k => before[k].filter(x => !after[k].includes(x)).map(x => k + ' ' + x)),
  ];
  check(lost.length === 0 && after.tokens >= before.tokens, `${f}: loading and repairing loses nothing (${lost.join(', ') || 'no losses'})`);
  const B = load({ console: quiet }); A.storage.forEach((v, k) => B.storage.set(k, v));
  const pid = A.ctx.run('PID'); B.ctx.pid = pid;
  const restored = B.ctx.run('JSON.stringify(loadProfile(pid))');
  const strip = s => { const o = JSON.parse(s); delete o.saved; return JSON.stringify(o); };
  check(strip(restored) === strip(A.ctx.run('JSON.stringify(S)')), `${f}: a restart reloads exactly the same game`);
  // a damaged main save falls back to the previous good save (saveGame keeps it in the backup slot)
  A.ctx.run(`S.tokens += 1; saveGame('second');`);
  B.storage.clear(); A.storage.forEach((v, k) => B.storage.set(k, v)); B.storage.set('atomUnderground.player.' + pid, '{broken');
  const fallback = B.ctx.run('loadProfile(pid)');
  check(!!fallback && fallback.tokens === after.tokens, `${f}: a damaged save loads the previous good one instead`);
}
{
  // bad imports are refused and the player's current save is untouched
  const { ctx, storage } = load({ console: quiet });
  ctx.code = rd('tests/fixtures/act1-complete.txt'); ctx.run(`S = readSaveCode(code).data; PID = 'keep'; psave([{ id: 'keep', name: 'K' }]); saveGame('t');`);
  const snap = storage.get('atomUnderground.player.keep');
  const good = rd('tests/fixtures/phase0-fresh.txt').trim();
  const json = Buffer.from(ctx.run(`decodeURIComponent(escape(atob(${JSON.stringify(good.split('-').slice(2).join('-'))})))`), 'utf8').toString();
  const mk = obj => { ctx.j = JSON.stringify(obj); return ctx.run(`'AU1-' + checksum(j) + '-' + btoa(unescape(encodeURIComponent(j)))`); };
  const base = JSON.parse(json);
  const cases = {
    'cut off': good.slice(0, good.length - 30),
    'edited by hand': good.slice(0, -6) + (good.slice(-6) === 'AAAAAA' ? 'BBBBBB' : 'AAAAAA'),
    'an unknown element': mk(Object.assign({}, base, { friends: Object.assign({}, base.friends, { Zz: { lv: 1 } }) })),
    'a made-up area': mk(Object.assign({}, base, { pos: { map: 'nowhere', x: 1, y: 1, dir: 'down' } })),
    'a negative token count': mk(Object.assign({}, base, { tokens: -5 })),
    'an extra key': mk(Object.assign({}, base, { hacked: true })),
    'plain text': 'hello world',
  };
  for (const [what, code] of Object.entries(cases)) { ctx.code = code; check(!!ctx.run('readSaveCode(code)').err, `an import with ${what} is refused`); }
  check(storage.get('atomUnderground.player.keep') === snap, 'refused imports never touch the saved game');
}

// ---------- C. The finished-campaign save has every story step and the ending
{
  const { ctx } = load({ console: quiet });
  for (const f of ['act3-complete.txt', 'auv43-act3-exported.txt']) {
    ctx.code = rd('tests/fixtures/' + f); ctx.run('S = readSaveCode(code).data; deriveFlags(S.flags);');
    const need = ['bossDone', 'famDone', 'gapDone', 'minesDone', 'jobsDone', 'modelsDone', 'crossDone', 'drabDone', 'act1Done', 'muckDone', 'changeDone', 'balanceDone', 'energyDone', 'catalystDone', 'indicatorDone', 'neutralDone', 'monitorDone', 'smogDone', 'act2Done', 'gateDone', 'transportDone', 'fogDone', 'copyDone', 'staticDone', 'proteinDone', 'deliverDone', 'junkDone', 'glycoDone', 'respDone', 'atpDone', 'mitoDone', 'gloomDone', 'finaleDone'];
    const miss = need.filter(k => !ctx.run('S.flags')[k]);
    check(miss.length === 0, `${f}: every story mission and the ending are recorded (${miss.join(', ') || 'none missing'})`);
    check(ctx.run("saveStage(S.flags)") === 'Campaign finished', `${f}: the title screen calls it "Campaign finished"`);
  }
}

// ---------- D. Phone, tablet, desktop and offline (static checks; the layout itself needs a browser)
{
  const css = rd('src/style.css'), shell = rd('src/shell.html');
  check(/name="viewport"[^>]*width=device-width/.test(html), 'the page sets a device-width viewport');
  const widths = [...css.matchAll(/@media[^{]*\((?:max|min)-width:\s*(\d+)px\)/g)].map(m => +m[1]);
  check(widths.some(w => w <= 380) && widths.some(w => w >= 700), `styles adapt for small phones and tablets/desktops (breakpoints: ${[...new Set(widths)].sort((a, b) => a - b).join(', ')}px)`);
  check(/prefers-reduced-motion/.test(css) && /focus-visible/.test(css), 'Reduce motion and visible keyboard focus are styled');
  const inputRules = [...css.matchAll(/(?:^|})\s*([^{}]*\b(?:input|select|textarea)\b[^{}]*)\{([^}]*)\}/g)].filter(m => /font-size/.test(m[2]));
  check(inputRules.every(m => !/font-size:\s*(?:1[0-5]|[0-9])px/.test(m[2])), 'no text field is styled below 16px (iPhone would zoom)');
  const man = JSON.parse(rd('atom-underground-site/manifest.json'));
  check(man.display && man.icons && man.icons.length >= 2 && man.start_url, 'the home-screen manifest has a display mode, icons and a start page');
  const sw = rd('atom-underground-site/sw.js');
  check(/caches\.match|cache\.match/.test(sw) && /fetch\(/.test(sw), 'the offline worker fetches first and falls back to its cached copy');
  check(fs.readdirSync(path.join(ROOT, 'atom-underground-site')).every(f => !/\.(txt|json)$/.test(f) || f === 'manifest.json'), 'the deploy folder holds no save files or test data');
  check(!/\bpenny\b/i.test(html.replace(/penny(Spec|Back|Front)/gi, '')), 'no "Penny" in the built page outside code names');
  check(/id="dlg"[^>]*role="dialog"/.test(shell) && /id="panel"[^>]*aria-modal="true"/.test(shell), 'dialogue and menus are marked as dialogs for screen readers');
}

console.log(`\n${n - fails}/${n} checks passed`);
if (fails) { console.log('FAILED'); process.exitCode = 1; } else console.log('NO ERRORS');
