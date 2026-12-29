/* ================= PARTE A: 0 a 9.4, o gancho ================= */
{
/* mão de desenho animado: punho na origem, dedos para +y, palma para +z, polegar do lado lp. d=[indicador..mínimo] 0 esticado 1 fechado */
const superb=(a,b,c,e=.62)=>{const g=bo(1,44,32),p=g.attributes.position;for(let i=0;i<p.count;i++){const f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);p.setXYZ(i,f(p.getX(i))*a*(1-.1*Math.max(0,-p.getY(i))),f(p.getY(i))*b,f(p.getZ(i))*c)}g.computeVertexNormals();return g};
const mao=(p,cor='#b8754a',lp=1,s=.25)=>{const g=gr(p);g.scale.setScalar(s);const m=macio(cor,.56,{},.2,'#ff9a6a'),un=macio(C(cor,'#ffcdb8',.3),.3,{},.05);
 add(g,superb(.5,.5,.25),m,0,.52,0);add(g,bo(.3,26,18),m,lp*.24,.36,.12,{s:[.85,1.1,.75]});add(g,cap(.27,.3,10,22),m,0,.06,0,{s:[1,1,.85]});
 const dedo=(x,y,r,L,rz)=>{const b=gr(g,x,y,0);b.rotation.z=rz;const J=[b];let a=b;L.forEach((l,i)=>{const q=r*(1-.07*i);add(a,cap(q,l,12,20),m,0,l/2,0);if(i==2)add(a,bo(q*.72,16,12),un,0,l+q*.12,-q*.62,{s:[1,1.2,.5]});if(i<2){a=gr(a,0,l,0);J.push(a)}});return J};
 const D=[0,1,2,3].map(i=>dedo(lp*(.36-i*.24),.93-[.02,0,.03,.1][i],[.137,.14,.134,.12][i],[[.34,.27,.2],[.38,.3,.21],[.35,.27,.2],[.26,.2,.16]][i],-lp*(.1-i*.075))),P=dedo(lp*.36,.36,.15,[.3,.27,.16],-lp*.85);
 return{g,pose(d,ab=1,cu=0){D.forEach((J,i)=>{const c=d[i];J[0].rotation.x=c*1.5;J[1].rotation.x=c*1.75+.06;J[2].rotation.x=c*1.1+.05});P[0].rotation.set(.25+cu*.55,0,-lp*mix(.15,.95,ab));P[1].rotation.set(cu*.3,0,lp*cu*1.0);P[2].rotation.set(cu*.2,0,lp*cu*.7)}}};
