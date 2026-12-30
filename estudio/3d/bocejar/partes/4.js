/* ================= PARTE 4: 98.95 a 131.7 (sono e contágio) ================= */
{
const TEAL='#35e0c4';
const superb=(a,b,c,e=.7,m=36,n=28)=>{const g=bo(1,m,n),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i))*a,f(p.getY(i))*b,f(p.getZ(i))*c);g.computeVertexNormals();return g};
const treme=(t,a,f=.05,w=46,d=6)=>t<a?0:f*Math.exp(-(t-a)*d)*Math.sin((t-a)*w);
/* mão num ponto do tronco (ombro, cotovelo, mão) */
const poe=(q,i,A,polo)=>{const b=q.bra[i],dn=V(0,-1,0),O=b.o.position,l1=.42,l2=.4,d=A.clone().sub(O),L=Math.min(d.length(),l1+l2-.005);d.normalize();const ca=(l1*l1+L*L-l2*l2)/(2*l1*L),n=polo.clone().addScaledVector(d,-polo.dot(d)).normalize(),E=O.clone().addScaledVector(d,l1*ca).addScaledVector(n,l1*Math.sqrt(Math.max(0,1-ca*ca))),F=O.clone().addScaledVector(d,L);b.o.quaternion.setFromUnitVectors(dn,E.clone().sub(O).normalize());b.c.quaternion.setFromUnitVectors(dn,F.sub(E).normalize().applyQuaternion(b.o.quaternion.clone().invert()))};
const neutro=(q,t)=>{q.segura(0,t);q.malandro(0);q.susto(0);q.ri(0)};
/* gorro de dormir por cima dos cachos */
const gorro=(q,c='#5b6be0',c2='#fff2d0')=>{for(const o of q.hd.children)if(o.geometry?.parameters?.radius===.17&&o.position.y>.3)o.visible=false;const g=gr(q.hd,0,.2,-.09);g.rotation.x=-.3;add(g,new T.SphereGeometry(.6,32,18,0,PI*2,0,PI/2),M(c,.9),0,.06,0,{s:[1,.92,1]});add(g,ro(.585,.085,PI*2,44),M(c2,.95),0,.09,0,{rx:PI/2});tubo(g,[[0,.5,0],[.16,.78,-.05],[.44,.8,-.05],[.68,.55,.02]],.17,M(c,.9),30,14);const b=gr(g,.7,.5,.02);add(b,bo(.15,18,14),M(c2,.95));return b};
const pijama=(p,o={})=>bocejador(gente(p,{roupa:'#2fa39a',listra:'#dff7ee',gola:'#dff7ee',calca:'#2fa39a',manga:1,tenis:'#f2efe6',...o}));
/* cama com a cabeceira em z=-1.7; topo do colchão em y=.82 */
const semPe=q=>q.per.forEach(e=>e.j.visible=false);
const cama=(p,x,z,o={})=>{const g=gr(p,x,0,z),L=o.l||2.7,D=o.d||3.7;add(g,superb(L/2+.12,.95,.13,.35),M(o.mad||'#b8703c',.6),0,1.0,-1.72);add(g,bx(L+.12,.42,D,.1),M(o.mad||'#b8703c',.6),0,.3,-1.7+D/2);add(g,bx(L,.42,D-.1,.16),M('#fff6e6',.9),0,.62,-1.65+D/2);if(o.manta!==0){const m=add(g,superb(L/2+.08,.33,(D-.75)/2,.4),M(o.cor||'#5b6be0',.9),0,.8,-.85+(D-.7)/2);add(g,superb(L/2+.09,.12,.2,.5),M('#fff2d0',.95),0,1.08,-.62);g.m=m}for(const s of o.trav||[0])add(g,superb(.62,.36,.2,.6),M('#ffffff',.95),s,1.18,-1.4,{rx:-.3});return g};
/* janela com lua ou sol */
const janela=(p,x,y,z,dia,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);const f=add(g,bx(2,2,.06,.02),LUZ(dia?'#8fd6ff':'#1a2a7a'),0,0,0);const a=gr(g,.15,.1,.05);if(dia){add(a,cy(.42,.42,.04,36),LUZ('#ffd84a'),0,-.1,0,{rx:PI/2});brilho(a,0,-.1,.12,2.6,'#ffdf80',.7);for(let i=0;i<12;i++)add(a,con(.075,.2,8),LUZ('#ffc02e'),Math.cos(i*PI/6)*.56,-.1+Math.sin(i*PI/6)*.56,0,{rz:i*PI/6-PI/2})}else{add(a,cy(.52,.52,.04,40),LUZ('#fff3c0'),0,0,0,{rx:PI/2});for(const[u,v,r]of[[-.2,.22,.1],[.24,.24,.07],[.27,-.22,.09]])add(a,cy(r,r,.02,20),LUZ('#f2dc98'),u,v,.025,{rx:PI/2});for(const k of[-1,1])add(a,ro(.08,.018,PI,16),LUZ('#7a5a3a'),k*.18,.02,.035,{rz:PI});add(a,ro(.06,.018,PI,16),LUZ('#7a5a3a'),0,-.16,.035,{rz:PI});brilho(a,0,0,.1,2.2,'#fff0b0',.45);for(const[u,v]of[[-.8,.6],[-.75,-.45],[.62,-.72],[-.42,-.78],[.72,.72]])add(g,bo(.035,8,6),LUZ('#fff'),u,v,.05)}
 const m=M(dia?'#fff2d8':'#e9dcff',.7);for(const k of[-1,1]){add(g,bx(.16,2.24,.2,.05),m,k*1.04,0,.05);add(g,bx(2.24,.16,.2,.05),m,0,k*1.04,.05)}add(g,bx(2.6,.14,.4,.05),m,0,-1.16,.14);const c=M(dia?'#ff9a5a':'#8a5be0',.9),K=[-1,1].map(k=>{const u=gr(g,k*1.28,0,.2);for(let i=0;i<4;i++)add(u,cap(.13,2.05,8,12),c,k*(i*.17-.1),-.05,(i%2)*.06);return u});add(g,cap(.045,3.3,8,12),M('#ffc42e',.4,.4),0,1.28,.22,{rz:PI/2});return{g,a,K}};
const zz=(p,n=4)=>{const L=[];for(let i=0;i<n;i++)L.push(placa(p,'z',0,0,0,.3+.08*i,{cor:'#cfe0ff',borda:'#2a2f7a'}));return(t,x,y,z)=>L.forEach((o,i)=>{const u=(t*.45+i/n)%1;o.position.set(x+u*1.1+Math.sin(t*2+i)*.08,y+u*1.2,z);o.pop(Math.sin(PI*u))})};

