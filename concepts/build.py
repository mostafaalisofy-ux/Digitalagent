#!/usr/bin/env python3
"""Assemble the four concept pages for publishing: inline concepts/chat/data.json at __DATA__ and concepts/shared/creators.js
at <!--CREATORS-->, into <out>/<name>/index.html. The media folder beside each page also needs media/influencers/
(= site/public/media/influencers). Usage: python3 concepts/build.py <out-dir>"""
import json, os, shutil, sys
C = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(C)
out = sys.argv[1]
data = open(f'{C}/chat/data.json', encoding='utf8').read().replace('</', '<\\/')
cr = '<script>\n' + open(f'{C}/shared/creators.js', encoding='utf8').read() + '\n</script>\n<script>\n' + open(f'{C}/shared/motion.js', encoding='utf8').read() + '\n</script>\n<script>\n' + open(f'{C}/shared/whatsapp.js', encoding='utf8').read() + '\n</script>'
for name in ['chat', 'os', 'engine', 'mix']:
    d = os.path.join(out, name); os.makedirs(d, exist_ok=True)
    html = open(f'{C}/{name}/index.html', encoding='utf8').read().replace('__DATA__', data).replace('<!--CREATORS-->', cr)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf8').write(html)
    shutil.copytree(f'{ROOT}/site/public/media/influencers', os.path.join(d, 'media/influencers'), dirs_exist_ok=True)
    for l in ('ar', 'en'): shutil.copy(f'{ROOT}/site/public/media/showreel-{l}-m.mp4', os.path.join(d, 'media'))  # phone showreel
    for ch in json.loads(open(f'{C}/chat/data.json', encoding='utf8').read())['motion']['chapters']:
        for c in ch['clips']:
            for x in ('mp4', 'webp'):
                os.makedirs(os.path.join(d, 'media/work-motion', ch['id']), exist_ok=True)
                shutil.copy(f"{ROOT}/site/public/media/work-motion/{ch['id']}/{c['slug']}.{x}", os.path.join(d, 'media/work-motion', ch['id'], f"{c['slug']}.{x}"))
    print('built', d)
