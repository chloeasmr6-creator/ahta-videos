"""Short a partir de um video pronto (sem as cenas em codigo): junta trechos, corta a legenda antiga e poe titulo, legenda e marca.
uso: short_video.py <config.json> <saida.mp4>
config: video, titulo "A|B", cor, trechos [[ini,fim],...], falas [[ini,fim,"frase"],...] (tempos do video original), segura (s no fim)"""
import sys,json,subprocess,os,numpy as np
cfg=json.load(open(sys.argv[1]));SAI=sys.argv[2]
sys.argv=['x',os.path.join(os.path.dirname(os.path.abspath(__file__)),'sono')]
from kit import *
VW,VH=1080,1920;FPS=30;CORTE=868;TR_=cfg['trechos'];cor=hexc(cfg['cor']);L=cfg['titulo'].split('|');SEG=cfg.get('segura',.8)
def mp(t):
    ac=0
    for a,b in TR_:
        if a<=t<=b:return ac+t-a
        ac+=b-a
    raise SystemExit(f'fala em {t} fora dos trechos')
G=[]
for a,b,f in cfg['falas']:
    ws=f.split();tot=sum(len(w)+1.2 for w in ws);u=mp(a);d=mp(b)-u;g=[]
    for w in ws:k=d*(len(w)+1.2)/tot;g.append((w,u,u+k));u+=k
    G.append(g)
DUR=sum(b-a for a,b in TR_)+SEG
def leg(c,t):
    for i,g in enumerate(G):
        fim=g[-1][2]+.3
        if i+1<len(G):fim=min(fim,G[i+1][0][1]-.04)
        if g[0][1]-.05<=t<fim:break
    else:return
    c.select_font_face(BLACK);c.set_font_size(92);sp=30;lin=[[]];larg=0
    for w in g:
        l=c.text_extents(w[0])[4]
        if larg+l>960 and lin[-1]:lin.append([]);larg=0
        lin[-1].append((w,l));larg+=l+sp
    at=max([k for k,w in enumerate(g) if t>=w[1]-.04] or [0]);k=0;y=[1370,1320,1290][min(len(lin),3)-1]
    for ln in lin:
        x=540-(sum(l for w,l in ln)+sp*(len(ln)-1))/2
        for w,l in ln:c.save();forte(c,w[0],x,y,92,AMB if k==at else WHITE,24);c.restore();x+=l+sp;k+=1
        y+=108
def q(c,t,im):
    rect(c,0,0,VW,VH,cor);raios(c,540,900,1700,mix(cor,WHITE,.1),24,t*.04);y=330
    for i,l in enumerate(L):
        c.select_font_face(BLACK);c.set_font_size(100);z=min(150,96000/c.text_extents(l)[4]);y+=z*.95;forte(c,l,540,y,z,WHITE if i<len(L)-1 else hexc('#FFC42E'),30,'c')
    e=1016/1920;h=CORTE*e;rect(c,18,676,1044,h+28,OUT,1,40);c.save();c.translate(32,690);c.scale(e,e);rect(c,0,0,1,1,OUT)
    s=C.ImageSurface(C.FORMAT_RGB24,1920,1080,im,1920*4);c.rectangle(0,0,1920,CORTE);c.clip();c.set_source_surface(s,0,0);c.paint();c.restore()
    leg(c,t);marca(c,540,1665,.42);rect(c,0,1905,VW*cl(t/DUR),15,hexc('#FFC42E'))
n=len(TR_)
fv=''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];' for i,(a,b) in enumerate(TR_))+''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0,fps={FPS}[v]'
V=subprocess.Popen(['ffmpeg','-loglevel','error','-i',cfg['video'],'-filter_complex',fv,'-map','[v]','-f','rawvideo','-pix_fmt','bgr0','-'],stdout=subprocess.PIPE)
fa=''.join(f'[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st={b-a-.12}:d=0.12[a{i}];' for i,(a,b) in enumerate(TR_))+''.join(f'[a{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1,apad=pad_dur={SEG}[a]'
O=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgr0 -s 1080x1920 -r {FPS} -i -'.split()+['-i',cfg['video'],'-filter_complex',fa,'-map','0:v','-map','[a]']+f'-vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 19 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart {SAI}'.split(),stdin=subprocess.PIPE)
im=None
for i in range(int(DUR*FPS)):
    b=V.stdout.read(1920*1080*4)
    if len(b)==1920*1080*4:im=bytearray(b)
    s,c=surf(VW,VH);q(c,i/FPS,im);O.stdin.write(s.get_data())
O.stdin.close();print(O.wait(),DUR,'s')