/* ---------- 1. quarto de noite: o bocejo escapa ---------- */
hud(99.2,101.2,'E O SONO?',{y:140,s:110,cor:AM});
cena(98.95,101.25,S=>{semente(401);S.est('#2a2f86',{cor2:'#12143f',chao:0,sol:'#aebcff',si:1.7,hc:'#8f9cf0',hg:'#4a3a5a',hi:1.05,e:.4,x:1.08,d:[-34,48,50],raio:6,foco:[0,1.5,0]});const p=S.s;
 add(p,bx(16,9,.2,.02),M('#3d45b0',.95),0,4,-2.2);add(p,bx(16,.2,12,.02),M('#7a4a3a',.85),0,-.1,2);for(let i=0;i<26;i++)add(p,bo(.045,8,6),LUZ('#8f9cff'),-6.4+(i%9)*1.6+(i/9|0)*.5,1.2+(i/9|0)*1.4,-2.09);
 cama(p,0,0,{trav:[-.05],l:2.9});const j=janela(p,-2.95,2.75,-2.05,0,1.05),q=pijama(p,{z:-1.0,y:.02}),bb=gorro(q),z=zz(p);semPe(q);
 const cm=gr(p,2.45,0,-1.3);add(cm,bx(1.1,1,.9,.1),M('#b8703c',.6),0,.5,0);add(cm,bx(.9,.3,.06,.04),M('#d8904e',.6),0,.62,.46);add(cm,bo(.05),M(AM,.3,.5),0,.62,.52);add(cm,cy(.1,.24,.5,20),M(TEAL,.4),0,1.25,0);add(cm,new T.ConeGeometry(.5,.55,36,1,true),M('#ffd98a',.6,0,{side:2,emissive:'#ffb040',emissiveIntensity:.8}),0,1.72,0);const lz=new T.PointLight('#ffb45e',13,8,1.5);lz.position.set(2.0,2.1,-.3);p.add(lz);const h=brilho(cm,0,1.7,.3,2.8,'#ffb85e',.55);
 const so=sopro(p,0,2.15,-.35,TEAL);
 S.cam([[0,[1.7,2.6,5.4],[-.35,2.28,-1]],[1,[.55,2.55,4.1],[-.25,2.36,-1]]],{fov:38});
 return t=>{const k=curva_b(t,.18,2.3);q.vive(t+.5);q.per.forEach(e=>{e.o.rotation.x=-1.5;e.j.rotation.x=0});q.boca('reta');q.cenho(-.25);q.olha(.1,-.3);q.pal(Math.max(q._p,.35));neutro(q,t);q.boc(k,t);const a=k*k*(3-2*k);
  q.hd.rotation.y=.12;q.hd.rotation.z=.05*Math.sin(t*2)+.06;poe(q,0,V(mix(-.5,-.95,a),mix(.1,1.35,a),mix(.5,.1,a)),V(-1,-.4,-.2));poe(q,1,V(.42+.02*Math.sin(t*3),mix(.12,.2,a),.52),V(1,-.3,-.3));q.quad.rotation.z=.05*a;
  bb.position.y=.5+.05*Math.sin(t*5)-.12*a;j.a.position.y=.1+.05*Math.sin(t*1.6);j.a.rotation.z=.06*Math.sin(t*1.3);h.material.opacity=.5+.06*Math.sin(t*5);z(t+.6,.75,2.75,-1.1);so(cl((t-.85)/1.3))}});

/* ---------- 2. o quarto gira: noite de um lado, manhã do outro ---------- */
hud(103.6,104.95,'ANTES E DEPOIS',{y:140,s:100,cor:'#ffffff'});
cena(101.25,105,S=>{semente(402);S.est('#6a45c8',{cor2:'#2a1670',chao:-.35,raio:8,foco:[0,1.4,0],si:2,hi:.9,d:[18,48,60]});const p=S.s,G=gr(p);raios(S,'#ffffff',.07,-9,2);
 const semi=(r,h,c,y,d)=>add(G,new T.CylinderGeometry(r,r,h,64,1,false,d?PI/2:-PI/2,PI),M(c,.8),0,y,0);
 semi(3.9,.3,'#5b3494',-.15,0);semi(3.9,.3,'#ffcf6a',-.15,1);add(G,cy(4.05,4.15,.22,72),M('#fff2d8',.5),0,-.34,0);
 for(const d of[0,1]){const s=d?-1:1;add(G,bx(7.7,4.1,.12,.05),M(d?'#ffb25a':'#8a4cc4',.9),0,2.05,s*.065);}add(G,bx(7.9,.16,.4,.06),M('#fff2d8',.5),0,4.15,0);for(const s of[-1,1])add(G,bx(.16,4.2,.4,.06),M('#fff2d8',.5),s*3.9,2.08,0);
 const N=gr(G),D=gr(G);D.rotation.y=PI;
 for(let i=0;i<14;i++)add(N,bo(.04,8,6),LUZ('#aab4ff'),-3.4+i*.52,3.6-(i%3)*.5,.14);for(let i=0;i<7;i++)add(D,bx(.22,4,.02,.005),M('#ffc27a',.9),-3.3+i*1.1,2.05,.135);
 /* noite: ele em pé, abraçado no travesseiro, a caminho da cama */
 const cn=cama(N,1.75,1.85,{l:2.3,d:3.0,cor:'#ff7fae',trav:[0]}),jn=janela(N,1.75,2.95,.16,0,.72),a=pijama(N,{x:-1.15,z:1.55,ry:.1}),ga=gorro(a,'#ff7fae'),tv=gr(a.tor,.02,.38,.5);add(tv,superb(.5,.4,.19,.6),M('#ffffff',.95));for(let i=0;i<3;i++)add(tv,bx(.05,.7,.02,.01),M('#9fb0ff',.9),-.24+i*.24,0,.185);
 const rn=add(N,cy(1,1,.05,40),M('#ffc42e',.95),-1.15,.02,1.6,{s:[1.15,1,.95]});const sa=sopro(N,-1.15,2.2,2.35,TEAL);
 /* manhã: ele sentado na cama, se espreguiçando */
 cama(D,-1.0,1.85,{l:2.5,d:3.0,cor:'#ff8a4a',trav:[.05],mad:'#c98a4a'});const jd=janela(D,1.75,2.55,.16,1,.85),b=pijama(D,{x:-1.0,z:.95,y:.02}),sb=sopro(D,-1.0,2.2,1.75,TEAL);semPe(b);const mk=gr(D,1.75,0,.8);add(mk,bx(1.1,.9,.8,.1),M('#c98a4a',.6),0,.45,0);const rl=relogio(mk,0,1.36,.1,.34,{cor:VM,pe:1});rl.h(7,2);planta(D,2.95,1.0,.7);
 const U=S.fundo.material.uniforms,c1=new T.Color('#6a45c8'),c2=new T.Color('#2a1670'),d1=new T.Color('#5cc4f0'),d2=new T.Color('#1f7fc4');
 S.cam([[0,[-1.0,2.6,6.1],[-.5,2.05,1]],[.4,[-.6,2.75,7.0],[-.15,2.0,.8]],[.6,[0,3.1,10.0],[0,1.95,0]],[.8,[-.3,2.8,8.2],[-.35,2.0,.6]],[1,[-.6,2.6,6.7],[-.35,2.1,.8]]],{fov:38});
 return t=>{const v=sm(1.95,2.85,t),bal=treme(t,2.85,.06,16,5);G.rotation.y=-PI*v+bal+.05*Math.sin(t*1.2)*(1-v)+.04*(1-v);U.a.value.copy(c1).lerp(d1,v);U.b.value.copy(c2).lerp(d2,v);S.sol.intensity=mix(1.5,2.7,v);S.sol.color.set(C('#b9c4ff','#ffe2b0',v));
  const k=curva_b(t,.25,2.1),A=k*k*(3-2*k);a.vive(t+.4);a.boca('reta');a.cenho(-.25);a.olha(.2,-.2);a.pal(Math.max(a._p,.4));neutro(a,t);a.boc(k,t);a.hd.rotation.z=.12+.04*Math.sin(t*2.5);poe(a,0,V(-.18,.42,.72),V(-1,-.3,0));poe(a,1,V(.22,.34,.72),V(1,-.3,0));a.quad.rotation.z=.05*Math.sin(t*2.2);ga.position.y=.5+.06*Math.sin(t*5);sa(cl((t-.85)/1.2));
  const kb=curva_b(t,2.55,2.4)*1.0,B=kb*kb*(3-2*kb);b.vive(t+.4);b.per.forEach(e=>{e.o.rotation.x=-1.5;e.j.rotation.x=0});b.boca('sorri');b.cenho(-.1);b.olha(0,.1);neutro(b,t);b.boc(kb,t);b.braco(0,mix(.5,2.45,B)+.03*Math.sin(t*14)*B,.1,mix(.3,.55,B),0);b.braco(1,mix(.5,2.6,B)+.03*Math.sin(t*14)*B,.1,mix(.3,.4,B),0);b.tor.rotation.x=-.06*B;sb(cl((t-3.0)/1.1));
  jn.a.rotation.z=.08*Math.sin(t*1.6);jd.a.rotation.z=t*.3;rl.g.rotation.z=.12*Math.sin(t*42)*sm(2.7,2.9,t)*(1-sm(3.4,3.7,t));rl.seg(t/6)}});

