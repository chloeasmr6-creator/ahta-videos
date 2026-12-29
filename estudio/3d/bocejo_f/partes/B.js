/* ================= PARTE B: 9.4 a 19.75, fases 2 e 3 ================= */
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
/* mão esquerda apontando para a lente, polegar em cima: (vira para o lado, levanta) */
const aponta=(ry,rx)=>new T.Quaternion().setFromEuler(new T.Euler(rx,ry,0,'YXZ')).multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,-1,0),V(0,0,1),V(-1,0,0))));
const letra=(p,ch,h,cor,lado,n=9,esp=.022)=>{const F='300px Archivo',c0=document.createElement('canvas').getContext('2d');c0.font=F;const w=c0.measureText(ch).width+50,H=350,mk=(bd,c)=>pin(w,H,x=>{x.font=F;x.textAlign='center';x.lineJoin='round';if(bd){x.lineWidth=bd;x.strokeStyle=c;x.strokeText(ch,w/2,290)}x.fillStyle=c;x.fillText(ch,w/2,290)}),g=gr(p),k=h/215,G=new T.PlaneGeometry(w*k,H*k),a=LUZ('#fff',{map:mk(30,lado),alphaTest:.5,side:2,toneMapped:false}),b=LUZ('#fff',{map:mk(0,cor),alphaTest:.5,toneMapped:false});for(let i=0;i<n;i++)add(g,G,a,0,-.01*h,-i*esp*h);add(g,G,b,0,-.01*h,.02*h);g.w=(w-50)*k;return g};
const bate=(t,a,f=17,d=7)=>t<a?0:Math.exp(-(t-a)*d)*Math.sin((t-a)*f),arco=(t,a,d)=>Math.sin(cl((t-a)/d)*PI);
/* a turma: 3 na frente, 4 no meio, 3 atrás. Sempre os mesmos lugares nas três cenas */
const LUG=[[-.98,0,0,3],[0,0,0,1],[.98,0,0,9],[-1.38,.76,-.7,4],[-.46,.76,-.7,5],[.46,.76,-.7,8],[1.38,.76,-.7,2],[-.98,1.5,-1.4,6],[0,1.5,-1.4,7],[.98,1.5,-1.4,10]];
const turma=(p,fora=[])=>LUG.map(([x,y,z,i],n)=>fora.includes(n)?null:{q:fixa(tipo(p,i,{x,y,z,...(i==10?{pele:'#8d5a3b',cab:'#1a1210',corte:'cachos',roupa:'#ff7a3c'}:{})})),x,y,z,n,s:n*1.7}).filter(Boolean);
/* placar que cai, bate e balança: devolve o impacto 0..1 */
const cai=(t,d=.13)=>t<d?1-(t/d)**2:Math.abs(Math.sin((t-d)*15))*.07*Math.exp(-(t-d)*8),imp=(t,d=.13)=>t<d?0:Math.exp(-(t-d)*7);

