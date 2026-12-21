# Master brand reveal: «One direction. One impact.»

A 20-second brand reveal: 25 fps, 500 frames, 16:9, with a 4K master. The film moves from many elements, to one connected system, to one brand. Everything on screen is drawn in code on the canvas: the grid, the type, the structures and the symbol.

The symbol is drawn from the two original paths in `brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg`:
- The paths are read at render time and are never redrawn.
- The T is only revealed through clips.
- The blade only translates along its own 45° axis.
- Nothing is scaled unevenly, mirrored or rotated.

## Concept

The 45° line that appears in the first second is the blade's real route. It passes through the exact point where the blade locks in chapter 4. Every later diagonal in the film sits on that same line:
- the purple anchor in chapter 3;
- the guides in chapter 4;
- the blade itself.

"Nothing is random" is literally true of the film.

## Art direction

- **Palette:** Obsidian ground with a dithered lift, so it never bands. Soft White type and lines. Muted for guides. Electric Purple appears only twice: the anchor line in chapter 3 and the blade from chapter 4. Purple stays at about 1–2% of the frame.
- **Type:**
  - Satoshi 700 for the disciplines and the name.
  - Satoshi 500 tracked caps for the two short lines.
  - Satoshi 500 for "Say it. Tamm it.".
  - Cairo 700 for «قول. تم.».
- **System:** the brand's 12-column editorial grid (96 px margins, 144 px modules at 1080p). Labels and structures sit on it.
- **Banned and not used:** no glow, particles, neon, 3D, stock, dashboards, data, numbers, clients or claims.

## Motion language

- One easing family: expo/quart out for arrivals, cubic/quart in-out for transforms. No bounce and no elastic.
- Each discipline enters in a way that follows from its meaning (see the storyboard).
- Motion blur is adaptive: a 180° shutter, with sub-frames placed 2 output pixels apart, up to 64 per frame.
- The camera has two moves:
  - a slow push about the lock point in chapters 1–3;
  - a smaller push about the symbol in chapter 4, with a 2-frame kick on the lock.
- The camera returns to rest during the end-card move. The last 1.5 s are fully static.

## Storyboard

