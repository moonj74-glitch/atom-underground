// Offline support (static/sw.js), served over http from a local test server, as the real site is over https.
// After one visit online the game opens and plays offline; when online, a newer build is always the one shown (the
// saved copy never hides an update); saves are untouched. Genuine UI: title screen, new player, choosing the player,
// walking with arrow keys, real reloads. The "update" is made by editing the served copy's build id.
const { chromium, devices } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const SITE = process.env.AU_SITE ? path.dirname(path.resolve(process.env.AU_SITE)) : path.resolve(__dirname, '../atom-underground-site');
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'au-offline-'));
  for (const f of fs.readdirSync(SITE)) fs.copyFileSync(path.join(SITE, f), path.join(dir, f));
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
  const server = http.createServer((req, res) => {
    let u = decodeURIComponent(req.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
    const f = path.join(dir, path.normalize(u)); if (!f.startsWith(dir) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const URL = `http://127.0.0.1:${server.address().port}/`;
  const b = await chromium.launch(), ctx = await b.newContext(devices['iPhone 13']), p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  const check = (c, m) => { console.log((c ? 'ok: ' : 'FAIL: ') + m); if (!c) errs.push('FAIL ' + m); return c; };
  const build = async () => (await p.textContent('#title')).match(/build ([\w+-]+)/)?.[1];

  await p.goto(URL); await p.waitForTimeout(400);
  const ctl = await p.evaluate(async () => { await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 5000))]); for (let i = 0; i < 40 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100)); return !!navigator.serviceWorker.controller; });
  check(ctl, 'served over http: the offline helper installs and takes control on the first visit');
  const first = await build();
  await p.click('[data-k=new]'); await p.fill('.nm', 'Offline'); await p.click('[data-k=go]'); await p.waitForTimeout(800);
  await p.waitForTimeout(500);

  await ctx.setOffline(true);
  await p.reload(); await p.waitForSelector('.plb', { timeout: 8000 }).catch(() => { });
  check(await build() === first && await p.$('.plb') !== null, `offline: the game opens (build ${first}) and the saved player is listed`);
  if (!await p.$('.plb')) { console.log('\n' + errs.join('\n')); await b.close(); server.close(); process.exit(1); }
  await p.click('.plb'); await p.waitForTimeout(1200);
  for (let i = 0; i < 40 && await p.evaluate(() => document.querySelector('#dlg').classList.contains('on')); i++) { await p.keyboard.press('z'); await p.waitForTimeout(120); }
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(400); await p.keyboard.up('ArrowRight'); await p.waitForTimeout(300);
  check(await p.evaluate(() => !document.querySelector('#title') || document.querySelector('#title').hidden), 'offline: the game itself runs (out of the title screen, walking works)');

  await ctx.setOffline(false);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8').replace(/const BUILD_ID = '[^']*'/, "const BUILD_ID = 'TEST-UPDATE'");
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  await p.goto(URL); await p.waitForSelector('#title:not([hidden])'); await p.waitForTimeout(300);
  check(await build() === 'TEST-UPDATE', 'online again: a newer build is shown at once (the saved copy never hides an update)');
  await ctx.setOffline(true);
  await p.reload(); await p.waitForSelector('#title:not([hidden])', { timeout: 8000 }).catch(() => { }); await p.waitForTimeout(300);
  check(await build() === 'TEST-UPDATE' && await p.$('.plb') !== null, 'offline after the update: the newer build was kept, and the player is still there');
  await ctx.setOffline(false);
  console.log('\n' + (errs.join('\n') || 'NO ERRORS'));
  await b.close(); server.close(); fs.rmSync(dir, { recursive: true, force: true });
  if (errs.length) process.exitCode = 1;
})().catch(e => { console.log('CRASH', e.stack); process.exit(1); });