/* ---------- 1. FASE 2: a turma brota de baixo e empurra o placar para cima ---------- */
cena(9.4,11.3,S=>{semente(201);S.est('#22b8d6',{cor2:'#0b5f9c',raio:6});raios(S,'#e0fbff',.13,-7,3);const F=turma(S.s),L=placar(S.s,0,3,.9,.6);L.g.traverse(o=>o.castShadow=false);
 const A=[.5,.42,.56,.72,.62,.66,.76,.88,.82,.92],lv=brilho(S.s,-.54,3,1.1,.01,FC6[1],.5);
 S.cam([[0,[.12,3.05,4.0],[0,2.98,0]],[.2,[.08,3.02,4.2],[0,2.95,0]],[.5,[0,2.98,4.62],[0,2.92,0]],[1,[-.12,2.96,4.25],[0,2.92,0]]],{rola:t=>treme(t,.13,.05)+treme(t,.3,.02)+.012*Math.sin(t*1.6)});
 return t=>{const im=imp(t),k=cl((t-.27)/.16),up=.45*mola(t,.55,.32)+.4*mola(t,.76,.32)+.34*mola(t,.98,.32),s=mix(.57,.5,sm(.55,1.1,t));
  L.g.position.y=3.02+cai(t)*3+up;L.g.position.x=.02*Math.sin(t*40)*im;L.g.rotation.z=.07*bate(t,.13,20,6)+.05*bate(t,.55,18,5)-.05*bate(t,.76,18,5);L.g.scale.set(s*(1+.09*im),s*(1-.18*im),s);L.f(t>.27?2:1,t,k);lv.position.set(-.9*s,L.g.position.y,1.1);lv.scale.setScalar(.01+1.6*k*Math.exp(-Math.max(0,t-.4)*5));
  F.forEach(({q,x,y,n,s})=>{const a=A[n]-.12,u=cl((t-a)/.46),ch=a+.46,h=arco(t,1.4+.025*(n%4),.3),l=bate(t,ch,20,8)+.9*bate(t,1.7+.025*(n%4),20,8);
   q.vive(t+n*.3);q.pal(0);q.boca(t>1.38+.02*n||u<1?'aberta':'sorri');q.olha(mix(0,.3*Math.sin(t*2+s),sm(ch,ch+.2,t)*(1-sm(1.3,1.4,t))),mix(.7,0,sm(ch-.1,ch+.1,t)));q.cenho(-.15);q.boc(0,t);
   q.g.position.y=y-3.4*(1-u)**2+.42*Math.sin(u*PI)*(u>.3?1:u/.3)+.2*h;q.g.scale.set(1+.07*l-.05*h,1-.1*l+.06*h+.1*arco(t,a,.3),1+.07*l);q.hd.rotation.z=.05*Math.sin(t*3+s)+.1*Math.sin(s)*(1-u)+.07*Math.sin(s*3)*h;q.hd.rotation.x+=-.08*h+.1*l;
   const w=sm(1.34,1.48,t);for(const i of[0,1])q.braco(i,mix(.14+.5*(1-u),2.3+.16*Math.sin(t*20+s+i),n==7&&!i||n==9&&i?w:0),0,.18)})}});
hud(9.55,11.25,'FASE 2',{y:-90,s:190,cor:AM});

/* ---------- 2. A ONDA: um boceja, o vizinho vê, pega... e de repente são todos ---------- */
cena(11.3,13.9,S=>{semente(202);S.est('#1f9be8',{cor2:'#123a9e',raio:6,si:2.7});const ra=raios(S,'#d8f0ff',.0001,-7,3),rm=ra.children.map(o=>o.material),F=turma(S.s),lu=brilho(S.s,0,3.2,-2.6,9,'#9fe4ff',.3);
 /* início do bocejo de cada um */
 const A=[-.1,.3,.7,.92,.98,.9,.86,1.2,1.1,1.05];
 S.cam([[0,[-1.08,2.25,1.62],[-.95,2.26,0]],[.15,[-.96,2.24,1.46],[-.96,2.26,0]],[.235,[-.06,2.25,1.52],[-.02,2.26,0]],[.32,[.02,2.25,1.44],[.0,2.26,0]],[.405,[.9,2.27,1.52],[.93,2.28,0]],[.475,[.98,2.28,1.5],[.95,2.3,0]],[.66,[.08,2.86,3.75],[.02,2.86,-.5]],[1,[0,2.8,2.75],[0,2.8,-.5]]],{rola:t=>.05*Math.sin(t*2.2)*(1-sm(1.3,1.7,t))+treme(t,1.82,.02)});
 return t=>{const T0=1.68,todos=sm(T0,T0+.36,t),pausa=sm(1.4,1.62,t);rm.forEach(m=>m.opacity=.0001+.15*todos);lu.material.opacity=.3+.12*todos;
  F.forEach(({q,x,y,n,s})=>{const a=A[n],f=sm(a,a+.42,t),k0=f*mix(1,.3,pausa*(n<3?1:.85)),at=.03*Math.sin(s*2),k=Math.max(k0*(1-todos),mix(k0,1,sm(T0+at,T0+.36+at,t))),ant=arco(t,T0-.2,.3),ve=n<3&&n>0?sm(A[n-1]+.05,A[n-1]+.2,t)*(1-sm(a+.1,a+.3,t)):0,lad=n>2?sm(.3,.5,t)*(1-sm(a,a+.2,t)):0;
   const tr=sm(.85,1,k)*Math.sin(t*33+s);
   q.vive(t+n*.3+1);q.pal(0);q.boca('reta');q.olha(-.95*ve+cl(-x*.8,-1,1)*lad*.8,-.1*ve-.7*lad);q.cenho(0);q.susto(.55*ve*(1-sm(a,a+.12,t)));q.boc(k,t);
   q.g.position.y=y-.05*ant+.07*k;q.g.scale.set(1+.03*ant,1-.03*ant+.02*k,1);q.tor.position.y=.05*k;
   q.hd.rotation.y=-.32*ve+(-x*.09)*lad;q.hd.rotation.z=.06*Math.sin(s*2.3)*k+.05*Math.sin(t*1.7+s)-.05*ve+.006*tr;q.hd.rotation.x+=.05*ant+(n>2?.06:0)+(n>6?.05:0);q.hd.scale.y*=1+.02*k+.004*tr;
   for(const i of[0,1])q.braco(i,mix(.14,2.35+.06*Math.sin(t*3+i),n==7&&!i||n==9&&i?todos:0),0,.18)});}});

