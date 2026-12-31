# trilha, ruídos de cena e voz do teste. tudo sintetizado aqui, menos piano e violoncelo (gravações reais, CC BY 3.0)
import numpy as np,wave,subprocess,glob,os
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly,sosfiltfilt
SR=48000;FIM=53.2;mv=lambda t:t+.1*(t>=8.7)+1.0*(t>=40.9);NN=int(SR*FIM);R=np.random.default_rng(39);T=np.arange(NN)/SR;PI=np.pi
CORTES=dict(s1=0,s2=3.6,s3=9.,s4=12.,s5=19.1,s6=27.1,s6b=31.3,s7=35.1,s8=42.1,tit=47.6)
def filt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(o,hi,'lp',fs=SR,output='sos'),x)
    return x
class Pista:
    def __init__(s):s.b=np.zeros((2,NN))
    def poe(s,x,t,g=1.,pan=0.,ab=False):
        i=int((t if ab else mv(t))*SR);x=np.asarray(x)
        if i<0:x=x[...,-i:];i=0
        n=min(x.shape[-1],NN-i)
        if n<=0:return
        a=(pan+1)*PI/4;L,Rr=(x[0],x[1]) if x.ndim==2 else (x,x);s.b[0,i:i+n]+=L[:n]*g*np.cos(a)*1.414;s.b[1,i:i+n]+=Rr[:n]*g*np.sin(a)*1.414
def env(*p):a,b=zip(*p);return np.interp(T,[min(FIM,mv(x)) for x in a],b)
def ruido(n):return R.standard_normal(n)
def ir(rt,damp=3800,pre=.02):
    n=int(rt*1.3*SR);t=np.arange(n)/SR;o=[]
    for _ in(0,1):
        x=ruido(n);lo=filt(x,None,500)*np.exp(-6.9*t/rt)*1.6;me=filt(x,500,2200)*np.exp(-6.9*t/(rt*.8));al=filt(x,2200,damp*2)*np.exp(-6.9*t/(rt*.42));y=np.concatenate([np.zeros(int(pre*SR)),(lo+me+al)*np.minimum(1,t/.012)]);o.append(y/np.sqrt((y**2).sum()))
    return np.array(o)
def reverb(b,h):return np.array([fftconvolve(b[c],h[c])[:NN] for c in(0,1)])
SALA,CATED=ir(.45,5000,.006),ir(3.4,3000,.03)
# ---------- instrumentos reais
def ler(f):
    p=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(p,np.float32).astype(float)
NOT={'C':0,'Cs':1,'D':2,'Ds':3,'E':4,'F':5,'Fs':6,'G':7,'Gs':8,'A':9,'As':10,'B':11}
def midi(n):return NOT[n[:-1].replace('#','s')]+12*(int(n[-1])+1)
PIA={midi(os.path.basename(f).split('v')[0]):f for f in glob.glob('/tmp/npm/audio-samples*/package/audio/*.mp3')};CEL={midi(os.path.basename(f)[:-4]):f for f in glob.glob('/tmp/npm/tonejs*/package/*.wav') if ' ' not in f};_c={}
def nota(banco,n):
    m=midi(n);k=min(banco,key=lambda q:abs(q-m));key=(id(banco),k)
    if key not in _c:
        x=ler(banco[k]);i=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,i-200):];_c[key]=x/np.abs(x).max()
    x=_c[key];r=2**((m-k)/12);return np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x)
def piano(n,g=1.,dur=6.):
    x=nota(PIA,n)[:int(dur*SR)].copy();x=filt(x,None,2600,1);x[-int(.8*SR):]*=np.linspace(1,0,int(.8*SR))**1.5;return x*g   # feltro: abafado
