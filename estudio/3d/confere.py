# confere.py <projeto> <saida.jpg> [-v] t1 t2 ...  folha COM legendas, título e letreiros, como no vídeo pronto
import os,json
from foto import *
from rende import Pos
a=sys.argv[1:];pj=a.pop(0);sai=a.pop(0);v=0
if a and a[0]=='-v':v=1;a.pop(0)
with sync_playwright() as p:
    g=abre(p,pj,360 if v else 800,v,int(os.environ.get('PORTA',8320)))
    if not a:a=[y for x in g.evaluate('CENAS.map(c=>[c.a+.25*(c.b-c.a),c.a+.85*(c.b-c.a)])') for y in x]
    P=Pos(pj,v,g.evaluate('HUD'),json.load(open(pj+'/short.json'))['titulo'].split('|') if v else None);L=[]
    for t in map(float,a):
        x=P.fim(cv2.resize(quad(g,t),(P.W,P.H)),t);x=cv2.resize(x,(270,480) if v else (640,360),interpolation=cv2.INTER_AREA);cv2.putText(x,f'{t:.2f}',(6,20),0,.55,(255,255,255),3);cv2.putText(x,f'{t:.2f}',(6,20),0,.55,(0,0,0),1);L.append(x)
n=7 if v else 3;L+=[L[0]*0]*(-len(L)%n);k=21 if v else 15
for i in range(0,len(L),k):cv2.imwrite(sai.replace('.jpg',f'_{i//k}.jpg'),np.vstack([np.hstack(L[j:j+n]) for j in range(i,min(len(L),i+k),n)]))
