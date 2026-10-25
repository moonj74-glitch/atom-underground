#!/bin/sh
# Every test, one after another, continuing past failures. Prints one line per suite at the end.
# Usage (repo root, after python3 build.py): sh tests/all.sh     About 30 minutes.
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
R=""
run() { name="$1"; shift; echo "===== $name"; if "$@"; then R="$R\n  pass  $name"; else R="$R\n  FAIL  $name"; fi; }
run areas node tests/areas.js
run regress node tests/regress.js
run "campaign from a new game" sh tests/campaign.sh
run "Act I from a real Oct 16 save" node tests/act1.js
run "Act II (continuing it)" node tests/act2.js
run "Act III + ending + expeditions (continuing it)" node tests/act3.js
run devices node tests/devices.js
run storage node tests/storage.js
run "Phase Zero playthrough (older suite)" node tests/playthrough.js
run "Oct 11 repairs (older suite)" node tests/repairs.js
run "phone controls (older suite)" node tests/phone.js
run "Oct 16 fixes (older suite)" node tests/fixes.js
printf "\nSUMMARY$R\n"
