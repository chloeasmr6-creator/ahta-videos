# gera a fatia N de T do filme. pedido.json: {"w":1440,"spp":48,"passo":1,"cenas":null}
import sys,os,json,time,subprocess,glob
import cenas as C,sala as S
from sala import limpa,render
FPS=24;ORDEM=['1','2','3','4','5','6a','6b','7','8'];PESO={'1':1.,'2':.75,'3':1.1,'4':1.1,'5':.6,'6a':.75,'6b':.6,'7':1.15,'8':.8}
def quadros(p):
    L=[]
    for q in p.get('cenas') or ORDEM:
        for i in range(0,round(C.CENAS[q][1]*FPS),p.get('passo',1)):L.append((q,i))
    return L
if __name__=='__main__':
    n,t=int(sys.argv[1]),int(sys.argv[2]);p=json.load(open('pedido.json'));L=quadros(p);tot=sum(PESO[q] for q,_ in L);ac=0;M=[]
    for q,i in L:
        if n<=ac/tot*t<n+1:M.append((q,i))
        ac+=PESO[q]
    os.makedirs('fr',exist_ok=True);W=p['w'];H=int(round(W*804/1920/2)*2);at=None;print(n,len(M),M[:1],M[-1:],flush=True)
    for q,i in M:
        if q!=at:S.FOG=None;limpa();fn,d=C.CENAS[q];f,ex=fn(d);at=q
        t0=time.time();f(i/FPS);S.bpy.context.scene.cycles.seed=i;render(os.path.abspath(f'fr/{q}_{i:04d}.png'),W,H,p['spp'],claro=ex);print('Q',q,i,'%.1f'%(time.time()-t0),flush=True)