def cello(n,dur,g=1.,at=.5,sol=.9):
    """três arcos juntos, cada um de uma gravação vizinha, com afinação e tempo levemente diferentes, mais o ar do arco"""
    m=midi(n);L=int(dur*SR);t=np.arange(L)/SR;o=np.zeros(L);viz=sorted(CEL,key=lambda q:abs(q-m))[:3]
    for q,k in enumerate(viz):
        x=ler_nota(k);a,b=int(.30*SR),int(min(len(x)/SR-.45,1.95)*SR);mi=x[a:b];mi=mi/np.sqrt((mi**2).mean())*.2;r=2**((m-k+R.normal(0,.045))/12);mi=np.interp(np.arange(0,len(mi)-1,r),np.arange(len(mi)),mi);W=len(mi);w=np.sin(np.linspace(0,PI,W));y=np.zeros(L+W);i=-int(R.uniform(.2,.6)*W)
        while i<L:
            e=max(0,-i);y[i+e:i+W]+=(mi*w)[e:]*R.uniform(.85,1.1);i+=int(W*R.uniform(.44,.52))
        o+=y[:L]*(1,.62,.45)[q]*(.86+.14*np.sin(2*PI*R.uniform(.12,.3)*t+R.random()*6))
    ar=filt(R.standard_normal(L),1300,3600)*.012*(.5+.5*np.abs(np.sin(2*PI*.45*t+R.random()*6)));o=filt(o*.62,None,2900,1)+ar
    return o*np.minimum(1,t/at)**1.3*np.minimum(1,(dur-t)/sol).clip(0)**1.2*g
def ler_nota(k):
    if ('c',k) not in _c:
        x=ler(CEL[k]);i=np.argmax(np.abs(x)>.02*np.abs(x).max());_c[('c',k)]=x[max(0,i-200):]/np.abs(x).max()
    return _c[('c',k)]
def cello_antigo(n,dur,g=1.,at=.5,sol=.9):
    """sustenta a nota real emendando trechos do meio, com transição suave"""
    x=nota(CEL,n);a,b=int(.35*SR),int(min(len(x)/SR-.5,1.9)*SR);mi=x[a:b];mi=mi/np.sqrt((mi**2).mean())*.2;L=int(dur*SR);o=np.zeros(L+len(mi));h=len(mi)//2;w=np.sin(np.linspace(0,PI,len(mi)))**1;i=-h//2;k=0
    while i<L:
        s=mi if k%2==0 else mi[::-1];q=max(0,-i);o[i+q:i+len(mi)]+=(s*w)[q:];i+=h;k+=1
    o=o[:L];t=np.arange(L)/SR;return o*np.minimum(1,t/at)**1.3*np.minimum(1,(dur-t)/sol).clip(0)**1.2*g
# ---------- ruídos de cena
def modos(fs,ds,gs,n=.5):
    t=np.arange(int(n*SR))/SR;return sum(g*np.sin(2*PI*f*t+R.random()*6)*np.exp(-t/d) for f,d,g in zip(fs,ds,gs))
def tique(alto):
    f=1.0 if alto else .86;x=modos([2150*f,3420*f,5100*f,640*f],[.010,.007,.004,.016],[.6,.45,.3,.35],.12);x[:60]+=ruido(60)*.25*np.linspace(1,0,60);return x
def talher():
    k=R.uniform(.88,1.15);x=modos([2280*k,3910*k,5470*k,7730*k,10100*k],[.11,.075,.05,.03,.02],[.5,.42,.3,.2,.12],.5);x[:90]+=ruido(90)*.35*np.linspace(1,0,90);return x
def copo():k=R.uniform(.9,1.2);return modos([3150*k,6480*k,9700*k],[.05,.03,.018],[.5,.35,.2],.25)
def passo(forte=1.,abafa=1000):
    t=np.arange(int(.5*SR))/SR;x=np.sin(2*PI*(82+60*np.exp(-t/.018))*t)*np.exp(-t/.055)*1.1+np.sin(2*PI*171*t)*np.exp(-t/.035)*.5;c=ruido(len(t))*np.exp(-t/.007);x+=filt(c,500,3500)*.9;d=int(.085*SR);x[d:]+=(filt(c,300,1800)*.45)[:-d];return filt(x,None,abafa,1)*forte
