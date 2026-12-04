# Toons5: five fast cartoon-story reels (9:16)

These are five short cartoon stories, 20–23 s each. Each opens on a hook a business owner recognises and ends on one fix. They are drawn in one ink-cartoon style: rubber-hose characters with thick outlines on a paper ground, cut fast with whip pans and pop-ins.

What stays the same in every reel is the SayTamm identity:
- the palette in greys, with Electric Purple at 10% of the frame or less, kept for the "fix" in each story
- Satoshi for English and IBM Plex Sans Arabic for Arabic
- no glow, neon or particles
- the shared close: the narrator says the tagline, the tagline card shows «قول.» / «تمّ.» (EN "Say it." / "Tamm it.") with Tamm as a die-cut sticker, a purple 45° wipe crosses the frame, and the end card shows the symbol, www.saytamm.com and the agency line

| # | Slug | Language | Hook | The fix | Length |
|---|------|----------|------|---------|--------|
| 1 | `likes` | Arabic | «الإيجار، تبي تدفعه لايكات؟» | A like means they saw you; a sale means they trust you. Lead every post to one step and measure what reaches the till | 23.4 s |
| 2 | `maze` | English | "He clicked for the trainers, and got a maze." | Every ad makes a promise. Land people where it's kept: the product, the price, one button | 21.88 s |
| 3 | `visitor` | Arabic | «دخل، شاف، وطلع.» | The visitor was interested but got busy. Remind them gently, with the product they liked, and make coming back easy | 20.43 s |
| 4 | `hats` | English | "Designer. Copywriter. Ad buyer. Analyst." | Strategy, creative, media and performance in one team, judged by one number: your sales | 22.28 s |
| 5 | `influencer` | Arabic | «دفعت لأشهر مؤثر، ولا طلب.» | You don't need the most famous creator; you need the one whose audience looks like your customer | see the master |

Masters are written to `handover/launch-film/toons5/<slug>/`, which is not in git:
- the film: `SayTamm_Toons<N>_<slug>_<AR|EN>_9x16.mp4`
- the cover frame: `cover_toons<N>_<slug>.jpg`

## Storyboards

**1. لايكات ولا مبيعات؟ (AR).**
1. The landlord at the door, shouting «الإيجار؟».
2. The shop owner offers him a heart instead.
3. The post flies off and hearts pour out.
4. The till drawer opens: empty, with a moth.
5. On the sofa, a thumb double-taps a post («اللايك يعني شافك»).
6. A handshake, then a purple shopping bag («البيع يعني وثق فيك»).
7. A signpost with a purple arrow and footprints, then three stations along a purple dashed path: «سؤال» / «طلب» / «زيارة».
8. A tally board and the till, which prints a purple receipt («وقيس اللي يوصل الكاشير»).
9. Tagline.

**2. You promised trainers (EN).**
1. A finger taps a trainers ad on a phone.
2. He drops into a maze.
3. The homepage: menus, banners, pop-ups, a cookie bar, a "?" where the trainers should be.
4. He walks out.
5. The ad card grows arms and holds up a purple seal ("Every ad makes a promise").
6. He parachutes onto a target, onto a product page: the trainers, a price tag with no number, one "Buy" button, a check.
7. He walks off in purple trainers.
8. Tagline.

**3. اللي زارك وراح (AR).**
1. A shopper zips in, looks and leaves («دخل، شاف، وطلع.»).
2. The owner waves a hanky («مع السلامة؟»).
3. In the street he thinks about purple headphones, under a busy pile.
4. His phone rings, the pot boils over, the thought fades.
5. A paper plane lands; his phone shows the headphones and his eyes turn to hearts.
6. A purple path back to the shop, headphones on his head.
7. Tagline.

**4. Too many hats (EN).**
1. The owner stacks hats as each role is named: beret, flat cap, cap, hard hat, captain's hat.
2. He runs with the tower swaying ("And you've still got a business to run").
3. One wobble and it all comes down.
4. A team of four appears, one hat each, inside one purple frame: strategy, creative, media, performance.
5. A board labelled "Sales" with a purple line going up, and the team cheers.
6. Tagline.

**5. المؤثر الغلط (AR).**
1. On a dark stage under one spotlight, the seller throws a money bag to a star creator («دفعت لأشهر مؤثر،»).
2. Back at the shop: a phone with no orders and a cricket on the counter («ولا طلب.»).
3. The star's crowd: rows of gamers in headsets («متابعينه كثير، بس ما هم عملاءك.»). A card shows the seller's real customer: a parent with a pram, crossed with a drawn ≠.
4. The seller's shop of baby things, then the gamers playing through the night, a clock and the moon turning to sun.
5. «ما تحتاج الأشهر.»: the seller points away from the star.
6. A mum creator films with a phone on a tripod; an «=» card with a purple check links her to the parents watching, and order bubbles rise above them.
7. Tagline.

All the shops, products, ads and boards are generic drawings. There are no real brands, clients, prices or results, and no numbers.

## Files

- **Engine:** `lib.js` is the looks5 engine plus a cartoon kit, inserted before the series furniture:
  - drawing basics: `paper`, `ink`, `ell`, `line`, `noodle` (rubber-hose limbs), `hand`, `face`, `hair`
  - the character rig `guy(x, y, s, o)`: about 430 units tall at the feet, with lean, squash, arm and leg angles, walk phase, hair styles, glasses, beard, headset, faces (eyes, brows, mouths) and `holdF` / `holdB` / `extraHead` hooks
  - props and effects: `heart`, `phone`, `bubble` (body and tail stroked, then filled), `burst`, `focus`, `speed` lines, `sweat`, `shock`, `mark`
  - the scene list `play(t, S)` with `'whip'` (a 0.13 s slide with speed lines, in reading order) and `'pop'` transitions; `zoomAt`, `punch`, `veil`
  - captions `says(...)` and the tagline card `tagline(...)` with the Tamm sticker (from `site/public/media/tamm-cut.webp`, never mirrored)
- **Reels:** `t1_likes.js` … `t5_influencer.js`, each defining `REEL` (`DUR`, `T_TAMM`, `T_WIPE` = `T_TAMM + 1.25`, `COVER`, `images`, `init`, `draw`, `score`).
- **Config:** `words_src.py` holds each take's word timings from the ElevenLabs results; `build_reels.py` turns them into `reels.json`. Each reel uses its take as one continuous cut, placed 0.35 s in.
- **Render:** `film.html`, `render.mjs` and `render_parallel.sh` work as in looks5: 60 fps, 2 blended sub-frames, 4 workers. `render.mjs --reel N --frames a,b` writes spot frames for checking.
- **Mix:** `mix.py` cuts at the measured silence, ducks the score under the voice, and masters to −14 LUFS with true peak under −1 dBTP.

```bash
python3 film/toons5/build_reels.py
```

```bash
node film/toons5/render.mjs --reel 5 --frames 0.9,2.6,14.4
```

```bash
bash film/toons5/render_parallel.sh 5
```

## Voice

| Reels | Language | Model | Voice | Takes |
|-------|----------|-------|-------|-------|
| 1, 3 and 5 | Arabic | ElevenLabs `eleven_v4` | "Mansour – Saudi, Natural and Expressive" | one per reel |
| 2 and 4 | English | ElevenLabs `eleven_v4` | "Noah – Confident Canadian Narrator" | one per reel |

The takes are in `handover/launch-film/toons5/<slug>/vo/`. They are free-plan drafts: before publishing, regenerate them on a paid plan and have a native speaker review them.

Nothing here has been posted or published.
