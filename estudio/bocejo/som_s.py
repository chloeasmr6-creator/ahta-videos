# trilha e efeitos do Short do bocejo -> mix.wav (48 kHz)
import wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=63.3;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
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
BPM=124;bt=60/BPM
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
# ---- música: para nos momentos certos
groove(0,2.9);groove(5.97,9.85);groove(13.15,16.95,'leve');groove(17.55,20.0);groove(23.4,24.3);groove(30.62,34.55);groove(36.75,40.9);groove(41.0,46.4,'leve',1.15);groove(52.3,56.65);groove(57.5,59.85,'leve');groove(61.2,63.3)
# ---- efeitos
baque(0,.35);whoosh(.85);pop(1.0,.25);whoosh(1.62);baque(1.76,.65);ding(1.82,81,.10)
whoosh(5.95,.3,.2);pop(6.3,.18,520)
for a in(7.72,8.05,8.38,8.7,9.0):pop(a,.17,300+rg.uniform(0,150))
q=T(3.2);add(fx,9.9,(np.sin(2*np.pi*55*q)+.6*np.sin(2*np.pi*82.4*q)+.35*np.sin(2*np.pi*116.5*q))*np.minimum(1,q/.5)*np.minimum(1,(3.2-q)/.3),.10)
coracao(10.2,.35);coracao(11.2,.35);coracao(12.2,.35);whoosh(12.75,.55,.30)
pop(13.42,.2,600);whoosh(14.25,.3,.18);whoosh(15.15,.3,.2)
for a in(15.35,15.75,16.15,16.5):tique(a,1500,.12)
sobe(16.6,17.05,.07);baque(17.08,.85,55);brilha(17.12,.05,84,6,.04);whoosh(17.55,.28,.18)
q=T(1.8);add(fx,17.65,banda(len(q),300,2600)*np.minimum(1,q/.2)*np.minimum(1,(1.8-q)/.3)*(1+.5*np.sin(2*np.pi*9*q)),.045);pop(18.3,.12,700)
# 20.0: silêncio de propósito, só um riscado de disco
q=T(.32);add(fx,19.98,banda(len(q),700,5200)*np.sin(np.linspace(0,np.pi,len(q)))*np.sign(np.sin(2*np.pi*22*q)),.16)
q=T(3.1);add(fx,20.3,np.sin(2*np.pi*65*q)*np.minimum(1,q/.6)*np.minimum(1,(3.1-q)/.2),.07);pop(21.45,.25,300);boing(21.95,.13,210)
sobe(22.7,23.38,.10);baque(23.4,.9,58);ding(23.45,88,.12)
baque(24.45,.8,50)
for i in range(4):q=T(.42);add(fx,24.5+i*.45,np.sin(2*np.pi*np.cumsum(520+170*np.sin(2*np.pi*2.2*q-1.2))/SR)*np.minimum(1,q/.03)*np.minimum(1,(.42-q)/.05),.035)
q=T(4.2);u=q/4.2;add(fx,26.35,np.sin(2*np.pi*np.cumsum(70+60*u)/SR)*(.4+.6*u)*np.minimum(1,(4.2-q)/.03)*(1+.3*np.sin(2*np.pi*(6+8*u)*q)),.085)
for a,p in((27.78,44),(28.72,52),(29.6,60)):baque(a,.75,p)
for a in np.concatenate([np.arange(26.6,28.6,.42),np.arange(28.65,29.5,.28),np.arange(29.5,30.45,.17)]):coracao(a,.30)
apito_vapor(29.5,30.55,.08);baque(30.6,1.0,44);q=T(.9);add(fx,30.6,banda(len(q),200,8000)*np.exp(-q*4.5),.32);boing(30.75,.12)
whoosh(32.0,.3,.2);apito_vapor(32.3,33.4,.045);apito_vapor(33.4,34.5,.085)
for a in(32.75,33.15,33.45,33.72,33.95,34.15,34.33):tique(a,900,.13)
whoosh(34.6,.3,.2)
# cachorro: bocejo fininho (voz 3, 12.6 a 13.15 s) mais agudo; bebê: 14.0 a 14.85 s bem agudo
w3=wave.open('t3.wav');x3=np.frombuffer(w3.readframes(w3.getnframes()),'<i2')/32768
def tom(a,b,k):y=x3[int(a*24000):int(b*24000)];n=int(len(y)*2/k);y=np.interp(np.linspace(0,len(y)-1,n),np.arange(len(y)),y);e=np.minimum(1,np.arange(n)/900)*np.minimum(1,(n-np.arange(n))/3000);return y*e/np.abs(y).max()
add(fx,36.0,tom(7.85,9.7,2.05),.34);tique(36.75,1200,.1)
for i in range(21):pop(36.92+i*.062,.10,340+i*22)
ding(38.25,86,.10);boing(39.7,.13,240);boing(40.35,.11,280);whoosh(40.95,.3,.2);baque(41.42,.75,70)
q=T(1.0);add(fx,42.95,banda(len(q),200,1800)*np.minimum(1,q/.15)*np.minimum(1,(1-q)/.2),.10);brilha(43.35,.045,81,5,.05)
whoosh(43.95,.25,.15);sobe(44.7,45.4,.05,700,260);whoosh(45.75,.8,.26);brilha(46.0,.04,88,5,.05)
q=T(.3);add(fx,46.45,banda(len(q),700,5200)*np.sin(np.linspace(0,np.pi,len(q)))*np.sign(np.sin(2*np.pi*22*q)),.13);pop(47.0,.3,260);whoosh(47.15,.25,.18)
for a in np.arange(48.45,51.1,.86):coracao(a,.42)
q=T(2.95);add(fx,48.35,(np.sin(2*np.pi*55*q)+.5*np.sin(2*np.pi*110*q))*np.minimum(1,q/.6)*np.minimum(1,(2.95-q)/.4),.06);sobe(50.2,51.25,.06,220,880)
for n,g in((60,.075),(64,.07),(67,.07),(72,.06),(76,.05)):q=T(2.4);add(fx,51.25,np.sin(2*np.pi*f(n)*q)*np.minimum(1,q/.05)*np.exp(-q*1.3)*(1+.12*np.sin(2*np.pi*5*q)),g)
brilha(51.27,.07,84,7,.07);add(fx,51.42 if 0 else 52.86,tom(14.0,14.85,1.35),.12)
whoosh(53.1,.3,.2);baque(53.42,.6,66);ding(54.2,84,.09);whoosh(54.95,.5,.25);pop(55.45,.22,500);whoosh(56.7,.3,.16)
pop(57.6,.2,420);sobe(59.2,59.86,.07);pop(59.86,.4,700);brilha(59.88,.075,88,7,.05);whoosh(61.2,.3,.2);ding(62.5,84,.10)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,3),(3,6),(6,13),(20,24),(24,30.5),(30.5,35),(48,53),(53,63)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
