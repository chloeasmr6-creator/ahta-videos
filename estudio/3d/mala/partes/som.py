# trilha e efeitos do Desafio 6 (mala) -> mix.wav (48 kHz)
import json,wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=42.5;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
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
BPM=118;bt=60/BPM
def sino(n,d=.5):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.5*np.sin(2*np.pi*p*2.76*q)*np.exp(-q*14)+.22*np.sin(2*np.pi*p*5.4*q)*np.exp(-q*28))*np.exp(-q*8)*np.minimum(1,q/.002)
def guizo():q=T(.09);return banda(len(q),5500,12000)*np.exp(-q*45)
ACO=[(50,[62,66,69,73]),(47,[59,62,66,69]),(52,[59,62,67,71]),(57,[61,64,67,71]),(50,[62,66,69,73]),(54,[61,64,66,69]),(55,[59,62,66,71]),(57,[61,64,67,71])]
MEL=[78,None,81,None, 78,76,None,74, 76,None,79,None, 76,None,73,None, 74,None,78,81, 85,None,81,None, 83,None,79,78, 76,None,None,73]
def shaker(k=1):q=T(.07);return banda(len(q),6000,14000)*np.sin(np.pi*np.minimum(1,q/.07))**2*k
def aro():q=T(.06);return(np.sin(2*np.pi*1750*q)+.6*np.sin(2*np.pi*2600*q))*np.exp(-q*90)
CLAVE=(0,3,6,10,13);VIOL=(0,3,5,8,11,14)
def groove(a,z,modo='festa',g=1,tom=0):
    k=0;x=a;st=bt/4
    while x<z-.02:
        c=(k//8)%8;b,ch=ACO[c];m=k%16;cheio=modo=='festa'
        if m in(0,8):add(mus,x,bumbo(),(.42 if cheio else .22)*g)
        if m in(7,15) and cheio:add(mus,x,bumbo(.6),.24*g)
        add(mus,x,shaker(),(.075 if k%4==2 else .035)*g)
        if m in CLAVE and cheio:add(mus,x,aro(),.055*g)
        if k%8==0:add(mus,x,baixo(b-12+tom,.3),.20*g)
        if k%8==6:add(mus,x,baixo(b-5+tom,.14),.14*g)
        if m in VIOL:
            for n in ch:add(mus,x,pluc(n+tom,.32,11),.030*g)
        if k%2==0:
            n=MEL[(k//2)%32]
            if n:add(mus,x,pluc(n+tom+(0 if cheio else -12),.45,7),(.075 if cheio else .05)*g)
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
def papaga(a,g=.10):
    for d,l,p in((0,.13,1.0),(.17,.2,1.25)):
        q=T(l);k=620*p*(1+.5*np.sin(np.pi*q/l));y=ss.sawtooth(2*np.pi*np.cumsum(k*(1+.06*np.sin(2*np.pi*70*q)))/SR);y=ss.lfilter(*ss.butter(2,[900/(SR/2),4200/(SR/2)],'band'),y);add(fx,a+d,y*np.sin(np.pi*q/l)**.6,g*2)
def resposta(a):
    whoosh(a+.12,.45,.26);baque(a+.03,.6,58)
    for i,k in enumerate((74,78,81,86)):add(fx,a+.08+i*.055,sino(k,1.0),.12)
    brilha(a+.3,.045,86,6,.05)
def bipe(a,f=1200,g=.10):q=T(.12);add(fx,a,np.sin(2*np.pi*f*q)*np.minimum(1,q/.005)*np.minimum(1,(.12-q)/.02),g)
for F in FASES:
    n=F['n'];tom=[0,2,-2,0,3][n-1];fim=F['p'] if n==5 else F['b'];cp=F['c']
    groove(F['a'],cp-.05,'festa',[.9,1,1,.85,1.05][n-1],tom);groove(F['r']+.05,F['b'],'festa',.95,tom)
    suspense(cp-.1,F['r'])
    for i in range(3):baque(cp+i*.45,.45,54+6*i);tique(cp+i*.45+.225,1500,.1)
    sobe(F['r']-.45,F['r']-.02,.05);resposta(F['r'])
    if n>1:whoosh(F['a']+.02,.35,.22);esteira(F['a']-.05,F['a']+.4,.09)
    if n in(2,3,5):abre(F['ab'])
    if n!=4:fecho(F['f']+.24)
    if n<4:abre(F['v'])
boing(4.72,.13,260);boing(11.53,.12,240);boing(12.15,.12,300);pop(18.72,.22,520)
for i in range(4):
    a=20.75+i*.85;bipe(a+.02,1180+90*i);add(fx,a,np.sin(2*np.pi*110*T(.8))*np.minimum(1,T(.8)/.05)*np.minimum(1,(.8-T(.8))/.05),.035);whoosh(a+.75,.2,.10)
whoosh(27.3,.5,.16);ding(27.62,88,.1);whoosh(31.0,.4,.25)
for i in range(3):pop(31.97+i*.14,.2,360+70*i)
papaga(34.56+.62,.09);papaga(36.62,.07)
for a in(35.55,36.05,36.6):whoosh(a+.03,.25,.2);ding(a+.14,84,.07)
groove(37.2,42.0,'festa',.8);esteira(37.2,38.2,.08);esteira(39.15,42.0,.035)
for i in range(5):pop(38.0+i*.12,.13,420+60*i)
for i in range(6):add(fx,40.6+i*.11,pluc(78+[0,6,3,9,5,11][i],.25,12),.05)
whoosh(42.05,.3,.25);fecho(42.2,.8);papaga(42.24,.05)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','../mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,5.8),(5.8,13),(13,19.8),(19.8,28.2),(28.2,37.2),(37.2,42.5)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
