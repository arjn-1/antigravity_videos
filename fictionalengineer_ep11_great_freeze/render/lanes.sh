#!/bin/bash
# Two render lanes: S2+S5 and S3+S4.
cd "$(dirname "$0")/.."
export BUNDLE=${BUNDLE:-render/bundle_main.js}
lane() { while read id a b n; do node render/render.mjs video out/$id.mp4 $a $b; done; }
grep -E "^(S2|S5) " $1 | lane > out/laneA.log 2>&1 &
grep -E "^(S3|S4) " $1 | lane > out/laneB.log 2>&1 &
wait; echo ALLDONE >> out/laneB.log
