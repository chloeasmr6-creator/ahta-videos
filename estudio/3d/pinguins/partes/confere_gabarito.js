// node confere_gabarito.js : conta entradas e saídas de cada fase e compara com a resposta
const fs=require('fs');const{FASES,dentro}=new Function(fs.readFileSync(__dirname+'/ev.js','utf8')+';return{FASES,dentro}')();let ok=1;
for(const F of FASES){let n=0;const D=new Set;let ant=-9;for(const[t,d,l,p]of F.ev){if(t<=ant)throw'ordem';if(l!==0&&F.up&&t-F.up<.3)throw'porta';ant=t;if(d=='e'){if(D.has(p))throw'já estava '+p;D.add(p);n++}else{if(!D.has(p))throw'não estava '+p;D.delete(p);n--}if(n<0)throw'negativo'}
 const P=F.ev.filter(e=>e[2]!==0).map(e=>e[0]),g=Math.min(...P.slice(1).map((t,i)=>t-P[i]));const m=n==F.resp&&dentro(F,F.r).length==n&&F.ev.at(-1)[0]<F.q;ok&=m;console.log('fase',F.n,'entram',F.ev.filter(e=>e[1]=='e').length,'saem',F.ev.filter(e=>e[1]=='s').length,'= dentro',n,'resposta',F.resp,m?'OK':'ERRO','menor intervalo na porta',g.toFixed(2),'s =',(g*F.v).toFixed(2),'de distância')}
process.exit(ok?0:1)
