/* ================= PARTE 2: 13.15 a 24.3 ================= */
{
const quica=(t,a,f=16,d=7)=>t<a?0:Math.exp(-(t-a)*d)*Math.sin((t-a)*f),treme=(S,t,a,k=.05)=>{const e=t<a?0:k*Math.exp(-(t-a)*8);S.s.position.set(Math.sin(t*83)*e,Math.sin(t*97+1)*e,0)};
const PELE='#b8754a',ROUPA='#2f8f86';
/* mão grande de desenho: punho na origem, dedos para +y, costas para +z; lado = lado do polegar.
   f({ind,ded,pol,abre}) 0 esticado, 1 fechado */
const mao=(p,o={})=>{const g=gr(p),L=o.lado||1,pe=M(PELE,.55,0,{emissive:'#8a3a18',emissiveIntensity:.12}),un=M('#f0b893',.35),ru=M(ROUPA,.8),pg=gr(g);
 add(pg,bo(.5,36,28),pe,0,.5,0,{s:[.96,1.04,.52]});add(pg,cap(.24,.3,10,24),pe,0,.06,0);add(pg,bo(.26,24,18),pe,L*.24,.34,-.05,{s:[1,1.25,.8]});
 const D=[0,1,2,3].map(i=>{const x=L*(.34-i*.225),a=gr(pg,x,.84-[.06,0,.03,.12][i],0),l=[.98,1.06,1,.8][i];add(a,bo(.142,20,16),pe);add(a,cap(.132,.26*l,8,20),pe,0,.2*l,0);const b=gr(a,0,.42*l,0);add(b,bo(.132,20,16),pe);add(b,cap(.125,.24*l,8,20),pe,0,.18*l,0);add(b,bo(.085,18,14),un,0,.3*l,.082,{s:[1,1.25,.62],rx:-.18});return{a,b,i}});
 const ta=gr(pg,L*.38,.3,-.04);add(ta,bo(.17,20,16),pe);add(ta,cap(.15,.24,8,20),pe,0,.18,0);const tb=gr(ta,0,.36,0);add(tb,bo(.147,20,16),pe);add(tb,cap(.145,.18,8,20),pe,0,.14,0);const uh=add(tb,bo(.09,18,14),un,L*.05,.24,.09,{s:[1,1.2,.55],rx:-.18});
 if(o.manga){const mL=o.manga;add(g,cy(.4,.46,mL,32),ru,0,-.3-mL/2,0,{s:[1,1,.8]});add(g,ro(.37,.085,PI*2,36),ru,0,-.3,0,{rx:PI/2,s:[1,.8,1]})}
 return{g,pg,D,ta,tb,f({ind=0,ded=0,pol=0,abre=0}={}){D.forEach(d=>{const k=d.i?ded:ind;d.a.rotation.set(-1.45*k,0,-L*(1.5-d.i)*(.05+.13*abre)*(1-k));d.b.rotation.x=-1.75*k});ta.rotation.set(-.15-.5*pol,0,-L*mix(.95,.1,pol));tb.rotation.z=L*mix(.35,.1,pol);tb.rotation.x=-.75*pol}}};
/* troca a mãozinha do herói pela de dedos */
const maoDe=(q,i,s=.27)=>{const m=q.bra[i].m;m.children.forEach(c=>c.visible=false);const h=mao(m,{lado:i?1:-1});h.g.rotation.z=PI;h.g.position.y=.09;h.g.scale.setScalar(s);h.g.scale.x*=-1;h.g.scale.x=Math.abs(h.g.scale.x);return h};
/* letra grossa em 3D: camadas recortadas da fonte */
const letra=(p,ch,h,cor,lado,n=9,esp=.022)=>{const F='300px Archivo',c0=document.createElement('canvas').getContext('2d');c0.font=F;const w=c0.measureText(ch).width+50,H=350,mk=(bd,c)=>pin(w,H,x=>{x.font=F;x.textAlign='center';x.lineJoin='round';if(bd){x.lineWidth=bd;x.strokeStyle=c;x.strokeText(ch,w/2,290)}x.fillStyle=c;x.fillText(ch,w/2,290)}),g=gr(p),k=h/215,G=new T.PlaneGeometry(w*k,H*k),a=LUZ('#fff',{map:mk(30,lado),alphaTest:.5,side:2,toneMapped:false}),b=LUZ('#fff',{map:mk(0,cor),alphaTest:.5,toneMapped:false});for(let i=0;i<n;i++)add(g,G,a,0,-.01*h,-i*esp*h);add(g,G,b,0,-.01*h,.02*h);g.w=(w-50)*k;return g};
/* confete em leque a partir de (x,y,z): função pura do tempo */
const confete=(p,n,o={})=>{const im=new T.InstancedMesh(bx(.17,.26,.02,.005),M('#fff',.6),n),m=new T.Matrix4,q=new T.Quaternion,e=new T.Euler,K=['#ffc42e','#ff4a7a','#3fcf6a','#3fb8ff','#ffffff','#ff8a2a'];im.frustumCulled=false;const B=[];for(let i=0;i<n;i++){im.setColorAt(i,new T.Color(K[i%6]));B.push([rr(-1,1),rr(.35,1.25),rr(-.3,1),rr(0,9),rr(.7,1.5)])}p.add(im);return t=>{im.visible=t>0;B.forEach(([a,b,c,f,s],i)=>{const u=1-Math.exp(-t*3.2);m.compose(V((o.x||0)+a*u*(o.lx||3.4),(o.y||0)+b*u*(o.ly||3.6)-t*t*2.2,(o.z||0)+c*u*(o.lz||2)),q.setFromEuler(e.set(f+t*9,f*2+t*7,f+t*4)),V(s,s,s));im.setMatrixAt(i,m)});im.instanceMatrix.needsUpdate=true}};

/* ---------- 1. escapou? praia, poltrona, óculos escuros ---------- */
cena(13.15,15.15,S=>{semente(201);S.est('#4fd0ee',{cor2:'#1f86d8',po:0,hi:1.05,d:[-30,55,60]});const p=S.s;
 /* sol, mar, areia, palmeira */
 const so=gr(p,-3.6,5.2,-11);add(so,new T.CircleGeometry(1.5,48),LUZ('#fff3b0'));brilho(so,0,0,.1,7,'#ffe08a',.8);
 add(p,bx(60,6,.2,.01),LUZ('#159fc4'),0,-1.55,-10);const on=[0,1,2].map(i=>add(p,bx(60,.07,.05,.01),LUZ(i?'#7fe3ef':'#d8fbff'),0,1.15-i*.45,-9.7));
 add(p,bo(1,48,24),M('#ffdf9a',.95),0,-1.2,-5.5,{s:[14,2.1,3.4]});
 const pal=gr(p,2.35,0,-4.6);tubo(pal,[[.5,0,0],[.25,1.6,0],[-.1,3.1,0],[-.55,4.5,0]],.17,M('#a56a3c',.9),40,12);const fo=gr(pal,-.55,4.5,0);for(let i=0;i<9;i++){const a=i*PI*2/9,k=gr(fo);k.rotation.set(0,a,0);add(k,bo(1,18,12),M(i%2?'#2fae58':'#47c765',.7),1,.02,0,{s:[1.15,.09,.3],rz:-.42})}for(let i=0;i<3;i++)add(fo,bo(.17),M('#7a4526',.7),Math.cos(i*2.1)*.2,-.18,Math.sin(i*2.1)*.2);
 /* poltrona amarela */
 const po=gr(p,0,0,-.5),am=M('#ffb92e',.8),am2=M('#ffd05c',.8);po.rotation.x=-.2;add(po,bx(2.5,2.7,.6,.28),am,0,1.75,-.55);add(po,bx(1.95,2.2,.3,.14),am2,0,1.85,-.28);for(const s of[-1,1]){add(po,cap(.34,1.2,10,26),am,s*1.18,1.0,.3,{rx:PI/2});add(po,bx(.6,1,1.5,.2),am,s*1.18,.5,.3)}for(const s of[-1,1])for(const y of[1.35,2.1])add(po,bo(.06),am,s*.48,y,-.12,{s:[1,1,.5]});
 /* herói */
 const g0=gr(p,0,-.12,-.32),q=bocejador(gente(g0,{roupa:'#ff5a4a'}));q.senta(1);
 const oc=gr(q.hd,0,.34,.1),ou=gr(oc,0,-.26,.4),ar=M('#fff',.3,.05),le=M('#121726',.08,.3);for(const s of[-1,1]){const l=gr(ou,s*.2,0,.0);l.rotation.y=s*.24;add(l,bo(.185,32,22),ar,0,0,-.012,{s:[1.06,.92,.2]});add(l,bo(.17,32,22),le,0,0,.018,{s:[1,.88,.2]});const r=add(l,bx(.045,.17,.004,.001),LUZ('#cfeeff',{transparent:true,opacity:.75}),-.05,.02,.052,{rz:-.5});add(ou,cap(.018,.4,6,10),ar,s*.365,.02,-.19,{rx:PI/2})}add(ou,cap(.022,.07,6,10),ar,0,.03,.03,{rz:PI/2});ou.traverse(o=>o.castShadow=false);
 /* coco com canudo e guarda-solzinho */
 const co=gr(p);co.scale.setScalar(.9);add(co,bo(.3,30,22),M('#7a4526',.85),0,0,0);add(co,ro(.215,.035,PI*2,36),M('#fff8ea',.6),0,.2,0,{rx:PI/2});add(co,cy(.21,.21,.02,30),M('#eafcff',.2),0,.205,0);const ca=gr(co,.08,.2,.02);ca.rotation.z=-.3;for(let i=0;i<7;i++)add(ca,cy(.026,.026,.075,12),M(i%2?'#fff':'#ff4a7a',.4),0,.04+i*.073,0);const gs=gr(co,-.1,.2,0);gs.rotation.z=.4;add(gs,cy(.01,.01,.4,8),M('#f4d9a0'),0,.2,0);for(let i=0;i<8;i++)add(gs,new T.SphereGeometry(.23,6,8,i*PI/4,PI/4,0,PI*.36),M(i%2?'#ff4a7a':'#fff',.7,0,{side:2}),0,.24,0);
 const h=maoDe(q,0,.29);h.f({ind:.5,ded:.55,pol:.3});const h1=maoDe(q,1,.29);
 /* só vão ao ar os primeiros 0,8 s */S.cam([[0,[.16,2.3,1.0],[-.02,2.2,-.7]],[.14,[.08,2.32,.98],[-.02,2.21,-.7]],[.4,[.02,2.34,1.12],[0,2.22,-.6]],[1,[0,2.34,1.1],[0,2.22,-.6]]]);
 return t=>{const ab=mola(t,.2,.34),ant=vai(t,.06,.24,.08),li=.4*mola(t,.4,.34),d1=sm(.2,.35,t),sob=vai(t,.42,.58,.06)+vai(t,.6,.78,.06);
  q.vive(t+2.14);q.boca('sorri');q.olha(mix(-.35,0,sm(.24,.34,t)),0);q.cenho(-.1-.5*sob);q.segura(0,t);q.malandro(ab);q.susto(0);q.ri(0);q.boc(0,t);
  q.tor.rotation.x=mix(-.3,.16,li)-.14*ant+.012*Math.sin(t*3);g0.position.z=-.32+.5*li;g0.position.y=-.12+.05*li-.02*ant;
  q.hd.rotation.x+=.2-.1*li+.12*ant-.16*quica(t,.2,20,7)-.05*sob;q.hd.position.y=.45-.03*ant+.03*sob;q.hd.rotation.z=.07*Math.sin(t*2.2)*(1-li)-.13*ab*(1-li)+.1*li;q.hd.rotation.y=.1*(1-d1)*Math.sin(t*2);
  oc.rotation.x=mix(0,-.86,ab);ou.position.z=.4+.03*ab;ou.position.y=-.26+.05*Math.sin(t*30)*0;
  q.braco(1,mix(2.35,.35,li),mix(-.15,.95,li),mix(2.1,1.5,li),mix(0,-.1,li));h1.f({ind:mix(.25,0,li),ded:mix(.25,.95,li),pol:mix(0,.7,li)});q.bra[1].m.rotation.set(0,0,0);
  q.braco(0,-.06+.03*Math.sin(t*2.5),.75-.35*li,1.25,.25);q.g.updateWorldMatrix(true,true);const v=V(-.02,-.34,.12).applyMatrix4(q.bra[0].m.matrixWorld);co.position.copy(v);co.rotation.set(.1,0,.06*Math.sin(t*4)+.2*quica(t,.2,18,6));
  on.forEach((o,i)=>o.position.y=1.15-i*.45+.05*Math.sin(t*2+i));fo.rotation.z=.06*Math.sin(t*1.7);so.rotation.z=t*.2}});

/* ---------- botões do programa de perguntas ---------- */
const botao=(p,txt,cor,x)=>{const g=gr(p,x,0,0),bs=gr(g),c=gr(g),m=emis(cor,.28,{roughness:.36}),esc=C(cor,'#000',.45);
 add(bs,cy(1.02,1.1,.3,56),M('#ffcf4a',.28,.55),0,-.05,0);add(bs,ro(1.0,.07,PI*2,56),M('#fff0b8',.25,.4),0,.1,0,{rx:PI/2});const lp=[];for(let i=0;i<20;i++){const a=i*PI/10,mm=emis('#fff6cf',.5);lp.push(add(bs,bo(.055,10,8),mm,Math.cos(a)*1.0,.17,Math.sin(a)*1.0))}
 add(c,tor([[0,0],[.86,0],[.88,.06],[.88,.42],[.85,.52],[.77,.585],[.66,.61],[0,.63]],56),m);
 const r=gr(c,0,.66,.1);r.rotation.x=-PI/2;const le=letra(r,txt,.52,'#ffffff','#'+esc.getHexString(),4,.03);
 /* olhos de sapo na borda de trás */
 const ol=[-1,1].map(s=>{const e=gr(c,s*.33,.66,-.56);e.rotation.x=-.62;add(e,bo(.25,28,22),m,0,-.05,-.02);const b=gr(e,0,.05,.05);add(b,bo(.215,28,22),M('#fff',.2));const pu=gr(b);add(pu,bo(.12,20,16),M('#1a0f0a',.12),0,0,.165,{s:[1,1.1,.6]});add(pu,bo(.036,10,8),LUZ('#fff'),.04,.05,.225);const pa=add(e,new T.SphereGeometry(.24,28,14,0,PI*2,0,PI*.5),m,0,.05,.05);return{e,b,pu,pa,s}});
 return{g,c,m,ol,le,lp,aperta(v){c.position.y=-.36*v;c.scale.set(1+.1*v,1-.3*v,1+.1*v)},olha(P,arr=0,fe=0){ol.forEach(o=>{const l=o.b.worldToLocal(P.clone()),d=l.normalize();o.pu.rotation.set(-Math.asin(cl(d.y,-.75,.75))*.9,Math.atan2(d.x,Math.max(.2,d.z))*.8,0,'YXZ');o.b.scale.setScalar(1+.2*arr);o.pa.rotation.x=mix(mix(-.75,-1.25,arr),.9,fe)})},acende(v,t){m.emissiveIntensity=.04+.2*v;lp.forEach((l,i)=>l.material.emissiveIntensity=((i+Math.floor(t*12))%4<2)?1:.12)}}};
const palco=(S,cor,cor2,rc)=>{S.est(cor,{cor2,po:0,chao:0,hi:.9,d:[20,60,50]});raios(S,rc,.16,-9,2.2);const c=gr(S.s,0,1.55,0);c.rotation.x=.72;return c};

/* ---------- 2. SIM ou NÃO: a mão balança ---------- */
cena(15.15,16.95,S=>{semente(202);const p=S.s,c=palco(S,'#8a4dff','#3a1390','#ffd0ff');
 add(c,bx(5.2,.6,3.6,.25),M('#4a1fb0',.4,.1),0,-.5,.1);
 const a=botao(c,'SIM','#0ea84a',-1.08),b=botao(c,'NÃO','#ee1c2e',1.08),m=mao(p,{manga:3.4,lado:1});m.g.scale.setScalar(1.02);
 S.cam([[0,[.25,3.2,6.75],[0,2.2,0]],[1,[-.1,3.1,6.35],[0,2.18,0]]]);
 return t=>{/* balanço que acelera e hesita: esquerda, direita, esquerda, direita */
  const K=[[0,-.2],[.25,-1.05],[.5,-1.05],[.78,1.05],[1.0,1.05],[1.2,-.9],[1.32,-.9],[1.5,1.0],[1.8,1.08]];let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const f=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;return mix(K[i][1],K[i+1][1],sm(K[i][0],K[i+1][0],t))},x=f(t),x1=f(t-.09),vx=(x-x1);
  const pisa=Math.abs(Math.sin(t*9))*.1,su=sm(1.5,1.8,t);m.g.position.set(x,4.3+pisa+.12*Math.abs(vx)+.35*su,.62);m.g.rotation.set(.12-.25*su,0,PI+vx*.38);m.f({ind:.04+.05*Math.sin(t*13),ded:.92,pol:.75});
  const ponta=V(x,2.95+pisa,.9),pa=sm(.9,.1,Math.abs(x+1.08)),pb=sm(.9,.1,Math.abs(x-1.08));p.updateMatrixWorld();
  a.acende(pa,t);b.acende(pb,t+.1);a.aperta(.16*pa*Math.abs(Math.sin(t*9)));b.aperta(.16*pb*Math.abs(Math.sin(t*9)));a.olha(ponta,pa,(t>.62&&t<.72)?1:0);b.olha(ponta,Math.max(pb*.6,su),(t>1.08&&t<1.17)?1:0);
  a.g.rotation.z=.05*Math.sin(t*6)*(1-pa);b.g.rotation.z=.05*Math.sin(t*6+2)*(1-pb)}});
