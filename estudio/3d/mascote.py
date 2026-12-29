from foto import *
import os
with sync_playwright() as p:
    g=abre(p,'mascote',720,1,8398); os.makedirs('/home/claude/painel/eu',exist_ok=True); O=[]
    for i in range(6):
        quad(g,i+.5)
        x=[]
        for c in('#000000','#ffffff'):
            g.evaluate('c=>FUNDO(c)',c); b=g.evaluate("t=>{quadro(t);return cv.toDataURL('image/png').slice(22)}",i+.5); x.append(cv2.imdecode(np.frombuffer(base64.b64decode(b),np.uint8),1).astype(np.float32))
        k,w=x; a=1-np.clip((w-k).mean(2)/255,0,1); a[a<.02]=0; rgb=np.clip(k/np.maximum(a,.02)[...,None],0,255); O.append(np.dstack([rgb,a*255]).astype(np.uint8))
    al=np.max([o[...,3] for o in O],0); ys,xs=np.where(al>8); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; print(al.shape,x0,x1,y0,y1)
    for i,o in enumerate(O):
        o=o[y0:y1,x0:x1]; h=520; o=cv2.resize(o,(round(o.shape[1]*h/o.shape[0]),h),interpolation=cv2.INTER_AREA); cv2.imwrite(f'/home/claude/painel/eu/{i}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite(f'/tmp/f/{i}.png',o)
