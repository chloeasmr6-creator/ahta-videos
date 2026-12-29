/* ================= PARTE C: 19.75 a 28.65  FASE 4, SEGURA: a tensão sobe até explodir ================= */
{
const camF=(S,p,a,f=38)=>{S.k=[[0,p,a,[f]],[1,p,a,[f]]];S.co=S.co||{}};
/* baque: seno que decai a partir de a */
const baque=(t,a,f=46,d=9)=>t<a?0:Math.sin((t-a)*f)*Math.exp(-(t-a)*d);
const pulo=(t,a,d=6)=>t<a?0:Math.exp(-(t-a)*d);
const m4=new T.Matrix4,qI=new T.Quaternion,eu=new T.Euler;
/* cabelo sob controle: a posição de cada cacho sai só do tempo (vento w empurra para trás) */
const juba=q=>{const L=q.hd.children.filter(c=>[.17,.56,.555].includes(c.geometry?.parameters?.radius)).map((c,i)=>{c.matrixAutoUpdate=false;c.updateMatrix();return{c,p:c.position.clone(),e:c.scale.clone(),r:c.quaternion.clone(),i}}),v=V(),s=V();
 return(w=0,t=0,am=0)=>L.forEach(({c,p,e,r,i})=>{const k=w*(.55+.45*Math.sin(t*31+i*1.7)*.35+.2*sm(-.2,.5,p.z)),top=sm(.0,.5,p.y);const lx=Math.min(1,Math.abs(p.x)/.45),ly=sm(-.1,.5,p.y);v.set(p.x*(1+.34*k),p.y*(1-.17*am*top)+.2*k*ly+.025*k*Math.sin(t*27+i),p.z-.2*k*(.4+top));s.set(e.x*(1+.75*k*lx),e.y*(1+.95*k*ly-.15*am*top),e.z*(1+.5*k));c.matrix.compose(v,r,s);c.matrixWorldNeedsUpdate=true})};
/* a pele inteira esquenta junto (rosto, nariz, orelhas) */
const quente=q=>{const S=new Set;q.hd.traverse(o=>{const m=o.material;if(m&&m.isMeshStandardMaterial){const h=m.color.getHSL({});if(h.h<.12&&h.s>.25&&h.l>.12&&!m.vertexColors&&!m.map&&!m.transparent&&o.geometry?.parameters?.radius!==.17&&!m.userData.f)S.add(m)}});const pele=q.rosto.children[0].material;const L=[...S].filter(m=>m===pele||Math.abs(m.color.r-pele.color.r)<.12).map(m=>[m,m.color.clone(),m.color.clone().multiply(new T.Color(1.35,.5,.42))]);q.rosto.traverse(o=>{if(o.material?.vertexColors&&o.material.isMeshStandardMaterial)L.push([o.material,new T.Color('#fff'),new T.Color(1.25,.6,.55)])});return v=>L.forEach(([m,a,b])=>m.color.copy(a).lerp(b,v))};
/* nuvenzinhas de vapor de desenho: f(i,t) devolve [x,y,z,raio] */
const vapor=(p,n,cor='#ffffff')=>{const m=M(cor,.95,0,{emissive:cor,emissiveIntensity:.38});m.userData.f=1;const im=new T.InstancedMesh(bo(1,18,14),m,n);im.frustumCulled=false;im.castShadow=false;p.add(im);return f=>{for(let i=0;i<n;i++){const[x,y,z,r]=f(i);im.setMatrixAt(i,m4.compose(V(x,y,z),qI,V(r+1e-5,r+1e-5,r+1e-5)))}im.instanceMatrix.needsUpdate=true}};
/* jato: nasce em o, sai na direção d, cresce e some */
const jato=(i,t,T0,n,o,d,r,esp=.3)=>{const u=((t/T0+i/n)%1+1)%1,a=i*2.4,k=Math.sqrt(u);return[o[0]+d[0]*k+Math.cos(a)*esp*u,o[1]+d[1]*k+Math.sin(a)*esp*u*.7+u*u*.15,o[2]+d[2]*k,r*(.35+.65*sm(0,.4,u))*(1-sm(.6,1,u))]};
/* risquinhos de ar escapando dos cantos da boca */
const pfff=(p,n=4)=>{const m=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,depthTest:false}),L=[];for(const s of[-1,1])for(let i=0;i<n;i++)L.push([add(p,cap(.0085,.06,4,8),m),s,i]);return(t,v,x,y,z,dx=.13,e=1)=>L.forEach(([o,s,i])=>{const u=((t*3.6+hs(i,s+4))%1+1)%1,a=(i-(n-1)/2)*.36,r=e*(.03+.12*u);o.renderOrder=9;o.visible=v>.01;o.position.set(x+s*(dx+Math.cos(a)*r),y+Math.sin(a)*r,z);o.rotation.z=s*a+PI/2+(s<0?PI:0);o.scale.setScalar(Math.max(1e-4,e*v*Math.sin(u*PI)))})};
/* gotas de suor saltando em leque em volta da testa; cada uma na sua raia */
const suor=(p,n)=>{const m=M('#7fd0ff',.06,.05,{emissive:'#4aaef0',emissiveIntensity:.5});m.userData.f=1;const G=[];for(let i=0;i<=18;i++){const u=i/18;G.push([.42*Math.sin(u*PI)**.8*(1-.62*u)*1.45,-.5+1.3*u])}const im=new T.InstancedMesh(tor(G,24),m,n);im.frustumCulled=false;im.castShadow=false;p.add(im);
 return(t,k,x=0,y=2.5,z=.3,r=.06,rx=.54,ry=.56,a0=.25,a1=1.05,via=.26)=>{for(let i=0;i<n;i++){const s=i%2?1:-1,h=n>>1,l=i>>1,u=((t*1.9+l*.37+(s>0?.5:0))%1+1)%1,a=mix(a0,a1,h>1?l/(h-1):.5),d=1+via/rx*(1-(1-u)*(1-u)),e=r*k*sm(0,.18,u)*(1-sm(.72,1,u))+1e-5;eu.set(0,0,-s*(PI/2-a)+PI);im.setMatrixAt(i,m4.compose(V(x+s*Math.cos(a)*rx*d,y+Math.sin(a)*ry*d-.1*u*u,z),new T.Quaternion().setFromEuler(eu),V(e*1.1,e*1.1,e*1.1)))}im.instanceMatrix.needsUpdate=true}};
