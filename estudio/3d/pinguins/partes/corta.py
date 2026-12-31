import wave,json,numpy as np,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/';w=wave.open(D+'t.wav');sr=24000;X=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
E=[(0,.78,.12,'Conta os pinguins!'),(1.57,2.41,2.85,'Quantos tem lá dentro?'),(3.08,3.45,4.8,'Três!'),(3.75,4.46,5.4,'Essa foi fácil.'),
(5.26,5.91,6.6,'Fase 2:'),(6.14,7.57,7.4,'agora eles também saem!'),(8.23,8.94,10.5,'Quantos ficaram?'),(9.54,9.93,12.35,'Dois!'),
(10.58,12.23,13.6,'Fase 3: olha a porta de cima!'),(12.82,13.47,18.1,'E aí, quantos?'),(14.16,14.52,19.95,'Cinco!'),
(15.35,16.73,21.2,'Fase 4: lá vem neve!'),(17.41,17.95,25.9,'Deu pra contar?'),(18.7,18.98,27.65,'Quatro!'),
(19.74,20.95,28.9,'Fase final: não pisca!'),(21.59,22.46,34.4,'Quantos tem lá dentro?'),(23.08,23.63,36.25,'Sete!'),(23.99,24.62,37.1,'E um deles...'),(25.17,25.62,38.1,'era eu!'),
(26.22,27.21,39.45,'Errou em qual fase?'),(27.65,28.3,40.65,'Comenta o número!'),(28.93,31.07,41.55,'O próximo vai testar a sua memória!'),(31.67,32.15,43.8,'Ah, tá!')]
FIM=44.5;F={'2':4,'3':4,'4':6};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx) in enumerate(E):
    y=X[int(max(0,a-.05)*sr):int((b+.08)*sr)].copy();q=np.sqrt((y**2).mean());y*=min(5,.14/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-min(a,.05))*sr);assert t-.05>=ant-.06,(tx,t,ant);o[i:i+len(y)]+=y;ant=t+b-a;SP.append([t,round(ant,2)])
    z=tx.split();P=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,P):
        e=u+(b-a)*p/sum(P);w0=v.rstrip(',.:!?');W.append([w0,round(u,3),round(e,3),v[len(w0):],n]);u=e
# "Fase 2" + "agora..." são duas partes da mesma frase; Ah, tá! fica junto
for w_ in W:
    if w_[0] in('próximo','olha','lá') and not w_[3] and w_[4] in(21,):w_[3]='|'
for w_ in W:w_[3]={'!':'!','?':'?','...':'...',':':':','.':'.',',':',','|':'|'}.get(w_[3],w_[3])
for w_ in W:  # a legenda já mostra a pontuação junto da palavra final
    if w_[3] in('!','?','...',':','.',','):w_[0]+=w_[3] if w_[3]!='.' else ''
f=wave.open(D+'voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
json.dump(W,open(D+'../palavras.json','w'),ensure_ascii=False);open(D+'00.js','w').write('const SP='+json.dumps(SP)+';\n')