hud(15.25,16.95,'FALTA DE',{y:-90,s:190,cor:'#ffffff'});hud(15.75,16.95,'OXIGÊNIO?',{y:75,s:190,cor:AM});

/* ---------- 3. NÃO! ---------- */
cena(16.95,17.55,S=>{semente(203);const p=S.s,c=palco(S,'#ff8a1f','#d6281e','#fff2a0');
 add(c,bx(5.2,.6,3.6,.25),M('#4a1fb0',.4,.1),0,-.5,.1);const b=botao(c,'NÃO','#ee1c2e',0),m=mao(p,{manga:3.4,lado:1});m.g.scale.setScalar(1.02);
 const L=gr(p,-.03,3.12,2.0),le=['N','Ã','O','!'].map(x=>letra(L,x,.32,'#ffffff','#7a0d18',8)),W=le.reduce((s,l)=>s+l.w+.03,0);let x0=-W/2;le.forEach(l=>{l.x=x0+l.w/2;x0+=l.w+.03});
 const an=[0,1].map(()=>{const r=add(p,ro(1,.07,PI*2,56),LUZ('#fff6cf',{transparent:true,opacity:.9,depthWrite:false}),0,1.95,.2,{rx:-.85});return r}),cf=confete(p,90,{x:0,y:2.1,z:.2}),fl=brilho(p,0,2.1,.4,.01,'#fff2b0',1);
 S.cam([[0,[.1,2.9,4.4],[0,2.34,0]],[.25,[0,2.85,4.2],[0,2.36,0]],[1,[-.12,2.8,3.95],[0,2.38,0]]]);
 const rot=b.le;return t=>{const T0=.13,d=sm(0,T0,t),q=t<T0?0:Math.exp(-(t-T0)*5)*Math.cos((t-T0)*17),ap=t<T0?0:.62+.4*q,k=t-T0;
  m.g.position.set(.02,mix(5.2,2.86,d*d)-.36*ap+.06,1.05);m.g.rotation.set(mix(-.5,.42,d),0,PI+.05);m.g.scale.set(1.02*(1+.16*ap),1.02*(1-.12*ap),1.02);m.f({ind:0,ded:0,pol:0,abre:.4+.9*ap});
  b.aperta(ap);p.updateMatrixWorld();b.olha(V(0,3,3),t<T0?1:1.6,0);b.ol.forEach(o=>{o.e.position.x=o.s*(.33+.42*ap);o.e.position.y=.66+.1*ap;o.e.scale.set(1,1+.35*Math.max(0,ap),1)});b.acende(1,t);
  /* a palavra inteira bate junto com a mão */rot.visible=k<0;const e=k<0?0:1-.16*Math.exp(-k*9)*Math.cos(k*30);L.visible=k>=-.001;L.scale.set(e+1e-4,(k<0?0:2*e-e*e+.0)+1e-4,1);L.rotation.z=.05*Math.exp(-Math.max(0,k)*6)*Math.sin(k*32);le.forEach((l,i)=>{l.position.set(l.x,.015*Math.sin(t*14+i),0);l.rotation.z=.02*Math.sin(t*9+i)});
  an.forEach((r,i)=>{const u=cl((k-i*.06)/.34);r.visible=u>0&&u<1;r.scale.setScalar(.8+u*2.6);r.material.opacity=.9*(1-u)});cf(k);fl.scale.setScalar(k>0?5*Math.exp(-k*9)+.01:.01);treme(S,t,T0,.11)}});