/* algarismos gordos e brilhantes, com contorno */
const TR={3:[[[-.52,.62],[-.34,.94],[0,1.06],[.36,.94],[.5,.58],[.34,.2],[-.04,.06]],[[-.04,.06],[.4,-.08],[.58,-.48],[.42,-.9],[0,-1.06],[-.4,-.95],[-.6,-.6]]],2:[[[-.54,.5],[-.44,.88],[0,1.06],[.42,.92],[.52,.52],[.32,.08],[-.1,-.42],[-.52,-.94]],[[-.52,-.94],[0,-.94],[.6,-.94]]],1:[[[-.44,.58],[-.16,.76],[.1,1.04]],[[.1,1.04],[.1,0],[.1,-.98]],[[-.42,-.98],[.1,-.98],[.62,-.98]]]};
const numero=(p,n,cor)=>{const g=gr(p),k=gr(g),m=M(cor,.22,.05,{emissive:cor,emissiveIntensity:.32}),b=new T.MeshBasicMaterial({color:'#2a0a1c',side:1});m.userData.f=1;for(const L of TR[n]){const P=L.map(([x,y])=>[x,y+1.32,0]);tubo(k,P,.25,m,60,20);tubo(k,P,.325,b,60,16);for(const q of[P[0],P[P.length-1]]){add(k,bo(.25,22,18),m,...q);add(k,bo(.325,20,16),b,...q)}}
 /* cai de cima, bate em a, achata e balança */
 g.f=(t,a,x,y,z,e,h=1.5)=>{const u=cl((t-a+.13)/.13),q0=t<a?-.18:.42*Math.exp(-(t-a)*7)*Math.cos((t-a)*30),q=t>a&&q0<0?q0*.35:q0;g.position.set(x,y+h*(1-u*u),z);g.scale.set(e*(1+q*.8),e*(1-q),e);g.rotation.z=.16*Math.exp(-Math.max(0,t-a)*4)*Math.sin((t-a)*17)};return g};
