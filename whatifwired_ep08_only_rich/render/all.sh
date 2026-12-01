#!/bin/bash
# Renders the six scenes in two parallel lanes (headless Chrome → H.264), then logs ALLDONE.
cd "$(dirname "$0")/.."
RANGES=${1:-/tmp/ranges2.txt}
lane() { while read id a b; do node render/render.mjs video out/$id.mp4 $a $b; done; }
grep -E "S1|S4|S6" $RANGES | lane > out/laneA.log 2>&1 &
grep -E "S2|S3|S5" $RANGES | lane > out/laneB.log 2>&1 &
wait
echo ALLDONE >> out/laneB.log
