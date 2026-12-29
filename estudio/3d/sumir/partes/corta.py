import wave,json,numpy as np,re
w=wave.open('t1.wav');sr=24000;X=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
# (início, fim na gravação, começo no vídeo, texto)
E=[(0,1.0,.15,'Eu vou sumir'),(1.36,2.2,1.25,'da sua tela.'),(2.82,3.72,2.35,'E sem cortar o vídeo!'),(4.11,5.25,3.75,'São 4 fases.'),
(5.70,6.25,5.2,'Fase 1!'),(6.54,7.5,5.95,'Decora essa turma.'),(8.0,8.35,9.25,''),(8.62,9.2,9.65,'Quem sumiu?'),(9.89,10.4,10.7,'3'),(10.76,11.32,11.6,'2'),(11.76,12.05,12.5,'1'),(12.55,13.15,13.4,'A vovó!'),
(13.62,14.4,15.0,'Fase 2!'),(14.76,15.75,16.0,'Olha só pro X.'),(16.55,17.8,17.35,'E não tira o olho.'),(18.4,19.0,19.6,'Continua...'),(19.2,20.6,20.5,'as bolinhas rosas vão sumir.'),(21.14,22.4,25.4,'Viu uma bolinha verde?'),(22.7,24.3,27.0,'Ela não existe!'),
(24.65,25.4,29.4,'Fase 3!'),(26.0,27.75,30.4,'Chega o rosto bem pertinho da tela.'),(28.35,29.45,32.7,'Tampa o olho esquerdo.'),(30.25,31.52,34.7,'E olha só pra estrela.'),(32.05,33.0,37.2,'Não olha pra bola.'),(33.55,34.2,41.3,'Cadê a bola?'),
(34.6,35.3,44.3,'Fase final!'),(35.8,36.52,45.3,'Agora sou eu.'),(37.15,38.2,46.4,'Não destampa o olho!'),(38.68,39.62,47.8,'Olha só pra estrela.'),(40.3,40.75,49.7,'Tô indo...'),(41.4,41.85,50.9,'tô indo...'),(42.85,43.25,52.9,'sumi?'),
(43.7,44.7,54.7,'Agora abre o outro olho!'),(45.2,45.55,56.0,''),(46.0,48.45,56.45,'Eu tava aqui o tempo todo!'),(48.85,50.12,59.4,'Em qual fase você caiu?'),(50.4,51.25,60.95,'Comenta o número!'),(51.58,52.22,62.1,'E me segue,'),(52.45,54.08,62.85,'que o desafio 3 é ainda pior.'),(54.84,55.3,64.75,'Ah, tá!')]
FIM=65.5;F={'1':2,'2':4,'3':4,'4':6};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx) in enumerate(E):
    y=X[int(max(0,a-.05)*sr):int((b+.08)*sr)].copy();q=np.sqrt((y**2).mean());bx=tx in('Tô indo...','tô indo...','Não olha pra bola.') or 'rosas' in tx
    y*=min(5,(.085 if bx else .14)/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-min(a,.05))*sr);assert t-.05>=ant-.06,(tx,t,ant);o[i:i+len(y)]+=y;ant=t+b-a;SP.append([t,round(ant,2)])
    z=tx.split();P=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,P):
        e=u+(b-a)*p/sum(P);w0=v.rstrip(',.:');W.append([w0,round(u,3),round(e,3),v[len(w0):] or ('?' if v[-1] in '?!' else ''),n]);u=e
for w_ in W:
    if w_[0] in('cortar','destampa','rosto','aqui','só','pertinho','desafio') and not w_[3]:w_[3]='|'
W=[w_ for w_ in W if not 59.2<w_[1]<62]
f=wave.open('voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
D='/home/claude/ahta-videos/estudio/3d/sumir/';import os;os.makedirs(D+'partes',exist_ok=True);json.dump(W,open(D+'palavras.json','w'),ensure_ascii=False);open(D+'partes/00.js','w').write('const SP='+json.dumps(SP)+';\n')