/* anel de impacto e estrelinhas do baque */
const impacto=(p,cor='#ffffff')=>{const m=new T.MeshBasicMaterial({color:cor,transparent:true,depthWrite:false}),L=[];for(let i=0;i<12;i++)L.push(add(p,cap(.018,.13,4,8),m));return(t,a,x,y,z,s=1)=>{const u=cl((t-a)/.32);L.forEach((o,i)=>{const an=mix(-.25,PI+.25,i/11),r=s*(.36+.75*(1-(1-u)**2.5));o.visible=u>0&&u<1;o.position.set(x+Math.cos(an)*r,y+Math.sin(an)*r*.8,z);o.rotation.z=an-PI/2;o.scale.setScalar(s*(1-u)+.001)});m.opacity=1-u*.4}};
/* giroflex: cúpula vermelha com refletor girando */
const sirene=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z);g.scale.setScalar(s);add(g,cy(.62,.7,.24,40),M('#20283a',.35,.4),0,0,0);add(g,ro(.6,.06),M('#dfe5ee',.25,.7),0,.12,0,{rx:PI/2});const d=add(g,tor([[.55,.12],[.55,.55],[.5,.8],[.36,.98],[.16,1.06],[0,1.08]],40),M('#ff2a22',.08,.05,{transparent:true,opacity:.58,emissive:'#ff1a10',emissiveIntensity:.55}));d.material.userData.f=1;const r=gr(g,0,.55,0);add(r,cy(.05,.05,.7,12),M('#dfe5ee',.3,.7),0,-.1,0);add(r,bo(.2,18,14),LUZ('#fff2c0'),0,0,.06);add(r,new T.SphereGeometry(.34,24,14,0,PI*2,0,PI*.5),M('#f4f7ff',.12,.8,{side:2}),0,0,-.03,{rx:-PI/2});
 const fx=[1,-1].map(k=>{const G=new T.PlaneGeometry(7,2.6,1,1),a=G.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i)+3.5;a.setXYZ(i,X*k,a.getY(i)*(X<1?.16:1),0)}const w=pin(128,8,(c,W,H)=>{const q=c.createLinearGradient(k>0?0:W,0,k>0?W:0,0);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(0,0,W,H)});return add(g,G,new T.MeshBasicMaterial({map:w,color:'#ff6a4a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:2}),0,.55,-.2)});
 const b=brilho(g,0,.55,.6,2,'#ff5a3a',.9);return{g,f(t,v=1){const a=t*9;r.rotation.y=a;const c=Math.cos(a),l=Math.sin(a);fx.forEach((o,i)=>{const k=Math.max(0,(i?-1:1)*l);o.scale.set(.2+k,1,1);o.material.opacity=.75*k*v});b.scale.setScalar(v*(1.3+2.4*Math.max(0,c)**3)+.001)}}};
/* fachos girando no fundo, atrás do rosto */
const fachos=(S,cor,op,z=-5,y=2.4,n=2)=>{const g=gr(S.s,0,y,z);for(let i=0;i<n;i++){const a=i/n*PI*2,m=new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false,side:2,blending:T.AdditiveBlending});add(g,new T.CircleGeometry(16,24,a-.38,.76),m);add(g,new T.CircleGeometry(16,24,a-.2,.4),m,0,0,.01)}return g};

