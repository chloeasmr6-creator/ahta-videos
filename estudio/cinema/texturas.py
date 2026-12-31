# texturas desenhadas: papel de parede, renda, tapete, retratos, calendário, rádio
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import numpy as np,math,os,random
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex');os.makedirs(D,exist_ok=True)
def ruido(n,o=5,s=1):
    r=np.random.default_rng(s);y=np.zeros((n,n))
    for k in range(o):
        m=2**(k+2);a=r.random((m,m));a=np.pad(a,((0,1),(0,1)),'wrap');y+=np.asarray(Image.fromarray((a*255).astype('uint8')).resize((n+n//m,n+n//m),Image.BICUBIC))[:n,:n]/255/2**k
    return (y-y.min())/(y.max()-y.min())
def folha(d,x,y,a,l,w,c):
    P=[]
    for i in range(21):
        u=i/20;r=w*math.sin(math.pi*u)**.8;P.append((u*l,r))
    P+= [(p[0],-p[1]) for p in P[::-1]];d.polygon([(x+p*math.cos(a)-q*math.sin(a),y+p*math.sin(a)+q*math.cos(a)) for p,q in P],fill=c)
def papel():
    n=1024;im=Image.new('L',(n,n),0)
    def motivo(cx,cy,s):
        m=Image.new('L',(n,n),0);d=ImageDraw.Draw(m)
        for k in(-1,1):
            for a,l,w,ox,oy in((-1.2,150,26,0,40),(-.75,170,30,0,70),(-.25,150,28,0,100),(.25,120,22,0,120),(-1.45,120,18,0,-20)):
                x=cx+k*ox*s;y=cy+oy*s;ang=a if k>0 else math.pi-a;folha(d,x,y,ang,l*s,w*s,255)
            d.arc([cx+k*70*s-46*s,cy-150*s,cx+k*70*s+46*s,cy-58*s],0,360,fill=255,width=int(9*s))
        for i in range(8):folha(d,cx,cy-40*s,i*math.pi/4,62*s,15*s,255)
        d.ellipse([cx-17*s,cy-57*s,cx+17*s,cy-23*s],fill=0);folha(d,cx,cy-100*s,-math.pi/2,130*s,30*s,255);folha(d,cx,cy+60*s,math.pi/2,130*s,22*s,255);return m
    for cx,cy in((256,256),(768,768),(256,1280),(768,-256),(1280,256),(-256,768)):im=ImageChops.lighter(im,motivo(cx,cy,.98))
    im=im.filter(ImageFilter.GaussianBlur(1.2));k=np.asarray(im)/255.;f=ruido(n,6,4)
    a=np.array([126,122,92.]);b=np.array([152,146,112.]);y=a*(1-k[...,None])+b*k[...,None];y*=(.86+.24*f[...,None]);
    fi=np.random.default_rng(2).normal(0,3,(n,n,1));Image.fromarray(np.clip(y+fi,0,255).astype('uint8')).save(D+'/papel.png')
def renda():
    n=1024;im=Image.new('L',(n,n),0);d=ImageDraw.Draw(im)
    for i in range(0,n+1,16):d.line([(i,0),(i,n)],fill=120,width=3);d.line([(0,i),(n,i)],fill=120,width=3)
    for cx in(256,768):
        for cy in(200,560,920):
            for k in range(10):folha(d,cx,cy,k*math.pi/5,92,20,255)
            d.ellipse([cx-26,cy-26,cx+26,cy+26],fill=90);d.ellipse([cx-112,cy-112,cx+112,cy+112],outline=235,width=7)
            for k in range(20):a=k*math.pi/10;d.ellipse([cx+126*math.cos(a)-13,cy+126*math.sin(a)-13,cx+126*math.cos(a)+13,cy+126*math.sin(a)+13],outline=230,width=5)
    im.filter(ImageFilter.GaussianBlur(.8)).save(D+'/renda.png')
def tapete():
    n=1024;im=Image.new('RGB',(n,int(n*.7)),(92,26,22));d=ImageDraw.Draw(im);h=im.height
    for m,c,w in((16,(28,30,46),14),(40,(168,132,80),6),(56,(60,20,20),40),(104,(168,132,80),5),(116,(26,34,52),10)):d.rectangle([m,m,n-m,h-m],outline=c,width=w)
    for i in range(18):
        for y in(76,h-76):folha(d,70+i*52,y,0,34,9,(186,150,92))
    for i in range(-3,4):
        for j in range(-2,3):
            x=n/2+i*118;y=h/2+j*104;c=[(168,132,80),(30,40,62)][(i+j)%2]
            for k in range(8):folha(d,x,y,k*math.pi/4,42,10,c)
    a=np.asarray(im).astype(float);f=np.asarray(Image.fromarray((ruido(1024,6,9)*255).astype('uint8')).resize((n,h)))/255.;a*=(.65+.5*f[...,None]);a+=np.random.default_rng(5).normal(0,9,a.shape);Image.fromarray(np.clip(a,0,255).astype('uint8')).save(D+'/tapete.png')
def retrato(nome,seed,figs):
    w,h=600,760;f=np.asarray(Image.fromarray((ruido(1024,5,seed)*255).astype('uint8')).resize((w,h)))/255.
    Y,X=np.mgrid[0:h,0:w];g=150+60*np.exp(-(((X-w/2)/260)**2+((Y-h*.42)/300)**2))-40+30*f;im=Image.fromarray(np.clip(g,0,255).astype('uint8'));
    for x,y,s,cab,roupa in figs:
        m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m);d.pieslice([x-150*s,y+70*s,x+150*s,y+560*s],180,360,fill=255);d.rectangle([x-150*s,y+310*s,x+150*s,max(h,y+320*s)],fill=255);im.paste(roupa,mask=m.filter(ImageFilter.GaussianBlur(9)))
        m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m);d.rectangle([x-24*s,y+50*s,x+24*s,y+110*s],fill=255);d.ellipse([x-54*s,y-72*s,x+54*s,y+74*s],fill=255);im.paste(196,mask=m.filter(ImageFilter.GaussianBlur(7)))
        m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m);d.pieslice([x-60*s,y-88*s,x+60*s,y+58*s],178,362,fill=255);im.paste(cab,mask=m.filter(ImageFilter.GaussianBlur(8)))
        m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m)
        for k in(-1,1):d.ellipse([x+k*21*s-9*s,y-8*s,x+k*21*s+9*s,y+4*s],fill=150)
        d.ellipse([x-15*s,y+36*s,x+15*s,y+44*s],fill=110);im.paste(80,mask=m.filter(ImageFilter.GaussianBlur(5)))
    a=np.asarray(im.filter(ImageFilter.GaussianBlur(3))).astype(float)/255;a=a+np.random.default_rng(seed).normal(0,.025,a.shape);a=.12+.8*a;Image.fromarray((np.clip(np.stack([a*1.0,a*.86,a*.66],-1),0,1)*255).astype('uint8')).save(f'{D}/{nome}.png')
def radio():
    n=512;im=Image.new('RGB',(n,n),(70,48,20));d=ImageDraw.Draw(im);d.ellipse([20,20,492,492],fill=(232,190,110))
    for i in range(40):a=math.pi*(.95+i/39*1.1);r0=190 if i%5 else 170;d.line([(256+r0*math.cos(a),256+r0*math.sin(a)),(256+215*math.cos(a),256+215*math.sin(a))],fill=(50,30,14),width=4)
    a=-1.1;d.line([(256,256),(256+200*math.cos(a),256+200*math.sin(a))],fill=(150,30,20),width=7);d.ellipse([236,236,276,276],fill=(60,36,18));im.save(D+'/radio.png')
if __name__=='__main__':
    papel();renda();tapete();radio()
    retrato('r_familia',3,[(170,330,.95,70,60),(420,340,.9,50,120),(245,520,.7,150,190),(380,215,.88,58,82)]);retrato('r_filho',7,[(300,330,1.5,52,70)]);retrato('r_casal',11,[(210,300,1.15,60,50),(400,330,1.05,48,205)])
