#!/usr/bin/env bash
# The five SayTamm reels: the score, the picture on 4 workers (frame-count guard + retry), then the mix.
# Usage (repo root): bash film/reels5/render_parallel.sh <reel 1..5>
set -euo pipefail
cd "$(dirname "$0")/../.."
N=${1:?reel number}; R=film/reels5/render.mjs
SLUG=$(python3 -c "import json;print(json.load(open('film/reels5/reels.json'))['$N']['slug'])"); OUT=handover/launch-film/reels5/$SLUG
node $R --reel $N --audio-only
pids=(); for k in 0 1 2 3; do mkdir -p "$OUT"; node $R --reel $N --part $k --parts 4 > "$OUT/_p_$k.log" 2>&1 & pids+=($!); done
for k in 0 1 2 3; do
  wait "${pids[$k]}" && continue
  for try in 1 2; do echo "RETRY part $k"; node $R --reel $N --part $k --parts 4 > "$OUT/_p_$k.log" 2>&1 && continue 2; done
  echo "FAILED part $k"; exit 1
done
for k in 0 1 2 3; do echo "file '_part_$k.mp4'"; done > "$OUT/_parts.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$OUT/_parts.txt" -c copy "$OUT/picture.mp4"
rm -f "$OUT"/_part_*.mp4 "$OUT/_parts.txt" "$OUT"/_p_*.log
python3 film/reels5/mix.py $N
echo ALL_DONE
