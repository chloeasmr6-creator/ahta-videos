# trilha e efeitos do Short do sumiço só com fases -> mix.wav (48 kHz)
import wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=65.5;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
rg=np.random.default_rng(4);t=np.arange(N)/SR;mus=np.zeros(N);fx=np.zeros(N)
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
BPM=112;bt=60/BPM
def groove(a,z,modo='festa',g=1):
    """toca de a até z, em fase com a batida"""
    k=0;AC=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]
    if modo=='tenso':AC=[(45,[57,60,64]),(45,[57,60,63]),(44,[56,59,63]),(44,[56,59,62])]
    x=a
    while x<z-.02:
        b,ch=AC[(k//8)%4];m=k%8
        if modo=='festa':
            if m%2==0:add(mus,x,bumbo(),.62*g)
            if m%4==2:add(mus,x,palma(),.20*g)
            add(mus,x,chim(),.07*g if m%2 else .035*g)
            if m in(0,3,6,7):add(mus,x,baixo(b-12+(12 if m==7 else 0)),.20*g)
            if m in(0,1,3,4,6):add(mus,x,pluc(ch[(m*3+k//8)%4]+12),.10*g)
        elif modo=='leve':
            if m%4==0:add(mus,x,bumbo(),.42*g)
            if m%4==2:add(mus,x,palma(),.10*g)
            if m in(0,3,6):add(mus,x,baixo(b-12),.15*g)
            add(mus,x,pluc(ch[(m+k//8)%4]+12,.35,8),.075*g)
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
# ---- música e efeitos do Desafio 2
def placar(a,n):baque(a+.13,.62);ding(a+.25,79+n,.10);whoosh(a+.02,.3,.2)
def sino(x,n,g=.05):q=T(1.6);add(fx,x,(np.sin(2*np.pi*f(n)*q)+.3*np.sin(2*np.pi*f(n)*2.01*q))*np.minimum(1,q/.01)*np.exp(-q*2.6),g)
groove(0,2.15);groove(3.6,8.5);groove(13.25,15.8);groove(27.0,34.3);groove(44.15,47.5);groove(55.75,65.5)
baque(0,.4);whoosh(.6);pop(1.25,.22);whoosh(2.2,.35,.25);boing(2.5,.1,260);brilha(2.7,.04,86,5,.05)
baque(3.73,.6)
for i in range(4):pop(3.85+i*.24,.2,360+i*90)
for i in range(6):pop(5.15+i*.09,.13,320+i*40)
ding(5.2,80,.1);sobe(7.6,8.4,.04);whoosh(8.6,.6,.35);baque(8.92,.5,55);whoosh(9.3,.5,.25);pop(9.7,.22,600)
for i,a in enumerate((10.7,11.6,12.5)):baque(a,.6,50+6*i);tique(a+.45,1500,.12)
for a in np.arange(9.9,13.0,.43):coracao(a,.25)
sobe(12.7,13.24,.07);baque(13.3,.85,58);brilha(13.35,.07,84,7,.06);boing(13.6,.12,240)
placar(14.85,2)
# bolinhas: música de sonho, bem baixinha, sem batida
for i,x in enumerate(np.arange(16.0,26.6,.66)):sino(x,[69,76,72,79,74,81,76,72][i%8],.045)
q=T(10.9);add(fx,16.0,(np.sin(2*np.pi*110*q)+.6*np.sin(2*np.pi*164.8*q)+.35*np.sin(2*np.pi*220.6*q))*np.minimum(1,q/1.2)*np.minimum(1,(10.9-q)/.3),.05)
q=T(.32);add(fx,26.95,banda(len(q),700,5200)*np.sin(np.linspace(0,np.pi,len(q)))*np.sign(np.sin(2*np.pi*22*q)),.15);boing(27.2,.14,230);pop(27.05,.25,500)
placar(28.95,3);sobe(30.35,31.9,.05,160,420);whoosh(32.55,.3,.2);pop(32.95,.2,420)
def suspense(a,z):
    d=z-a;q=T(d);add(fx,a,(np.sin(2*np.pi*55*q)+.5*np.sin(2*np.pi*82.4*q)+.3*np.sin(2*np.pi*116.5*q))*np.minimum(1,q/.8)*np.minimum(1,(d-q)/.2),.075)
    for x in np.arange(a+.6,z-.3,.86):coracao(x,.38)
suspense(34.3,41.2);pop(35.5,.2,520);sobe(39.6,41.2,.035,300,700);pop(41.25,.35,700);brilha(41.3,.05,86,6,.05);suspense(41.9,44.1);boing(42.6,.08,260)
placar(44.15,4);whoosh(45.2,.3,.18);tique(46.4,1300,.12);baque(46.25,.4,70)
suspense(47.6,54.6)
for i,x in enumerate(np.arange(49.3,53.5,.42)):tique(x,700+(i%2)*120,.09)
sobe(51.2,52.8,.05,240,800);brilha(52.85,.05,88,6,.06)
sobe(54.3,55.7,.05,200,900);baque(55.78,.9,56);brilha(55.8,.075,84,7,.05);boing(56.2,.12,240)
for i in range(4):pop(59.25+i*.12,.2,360+i*90)
whoosh(59.15,.3,.2);pop(60.95,.22,620);whoosh(62.05,.3,.2);ding(62.1,84,.1);whoosh(64.6,.3,.15);ding(64.75,86,.1)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,5),(5,9),(9,15),(16,25),(25,29),(34,44),(47.6,55),(55,59),(59,65)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
