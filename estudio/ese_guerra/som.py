# trilha e efeitos do vídeo da guerra -> ../3d/ese_guerra/mix.wav
import wave,json,subprocess,numpy as np
sr=48000;FIM=json.load(open('tempos_c.json'))['fim'];N=int(FIM*sr);rg=np.random.default_rng(8);m=np.zeros((N+sr*8,2));e=np.zeros((N+sr*8,2));f=lambda n:440*2**((n-69)/12)
def add(b,at,x,g,pan=0):
    i=int(at*sr)
    if i<0 or i>=len(b):return
    x=x[:len(b)-i];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
def pad(ps,d,br=.3):
    n=int((d+1.4)*sr);t=np.arange(n)/sr;en=np.minimum(1,t/1.1)*np.minimum(1,(d+1.4-t)/1.4);y=0
    for p in ps:
        for k,dt in((1,-.12),(1,.13)):
            w=2*np.pi*f(p+dt*.5)*t;y=y+np.sin(w)+br*np.sin(2*w)+br*.45*np.sin(3*w)+br*.2*np.sin(4*w)
    return y*en*(1+.06*np.sin(2*np.pi*.23*t))
def pl(p,d=1.6,k=4,h=.35):
    t=np.arange(int(d*sr))/sr;w=2*np.pi*f(p)*t;return (np.sin(w)+h*np.sin(2*w)*np.exp(-t*3)+h*.5*np.sin(3.01*w)*np.exp(-t*6))*np.exp(-t*k)*np.minimum(1,t/.004)
def ru(d,a,b):
    n=int(d*sr);X=np.fft.rfft(rg.standard_normal(n));fr=np.fft.rfftfreq(n,1/sr);y=np.fft.irfft(X*np.exp(-((np.log(fr+1)-np.log((a*b)**.5))/(np.log(b/a)/2+.01))**2),n);return y/abs(y).max()
