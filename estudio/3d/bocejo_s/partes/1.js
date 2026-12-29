/* ================= PARTE 1: 0 a 13.15, o gancho ================= */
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

/* 1. CAPA: a boca abre sozinha, ele percebe e arregala */
cena(0,.85,S=>{semente(101);S.est('#ff7a3c');raios(S);const q=heroi(S.s);
 S.cam([[0,[.05,2.42,1.9],[0,2.38,0]],[.5,[.03,2.42,1.8],[0,2.39,0]],[1,[-.02,2.42,1.68],[0,2.4,0]]],{rola:t=>-.04*sm(.1,.7,t)+treme(t,.47,.04)});
 return t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5;const ab=sm(.02,.36,t),no=mola(t,.44,.26);q.vive(t+.4);q.pal(0);q.boca('sorri');q.olha(.12*Math.sin(t*34)*cl(no),mix(0,-.8,sm(.46,.52,t))*(1-sm(.66,.72,t)));q.cenho(0);
  q.susto(mix(1-ab*.6,1,cl(no)));q.boc(mix(.15+.60*ab,.34,cl(no))+.03*Math.sin(t*47)*sm(0,.08,t)+.12*sm(.62,.85,t),t);
  q.hd.scale.y*=1+.03*ab+.07*Math.sin(cl((t-.44)/.2)*PI);q.hd.scale.x=1-.03*Math.sin(cl((t-.44)/.2)*PI);q.hd.rotation.z=.05*Math.sin(t*19)*sm(0,.12,t);q.hd.rotation.x+=.05*cl(no);q.tor.position.y=.05*no}});

/* 2. tampa a boca e aponta para quem assiste */
cena(.85,1.65,S=>{semente(102);S.est('#e23c86');raios(S,'#ffd0ec',.14);const q=heroi(S.s),a=comMao(q,0),b=comMao(q,1);
 S.cam([[0,[.36,2.32,1.95],[.04,2.28,0]],[.4,[.26,2.32,1.86],[.05,2.3,0]],[1,[.18,2.32,1.74],[.05,2.3,0]]],{rola:t=>.09-.05*t+treme(t,.02,.03)+treme(t,.36,.035)});
 return t=>{const c=mola(t,-.1,.3),e=mola(t,.2,.36);q.vive(t+.4);q.pal(0);q.boca('reta');q.olha(.1,-.05);q.cenho(0);q.malandro(sm(0,.25,t));q.susto((1-sm(0,.2,t))*.8);q.boc(0,t);
  q.hd.rotation.x+=.05-.07*Math.sin(cl(t/.3)*PI)+.05*e;q.hd.rotation.z=.1*e+.02*Math.sin(t*9);q.hd.rotation.y=-.08*e;q.hd.scale.x=1+.04*Math.sin(cl(t/.22)*PI);
  a.pose([.14,.12,.14,.18],.25,.1);a.vai(mix(-.5,-.24,c),mix(1.7,2.06,c)+.006*Math.sin(t*20),mix(.5,.6,c),[.12,PI-.12,1.3],[-1,-.9,.1]);
  const j=Math.sin(cl((t-.45)/.3)*PI)*.05;b.pose([0,1,1,1],.1,.9);b.vai(mix(.6,.6,e),mix(1.5,1.86,e),mix(.35,.55,e)+j,aponta(-.5+.04*Math.sin(t*9),-.33-.05*Math.sin(t*8)),[1,-.6,-.2],1,mix(.9,1.45,e));q.g.position.x=-.1*e}});

