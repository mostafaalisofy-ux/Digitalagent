# Sketch5: five whiteboard marker reels (9:16)

These are five short whiteboard stories, about 19–23 s each. Each one is drawn live in marker on a white board, as if someone were sketching it in front of you. A pen rides every line and every handwritten caption, a felt eraser wipes the board when the story turns, and the camera pans and pulls back over one large board. Each reel opens on a hook a business owner recognises and ends on one fix.

The style differs from toons5 (ink cartoons with rubber-hose characters) and is built on the same SayTamm identity:
- the board is Soft White, the marker is Obsidian, and Electric Purple is a second marker used only for the fix (a scribbled fill, a circle, a trail, a tick), at 10% of the frame or less
- Satoshi for English and IBM Plex Sans Arabic for Arabic
- no glow, neon or particles
- the shared close: the tagline «قول.» / «تمّ.» (EN "Say it." / "Tamm it.") is handwritten on the board with a purple underline and Tamm as a magnet sticker, then a purple 45° wipe and the end card with the symbol, www.saytamm.com and the agency line

| # | Slug | Language | Hook | The fix | Length |
|---|------|----------|------|---------|--------|
| 1 | `form` | Arabic | «جاهز يشتري… وانت تسأله عن اسم جدّه؟» | Ask only for what you need to deliver the order; the rest after the sale | 21.56 s |
| 2 | `speed` | English | "You paid for this click." | The ad did its job and the page didn't. Open your own page on a phone, on mobile data, and wait like he did | 22.28 s |
| 3 | `which` | Arabic | «خمس إعلانات شغالة، والطلبات جاية… بس أي إعلان فيهم اللي باع؟» | Tag every link, follow the order until it completes, then put the money on the ad that sells | 22.6 s |
| 4 | `everything` | English | "Free delivery! New colours! Gift wrap!…" | An ad that says everything says nothing. Pick the one thing your customer cares about most, and say it big | 23.0 s |
| 5 | `season` | Arabic | «الكل يعلن ليلة العيد…» | The customer decides before the season. Introduce yourself, show the product, and in the season just remind them | 19.32 s |

Masters are written to `handover/launch-film/sketch5/<slug>/`, which is not in git:
- the film: `SayTamm_Sketch<N>_<slug>_<AR|EN>_9x16.mp4`
- the cover frame: `cover_sketch<N>_<slug>.jpg`

## Storyboards

**1. الفورم الطويل (AR).**
1. A buyer holding a purple bag; the shop asks from off the board «اسم جدّك؟» and his eyes go wide.
2. The form is written field by field as the narrator lists them: name, phone, email, city, district, date of birth, then grandfather's name, blood type and favourite colour.
3. The camera scrolls down the form and pulls back: the button is far below. He walks off («راح.»).
4. The eraser wipes the extra fields; a purple «اطلب» button is drawn right under the phone field.
5. He comes back and taps it; a purple tick. A note card: «والباقي بعد البيعة.»
6. Tagline.

**2. You paid for this click (EN).**
1. A coin drops into a phone and a finger taps the ad.
2. He waits by a wall clock while the page spins; he falls asleep, then walks off.
3. The page finally loads, to nobody.
4. The eraser clears the board: the ad gets a purple tick, the page a cross.
5. The test: your page on a phone with two bars of signal, a stopwatch, and a person waiting.
6. Tagline.

**3. أي إعلان باع؟ (AR).**
1. Five ad cards (mug, shirt, watch, headphones, plant) with arrows into a basket of orders.
2. The arrows tangle into a knot; a question mark over every card.
3. The money is split into five equal piles, with «=» between them; four piles sink into holes.
4. The eraser clears the board. Each card gets a tag with its own mark.
5. A purple dashed trail runs from one tag to the cart and to the receipt with the same mark, and a purple tick.
6. The coins hop to the card that sells; it gets a purple frame and the others fade.
7. Tagline.

