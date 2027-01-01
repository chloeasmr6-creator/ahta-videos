# rende.py <projeto> <trabalhador> [-v t0,t1 ...]  gera <projeto>/seg[v]/NN.mp4 (um por cena); dois trabalhadores juntos dividem as cenas
import sys,os,json,subprocess,time,re
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from foto import *
FPS=30;FT='fonte.ttf';_f={}
def fo(s): return _f.setdefault(int(s),ImageFont.truetype(FT,int(s)))
cx=lambda c:tuple(int(c[i:i+2],16) for i in (1,3,5)) if len(c)==7 else (255,255,255)
def grupos(P,mx=25):
    G=[];g=[]
    for i,w in enumerate(P):
        g.append(w);L=sum(len(x[0])+1 for x in g);nx=P[i+1] if i+1<len(P) else None
        if nx is None or (w[3] and w[3]!='|') or (w[3]=='|' and L>6) or nx[4]!=w[4] or L+len(nx[0])>mx or (len(g)>=4 and len(w[0])>2):G.append(g);g=[]
    out=[]
    for i,g in enumerate(G):
        b=g[-1][2]+.35
        if i+1<len(G):b=min(b if G[i+1][0][1]-g[-1][2]>.5 else 1e9,G[i+1][0][1]-.03)
        out.append((g[0][1]-.05,b,g))
    return out
