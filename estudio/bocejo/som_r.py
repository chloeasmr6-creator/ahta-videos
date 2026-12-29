# trilha e efeitos do Short do bocejo só com fases -> mix.wav (48 kHz)
import wave,numpy as np,scipy.signal as ss,subprocess
import json;RT=json.load(open('ritmo.json'));M=lambda t:float(np.interp(t,*zip(*RT)))
SR=48000;w=wave.open('voz_r.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=RT[-1][1];N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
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
BPM=110;bt=60/BPM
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
# ---- tempos escritos na conta antiga; aqui viram o tempo novo, mais calmo
D=M(25.95)-M(21.9);E=M(37.45)-M(33.5);_add=add
def um(f):return lambda a,*r,**k:f(M(a),*r,**k)
def dois(f):return lambda a,z,*r,**k:f(M(a),M(z),*r,**k)
whoosh,baque,pop,ding,boing,tique,coracao,brilha=map(um,(whoosh,baque,pop,ding,boing,tique,coracao,brilha));groove,sobe,apito_vapor=map(dois,(groove,sobe,apito_vapor))
def addm(b,a,x,g=1):_add(b,M(a),x,g)
# ---- música: para nos momentos certos (bocejo, "não pensa", contagem, cortina)
w3=wave.open('t3.wav');x3=np.frombuffer(w3.readframes(w3.getnframes()),'<i2')/32768
def tom(a,b,k):y=x3[int(a*24000):int(b*24000)];n=int(len(y)*2/k);y=np.interp(np.linspace(0,len(y)-1,n),np.arange(len(y)),y);e=np.minimum(1,np.arange(n)/900)*np.minimum(1,(n-np.arange(n))/3000);return y*e/np.abs(y).max()
def placar(a,n):baque(a,.62);ding(a+.05,79+n,.10);whoosh(a-.05,.3,.2)
groove(0,2.85);groove(5.92,9.3);groove(9.45,11.25);groove(13.9,16.3);groove(16.35,17.55,'leve');groove(18.95,19.7);groove(26.6,31.35,'festa');groove(39.1,43.9);groove(44.8,46.9,'leve',1.2);groove(48.35,50.35)
# ---- efeitos
baque(0,.35);whoosh(.85);pop(1.0,.25);whoosh(1.62)
placar(1.85,1);placar(9.7,2);placar(15.45,3);placar(20.05,4);placar(28.95,5)
pop(5.98,.18,520);whoosh(6.45,.3,.18)
for i in range(6):pop(6.7+i*.1,.15,340+i*70)
whoosh(7.55,.4,.22);coracao(7.9,.3);coracao(8.6,.3);whoosh(9.1,.35,.25)
for i in range(6):pop(10.0+i*.11,.13,300+i*40)
# turma bocejando: cada um num tom, depois todo mundo junto
for x,k in((11.32,1.75),(11.75,1.5),(12.18,1.95)):addm(fx,x,tom(3.95,5.4,k),.60);whoosh(x,.2,.12)
for i,k in enumerate((1.3,1.55,1.8,2.05,1.15)):addm(fx,12.6+i*.05,tom(3.95,5.5,k),.24)
whoosh(13.9,.3,.18);whoosh(16.3,.3,.16)
for x in(16.5,16.9,17.3):addm(fx,x,pluc(76+int(x*10)%5,.4,7),.07)
for i in range(3):pop(17.6+i*.12,.16,420+i*120)
q=T(1.6);addm(fx,17.7,np.sin(2*np.pi*65*q)*np.minimum(1,q/.4)*np.minimum(1,(1.6-q)/.1),.08);boing(18.2,.16,240);sobe(18.35,18.75,.08);baque(18.72,.7,60);addm(fx,18.72,tom(3.95,4.6,1.45),.2);pop(18.95,.25,600)
# fase 4: sirene, contagem, explosão
for i in range(4):q=T(.42);addm(fx,20.1+i*.45,np.sin(2*np.pi*np.cumsum(520+170*np.sin(2*np.pi*2.2*q-1.2))/SR)*np.minimum(1,q/.03)*np.minimum(1,(.42-q)/.05),.035)
q=T(D);u=q/D;addm(fx,21.9,np.sin(2*np.pi*np.cumsum(70+60*u)/SR)*(.4+.6*u)*np.minimum(1,(D-q)/.03)*(1+.3*np.sin(2*np.pi*(6+8*u)*q)),.085)
for a,p in((23.35,44),(24.25,52),(25.08,60)):baque(a,.75,p)
for a in np.concatenate([np.arange(22.1,24.1,.42),np.arange(24.2,25.0,.28),np.arange(25.0,25.85,.17)]):coracao(a,.30)
apito_vapor(25.0,25.93,.08);baque(25.97,1.0,44);q=T(.9);addm(fx,25.97,banda(len(q),200,8000)*np.exp(-q*4.5),.32);addm(fx,26.0,tom(3.95,4.9,1.0),.22);boing(26.1,.12)
whoosh(27.45,.3,.15)
# fase 5: cachorro
pop(29.2,.2,520);boing(29.5,.12,260);whoosh(29.85,.3,.16);brilha(29.95,.045,84,6,.05);tique(30.4,1200,.1)
addm(fx,31.6,tom(7.85,9.7,2.05),.75);whoosh(32.5,.25,.18)
for i,k in enumerate((1.7,2.1,2.5,2.9)):addm(fx,32.55+i*.06,tom(7.85,9.7,k),.28)
for i in range(12):pop(32.55+i*.06,.09,340+i*25)
# fase final: tudo quieto, cortina, bebê
baque(33.5,.8,46);q=T(E);addm(fx,33.5,(np.sin(2*np.pi*55*q)+.5*np.sin(2*np.pi*110*q))*np.minimum(1,q/.5)*np.minimum(1,(E-q)/.4),.065);ding(34.0,88,.09)
for a in np.arange(34.3,37.2,.8):coracao(a,.40)
whoosh(36.2,.8,.28);sobe(36.5,37.48,.06,220,880)
for n,g in((60,.075),(64,.07),(67,.07),(72,.06),(76,.05)):q=T(2.0);addm(fx,37.5,np.sin(2*np.pi*f(n)*q)*np.minimum(1,q/.05)*np.exp(-q*1.3)*(1+.12*np.sin(2*np.pi*5*q)),g)
brilha(37.5,.07,84,7,.07);addm(fx,36.95,tom(14.0,14.85,1.35),.42);whoosh(39.1,.3,.18)
boing(40.3,.18,190);baque(40.35,.5,66);pop(40.8,.18,500);pop(41.2,.22,620)
whoosh(41.95,.3,.2);tique(42.8,1500,.1);addm(fx,43.4,tom(3.95,4.9,1.6),.10);whoosh(43.95,.25,.18)
pop(45.0,.2,420);sobe(46.35,46.93,.07);pop(46.95,.4,700);brilha(46.97,.075,88,7,.05);whoosh(48.35,.3,.2);ding(49.58,84,.10)
# ---- mistura: voz na frente, música abaixa quando ele fala
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v*1.0+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','mix_r.wav'],input=y.astype('<f4').tobytes(),check=True)
for a,z in((0,3),(3,6),(6,9.4),(11.3,13.3),(17.6,18.9),(21.9,26),(26,28.6),(31.4,33.4),(33.5,37.5),(37.5,40),(44,50)):
    s=slice(int(a*SR),int(z*SR));print(a,z,'voz',round(float(np.sqrt((v[s]**2).mean())),3),'mus',round(float(np.sqrt(((mus*.62*du)[s]**2).mean())),3),'fx',round(float(np.sqrt(((fx*.85)[s]**2).mean())),3))
