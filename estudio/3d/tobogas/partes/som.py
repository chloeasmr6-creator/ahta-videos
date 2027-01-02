# trilha e efeitos do Desafio 9 (tobogãs) -> mix.wav (48 kHz)
import json,wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=44.7;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
rg=np.random.default_rng(29);t=np.arange(N)/SR;mus=np.zeros(N);fx=np.zeros(N)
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
BPM=116;bt=60/BPM
def sino(n,d=.5):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.5*np.sin(2*np.pi*p*2.76*q)*np.exp(-q*14)+.22*np.sin(2*np.pi*p*5.4*q)*np.exp(-q*28))*np.exp(-q*8)*np.minimum(1,q/.002)
def guizo():q=T(.09);return banda(len(q),5500,12000)*np.exp(-q*45)
ACO=[(48,[64,67,72,76]),(43,[62,67,71,74]),(45,[64,69,72,76]),(41,[65,69,72,77])]
MEL=[84,None,None,79,None,81,None,79, 83,None,None,79,None,78,79,None, 84,None,None,81,None,84,None,88, 86,None,84,None,81,None,79,None]
def corda(n,d=.9,k=5):
    """violão de verdade: corda puxada (ruído que vai ficando macio)"""
    m=int(SR/f(n));L=int(d*SR);x=rg.uniform(-1,1,m);x=np.convolve(x,[.25,.5,.25],'same');y=np.zeros(L);y[:m]=x
    for i in range(m,L,m):
        p=y[i-m:i];q=.5*(p+np.roll(p,1))*.994;y[i:i+m]=q[:max(0,min(m,L-i))]
    return y*np.exp(-T(d)[:L]*k*.6)*np.minimum(1,(d-T(d)[:L])/.04)
