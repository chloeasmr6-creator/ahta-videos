# som.py <projeto> <video_antigo>  -> <projeto>/mix.wav : narração+música que já existiam + ambientes novos
import sys,json,subprocess,numpy as np
pj,velho=sys.argv[1:3];sr=48000
b=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',velho,'-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True).stdout,'<f4').reshape(-1,2).copy()
N=len(b);rg=np.random.default_rng(5);o=np.zeros(N)
def banda(n,a,z,g=1):
    X=np.fft.rfft(rg.standard_normal(n));f=np.fft.rfftfreq(n,1/sr);X*=(f>a)*(f<z)/np.maximum(f,a)**.5;y=np.fft.irfft(X,n);return y/np.abs(y).max()*g
def poe(t0,t1,y,v,fi=.35,fo=.5):
    i=int(t0*sr);n=min(int((t1-t0)*sr),len(y),N-i);e=np.minimum(1,np.arange(n)/(fi*sr))*np.minimum(1,(n-np.arange(n))/(fo*sr));o[i:i+n]+=y[:n]*e*v
D=lambda a,z:int((z-a)*sr)+10
agua=lambda a,z,v=.10:poe(a,z,banda(D(a,z),250,5500),v)
vento=lambda a,z,v=.09:poe(a,z,banda(D(a,z),90,900)*(1+.35*np.sin(np.arange(D(a,z))/sr*2.1)),v)
def motor(a,z,v=.09,para=None):
    n=D(a,z);t=np.arange(n)/sr;k=np.ones(n) if para is None else np.clip(1-(t-(para-a))/1.6,0,1);ph=np.cumsum(2*np.pi*(70+60*k))/sr;y=(np.sin(ph)*.4+np.sin(2.01*ph)*.25+banda(n,120,2200)*.8)*k;poe(a,z,y,v,.5,.3)
def zum(a,z,f=120,v=.05):
    t=np.arange(D(a,z))/sr;poe(a,z,(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.3*np.sin(6*np.pi*f*t))*(1+.2*np.sin(9*t)),v)
def faisca(a,z,v=.3):
    n=D(a,z);y=banda(n,1500,9000)*(rg.random(n//900+1).repeat(900)[:n]>.55);poe(a,z,y,v,.02,.1)
def impacto(a,v=.5,f=70):
    t=np.arange(int(.5*sr))/sr;poe(a,a+.5,np.sin(2*np.pi*(f*t+25*np.exp(-t*20)))*np.exp(-t*9)+banda(len(t),200,3000)*np.exp(-t*30)*.6,v,.001,.05)
if pj=='energia':
    vento(9.8,17.5,.05);agua(7.7,11.2,.12);agua(18.3,25.1,.11);agua(25.1,28.2,.06);agua(28.2,31.9,.17);agua(31.9,35.5,.07);zum(38,43.7,110,.045);vento(43.8,50.7,.06);faisca(52,55,.05);zum(73.4,82.3,120,.035);vento(82.4,97,.07);faisca(105,106.3,.30);vento(107,117.8,.05);vento(118,128.5,.035);zum(128.6,133,100,.02);agua(143.4,145.5,.14);agua(145.5,148.4,.15);agua(152.1,155.4,.12)
if pj=='sono':
    vento(65.6,70.5,.04);impacto(41.45,.5);impacto(78.15,.35,90);agua(82.9,86.9,.04);motor(113.4,117.2,.05);motor(117.3,124.6,.05)
    for k in(130.2,131.7,133.3):agua(k-.4,k+.5,.13)
if pj=='aviao':
    motor(0,7.2,.12,4.4);vento(5,13.7,.10);vento(13.8,14.2,.01);motor(19.4,21.9,.10);vento(21.9,30.7,.09);vento(30.8,36.1,.05);vento(36.3,42.3,.07);vento(42.4,49.5,.09);vento(49.6,53.2,.045);motor(56.3,65.8,.035);motor(65.9,81,.08,78);vento(78,93.9,.09);impacto(95,.5);vento(94,99.5,.10);impacto(108.9,.3,110);vento(104,115.4,.10);motor(115.4,124.4,.08);impacto(125.6,.5);vento(127.4,133.8,.08);vento(137.3,147.7,.08);motor(139.9,144,.07)
if pj=='microondas':
    zum(2.6,11.7,120,.05);zum(23.9,38.2,110,.04);zum(48.9,60,140,.03);agua(41.9,44,.05);zum(80.8,89,120,.045);agua(94.3,104.6,.03);vento(108.9,117,.03);zum(120.2,127.9,95,.05);faisca(128.6,130.6,.12);impacto(131.2,.4);agua(144.6,147.6,.05);agua(147.6,150.6,.13);zum(151.1,157,120,.035)
import scipy.signal as ss
m=b.mean(1);env=np.sqrt(np.convolve(m[::48]**2,np.ones(300)/300,'same'));du=np.interp(np.arange(N)/48,np.arange(len(env)),1-.45*np.clip(env/.09,0,1));o*=du
y=b+o[:,None];y=np.tanh(y*1.0/.97)*.97 if np.abs(y).max()>.97 else y
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','2','-ar',str(sr),'-i','-',f'{pj}/mix.wav'],input=y.astype('<f4').tobytes());print(pj,N/sr,'pico',round(float(np.abs(y).max()),2),'ambiente',round(float(np.sqrt((o**2).mean())),4),'base',round(float(np.sqrt((b**2).mean())),4))