def ranger(dur,f0,f1,res=(430,870,1390,2250),seed=1):
    q=np.random.default_rng(seed);n=int(dur*SR);t=np.arange(n)/SR;f=f0+(f1-f0)*np.sin(PI*t/dur)**1.5+6*np.interp(t,np.linspace(0,dur,12),q.standard_normal(12));ph=np.cumsum(f)/SR;im=np.diff(np.floor(ph),prepend=0)*(1+.5*q.standard_normal(n));y=sum(sosfilt(butter(2,[r*.94,r*1.06],'bp',fs=SR,output='sos'),im)*g for r,g in zip(res,(1,.9,.6,.35)));a=np.interp(t,np.linspace(0,dur,9),np.concatenate([[0],.35+.65*q.random(7),[0]]));return y/np.abs(y).max()*a
amb,sec,mus,voz,cor=Pista(),Pista(),Pista(),Pista(),Pista();CORR=ir(1.25,2600,.012)
# chuva na janela (noite), ar da sala, vento no campo
def chuva():
    b=np.array([filt(ruido(NN),900,7000)*.6+filt(ruido(NN),250,900)*.5 for _ in(0,1)]);b*=1+.18*np.interp(T,np.linspace(0,FIM,60),R.standard_normal(60));g=np.zeros((2,NN))
    for _ in range(int(FIM*26)):
        i=R.integers(0,NN-3000);k=R.uniform(700,2600);t=np.arange(1400)/SR;d=np.sin(2*PI*k*t)*np.exp(-t/.004)*R.random()**2;p=R.random();g[0,i:i+1400]+=d*p;g[1,i:i+1400]+=d*(1-p)
    return b*.045+g*.10
CH=chuva();amb.b+=CH*env((0,0),(.8,1),(8.9,1),(11.88,1.4),(11.9,0),(40.6,0),(41.4,.75),(45.4,.75),(48.6,0),(FIM,0))
amb.b+=np.array([filt(ruido(NN),40,320) for _ in(0,1)])*.012*env((0,0),(.5,1),(46.5,1),(48,0),(FIM,0))
w=np.array([ruido(NN) for _ in(0,1)]);v1=np.array([filt(x,180,620) for x in w]);v2=np.array([filt(x,600,1500) for x in w]);m1=np.interp(T,np.linspace(0,FIM,90),R.random(90))
amb.b+=(v1*(.6+.8*m1)*.075+v2*m1**2*.045)*env((18.6,0),(20.2,1),(25,1.35),(26.96,1.6),(27.0,0),(FIM,0))
# relógio: vivo no começo, para no abalo, volta sozinho
for i in range(9):sec.poe(tique(i%2==0),.35+i*.85,.10,-.45)
for i in range(8):sec.poe(tique(i%2==0),12.25+i*.85,.17,-.45)
for i in range(7):sec.poe(tique(i%2==0),41.2+i*.85,.075,-.45)
# talheres da família: quatro pessoas à mesa; depois três; no fim, quatro
for t,p,g in((.75,-.7,.10),(1.75,.3,.07),(2.35,.75,.09),(3.25,-.35,.07),(4.65,-.7,.08),(5.2,.35,.09),(5.65,.7,.06),(6.9,-.3,.06)):sec.poe(talher(),t,g,p);sec.poe(talher(),t+.07,g*.45,p)
sec.poe(talher(),15.95,.12,-.7)
for t,p,g in((41.7,-.6,.07),(42.35,.35,.08),(43.1,.7,.07),(43.75,-.3,.06),(44.6,.38,.08),(45.35,-.65,.06)):sec.poe(talher(),t,g,p);sec.poe(talher(),t+.08,g*.4,p)
# o abalo: explosões longe, copos tremendo, sirene
def estrondo(d=3.):
    t=np.arange(int(d*SR))/SR;x=np.cumsum(ruido(len(t)));x=filt(x-x.mean(),24,150);x/=np.abs(x).max();e=np.minimum(1,t/.03)*np.exp(-t/.75);y=np.tanh(x*e*3.2);return filt(y,28,420)+.5*np.sin(2*PI*46*t*(1-.05*t))*np.exp(-t/.5)
