#!/bin/bash
# renders scenes in two parallel lanes
cd /home/claude/ep01
lane() { while read id a b; do node render/render.mjs video out/$id.mp4 $a $b; done; }
grep -E "S1|S3|S5" /tmp/ranges.txt | lane > out/laneA.log 2>&1 &
grep -E "S2|S4|S6" /tmp/ranges.txt | lane > out/laneB.log 2>&1 &
wait
echo ALLDONE >> out/laneB.log
