# «المزاد على زبونك» (ad auction, for online store owners)

30 s, 1080x1920, 30 fps, Egyptian Arabic. A scroll freezes; inside that moment an auction hall sells the shopper (a shopping-bag character), Tamm is the auctioneer, the biggest spender with a dull ad loses, the clear product and offer wins, then the bag goes through ad, product page, cart and payment. No figures or results are claimed.

- Tamm: the owner's Gemini green-screen clip (`handover/launch-film/auction/src/tamm.mp4`, not in git), keyed by `prep.py`.
- Score: Mixkit «Pop 09» (m702), effects s961 and s485 (already in `handover/launch-film/punch5/audio`), the rest synthesised in `mix.py`.
- Build (repo root): `python3 film/auction/prep.py`, then `MODS=<three+esbuild> node film/auction/render.mjs --part k --parts 4` for k 0..3, then `python3 film/auction/mix.py`.