/* ---------- 3. AINDA AÍ? ele se enfia no meio e cola o rosto na tela ---------- */
cena(13.9,15.1,S=>{semente(203);S.est('#ffb21e',{cor2:'#e8590c',raio:6});raios(S,'#fff6c8',.16,-7,2.6);const F=turma(S.s,[1,8]),q=heroi(S.s,{z:1.3});
 S.cam([[0,[.1,2.4,3.3],[0,2.36,1.3]],[.3,[.05,2.36,3.05],[0,2.33,1.3]],[1,[-.04,2.34,2.86],[.02,2.32,1.3]]],{rola:t=>.03*Math.sin(t*2.4)+treme(t,.1,.03)+treme(t,.84,.03)});
 return t=>{const e=mola(t,-.05,.42),sq=bate(t,.14,18,7),r1=vai(t,.12,.46,.1),r2=sm(.98,1.1,t),de=sm(.4,.54,t),in2=sm(.62,.8,t),ha=Math.abs(Math.sin(t*15)),to=arco(t,.78,.2),nos=sm(.76,.86,t);
  F.forEach(({q:p,x,y,n,s})=>{const l=x<0?-1:1,emp=mola(t,.0,.4)*(n<3?1:.45),k=1-sm(.12+.05*(n%4),.55+.05*(n%4),t);p.vive(t+n*.3+1);p.pal(.35*(1-nos));p.boca(n%2?'reta':'sorri');p.olha(-l*.9*sm(.3,.5,t)*(1-nos),-.3*(1-nos));p.susto(.8*nos);p.cenho(0);p.boc(k,t);p.g.position.x=x+l*.2*emp;p.g.position.y=y+.02*Math.sin(t*4+s);p.quad.rotation.z=-l*.1*emp-l*.05*bate(t,.05,14,5);p.hd.rotation.z=-l*.08*emp+.04*Math.sin(t*2+s);p.hd.rotation.y=-l*.3*sm(.3,.5,t)*(1-nos)});
  q.vive(t+.6);q.pal(0);q.boca('sorri');q.olha(-.5*nos,0);q.cenho(0);q.segura(0,t);q.malandro(de*(1-.5*r2));q.susto(0);q.ri(Math.max(r1,.75*r2));q.boc(0,t);
  q.g.position.y=-1.5*(1-e)+.03*ha*(r1+r2);q.g.position.x=.05*Math.sin(t*26)*(1-sm(0,.3,t));q.g.position.z=1.3+.13*mola(t,.74,.3);q.quad.rotation.z=.09*(1-e);
  q.hd.rotation.x+=.04-.05*ha*r1+.1*sq+.05*to;q.hd.rotation.z=.12*(1-e)+.12*de-.22*mola(t,.74,.34)+.03*Math.sin(t*3);q.hd.rotation.y=-.1*de;q.hd.scale.y*=1-.08*sq+.12*(1-sm(0,.16,t));q.hd.scale.x=1+.06*sq-.06*(1-sm(0,.16,t));}});

