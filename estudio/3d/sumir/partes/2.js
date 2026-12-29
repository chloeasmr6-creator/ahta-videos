/* ===== DESAFIO 2: alguém some ===== */
const LU=FC6.slice(0,3).concat('#ffd23e');
const fala=t=>SP.some(([a,b])=>t>a-.03&&t<b),diz=(q,g,base='sorri')=>q.boca(fala(g)?['aberta','o','aberta','reta','o','aberta'][Math.floor(g*8.5)%6]:base);
const nat=(S)=>t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5};
/* tela plana em pontos do vídeo (1080x1920), câmera parada: 1 unidade = 137.8 pontos */
const U=1/137.8,PX=(x,y)=>[(x-540)*U,(960-y)*U],plano=(S,cor)=>{S.s.background=new T.Color(cor);S.luz({sol:'#fff0d8',si:2.4,hc:'#e6ecff',hg:'#8a7a80',hi:.9,d:[20,40,60],raio:9,foco:[0,0,0]});S.exp=.95;S.env=.55;S.cam([[0,[0,0,10],[0,0,0]],[1,[0,0,10],[0,0,0]]],{mao:0});return nat(S)};
const estG=(r,e=.12)=>{const P=[];for(let j=0;j<10;j++){const k=j%2?r*.48:r,b=PI/2+j*PI/5;P.push([Math.cos(b)*k,Math.sin(b)*k])}return ext(P,e,.05)};
/* placar das 4 fases */
const placar4=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,bx(3.5,1.15,.34,.35),M('#1b2233',.4,.3),0,0,-.12);add(g,bx(3.6,1.25,.2,.38),M('#ffc42e',.3,.4),0,0,-.2);const L=LU.map((c,i)=>{const m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0,roughness:.35});m.userData.f=1;const o=gr(g,-1.2+i*.8,0,.1);add(o,bo(.34,28,20),m,0,0,0,{s:[1,1,.5]});placa(o,String(i+1),0,0,.2,.38,{fixa:1,cor:'#fff'});const h=brilho(o,0,0,.24,.01,c,.55);return{m,h,o,c}});
 return{g,f(n,t,k=1){L.forEach((l,i)=>{const v=i<n-1?1:i==n-1?cl(k):0;l.m.color.copy(C(C(l.c,'#1a2030',.75),l.c,v));l.m.emissiveIntensity=v*(i==n-1?.45+.08*Math.sin(t*7):.22);l.h.scale.setScalar(.001+v*(i==n-1?1.5:.8));l.o.scale.setScalar(1+(i==n-1?.32*Math.sin(cl(k)*PI)+.14*v:0))})}}};
/* cartão de fase: o placar cai com baque e o menino olha */
const cartao=(a,b,n,cor,c2,o={})=>cena(a,b,S=>{S.est(cor,{cor2:c2});raios(S,'#ffffff',.12);const q=heroi(S.s),L=placar4(S.s,0,3.7,-.2,.62);for(const s of[-1,1])add(L.g,cy(.05,.05,6,10),M('#1b2233',.4,.4),s*1.3,3.5,-.15);L.g.traverse(o=>o.castShadow=false);const v=nat(S);
 S.cam([[0,[.1,2.72,3.75],[0,2.72,0]],[1,[0,2.7,3.35],[0,2.7,0]]],{rola:t=>treme(t,.13,.05)});
 return t=>{v(t);const im=t>.13?Math.exp(-(t-.13)*6):0,c=t<.13?1-(t/.13)**2:0,k=o.todas?0:sm(.2,.4,t);L.g.position.y=3.72+c*2.4;L.g.scale.set(.62*(1+.1*im),.62*(1-.16*im),.62);const nn=o.todas?Math.min(4,1+Math.floor((t-.2)/.24)):n;L.f(nn,t,o.todas?1:k);L.g.rotation.z=.05*Math.sin(t*14)*Math.exp(-t*3);
  q.vive(t+.4);q.boc(0,t);q.pal(0);q.cenho(-.2);q.susto(.6*im);q.malandro(0);diz(q,t+a);q.olha(0,.85*(1-sm(.75,1,t)));q.hd.rotation.x+=-.14*(1-sm(.75,1,t));q.hd.rotation.z=.05*Math.sin(t*4);q.g.position.set(0,-.12*im+.03*Math.abs(Math.sin(t*6)),1.05)}});

