import wave,json,numpy as np,re
def L(f):
    w=wave.open(f);assert w.getframerate()==24000;return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f8')/32768
X={k:L(f't{k}.wav') for k in(1,2,3,4)};sr=24000
# (gravação, início, fim, pausa antes, texto; vazio = som sem legenda)
E=[(3,0.0,1.50,.0,''),(3,1.80,2.18,.16,'Fase 1:'),(3,2.47,2.92,.10,'olha pra mim.'),(3,3.05,5.75,.10,''),
(4,10.90,11.17,.20,'Passou?'),(4,2.02,2.92,.22,'São 6 fases.'),(4,3.45,4.95,.14,'E a última é covardia.'),
(4,11.80,12.30,.34,'Fase 2:'),(4,12.46,13.34,.10,'a turma toda!'),
(4,14.14,14.94,2.05,''),(4,15.02,15.79,.05,'Ainda aí?'),
(4,17.49,18.26,.26,'Fase 3:'),(4,18.64,19.83,.18,'não pensa em bocejo.'),(4,21.21,21.74,1.25,'Pensou, né?'),
(4,23.64,24.45,.42,'Fase 4:'),(4,24.63,25.31,.12,'segura!'),(4,25.60,26.76,.16,'Boca fechada.'),
(1,49.64,49.96,.30,'3...'),(1,50.98,51.25,.50,'2...'),(1,52.26,52.41,.48,'1...'),
(4,30.10,31.24,.75,''),(4,31.32,32.19,.02,'Escapou, né?'),
(4,32.78,33.64,.40,'Fase 5:'),(4,34.00,35.24,.14,'resiste a essa carinha!'),
(4,35.97,36.55,2.35,'Fase final...'),(4,36.99,38.33,.22,'alguém que ainda nem nasceu.'),
(4,39.18,39.65,1.75,'O bebê,'),(4,40.18,41.16,.16,'na barriga da mãe!'),
(4,41.84,42.70,.70,'Caiu em qual fase?'),(4,42.86,43.38,.10,'Comenta aí!'),(4,43.53,45.33,.20,'Agora manda pra quem dorme em reunião.'),(4,45.54,46.16,.12,'Sem avisar.'),
(1,86.14,86.57,.26,'E me segue:'),(1,87.06,87.70,.10,'no próximo,'),(1,87.94,89.79,.06,'uma coisa vai sumir bem na sua frente.'),
(1,91.01,91.69,.26,'Não bocejou?'),(1,92.16,92.43,.26,'Ah,'),(1,92.69,92.95,.05,'tá!')]
FALADO={'1':3,'2':4,'3':4,'4':6,'5':5,'6':4}
o=[];t=0;W=[];Q=[]
for n,(k,a,b,g,tx) in enumerate(E):
    p=.05;i=int(max(0,a-p)*sr);j=int((b+.09)*sr);y=X[k][i:j].copy();q=np.sqrt((X[k][int(a*sr):int(b*sr)]**2).mean())
    alvo=.15 if tx or n==0 else .11 if n==3 else .10
    if 'nem nasceu' in tx or tx=='Fase final...':alvo=.115
    y*=min(2.2,alvo/q);f=int(.02*sr);y[:f]*=np.linspace(0,1,f);y[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr))
    o.append(np.zeros(int(max(0,g-p)*sr)));t+=len(o[-1])/sr;o.append(y);t0=t+min(a,p);t1=t0+(b-a);t+=len(y)/sr-.0
    Q.append([n,round(t0,2),round(t1,2),tx])
    z=tx.split();pes=[FALADO.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];S=sum(pes);u=t0
    for m,v in enumerate(z):
        e=u+(t1-t0)*pes[m]/S;w0=v.rstrip(',.:');W.append([w0 or v,round(u,3),round(e,3),v[len(w0):] or ('?' if v[-1] in '?!' else ''),n]);u=e
o.append(np.zeros(int(.10*sr)));o=np.concatenate(o);m=np.abs(o).max();o=np.tanh(o*1.5)/np.tanh(1.5)*.9 if m*1.5>.9 else o
f=wave.open('voz_f.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o*32767).astype('<i2').tobytes())
json.dump(W,open('palavras_f.json','w'),ensure_ascii=False);[print(*q) for q in Q];print('TOTAL',len(o)/sr)
