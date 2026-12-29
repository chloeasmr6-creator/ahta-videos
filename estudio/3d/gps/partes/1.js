/* ================= PARTE 1: 0 a 28.55 ================= */
{
/* espaço: fundo em degradê, estrelas, sem chão */
const esp=(S,a,b,o={})=>{S.est(a,{cor2:b,chao:0,po:0,raio:12,hi:.95,d:[34,40,52],...o});return S.s};
const intg=(p,x,y,z,h,cor=AM)=>placa(p,'?',x,y,z,h,{fixa:1,cor});
const nota=(p,cor)=>{const g=gr(p),m=emis(cor,.35);add(g,bo(.15,16,12),m,0,0,0,{s:[1.2,.85,.7],rz:.4});add(g,cap(.032,.52,6,10),m,.15,.32,0);add(g,cap(.045,.2,6,10),m,.25,.55,0,{rz:.9});return g};
/* celular preso na mão i, com a tela virada para o rosto. f(frente,cotovelo,inclina) */
const naMao=(q,i=1,s=.27)=>{const c=celular(q.bra[i].m,{s});c.position.set(0,-.06,.1);c.f=(fr,co,k=.4)=>c.rotation.set(fr+co+k,PI,0);return c};
/* prende algo na superfície de uma bola de raio r, girado a em torno de z e b em torno de x */
const naBola=(p,r,a,b=0)=>{const g=gr(p);g.rotation.order='ZXY';g.rotation.set(b,0,a);return gr(g,0,r,0)};
const feixe=(p,A,B,r0,r1,cor,op=.3)=>{const a=V(...A),b=V(...B),d=b.clone().sub(a),m=new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false,side:2});const q=add(p,new T.CylinderGeometry(r0,r1,d.length(),28,1,true),m);q.position.copy(a.clone().add(b).multiplyScalar(.5));q.quaternion.setFromUnitVectors(V(0,-1,0),d.normalize());return q};
const cacto=(p,s=1)=>{const g=gr(p),m=M('#3f8f4a',.8);g.scale.setScalar(s);add(g,cap(.2,1.1),m,0,.7,0);for(const k of[-1,1]){add(g,cap(.11,.3),m,k*.32,.75+k*.12,0,{rz:PI/2});add(g,cap(.11,.35),m,k*.5,1+k*.12,0)}return g};

/* 1. satélite vendado vindo para a câmera */
cena(0,2.2,S=>{semente(101);const p=esp(S,'#2b55b0','#0a1238');estrelas(p,170,55);
 const e=terra(p,-1.5,-10.6,-7,9.6,{luz:.2});e.b.rotation.x=-.8;
 const s=sat(p,{s:1.12,cor:SC[1],venda:1});s.boca('o');
 const o=[sat(p,{x:-6.6,y:.9,z:-7,s:.8,cor:SC[0],venda:1,ry:.4,fase:1}),sat(p,{x:7,y:.2,z:-8,s:.85,cor:SC[3],venda:1,ry:-.4,fase:2})];o.forEach(x=>x.boca('reta'));
 const Q=[intg(p,-2.4,1.6,1,.95),intg(p,2.5,1.45,.6,1.1,'#fff'),intg(p,3.2,-1.3,1.4,.9)];
 S.cam([[0,[-1.7,.5,9],[0,.15,0]],[.5,[.2,.2,8.6],[0,.2,0]],[1,[1.5,-.3,8.2],[0,.2,0]]],{vz:.63});
 return t=>{const u=t/2.2;s.g.position.set(Math.sin(t*2.2+.4)*.28,mix(-.25,-.6,u)+Math.sin(t*3)*.1,mix(.7,1.9,u*u));s.g.rotation.set(.1,Math.sin(t*2.6)*.3,Math.sin(t*2.1+.6)*.13);
  s.vive(t);s.luz(.5+.5*Math.sin(t*8));s.boca(t>1.15?'aberta':'o');
  s.braco(0,.75+Math.sin(t*7)*.55,.35+Math.sin(t*9)*.35,.95+Math.sin(t*5)*.35);s.braco(1,.75+Math.cos(t*7+.5)*.55,.35+Math.cos(t*8)*.35,.95+Math.cos(t*5)*.35);
  o.forEach((x,i)=>{x.vive(t);x.g.position.x=(i?6.4:-7)+Math.sin(t*1.5+i)*.5;x.g.rotation.z=Math.sin(t*2+i*2)*.25;x.braco(0,1+Math.sin(t*8+i)*.6,.4);x.braco(1,1+Math.cos(t*8+i)*.6,.4)});
  Q.forEach((q,i)=>{q.position.y=[1.2,1.05,-1.35][i]+Math.sin(t*3+i*2)*.1;q.rotation.z=Math.sin(t*4+i)*.25});e.b.rotation.y=-.65+t*.05}});
hud(-.6,3.9,'O SATÉLITE NÃO SABE!',{y:140,s:92,cor:AM});