/* 1. gancho */
cena(0,2.2,S=>{semente(101);S.est('#ff2f6e',{cor2:'#7a0a4a'});raios(S,'#ffe0ea',.14);const q=heroi(S.s),b=comMao(q,1),v=nat(S);
 S.cam([[0,[.12,2.42,1.95],[.03,2.36,0]],[.5,[.04,2.4,1.78],[.03,2.34,0]],[1,[-.05,2.4,1.55],[.02,2.33,0]]],{rola:t=>-.05+.05*t+treme(t,.02,.03)+treme(t,1.15,.03)});
 return t=>{v(t);const e=mola(t,1.0,.4);q.vive(t+.5);q.pal(0);q.boc(0,t);q.cenho(.15);q.susto(.25*(1-sm(.1,.5,t)));q.malandro(sm(.3,.7,t)*.8);diz(q,t,'sorri');q.olha(.04*Math.sin(t*5),0);q.hd.rotation.x+=.04*Math.sin(t*9);q.hd.rotation.z=.1*sm(.2,.9,t)+.02*Math.sin(t*7);q.hd.rotation.y=-.1*e;
  const j=Math.sin(cl((t-1.3)/.3)*PI)*.06;b.pose([0,1,1,1],.1,.9);b.vai(mix(.6,.64,e),mix(1.2,1.72,e),mix(.3,.55,e)+j,aponta(-.55+.04*Math.sin(t*9),-.2-.05*Math.sin(t*8)),[1,-.6,-.2],1,mix(.6,1.3,e));q.g.position.x=-.08*e}});
hud(-1,2.1,'EU VOU SUMIR',{y:-90,s:190,cor:AM});

/* menino pequeno no campo da estrela */
const campo=(S,cor)=>{const v=plano(S,cor),[ex,ey]=PX(150,730),es=gr(S.s,ex,ey,.2),em=emis('#ffffff',.35);add(es,estG(.36),em,0,0,0);add(es,estG(.5,.08),M('#14203c',.6),0,0,-.12);const an=add(S.s,ro(.62,.045,PI*2,48),LUZ('#ffffff',{transparent:true,opacity:.7}),ex,ey,.1);return{v,es,an,f(t){es.scale.setScalar(1+.07*Math.sin(t*6));es.rotation.z=.12*Math.sin(t*2);const u=(t*.8)%1;an.scale.setScalar(.8+.7*u);an.material.opacity=.7*(1-u)}}};
const mini=(S,s=.5)=>{const q=heroi(S.s);q.g.scale.setScalar(s);return q};
/* posição do que some: distância da estrela em pontos */
const PASSA=(t,a,b,c,d)=>t<b?mix(300,620,sm(a,b,t)*.5+cl((t-a)/(b-a))*.5):mix(620,790,cl((t-b)/(c-b)));

cena(2.2,3.6,S=>{const c=campo(S,'#ff86b0'),q=mini(S,.62);return t=>{c.v(t);c.f(t);const x=mix(560,800,cl(t/1.4)),[X,Y]=PX(x,790);q.g.position.set(X,Y-1.0,0);q.g.rotation.y=.35;q.vive(t);q.boc(0,t);q.anda(t*1.3,.8);diz(q,t+2.2,'sorri');q.olha(-.3,0);q.braco(1,2.5+.35*Math.sin(t*16),0,.2)}});
hud(2.25,3.55,'SEM CORTAR O VÍDEO',{y:-90,s:190,cor:'#ffffff'});
cartao(3.6,5.05,1,'#ff9a2a','#b03a10',{todas:1});
hud(3.75,5.0,'4 FASES',{y:-90,s:190,cor:AM});

