#!/bin/sh
# Proves the safety nets themselves work, using throwaway copies and throwaway test files (nothing in the repo changes):
#  1. build.py stops on a missing source module, and on a .js module that isn't registered in FILES;
#  2. a test using tests/lib.js exits nonzero when one check fails, and zero when all pass;
#  3. tests/all.sh keeps going after a failing suite, lists every suite, and exits nonzero.
# Usage (repo root): sh tests/runner.sh
REPO=$(cd "$(dirname "$0")/.." && pwd)
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
FAIL=0
ok() { echo "ok: $1"; }
bad() { echo "FAIL: $1"; FAIL=1; }

# 1. build.py
mkdir -p "$TMP/b1" "$TMP/b2"
cp -r "$REPO/src" "$REPO/build.py" "$TMP/b1/"; rm "$TMP/b1/src/act2.js"
if python3 "$TMP/b1/build.py" >"$TMP/b1.out" 2>&1; then bad "build.py built without src/act2.js"; else grep -q "missing source module(s): act2.js" "$TMP/b1.out" && ok "build.py refuses to build without a required module (act2.js)" || bad "build.py failed without naming act2.js"; fi
cp -r "$REPO/src" "$REPO/build.py" "$TMP/b2/"; echo "// stray" > "$TMP/b2/src/stray.js"
if python3 "$TMP/b2/build.py" >"$TMP/b2.out" 2>&1; then bad "build.py built with an unregistered module"; else grep -q "not in FILES: stray.js" "$TMP/b2.out" && ok "build.py refuses an unregistered module (stray.js)" || bad "build.py failed without naming stray.js"; fi

# 2. a check that fails makes the test process fail
cat > "$TMP/pass.js" <<EOF
const { start } = require('$REPO/tests/lib');
(async () => { const t = await start('Desktop Chrome'); t.check(true, 'a passing check'); await t.done(); })();
EOF
cat > "$TMP/fail.js" <<EOF
const { start } = require('$REPO/tests/lib');
(async () => { const t = await start('Desktop Chrome'); t.check(true, 'a passing check'); t.check(false, 'a deliberately failing check'); await t.done(); })();
EOF
node "$TMP/pass.js" >"$TMP/p.out" 2>&1; [ $? -eq 0 ] && ok "a test whose checks all pass exits 0" || bad "a passing test exited nonzero"
node "$TMP/fail.js" >"$TMP/f.out" 2>&1; rc=$?; [ $rc -ne 0 ] && ok "a test with one failing check exits $rc" || bad "a failing check still exited 0"

# 3. all.sh accumulates: pass, fail, pass -> all three run, summary lists the failure, exit nonzero
AU_SUITES="$TMP/pass.js $TMP/fail.js $TMP/pass.js" sh "$REPO/tests/all.sh" >"$TMP/all.out" 2>&1; rc=$?
runs=$(grep -c "^===== " "$TMP/all.out"); fails=$(grep -c "^  FAIL  " "$TMP/all.out"); passes=$(grep -c "^  pass  " "$TMP/all.out")
if [ $rc -ne 0 ] && [ "$runs" = 3 ] && [ "$fails" = 1 ] && [ "$passes" = 2 ] && grep -q "RESULT: SOME SUITES FAILED" "$TMP/all.out"; then ok "all.sh ran all 3 suites after a failure, listed 1 FAIL and 2 pass, and exited $rc"; else bad "all.sh: exit $rc, runs $runs, fails $fails, passes $passes"; cat "$TMP/all.out"; fi
AU_SUITES="$TMP/pass.js" sh "$REPO/tests/all.sh" >"$TMP/all2.out" 2>&1; [ $? -eq 0 ] && ok "all.sh exits 0 when every suite passes" || bad "all.sh failed with only passing suites"

[ $FAIL -eq 0 ] && echo "\nNO ERRORS" || echo "\nERRORS"
exit $FAIL