/* 2. despenca do céu até a rua */
cena(2.2,3.9,S=>{semente(102);const p=rua(S,{ceu:'dia',cx:-5.5,amb:{d:[30,55,60]}});const q=gente(S.s,{z:3.2});
 const N=[[-3.4,36,6],[3.6,31,7],[-3.8,25,8],[4,19,9],[-4.4,14,8]].map(([x,y,z])=>nuvem(S.s,x,y,z,.9));
 const sa=satM(S.s,0,6.3,-3.4,1.5,SC[1]);const ra=[];for(let i=0;i<8;i++)ra.push(fumo(S.s,0,0,0,.4,'#fff',.5));
 S.cam([[0,[0,44,9.5],[0,0,2.6]],[.3,[.3,20,11.5],[0,1,2.8]],[.55,[.4,3.6,9.2],[0,2.3,3]],[1,[-.5,1.35,7.9],[0,2.45,3]]],{vz:.66,fov:40});
 return t=>{q.vive(t);q.boca('aberta');q.cenho(.7);q.olha(0,.8);q.hd.rotation.x=-.24;const k=Math.sin(t*13)*.32;q.braco(0,2.55+k,.1,.25);q.braco(1,2.55-k,.1,.25);const j=Math.abs(Math.sin(t*7.5));q.quad.position.y=.98;q.g.position.y=j*.22+.12;q.per.forEach(e=>{e.o.rotation.x=-.25*j;e.j.rotation.x=.45*j});
  const x=-9+t*7.2;sa.position.x=x;sa.rotation.set(.35,.2,Math.sin(t*4)*.08);ra.forEach((f,i)=>{f.position.set(x-1.3-i*.45,6.3,-3.4);f.material.opacity=.55*(1-i/8);f.scale.setScalar(.35+i*.07)});}});

/* 3. satélite distraído lixando a unha e assobiando */
cena(3.9,5.85,S=>{semente(103);const p=esp(S,'#7a4fc0','#2a1a66');estrelas(p,150,55);
 const e=terra(p,5.4,-5.2,-6,4.4,{luz:.25});const s=sat(p,{s:1.34,cor:SC[1],y:-.2,ry:-.12});
 const li=gr(s.br[1].f,0,-.42,.12);li.rotation.z=1.2;add(li,bx(.95,.15,.05,.02),M('#ff6f91',.7),-.2,0,.06);add(li,bx(.8,.11,.06,.02),M('#ffd9c9',.95),-.2,0,.07);
 const N=['#ffcf4a','#7fe0c0','#ff9ab0'].map(c=>{const n=nota(p,c);n.children.forEach(o=>o.castShadow=false);return n}),po=[];for(let i=0;i<8;i++)po.push([add(p,bo(.03,6,5),LUZ('#ffe9b0')),R(),R()]);
 S.cam([[0,[1.7,.7,7.4],[.1,0,0]],[.6,[.5,.35,6.5],[0,.1,0]],[1,[-.6,.1,6.1],[0,.12,0]]],{vz:.62});
 return t=>{const k=sm(1.22,1.42,t),r=Math.sin(t*19)*(1-k);s.vive(t);s.boca(k>.5?'reta':'o');s.corpo.rotation.z=Math.sin(t*3)*.07*(1-k);s.corpo.position.y=.08*Math.sin(t*3)+.12*k;
  s.olha(mix(.35,0,k),mix(-.85,.35,k));s.sono=mix(.42,.3,k);s.pal(s.sono);
  s.braco(0,mix(-.38,1.35,k),mix(-1,1.05,k),mix(.95,.25,k));s.braco(1,mix(-.32+r*.1,1.35,k),mix(-.8+r*.14,1.05,k),mix(.95,.25,k));li.visible=k<.3;
  N.forEach((n,i)=>{const w=(t*.75+i/3)%1;n.position.set(1.25+w*2,-.55+w*1.7+Math.sin(w*9+i)*.18,1.7);n.rotation.z=Math.sin(t*5+i)*.3;pop(n,1.25*Math.sin(PI*w)*(1-k))});
  po.forEach(([o,a,b])=>{const w=(t*1.8+a)%1;o.position.set((b-.5)*.8,-.95-w*.9,2);o.visible=k<.2});e.b.rotation.y=-.65+t*.12}});
hud(4.05,5.8,'NEM SABE QUE VOCÊ EXISTE',{y:140,s:92,cor:AM});

/* 4. tira o celular, desconfiado */
cena(5.85,7.05,S=>{semente(104);rua(S,{ceu:'dia',dx:3.4,cx:6,amb:{d:[50,55,50]}});const q=gente(S.s,{x:0,z:3.2,ry:.72}),c=naMao(q,1,.3);
 S.cam([[0,[-1.9,2.6,8],[.15,1.9,3.2]],[1,[-.7,2.3,6.9],[.2,2.02,3.2]]],{vz:.6,fov:37});
 return t=>{const k=mola(t,.08,.4),f=mix(-.2,.75,k),co=mix(.3,1.35,k);q.vive(t);q.braco(1,.12,f,co,-.35*k);c.f(f,co,.35);q.braco(0,.35,-.25,1.2,-.9);q.boca('reta');q.cenho(-.9);q.olhos[0].so.position.y=.285+.07*k;q.olhos[0].so.rotation.z=PI/2+.25;q.sono=0;q.pal(t%3<.02?0:.3);
  const e=t>.72&&t<1.05;q.olha(e?.75:.2,e?.1:-.6);q.hd.rotation.set(.16,-.1-.3*sm(.68,.8,t),.12*k);q.tor.rotation.x=.06*k}});

