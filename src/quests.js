/* ===================== ATOM UNDERGROUND — SIDE QUESTS ===================== */
/* Three small optional errands, one per act, open once that act's villain is beaten: someone asks the Captain for help,
   the thing they lost is in another area (a gold sparkle), and bringing it back pays 15 Discovery Tokens and a badge,
   once. Progress is a number in flags (0 not asked, 1 asked, 2 found, 3 done). No story flag depends on them.
   Character dialogue; the only science is that vesicles carry things around a cell, which Act III already shows. */
const QUESTS = [
  { id: 'stamp', flag: 'qStamp', need: 'drabDone', title: 'The color stamp', icon: '✎',
    giver: { map: 'town', x: 27, y: 15, name: 'Tag Town painter', who: 'res', pal: ['#ff7fbf', '#ffd6ec'] },
    item: { map: 'factory', x: 23, y: 10, name: 'color stamp' }, // clear of the drain corridor: its entrance (26,10) is reached only from (25,10) once the crate stands at (26,9)
    ask: ['Director Drab took my color stamp for his “Lost and Found.” I’ve been painting with my thumb ever since.', 'Could you look in his factory, Captain? Bring it back and I’ll make it worth your while!'],
    wait: 'Any luck in Drab’s factory? The Lost and Found should be near the back.',
    found: 'A color stamp, with rainbow ink still wet on it. Somebody will be happy to see this.',
    done: ['My stamp! Now Tag Town gets ALL the colors.', 'Here, Discovery Tokens, and a stamp of my own on your Journal.'],
    thanks: 'Look at the crystals! Polka dots, every one. The rocks still prefer gray, but they’re coming around.' },
  { id: 'lily', flag: 'qLily', need: 'smogDone', title: 'The lily pad', icon: '❀',
    giver: { map: 'marsh', x: 27, y: 12, name: 'Worried frog', who: 'frog', pal: ['#5ac87a', '#c8f5d0'] },
    item: { map: 'springs', x: 26, y: 11, name: 'lily pad' },
    ask: ['Ribbit. My lily pad floated off while the marsh was full of Smog’s mess.', 'Downstream, I think. Toward the springs. Ribbit?'],
    wait: 'Ribbit. Still no lily pad. The springs are that way, past the works.',
    found: 'A lily pad, a little sour-smelling but perfectly fine. A frog-sized seat.',
    done: ['Ribbit! Home sweet pad.', 'Take these tokens. I found them in the mud. Ribbit.'],
    thanks: 'Ribbit. The marsh is clear, my pad is back, and the flies are worried.' },
  { id: 'tag', flag: 'qTag', need: 'gloomDone', title: 'The cargo tag', icon: '⬭',
    giver: { map: 'membrane', x: 26, y: 6, name: 'Vesicle courier', who: 'vesicle', pal: ['#ff9ad0', '#ffe0f0'] },
    item: { map: 'mito', x: 25, y: 6, name: 'cargo tag' },
    ask: ['Hi! I’m a vesicle. I carry things from place to place inside the cell.', 'During all the gloom I lost my cargo tag somewhere near the powerhouse. Without it, I don’t know where my load goes!'],
    wait: 'Still looking for my cargo tag? Try near the mitochondria in the powerhouse.',
    found: 'A cargo tag: “DELIVER TO: CELL MEMBRANE.” That explains a lot.',
    done: ['My tag! Now I know exactly where this goes.', 'Thank you, Captain. Here’s a little something for the trip.'],
    thanks: 'Deliveries are back on schedule. The membrane says hi.' },
];
QUESTS.forEach(q => { BADGES['q-' + q.id] = { icon: q.icon, name: `Side quest: ${q.title}` }; });
const qStage = q => +S.flags[q.flag] || 0;
function questEnts(map, f, add) {
  QUESTS.forEach(q => {
    if (!f[q.need]) return;
    const st = qStage(q);
    if (q.giver.map === map) add({ id: 'qg-' + q.id, x: q.giver.x, y: q.giver.y, spr: 'blob', pal: blobPal(...q.giver.pal), name: q.giver.name, float: q.giver.who === 'vesicle', talk: () => questTalk(q), mark: () => qStage(q) === 0 || qStage(q) === 2 });
    if (q.item.map === map && st === 1) add({ id: 'qi-' + q.id, x: q.item.x, y: q.item.y, spr: 'spark', event: true, name: q.item.name, talk: () => questFind(q) });
  });
}
function questTalk(q) {
  const st = qStage(q), say1 = t => ['q:' + q.id, t]; // the giver speaks with their own portrait and name
  if (st === 0) { S.flags[q.flag] = 1; saveGame(); return say(q.ask.map(say1), () => { buildEnts(); toast(`Side quest: ${q.title}`, 2600); }); }
  if (st === 1) return say([say1(q.wait)]);
  if (st === 2) return say(q.done.map(say1), () => grant({ flags: { [q.flag]: 3 }, tokens: 15, once: q.flag + 'Reward', cos: ['q-' + q.id] }, () => buildEnts()));
  say([say1(q.thanks)]);
}
function questFind(q) {
  if (qStage(q) !== 1) return;
  S.flags[q.flag] = 2; saveGame(); SFX.shiny();
  say([['sign', q.found]], () => { buildEnts(); toast(`Found the ${q.item.name}! Take it back to the ${q.giver.name.toLowerCase()}.`, 3400); });
}
/* the Journal's list of side quests that are open, in progress or done */
function questsHtml() {
  const open = QUESTS.filter(q => S.flags[q.need]);
  if (!open.length) return '';
  const where = m => (MAPS[m] || {}).name || m;
  return `<h3>Side quests</h3><ul class="plain quests">${open.map(q => { const st = qStage(q); return `<li class="${st === 3 ? 'done' : ''}"><b>${st === 3 ? '✓' : q.icon} ${esc(q.title)}</b> <span class="muted">${st === 0 ? `Someone in ${esc(where(q.giver.map))} needs help.` : st === 1 ? `Find the ${esc(q.item.name)} in ${esc(where(q.item.map))}.` : st === 2 ? `Take the ${esc(q.item.name)} back to the ${esc(q.giver.name.toLowerCase())} in ${esc(where(q.giver.map))}.` : 'Done.'}</span></li>`; }).join('')}</ul>`;
}
function questPortrait(id) {
  const q = QUESTS.find(x => x.id === id); if (!q) return '';
  return squish({ id: 'res', shape: q.giver.who === 'frog' ? 'wide' : q.giver.who === 'vesicle' ? 'small' : 'round', body: q.giver.pal, eyes: 'happy', mouth: q.giver.who === 'frog' ? 'w' : 'smile' });
}
function questName(id) { const q = QUESTS.find(x => x.id === id); return q ? q.giver.name : ''; }
