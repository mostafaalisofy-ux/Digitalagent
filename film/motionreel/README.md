# Motion showreel: "Say it. Tamm it."

25.0 s, 60 fps. Two compositions: **16:9** (1920×1080, the master) and **9:16** (1080×1920, laid out again, not cropped). English, with one Arabic moment («قولها.»).

**Idea.** The brand line becomes a chain of verbs, and every phrase performs what it says. One purple full stop travels through all six worlds and ends as the blade of the logo: *Say it. Shape it. Build it. Launch it. Measure it. Tamm it.*

| Time | Phrase | What happens |
|---|---|---|
| 0.0–2.5 | Say it. | Accordion type: every new letter takes the frame and squeezes the others, the line multiplies into rows, then settles. The full stop leaves, comes back as a 45° cut and slices the frame open |
| 2.5–6.5 | Shape it. | The stop drops and bounces; seven simple shapes pop, turn and become the letters. The flat picture turns out to be 3D: the letters extrude from the wall and the camera dives into the black face of the "h" |
| 6.5–10.5 | Build it. | The letters, cut along 45° lines, float in depth. They only read from one point in space: the camera arcs to it and everything locks on the beat (an anamorphosis). The stop lands last |
| 10.5–14.5 | Launch it. | Two counter-rotating rings of real client work (24 stills, 5 clips; whole pieces, own aspect) around the words, then a whip pan |
| 14.5–18.5 | Measure it. | The letters are the bars of a chart. They bounce on the beat, then sort into a climb, the stop draws the line over the tops and the camera rushes after it. No numbers are shown or implied |
| 18.5–20.5 | the wall | About 1,300 tiles flip in waves: «قولها.», Tamm (whole figure), then black with one purple dot |
| 20.5–25.0 | Tamm it. | Half a beat of silence. The dot becomes the blade, draws back along its own 45° axis and locks; the T lights up from the blade. The camera settles to the exact original artwork, then tagline, descriptor and website |

## How it is made

- `prep.py`: outlines of the words from the official Satoshi 900 file, the 45° cut pieces of "Build it.", the two original logo paths as polygons, client work at card size. Output goes to `handover/launch-film/motionreel/work/` (not in git: font outlines and client files stay out of the repository).
- `film.js`: one three.js page with `window.seek(t)`. **Every frame is the average of 14–56 renders** spread over the shutter, a light dome, the lens and the pixel, so motion blur, soft shadows, depth of field and edges are real, not effects.
- `render.mjs` (test frames or one part), `render_all.sh` (25 parts of 1 s, 4 at a time, checks 60 frames each), `mix.py` (sound and join), `qa.py` (checks).

```bash
python3 film/motionreel/prep.py
MODS=/path/with/three-and-esbuild bash film/motionreel/render_all.sh          # add --tall for 9:16
python3 film/motionreel/mix.py                                                # add --tall for 9:16
python3 film/motionreel/qa.py handover/launch-film/motionreel/SayTamm_Motion_Showreel_16x9.mp4 /tmp/qa
```

To change one moment, render only its seconds: `bash film/motionreel/render_all.sh 11 12`.

## Sound

Mixkit «Aerobic Fashion» (129, Mixkit Stock Music Free License, 120 bpm), cut on its own beats: its drop falls on the first slice at 2.5 s, its second section on the wall at 18.5 s, its breakdown under the end card. All effects are synthesised in `mix.py`. Master −14 LUFS. The track was chosen by analysis (tempo, drop, energy), not by ear.

## Rules kept

Logo geometry from `brand/production/logo/SayTamm_Symbol_Signature_White-Purple.svg`: the blade only slides on its axis, and the last frames are the flat original. The 3D depth is there only while the camera turns. Palette only, no glow, no particles. Client pieces are never cropped inside their card; at the end of "Launch it." the camera passes them. Satoshi for English, Cairo for Arabic. No claims, no numbers.

## Captions

Arabic (TikTok, Reels, Facebook):

```
موشن جرافيك في 25 ثانية، والبطل نقطة واحدة.

امشي ورا النقطة البنفسجي من أول ثانية: هتعدّي على حروف بتتشكّل، وقطع بتتجمّع، وأعمال من شغل فريقنا، وكلمة بقت رسم بياني. وفي الآخر هتعرف كانت رايحة فين.

النقطة بقت إيه في الآخر؟ اكتبها في كومنت 👇

قولها… تمّت.
قول تم، وكالة تسويق رقمي وأداء.

#موشن_جرافيك #motiongraphics #جرافيك_ديزاين #تسويق #قول_تم
```

English (LinkedIn, YouTube):

```
Follow the purple full stop.

In 25 seconds it watches "Shape it" take shape, "Build it" come together from loose pieces, and "Measure it" turn its own letters into a chart. Then it shows you where it was heading all along.

Say it. Tamm it.
SayTamm, a digital marketing & performance agency.

#MotionGraphics #MotionDesign #Branding
```
