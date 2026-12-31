#!/usr/bin/env bash
# 24 -> 60 fps by motion interpolation, in parallel; shots never interpolate across a cut. b1 (240 f), b2a (1-119), b2b (120-226).
set -e; cd "$(dirname "$0")/../../handover/launch-film/paperplane/work"; rm -rf seq; mkdir -p seq/g1 seq/g2a seq/g2b
run(){ # dir first count out
 ffmpeg -v error -y -threads 2 -framerate 24 -start_number $2 -i $1/%03d.png -frames:v 9999 -vf "trim=end_frame=$3,minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none" -q:v 2 -start_number $5 seq/$4/%04d.jpg; }
export -f run
# g1 in three overlapping parts (each starts on a multiple of 2 source frames = 5 output frames)
run b1 1 90 g1 1 & run b1 81 90 g1 1000 & run b1 161 80 g1 2000 & run b2 1 119 g2a 1 & wait
run b2 120 44 g2b 1 & run b2 160 34 g2b 1000 & run b2 190 37 g2b 2000 & wait
python3 - <<'P'
import os,glob
for d,base,off in (('seq/g1',1000,200),('seq/g1',2000,400),('seq/g2b',1000,100),('seq/g2b',2000,175)):
    for f in sorted(glob.glob(f'{d}/{str(base)[0]}*.jpg')):
        k=int(os.path.basename(f)[:4])-base
        if k<6: os.remove(f); continue
        os.replace(f,f'{d}/{k+off+1:04d}.jpg')
import subprocess
subprocess.run(['ffmpeg','-v','error','-y','-i','b1/240.png','-q:v','2','seq/g1/0597.jpg'],check=True)  # the match-cut frame itself
for n,v,ss in (('fire','altopiano/fire',3),('chery','chery/chery-a2',2),('build','techhive/the-build',.5),('jora','jora/jora-0605',.4)):
    os.makedirs('seq/'+n,exist_ok=True); subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t','5','-i','../../../../site/public/media/work-motion/'+v+'.mp4','-vf','fps=30','-q:v','2','seq/'+n+'/%04d.jpg'],check=True)
for x in ('g1','g2a','g2b'): fs=sorted(os.listdir('seq/'+x)); print(x,len(fs),fs[-1])
P