/* 1. placar cai com giroflex; a lâmpada 4 acende e tudo vira alarme */
cena(19.75,20.62,S=>{semente(401);S.est('#c4142c',{si:1.9,hi:.65,chao:0});const p=S.s,fx=fachos(S,'#ff5a30',.3,-4,2.6),G=gr(p),L=placar(G,0,0,0,.62),si=sirene(G,0,.4,-.05,1),im=impacto(p,'#ffe0a8'),lu=new T.PointLight('#ff3a20',0,9,1.4);lu.position.set(1.1,2.4,1.6);p.add(lu);
 for(const s of[-1,1]){add(G,cap(.04,4,8,14),M('#1b2233',.4,.4),s*.98,2.4,-.2);add(G,bo(.09,18,14),M('#ffc42e',.3,.4),s*.98,.32,-.17)}
 return t=>{const A=.13,B=.3,c=cl((t+.16)/(A+.16)),k=pulo(t,A,9)*(t>=A),k2=pulo(t,B,7),on=sm(B,B+.07,t),q=t<A?-.12:.2*Math.exp(-(t-A)*9)*Math.cos((t-A)*34),z=sm(.1,.87,t);
  L.f(4,t,on);L.L.forEach((l,i)=>{if(i<3){l.m.color.multiplyScalar(1-.6*on);l.m.emissiveIntensity*=1-.7*on;l.h.scale.setScalar(.001+.7*(1-on))}if(i==3){l.o.scale.setScalar(1+on*(.32+.09*Math.sin(t*18))+.4*k2*on);l.h.scale.setScalar(.001+on*(1.9+.5*Math.sin(t*18)))}});G.position.set(0,2.05+2.3*(1-c*c)-.1*k-.07*k2,0);G.scale.set(1+q*.45+.05*k2,1-q-.05*k2,1);G.rotation.z=.07*(t>=A?Math.exp(-(t-A)*4)*Math.sin((t-A)*19):0)+.018*Math.sin(t*23)*on;
  si.g.position.y=.38+.09*Math.abs(Math.sin(t*20))*on;si.g.rotation.z=.07*Math.sin(t*26)*on;si.f(t+.1,.25+.75*on);fx.rotation.z=t*5.5;fx.visible=on>0;lu.intensity=on*(2+1.2*Math.sin(t*18));im(t,A,0,1.95,.5,1.35);
  const bq=baque(t,A,55,9)+.8*baque(t,B,60,8);camF(S,[mix(-.35,.3,z)+.07*bq,2.3+.09*bq,mix(4.0,3.5,z)-.16*k2],[.04*bq,2.47+.09*bq,0]);S.co.rola=()=>mix(-.05,.04,z)+.02*bq}});
hud(19.85,21.72,'FASE 4:',{y:-90,s:190,cor:'#ffffff'});
hud(21.0,21.72,'SEGURA!',{y:75,s:190,cor:AM});

/* 2. puxa o ar com tudo e TRAVA em 21.0 */
cena(20.62,21.85,S=>{semente(402);S.est('#d61f3a',{si:2.2,hi:.75,chao:0});const p=S.s,q=bocejador(gente(p,{})),ju=juba(q),qt=quente(q),fx=fachos(S,'#ff8a3a',.26),lu=new T.PointLight('#ff2a18',0,7,1.2),su=suor(p,8),im=impacto(p,'#fff0c0');p.add(lu);
 return t=>{const A=.38,s=mola(t,A-.05,.32),ant=sm(-.12,.26,t)*(1-sm(A-.08,A,t)),b=baque(t,A,50,8),k=pulo(t,A,7),sus=sm(-.1,.1,t)*(1-sm(.24,A,t)),tr=sm(A,1.2,t);fx.rotation.z=t*4.8+1;const a=t*8;lu.position.set(Math.sin(a)*1.6,2.7,1.5+Math.cos(a)*.35);lu.intensity=5;
  q.vive(t%2+.4);q.boca('o');q.cenho(-.35*s);const vo=sm(.1,.28,t);q.olha(mix(.5,0,vo)+.55*Math.sin(t*8)*sm(.75,.9,t),mix(.9,0,vo));q.segura(cl(s),t);q.malandro(0);q.susto(sus);q.ri(0);q.boc(0,t);
  q.hd.rotation.x+=-.24*ant+.12*b;q.hd.rotation.y=.05*Math.sin(t*5)*tr;q.hd.rotation.z=.05*Math.sin(t*3)+.022*Math.sin(t*44)*tr;q.hd.position.set(.012*Math.sin(t*53)*tr,.45+.1*ant-.08*k,0);q.hd.scale.set(1-.05*ant+.13*k*cl(s)+.05*tr,q.hd.scale.y*(1+.09*ant-.13*k),1);q.braco(0,.2+.4*ant,0,.3);q.braco(1,.2+.4*ant,0,.3);q.tor.position.y=.07*ant-.03*k;ju(0,t,.7*k);qt(.4*tr);su(t,tr);im(t,A,0,2.4,.1,1.15);
  camF(S,[.12*Math.sin(t*2)+.05*b,2.38+.05*b,mix(2.08,2.14,sm(0,A,t))-.14*k-.12*tr],[.02,mix(2.54,2.5,sm(A-.1,A,t))+.05*b,0]);S.co.rola=()=>.035*Math.sin(t*5)+.015*b}});

