# mascote.py -> folhas de quadros do personagem em /home/claude/painel/eu/<nome>.webp
from foto import *
import os,json,glob
with sync_playwright() as p:
    g=abre(p,'mascote',540,1,8398); D='/home/claude/painel/eu'; os.makedirs(D,exist_ok=True); [os.remove(f) for f in glob.glob(D+'/*')]; F={}
    L=g.evaluate('LISTA')
    for k,(nome,N) in enumerate(L):
        F[nome]=[]
        for i in range(N):
            t=k*10+1+i/N*8; g.evaluate('t=>quadro(t)',t); x=[]
            for c in('#000000','#ffffff'):
                g.evaluate('c=>FUNDO(c)',c); b=g.evaluate("t=>{quadro(t);return cv.toDataURL('image/png').slice(22)}",t); x.append(cv2.imdecode(np.frombuffer(base64.b64decode(b),np.uint8),1).astype(np.float32))
            a=1-np.clip((x[1]-x[0]).mean(2)/255,0,1); a[a<.02]=0; F[nome].append(np.dstack([np.clip(x[0]/np.maximum(a,.02)[...,None],0,255),a*255]).astype(np.uint8))
        print(nome,N,flush=True)
    al=np.max([o[...,3] for l in F.values() for o in l],0); ys,xs=np.where(al>8); y0,y1=ys.min()-2,ys.max()+3; c=270; m=max(c-xs.min(),xs.max()-c)+3; print(y0,y1,c-m,c+m)
    h=340; w=round(2*m*h/(y1-y0)); w+=w%2; J={'w':w,'h':h,'n':{}}
    for nome,l in F.items():
        s=np.hstack([cv2.resize(o[y0:y1,c-m:c+m],(w,h),interpolation=cv2.INTER_AREA) for o in l]); cv2.imwrite(f'{D}/{nome}.webp',s,[cv2.IMWRITE_WEBP_QUALITY,80]); J['n'][nome]=len(l); cv2.imwrite(f'/tmp/f/s_{nome}.png',s)
    print(json.dumps(J))
