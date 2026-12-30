/* ===== DESAFIO 2: alguém some ===== */
const LU=FC6.slice(0,4).concat('#ffd23e');
const fala=t=>SP.some(([a,b])=>t>a-.03&&t<b),diz=(q,g,base='sorri')=>q.boca(fala(g)?['aberta','o','aberta','reta','o','aberta'][Math.floor(g*8.5)%6]:base);
const nat=(S)=>t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5};
/* tela plana em pontos do vídeo (1080x1920), câmera parada: 1 unidade = 137.8 pontos */
const U=1/137.8,PX=(x,y)=>[(x-540)*U,(960-y)*U],plano=(S,cor)=>{S.s.background=new T.Color(cor);S.luz({sol:'#fff0d8',si:2.4,hc:'#e6ecff',hg:'#8a7a80',hi:.9,d:[20,40,60],raio:9,foco:[0,0,0]});S.exp=.95;S.env=.55;S.cam([[0,[0,0,10],[0,0,0]],[1,[0,0,10],[0,0,0]]],{mao:0});return nat(S)};
const estG=(r,e=.12)=>{const P=[];for(let j=0;j<10;j++){const k=j%2?r*.48:r,b=PI/2+j*PI/5;P.push([Math.cos(b)*k,Math.sin(b)*k])}return ext(P,e,.05)};
/* placar das 5 fases */
const placar4=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,bx(4.2,1.15,.34,.35),M('#1b2233',.4,.3),0,0,-.12);add(g,bx(4.3,1.25,.2,.38),M('#ffc42e',.3,.4),0,0,-.2);const L=LU.map((c,i)=>{const m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0,roughness:.35});m.userData.f=1;const o=gr(g,-1.6+i*.8,0,.1);add(o,bo(.34,28,20),m,0,0,0,{s:[1,1,.5]});placa(o,String(i+1),0,0,.2,.38,{fixa:1,cor:'#fff'});const h=brilho(o,0,0,.24,.01,c,.55);return{m,h,o,c}});
 return{g,f(n,t,k=1){L.forEach((l,i)=>{const v=i<n-1?1:i==n-1?cl(k):0;l.m.color.copy(C(C(l.c,'#1a2030',.75),l.c,v));l.m.emissiveIntensity=v*(i==n-1?.45+.08*Math.sin(t*7):.22);l.h.scale.setScalar(.001+v*(i==n-1?1.5:.8));l.o.scale.setScalar(1+(i==n-1?.32*Math.sin(cl(k)*PI)+.14*v:0))})}}};
/* cartão de fase: o placar cai com baque e o menino olha */
const cartao=(a,b,n,cor,c2,o={})=>cena(a,b,S=>{S.est(cor,{cor2:c2});raios(S,'#ffffff',.12);const q=heroi(S.s,{roupa:o.r}),L=placar4(S.s,0,3.7,-.2,.62);for(const s of[-1,1])add(L.g,cy(.05,.05,6,10),M('#1b2233',.4,.4),s*1.3,3.5,-.15);L.g.traverse(o=>o.castShadow=false);const v=nat(S);
 S.cam([[0,[.1,2.72,3.75],[0,2.72,0]],[1,[0,2.7,3.35],[0,2.7,0]]],{rola:t=>treme(t,.13,.05)});
 return t=>{v(t);const im=t>.13?Math.exp(-(t-.13)*6):0,c=t<.13?1-(t/.13)**2:0,k=o.todas?0:sm(.2,.4,t);L.g.position.y=3.72+c*2.4;L.g.scale.set(.55*(1+.1*im),.55*(1-.16*im),.55);const nn=o.todas?Math.min(4,1+Math.floor((t-.2)/.24)):n;L.f(nn,t,o.todas?1:k);L.g.rotation.z=.05*Math.sin(t*14)*Math.exp(-t*3);
  q.vive(t+.4);q.boc(0,t);q.pal(0);q.cenho(-.2);q.susto(.6*im);q.malandro(0);diz(q,t+a);q.olha(0,.85*(1-sm(.75,1,t)));q.hd.rotation.x+=-.14*(1-sm(.75,1,t));q.hd.rotation.z=.05*Math.sin(t*4);q.g.position.set(0,-.12*im+.03*Math.abs(Math.sin(t*6)),1.05)}});

const LUG=[[-.98,0,0,3],[0,0,0,1],[.98,0,0,9],[-1.38,.76,-.7,4],[-.46,.76,-.7,5],[.46,.76,-.7,8],[1.38,.76,-.7,2],[-.98,1.5,-1.4,6],[0,1.5,-1.4,7],[.98,1.5,-1.4,10]];
const turma=(p,fora=[])=>LUG.map(([x,y,z,i],n)=>fora.includes(n)?null:{q:fixa(tipo(p,i,{x,y,z,...(i==10?{pele:'#8d5a3b',cab:'#1a1210',corte:'cachos',roupa:'#ff7a3c'}:{})})),x,y,z,n,s:n*1.7}).filter(Boolean);