/* 3. a luz 1 cai e acende: olho no olho */
cena(1.65,2.9,S=>{semente(103);S.est('#2f55e8');raios(S,'#a9c4ff',.1);const q=heroi(S.s),L=luzes(S.s,0,3.6,-.2,.74);for(const s of[-1,1])add(L.g,cy(.05,.05,5,10),M('#1b2233',.4,.4),s*1.3,3,-.1);L.g.children.forEach(c=>{if(c.material?.map===BR)c.material.opacity=.1});const verde=L.g.children.find(o=>o.material?.emissive?.getHexString()==new T.Color(FC[0]).getHexString()).material;L.g.traverse(o=>o.castShadow=false);const v1=brilho(S.s,-.8,3.6,.3,.01,FC[0],.6);
 S.cam([[0,[.1,2.6,3.5],[0,2.62,0]],[.5,[.05,2.62,3.3],[0,2.62,0]],[1,[0,2.6,3.15],[0,2.6,0]]],{rola:t=>treme(t,.1,.05)+treme(t,.65,.02)});
 return t=>{const c=t<.1?1-(t/.1)**2:Math.abs(Math.sin((t-.1)*15))*.07*Math.exp(-(t-.1)*8),im=Math.exp(-Math.max(0,t-.1)*7)*(t>.1?1:0),z=mola(t,.42,.5);L.g.position.y=3.52+c*2.2;L.g.scale.set(.74*(1+.1*im),.74*(1-.16*im),.74);L.f(t>.1?1:0,t);if(t>.1){verde.emissiveIntensity=.3+.1*Math.sin(t*6)+.5*im;verde.color.set('#1fae4c')}v1.position.y=L.g.position.y;v1.scale.setScalar(3*im+.001);
  q.vive(t+.4);q.pal(0);q.boca('sorri');q.olha(mix(-.25,0,sm(.3,.42,t)),mix(.9,0,sm(.3,.42,t)));q.cenho(0);q.malandro(.75*sm(.4,.7,t));q.susto(.7*im);q.boc(0,t);
  q.g.position.set(0,mix(-.2,.2,z)-.09*im,mix(1.2,1.55,z)-.12*Math.sin(cl((t-.3)/.16)*PI));q.quad.rotation.x=.12*z;q.hd.rotation.x+=-.12*(1-sm(.3,.45,t))-.1*z;q.hd.rotation.z=.03*Math.sin(t*5);q.hd.scale.y*=1-.09*im+.05*Math.sin(cl((t-.42)/.3)*PI)}});

