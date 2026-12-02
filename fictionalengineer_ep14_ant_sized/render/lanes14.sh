#!/bin/bash
cd "$(dirname "$0")/.."
export BUNDLE=render/bundle_main.js
lane() { while read id a b n; do node render/render.mjs video out/$id.mp4 $a $b; done; }
grep -E "^(S3|S4|S6) " /tmp/ranges14.txt | lane > out/laneA.log 2>&1 &
grep -E "^(S2|S5|S7) " /tmp/ranges14.txt | lane > out/laneB.log 2>&1 &
wait; echo ALLDONE >> out/laneB.log
