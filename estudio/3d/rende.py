import sys,time,base64,os,subprocess
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from foto import *
FPS=30;DUR=10.2;N=int(FPS*DUR); os.makedirs('q',exist_ok=True)
FT='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf'
F=ImageFont.truetype(FT,64);FG=ImageFont.truetype(FT,150)
LEG=[(0,1.0,'Não estava'),(1.0,2.95,'Ela acabou de ser produzida'),(2.95,4.0,'talvez a mil quilômetros'),(4.0,5.2,'da sua casa'),(6.0,7.2,'Vamos fazer esse'),(7.2,8.0,'caminho inteiro'),(8.0,9.7,'da usina até a sua tomada')]
def texto(d,x,y,s,f,cor,b): d.text((x,y),s,font=f,fill=cor,stroke_width=b,stroke_fill=(13,20,36))
def camada(t):
    im=Image.new('RGBA',(1920,1080)); d=ImageDraw.Draw(im); tem=False
    for a,b,s in LEG:
        if a<=t<b:
            w=s.split(); L=sum(len(x)+1 for x in w); u=(t-a)/(b-a)*1.12*L; ac=0; at=len(w)-1
            for i,x in enumerate(w):
                if u<ac+len(x)+1: at=i;break
                ac+=len(x)+1
            tot=d.textlength(s,font=F); x=960-tot/2
            for i,q in enumerate(w): texto(d,x,925,q,F,(255,196,46) if i==at else (255,255,255),9); x+=d.textlength(q+' ',font=F)
            tem=True
    if 3.0<=t<6.0:
        u=min(1,(t-3.0)/1.5); km=int(1000*(1-(1-u)**3)); s=f'{km:,} km'.replace(',','.'); al=min(1,(t-3)/.25,(6-t)/.3); z=Image.new('RGBA',im.size); e=ImageDraw.Draw(z); tw=e.textlength(s,font=FG); texto(e,960-tw/2,95,s,FG,(255,196,46),12); z.putalpha(z.getchannel('A').point(lambda v:int(v*al))); im.alpha_composite(z); tem=True
    return np.array(im) if tem else None
yy,xx=np.mgrid[0:1080,0:1920]; vin=cv2.merge([np.uint8(255*(1-.30*np.clip(((xx-960)/1100)**2+((yy-540)/650)**2,0,1.6)**1.5/2))]*3)
def acaba(a,t):
    b=cv2.resize(a,(480,270),interpolation=cv2.INTER_AREA); b=cv2.subtract(b,(218,218,218,0)); b=cv2.convertScaleAbs(b,alpha=2.2)
    g=cv2.addWeighted(cv2.GaussianBlur(b,(0,0),5),.45,cv2.GaussianBlur(b,(0,0),22),.38,0); a=cv2.add(a,cv2.resize(g,(1920,1080)))
    a=cv2.multiply(a,vin,scale=1/255); c=camada(t)
    if c is not None:
        m=c[...,3]>0; ys=np.where(m.any(1))[0]; y0,y1=ys[0],ys[-1]+1; p=c[y0:y1,:,:3][...,::-1].astype(np.float32); k=c[y0:y1,:,3:].astype(np.float32)/255; a[y0:y1]=(a[y0:y1]*(1-k)+p*k).astype(np.uint8)
    return a
if __name__=='__main__':
    ini=time.time(); parte,de=int(sys.argv[1]),int(sys.argv[2])
    with sync_playwright() as p:
        g=abre(p,1920,8200+parte)
        for n in range(N):
            if n%de!=parte or os.path.exists(f'q/{n:04d}.jpg'): continue
            d=g.evaluate('t=>quadro(t)',n/FPS); a=cv2.imdecode(np.frombuffer(base64.b64decode(d),np.uint8),1); cv2.imwrite(f'q/_{parte}.jpg',acaba(a,n/FPS),[1,95]); os.rename(f'q/_{parte}.jpg',f'q/{n:04d}.jpg')
            if n<6: print(n,round(time.time()-ini,1),flush=True)
    print('fim')
