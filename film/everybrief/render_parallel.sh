#!/usr/bin/env bash
# «Every brief. Done.»: the score, the picture on 4 workers (frame-count guard + retry), then the mix.
# Usage (repo root): bash film/everybrief/render_parallel.sh        (Arabic: SL=ar bash film/everybrief/render_parallel.sh)
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT=handover/launch-film/everybrief; R=film/everybrief/render.mjs
L=${SL:-en}; export SL=$L
[ -f "$OUT/Everybrief_Score.wav" ] || node $R --audio-only
pids=(); for k in 0 1 2 3; do node $R --part $k --parts 4 > "$OUT/_p_${L}_$k.log" 2>&1 & pids+=($!); done
for k in 0 1 2 3; do
  wait "${pids[$k]}" && continue
  for try in 1 2; do echo "RETRY $L part $k"; node $R --part $k --parts 4 > "$OUT/_p_${L}_$k.log" 2>&1 && continue 2; done
  echo "FAILED $L part $k"; exit 1
done
for k in 0 1 2 3; do echo "file '_part_${L}_$k.mp4'"; done > "$OUT/_parts_$L.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$OUT/_parts_$L.txt" -c copy "$OUT/Everybrief_picture_$L.mp4"
rm -f "$OUT"/_part_${L}_*.mp4 "$OUT/_parts_$L.txt" "$OUT"/_p_${L}_*.log
python3 film/everybrief/mix.py
echo ALL_DONE $L