**4. It says everything (EN).**
1. One poster is written over, claim after claim, each smaller and more crooked, with doodles, stars and a starburst.
2. The camera pulls back: a passer-by walks past with an empty thought bubble.
3. The claims fade. The eraser keeps one line, which is circled in purple.
4. It is written again, big: "Free delivery." with a purple underline and a delivery van.
5. Tagline.

**5. الموسم يبدأ قبل الموسم (AR).**
1. Megaphones crowd a calendar marked «العيد» on a timeline that runs right to left, in Arabic reading order (earlier is to the right).
2. The camera travels back along the timeline to a customer who already decided, with a gift and a tick in his thought bubble.
3. Back at the date, the shop owner shouts into a megaphone at a customer who already has his bag.
4. The eraser clears the date. Three stations are drawn on a purple line: «عرّفه عليك» (a shop saying «أهلًا»), «ورّه منتجك» (the product on a phone) and «ذكّره» (a bell at the date).
5. The customer walks the line to the date and picks up a purple bag; a purple tick.
6. Tagline.

All the shops, products, ads and boards are generic drawings. There are no real brands, clients, prices or results, and no company figures. The numbers in reel 3 (five ads) describe the story, not SayTamm.

## Files

- **Engine:** `lib.js` is the toons5 engine with a marker kit in place of the cartoon kit:
  - the board (`makeBoard`, `board`): Soft White with faint marker ghosting, drawn in world space so it travels with the camera
  - strokes with a hand wobble: `L` (bowed, overshooting lines), `E`, `ARC`, `R`, `poly`, `ARROW`, `CHECK`, `CROSS`, `DOT`, and `SCRIB` (a zigzag scribble fill, purple by default)
  - the reveal: `drawn` draws strokes in order over a time span with the pen at the tip; `write` and `say` handwrite text in reading order (right to left for Arabic) timed to the narration
  - `erase` sweeps a felt eraser over a patch of the board; `person` draws a doodle person (faces, arms, walk, held props); `boardTag` writes the tagline with Tamm as a magnet sticker (from `site/public/media/tamm-cut.webp`, never mirrored)
  - the pen in the hand (`penIcon`) is drawn on top of every frame; `renderAudio` samples the pen's path and `k.penTrack` turns it into marker sound: scratch grains that follow the pen's speed, a squeak at each stroke start and a low rumble for the eraser
- **Reels:** `s1_form.js` … `s5_season.js`, each defining `REEL` (`DUR`, `T_TAMM`, `T_WIPE` = `T_TAMM + 1.25`, `COVER`, `images`, `init`, `draw`, `score`).
- **Config:** `words_src.py` holds each take's word timings from the ElevenLabs results; `build_reels.py` turns them into `reels.json`. Each reel uses its take as one continuous cut, placed 0.35 s in.
- **Render:** `film.html`, `render.mjs` and `render_parallel.sh` work as in toons5: 60 fps, 2 blended sub-frames, 4 workers. `render.mjs --reel N --frames a,b` writes spot frames for checking.
- **Mix:** `mix.py` places the take, ducks the score under the voice, and masters to −14 LUFS with true peak under −1 dBTP.

```bash
python3 film/sketch5/build_reels.py
```

```bash
node film/sketch5/render.mjs --reel 3 --frames 1.2,4.6,13.9
```

```bash
bash film/sketch5/render_parallel.sh 3
```

## Voice

| Reels | Language | Model | Voice | Takes |
|-------|----------|-------|-------|-------|
| 1, 3 and 5 | Arabic | ElevenLabs `eleven_v4` | "Mansour – Saudi, Natural and Expressive" | one per reel |
| 2 and 4 | English | ElevenLabs `eleven_v4` | "Noah – Confident Canadian Narrator" | one per reel |

The takes are in `handover/launch-film/sketch5/<slug>/vo/`. They are free-plan drafts: before publishing, regenerate them on a paid plan and have a native speaker review them.

Nothing here has been posted or published.