/* troca a mão do boneco pela mão nova e põe o braço no alvo (coordenadas do corpo); rot = Euler da mão no mundo */
const dnB=V(0,-1,0),comMao=(q,i,s=.25)=>{const b=q.bra[i];b.m.children.forEach(c=>c.visible=false);const h=mao(b.m,'#'+b.c.children[0].material.color.getHexString(),i?-1:1,s);const E=new T.Euler,qi=new T.Quaternion;h.vai=(x,y,z,rot,polo=[i?1:-1,-1,0],k=1,sm1=1)=>{b.o.scale.setScalar(k);const O=b.o.position,A=V(x,y-.98,z),l1=.42*k,l2=.4*k,d=A.clone().sub(O),L=Math.min(d.length(),l1+l2-.004);d.normalize();const ca=(l1*l1+L*L-l2*l2)/(2*l1*L),po=V(...polo),n=po.addScaledVector(d,-po.dot(d)).normalize(),e=O.clone().addScaledVector(d,l1*ca).addScaledVector(n,l1*Math.sqrt(Math.max(0,1-ca*ca))),F=O.clone().addScaledVector(d,L);b.o.quaternion.setFromUnitVectors(dnB,e.clone().sub(O).normalize());const v=F.sub(e).normalize().applyQuaternion(b.o.quaternion.clone().invert());b.c.quaternion.setFromUnitVectors(dnB,v);b.m.quaternion.copy(qi.copy(b.o.quaternion).multiply(b.c.quaternion).invert()).multiply(rot.isQuaternion?rot:new T.Quaternion().setFromEuler(E.set(...rot,'YXZ')));b.m.scale.setScalar(sm1)};return h};
/* bocejador com o cabelo preso no lugar (0.js empurra o cabelo a cada pose) */
const _ling=new T.Matrix4().makeTranslation(0,.09,-.3);/* recua a língua, que furava o queixo no auge */
const fixa=q=>{for(const c of q.hd.children)if([.17,.56,.555].includes(c.geometry?.parameters?.radius)){c.updateMatrix();c.matrixAutoUpdate=false}q.rosto.children.forEach(c=>{if(c.material?.color?.getHexString()=='ee7078')c.onBeforeRender=()=>c.matrixWorld.multiply(_ling)});return q},heroi=(p,o={})=>fixa(bocejador(gente(p,o)));
const treme=(t,a,f=.03)=>t<a?0:Math.sin((t-a)*52)*f*Math.exp(-(t-a)*8.5);
/* lágrima que escorre pela bochecha: f(v de 0 a 1) */
const lagrima=(q,s)=>{const g=add(q.rosto,tor([[0,-.036],[.02,-.031],[.033,-.012],[.032,.006],[.02,.032],[.008,.058],[0,.07]],20),M('#9fdcff',.04,.05,{transparent:true,opacity:.9,emissive:'#6fc0f5',emissiveIntensity:.4}));add(g,bo(.008,8,8),LUZ('#fff'),-.01,.002,.028);return v=>{g.visible=v>.01&&v<.99;const p=q.sf(s*mix(.285,.29,v),mix(-.03,-.27,v),.012);g.position.set(...p);g.rotation.set(-.1,s*.65,s*.1,'YXZ');g.scale.setScalar(.95*sm(0,.12,v)*(1-sm(.85,.99,v))+.001)}};

/* mão esquerda apontando para a lente, polegar em cima: (vira para o lado, levanta) */
const aponta=(ry,rx)=>new T.Quaternion().setFromEuler(new T.Euler(rx,ry,0,'YXZ')).multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,-1,0),V(0,0,1),V(-1,0,0))));

const pano=(p,lado,w=2.6,h=7)=>{const nx=100,ny=30,g=grade(nx,ny,lado<0?1:0),m=macio('#a8202c',.62,{side:2},.35,'#ff6a50'),q=add(p,g,m);q.frustumCulled=false;const f=new T.Color;return(ab,t,on=0,cu=0,cy0=.45)=>{const L=w*(1-ab*.62);for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const u=i/nx,v=j/ny,ap=1+.0*v,a=.1+.09*ab,fo=u*w*8.2,sw=(.03+on*.12)*Math.sin(t*2.2+v*3+u*4)*v;const x=lado*(w-L*(1-u)*ap)+lado*0;/* u=0 na beira do meio */const X=lado*(w-(1-u)*L)+sw*(1-u);g.p(i,j,X,h*(1-v),Math.sin(fo+Math.sin(v*2+u*3)*.35)*a+.05*Math.sin(fo*2.3)*a+sw+cu*.45*Math.exp(-(((X-.08)/.34)**2+((v-cy0)/.05)**2)))}g.ok()}};

