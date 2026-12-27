# Filma o escritório 3D para o celular tocar como vídeo. uso: filma.py teste | geral | perto
import sys,time,base64,subprocess,os
arg=sys.argv[1:]; sys.argv=['x']
exec(open('t7.py').read())
MODO=arg[0]
H=open('index_v13.html').read()  # versão com 3D em todo aparelho (v13.py + montar.py)
def r(a,b):
    global H; assert H.count(a)==1,(H.count(a),a[:70]); H=H.replace(a,b)
r("NIVEL=escolha=='leve'||quedas>=1?2:matchMedia('(pointer:coarse)').matches||innerWidth<700?1:0","NIVEL=0")
r("$('aviso')?.remove();requestAnimationFrame(quadro);","$('aviso')?.remove();globalThis.FILME={cam,rend,cena,EQUIPE,ouvir,o,V,poe,rad,TOPO:0,sel(k){sel=k;ouvir.focar()},clima,enq(top,bot){},pinta(t,todas){anim.forEach(f=>f(t));for(const{m,f}of telas){const u=m.userData;u.x.textAlign='left';f(u.x,u.W,u.H,t);u.t.needsUpdate=true}},lum,X,Z0,Z1,ALT,cantos};")
r("ro.observe($('cena'));","")
r("rend.shadowMap.autoUpdate=false;","")
# telas sem número que envelhece
i=H.index(" publicacao(x,W,H,t){"); j=H.index("\n",i); H=H[:i]+" publicacao(x,W,H,t){bg(x,W,H,'#fff');for(let i=0;i<28;i++){const X=12+i%7*43,Y=34+Math.floor(i/7)*41;x.fillStyle='#ffe9b0';x.fillRect(X,Y,38,36);x.fillStyle=VM;x.fillRect(X+5,Y+16,28,5);x.fillStyle=PETR;x.fillRect(X+5,Y+25,28,5)}const k=Math.floor(t*1.5)%28;x.strokeStyle=INK;x.lineWidth=3;x.strokeRect(12+k%7*43,34+Math.floor(k/7)*41,38,36);barra(x,W,VM,'Agenda')},"+H[j:]
i=H.index(" analise(x,W,H,t){"); j=H.index("\n",i); H=H[:i]+" analise(x,W,H,t){bg(x,W,H,'#fff');for(let i=0;i<9;i++){const h=24+i*11+Math.sin(t*1.6+i)*7;x.fillStyle=i==8?VM:AM;x.fillRect(22+i*31,184-h,22,h)}x.fillStyle=INK;x.fillRect(16,184,288,3);barra(x,W,'#3b57a6','Números')},"+H[j:]
open('filme.html','w').write(H)
H=open('filme.html').read()
i=H.index(" anim.push(()=>{const k=nums?"); j=H.index("\n",i)
H=H[:i]+" anim.push(()=>{if(ult==='f')return;ult='f';x.fillStyle=INK;x.fillRect(0,0,W,H);x.textAlign='center';x.fillStyle=AM;F(x,74);x.fillText('1 vídeo por dia',260,92);x.fillStyle='#8fd3c8';F(x,58);x.fillText('e 1 Short',260,166);t.userData.t.needsUpdate=true})}"+H[j:]
G=MODO.startswith('geral')
if G: r("const TOPO=()=>L<A?","const TOPO=()=>1?14:L<A?"); r("BASE=()=>L<A?","BASE=()=>1?14:L<A?")
open('filme.html','w').write(H)
FPS=12
JS="""({i,noite,seg,fps,aq})=>{const f=FILME;f.clima(noite);f.cena.background=new THREE.Color(noite?'#1c1e45':'#ffc53a');f.sel(i);f.lum.visible=i<0;const o=f.o;
 for(let k=0;k<aq;k++)f.pinta(100+k*.05);
 window.__q=(n)=>{const t=100+n/fps,b=i>=0?Math.sin(n/fps/seg*Math.PI*2)*.07:0;f.poe(o.az+b,o.po,o.dist,o.alvo);f.pinta(t);f.rend.shadowMap.needsUpdate=true;f.rend.render(f.cena,f.cam);return f.rend.domElement.toDataURL('image/jpeg',.94).slice(23)};
 return f.EQUIPE.map(e=>{f.poe(o.az,o.po,o.dist,o.alvo);const p=(x,y,z)=>{const v=f.V(x,y,z).project(f.cam);return[+((v.x+1)/2).toFixed(4),+((1-v.y)/2).toFixed(4)]};return[...p(e.cx??1,.8,e.cz??16),...p(e.topo.x,e.topo.y,e.topo.z)]})}"""
def pagina(b):
    c=b.new_context(viewport={'width':450,'height':480} if G else {'width':390,'height':844},device_scale_factor=2 if G else 720/390); g=c.new_page()
    g.on('pageerror',lambda e:print('FALHA',e))
    g.route('**/three.min.js',lambda r:r.fulfill(body=lib,content_type='text/javascript')); g.route('**/fonts.g*',lambda r:r.abort())
    g.add_init_script("{const D=Date,d=new D(2026,11,28,10,10).getTime()-D.now();globalThis.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+d)}static now(){return D.now()+d}}}")
    g.goto('http://127.0.0.1:8123/filme.html'); g.wait_for_function('globalThis.FILME',timeout=120000); g.wait_for_timeout(5000); return g