/* 5. o alfinete despenca na tela enorme e acerta */
cena(7.05,8.85,S=>{semente(105);S.est('#ff8f5a',{cor2:'#c9452f',raio:9,d:[24,60,40]});const p=S.s;
 const G=gr(p,0,1.75,0);G.rotation.x=-.88;const c=celular(G,{s:2.45,rz:PI/2,cor:'#2b3350'}),m=c.t;
 const sh=add(m,new T.PlaneGeometry(1.34,2.76),new T.ShadowMaterial({opacity:.3}),0,0,.004);sh.receiveShadow=true;
 const ru=add(m,new T.PlaneGeometry(1.34,.085),LUZ('#ff5a2a'),0,0,.008);
 const CS=[],K=['#ef8f72','#7fc0c4','#f2b95a','#d9a0c8','#8fce72','#fff3dc'];for(let i=0;i<4;i++)for(const j of[0,3,4,5,6,7]){if((i*5+j*3)%11==4)continue;const X=-.5025+i*.335,Y=1.2075-j*.345,h=.13+hs(i,j)*.17,g=gr(m,X,Y,0);add(g,bx(.2,.2,h,.02),M(K[(i+j*2)%6],.8),0,0,h/2);add(g,new T.ConeGeometry(.16,.11,4),M(K[(i+j*2+3)%6],.8),0,0,h+.05,{rx:PI/2,ry:PI/4});CS.push([g,i*.03+j*.02,Math.hypot(X,Y)])}
 const a=pino(m,0,0,.01,.44);a.rotation.x=PI/2;const pt=ponto(m,0,0,.012,.62);
 const an=[0,1,2].map(()=>add(m,ro(.3,.018),LUZ('#ffffff',{transparent:true,opacity:0,depthWrite:false}),0,0,.05));
 const q=gente(p,{x:-1.75,y:1.35,z:-2.55,s:1.1,ry:.25});
 S.cam([[0,[-1.5,6.2,8.6],[0,2.55,-.5]],[.3,[-.4,5.5,8.4],[0,2.5,-.5]],[1,[1.1,4.8,7.3],[0,2.45,-.6]]],{vz:.72,fov:38});sobe(S,-.5,0);
 return t=>{const h=t<.45?mix(1.9,0,(t/.45)**2):t<.8?.42*4*((t-.45)/.35)*(1-(t-.45)/.35):t<1?.1*4*((t-.8)/.2)*(1-(t-.8)/.2):0;a.position.z=.01+h;const am=t>.45?Math.exp(-(t-.45)*5)*Math.sin((t-.45)*24):0;a.scale.set(.44*(1+am*.25),.44*(1-am*.3),.44*(1+am*.25));a.rotation.z=t<.45?Math.sin(t*20)*.2:0;
  const v=sm(.45,.85,t);ru.scale.x=v+.001;ru.visible=t>.45;pt.visible=t>.45;pt.f(t);an.forEach((o,i)=>{const w=cl((t-.45-i*.13)/.7);o.scale.setScalar(.4+w*2.6);o.material.opacity=w>0?.9*(1-w):0});
  CS.forEach(([g,d,r])=>{const w=Math.exp(-Math.pow((t-.45)*3.2-r,2)*22)*(t>.45);g.position.z=w*.13;g.scale.z=mola(t,-.12+d*.5,.4)+.001});
  G.position.y=1.75-(t>.45?Math.exp(-(t-.45)*7)*.16*Math.cos((t-.45)*20):0);
  const s=sm(.45,.6,t);q.vive(t);q.boca(t<.5?'o':'aberta');q.cenho(.9);q.olha(0,mix(.4,-.7,s));q.hd.rotation.x=.12+.08*s;q.g.position.y=mix(1.15,1.28,mola(t,.45,.45));q.braco(0,mix(.5,2.5,mola(t,.5,.4))+Math.sin(t*14)*.14*s,mix(1.4,.1,s),.5);q.braco(1,mix(.5,2.5,mola(t,.5,.4))-Math.sin(t*14)*.14*s,mix(1.4,.1,s),.5)}});
hud(7.5,8.8,'E ACERTA!',{y:140,s:110,cor:AM});