/* 2. FASE 1: quem sumiu? */
const GEN=[0,1,2,3,9,5],LG=[[-.98,0,0],[0,0,0],[.98,0,0],[-.98,.98,-.8],[0,.98,-.8],[.98,.98,-.8]];
const grupo=(p,ordem)=>ordem.map((i,n)=>i<0?null:{q:fixa(tipo(p,i,{x:LG[n][0],y:LG[n][1],z:LG[n][2]})),n,x:LG[n][0],y:LG[n][1]}).filter(Boolean);
const cort=(S)=>{const A=[-1,1].map(l=>pano(S.s,l,3.1,8.5));return(ab,t)=>A.forEach((f,i)=>f(ab,t))};
const cam1=S=>S.cam([[0,[.05,2.75,4.9],[0,2.62,0]],[1,[-.05,2.75,4.6],[0,2.62,0]]],{rola:t=>.008*Math.sin(t*1.5)});
cena(5.05,9.05,S=>{semente(21);S.est('#1fae5c',{cor2:'#06401f',raio:6});raios(S,'#c8ffd8',.11);const F=grupo(S.s,[3,9,5,0,2,1]),v=nat(S),cu=gr(S.s,0,-.6,1.5),A=[-1,1].map(l=>pano(cu,l,2.6,9));cam1(S);
 return t=>{v(t);const fe=sm(3.35,3.85,t);A.forEach((f,i)=>{f(1-fe*1.0,t,Math.sin(fe*PI))});cu.visible=fe>.01;cu.children.forEach((c,i)=>c.position.x=(i?1:-1)*1.9*(1-fe));
  F.forEach(({q,x,y,n})=>{const u=mola(t,.05+n*.09,.4);q.vive(t+n*.6);q.boc(0,t);q.pal(0);q.boca(n%2?'aberta':'sorri');q.cenho(-.15);q.olha(.25*Math.sin(t*1.7+n*2),0);q.g.position.y=y-3*(1-Math.min(1.05,u))+.04*Math.abs(Math.sin(t*5+n));q.hd.rotation.z=.07*Math.sin(t*2.6+n*1.7);q.braco(n%2,2.3+.25*Math.sin(t*12+n),0,.2)})}});
hud(5.1,5.95,'FASE 1',{y:-90,s:190,cor:AM});hud(6.0,8.6,'DECORA!',{y:-90,s:190,cor:'#ffffff'});
cena(9.05,13.25,S=>{semente(21);S.est('#1fae5c',{cor2:'#06401f',raio:6});raios(S,'#c8ffd8',.11);const F=grupo(S.s,[5,1,0,2,-1,3]),v=nat(S),cu=gr(S.s,0,-.6,1.5),A=[-1,1].map(l=>pano(cu,l,2.6,9));cam1(S);F.forEach(f=>{if(f.y>0){f.q.g.position.x*=.52}});
 const N=['3','2','1'].map((c,i)=>{const o=letraN(S.s,c,['#ff3a3a','#ffc42e','#ffffff'][i]);o.position.set(0,4.55,.6);return o});
 return t=>{v(t);const fe=1-sm(0,.42,t);A.forEach(f=>f(1-fe,t,Math.sin(fe*PI)));cu.visible=fe>.01;cu.children.forEach((c,i)=>c.position.x=(i?1:-1)*1.9*(1-fe));
  F.forEach(({q,n,y})=>{q.vive(t+n*.6);q.boc(0,t);q.pal(0);q.boca(t<1.2?'o':'reta');q.susto(.5*(1-sm(1.2,1.8,t)));q.cenho(-.3);q.olha(.9*Math.sin(t*3+n*1.3),.05);q.hd.rotation.y=.35*Math.sin(t*3+n*1.3);q.hd.rotation.z=.06*Math.sin(t*2+n);q.braco(0,.9+.1*Math.sin(t*5+n),0,1.2,.6);q.braco(1,.9+.1*Math.sin(t*5+n),0,1.2,.6);q.g.position.y=y+.02*Math.abs(Math.sin(t*5+n))});
  N.forEach((o,i)=>{const a=1.6+i*.9,k=mola(t,a,.35)*(t<a+.86?1:0);pop(o,.95*k);o.rotation.z=.08*Math.sin(t*9)})}});
