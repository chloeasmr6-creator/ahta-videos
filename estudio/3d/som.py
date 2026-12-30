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
if pj=='semana':
    b*=1.24 # base saiu a -15.9 LUFS; +1.9 dB chega perto de -14 com pico abaixo de -1.5 dB
    def grilos(a,z,v=.02):
        t=np.arange(D(a,z))/sr;poe(a,z,np.sin(2*np.pi*4300*t)*np.clip(np.sin(2*np.pi*17*t),0,1)*((t%1.15)<.42),v)
    def gente(a,z,v=.05): # murmúrio de feira ou praça: três vozes de ruído que sobem e descem
        n=D(a,z);t=np.arange(n)/sr;poe(a,z,sum(banda(n,x,y)*(.55+.45*np.sin(t*w+f)) for x,y,w,f in((220,700,7.1,0),(500,1500,9.7,2),(900,2600,5.3,4)))*.5,v)
    def maquina(a,z,v=.07,p=.62): # batida de fábrica
        zum(a,z,70,v*.35)
        for k in np.arange(a+.15,z-.35,p):impacto(k,v,85)
    def palmas(a,z,v=.12):
        n=D(a,z);y=np.zeros(n);q=np.exp(-np.arange(1200)/170)
        for k in rg.integers(0,n-1300,int((z-a)*55)):y[k:k+1200]+=rg.standard_normal(1200)*q*rg.uniform(.3,1)
        poe(a,z,np.convolve(y/np.abs(y).max(),[.5,.5],'same'),v,.15,.5)
    grilos(0,2.95,.022);vento(0,2.9,.02);impacto(4.7,.38,60);vento(5.5,10.7,.04);vento(10.7,14.8,.025);gente(14.9,18.2,.04)
    vento(20.1,26.6,.025);agua(26.6,29.1,.035);agua(29.1,32.3,.04);grilos(29.3,36.2,.012)
    for k in(33.15,34.2,34.75,35.3):impacto(k,.07,150)
    impacto(37.9,.13,120);grilos(42.9,49.7,.018);vento(45.2,49.7,.045);vento(49.7,55.4,.035);impacto(56.8,.2,90)
    gente(57.9,62.5,.085);gente(72,77.6,.05);vento(71.95,77.7,.025);vento(91.5,98,.045);gente(104.3,105,.06);palmas(104.35,105.1,.07);vento(105,106,.03)
    gente(109.8,111.4,.05);palmas(111.5,113,.15);faisca(111.5,111.9,.04);maquina(113.1,115.4,.07,.75);gente(115.5,120.1,.06);vento(120.2,124.4,.05)
    maquina(124.5,134.3,.065);vento(134.4,137.8,.025);impacto(139.5,.18,100);palmas(142.6,143.8,.12)
    for k in(141.9,142.2,142.5):impacto(k,.14,100)
    vento(148.5,151.6,.03);gente(151.6,156.3,.045);palmas(156.9,158.4,.07)
if pj=='gps':
    b*=1.2 # base a -16 LUFS
    def bipe(a,f=1180,v=.05,n=2): # sinal de satélite
        for k in range(n):
            t=np.arange(int(.11*sr))/sr;poe(a+k*.16,a+k*.16+.11,np.sin(2*np.pi*f*t),v,.008,.03)
    def tique(a,z,p=.5,v=.10): # relógio
        for i,k in enumerate(np.arange(a,z,p)):
            t=np.arange(int(.05*sr))/sr;poe(k,k+.05,np.sin(2*np.pi*(2300 if i%2 else 1750)*t)*np.exp(-t*120),v,.001,.01)
    def sobe_(a,z,f0,f1,v=.05): # assobio que sobe ou desce
        n=D(a,z);u=np.arange(n)/n;poe(a,z,np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*u)/sr),v,.05,.12)
    zum(0,2.2,90,.035);vento(2.2,3.7,.16);impacto(2.25,.3,80);bipe(.4,1180,.05,3);motor(5.85,7.05,.02);impacto(7.55,.35,95)
    zum(8.85,10.9,140,.03);tique(10.9,13.2,.33);vento(13.3,14.9,.08);zum(15.1,24.5,80,.022);vento(24.6,28.5,.03)
    for k in(27.0,27.35,27.75,28.15):bipe(k,900+(k-27)*420,.05,1)
    for k in(29.4,30.3,31.3,32.6,33.6):bipe(k)
    faisca(36.3,37.0,.05);bipe(37.8,760,.04,3);vento(38.3,40.9,.03);sobe_(39.0,39.5,900,420,.04);zum(40.9,43.0,75,.05);tique(41,43,.21,.06);tique(45.0,46.0,.25,.14)
    sobe_(47.1,48.2,300,1500,.05);vento(47.2,51.2,.11);tique(53.5,54.7,.3,.12);tique(55.2,59.0,.5,.09);sobe_(60.0,60.7,400,900,.05)
    agua(61.1,64.3,.05);faisca(62.75,63.05,.07);impacto(63.4,.55,45);impacto(63.65,.3,38)
    zum(64.3,76.8,70,.025);sobe_(66.6,68.6,180,420,.045);sobe_(70.9,72.4,200,470,.045);sobe_(74.8,75.7,220,520,.045);vento(77.7,78.6,.12);bipe(80.4,1250,.05,3)
    tique(83.1,85.7,.5,.16);impacto(87.3,.3,120);vento(88.3,90.1,.11);zum(91.6,96.4,220,.022);faisca(97.7,98.1,.05);tique(98.8,101.0,.4,.11)
    vento(101.1,104.5,.13);tique(104.6,106.1,.62,.12);zum(106.2,111.1,65,.04);tique(109.4,111.1,.24,.10);tique(111.2,115.3,.5,.08)
    agua(118.8,121,.06);impacto(118.9,.25,75);tique(121.1,123.5,.3,.10);tique(123.6,124.5,.5,.10);motor(124.5,126.2,.15);impacto(124.55,.35,50)
    sobe_(128.9,129.8,500,1200,.03);vento(130,132.4,.035);bipe(131.0,900,.02,2);zum(133,136,100,.03);zum(136.3,138,120,.05);motor(138.1,142.6,.025)
    zum(142.7,144.6,80,.025);sobe_(143.0,143.9,520,240,.03);vento(144.6,145.8,.03)
    for k in(146.9,147.1,147.3,147.5):bipe(k,1000+(k-146.9)*500,.045,1)
    for k in np.arange(151.3,153.5,.17):poe(k,k+.12,banda(D(k,k+.12),200,1400),.07,.03,.05)
    vento(153.6,155.7,.02)
