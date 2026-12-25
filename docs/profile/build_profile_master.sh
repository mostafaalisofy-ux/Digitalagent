#!/usr/bin/env bash
# Company profile master (D-065, 2026-12-23): the PowerPoint files are the approved, editable master; every PDF is exported from them.
#   1. build the v8 pages (print resolution) from the approved content: build_profile_v8.py, _ar.py, _mobile.py
#   2. read each page as the browser lays it out (pptx_v8_extract.cjs) and build native PowerPoint (build_profile_pptx_v8.py)
#   3. export the PDFs from the PowerPoint with LibreOffice: send (200 dpi pictures, smaller) and print (full resolution)
# Needs: Satoshi (Fontshare) and Cairo (Google Fonts, static weights) installed as system fonts, LibreOffice, Playwright.
# Usage (repo root): bash docs/profile/build_profile_master.sh [work_dir]
set -euo pipefail
W=${1:-$(mktemp -d)}; O=handover/profile/out; F=handover/profile/final; mkdir -p "$W" "$F"
PROFILE_MODE=print python3 docs/profile/build_profile_v8.py "$O/profile_v8_print.html"
PROFILE_MODE=print python3 docs/profile/build_profile_v8_ar.py "$O/profile_v8_ar_print.html"
PROFILE_MODE=print PROFILE_LANG=en python3 docs/profile/build_profile_v8_mobile.py "$O/profile_v8_mobile_en_print.html"
PROFILE_MODE=print PROFILE_LANG=ar python3 docs/profile/build_profile_v8_mobile.py "$O/profile_v8_mobile_ar_print.html"
while read -r key html pw ph name; do
  node docs/profile/pptx_v8_extract.cjs "$O/$html" "$W/$key" "$pw" "$ph"
  python3 docs/profile/build_profile_pptx_v8.py "$W/$key" "$F/$name.pptx"
done <<'LIST'
en profile_v8_print.html 1920 1080 SayTamm_Company_Profile_2026_EN
ar profile_v8_ar_print.html 1920 1080 SayTamm_Company_Profile_2026_AR
men profile_v8_mobile_en_print.html 1080 1350 SayTamm_Company_Profile_2026_EN_Mobile
mar profile_v8_mobile_ar_print.html 1080 1350 SayTamm_Company_Profile_2026_AR_Mobile
LIST
mkdir -p "$W/send" "$W/print"
soffice --headless --convert-to 'pdf:impress_pdf_Export:{"ReduceImageResolution":{"type":"boolean","value":"true"},"MaxImageResolution":{"type":"long","value":"200"},"Quality":{"type":"long","value":"82"}}' --outdir "$W/send" "$F"/*.pptx >/dev/null
soffice --headless --convert-to 'pdf:impress_pdf_Export:{"ReduceImageResolution":{"type":"boolean","value":"false"},"Quality":{"type":"long","value":"95"}}' --outdir "$W/print" "$F"/SayTamm_Company_Profile_2026_EN.pptx "$F"/SayTamm_Company_Profile_2026_AR.pptx >/dev/null
for f in "$W"/send/*.pdf; do cp "$f" "$F/"; done
for f in "$W"/print/*.pdf; do cp "$f" "$F/$(basename "${f%.pdf}")_print.pdf"; done
for f in "$F"/*.pdf; do n=$(pdffonts "$f" | grep -ci free || true); [ "$n" = 0 ] || { echo "font fallback in $f"; exit 1; }; done
ls -la "$F"