/* 1. CAPA: a boca abre sozinha, ele percebe e arregala. A câmera recua com o bocejo (boca acima da legenda) e bate de volta no susto */
cena(0,.85,S=>{semente(101);S.est('#ff7a3c');raios(S);const q=heroi(S.s);
 S.cam([[0,[.05,2.42,1.9],[0,2.38,0]],[.34,[.05,2.38,2.12],[0,2.27,0]],[.58,[.02,2.42,1.92],[0,2.33,0]],[1,[-.02,2.42,1.74],[0,2.36,0]]],{rola:t=>-.04*sm(.1,.7,t)+treme(t,.47,.04)});
 return t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5;const ab=sm(.02,.36,t),no=mola(t,.44,.26);q.vive(t+.4);q.pal(0);q.boca('sorri');q.olha(.12*Math.sin(t*34)*cl(no),mix(0,-.8,sm(.46,.52,t))*(1-sm(.66,.72,t)));q.cenho(0);
  q.susto(mix(1-ab*.6,1,cl(no)));q.boc(mix(.15+.60*ab,.32,cl(no))+.03*Math.sin(t*47)*sm(0,.08,t),t);
  q.hd.scale.y*=1+.03*ab+.07*Math.sin(cl((t-.44)/.2)*PI);q.hd.scale.x=1-.03*Math.sin(cl((t-.44)/.2)*PI);q.hd.rotation.z=.05*Math.sin(t*19)*sm(0,.12,t);q.hd.rotation.x+=.05*cl(no);q.tor.position.y=.05*no}});

/* 2. tampa a boca e aponta para quem assiste */
cena(.85,1.65,S=>{semente(102);S.est('#e23c86');raios(S,'#ffd0ec',.14);const q=heroi(S.s),a=comMao(q,0),b=comMao(q,1);
 S.cam([[0,[.36,2.3,2.0],[.05,2.24,0]],[.4,[.24,2.3,1.96],[.05,2.24,0]],[1,[.14,2.3,1.88],[.04,2.24,0]]],{rola:t=>.09-.05*t+treme(t,.02,.03)+treme(t,.36,.035)});
 return t=>{const c=mola(t,-.1,.3),e=mola(t,.16,.34);q.vive(t+.4);q.pal(0);q.boca('reta');q.olha(.1,-.05);q.cenho(0);q.malandro(sm(0,.25,t));q.susto((1-sm(0,.2,t))*.8);q.boc(0,t);
  q.hd.rotation.x+=.05-.07*Math.sin(cl(t/.3)*PI)+.05*e;q.hd.rotation.z=.1*e+.02*Math.sin(t*9);q.hd.rotation.y=-.08*e;q.hd.scale.x=1+.04*Math.sin(cl(t/.22)*PI);
  a.pose([.14,.12,.14,.18],.25,.1);a.vai(mix(-.5,-.24,c),mix(1.7,2.06,c)+.006*Math.sin(t*20),mix(.5,.6,c),[.12,PI-.12,1.3],[-1,-.9,.1]);
  const j=Math.sin(cl((t-.42)/.3)*PI)*.06;b.pose([0,1,1,1],.1,.9);b.vai(mix(.6,.68,e),mix(1.45,1.8,e),mix(.3,.55,e)+j,aponta(-.62+.04*Math.sin(t*9),-.2-.05*Math.sin(t*8)),[1,-.6,-.2],1,mix(.9,1.4,e));q.g.position.x=-.1*e}});

