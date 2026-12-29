/* ================= PARTE 5: 48.35 a 63.3 ================= */
{
/* ---------- ferramentas da parte ---------- */
/* o cabelo não pode andar de um quadro para o outro: tira do alcance do ajuste repetido de 0.js */
const firme=q=>{q.hd.children.forEach(c=>{const g=c.geometry;if(g?.parameters&&[.17,.56,.555].includes(g.parameters.radius))g.parameters={...g.parameters,radius:g.parameters.radius+1e-6}});return q};
/* câmera decidida a cada quadro */
const kam=(S,o={})=>{const f=(p,a,v=38)=>{S.k=[[0,p,a,v],[1,p,a,v]]};S.cam([],o);f([0,0,1],[0,0,0]);return f};
const treme=(t,a,f=.05,w=52,d=7)=>t<a?0:f*Math.exp(-(t-a)*d)*Math.sin((t-a)*w);
const orienta=(g,y,z)=>{const Y=V(...y).normalize(),Z=V(...z);Z.addScaledVector(Y,-Z.dot(Y)).normalize();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z));return g};
const superb=(a,b,c,e=.7,m=36,n=28)=>{const g=bo(1,m,n),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i))*a,f(p.getY(i))*b,f(p.getZ(i))*c);g.computeVertexNormals();return g};
/* mão de primeiro plano: punho na origem, dedos para +y, palma para +z, polegar do lado s. f([4 dobras 0..1],abre polegar,dobra polegar,espalha) */
const maoG=(p,o={})=>{const s=o.lado||1,g=gr(p),cor=o.pele||'#b8754a',pe=macio(cor,.55,{emissive:'#a03a18',emissiveIntensity:.05},.28,'#ff9a68'),un=M(C(cor,'#ffd9c4',.55),.35);g.scale.setScalar(o.s||1);
 add(g,superb(.47,.5,.2,.78),pe,0,.5,0);add(g,bo(.25,26,20),pe,s*.27,.36,.1,{s:[.85,1.25,.75]});add(g,bo(.2,22,18),pe,-s*.27,.34,.08,{s:[.8,1.4,.7]});
 add(g,cy(.27,.31,.5,30),pe,0,-.05,0,{s:[1,1,.78]});if(o.braco!==0){const b=add(g,cy(.3,.42,2.6,30),pe,0,-1.55,0,{s:[1,1,.82]});if(o.manga)add(g,cy(.44,.5,1.6,30),M(o.manga,.85),0,-2.1,0,{s:[1,1,.9]})}
 const D=[.335,.115,-.11,-.33].map((x,i)=>{const L=[[.34,.24,.17],[.38,.27,.18],[.35,.25,.17],[.27,.19,.15]][i],r=[.122,.126,.12,.105][i],a=gr(g,s*x,.9-Math.abs(i-1.2)*.035,.0);add(a,bo(r*1.05,20,16),pe);add(a,cap(r,L[0],8,18),pe,0,L[0]/2,0);const b=gr(a,0,L[0],0);add(b,cap(r*.95,L[1],8,18),pe,0,L[1]/2,0);const c=gr(b,0,L[1],0);add(c,cap(r*.89,L[2],8,18),pe,0,L[2]/2,0);add(c,bo(r*.66,16,12),un,0,L[2]*.92,-r*.56,{s:[1,1.25,.5]});return{a,b,c,x}});
 const q=gr(g,s*.36,.34,.1),a=gr(q);add(a,cap(.145,.3,8,18),pe,0,.18,0);const b=gr(a,0,.36,0);add(b,cap(.13,.2,8,18),pe,0,.11,0);add(b,bo(.085,14,12),un,0,.2,-.075,{s:[1,1.2,.5]});
 g.f=(k,ab=.5,dp=.2,es=0)=>{D.forEach((d,i)=>{d.a.rotation.set(k[i]*1.5,0,-s*d.x*es);d.b.rotation.x=k[i]*1.75;d.c.rotation.x=k[i]*1.05});a.rotation.set(.35+dp*.5,0,-s*ab);b.rotation.set(dp*.7,0,s*dp*.7);return g};g.D=D;return g.f([.1,.1,.1,.1])};
