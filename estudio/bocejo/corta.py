import wave,json,numpy as np,re
def L(f):
    w=wave.open(f);assert w.getframerate()==24000;return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f8')/32768
X={k:L(f't{k}.wav') for k in(1,2,3)};sr=24000
# (gravação, início, fim, pausa antes, texto; vazio = som sem legenda)
E=[(3,0.0,1.50,.0,'Aposto que você boceja antes do fim!'),(3,1.80,2.18,.16,'Fase 1:'),(3,2.47,2.92,.10,'olha pra mim.'),(3,3.05,5.75,.10,''),
(2,11.63,12.01,.30,'Sentiu?'),(1,24.84,25.51,.22,'Em testes,'),(1,25.79,27.85,.10,'cerca de metade das pessoas bocejou junto.'),
(1,28.51,29.29,.26,'E no final,'),(1,29.49,31.47,.12,'boceja alguém que ainda nem nasceu!'),
(1,32.33,32.70,.34,'Escapou?'),(1,33.42,34.36,.20,'Então responde rápido:'),(1,34.95,36.31,.20,'bocejo é falta de oxigênio?'),
(1,37.21,37.49,.34,'Não!'),(1,38.04,40.20,.20,'Deram oxigênio extra, e o bocejo não mudou.'),
(1,40.89,43.44,.28,'Só que pensar em bocejo já pode dar vontade.'),(1,43.90,44.59,.42,'Era a fase 2!'),
(1,45.56,46.18,.40,'Fase 3:'),(1,46.64,47.06,.16,'agora,'),(1,47.26,47.68,.12,'segura!'),(1,48.15,48.82,.22,'Boca fechada.'),
(1,49.64,49.96,.42,'3...'),(1,50.98,51.25,.52,'2...'),(1,52.26,52.41,.52,'1...'),
(1,53.46,54.66,.75,'Piorou, né?'),(1,55.17,57.47,.16,'Num estudo, tentar segurar aumentou a vontade.'),
(1,58.49,59.56,.32,'Até cachorro cai!'),(1,60.09,62.64,.80,'21 de 29 bocejaram vendo gente bocejar.'),
(3,15.70,16.74,.32,'E pra que serve bocejar?'),(3,17.10,19.92,.18,'A ideia mais forte, ainda sem prova: esfriar o cérebro.'),
(3,20.20,24.20,.18,'A boca abre, sai sangue quente, entra ar fresco... Opa! Sua boca abriu aí?'),
(1,75.10,76.50,.50,'E quem ainda nem nasceu?'),(1,77.79,79.25,1.15,'O bebê, na barriga da mãe!'),
(1,80.55,81.32,.36,'Caiu em qual fase?'),(1,81.94,82.34,.12,'Comenta aí.'),(1,82.91,84.39,.28,'Agora manda pra quem dorme em reunião.'),(1,84.86,85.30,.26,'Sem avisar.'),
(1,86.14,86.57,.30,'E me segue:'),(1,87.06,87.70,.12,'no próximo,'),(1,87.94,89.79,.08,'uma coisa vai sumir bem na sua frente.'),
(1,91.01,91.69,.34,'Não bocejou?'),(1,92.16,92.43,.34,'Ah,'),(1,92.69,92.95,.06,'tá!')]
FALADO={'1':3,'2':4,'3':4,'21':9,'29':12}
o=[];t=0;W=[];Q=[]
for n,(k,a,b,g,tx) in enumerate(E):
    p=.05;i=int(max(0,a-p)*sr);j=int((b+.09)*sr);y=X[k][i:j].copy();q=np.sqrt((X[k][int(a*sr):int(b*sr)]**2).mean())
    alvo=.15 if tx else .11
    if tx=='E quem ainda nem nasceu?':alvo=.12
    y*=min(2.2,alvo/q);f=int(.02*sr);y[:f]*=np.linspace(0,1,f);y[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr))
    o.append(np.zeros(int(max(0,g-p)*sr)));t+=len(o[-1])/sr;o.append(y);t0=t+min(a,p);t1=t0+(b-a);t+=len(y)/sr-.0
    Q.append([n,round(t0,2),round(t1,2),tx])
    z=tx.split();pes=[FALADO.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];S=sum(pes);u=t0
    for m,v in enumerate(z):
        e=u+(t1-t0)*pes[m]/S;w0=v.rstrip(',.:');W.append([w0 or v,round(u,3),round(e,3),v[len(w0):] or ('?' if v[-1] in '?!' else ''),n]);u=e
o.append(np.zeros(int(.10*sr)));o=np.concatenate(o);m=np.abs(o).max();o=np.tanh(o*1.5)/np.tanh(1.5)*.9 if m*1.5>.9 else o
f=wave.open('voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o*32767).astype('<i2').tobytes())
json.dump(W,open('palavras.json','w'),ensure_ascii=False);[print(*q) for q in Q];print('TOTAL',len(o)/sr)