CO={n:corda(n) for n in range(36,96)}
def marimba(n,d=.45):q=T(d);p=f(n);return(np.sin(2*np.pi*p*q)+.35*np.sin(2*np.pi*p*3.93*q)*np.exp(-q*22)+.1*np.sin(2*np.pi*p*9.2*q)*np.exp(-q*50))*np.exp(-q*10)*np.minimum(1,q/.002)
def chocalho():q=T(.07);return banda(len(q),4500,13000)*np.sin(np.pi*np.minimum(1,q/.07))**2
def groove(a,z,modo='festa',g=1,tom=0):
    """verão: ukulele no contratempo, marimba, chocalho, bumbo de praia"""
    k=0;x=a;st=bt/4
    while x<z-.02:
        b,ch=ACO[(k//16)%4];m=k%16
        if m in(0,6,8,14):add(mus,x,bumbo(),(.30 if m in(0,8) else .15)*g)
        if m in(0,3,6,8,11,14):add(mus,x,baixo(b-12+(7 if m in(6,14) else 0)+tom,.24),.15*g)
        if m in(4,12):add(mus,x,palma(),.10*g)
        add(mus,x,chocalho(),(.05 if k%2 else .028)*g)
        if m in(2,3,6,10,11,14):
            for i,n in enumerate(ch if m in(2,10,6) else ch[::-1]):add(mus,x+i*.009,CO[n+tom][:int(.3*SR)]*np.linspace(1,0,int(.3*SR)),.17*g*(1 if m in(2,6,10) else .7))
        n=MEL[(k//2)%32] if k%2==0 else None
        if n:add(mus,x,marimba(n-12+tom),.10*g);add(mus,x,marimba(n+tom,.3),.035*g)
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
F1,F2,F3,F4,F5=FASES;E1=41.6
def splash(a,g=.5,d=.9):
    q=T(d);y=banda(len(q),250,7500)*(np.exp(-q*6.5)*np.minimum(1,q/.012));y+=.5*banda(len(q),90,700)*np.exp(-q*10);add(fx,a,y,g);baque(a,g*.9,52)
    for i in range(12):b=.25+.07*i+rg.uniform(0,.05);p=rg.uniform(500,1400);r=T(.07);add(fx,a+b,np.sin(2*np.pi*(p*r+p*5*r*r))*np.exp(-r*45),g*.16)
def desliza(a,z,g=.16,sobe_=0):
    q=T(z-a);u=q/(z-a);y=banda(len(q),400,5200);y=y*(.65+.35*np.sin(2*np.pi*(9*q+5*q*q)))*np.sin(np.pi*np.clip(u,0,1))**.5;p=(300+700*u) if sobe_ else (950-650*u);add(fx,a,y*.9+.35*np.sin(2*np.pi*np.cumsum(p)/SR)*np.sin(np.pi*u),g)
def quac(a,g=.16,p=900):q=T(.16);add(fx,a,np.tanh(2.5*np.sin(2*np.pi*np.cumsum(p*(1+.5*np.sin(np.pi*q/.16)))/SR))*np.sin(np.pi*q/.16)**.6,g)
def borbulha(a,z,n,g=.1):
    for i in range(n):x=rg.uniform(a,z);p=rg.uniform(260,900);r=T(.09);add(fx,x,np.sin(2*np.pi*(p*r+p*4.5*r*r))*np.sin(np.pi*r/.09),g*rg.uniform(.5,1))
# praia: ondas mansas e gaivotas
n=int(DUR*SR);add(fx,0,banda(n,120,2600)*(.45+.55*np.sin(2*np.pi*.16*t)**2),.022)
for a in(6.8,14.2,22.3,30.6):
    for k in range(3):q=T(.16);add(fx,a+k*.24,np.sin(2*np.pi*np.cumsum(2100-900*q/.16)/SR)*np.sin(np.pi*q/.16),.016)
def contagem(c,r):
    suspense(c-.1,r)
    for i in range(3):baque(c+i*.45,.45,54+6*i);tique(c+i*.45+.225,1500,.1)
    sobe(r-.45,r-.02,.05)
def fase(F,tom,g=.9):whoosh(F['a']+.02,.35,.2);groove(F['a'],F['c']-.05,'festa',g,tom);contagem(F['c'],F['r']);resposta(F['r']);groove(F['r']+.05,F['b'],'festa',1,tom)
fase(F1,0);desliza(F1['r'],F1['s']);splash(F1['s'],.5)
fase(F2,2);quac(F2['a']+.5);quac(F2['a']+2.6,.1);desliza(F2['r'],F2['s'],.16,1);splash(F2['r'],.25,.5);quac(F2['s']+.02,.2,1000);quac(F2['s']+.24,.2,1150)
for i in range(4):pop(F2['a']+.1+i*.06,.13,420+70*i)
fase(F3,5)
for i in range(4):pop(F3['a']+.1+i*.06,.13,420+70*i)
for i in range(3):q=T(.09);add(fx,F3['r']-.2+i*.13,np.sin(2*np.pi*(1500+300*i)*q)*np.exp(-q*40),.10)
q=T(F3['b']-F3['r']);add(fx,F3['r'],banda(len(q),300,3800)*np.minimum(1,q/.15)*np.minimum(1,(q[-1]-q)/.3),.11);borbulha(F3['r']+.2,F3['b'],26,.07);splash(F3['s'],.34,.7)
fase(F4,-2);whoosh(F4['r']+.25,.5,.22,1);whoosh(F4['a']+1.6,1.1,.08);whoosh(F4['a']+3.1,1.1,.08)
for i in range(4):quac(F4['s']+.12+i*.09,.07,900+120*i)
whoosh(F5['a']+.02,.4,.22);groove(F5['a'],F5['some']-.05,'festa',1,3)
for i in range(10):tique(F5['a']+.1+i*.5,1700 if i%2 else 2200,.10)
q=T(.9);add(fx,F5['some']-.05,banda(len(q),2500,14000)*np.sin(np.pi*q/.9)**1.2,.2);borbulha(F5['some'],F5['some']+.8,18,.08)
suspense(F5['some']+.6,F5['c']);boing(F5['pula'],.16,230);boing(F5['pula']+.36,.18,290)
for i in range(4):baque(F5['pula']+1.0+i*.45,.3,48)
contagem(F5['c'],F5['r']);q=T(.5);add(fx,F5['r'],banda(len(q),2500,12000)*np.exp(-q*7),.2);desliza(F5['r'],F5['s'],.2);splash(F5['s'],.7,1.3);resposta(F5['s']);brilha(F5['s']+.3,.05,84,7,.05);groove(F5['s']+.05,E1,'festa',1,3)
for i in range(5):pop(F5['b']+.05+i*.08,.15,420+60*i)
groove(E1,43.15,'festa',.7,5);boing(42.45,.07,240)
q=T(1.0);add(fx,43.0,banda(len(q),150,2600)*np.sin(np.pi*q/1.0)**1.3,.3);borbulha(43.3,44.6,34,.10);baque(43.75,.35,44)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.8*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','../mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,4.8),(4.8,11.9),(11.9,20),(20,27.3),(27.3,39.8),(39.8,44.7)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.8*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