/* ---------- 4. FASE 3: placar roxo, dedo na têmpora ---------- */
cena(15.1,16.3,S=>{semente(204);S.est('#8a3df0',{cor2:'#3a108c'});raios(S,'#e6ccff',.14,-7,2.6);const q=heroi(S.s,{z:1}),h=comMao(q,1,.25),L=placar(S.s,0,3.5,.2,.55);L.g.traverse(o=>o.castShadow=false);
 S.cam([[0,[.12,2.56,3.75],[0,2.56,.4]],[.4,[.06,2.54,3.55],[0,2.54,.4]],[1,[-.02,2.5,3.35],[0,2.53,.4]]],{rola:t=>treme(t,.13,.05)+treme(t,.37,.02)});
 return t=>{const im=imp(t),k=cl((t-.34)/.15),e=mola(t,.42,.36),ol=sm(.4,.52,t);L.g.position.y=3.69+cai(t)*2.4;L.g.rotation.z=.06*bate(t,.13,20,6);L.g.scale.set(.55*(1+.09*im),.55*(1-.18*im),.55);L.f(t>.34?3:2,t,k);
  q.vive(t+.4);q.pal(0);q.boca('sorri');q.olha(-.5*sm(.5,.7,t),mix(1,0,ol));q.cenho(0);q.malandro(.9*sm(.46,.7,t));q.susto(.8*(1-sm(.3,.5,t)));q.boc(0,t);
  const tp=Math.max(arco(t,.66,.14),arco(t,.86,.14));q.g.position.y=.05-.12*im+.02*Math.sin(t*5);q.hd.rotation.x+=-.1*(1-ol)+.1*im;q.hd.rotation.z=-.1*e-.04*tp+.02*Math.sin(t*4);q.hd.rotation.y=.06*e;q.hd.scale.y*=1-.1*im;q.hd.scale.x=1+.06*im;
  h.pose([.05,1,1,1],.1,.9);h.vai(mix(.6,.63,e)-.03*tp,mix(1.2,1.98,e)+.03*tp,mix(.4,.5,e),[0,PI-.4,-.62],[1,-.8,0],1,1)}});
hud(15.2,16.25,'FASE 3',{y:-90,s:190,cor:AM});

