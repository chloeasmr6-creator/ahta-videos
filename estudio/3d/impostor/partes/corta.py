import wave,json,numpy as np,re
w=wave.open('t1.wav');sr=24000;X=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
# (início, fim na gravação, começo no vídeo, texto)
E=[(0,1.54,.15,'Tem um impostor aqui. Acha!'),(1.88,2.25,3.7,'Au...'),(2.64,2.95,4.4,'au?'),(3.72,5.79,5.1,'Essa foi fácil!'),
(6.64,7.52,7.35,'Fase 2!'),(7.83,8.62,8.55,'Todo mundo rindo...'),(8.95,9.65,9.75,'menos um.'),(10.05,10.3,10.8,'Quem?'),(10.94,11.32,13.75,'Achou?'),
(11.97,12.69,15.15,'Fase 3!'),(13.17,14.54,16.5,'Um cachorro perdeu a coleira.'),(14.93,15.2,18.25,'Qual?'),(15.83,17.35,22.1,'Olha ele ali!'),
(17.77,19.12,24.35,'Fase 4!'),(19.43,20.22,26.0,'Agora complicou.'),(20.57,22.65,27.3,'Tem um 6 escondido no meio dos noves!'),(23.29,24.1,31.5,'Tá difícil, né?'),(24.83,25.38,36.1,'Tava aqui!'),
(26.0,26.84,37.55,'Fase 5!'),(27.32,28.32,38.75,'Sem voltar o vídeo...'),(28.86,30.61,40.1,'qual era a cor da minha camisa no começo?'),(31.34,32.2,44.0,''),(32.49,33.7,45.0,'Era verde!'),(34.23,36.26,46.75,'E ela mudou em todas as fases! Você viu?'),
(36.82,37.93,49.4,'Até que fase você chegou?'),(38.29,38.96,50.85,'Comenta o número!'),(39.55,41.42,51.85,'E marca aquele amigo que não passa da 3.'),(42.11,43.87,54.15,'Me segue, que o desafio 4 vem aí!'),(44.64,45.09,56.3,'Ah, tá!')]
FIM=57.1;F={'1':2,'2':4,'3':4,'4':6};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx) in enumerate(E):
    y=X[int(max(0,a-.05)*sr):int((b+.08)*sr)].copy();q=np.sqrt((y**2).mean());bx='difícil' in tx
    y*=min(5,(.085 if bx else .14)/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-min(a,.05))*sr);assert t-.05>=ant-.06,(tx,t,ant);o[i:i+len(y)]+=y;ant=t+b-a;SP.append([t,round(ant,2)])
    z=tx.split();P=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,P):
        e=u+(b-a)*p/sum(P);w0=v.rstrip(',.:');W.append([w0,round(u,3),round(e,3),v[len(w0):] or ('?' if v[-1] in '?!' else ''),n]);u=e
for w_ in W:
    if w_[0] in('impostor','perdeu','escondido','voltar','cor','mudou','amigo','aquele','passa','desafio') and not w_[3]:w_[3]='|'
W=[w_ for w_ in W if not 49.2<w_[1]<51.6]
f=wave.open('voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
D='/home/claude/ahta-videos/estudio/3d/impostor/';import os;os.makedirs(D+'partes',exist_ok=True);json.dump(W,open(D+'palavras.json','w'),ensure_ascii=False);open(D+'partes/00.js','w').write('const SP='+json.dumps(SP)+';\n')
