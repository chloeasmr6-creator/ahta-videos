# trilha e efeitos do Desafio 7 (neon) -> mix.wav (48 kHz)
import json,wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=40.9;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
rg=np.random.default_rng(9);t=np.arange(N)/SR;mus=np.zeros(N);fx=np.zeros(N)
f=lambda n:440*2**((n-69)/12)
def add(b,a,x,g=1):
    i=int(a*SR)
    if i>=N:return
    if i<0:x=x[-i:];i=0
    x=x[:N-i];b[i:i+len(x)]+=x*g
def T(d):return np.arange(int(d*SR))/SR
def banda(n,a,z):
    X=np.fft.rfft(rg.standard_normal(n));F=np.fft.rfftfreq(n,1/SR);X*=(F>a)*(F<z);y=np.fft.irfft(X,n);return y/np.abs(y).max()
def bumbo(k=1):q=T(.28);return np.sin(2*np.pi*(48*q+16*(1-np.exp(-q*32))/1.0*.35))*np.exp(-q*13)*k
def palma():
    q=T(.18);y=banda(len(q),900,6000);e=sum(np.exp(-np.maximum(q-a,0)*70)*(q>=a) for a in(0,.012,.025))*.4+np.exp(-q*24)*.6;return y*e
def chim(d=.045):q=T(d);return banda(len(q),7000,16000)*np.exp(-q*95)
def pluc(n,d=.3,k=9):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.45*np.sin(4*np.pi*p*q)*np.exp(-q*9)+.25*np.sin(6*np.pi*p*q)*np.exp(-q*16))*np.exp(-q*k)*np.minimum(1,q/.003)
def baixo(n,d=.22):q=T(d);p=f(n);y=np.sin(2*np.pi*p*q)+.4*np.sin(4*np.pi*p*q)+.15*np.sin(6*np.pi*p*q);return np.tanh(y*1.3)*np.minimum(1,q/.005)*np.minimum(1,(d-q)/.03)
BPM=108;bt=60/BPM
def sino(n,d=.5):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.5*np.sin(2*np.pi*p*2.76*q)*np.exp(-q*14)+.22*np.sin(2*np.pi*p*5.4*q)*np.exp(-q*28))*np.exp(-q*8)*np.minimum(1,q/.002)
def guizo():q=T(.09);return banda(len(q),5500,12000)*np.exp(-q*45)
ACO=[(45,[57,60,64,67]),(41,[57,60,64,65]),(48,[55,60,64,67]),(43,[55,59,62,67])]
MEL=[76,None,None,72, None,74,None,76, 77,None,None,76, None,72,None,69, 79,None,None,76, None,74,None,72, 74,None,71,None, 74,None,79,None]
def serra(n,d=.2,c=1400):
    q=T(d);p=f(n);y=ss.sawtooth(2*np.pi*p*q)+ss.sawtooth(2*np.pi*p*1.006*q);y=ss.lfilter(*ss.butter(2,c/(SR/2)),y);return y*np.minimum(1,q/.004)*np.exp(-q*7)*np.minimum(1,(d-q)/.02)