/* 3. boca colada: o ar passeia de uma bochecha à outra; em 22.85 quase escapa, arregala e trava de novo */
cena(21.85,23.3,S=>{semente(403);S.est('#ff2f86',{cor2:'#7a0a5a',si:2.4,chao:0});raios(S,'#ffd0e6',.13);const p=S.s,q=bocejador(gente(p,{})),ju=juba(q),qt=quente(q),pf=pfff(p,5),su=suor(p,8),v=vapor(p,10);
 return t=>{const E=.98,g=t/1.45,qu=sm(E-.05,E+.03,t)*(1-sm(E+.12,E+.24,t)),k=pulo(t,E,7),b=baque(t,E,52,8),osc=Math.sin(t*10.5+.7),lado=osc*(1-qu)*(1-.6*sm(E,1.4,t)),p1=Math.abs(lado),inf=.55+.45*sm(0,1.2,t),x=Math.sin(t*61)*(.005+.013*g);
  q.vive(.3);q.boca('reta');q.cenho(-.3);q.olha(.8*lado,mix(-.35,.1,qu));q.segura(1-.45*qu,t);q.malandro(0);q.susto(.9*qu);q.ri(0);q.boc(0,t);
  q.hd.rotation.x+=-.05-.1*qu;q.hd.rotation.y=.15*lado;q.hd.rotation.z=.08*lado+.02*Math.sin(t*57)*g;q.hd.position.set(x,.45+Math.sin(t*47)*.007*(1+g)+.06*qu,0);q.hd.scale.set(1.02+.13*inf*(.7+.3*p1)-.05*qu,q.hd.scale.y*(1-.03*p1+.05*qu),1+.05*inf*p1);ju(.25*qu,t);qt(.2+.38*g);
  pf(t,(.55+.45*g)*sm(.1,.25,t),x+.05*lado,2.2,.56,.12,1);su(t,.4+.5*g);
  v(i=>{const u=cl((t-E-hs(i,1)*.06)/.38),s=i%2?1:-1;return[s*(.2+u*(.5+.3*hs(i,2))),2.18+(hs(i,3)-.5)*.25*u+.12*u*u,.5+.1*u,u>0&&u<1?.075*sm(0,.2,u)*(1-sm(.4,1,u)):0]});
  camF(S,[.03*Math.sin(t*3)+.04*b,2.44+.04*b,mix(2.02,1.7,sm(0,1.45,t))-.03*p1-.07*k],[.02*b,2.38+.03*b,0]);S.co.rola=()=>.035*Math.sin(t*4.2)+.012*b}});

