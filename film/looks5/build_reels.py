#!/usr/bin/env python3
"""Write reels.json for looks5: per reel the slug, timeline file, language, take, cue sheet and word timings.
Each cue is [start in take, end in take, place in reel]. Usage (repo root): python3 film/looks5/build_reels.py"""
import json, os
from words_src import words
HERE = os.path.dirname(os.path.abspath(__file__))
REELS = {
    '1': ('reach', 'l1_reach.js', 'ar', 'الجمهور مش كل الناس',
          [[0, 0.96, 0.3], [1.44, 3.2, 1.7], [3.28, 6.88, 4.0], [7.0, 8.64, 8.1], [8.76, 12.24, 10.0], [12.32, 13.6, 13.8], [13.72, 17.12, 15.6], [17.2, 18.0, 19.5], [18.16, 18.64, 20.55]]),
    '2': ('fatigue', 'l2_fatigue.js', 'en', 'People stopped seeing it',
          [[0, 1.84, 0.3], [2.0, 3.6, 2.5], [3.72, 7.2, 4.6], [7.32, 9.28, 8.3], [9.36, 11.44, 10.8], [11.48, 14.88, 13.1], [15.0, 17.28, 16.9], [17.4, 18.16, 19.7], [18.2, 18.96, 20.6]]),
    '3': ('reply', 'l3_reply.js', 'ar', 'الرد يجيب البيعة',
          [[0, 2.64, 0.4], [2.76, 3.6, 3.9], [3.92, 6.56, 5.3], [6.88, 10.08, 8.5], [10.2, 14.56, 12.1], [14.64, 18.16, 16.9], [18.32, 18.56, 20.9], [18.88, 19.52, 21.5]]),
    '4': ('abtest', 'l4_abtest.js', 'en', 'One thing at a time',
          [[0, 4.08, 0.3], [4.32, 7.2, 4.8], [7.44, 9.04, 8.2], [9.36, 12.64, 10.2], [12.8, 15.92, 13.9], [16.04, 17.6, 17.5], [17.68, 18.48, 19.6], [18.56, 19.36, 20.5]]),
    '5': ('discount', 'l5_discount.js', 'ar', 'الخصم مش عرض',
          [[0, 1.76, 0.3], [2.0, 2.64, 2.3], [2.88, 6.32, 3.5], [6.4, 9.12, 7.6], [9.44, 14.12, 10.8], [14.4, 17.32, 16.0], [17.52, 18.08, 19.4], [18.24, 18.8, 20.3]]),
}
out = {}
for n, (slug, f, lang, title, cuts) in REELS.items():
    take = f"handover/launch-film/looks5/{slug}/vo/{lang.upper()}_take1.mp3"
    out[n] = {'slug': slug, 'file': f, 'lang': lang, 'title': title, 'vo': {'take': take, 'cuts': cuts},
              'words': [[w, a, b] for _, w, a, b in words(slug)]}
json.dump(out, open(os.path.join(HERE, 'reels.json'), 'w'), ensure_ascii=False, indent=1)
# print each word's index and reel time, to place the cues in the timelines
for n, r in out.items():
    print('reel', n, r['slug'])
    for i, (w, a, b) in enumerate(r['words']):
        c = next((c for c in r['vo']['cuts'] if c[0] - 0.01 <= a <= c[1] + 0.01), None)
        print(f'  {i:2d} {w:14s} {a - c[0] + c[2]:6.2f}' if c else f'  {i:2d} {w} --')