AB=((7.75,.42),(9.0,.62),(10.55,.80))
for t,g in AB:mus.poe(estrondo(),t,g*.45,-.2,True);sec.poe(estrondo(),t,g*.6,.1,True)
for _ in range(240):
    t=7.8+R.random()*4.1;k=min(t-q for q,_ in AB if t>=q);g=np.exp(-k/.5)
    if R.random()<g:sec.poe(copo() if R.random()<.7 else talher(),t,.055*g*R.uniform(.4,1),R.uniform(-.7,.7),True)
f=230+210*(.5-.5*np.cos(2*PI*(T-8.05)/5.4));ph=2*PI*np.cumsum(f)/SR;sir=filt(np.tanh(1.6*np.sin(ph))+.35*np.sin(2*ph)+.2*np.sin(3*ph+.5),250,1300)*env((8.05,0),(9.4,.6),(11.88,1),(11.9,0),(FIM,0));mus.b+=np.array([sir*.044,sir*.056])
# passos no corredor (atrás da porta), maçaneta, trinco, dobradiça
for t,g in((27.95,.10),(28.55,.16),(29.15,.24),(29.78,.36),(30.35,.46)):cor.poe(passo(1,650+900*g),t,g,.35-.5*g);cor.poe(ranger(.28,30,70,(300,620,900,1300),int(t*10)),t+.12,g*.10,.3)
def metal(k=1.,d=1.):return modos([870*k,1730*k,2610*k,4230*k,6100*k],[.03*d,.022*d,.016*d,.010*d,.006*d],[.5,.5,.4,.3,.2],.25)
for t,g in((32.52,.07),(32.60,.10),(32.71,.06),(32.80,.12),(33.05,.05),(33.30,.07),(33.55,.06)):cor.poe(metal(R.uniform(.9,1.15)),t,g*.6,.2)
cor.poe(ranger(1.0,46,120,(1250,2100,3300,4700),7),32.85,.035,.2);cor.poe(metal(.72,1.6),33.9,.20,.2);cor.poe(passo(1,900),33.905,.20,.2);cor.poe(metal(1.1),33.96,.14,.2)
cor.poe(ranger(2.35,16,64,seed=5),35.25,.17,.25);cor.poe(passo(1,2600),38.25,.30,.2);cor.poe(passo(1,2600),39.05,.26,.12)
# o chapéu acaba de ser posto no encosto: pano na madeira
q=np.arange(int(.4*SR))/SR;h=filt(ruido(len(q))*(np.exp(-q/.018)+.35*np.exp(-((q-.09)/.05)**2)),160,1500)*.8+np.sin(2*PI*128*q)*np.exp(-q/.03)*.8;sec.poe(h,41.02,.17,.2);sec.poe(h[:int(.2*SR)],41.52,.05,.2)
# ---------- música: quatro notas, uma para cada prato. na perda, a quarta não vem
Q=['B3','D4','F#4','A4']
for n,t in zip(Q,(.5,1.95,3.45,4.95)):mus.poe(piano(n),t,.26,-.1);mus.poe(piano(n[:-1]+str(int(n[-1])-1)),t+.01,.07,-.2)
for n,d,t,g in(('B2',7.6,.2,.07),('F#3',6.,1.9,.05)):mus.poe(cello(n,d,at=2.5,sol=1.),t,g,-.3)
for n,g in(('B2',.16),('C3',.13),('F#2',.17),('F3',.07)):   # agrupamento que cresce no abalo, com arcada nervosa
    x=cello(n,4.25,at=3.4,sol=.04);t=np.arange(len(x))/SR;mus.poe(x*(.72+.28*np.sin(2*PI*9.5*t+R.random()*6)),7.77,g*.8,R.uniform(-.5,.5),True)