/* ---------- 3. o cérebro piloto cochila, boceja e fica alerta ---------- */
cena(105,109,S=>{semente(403);S.est('#1d2f86',{cor2:'#0b1240',chao:0,sol:'#ffe8d0',si:2.0,hc:'#b6c4ff',hg:'#5a3a50',hi:.95,e:.5,x:1.0,d:[16,46,60],raio:6,foco:[0,1.5,0]});const p=S.s;estrelas(p,220,50);
 const pl=gr(p,-5.2,4.4,-14);add(pl,bo(1.9,36,26),M('#ff8a5a',.7,0,{emissive:'#ff6a3a',emissiveIntensity:.25}));add(pl,ro(2.8,.2,PI*2,50),M('#ffd98a',.6,0,{emissive:'#ffb84a',emissiveIntensity:.25}),0,0,0,{rx:1.25,s:[1,1,.25]});add(p,bo(1,28,20),M('#7fe0d0',.7,0,{emissive:'#35b0a0',emissiveIntensity:.3}),6.3,1.9,-14);
 const cas=M('#eef0f8',.45,.1),cz=M('#8d9ac4',.5,.2);
 /* janela panorâmica e parede da nave */
 for(const s of[-1,1]){tubo(p,[[s*1.6,4.5,-1.7],[s*3.1,3.6,-1.5],[s*3.7,2.0,-1.3],[s*3.5,0,-1.0]],.2,cas,40,14);add(p,bx(1.9,3.0,.4,.16),cas,s*4.35,1.2,-.5,{ry:-s*.45})}add(p,bx(9,1.1,.5,.15),cas,0,.3,-1.7);add(p,cap(.2,4.4,10,18),cas,0,4.5,-1.7,{rz:PI/2});add(p,bx(12,.2,8,.05),cz,0,-.1,0);
 /* telinhas laterais */
 const TL=[-1,1].map((s,j)=>{const g=gr(p,s*3.3,2.0,.1);g.rotation.y=-s*.5;add(g,bx(1.35,1.5,.2,.12),M('#262d52',.4),0,0,0);const m=emis('#ff9a3a',.3),B=[];for(let i=0;i<5;i++)B.push([add(g,bx(.15,.9,.05,.03),m,-.42+i*.21,0,.13),i]);return{g,m,B}});
 /* cadeira de comando */
 const cd=gr(p,0,0,-.35);add(cd,superb(1.15,1.45,.3,.55),M('#e2503a',.6),0,1.75,-.55);add(cd,superb(.95,1.2,.2,.55),M('#ff7a5a',.7),0,1.75,-.36);for(const s of[-1,1]){add(cd,superb(.18,.12,.6,.5),M('#262d52',.5),s*1.12,1.35,.15);add(cd,cap(.09,.4,8,12),cz,s*1.12,1.05,0)}add(cd,superb(1.05,.2,.75,.5),M('#ff7a5a',.7),0,.95,.1);
 const c=cerebrim(p,0,1.95,.1,.98);
 /* quepe de piloto */
 const qp=gr(c.co,.0,.72,.1);qp.rotation.set(-.12,0,.1);add(qp,cy(.42,.4,.2,32),M('#23398f',.7));add(qp,cy(.56,.42,.18,32),M('#2f4ab8',.7),0,.17,0);add(qp,superb(.36,.04,.24,.7),M('#0d1424',.3),0,-.07,.36);add(qp,bo(.085,14,12),M(AM,.3,.5),0,.06,.41,{s:[1,1,.5]});
 /* painel na frente */
 const pn=gr(p,0,.55,1.75);pn.rotation.x=.55;add(pn,superb(3.1,.24,.75,.35,48,20),cas);add(pn,superb(2.85,.1,.55,.35,48,20),M('#262d52',.45),0,.2,0);const BT=[];for(let i=0;i<22;i++){const m=emis(['#35e0c4','#ffc42e','#ff5a4a','#5aa8ff'][i%4],.1),x=-2.5+(i%11)*.5;BT.push([m,add(pn,i%3?cy(.12,.13,.12,20):bx(.26,.12,.2,.05),m,x,.32,i<11?-.25:.22),i])}for(const s of[-1,1]){const v=gr(pn,s*.5,.32,.0);add(v,cap(.05,.35,8,12),cz,0,.2,0);add(v,bo(.12,16,12),M(VM,.35),0,.45,0)}
 const st=gr(p,0,3.38,-.2);add(st,bx(3.0,.82,.25,.2),M('#262d52',.4));const sm1=emis('#5a2a20',.0),sf=add(st,bx(2.8,.64,.1,.14),sm1,0,0,.12);const tx=placa(st,'ALERTA',0,-.01,.2,.42,{fixa:1,cor:'#fff',borda:'#7a1a10'});const hl=brilho(st,0,0,.3,.01,TEAL,.5);
 const so=sopro(p,0,1.7,1.0,TEAL),lz=new T.PointLight('#5af0d8',0,8,1.4);lz.position.set(0,1.2,2.2);p.add(lz);
 S.cam([[0,[-1.5,2.35,5.7],[0,2.0,0]],[.33,[-.6,2.35,5.3],[0,2.16,0]],[.62,[.3,2.3,4.95],[0,2.2,0]],[.72,[.5,2.35,5.7],[0,2.12,0]],[1,[1.1,2.4,5.2],[0,2.12,0]]],{fov:38});
 return t=>{const al=sm(2.75,2.88,t),k=curva_b(t,1.0,1.75),n1=sm(.0,.5,t)*(1-sm(.55,.68,t)),n2=sm(.68,.98,t)*(1-sm(1.0,1.2,t)),nod=.36*n1+.3*n2;
  c.vive(t);c.olha(al*.0+.1*Math.sin(t*4),mix(-.4,.15,al));c.pal(al>.5?0:Math.min(.95,.55+.4*Math.max(n1,n2)));c.boca(al>.5?'sorri':'reta');c.boc(k);if(al>.5)c.pal(0);
  const J=mola(t,2.75,.4);c.co.rotation.x=nod-.16*Math.pow(k,1.5);c.co.rotation.z=.12*nod*2+.03*Math.sin(t*2)*(1-al);c.g.position.y=1.95-.07*nod+.13*Math.sin(cl((t-2.75)/.35)*PI)+.02*Math.abs(Math.sin(t*9))*al;
  c.pn.forEach((q,i)=>q.rotation.x=-1.25+.1*Math.sin(t*6+i*2)*al);c.br.forEach((q,i)=>{const s=i?1:-1;q.rotation.x=mix(-.35,-1.15,al);q.rotation.z=s*(mix(.55,.15,al)+(1.6-0)*Math.pow(k,2)*(i?.9:.75)+.16*al*Math.sin(t*22+i*2))});
  BT.forEach(([m,o,i])=>{const on=mix(.06+.1*(Math.sin(t*2+i)>.6),.55+.4*Math.sin(t*9+i*1.7),al);m.emissiveIntensity=Math.max(.04,on)});TL.forEach(({m,B},j)=>{m.color.set(C('#ff9a3a',TEAL,al));m.emissive.copy(m.color);m.emissiveIntensity=mix(.18,.6,al);B.forEach(([o,i])=>{const h=mix(.16+.05*Math.sin(t*1.5+i),.6+.38*Math.sin(t*8+i*1.3+j),al);o.scale.y=h;o.position.y=-.45+.45*h})});
  sm1.color.set(C('#3a4478','#ff4a30',al));sm1.emissive.set('#ff3a20');sm1.emissiveIntensity=al*(.38+.12*Math.sin(t*14));tx.material.opacity=mix(.22,1,al);st.scale.setScalar(1+.12*(J-(t>2.75?1:0))+.03*al*Math.sin(t*14));hl.scale.setScalar(.01+3*al);hl.material.color.set('#ff7a5a');hl.material.opacity=.28;lz.intensity=5*al;pl.rotation.y=t*.3;so(cl((t-1.55)/1.2))}});

