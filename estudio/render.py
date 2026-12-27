import sys,subprocess,os
PJ=sys.argv[1];sys.path.insert(0,PJ);from kit import *;import cenas
a,b,n=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
p=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgr0 -s 1920x1080 -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast -threads 1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 {PJ}/tmp_{n}.mp4'.split(),stdin=subprocess.PIPE)
for i in range(a,b):s,c=novo();quadro(c,i/30,cenas.F,getattr(cenas,'extra',None));p.stdin.write(s.get_data())
p.stdin.close()
if p.wait()==0:os.rename(f'{PJ}/tmp_{n}.mp4',f'{PJ}/{n}.mp4')