os.makedirs('f',exist_ok=True)
if MODO=='teste' or MODO=='geralteste':
    with sync_playwright() as p:
        g=pagina(nav(p))
        for i,noite in ([(-1,0),(-1,1)] if G else [(3,0),(20,1),(8,0)]):
            t=time.time(); L=g.evaluate(JS,dict(i=i,noite=bool(noite),seg=6,fps=FPS,aq=2)); a=time.time()
            for n in range(4): d=g.evaluate('n=>__q(n)',n*9)
            open(f'f/t{i}_{noite}.jpg','wb').write(base64.b64decode(d)); print(i,noite,'prep %.1f'%(a-t),'quadro %.2f'%((time.time()-a)/4),L[0] if G else '')
import cv2,numpy as np,json as J
def grava(g,i,noite,seg,nome,X=8,crf=25):
    if os.path.exists(f'f/{nome}.mp4'): return
    L=g.evaluate(JS,dict(i=i,noite=bool(noite),seg=seg,fps=FPS,aq=3)); N=seg*FPS
    q=[cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate('n=>__q(n)',n)),np.uint8),1) for n in range(N+X)]
    for n in range(X): q[n]=cv2.addWeighted(q[n],(n+.5)/X,q[N+n],1-(n+.5)/X,0)
    q=q[:N]; h,w=q[0].shape[:2]; cv2.imwrite(f'f/{nome}.jpg',q[0],[1,80])
    e=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-profile:v','main','-crf',str(crf),'-preset','slow','-g','48','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',f'f/_{nome}.mp4'],stdin=subprocess.PIPE)
    for a in q: e.stdin.write(a.tobytes())
    e.stdin.close(); assert e.wait()==0; os.rename(f'f/_{nome}.mp4',f'f/{nome}.mp4'); print(nome,time.strftime('%H:%M:%S'),os.path.getsize(f'f/{nome}.mp4')//1024,'KB',flush=True); return L
if MODO=='geral':
    with sync_playwright() as p:
        g=pagina(nav(p))
        for n in (1,0):
            L=grava(g,-1,n,8,'geral_'+'dn'[n])
            if L: J.dump(L,open('f/lugares.json','w'))
if MODO=='fotos':
    with sync_playwright() as p:
        g=pagina(nav(p)); ids=g.evaluate('FILME.EQUIPE.map(e=>e.id)')
        for n in (1,0):
            for i,k in enumerate(ids):
                g.evaluate(JS,dict(i=i,noite=bool(n),seg=4,fps=FPS,aq=2)); a=cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate('__q(0)')),np.uint8),1); cv2.imwrite(f'f/{k}_{"dn"[n]}.jpg',a,[1,80])
        print('fotos ok')
if MODO=='perto':
    with sync_playwright() as p:
        g=pagina(nav(p)); ids=g.evaluate('FILME.EQUIPE.map(e=>e.id)')
        for n in (1,0):
            for i in [20]+list(range(20)): grava(g,i,n,4,ids[i]+'_'+'dn'[n],6,26)
# --- giro: 120 ângulos do escritório inteiro + um filme parado a cada 45 graus ---
NG=120
if MODO.startswith('geralgiro'):
    H=open('filme.html').read(); r("o.az=alto?.14:1.0","o.az=globalThis.GAZ??.14"); open('filme.html','w').write(H)
    import math
    def poe(g,k): g.evaluate('a=>{globalThis.GAZ=a}',.14+k*2*math.pi/NG)
    def foto(g,k,n):
        poe(g,k); L=g.evaluate(JS,dict(i=-1,noite=bool(n),seg=4,fps=FPS,aq=1)); return L,cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate('__q(0)')),np.uint8),1)
    with sync_playwright() as p:
        g=pagina(nav(p))
        if MODO=='geralgiroteste':
            cv2.imwrite('f/v.jpg',np.vstack([np.hstack([cv2.resize(foto(g,k,0)[1],(450,480)) for k in q]) for q in ((0,15,30,45),(60,75,90,105))])); sys.exit()
        if MODO=='geralgiro':
            for n in (1,0):
                partes=[];LL=[]
                for k in range(NG):
                    L,a=foto(g,k,n); LL.append([[round(v,3) for v in q[:2]] for q in L]); partes.append(cv2.imencode('.webp',cv2.resize(a,(780,832),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,72])[1].tobytes())
                import struct
                open(f'f/giro_{"dn"[n]}.bin','wb').write(struct.pack(f'<{NG}I',*map(len,partes))+b''.join(partes)); J.dump(LL,open('f/giro.json','w'),separators=(',',':')); print('giro',n,sum(map(len,partes))//1024,'KB',time.strftime('%H:%M:%S'),flush=True)
        if MODO=='geralgirofilmes':
            for n in (1,0):
                for k in range(1,8): poe(g,k*15); grava(g,-1,n,4,f'geral{k}_'+'dn'[n],6)
