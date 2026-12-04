# Looks5: five 9:16 reels, five art directions

These are five short reels, about 25–26 s each. Each teaches one marketing idea, and each has its own art direction, so no two look alike.

What stays the same in every reel is the SayTamm identity:
- the palette, with Electric Purple at 10% of the frame or less
- Satoshi for English and IBM Plex Sans Arabic for Arabic
- no glow, neon or particles
- the shared close: the narrator says the tagline, a purple 45° wipe crosses the frame, and the end card shows the symbol, www.saytamm.com and the agency line

| # | Slug | Language | Idea | Art direction | Length |
|---|------|----------|------|---------------|--------|
| 1 | `reach` | Arabic | An ad for everyone is for no one. Pick one person and write to them, and the people like them feel spoken to | **Newsprint.** A Soft White page with a masthead and rules. The picture is printed in Obsidian halftone dots with a second purple spot plate slightly off register, and «تمّ.» is a worn rubber stamp | 25.6 s |
| 2 | `fatigue` | English | The ad didn't stop working, people stopped seeing it. Refresh the hook, the angle and the first frame | **Swiss.** A Graphite ground on a visible 12-column grid, big flush-left type that dims step by step, and a purple square full stop as the only accent | 25.65 s |
| 3 | `reply` | Arabic | The ad brings the message, and the reply makes the sale. Someone asks «بكم؟» at night; by the morning reply they have bought elsewhere | **Documentary.** Real hands-only footage in a desaturated film grade, with gate weave, grain and a vignette. Film subtitles, chapter cards («بالليل» / «الصبح»), a timeline and a checklist lower third | 26.55 s |
| 4 | `abtest` | English | Change one thing at a time: two versions, one difference, the same audience; keep the winner | **Blueprint.** Obsidian drafting paper with a 20/100 px grid and thin-line drawings of the ad, plus dimension lines, Δ callouts and a title block. The difference is marked in purple | 25.55 s |
| 5 | `discount` | Arabic | A discount teaches the customer to wait for the next one. Don't cut the price; raise what the customer gets | **Paper collage, shot like stop-motion.** Torn and cut paper on a Graphite board at 12 frames a second, with each word on its own torn strip. Tamm appears as a die-cut sticker | 25.35 s |

Masters are written to `handover/launch-film/looks5/<slug>/`, which is not in git:
- the film: `SayTamm_Looks<N>_<slug>_<AR|EN>_9x16.mp4`
- the cover frame: `cover_looks<N>_<slug>.jpg`

## Storyboards

**1. الجمهور مش كل الناس (AR, newsprint).**
1. The page: masthead «ملحق التسويق», section «الاستهداف».
2. A crowd of pictogram figures is printed in halftone. A megaphone shouts at all of them («إعلانك للكل؟») and its rings fade into nothing.
3. A purple marker circles one figure («اختر شخص واحد»). The camera pushes in, and three margin notes appear:
   - the bag (what they need)
   - a question (what worries them)
   - a clock (where they spend their time)
4. An ad box says «هذا لك.». The figures like that person light up in the purple plate.
5. «قول.» is set as a headline and «تمّ.» is stamped across it.

**2. Your ad didn't stop working (EN, Swiss).**
1. "Your ad / didn't / stop / working▪". The lines dim one by one on "People stopped seeing it."
2. A feed of identical tiles carries the labels "Same picture", "Same line" and "Every single day". An eye skips over them and the tiles go to dashed outlines.
3. "So refresh it before it wears out": a tile with a purple wear bar running down.
4. Three new tiles appear: a new hook ("Wait."), a new angle and a new first frame (crop marks and play).
5. A purple hairline runs through all three ("Same message."), then "A new way in." with an arrow. The close is "Say it." / "Tamm it▪".

**3. الرد يجيب البيعة (AR, documentary).**
1. At night: a thumb on a dark phone. Typing dots, then «بكم؟».
2. Chapter card «الصبح». A coffee, then the reply «أهلًا، متوفر.» arrives too late.
3. A timeline (right to left): the message, then «اشترى من غيرك» in purple, then your reply.
4. A title card: «اللي يسأل الحين… / جاهز يشتري الحين.».
5. A checklist lower third over the hands typing:
   - «جهّز ردود سريعة»
   - «حدّد مين يرد»
   - «تابع اللي ما كمّل»
6. A title card «الإعلان يجيب الرسالة… / والرد يجيب البيعة.» over a parcel being packed.
7. An Obsidian card with «قول.», then «تمّ.» stamped.

**4. One thing at a time (EN, blueprint).**
1. One ad drawing with three Δ callouts (picture, headline, price) all changed at once. A sales line moves and the dashed arrows end at "?".
2. "Test one thing at a time." Drawings A and B differ only in the headline, which is bracketed in purple with a "one difference" dimension.
3. "Same audience": a dot grid split by a dashed line.
4. A run axis, then reading bars, with B in purple. A "Winner" pill and a check land, then a "Next" bracket on the picture.
5. "Say it." / "Tamm it." with a purple bar and a "done" dimension. A title block runs along the bottom of the sheet throughout.