/* ---------- 5. NÃO PENSA: assobia, olha para cima... e o pensamento boceja ---------- */
const nota=(p,cor)=>{const g=gr(p),m=emis(cor,.35);add(g,bo(.05,18,14),m,0,0,0,{s:[1.15,.85,.8],rz:.3});add(g,cap(.012,.17,6,10),m,.048,.1,0);add(g,cap(.018,.06,6,10),m,.082,.165,0,{rz:.95});g.children.forEach(c=>c.castShadow=false);return g};
/* a letra O viva: beiço, dentes, língua, campainha e dois olhinhos apertados. raio de fora .205 */
const oVivo=p=>{const g=gr(p),lab=M('#ff3d6e',.28,0,{emissive:'#ff2f63',emissiveIntensity:.22});lab.userData.f=1;const la=add(g,ro(.164,.041,PI*2,72),lab),fu=add(g,new T.CircleGeometry(.167,56),LUZ('#ffffff',{map:pin(256,256,x=>{const a=x.createRadialGradient(128,120,14,128,128,128);a.addColorStop(0,'#1d020b');a.addColorStop(.45,'#4d0719');a.addColorStop(1,'#a81c3c');x.fillStyle=a;x.fillRect(0,0,256,256)})}),0,0,-.03),br=add(g,new T.CircleGeometry(.167,40),LUZ('#ffffff',{transparent:true}),0,0,.012);
 const li=add(g,bo(1,40,30),M('#ff8494',.4,0,{emissive:'#e8445f',emissiveIntensity:.3})),su=add(g,cap(.004,.07,6,10),LUZ('#d8405c'),0,0,0),de=gr(g);for(let i=0;i<6;i++){const a=(i-2.5)*.27;add(de,bx(.0375,.05,.026,.011),M('#fffaf0',.22,0,{emissive:'#fff0e0',emissiveIntensity:.25}),Math.sin(a)*.126,Math.cos(a)*.126,0,{rz:-a})}
 const uv=gr(g,0,.075,-.012);add(uv,cap(.0085,.03,6,12),M('#ff5f7c',.4,0,{emissive:'#c02848',emissiveIntensity:.35}),0,-.012,0);add(uv,bo(.0125,14,12),uv.children[0].material,0,-.035,0);
 const br1=add(g,cap(.008,.05,6,10),LUZ('#ffd3de'),-.122,.108,.043,{rz:-.75}),ol=[-1,1].map(s=>{const e=gr(g,s*.088,.2,.012);add(e,bo(.062,28,22),lab,0,0,0,{s:[1,.95,.8]});const a=gr(e,0,.006,.05);add(a,new T.TorusGeometry(.034,.0072,10,28,PI*.9),M('#5a0a22',.6),0,-.016,0,{rz:PI*.05});add(e,cap(.0085,.045,6,10),M('#7a1030',.6),s*.004,.075,.03,{rz:PI/2-s*.45});return e});
 for(const o of g.children)o.traverse(c=>c.castShadow=false);
 return{g,f(v,t){/* v 0 = letra O, 1 = bocejo no auge */const ay=mix(1,1.26,v)+.025*Math.sin(t*9)*v;la.scale.set(1,ay,1);fu.scale.set(1,ay,1);br.scale.set(1,ay,1);br.material.opacity=1-sm(0,.2,v);br.visible=v<.2;const o=sm(.08,.5,v);li.scale.set(.112*o+1e-4,.062*o+1e-4,.03);li.position.set(0,-.105*ay+.005*Math.sin(t*6),-.004);su.position.set(0,-.1*ay,.0265);su.rotation.z=PI/2*0;su.scale.setScalar(o*.8+1e-4);de.scale.set(o+1e-4,(o+1e-4)*1,1);de.position.y=.126*(ay-1);uv.scale.setScalar(o+1e-4);uv.position.y=.07*ay;uv.rotation.z=.14*Math.sin(t*19)*v;ol.forEach((e,i)=>{e.scale.setScalar(mola(v,.15,.5)+1e-4);e.position.y=.2*ay+.0;e.rotation.z=(i?-1:1)*.12*v});br1.position.y=.108*ay}}};