const coraG=(d=.25)=>{const q=new T.Shape;q.moveTo(0,-.95);q.bezierCurveTo(-.35,-.55,-1.05,-.15,-1.05,.42);q.bezierCurveTo(-1.05,.98,-.32,1.12,0,.55);q.bezierCurveTo(.32,1.12,1.05,.98,1.05,.42);q.bezierCurveTo(1.05,-.15,.35,-.55,0,-.95);const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.16,bevelThickness:.2,bevelSegments:6,curveSegments:22});g.translate(0,0,-d/2);return g};
const estrG=(r=1,d=.22)=>{const P=[];for(let i=0;i<10;i++){const a=i*PI/5+PI/2,k=i%2?r*.5:r;P.push([Math.cos(a)*k,Math.sin(a)*k])}const g=ext(P,d,.1);g.translate(0,0,-d/2);return g};
/* bloco de cantos bem redondos */
const blocoG=(w,h,d,r=.2,b=.1)=>{w=w/2-b;h=h/2-b;r=Math.min(r,w*.98,h*.98);const q=new T.Shape;const cs=[[w-r,-h+r,-PI/2],[w-r,h-r,0],[-w+r,h-r,PI/2],[-w+r,-h+r,PI]];cs.forEach(([x,y,a],c)=>{for(let i=0;i<=10;i++){const b=a+i/10*PI/2;q[c||i?'lineTo':'moveTo'](x+Math.cos(b)*r,y+Math.sin(b)*r)}});const g=new T.ExtrudeGeometry(q,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:7,curveSegments:12});g.translate(0,0,-d/2+b);return g};
const viva=(c,e=.18,r=.3)=>{const m=emis(new T.Color(c).multiplyScalar(.6),e*.5,{roughness:r,metalness:0});m.envMapIntensity=.4;return m};
/* batida de coração: tum-tum */
const tum=t=>{const u=((t%.92)+.92)%.92;return Math.exp(-((u-.10)**2)/.0032)+.7*Math.exp(-((u-.33)**2)/.0045)};
/* fala: troca de forma de boca por sílaba [tempo,forma] */
const diz=(q,t,L,fim='sorri')=>{let b=fim;for(const[a,f]of L)if(t>=a)b=f;q.boca(b)};
/* cortina de veludo em duas metades; a luz de trás atravessa o pano com um coração */
const cortina=(p,z,L=2.6,y0=-.6,y1=5.4)=>{const u={uG:{value:0},uC:{value:0},uE:{value:1},uY:{value:2.4}},m=M('#a8202c',.78,0,{side:2});m.userData.f=1;m.envMapIntensity=.35;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=position;');s.fragmentShader='varying vec3 vK;uniform float uG,uC,uE,uY;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
vec2 q=vec2(vK.x,vK.y-uY);float d=length(q*vec2(1.,.8)),dob=.55+.45*pow(abs(normal.z),2.);
vec2 h=vec2(abs(vK.x),vK.y-uY)/uE+vec2(0.,.55);float c=h.y+h.x>1.?length(h-vec2(.25,.75))-.35355:sqrt(min(dot(h-vec2(0.,1.),h-vec2(0.,1.)),dot(h-.5*max(h.x+h.y,0.),h-.5*max(h.x+h.y,0.))))*sign(h.x-h.y);float co=1.-smoothstep(-.05,.03,c),au=exp(-max(c,0.)*5.);
totalEmissiveRadiance+=dob*(vec3(.95,.13,.05)*uG*exp(-d*d*.55)+uC*(vec3(1.,.40,.13)*co+vec3(.8,.14,.04)*au*.35));`)};m.customProgramCacheKey=()=>'cortina5';
 const N=110,Mv=14,H=[-1,1].map(s=>{const g=grade(N,Mv,s>0?1:0),q=add(p,g,m,0,0,z);q.frustumCulled=false;return{s,g}});
 return{u,f(ab,t){H.forEach(({s,g})=>{for(let i=0;i<=N;i++){const w=i/N;for(let j=0;j<=Mv;j++){const v=j/Mv,y=mix(y1,y0,v),o=ab(v),bi=mix(-.02,L*.93,o),x=mix(L,bi,w),am=mix(.09,.2,o)*(.75+.25*v),fa=w*PI*2*8.5+Math.sin(v*2.2+s)*.35;g.p(i,j,s*(x+Math.cos(fa)*.05*(1-o)*(1-w*w))+Math.sin(t*1.5+v*3)*.015*v,y,Math.sin(fa)*am+Math.sin(t*1.9+w*7+v*2)*.02+(w>.985?.03:0))}}g.ok()})}}};
/* bandô com franja dourada */
const bando=(p,y,z,L=2.8)=>{const m=M('#8a1624',.8),o=M('#f2b632',.35,.5),B=[];for(let i=0;i<5;i++){const x=(i-2)*L*.42,g=gr(p,x,y,z+(i%2?.06:0));add(g,superb(L*.25,.5,.14,.8),m,0,0,0);tubo(g,[[-L*.23,-.2,.16],[-L*.12,-.43,.19],[0,-.5,.2],[L*.12,-.43,.19],[L*.23,-.2,.16]],.035,o,30,8);for(let k=0;k<9;k++){const a=(k-4)/4;add(g,cap(.022,.1,4,8),o,a*L*.22,-.31-.24*(1-a*a),.17)}B.push(g)}return t=>B.forEach((g,i)=>g.rotation.x=Math.sin(t*1.4+i)*.03)};

/* ---------- 1. o mistério volta: cochicho, a cortina abre, o vulto abre a boquinha ---------- */
cena(48.35,51.25,S=>{semente(501);S.est('#1a1030',{cor2:'#0c0618',chao:0,po:0,sol:'#ffe0c0',si:1.7,hc:'#b9a4ff',hg:'#5a2438',hi:1.0,e:.4,x:1.02,d:[-26,40,60],raio:4,foco:[0,2.2,.6]});const p=S.s,Z=-1.25,B=V(0,1.95,-2.7);
 const fu=add(p,new T.PlaneGeometry(18,18),new T.ShaderMaterial({fog:false,uniforms:S._f={v:{value:1},b:{value:0}},vertexShader:'varying vec2 q;void main(){q=(uv-.5)*18.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform float v,b;void main(){float d=length(q*vec2(1.,.92));vec3 k=mix(vec3(1.,.86,.58),vec3(1.,.56,.24),smoothstep(0.,.95+.12*b,d));k=mix(k,vec3(.74,.17,.12),smoothstep(.7,2.3,d));k=mix(k,vec3(.2,.03,.07),smoothstep(1.9,4.,d));gl_FragColor=vec4(pow(k,vec3(1.7))*v,1.);
#include <colorspace_fragment>
}`}),0,2.45,-5.2);
 const co=cortina(p,Z);const bn=bando(p,5.35,Z+.35);const b=bebe(p,{x:B.x,y:B.y,z:B.z});const tr=new T.PointLight('#ff9a50',0,9,1.6);tr.position.set(0,2.6,Z+.75);p.add(tr);const ha=brilho(p,0,2.4,Z+.1,.01,'#ffb060',.5),ha2=fumo(p,0,2.45,B.z+1.6,.01,'#ffcfb0',.5);
 const q=firme(bocejador(gente(p,{z:.55})));const m=maoG(q.tor,{s:.27,lado:1});const K=kam(S,{mao:.7});
 return t=>{const ba=tum(t+.1),des=sm(1.72,1.86,t)*(1-sm(1.86,2.0,t)),sai=sm(1.87,2.2,t),chega=mola(t,-.12,.42),ab=v=>{const x=t-1.93-v*.1;return .055*sm(0,.12,x)*(1-sm(.1,.25,x))+.52*sm(.1,.85,x)},luz=sm(1.95,2.7,t);
  co.f(v=>ab(v),t);co.u.uG.value=.42+.3*ba+.5*luz;co.u.uC.value=(.8+.75*ba)*(1-sm(2.1,2.6,t));co.u.uE.value=.96*(1+.13*ba);co.u.uY.value=mix(4.27,3.1,sm(1.9,2.4,t));tr.intensity=5+5*ba+6*luz;ha.scale.setScalar(4.6+.7*ba);ha.material.opacity=.22+.14*ba;ha2.scale.setScalar(.01+4.2*sm(2.6,2.9,t));ha2.material.opacity=.36*sm(2.62,2.9,t);S._f.v.value=.95+.12*ba+.5*sm(2.55,2.9,t);S._f.b.value=ba;bn(t);
  b.vive(t);b.boc(sm(2.2,3.15,t)*.62,t);b.sil(1-.72*sm(2.42,2.88,t));
  /* o herói cochicha, olha para trás, encolhe e escorrega para fora */
  const vira=sm(1.12,1.3,t)*(1-sm(1.5,1.66,t));q.vive(t);diz(q,t,[[0,'sorri'],[.32,'o'],[.44,'aberta'],[.56,'o'],[.72,'aberta'],[.86,'reta'],[.96,'o'],[1.12,'reta'],[1.32,'o'],[1.48,'aberta'],[1.6,'o'],[1.76,'reta']]);
  q.olha(mix(0,1,vira)+.12*Math.sin(t*3),mix(.05,.35,vira));q.cenho(-.55+.2*Math.sin(t*5));q.segura(0,t);q.malandro(0);q.susto(.38*sm(.25,.45,t)*(1-sm(1.6,1.8,t))+.55*des);q.ri(0);q.boc(0,t);
  q.hd.rotation.x+=.05+.05*Math.sin(t*9)*sm(.3,.4,t)-.16*des;q.hd.rotation.y=.16+.42*vira+.03*Math.sin(t*4);q.hd.rotation.z=-.1+.035*Math.sin(t*2.6)-.05*vira;
  q.g.scale.set(1+.07*des,1-.08*des,1);q.g.position.set(-.05+(1-chega)*-.5-.5*sai,-.0-3.1*sai*sai-.0*des+.02*Math.sin(t*7)*sm(.3,.5,t),.55);
  q.braco(0,.15,0,.2);q.braco(1,.15,0,.2);m.position.set(-.45+.015*Math.sin(t*9),.74,.52);orienta(m,[.22+.03*Math.sin(t*9),1,.12],[.72,0,.7]);m.f([.16,.13,.14,.2],.1,.15,.1);
  const k=sm(1.98,2.88,t),z=mix(mix(2.62,2.42,sm(0,1.7,t)),-.22,k*k*(3-2*k)*.55+k*.45);K([.06*(1-k),mix(2.42,2.42,k),z],[0,mix(2.42-.06*z/2.6,2.37,k),z-2.6])}});

