/* ================= PARTE D: 28.65 a 40.0 (fase 5: o cachorro; fase final: o bebê) ================= */
{
const kam=(S,o={})=>{const f=(p,a,v=38)=>{S.k=[[0,p,a,v],[1,p,a,v]]};S.cam([],o);f([0,0,1],[0,0,0]);return f};
const treme=(t,a,f=.05,w=52,d=7)=>t<a?0:f*Math.exp(-(t-a)*d)*Math.sin((t-a)*w);
const orienta=(g,y,z)=>{const Y=V(...y).normalize(),Z=V(...z);Z.addScaledVector(Y,-Z.dot(Y)).normalize();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z));return g};
const superb=(a,b,c,e=.7,m=36,n=28)=>{const g=bo(1,m,n),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i))*a,f(p.getY(i))*b,f(p.getZ(i))*c);g.computeVertexNormals();return g};
const coraG=(d=.25)=>{const q=new T.Shape;q.moveTo(0,-.95);q.bezierCurveTo(-.35,-.55,-1.05,-.15,-1.05,.42);q.bezierCurveTo(-1.05,.98,-.32,1.12,0,.55);q.bezierCurveTo(.32,1.12,1.05,.98,1.05,.42);q.bezierCurveTo(1.05,-.15,.35,-.55,0,-.95);const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.16,bevelThickness:.2,bevelSegments:6,curveSegments:22});g.translate(0,0,-d/2);return g};
const estrG=(r=1,d=.22)=>{const P=[];for(let i=0;i<10;i++){const a=i*PI/5+PI/2,k=i%2?r*.5:r;P.push([Math.cos(a)*k,Math.sin(a)*k])}const g=ext(P,d,.1);g.translate(0,0,-d/2);return g};
const viva=(c,e=.18,r=.3)=>{const m=emis(new T.Color(c).multiplyScalar(.6),e*.5,{roughness:r,metalness:0});m.envMapIntensity=.4;return m};
const tum=t=>{const u=((t%.92)+.92)%.92;return Math.exp(-((u-.10)**2)/.0032)+.7*Math.exp(-((u-.33)**2)/.0045)};
const diz=(q,t,L,fim='sorri')=>{let b=fim;for(const[a,f]of L)if(t>=a)b=f;q.boca(b)};
const bando=(p,y,z,L=2.8)=>{const m=M('#8a1624',.8),o=M('#f2b632',.35,.5),B=[];for(let i=0;i<5;i++){const x=(i-2)*L*.42,g=gr(p,x,y,z+(i%2?.06:0));add(g,superb(L*.25,.5,.14,.8),m,0,0,0);tubo(g,[[-L*.23,-.2,.16],[-L*.12,-.43,.19],[0,-.5,.2],[L*.12,-.43,.19],[L*.23,-.2,.16]],.035,o,30,8);for(let k=0;k<9;k++){const a=(k-4)/4;add(g,cap(.022,.1,4,8),o,a*L*.22,-.31-.24*(1-a*a),.17)}B.push(g)}return t=>B.forEach((g,i)=>g.rotation.x=Math.sin(t*1.4+i)*.03)};
const maoG=(p,o={})=>{const s=o.lado||1,g=gr(p),cor=o.pele||'#b8754a',pe=macio(cor,.55,{emissive:'#a03a18',emissiveIntensity:.05},.28,'#ff9a68'),un=M(C(cor,'#ffd9c4',.55),.35);g.scale.setScalar(o.s||1);
 add(g,superb(.47,.5,.2,.78),pe,0,.5,0);add(g,bo(.25,26,20),pe,s*.27,.36,.1,{s:[.85,1.25,.75]});add(g,bo(.2,22,18),pe,-s*.27,.34,.08,{s:[.8,1.4,.7]});
 add(g,cy(.27,.31,.5,30),pe,0,-.05,0,{s:[1,1,.78]});if(o.braco!==0){const b=add(g,cy(.3,.42,2.6,30),pe,0,-1.55,0,{s:[1,1,.82]});if(o.manga)add(g,cy(.44,.5,1.6,30),M(o.manga,.85),0,-2.1,0,{s:[1,1,.9]})}
 const D=[.335,.115,-.11,-.33].map((x,i)=>{const L=[[.34,.24,.17],[.38,.27,.18],[.35,.25,.17],[.27,.19,.15]][i],r=[.122,.126,.12,.105][i],a=gr(g,s*x,.9-Math.abs(i-1.2)*.035,.0);add(a,bo(r*1.05,20,16),pe);add(a,cap(r,L[0],8,18),pe,0,L[0]/2,0);const b=gr(a,0,L[0],0);add(b,cap(r*.95,L[1],8,18),pe,0,L[1]/2,0);const c=gr(b,0,L[1],0);add(c,cap(r*.89,L[2],8,18),pe,0,L[2]/2,0);add(c,bo(r*.66,16,12),un,0,L[2]*.92,-r*.56,{s:[1,1.25,.5]});return{a,b,c,x}});
 const q=gr(g,s*.36,.34,.1),a=gr(q);add(a,cap(.145,.3,8,18),pe,0,.18,0);const b=gr(a,0,.36,0);add(b,cap(.13,.2,8,18),pe,0,.11,0);add(b,bo(.085,14,12),un,0,.2,-.075,{s:[1,1.2,.5]});
 g.f=(k,ab=.5,dp=.2,es=0)=>{D.forEach((d,i)=>{d.a.rotation.set(k[i]*1.5,0,-s*d.x*es);d.b.rotation.x=k[i]*1.75;d.c.rotation.x=k[i]*1.05});a.rotation.set(.35+dp*.5,0,-s*ab);b.rotation.set(dp*.7,0,s*dp*.7);return g};g.D=D;return g.f([.1,.1,.1,.1])};