/* ---------- 4. fila de dominós: o bocejo vem do fundo até a lente ---------- */
hud(111.1,112.6,'POR QUE ELE PEGA?',{y:140,s:104,cor:AM});
cena(109,112.65,S=>{semente(404);S.est('#ff8a3c',{cor2:'#d2402a',raio:9,foco:[0,1,-3],si:2.7,hi:1,d:[24,56,58]});const p=S.s;raios(S,'#ffe2a0',.12,-14,3);
 const P=[[.5,.2],[-1.15,-.7],[-3.0,-1.5],[-2.0,-2.8],[.0,-3.3],[1.75,-3.0],[3.4,-3.7],[2.95,-5.4],[1.15,-6.0],[-.75,-6.4]],Y=i=>i*.2,X=[3,1,2,4,5,7,8,6,9];
 P.forEach(([x,z],i)=>{add(p,cy(.62,.7,Y(i)+.6,40),M(i%2?'#ffc42e':'#fff0d0',.7),x,(Y(i)-.6)/2,z)});
 const L=P.map(([x,z],i)=>({x,z,i,q:i?tipo(p,X[i-1],{x,z,y:Y(i),ry:-x*.09}):bocejador(gente(p,{x,z,ry:-.1})),t:mix(.35,2.72,(9-i)/9)}));
 const an=L.map(o=>{const m=emis(TEAL,.8);const r=add(p,ro(.64,.06,PI*2,40),m,o.x,Y(o.i)+.02,o.z,{rx:PI/2});return r});
 const lu=brilho(p,0,0,0,1,TEAL,.95),lu2=brilho(p,0,0,0,.5,'#ffffff',.9),cu=curva(P.slice().reverse().map(([x,z],j)=>V(x,Y(9-j)+3.3,z+.2))),so=sopro(p,.62,2.2,.7,TEAL),so2=sopro(p,.62,2.2,1.2,'#e9fff8');
 S.cam([[0,[-.6,5.0,4.4],[.3,2.5,-4]],[.4,[-.4,4.5,5.8],[.2,2.3,-2.4]],[.76,[.0,3.5,5.9],[0,2.72,-1]],[1,[.4,3.05,5.1],[.15,2.72,0]]],{fov:42});
 return t=>{L.forEach((o,j)=>{const{q,i}=o,u=t-o.t,k=i?sm(0,.32,u)*(1-.05*Math.sin(t*10+i)):sm(-.12,.38,u)*(1-.03*Math.sin(t*12)),pu=u>-.1?Math.exp(-(u+.1)*3.5)*Math.sin(cl((u+.1)*7,0,40)):0;q.vive(t+i*.4);q.boca(u<0?(i%3==1?'reta':'sorri'):'sorri');q.cenho(.15*(i%2));q.olha(u<0?.3*Math.sin(t*1.7+i):0,.1);neutro(q,t);if(!i)q.susto(.5*sm(1.9,2.2,t)*(1-sm(2.5,2.7,t)));q.boc(k,t);q.hd.rotation.z+=.05*Math.sin(t*2+i);q.quad.rotation.x=.13*pu;q.quad.position.y=.98+.05*Math.max(0,pu);const a=k*k;q.braco(0,.16+.25*a,.1,.2+.4*a);q.braco(1,.16+(i%2&&i>1?1.5:.3)*a,.1,.2+.5*a);an[j].scale.setScalar(sm(-.05,.2,u)*(1+.12*Math.max(0,pu))+.001)});
  const u=cl((t-.2)/2.5);lu.position.copy(cu.getPoint(u));lu2.position.copy(lu.position);const v=sm(.1,.3,t)*(1-sm(2.5,2.68,t));lu.scale.setScalar(1.5*v*(1+.15*Math.sin(t*20))+.001);lu2.scale.setScalar(.6*v+.001);so(cl((t-2.8)/.95));so2(cl((t-3.0)/.95))}});

/* ---------- 5. cinema: a tela boceja, metade da plateia pega ---------- */
const poltrona=(p,x,y,z,m,m2)=>{const g=gr(p,x,y,z);add(g,superb(.56,.82,.17,.55),m,0,.98,-.42);add(g,superb(.55,.14,.45,.5),m,0,.5,0);for(const s of[-1,1])add(g,superb(.1,.1,.42,.5),m2,s*.6,.86,.02);return g};
cena(112.65,114.2,S=>{semente(405);S.est('#5a1030',{cor2:'#25061a',chao:0,sol:'#ffd9c0',si:1.7,hc:'#ffb0b8',hg:'#4a1a30',hi:.8,e:.35,x:1.05,d:[14,50,46],raio:9,foco:[0,2,-2]});const p=S.s;
 /* a tela é um palco atrás de uma moldura */
 add(p,bx(12,7,.1,.02),LUZ('#1fb5a6'),0,3.9,-8.2);for(let i=0;i<12;i++){const a=i*PI/6;add(p,ext([[0,0],[Math.cos(a-.12)*7,Math.sin(a-.12)*7],[Math.cos(a+.12)*7,Math.sin(a+.12)*7]],.01),LUZ('#45d0bc'),0,3.9,-8.12)}
 const q=tipo(p,6,{x:0,y:-3.05,z:-6.6,s:2.75,roupa:'#ffc42e',oculos:0}),mo=M('#1c0a18',.6),ou=M('#ffc42e',.35,.4),pa=M('#7a1834',.9);
 add(p,bx(5,9,.3,.05),pa,-6.9,3.5,-4.9);add(p,bx(5,9,.3,.05),pa,6.9,3.5,-4.9);add(p,bx(16,3,.3,.05),pa,0,7.35,-4.9);add(p,bx(16,2.6,.3,.05),pa,0,.35,-4.9);for(const s of[-1,1])add(p,bx(.22,4.6,.4,.08),ou,s*4.4,3.75,-4.75);for(const y of[1.55,5.95])add(p,bx(9,.22,.4,.08),ou,0,y,-4.75);
 for(const s of[-1,1])for(let i=0;i<5;i++)add(p,cap(.24,7,8,14),M(i%2?'#b81f38':'#d42a44',.85),s*(4.85+i*.42),3.7,-4.5+(i%2)*.1);
 const m=M('#c22a3c',.8),m2=M('#5a1424',.7),H=[];for(let r=0;r<2;r++)for(let i=0;i<5;i++){const n=r*5+i,T0=TIPOS[(n*3+1)%10],x=(i-2)*1.5+(r?0:.0),z=r?1.3:-.9,y=r?-.55:-1.2;poltrona(p,x,y,z,m,m2).rotation.y=PI;const h=gr(p,x,y+2.0,z-.1),cb=M(T0.cab||'#23150f',.85),pe=M(T0.pele||'#b8754a',.6);add(h,bo(.46,26,20),pe);add(h,bo(.5,26,20),cb,0,.06,.05);for(const s of[-1,1])add(h,bo(.1,12,10),pe,s*.48,-.04,-.05);if(T0.corte=='coque')add(h,bo(.2,18,14),cb,0,.52,.1);if(T0.corte=='longo')add(h,cap(.36,.45,8,18),cb,0,-.3,.16,{s:[1.1,1,.5]});if(T0.corte=='cachos'||!T0.corte)for(let k=0;k<12;k++)add(h,bo(.15,12,10),cb,Math.cos(k*2.4)*.4,.1+.3*Math.sin(k*1.7),.12+.28*Math.abs(Math.cos(k*1.3)));add(h,superb(.5,.3,.3,.7),M(T0.roupa||'#2f8f86',.85),0,-.72,0);H.push([h,n])}
 const hz=brilho(p,0,3.7,-8,.01,TEAL,.3),so=sopro(p,0,3.1,-4.2,TEAL);
 S.cam([[0,[-1.3,2.6,7.6],[0,2.95,-5]],[1,[.3,2.45,5.2],[0,3.1,-5]]],{fov:40});
 return t=>{const k=mix(.35,1,sm(0,.55,t))*(1-.04*Math.sin(t*15));q.vive(t+2);q.boca('sorri');q.olha(0,0);neutro(q,t);q.boc(k,t);q.braco(0,.2,0,.2);q.braco(1,.2,0,.2);H.forEach(([h,n])=>{h.rotation.z=.07*Math.sin(t*2.3+n*1.3);h.rotation.y=.2*Math.sin(t*1.6+n);});hz.scale.setScalar(9+Math.sin(t*6)*.4);so(cl((t-.25)/1.3))}});