hud(9.6,10.55,'QUEM SUMIU?',{y:-90,s:190,cor:AM});
cena(13.25,14.85,S=>{semente(33);S.est('#ffb02e',{cor2:'#d8501a'});raios(S,'#fff6d0',.2);const q=fixa(tipo(S.s,9)),v=nat(S),es=[...Array(26)].map((_,i)=>add(S.s,estG(.07,.02),emis(['#ffffff','#ff5f8a','#3fe0c8','#fff08a'][i%4],.4),0,0,0));
 S.cam([[0,[0,2.45,2.5],[0,2.4,0]],[1,[.06,2.42,1.95],[0,2.36,0]]],{rola:t=>.05*Math.sin(t*5)+treme(t,.12,.05)});
 return t=>{v(t);const u=mola(t,.0,.42);q.g.position.y=-2.2*(1-u);q.vive(t+.5);q.boc(0,t);q.pal(0);q.boca('aberta');q.ri(sm(.35,.5,t));q.hd.rotation.z=.12*Math.sin(t*9);q.braco(0,2.4+.25*Math.sin(t*17),0,.2);q.braco(1,2.4-.25*Math.sin(t*17),0,.2);es.forEach((o,i)=>{const w=cl((t-.08)/1.1),r=(1-Math.exp(-w*4))*(1+hs(i,3)*1.1),a=i*2.4;o.position.set(Math.cos(a)*r,2.4+Math.sin(a)*r*1.3-.7*w*w,.4);o.rotation.set(t*4+i,t*5,i);o.scale.setScalar(1.2*(1-w*w)+.001)})}});
hud(13.35,14.75,'A VOVÓ!',{y:-90,s:190,cor:'#ffffff'});

/* 3. FASE 2: bolinhas rosas (ilusão do perseguidor lilás): só existem bolinhas rosas; uma some por vez */
cartao(14.85,15.85,2,'#22b8d6','#0b4f8c');
hud(14.95,15.8,'FASE 2',{y:-90,s:190,cor:AM});
cena(15.85,28.95,S=>{const v=plano(S,'#b4b4b8'),[cx,cy0]=PX(540,790),D=[...Array(12)].map((_,i)=>{const a=PI/2-i*PI/6,q=add(S.s,new T.PlaneGeometry(1.32,1.32),new T.MeshBasicMaterial({map:FU,color:'#ea6fe2',transparent:true,opacity:.95,depthWrite:false,toneMapped:false}),cx+Math.cos(a)*2.5,cy0+Math.sin(a)*2.5,0);return q});
 const X=gr(S.s,cx,cy0,.1),xm=LUZ('#101522',{toneMapped:false});for(const s of[-1,1])add(X,bx(.09,.5,.05,.02),xm,0,0,0,{rz:s*PI/4});
 const an=gr(S.s,0,0,.1),am=LUZ('#e0242c',{toneMapped:false});for(let i=0;i<14;i++){const a=i*PI/7;add(an,bx(.17,.07,.04,.02),am,Math.cos(a)*.66,Math.sin(a)*.66,0,{rz:a+PI/2})}const q=heroi(S.s);const T1=27.0-15.85;
 return t=>{v(t);const pa=t>T1,n=Math.floor(Math.min(t,T1)*9)%12;D.forEach((o,i)=>o.visible=i!=n);X.scale.setScalar(t<1.6?1+.35*Math.abs(Math.sin(t*6)):1);an.visible=pa;an.position.copy(D[n].position);an.rotation.z=t*1.5;an.scale.setScalar(pa?mola(t,T1,.4)*(1+.06*Math.sin(t*9)):.001);
  const e=mola(t,T1+.05,.45);q.g.visible=pa;q.g.scale.setScalar(1.75);q.g.position.set(0,-10.9+2.1*e,1);q.vive(t);q.boc(0,t);q.pal(0);q.ri(.75);q.boca('aberta');q.hd.rotation.z=.09*Math.sin(t*9);q.hd.rotation.x+=-.12;q.olha(0,.6)}});
hud(16.0,17.25,'OLHA SÓ PRO X',{y:-90,s:190,cor:AM});hud(17.35,18.9,'NÃO MEXE O OLHO',{y:-90,s:190,cor:'#ffffff'});hud(25.4,26.8,'VIU A VERDE?',{y:-90,s:190,cor:'#7dff8a'});hud(27.0,28.9,'SÓ TEM ROSA!',{y:-90,s:190,cor:AM});

/* 4. FASE 3 */
cartao(28.95,30.25,3,'#8a5be0','#2e1470');
hud(29.1,30.2,'FASE 3',{y:-90,s:190,cor:AM});
cena(30.25,32.55,S=>{semente(41);S.est('#8a5be0',{cor2:'#2e1470'});raios(S,'#ead8ff',.12);const q=heroi(S.s),v=nat(S);S.cam([[0,[0,2.45,3.0],[0,2.36,0]],[1,[0,2.45,2.95],[0,2.36,0]]]);
 return t=>{v(t);const e=sm(.1,1.7,t);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.2);q.susto(.15*e);diz(q,t+30.25);q.olha(0,0);q.g.position.set(0,.05*e,1.62*e+.03*Math.sin(t*8));q.hd.rotation.z=.05*Math.sin(t*4)}});