/* 4. O BOCEJO: sem corte, devagar */
cena(2.9,5.95,S=>{semente(104);S.est('#6a4be0',{cor2:'#1c1260',si:2.4});const q=heroi(S.s),lu=brilho(S.s,0,2.5,-1.5,5.5,'#ff9ad0',.5),ond=[0,1,2].map(()=>add(S.s,ro(1,.034,PI*2,64),LUZ('#38f5d4',{transparent:true,opacity:0,depthWrite:false}))),g1=lagrima(q,1),g2=lagrima(q,-1);
 const ar=[...Array(20)].map((_,i)=>[fumo(S.s,0,0,0,.09,'#b8fff4',.5),i*2.4,(i*.37)%1,mix(.3,.42,hs(i,3))]);
 S.cam([[0,[.02,2.42,1.5],[0,2.38,0]],[.33,[.03,2.36,1.55],[0,2.33,0]],[.75,[0,2.26,1.26],[0,2.27,0]],[1,[-.05,2.33,1.42],[0,2.32,0]]],{mao:.6,rola:t=>.035*Math.sin(t*1.1)});
 return t=>{const im=1-sm(0,.28,t);S.co.fov=38-im*im*3.5;const k=(.2*sm(.05,.6,t)+.8*sm(.45,1.3,t))*(1-sm(2.3,2.7,t)),p=sm(1,1.4,t)*(1-sm(2.2,2.5,t)),fi=sm(2.5,2.78,t);
  q.vive(t);q.pal(sm(2.26,2.4,t)*(1-.62*sm(2.72,2.95,t)));q.boca('sorri');q.olha(0,.12*sm(.1,.6,t));q.cenho(0);q.malandro(.75*(1-sm(0,.45,t)));q.ri(Math.max(.2*fi,.92*sm(2.28,2.38,t)*(1-sm(2.6,2.63,t))));q.boc(k,t);
  const ins=sm(.05,1.1,t)*(1-sm(1.5,2.7,t));q.tor.position.y=.075*ins;q.tor.scale.x=q.tor.scale.z=1+.06*ins;q.cab.position.y=1.02-.03*ins;
  q.hd.rotation.x+=.05*sm(.05,.4,t)*(1-sm(.5,1,t))+.07*fi;q.hd.rotation.z=.07*Math.sin(t*1.5)*k+.004*Math.sin(t*44)*p;q.hd.scale.y*=1+.035*p+.006*Math.sin(t*31)*p-.05*Math.sin(cl((t-2.75)/.3)*PI);q.hd.scale.x=1-.02*p+.03*Math.sin(cl((t-2.75)/.3)*PI);
  ar.forEach(([b,a,u,r])=>{const w=((t*1.15+u)%1),v=sm(.1,.4,t)*(1-sm(1.15,1.45,t));b.visible=v>.01;const R0=.07+r*(1-w)**1.4,an=a+w*.9,sq=1.15;b.position.set(Math.cos(an)*R0,2.13+Math.sin(an)*R0*sq,mix(.98,.6,w));b.material.rotation=Math.atan2(Math.sin(an)*sq,Math.cos(an));b.material.opacity=.85*v*sm(0,.3,w)*(1-sm(.8,1,w));b.scale.set(mix(.17,.06,w),mix(.016,.01,w),1)});
  /* ondas verde-água saem da boca e passam pela lente */
  ond.forEach((o,i)=>{const u=cl((t-1.15-i*.36)/.95);o.visible=u>0&&u<1;o.position.set(0,mix(2.1,2.25,u),mix(.55,.98,u));o.scale.set(mix(.13,.36,u),mix(.17,.42,u),.5);o.material.opacity=.7*sm(0,.2,u)*(1-sm(.4,1,u))});lu.scale.setScalar(5.2+.8*k);g1(cl((t-2.5)/.95));g2(cl((t-2.56)/1.2))}});

/* 5. Sentiu? */
cena(5.95,6.65,S=>{semente(105);S.est('#12b3a6');raios(S,'#d8fff6',.14);const q=heroi(S.s);
 S.cam([[0,[.85,2.3,1.5],[.02,2.34,0]],[1,[.7,2.32,1.28],[.03,2.34,.05]]],{rola:t=>-.12+.05*sm(0,.5,t)});
 return t=>{const e=mola(t,-.08,.4),s=mola(t,.12,.3);q.vive(t+.4);q.pal(0);q.boca('sorri');q.olha(mix(-.2,.35,sm(.02,.1,t)),0);q.cenho(0);q.malandro(.3+.7*s);q.boc(0,t);q.g.position.set(-.35*(1-e),-.1*(1-e),0);q.hd.rotation.y=.2*e;q.hd.rotation.z=.1-.2*e;q.hd.rotation.x+=.06*Math.sin(cl((t-.3)/.3)*PI);q.hd.scale.y*=1+.05*Math.sin(cl((t-.1)/.25)*PI)}});

