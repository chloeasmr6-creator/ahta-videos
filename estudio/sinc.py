# uso: sinc.py <projeto>  -> alinha narração x roteiro e grava voz.wav, tempos.json, palavras.json
import sys,os,re,json,wave,difflib,unicodedata,numpy as np
P=sys.argv[1];sys.path.insert(0,P);from roteiro import R,SUB
os.chdir('/home/claude/voz');import sherpa_onnx as s
d='sherpa-onnx-whisper-small/small-';rec=s.OfflineRecognizer.from_whisper(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'tokens.txt',language='pt',num_threads=2)
w=wave.open(P+'/narracao.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f4')/32768
h=sr//100;q=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)])<.012
seg=[];st=None;run=0
for k,z in enumerate(q):
    if z:
        run+=1
        if st is not None and run==20:seg.append([st/100,(k-19)/100]);st=None
    else:
        if st is None:st=k
        run=0
if st is not None:seg.append([st/100,len(q)/100])
seg=[z for z in seg if z[1]-z[0]>.06]
nz=lambda t:re.sub(r'[^a-z0-9]','',''.join(c for c in unicodedata.normalize('NFD',t.lower()) if unicodedata.category(c)!='Mn'))
hyp=[]
for i,(a,b) in enumerate(seg):
    t=rec.create_stream();t.accept_waveform(sr,x[int(max(0,a-.08)*sr):int((b+.12)*sr)]);rec.decode_stream(t);print(i,a,b,t.result.text)
    hyp+=[(nz(z),i) for z in t.result.text.split() if nz(z)]
ref=[(nz(z),n,z) for n,(c,f) in enumerate(R) for z in f.split()]
# DP: cada trecho recebe um bloco contíguo de palavras; custo = duração + texto + pontuação + pausa
N=len(ref);K=len(seg);cl=[0]
for r in ref:cl.append(cl[-1]+len(r[0])+1.2)
D=[b-a+.12 for a,b in seg];rate=cl[-1]/sum(D);H=[[z for z,i in hyp if i==k] for k in range(K)]
from functools import lru_cache
INF=1e9;best=[[INF]*(N+1) for _ in range(K+1)];bk=[[0]*(N+1) for _ in range(K+1)];best[0][0]=0
for k in range(1,K+1):
    gap=(seg[k][0]-seg[k-1][1]) if k<K else 9
    for e in range(k,N-(K-k)+1):
        fimf=e==N or ref[e][1]!=ref[e-1][1];pt=ref[e-1][2][-1] in ',.:?!'
        pen=0 if fimf else (.1 if pt else .5)+max(0,gap-.45)*1.2
        for a in range(max(k-1,e-26),e):
            if best[k-1][a]>=INF:continue
            dur=(cl[e]-cl[a])/rate
            c=best[k-1][a]+pen+abs(dur-D[k-1])*.5
            inn=sum(1 for i in range(a+1,e) if ref[i][1]!=ref[i-1][1]);c+=inn*.5
            tx=''.join(r[0] for r in ref[a:e]);hy=''.join(H[k-1]);c+=(1-difflib.SequenceMatcher(None,tx,hy,autojunk=False).ratio())*2.5
            if c<best[k][e]:best[k][e]=c;bk[k][e]=a
e=N;cut=[]
for k in range(K,0,-1):a=bk[k][e];cut.append((k-1,a,e));e=a
wt=[None]*N
for k,a,e in cut:
    r=D[k]/(cl[e]-cl[a])
    for i in range(a,e):wt[i]=[seg[k][0]+(cl[i]-cl[a])*r,seg[k][0]+(cl[i+1]-cl[a])*r,i==e-1]
S=[[1e9,0] for _ in R]
for i,r in enumerate(ref):S[r[1]][0]=min(S[r[1]][0],wt[i][0]);S[r[1]][1]=max(S[r[1]][1],wt[i][1])
# espaço extra nas trocas de cena
ins=[];tot=0
for n in range(1,len(R)):
    if R[n][0]!=R[n-1][0]:
        g=max(0,1.05-(S[n][0]-S[n-1][1]))
        if g>0:ins.append((S[n][0]-.05,g))
LEAD=.7;CAUDA=7
mp=lambda t:t+LEAD+sum(g for p,g in ins if p<=t)
o=[np.zeros(int(LEAD*sr))];last=0
for p,g in ins:
    z=x[int(last*sr):int(p*sr)].copy();z[-200:]*=np.linspace(1,0,200);o+=[z,np.zeros(int(g*sr))];last=p
o+=[x[int(last*sr):],np.zeros(int(CAUDA*sr))];o=np.concatenate(o)
f=wave.open(P+'/voz.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((np.clip(o,-1,1)*32767).astype('<i2').tobytes())
json.dump({'T':[(R[n][0],R[n][1],round(mp(S[n][0]),3),round(mp(S[n][1]),3)) for n in range(len(R))],'fim':len(o)/sr},open(P+'/tempos.json','w'),ensure_ascii=False)
# palavras p/ legenda, com números em algarismos
W=[]
for n,(c,fr) in enumerate(R):
    L=[(r[2],wt[i]) for i,r in enumerate(ref) if r[1]==n];i=0
    while i<len(L):
        ok=False
        for a,b in SUB:
            aw=a.split()
            if [l[0].rstrip(',.:?!') for l in L[i:i+len(aw)]]==aw:
                bw=b.split();t0=L[i][1][0];t1=L[i+len(aw)-1][1][1];tl=sum(map(len,bw));u=t0;p=re.sub(r'^.*?([,.:?!]*)$',r'\1',L[i+len(aw)-1][0])
                for j,z in enumerate(bw):
                    v=u+(t1-t0)*len(z)/tl;W.append([z,mp(u),mp(v),(p or ('|' if L[i+len(aw)-1][1][2] else '')) if j==len(bw)-1 else '',n]);u=v
                i+=len(aw);ok=True;break
        if not ok:
            z,t=L[i];w0=z.rstrip(',.:');W.append([w0,mp(t[0]),mp(t[1]),z[len(w0):] or ('?' if z[-1] in '?!' else '|' if t[2] else ''),n]);i+=1
json.dump(W,open(P+'/palavras.json','w'),ensure_ascii=False)
print('---');[print(n,R[n][0],round(mp(S[n][0]),2),round(mp(S[n][1]),2),R[n][1][:60]) for n in range(len(R))];print(len(o)/sr)
