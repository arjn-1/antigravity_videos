#!/bin/bash
# Renders scenes in two parallel lanes (headless Chrome -> H.264), then logs ALLDONE.
cd "$(dirname "$0")/.."
RANGES=${1:-/tmp/ranges10.txt}
export BUNDLE=${BUNDLE:-render/bundle_main.js}
lane() { while read id a b n; do node render/render.mjs video out/$id.mp4 $a $b; done; }
grep -E "^(S2|S4|S6) " $RANGES | lane > out/laneA.log 2>&1 &
grep -E "^(S3|S5|S7) " $RANGES | lane > out/laneB.log 2>&1 &
wait
echo ALLDONE >> out/laneB.log