/* 4, 5 e 6. contagem: o número cai na cabeça e pesa; cada um mais perto, mais quente e mais tremido */
const conta=(a,b,n,o)=>cena(a,b,S=>{semente(404+(3-n));S.est(o.fundo,{si:2.5,chao:0});if(o.rs)raios(S,o.rs,.14);const p=S.s,q=o.quem?tipo(p,o.quem,{fase:.9}):bocejador(gente(p,{})),ju=juba(q),qt=quente(q),N=numero(p,n,o.cor),im=impacto(p),su=suor(p,o.suor),pf=pfff(p,4),v=o.vapor?vapor(p,36):0,D=b-a;
 return t=>{const u=t/D,A=.14,k=pulo(t,A,7),bq1=baque(t,A,55,9),f=o.f*(.6+.4*u),tr=Math.sin(t*67)*.6+Math.sin(t*41)*.4,ven=o.vence?sm(.5,.88,t):0,lut=ven*(.8+.4*Math.sin(t*27+1.2));
  q.vive(t%1+.35);q.boca('reta');q.cenho(-.3);q.olha(o.ol(t),mix(.95,o.oy||0,sm(.24,.38,t)));q.segura(1-.2*ven,t);q.malandro(0);q.susto(0);q.ri(0);q.boc(.36*lut,t);
  q.hd.rotation.x+=.1*k*sm(A,A+.03,t)+.03*Math.sin(t*9)-(t<A?.08:0);q.hd.rotation.z=o.inc*Math.sin(t*5+1)+.02*tr*f;q.hd.rotation.y=o.ry||0;q.hd.position.set(.016*tr*f,.45-(t<A?0:.05*k)+.01*Math.sin(t*59)*f,0);q.hd.scale.set((1+.05*f)*(1+(t<A?0:.14*k))+.03*f*Math.abs(Math.sin(t*8)),q.hd.scale.y*(1-(t<A?0:.17*k)),1);q.tor.position.y=t<A?0:-.05*k;ju(0,t,t<A?0:.55+.45*k);qt(o.q*(.6+.4*u));
  N.f(t,A,.016*tr*f,o.ny+(t<A?0:-.25*k),.18,o.e,1.1);N.rotation.z+=.035*Math.sin(t*31)*f+.08*ven*Math.sin(t*45);N.rotation.y=.18*Math.sin(t*4);im(t,A,0,3.02,.62,.95);if(o.vence){const en=sm(.55,.86,t);N.scale.y*=1-.22*en;N.scale.x*=1+.16*en}su(t,.6+.3*f,0,2.47,.35,.075,...o.sr);
  pf(t,o.pf*sm(.25,.4,t)*(1-.6*ven),.016*tr*f,2.2,.62,.1,.8);
  if(v)v(i=>{const s=i%2?1:-1;return jato(i,t,.38,28,[s*.6,2.5,.3],[s*.16,.95,.05],.15*sm(.1,.28,t)*(1+.5*ven),.12)});
  camF(S,[o.cx+.05*bq1+.006*tr*f,2.36+.06*bq1,mix(o.d0,o.d1,sm(0,D,t))-.1*k],[.04*bq1,o.ay+.05*bq1-(t<A?0:.17*k),0]);S.co.rola=()=>o.rola*(.6+.4*u)+.012*tr*f}});
conta(23.3,24.2,3,{fundo:'#ffb21e',rs:'#ffffff',cor:'#e8142c',e:.3,ny:3.02,pf:.0,f:.55,q:.35,suor:8,sr:[.58,.6,.2,.95],d0:2.14,d1:2.0,cx:.05,ay:2.56,inc:.05,rola:.03,ol:t=>Math.sin(t*7)*.7});
conta(24.2,25.05,2,{quem:5,fundo:'#6a35d8',rs:'#c9a8ff',cor:'#ffb000',e:.29,ny:3.03,pf:.7,f:.85,q:.35,suor:6,sr:[.52,.56,.55,1.0,.2],d0:2.04,d1:1.92,cx:-.12,ay:2.56,inc:.06,rola:-.06,ry:.06,ol:t=>-Math.sin(t*9)*.8});
conta(25.05,25.95,1,{fundo:'#ff1f1f',rs:'#ffd23c',cor:'#ffffff',e:.25,ny:3.05,pf:1,f:1.5,q:.6,suor:4,sr:[.4,.5,.86,1.08,.16],vapor:1,vence:1,d0:1.96,d1:1.82,cx:.04,ay:2.54,inc:.07,rola:.05,ol:t=>Math.sin(t*26)*.12});