for n,t in zip(Q[:3],(12.35,13.55,16.02)):mus.poe(piano(n),t,.20,-.1)
mus.poe(cello('B4',6.4,at=2.8,sol=1.5),12.6,.018,.4)
# o campo: acorde que abre devagar e é cortado
for n,t,g,p in(('E2',18.9,.15,-.2),('B2',19.2,.13,.2),('G3',20.2,.09,-.4),('E3',19.8,.10,.4),('B3',21.6,.08,-.5),('D4',22.6,.075,.5),('F#4',23.7,.07,-.3),('B4',24.4,.045,.3),('E4',24.2,.06,.1)):mus.poe(cello(n,27.02-t,at=2.2,sol=.05),t,g*.85,p)
for n,t,d in(('G3',19.6,1.5),('F#3',21.2,1.4),('E3',22.7,1.6),('B3',24.2,2.8)):mus.poe(cello(n,d,at=.25,sol=.5),t,.115,.05)
mus.poe(estrondo(4),24.15,.22)
# espera: grave quase parado, coração
for i,t in enumerate(np.arange(27.9,34.6,1.02)):
    q=np.arange(int(.35*SR))/SR;b=np.sin(2*PI*(52+26*np.exp(-q/.03))*q)*np.exp(-q/.08);b=np.tanh(2.2*b);mus.poe(filt(b,35,260),t,.085+.013*i,0);mus.poe(filt(b,35,260),t+.26,.055+.009*i,0)
mus.poe(cello('F#2',7.7,at=4,sol=.5),27.4,.085,0);mus.poe(cello('C3',6.6,at=4,sol=.4),28.5,.045,.3)
# a porta abre: maior
for n,t,d,g,p in(('G2',34.9,7.7,.17,-.2),('D3',35.1,7.5,.14,.25),('B3',35.6,7.,.10,-.4),('F#4',36.4,6.2,.075,.4),('A4',37.6,5.,.05,-.2),('D2',41.0,6.6,.15,0),('A2',41.,6.4,.12,.2),('F#3',41.1,6.2,.09,-.35),('D4',41.4,5.8,.07,.35)):mus.poe(cello(n,d,at=1.5,sol=1.6),t,g,p)
for n,t,d in(('D3',35.5,.95),('F#3',36.35,.95),('A3',37.2,1.2),('D4',38.3,1.7),('C#4',39.9,.8),('A3',40.6,.9),('B3',40.88,1.5)):mus.poe(cello(n,d,at=.18,sol=.45),t,.17,.05)
for n,t in(('D3',35.4),('A3',35.95),('D4',36.5),('F#4',37.05),('A4',37.9)):mus.poe(piano(n),t,.13,-.15)
for n,t in zip(['D4','F#4','A4','D5'],(41.25,42.5,43.75,45.0)):mus.poe(piano(n),t,.27,-.1);mus.poe(piano(n[:-1]+str(int(n[-1])-1)),t+.01,.09,-.2)
for n,g in(('D2',.42),('D3',.2),('A3',.10)):mus.poe(piano(n,1,8.),46.55,g,0)
mus.poe(estrondo(4.5),46.5,.26);mus.poe(cello('D3',4.6,at=1.,sol=3.),46.6,.05,0)
# ---------- voz: cada frase no seu lugar
w=wave.open('som/voz.bin');vz=np.frombuffer(w.readframes(-1),np.int16)/32768;vz=resample_poly(vz,2,1)
FR=[('Quatro pratos.',19.40,20.50,1.0),('Toda noite...',20.88,21.85,2.45),('quatro pratos.',22.28,23.40,3.6),('Até setembro de 1939.',24.48,27.15,5.05),('Depois disso,',27.92,28.85,12.85),('ela continuou colocando os quatro.',29.12,30.9,13.95),('Só que um...',31.28,32.1,16.45),('ficava limpo.',32.58,33.55,17.6),('Esta família é inventada.',34.83,36.3,19.95),('A cadeira vazia, não.',36.73,38.3,22.05),('Foram mais de sessenta milhões.',39.12,41.2,24.25),('Agora escuta.',41.93,43.45,27.35),('Os passos no corredor.',44.08,45.55,29.35),('A mão na porta.',46.18,47.5,31.65),('E se ele...',48.33,49.3,37.2),('nunca tivesse ido embora?',49.63,51.0,38.45)]
for _,a,b,t in FR:
    x=vz[int(a*SR):int(b*SR)].copy();k=int(.02*SR);x[:k]*=np.linspace(0,1,k);x[-k*3:]*=np.linspace(1,0,k*3);voz.poe(x,t)
