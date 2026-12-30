# trilha e efeitos do Short do impostor só com fases -> mix.wav (48 kHz)
import wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=57.1;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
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
# ---- música e efeitos do Desafio 3
def placar(a,n):baque(a+.13,.62);ding(a+.25,79+n,.10);whoosh(a+.02,.3,.2)
w3=wave.open('../bocejo/t3.wav');x3=np.frombuffer(w3.readframes(w3.getnframes()),'<i2')/32768
def latido(a,p=1.0,g=.3):
    q=T(.17);k=420*p;y=np.sin(2*np.pi*np.cumsum(k*(1.25-.9*(q/.17)**1.2+.35*np.sin(np.pi*q/.17)))/SR);y=np.tanh(y*2.5+.5*banda(len(q),400,3500));add(fx,a,y*np.sin(np.pi*np.minimum(1,q/.17))**.6,g)
def relog(a,passo):
    for i in range(3):baque(a+i*passo,.55,50+6*i);tique(a+i*passo+passo/2,1500,.12)
def suspense(a,z):
    d=z-a;q=T(d);add(fx,a,(np.sin(2*np.pi*55*q)+.5*np.sin(2*np.pi*82.4*q)+.3*np.sin(2*np.pi*116.5*q))*np.minimum(1,q/.6)*np.minimum(1,(d-q)/.2),.06)
def acha(a):baque(a,.7,58);ding(a+.03,86,.12);brilha(a+.05,.055,84,6,.05)
groove(0,3.45);groove(5.0,11.3);groove(13.7,18.6);groove(22.0,30.9,'festa');groove(36.0,43.0,'leve',1.2);groove(44.0,57.1)
baque(0,.4)
for a,p in((.05,1),(1.85,1.35),(2.15,1.35),(2.7,.8),(3.1,1.1)):latido(a,p,.22)
whoosh(3.5,.35,.25);boing(3.95,.14,240);tique(4.15,900,.1);boing(4.95,.12,300);pop(5.7,.25,560)
placar(7.2,2);whoosh(8.4,.3,.2);pop(9.8,.25,300)
suspense(11.2,13.7);relog(11.35,.77);sobe(12.9,13.68,.05);acha(13.72)
placar(15.0,3);whoosh(16.35,.3,.2)
for a,p in((16.55,1.2),(17.9,.85),(18.6,1.4)):latido(a,p,.12)
suspense(18.8,22.0);relog(19.0,1);sobe(21.0,21.98,.05);acha(22.05);latido(22.5,1.3,.25);latido(22.8,1.3,.25);latido(23.7,1.1,.2)
placar(24.2,4);baque(26.0,.5,46);whoosh(27.05,.35,.25)
for i in range(10):tique(27.1+i*.045,900+i*90,.09)
suspense(30.8,36.0);pop(31.4,.2,420);relog(33.0,1)
for a in np.arange(31.2,35.8,.5):coracao(a,.26)
sobe(35.0,35.98,.06);acha(36.05)
baque(37.45,.6);ding(37.55,86,.1);whoosh(38.9,.3,.15)
for i in range(4):pop(40.1+i*.15,.2,380+i*80)
relog(42.0,.65);sobe(43.2,43.98,.06);baque(44.02,.85,60);brilha(44.05,.07,84,7,.05);boing(44.3,.12,240);pop(45.0,.25,600)
for i in range(5):pop(46.65+i*.2,.25,340+i*90);ding(46.65+i*.2,76+2*i,.04)
whoosh(49.2,.3,.2)
for i in range(5):pop(49.25+i*.1,.18,360+i*70)
pop(50.85,.22,620);boing(51.95,.12,280);whoosh(54,.3,.2);ding(54.15,84,.1);whoosh(56.15,.3,.15);ding(56.3,86,.1);latido(56.85,1.3,.12)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,7),(8.4,15),(16,24),(27,37),(37.4,44),(44,49),(49,57)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