const cortina=(p,z,L=2.6,y0=-.6,y1=5.4)=>{const u={uG:{value:0},uC:{value:0},uE:{value:1},uY:{value:2.4}},m=M('#a8202c',.78,0,{side:2});m.userData.f=1;m.envMapIntensity=.35;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=position;');s.fragmentShader='varying vec3 vK;uniform float uG,uC,uE,uY;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
vec2 q=vec2(vK.x,vK.y-uY);float d=length(q*vec2(1.,.8)),dob=.55+.45*pow(abs(normal.z),2.);
vec2 h=vec2(abs(vK.x),vK.y-uY)/uE+vec2(0.,.55);float c=h.y+h.x>1.?length(h-vec2(.25,.75))-.35355:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y);float co=1.-smoothstep(-.05,.03,c),au=exp(-max(c,0.)*5.);
totalEmissiveRadiance+=dob*(vec3(.95,.13,.05)*uG*exp(-d*d*.55)+uC*(vec3(1.,.40,.13)*co+vec3(.8,.14,.04)*au*.35));`)};m.customProgramCacheKey=()=>'cortina5';
 const N=110,Mv=14,H=[-1,1].map(s=>{const g=grade(N,Mv,s>0?1:0),q=add(p,g,m,0,0,z);q.frustumCulled=false;return{s,g}});
 return{u,f(ab,t){H.forEach(({s,g})=>{for(let i=0;i<=N;i++){const w=i/N;for(let j=0;j<=Mv;j++){const v=j/Mv,y=mix(y1,y0,v),o=ab(v),bi=mix(-.02,L*.93,o),x=mix(L,bi,w),am=mix(.09,.2,o)*(.75+.25*v),fa=w*PI*2*8.5+Math.sin(v*2.2+s)*.35;g.p(i,j,s*(x+Math.cos(fa)*.05*(1-o)*(1-w*w))+Math.sin(t*1.5+v*3)*.015*v,y,Math.sin(fa)*am+Math.sin(t*1.9+w*7+v*2)*.02+(w>.985?.03:0))}}g.ok()})}}};
/* patinha apoiada na borda: antebraço que some atrás, dedinhos para a frente */
const pataG=(p,x,y,z,s=1)=>{const g=gr(p,x,y,z),cr=M('#f8e6c8',.85),pe=M('#d58a3a',.8);g.scale.setScalar(s);add(g,cap(.085,.3,8,18),pe,0,-.03,-.2,{rx:PI/2+.35});add(g,bo(.115,26,18),cr,0,0,0,{s:[1.02,.78,1.1]});for(const k of[-1,0,1])add(g,bo(.047,16,12),cr,k*.066,-.012,.1+(k?0:.016),{s:[1,1.05,1]});for(const k of[-1,1])add(g,cap(.0055,.045,4,8),M('#9a6a3c',.8),k*.034,.012,.14,{rx:.35});return g};
/* carinha de pidão: olhos enormes e úmidos, sobrancelha de dó. Chamar depois de vive/olha/boc */
const pidao=d=>{const E=d.hd.children.filter(c=>c.isGroup&&c.position.y===.36&&Math.abs(Math.abs(c.position.x)-.178)<1e-4),B=d.hd.children.filter(c=>c.isMesh&&Math.abs(Math.abs(c.position.x)-.172)<1e-3&&c.position.y>.5),I=E.map(e=>e.children[1]);const g2=I.map(i=>add(i,bo(.012,10,8),LUZ('#fff'),.03,-.02,.045,{s:[1,1,.5]}));
 d.hd.traverse(o=>{if(o.geometry?.type==='ConeGeometry')o.scale.set(1.1,.6,1.1)});
 return(k,t=0,ab=0)=>{const s=1+.3*k;E.forEach(e=>{e.scale.x=s;e.scale.y*=s*1.03;e.scale.z=1+.12*k});I.forEach((i,j)=>{i.children[2].visible=i.children[3].visible=g2[j].visible=ab<.24;const w=Math.sin(t*13+j)*k;i.scale.setScalar(1+.07*k);i.children[2].scale.set(1+.4*k+.08*w,1.1+.45*k+.08*w,.5);i.children[3].scale.set(1+1.1*k-.15*w,1+1.1*k-.15*w,.5);g2[j].scale.set(.01+k,.01+k,.5)});B.forEach(b=>{const q=Math.sign(b.position.x);b.rotation.z-=q*.38*k;b.position.y+=.05*k;b.position.z-=.012*k})}};
/* bancada arredondada por onde ele espia; y = altura da borda */
const bancada=(p,y,cor,cor2)=>{const g=gr(p);add(g,superb(2.4,.075,.42,.25,56,20),M(cor2,.45),0,y-.075,.12);add(g,bx(4.4,2.4,.5,.1),M(cor,.6),0,y-1.32,.06);const mp=M(C(cor,cor2,.45),.6);for(let i=0;i<9;i++){const q=gr(g,(i%3-1)*.5+(i/3&1?.25:0),y-.42-(i/3|0)*.3,.31);q.rotation.z=(i%2?-1:1)*.3;add(q,bo(.062,18,12),mp,0,-.02,0,{s:[1.15,.95,.25]});for(const k of[-1.5,-.5,.5,1.5])add(q,bo(.027,12,8),mp,k*.045,.065-Math.abs(k)*.016,0,{s:[1,1.25,.35]})}return g};

/* ---------- FASE 5: o placar cai, as orelhas aparecem, ele espia ---------- */
hud(28.76,29.82,'FASE 5',{y:-90,s:190,cor:'#ffffff'});
cena(28.65,29.85,S=>{semente(2101);S.est('#ffa52e',{cor2:'#e2480f',raio:3,foco:[0,1,0],chao:0,po:0,d:[22,56,58],si:2.7,hi:.95});const p=S.s;raios(S,'#fff2b0',.2,-5,1.25);brilho(p,0,1.25,-1.6,3.6,'#fff0b8',.55);
 const pl=placar(p,0,1.78,.05,.31),d=cao(p,{}),pd=pidao(d),bc=bancada(p,.84,'#d8321f','#ffd23e'),pa=[-1,1].map(s=>pataG(p,s*.3,.88,.42,.92));const F=[];for(let i=0;i<10;i++)F.push([add(p,estrG(1,.25),viva(i%2?'#ffffff':'#ffe14a',1.1),0,0,0,{s:.001}),i*.628+.2,rr(.7,1.15)]);F.forEach(([o])=>o.castShadow=false);const K=kam(S,{mao:.7});
 return t=>{const T0=.13,cai=cl((t+.12)/(T0+.12)),q=t<T0?0:Math.exp(-(t-T0)*8)*Math.cos((t-T0)*30),emp=treme(t,.93,.11,22,6);
  pl.g.position.y=(t<T0?mix(2.9,1.78,cai*cai):1.78+Math.abs(treme(t,T0,.11,17,6)))+Math.max(0,emp)*.7;pl.g.rotation.z=treme(t,T0,.12,24,6)+emp*.5;pl.g.scale.set(.31*(1+.07*q),.31*(1-.2*q),.31);pl.f(5,t,sm(.28,.38,t));
  /* sobe em três tempos: orelhas, olhos, rosto inteiro */
  const y=mix(-1.0,-.60,mola(t,.08,.34))+.20*mola(t,.40,.32)+.31*mola(t,.72,.42)-.0,p1=sm(.05,.12,t)*(1-sm(.40,.5,t));d.g.position.set(.015*Math.sin(t*40)*p1,y,mix(-.62,-.14,sm(.72,.95,t)));
  const v=Math.exp(-Math.max(0,t-.72)*7)*(t>.72?Math.sin((t-.72)*17):0);d.g.scale.set(1-.05*v,1+.08*v,1);
  d.vive(t+.75);d.olha(-.75*sm(.46,.52,t)*(1-sm(.56,.62,t))+.75*sm(.58,.64,t)*(1-sm(.70,.76,t)),mix(.25,.3,sm(.7,.8,t)));d.boc(0,t+.75);pd(1,t);
  d.cab.rotation.set(0,.1*Math.sin(t*5),.05*Math.sin(t*9)*p1+.13*mola(t,.86,.45));
  pa.forEach((g,i)=>{const a=mola(t,.36+i*.09,.28);g.position.y=mix(.62,.885,a)+.12*Math.sin(cl(a)*PI);g.position.z=mix(-.1,.42,a);g.visible=a>.02;g.rotation.x=mix(-.9,.1,a);g.rotation.z=(i?-1:1)*.08});
  F.forEach(([o,a,r])=>{const u=cl((t-.28)/.5),w=1-Math.pow(1-u,3);o.visible=u>.12&&u<1;o.position.set(.28+Math.cos(a)*r*w*.5,1.78+Math.sin(a)*r*w*.42,.3);o.scale.setScalar(.05*(1-u*u)+1e-4);o.rotation.set(0,.5*Math.sin(t*9+a),a+t*6)});
  const im=treme(t,T0,.035);K([.05*Math.sin(t*2),1.22+im,mix(3.3,3.12,sm(.2,1.2,t))],[0,1.2+im,0],22)}});

/* ---------- a carinha ---------- */
hud(29.92,31.34,'RESISTE!',{y:-90,s:190,cor:AM});
cena(29.85,31.4,S=>{semente(2102);S.est('#12b5c4',{cor2:'#0a4a86',raio:3,foco:[0,1,0],chao:0,po:0,d:[-22,50,60],si:2.7,hi:.95});const p=S.s;raios(S,'#c8fff4',.14,-5,1.2);brilho(p,0,1.3,-1.5,3,'#d6fff0',.4);
 const d=cao(p,{}),pd=pidao(d);bancada(p,.86,'#e23a5e','#ffd6e0');const pa=[-1,1].map(s=>pataG(p,s*.34,.9,.42,.95));const cg=coraG(),cm=emis('#ff4a78',.5),H=[];for(let i=0;i<9;i++)H.push([add(p,cg,cm,0,0,0,{s:.001}),i%2?1:-1,hs(i,71),hs(i,72),i]);const G=[-1,1].map(s=>[brilho(d.hd,s*.178+.05,.44,.46,.01,'#ffffff',1),s]);const K=kam(S,{mao:.8});
 return t=>{/* tomba para um lado, pensa, tomba para o outro: cada tombo com antecipação */
  const a=mola(t,.1,.5),b=mola(t,.78,.5),i=.27*a-.53*b,ant=-.06*vai(t,.0,.14,.06)+.07*vai(t,.64,.82,.07),cho=sm(1.12,1.22,t);
  d.vive(t+1.05);d.olha(-.18*Math.sin(t*2.2),.34+.06*Math.sin(t*3));d.boc(0,t+1.05);pd(1+.12*sm(.9,1.3,t),t);
  d.cab.rotation.set(-.02+.03*Math.sin(t*4),.1*(a-2*b)*.5,i+ant);d.cab.position.set(i*.24,.86+.012*Math.abs(Math.sin(t*6)),.06);
  const sq=.05*(treme(t,.1,1,18,6)+treme(t,.78,1,18,6));d.g.scale.set(1.06*(1-sq),1.06*(1+sq),1.06);d.g.position.set(0,-.05,-.12);
  /* a orelha em pé dá duas mexidinhas */
  const oe=d.hd.children.find(c=>c.isGroup&&c.position.y===.565&&c.position.x<0),oc=d.hd.children.find(c=>c.isGroup&&c.position.y===.565&&c.position.x>0);const f=vai(t,.42,.62,.06)*Math.sin(t*55)+vai(t,1.18,1.38,.06)*Math.sin(t*55);oe.rotation.z+=.24*f;oc.rotation.z+=.12*sm(.1,.3,t)*(1-b)+.05*Math.sin(t*9);oe.rotation.x-=.12*cho;
  pa.forEach((g,j)=>{const k=j?vai(t,.5,.78,.08)+vai(t,1.1,1.4,.09):0;g.position.y=.905+.06*k*Math.abs(Math.sin(t*20));g.rotation.x=.1-.35*k;g.rotation.z=(j?-1:1)*.08});
  G.forEach(([o,s])=>{const k=Math.max(vai(t,.3,.62,.13),vai(t,.95,1.4,.16));o.scale.setScalar(.001+.3*k*(1+.15*Math.sin(t*20+s)));o.material.rotation=t*2});
  H.forEach(([o,s,h1,h2,n])=>{const u=(t*.62+h1)%1;o.position.set(s*(.47+.17*h2)+.03*Math.sin(t*4+n),.95+u*1.0,-.3+.4*h2);o.scale.setScalar(.055*(.7+.7*h2)*Math.sin(PI*u)+1e-4);o.rotation.set(0,Math.sin(t*3+n)*.6,Math.sin(t*2.5+n)*.25)});
  K([.04*Math.sin(t*1.7),1.24,mix(3.0,2.72,sm(0,1.5,t))],[0,1.17,0],22)}});

/* ---------- ele boceja: antecipa, abre tudo, geme ---------- */
cena(31.4,32.5,S=>{semente(2103);S.est('#ff5c93',{cor2:'#a3155f',raio:3,foco:[0,1,0],chao:0,po:0,d:[20,52,60],si:2.8,hi:1});const p=S.s,ra=raios(S,'#ffe0c0',.16,-5,1.25);brilho(p,0,1.3,-1.5,3,'#ffe6d0',.4);const d=cao(p,{}),pd=pidao(d);const K=kam(S,{mao:.7});
 return t=>{const ant=sm(.0,.13,t)*(1-sm(.15,.32,t)),k=sm(.12,.52,t)*(1-.035*Math.sin(t*30)*sm(.5,.6,t)),gem=sm(.45,.6,t)*Math.sin(t*46);
  d.vive(t+2.62);d.olha(0,.3);d.boc(k,t+2.62);pd(1-sm(.12,.3,t),t,k);
  d.cab.rotation.set(.16*ant-.03*k,.05*Math.sin(t*3),-.26*(1-sm(.05,.4,t))+.08*k+.012*gem);d.cab.position.set(-.08*(1-k),.86-.05*ant+.03*k,.04);
  const e=.075*k+.02*gem*.5;d.g.scale.set(1.04*(1+.05*ant-.02*k),1.04*(1-.07*ant+e*.6),1.04);d.g.position.set(.004*gem,-.05,0);
  K([.05*Math.sin(t*3)+.006*gem,1.08,mix(2.85,2.5,sm(.08,.6,t))-.1*sm(.6,1.1,t)],[0,1.05,0],22)}});

/* ---------- pega em todos: arquibancada em onda ---------- */
cena(32.5,33.45,S=>{semente(2104);S.est('#3a6fe0',{cor2:'#152a7a',raio:5,foco:[0,1.8,0],si:3,hi:1,po:0,d:[20,60,60],chao:0});raios(S,'#9fc4ff',.13,-6,3);const p=S.s,L=[],F=[5,4,5,4,5,4],DY=.8,DZ=.66,ma=[M('#ff7a3c',.7),M('#ffc42e',.7)];let n=0;
 F.forEach((m,r)=>{r--;add(p,bx(8,1.0,.9,.08),ma[(r+2)%2],0,r*DY-.5,-r*DZ);for(let i=0;i<m;i++){const x=(i-(m-1)/2)*.98;L.push({x,r,d:caoM(p,n*3+1,{x,y:r*DY,z:-r*DZ,s:1.05,ry:-x*.07}),n,t:-.06+.40*Math.hypot(x*.8,(r-1.2)*.55)*.62});n++}});const K=kam(S,{mao:.7});
 return t=>{L.forEach(o=>{const f=o.n*.73,k=sm(o.t,o.t+.26,t)*(.96-.04*Math.sin(t*9+f)),pu=t>o.t?Math.exp(-(t-o.t)*5)*Math.sin((t-o.t)*16):0;o.d.vive(t+o.n*.21);o.d.boc(k,t);const s=o.d.g.scale.x;o.d.g.scale.y=s*(1+.17*pu);o.d.g.position.y=o.r*DY+.14*Math.max(0,pu);o.d.cab.rotation.set(0,0,Math.sin(t*4+f)*.07)});
  const u=1-Math.pow(1-cl(t/.95),2.4);K([mix(-.1,.12,u),mix(1.95,2.35,u),mix(3.3,4.35,u)],[0,mix(1.65,1.95,u),-.6])}});

/* ---------- FASE FINAL: a estrela, o cochicho, a cortina, o vulto ---------- */
hud(33.6,35.7,'FASE FINAL',{y:-90,s:190,cor:AM});
cena(33.45,37.5,S=>{semente(2105);S.est('#1a1030',{cor2:'#0c0618',chao:0,po:0,sol:'#ffe0c0',si:1.7,hc:'#b9a4ff',hg:'#5a2438',hi:1.0,e:.4,x:1.02,d:[-26,40,60],raio:4,foco:[0,2.2,.6]});const p=S.s,Z=-1.25,B=V(0,1.95,-2.7),fv={v:{value:1},b:{value:0}};
 add(p,new T.PlaneGeometry(18,18),new T.ShaderMaterial({fog:false,uniforms:fv,vertexShader:'varying vec2 q;void main(){q=(uv-.5)*18.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform float v,b;void main(){float d=length(q*vec2(1.,.92));vec3 k=mix(vec3(1.,.86,.58),vec3(1.,.56,.24),smoothstep(0.,.95+.12*b,d));k=mix(k,vec3(.74,.17,.12),smoothstep(.7,2.3,d));k=mix(k,vec3(.2,.03,.07),smoothstep(1.9,4.,d));gl_FragColor=vec4(pow(k,vec3(1.7))*v,1.);
#include <colorspace_fragment>
}`}),0,2.45,-5.2);
 const co=cortina(p,Z,2.6,-1.7),bn=bando(p,5.35,Z+.35),b=bebe(p,{x:B.x,y:B.y,z:B.z}),tr=new T.PointLight('#ff9a50',0,9,1.6);tr.position.set(0,2.6,Z+.75);p.add(tr);const ha=brilho(p,0,2.4,Z+.1,.01,'#ffb060',.5),ha2=fumo(p,0,2.45,B.z+1.6,.01,'#ffcfb0',.5);
 const pl=placar(p,0,2.94,.1,.42),est=gr(p,0,2.3,.35),eg=add(est,estrG(1,.3),Object.assign(emis('#ffb40a',.36,{roughness:.35,metalness:0}),{envMapIntensity:.3})),ef=rosto(gr(eg,0,-.02,-.4),.76),eh=brilho(est,0,0,-.3,.01,'#ffd23e',.8),F=[];for(let i=0;i<14;i++)F.push([brilho(p,0,0,0,.1,i%2?'#fff0b0':'#ffc42e',1),i*2.4,rr(.55,1.05)]);
 const q=bocejador(gente(p,{z:.55})),m=maoG(q.tor,{s:.27,lado:1}),K0=m.traverse(o=>{o.castShadow=false}),K=kam(S,{mao:.7});
 return t=>{const ba=tum(t+.22),T0=.12,cai=cl((t+.12)/(T0+.12)),qq=t<T0?0:Math.exp(-(t-T0)*8)*Math.cos((t-T0)*30),fora=sm(.82,.98,t),luz=sm(2.45,3.2,t),des=sm(2.0,2.13,t)*(1-sm(2.13,2.26,t)),sai=sm(2.12,2.42,t),chega=.65*sm(.86,1.08,t)+.35*mola(t,.86,.42);
  co.f(v=>{const x=t-2.42-v*.1;return .05*sm(0,.1,x)*(1-sm(.1,.22,x))+.52*sm(.08,.8,x)},t);co.u.uG.value=.42+.3*ba+.5*luz;co.u.uC.value=(.75+.75*ba)*sm(.85,1.15,t)*(1-sm(2.6,3.1,t));co.u.uE.value=.96*(1+.13*ba);co.u.uY.value=mix(4.05,3.0,sm(2.2,2.6,t));tr.intensity=(6+6*ba+6*luz)*(1-.8*sm(3.1,3.6,t));ha.scale.setScalar(4.6+.7*ba);ha.material.opacity=(.24+.16*ba)*(1-sm(2.8,3.3,t));ha2.scale.setScalar(.01+4.2*sm(3.2,3.8,t));ha2.material.opacity=.12*sm(3.2,3.9,t);fv.v.value=.95+.12*ba+.3*sm(3.2,3.9,t);fv.b.value=ba;bn(t);const cl0=sm(.8,1.15,t);S.sol.intensity=mix(.75,1.7,cl0);S.hemi.intensity=mix(.4,1,cl0);{const c=sm(3.5,4.0,t);S.sol.intensity+=.9*c;S.hemi.intensity+=.75*c}
  /* placar e estrela */
  pl.g.visible=est.visible=t<1.03;pl.g.position.y=(t<T0?mix(4.6,2.94,cai*cai):2.94+Math.abs(treme(t,T0,.12,17,6)))+2.4*fora*fora;pl.g.rotation.z=treme(t,T0,.12,24,6);pl.g.scale.set(.42*(1+.07*qq),.42*(1-.2*qq),.42);pl.f(6,t,sm(.3,.4,t));
  const es=mola(t,.38,.42),xs=1.5*.42;est.position.set(mix(xs,0,sm(.36,.52,t)),mix(2.94,2.33,sm(.36,.56,t))+.25*Math.sin(cl((t-.36)/.2)*PI)+2.9*fora*fora,.35);eg.scale.setScalar(.42*es*(1+.05*ba)+1e-4);eg.rotation.set(0,(1-sm(.38,.75,t))*-5+.25*Math.sin(t*5),.08*Math.sin(t*4));ef.pisca(t+1);eh.scale.setScalar(2.1*es+.001);eh.material.opacity=.5;
  F.forEach(([o,a,r],i)=>{const u=cl((t-.47-i*.008)/.5),w=1-Math.pow(1-u,3);o.visible=u>0&&u<1;o.position.set(Math.cos(a)*r*w*.95,2.25+Math.sin(a)*r*w*1.1,.5);o.scale.setScalar(.26*(1-u)+.001)});
  /* vulto */
  b.vive(t);b.boc(sm(3.3,4.3,t)*.72,t);b.sil(1-.8*sm(3.3,3.75,t));b.hd.children.find(o=>o.isGroup&&Math.abs(o.position.y-.6)<1e-3).scale.multiplyScalar(.72);
  /* cochicho */
  const vira=sm(1.5,1.66,t)*(1-sm(1.84,1.98,t));q.g.visible=t>.8&&t<2.46;q.vive(t);diz(q,t,[[0,'sorri'],[1.06,'aberta'],[1.2,'o'],[1.38,'aberta'],[1.5,'reta'],[1.6,'aberta'],[1.74,'o'],[1.88,'aberta'],[1.98,'reta'],[2.08,'aberta'],[2.24,'o'],[2.34,'aberta']]);
  q.olha(mix(0,1,vira)+.1*Math.sin(t*3),mix(.05,.3,vira));q.cenho(-.55+.2*Math.sin(t*5));q.segura(0,t);q.malandro(0);q.susto(.4*sm(1.0,1.2,t)*(1-sm(1.9,2.1,t))+.55*des);q.ri(0);q.boc(0,t);
  q.hd.rotation.x+=.05+.05*Math.sin(t*9)*sm(1.05,1.15,t)-.14*des;q.hd.rotation.y=.16+.42*vira+.03*Math.sin(t*4);q.hd.rotation.z=-.1+.035*Math.sin(t*2.6)-.05*vira+.16*sai;
  q.g.scale.set(1+.07*des,1-.08*des,1);q.g.position.set(.02+.14*des-2.3*sai*sai,-2.2*(1-chega)*(1-sm(.86,1.35,t)*.0)+.02*Math.sin(t*7),.55);q.g.rotation.z=.22*sai;
  q.braco(0,.15,0,.2);q.braco(1,.15,0,.2);m.position.set(-.37+.015*Math.sin(t*9),.84,.56);orienta(m,[.22+.03*Math.sin(t*9),1,.12],[.72,0,.7]);m.f([.16,.13,.14,.2],.1,.15,.1);
  const k=sm(2.5,3.9,t),im=treme(t,T0,.03),z=mix(2.74,2.62,sm(0,2.4,t))-2.84*(k*.8+.2*k*k);K([.06*(1-k),2.42+im,z],[0,mix(2.36,2.37,k)+im,z-2.6])}});