hud(114.3,117.1,'METADE',{y:140,s:120,cor:TEAL});
cena(114.2,117.2,S=>{semente(406);S.est('#6a1230',{cor2:'#240618',chao:0,sol:'#fff0e0',si:2.1,hc:'#ffc0c8',hg:'#5a2038',hi:.95,e:.4,x:1.05,d:[-10,30,60],raio:7,foco:[0,2,0]});const p=S.s;
 for(let i=0;i<22;i++)add(p,cap(.36,8,8,14),M(i%2?'#8f1a34':'#a8203c',.9),-7.6+i*.72,4,-4.2+(i%2)*.15);add(p,bx(16,1.3,2.2,.1),M('#4a1226',.8),0,.0,-2.0);add(p,bx(2.2,.9,.5,.12),M('#2a0a18',.6),0,5.05,-3.8);
 const Q=[],BO=[1,3,5,7,9],TT={7:.0,3:.35,5:.7,1:1.05,9:1.4};
 for(let r=0;r<2;r++)for(let i=0;i<5;i++){const n=r*5+i,x=(i-2)*(r?1.62:1.5),z=r?-1.75:0,y=r?.76:-.52,m=M('#c22a3c',.8,0,{emissive:TEAL,emissiveIntensity:0}),g=poltrona(p,x,y,z-.12,m,M('#5a1424',.7));m.userData.f=1;m.envMapIntensity=.4;const q=tipo(p,[0,2,7,4,5,6,3,9,1,8][n],{x,y:y-.12,z:z+.02,ry:-x*.05,...(n==0?{corte:'curto',pele:'#e2b08a',roupa:'#ff8a3c'}:{})});q.senta(1);const h=brilho(p,x,y+2.35,z-.5,.01,TEAL,.75);Q.push({n,q,m,h,x,b:BO.includes(n),t:TT[n],vi:n%5<2?1:n%5>2?-1:(r?1:-1)})}
 const pi=gr(p,.75,.72,.62);add(pi,cy(.26,.19,.5,24),M('#fff',.7));for(let i=0;i<6;i++)add(pi,bx(.05,.46,.02,.01),M(VM,.7),Math.sin(i*1.05)*.225,0,Math.cos(i*1.05)*.225,{ry:i*1.05});for(let i=0;i<12;i++)add(pi,bo(.085,10,8),M('#fff2c0',.8),Math.cos(i*2.4)*.16,.28+(i%3)*.05,Math.sin(i*2.4)*.16);
 const pc=[];for(let i=0;i<7;i++)pc.push([add(p,bo(.07,10,8),M('#fff2c0',.8)),i]);
 S.cam([[0,[-1.5,2.85,7.2],[-.2,2.35,-.6]],[.45,[-.1,2.75,6.5],[0,2.33,-.6]],[1,[1.0,2.7,6.2],[.05,2.3,-.6]]],{fov:39});
 return t=>{Q.forEach(o=>{const{q,n}=o;q.vive(t+n*.5);neutro(q,t);if(o.b){const u=t-o.t,k=sm(-.05,.4,u)*(1-.04*Math.sin(t*9+n));q.boca('reta');q.cenho(0);q.olha(0,.2);q.boc(k,t);const v=sm(0,.35,u);o.m.color.set(C('#c22a3c','#2fbfa8',v));o.m.emissiveIntensity=.4*v;o.h.scale.setScalar(2.5*v*(1+.05*Math.sin(t*5+n))+.001);q.hd.rotation.z+=.06*Math.sin(t*1.6+n);q.braco(0,.2+.25*k,.6,1.0);q.braco(1,.2+.25*k,.6,1.0)}
   else{const s=sm(.15,.5,t-.1*n%.4),vi=o.vi*Math.sign(Math.sin(t*2.1+n*1.1)+.35);q.boca('o');q.cenho(.5);q.olha(cl(Math.sin(t*2.6+n*1.7)*1.6,-1,1),0);q.susto(.75*s);q.boc(0,t);q.hd.rotation.y=.5*Math.sin(t*2.6+n*1.7)*s;q.braco(0,.25,.7,1.5);q.braco(1,.25,.7,1.5);o.h.visible=false}if(!o.b)o.m.emissiveIntensity=0});
  pi.position.y=.74+.02*Math.sin(t*20)*sm(.3,.5,t);pc.forEach(([o,i])=>{const u=cl((t-.45-i*.05)/.9),y=1.6*u-2.6*u*u;o.visible=u>0&&u<1;o.position.set(.75+(i-3)*.16*u,1.1+y,.7+.15*u)})}});