/* 3. FASE 1: o placar cai com baque, a lâmpada 1 acende; ele salta para a lente e o placar sobe */
cena(1.65,2.9,S=>{semente(103);S.est('#1fae5c',{cor2:'#06401f'});raios(S,'#c8ffd8',.11);const q=heroi(S.s),L=placar(S.s,0,3.75,-.2,.58);for(const s of[-1,1])add(L.g,cy(.05,.05,6,10),M('#1b2233',.4,.4),s*1.45,3.4,-.15);L.g.traverse(o=>o.castShadow=false);
 S.cam([[0,[.1,2.6,3.6],[0,2.62,0]],[.4,[.05,2.62,3.45],[0,2.62,0]],[1,[0,2.6,3.12],[0,2.6,0]]],{rola:t=>treme(t,.1,.05)+treme(t,.62,.025)});
 return t=>{const c=t<.1?1-(t/.1)**2:Math.abs(Math.sin((t-.1)*15))*.07*Math.exp(-(t-.1)*8),im=t>.1?Math.exp(-(t-.1)*7):0,z=mola(t,.5,.5),su=sm(.54,.8,t),k=sm(.2,.32,t);L.g.position.y=3.72+c*2.2-.09*Math.sin(cl((t-.44)/.12)*PI)+2.4*su*su;L.g.scale.set(.58*(1+.1*im),.58*(1-.16*im),.58);L.f(1,t,k);
  q.vive(t+.4);q.pal(0);q.boca(t>.2?'aberta':'sorri');q.olha(mix(-.3,0,sm(.42,.52,t)),mix(.95,0,sm(.42,.52,t)));q.cenho(0);q.malandro(.8*sm(.5,.75,t));q.susto(.7*im+.35*k*(1-sm(.45,.6,t)));q.boc(0,t);if(t>.5)q.boca('sorri');
  q.g.position.set(0,mix(.02,.35,z)-.12*im-.1*Math.sin(cl((t-.38)/.18)*PI),mix(1.05,1.46,z)-.12*Math.sin(cl((t-.38)/.18)*PI));q.quad.rotation.x=.12*z;q.hd.rotation.x+=-.14*(1-sm(.4,.52,t))-.1*z;q.hd.rotation.z=.03*Math.sin(t*5)+.05*su;q.hd.scale.y*=1-.09*im+.07*Math.sin(cl((t-.5)/.28)*PI)-.05*Math.sin(cl((t-.38)/.16)*PI)}});

/* 4. O BOCEJO: sem corte. Respira 3.0-3.9, auge 3.9-5.3 (com uma segunda puxada), fecha 5.3-5.8 */
cena(2.9,5.9,S=>{semente(104);S.est('#6a4be0',{cor2:'#1c1260',si:2.4});const q=heroi(S.s),lu=brilho(S.s,0,2.5,-1.5,5.5,'#ff9ad0',.5),ond=[0,1,2].map(()=>add(S.s,ro(1,.034,PI*2,64),LUZ('#38f5d4',{transparent:true,opacity:0,depthWrite:false}))),g1=lagrima(q,1),g2=lagrima(q,-1);
 const ar=[...Array(20)].map((_,i)=>[fumo(S.s,0,0,0,.09,'#b8fff4',.5),i*2.4,(i*.37)%1,mix(.3,.42,hs(i,3))]);
 S.cam([[0,[.02,2.4,1.5],[0,2.33,0]],[.3,[.03,2.27,1.5],[0,2.2,0]],[.55,[.02,2.22,1.5],[0,2.16,0]],[.8,[-.02,2.21,1.42],[0,2.16,0]],[1,[-.05,2.3,1.4],[0,2.26,0]]],{mao:.6,rola:t=>.035*Math.sin(t*1.1)});
 return t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5;const k=(.2*sm(.03,.5,t)+.68*sm(.35,1.05,t)+.12*sm(1.35,1.8,t))*(1-sm(2.4,2.84,t)),p=sm(.95,1.3,t)*(1-sm(2.3,2.55,t)),p2=sm(1.35,1.75,t)*(1-sm(2.25,2.5,t)),fi=sm(2.6,2.85,t);
  q.vive(t);q.pal(sm(2.36,2.5,t)*(1-.62*sm(2.84,3,t)));q.boca('sorri');q.olha(0,.12*sm(.1,.5,t));q.cenho(0);q.malandro(.75*(1-sm(0,.4,t)));q.ri(Math.max(.25*fi,.92*sm(2.38,2.48,t)*(1-sm(2.7,2.74,t))));q.boc(k,t);
  const ins=sm(.05,1.5,t)*(1-sm(1.9,2.8,t));q.tor.position.y=.075*ins;q.tor.scale.x=q.tor.scale.z=1+.06*ins;q.cab.position.y=1.02-.03*ins;
  q.hd.rotation.x+=.05*sm(.05,.35,t)*(1-sm(.4,.9,t))-.04*p2+.07*fi;q.hd.rotation.z=.07*Math.sin(t*1.5)*k+.006*Math.sin(t*44)*p2;q.hd.scale.y*=1+.02*p+.022*p2+.006*Math.sin(t*31)*p-.05*Math.sin(cl((t-2.78)/.22)*PI);q.hd.scale.x=1-.01*p-.015*p2+.03*Math.sin(cl((t-2.78)/.22)*PI);
  ar.forEach(([b,a,u,r])=>{const w=((t*1.15+u)%1),v=sm(.05,.3,t)*(1-sm(1.0,1.3,t));b.visible=v>.01;const R0=.07+r*(1-w)**1.4,an=a+w*.9,sq=1.15;b.position.set(Math.cos(an)*R0,2.13+Math.sin(an)*R0*sq,mix(.98,.6,w));b.material.rotation=Math.atan2(Math.sin(an)*sq,Math.cos(an));b.material.opacity=.85*v*sm(0,.3,w)*(1-sm(.8,1,w));b.scale.set(mix(.17,.06,w),mix(.016,.01,w),1)});
  /* ondas verde-água saem da boca e passam pela lente */
  ond.forEach((o,i)=>{const u=cl((t-1.2-i*.4)/.95);o.visible=u>0&&u<1;o.position.set(0,mix(2.1,2.18,u),mix(.55,.92,u));o.scale.set(mix(.13,.36,u),mix(.17,.42,u),.5);o.material.opacity=.55*sm(0,.2,u)*(1-sm(.3,.8,u))});lu.scale.setScalar(5.2+.8*k);q.hd.updateMatrixWorld();g1(cl((t-2.45)/.95));g2(cl((t-2.52)/1.2))}});