hud(30.4,32.45,'A UM PALMO DO ROSTO',{y:-90,s:190,cor:'#ffffff'});
cena(32.55,34.3,S=>{semente(42);S.est('#e23c86',{cor2:'#6a0f4a'});raios(S,'#ffd0ec',.14);const q=heroi(S.s),a=comMao(q,0),v=nat(S);S.cam([[0,[-.05,2.42,2.15],[-.02,2.33,0]],[1,[-.03,2.42,1.95],[-.02,2.34,0]]],{rola:t=>treme(t,.32,.025)});
 return t=>{v(t);const e=mola(t,.05,.4);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(0);diz(q,t+32.55);q.olha(.05,0);q.hd.rotation.z=.05*e+.015*Math.sin(t*6);a.pose([.1,.08,.1,.14],.3,.1);a.vai(mix(-.55,-.44,e),mix(1.7,2.44,e),mix(.45,.6,e),[.1,PI-.1,.95],[-1,-.7,.1])}});
hud(32.6,34.25,'TAMPA O OLHO',{y:-90,s:190,cor:'#ffffff'});hud(32.75,34.25,'ESQUERDO',{y:75,s:190,cor:AM});
cena(34.3,44.15,S=>{const c=campo(S,'#ffb21e'),tx=pin(256,128,x=>{x.fillStyle='#e01024';x.fillRect(0,0,256,128)}),bl=add(S.s,bo(.43,40,28),M('#e8142a',.25),0,0,0),b2=add(bl,bo(.09,14,10),LUZ('#fff'),-.15,.17,.36);
 return t=>{c.v(t);c.f(t);const g=t+34.3,d=g<42.3?PASSA(g,36.2,39.6,41.8):mix(790,330,sm(42.3,43.9,g)),[X,Y]=PX(150+d,795+6*Math.sin(t*5));bl.position.set(X,Y,0);bl.scale.setScalar(mola(t,1.2,.4)+.001)}});
hud(34.6,36.4,'OLHA SÓ PRA ESTRELA',{y:-90,s:190,cor:'#ffffff'});hud(41.3,42.8,'CADÊ A BOLA?',{y:-90,s:190,cor:'#e01024'});

/* 5. FASE FINAL */
cartao(44.15,45.2,4,'#ff3a4a','#6a0a1c');
hud(44.2,45.15,'FASE FINAL',{y:-90,s:190,cor:AM});
cena(45.2,47.6,S=>{semente(51);S.est('#ff3a4a',{cor2:'#6a0a1c'});raios(S,'#ffd8d0',.14);const q=heroi(S.s),b=comMao(q,1),v=nat(S);S.cam([[0,[.08,2.42,2.3],[.05,2.3,0]],[1,[.02,2.42,2.12],[.06,2.3,0]]],{rola:t=>-.05+treme(t,1.15,.03)});
 return t=>{v(t);const e=mola(t,1.05,.35),w=Math.sin(t*17)*.22*sm(1.1,1.3,t);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(.2);q.malandro(.8*(1-e));diz(q,t+45.2);q.olha(0,0);q.hd.rotation.z=.08-.1*e+.03*Math.sin(t*5);q.hd.rotation.y=-w*.5;b.pose([0,1,1,1],.1,.9);b.vai(mix(.5,.47,e)+w*.1,mix(1.2,1.84,e),mix(.4,.55,e),[0,PI,-w],[1,-.7,0])}});