/* 7. EXPLODE em 26.0; segura o bocejo durante a risada do narrador; em 27.5 desaba rindo, derrotado */
cena(25.95,28.65,S=>{semente(407);S.est('#0fb3b0',{si:2.6,chao:0});const ra=raios(S,'#eafffb',.2,-6,2.3),p=S.s,q=bocejador(gente(p,{})),ju=juba(q),qt=quente(q),v=vapor(p,40),N=numero(p,1,'#ffffff'),CO=['#ffc42e','#ff4a6a','#ffffff','#ff8a2a','#b9fff2'],n=80;
 const cf=new T.InstancedMesh(bx(.09,.06,.012,.005),M('#fff',.5,0,{side:2}),n);cf.frustumCulled=false;const cc=new T.Color;for(let i=0;i<n;i++)cf.setColorAt(i,cc.set(CO[i%5]));p.add(cf);const an=[0,1,2,3].map(()=>add(p,ro(1,.045,PI*2,56),new T.MeshBasicMaterial({color:'#d6fff6',transparent:true,depthWrite:false,toneMapped:false})));
 return t=>{const A=.05,ex=sm(A-.04,A+.09,t),fe=sm(1.1,1.34,t),op=sm(1.22,1.34,t)*(1-sm(1.5,1.62,t)),b=ex*(1-fe),ri=mola(t,1.52,.34)*sm(1.5,1.6,t),r1=cl(ri),w=ex*(1-.55*sm(.35,.8,t))*(1-sm(1.0,1.4,t)),bq=baque(t,A,48,5),re=1-(1-sm(A,.5,t))**2,ha=Math.sin(t*24)*r1*(1-.6*sm(2.2,2.5,t)),on=Math.sin(t*5.2)*b;
  q.vive(.4);q.boca('triste');q.cenho(mix(-.75,.35,r1));q.olha(0,.15);q.segura((1-ex)*.8,t);q.malandro(0);q.susto(op);q.ri(r1);q.boc(Math.max(.36*(1-ex),b),t);
  q.hd.rotation.x+=-.08*b+.12*ri+.02*ha;q.hd.rotation.y=.07*on;q.hd.rotation.z=.03*Math.sin(t*33)*b*(1-sm(.3,.9,t))+.05*on+ri*(.13+.06*Math.sin(t*5));q.hd.position.set(0,.45+.05*b-.02*ri+.02*ha,-.05*b);q.hd.scale.set(1+.03*b,q.hd.scale.y*(1+.07*b*(1+bq)+.015*on),1);q.tor.position.y=.014*ha-.02*ri+.02*op;ju(1.35*w,t,.55*(1-ex));qt(.6*(1-sm(0,.5,t)));q.braco(0,.2+.5*b+.35*r1,.25*r1,.3+1.7*r1,-.5*r1);q.braco(1,.2+.5*b+.35*r1,.25*r1,.3+1.7*r1,-.5*r1);
  const h=Math.max(0,t-A);
  /* o 1 que estava na cabeça é arremessado */
  const vn=h/.42;N.visible=vn<1;N.position.set(-.8*vn,3.05+1.1*vn-.3*vn*vn,.18+.9*vn);N.scale.setScalar(.25*(1+.3*vn));N.rotation.set(-2.2*vn,0,7*vn);
  an.forEach((o,i)=>{const u=cl((t-A-i*.1)/.55);o.visible=u>0&&u<1;o.position.set(0,2.4,-.35);o.scale.setScalar(.6+u*1.5);o.material.opacity=.75*(1-u)*sm(0,.08,u)});
  v(i=>{const u=cl((t-A-hs(i,1)*.22)/(.5+.25*hs(i,2))),a=i*2.4,r=.45+(1-(1-u)**2)*(.75+.35*hs(i,3));return[Math.cos(a)*r,2.4+Math.sin(a)*r*1.05,-.75-.3*hs(i,4),u>0?.27*sm(0,.25,u)*(1-sm(.4,1,u))*(.6+.7*hs(i,5)):0]});
  for(let i=0;i<n;i++){const a=hs(i,11)*6.283,s=.9+1.6*hs(i,12),e1=1-Math.exp(-h*3.2),x=Math.cos(a)*s*e1+.06*Math.sin(t*3+i),y=2.45+Math.sin(a)*s*e1*1.2-.42*h*h*(.6+.6*hs(i,14)),z=-.7-hs(i,13)*.9;eu.set(t*9+i,t*7+i*2,i);const e=h>0?1.5:1e-5;cf.setMatrixAt(i,m4.compose(V(x*1.25,y,z),new T.Quaternion().setFromEuler(eu),V(e,e,e)))}cf.instanceMatrix.needsUpdate=true;
  const d=mix(mix(mix(mix(1.72,1.6,sm(.01,A+.05,t)),1.92,re),1.72,sm(.4,1.15,t)),2.06-.08*sm(1.6,2.7,t),sm(1.15,1.5,t));camF(S,[.08*Math.sin(t*2.2)+.09*bq,2.34+.07*bq,d],[.05*bq,mix(mix(2.54,2.34,sm(A-.01,.25,t)),2.35,sm(1.25,1.6,t))+.05*bq,0]);S.co.rola=()=>.06*bq+.025*Math.sin(t*3)}});
hud(27.5,28.58,'ESCAPOU!',{y:-90,s:190,cor:AM});
}
