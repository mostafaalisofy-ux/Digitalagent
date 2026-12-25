#!/usr/bin/env python3
"""Write reels.json for toons5: per reel the slug, timeline file, language, take and word timings.
The take plays in one piece (no phrase cuts), starting OFFSET s into the reel, so the narration keeps its natural flow
and the cartoon is timed to it. Usage (repo root): python3 film/toons5/build_reels.py"""
import json, os
from words_src import words
HERE = os.path.dirname(os.path.abspath(__file__))
OFFSET = 0.35
REELS = {
    '1': ('likes', 't1_likes.js', 'ar', 'لايكات ولا مبيعات؟'),
    '2': ('maze', 't2_maze.js', 'en', 'You promised trainers'),
    '3': ('visitor', 't3_visitor.js', 'ar', 'اللي زارك وراح'),
    '4': ('hats', 't4_hats.js', 'en', 'Too many hats'),
    '5': ('influencer', 't5_influencer.js', 'ar', 'المؤثر الغلط'),
}
out = {}
for n, (slug, f, lang, title) in REELS.items():
    ws = words(slug); take = f"handover/launch-film/toons5/{slug}/vo/{lang.upper()}_take1.mp3"
    out[n] = {'slug': slug, 'file': f, 'lang': lang, 'title': title, 'vo': {'take': take, 'cuts': [[0, ws[-1][3], OFFSET]]},
              'words': [[w, a, b] for _, w, a, b in ws]}
json.dump(out, open(os.path.join(HERE, 'reels.json'), 'w'), ensure_ascii=False, indent=1)
for n, r in out.items():
    print('reel', n, r['slug'], ' '.join(f'{i}:{w}@{a + OFFSET:.2f}' for i, (w, a, b) in enumerate(r['words'])))
