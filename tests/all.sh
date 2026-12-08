#!/bin/sh
# Every test, one after another. A failing suite doesn't stop the run: the summary lists every suite, and the script
# exits nonzero if any of them failed. Usage (repo root, after python3 build.py): sh tests/all.sh   About 35 minutes.
# AU_SUITES="tests/a.js tests/b.js" runs only those files (used by tests/runner.sh to prove failures propagate).
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
R=""; FAILED=0
run() { name="$1"; shift; echo "===== $name"; if "$@"; then R="$R\n  pass  $name"; else R="$R\n  FAIL  $name"; FAILED=1; fi; }
if [ -n "$AU_SUITES" ]; then
  for f in $AU_SUITES; do run "$f" node "$f"; done
else
  run "build refuses missing modules; failures propagate" sh tests/runner.sh
  run "unit (Node, no browser)" node tests/unit.js
  run "beta (Node, no browser)" node tests/beta.js
  run areas node tests/areas.js
  run "saves and handlers" node tests/saves.js
  run "explorer reward" node tests/explorer.js
  run "content logic" node tests/content.js
  run "family badges and chats" node tests/families.js
  run "hologram boss sims" node tests/sims.js
  run "offline play" node tests/offline.js
  run "element quiz" node tests/quiz.js
  run "crew: campfire talks, after the ending, song requests" node tests/crew.js
  run "side quests" node tests/quests.js
  run "the party after the ending" node tests/party.js
  run "emotes and act title cards" node tests/flair.js
  run "red blood cell expedition" node tests/blood.js
  run "muscle fiber expedition" node tests/muscle.js
  run "nerve cell expedition" node tests/nerve.js
  run "cheek cell expedition" node tests/cheek.js
  run "yeast cell expedition" node tests/yeast.js
  run "paramecium expedition" node tests/pond.js
  run "skin expedition" node tests/skin.js
  run "tap to walk" node tests/tap.js
  run "the A bubble" node tests/prompt.js
  run "monkey: random play on every map" node tests/monkey.js
  run regress node tests/regress.js
  run inputs node tests/inputs.js
  run "campaign from a new game" sh tests/campaign.sh
  run "Act I from a real Oct 16 save" node tests/act1.js
  run "Act II (continuing it)" node tests/act2.js
  run "Act III + ending + expeditions (continuing it)" node tests/act3.js
  run devices node tests/devices.js
  run storage node tests/storage.js
  run "backup files" node tests/backup.js
  run "Phase Zero playthrough (older suite)" node tests/playthrough.js
  run "Oct 11 repairs (older suite)" node tests/repairs.js
  run "phone controls (older suite)" node tests/phone.js
  run "Oct 16 fixes (older suite)" node tests/fixes.js
fi
printf "\nSUMMARY$R\n"
if [ "$FAILED" -ne 0 ]; then echo "RESULT: SOME SUITES FAILED"; else echo "RESULT: ALL SUITES PASSED"; fi
exit $FAILED
