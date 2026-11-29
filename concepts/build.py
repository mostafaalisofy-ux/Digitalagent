#!/usr/bin/env python3
"""Assemble the four concept pages for publishing: inline concepts/chat/data.json at __DATA__ and concepts/shared/creators.js
at <!--CREATORS-->, into <out>/<name>/index.html. The media folder beside each page also needs media/influencers/
(= site/public/media/influencers). Usage: python3 concepts/build.py <out-dir>"""
import os, shutil, sys
C = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(C)
out = sys.argv[1]
data = open(f'{C}/chat/data.json', encoding='utf8').read().replace('</', '<\\/')
cr = '<script>\n' + open(f'{C}/shared/creators.js', encoding='utf8').read() + '\n</script>'
for name in ['chat', 'os', 'engine', 'mix']:
    d = os.path.join(out, name); os.makedirs(d, exist_ok=True)
    html = open(f'{C}/{name}/index.html', encoding='utf8').read().replace('__DATA__', data).replace('<!--CREATORS-->', cr)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf8').write(html)
    shutil.copytree(f'{ROOT}/site/public/media/influencers', os.path.join(d, 'media/influencers'), dirs_exist_ok=True)
    print('built', d)
