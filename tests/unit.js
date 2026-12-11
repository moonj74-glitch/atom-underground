// Deterministic checks in plain Node: real game functions in a VM (tests/vm-lib.js), the built bundle, the deploy
// folder, the build script and the promo. No browser or device is launched, so this is NOT a substitute for the
// Playwright suites or a real iPhone. Usage (repo root, after python3 build.py): node tests/unit.js
// Part A is adapted from tests/backup-unit.js on main (the Oct 26 GPT/Codex security review, PR #4).
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), os = require('node:os'), cp = require('node:child_process'), crypto = require('node:crypto');
const { load, ROOT } = require('./vm-lib');
let fails = 0, n = 0;
const check = (c, m) => { n++; console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) fails++; return c; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const quiet = { log() { }, warn() { }, error() { } };

(async () => {
  // ---------- A. Save Code input is bounded before it is trimmed or copied (security fix #4 from main)
  {
    const { ctx } = load({ console: quiet });
    const MAXRAW = ctx.run('MAX_RAW_SAVE_CODE_LENGTH'), MAX = ctx.run('MAX_SAVE_CODE_LENGTH');
    check(MAXRAW === 500000 && MAX === 400000, `limits: raw ${MAXRAW}, after removing spaces ${MAX}`);
    const fixture = rd('tests/fixtures/phase0-fresh.txt').trim();
    ctx.run(`globalThis.__calls=0;globalThis.__t=String.prototype.trim;globalThis.__r=String.prototype.replace;String.prototype.trim=function(){__calls++;return __t.call(this)};String.prototype.replace=function(...a){__calls++;return __r.apply(this,a)};`);
    let ok = true;
    try { for (const fill of [' ', 'x']) { ctx.code = fill.repeat(MAXRAW + 1); const r = ctx.run('readSaveCode(code)'); ok = ok && /too long/.test(r.err || ''); } ok = ok && ctx.run('__calls') === 0; }
    finally { ctx.run('String.prototype.trim=__t;String.prototype.replace=__r;'); }
    check(ok, 'an oversized code is refused before any trimming or copying');
    ctx.code = fixture.match(/.{1,76}/g).join('\r\n'); check(ctx.run('readSaveCode(code)').kind === 'au', 'a code wrapped over many lines still loads');
    ctx.code = ' '.repeat(MAXRAW - fixture.length) + fixture; check(ctx.run('readSaveCode(code)').kind === 'au', 'a code padded with spaces exactly to the raw limit still loads');
    ctx.code = 'x'.repeat(MAX + 1); check(/too long/.test(ctx.run('readSaveCode(code)').err || ''), 'a code over 400,000 characters is refused');
    let coerced = false; ctx.bad = [null, undefined, 42, { toString() { coerced = true; return ''; } }];
    check(ctx.run('bad.every(b => !!readSaveCode(b).err)') && !coerced, 'null, undefined, a number or an object is refused without being turned into text');
    // every kept save still loads, and a backup made from it loads back to the same game
    const fx = fs.readdirSync(path.join(ROOT, 'tests/fixtures')).filter(f => f.endsWith('.txt') && f !== 'README.txt');
    for (const f of fx) {
      ctx.code = rd('tests/fixtures/' + f); const r = ctx.run('readSaveCode(code)');
      if (!check(!r.err && r.kind === 'au', `fixture ${f} loads`)) continue;
      ctx.run('S = readSaveCode(code).data; globalThis.__exp = JSON.stringify(S);');
      check(ctx.run('downloadSaveBackup()').ok, `fixture ${f}: a backup file can be made`);
    }
  }
  // the backup file round trip, with the real download path
  {
    const env = load({ console: quiet }), { ctx, hooks } = env;
    ctx.code = rd('tests/fixtures/auv43-act3-exported.txt');
    ctx.run('S = readSaveCode(code).data;');
    const before = ctx.run('JSON.stringify(S)'), res = ctx.run('downloadSaveBackup()');
    const text = hooks.downloaded ? await hooks.downloaded.text() : '';
    ctx.text = text; const back = ctx.run('readSaveCode(text)');
    check(res.ok && hooks.clicked === 1 && /\.txt$/.test(hooks.filename || ''), `the finished-game fixture downloads as a backup file (${hooks.filename})`);
    check(!back.err && JSON.stringify(back.data) === before, 'that backup file reads back to exactly the same game');
    check(text.length < ctx.run('BACKUP_MAX_BYTES') && text.length < ctx.run('MAX_RAW_SAVE_CODE_LENGTH'), `a finished game's backup (${text.length} characters) is well under both size limits`);
  }

  // ---------- B. The page asks no other server for anything (security fixes #1 and #3 from main)
  const shell = rd('src/shell.html'), html = rd('atom-underground-site/index.html');
  check(!/fonts\.googleapis|fonts\.gstatic/.test(shell + rd('src/style.css') + rd('src/static/sw.js')), 'no Google Fonts link in the page source, styles or offline worker');
  check(!/fonts\.googleapis|fonts\.gstatic/.test(html), 'no Google Fonts link in the built page');
  check(/<meta name="referrer" content="no-referrer">/.test(html), 'the built page sends no referrer');
  const faces = [...html.matchAll(/@font-face\{font-family:'([^']+)';font-style:normal;font-weight:([^;]+);font-display:swap;src:url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g)];
  check(faces.length === 4 && new Set(faces.map(f => f[1])).size === 3, `the three game fonts are inside the page (${faces.map(f => f[1] + ' ' + f[2]).join(', ')})`);
  let woffOk = faces.length > 0; for (const f of faces) { const b = Buffer.from(f[3], 'base64'); woffOk = woffOk && b.slice(0, 4).toString('latin1') === 'wOF2'; }
  check(woffOk, 'each inlined font is a real WOFF2 file');
  for (const f of ['baloo2', 'atkinsonhyperlegible', 'spacemono']) check(fs.existsSync(path.join(ROOT, 'src/fonts', `OFL-${f}.txt`)) && /SIL Open Font License/.test(rd(`src/fonts/OFL-${f}.txt`)), `the ${f} font's license travels with it`);
  check(!/<(script|link|img|iframe)[^>]*\s(src|href)=["']https?:/i.test(html), 'no script, stylesheet, image or frame comes from another server');
  const hdr = rd('src/static/_headers');
  check(/X-Frame-Options: DENY/.test(hdr) && /frame-ancestors 'none'/.test(hdr) && /nosniff/.test(hdr) && /Referrer-Policy: no-referrer/.test(hdr) && /Permissions-Policy: camera=\(\), microphone=\(\), geolocation=\(\)/.test(hdr), 'the security headers file has all five headers');
  check(fs.existsSync(path.join(ROOT, 'atom-underground-site/_headers')) && rd('atom-underground-site/_headers') === hdr, 'the deploy folder carries the same headers file');
  check(!/script-src|default-src|font-src|style-src/.test(hdr), 'the headers block nothing the game itself needs (no script, style or font limits)');
  // the paste boxes stop at the raw limit
  for (const f of ['src/ui.js', 'src/main.js']) check(rd(f).includes('class="paste" maxlength="${MAX_RAW_SAVE_CODE_LENGTH}"'), `${f}: the Save Code box has the raw-length limit`);

  // ---------- C. The built page is valid script, and the build is reproducible
  let parsed = 0, perr = '';
  for (const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) { try { new vm.Script(m[1]); parsed++; } catch (e) { perr = e.message; } }
  check(parsed > 0 && !perr, `every script in the built page parses (${parsed}) ${perr}`);
  const idm = /const BUILD_ID = ("[^"]*");/.exec(html);
  check(!!idm, 'the build id is written as a JSON string');
  {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'au-build-'));
    fs.cpSync(path.join(ROOT, 'src'), path.join(tmp, 'src'), { recursive: true }); fs.copyFileSync(path.join(ROOT, 'build.py'), path.join(tmp, 'build.py'));
    const run = id => { cp.execFileSync('python3', [path.join(tmp, 'build.py')], { env: Object.assign({}, process.env, { AU_BUILD_ID: id }), stdio: 'pipe' }); return fs.readFileSync(path.join(tmp, 'atom-underground-site/index.html')); };
    const h1 = crypto.createHash('sha256').update(run('repro-1')).digest('hex'), h2 = crypto.createHash('sha256').update(run('repro-1')).digest('hex');
    check(h1 === h2, 'the same build id gives a byte-identical page');
    const odd = run(`it's "odd" </script>`).toString('utf8');
    let ok = true; for (const m of odd.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) { try { new vm.Script(m[1]); } catch (e) { ok = false; } }
    check(ok && odd.includes('const BUILD_ID = "it\'s \\"odd\\" <\\/script>";'), 'a build id with quotes or </script> cannot break the page');
    check(!odd.includes('\r\n'), 'the built page has LF line endings');
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  {
    const sw = rd('src/static/sw.js');
    let ok = true; try { new vm.Script(sw); } catch (e) { ok = false; }
    check(ok && !/fonts\./.test(sw) && /u\.origin === self\.location\.origin/.test(sw), 'the offline worker parses and only handles this site\'s own files');
    check(rd('atom-underground-site/sw.js') === sw && rd('atom-underground-site/manifest.json') === rd('src/static/manifest.json'), 'the deploy folder has the current worker and manifest');
  }

  // ---------- D. The launch promo (written, not published)
  {
    const { generate, PLAY_URL, SC_URL } = require('../tools/promo');
    const g = generate();
    check(rd('promo/bandzoogle-promo-snippet.html') === g.snip && rd('promo/atom-underground-promo.html') === g.page, 'the promo files are up to date with the game (node tools/promo.js)');
    const { ctx } = load({ console: quiet });
    check(g.F.elements === 118 && g.F.luminaries === ctx.run('LUMS.length') && g.F.expeditions === 9 && g.F.talks === ctx.run('CAMP_TALKS.length') && g.F.quests === 3 && g.F.acts === 3, `the promo's numbers come from the game (${JSON.stringify(g.F)})`);
    check(!/penny/i.test(g.page), 'Penny\'s name is not in the promo');
    const links = [...g.page.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
    check(links.length > 0 && links.every(u => u === PLAY_URL || u === SC_URL), `the promo links only to the game and Squish Cosmos (${[...new Set(links)].join(', ')})`);
    check(!/url\(\s*['"]?https?:/i.test(g.page) && !/<(script|link|img|iframe)\b/i.test(g.snip), 'the promo loads nothing from another server and has no script');
    const ids = [...g.page.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
    check(ids.length > 0 && new Set(ids).size === ids.length, `every drawing id on the promo is unique (${ids.length})`);
    const refs = [...new Set([...g.page.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]))];
    check(refs.every(r => ids.includes(r)), 'every gradient and clip the drawings use is on the page');
    const css = /<style>([\s\S]*?)<\/style>/.exec(g.snip)[1].replace(/@font-face\{[^}]*\}/g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, '').replace(/@media[^{]+\{((?:[^{}]*\{[^}]*\})*)\s*\}/g, '$1');
    const sels = css.replace(/\/\*[\s\S]*?\*\//g, '').split('}').map(r => r.split('{')[0].trim()).filter(Boolean);
    check(sels.length > 20 && sels.every(s => s.split(',').every(x => /^\.aug-/.test(x.trim()))), `every promo style starts with .aug-, so the host page is untouched (${sels.length} rules)`);
    const fam = [...g.snip.matchAll(/font-family:'([^']+)'/g)].map(m => m[1]);
    check(fam.length === 3 && fam.every(f => /^AUG /.test(f)), 'the promo\'s fonts use promo-only names');
    check(/<h1 class="aug-title">Atom Underground<\/h1>/.test(g.page) && /prefers-reduced-motion:reduce/.test(g.snip), 'the promo has its title and honors Reduce motion');
  }

  // ---------- E. The repo is linked to its ChatGPT partner
  {
    const ag = fs.existsSync(path.join(ROOT, 'AGENTS.md')) ? rd('AGENTS.md') : '', cl = rd('CLAUDE.md'), log = fs.existsSync(path.join(ROOT, 'GPT-CLAUDE-LOG.md')) ? rd('GPT-CLAUDE-LOG.md') : '';
    check(/Atom Underground - Work/.test(ag) && /Atom Underground - Work/.test(cl), 'AGENTS.md and CLAUDE.md name the ChatGPT conversation "Atom Underground - Work"');
    check(/GPT-CLAUDE-LOG\.md/.test(ag) && /claude\/atom-underground-dec5/.test(log), 'the shared log exists and records this branch');
  }

  // ---------- F. Talk with a friend stays off unless Jason's local helper served the page
  {
    const { ctx } = load({ console: quiet });
    const tok = 'abcdefghijklmnopqrstuvwx_-12';
    const meta = t => ({ querySelector: sel => sel === 'meta[name="au-ai-friend"]' && t !== null ? { getAttribute: () => t } : null });
    const at = (protocol, hostname, t) => { ctx.location = { protocol, hostname, hash: '' }; ctx.document = meta(t); return ctx.run('aiFriendReady()'); };
    check(ctx.run('aiFriendReady()') === false, 'no friend talk when the game is opened from a file');
    check(at('http:', '127.0.0.1', tok) === true && at('http:', 'localhost', tok) === true, 'friend talk is on only when the local helper served the page with its token');
    check(at('https:', 'moonj74-glitch.github.io', tok) === false && at('http:', 'example.com', tok) === false && at('https:', '127.0.0.1', tok) === false, 'friend talk stays off on GitHub Pages and any other web address');
    check(at('http:', '127.0.0.1', null) === false && at('http:', '127.0.0.1', 'short') === false && at('http:', '127.0.0.1', 'bad token with spaces "<>') === false, 'friend talk stays off without a well-formed token');
    const page = rd('atom-underground-site/index.html'), sw = rd('atom-underground-site/sw.js');
    check(!page.includes('<meta name="au-ai-friend"') && !/sk-ant|BACKGROUND_ANTHROPIC_API_KEY/.test(page), 'the deployed page carries no helper token and no key');
    check(/aiFriendReady\(\) \? `<button class="btn ghost" data-k="talk">/.test(page), 'the Talk button is drawn only when friend talk is on');
    check(/startsWith\('\/ai-friend\/'\)/.test(sw) && /no-store/.test(sw), 'the offline cache never stores friend talk or the helper\'s no-store pages');
  }

  console.log(`\n${n - fails}/${n} checks passed`);
  if (fails) { console.log('FAILED'); process.exitCode = 1; } else console.log('NO ERRORS');
})().catch(e => { console.error(e); process.exitCode = 1; });