/* 6. o segredo: um relógio sai de dentro do satélite */
cena(8.85,10.9,S=>{semente(106);S.est('#8a3f8f',{cor2:'#33164f',raio:9,d:[20,60,44]});const p=S.s;
 const s=sat(p,{x:1.35,y:1.75,s:1.45,cor:SC[1]});const tr=s.corpo.children[2];const tp=gr(s.corpo,-.98,.86,0);tp.add(tr,s.at);tr.position.set(.98,.06,0);s.at.position.set(1.48,.12,0);
 add(s.corpo,bx(1.7,.03,1.3,.01),LUZ('#3a1c08'),0,.955,0);
 const re=relogio(s.corpo,0,0,0,.76,{cor:'#e8b64c'});re.g.children[0].material.metalness=.55;const lz=new T.PointLight('#ffc860',0,14,1.4);lz.position.set(0,1.3,.9);s.corpo.add(lz);
 const RA=gr(p,1.35,5,-1.6);for(let i=0;i<12;i++){const q=gr(RA);q.rotation.z=i*PI/6;add(q,new T.ShapeGeometry(new T.Shape([[-.12,.6],[.12,.6],[.8,7],[-.8,7]].map(v=>new T.Vector2(...v)))),LUZ('#ffd673',{transparent:true,opacity:.26,depthWrite:false}))}
 const h=brilho(p,1.35,4.6,-1.2,.01,'#ffc850',.8);const q=gente(p,{x:-2.55,z:1,ry:.75,s:1.12});
 S.cam([[0,[-1.6,2.6,8.4],[-.2,2.25,0]],[.45,[-.6,3,9],[-.2,2.7,0]],[1,[1.1,3.4,10],[-.1,3,0]]],{vz:.7});
 return t=>{const ab=mola(t,.35,.5),k=mola(t,.75,.75),v=sm(.9,1.4,t);s.vive(t);tp.rotation.z=1.9*ab;re.g.position.y=1.78*k;re.g.rotation.y=(1-k)*3+Math.sin(t*3)*.16;re.h(10+t*.2,10+t*12);re.seg(t*.6);lz.intensity=22*ab;RA.rotation.z=t*.35;RA.scale.setScalar(v+.001);RA.position.y=4.5;h.scale.setScalar(6*v+.01);
  s.olha(-.1,mix(-.1,1,ab));s.boca(k>.3?'aberta':'sorri');s.braco(0,mix(.4,2.2,k),.2);s.braco(1,mix(.4,2.2,k),.2);
  q.vive(t);q.olha(.45,mix(.1,.75,k));q.cenho(.85);q.boca(k>.3?'aberta':'o');q.hd.rotation.set(mix(.05,-.22,k),.05,-.1);q.tor.rotation.x=mix(.22,-.02,k);q.g.position.y=.12*Math.sin(PI*cl((t-1.2)/.35));q.braco(1,.3,mix(.4,1.5,k),mix(1.9,.35,k));q.braco(0,.4,.3+.9*k,1.7,-.4)}});

/* 7. dois relógios: o do espaço corre mais */
cena(10.9,13.25,S=>{semente(107);S.est('#4aa0dc',{chao:0,po:0,raio:12,d:[26,48,50],hi:.95});const p=S.s;
 const f=add(p,new T.PlaneGeometry(70,40),LUZ('#fff',{map:pin(16,512,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);[[0,'#ffe2b0'],[.42,'#bfe6f4'],[.5,'#5aa9e0'],[.585,'#2d5fb8'],[.64,'#16256a'],[1,'#0b1242']].forEach(([a,c])=>g.addColorStop(a,c));x.fillStyle=g;x.fillRect(0,0,w,h)})}),0,4,-16);f.material.toneMapped=false;
 for(let i=0;i<40;i++)add(p,bo(.045+hs(i,5)*.05,6,5),LUZ('#e8eeff'),(hs(i,3)-.5)*26,5.6+hs(i,4)*7,-13);
 add(p,bo(26,64,48),M('#7cb850',.95),0,-26,-2);casa(p,-6.6,-4.4,{y:-.95,cor:'#f2b95a',ry:.2,l:4.4,h:2.6,d:4});arvore(p,3.6,-3.4,.8,0,-.6);arvore(p,5.6,-2.6,.95,0,-.8);nuvem(p,-1.6,3.1,-9,.55);nuvem(p,6,2.6,-9,.6);
 const a=relogio(p,-2.7,1.42,0,1.02,{cor:VM,pe:1}),b=relogio(p,1.5,4.05,0,1.08,{cor:PET}),s=sat(p,{x:4.75,y:4.1,s:.62,cor:SC[1],ry:-.35}),q=gente(p,{x:.1,z:.6,s:.78,ry:.1});
 const R1=ro(1.42,.05),L=[0,1].map(()=>add(p,R1,LUZ(AM,{transparent:true,opacity:0,depthWrite:false}),1.5,4.05,.1));
 S.cam([[0,[-1.8,2,8.4],[-1.4,2,0]],[.42,[-.3,3,11.2],[.3,2.95,0]],[1,[.7,3.4,10.5],[.6,3.05,0]]],{vz:.74});sobe(S,-.15,0);
 return t=>{const x=Math.max(0,t-.9),v=t*4+x*x*17;a.h(10+t*4/60,8+t*4);a.seg(t*.5);b.h(10+v/60*2.2,8+v);b.seg(t*.5+x*x*.9);const w=Math.sin(t*PI*2);a.g.rotation.z=w*.04;a.g.position.y=1.42;b.g.rotation.z=Math.sin(t*(t>.9?22:6))*.045;b.g.position.y=4.05+Math.sin(t*2)*.07;L.forEach((o,i)=>{const u=((t-.9)*1.5+i/2)%1;o.position.y=b.g.position.y;o.scale.setScalar(.95+u*.24);o.material.opacity=t>.9+i/3?.8*(1-u):0});
  s.vive(t);s.g.position.y=4.1+Math.sin(t*2+1)*.08;s.olha(-.9,0);s.boca(t>1.2?'aberta':'sorri');s.braco(0,1.4,.2);
  const u=sm(.55,.85,t);q.vive(t);q.olha(mix(-.8,.4,u),mix(-.1,.9,u));q.hd.rotation.set(-.32*u,mix(-.6,.35,u),0);q.boca(t>1.1?'aberta':'o');q.cenho(.7);q.braco(1,mix(.2,.55,u),mix(0,2.3,u),.2);q.braco(0,mix(1.2,.3,u),.2,.4)}});