/* 6. a parede de gente: metade boceja junto */
cena(6.65,9.85,S=>{semente(106);S.est('#ffb51f',{cor2:'#d85a10',raio:6});const G=gr(S.s),F=[[-.98,0,0,3],[0,0,0,1],[.98,0,0,9],[-1.35,.86,-.7,4],[-.45,.86,-.7,5],[.45,.86,-.7,8],[1.35,.86,-.7,2],[-1,1.74,-1.4,6],[0,1.74,-1.4,0],[1,1.74,-1.4,7]].map(([x,y,z,i],n)=>{const q=fixa(tipo(G,i,{x,y,z}));return{q,x,y,n,i}});
 const B={8:.95,4:1.22,5:1.5,9:1.78,3:2.05},V0=Object.entries(B).map(([n,a])=>[+n,a]);
 S.cam([[0,[.25,3.0,3.3],[0,3.0,-.7]],[.3,[.1,3.05,3.95],[0,3.05,-.7]],[1,[-.15,3.05,3.75],[0,3.05,-.7]]],{rola:t=>.02*Math.sin(t*1.3)});
 return t=>{F.forEach(({q,x,y,n})=>{const e=mola(t,-.2+.03*n,.5),a=B[n],s=n*1.7;q.vive(t+n*.3);q.boca(n%3?'sorri':'reta');let k=0;if(a)k=sm(a,a+.55,t)*(1-sm(a+1.45,a+1.9,t));
   /* quem não boceja olha para o último que começou */
   let al=null;for(const[m,b]of V0)if(t>b+.12)al=F[m];const as=a?0:sm(1.05,1.25,t);let ox=.25*Math.sin(t*1.1+s),oy=0;if(as&&al){const d=al.x-x;ox=mix(ox,cl(d*1.3,-1,1),as);oy=cl((al.y-y)*.7,-.7,.7)*as}
   q.olha(a&&t>a-.1?0:ox,oy);q.susto(as*(.7+.15*Math.sin(t*5+s)));q.boc(k,t);
   q.g.position.y=y-.35*(1-e)+.02*Math.sin(t*3+s)+.09*k;q.hd.rotation.y=as*ox*.38;q.hd.rotation.z=.05*Math.sin(t*2+s)+.06*k*Math.sin(s);q.tor.position.y=.04*k})}});
hud(-.5,1.65,'VOCÊ VAI',{y:-90,s:190,cor:'#fff'});hud(-.5,1.65,'BOCEJAR?',{y:75,s:190,cor:AM});
hud(1.75,2.9,'FASE 1: OLHA!',{y:-90,s:190,cor:AM});
hud(7.6,9.85,'CERCA DE',{y:-90,s:190,cor:'#fff'});hud(7.6,9.85,'METADE',{y:75,s:190,cor:AM});

