// node confere_gabarito.js : segue o copo certo em cada fase, confere a resposta, e que nenhum copo atravessa outro
const fs=require('fs');const{FASES,caminho}=new Function(fs.readFileSync(__dirname+'/ev.js','utf8')+';return{FASES,caminho}')();let ok=1;
for(const F of FASES){const C=caminho(F);let m=9,mt=0,vmax=0;const uso={};for(const[t0,d,a,b]of F.tr)for(const l of[a,b]){if((uso[l]||0)>t0+1e-6)throw`fase ${F.n}: lugar ${l} ocupado em ${t0}`;uso[l]=t0+d}
 let fimT=Math.max(...F.tr.map(e=>e[0]+e[1]),F.gira?F.gira[1]:0);for(let t=F.d1;t<F.r;t+=1/120)for(let i=0;i<C.N;i++){for(let j=0;j<i;j++){const p=C.pos(i,t),q=C.pos(j,t),D=Math.hypot(p[0]-q[0],p[1]-q[1]);if(D<m){m=D;mt=t}}const p=C.pos(i,t),q=C.pos(i,t+1/120);vmax=Math.max(vmax,Math.hypot(p[0]-q[0],p[1]-q[1])*120)}
 const L=C.occ.indexOf(F.ini),bom=L==F.resp&&m>=2*F.r0&&fimT<=F.c;ok&=bom;console.log('fase',F.n,'copos',C.N,'trocas',F.tr.length,'começa',F.ini,'termina',L,'resposta',F.resp,bom?'OK':'ERRO','| menor distância',m.toFixed(2),'em',mt.toFixed(2),'(mín',2*F.r0+')','| vel',vmax.toFixed(1),'| para em',fimT.toFixed(2),'| posição final',C.pos(F.ini,F.r).map(x=>x.toFixed(2)).join(','))}
process.exit(ok?0:1)