hud(12.05,13.2,'LÁ O TEMPO CORRE MAIS',{y:140,s:92,cor:AM});

/* 8. da rua até a Terra inteira */
cena(13.25,15.1,S=>{semente(108);S.est('#58b4e6',{cor2:'#2f7fc4',chao:0,po:0,raio:9,d:[24,50,46],hi:.95});const p=S.s,e=estrelas(p,190,75);
 const B=gr(p,0,-5,0);terra(B,0,0,0,5,{luz:.2}).b.rotation.set(.2,-.65,0);const gm=M('#6fb04a',.95);add(naBola(B,4.99,0),bo(1.9,40,16),gm,0,-.03,0,{s:[1,.07,1]});
 const C5=['#f2b95a','#ef8f72','#7fc0c4','#d9a0c8'];[[-.27,-.12],[.27,-.12],[-.12,-.27],[.13,-.27]].forEach(([a,b],i)=>{const g=naBola(B,4.98,a,b),h=casa(g,0,0,{cor:C5[i],js:[0],jan:'#cfeaf5',l:4.4});h.scale.setScalar(.2)});[[-.2,.08],[.2,.06],[-.34,.02],[.35,.03],[0,-.3]].forEach(([a,b])=>arvore(naBola(B,4.98,a,b),0,0,.32));
 const q=gente(p,{s:.78,y:.08,z:.15});const N=[[-1.15,1.9],[1.15,2],[.9,1.1]].map(([x,y],i)=>intg(p,x,y,.3,[.62,.72,.5][i],[AM,'#fff',AM][i]));const nu=[-1,1].map(k=>nuvem(p,k*3.1,2.3,-1.5,.35));
 const O=[];for(let i=0;i<8;i++)O.push([satM(p,0,0,0,1.15,SC[i%4]),PI/2+.72+i*(PI*2-1.55)/7]);const u=S.fundo.material.uniforms,a0=new T.Color('#58b4e6'),b0=new T.Color('#2f7fc4'),a1=new T.Color('#2f57b4'),b1=new T.Color('#0a1238');
 S.cam([[0,[.5,1.75,4.3],[0,1.6,0]],[.36,[.2,1.9,5.8],[0,1.8,0]],[.72,[-1,1,19.5],[0,-1.2,0]],[1,[-1.8,.6,21.5],[0,-1.7,0]]],{vz:.68});
 return t=>{const k=sm(.6,1.25,t);u.a.value.copy(a0).lerp(a1,k);u.b.value.copy(b0).lerp(b1,k);e.visible=k>.05;e.material.color.set('#dfe8ff').multiplyScalar(1);e.material.transparent=true;e.material.opacity=k;nu.forEach((n,i)=>{n.position.x=(i?1:-1)*(3.1+t*.5)});
  q.vive(t);q.boca(t>.9?'o':'reta');q.cenho(-.5);q.olhos[1].so.position.y=.36;q.olha(.5,.7);q.hd.rotation.set(-.08,.1,.16+Math.sin(t*4)*.05);q.braco(1,2.38+Math.sin(t*20)*.06,.12,0,1.2+Math.sin(t*20)*.1);q.braco(0,.55,-.1,1.4,-1.1);
  N.forEach((n,i)=>{n.pop?.(1);n.scale.setScalar(1);n.scale.set(n.userData.e[0]*mola(t,.1+i*.16,.4)+.001,n.userData.e[1]*mola(t,.1+i*.16,.4)+.001,1);n.position.y=[1.9,2,1.1][i]+Math.sin(t*4+i)*.08;n.rotation.z=Math.sin(t*5+i*2)*.2});
  O.forEach(([o,f],i)=>{const a=f+(t-1.2)*.22;o.position.set(Math.cos(a)*8.2,-5+Math.sin(a)*6.9,Math.sin(a+i)*1.5);o.rotation.z=a;o.visible=k>.3})}});
