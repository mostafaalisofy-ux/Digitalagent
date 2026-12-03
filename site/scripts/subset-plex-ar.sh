#!/usr/bin/env bash
# Mobile speed (2026-12-03): the Arabic pages preload three Plex Arabic weights (~44 KB each). The site's Arabic copy uses
# only the basic Arabic block (U+0600-06FF) plus joiners and hyphens, so these files keep exactly that, with every OpenType
# feature (shaping, ligatures, marks) kept for it, hinting dropped (as Google Fonts serves most browsers): ~22 KB each. Anything outside it (extended Arabic, presentation forms)
# still falls through to the full fontsource file, declared in src/styles/plex-ar.css, so no character is ever lost.
# IBM Plex Sans Arabic is SIL OFL 1.1 with no Reserved Font Name; subsetting is allowed. Needs fonttools + brotli.
# Usage (from site/): bash scripts/subset-plex-ar.sh
set -euo pipefail
SRC=node_modules/@fontsource/ibm-plex-sans-arabic/files
for w in 400 500 700; do
  python3 -m fontTools.subset "$SRC/ibm-plex-sans-arabic-arabic-$w-normal.woff2" \
    --unicodes="U+0600-06FF,U+200C-200E,U+2010-2011" --layout-features='*' --layout-scripts='*' --no-hinting \
    --flavor=woff2 --output-file="public/fonts/plex-ar/plex-ar-$w.woff2"
done
cp node_modules/@fontsource/ibm-plex-sans-arabic/LICENSE public/fonts/plex-ar/OFL.txt
ls -l public/fonts/plex-ar