v=voz.b[0]/1.414/np.cos(PI/4);v=filt(v,80,o=3);v=v-.30*filt(filt(v,150,None,1),None,320,1)+.20*filt(v,4200,None,1)
e=np.sqrt(filt(v**2,None,12,1).clip(1e-9));lim=.045;v=v*np.where(e>lim,(e/lim)**-.5,1.);v=np.tanh(v*2.2)/2.2;v*=.20/np.sqrt((v[np.abs(v)>.02]**2).mean());V2=np.array([v,v])
duck=1-.34*np.clip(filt((np.abs(v)>.02).astype(float),None,2.2,1),0,1)
# ---------- mistura
M=mus.b*.62+reverb(mus.b,CATED)*.55;S=sec.b*.85+reverb(sec.b,SALA)*.55+reverb(sec.b,CATED)*.07+cor.b*.36+reverb(cor.b,SALA)*.42+reverb(cor.b,CORR)*.68;Vv=V2*.92+reverb(V2,SALA)*.17+reverb(V2,CATED)*.03
corte=env((0,1),(26.98,1),(27.0,.16),(27.6,1),(FIM,1))   # silêncio seco depois do campo
mix=(M*duck*corte*1.0+S*1.05+amb.b*duck)+Vv;mix*=np.interp(T,(0,.25,51.2,53,FIM),(0,1,1,0,0))
os.makedirs('som',exist_ok=True)
def grava(f,x):
    x=np.clip(x,-1,1);w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x.T*32767).astype('<i2').tobytes());w.close()
pk=np.abs(mix).max();print('pico',pk);grava('som/mix0.wav',mix/pk*.9)
for n,x in(('voz',Vv),('musica',M*duck*corte),('cena',S*1.05),('amb',amb.b*duck)):print(n,'%.1f dB'%(20*np.log10(np.sqrt((x**2).mean())+1e-9)))
import re
def lufs(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=peak=true:framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr;return [float(re.findall(k+r':\s+(-?[\d.]+)',o)[-1]) for k in('I','LRA','Peak')]
L0=lufs('som/mix0.wav');gn=-15.5-L0[0];subprocess.run(['ffmpeg','-y','-v','error','-i','som/mix0.wav','-af',f'volume={gn:.2f}dB,alimiter=limit=0.84:attack=4:release=120:level=0','-ar','48000','som/mix.wav'],check=True);print('ganho %.1f'%gn,'final I/LRA/pico',lufs('som/mix.wav'))
for a,b in((0,3.6),(3.6,7.7),(7.7,12),(12,19.1),(19.1,27.1),(27.1,31.3),(31.3,35.1),(35.1,42.1),(42.1,47.6),(47.6,52)):
    q=slice(int(a*SR),int(b*SR));print('%5.1f-%4.1f '%(a,b),' '.join('%s %.0f'%(n,20*np.log10(np.sqrt((x[:,q]**2).mean())+1e-6)) for n,x in(('voz',Vv),('mus',M*duck*corte),('cena',S),('amb',amb.b*duck))))
