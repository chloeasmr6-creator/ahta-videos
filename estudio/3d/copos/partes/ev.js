/* LISTA ÚNICA do jogo dos copos: animação, som e conferidor usam esta mesma lista.
 P: lugares na mesa [x,z] | ini: lugar onde a bola (ou o personagem) começa | tr: trocas [segundo, duração, lugar A, lugar B, sentido, 'f' = finta: vai e volta] | q: pergunta | c: contagem (3 passos) | r: resposta | resp: lugar final | gira: [começo, fim, voltas] da mesa inteira */
const FASES=[
{n:1,a:0,d0:.35,d1:.95,c:3.95,ps:.48,r:5.42,b:6.8,resp:0,ini:1,r0:.44,P:[[-1.2,0],[0,0],[1.2,0]],tr:[[1.15,.72,1,2,1],[2.0,.7,1,2,1],[2.85,.68,0,1,-1]]},
{n:2,a:6.8,d0:7.25,d1:7.75,c:10.85,ps:.47,r:12.27,b:13.1,resp:2,ini:0,r0:.44,P:[[-1.2,0],[0,0],[1.2,0]],tr:[[7.95,.46,0,1,1],[8.45,.4,1,2,-1,'f'],[8.88,.44,1,2,1],[9.36,.42,0,1,-1],[9.82,.42,1,2,-1],[10.28,.42,1,2,1]]},
{n:3,a:13.1,d0:13.6,d1:14.15,c:18.35,ps:.5,r:19.87,b:20.7,resp:1,ini:2,r0:.44,P:[[-.95,-.95],[.95,-.95],[-.95,.95],[.95,.95]],tr:[[14.4,.62,2,3,1],[15.08,.62,3,1,-1],[15.08,.62,0,2,-1],[15.76,.6,0,1,1],[16.42,.58,0,2,1],[16.42,.58,1,3,-1],[17.06,.56,2,3,1],[17.68,.55,3,1,1],[17.68,.55,0,2,1]]},
{n:4,a:20.7,d0:21.1,d1:21.6,c:25.65,ps:.47,r:27.07,b:27.95,resp:3,ini:0,r0:.44,P:[[-.95,-.95],[.95,-.95],[-.95,.95],[.95,.95]],tr:[[22.3,.52,0,2,1],[22.3,.52,1,3,-1],[22.86,.5,2,3,1],[22.86,.5,0,1,-1],[23.4,.5,3,1,1],[23.4,.5,0,2,1],[23.94,.48,1,0,-1],[23.94,.48,2,3,1],[24.46,.48,0,2,1],[24.98,.48,2,3,-1],[24.98,.48,0,1,1]]},
{n:5,a:27.95,d0:31.2,d1:31.75,c:36.3,ps:.55,r:37.97,b:39.1,resp:0,ini:2,r0:.5,P:[0,1,2,3,4].map(i=>[1.42*Math.sin(i*1.2566),1.42*Math.cos(i*1.2566)]),gira:[31.95,35.9,.8],tr:[[32.1,.5,2,3,1],[32.1,.5,0,1,-1],[32.65,.48,3,4,1],[32.65,.48,1,2,1],[33.18,.46,4,0,-1],[33.18,.46,2,3,1],[33.68,.45,0,1,1],[33.68,.45,3,4,-1],[34.17,.44,1,2,-1],[34.17,.44,4,0,1],[34.65,.43,2,1,1],[34.65,.43,3,4,1],[35.12,.43,1,0,-1],[35.12,.43,2,3,1]]}];
const suave=x=>{x=Math.min(1,Math.max(0,x));return .5-.5*Math.cos(Math.PI*x)};
const giro=(F,t)=>F.gira?F.gira[2]*Math.PI*2*suave((t-F.gira[0])/(F.gira[1]-F.gira[0])):0;
/* monta o caminho de cada copo; copo k começa no lugar k */
const caminho=F=>{const N=F.P.length,occ=F.P.map((_,i)=>i),seg=F.P.map(()=>[]);for(const[t0,d,a,b,s,f]of F.tr){const A=occ[a],B=occ[b];seg[A].push({t0,d,a,b,s,f});seg[B].push({t0,d,a:b,b:a,s,f});if(!f){occ[a]=B;occ[b]=A}}
 const lug=(k,t)=>{let L=k,S=null;for(const e of seg[k]){if(e.t0>t)break;if(t<e.t0+e.d){S=e;break}L=e.f?e.a:e.b}return[L,S]};
 const pos=(k,t)=>{const[L,S]=lug(k,t);let x,z;if(!S)[x,z]=F.P[L];else{const p=F.P[S.a],q=F.P[S.b],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,hx=p[0]-mx,hz=p[1]-mz,R=Math.hypot(hx,hz),m=(F.r0+.045)/R;let u=(t-S.t0)/S.d;const an=S.s*(S.f?Math.PI*.42*Math.sin(Math.PI*suave(u)):Math.PI*suave(u)),c=Math.cos(an),s=Math.sin(an)*m;x=mx+hx*c-hz*s;z=mz+hz*c+hx*s}
  const g=giro(F,t),c=Math.cos(g),s=Math.sin(g);return[x*c+z*s,z*c-x*s]};return{pos,lug,seg,occ,N}};
