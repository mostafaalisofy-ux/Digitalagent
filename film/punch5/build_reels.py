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
    # "Loud music? Ignored." (12.76–14.32 in the take) is left out; the pause before "the thumb stops" is tightened
    '2': ('habitat', 'p2_habitat.js', 'en', 'Natural habitat',
          [[0.16, 1.6, 0.30], [1.68, 2.48, 1.90], [2.72, 5.16, 2.94], [5.44, 6.56, 5.54], [6.76, 9.44, 6.82], [10.0, 10.4, 9.85],
           [10.88, 12.72, 10.60], [14.72, 17.24, 12.84], [17.808, 20.16, 15.81], [21.52, 22.76, 18.86], [23.12, 24.48, 20.55],
           [24.72, 26.12, 22.17], [26.533, 27.08, 24.02], [27.28, 28.0, 24.767]]),
    # pauses opened after «عاجل…», before «التفاصيل», «الحل؟» and the tagline, for the package's moves
    '3': ('breaking', 'p3_breaking.js', 'ar', 'عاجل',
          [[0.208, 0.76, 0.45], [0.96, 2.693, 1.55], [2.8, 4.2, 3.55], [4.4, 5.24, 5.45], [5.44, 7.28, 6.75], [7.44, 9.6, 8.80],
           [9.92, 11.48, 11.35], [11.76, 12.32, 13.55], [12.48, 15.68, 14.40], [15.84, 18.72, 17.95], [18.88, 19.36, 21.25], [19.52, 19.92, 21.95]]),
    # room opened for the show: the title, each spin of the wheel (it lands on the prize), the drumroll and the buzzer
    '4': ('wheel', 'p4_wheel.js', 'en', "Where's the budget going?!",
          [[0.08, 1.24, 0.30], [1.44, 2.92, 1.75], [3.12, 4.72, 3.80], [4.88, 5.64, 5.60], [6.40, 7.64, 7.15], [7.76, 8.64, 8.60],
           [8.88, 10.36, 10.15], [10.56, 11.32, 11.85], [11.52, 12.60, 13.30], [12.80, 13.627, 14.75], [14.24, 15.68, 16.70],
           [16.08, 24.16, 19.15], [24.32, 25.76, 27.75]]),
    # room opened for the fast paging before «وفي آخر صفحة», a silence after «كم بعنا؟», the new page, the target line and the bar
    '5': ('report', 'p5_report.js', 'ar', 'التقرير الشهري',
          [[0.0, 1.36, 0.40], [2.72, 7.2, 2.45], [7.6, 10.88, 7.85], [10.96, 11.6, 11.45], [12.08, 12.64, 13.2], [12.8, 15.2, 14.11],
           [15.36, 17.04, 16.75], [17.16, 18.8, 18.73], [18.88, 20.4, 20.77], [20.56, 21.68, 24.3]]),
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