/* ---------- O BEBÊ ---------- */
hud(37.6,39.02,'O BEBÊ!',{y:-90,s:190,cor:AM});
cena(37.5,39.1,S=>{semente(2106);const b=bebe(S.s),v=ventre(S,{bebe:b,n:30}),ra=raios(S,'#ffd9a0',.10,-3.4,.5),f1=fumo(S.s,0,.45,1.1,6,'#ffbf95',.9),P=[];for(let i=0;i<26;i++)P.push([brilho(S.s,0,0,0,.1,i%3?'#ffe0a0':'#ffb0a0',.9),R()*6.28,rr(.78,1.25),rr(-.5,.6),R()*6.28,rr(.06,.15)]);const K=kam(S,{mao:.8});
 return t=>{v.vive(t+4.05);v.luz(1.02+.22*Math.exp(-t*5)+.06*tum(t+.59));ra.rotation.z=t*.3;ra.children.forEach(o=>o.material.opacity=.05+.09*sm(.1,.6,t));f1.material.opacity=.2*(1-sm(0,.34,t));f1.scale.setScalar(5+4*t);f1.visible=t<.35;
  const k=mix(.62,1,sm(-.1,.24,t))*(1-.03*Math.sin(t*17)*sm(.25,.4,t))-.72*sm(1.22,1.56,t);b.vive(t+4.05);b.boc(k,t+4.05);b.sil(0);b.hd.children.find(o=>o.isGroup&&Math.abs(o.position.y-.6)<1e-3).scale.multiplyScalar(.72);const s=1+.06*(mola(t,.0,.6)-1)+.02*Math.sin(cl(t/1.4)*PI);b.g.scale.set(s*(1-.012*k),s*(1+.025*k),s);
  P.forEach(([o,a,r,z,f,e])=>{const u=mix(.55,1,1-Math.exp(-t*4.5));o.position.set(Math.cos(a+t*.12)*r*u*.78,.48+Math.sin(a+t*.12)*r*u*1.05+t*.05,z);o.scale.setScalar(e*(1.6+.9*Math.sin(t*7+f)))});
  K([.05*Math.sin(t*1.5),.5,mix(2.42,2.28,sm(0,1.4,t))],[0,.445,0])}});

