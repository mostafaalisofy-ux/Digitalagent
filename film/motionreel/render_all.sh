#!/bin/bash
# Renders the film in 25 one-second parts, 4 at a time, and retries a part that is not exactly 60 frames. Usage (repo root): MODS=... bash film/motionreel/render_all.sh [--tall] [parts...]
T=""; G=""; [ "$1" = "--tall" ] && { T="--tall"; G="916"; shift; }
P="${*:-$(seq 0 24)}"; O=handover/launch-film/motionreel
one() { f="$O/_part$2_$(printf %02d "$3").mp4"; for i in 1 2 3; do node film/motionreel/render.mjs $1 --part "$3" --parts 25; n=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -d ,); [ "$n" = 60 ] && { echo "part $3 ok"; return; }; echo "part $3: $n frames, again"; done; echo "part $3 FAILED"; }
export -f one; export O; printf '%s\n' $P | xargs -P 4 -I{} bash -c "one '$T' '$G' {}"
echo done
