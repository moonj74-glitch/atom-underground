// Loads the real game modules (src/, in build order) into a Node VM with a small stand-in for the browser, so plain
// Node can call real game functions: no browser or device is launched. Used by tests/unit.js and tools/promo.js.
// Adapted from the Oct 26 tests/backup-unit.js on main (GPT/Codex security review).
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ROOT = path.join(__dirname, '..');
function buildFiles() {
  const m = /FILES=\[([^\]]+)\]/.exec(fs.readFileSync(path.join(ROOT, 'build.py'), 'utf8'));
  return m[1].split(',').map(s => s.trim().replace(/'/g, ''));
}
function load(opts = {}) {
  const noop = () => { }, storage = new Map(), hooks = { downloaded: null, filename: '', clicked: 0, writes: 0 };
  const node = { addEventListener: noop, removeEventListener: noop, getContext: () => ({}), classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, style: { setProperty: noop }, dataset: {}, setAttribute: noop, getAttribute: () => null, appendChild: noop, getBoundingClientRect: () => ({ width: 480, height: 480, left: 0, top: 0 }), querySelector: () => node, querySelectorAll: () => [] };
  const ctx = vm.createContext({
    console: opts.console || console, btoa, atob, escape, unescape, Blob, Date, Math, JSON, Promise, Map, Set, encodeURIComponent, decodeURIComponent,
    document: { querySelector: () => node, querySelectorAll: () => [], getElementById: () => node, addEventListener: noop, removeEventListener: noop, documentElement: node, body: { appendChild: noop, dataset: {}, classList: node.classList, style: {} }, createElement: () => ({ click() { hooks.clicked++; hooks.filename = this.download; }, remove: noop, style: {}, setAttribute: noop, appendChild: noop, classList: node.classList }), visibilityState: 'visible' },
    window: { addEventListener: noop, removeEventListener: noop, location: { hash: '', protocol: 'file:', hostname: '' }, speechSynthesis: null }, location: { hash: '', protocol: 'file:', hostname: '' },
    navigator: { userAgent: 'node' },
    localStorage: { getItem: k => storage.has(k) ? storage.get(k) : null, setItem: (k, v) => { hooks.writes++; storage.set(k, String(v)); }, removeItem: k => storage.delete(k), key: i => [...storage.keys()][i] ?? null, get length() { return storage.size; } },
    URL: { createObjectURL: b => { hooks.downloaded = b; return 'blob:test'; }, revokeObjectURL: noop },
    setTimeout: () => 1, clearTimeout: noop, setInterval: () => 1, clearInterval: noop, requestAnimationFrame: noop, cancelAnimationFrame: noop,
    performance: { now: () => 0 }, matchMedia: () => ({ matches: false, addEventListener: noop }), addEventListener: noop
  });
  vm.runInContext("const BUILD_ID = 'vm-test';", ctx);
  // main.js boots the game on load; everything before it only defines things
  for (const f of buildFiles().filter(f => f !== 'main.js')) vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', f), 'utf8'), ctx, { filename: f });
  ctx.run = code => vm.runInContext(code, ctx);
  return { ctx, storage, hooks, ROOT };
}
module.exports = { load, buildFiles, ROOT };
