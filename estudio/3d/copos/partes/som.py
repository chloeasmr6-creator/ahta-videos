# trilha (valsa de carrossel) e efeitos do Desafio 4 -> ../mix.wav. Rodar dentro de partes/
import wave,numpy as np,scipy.signal as ss,subprocess
SR=48000;w=wave.open('voz.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=ss.resample_poly(v,2,1);DUR=44.9;N=int(DUR*SR);v=np.pad(v,(0,max(0,N-len(v))))[:N]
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

import json
FS=json.loads(subprocess.run(['node','-e',"const fs=require('fs');const F=new Function(fs.readFileSync('ev.js','utf8')+';return FASES')();console.log(JSON.stringify(F))"],capture_output=True,text=True,check=True).stdout)
def realejo(n,d,k=5):q=T(d);p=f(n);vb=1+.004*np.sin(2*np.pi*6*q);return(np.sin(2*np.pi*p*vb*q)+.5*np.sin(4*np.pi*p*vb*q)+.33*np.sin(6*np.pi*p*q)+.15*np.sin(10*np.pi*p*q))*np.minimum(1,q/.012)*np.minimum(1,(d-q)/.05)*np.exp(-q*k*.4)
AC=[(48,[64,67,72]),(43,[62,67,71]),(45,[60,64,69]),(41,[60,65,69]),(48,[64,67,72]),(38,[62,65,69]),(43,[62,65,71]),(48,[64,67,72])]
ML=[[79,76,79],[83,79,74],[81,76,72],[77,81,84],[84,83,79],[77,81,77],[79,74,77],[76,79,84]]
def valsa(a,z,bpm=168,g=1,mel=1,tom=0,comp=0):
    b=60/bpm;x=a;k=0
    while x<z-.02:
        c=(k//3+comp)%8;m=k%3;n,ch=AC[c]
        if m==0:add(mus,x,baixo(n+tom-(12 if n>44 else 0),.24),.24*g);add(mus,x,bumbo(),.5*g)
        else:
            for q in ch:add(mus,x,realejo(q+tom,.13),.032*g)
            add(mus,x,chim(),.05*g)
        if mel:add(mus,x,realejo(ML[c][m]+tom,.30),.062*g);add(mus,x,pluc(ML[c][m]+12+tom,.4,8),.045*g)
        if mel and m==1 and k%2:add(mus,x+b/2,pluc(ML[c][2]+12+tom,.3,9),.03*g)
        x+=b;k+=1
def suspense(a,z):
    d=z-a;q=T(d);add(fx,a,(np.sin(2*np.pi*55*q)+.5*np.sin(2*np.pi*82.4*q)+.3*np.sin(2*np.pi*116.5*q))*np.minimum(1,q/.3)*np.minimum(1,(d-q)/.1),.06)
def acha(a):baque(a,.7,58);ding(a+.03,86,.12);brilha(a+.05,.055,84,6,.05)
def raspa(a,d,g,p):n=int(d*SR);u=np.linspace(0,1,n);y=ss.sosfilt(ss.butter(2,[p/(SR/2),p*3/(SR/2)],'band',output='sos'),rg.standard_normal(n))*np.sin(np.pi*u)**1.3;add(fx,a,y/np.abs(y).max(),g)
def toc(a,g=.3,p=300):q=T(.09);add(fx,a,(np.sin(2*np.pi*p*q)+.5*np.sin(2*np.pi*p*2.3*q))*np.exp(-q*55),g)
BP=[150,176,168,184,200];TOM=[0,2,-3,-5,5]
for i,F in enumerate(FS):
    valsa(F['a']+(.0 if i else 0),F['c'],BP[i],1 if i!=3 else .8,1,TOM[i],i*2);suspense(F['c'],F['r']);valsa(F['r'],F['b'],BP[i],1,1,TOM[i],0)
    whoosh(F['a']+.02,.3,.18) if i else baque(0,.45)
    toc(F['d1'],.5,190);baque(F['d1'],.35,80)
    for t0,d,a,b,s,*r in F['tr']:raspa(t0,d,.15 if len(F['tr'])<9 else .11,900+130*(a+b));toc(t0+d,.13,340+40*a)
    for k in range(3):baque(F['c']+k*F['ps'],.5,50+6*k);tique(F['c']+k*F['ps']+F['ps']/2,1500,.12)
    sobe(F['r']-.5,F['r']-.02,.05);acha(F['r']+.02)
    for k in range(F['P'].__len__()-1):pop(F['r']+.5+.12*k,.12,300+60*k)
for t in(15.3,16.55,17.75):brilha(t,.05,88,4,.04)
baque(21.7,.5,40);sobe(21.3,21.7,.05,900,200)
boing(31.05,.13,260);whoosh(31.45,.4,.25);boing(38.4,.12,280)
valsa(39.1,44.9,168,.95,1,0,0);whoosh(39.05,.3,.2)
for k in range(5):whoosh(39.35+k*.17,.3,.12);ding(39.3+k*.17,76+2*k,.05)
pop(40.65,.22,620);whoosh(41.5,.3,.18);whoosh(42.4,.45,.28);pop(42.3,.3,520);pop(42.75,.22,420);pop(42.95,.22,480);baque(43.93,.6,60);ding(43.97,84,.1);brilha(44.05,.05,84,6,.05)
v=ss.sosfilt(ss.butter(2,75/(SR/2),'high',output='sos'),v);env=np.sqrt(ss.fftconvolve(v**2,np.ones(int(.12*SR))/int(.12*SR),'same').clip(0));du=1-.52*np.clip(env/.10,0,1)
y=v+mus*.62*du+fx*.85*(1-.25*np.clip(env/.10,0,1));y=np.tanh(y*1.05)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-af','loudnorm=I=-13.4:TP=-1.5:LRA=9','-ar',str(SR),'-ac','2','../mix.wav'],input=y.astype('<f4').tobytes(),check=True)
for F in FS:
    s=slice(int(F['a']*SR),int(F['b']*SR));print(F['n'],*[round(float(np.sqrt((q[s]**2).mean())),3) for q in(v,mus*.62*du,fx*.85)])
