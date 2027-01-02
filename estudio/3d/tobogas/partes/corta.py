import wave,json,numpy as np,re,os,subprocess
D=os.path.dirname(os.path.abspath(__file__))+'/'
R=.93;subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'t.wav','-af',f'atempo={R}',D+'t2.wav'],check=True)
def le(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
sr=24000;X=le(D+'t2.wav')
# (início, fim na gravação original, tempo no vídeo, texto)
E=[(0.01,.68,.08,'Onde eu vou cair?'),(1.36,2.33,3.55,'Na piscina 3!'),(3.22,3.83,4.9,'Fase 2:'),(4.18,5.58,5.65,'qual entrada leva até o pato?'),(6.29,6.95,10.35,'A entrada 1!'),
(7.58,8.21,12.0,'Fase 3:'),(8.62,9.54,12.8,'qual balde vai encher?'),(10.28,11.03,18.5,'O balde 2!'),(11.76,12.44,20.1,'Fase 4:'),(13.03,13.98,20.95,'qual pipa é a minha?'),(14.68,15.45,25.75,'A pipa 4!'),
(16.15,16.64,27.4,'Fase final:'),(17.2,18.62,28.1,'decora tudo, porque vai sumir!'),(19.35,20.5,33.0,'Opa, mudei de ideia!'),(21.0,22.4,34.4,'E agora, onde eu caio?'),(22.98,23.76,38.35,'Na piscina 1!'),
(24.32,25.62,39.95,'Em qual fase você se perdeu?'),(26.24,26.92,41.65,'No próximo,'),(27.08,28.14,42.42,'seus olhos vão mentir!'),(28.81,29.34,43.95,'Ah, tá!')]
FIM=44.7;F={'1':2,'2':4,'3':4,'4':6};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx) in enumerate(E):
    a/=R;b/=R;i0=int(max(0,a-.05)*sr);y=X[i0:int((b+.1)*sr)].copy();q=np.sqrt((y**2).mean());y*=min(5,.14/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-.05)*sr);assert t>=ant-.02,(tx,t,ant);y=y[:len(o)-i];o[i:i+len(y)]+=y;ant=t+b-a;SP.append([round(t,2),round(ant,2)])
    z=tx.split();Q=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,Q):e=u+(b-a)*p/sum(Q);kk=v.rstrip(',.:!?');W.append([v,round(u,3),round(e,3),v[len(kk):],n]);u=e
f=wave.open(D+'voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
json.dump(W,open(D+'../palavras.json','w'),ensure_ascii=False);open(D+'00.js','w').write('const SP='+json.dumps(SP)+';\n');print(SP)