/* 5. Passou? */
cena(5.9,6.45,S=>{semente(105);S.est('#ff5f8a',{cor2:'#8a1450'});raios(S,'#ffe0ea',.14);const q=heroi(S.s);
 S.cam([[0,[.8,2.28,1.45],[-.02,2.27,0]],[1,[.55,2.3,1.2],[-.02,2.27,.05]]],{rola:t=>-.12+.05*sm(0,.4,t)+treme(t,.1,.02)});
 return t=>{const e=mola(t,-.1,.36),s=mola(t,.08,.28);q.vive(t+.4);q.pal(0);q.boca('sorri');q.olha(mix(-.2,.35,sm(.02,.1,t)),0);q.cenho(0);q.malandro(.3+.7*s);q.boc(0,t);q.g.position.set(-.35*(1-e),-.1*(1-e),0);q.hd.rotation.y=.2*e;q.hd.rotation.z=.1-.2*e;q.hd.rotation.x+=.07*Math.sin(cl((t-.24)/.26)*PI);q.hd.scale.y*=1+.05*Math.sin(cl((t-.08)/.22)*PI)}});

/* 6. São 6 fases: o placar enche a largura, as lâmpadas pipocam, ele espia por cima */
cena(6.45,7.55,S=>{semente(106);S.est('#ffb51f',{cor2:'#d8480a'});raios(S,'#fff2c0',.16);const q=heroi(S.s),a=comMao(q,0),b=comMao(q,1),s0=.385,L=placar(S.s,0,1.86,.68,s0);L.L.forEach(l=>l.y0=l.o.position.y);add(L.g,bx(4.7,5,.2,.16),M('#e8402c',.5),0,-2.75,-.36);for(const k of[-1,1])add(L.g,bx(.16,5,.1,.05),M('#ffc42e',.35,.3),k*2.02,-2.75,-.24);
 S.cam([[0,[.12,2.3,2.72],[0,2.2,0]],[.3,[.06,2.26,2.68],[0,2.2,0]],[1,[-.06,2.26,2.58],[0,2.2,0]]],{mao:.6,rola:t=>.03*Math.sin(t*2.4)+treme(t,.04,.03)});
 return t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5;const e=mola(t,-.14,.32),h=mola(t,-.08,.36);let bat=0;
  L.L.forEach((l,i)=>{const t0=.1+i*.095,v=sm(t0,t0+.05,t),u=cl((t-t0)/.24),w=cl((t-.78-i*.045)/.24),pu=Math.sin(u*PI)*(1-.3*u)+.75*Math.sin(w*PI);if(t>t0)bat+=Math.exp(-(t-t0)*16);l.m.color.copy(C(C(l.c,'#1a2030',.75),l.c,v));l.m.emissiveIntensity=v*(.22+.3*Math.exp(-Math.max(0,t-t0)*6)+.25*Math.sin(w*PI));l.h.scale.setScalar(.001+v*(.7+.9*Math.exp(-Math.max(0,t-t0)*7)));l.o.position.y=l.y0+.2*pu;l.o.scale.set(1+.3*pu,1+.42*pu,1+.2*pu);l.o.rotation.z=i==5?.5*Math.sin(cl((t-t0)/.5)*PI*2)*(1-u*.5):0});
  const by=1.86-.02*Math.min(bat,1.2);L.g.position.y=by-1.1*(1-e);L.g.rotation.z=.02*Math.sin(t*5);
  const al=mix(-.75,.75,cl((t-.1)/.52)),ol=t<.7?al:mix(.75,0,sm(.7,.78,t));q.vive(t+.4);q.pal(0);q.boca('aberta');q.olha(ol,mix(-.85,0,sm(.7,.78,t)));q.cenho(0);q.susto(.55*(1-sm(.7,.9,t)));q.ri(0);q.boc(0,t);
  q.g.position.set(0,mix(-.75,.13,h)+.05*Math.sin(cl((t-.7)/.25)*PI)+.012*Math.sin(t*22)*(t<.7?1:.4),.12);q.hd.rotation.y=.16*ol;q.hd.rotation.x+=.12*(1-sm(.7,.8,t));q.hd.rotation.z=-.07*ol+.05*sm(.72,.9,t);q.hd.scale.y*=1+.05*Math.sin(cl((t-.7)/.25)*PI);
  const gy=q.g.position.y,ty=L.g.position.y+.47*s0-gy;for(const[m,s]of[[a,-1],[b,1]]){m.pose([.62,.6,.62,.66],.3,.3);m.vai(s*.62,ty-.02,.52,[.55,0,s*-.12],[s,-.5,-.6])}}});

