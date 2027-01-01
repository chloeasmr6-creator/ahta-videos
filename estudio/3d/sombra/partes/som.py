# trilha e efeitos do Desafio 8 (sombra) -> mix.wav (48 kHz)
import json,wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=43.9;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
rg=np.random.default_rng(23);t=np.arange(N)/SR;mus=np.zeros(N);fx=np.zeros(N)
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
BPM=100;bt=60/BPM
def sino(n,d=.5):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.5*np.sin(2*np.pi*p*2.76*q)*np.exp(-q*14)+.22*np.sin(2*np.pi*p*5.4*q)*np.exp(-q*28))*np.exp(-q*8)*np.minimum(1,q/.002)
def guizo():q=T(.09);return banda(len(q),5500,12000)*np.exp(-q*45)
ACO=[(48,[60,64,67,72]),(45,[57,60,64,69]),(41,[57,60,65,69]),(43,[55,59,62,67])]
MEL=[79,None,76,None,72,None,76,79, 81,None,79,None,76,None,None,72, 77,None,76,77,81,None,77,None, 74,None,79,None,77,76,74,None]
def corda(n,d=.9,k=5):
    """violão de verdade: corda puxada (ruído que vai ficando macio)"""
    m=int(SR/f(n));L=int(d*SR);x=rg.uniform(-1,1,m);x=np.convolve(x,[.25,.5,.25],'same');y=np.zeros(L);y[:m]=x
    for i in range(m,L,m):
        p=y[i-m:i];q=.5*(p+np.roll(p,1))*.994;y[i:i+m]=q[:max(0,min(m,L-i))]
    return y*np.exp(-T(d)[:L]*k*.6)*np.minimum(1,(d-T(d)[:L])/.04)
CO={n:corda(n) for n in range(36,92)}
def groove(a,z,modo='festa',g=1,tom=0):
    """roda de fogueira: violão batido, baixo redondo, palmas e assobio"""
    k=0;x=a;st=bt/4
    while x<z-.02:
        b,ch=ACO[(k//16)%4];m=k%16
        if m in(0,8):add(mus,x,bumbo(),.34*g);add(mus,x,baixo(b-12+tom,.34),.17*g)
        if m in(6,14):add(mus,x,baixo(b-5+tom,.2),.11*g)
        if m in(4,12):add(mus,x,palma(),.12*g)
        if k%2==1:add(mus,x,chim(.04),.028*g)
        if m in(0,3,6,8,11,14):
            for i,n in enumerate(ch if m%8 in(0,6) else ch[::-1]):add(mus,x+i*.011,CO[n+tom],.15*g*(1 if m in(0,8) else .7))
        if k%2==0:
            n=MEL[(k//2)%32]
            if n:add(mus,x,sino(n+tom,.5),.045*g);add(mus,x+st*3,sino(n+tom,.5),.014*g)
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
F1,F2,F3,F4,F5=FASES;E1=40.6
def lencolcai(a):whoosh(a+.14,.5,.30,0);q=T(.35);add(fx,a+.18,banda(len(q),200,1800)*np.exp(-q*12),.28);baque(a+.32,.4,58)
def clique(a):tique(a,2300,.2);tique(a+.03,1500,.14)
def ronco(a,d=.9,g=.3):
    q=T(d);p=62+14*np.sin(2*np.pi*1.3*q);y=np.tanh(2.2*ss.sawtooth(2*np.pi*np.cumsum(p)/SR)*(.7+.3*np.sin(2*np.pi*23*q)));y=ss.lfilter(*ss.butter(2,520/(SR/2)),y);add(fx,a,y*np.sin(np.pi*q/d)**.7,g)
# noite no mato: grilos e fogueira
n=int(DUR*SR);gr=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*27*t)>0)*(np.sin(2*np.pi*1.15*t)>.35);add(fx,0,ss.lfilter([.02],[1,-.98],gr),.05);add(fx,0,banda(n,90,500)*(.7+.3*np.sin(2*np.pi*.4*t)),.018)
for a in rg.uniform(0,43.5,120):q=T(.02);add(fx,a,banda(len(q),1200,7000)*np.exp(-q*260),rg.uniform(.02,.06))
def contagem(c,r):
    suspense(c-.1,r)
    for i in range(3):baque(c+i*.45,.45,54+6*i);tique(c+i*.45+.225,1500,.1)
    sobe(r-.45,r-.02,.05)
def fase(F,tom,g=.9):whoosh(F['a']+.02,.35,.2);groove(F['a'],F['c']-.05,'festa',g,tom);contagem(F['c'],F['r']);resposta(F['r']);groove(F['r']+.05,F['b'],'festa',1,tom)
fase(F1,0);lencolcai(F1['r'])
fase(F2,2);lencolcai(F2['r'])
for i in range(4):whoosh(F2['g0']+.5+i*.95,.5,.08)
for i,n in enumerate((52,57,62,67,71,76)):add(fx,F2['r']+.75+i*.03,corda(n,1.0),.22)
fase(F3,5)
for i in range(4):pop(F3['a']+.1+i*.07,.14,420+70*i)
whoosh(F3['r']+.3,.5,.22);add(fx,F3['r']+.5,sino(91,1.0),.12)
whoosh(F4['a']+.02,.35,.2);clique(F4['a']+.08);groove(F4['a']+.1,F4['c']-.05,'festa',.5,-2);suspense(F4['a']+.1,F4['c']);contagem(F4['c'],F4['r']);clique(F4['r']-.04);resposta(F4['r']);lencolcai(F4['r']);ronco(F4['r']+1.15,.7,.16);groove(F4['r']+.05,F4['b'],'festa',1,-2)
baque(F5['a']+.03,.75,46);ronco(F5['a']+.02,1.0,.26);suspense(F5['a'],F5['c'])
for i in range(9):
    a=F5['a']+1.1+i*.5;baque(a,.34,48);tique(a+.25,1200,.07)
contagem(F5['c'],F5['r']);lencolcai(F5['r']);groove(F5['r']+.05,E1,'festa',.95,0)
for i,a in enumerate(F5['nomes']):add(fx,a,sino([79,83,86,88,91][i],1.0),.13);pop(a,.22,400+90*i);baque(a+.01,.3,60)
brilha(F5['nomes'][4]+.25,.05,84,7,.05)
for i in range(5):pop(F5['b']+.05+i*.07,.15,420+60*i)
groove(E1,42.55,'festa',.6,5);boing(41.5,.07,240)
for a in(42.58,42.66,42.72):tique(a,700,.16)
clique(42.8);baque(42.81,.6,48)
for i in range(1,6):pop(42.8+.35+i*.09,.16,520+70*i)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.8*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','../mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,4.4),(4.4,11.3),(11.3,19),(19,27),(27,38.7),(38.7,43.9)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.8*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
