# folha_ese.py <projeto> <saida.jpg> <cena inicial> <cena final> [frações]  -> folha de fotos das cenas pelo número
from foto import *
pj,sai,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);fr=[float(x) for x in sys.argv[5:]] or [.75]
with sync_playwright() as p:
    g=abre(p,pj,640);C=g.evaluate('CENAS.map(c=>[c.a,c.b])');print(len(C),'cenas');L=[]
    for i in range(a,min(b+1,len(C))):
        for f in fr:
            t=C[i][0]+f*(C[i][1]-C[i][0])
            try:x=quad(g,t)
            except Exception as e:print(i,t,str(e)[:250]);x=np.zeros((360,640,3),np.uint8)
            x=cv2.resize(x,(480,270));cv2.putText(x,f'{i} {t:.1f}',(6,18),0,.5,(0,0,0),3);cv2.putText(x,f'{i} {t:.1f}',(6,18),0,.5,(255,255,255),1);L.append(x)
    for (x,y),(z,w) in zip(C,C[1:]):
        if abs(y-z)>.001:print('BURACO',x,y,z)
n=4;L+=[L[0]*0]*(-len(L)%n);cv2.imwrite(sai,np.vstack([np.hstack(L[i:i+n]) for i in range(0,len(L),n)]))
