# QC: master brand reveal (4K master, 2026-12-21)

Checks run on the rendered FFV1 master `handover/launch-film/reveal/reveal_4k/master.mkv` and on the score. The geometry, palette and stability checks are scripted in `qc.py`. The visual checks used a contact sheet of every 10th frame (`handover/launch-film/reveal/qc/sheet_every10.png`) plus spot frames at full size.

| Check | Method | Result |
|---|---|---|
| Duration / frames | ffprobe | 500 frames, 25/1, 3840×2160 ✔; the MP4 is 20.000 s, with audio 20.000 s ✔ |
| Timing | Frame numbers against `timing.json` | Words land on frames 82.5 / 107.5 / 132.5 / 157.5 (3.30–6.30 s); cut to black at 11.85; lock on frame 355 (14.20 s); animation ends at 18.5 s, and frames 470–499 are verified identical ✔ |
| Logo geometry, end card (camera at rest) | Bounding boxes of the white T and the purple blade, in mark units, against the original SVG | T 6.2–594.0 × 6.2–531.5 (expected 5.7–594.5 × 6.25–532); blade 211.6–594.0 × 251.8–714.5 (expected 211.5–594.3 × 250.6–714.5). Within 0.5–1.2 units, which is edge anti-aliasing. Aspect is preserved; no mirroring, rotation or distortion ✔ |
| Logo geometry, held reveal (camera push 1.025) | Same | Every box is scaled by 1.024 about the frame centre, which is the camera only. The blade's position relative to the T is unchanged ✔ |
| Blade path | Code | The blade only translates along U = (√½, −√½); its paths and fills come from the SVG at render time ✔ |
| Colour | Pixel samples | Purple (108, 53, 255), which is #6C35FF after BT.709 round-trip rounding; ground (8–11, 8–11, 11–14), which is Obsidian with a dithered lift; purple covers 0.62% of the end card (limit 10%) ✔ |
| Arabic | Visual check at 4K | «قول. تم.» in Cairo 700, RTL, shaped and joined, with periods on the left (correct for RTL), on the same baseline as the English ✔ |
| Typography | Visual | Satoshi 700/500 from local licensed files; tracked caps only for the two short lines; no widows or overlaps; labels never collide with the rails ✔ |
| Transitions / continuity | Contact sheet | Every word exits into the label that later becomes its structure. The 45° line from chapter 1 is the same line as the anchor, the guides and the blade route. The purple line retracts into the exact point where the blade locks ✔ |
| A/V sync | Onsets in the WAV | Impacts at 3.302 / 4.302 / 5.302 / 6.302 s; the lock transient at 14.202 s (frame 355) ✔ |
| Silence before reveal | RMS | −34 dB at 11.9–12.2 s, against −12 dB at the lock ✔ |
| Loudness | Two-pass loudnorm | −13.9 LUFS integrated, −1.0 dBTP, LRA 10.7 ✔ |
| Release cut (symbol-only, D-046) | Frames 0–399 are copied bit for bit from the master; frames 400–499 were rendered with the same engine without the name line | 500 frames ✔ |
| Final frame | Frames 470/480/490/498 compared with 499 | Max pixel difference 0, so the frame is fully static and usable as an end card ✔ |

## The 10 questions

1. Does the film follow the arc curiosity → complexity → discovery → connection → confidence → recognition? **Yes.** The chapters run grid, then four disciplines, then structures, then convergence, then silence and lock, then name.
2. Is the original logo used unaltered? **Yes**, measured above.
3. Is each discipline legible, with its own reasoned entrance? **Yes.** Each holds for 0.42 s at 168 px; the entrances are plotted, composed, reach and rendered.
4. Do the four impacts sit on the picture? **Yes**, within 2 ms.
5. Is there a clear quiet moment before the reveal? **Yes**: 0.4 s of black and near-silence.
6. Does the lock land hard, without glow, particles or explosions? **Yes**: a 2-frame camera kick, the sub, the chord and a metallic ping. Nothing is added to the picture.
7. Is purple an accent only? **Yes**: about 0.6–2% of the frame, used twice.
8. Is the Arabic correctly typeset? **Yes**: Cairo, RTL, the approved tagline.
9. Are there any invented claims, numbers, clients or dashboards? **No.**
10. Is the last frame a stable end card? **Yes**: 1.5 s, bit-identical.

All ten answers pass, so no revision round was needed. The two owner decisions (the name line and the optional lines) are listed in the README.