if pj=='bocejar':
    b*=1.17 # base a -16 LUFS
    def bocejo(a,v=.05,d=1.5): # sopro de ar que entra e sai, macio
        n=D(a,a+d);u=np.arange(n)/n;poe(a,a+d,banda(n,300,2600)*(np.exp(-((u-.3)/.17)**2)+.7*np.exp(-((u-.78)/.1)**2)),v,.05,.1)
    def tum(a,z,v=.12): # coração bem baixinho, dentro da barriga
        for k in np.arange(a,z-.4,.62):impacto(k,v,48);impacto(k+.17,v*.6,42)
    def assobio(a,z,f0,f1,v=.04):
        n=D(a,z);u=np.arange(n)/n;poe(a,z,np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*u)/sr),v,.04,.1)
    def grilos(a,z,v=.015):
        t=np.arange(D(a,z))/sr;poe(a,z,np.sin(2*np.pi*4300*t)*np.clip(np.sin(2*np.pi*17*t),0,1)*((t%1.15)<.42),v)
    def ventoinha(a,z,v=.07):
        n=D(a,z);t=np.arange(n)/sr;poe(a,z,banda(n,150,2400)*(1+.5*np.sin(2*np.pi*22*t)),v,.4,.4)
    def piu(a,v=.035):
        for k in(0,.13):t=np.arange(int(.1*sr))/sr;poe(a+k,a+k+.1,np.sin(2*np.pi*(2600+1500*t/.1)*t),v,.01,.04)
    tum(0,1.7,.16);bocejo(.05,.07);impacto(1.8,.3,80);tum(3.2,4.8,.12);vento(3.2,4.8,.05);bocejo(5.2,.05);impacto(10.2,.35,75);vento(13.3,17.1,.025);bocejo(16.1,.07,1.3)
    zum(17.3,20.1,110,.02);agua(20.3,23.1,.035);bocejo(23.4,.06);bocejo(23.9,.06);motor(25.5,30,.025);impacto(31.8,.55,60);impacto(32.05,.35,50)
    impacto(33.35,.25,95);vento(35.3,37.7,.07);zum(37.8,40.8,85,.04);agua(41,43.7,.04);assobio(43.9,45,300,700);bocejo(47.2,.07,2);agua(49.6,52.7,.05);bocejo(52.9,.09,2.4);vento(55.7,58.1,.07);vento(58.3,60,.06);agua(60.3,62.4,.04);zum(62.6,64.5,100,.035);ventoinha(64.6,66.2,.09)
    motor(69,72.7,.04);assobio(70,71.1,300,620,.035);bocejo(71.2,.05,1.2);assobio(72.3,72.9,620,280,.035);vento(74.9,77,.05);bocejo(77.4,.06);vento(79.2,80.7,.04);ventoinha(80.9,84.2,.11);impacto(86.9,.5,50)
    vento(88.4,91.3,.02);bocejo(88.8,.08);bocejo(89.7,.06);bocejo(90.4,.05,1);bocejo(92.3,.05);bocejo(96.8,.07);grilos(99,103.2);bocejo(100,.06);piu(104.1);piu(104.5);zum(105.1,107.7,75,.03);bocejo(106,.05);assobio(107.7,108.2,400,900,.05)
    for k in np.arange(109.4,111.8,.3):bocejo(k,.035,1)
    bocejo(112.8,.08,1.9);bocejo(114.4,.05);bocejo(115,.05);assobio(117.6,119.2,220,640,.035);impacto(119.3,.35,90);bocejo(119.3,.08,1);vento(120.1,122,.02);bocejo(120.9,.08,1.2)
    for k in np.arange(122.3,125.4,.45):bocejo(k,.035,1)
    for k in(126.3,126.8,127.2,127.6,127.9):piu(k)
    vento(127.7,128.5,.06);bocejo(129,.05);bocejo(130.3,.05);tum(131.8,133.7,.13);bocejo(132.7,.05);ventoinha(133.8,136.9,.06)
    for k in(137.6,138.2,138.8,139.4,140):impacto(k,.12,150)
    vento(141.6,142.2,.12);assobio(144.7,145.4,900,300,.03);ventoinha(147.0,148.3,.10);bocejo(148.9,.08,1.2)
import scipy.signal as ss
m=b.mean(1);env=np.sqrt(np.convolve(m[::48]**2,np.ones(300)/300,'same'));du=np.interp(np.arange(N)/48,np.arange(len(env)),1-.45*np.clip(env/.09,0,1));o*=du
y=b+o[:,None];y=np.tanh(y*1.0/.97)*.97 if np.abs(y).max()>.97 else y
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ac','2','-ar',str(sr),'-i','-',f'{pj}/mix.wav'],input=y.astype('<f4').tobytes());print(pj,N/sr,'pico',round(float(np.abs(y).max()),2),'ambiente',round(float(np.sqrt((o**2).mean())),4),'base',round(float(np.sqrt((b**2).mean())),4))
