#!/usr/bin/env bash
# Launch reels: the score, the picture on 4 workers (frame-count guard + retry), then the mix.
# Usage (repo root): RL=push SL=ar bash film/launchreels/render_parallel.sh     (RL = push | ink | launch; SL = en | ar)
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT=handover/launch-film/launchreels; R=film/launchreels/render.mjs
L=${SL:-en}; export SL=$L; RL=${RL:-push}; export RL
[ -f "$OUT/score_$RL.wav" ] || node $R --audio-only
pids=(); for k in 0 1 2 3; do node $R --part $k --parts 4 > "$OUT/_p_${RL}_${L}_$k.log" 2>&1 & pids+=($!); done
for k in 0 1 2 3; do
  wait "${pids[$k]}" && continue
  for try in 1 2; do echo "RETRY $RL $L part $k"; node $R --part $k --parts 4 > "$OUT/_p_${RL}_${L}_$k.log" 2>&1 && continue 2; done
  echo "FAILED $RL $L part $k"; exit 1
done
for k in 0 1 2 3; do echo "file '_part_${RL}_${L}_$k.mp4'"; done > "$OUT/_parts_${RL}_$L.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$OUT/_parts_${RL}_$L.txt" -c copy "$OUT/picture_${RL}_$L.mp4"
rm -f "$OUT"/_part_${RL}_${L}_*.mp4 "$OUT/_parts_${RL}_$L.txt" "$OUT"/_p_${RL}_${L}_*.log
python3 film/launchreels/mix.py
echo ALL_DONE $RL $L