/* ---------- 2. a revelação ---------- */
cena(51.25,52.3,S=>{semente(502);const b=bebe(S.s),v=ventre(S,{bebe:b,n:30});const ra=raios(S,'#ffd9a0',.10,-3.4,.5);const f1=fumo(S.s,0,.45,1.1,6,'#ffbf95',.9),P=[];for(let i=0;i<22;i++)P.push([brilho(S.s,0,0,0,.1,i%3?'#ffe0a0':'#ffb0a0',.9),R()*6.28,rr(.72,1.25),rr(-.5,.6),R()*6.28,rr(.06,.15)]);const K=kam(S,{mao:.8});
 return t=>{v.vive(t+2.9);v.luz(1.02+.3*Math.exp(-t*5)+.06*tum(t+.45));ra.rotation.z=t*.3;ra.children.forEach(o=>o.material.opacity=.05+.09*sm(.1,.6,t));f1.material.opacity=.24*(1-sm(0,.34,t));f1.scale.setScalar(5+4*t);f1.visible=t<.35;
  const k=mix(.6,1,sm(-.12,.42,t))-.05*sm(.85,1.05,t);b.vive(t+2.9);b.boc(k,t+2.9);b.sil(0);const s=1+.05*(mola(t,.0,.6)-1)+.02*Math.sin(cl(t/.9)*PI);b.g.scale.set(s*(1-.012*k),s*(1+.02*k),s);
  P.forEach(([o,a,r,z,f,e],i)=>{const u=mix(.55,1,1-Math.exp(-t*4.5));o.position.set(Math.cos(a+t*.12)*r*u*.78,.48+Math.sin(a+t*.12)*r*u*1.05+t*.05,z);o.scale.setScalar(e*(1.6+.9*Math.sin(t*7+f)))});
  K([.05*Math.sin(t*1.5),.5,mix(2.38,2.12,sm(0,1.05,t))],[0,.48,0])}});
hud(51.3,52.25,'O BEBÊ!',{y:-90,s:190,cor:AM});