t=np.arange(int(.32*sr))/sr;KI=np.sin(2*np.pi*(46*t+9*(1-np.exp(-t*28))))*np.exp(-t*10);t=np.arange(int(.06*sr))/sr;HA=ru(.06,6000,14000)*np.exp(-t*80);t=np.arange(int(.16*sr))/sr;CL=ru(.16,1200,4500)*np.exp(-t*30)
MIN=[(45,57,60,64),(41,53,57,60),(48,55,60,64),(43,55,59,62)];TEN=[(40,52,55,59),(40,52,57,60),(36,48,55,60),(35,47,54,59)];MAJ=[(48,55,60,64),(43,55,59,62),(45,57,60,64),(41,53,57,60)];BRI=[(43,55,59,62),(48,55,60,64),(45,57,60,64),(50,54,57,62)]
# ini, fim, acordes, pad, arpejo, baixo, bumbo, chimbal
S=[(0,41,MIN,.03,.05,.10,.16,.03),(41,44.6,MIN,.045,.0,.12,0,0),(44.6,61.4,TEN,.034,.02,.08,0,0),(61.4,81,[(40,52,59)]*4,.026,0,.05,0,0),(81,107,TEN,.036,.035,.10,.14,0),(107,128.2,MIN,.036,.05,.10,.16,.025),(128.2,175.5,MAJ,.03,.07,.09,0,.02),(175.5,206.8,BRI,.028,.06,.11,.2,.035),(206.8,228.7,MIN,.034,.045,.08,0,.015),(228.7,275.8,BRI,.022,.085,.12,.24,.05),(275.8,293.4,[(38,50,57),(36,48,55)]*2,.036,0,.06,0,0),(293.4,328.1,MAJ,.036,.055,.07,0,0),(328.1,351.9,TEN,.036,.03,.10,.15,0),(351.9,377.1,MIN,.036,.055,.10,.14,.02),(377.1,402.5,TEN,.036,.03,.09,.17,0),(402.5,437.3,BRI,.030,.065,.10,.17,.03),(437.3,462.8,MAJ,.044,.055,.09,0,0),(462.8,FIM,BRI,.036,.075,.11,.2,.035)]
bt=60/88;bar=bt*4
for a,b,AC,P,AR,BA,KK,HH in S:
    k=0;at=a
    while at<b-.4:
        d=min(bar,b-at);A=AC[(k//1)%4];add(m,at,pad(A[1:],d),P*.42);add(m,at,pad(A[:1],d,.15),BA*.5)
        for j in range(8):
            u=at+j*bt/2
            if u>=b:break
            if AR and (j+k*3)%5!=4:add(m,u,pl(A[1:][[0,2,1,2,0,1,2,1][j]%len(A[1:])]+12+(12 if j in(3,6) and k%2 else 0)),AR,(-.35,.35)[j%2])
            if KK and j%4==0:add(m,u,KI,KK)
            if KK and HH and j%4==2 and KK>=.2:add(m,u,CL,.05)
            if HH and j%2:add(m,u,HA,HH,.2)
        at+=bar;k+=1
def who(a,g=.13,d=.8):x=ru(d,400,2600);add(e,a-d*.55,x*np.sin(np.linspace(0,np.pi,len(x)))**2,g)
def imp(a,g=.35,q=52):t=np.arange(int(1.4*sr))/sr;add(e,a,np.sin(2*np.pi*(q*t+6*(1-np.exp(-t*20))))*np.exp(-t*3.4)+ru(1.4,150,1800)*np.exp(-t*22)*.4,g)
def pop(a,g=.12):t=np.arange(int(.13*sr))/sr;add(e,a,np.sin(2*np.pi*(320*t+1500*t*t))*np.exp(-t*24),g)
def din(a,g=.07):add(e,a,pl(84,1.4,4),g);add(e,a+.09,pl(91,1.4,4),g)
def amb(a,b,lo,hi,g):n=int((b-a)*sr);x=ru(b-a,lo,hi);add(e,a,x*np.minimum(1,np.arange(n)/sr/.5)*np.minimum(1,(n-np.arange(n))/sr/.5)*(1+.3*np.sin(np.arange(n)/sr*1.7)),g)
def tique(a,b,p=.5,g=.09):
    t=np.arange(int(.05*sr))/sr
    for i,u in enumerate(np.arange(a,b,p)):add(e,u,np.sin(2*np.pi*(1700,2200)[i%2]*t)*np.exp(-t*110),g)
for s in S[1:]:who(s[0])
for a in(1.5,42.0,48.2,99,107,81.2,122.0,275.9,340.2,352,379.4):imp(a,.3)
for a in(9.1,13.8,21.6,28.4,35,89.5,110.5,142.4,144.8,146.4,151.8,162,189,200.4,212,244.8,250.9,261.7,266.5,296.9,302.9,313.4,319.3,325.2,356.2,365.9,383.4,389.3,404.4,412.4,419.6,429.3,445.2,450,452.3,468.7):who(a,.07,.6)
for a in(11.4,17,19.4,19.7,20,20.3,30.4,88.9,87.2,91.1,93.6,94,128.8,163,163.6,164.2,169.1,176.4,177.7,178.1,178.5,189.5,194,198.7,229,235.8,237.3,238.6,240.7,241.1,241.4,248.8,251,251.5,254.2,258,260.7,274,281.3,307.8,338.5,349.2,349.9,370.7,371.2,371.7,382,394.4,396.4,400.5,400.8,401.1,401.4,405.1,410.6,417.7,418,418.5,419.8,420.6,421.7,426.8,428.3,463.2,463.6,463.9,464.3,469.4,475.8,476.1,478.2):pop(a)
for a in(40.0,267.5,268,268.5,403.4,416.6,448.1):din(a)
for a in(183.6,185.4,186.8,208.1,210.1,211.4):imp(a,.2,75)
for a in(212.5,212.75,213,214,214.25,214.5):imp(a,.16,120)
for a in(47.4,):imp(a,.5,80)
imp(108.4,.5,45);amb(108.2,110.2,80,700,.16);amb(97.3,99.2,40,260,.2);amb(99.2,107,90,600,.05)
amb(61.4,81,60,300,.035);amb(136.5,139.2,300,2000,.02);amb(144.8,149.2,400,3000,.03);amb(155.6,158.2,70,900,.13);amb(132.9,134.6,60,400,.11)
amb(177.3,182.4,60,700,.08);amb(200.4,206.8,60,500,.07);amb(246,250.9,120,2400,.14);amb(262.8,265.6,150,3000,.13);amb(284.1,293.4,50,240,.09);amb(297.8,300.8,50,1500,.24);amb(319.3,323.4,60,500,.06);amb(383.4,389.3,50,260,.07);amb(269,270.3,1500,6000,.05)
tique(243.6,244.8,.24,.12);tique(130.9,131.6,.09,.10);tique(253.2,255.2,.33,.10);tique(441.7,442.5,.2,.1);tique(221.2,224,.5,.05);tique(368.8,373.6,.6,.05);tique(134.7,136.4,.45,.06)
def g(n,x):w=wave.open(n,'wb');w.setparams((2,2,sr,0,'NONE',''));w.writeframes((np.clip(x[:N],-1,1)*32767).astype('<i2').tobytes())
fd=np.minimum(1,(N-np.arange(N))/sr/3)[:,None];m=m[:N]*fd;m=np.tanh(m/max(.001,np.percentile(np.abs(m),99.9))*.8)*.42
# eco curto para dar espaço
for d,v in((.31,.22),(.47,.14)):k=int(d*sr);q=m.copy();m[k:]+=q[:-k][:,::-1]*v
g('musica.wav',m);g('efeitos.wav',e)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voz_c.wav','-i','musica.wav','-i','efeitos.wav','-filter_complex','[0]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=2.2:makeup=1.7,pan=stereo|c0=c0|c1=c0,asplit[v][k];[1]volume=0.62[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=600[md];[2]volume=0.8[e];[v][md][e]amix=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]','-map','[a]','-t',str(FIM),'../3d/ese_guerra/mix.wav'],check=True)