/* ---------- 6. segurar: a vontade só aumenta ---------- */
cena(117.2,120.05,S=>{semente(407);S.est('#f0438a',{cor2:'#8a145c',raio:6,foco:[0,1.4,0],si:2.6,hi:1,d:[-22,50,60]});const p=S.s,ra=raios(S,'#ffd0e4',.13,-7,2.2),q=bocejador(gente(p,{x:-.75}));
 const g=gr(p,1.75,.1,.15);add(g,cy(.62,.75,.35,40),M('#2a2f5a',.45,.2),0,.12,0);add(g,cap(.34,2.05,14,32),VID('#ffffff',.12),0,1.6,0);const fm=emis('#3fcf6a',.12),fi=add(g,cy(.25,.25,1,32),fm,0,.4,0),fb0=add(g,bo(.36,28,20),fm,0,.5,0),tp=add(g,bo(.25,24,16),fm,0,1,0,{s:[1,.35,1]});for(let i=0;i<6;i++)add(g,bx(i%2?.14:.24,.04,.04,.01),M('#fff',.5),-.42,.9+i*.33,.12);const tampa=gr(g,0,2.98,0);add(tampa,cy(.3,.4,.22,32),M('#2a2f5a',.45,.2));add(tampa,bo(.12,16,12),M(AM,.3,.4),0,.17,0);
 const pl=gr(p,1.75,1.5,.5);add(pl,bx(1.75,.5,.14,.14),M('#2a2f5a',.45));placa(pl,'VONTADE',0,-.01,.1,.27,{fixa:1,cor:AM,borda:'#1b1f40'});const bl=[];for(let i=0;i<9;i++)bl.push([add(g,bo(.05,10,8),LUZ('#ffffff',{transparent:true,opacity:.6})),i]);
 const va=[];for(let i=0;i<10;i++)va.push([fumo(p,0,0,0,.4,'#ffffff',.6),i%2?1:-1,(i>>1)/5]);const co=[];for(let i=0;i<22;i++)co.push([add(p,i%2?bo(.07,10,8):bx(.12,.12,.04,.02),emis([TEAL,AM,'#ffffff'][i%3],.35)),R()*6.28,rr(1.2,3.4),rr(1,3.4),R()*6]);const so=sopro(p,-.75,2.2,.7,TEAL);
 S.cam([[0,[.9,2.45,5.0],[.35,2.0,0]],[.5,[.35,2.35,4.35],[.35,2.05,0]],[.72,[.1,2.3,3.95],[.35,2.1,0]],[.8,[.2,2.4,4.6],[.35,2.1,0]],[1,[.5,2.4,4.75],[.35,2.1,0]]],{fov:39});
 return t=>{const X=2.08,s=mix(.5,1,sm(0,1.7,t))*(1-sm(X-.02,X+.1,t)),k=sm(X-.04,X+.3,t)*(1-.03*Math.sin(t*14)),nv=mix(.56,1,sm(.1,X,t))+.025*Math.sin(t*30)*sm(1,2,t);q.vive(t);q.boca('reta');q.cenho(0);q.olha(.7*sm(.3,.45,t)*(1-sm(1.2,1.35,t)),.1);neutro(q,t);q.segura(s,t);q.boc(k,t);const T1=s*.015*Math.sin(t*44);q.hd.rotation.y=.12+T1;q.hd.rotation.z=.04*Math.sin(t*9)*s;q.quad.position.y=.98+.012*Math.sin(t*38)*s;
  /* mãos seguram o queixo por baixo, sem cobrir o rosto */
  const m=k;poe(q,0,V(mix(-.25,-.95,m),mix(1.08,1.45,m)+T1,mix(.52,.15,m)),V(-1,-.5,-.1));poe(q,1,V(mix(.25,.95,m),mix(1.08,1.3,m)-T1,mix(.52,.15,m)),V(1,-.5,-.1));
  const h=.3+2.0*nv;fi.scale.y=h;fi.position.y=.45+h/2;tp.position.y=.45+h;fm.color.set(nv<.76?C('#2fbf5a','#ffb000',cl((nv-.56)/.2)):C('#ffb000','#f01c14',cl((nv-.76)/.2)));fm.emissive.copy(fm.color);const tr=sm(.9,2,t)*(1-sm(X,X+.3,t));g.rotation.z=.03*Math.sin(t*40)*tr;g.position.x=1.75+.015*Math.sin(t*53)*tr;const w=Math.max(0,t-X);tampa.position.set(.5*w,2.98+6*w-6*w*w+.03*Math.sin(t*50)*tr,0);tampa.rotation.z=-5*w;
  bl.forEach(([o,i])=>{const u=(t*(.6+nv)+i/9)%1;o.position.set(.14*Math.sin(i*2.1+t*3),.5+u*h*.95,.2);o.scale.setScalar(.5+.8*hs(i,3))});
  va.forEach(([o,l,f])=>{const u=(t*1.5+f)%1,z=sm(.7,1.3,t)*(1-sm(X,X+.2,t));o.position.set(-.75+l*(.6+u*.7),2.45+u*.35,-.05);o.scale.setScalar(.2+.6*u);o.material.opacity=.7*(1-u)*z});
  co.forEach(([o,a,r,h2,f])=>{const u=t-X;o.visible=u>0;o.position.set(1.75+Math.cos(a)*r*u*1.4,3.0+h2*u*1.4-3.4*u*u,.2+Math.sin(a)*r*u);o.rotation.set(t*6+f,t*5,f)});ra.children.forEach(o=>o.material.opacity=.1+.08*k);so(cl((t-X-.05)/.85))}});

/* ---------- 7. o caramelo pega ---------- */
cena(120.05,122,S=>{semente(408);S.amb('dia',{raio:5,foco:[0,1,0],d:[-34,50,56],hi:.85,c:'#d8f0c8',b:'#8fd4f0',a:'#4aa8e8'});const p=S.s;chao(p,'#86c653',90);
 for(let i=0;i<7;i++)add(p,bo(1,28,18),M(i%2?'#5fae4a':'#74bd50',.95),-15+i*5,-.4,-13-(i%2)*2,{s:[4.2,2.6+(i%3)*.6,2.5]});for(const[x,z,s]of[[-6.6,-7.5,1.1],[-3.4,-9.5,1.0]])arvore(p,x,z,s,0);nuvem(p,-6,7,-20,1.1);nuvem(p,7,8.4,-22,1.3);
 const cs=gr(p,1.95,0,-1.7);cs.rotation.y=-.35;add(cs,bx(1.8,1.45,1.6,.08),M('#e2503a',.75),0,.72,0);add(cs,ext([[-1.2,0],[1.2,0],[0,.95]],1.95,.05),M('#3b64c8',.7),0,1.42,-.95);add(cs,cy(.42,.42,.06,32),M('#3a1a1a',.9),0,.72,.81,{rx:PI/2});add(cs,bx(.84,.7,.06,.02),M('#3a1a1a',.9),0,.36,.81);add(cs,ro(.45,.05,PI,30),M('#fff2d8',.7),0,.72,.83);
 const os=gr(cs,0,1.78,1.06);add(os,cap(.07,.3,8,12),M('#fff6e0',.6),0,0,0,{rz:PI/2});for(const s of[-1,1])for(const k of[-1,1])add(os,bo(.085,12,10),M('#fff6e0',.6),s*.2,k*.06,0);
 for(let i=0;i<30;i++){const x=rr(-5,5),z=rr(-4,1.3);if(Math.abs(x)<.8&&z>-.8)continue;const f=gr(p,x,0,z);add(f,cap(.012,.14,4,6),M('#3f8a3a',.8),0,.08,0);add(f,bo(.06,10,8),M(['#fff','#ffc42e','#ff7ab0'][i%3],.7),0,.18,0,{s:[1,.6,1]})}
 const bl=gr(p,-.95,.2,.35);add(bl,bo(.2,24,18),M('#ffc42e',.6));add(bl,ro(.2,.018,PI*2,30),M('#fff',.6),0,0,0,{ry:.6});
 const d=cao(p,{s:1.02}),so=sopro(p,-1.5,1.35,-.65,TEAL),sd=sopro(p,0,1.0,.6,TEAL);so(0);
 S.cam([[0,[-.7,1.35,4.4],[.05,1.0,0]],[.45,[-.2,1.25,3.75],[.05,1.03,0]],[1,[.35,1.2,3.3],[.05,1.06,0]]],{fov:27});
 return t=>{const k=sm(.82,1.28,t)*(1-.04*Math.sin(t*22)*sm(1.3,1.4,t)),a=mola(t,.12,.45),b=mola(t,.52,.4);d.vive(t+1.1);d.olha(mix(-.8,.1,sm(.5,.7,t)),.15);d.boc(k,t+1.1);d.cab.rotation.set(.14*vai(t,.7,.95,.12),-.18*(1-sm(.5,.7,t)),(.3*a-.56*b)*(1-sm(.8,1.1,t)));d.g.scale.set(1.02,1.02*(1-.05*vai(t,.68,.95,.12)+.04*k),1.02);bl.rotation.z=t*1.5;bl.position.x=-.98+.03*Math.sin(t*3);const u=cl(t/.95);so(u);sd(cl((t-1.05)/.9))}});