/* ---------- 3. a barriga da mãe ---------- */
cena(52.3,53.1,S=>{semente(503);S.est('#6f62e0',{cor2:'#2b1f7a',chao:0,raio:4,foco:[0,1.6,0],si:2.3,hi:.9});const p=S.s;const ra=raios(S,'#ffd9b0',.10,-5,1.4);const m=firme(mae(p,{}));
 const q=firme(bocejador(gente(p,{x:-.86,y:-.98,z:.72,ry:.72})));const c=cao(p,{x:.86,y:.13,z:.78,ry:-.62,s:1.06,orelha:1});const cg=coraG(),cm=emis('#ff5a7a',.45),H=[0,1,2,3,4,5].map(i=>[add(p,cg,cm,0,0,0),hs(i,51),hs(i,52),i]);const K=kam(S,{mao:.8});
 return t=>{const ba=tum(t+.42);m.vive(t);m.luz(.66+.26*ba,t);m.boc(sm(.08,.66,t)*.97,t);
  q.vive(t+.5);q.boca('aberta');q.olha(.75,-.05);q.cenho(-.7);q.segura(0,t);q.malandro(0);q.susto(.3);q.ri(0);q.boc(0,t);q.hd.rotation.x+=.02+.03*Math.sin(t*8);q.hd.rotation.y=.12;q.hd.rotation.z=-.16-.05*mola(t,.0,.6);q.braco(0,.2,.3,1.2);q.braco(1,.2,.4,1.6);
  c.vive(t+.7);c.boc(0,t);c.olha(-.9,.25);c.cab.rotation.set(-.05,-.1,.2*mola(t,-.05,.55));c.g.position.y=.13+.03*Math.abs(Math.sin(t*9));
  H.forEach(([o,a,b,i])=>{const u=(t*.75+i/6)%1;o.position.set((i%2?1:-1)*(.42+.5*a)+Math.sin(t*3+i)*.05,1.7+u*1.8,.35);o.scale.setScalar(.085*(.7+.7*b)*Math.sin(PI*u)+1e-4);o.rotation.set(0,Math.sin(t*3+i)*.6,Math.sin(t*2+i)*.2)});
  K([.04,1.95,mix(3.8,3.55,sm(0,.8,t))],[0,1.86,0])}});

/* ---------- 4. caiu em qual fase? ---------- */
cena(53.1,54.85,S=>{semente(504);S.est('#2f55e8',{cor2:'#101c70',chao:0,raio:4.5,foco:[0,1.5,0],d:[20,54,60],si:2.7});const p=S.s;raios(S,'#ffffff',.07,-7,2.4);
 const blo=(x,h,c,s,yn)=>{const g=gr(p,x,.5,0);add(g,blocoG(1.3,h,1.5,.3,.12),viva(c),0,h/2,-.1);add(g,blocoG(1.04,h-.26,.12,.24,.05),viva(c,.5),0,h/2,.66);placa(g,s,0,yn,.76,.74,{fixa:1,cor:'#fff'});return g},Bs=[blo(-1.36,1.2,FC[0],'1',.62),blo(0,1.2,FC[1],'2',.72),blo(1.36,1.2,FC[2],'3',.62)];
 const es=gr(p,0,.29,.72);add(es,blocoG(4.0,.52,.5,.24,.09),viva('#12b8d0'));placa(es,'ESCAPEI',0,.0,.3,.48,{fixa:1,cor:'#fff'});
 const q=firme(bocejador(gente(p,{z:-.1})));q.senta(1);const anel=add(p,ro(.47,.12,PI*2,48),viva(FC[1],.2),0,0,-.1,{rx:PI/2});const cf=[];for(let i=0;i<16;i++)cf.push([add(p,estrG(1,.2),viva(['#ffc42e','#ffffff','#ff7ab0'][i%3],1.2),0,0,0),i*2.4,rr(1.5,2.3),R()*6]);const po=[];for(let i=0;i<10;i++)po.push([fumo(p,0,0,0,.3,'#fff3c8',.6),i*PI/5]);const K=kam(S,{mao:.8});
 return t=>{const T0=.27,b2=t-T0,afu=.35*mola(t,T0-.01,.42),yt=.5+1.2-afu;Bs.forEach((g,i)=>{if(i==1){const a=t<T0?1:1-.12*Math.exp(-b2*9)*Math.cos(b2*30);g.scale.set(2-a,a,1);g.position.y=.5-afu}else{g.position.y=.5+Math.abs(treme(t,T0,.34,16,5));g.rotation.z=treme(t,T0,.09*(i-1),24,6)}});
  es.position.y=.29+Math.abs(treme(t,T0,.14,20,6));es.rotation.z=.012*Math.sin(t*6);es.scale.setScalar(1+.035*Math.sin(cl((t-1.1)/.3)*PI));
  const cai=cl((t+.06)/(T0+.06)),y0=t<T0?mix(3.4,0,cai*cai):0,sq=t<T0?-.1*sm(0,.2,t):.3*Math.exp(-b2*7)*Math.cos(b2*24),k=sm(.68,1.24,t),E=1.2*(1+.015*k);
  q.g.position.set(0,yt-1.42*E+y0+.03*k,-.1);q.g.scale.set(E*(1+sq*.4),E*(1-sq*.7),E*(1+sq*.4));anel.visible=t>T0;anel.position.y=yt-.02;anel.scale.setScalar(1+.25*Math.exp(-b2*8)*Math.cos(b2*24));
  q.vive(t+.3);q.boca(t<T0?'aberta':'o');q.olha(0,t<T0?-.7:.05);q.cenho(t<T0?-1:-.3);q.segura(0,t);q.malandro(0);q.susto(t<T0?1:1-sm(.5,.75,t));q.ri(0);q.boc(k,t);q.hd.rotation.z=.05*Math.sin(t*5)*(1-k)+.08*k;q.hd.rotation.y=.05*Math.sin(t*3);q.hd.rotation.x+=treme(t,T0,.25,26,7);
  q.per.forEach((e,i)=>{const c=t<T0?.4*Math.sin(t*30+i*2):treme(t,T0,.35,20,5);e.o.rotation.x=-1.95+c;e.j.rotation.x=.55-c;e.o.rotation.z=e.s*.4});
  const br=t<T0?2.4+.3*Math.sin(t*40):mix(1.05+treme(t,T0,.6,20,6),2.05,k),fr=t<T0?0:mix(.35,.1,k),c2=t<T0?.2:mix(-.35,1.9+.05*Math.sin(t*8),k);q.braco(0,br,fr,.1,c2);q.braco(1,br,fr,.1,c2);
  cf.forEach(([o,a,r,f])=>{const u=cl(b2/.75);o.visible=u>0&&u<1;const w=1-Math.exp(-u*3.4);o.position.set(Math.cos(a)*r*w,yt+.25+Math.abs(Math.sin(a))*r*w*.9-u*u*.8,-.75);o.scale.setScalar(.17*(1-u*u)+1e-4);o.rotation.set(0,.5*Math.sin(t*5+f),f+t*5)});po.forEach(([o,a])=>{const u=cl(b2/.5);o.visible=u>0&&u<1;o.position.set(Math.cos(a)*(.6+u*.9),yt+.05+u*.15,Math.sin(a)*.4+.3);o.scale.setScalar(.4+.6*u);o.material.opacity=.55*(1-u)});
  const z=mix(6.3,5.95,sm(.3,1.6,t));K([.12*Math.sin(t*1.6),1.85+treme(t,T0,.1),z],[0,1.45+treme(t,T0,.1),0])}});
