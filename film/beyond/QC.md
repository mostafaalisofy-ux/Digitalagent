# QC: «Beyond the Mark» (2026-12-21)

The checks ran on the three FFV1 masters (`handover/launch-film/beyond/beyond_*/master.mkv`) and on the score. The numeric checks are scripted in `qc.py`. The visual checks used a contact sheet of every 15th frame of the 4K master (`handover/launch-film/beyond/qc/sheet_16x9.png`), spot frames at full size in all three aspects, and the six styleframes.

## Status of deliverables

| Deliverable | Status |
|---|---|
| 16:9 4K H.264 (3840×2160, 750 frames, 30.0 s) | Rendered and verified |
| 16:9 1080p H.264 (Lanczos from 4K) | Rendered and verified |
| 16:9 4K ProRes 422 HQ | Rendered (750 frames) |
| 9:16 H.264 (1080×1920), recomposed | Rendered and verified |
| 1:1 H.264 (1080×1080), recomposed | Rendered and verified |
| 6 styleframes (4K PNG) and covers | Extracted from the masters |
| Score (WAV, −14.0 LUFS) | Rendered and measured |
| Editable project | `film/beyond/` (HTML/JS engine, timing, layouts, score) |
| Storyboard, asset manifest, sound timeline | `README.md` |

## Measurements

| Check | Result |
|---|---|
| Frames / rate | 750 / 25 fps in all three masters ✔ |
| Sync | Blade sweeps land on 1.253, 4.002, 10.002, 16.002 and 22.003 s; the lock lands at 26.722 s (planned 1.25 / 4 / 10 / 16 / 22 / 26.72) ✔ |
| Loudness | −14.0 LUFS integrated, −1.3 dBTP, LRA 7.7 ✔ |
| Purple share | Mean 0.5% of the frame. Peak 5.0% (16:9), 4.9% (9:16) and 6.7% (1:1), all at 23.6 s while the blade crosses the grid. Limit is 10% ✔ |
| End card against Film 01 | The 4K frame 749 against Film 01's symbol-only end card: 8 pixels out of 8.3 M differ by more than 8 levels (edge anti-aliasing). The two films end on the same frame ✔ |
| End card stillness | Frames 720–749 are bit-identical in 16:9. Frames 700–719 differ in at most 42 edge pixels of the blade (sub-pixel float settling, invisible). The engine now snaps the blade exactly 0.6 s after the lock; this applies from the next render. 9:16 and 1:1: max difference 6 and 4 levels |
| Logo | The symbol is drawn from the SVG's two paths; the T is revealed through clips; the blade only translates and scales uniformly. The end card matches Film 01, which measured within 0.5 mark units of the SVG ✔ |
| Source assets | 36 sources, all listed in the manifest with origin; no AI or stock imagery is presented as client work; no pieces were cropped except centred cover-fits in the rows, which keep the pieces' own aspect in every frame ✔ |

## The 14 questions

1. Does it clearly continue Film 01? **Yes.** It opens on Film 01's exact last frame and closes on the same frame, with the same grid, blade, lock and sonic signature.
2. Is the blade used consistently and with purpose? **Yes.** It makes five chapter cuts, travels its own axis to connect the grid in chapter 5, and locks in chapter 6. It is never decorative.
3. Are the portfolio materials strong and relevant? **Yes.** They are the owner-approved profile selection, the approved client motion work and the team's own site.
4. Does each asset represent its service? **Yes.** Identity and logo motion for Strategy; packaging and key visuals for Creative; social ads, client video and an A/B hook test for Media; the bilingual and responsive site for Technology.
5. Is the selection diverse? **Yes.** It covers 14 clients across food, automotive, electronics, beauty, fashion, insurance, travel, retail, apps and tech, in square, 4:5, 9:16 and 16:9 frames, stills and video.
6. Are all sources authentic? **Yes.**
7. Are client designs and logos preserved? **Yes.** Pieces are shown unaltered and in their own aspect.
8. Is the typography legible? **Yes.** Verbs are 100–150 px at 1080; labels are 17–20 px tracked caps.
9. Does the animation feel premium? Diagonal cuts, a T aperture, opposing rows with speed changes, modular build, scroll and adaptive motion blur. Every shot was reviewed. It is not a slideshow.
10. Does it communicate the four disciplines? **Yes.** There are four labelled chapters and four labelled columns.
11. Does it communicate one connected system? **Yes.** There is one grid, one axis line through all four columns, and "ONE CONNECTED APPROACH."
12. Is the logo accurate? **Yes.**
13. Is it exactly 30 seconds? **Yes**: 750 frames, and audio 30.000 s.
14. Is the final frame consistent with the identity? **Yes.** It is the approved symbol-only end card (D-046).

## Known limits

- The video clips are 540 px wide (the website versions). In the 4K master they are shown in frames up to about 1.25× their native size. The 1080p and vertical versions are native or smaller.
- No client website projects exist in the material, so chapter 4 shows the SayTamm website.