| # | Scene | Start | End | Visual and animation | Camera | Type | Transition | Sound cue |
|---|---|---|---|---|---|---|---|---|
| 01a | Grid wakes | 0.00 | 1.50 | 13 vertical and 7 horizontal hairlines grow from the centre outwards. The 91 intersections tick on as small crosses. | Push about the lock point starts, 1.00 → 1.06 over 12 s | none | Fade up from Obsidian | Low D/A bed fades in; soft clicks with the crosses |
| 01b | Fragments, 45° | 0.60 | 3.10 | The four discipline words, 250 px, glimpsed at 5.5% through grid cells and drifting. At 1.5 s the 45° line (the blade's route) draws from lower left to upper right. | ↑ | "NOTHING IS RANDOM", Satoshi 500 tracked, wipes on at 1.0 and off at 2.55 | Fragments fade out by 3.1 | Drafting hiss with the 45° line; a tick on the text |
| 02a | STRATEGY | 3.00 | 3.30 | Plotted: a baseline rule with column ticks draws, then each letter rises onto it in order and snaps. | ↑ | Satoshi 700, 168 px | Exits into the top-left label at 3.72–4.08 | Rule hiss, a tick per letter, **impact 1 at 3.30** (D) |
| 02b | CREATIVE | 4.00 | 4.30 | Composed: scattered, turned, oversized letters are pulled into one form. | ↑ | ↑ | Top-right label | Swirl right → centre, **impact 2 at 4.30** (F#) |
| 02c | MEDIA | 5.00 | 5.30 | Reach: four echoes of the word fold into one. | ↑ | ↑ | Bottom-left label | Converging echo ticks, **impact 3 at 5.30** (A) |
| 02d | TECHNOLOGY | 6.00 | 6.30 | Rendered: each letter is a solid cell first; the cell opens on the glyph. | ↑ | ↑ | Bottom-right label | A blip per cell, **impact 4 at 6.30** (D) |
| 03a | Own directions | 7.00 | 8.80 | Each label becomes a structure (a line with three modules) that grows and drifts its own way: right, down, up, left. | ↑ | Labels: Satoshi 700, 22 px, tracked | none | Four panned whooshes; **pulse starts** |
| 03b | Convergence | 8.80 | 10.40 | The structures turn four different ways onto one bearing and become four rails parallel to the 45° axis. At 9.5 the axis turns purple and draws up to the lock point: the anchor. | ↑ | Labels ride to the top of their rails | none | Convergence whoosh, faint bell on the anchor, the pulse accelerates, the riser enters at 9.0 |
| 03c | One approach | 10.30 | 11.85 | The rails close onto the purple line and merge into it, the labels leave, the grid fades, and the purple line retracts into the lock point. | ↑ | "ONE CONNECTED APPROACH", Satoshi 500 tracked, bottom right | Cut to black | Riser peaks, **hard cut at 11.85** |
| 04a | Silence | 11.85 | 12.25 | Obsidian only. | Reset | none | none | Near-silence (−37 dB RMS) |
| 04b | The T | 12.25 | 13.15 | A caret (the left strip of the stem) blinks, widens into the stem, and the crossbar extends both ways: the original T, unclipped. | Push about the symbol, 1.00 → 1.025 | none | none | Caret tick, a rising breath, faint A4 and bell |
| 04c | Channel | 13.20 | 13.80 | Thin guides draw the blade's 45° channel and the crossbar's right edge. | ↑ | none | none | Drafting hiss |
| 04d | Lock | 13.98 | 14.20 | The original blade slams up its channel from off-frame and locks at its exact position. Guides retract into the lock point. | 2-frame kick at 14.20 | none | none | Whoosh L → centre; **lock at 14.20**: deep sub, transient, D add9 chord, bell; **metallic ping at 14.31** |
| 04e | Settle | 14.20 | 16.00 | The blade settles its last 3%. The symbol holds. | Push continues | none | none | The chord rings |
| 05a | Make room | 16.00 | 16.90 | The symbol eases up and scales (uniformly) to its end-card size. | Camera eases back to 1.00 | none | none | Soft lift |
| 05b | Name | 16.75 | 17.30 | "SayTamm" rises letter by letter out of a mask. | static | Satoshi 700, 92 px (placeholder, see the notes) | none | Low pad swells, bell |
| 05c | Line | 17.55 | 18.50 | "Say it. Tamm it." \| «قول. تم.», each fading up; a thin rule between them. | static | Satoshi 500 30 px; Cairo 700 31 px, RTL | none | A soft touch on each line |
| 05d | End card | 18.50 | 20.00 | Fully static frame, usable as an end card. | static | | | Tail fades out over the last 0.9 s |

Every time above comes from `timing.json`, which both the picture and the score read.

## Styleframes

The styleframes are frames of the film itself, taken from the 4K master. They are not mock-ups. They are saved in `deliver/styleframes/`:

| File | Frame |
|---|---|
| `Styleframe_01_Digital_Universe.png` | 2.40 s |
| `Styleframe_02_Disciplines.png` | 6.50 s |
| `Styleframe_03_Connection.png` | 10.72 s |
| `Styleframe_04_Reveal.png` | 14.80 s |
| `Styleframe_05_Introduction.png` | 19.90 s, the end card |

## Sound

`sound.py` synthesises the score with numpy/scipy. It uses no samples, no music library and no licences. It shares its voices with the sonic logo (`film/logo/sound.py`), so the film's lock and the standalone logo sound like the same brand.

| Chapter | Sound |
|---|---|
| 01 | Low D2/A2 bed with filtered noise texture; soft clicks; drafting hiss |
| 02 | Four impacts (short sub, transient, FM electric-piano stab climbing D3–F#3–A3–D4, a small bell). Each has its own entrance sound. |
| 03 | Split whooshes; a pulse that accelerates (0.5 s → 0.11 s); convergence whoosh; a riser of noise plus a rising tone from 9.0 s; hard cut at 11.85 |
| 04 | Caret tick, breath and bell, drafting hiss, the blade whoosh; the lock: deep sub (τ 0.36 s), transient, D add9 chord; a metallic ping (inharmonic plate partials) 0.11 s later |
| 05 | Chord tail, low pad, two soft bell touches for the EN and AR lines, fade over 0.9 s |

Master: 48 kHz / 24-bit. A gentle limiter takes about 4 dB off a few transient peaks, then a two-pass loudnorm. The result measures **−13.9 LUFS integrated, −1.0 dBTP, LRA 10.7**.

## Files

| File | What it does |
|---|---|
| `timing.json` | The single timing source for picture and sound |
| `reveal.html` | The canvas engine: `window.frame(t)` draws one motion-blurred frame |
| `render.mjs` | Playwright → PNG → FFV1 lossless parts. `--frames` renders spot frames; `--part/--parts` and `--from/--to` render ranges; `--noname` renders the symbol-only end card |
| `sound.py` | The score → `handover/launch-film/reveal/audio/reveal.wav` |
| `build.py` | Renders the 4K master on 4 workers with frame-count guards, splices the symbol-only variant, and encodes every deliverable |

Rebuild from the repo root:

```bash
python3 film/reveal/sound.py
```

```bash
python3 film/reveal/build.py
```

This needs Node 20+, Playwright's Chromium, ffmpeg, Python 3 with numpy and scipy, and the Satoshi files in `site/public/fonts/satoshi/`.

## Deliverables

All deliverables are in `handover/launch-film/reveal/deliver/` (not in git):

**Release cut = symbol-only end card (D-046).** Every file in `deliver/` is the release cut:

| File | Spec |
|---|---|
| `SayTamm_Brand_Reveal_4K.mp4` | 3840×2160, 25 fps, 500 frames, H.264 High crf 16, BT.709, AAC 320k |
| `SayTamm_Brand_Reveal_1080p.mp4` | 1920×1080 (Lanczos from the 4K master), crf 15 |
| `SayTamm_Brand_Reveal_4K_ProRes422HQ.mov` | Editing mezzanine, 10-bit 4:2:2, PCM 24-bit |
| `styleframes/*.png` | 5 frames at 4K |
| `SayTamm_Brand_Reveal_cover.png` | The end card (frame 499) |
| `SayTamm_Brand_Reveal_Score.wav` (= `../audio/reveal.wav`) | The score alone |

The version with the Satoshi name line is kept in `handover/launch-film/reveal/internal_not_for_release/`. It is not for release.

The lossless FFV1 masters stay in `handover/launch-film/reveal/reveal_4k*/master.mkv`.

## Asset inventory

| Asset | Format | Dimensions | Use in the film | Production-ready |
|---|---|---|---|---|
| `brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg` | SVG, 2 paths | viewBox 600×721 | The T and the blade, drawn from its own paths, with its own fills (#FFFFFF, #6C35FF) | Yes |
| The other symbol files in `brand/production/logo/` (Black, White, Purple, Outline, Black-Purple; SVG and PNG) | SVG/PNG | 600×721 / 649×776 | Not needed: the film is dark-ground signature only | Yes |
| Satoshi 500 and 700 (`site/public/fonts/satoshi/`) | WOFF2 | — | English type, loaded locally at render time | Yes. Licence D-027; never committed, never handed on |
| Cairo 700 (`site/public/fonts/cairo/`) | WOFF2 | — | Arabic line | Yes (OFL) |
| Brand Guidelines v2 (`handover/SayTamm_Brand_Identity_Package/07_Brand_Guidelines/`) | PDF | 32 pages | Palette, grid, motion principle | Yes |
| Wordmark "SayTamm" | — | — | **Missing (OQ-05).** No drawn wordmark exists | No |
| Music and sound effects | — | — | None used; the whole score is synthesised in `sound.py` | n/a |

## Production notes and deviations from the brief

1. **Arabic font.** The brief names IBM Plex Sans Arabic. The owner's later decision D-045 makes Cairo the Arabic font for every brand use, so the Arabic line is set in Cairo 700. This needs one confirmation from the owner.
2. **Brand name on the end card.** No wordmark artwork exists (D-008, OQ-05), and the guidelines say no lockup ships until it is drawn. So:
   - The name is set as a plain typographic line in Satoshi 700, "SayTamm" (the approved spelling, mixed case), separated from the symbol by clear space.
   - It is not drawn as a wordmark, and the symbol, name and line are not presented as an official lockup.
   - **The owner chose the symbol-only end card for release (D-046):** symbol + "Say it. Tamm it." | «قول. تم.». The name-line version is internal only.
   - Once the drawn wordmark exists, swap it in for the Satoshi line in `reveal.html` (`NAME`, `layoutName`) and re-render frames 400–499.
3. **Optional lines.** "NOTHING IS RANDOM" and "ONE CONNECTED APPROACH" are approved by the owner (D-047) as film lines. They are not taglines.
4. **No claims.** The film has no numbers, clients, results, awards or partners.
5. **Purple.** Purple appears only as the anchor line (chapter 3) and the blade (chapter 4 onwards).

## QC

See `QC.md`, written after the render. It covers frame-by-frame checks of timing, logo geometry, Arabic, typography, colour, transitions, continuity, A/V sync and the final frame, plus the 10-question check.

## On the website

The film plays on the homepage under the showreel, in the «Brand films» section (`site/src/components/v1/BrandFilms.astro`). The web encodes are `site/public/media/film-reveal.mp4` (1280×720) and `film-reveal-m.mp4` (854×480, for phones), with the poster `film-reveal.webp`. They come from the 1080p release cut. The site is staging only until the owner says "launch".