hud(13.5,15.05,'COMO FUNCIONA ISSO?',{y:150,s:110,cor:AM});

/* 9. enxame de 30 satélites */
cena(15.1,19.7,S=>{semente(109);const p=esp(S,'#23489c','#080d2c',{raio:9});estrelas(p,200,60);const G=gr(p);G.rotation.set(.2,0,-.18);const e=terra(G,0,0,0,1.75,{luz:.16});brilho(p,0,0,-1.6,6.6,'#5fb4ff',.4);
 const O=[],R0=4.15;for(let k=0;k<6;k++){const g=gr(G);g.rotation.order='YXZ';g.rotation.set(.96,k*PI/3,0);const r=add(g,ro(R0,.012,PI*2,110),LUZ(SC[k%4],{transparent:true,opacity:.42,depthWrite:false}));r.rotation.x=PI/2;for(let i=0;i<5;i++)O.push([satM(g,0,0,0,.62,SC[(k+i)%4]),i*PI*2/5+k*.42,k,i])}
 const ord=O.map((_,i)=>(i*11)%30);const H=O.map(([o],i)=>brilho(o,0,0,.2,1.3,SC[(O[i][2]+O[i][3])%4],.35));
 S.cam([[0,[.6,-1.2,5],[0,1.5,0]],[.2,[-1.4,.4,6.6],[0,1.1,0]],[.44,[-3,2.2,12.2],[0,.15,0]],[.75,[1,3,12.6],[0,.7,0]],[1,[4,1.4,11.8],[0,.75,0]]],{vz:.6,fov:40});sobe(S,-.2,-.35);
 return t=>{e.b.rotation.y=-.65+t*.28;O.forEach(([o,f],i)=>{const v=ord[i]<4?1:mola(t,1.95+ord[i]*.052,.35),a=f+t*.5+Math.max(0,t-3)*.55;o.position.set(Math.cos(a)*R0,0,Math.sin(a)*R0);o.rotation.y=-a+PI/2;pop(o,.62*v*(1+.5*vai(t,1.95+ord[i]*.052,2.35+ord[i]*.052,.15)))})}});
hud(17.1,19.6,'CERCA DE 30',{y:140,s:110,cor:AM});

/* 10. a régua de 20 mil quilômetros */
cena(19.7,22.35,S=>{semente(110);const p=esp(S,'#35a3b5','#12506e',{raio:9});for(let i=0;i<16;i++)add(p,bo(.05+hs(i,1)*.05,8,6),LUZ('#d8f4fa'),(hs(i,2)-.5)*22,(hs(i,3)-.4)*11,-8);
 const e=terra(p,-4,-.55,0,1.6,{luz:.18}),X0=-2.4,LG=5.05;const q=gente(p,{x:-4,y:.98,s:.62,ry:.6});
 const G=gr(p,X0,-.55,.1),bar=add(G,bx(1,.5,.12,.04),emis('#ffd24a',.4),0,0,0),K=[];for(let i=0;i<=20;i++){const b=i%5==0;K.push([add(G,bx(.05,b?.34:.18,.05,.01),M(INK,.6),i/20*LG,.25-(b?.17:.09),.07),i/20])}
 const N=[5,10,15,20].map(n=>{const o=placa(G,n==20?'20 mil':''+n,n/20*LG,-.74,.1,.44,{cor:'#fff'});return[o,n/20]});
 const s=sat(p,{x:3.75,y:-.2,s:.68,cor:SC[1],ry:-.35}),h=brilho(p,0,-.55,.4,1.6,'#fff0a0',.9);
 S.cam([[0,[-3.4,1.3,7.6],[-2.6,.55,0]],[.3,[-1.4,1,8.8],[-1.3,.35,0]],[.7,[.9,.8,9.9],[.05,.05,0]],[1,[1.4,.5,9.3],[.1,.05,0]]],{vz:.95});
 return t=>{const k=sm(.45,1.35,t);bar.scale.x=k*LG+.001;bar.position.x=k*LG/2;K.forEach(([o,u])=>o.visible=k>=u-.002);N.forEach(([o,u])=>o.pop(mola(k,u-.03,.12)));h.position.x=X0+k*LG;h.material.opacity=.9*vai(t,.45,1.6,.2);
  s.vive(t);s.g.position.y=-.2+Math.sin(t*2)*.07;const c=mola(t,1.33,.4);s.boca(c>.3?'aberta':'sorri');s.olha(-.8,-.2);s.braco(0,mix(.5,1.5,c),.2);s.braco(1,mix(.5,2.2,c)+Math.sin(t*10)*.2*c,.2);
  q.vive(t);q.boca(t>1?'aberta':'sorri');q.cenho(.6);q.olha(.6,.1);q.hd.rotation.set(-.05,.3,0);q.braco(1,.5,1.6,.15);q.braco(0,.4,.2,1.3);e.b.rotation.y=-.65+t*.1}});