/* ---------- 8. arquibancada: 29 cachorros, 21 bocejam ---------- */
hud(122,126,'21 DE 29',{y:120,s:104,cor:AM});
cena(122,126.1,S=>{semente(409);S.est('#3a78f0',{cor2:'#1b369c',raio:8,foco:[0,2,0],si:2.7,hi:1,po:0,d:[-18,60,58],chao:0});raios(S,'#bfe0ff',.1,-9,3);const p=S.s,DY=.8,DZ=.95,DX=1.06,ma=[M('#ff8a3c',.7),M('#ffd23e',.7)],L=[];
 /* 4 fileiras com corredor no meio: 4+4, 4+3, 3+4, 7 = 29 */
 const F=[[-4,-3,-2,-1,1,2,3,4],[-4,-3,-2,-1,1,2,3],[-3,-2,-1,1,2,3,4],[-3,-2,-1,0,1,2,3]],X=(r,k)=>r==3?k*1.16:Math.sign(k)*(Math.abs(k)*DX+.02)+(r==1?.5:r==2?-.5:0)*0;
 const NAO=[2,6,9,13,16,19,24,28];/* 8 que não bocejam; 29-8=21 */
 F.forEach((l,r)=>{add(p,bx(11,1.2,DZ+.02,.06),ma[r%2],0,r*DY-.6,-r*DZ-.05);l.forEach(k=>{const n=L.length,x=X(r,k),z=-r*DZ,b=!NAO.includes(n),m=emis('#ffffff',.0);m.color.set('#fff2d8');add(p,superb(.47,.07,.42,.5,24,12),m,x,r*DY+.04,z);L.push({n,x,r,k,b,m,y:r*DY+.09,z,d:caoM(p,n,{x,y:r*DY+.09,z,s:.9,ry:-x*.05})})})});
 L.filter(o=>o.b).forEach(o=>o.t=.32+.33*Math.hypot(o.x,o.r*1.0));
 for(let r=0;r<3;r++)add(p,bx(.75,.03,DZ*.8,.01),M('#fff2d8',.8),0,r*DY+.012,-r*DZ);
 for(const s of[-1,1]){const g=gr(p,s*5.9,0,-1);add(g,cy(.07,.09,6.4,14),M('#dfe5ee',.4,.4),0,3.2,0);const b=add(g,ext([[0,0],[1.5,-.45],[0,-.9]],.05),M(s>0?'#ff5a4a':TEAL,.7),0,6.3,0);b.rotation.y=s>0?PI:0;g.b=b}
 const q=pessoa(p,{x:0,z:1.9,y:-.98,ry:PI,s:.84}),so=sopro(p,0,1.3,1.2,TEAL),s2=sopro(p,0,1.1,.9,'#e9fff8');
 S.cam([[0,[.4,2.8,8.0],[0,1.95,-1]],[.22,[-1.9,3.0,7.7],[-.12,1.98,-1]],[.6,[2.0,3.0,7.6],[.12,1.98,-1]],[.82,[.5,3.0,7.9],[.03,1.98,-1]],[1,[0,3.0,8.1],[0,1.98,-1]]],{fov:39});
 return t=>{const k=curva_b(t,-.35,2.5),a=k*k*(3-2*k);q.vive(t);q.cab.rotation.x=-.34*a;q.cab.rotation.z=.05*Math.sin(t*2);poe(q,0,V(mix(-.45,-.64,a),mix(.1,1.5,a),.05),V(-1,.1,-.4));poe(q,1,V(mix(.45,.66,a),mix(.1,1.46,a),.05),V(1,.1,-.4));q.tor.scale.y=1+.05*a;so(cl((t-.1)/1.2));s2(cl((t-.4)/1.3));
  L.forEach(o=>{const u=o.b?t-o.t:-1,j=o.b?sm(0,.38,u)*(.97-.03*Math.sin(t*8+o.n)):0,pu=u>0?Math.exp(-u*4.5)*Math.sin(u*15):0;o.d.vive(t+o.n*.21);o.d.boc(j,t);const e=o.d.g.scale.x;o.d.g.scale.y=e*(1+.13*pu);o.d.g.position.y=o.y+.1*Math.max(0,pu);const v=sm(0,.3,u);o.m.color.set(C('#fff2d8',TEAL,v));o.m.emissive.set(TEAL);o.m.emissiveIntensity=.45*v;o.d.cab.rotation.set(0,o.b?0:.55*Math.sin(t*2.2+o.n*1.9),o.b?.05*Math.sin(t*3+o.n):.26*Math.sin(t*1.4+o.n))})}});

/* ---------- 9. passarinhos no fio ---------- */
const passaro=(p,c,i)=>{const g=gr(p),co=gr(g,0,.44,0),pe=M(c,.8),cl0=M(C(c,'#fff6e0',.72),.85),es=M(C(c,'#1a1030',.32),.8),bi=M('#ffa52e',.45),ti=M('#2a1420',.4);add(co,bo(.46,34,26),pe,0,0,0,{s:[1,1.04,.95]});add(co,bo(.36,28,22),cl0,0,-.13,.17,{s:[.95,.88,.88]});for(let k=0;k<3;k++)add(co,folhaG(.05,.2,.03,.7,10,8),pe,(k-1)*.05,.42,0,{rz:-(k-1)*.5});add(co,folhaG(.13,.5,.05,0,14,10),es,0,-.2,-.36,{rx:-2.2});
 const ol=[-1,1].map(s=>{const e=gr(co,s*.175,.13,.385);e.rotation.y=s*.4;const a=gr(e);add(a,bo(.1,18,14),M('#fff',.25),0,0,0,{s:[.95,1.1,.5]});add(a,bo(.066,16,12),M('#150c0a',.12),-s*.005,0,.025,{s:[1,1.1,.5]});add(a,bo(.021,8,8),LUZ('#fff'),.022,.03,.056);const f=add(e,ro(.075,.017,PI,16),ti,0,-.02,.05);return{a,f}});for(const s of[-1,1])add(co,bo(.07,12,10),M('#ff8a8a',.9),s*.29,-.02,.33,{s:[1,.65,.4]});
 const bc=gr(co,0,.02,.42),u=gr(bc),d=gr(bc),bico=(v)=>{const h=new T.ConeGeometry(.12,.27,20,1,false);h.rotateX(PI/2);h.translate(0,0,.12);h.scale(1,v*.6,1);return h};add(u,bico(1),bi,0,.015,0);add(d,bico(1),bi,0,-.02,0,{s:[.86,.8,.85]});const bo1=add(bc,bo(.085,16,12),M('#c23a4a',.6),0,-.01,.02,{s:[1,1,.8]});
 const as=[-1,1].map(s=>{const w=gr(co,s*.42,.08,-.03);add(w,folhaG(.18,.62,.05,0,16,12),es,0,0,0,{rx:PI});return w});for(const s of[-1,1])add(g,cap(.022,.1,6,8),bi,s*.12,-.0,.05);
 return{g,co,f(t,k,voo){const a=k*k*(3-2*k),pi=k>.3||((t*.9+i*.6)%3)<.12;ol.forEach((o,j)=>{o.a.visible=!pi;o.f.visible=pi;o.f.rotation.z=(j?-1:1)*.25*a});u.rotation.x=-.72*a;d.rotation.x=.95*a;bo1.scale.set(1+.25*a,.2+1.75*a,.8);co.rotation.x=-.3*a;co.scale.set(1-.03*a,1+.07*a+.015*Math.sin(t*4+i),1);as.forEach((w,j)=>{const s=j?1:-1;w.rotation.z=mix(s*(.14+.25*a),s*(1.7+1.0*Math.sin(t*26+i)),voo);w.rotation.x=.15*(1-voo)})}}};
