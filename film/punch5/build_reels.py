#!/usr/bin/env python3
"""Write reels.json for punch5: per reel the slug, timeline file, language, take, cue sheet and word timings.
Each cue is [start in take, end in take, place in reel]. Usage (repo root): python3 film/punch5/build_reels.py"""
import json, os
from words_src import words
HERE = os.path.dirname(os.path.abspath(__file__))
REELS = {
    '1': ('crime', 'p1_crime.js', 'ar', 'مين قتل البيعة؟',
          [[0.24, 1.44, 0.45], [2.256, 4.4, 2.35], [4.88, 6.56, 5.0], [6.64, 9.52, 6.95], [9.84, 11.2, 10.2], [11.4, 13.12, 11.8],
           [13.568, 14.4, 14.0], [15.829, 16.48, 15.75], [16.853, 19.36, 16.95], [19.44, 21.12, 19.6], [21.28, 21.68, 21.5], [22.0, 22.56, 22.1]]),
}
out = {}
for n, (slug, f, lang, title, cuts) in REELS.items():
    take = f"handover/launch-film/punch5/{slug}/vo/{lang.upper()}_take1.mp3"
    out[n] = {'slug': slug, 'file': f, 'lang': lang, 'title': title, 'vo': {'take': take, 'cuts': cuts},
              'words': [[w, a, b] for _, w, a, b in words(slug)]}
json.dump(out, open(os.path.join(HERE, 'reels.json'), 'w'), ensure_ascii=False, indent=1)
# print each word's index and reel time, to place the cues in the timelines
for n, r in out.items():
    print('reel', n, r['slug'])
    for i, (w, a, b) in enumerate(r['words']):
        c = next((c for c in r['vo']['cuts'] if c[0] - 0.01 <= a <= c[1] + 0.01), None)
        print(f'  {i:2d} {w:14s} {a - c[0] + c[2]:6.2f}' if c else f'  {i:2d} {w} --')
