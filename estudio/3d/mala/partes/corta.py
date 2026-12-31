import wave,json,numpy as np,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/';w=wave.open(D+'t.wav');sr=24000;X=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
E=[(.01,.96,.12,'Decora a mala!'),(1.91,2.42,2.72,'O que sumiu?'),(3.65,4.15,4.74,'O pato!'),
(5.43,6.2,5.9,'Fase 2:'),(6.49,7.1,6.74,'mais coisa!'),(8.03,9.1,8.8,'E agora, o que mudou?'),(10.25,11.65,11.4,'A banana virou telefone!'),
(12.84,13.59,13.14,'Fase 3:'),(13.87,14.96,13.96,'repara nas cores!'),(15.61,16.86,15.98,'De que cor era o chapéu?'),(17.93,18.3,18.75,'Azul!'),
(19.31,20.19,19.88,'Fase 4:'),(20.39,21.15,20.83,'raio X!'),(22.22,23.71,24.16,'Em qual mala tá a coroa?'),(24.74,25.22,27.15,'Na verde!'),
(26.32,27.0,28.28,'Fase final:'),(27.39,28.17,29.02,'decora tudo!'),(28.87,29.63,31.05,'Esquece a mala!'),(30.43,31.59,31.92,'Que bicho tava atrás de mim?'),
(32.42,33.03,34.55,'O papagaio!'),(33.95,34.95,35.55,'O vídeo inteiro!'),(35.95,36.99,37.28,'Errou em qual fase?'),(37.6,38.28,38.4,'Comenta o número!'),
(39.18,41.14,39.28,'O próximo vai dar um nó na sua cabeça!'),(42.12,42.63,41.42,'Ah, tá!')]
FIM=42.5;F={'2':4,'3':4,'4':6,'X':3};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx) in enumerate(E):
    i0=int(max(0,a-.05)*sr);y=X[i0:int((b+.1)*sr)].copy();q=np.sqrt((y**2).mean());y*=min(5,.14/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-min(a,.05))*sr);assert t-.05>=ant-.04,(tx,t,ant);y=y[:len(o)-i];o[i:i+len(y)]+=y;ant=t+b-a;SP.append([t,round(ant,2)])
    z=tx.split();P=[F.get(re.sub(r'[^\dX]','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,P):
        e=u+(b-a)*p/sum(P);k=v.rstrip(',.:!?');s=v[len(k):];W.append([v,round(u,3),round(e,3),s,n]);u=e
        if n==23 and k=='nó':W[-1][3]='|'
f=wave.open(D+'voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
json.dump(W,open(D+'../palavras.json','w'),ensure_ascii=False);open(D+'00.js','w').write('const SP='+json.dumps(SP)+';\n')
