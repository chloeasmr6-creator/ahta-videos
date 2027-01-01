import wave,json,numpy as np,re,os,subprocess
D=os.path.dirname(os.path.abspath(__file__))+'/'
# voz um pouco mais calma
R=.93;subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'t.wav','-af',f'atempo={R}',D+'t2.wav'],check=True)
def le(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
sr=24000;X=le(D+'t2.wav');Y=le(D+'../../mala/partes/t.wav')
V='#ff1c2c';A='#4a92ff';G='#16dc4a';M='#ffd500';P='#ff55d2';B='#ffffff'
# (início, fim na gravação original, tempo no vídeo, texto, cor da legenda)
E=[(11.13,11.93,.08,'Fala a cor,',0),(12.12,12.8,1.0,'não a palavra!',0),(13.74,14.43,3.5,'Vermelho!',V),
(15.19,15.82,4.85,'Fase 2:',0),(16.32,17.07,5.6,'três seguidas!',0),(18.04,18.53,7.95,'Amarelo!',M),(19.41,19.79,9.7,'Azul!',A),(20.72,21.2,11.4,'Verde!',G),
(22.06,22.78,12.08,'Fase 3:',0),(23.09,24.3,12.9,'só uma fala a verdade!',0),(25.03,25.86,16.4,'A rosa!',P),
(26.72,27.27,17.8,'Fase 4:',0),(27.73,29.09,18.5,'quantas luzes são verdes?',0),(29.73,30.51,24.35,'Só três!',G),
(31.46,32.04,26.4,'Fase final:',0),(32.47,33.28,27.15,'não me escuta!',0),
(19.41,19.79,28.42,'Azul!',B),(18.04,18.53,29.52,'Amarelo!',B),(20.72,21.2,30.62,'Verde!',B),(13.74,14.43,31.72,'Vermelho!',B),
(39.78,40.28,32.98,'Vermelho,',V),(40.56,40.95,33.74,'azul,',A),(41.28,41.77,34.44,'amarelo',M),(42.11,42.74,35.14,'e rosa!',P),
(43.62,45.43,35.98,'Em qual fase deu nó na sua cabeça?',0),(46.23,48.08,37.95,'No próximo, só vai sobrar a sombra!',0),(42.12,42.63,40.0,'Ah, tá!',9)]
FIM=40.9;F={'2':4,'3':4,'4':6};o=np.zeros(int(FIM*sr));W=[];SP=[];ant=0
for n,(a,b,t,tx,c) in enumerate(E):
    S=X;k=R
    if c==9:S=Y;k=1;c=0
    a/=k;b/=k;i0=int(max(0,a-.05)*sr);y=S[i0:int((b+.1)*sr)].copy();q=np.sqrt((y**2).mean());y*=min(5,.14/q);y=np.tanh(y*1.3)/1.1;f=int(.015*sr);y[:f]*=np.linspace(0,1,f);y[-2*f:]*=np.linspace(1,0,2*f)
    i=int((t-.05)*sr);assert t>=ant-.02,(tx,t,ant);y=y[:len(o)-i];o[i:i+len(y)]+=y;ant=t+b-a;SP.append([round(t,2),round(ant,2)])
    z=tx.split();Q=[F.get(re.sub(r'\D','',v),len(re.sub(r'\W','',v)))+1.2 for v in z];u=t
    for v,p in zip(z,Q):
        e=u+(b-a)*p/sum(Q);kk=v.rstrip(',.:!?');W.append([v,round(u,3),round(e,3),v[len(kk):],n]+([c] if c else []));u=e
        if v=='vai':W[-1][3]='|'
f=wave.open(D+'voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes())
json.dump(W,open(D+'../palavras.json','w'),ensure_ascii=False);open(D+'00.js','w').write('const SP='+json.dumps(SP)+';\n');print(SP)
