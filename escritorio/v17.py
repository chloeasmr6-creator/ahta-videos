# página leve: código 3D fora, giro em pedaços json (o .bin era recusado), medidor de abertura
exec(open('v16.py').read())
import struct,numpy as np,os
s=open('base.html').read()
VERSAO=17
# --- pacotes
for h in 'nd':
    b=open(f'f/giro_{h}.bin','rb').read(); T=struct.unpack('<120I',b[:480]); o=480; q=[]
    for t in T:
        a=cv2.imdecode(np.frombuffer(b[o:o+t],np.uint8),1); o+=t
        q.append(base64.b64encode(cv2.imencode('.webp',cv2.resize(a,(660,704),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,60])[1].tobytes()).decode())
    for p in range(8): json.dump([q[(p*15-7+i)%120] for i in range(15)],open(f'f/g{p}{h}.json','w'),separators=(',',':'))
    json.dump({os.path.basename(x)[:-6]:base64.b64encode(cv2.imencode('.webp',cv2.resize(cv2.imread(x),(200,433),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,45])[1].tobytes()).decode() for x in __import__('glob').glob(f'f/*_{h}.jpg') if not os.path.basename(x).startswith('geral')},open(f'f/salas_{h}.json','w'),separators=(',',':'))
print('pacotes',[os.path.getsize(f'f/g{p}n.json')//1024 for p in range(8)],'salas',os.path.getsize('f/salas_n.json')//1024)
L=json.load(open('f/giro.json')); json.dump(L,open('f/lugares.json','w'),separators=(',',':'))
i=s.index("const GIRO="); j=s.index("\n",i); s=s[:i]+"const NG=120,GIRO=["+json.dumps(L[0],separators=(',',':'))+"];let ang=0,LUGARES=GIRO[0];"+s[j:]
def mini(h):
    a=cv2.resize(cv2.imread(f'f/geral_{h}.jpg'),(390,416),interpolation=cv2.INTER_AREA); return 'data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,34])[1].tobytes()).decode()
i=s.index("const MINI="); j=s.index("\n",i); s=s[:i]+"const MINI="+json.dumps({h:mini(h) for h in 'nd'})+";"+s[j:]
i=s.index(" const pacote=h=>"); j=s.index("\n const quadroGiro",i)
s=s[:i]+""" const pega=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r.json()});
 let posicoes=0;const pacote=(h,p)=>PAC[h+p]||=(posicoes||=pega('f/lugares.json').then(l=>l.forEach((v,i)=>GIRO[i]=v)).catch(e=>{posicoes=0;throw e}),Promise.all([pega('f/g'+p+h+'.json'),posicoes]).then(([l])=>{marca('giro');return l.map(t=>new Blob([Uint8Array.from(atob(t),c=>c.charCodeAt(0))],{type:'image/webp'}))}).catch(e=>{delete PAC[h+p];falha('giro',e);throw e}));
 const parte=k=>Math.floor(((k+7)%NG)/15),perto=async k=>{const h=hr(),p=parte(k);for(const q of[p,(p+1)%8,(p+7)%8])await pacote(h,q).catch(()=>{})};
 const foto=async(h,k)=>{const c=h+k;if(!FT.has(c)){const l=await pacote(h,parte(k));if(!FT.has(c)){const b=createImageBitmap(l[(k+7)%15]);b.catch(()=>FT.delete(c));FT.set(c,b)}while(FT.size>18){const[a,v]=FT.entries().next().value;FT.delete(a);v.then(b=>b.close?.()).catch(()=>{})}}return FT.get(c)};"""+s[j:]
r("G.width=780;G.height=832;","G.width=660;G.height=704;")
i=s.index(" {let ja=0;const vai=") if " {let ja=0;const vai=" in s else s.index("{let ja=0;const vai="); j=s.index("\n",i)
s=s[:i]+"""{let ja=0;const vai=async()=>{if(ja++)return;await perto(quadroGiro());for(const h of[hr()])pega('f/salas_'+h+'.json').then(v=>{SALAS[h]=v}).catch(e=>falha('salas',e))};F.addEventListener('playing',()=>{marca('filme');setTimeout(vai,600)},{once:true});setTimeout(vai,6000);C.addEventListener('pointerdown',vai,{once:true})}
 F.addEventListener('error',()=>falha('filme',F.error));Z.addEventListener('error',()=>falha('sala '+Z.dataset.n,Z.error));Z.addEventListener('playing',()=>marca('sala'));"""+s[j:]
r("else{ang=alvo;roda=0;pinta();descansa()}","else{ang=alvo;roda=0;pinta();descansa();perto(quadroGiro())}")
r("F.pause();poeSrc(Z,EQUIPE[sel].id+'_'+hr());","F.pause();{const t=SALAS[hr()]?.[EQUIPE[sel].id];Z.style.background=t?`url(data:image/webp;base64,${t}) center/cover`:''}poeSrc(Z,EQUIPE[sel].id+'_'+hr());")
r("function filme(){","const SALAS={};\nfunction filme(){")
r("LUGARES=GIRO[k];situa();const s=","LUGARES=GIRO[k]||LUGARES;situa();const s=")
r("LUGARES=GIRO[k];situa();if(k%15)","LUGARES=GIRO[k]||LUGARES;situa();if(k%15)")
# --- 3D em arquivo próprio, só para computador
a=s.index("async function montar3d(){"); b=s.index("const FILME=matchMedia")
open('3d.js','w').write("/* escritório 3D ao vivo, só no computador (o celular toca filmes) */\nglobalThis.montar3d="+s[a:b].rstrip()+";\n")
s=s[:a]+s[b:]
r("try{await carrega3d();","try{") if "try{await carrega3d();" in s else None
t=open('3d.js').read().replace("try{await carrega3d();","try{",1); open('3d.js','w').write(t)
i=s.index("const carrega3d="); j=s.index("\n",i)
s=s[:i]+"const traz=u=>new Promise((f,x)=>{const q=el('script');q.src=u;q.onload=f;q.onerror=()=>x(Error('não baixou '+u));document.head.append(q)});\nconst abre3d=async()=>{try{if(!window.THREE)await traz('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js');if(!globalThis.montar3d)await traz('3d.js');await montar3d()}catch(e){sem3d('O 3D não baixou. Confira a internet. O resto do aplicativo funciona normalmente.')}};"+s[j:]
r("setTimeout(montar3d,60)","setTimeout(abre3d,60)"); r("a.textContent='Montando o escritório…';montar3d()}","a.textContent='Montando o escritório…';abre3d()}")
# escopo aberto para o 3d.js enxergar
r("<script>\n{\n","<script>\n"); r("\n}\n</script></body>","\n</script></body>")
# --- medidor
r("const $=i=>document.getElementById(i)","""/* medidor: anota quanto esta abertura demorou neste aparelho (estado/abertura) */
const VERSAO="""+str(VERSAO)+""",MED={v:VERSAO},ERR=[];const marca=n=>{MED[n]??=Math.round(performance.now())},falha=(n,e)=>{ERR.length<8&&ERR.push(n+': '+String(e?.message||e?.code||e).slice(0,120))};marca('codigo');
addEventListener('error',e=>falha('erro',e.message));addEventListener('unhandledrejection',e=>falha('promessa',e.reason));
let presa=0;try{new PerformanceObserver(l=>l.getEntries().forEach(e=>presa+=e.duration)).observe({type:'longtask',buffered:true})}catch{}
async function relatorio(){try{if(!banco)return;const n=performance.getEntriesByType('navigation')[0],c=navigator.connection;await banco.doc('estado/abertura').set({...MED,quando:new Date().toISOString(),pagina:Math.round(n?.responseEnd||0),presa:Math.round(presa),pintou:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),rede:c?[c.effectiveType,c.downlink,c.rtt]:null,tela:[innerWidth,innerHeight,devicePixelRatio],aparelho:navigator.userAgent.slice(0,200),erros:ERR})}catch{}}
setTimeout(relatorio,15000);setTimeout(relatorio,45000);
const $=i=>document.getElementById(i)""")
r("guardar(cru);","guardar(cru);marca('agenda');")
r("banco=d;","banco=d;marca('banco');")
r("avHora=Date.now();avErro='';","avHora=Date.now();avErro='';marca('youtube');")
r(" if(!FILME)s.push(modoLeve());"," if(!FILME)s.push(modoLeve());s.push(el('small','Versão '+VERSAO));")
r('[data-filme] #chip{','[data-filme] body:not(.perto) #chip{')
open('base.html','w').write(s)
