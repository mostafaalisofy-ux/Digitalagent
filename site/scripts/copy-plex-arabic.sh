#!/usr/bin/env bash
# IBM Plex Sans Arabic (Arabic on the website since the owner audit of 2026-12-22; supersedes Cairo there): the official files
# as packaged by @fontsource/ibm-plex-sans-arabic, copied into public/fonts/plex-arabic/ so they are served from our own domain
# (CSP font-src 'self') at stable URLs that can be preloaded. Weights 400/500/600/700 (the family's heaviest is 700); Arabic
# and Latin subsets, declared with their unicode-range in src/styles/plex-arabic.css. IBM Plex is SIL OFL 1.1.
# Usage (from site/): bash scripts/copy-plex-arabic.sh
set -euo pipefail
SRC=node_modules/@fontsource/ibm-plex-sans-arabic/files; OUT=public/fonts/plex-arabic
mkdir -p "$OUT"
for w in 400 500 600 700; do
  for s in arabic latin; do cp "$SRC/ibm-plex-sans-arabic-$s-$w-normal.woff2" "$OUT/plex-arabic-$s-$w.woff2"; done
done
cp node_modules/@fontsource/ibm-plex-sans-arabic/LICENSE "$OUT/OFL.txt"
ls -l "$OUT"