cena(16.3,18.9,S=>{semente(205);S.est('#5b2fd0',{cor2:'#1a0b5c',po:0,si:2.5,hc:'#b8a8ff',hg:'#5a3070',hi:.95});const p=S.s,lz=brilho(p,0,2.5,-2.5,7,'#a47dff',.5);raios(S,'#cbb4ff',.07,-7,2.6);
 const q=heroi(p),su=add(q.rosto,tor([[0,-.036],[.02,-.031],[.033,-.012],[.032,.006],[.02,.032],[.008,.058],[0,.07]],20),M('#9fdcff',.04,.05,{transparent:true,opacity:.92,emissive:'#6fc0f5',emissiveIntensity:.4})),NT=[0,1,2,3].map(i=>nota(p,['#ffd23e','#7ff0e0','#ff9ad0','#ffffff'][i]));
 su.castShadow=false;
 /* nuvem do pensamento */
 const nb=gr(p),br=M('#ffffff',.75,0,{emissive:'#d8d0ff',emissiveIntensity:.3});br.userData.f=1;const G=bo(1,36,26),N=[[0,0,.62,.5],[-.52,.06,.42,.4],[.52,.06,.44,.42],[-.84,-.05,.3,.29],[.84,-.05,.32,.3],[-.3,.32,.38,.34],[.24,.35,.42,.34],[-.33,-.27,.4,.3],[.3,-.27,.42,.3],[.66,.3,.28,.25],[-.68,.27,.28,.25]].map(([x,y,a,b],i)=>[add(nb,G,br,x,y,0,{s:[a,b,.16]}),i,a*.94,b,x*.92,y]);N.forEach(o=>o[0].castShadow=false);
 const bol=[[.5,2.86,.1,.04],[.5,2.98,.1,.06]].map(([x,y,z,r])=>{const o=add(p,G,br,x,y,z);o.castShadow=false;return[o,r]});
 const Lt=gr(nb,0,0,.24),le=['B','O','C','E','J'].map(x=>letra(Lt,x,.36,'#ff3d6e','#8a1040',7)),O=oVivo(p),W=le.map(l=>l.w),so=W.reduce((a,b)=>a+b,0),gap=.04,es=1.6/(so+.41+gap*5);
 const an=[0,1].map(()=>add(p,ro(1,.05,PI*2,56),LUZ('#ffffff',{transparent:true,opacity:0,depthWrite:false})));
 S.cam([[0,[.1,2.42,2.05],[0,2.42,0]],[.3,[.0,2.44,1.9],[0,2.45,0]],[.48,[0,2.5,2.1],[0,2.52,0]],[.57,[0,2.66,2.75],[0,2.74,0]],[.78,[0,2.68,2.7],[0,2.78,0]],[1,[0,2.7,2.62],[0,2.76,0]]],{rola:t=>.02*Math.sin(t*2)+treme(t,1.42,.045)+.006*Math.sin(t*46)*sm(1.95,2.5,t)});
 return t=>{const TB=1.38,b=mola(t,TB,.42),pq=mola(t,.92,.4),o=sm(1.72,2.2,t),gz=sm(1.95,2.5,t),ant=arco(t,1.86,.2),nao=vai(t,.5,.95,.12),as=sm(.02,.14,t)*(1-sm(1.0,1.12,t)),me=sm(1.36,1.46,t);
  q.vive(t+.3);q.pal(0);q.boca(as>.3?'o':'reta');const dx=.55*Math.sin(t*5.2)*(1-me);q.olha(mix(dx,.15,me),mix(.85,1,me));q.cenho(mix(.1,-.5,me));q.segura(.18*as+.42*sm(1.02,1.2,t)*(1-me),t);q.malandro(0);q.susto(me*(1-sm(1.95,2.15,t)));q.ri(0);q.boc(.95*sm(1.95,2.4,t),t);
  q.g.position.y=-.1*me-.12*gz-.05*bate(t,TB,16,6);q.hd.rotation.x+=-.09-.05*me+.02*Math.sin(t*9)*as;q.hd.rotation.y=.2*Math.sin((t-.5)*17)*nao;q.hd.rotation.z=.08*Math.sin(t*4.4)*(1-me)-.03*me;q.hd.scale.y*=1-.09*bate(t,TB,18,7);q.hd.scale.x=1+.05*bate(t,TB,18,7);q.tor.position.y=.02*Math.sin(t*9)*as;
  {const v=sm(.35,1.25,t),P=q.sf(.36,mix(.24,-.12,v),.012);su.visible=v>.01&&v<.99;su.position.set(...P);su.rotation.set(-.1,.75,.1,'YXZ');su.scale.setScalar(1.15*sm(0,.15,v)*(1-sm(.9,1,v))+.001)}
  NT.forEach((g,i)=>{const w=(t-.06-i*.27)/.8,u=cl(w);g.visible=w>0&&w<1&&t<1.3;const l=i%2?1:-1;g.position.set(l*(.1+.44*Math.sin(Math.min(1,u*1.9)*PI/2))+.03*Math.sin(u*9),2.14-.06*Math.sin(cl(u*2)*PI)+.62*u*u,mix(.66,.36,cl(u*1.6)));g.rotation.z=.3*Math.sin(t*9+i);g.scale.setScalar(1.15*sm(0,.5,u)*(1-sm(.8,1,u))+.001)});
  /* bolinhas e nuvem: miudinha tremendo, depois estoura */
  bol.forEach(([m,r],i)=>m.scale.setScalar(r*mola(t,.86+i*.1,.3)*(1-sm(2.3,2.5,t))+1e-4));const pb=(.2*pq*(1-sm(TB-.05,TB,t)*.3)+(b>1?1+(b-1)*.5:b)*.86)*(1+.03*Math.sin(t*11)*(1-b)),px=1+.09*bate(t,TB,20,6);nb.scale.set(pb*px+1e-4,pb/px+1e-4,pb+1e-4);nb.position.set(mix(.4,0,sm(TB-.02,TB+.12,t))+.012*Math.sin(t*50)*pq*(1-me),mix(3.17,3.52,cl(b))+.02*Math.sin(t*2.6),-.12);nb.rotation.z=.03*Math.sin(t*2)+.05*bate(t,TB,15,5);
  N.forEach(([m,i,a,c,x,y])=>{const w=1+.05*Math.sin(t*2.6+i*1.7);m.scale.set(a*w,c*w,.16);m.position.x=x});
  Lt.visible=t>TB-.02;let x=-.8;le.forEach((l,i)=>{const w=W[i]*es,c=x+w/2,pp=mola(t,TB+.02+i*.045,.32),f=sm(1.92+(4-i)*.03,2.3+(4-i)*.03,t);l.position.set(c-.9*f*(.4+i*.12),.02*Math.sin(t*6+i)+.1*arco(t,TB+.02+i*.045,.2)-1.5*f*f+.35*Math.sin(f*PI),.0);l.scale.setScalar(es*pp*(1-.6*f)+1e-4);l.visible=f<.98;l.rotation.z=.05*Math.sin(t*5+i)+(.3+i*.15)*f*3-.12*ant;x+=w+gap*es});
  nb.updateMatrixWorld();const sl=Lt.localToWorld(V(x+.205*es,0,.0)),pO=mola(t,TB+.25,.34),zc=1.05,al=V(0,2.62,zc),kO=nb.scale.x*es;O.g.visible=t>TB+.24;O.g.position.copy(sl).lerp(al,gz);O.g.scale.setScalar(mix(kO*pO*(1+.12*o)*(1-.16*ant),2.8+.05*Math.sin(t*12),gz**1.6)+1e-4);O.g.rotation.z=-.1*o*(1-gz)+.03*Math.sin(t*7)*gz;O.f(o,t);
  an.forEach((r,i)=>{const u=cl((t-TB-i*.07)/.4);r.visible=u>0&&u<1;r.position.set(0,3.5,.1);r.scale.setScalar(.3+u*1.7);r.material.opacity=.6*(1-u)});lz.scale.setScalar(7+1.5*me)}});
