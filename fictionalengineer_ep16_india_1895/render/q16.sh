#!/bin/bash
cd /home/claude/ep16
waitfor=$1; shift
while pgrep -f "render.mjs video out/$waitfor.mp4" >/dev/null || [ ! -f out/$waitfor.mp4 ]; do sleep 10; done
for id in "$@"; do read _ a b n < <(grep "^$id " /tmp/ranges16.txt); BUNDLE=render/bundle_rC.js node render/render.mjs video out/$id.mp4 $a $b; done