**5. الخصم مش عرض (AR, paper collage).**
1. «كل ما خفّت المبيعات…»: four paper bars, each lower than the last, with a grey arrow laid across them.
2. «خصم؟»: a paper price tag («السعر») with a purple sticker slapped on it.
3. «الخصم يعلّم عميلك يستنى الخصم الجاي.»: a calendar with the sticker on the same day every month. The pages are torn off one by one, and a cut-out customer waits with a «…» bubble.
4. «العرض شي ثاني: قيمة أوضح.»: the tag comes back unchanged, and a tray labelled «القيمة» is set down.
5. «توصيل أسرع، ضمان، هدية، أو باقة تحل المشكلة كلها.»: a truck, a shield and a gift are stacked in the tray. One purple band ties them together, and a tick lands.
6. «لا تنزّل سعرك…»: scissors come down at the tag. Tamm lands with arms crossed and the scissors back off.
7. «ارفع اللي ياخذه العميل.»: the pile rises on a paper plinth, with a purple arrow beside it.
8. «قول.» is on white paper and «تمّ.» on purple paper, with Tamm beside them.

All the ads, tiles, tags and charts are generic drawings. There are no real brands, clients, prices or results, and no numbers apart from calendar days.

## Files

- **Engine:** `lib.js` is the motion4 engine with these additions:
  - paper and grain textures: `makePaper`, `grain`
  - a halftone screen: `inkLayer`, `screenInk`
  - torn paper pieces: `tornPath`, `paperPiece`
  - stop-motion time and boil: `stepT`, `boil`
  - Tamm as a die-cut sticker: `makeSticker`, built from the website's `site/public/media/tamm-cut.webp`, never mirrored
  - outlined words in `kline` (`o.out`)
- **Reels:** `l1_reach.js` … `l5_discount.js`. Each defines `REEL` with:
  - `DUR`, `T_TAMM` (the reel time of «تم» / "Tamm") and `T_WIPE` (= `T_TAMM + 1.25`)
  - `COVER` (the cover frame time) and `images`
  - `init`, `draw` and `score`
- **Config:** `words_src.py` holds each take's word timings, taken from the ElevenLabs results. `build_reels.py` turns them into `reels.json`: per reel, the take, the cue sheet (`[start in take, end in take, place in reel]`) and the words in reel time. The visuals follow those words through `wt(i)` and `cueAt`.
- **Footage (reel 3 only):** `prep.py` grades the clips into 30 fps sequences in `handover/launch-film/looks5/seq/`.
- **Render:** `film.html`, `render.mjs` and `render_parallel.sh` work as in motion4: 60 fps, 2 blended sub-frames and 4 workers. A reel takes about 2–3 minutes.
- **Mix:** `mix.py`
  - **Cutting the take:** it splits the narration take into phrases at the quietest 10 ms between them, measured in the take itself, so no part of a word is lost or played twice.
  - **Placing the phrases:** it puts each phrase so that its first word lands on its cue.
  - **Score and master:** it ducks the score under the voice and masters to −14 LUFS with true peak under −1 dBTP, as AAC 320k.

  There is no separate Gulf call: the tagline is in the narration.

```bash
python3 film/looks5/build_reels.py
```

```bash
python3 film/looks5/prep.py
```

```bash
node film/looks5/render.mjs --reel 5 --frames 2.95,9.9,18.6
```

```bash
bash film/looks5/render_parallel.sh 5
```

## Stock (reel 3)

The clips are from Pexels and were downloaded to `handover/launch-film/looks5/reply/stock/P_<id>.mp4`. Each was checked on contact sheets before use:
- hands only, with no faces
- no flags
- no other brands' signs
- no Mixkit "Restricted" material

| Shot | Pexels ID | Used for |
|------|-----------|----------|
| night | 33942937 | the night message (graded darker and cooler) |
| coffee | 27938665 | the morning |
| reply | 10374885 | the late reply |
| buy | 6898096 | buying elsewhere, at night |
| browse | 10374888 | someone ready to buy now |
| typing | 39425751 | the checklist |
| pack | 7855142 | the parcel; the cut ends before the shipping label shows |

## Voice

| Reels | Language | Model | Voice | Takes |
|-------|----------|-------|-------|-------|
| 1, 3 and 5 | Arabic | ElevenLabs `eleven_v4` | "Mansour – Saudi, Natural and Expressive" | one per reel |
| 2 and 4 | English | ElevenLabs `eleven_v4` | "Noah – Confident Canadian Narrator" | one per reel |

The takes are in `handover/launch-film/looks5/<slug>/vo/`. They are free-plan drafts: before publishing, regenerate them on a paid plan and have a native speaker review them.

On 2026-12-04 the owner heard a stutter in the narration. The cause was in the mix, not the voice. Each phrase was cut at its word times plus fixed margins (−0.04 s / +0.12 s). The phrases often run on with under 0.1 s between them, so the end of one phrase carried the start of the next word, and that word then played again. `mix.py` now cuts at the measured silence. The same fix is in `film/motion4/mix.py` and `film/reels5/mix.py`. Those reels need their takes back in `handover/` before they can be re-mixed.

## Fonts

Satoshi is loaded from the local files in `site/public/fonts/satoshi/`. Those files are licensed for our own use (D-027), are never committed and are never handed to anyone else. Plex comes from `site/node_modules/@fontsource/ibm-plex-sans-arabic`. The Arabic reels use Plex only.

## Notes

The container was reset before this set was made, so `handover/` held none of the earlier material: the Gulf «قول… تم» call, the Tamm pose sheet and the old takes. That is why the narrator says the tagline and Tamm appears as the website cut-out. The Gulf call and the other Tamm poses can be put back if they are uploaded again.

Nothing is posted or published. Publishing needs the owner's approval, plus a paid-plan voice and a native-speaker review.
