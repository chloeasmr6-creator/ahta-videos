import wave,json,numpy as np,re,os,subprocess
D=os.path.dirname(os.path.abspath(__file__))+'/'
# voz um pouco mais calma
R=.93;subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'t.wav','-af',f'atempo={R}',D+'t2.wav'],check=True)
def le(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
sr=24000;X=le(D+'t2.wav');Y=X
# (início, fim na gravação original, tempo no vídeo, texto, cor da legenda)
E=[(0.02,1.05,.08,'Que sombra é essa?',0),(1.87,2.56,2.9,'É um cacto!',0),(3.25,3.9,4.5,'Fase 2:',0),(4.36,5.29,5.3,'agora ela gira!',0),(6.21,6.9,9.55,'É um violão!',0),
(7.74,8.42,11.4,'Fase 3:',0),(8.87,10.37,12.25,'qual bule fez essa sombra?',0),(11.14,11.82,17.35,'O número 2!',0),(12.61,13.19,19.1,'Fase 4:',0),(13.57,14.66,19.85,'só com a lanterna!',0),(15.39,16.42,25.05,'É um dinossauro!',0),
(17.19,17.93,27.1,'Fase final:',0),(18.49,20.79,28.05,'esse monstro é feito de coisas que você já viu.',0),(21.2,21.54,30.75,'Quais?',0),(22.11,22.71,34.0,'O cacto,',0),(23.34,23.96,34.8,'o violão,',0),(24.68,25.16,35.6,'o bule,',0),(25.9,26.67,36.3,'o dinossauro',0),(27.2,27.64,37.35,'e eu!',0),
(28.39,29.89,38.8,'Em qual fase a sombra te enganou?',0),(30.58,31.18,40.7,'No próximo,',0),(31.37,32.44,41.42,'só um caminho está certo!',0),(32.98,33.38,42.95,'Ah, tá!',0)]
FIM=43.9;F={'2':4,'3':4,'4':6};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx,c) in enumerate(E):
    S=X;k=R
    if c==9:S=Y;k=1;c=0
    a/=k;b/=k;i0=int(max(0,a-.05)*sr);y=S[i0:int((b+.1)*sr)].copy();q=np.sqrt((y**2).mean());y*=min(5,.14/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-.05)*sr);assert t>=ant-.02,(tx,t,ant);y=y[:len(o)-i];o[i:i+len(y)]+=y;ant=t+b-a;SP.append([round(t,2),round(ant,2)])
    z=tx.split();Q=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,Q):
        e=u+(b-a)*p/sum(Q);kk=v.rstrip(',.:!?');W.append([v,round(u,3),round(e,3),v[len(kk):],n]+([c] if c else []));u=e
        if v=='feito':W[-1][3]='|'
f=wave.open(D+'voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
json.dump(W,open(D+'../palavras.json','w'),ensure_ascii=False);open(D+'00.js','w').write('const SP='+json.dumps(SP)+';\n');print(SP)