cena(126.1,128.5,S=>{semente(410);S.amb('manha',{raio:8,foco:[0,2,0],d:[-26,40,60],sol:'#ffdcae',a:'#6a8fe0',b:'#ffb48a',c:'#ffd98a',hi:1.0,n:0});const p=S.s;
 const so=gr(p,2.6,3.0,-30);add(so,cy(4.2,4.2,.1,56),LUZ('#fff0b0'),0,0,0,{rx:PI/2});brilho(so,0,0,.5,19,'#ffcf7a',.55);for(let i=0;i<6;i++)add(p,bo(1,36,22),M(['#e0788a','#c8648a','#b0568a'][i%3],.95),-20+i*8,-7.4,-24+(i%2)*3,{s:[8,6.5+(i%3)*1.3,3]});nuvem(p,-9,8.2,-22,1.25,M('#ffe6d4',1,0,{emissive:'#ffb890',emissiveIntensity:.25}));nuvem(p,10,7.4,-24,1.1,M('#ffe6d4',1,0,{emissive:'#ffb890',emissiveIntensity:.25}));
 const fio=x=>2.02+.018*x*x,N=[];for(let i=0;i<=20;i++)N.push([-8+i*.8,fio(-8+i*.8),0]);const f1=tubo(p,N,.045,M('#3a2a4a',.6),90,10);
 const CO=['#ff6a5a','#ffc42e','#35c4b0','#5a8cf0','#ff8ab8','#8a63d8','#ff9a3a'],T1=[.95,.7,.42,.0,.42,.7,.95],B=CO.map((c,i)=>{const x=(i-3)*1.13,b=passaro(p,c,i);b.g.scale.setScalar(1.06);return{b,x,i,t:T1[i],v:1.52+Math.abs(i-3)*.045}});
 const pl=placa(p,'TALVEZ',0,3.95,.2,.62,{cor:AM}),pn=[];for(let i=0;i<16;i++)pn.push([add(p,folhaG(.06,.22,.015,0,10,8),M(CO[i%7],.8)),i]);const bl=[];for(let i=0;i<3;i++)bl.push(0);const sp=sopro(p,0,2.45,.6,TEAL);
 S.cam([[0,[-.7,2.5,6.9],[-.05,2.72,0]],[.5,[-.2,2.45,6.5],[0,2.75,0]],[.68,[.2,2.4,6.4],[.05,2.9,0]],[1,[.5,2.2,7.8],[.35,3.5,0]]],{fov:39});
 return t=>{const bal=.05*Math.sin(t*3)+treme(t,1.55,.16,20,4);f1.position.y=bal;B.forEach(o=>{const u=t-o.v,w=Math.max(0,u),v=sm(0,.14,u),k=sm(o.t,o.t+.34,t)*(1-sm(1.3,1.5,t)),ag=.1*sm(-.2,-.05,u)*(1-sm(-.03,.06,u));o.b.g.position.set(o.x+w*w*1.1+w*.5,fio(o.x)+.08+bal*(1-v)+2.7*w-.35*w*w-ag+.05*Math.sin(t*8+o.i)*v,w*.9*(o.i%2?1:-.6));o.b.g.rotation.z=.07*Math.sin(t*3+o.i)*(1-v)-.22*v;o.b.g.rotation.y=-o.x*.06+.4*v;o.b.f(t,k,v)});pl.pop(mola(t,.12,.4)*(1-sm(1.5,1.65,t)));sp(cl((t-.15)/1.1));
  pn.forEach(([o,i])=>{const u=t-1.6-i*.015;o.visible=u>0;o.position.set(-3.4+(i%7)*1.13+.3*Math.sin(t*5+i)+u*.5,2.5+.9*u-1.0*u*u+(i%3)*.2,.4);o.rotation.set(t*3+i,t*2,i+t*4)})}});

/* ---------- 10. dois amigos, um fio de luz ---------- */
const coraG=(d=.25)=>{const q=new T.Shape;q.moveTo(0,-.95);q.bezierCurveTo(-.35,-.55,-1.05,-.15,-1.05,.42);q.bezierCurveTo(-1.05,.98,-.32,1.12,0,.55);q.bezierCurveTo(.32,1.12,1.05,.98,1.05,.42);q.bezierCurveTo(1.05,-.15,.35,-.55,0,-.95);const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.16,bevelThickness:.2,bevelSegments:6,curveSegments:22});g.translate(0,0,-d/2);return g};
cena(128.5,131.7,S=>{semente(411);S.est('#5b35b8',{cor2:'#241052',raio:6,foco:[0,1.4,0],si:2.3,hi:.95,d:[6,46,60],sol:'#fff0e0'});const p=S.s;
 const a=bocejador(gente(p,{x:-1.32,ry:.8})),b=tipo(p,3,{x:1.32,ry:-.8,roupa:'#ff8a4a'}),cg=coraG(),HC=[-1,1].map(s=>{const m=emis('#ff5a7a',.4),g=gr(p,s*1.02,1.55,.46);g.rotation.y=-s*.55;add(g,cg,m,0,0,0,{s:.15});const h=brilho(g,0,0,.15,1,'#ff9ab0',.5);return{g,m,h}});
 const gt=[0,1,2].map(i=>{const g=grade(60,8),m=emis(i?TEAL:'#fff0b0',i?.6:.9),q=add(p,g,m);q.frustumCulled=false;q.castShadow=false;return{g,i}}),pu=[0,1,2,3,4,5].map(i=>brilho(p,0,0,0,.4,i%2?'#ffffff':TEAL,.9));
 const pt=[];for(let i=0;i<34;i++)pt.push([brilho(p,0,0,0,.2,i%3?'#d8b8ff':'#8ff0e0',.55),rr(-5,5),rr(.2,4.4),rr(-3.4,-1.2),R()*6]);const fl=[];for(let i=0;i<6;i++)fl.push([add(p,cg,emis('#ff7a9a',.3)),i/6,i]);const sa=sopro(p,-.92,2.18,.5,TEAL),sb=sopro(p,.92,2.18,-.4,TEAL);
 const fio=(u,i,t,f)=>V(mix(-.95,.95,u),1.55+Math.sin(u*PI*(2+i)+t*(4+i)+i*2)*.1*f*Math.sin(u*PI)-.12*Math.sin(u*PI),.52+Math.cos(u*PI*(2+i)+t*4+i*2)*.08*f*Math.sin(u*PI));
 S.cam([[0,[-1.3,2.2,5.9],[-.15,1.98,0]],[.45,[-.3,2.2,4.7],[-.05,2.02,0]],[1,[.9,2.25,4.95],[.05,2.02,0]]],{fov:38});
 return t=>{const ka=curva_b(t,.15,1.75),kb=curva_b(t,1.35,1.9),dizer=(q,k,vi,o)=>{q.vive(t+o);q.boca('sorri');q.cenho(-.15);q.olha(vi*.75,.02);neutro(q,t);q.boc(k,t);const A=k*k;q.hd.rotation.y=vi*.12;q.braco(0,.18+.35*A,.15,.35+.5*A);q.braco(1,.18+.35*A,.15,.35+.5*A);q.quad.rotation.z=-vi*(.05-.05*A)};dizer(a,ka,1,.5);dizer(b,kb,-1,.5);const inc=.12*mola(t,2.35,.5);a.hd.rotation.z=.1*Math.sin(t*1.8)+inc*.5;b.hd.rotation.z=.1*Math.sin(t*1.8-.5);if(t>1.95)a.boca(t>2.1?'aberta':'sorri');
  gt.forEach(({g,i})=>{const r=i?.017:.03;for(let k=0;k<=60;k++){const c=fio(k/60,i,t,1);for(let j=0;j<=8;j++){const n=j/8*PI*2;g.p(k,j,c.x,c.y+Math.cos(n)*r,c.z+Math.sin(n)*r)}}g.ok()});
  pu.forEach((o,i)=>{const u=((t*.9+i/6)%1);o.position.copy(fio(u,i%3,t,1));o.position.z+=.08;o.scale.setScalar(.12+.42*Math.sin(u*PI)*(1+.6*vai(t,.9,1.7,.2)))});
  HC.forEach(({g,m,h},i)=>{const w=Math.pow(Math.max(0,Math.sin(t*6.5-(i?.6:0))),6);g.scale.setScalar(1+.22*w);m.emissiveIntensity=.35+.3*w;h.scale.setScalar(.9+.7*w)});pt.forEach(([o,x,y,z,f])=>{o.position.set(x+.15*Math.sin(t+f),y+.2*Math.sin(t*.8+f),z);o.scale.setScalar(.14+.1*Math.sin(t*3+f))});
  fl.forEach(([o,f,i])=>{const u=(t*.42+f)%1;o.position.set((i-2.5)*.16+.1*Math.sin(t*3+i),1.75+u*1.5,.3);o.scale.setScalar(.075*Math.sin(PI*u)+1e-4);o.rotation.set(0,.6*Math.sin(t*3+i),.25*Math.sin(t*2+i))});sa(cl((t-.65)/1));sb(cl((t-1.95)/1))}});
}