hud(16.4,17.5,'NÃO PENSA!',{y:-90,s:190,cor:AM});

/* ---------- 6. PENSOU! gargalha e aponta para a lente ---------- */
cena(18.9,19.75,S=>{semente(206);S.est('#f0369a',{cor2:'#8a1080'});raios(S,'#ffd0f0',.17,-7,2.4);const q=heroi(S.s),h=comMao(q,1,.25);
 S.cam([[0,[.3,2.36,2.15],[.05,2.38,0]],[.25,[.2,2.4,1.98],[.06,2.42,0]],[1,[.06,2.4,1.84],[.06,2.43,0]]],{rola:t=>.07-.05*t+treme(t,.12,.045)});
 return t=>{const e=mola(t,-.04,.36),ri=sm(.0,.1,t),ha=Math.abs(Math.sin(t*14)),im=bate(t,.1,19,7);q.vive(t+.4);q.pal(0);q.boca('aberta');q.olha(0,0);q.cenho(0);q.malandro(0);q.ri(ri);q.boc(0,t);
  q.g.position.x=-.08*e;q.g.position.y=.05*ha-.05*im;q.tor.rotation.x=.05*ha;q.hd.position.y=.45+.03*ha;q.hd.rotation.x+=.08-.12*ha+.08*im;q.hd.rotation.z=.08*Math.sin(t*7)+.05;q.hd.rotation.y=-.06;q.hd.scale.y*=1-.07*im+.03*ha;q.hd.scale.x=1+.05*im;
  h.pose([0,1,1,1],.1,.9);h.vai(.56,mix(1.5,1.84,e)+.02*ha,mix(.35,.56,e)+.06*arco(t%.28,0,.28),aponta(-.42+.04*Math.sin(t*11),-.3-.06*Math.sin(t*14)),[1,-.6,-.2],1,mix(.9,1.4,e))}});
hud(18.95,19.7,'PENSOU!',{y:-90,s:190,cor:AM});
}