/* ---------- 4. máscara de oxigênio ---------- */
cena(17.55,20.05,S=>{semente(204);S.est('#ff7f96',{cor2:'#c22f6c',po:0,hi:.95});const p=S.s;raios(S,'#fff',.1,-7,2.3);
 const g0=gr(p,.14,0,0),q=bocejador(gente(g0)),hd=q.hd;
 /* máscara: casca de silicone, aro macio, elásticos */
 const mk=gr(hd,0,-.26,.4),vi=VID('#c8f6ff',.24);vi.roughness=.05;vi.userData.f=1;vi.envMapIntensity=1.3;const casca=tor([[.27,0],[.265,.05],[.24,.14],[.195,.21],[.13,.25],[.07,.265],[0,.268]],48);casca.rotateX(PI/2);const cs=add(mk,casca,vi,0,0,0,{s:[1,1.12,1]});cs.renderOrder=5;
 add(mk,ro(.27,.024,PI*2,60),M('#e9fbff',.25,0,{transparent:true,opacity:.85}),0,0,0,{s:[1,1.12,1]});const nev=add(mk,casca.clone(),new T.MeshBasicMaterial({color:'#f2fbff',transparent:true,opacity:0,depthWrite:false}),0,0,.004,{s:[.985,1.1,.985]});nev.renderOrder=6;
 const lz=add(mk,cap(.016,.13,6,10),LUZ('#fff',{transparent:true,opacity:.85}),-.15,.12,.18,{rz:-.5});lz.renderOrder=7;
 const bk=gr(mk,0,-.185,.225);bk.rotation.x=.62;bk.scale.setScalar(.88);add(bk,cy(.075,.09,.13,26),M('#3fb6ff',.35),0,0,.04,{rx:PI/2});add(bk,ro(.085,.018,PI*2,28),M('#fff',.3),0,0,.1);add(bk,bo(.07,20,14),M('#dff8ff',.25),0,0,.105);
 for(const s of[-1,1])tubo(mk,[[s*.265,.06,0],[s*.4,.1,-.09],[s*.505,.14,-.3]],.02,M('#fff',.6),24,8);
 /* cilindro azul com rostinho no mostrador */
 const ci=gr(p,-.6,1.7,-.5),az=M('#1f7dff',.25,.25);ci.rotation.z=.07;add(ci,cap(.4,1.0,14,40),az,0,0,0);add(ci,cy(.405,.405,.13,40),M('#fff',.4),0,-.43,0);add(ci,cy(.13,.17,.16,24),M('#cfd6e2',.25,.7),0,.96,0);add(ci,cy(.09,.09,.2,20),M('#ffc42e',.3,.4),0,1.1,0);placa(ci,'O2',0,.12,.42,.42,{fixa:1,cor:'#fff',borda:'#0c3f96'});
 const mo=gr(ci,0,.72,.36);mo.scale.setScalar(1.05);add(mo,cy(.2,.2,.08,36),M('#ffc42e',.3,.4),0,0,0,{rx:PI/2});add(mo,new T.CircleGeometry(.17,36),LUZ('#fffdf4'),0,0,.045);add(mo,new T.RingGeometry(.1,.155,24,1,-.35,1.1),LUZ('#2fbf5a'),0,0,.048);add(mo,new T.RingGeometry(.1,.155,24,1,.75,2.75),LUZ('#ffd06a'),0,0,.048);const pt=gr(mo,0,0,.055);add(pt,bx(.022,.14,.01,.004),LUZ('#e02b26'),0,.06,0);
 /* mangueira com bolha de ar correndo dentro */
 const A=V(-.74,2.56,-.5),n0=90,cur=()=>{const b=bk.localToWorld(V(0,0,.12));return new T.CatmullRomCurve3([A,V(-.8,2.7,-.2),V(-.74,2.3,.35),V(-.62,1.85,.66),V(b.x-.16,b.y-.2,b.z+.1),b])},mt=M('#d9f7ff',.2,0,{transparent:true,opacity:.8});let tg=add(p,new T.BufferGeometry,mt);tg.frustumCulled=false;
 const tubG=grade(n0,12);tg.geometry=tubG;const bb=[...Array(9)].map((_,i)=>add(p,bo(.045,14,10),emis('#7fe9ff',.7),0,0,0));
 bb.forEach(o=>o.castShadow=false);const bl=[...Array(14)].map((_,i)=>{const o=add(mk,bo(.02+.018*hs(i,2),12,10),M('#fff',.05,0,{transparent:true,opacity:.75,emissive:'#bff4ff',emissiveIntensity:.5}));o.renderOrder=4;return[o,hs(i,5)*6.28,hs(i,6),hs(i,8)]});
 const hg=gr(p),h=mao(hg,{lado:-1,manga:1.6});h.g.rotation.y=PI;hg.scale.setScalar(.27);hg.traverse(o=>o.castShadow=false);q.bra[1].o.visible=false;
 S.cam([[0,[.45,2.32,2.55],[.04,2.24,0]],[.3,[.2,2.34,2.28],[.04,2.27,0]],[.62,[.1,2.36,2.22],[.07,2.29,0]],[1,[.12,2.36,2.2],[.1,2.29,0]]]);
 return t=>{const en=mola(t,.02,.45),j=mola(t,.22,.4),k=sm(1.38,1.95,t)*(1-.04*Math.sin(t*20)*sm(1.9,2,t)),lt=sm(1.3,1.42,t)*(1-sm(1.6,1.75,t)),em=sm(1.72,2.2,t),ins=Math.sin(t*9)*(1-sm(1.2,1.4,t));
  q.vive(t+1.99);q.boca('sorri');q.olha(mix(-.55,0,sm(.15,.35,t))+.35*vai(t,.95,1.35,.1),-.05-.25*vai(t,.95,1.35,.1));q.cenho(-.2);q.segura(0,t);q.malandro(0);q.susto(.75*vai(t,1.12,1.5,.12));q.ri(0);q.boc(k,t);
  q.tor.scale.set(1+.025*ins,q.tor.scale.y*(1+.012*ins),1+.05*ins);hd.rotation.x+=.03*Math.sin(t*4)+.05*(1-en)-.05*k;hd.rotation.z=.07*Math.sin(t*3.1)*(1-k)+.16*(1-en);hd.rotation.y=-.12+.1*Math.sin(t*1.9);g0.position.y=-.35*(1-en);
  /* a casca de borracha estica junto com o queixo */
  mk.position.y=-.26-.055*k;mk.position.z=.4+.015*k;mk.scale.set(1+.05*k+.012*ins,1+.24*k,1+.1*k);mk.rotation.x=.06*k;nev.material.opacity=.3*em;vi.opacity=.24+.1*em;
  const mu=sm(1.5,1.95,t);hg.position.set(.57,mix(1.0,1.86,j)-.1*mu+.02*Math.sin(t*5),.78);hg.rotation.z=1.02+.05*Math.sin(t*6)-.1*quica(t,.5,18,6);h.f({ind:1,ded:1,pol:1});const po1=mola(t,.42,.35);h.ta.rotation.set(-.1-1.25*mu,0,mix(-.2,.45,po1));h.tb.rotation.set(-1.1*(1-po1)-1.2*mu,0,.12);q.braco(0,.12,0,.2);
  pt.rotation.z=mix(1.6,-1.05,mola(t,.4,.6))+.12*Math.sin(t*31);ci.position.y=1.7+.03*Math.abs(Math.sin(t*9))-.5*(1-en);ci.scale.set(.8*(1-.02*ins),.8*(1+.02*ins),.8);
  p.updateMatrixWorld(true);const c=cur(),F=c.computeFrenetFrames(n0),P=c.getPoints(n0);for(let i=0;i<=n0;i++){const u=i/n0,v=(u*3-t*2.6)%1,w=((v%1)+1)%1,r=.05+.03*Math.exp(-((w-.5)**2)/.012)+.006*Math.sin(i*1.4)-.03*sm(.9,1,u);const N=F.normals[i],B=F.binormals[i];for(let s=0;s<=12;s++){const a=s/12*PI*2;tubG.p(i,s,P[i].x+(N.x*Math.cos(a)+B.x*Math.sin(a))*r,P[i].y+(N.y*Math.cos(a)+B.y*Math.sin(a))*r,P[i].z+(N.z*Math.cos(a)+B.z*Math.sin(a))*r)}}tubG.ok();
  bb.forEach((o,i)=>{const u=((i/9+t*.87)%1+1)%1;o.position.copy(c.getPoint(u))});
  bl.forEach(([o,a,f,g])=>{const u=((f+t*1.6)%1),r=.04+.2*u;o.position.set(Math.cos(a)*r*1.1,-.13+Math.sin(a)*r+.1*u,.2-.13*u);o.scale.setScalar(Math.sin(u*PI)*(1-em)+.001)})}});
