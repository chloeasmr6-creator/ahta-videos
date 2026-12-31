# trilha e efeitos do Desafio 5 (pinguins) -> mix.wav (48 kHz)
import json,wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=44.5;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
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
BPM=126;bt=60/BPM
def sino(n,d=.5):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.5*np.sin(2*np.pi*p*2.76*q)*np.exp(-q*14)+.22*np.sin(2*np.pi*p*5.4*q)*np.exp(-q*28))*np.exp(-q*8)*np.minimum(1,q/.002)
def guizo():q=T(.09);return banda(len(q),5500,12000)*np.exp(-q*45)
ACO=[(48,[60,64,67]),(53,[60,65,69]),(55,[59,62,67]),(48,[60,64,67]),(57,[60,64,69]),(53,[60,65,69]),(55,[59,62,67]),(55,[59,65,67])]
MEL=[79,None,76,79, 81,None,77,None, 79,74,None,71, 72,None,None,76, 76,None,72,76, 77,None,81,None, 79,None,77,74, 71,None,74,None]
def groove(a,z,modo='festa',g=1,tom=0):
    k=0;x=a
    while x<z-.02:
        b,ch=ACO[(k//8)%8];m=k%8;cheio=modo=='festa'
        if m in(0,4):add(mus,x,bumbo(),(.55 if cheio else .3)*g)
        if m in(2,6) and cheio:add(mus,x,palma(),.15*g)
        add(mus,x,guizo(),(.085 if m%2==0 else .045)*g)
        if m in(0,4):add(mus,x,baixo(b-12+tom),.20*g)
        if m in(3,7) and cheio:add(mus,x,baixo(b-5+tom,.12),.13*g)
        if m%2 and cheio:
            for n in ch:add(mus,x,pluc(n+tom,.14,20),.035*g)
        if k%2==0:
            n=MEL[(k//2)%32]
            if n:add(mus,x,sino(n+tom+(0 if cheio else -12)),(.085 if cheio else .06)*g)
        x+=bt/2;k+=1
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
def passo(a,g=.05,p=700):q=T(.05);add(fx,a,banda(len(q),900,5000)*np.exp(-q*90)+.4*np.sin(2*np.pi*p*q)*np.exp(-q*80),g)
def quac(a,p=1,g=.1):
    q=T(.13);k=330*p*(1+.35*np.sin(np.pi*q/.13));y=ss.sawtooth(2*np.pi*np.cumsum(k)/SR);y=ss.lfilter(*ss.butter(2,[700/(SR/2),2600/(SR/2)],'band'),y);add(fx,a,y*np.sin(np.pi*np.minimum(1,q/.13)).clip(0)**.5,g*2)
def suspense(a,z):
    d=z-a;q=T(d);add(fx,a,(np.sin(2*np.pi*65.4*q)+.5*np.sin(2*np.pi*98*q)+.3*np.sin(2*np.pi*138.6*q))*np.minimum(1,q/.3)*np.minimum(1,(d-q)/.12),.06)
def vento(a,z,g=.10):
    n=int((z-a)*SR);y=banda(n,250,1600);q=np.arange(n)/SR;y*=(.6+.4*np.sin(2*np.pi*.7*q))*np.minimum(1,q/.5)*np.minimum(1,(z-a-q)/.4);add(fx,a,y,g*2)
def resposta(a,n):
    whoosh(a+.12,.45,.28);baque(a+.03,.7,58)
    for i,k in enumerate((72,76,79,84)):add(fx,a+.1+i*.055,sino(k,1.0),.13)
    brilha(a+.3,.045,84,6,.05)
    for i in range(min(n,5)):quac(a+.45+i*.13,1+.12*(i%3),.06)
for F in FASES:
    n=F['n'];tom=[0,2,0,-3,4][n-1]
    groove(F['a'],F['c']-.05,'festa',[.9,1,1,.8,1.1][n-1],tom);groove(F['r']+.05,F['b'],'festa',.95,tom)
    suspense(F['c']-.1,F['r'])
    for i in range(3):baque(F['c']+i*.52,.5,52+6*i);tique(F['c']+i*.52+.26,1500,.1)
    sobe(F['r']-.5,F['r']-.02,.05);resposta(F['r'],F['resp'])
    if n>1:whoosh(F['a']+.02,.35,.25)
    for t,d,l,p in F['ev']:
        i=9 if p=='EU' else p;e=d=='e'
        if l:
            for k in range(6):passo(t+(-.62+k*.115 if e else .05+k*.115),.045,600+40*i)
            pop(t+.03,.2,520 if e else 330)
        elif e:pop(t+.02,.24,700);whoosh(t-.1,.4,.1)
        else:boing(t,.13,260);pop(t,.2,300)
        if not e or p=='EU' or n==1:quac(t+(.12 if not e else -.35),.8+.06*i,.07)
vento(21.2,27.7,.10)
groove(39.3,44.5,'leve',1.3);whoosh(37.95,.3,.25);boing(38.05,.14,230);brilha(38.1,.05,84,6,.05);ding(38.45,86,.08)
for a in(39.6,40.0,40.45,40.9):whoosh(a,.4,.12)
pop(40.65,.22,620);pop(41.65,.2,420);pop(41.85,.2,500);sobe(43.2,43.75,.05);baque(43.77,.8,54);add(fx,43.77,banda(int(.35*SR),300,5000)*np.exp(-T(.35)*11),.22);ding(43.9,84,.1);quac(44.2,1.1,.07)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','../mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,6.5),(6.5,13.5),(13.5,21),(21,28.8),(28.8,39.3),(39.3,44.5)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