def mola(x): return 0 if x<=0 else 1 if x>=1.6 else 1-np.exp(-5.5*x)*np.cos(x*7.5)
class Pos:
    def __init__(s,proj,v,hud,tit=None):
        s.nat=0
        if v and os.path.exists(proj+'/short.json'):s.nat=json.load(open(proj+'/short.json')).get('nativo',0)  # Short feito só para a vertical: sem título fixo, legenda maior
        if tit==['']:tit=None
        s.v=v;s.W,s.H=(1080,1920) if v else (1920,1080);s.G=grupos(json.load(open(proj+'/palavras.json')),(15 if s.nat else 21) if v else 25);s.hud=hud;s.cache={};s.tit=tit
        if s.nat:  # legenda não passa para a cena seguinte depois que a fala acabou
            K=json.load(open(proj+'/short.json')).get('cortes',[]);s.G=[(A,min([B]+[c for c in K if g[-1][2]-.03<=c<B]),g) for A,B,g in s.G]
        y,x=np.mgrid[0:s.H,0:s.W];s.vin=cv2.merge([np.uint8(255*(1-.26*np.clip(((x-s.W/2)/(s.W*.57))**2+((y-s.H/2)/(s.H*.6))**2,0,1.6)**1.5/2))]*3)
    def txt(s,t,tam,cor,bd):
        k=(t,tam,cor,bd)
        if k not in s.cache:
            f=fo(tam);w=int(f.getlength(t))+2*bd+12;h=int(tam*1.3)+2*bd;im=Image.new('RGBA',(w,h));ImageDraw.Draw(im).text((bd+6,bd),t,font=f,fill=cx(cor),stroke_width=bd,stroke_fill=(13,20,36));s.cache[k]=np.array(im)
            if len(s.cache)>400:s.cache.pop(next(iter(s.cache)))
        return s.cache[k]
    def cola(s,a,im,cx_,cy_,z=1,al=1):
        if z<=.02 or al<=.01:return
        if abs(z-1)>.004: im=cv2.resize(im,None,fx=z,fy=z,interpolation=cv2.INTER_AREA if z<1 else cv2.INTER_LINEAR)
        h,w=im.shape[:2];x=int(cx_-w/2);y=int(cy_-h/2);x0,y0=max(0,x),max(0,y);x1,y1=min(s.W,x+w),min(s.H,y+h)
        if x1<=x0 or y1<=y0:return
        p=im[y0-y:y1-y,x0-x:x1-x];k=p[...,3:].astype(np.float32)*(al/255);r=a[y0:y1,x0:x1];r[:]=(r*(1-k)+p[...,2::-1]*k).astype(np.uint8)
    def leg(s,a,t):
        for A,B,g in s.G:
            if A<=t<B:break
        else:return
        tam=(112 if s.nat else 86) if s.v else 64;bd=(15 if s.nat else 11) if s.v else 9;f=fo(tam);sp=f.getlength(' ')*1.2;L=[[]];x=0
        for w in g:
            l=f.getlength(w[0])
            if s.v and L[-1] and x+l>(900 if s.nat else 930):L.append([]);x=0
            L[-1].append((w,l));x+=l+sp
        at=0
        for i,w in enumerate(g):
            if t>=w[1]-.04:at=i
        k=0;y=((1390 if s.nat else 1430) if s.v else 958)-(len(L)-1)*(66 if s.nat else 54);pz=.86+.14*mola((t-A)/.22)
        for ln in L:
            X=s.W/2-(sum(l for _,l in ln)+sp*(len(ln)-1))/2
            for w,l in ln:
                z=pz*(1+.05*max(0,1-(t-w[1])/.2) if k==at else 1);s.cola(a,s.txt(w[0],tam,(g[k][5] if len(g[k])>5 and g[k][5] else '#ffc42e') if k==at else '#ffffff',bd),X+l/2,y,z);X+=l+sp;k+=1
            y+=132 if s.nat else 108
    def huds(s,a,t):
        for h in s.hud:
            if not h['a']<=t<h['b'] or not h['txt']:continue
            q=h['txt'];tam=h.get('s',90);y=h.get('y',140)
            if '{n}' in q:
                u=min(1,(t-h['a'])/h.get('dur',1.4));q=q.replace('{n}',f"{int(h['de']+(h['ate']-h['de'])*(1-(1-u)**3)):,}".replace(',','.'));lar='0'*len(q)
            if s.v: y=520+(y-140)*.95;m=fo(100).getlength(h['txt'].replace('{n}','100.000'));tam=int(min(tam*.95,960/m*100))
            s.cola(a,s.txt(q,tam,h.get('cor','#ffffff'),max(6,tam//11)),s.W/2,y,.6+.4*mola((t-h['a'])/.35),min(1,(t-h['a'])/.12,(h['b']-t)/.2))
    def fim(s,a,t):
        w,h=s.W//4,s.H//4;b=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA);b=cv2.convertScaleAbs(cv2.subtract(b,(216,216,216,0)),alpha=2.2)
        g=cv2.addWeighted(cv2.GaussianBlur(b,(0,0),5),.42,cv2.resize(cv2.GaussianBlur(cv2.resize(b,(w//4,h//4),interpolation=cv2.INTER_AREA),(0,0),5.5),(w,h)),.36,0);a=cv2.add(a,cv2.resize(g,(s.W,s.H)))
        a=cv2.multiply(a,s.vin,scale=1/255);s.huds(a,t)
        if s.v and s.tit:
            y=205
            for i,l in enumerate(s.tit):
                tam=int(min(118,1000/fo(100).getlength(l)*100));s.cola(a,s.txt(l,tam,'#ffc42e' if i==len(s.tit)-1 else '#ffffff',12),540,y);y+=tam*1.12
        s.leg(a,t);return a
def enc(o,W,H): return subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-profile:v','high','-crf','18','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o],stdin=subprocess.PIPE)
if __name__=='__main__':
    pj,tr=sys.argv[1],int(sys.argv[2]);v=0;fx=None;tit=None
    so=[int(x) for x in sys.argv[sys.argv.index('--so')+1].split('-')] if '--so' in sys.argv else None  # --so 0-11: só estas cenas
    fat=[int(x) for x in sys.argv[sys.argv.index('--fatia')+1].split('/')] if '--fatia' in sys.argv else None  # --fatia 3/16: cenas i%16==3 (várias máquinas)
    if '-v' in sys.argv: v=1;cf=json.load(open(pj+'/short.json'));fx=cf['trechos'];tit=cf['titulo'].split('|')
    RI=cf.get('ritmo') if v else None;RA,RB=zip(*RI) if RI else ((0,1),(0,1))  # ritmo: pares [tempo das cenas, tempo do vídeo], para acalmar ou apressar sem mexer nas cenas
    rit=lambda t:float(np.interp(t,RA,RB)) if RI else t;ti=lambda t:float(np.interp(t,RB,RA))
    d=f"{pj}/seg{'v' if v else ''}";os.makedirs(d,exist_ok=True)
    if not v and os.path.exists(pj+'/short.json') and json.load(open(pj+'/short.json')).get('nativo'):print('FIM: Short nascido na vertical, sem versão deitada');sys.exit()
    with sync_playwright() as p:
        g=abre(p,pj,1080 if v else 1920,v,8400+tr+(10 if v else 0)+{'energia':0,'sono':20,'aviao':40,'copos':80,'pinguins':100,'mala':120,'neon':140}.get(pj,60));C=g.evaluate('CENAS.map(c=>[c.a,c.b])');P=Pos(pj,v,g.evaluate('HUD'),tit)
        T=[]
        for a,b in C:
            if fx:T+=[(max(a,x),min(b,y)) for x,y in fx if min(b,y)-max(a,x)>.03]
            else:T.append((a,b))
        for i,(a,b) in enumerate(T):
            if so and not so[0]<=i<=so[1]:continue
            if fat and i%fat[1]!=fat[0]:continue
            o=f'{d}/{i:02d}.mp4'
            if os.path.exists(o):continue
            try:os.close(os.open(f'{d}/{i:02d}.trava',os.O_CREAT|os.O_EXCL))
            except FileExistsError:continue
            z=time.time();n0,n1=round(rit(a)*FPS),round(rit(b)*FPS);e=enc(f'{d}/_{i:02d}.mp4',P.W,P.H)
            for n in range(n0,n1):
                u=max(a,ti(n/FPS)) if RI else n/FPS;x=quad(g,min(u+1e-4,b-1e-3));x=P.fim(x,u);e.stdin.write(x.tobytes())
            e.stdin.close();assert e.wait()==0;os.rename(f'{d}/_{i:02d}.mp4',o);print(i,f'{a:.2f}-{b:.2f}',n1-n0,'quadros',round((time.time()-z)/max(1,n1-n0),2),'s/quadro',time.strftime('%H:%M:%S'),flush=True)
    print('FIM',flush=True)