hud(20.7,22.3,'20 MIL KM',{y:140,s:110,cor:AM});

/* 11. duas voltas por dia */
cena(22.35,24.55,S=>{semente(111);const p=esp(S,'#4a3a9c','#150f3e',{raio:9,d:[-60,16,30],hi:.12,e:.12,si:4.4,sol:'#ffe2b0'});estrelas(p,170,60);
 const G=gr(p,0,-.35,0);G.rotation.set(.52,0,-.16);const e=terra(G,0,0,0,1.9,{luz:.05});add(p,bo(.75,28,20),LUZ('#ffd457'),-6.6,2.1,-5);brilho(p,-6.6,2.1,-3.9,5.5,'#ffc040',.8);const lu=add(p,bo(.5,24,18),emis('#e8ecf6',.35),6.4,2.2,-5);
 const R0=3.7;const an=add(G,ro(R0,.018,PI*2,100),LUZ('#ffd673',{transparent:true,opacity:.35,depthWrite:false}));an.rotation.x=PI/2;const s=sat(p,{s:.56,cor:SC[1]}),lz=new T.PointLight('#fff0d8',26,7,1.2);p.add(lz);
 const im=new T.InstancedMesh(bo(.12,8,6),LUZ('#ffd24a',{transparent:true,opacity:.85}),44),m=new T.Matrix4;im.frustumCulled=false;G.add(im);const pl=placa(p,'2 VOLTAS POR DIA',0,2.75,1,.62,{cor:AM});
 S.cam([[0,[-1.4,1.6,10.6],[0,.25,0]],[.5,[.2,2,10],[0,.25,0]],[1,[1.5,1.5,9.4],[0,.25,0]]],{vz:.85});
 return t=>{const u=sm(.02,.3,t)*.0+cl((t-.05)/2),a=.9+u*PI*4;e.b.rotation.y=-.65+u*PI*2;G.updateMatrixWorld();const v=V(Math.sin(a)*R0,0,Math.cos(a)*R0).applyMatrix4(G.matrixWorld);s.g.position.copy(v);s.vive(t);s.g.rotation.set(0,Math.sin(a)*.2+.35,-.18*Math.cos(a));s.braco(0,1.9,.2);s.braco(1,1.9+Math.sin(t*12)*.2,.2);s.boca('aberta');s.olha(.7,0);lz.position.copy(v).add(V(0,.5,2.2));
  for(let i=0;i<44;i++){const b=a-.12-i*.05,k=b<.9?.0001:1-i/44;m.makeScale(k,k,k);m.setPosition(Math.sin(b)*R0,0,Math.cos(b)*R0);im.setMatrixAt(i,m)}im.instanceMatrix.needsUpdate=true;pl.pop(mola(t,.75,.4))}});

/* 12a. de quase qualquer lugar: o planeta gira sob os pés */
cena(24.55,26.6,S=>{semente(112);S.est('#ffc46a',{cor2:'#e8833f',chao:0,po:0,raio:9,d:[24,52,46]});const p=S.s,B=gr(p,0,-3.6,0),r=4.2;
 const t0=pin(1024,64,(x,w,h)=>{['#4f9a48','#f2f8fc','#e9c176','#74b84e'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*w/4,0,w/4+1,h)})});const Bz=gr(B);Bz.rotation.z=-.6;add(Bz,bo(r,72,48),M('#fff',.9,0,{map:t0}),0,0,0,{rx:PI/2});
 /* setores em torno de z: ângulo a a partir do topo, de 90 em 90 graus */
 const P=(a,b)=>naBola(B,r-.03,a,b);const cs=(a,b,c,k)=>casa(P(a,b),0,0,{cor:c,js:[0],l:4.2,jan:'#cfeaf5',h:3}).scale.setScalar(k);
 cs(.62,-.2,'#ef8f72',.3);cs(.25,-.27,'#7fc0c4',.34);cs(-.12,-.24,'#f3d9a0',.3);cs(-.45,-.25,'#d9a0c8',.32);
 for(const[a,b,k]of[[-.98,-.2,.95],[-1.3,-.28,1.2],[-1.62,-.18,.85],[-1.95,-.26,1.1]])cacto(P(a,b),k);
 const nv=(a,b,k)=>{const g=P(a,b);g.scale.setScalar(k);add(g,cy(.13,.18,.6,8),M('#6b4a2f'),0,.3,0);for(let i=0;i<3;i++){add(g,con(.85-i*.2,1,12),M('#3f7f6a',.85),0,1+i*.6,0);add(g,con(.62-i*.16,.62,12),M('#ffffff',.8),0,1.24+i*.6,0)}};
 for(const[a,b,k]of[[-2.5,-.2,.6],[-2.8,-.28,.75],[-3.12,-.2,.6],[-3.45,-.27,.72]])nv(a,b,k);
 for(const[a,b,k]of[[-4,-.22,.6],[-4.3,-.28,.75],[-4.65,-.2,.6],[-5,-.27,.7]])arvore(P(a,b),0,0,k);
 const q=gente(p,{y:.58,ry:.55,s:.95}),c=naMao(q,1,.3);const O=SC.map((k,i)=>satM(p,-3.9+i*2.6,4+(i%3?.45:0),-1,.95,k));const N=[-1,1].map(k=>nuvem(p,k*5.4,2.6,-6,.7));
 S.cam([[0,[1.6,1.9,8.6],[0,1.55,0]],[1,[-1.1,2.3,9.4],[0,1.75,0]]],{vz:.72,fov:40});
 return t=>{B.rotation.z=.15+t*1.62;q.anda(t*1.25,1);q.quad.position.y=.98+Math.abs(Math.sin(t*8.75))*.04;q.vive(t);const f=.8,co=1.25;q.braco(1,.15,f,co,-.2);c.f(f,co,.35);q.boca('sorri');q.cenho(.4);q.hd.rotation.set(.04,.05,Math.sin(t*4)*.05);q.olha(.1,t>1?.7:-.5);O.forEach((o,i)=>{o.position.y=4+(i%3?.4:0)+Math.sin(t*2+i)*.1;o.rotation.set(.3,Math.sin(t+i)*.4,Math.sin(t*2+i)*.1)});N.forEach((n,i)=>n.position.x=(i?5.4:-5.4)-t*.5)}});

