/* ---------- Talk with a friend (optional; uses Jason's Claude API credits) ----------
   A met friend can talk back, in its own voice, through the helper program in tools/ai-friend on Jason's PC.
   The helper adds a small au-ai-friend meta tag to the page it serves at http://127.0.0.1. Without that tag
   (GitHub Pages, a file, a phone, the tests) aiFriendReady() is false: no button, no request, nothing saved.
   The API key stays in the helper. The game sends only the friend's own Dex card, what the Captain typed,
   the last few turns and the area's name. Nothing said is saved. */
const AIF_MAX = 300, AIF_TURNS = 6, AIF_WAIT = 30000;
function aiFriendToken() {
  if (typeof location === 'undefined' || location.protocol !== 'http:' || !/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return '';
  const m = document.querySelector('meta[name="au-ai-friend"]');
  const t = m ? m.getAttribute('content') || '' : '';
  return /^[A-Za-z0-9_-]{16,64}$/.test(t) ? t : '';
}
function aiFriendReady() { return !!aiFriendToken(); }
function aiFriendCard(sym) {
  const e = BYSYM[sym], F = FRIENDS[sym], info = friendInfo(sym);
  return { sym, name: e.name, n: e.n, group: F ? F.group : CATS[e.cat].name, personality: F ? F.personality : '', fact: info.fact };
}
function aiFriendPlace() { return S.pos && MAPS[S.pos.map] ? MAPS[S.pos.map].name : ''; }
const AIF_TALKS = {}; // in memory only, per friend, cleared on reload
function openFriendTalk(sym, back) {
  const token = aiFriendToken(), e = BYSYM[sym];
  if (!token || !e || !S.friends[sym]) return;
  const talk = AIF_TALKS[sym] || (AIF_TALKS[sym] = []);
  const p = openPanel(`${X}<h2>Talk with ${esc(e.name)}</h2>
    <p class="tiny muted aif-note">${esc(e.name)} is played by a computer helper, not a person. Keep your real name, school and address to yourself. If something is bothering you, tell a grown-up you trust.</p>
    <div class="aif-log" aria-live="polite"></div>
    <form class="aif-form"><input class="aif-in" type="text" maxlength="${AIF_MAX}" autocomplete="off" aria-label="What you want to say to ${esc(e.name)}" placeholder="Ask ${esc(e.name)} something…" autofocus><button class="btn" type="submit">Say it</button></form>`, 'aif', back || null);
  const log = $('.aif-log', p), form = $('.aif-form', p), input = $('.aif-in', p), send = $('button[type=submit]', p);
  const line = (who, text, cls) => { const d = document.createElement('div'); d.className = 'aif-line ' + (who === 'you' ? 'you' : 'friend') + (cls ? ' ' + cls : ''); d.textContent = text; log.append(d); log.scrollTop = log.scrollHeight; return d; };
  line('friend', `Hi, Captain! It's ${e.name}. What do you want to know?`);
  talk.forEach(t => line(t.from === 'you' ? 'you' : 'friend', t.text));
  // The game ignores keys typed in a text field; Escape still closes this panel.
  input.addEventListener('keydown', ev => { if (ev.key === 'Escape') { ev.preventDefault(); closePanel(); } });
  let busy = false;
  form.onsubmit = async ev => {
    ev.preventDefault();
    const message = input.value.replace(/\s+/g, ' ').trim().slice(0, AIF_MAX);
    if (!message || busy) return;
    busy = true; send.disabled = true; input.value = '';
    line('you', message);
    const wait = line('friend', `${e.name} is thinking…`, 'wait');
    let reply = `${e.name} can’t hear you right now. Try again in a little while!`;
    const stop = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = stop ? setTimeout(() => stop.abort(), AIF_WAIT) : 0;
    try {
      const r = await fetch('/ai-friend/ask', {
        method: 'POST', cache: 'no-store', credentials: 'same-origin', signal: stop ? stop.signal : undefined,
        headers: { 'Content-Type': 'application/json', 'X-AI-Friend-Token': token },
        body: JSON.stringify({ friend: aiFriendCard(sym), message, history: talk.slice(-AIF_TURNS), place: aiFriendPlace() })
      });
      if (r.ok) { const d = await r.json(); if (d && typeof d.reply === 'string' && d.reply.trim()) reply = d.reply.trim().slice(0, 800); }
    } catch (err) { /* keep the friendly line */ }
    if (timer) clearTimeout(timer);
    if (!log.isConnected) return; // the panel was closed while waiting
    wait.remove(); line('friend', reply);
    talk.push({ from: 'you', text: message }, { from: 'friend', text: reply });
    if (talk.length > AIF_TURNS * 2) talk.splice(0, talk.length - AIF_TURNS * 2);
    busy = false; send.disabled = false; input.focus();
  };
}