hud(17.7,19.0,'+ OXIGÊNIO',{y:-90,s:190,cor:'#8ff0ff'});hud(19.1,20.05,'BOCEJOU',{y:-90,s:190,cor:'#ffffff'});hud(19.25,20.05,'IGUAL',{y:75,s:190,cor:AM});

/* ---------- 5. A VIRADA: o vídeo pegou a pessoa ---------- */
cena(20.05,23.1,S=>{semente(205);S.est('#3b2a86',{cor2:'#0c0a2c',po:0,si:2.2,sol:'#ffe2b8',hc:'#8f86ff',hg:'#3a2050',hi:.9,d:[-22,50,46]});const p=S.s;
 const lr=new T.PointLight('#ff5fb0',9,12,1.6);lr.position.set(1.9,2.7,-1.3);p.add(lr);const lb=new T.PointLight('#5fb8ff',9,12,1.6);lb.position.set(-1.9,2.5,-1.3);p.add(lb);
 const luzf=brilho(p,0,2.2,-2.5,7,'#8f6dff',.55),po=[...Array(16)].map((_,i)=>[fumo(p,0,0,0,.03+.05*hs(i,1),'#ffe9b8',.5),hs(i,2),hs(i,3),hs(i,4)]);
 const g0=gr(p),q=bocejador(gente(g0));
 /* balão de pensamento */
 const nb=gr(p,0,3.36,-.1),br=M('#ffffff',.75,0,{emissive:'#cfd2ff',emissiveIntensity:.32});br.userData.f=1;const G=bo(1,36,26),N=[[0,0,.62,.5],[-.52,.06,.42,.4],[.52,.06,.44,.42],[-.84,-.05,.3,.29],[.84,-.05,.32,.3],[-.3,.32,.38,.34],[.24,.35,.42,.34],[-.33,-.27,.4,.3],[.3,-.27,.42,.3],[.66,.3,.28,.25],[-.68,.27,.28,.25]].map(([x,y,a,b],i)=>[add(nb,G,br,x,y,0,{s:[a,b,.16]}),i,a*.94,b,x*.92,y]);N.forEach(o=>o[0].castShadow=false);
 const bol=[[.42,2.86,.1,.085],[.56,2.72,.14,.055]].map(([x,y,z,r])=>[add(p,G,br,x,y,z,{s:r}),r]);
 /* BOCEJ + O que é boca */
 const Lt=gr(nb,0,0,.24),le=['B','O','C','E','J'].map(x=>letra(Lt,x,.36,'#ff3d6e','#8a1040',6)),OB=gr(Lt);
 const lab=M('#ff3d6e',.3,0,{emissive:'#ff3d6e',emissiveIntensity:.25});lab.userData.f=1;const la=add(OB,ro(.155,.05,PI*2,56),lab),dn=add(OB,bo(.15,36,26),LUZ('#4a0618'),0,0,-.045,{s:[1,1,.3]}),li=add(OB,bo(.085,30,22),M('#ff8f9d',.4,0,{emissive:'#ff5f78',emissiveIntensity:.35}),0,-.075,.0,{s:[1.1,.7,.3]}),de=gr(OB,0,.1,.008);for(let i=0;i<4;i++)add(de,bx(.05,.055,.03,.012),LUZ('#fffaf0'),(i-1.5)*.052,-Math.abs(i-1.5)*.012+.006,0);const uv=add(OB,cap(.012,.03,6,10),LUZ('#ff6f86'),0,.035,-.0);
   const sg=gr(p);sg.scale.setScalar(.42);const sp=sopro(sg,0,0,0,'#ff9fc4');
 S.cam([[0,[.0,2.46,2.02],[0,2.4,0]],[.3,[.05,2.46,1.9],[0,2.41,0]],[.4,[.02,2.5,2.35],[0,2.57,0]],[.66,[0,2.52,2.5],[0,2.63,0]],[.76,[0,2.52,2.52],[0,2.5,0]],[1,[0,2.52,2.44],[0,2.49,0]]]);
 return t=>{/* 1: costas imóveis; 2: a cabeça vem devagar e para de perfil, com o olho já em nós; 3: pausa; 4: vira de vez */
  const v1=sm(.14,.8,t),v2=mola(t,1.02,.5),yaw=mix(mix(PI,1.02,v1),0,v2),gy=mix(mix(PI,1.75,sm(.3,.98,t)),0,mola(t,1.08,.55)),hy=yaw-gy;
  const o=sm(1.55,1.98,t)*(1-.12*sm(2.75,3.05,t)),pb0=mola(t,1.06,.55),pb=pb0>1?1+(pb0-1)*.35:pb0,sob=vai(t,2.28,2.5,.08)+vai(t,2.55,2.8,.08),v3=sm(1.0,1.3,t);
  q.vive(t+1.46);q.boca('sorri');const paraO=vai(t,1.5,2.12,.12);q.olha(mix(-1,0,v2)+.55*paraO,.02+.95*paraO);q.cenho(-.15*sob);q.segura(0,t);q.malandro(cl(sm(.5,.8,t)*.8+.2*v3));q.susto(0);q.ri(0);q.boc(0,t);
  const inc=mola(t,2.12,.5);g0.rotation.y=gy;g0.position.set(.05*inc,.0,.34*inc);q.tor.rotation.x=.05*inc-.05*vai(t,2.0,2.2,.08);q.hd.rotation.y=hy;q.hd.rotation.x+=.04+.05*v3-.13*paraO-.05*sob;q.hd.rotation.z=mix(0,-.1,sm(.6,.85,t))*(1-v2)+.1*sm(2.1,2.3,t)*(1)-.06*paraO+.012*Math.sin(t*2.4);q.hd.position.y=.45+.03*sob+.03*quica(t,1.15,15,6);q.braco(0,.14,0,.2);q.braco(1,.14,0,.2);
  luzf.scale.setScalar(6+1.5*v3+.4*Math.sin(t*3));
  bol.forEach(([b,r],i)=>b.scale.setScalar(r*mola(t,1.0+(1-i)*.06,.35)+1e-4));const re=.05*o*Math.sin(t*10);nb.scale.set(pb*(1+.03*o)+1e-4,pb*(1-re*.3)+1e-4,pb+1e-4);nb.position.y=3.36+.13*inc+.025*Math.sin(t*2.3);nb.rotation.z=.02*Math.sin(t*1.9)+.12*(1-pb);
  N.forEach(([m,i,a,b,x,y])=>{const w=1+.05*Math.sin(t*2.6+i*1.7);m.scale.set(a*w,b*w,.16);m.position.x=x*(1+.05*Math.sin(t*1.5+i))});
  /* o O cresce e empurra as outras letras */
  const an=vai(t,1.4,1.62,.1),W=le.map(l=>l.w),so=W.reduce((a,b)=>a+b,0)+.045*5,fi=1.56/(so+.41),wo=mix(.41*fi,.78,o),es=(1.6-wo)/so,gap=.045,tot=so*es+wo;let x=-tot/2-.03;le.forEach((l,i)=>{const c=x+W[i]*es/2,pp=mola(t,1.1+i*.035,.32);l.position.set(c,.02*Math.sin(t*5+i)*(1-o)+.012*Math.sin(t*34+i*2)*o,0);l.scale.setScalar(es*pp+1e-4);l.rotation.z=.05*Math.sin(t*4+i)-.1*o*(i/5);x+=(W[i]+gap)*es});
  const pp=mola(t,1.28,.35),eO=(wo/.41)*pp*(1-.16*an);OB.position.set(x+wo/2,-.02*o,.06*o);OB.scale.setScalar(eO+1e-4);const ay=mix(.98,1.12,o)+.04*Math.sin(t*9)*o;la.scale.set(1,ay,1);dn.scale.set(1,ay,.3);la.scale.z=1;const ab=sm(.05,.6,o);li.scale.set(1.1*ab+1e-4,.7*ab+1e-4,.3);li.position.y=-.085+.008*Math.sin(t*7);de.scale.setScalar(ab+1e-4);de.position.y=.105*ay;uv.scale.setScalar(ab+1e-4);uv.position.y=.04+.006*Math.sin(t*22);
  dn.material.color.set(C('#ffffff','#4a0618',sm(0,.12,o)));
  p.updateMatrixWorld();const wp=OB.getWorldPosition(V());sg.position.set(wp.x,wp.y,wp.z+.12);sp(cl((t-1.85)/1.1));
  po.forEach(([o,a,b,c],i)=>o.position.set((a-.5)*3.4,1+((b+t*.04)%1)*3.2,-.8+c*1.4))}});