/* 12b. no alto do morro: pelo menos quatro */
cena(26.6,28.55,S=>{semente(113);S.amb('tarde',{raio:9,foco:[0,2,0],d:[-40,40,60],hi:1.5,sol:'#ffc08a',a:'#1c2a72',b:'#8a4f94',c:'#ff9a62'});const p=S.s;chao(p,'#3f6a4a',200,-3);for(let i=0;i<9;i++)add(p,con(9+hs(i,2)*6,7+hs(i,1)*6,7),M(i%2?'#4a4a80':'#5a5490',.95),-44+i*11,0,-46);
 add(p,bo(9,56,40),M('#5f9a52',.95),0,-7.6,-1);for(const[x,z,k,y]of[[-3.6,-2,.6,.45],[4,-2.4,.7,.3],[-5.6,-1,.75,-.6],[6,-.8,.7,-.8]])arvore(p,x,z,k,1,y);
 const q=gente(p,{y:1.32,z:0,s:.88}),c=naMao(q,1,.32);const fr=2.8,co=.15;q.braco(1,.45,fr,co);c.rotation.set(fr+co-.5,0,0);p.updateMatrixWorld(true);const A=c.getWorldPosition(V());A.y+=.15;
 const PX=[[-4.5,5.35],[-1.6,5.85],[1.8,5.85],[4.7,5.35]],L=PX.map(([x,y],i)=>{const s=sat(p,{x,y,z:-.6,s:.4,cor:SC[i],fase:i*.6,ry:-x*.05}),B=[A.x,A.y,A.z];return{s,y,f:feixe(p,[x,y-.5,-.5],B,.3,.05,SC[i],.0),n:sinal(p,[x,y-.5,-.5],B,SC[i],4,.4,.08)}});
 const h=brilho(p,A.x,A.y,.3,.01,'#fff2c0',.9),pt=[0,1,2,3].map(i=>add(p,bo(.1,14,10),emis(SC[i],.9),0,0,0));
 S.cam([[0,[-2.6,2.2,8.4],[0,3.7,0]],[.45,[-.8,2.3,9.6],[0,3.95,0]],[1,[.9,2.5,9.2],[0,3.95,0]]],{vz:.95});
 return t=>{let n=0;L.forEach((o,i)=>{const k=mola(t,.3+i*.4,.35);n+=cl(k);o.s.sono=k>.3?0:.75;o.s.vive(t);o.s.g.position.y=o.y+Math.sin(t*2+i)*.06;o.s.luz(k);if(k<.3)o.s.pal(.75);o.s.boca(k>.3?'aberta':'reta');o.s.g.scale.setScalar(.4*(1+.18*vai(t,.3+i*.4,.7+i*.4,.15)));o.s.braco(0,mix(.4,1.8,k),.2);o.s.braco(1,mix(.4,1.8,k),.2);o.f.material.opacity=.42*cl(k);o.n.f(t*1.6,cl(k));const a=t*3+i*PI/2;pop(pt[i],cl(k)*1);pt[i].position.set(A.x+Math.cos(a)*.52,A.y+Math.sin(a)*.52,A.z+.25)});h.scale.setScalar(.01+n*.36);
  q.vive(t);q.boca(t>.9?'aberta':'sorri');q.cenho(.7);q.olha(.1,.7);q.hd.rotation.set(-.2,0,-.06);q.braco(0,.5+Math.sin(t*5)*.06,-.1,1.4,-1.1);q.g.position.y=1.32}});
hud(27.5,28.5,'PELO MENOS 4',{y:140,s:110,cor:AM});
}