hud(45.3,46.3,'AGORA SOU EU',{y:-90,s:190,cor:'#ffffff'});hud(46.4,47.55,'NÃO DESTAMPA!',{y:-90,s:190,cor:AM});
cena(47.6,59.15,S=>{const c=campo(S,'#ff86b0'),q=mini(S,.52),fl=add(S.s,new T.PlaneGeometry(12,6),LUZ('#1a9488'),0,-1.02,-2.5);fl.position.y=-3.35-.0;fl.visible=false;const an=add(S.s,ro(1,.06,PI*2,48),LUZ('#fff',{transparent:true}),0,0,-.3);
 return t=>{c.v(t);c.f(t);const g=t+47.6,v2=sm(55.3,55.7,g),d=PASSA(g,49.2,51.4,53.7),and=g>49.3&&g<53.65?1:0,[X,Y]=PX(150+d,795);q.g.position.set(X,Y-.78+.28*v2*Math.abs(Math.sin((g-55.3)*7)),0);q.g.rotation.y=and?.75:0;q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.1);q.olha(and?-.7:0,0);if(and)q.anda(t*.75,.7);else{q.anda(0,0)}
  diz(q,g);q.ri(v2*.6);if(g>49.2)q.braco(1,and?2.4+.3*Math.sin(t*12):.2+2.3*v2+.35*v2*Math.sin(t*16),0,.2);if(v2>0)q.braco(0,.2+2.3*v2-.35*v2*Math.sin(t*16),0,.2);
  const u=cl((g-55.8)/.9);an.visible=u>0&&u<1;an.position.set(X,Y,-.3);an.scale.setScalar(.6+1.6*u);an.material.opacity=1-u}});
hud(47.8,49.4,'OLHA SÓ PRA ESTRELA',{y:-90,s:190,cor:'#ffffff'});hud(54.65,55.9,'ABRE O OUTRO OLHO!',{y:-90,s:190,cor:AM});hud(56.4,59.1,'EU TAVA AQUI!',{y:-90,s:190,cor:'#ffffff'});

/* 6. comenta, segue, ah tá */
cena(59.15,62.05,S=>{semente(61);S.est('#3a55f0',{cor2:'#131a78',raio:6});raios(S,'#dfe6ff',.13);const B=LU.map((c,i)=>{const g=gr(S.s,(i%2?1:-1)*.88,i<2?2.75:1.1,.2);add(g,bx(1.55,1.45,.5,.2),M(c,.4),0,0,0);const n=letraN(g,String(i+1),'#ffffff');n.position.set(0,0,.34);n.scale.setScalar(.95);n.userData.k=1;return g}),q=heroi(S.s),v=nat(S);S.cam([[0,[.05,2.55,6.1],[0,2.35,0]],[1,[0,2.52,5.7],[0,2.35,0]]]);
 return t=>{v(t);B.forEach((g,i)=>{const a=.05+i*.12;g.scale.setScalar(mola(t,a,.4)*(1+.1*Math.max(0,Math.sin(t*5-i*1.57)))+.001);g.rotation.z=.04*Math.sin(t*3+i)});q.g.scale.setScalar(.95);q.g.position.set(0,1.55+.07*Math.abs(Math.sin(t*7)),-.7);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(-.2);diz(q,t+59.15);q.olha(0,-.4);q.braco(0,2.3+.2*Math.sin(t*9),0,.3);q.braco(1,2.3-.2*Math.sin(t*9),0,.3)}});
hud(59.3,60.85,'QUAL FASE?',{y:-90,s:190,cor:'#ffffff'});hud(60.9,62.0,'COMENTA O NÚMERO!',{y:-90,s:190,cor:AM});
cena(62.05,65.5,S=>{semente(101);S.est('#ff2f6e',{cor2:'#7a0a4a'});raios(S,'#ffe0ea',.14);const q=heroi(S.s),v=nat(S);S.cam([[0,[-.12,2.42,2.1],[.02,2.35,0]],[.75,[.05,2.42,1.75],[.02,2.35,0]],[1,[.12,2.42,1.95],[.03,2.36,0]]],{rola:t=>.05-.03*t+treme(t,2.68,.03)});
 return t=>{v(t);const g=t+62.05,ah=sm(2.6,2.75,t);q.vive(t+.5);q.boc(0,t);q.pal(0);q.cenho(.2*(1-ah));q.malandro(.8*(1-ah));diz(q,g);q.ri(.7*sm(2.95,3.05,t)*(1-sm(3.3,3.42,t)));q.olha(.05*Math.sin(t*5),.6*ah*(1-sm(2.9,3,t)));q.hd.rotation.x+=.04*Math.sin(t*9);q.hd.rotation.z=-.08+.05*Math.sin(t*3.5)}});
hud(62.1,62.8,'ME SEGUE',{y:-90,s:190,cor:'#ffffff'});hud(62.85,64.55,'DESAFIO 3 VEM AÍ',{y:-90,s:190,cor:AM});hud(64.7,65.4,'AH, TÁ!',{y:-90,s:190,cor:AM});