/* 7. o mistério atrás da cortina */
const pano=(p,lado,w=2.6,h=7)=>{const nx=110,ny=14,g=grade(nx,ny,lado<0?1:0),m=macio('#a8202c',.62,{side:2},.35,'#ff6a50'),q=add(p,g,m);q.frustumCulled=false;const f=new T.Color;return(ab,t,on=0)=>{const L=w*(1-ab*.62);for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const u=i/nx,v=j/ny,ap=1+.0*v,a=.1+.09*ab,fo=u*w*8.2,sw=(.03+on*.12)*Math.sin(t*2.2+v*3+u*4)*v;const x=lado*(w-L*(1-u)*ap)+lado*0;/* u=0 na beira do meio */const X=lado*(w-(1-u)*L)+sw*(1-u);g.p(i,j,X,h*(1-v),Math.sin(fo+Math.sin(v*2+u*3)*.35)*a+.05*Math.sin(fo*2.3)*a+sw)}g.ok()}};
cena(9.85,13.15,S=>{semente(107);S.est('#1a1030',{cor2:'#08040f',sol:'#ffe2c4',si:2,hc:'#9a8af0',hg:'#5a2030',hi:.9,d:[-20,40,60],raio:5,x:1.05,po:0});const p=S.s,A=gr(p,0,0,-1.6);
 const h0=add(A,new T.CircleGeometry(2.6,56),LUZ('#ffb060',{map:pin(256,256,x=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#fff6d8');g.addColorStop(.5,'#ffd08a');g.addColorStop(1,'#d8661c');x.fillStyle=g;x.fillRect(0,0,256,256)})}),0,3.35,-1.6),h=brilho(A,0,3.6,-1.3,5,'#ffb060',.5);
 const be=bebe(A,{x:.36,y:4.12,z:-.8,s:.9,ry:2.45}),pa=[-1,1].map(s=>{const g=gr(A,0,-1.2,0);return pano(g,s,2.6,8.4)});
 /* sanefa com franja dourada */
 const ve=macio('#b8242f',.62,{},.3,'#ff6a50'),ou=M('#f2b632',.35,.5);for(let i=-3;i<=3;i++){add(A,bo(.52,28,20),ve,i*.8,5.15,.3,{s:[1,.85,.4]});add(A,ro(.5,.045,PI,30),ou,i*.8,5.13,.42,{rz:PI,s:[1,.88,1]})}
 const q=heroi(p,{y:.02,z:.1}),d=comMao(q,0,.23),b=comMao(q,1,.23),co=gr(p,.66,0,.62),cor=add(co,cy(.026,.026,4,12),ou,0,4,0),bl=add(co,bo(.06,18,14),ou,0,0,0),fr=add(co,con(.075,.2,18),ou,0,0,0);
 S.cam([[0,[.25,2.6,3.1],[0,2.68,-.5]],[.4,[.1,2.6,2.85],[0,2.68,-.5]],[1,[-.06,2.6,2.6],[0,2.66,-.5]]],{rola:t=>treme(t,2.86,.035)});
 return t=>{const fe=sm(2.7,2.88,t),ab=(.5+.14*mola(t,.0,.6)+.03*Math.sin(t*2.4))*(1-fe)-.03*fe;pa.forEach(f=>f(ab,t,Math.sin(fe*PI)+.7*Math.exp(-Math.max(0,t-2.88)*5)*(t>2.88?1:0)));
  be.vive(t*2.2);be.boc(0,t);be.sil(1);be.g.position.x+=.12*Math.sin(t*2.1);be.g.position.y+=.05*Math.abs(Math.sin(t*3.4));be.g.rotation.z+=.2*Math.sin(t*2.7);be.g.scale.setScalar(.9*(1+.03*Math.sin(t*5)));h.material.opacity=(.5+.1*Math.sin(t*3))*(1-fe);
  const vi=sm(0,.12,t)*(1-sm(.75,.92,t)),e=mola(t,.8,.45),g=sm(2.4,2.52,t)*(1-sm(2.95,3.05,t)),px=.12*sm(2.42,2.58,t),pu=sm(2.6,2.72,t),y0=1.98+px-.46*pu+.06*mola(t,2.76,.4);
  q.vive(t+.5);q.pal(0);q.boca('sorri');q.olha(mix(0,.4,vi)+.7*g,.7*vi);q.cenho(0);q.malandro(.85*sm(.8,1,t));q.susto(.45*vi);q.boc(0,t);
  q.hd.rotation.y=.7*vi+.12*g;q.hd.rotation.x+=-.22*vi+.05*Math.sin(t*2.2)+.1*pu*(1-sm(2.85,3.05,t));q.hd.rotation.z=-.08*e+.03*Math.sin(t*1.9);q.g.position.x=-.1;q.g.position.y=.02-.06*Math.sin(cl((t-.7)/.25)*PI)-.07*Math.sin(cl((t-2.58)/.35)*PI);
  d.pose([0,1,1,1],.2,1);d.vai(mix(-.5,-.07,e),mix(1.3,1.98,e)+.012*Math.sin(t*9),mix(.3,.6,e),[0,PI+.35,0],[-1,-.8,.2]);
  /* a outra mão segura a corda e puxa em 'nasceu' */
  b.pose([1,1,1,1],.1,1);b.vai(.64,y0,.42,[0,PI-.5,0],[1,-.8,-.1]);co.position.set(.555,y0+q.g.position.y,.53);cor.position.y=2.1;bl.position.y=-.02;fr.position.y=-.12}});
hud(11,13.1,'QUEM É?',{y:-90,s:190,cor:AM});
}
