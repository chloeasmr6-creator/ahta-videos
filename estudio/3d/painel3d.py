from foto import *
import os,sys
with sync_playwright() as p:
    D='/home/claude/painel/mundo'; os.makedirs(D,exist_ok=True)
    g=abre(p,'painel3d',1080,1,8399)
    for i,n in enumerate(('geral','youtube','instagram')):
        x=quad(g,i*10+5); x=cv2.resize(x,(900,1600),interpolation=cv2.INTER_AREA); cv2.imwrite(f'{D}/{n}.webp',x,[cv2.IMWRITE_WEBP_QUALITY,82]); cv2.imwrite(f'/tmp/f/c{i}.png',x)
    g.close(); g=abre(p,'painel3d',540,1,8400)
    for i,n in enumerate(g.evaluate('TROF')):
        t=35+i*10; g.evaluate('t=>quadro(t)',t); x=[]
        for c in('#000000','#ffffff'):
            g.evaluate('c=>FUNDO(c)',c); b=g.evaluate("t=>{quadro(t);return cv.toDataURL('image/png').slice(22)}",t); x.append(cv2.imdecode(np.frombuffer(base64.b64decode(b),np.uint8),1).astype(np.float32))
        a=1-np.clip((x[1]-x[0]).mean(2)/255,0,1); a[a<.02]=0; o=np.dstack([np.clip(x[0]/np.maximum(a,.02)[...,None],0,255),a*255]).astype(np.uint8); ys,xs=np.where(a>.03); o=o[ys.min():ys.max()+1,xs.min():xs.max()+1]; s=max(o.shape[:2]); q=np.zeros((s,s,4),np.uint8); y=(s-o.shape[0])//2; z=(s-o.shape[1])//2; q[y:y+o.shape[0],z:z+o.shape[1]]=o; q=cv2.resize(q,(260,260),interpolation=cv2.INTER_AREA); cv2.imwrite(f'{D}/{n}.webp',q,[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite(f'/tmp/f/z{i}.png',q); print(n,s)
