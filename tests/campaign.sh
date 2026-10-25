#!/bin/sh
# Whole campaign with real controls, as one continuous game: a brand-new game through Phase Zero, Act I, Act II,
# Act III, the ending and both expeditions. Each stage hands its real save to the next through tests/fixtures.
# Usage: sh tests/campaign.sh        (from the repo root, after python3 build.py)
set -e
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
node tests/phase0.js
AU_FIXTURE=phase0-fresh.txt node tests/act1.js
node tests/act2.js
node tests/act3.js
node tests/collection.js