hud(53.4,54.82,'QUAL FASE?',{y:-90,s:190,cor:'#ffffff'});hud(53.55,54.82,'COMENTA!',{y:75,s:190,cor:AM});

/* ---------- 5. manda para quem dorme em reunião ---------- */
cena(54.85,56.7,S=>{semente(505);S.est('#a9d8d2',{cor2:'#5f9fa6',chao:0,raio:5,foco:[0,2,-.5],si:2.5,hi:.9});const p=S.s;
 add(p,bx(14,9,.2,.02),M('#bfe3da',.95),0,3,-3.6);add(p,bx(14,.35,.3,.05),M('#f4fbf6',.8),0,.4,-3.45);
 /* quadro com o gráfico mais chato do mundo */
 const qd=gr(p,-.95,3.05,-3.3);add(qd,superb(1.72,1.2,.09,.22,48,36),M('#5b6b7a',.5));add(qd,new T.PlaneGeometry(3.1,2.08),LUZ('#ffffff',{map:pin(620,416,(x,w,h)=>{x.fillStyle='#f7faf8';x.fillRect(0,0,w,h);x.strokeStyle='#c9d6d8';x.lineWidth=3;for(let i=1;i<6;i++){x.beginPath();x.moveTo(60,i*62+10);x.lineTo(w-30,i*62+10);x.stroke()}['#8fa7b5','#8fa7b5','#8fa7b5','#8fa7b5','#8fa7b5','#8fa7b5'].forEach((c,i)=>{x.fillStyle=c;const a=[210,196,204,190,198,186][i];x.fillRect(84+i*84,h-46-a,52,a)});x.strokeStyle='#e2503a';x.lineWidth=12;x.lineJoin='round';x.beginPath();[150,158,152,162,156,166].forEach((y,i)=>x[i?'lineTo':'moveTo'](110+i*84,y-30));x.stroke();x.strokeStyle='#4a5a68';x.lineWidth=8;x.beginPath();x.moveTo(60,20);x.lineTo(60,h-44);x.lineTo(w-24,h-44);x.stroke()})}),0,0,.11);
 /* chefe */
 const ch=firme(tipo(p,4,{x:1.42,y:.2,z:-2.35,ry:-.42,roupa:'#33405c',calca:'#28324a',manga:1}));const gv=(q,c)=>{const g=gr(q.tor,0,.8,.3),m=M(c,.55);add(g,bo(.065,14,12),m,0,0,.03,{s:[1.1,.9,.8]});add(g,ext([[-.05,0],[.05,0],[.1,-.5],[0,-.62],[-.1,-.5]],.03,.02),m,0,-.03,.0,{rx:.02});return g};gv(ch,'#ffc42e');const vr=add(ch.bra[0].m,cy(.018,.026,1.0,10),M('#7a4a2a',.5),0,-.5,.06);
 /* mesa */
 add(p,superb(2.6,.13,.95,.3,56,24),M('#c98a52',.85),0,1.36,.95);add(p,bx(5,2.4,.12,.03),M('#a96a3c',.9),0,.1,1.6);
 /* colega com sono */
 const q=firme(bocejador(gente(p,{y:-.12,pele:'#f0c19c',cab:'#6a3a1e',corte:'curto',roupa:'#f6f8ff',manga:1,gola:'#ffffff'}),{pele:'#f0c19c'}));gv(q,'#e2503a');
 const cn=gr(p,.72,1.49,.95);add(cn,cy(.15,.13,.3,28),M('#ff7a4a',.35),0,.15,0);add(cn,ro(.09,.028,PI*2,22),M('#ff7a4a',.35),.17,.15,0);add(cn,cy(.13,.13,.02,24),M('#4a2412',.3),0,.295,0);const vp=[0,1,2].map(i=>fumo(cn,0,.4,0,.2,'#ffffff',.3));
 /* celular com o rosto bocejando na tela */
 const cel=celular(p,{s:.3,tela:'#ffffff'});cel.q.material.map=pin(300,618,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff8a3c');g.addColorStop(1,'#ff5a4a');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#b8754a';x.beginPath();x.arc(w/2,h*.44,118,0,7);x.fill();x.fillStyle='#23150f';x.beginPath();x.arc(w/2,h*.44-22,122,PI*1.08,PI*1.92);x.fill();x.strokeStyle='#23150f';x.lineWidth=11;x.lineCap='round';for(const s of[-1,1]){x.beginPath();x.arc(w/2+s*48,h*.44-4,22,PI*1.1,PI*1.9);x.stroke()}x.fillStyle='#5a1418';x.beginPath();x.ellipse(w/2,h*.44+58,34,44,0,0,7);x.fill();x.fillStyle='#ee7078';x.beginPath();x.ellipse(w/2,h*.44+80,22,18,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.roundRect(w/2-90,h*.78,180,62,31);x.fill();x.fillStyle='#ff5a4a';x.beginPath();x.moveTo(w/2-14,h*.78+14);x.lineTo(w/2+22,h*.78+31);x.lineTo(w/2-14,h*.78+48);x.fill()});cel.q.material.needsUpdate=true;const lu=new T.PointLight('#8fe8ff',0,3,1.5);lu.position.set(-.4,1.95,1.1);p.add(lu);const sg=gr(p),so=sopro(sg,0,0,0,'#35d6e6');
 const mh=maoG(p,{s:.22,lado:-1});const zz=[0,1,2].map(i=>placa(p,'z',0,0,0,.26,{cor:'#ffffff'}));const K=kam(S,{mao:.8});
 return t=>{const A=.10,L=.56,u=cl((t-A)/(L-A)),pq=t-L,ac=sm(L,L+.07,t),k=sm(1.0,1.62,t);
  /* mão do herói arremessa */
  const ar=sm(-.06,.12,t);mh.position.set(mix(-.34,-.28,ar)-.25*sm(.2,.4,t),mix(1.1,1.38,ar)-1.0*sm(.24,.42,t),1.92);orienta(mh,[mix(-.1,-.25,ar),1,mix(.35,-.5,ar)],[.15,.4,-1]);mh.f([.5-.4*ar,.5-.42*ar,.5-.4*ar,.55-.4*ar],.6,.2,.2);mh.visible=t<.45;
  const w1=(1-u)**2,w2=2*u*(1-u),w3=u*u;cel.position.set(w1*-.3+w2*-.62+w3*-.56,w1*1.62+w2*2.5+w3*1.80,w1*1.86+w2*1.4+w3*.98);cel.position.y+=Math.abs(treme(t,L,.11,15,7));cel.rotation.set(mix(.1,-PI*2-.16,u),mix(.2,PI*2+.42,u),mix(.15,.06,u)+treme(t,L,.22,30,7)+(pq>.35?.02*Math.sin(t*60)*Math.exp(-(pq-.35)*4):0));cel.scale.setScalar(mix(.2,.235,u));
  lu.intensity=.5*ac+.6*k;{const w=cl((t-.74)/.8);sg.position.set(mix(-.5,-.02,w),mix(1.85,2.1,w),1.05);sg.scale.setScalar(.22);so(w)}
  /* colega: pesca, leva susto, olha, contagia */
  const no2=.28*Math.sin(cl((t+.25)/.8)*PI/2)*(1-ac);q.vive(t);q.boca(t<L?'reta':'o');q.pal(mix(.8+.12*Math.sin(t*7),0,ac)*(1-k));q.olha(-.75*sm(L+.05,L+.2,t)*(1-k),-.8*sm(L+.05,L+.2,t)*(1-k));q.cenho(-.35);q.segura(0,t);q.malandro(0);q.susto(.85*ac*(1-sm(L+.18,.98,t)));q.ri(0);q.boc(k,t);
  q.hd.rotation.x+=no2+.16*sm(L+.05,L+.22,t)*(1-k)-.2*Math.exp(-Math.max(0,pq)*9)*ac;q.hd.rotation.z=mix(.22+.04*Math.sin(t*4),-.04,ac)+.06*k;q.hd.rotation.y=-.04-.22*sm(L+.05,L+.25,t)*(1-k);q.g.position.y=-.12+.12*Math.exp(-Math.max(0,pq)*8)*ac*Math.cos(pq*16)-.05*(1-ac);q.g.rotation.z=.05*(1-ac);
  q.braco(0,.35,.75,1.3,-.75);q.braco(1,.35,.75,1.3,-.75);
  ch.vive(t+1);ch.boca('reta');ch.cenho(.7);ch.olha(-.6,.1);ch.boc(0,t);ch.hd.rotation.y=-.1+.08*Math.sin(t*3);ch.hd.rotation.x+=.05*Math.sin(t*9);ch.braco(0,1.55+.07*Math.sin(t*8),.25,.05,.1);ch.braco(1,.15,.1,1.1);
  zz.forEach((o,i)=>{const w=(t*1.1+i/3)%1;o.position.set(.5+w*.3+.05*Math.sin(w*9),2.72+w*.34,.5);o.pop(Math.sin(PI*w)*(1-ac))});vp.forEach((o,i)=>{const w=(t*.7+i/3)%1;o.position.set(Math.sin(w*6+i)*.05,.35+w*.45,0);o.scale.setScalar(.12+w*.2);o.material.opacity=.4*Math.sin(PI*w)});
  K([.05*Math.sin(t),2.36+treme(t,L,.05),mix(3.3,2.72,sm(.2,1.75,t))],[0,mix(2.08,2.1,sm(.3,1.7,t))+treme(t,L,.05),0])}});
hud(54.9,56.65,'MANDA PRA QUEM',{y:-90,s:190,cor:'#ffffff'});hud(55.05,56.65,'DORME EM REUNIÃO',{y:75,s:190,cor:AM});

/* ---------- 6. sem avisar ---------- */
cena(56.7,57.5,S=>{semente(506);S.est('#3a2a8c',{cor2:'#080418',sol:'#ffe2bc',si:2.7,hc:'#8f9cff',hg:'#3a2060',hi:.7,x:1.02,d:[-34,40,50],raio:3,foco:[0,2.3,0]});const p=S.s,q=firme(bocejador(gente(p,{})));const m=maoG(p,{s:.3,lado:-1,manga:0});const ri=new T.PointLight('#5fa8ff',5,6,1.5);ri.position.set(1.4,2.9,-.7);p.add(ri);const K=kam(S,{mao:.8});
 return t=>{const e=mola(t,-.1,.34);q.vive(t+.25);q.boca('sorri');q.olha(.02+.1*Math.sin(t*4),.05);q.cenho(0);q.segura(0,t);q.malandro(1);q.susto(0);q.ri(.0);q.boc(0,t);q.pal(0);const pc=sm(.42,.5,t)*(1-sm(.6,.68,t));q.hd.rotation.x+=.05-.03*pc;q.hd.rotation.z=.12*e+.02*Math.sin(t*6);q.hd.rotation.y=-.1;
  if(pc>0)q.pal(pc*.0);m.position.set(mix(.45,-.015,e),mix(1.0,1.8,e)+.01*Math.sin(t*12),mix(.95,.68,e));orienta(m,[-.12,1,-.09],[-.15,0,-1]);m.f([.02,.98,1,1],-.35,1,0);q.braco(0,.15,0,.2);q.braco(1,.15,0,.2);
  const z=mix(2.0,1.72,sm(0,.8,t));K([.05,2.44,z],[0,2.37,0])}});

/* ---------- 7. isso vai sumir ---------- */
cena(57.5,61.2,S=>{semente(507);S.est('#0fb0d4',{cor2:'#0a4a8c',raio:4,foco:[0,2.2,.4],d:[-22,54,50],si:2.6});const p=S.s;const ra=raios(S,'#ffffff',.09,-6,2.2);const q=firme(bocejador(gente(p,{})));const m=maoG(p,{s:.4,lado:1});
 const bl=gr(p),bm=viva('#ff1226',.3,.14);add(bl,bo(.205,56,40),bm);const bh=brilho(bl,0,0,-.1,1.1,'#ff6a5a',.55);add(bl,bo(.04,16,12),LUZ('#ffffff'),-.075,.09,.168,{s:[1.35,.8,.4],rz:.6});add(bl,bo(.015,10,8),LUZ('#ffffff'),-.118,.028,.167);
 const eg=estrG(1,.2),E=[];for(let i=0;i<20;i++)E.push([add(p,eg,emis(['#ffd23a','#ffffff','#ff8a9a','#ffe58a'][i%4],.5),0,0,0),i*2.4,rr(.55,1.05),R()*6,rr(.045,.085)]);const F=[];for(let i=0;i<9;i++)F.push([fumo(p,0,0,0,.2,'#ffffff',.7),i*.698]);const an=add(p,ro(1,.05,PI*2,56),LUZ('#ffffff',{transparent:true,opacity:0,depthWrite:false}));const K=kam(S,{mao:.8});
 return t=>{const X=2.36,s=t-X,foi=t>=X,B0=V(.02,1.94,1.02),jg=(a,d,h)=>{const u=(t-a)/d;return u>0&&u<1?4*u*(1-u)*h:0},ent=mola(t,-.12,.42),alt=jg(.42,.42,.11)+jg(1.02,.4,.08),ante=sm(2.12,2.34,t)*(foi?0:1),pas=(a,d)=>.05*Math.exp(-((t-a)**2)/(2*d*d));
  const hy=-1.3*(1-ent)-pas(.4,.04)+pas(.5,.05)-pas(.86,.04)-pas(1.0,.04)+pas(1.1,.05)-pas(1.44,.04)+.012*Math.sin(t*3)+(foi?.17*(1-Math.exp(-s*9)*Math.cos(s*22)):-.03*ante);
  const ch=sm(.0,.12,s)*(1-sm(.5,.7,s));m.position.set(B0.x+.43,B0.y-.41+hy,B0.z+.06);orienta(m,[-1,mix(.2,.32,foi?1:0),.18],[.18,.9,mix(.42,.6,sm(0,.3,s))]);const cu=foi?mix(.04,.16,sm(.2,1,s))+.12*Math.sin(s*9)*Math.exp(-s*2):.34;m.f([cu,cu*.96,cu,cu*1.05],foi?.75:.55,foi?.05:.25,foi?.35:.12);
  bl.visible=!foi;const tr=ante*Math.sin(t*70)*.012;bl.position.set(B0.x+tr,B0.y+(-1.3*(1-ent))+Math.max(alt,0)+(alt>0?0:hy+1.3*(1-ent)),B0.z);const ps=1+.05*Math.sin(t*6)+.16*ante,es=alt>.02?.05:0;bl.scale.set(ps*(1-es),ps*(1+es),ps);bh.scale.setScalar(1.05+.12*Math.sin(t*6)+.8*ante);bm.emissiveIntensity=.15+.5*ante;
  E.forEach(([o,a,r,f,e])=>{const u=cl(s/.85);o.visible=u>0&&u<1;const w=1-Math.exp(-u*4.2);o.position.set(B0.x+Math.cos(a)*r*w*.72,B0.y+Math.sin(a)*r*w*.62-.25*u*u,B0.z+.05);o.scale.setScalar(e*(1-u*u)+1e-4);o.rotation.set(Math.sin(f+t*4)*.5,Math.sin(t*5+f)*.7,f+t*3)});F.forEach(([o,a])=>{const u=cl(s/.5);o.visible=u>0&&u<1;const w=1-Math.exp(-u*4);o.position.set(B0.x+Math.cos(a)*w*.3,B0.y+Math.sin(a)*w*.3,B0.z-.05);o.scale.setScalar(.28+.35*w);o.material.opacity=.75*(1-u)});
  {const u=cl(s/.4);an.visible=u>0&&u<1;an.position.copy(B0);an.scale.setScalar(.2+.6*u);an.material.opacity=.8*(1-u)}
  /* olhar: bola, lente, bola; depois susto, mão vazia, lados, lente */
  const ob=Math.max(1-sm(.25,.4,t),sm(1.5,1.62,t)*(1-sm(1.95,2.05,t)),0),om=sm(.42,.55,s)*(1-sm(1.0,1.1,s)),la=sm(1.08,1.16,s);q.vive(t+.9);
  diz(q,t,[[0,'sorri'],[.18,'aberta'],[.3,'reta'],[.42,'aberta'],[.62,'sorri'],[.82,'o'],[.98,'reta'],[1.08,'o'],[1.3,'sorri'],[1.58,'aberta'],[1.76,'o'],[1.94,'reta'],[2.08,'aberta'],[2.24,'o'],[X,'o']]);
  q.olha(foi?Math.sin(s*2.2)*.1*(1-om)-.0*la:.0,foi?-.95*om+.05*(1-om):-.85*ob);q.cenho(foi?-.6+.9*la:-.45);q.segura(0,t);q.malandro(.8*sm(1.98,2.12,t)*(foi?0:1));q.susto(foi?1-.45*la:.12);q.ri(0);q.boc(0,t);
  q.hd.rotation.x+=(foi?-.13*Math.exp(-s*5)+.16*om:.09*ob)+.02*Math.sin(t*7);q.hd.rotation.z=(foi?.13*la:.06*Math.sin(t*2.4));q.hd.rotation.y=.04*Math.sin(t*2);const pu=foi?.09*Math.exp(-s*6)*Math.cos(s*18):0;q.g.position.set(-.02,.2+pu+.012*Math.sin(t*6),foi?-.16*(1-Math.exp(-s*8)):.0);q.braco(0,.15,0,.2);q.braco(1,.15,0,.2);
  const z=mix(2.62,2.44,sm(0,2.3,t))-.1*sm(0,1.2,s);K([.04+treme(t,X,.03),2.36+treme(t,X,.04,44),z],[0,2.24+treme(t,X,.04,44),0])}});
hud(58.3,59.05,'DESAFIO 2:',{y:-90,s:190,cor:'#ffffff'});hud(59.1,61.1,'ISSO VAI SUMIR',{y:-90,s:190,cor:AM});

/* ---------- 8. ah, tá! (o último quadro emenda com o quadro 0) ---------- */
cena(61.2,63.3,S=>{semente(101);S.est('#ff7a3c');const p=S.s;raios(S);const D=2.1,AN=S.anim.splice(0);S.anim.push(t=>AN.forEach(f=>f(t-D)));const q=firme(bocejador(gente(p,{})));const K=kam(S,{mao:0});
 return t=>{const v=t-D,f=sm(1.62,2.05,t),ma=mola(t,-.1,.4)*(1-sm(1.66,1.95,t))*(1-.5*Math.max(sm(.12,.2,t)*(1-sm(.76,.9,t)),sm(1.22,1.3,t))),ne=sm(1.2,1.3,t)*(1-sm(1.6,1.75,t)),pi=Math.max(sm(.6,.65,t)*(1-sm(.68,.74,t)),sm(1.66,1.71,t)*(1-sm(1.75,1.81,t)));q.vive(v+.4);q.pal(pi);diz(q,t,[[0,'sorri'],[.2,'aberta'],[.34,'reta'],[.42,'o'],[.55,'aberta'],[.68,'o'],[.82,'sorri'],[1.3,'aberta'],[1.52,'sorri'],[1.7,'aberta'],[1.78,'sorri']]);q.olha(.12*Math.sin(t*2.2)*(1-f),.05*(1-f));q.cenho(0);q.segura(0,v);q.malandro(ma);q.susto(f);q.ri(0);q.boc(.15*sm(1.72,2.06,t),v);
  q.hd.rotation.x+=(.05*Math.sin(t*8)*sm(.1,.3,t)*(1-sm(.9,1.1,t))+.1*Math.sin(cl((t-1.28)/.45)*PI))*(1-f);q.hd.rotation.z=(.13*mola(t,-.1,.5)+.02*Math.sin(t*3))*(1-f);q.hd.rotation.y=(-.12+.14*Math.sin((t-1.2)*14)*ne)*(1-f);
  const g=sm(1.2,2.06,t);K([mix(.5,.05,g),mix(2.36,2.4277,g),mix(1.7,1.9114,g)],[0,mix(2.41,2.38,g),0],38-3.5*(1-sm(0,.28,t))**2)}});
hud(62.5,63.2,'AH, TÁ!',{y:-90,s:190,cor:AM});
}