/* ---------- a mãe ---------- */
cena(39.1,40.0,S=>{semente(2107);S.est('#6f62e0',{cor2:'#2b1f7a',chao:0,raio:4,foco:[0,1.6,0],si:2.3,hi:.9});const p=S.s;raios(S,'#ffd9b0',.12,-5,1.4);const m=mae(p,{y:-.1,s:1.14}),nv=[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>[add(p,bo(1,26,18),M(i%2?'#efe4ff':'#ffffff',.95,0,{emissive:'#c9b4ff',emissiveIntensity:.18}),(i%7-3)*.42+(i>6?.2:0),i>6?-.02:-.16,i>6?.55:.98,{s:[i>6?.46:.4+.08*hs(i,9),i>6?.33:.25+.05*hs(i,9),.3]}),i]),q=bocejador(gente(p,{x:-.86,y:-.98,z:.72,ry:.72})),c=cao(p,{x:.86,y:.13,z:.78,ry:-.62,s:1.06,orelha:1}),pd=pidao(c),cg=coraG(),cm=emis('#ff5a7a',.45),H=[0,1,2,3,4,5,6,7].map(i=>[add(p,cg,cm,0,0,0),hs(i,51),hs(i,52),i]),K=kam(S,{mao:.8});
 return t=>{const ba=tum(t+.3);m.vive(t);m.luz(.7+.28*ba,t);m.boc(0,t);m.boca('sorri');m.cab.rotation.z+=.05*mola(t,.05,.6);
  q.vive(t+.5);q.boca('aberta');q.olha(.75,-.05);q.cenho(-.7);q.segura(0,t);q.malandro(0);q.susto(.3);q.ri(0);q.boc(0,t);q.hd.rotation.x+=.02+.03*Math.sin(t*8);q.hd.rotation.y=.12;q.hd.rotation.z=-.16-.05*mola(t,.0,.6);q.braco(0,.2,.3,1.2);q.braco(1,.2,.4,1.6);q.g.position.y=-.98+.025*Math.abs(Math.sin(t*8));
  c.vive(t+.7);c.olha(-.9,.25);c.boc(0,t+.7);pd(.8,t);c.cab.rotation.set(-.05,-.1,.2*mola(t,-.05,.55));c.g.position.y=.13+.03*Math.abs(Math.sin(t*9));
  nv.forEach(([o,i])=>o.position.y=(i>6?-.02:-.16)+.02*Math.sin(t*3+i));H.forEach(([o,a,b,i])=>{const u=(t*.75+i/8)%1;o.position.set((i%2?1:-1)*(.66+.4*a)+Math.sin(t*3+i)*.05,1.7+u*1.8,-.3);o.scale.setScalar(.09*(.7+.7*b)*Math.sin(PI*u)+1e-4);o.rotation.set(0,Math.sin(t*3+i)*.6,Math.sin(t*2+i)*.2)});
  K([.04,1.66,mix(3.75,3.5,sm(0,.9,t))],[0,1.58,0])}});
}
