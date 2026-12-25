#!/usr/bin/env python3
"""Write reels.json for sketch5: per reel the slug, timeline file, language, take and word timings.
The take plays in one piece (no phrase cuts), starting OFFSET s into the reel, so the narration keeps its natural flow
and the drawing is timed to it. Usage (repo root): python3 film/sketch5/build_reels.py"""
import json, os
from words_src import words
HERE = os.path.dirname(os.path.abspath(__file__))
OFFSET = 0.35
REELS = {
    '1': ('form', 's1_form.js', 'ar', 'الفورم الطويل'),
    '2': ('speed', 's2_speed.js', 'en', 'You paid for this click'),
    '3': ('which', 's3_which.js', 'ar', 'أي إعلان باع؟'),
    '4': ('everything', 's4_everything.js', 'en', 'It says everything'),
    '5': ('season', 's5_season.js', 'ar', 'الموسم يبدأ قبل الموسم'),
}
out = {}
for n, (slug, f, lang, title) in REELS.items():
    ws = words(slug); take = f"handover/launch-film/sketch5/{slug}/vo/{lang.upper()}_take1.mp3"
    out[n] = {'slug': slug, 'file': f, 'lang': lang, 'title': title, 'vo': {'take': take, 'cuts': [[0, ws[-1][3], OFFSET]]},
              'words': [[w, a, b] for _, w, a, b in ws]}
json.dump(out, open(os.path.join(HERE, 'reels.json'), 'w'), ensure_ascii=False, indent=1)
for n, r in out.items():
    print('reel', n, r['slug'], ' '.join(f'{i}:{w}@{a + OFFSET:.2f}' for i, (w, a, b) in enumerate(r['words'])))