/* 7. a última é covardia: o vulto contra a luz, e ele fecha a cortina */
cena(7.55,9.4,S=>{semente(107);S.est('#241246',{cor2:'#0c0518',sol:'#ffe2c4',si:2.2,hc:'#a99af0',hg:'#5a2030',hi:1.05,d:[-20,40,60],raio:5,x:1.05,po:0});const p=S.s,A=gr(p,0,0,-1.6);
 add(A,new T.CircleGeometry(6.5,56),LUZ('#ffb060',{map:pin(256,256,x=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#fff6d8');g.addColorStop(.2,'#ffd592');g.addColorStop(.42,'#f08a34');g.addColorStop(.75,'#a8331c');g.addColorStop(1,'#5a1420');x.fillStyle=g;x.fillRect(0,0,256,256)})}),0,3.2,-1.6);const h=brilho(A,0,3.25,-1.45,5,'#ffb060',.2);
 const B0=[.22,3.12,-.85],be=bebe(A,{x:B0[0],y:B0[1],z:B0[2],s:1.04,ry:1.5}),pa=[-1,1].map(s=>pano(gr(A,0,-1.2,0),s,2.8,8.4));
 const ou=M('#f2b632',.35,.5),q=heroi(p,{x:-.77,y:.34,z:-.55,s:.72}),d=comMao(q,0,.23),b=comMao(q,1,.23),co=gr(p);add(co,cy(.028,.028,5,12),ou,0,2.5,0).castShadow=false;add(co,bo(.06,18,14),ou,0,-.02,0);add(co,con(.075,.2,18),ou,0,-.12,0);const fresta=brilho(p,.0,3.1,-1.1,.01,'#ffb45a',.8);
 S.cam([[0,[.2,2.6,3.2],[0,2.64,-.5]],[.45,[.06,2.6,2.95],[0,2.62,-.5]],[1,[-.06,2.6,2.72],[0,2.6,-.5]]],{rola:t=>treme(t,1.45,.04)});
 return t=>{const fe=sm(1.24,1.45,t),dp=Math.max(0,t-1.45),ab=(.66+.05*Math.sin(t*2.4)-.1*(1-mola(t,-.1,.5)))*(1-fe)-.06*fe,cu=.9*Math.sin(cl((t-1.58)/.24)*PI);pa.forEach(f=>f(ab,t,Math.sin(fe*PI)+.6*Math.exp(-dp*5)*(dp>0?1:0),cu,.485));
  be.vive(t*2.4);be.boc(0,t);be.sil(1);be.g.position.x+=.07*Math.sin(t*3.1);be.g.position.y+=.07*Math.abs(Math.sin(t*5));be.g.rotation.z+=.13*Math.sin(t*4.1);const sq=.04*Math.cos(t*10);be.g.scale.set(1.04*(1-sq),1.04*(1+sq),1.04);h.material.opacity=(.2+.05*Math.sin(t*3))*(1-fe);{const f=fe**8;fresta.scale.set(.5*f+.001,3.4*f+.001,1);fresta.material.opacity=.5*f}
  const vi=1-sm(.42,.52,t),v2=sm(.98,1.06,t)*(1-sm(1.3,1.38,t)),pu=sm(1.2,1.34,t),an=Math.sin(cl((t-1.02)/.2)*PI),y0=2.42+.1*an-.55*pu+.07*mola(t,1.4,.4);
  q.vive(t+.5);q.pal(0);q.boca('reta');q.olha(.8*vi+.6*v2,.7*vi+.3*v2);q.cenho(-.8);q.malandro(0);q.susto(.45*vi+.6*Math.exp(-dp*4)*(dp>0?1:0));q.boc(0,t);if(t>1.5)q.boca('sorri');
  q.hd.rotation.y=.45*vi+.25*v2;q.hd.rotation.x+=-.16*vi+.08*pu*Math.exp(-dp*4);q.hd.rotation.z=.07*Math.sin(cl((t-.5)/.5)*PI)-.06*pu;q.g.position.y=.34+.05*an-.12*Math.sin(cl((t-1.2)/.35)*PI);q.hd.scale.y*=1+.04*an-.07*Math.sin(cl((t-1.24)/.3)*PI);
  d.pose([1,1,1,1],.1,1);d.vai(-.52,y0,.38,[0,PI+.5,0],[-1,-.8,-.1]);co.position.set(-1.15,(y0-.02)*.72+q.g.position.y,-.2);b.vai(.5,1.02+.02*Math.sin(t*7),.12,[PI-.2,0,-.15],[1,-.3,-.4]);b.pose([.3,.34,.38,.42],.3,.3)}});

hud(-.6,1.65,'VOCÊ VAI',{y:-90,s:190,cor:'#fff'});hud(-.6,1.65,'BOCEJAR?',{y:75,s:190,cor:AM});
hud(1.66,2.34,'FASE 1',{y:-90,s:190,cor:AM});
hud(6.5,7.55,'6 FASES',{y:-90,s:190,cor:AM});
hud(7.62,9.4,'A ÚLTIMA É',{y:-90,s:190,cor:'#fff'});hud(8.35,9.4,'COVARDIA',{y:75,s:190,cor:AM});
}
