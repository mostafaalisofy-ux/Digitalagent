#!/usr/bin/env bash
# Cairo (Arabic on the website, D-043): the official Google Fonts files, as packaged by @fontsource/cairo, copied into
# public/fonts/cairo/ so they are served from our own domain (CSP font-src 'self') at stable URLs that can be preloaded.
# Weights 400/500/600/700/800; Arabic, Latin and Latin-ext subsets (declared with their unicode-range in
# src/styles/cairo.css, so a browser only downloads the subsets a page uses). Cairo is SIL OFL 1.1.
# Usage (from site/): bash scripts/copy-cairo.sh
set -euo pipefail
SRC=node_modules/@fontsource/cairo/files; OUT=public/fonts/cairo
mkdir -p "$OUT"
for w in 400 500 600 700 800; do
  for s in arabic latin latin-ext; do cp "$SRC/cairo-$s-$w-normal.woff2" "$OUT/cairo-$s-$w.woff2"; done
done
cp node_modules/@fontsource/cairo/LICENSE "$OUT/OFL.txt"
ls -l "$OUT"
