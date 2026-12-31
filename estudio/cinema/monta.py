# junta as cenas, faz a cor de cinema, grão, vinheta, título e som. uso: monta.py pasta_das_cenas passo saida.mp4 [largura]
import sys,subprocess,numpy as np,cv2,glob,os
from PIL import Image,ImageDraw,ImageFont
pa,passo,out=sys.argv[1],int(sys.argv[2]),sys.argv[3];LW=int(sys.argv[4]) if len(sys.argv)>4 else 1920;K=LW/1920;H=int(1080*K);IH=int(804*K)//2*2;FPS=24
C=[('1',3.6),('2',5.4),('3',3.),('4',7.1),('5',8.),('6a',4.2),('6b',3.8),('7',7.),('8',5.5)];TIT=5.2
def le(f):
    p=subprocess.run(['ffprobe','-v','error','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',');w,h=int(p[0]),int(p[1])
    P=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb48le','-'],stdout=subprocess.PIPE)
    while True:
        b=P.stdout.read(w*h*6)
        if len(b)<w*h*6:break
        yield np.frombuffer(b,np.uint16).reshape(h,w,3).astype(np.float32)/65535
def curva(x,pts):a,b=zip(*pts);return np.interp(x,a,b).astype(np.float32)
# sombra (r,g,b), luz (r,g,b), saturação, contraste: cada mundo com a sua cor
FRIO=dict(so=(-.012,.000,.016),lu=(.96,1.,1.05),sat=.62,k=1.10);QUENTE=dict(so=(.006,.001,-.006),lu=(1.03,1.0,.95),sat=.94,k=1.08)
COR={'1':QUENTE,'2':QUENTE,'3':dict(QUENTE,sat=.86,k=1.12),'4':dict(FRIO,sat=.78,k=1.30),'5':dict(so=(-.004,0,.008),lu=(1.03,1.,.97),sat=1.12,k=1.34),'6a':dict(FRIO,sat=.7,k=.94,g=1.55),'6b':dict(FRIO,sat=.78,k=1.06,g=1.35),'7':dict(so=(0,0,.004),lu=(1.01,1.,.98),sat=.86,k=1.42),'8':QUENTE}
yy,xx=np.mgrid[0:IH,0:LW].astype(np.float32);rr=((xx/LW-.5)**2*1.15+(yy/IH-.5)**2*.55);VIN=np.clip(1-1.15*rr**1.05,0,1)[...,None]
rng=np.random.default_rng(7);G=[cv2.GaussianBlur(rng.standard_normal((IH+64,LW+64)).astype(np.float32),(0,0),.75*max(.7,K)) for _ in range(7)];G=[g/g.std() for g in G]
def acaba(im,c,t,n):
    im=cv2.resize(im,(LW,IH),interpolation=cv2.INTER_LANCZOS4 if im.shape[1]<LW else cv2.INTER_AREA);im=np.clip(im*c.get('g',1.),0,1)
    bl=cv2.GaussianBlur(im,(0,0),1.6*K);im=np.clip(im+(im-bl)*.45,0,1)                                   # nitidez
    hi=np.clip(im-.62,0,1);ha=cv2.GaussianBlur(hi,(0,0),26*K);h2=cv2.GaussianBlur(hi,(0,0),7*K);im=1-(1-im)*(1-np.clip(ha*np.array([1.0,.55,.32],np.float32)*.55+h2*np.array([.5,.24,.12],np.float32)*.5,0,1))   # halo quente do filme
    l=(im@np.array([.2126,.7152,.0722],np.float32))[...,None];im=l+(im-l)*c['sat'];im=np.clip(im,0,1);p=.30;im=np.where(im<p,p*(im/p)**c['k'],1-(1-p)*((1-im)/(1-p))**(1+(c['k']-1)*.55))
    im=im*np.array(c['lu'],np.float32)+np.array(c['so'],np.float32)*(1-l)**3;im=im*VIN
    g=G[n%7];ox,oy=rng.integers(0,64,2);gr=g[oy:oy+IH,ox:ox+LW][...,None];l=np.clip(im.mean(2,keepdims=True),0,1);im=im+gr*(.008+.015*np.sqrt(l)*(1-l*.7))
    return np.clip(im,0,1)
def fonte(t,ital=False):
    for f in(['/usr/share/fonts/truetype/ebgaramond/EBGaramond12-Regular.ttf','/tmp/npm/cormorant.ttf']+glob.glob('/home/claude/cinema/fontes/*.ttf')):
        if os.path.exists(f):return ImageFont.truetype(f,t)
    return ImageFont.truetype('DejaVuSerif.ttf',t)
def titulo(t):
    u=np.clip((t-.35)/1.0,0,1);u=u*u*(3-2*u);s=np.clip((TIT-.25-t)/1.1,0,1);S=2;im=Image.new('L',(LW*S,IH*S),0);d=ImageDraw.Draw(im);cy=IH*S/2
    def linha(tx,tam,y,esp):
        f=fonte(int(tam*K*S));w=sum(f.getlength(c) for c in tx)+esp*K*S*(len(tx)-1);x=(LW*S-w)/2
        for c in tx:d.text((x,y),c,font=f,fill=255,anchor='ls');x+=f.getlength(c)+esp*K*S
    ab=2.2+1.6*t/TIT;linha('E se a Segunda Guerra',100,cy-16*K*S,ab);linha('nunca tivesse acontecido?',100,cy+98*K*S,ab)
    a=np.asarray(im.resize((LW,IH),Image.LANCZOS),np.float32)/255*u*s;a=a+cv2.GaussianBlur(a,(0,0),14*K)*.28;return np.clip(a[...,None]*np.array([1.,.965,.89],np.float32),0,1)
enc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{LW}x{H}','-r',str(FPS),'-i','-','-i','som/mix.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','slow' if LW>1000 else 'veryfast','-crf','17','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
n=0;y0=(H-IH)//2;tela=np.zeros((H,LW,3),np.float32);folhas=[]
def manda(im):
    global n
    tela[y0:y0+IH]=im;q=(tela*255+rng.random((H,LW,1),np.float32)*(tela>0)).clip(0,255).astype(np.uint8);enc.stdin.write(q.tobytes())
    if n%30==0:folhas.append(cv2.resize(q[y0:y0+IH],(480,201),interpolation=cv2.INTER_AREA))
    n+=1
ac=0.
for q,d in C:
    ini=round(ac*FPS);ac+=d;fim=round(ac*FPS);ant=None;it=iter(le(f'{pa}/{q}.mkv'));cur=None;k=-1
    for i in range(fim-ini):
        t=i/FPS
        while k<i//passo:
            nx=next(it,None);k+=1
            if nx is None:break
            # firmeza no tempo: tira o fervilhar do ruído sem borrar o que se move
            if cur is not None and passo==1:
                df=np.abs(cv2.GaussianBlur(nx-cur,(0,0),2.2)).max(2,keepdims=True);w=np.clip(1-df/.020,0,1)*.62;nx=nx*(1-w)+cur*w
            cur=nx
        cq=dict(COR[q],g=1+1.3*(1-np.clip((t-.9)/.9,0,1)),k=1.42-.42*(1-np.clip((t-.9)/.9,0,1))) if q=='7' else COR[q];im=acaba(cur,cq,t,n)
        if q=='1':u=min(1,t/.9);im=im*u*u*(3-2*u)
        if q=='8':u=np.clip((d-.05-t)/1.0,0,1);im=im*u*u*(3-2*u)
        if q=='6a':u=min(1,.25+t/.7);im=im*u
        manda(im)
for i in range(round(TIT*FPS)):
    im=titulo(i/FPS);manda(np.clip(im+(G[n%7][:IH,:LW][...,None]*.006),0,1)*min(1,(TIT-i/FPS)/.4))
enc.stdin.close();enc.wait();print(n,n/FPS)
S=np.zeros((((len(folhas)+5)//6)*204,6*483,3),np.uint8)
for i,f in enumerate(folhas):S[i//6*204:i//6*204+201,i%6*483:i%6*483+480]=f
Image.fromarray(S).save(out[:-4]+'_folha.png')