def caixa():q=T(.22);return(banda(len(q),700,7000)*np.exp(-q*19)+.6*np.sin(2*np.pi*190*q)*np.exp(-q*30))
def groove(a,z,modo='festa',g=1,tom=0):
    """noite de neon: baixo de sintetizador em colcheias, caixa no 2 e no 4, melodia com eco"""
    k=0;x=a;st=bt/4
    while x<z-.02:
        b,ch=ACO[(k//16)%4];m=k%16
        if m%4==0:add(mus,x,bumbo(),.40*g)
        if m in(4,12):add(mus,x,caixa(),.13*g)
        if k%4==2:add(mus,x,chim(.06),.075*g)
        elif k%2==1:add(mus,x,chim(.03),.03*g)
        if k%2==0:add(mus,x,serra(b-12+tom+(12 if m in(6,14) else 0),.24,700),.085*g)
        if m in(0,6,10):
            for n in ch:add(mus,x,serra(n+tom,.34,1900),.016*g)
        if k%2==0:
            n=MEL[(k//2)%32]
            if n:
                for e,w in((0,1),(st*3,.42),(st*6,.18)):add(mus,x+e,pluc(n+tom,.5,6),.065*g*w)
        x+=st;k+=1
def whoosh(a,d=.35,g=.22,sobe=1):
    n=int(d*SR);y=banda(n,300,7000)*np.sin(np.linspace(0,np.pi,n))**2;y=ss.lfilter(*ss.butter(1,[500/(SR/2),5000/(SR/2)],'band'),y);add(fx,a-d*.55,y,g*2)
def baque(a,g=.6,p=62):q=T(.5);add(fx,a,np.sin(2*np.pi*(p*q+18*(1-np.exp(-q*28))*.5))*np.exp(-q*8.5)+banda(len(q),150,3500)*np.exp(-q*38)*.5,g)
def pop(a,g=.25,p=420):q=T(.12);add(fx,a,np.sin(2*np.pi*(p*q+p*6*q*q))*np.exp(-q*30),g)
def ding(a,n=84,g=.12):add(fx,a,pluc(n,1.1,4.5),g);add(fx,a+.07,pluc(n+7,1.0,5),g*.8)
def boing(a,g=.2,p=170):q=T(.55);add(fx,a,np.sin(2*np.pi*np.cumsum(p*(1+.55*np.sin(2*np.pi*13*q)*np.exp(-q*5)))/SR)*np.exp(-q*6),g)
def sobe(a,z,g=.10,p0=180,p1=900):q=T(z-a);u=q/(z-a);add(fx,a,np.sin(2*np.pi*np.cumsum(p0*(p1/p0)**u)/SR)*u**1.5+.5*banda(len(q),500,6000)*u**2.5,g)
def tique(a,p=1900,g=.16):q=T(.05);add(fx,a,np.sin(2*np.pi*p*q)*np.exp(-q*110),g)
def coracao(a,g=.5):
    for d,k in((0,1),(.17,.7)):q=T(.22);add(fx,a+d,np.sin(2*np.pi*(46*q+3*np.exp(-q*30)))*np.exp(-q*17),g*k)
def brilha(a,g=.06,n0=79,n=7,p=.06):
    for i in range(n):add(fx,a+i*p,pluc(n0+[0,4,7,12,16,19,24][i%7],.7,6),g)
def apito_vapor(a,z,g=.07):q=T(z-a);u=q/(z-a);add(fx,a,(banda(len(q),2500,9000)*.6+np.sin(2*np.pi*np.cumsum(1500+900*u)/SR)*.5)*u**1.3*np.minimum(1,(z-a-q)/.05),g)
FASES=json.loads(subprocess.run(['node','-e',"console.log(JSON.stringify(new Function(require('fs').readFileSync('ev.js','utf8')+';return FASES')()))"],capture_output=True,text=True).stdout)
def suspense(a,z):
    d=z-a;q=T(d);add(fx,a,(np.sin(2*np.pi*73.4*q)+.5*np.sin(2*np.pi*110*q)+.3*np.sin(2*np.pi*155.6*q))*np.minimum(1,q/.3)*np.minimum(1,(d-q)/.12),.06)
def esteira(a,z,g=.05):n=int((z-a)*SR);q=np.arange(n)/SR;add(fx,a,banda(n,60,420)*(.7+.3*np.sin(2*np.pi*9*q))*np.minimum(1,q/.1)*np.minimum(1,(z-a-q)/.12),g*2)
def fecho(a,g=.5):baque(a,g,75);tique(a+.03,2600,.16);tique(a+.08,3100,.12)
def abre(a):tique(a-.02,2800,.14);tique(a+.03,3300,.12);whoosh(a+.12,.3,.14);sobe(a,a+.18,.04,240,620)
def resposta(a):
    whoosh(a+.12,.45,.26);baque(a+.03,.6,58)
    for i,k in enumerate((74,78,81,86)):add(fx,a+.08+i*.055,sino(k,1.0),.12)
    brilha(a+.3,.045,86,6,.05)
def bipe(a,f=1200,g=.10):q=T(.12);add(fx,a,np.sin(2*np.pi*f*q)*np.minimum(1,q/.005)*np.minimum(1,(.12-q)/.02),g)
F1,F2,F3,F4,F5=FASES
def liga(a,g=.10):
    """letreiro acende: estalo e zumbido curto"""
    q=T(.30);add(fx,a,(ss.sawtooth(2*np.pi*120*q)*.35+banda(len(q),2500,8000)*(rg.random(len(q)//600+1).repeat(600)[:len(q)]>.5)*.8)*np.exp(-q*11),g)
def gira(a):whoosh(a+.06,.24,.20);tique(a+.16,2400,.10)
def certo(a,n=79):
    add(fx,a+.1,sino(n,.9),.12);add(fx,a+.17,sino(n+7,.9),.09)
def megafone(a):
    q=T(.10);add(fx,a-.06,ss.sawtooth(2*np.pi*310*q)*np.sin(np.pi*q/.1)*.5,.05)
# chuva o vídeo inteiro, mais forte na fase 5
n=int(DUR*SR);add(fx,0,banda(n,1200,9000)*(.8+.2*np.sin(t*1.3)),.035)
ex=np.zeros(n);ex[int(26.3*SR):int(36.0*SR)]=1;ex=ss.lfilter([.0002],[1,-.9998],ex);add(fx,0,banda(n,700,7000)*ex,.05)
for a in rg.uniform(.2,40.5,46):tique(a,rg.uniform(900,2100),.018)
def contagem(c,r):
    suspense(c-.1,r)
    for i in range(3):baque(c+i*.45,.45,54+6*i);tique(c+i*.45+.225,1500,.1)
    sobe(r-.45,r-.02,.05)
groove(0,F1['c']-.05,'festa',.9);contagem(F1['c'],F1['r']);gira(F1['r']);resposta(F1['r']);groove(F1['r']+.05,F1['b'],'festa',.9)
whoosh(F2['a']+.02,.35,.22);groove(F2['a'],F2['b'],'festa',1,2)
for i in range(3):
    a=F2['s']+i*F2['passo'];m=a+F2['mostra']
    if i==0:liga(a)
    for j in range(4):tique(a+.15+j*.25,1500+120*j,.09)
    gira(m);certo(m,77+2*i);pop(m+.02,.2,420)
    if i<2:gira(a+F2['passo']-.16)
whoosh(F3['a']+.02,.35,.22)
for i in range(8):liga(F3['a']+.06+i*.03,.045)
groove(F3['a'],F3['c']-.05,'festa',.9,-2);contagem(F3['c'],F3['r']);resposta(F3['r']);groove(F3['r']+.05,F3['b'],'festa',.95,-2)
whoosh(F4['a']+.02,.35,.22);groove(F4['a'],F4['c']-.05,'festa',.95,3);whoosh(F4['s']+.3,.9,.16);sobe(F4['s']+.2,F4['f'],.03,160,520)
contagem(F4['c'],F4['r']);whoosh(F4['r']+.1,.5,.26);baque(F4['r']+.03,.55,58)
for i in range(3):add(fx,F4['r']+.12+i*.22,sino(76+[0,3,7][i],1.0),.14);pop(F4['r']+.1+i*.22,.2,400+90*i)
brilha(F4['r']+.85,.045,84,6,.05);groove(F4['r']+.05,F4['b'],'festa',.95,3)
baque(F5['a']+.03,.7,46);whoosh(F5['a']+.02,.35,.22);groove(F5['a'],F5['s']-.1,'festa',.75,5);suspense(F5['s']-.1,F5['r'])
for i in range(4):
    a=F5['s']+i*F5['passo'];liga(a,.11);megafone(a+.05);baque(a,.5,52+5*i)
    for j in range(4):add(mus,a+j*F5['passo']/4,bumbo(.6),.22)
    for j in range(3):tique(a+.3+j*.27,1600+150*j,.10)
sobe(F5['r']-.5,F5['r']-.02,.06)
for i in range(4):
    a=F5['r']+i*F5['pr'];gira(a);certo(a,[76,79,83,88][i]);baque(a+.02,.4,60)
groove(F5['r']+.05,37.9,'festa',.95,5);brilha(F5['r']+3*F5['pr']+.25,.05,84,7,.05)
for i in range(5):liga(36.06+i*.07,.05);pop(36.06+i*.07,.13,420+60*i)
boing(37.0,.10,240);groove(37.9,38.72,'festa',.7,0)
baque(38.75,.7,48);tique(38.75,2600,.2);whoosh(38.82,.3,.2);suspense(38.75,39.85)
liga(39.85,.14);baque(39.87,.45,62);groove(39.87,40.9,'festa',.9)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','../mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,4.75),(4.75,12),(12,17.7),(17.7,26.3),(26.3,36),(36,40.9)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