/* ---------- 6. era a fase 2! ---------- */
cena(23.1,24.3,S=>{semente(206);S.est('#ffb21e',{cor2:'#e0561a',po:0,hi:1});const p=S.s,ra=raios(S,'#fffbe0',.2,-7,2.3),rm=ra.children.map(o=>o.material),U=S.fundo.material.uniforms,cA=['#3b2a86','#ffb21e'],cB=['#0c0a2c','#e0561a'];const g0=gr(p,0,-.12,0),q=bocejador(gente(g0));
 const lz=luzes(p,0,2.9,.62,.24);for(const s of[-1,1])add(lz.g,cy(.05,.05,6,10),M(ESC,.4,.4),s*1.1,3.5,-.1);const mt=[];lz.g.traverse(o=>{if(o.material?.userData.f)mt.push(o.material)});const fl=brilho(p,0,2.9,.5,.01,'#ffd45a',.3),esc=new T.PointLight('#ffd23a',0,8,1.5);esc.position.set(0,3.1,1.4);p.add(esc);
 S.cam([[0,[.06,2.5,2.6],[0,2.5,0]],[.3,[.04,2.5,2.5],[0,2.5,0]],[1,[-.04,2.5,2.3],[0,2.49,0]]]);
 return t=>{const c=mola(t,.0,.34),b=sm(.26,.45,t),fu=sm(.08,.5,t),ri=sm(.32,.46,t),ha=Math.abs(Math.sin((t-.3)*13))*ri,im=quica(t,.3,20,7);
  q.vive(t+1.2);q.boca('sorri');q.olha(0,.5*(1-sm(.2,.32,t)));q.cenho(0);q.segura(0,t);q.malandro(1-ri);q.susto(0);q.ri(ri);q.boc(0,t);
  q.hd.rotation.x+=.05-.06*ha+.1*im;q.hd.rotation.z=.09*Math.sin((t-.3)*6.5)*ri;q.hd.position.y=.45+.045*ha-.06*im;q.hd.scale.x=1+.05*im;q.tor.rotation.x=.04*ha;
  q.braco(0,.2+.1*ha,.1,.4);q.braco(1,.2+.1*ha,.1,.4);q.tor.position.y=.035*ha;
  lz.g.position.y=2.89+(1-c)*1.3-.09*im;lz.g.rotation.z=.05*Math.sin(t*7)*Math.exp(-t*1.5)+.05*im;lz.f(0,t);mt[1].color.set(C(C(FC[1],'#1a2030',.72),'#ffb400',b));mt[1].emissiveIntensity=b*(.4+.05*Math.sin(t*7));fl.scale.setScalar(.01+2*b);esc.intensity=3.5*b;U.a.value.set(C(cA[0],cA[1],fu));U.b.value.set(C(cB[0],cB[1],fu));rm.forEach(m=>m.opacity=.04+.12*fu);S.sol.intensity=mix(1.9,2.6,fu);S.exp=mix(.8,.93,fu);treme(S,t,.3,.07)}});
hud(23.15,24.15,'ERA A',{y:-90,s:190,cor:'#ffffff'});hud(23.42,24.15,'FASE 2!',{y:75,s:190,cor:AM});
}
