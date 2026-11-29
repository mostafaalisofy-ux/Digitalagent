# Influencer portfolio, SayTamm edition

Source: the owner's « Influencer Portfolio.pptx» on Drive (21 creator campaigns, 72 creator videos). The owner holds full
rights to this material and asked for it to be fully SayTamm's. `build_deck.py` rebuilds every slide in the SayTamm identity:
Obsidian background, Satoshi, the original Signature symbol, purple as a thin accent. The old agency's name, logo and slide
backgrounds are gone. The client logos, creator videos (with their poster frames) and photos are reused as they are.

Structure (51 slides):
- cover
- how we run a creator campaign
- the 21 brands
- per campaign, a case slide (goal, influencers, combined followers, duration, campaign message, what we did) followed by its
  creator-content slides
- closing

Copy is rewritten as SayTamm's, and the track-record line appears on the cover, the method slide and the closing slide:
"Results from projects led by members of the SayTamm team, including work delivered at other agencies."

## Build

```bash
# the source deck unzipped into handover/influencers/src/x/  (download link: drive.usercontent.google.com/download?id=1GJ24cdGDZoXwH3NFb7dY2cUOOjHRRxl0&confirm=t)
python3 docs/influencers/build_deck.py
```

Output (not in git, 420 MB): `handover/influencers/SayTamm_Influencer_Portfolio.pptx`, plus a light page preview
`SayTamm_Influencer_Portfolio_preview.pdf`. The deck names the Satoshi font but does not embed it. On a machine without
Satoshi, PowerPoint substitutes another font. The preview PDF does embed Satoshi, so it stays internal.

## To confirm before it goes to anyone

1. **Follower counts copied as written in the source; 14 of them are not valid numbers.** Examples: 800,559,98 (Brands For
   Less), 100,449,48 (Talabat), 99,66,71,126 (Burger Boutique), 99,722,13 (Dabdoob), 100,888,88 (Domino's), 50,670,44
   (Mycolors), 60,737,32 (Health House), 33,123,44 (West Elm), 40,773,22 (Mishmash), 70,891,99 (Izil), 98,723,99
   (Debenhams), 28,881,66 (Nessa), 35,992,12 (Mazaya), 9,682,98 (Nomad). Send the right figures and they go into `CASES`.
2. **Debenhams:** the source slide carries the Debenhams logo, but its text is about Dior's new collection. Which is it?
3. **Mishmash:** the source says 300 influencers in the figures and 200 in the text. The deck shows 300 and leaves the 200 out.
4. **Client approval:** these are client names and campaign content. Get the owner's or clients' OK before the deck is
   shared outside, as for any new case.
