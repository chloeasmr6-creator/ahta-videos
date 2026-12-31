# corta a fala e põe cada frase no tempo do vídeo -> voz.wav, palavras.json, 00.js
import wave,json,numpy as np,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/';w=wave.open(D+'t.wav');sr=24000;X=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
E=[(0,.84,.12,'Olho na bolinha!'),(1.49,2.06,3.7,'Cadê ela?'),(3.08,3.47,5.45,'Aqui!'),(4.01,4.81,5.95,'Moleza!'),
(5.68,6.83,6.95,'Fase 2: mais rápido!'),(7.62,8.12,10.8,'Qual copo?'),(9.1,9.59,12.3,'Tava aqui!'),
(10.47,12.1,13.25,'Fase 3: eles mudam de cor!'),(12.86,13.34,18.3,'E agora?'),(14.33,14.78,19.9,'Olha ela aí!'),
(15.62,16.95,20.9,'Fase 4: no escuro!'),(17.92,18.38,25.6,'Escolhe um!'),(19.39,19.91,27.1,'Era esse!'),
(20.79,21.94,28.1,'Fase final:'),(22.27,23.39,29.4,'quem vai se esconder...'),(23.6,23.97,30.65,'sou'),(24.27,24.46,31.05,'eu!'),(25.32,25.76,36.2,'Onde eu tô?'),(26.62,27.02,38.0,'Tô aqui!'),
(27.88,29.2,39.2,'Até que fase você acertou?'),(29.38,30.06,40.65,'Comenta o número!'),(30.94,31.73,41.6,'E no próximo:'),(31.95,33.1,42.5,'conta os pinguins!'),(34.21,34.78,43.95,'Ah, tá!')]
FIM=44.9;F={'2':3,'3':3,'4':4};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx) in enumerate(E):
    y=X[int(max(0,a-.05)*sr):int((b+.1)*sr)].copy();q=np.sqrt((y**2).mean());y*=min(5,.14/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-min(a,.05))*sr);assert t-.05>=ant-.06,(tx,t,ant);o[i:i+len(y)]+=y;ant=t+b-a;SP.append([t,round(ant,2)])
    z=tx.split();P=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,P):e=u+(b-a)*p/sum(P);w0=v.rstrip(',.:');W.append([w0,round(u,3),round(e,3),v[len(w0):] or ('?' if v[-1] in '?!' else ''),n]);u=e
f=wave.open(D+'voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
json.dump(W,open(D+'../palavras.json','w'),ensure_ascii=False);open(D+'00.js','w').write('const SP='+json.dumps(SP)+';\n')
