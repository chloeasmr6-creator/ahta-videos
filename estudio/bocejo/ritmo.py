# deixa o Short mais calmo: cria os pares [tempo antigo, tempo novo] (fala um pouco mais devagar, respiros maiores) e a voz nova
import json,re,subprocess,wave,numpy as np
FALA,RESP=1.13,1.40;FIM=50.35;st=.01
Q=[l.split(' ',3) for l in subprocess.run(['python3','corta_f.py'],capture_output=True,text=True).stdout.splitlines() if re.match(r'\d+ ',l)];Q=[(float(q[1]),float(q[2])) for q in Q]
T=np.arange(0,FIM+st/2,st);k=np.full(len(T),RESP)
for a,b in Q:k[(T>=a-.03)&(T<=b+.03)]=FALA
n=21;kk=np.convolve(np.pad(k,n//2,'edge'),np.ones(n)/n,'valid');N=np.concatenate([[0],np.cumsum(kk[:-1]*st)])
R=[[round(float(a),3),round(float(b),4)] for a,b in zip(T[::5],N[::5])]
if R[-1][0]<FIM:R.append([FIM,round(float(N[-1]),4)])
json.dump(R,open('ritmo.json','w'));M=lambda t:float(np.interp(t,*zip(*R)))
w=wave.open('voz_f.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;o=np.zeros(int((M(FIM)+.3)*sr))
for i,(a,b) in enumerate(Q):
    p=min(.05,a,(a-Q[i-1][1])/2 if i else a);u=min(.09,(Q[i+1][0]-b)/2 if i+1<len(Q) else .09);y=x[int((a-p)*sr):int((b+u)*sr)];f=(M(b)-M(a))/(b-a)
    z=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ac','1','-ar',str(sr),'-i','-','-af',f'rubberband=tempo={1/f:.4f}:formant=preserved:pitchq=quality','-f','f32le','-'],input=y.astype('<f4').tobytes(),capture_output=True,check=True).stdout,'<f4').copy()
    h=int(.01*sr);z[:h]*=np.linspace(0,1,h);z[-h:]*=np.linspace(1,0,h);j=max(0,int((M(a)-p*f)*sr));z=z[:len(o)-j];o[j:j+len(z)]+=z
f=wave.open('voz_r.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes());print('novo total',M(FIM),[(a,round(M(a),2)) for a,b in Q])
