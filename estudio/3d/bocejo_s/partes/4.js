/* ================= PARTE 4: 34.6 a 48.35 (cachorro, plateia, cérebro, espiada) ================= */
{
const FUN=t=>1-Math.pow(1-cl(t),3),bate=(t,a,f=1,v=9)=>t<a?0:f*Math.exp(-(t-a)*v)*Math.sin((t-a)*48);
/* câmera do quadro calculada antes da hora, com tremida opcional */
const poeCam=(S,l,dx=0,dy=0)=>{S.k0=S.k0||S.k;S.k=dx||dy?S.k0.map(([u,p,a,...r])=>[u,[p[0]+dx,p[1]+dy,p[2]],[a[0]+dx,a[1]+dy,a[2]],...r]):S.k0;const t=S.a+l,u=cl(l/(S.b-S.a)),p=herm(S.k,u,1),a=herm(S.k,u,2),f=S.k[0][3]?herm(S.k,u,3)[0]:S.co.fov||38,z=(S.co.mao??1)*.006*Math.hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2]),im=1-sm(0,.28,l);cam.position.set(p[0]+Math.sin(t*1.3)*z,p[1]+Math.sin(t*1.7+1)*z*.8,p[2]+Math.cos(t*1.1)*z);cam.up.set(0,1,0);cam.lookAt(a[0],a[1],a[2]);if(S.co.rola)cam.rotateZ(S.co.rola(l,u));let ff=f+im*im*3.5;if(VERT)ff=2*Math.atan(Math.tan(ff*PI/360)*16/9*(S.co.vz||.64)*16/9)*180/PI;cam.fov=Math.min(100,ff);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
/* prende um objeto na tela: X,Y de -1 a 1, larg = fração da largura (objeto com 1 de largura) */
const naTela=(o,X,Y,larg,rz=0,d=.5)=>{const H=d*Math.tan(cam.fov*PI/360),L=H*cam.aspect;o.position.set(X*L,Y*H,-d).applyMatrix4(cam.matrixWorld);o.quaternion.copy(cam.quaternion);o.rotateZ(rz);o.scale.setScalar(Math.max(1e-5,larg*L*2))};
const adesivo=(p,w,h,f)=>{const q=new T.Mesh(new T.PlaneGeometry(1,h/w),new T.MeshBasicMaterial({map:pin(w,h,f),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));q.renderOrder=60;q.frustumCulled=false;p.add(q);return q};
/* carimbo TALVEZ! e a plaquinha */
const selo=p=>adesivo(p,1024,400,(x,w,h)=>{x.fillStyle='rgba(13,20,36,.35)';x.beginPath();x.roundRect(20,30,w-36,h-40,56);x.fill();x.fillStyle='#fff1d2';x.beginPath();x.roundRect(12,12,w-36,h-40,56);x.fill();x.strokeStyle='#d8261c';x.lineWidth=24;x.beginPath();x.roundRect(34,34,w-80,h-84,40);x.stroke();x.lineWidth=7;x.beginPath();x.roundRect(60,60,w-132,h-136,24);x.stroke();x.fillStyle='#d8261c';x.font='178px Archivo';x.textAlign='center';x.fillText('TALVEZ!',w/2-6,256);x.fillStyle='rgba(255,241,210,.8)';for(let i=0;i<90;i++){x.beginPath();x.arc(60+hs(i,1)*(w-130),50+hs(i,2)*(h-110),1.5+hs(i,3)*4.5,0,7);x.fill()}});
const semProva=p=>{const q=adesivo(p,1024,180,(x,w,h)=>{x.fillStyle='#141c30';x.beginPath();x.roundRect(6,6,w-12,h-12,84);x.fill();x.strokeStyle='#ffc42e';x.lineWidth=9;x.beginPath();x.roundRect(14,14,w-28,h-28,76);x.stroke();x.font='104px Archivo';x.fillStyle='#fff';x.textAlign='center';x.fillText('ainda sem prova',w/2,126)});q.renderOrder=61;return q};
const gotaG=()=>tor([[0,-.5],[.2,-.46],[.33,-.3],[.36,-.12],[.27,.12],[.12,.38],[0,.6]],20),aguaM=()=>M('#8fdcff',.05,.05,{transparent:true,opacity:.92,emissive:'#5fc0f5',emissiveIntensity:.4});
/* ---------- segundo plano desfocado de verdade: cena à parte, passada num desfoque de lente ---------- */
const desfocado=(S,monta,raio=.03)=>{const B=new Cena(S.a,S.b),up=monta(B),rt=new T.WebGLRenderTarget(405,720,{type:T.HalfFloatType,samples:2}),c=new T.PerspectiveCamera(40,9/16,.05,900);B.s.traverse(o=>{for(const m of[].concat(o.material||[]))if(m.isMeshStandardMaterial)m.envMapIntensity=B.env??.5});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{m:{value:rt.texture},r:{value:raio}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;uniform float r;void main(){vec3 s=vec3(0.);float n=0.;for(int i=0;i<72;i++){float f=float(i)+.5,a=f*2.39996,d=sqrt(f/72.)*r;vec3 c=texture2D(m,clamp(v+vec2(cos(a),sin(a)*.5625)*d,.002,.998)).rgb;float w=1.+2.*max(max(c.r,c.g),c.b);s+=c*w;n+=w;}gl_FragColor=vec4(s/n,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));q.renderOrder=-100;q.frustumCulled=false;S.s.add(q);
 return(t,pos,alvo,fov)=>{up(t);c.fov=fov;c.position.set(...pos);c.lookAt(...alvo);c.updateProjectionMatrix();rend.setRenderTarget(rt);rend.clear();rend.render(B.s,c);rend.setRenderTarget(null)}};

/* ---------- o cérebro personagem ---------- */
const miolo=(p,o={})=>{const g=gr(p),co=gr(g),cb=cerebro(co,0,0,0,1);cb.scale.set(1.17,1.02,.86);
 const pe=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,emissive:'#ff2a10',emissiveIntensity:0}),mL=M('#ef8f92',.45,0,{emissive:'#ff2a10',emissiveIntensity:0}),mB=M('#a83a48',.6);
 /* sulcos mais escuros, pintados na malha */
 for(const i of[0,1]){const a=cb.children[i].geometry.attributes.position,c=new Float32Array(a.count*3),k=i?1:-1;for(let j=0;j<a.count;j++){const x=a.getX(j)/.78,r=x*k<0?1:Math.hypot(x,a.getY(j)/.82,a.getZ(j)/1.12),e=sm(.945,1.012,r);c.set([mix(.66,1.04,e),mix(.36,1.04,e),mix(.42,1.04,e)],j*3)}cb.children[i].geometry.setAttribute('color',new T.BufferAttribute(c,3));cb.children[i].material=pe}
 cb.children[2].material=cb.children[3].material=mL;cb.children[2].visible=cb.children[3].visible=false;
 const Z=(x,y)=>.985*Math.sqrt(Math.max(.05,1-(x/.95)**2-(y/.88)**2));
 /* olhos grandes, no mesmo desenho do cachorro */
 const ol=[-1,1].map(s=>{const e=gr(co,s*.3,.17,Z(.3,.17)-.05);e.rotation.set(-.1,s*.2,0);e.scale.setScalar(2.35);add(e,bo(.112,32,26),M('#fffdf8',.2),0,0,0,{s:[.94,1.12,.62]});const i=gr(e,0,0,.03);add(i,bo(.07,26,20),M('#7a3a16',.18),0,0,0,{s:[1,1.08,.52]});add(i,bo(.051,24,18),M('#120a08',.08),0,0,.016,{s:[1,1.08,.5]});add(i,bo(.021,12,10),LUZ('#fff'),.024,.032,.036,{s:[1,1.1,.5]});add(i,bo(.01,10,8),LUZ('#fff'),-.022,-.028,.037,{s:[1,1,.5]});
  const pa=gr(e);pa.scale.set(.97,1.13,.72);const lc=add(pa,new T.SphereGeometry(.123,32,18,0,PI*2,0,PI*.5),mL),lb=add(pa,new T.SphereGeometry(.12,32,18,0,PI*2,PI*.5,PI*.5),mL),ri=add(e,pregaG(),mB,0,-.022,.014),so=add(co,cap(.05,.2,8,14),mB,s*.31,.58,Z(.3,.55)+.02,{rz:PI/2});return{e,i,lc,lb,ri,so,s}});
 const bc=[-1,1].map(s=>add(co,bo(.13,20,14),M('#ff6f78',.7,0,{emissive:'#ff4a50',emissiveIntensity:.18}),s*.56,-.13,Z(.56,-.13)-.0,{s:[1.05,.68,.35],ry:s*.55}));
 /* boca: lábio, fundo, dentes e língua recalculados a cada quadro, sempre dentro do contorno */
 const N=56,lg=grade(N,8,1),fg=grade(40,4),dg=grade(40,3),tg=grade(40,5),lab=add(co,lg,mB),fun=add(co,fg,LUZ('#4a0e1a',{side:2})),den=add(co,dg,M('#fffdf4',.25,0,{side:2,emissive:'#fff',emissiveIntensity:.25})),lin=add(co,tg,M('#ff7a86',.4,0,{side:2,emissive:'#d83a50',emissiveIntensity:.3})),lf=add(co,bo(1,28,22),M('#ff7a86',.35,0,{emissive:'#d83a50',emissiveIntensity:.25}));for(const x of[lab,fun,den,lin]){x.frustumCulled=false;x.castShadow=x.receiveShadow=false}
 const boca=(w,up,dn,cu,L=0,t=0,tr=0)=>{const cy0=-.3,bs=.045,c=X=>cy0+cu*(X*X-.35)+tr*Math.sin(X*9+t*30)*.02,cima=X=>c(X)+up*Math.pow(Math.max(0,1-X*X),.5),bai=X=>c(X)-dn*Math.pow(Math.max(0,1-X*X),.5);
  for(let i=0;i<=N;i++){const f=i/N*PI*2,X=Math.cos(f),y=Math.sin(f)>=0?cima(X):bai(X),x=X*w,e=.001,m=(cu*2*X)/w;let nx=Math.cos(f)*(Math.sin(f)>=0?up:dn)+Math.cos(f)*.02,ny=Math.sin(f)*w;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;for(let j=0;j<=8;j++){const a=j/8*PI*2,r=.032;lg.p(i,j,x+nx*Math.cos(a)*r,y+ny*Math.cos(a)*r,Z(x,y)+bs+Math.sin(a)*r)}}lg.ok();
  const faixa=(G,nv,a,b,dz)=>{for(let i=0;i<=40;i++){const X=-Math.cos(i/40*PI)*.985,x=X*w,A=a(X),B=b(X);for(let j=0;j<=nv;j++){const y=mix(A,B,j/nv);G.p(i,j,x,y,Z(x,y)+bs+dz(j/nv,X))}}G.ok()};
  const ab=up+dn;fun.visible=ab>.03;faixa(fg,4,cima,bai,()=>-.004);den.visible=up+dn>.12;faixa(dg,3,cima,X=>Math.max(bai(X),cima(X)-.085*Math.sqrt(Math.max(0,1-X*X*.8))),()=>.006);lin.visible=ab>.1;faixa(tg,5,X=>Math.max(bai(X),Math.min(cima(X),bai(0)+dn*(.62-.05*Math.cos(X*14))-X*X*.5*dn-.01*Math.sin(t*9))),bai,(v,X)=>.008+.035*Math.sin(v*PI*.9)*(1-X*X));
  lf.visible=L>.02;if(L>.02){const y=bai(0);lf.scale.set(w*.52,.16*L+.05,.055);lf.position.set(0,y-.09*L+.02,Z(0,y)+.09);lf.rotation.set(.18,0,Math.sin(t*9)*.06)}};
 const P={v:0};const cor=(q)=>{P.v=q;pe.color.set(C('#ffa9b4','#ff5038',q));pe.emissiveIntensity=.3*q;mL.color.set(C('#f59aa6','#ec4a38',q));mL.emissiveIntensity=.26*q;mB.color.set(C('#a83a50','#7d1416',q));bc.forEach(b=>b.material.color.set(C('#ff7f90','#ff3a2a',q)));membro.forEach(m=>m.color.copy(mL.color))};
 /* braços de macarrão com luva e perninhas de tênis */
 const membro=[],mm=M('#ef8f92',.45);membro.push(mm);const lu=M('#fffdf6',.45);
 const br=o.bracos===0?[]:[-1,1].map(s=>{const a=osso(g,.085,.08,mm),b=osso(g,.08,.075,mm),m=gr(g);add(m,bo(.17,24,18),lu,0,.04,0,{s:[1,1.05,.72]});add(m,ro(.1,.04,PI*2,24),lu,0,-.1,0,{rx:PI/2});const de=[-1,0,1].map(k=>{const d=gr(m,k*.1,.14,0);add(d,cap(.056,.1,8,14),lu,0,.07,0);return d});const po=gr(m,-s*.13,.02,.04);add(po,cap(.055,.08,8,14),lu,0,.06,0);po.rotation.z=s*1.0;
  return{s,m,de,po,poe(x,y,z,cx=.1,cyy=-.25,cz=.1){const A=V(s*.86,-.2,.15),M1=V(x,y,z),E=A.clone().add(M1).multiplyScalar(.5).add(V(s*cx,cyy,cz));a(A,E);b(E,M1);m.position.copy(M1)},fecha(v){de.forEach((d,i)=>{d.rotation.x=1.9*v;d.rotation.z=-(i-1)*.28*(1-v)});}}});
 const pn=o.pernas===0?[]:[-1,1].map(s=>{const a=osso(g,.1,.09,mm),f=gr(g);add(f,cap(.13,.2,10,18),M('#ffc42e',.5),0,.02,.08,{rx:PI/2,s:[1,1,.9]});add(f,bx(.27,.07,.46,.03),M('#fffdf6',.6),0,-.09,.08);return{s,f,poe(x,y,z){a(V(s*.34,-.7,.05),V(x,y+.08,z));f.position.set(x,y,z)}}});
 const X={g,co,br,pn,cor,boca,ol,
  /* x,y olhar; fe 0 aberto..1 fechado; lb pálpebra de baixo; ar = sobrancelha (altura), an = ângulo (+ preocupado, - bravo) */
  olho(x,y,fe=0,lb=0,ar=0,an=0,sus=0){ol.forEach(e=>{e.i.position.set(cl(x,-1,1)*.034,cl(y,-1,1)*.036,.032-Math.abs(x)*.005+.045*.2*sus);const k=cl(fe);e.lc.rotation.x=mix(-1.08,1.12,k);e.lb.rotation.x=mix(1.0,-.42,Math.max(cl(lb),k));e.i.visible=k<.72;e.ri.visible=k>.72;e.ri.scale.set(1.1,1.0,1);e.i.scale.setScalar(1-.2*sus);const s=2.35*(1+.12*sus);e.e.scale.set(s,s*(1-.05*k),s);e.so.position.y=.565+ar*.1+.04*sus;e.so.rotation.z=PI/2-e.s*an*.5})}};
 boca(.2,0,0,.1);X.olho(0,0);br.forEach(b=>{b.poe(b.s*1.15,-.5,.35);b.fecha(.2)});pn.forEach(b=>b.poe(b.s*.36,-1.18,.12));cor(0);return X};
/* leque de papel */
const leque=(p,x=0,y=0,z=0)=>{const g=gr(p,x,y,z),A=['#ffc42e','#1f9fa6'];for(let i=0;i<11;i++){const a=PI/2+(i-5)*.235,b=.122,q=[[Math.cos(a-b)*.2,Math.sin(a-b)*.2],[Math.cos(a-b)*.82,Math.sin(a-b)*.82],[Math.cos(a)*.86,Math.sin(a)*.86],[Math.cos(a+b)*.82,Math.sin(a+b)*.82],[Math.cos(a+b)*.2,Math.sin(a+b)*.2]];add(g,ext(q,.02),M(A[i%2],.7,0,{side:2}),0,0,(i%2)*.02);add(g,cap(.012,.74,4,6),M('#7a3f28',.6),Math.cos(a)*.42,Math.sin(a)*.42,.04,{rz:a-PI/2})}add(g,bo(.06,14,10),M('#7a3f28',.5),0,0,.03);return g};
const termo=(p)=>{const g=gr(p),v=M('#ff2a1c',.25,0,{emissive:'#ff2010',emissiveIntensity:.5});add(g,cap(.17,1.35,10,24),M('#fffdf6',.35),0,.75,-.05,{s:[1,1,.55]});add(g,bo(.25,28,20),M('#fffdf6',.35),0,-.08,-.05,{s:[1,1,.7]});add(g,cap(.075,1.25,8,16),M('#d9e4ee',.3),0,.78,.06,{s:[1,1,.5]});add(g,bo(.18,24,18),v,0,-.08,.05,{s:[1,1,.7]});const c=add(g,cy(.062,.062,1,16),v,0,0,.095);for(let i=0;i<7;i++)add(g,bx(i%2?.05:.08,.02,.02,.005),M('#3a4252',.5),.125,.3+i*.17,.045);add(g,bo(.03,10,8),LUZ('#fff'),-.07,0,.17);return{g,f(k){const h=.12+1.32*k;c.scale.y=h;c.position.y=h/2}}};
const ventil=p=>{const g=gr(p),b=M('#1f9fa6',.35,.1),w=M('#fffdf6',.4),fe=M('#dfe8ee',.25,.6);add(g,cy(.1,.13,1.5,20),w,0,-1.45,-.2);const K=gr(g);add(K,cy(.3,.36,.4,30),b,0,0,-.3,{rx:PI/2});const H=gr(K,0,0,-.02);for(let i=0;i<4;i++){const q=gr(H);q.rotation.z=i*PI/2;add(q,bo(.42,24,16),emis(i%2?'#ff5a1c':'#ffc42e',.25),.12,.52,0,{s:[.8,1.1,.09],ry:.35})}add(K,cy(.17,.19,.2,28),w,0,0,.12,{rx:PI/2});for(const[r,z,e]of[[1.12,0,.045],[1.02,.16,.018],[.72,.23,.018],[.4,.26,.018]])add(K,ro(r,e,PI*2,60),e>.03?b:fe,0,0,z);for(let i=0;i<14;i++){const a=i*PI/7;tubo(K,[[Math.cos(a)*1.1,Math.sin(a)*1.1,.03],[Math.cos(a)*.98,Math.sin(a)*.98,.18],[Math.cos(a)*.2,Math.sin(a)*.2,.27]],.012,fe,12,6)}return{g,K,H}};
/* riscos de vento: correm de -x a +x (ou por uma curva) */
const riscos=(p,n,cor,L,A,B,z)=>{const D=[];for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({color:cor,transparent:true,opacity:0,depthWrite:false});D.push([add(p,bo(1,12,8),m),hs(i,41),mix(A,B,(i+.5)/n),rr(.8,1.25),z+rr(-.4,.5),rr(.4,.9)])}return(t,k)=>D.forEach(([q,f,y,v,zz,l])=>{const u=(t*v*1.9+f)%1;q.position.set(mix(-L,L,u),y+Math.sin(u*5+f*9)*.07,zz);q.scale.set(l,.016,.016);q.material.opacity=.75*k*Math.sin(u*PI)})};
const tinta=(S,a,b,k)=>{const u=S.fundo.material.uniforms;u.a.value.copy(C(a[0],b[0],k));u.b.value.copy(C(a[1],b[1],k))};
const vapor=(p,n,o)=>{const L=[];for(let i=0;i<n;i++)L.push([fumo(p,0,0,0,.1,o.cor||'#fff',.5),hs(i,51),hs(i,52)]);return(t,k)=>L.forEach(([q,f,g])=>{const u=(t*o.v+f)%1;q.position.set(o.x+(g-.5)*o.lx*(1+u)+Math.sin(u*6+f*9)*.07,o.y+u*o.h,o.z);q.scale.setScalar(o.s*(.35+u));q.material.opacity=.55*k*(1-u)*sm(0,.12,u)})};

/* 1. o cachorro resiste, resiste... e cai */
cena(34.6,36.75,S=>{semente(401);S.luz({sol:'#fff0d8',si:3,hc:'#dff2ff',hg:'#8a6a50',hi:.9,e:.6,x:1,d:[26,46,50],raio:3,foco:[0,1,0]});
 const fd=desfocado(S,B=>{B.est('#2aa7b8',{cor2:'#0c4f74',raio:4,po:0});const p=B.s;for(let i=0;i<9;i++)brilho(p,-2.6+hs(i,5)*5.2,1.6+hs(i,6)*3,-2.6,.5+hs(i,7)*.5,['#ffd27a','#ffe9b0','#7ff0e0'][i%3],.9);const q=bocejador(gente(p,{}));return t=>{const k=curva_b(t,.12,2.7);q.vive(t);q.boc(k*1,t);q.braco(0,.3+.9*k,.6*k,.3+1.7*k);q.hd.rotation.z+=.1*k}},.022);
 const d=cao(S.s,{x:.06}),got=add(d.hd,gotaG(),aguaM(),.33,.55,.25,{s:.001});
 const luzT=new T.PointLight('#59e0e0',9,6,1.6);luzT.position.set(-1.6,2,-.9);S.s.add(luzT);
 S.cam([[0,[.0,1.26,3.2],[0,1.26,0]],[.55,[.04,1.24,2.95],[0,1.21,0]],[.78,[.03,1.22,2.85],[0,1.2,0]],[1,[.0,1.24,2.5],[0,1.22,.1]]],{fov:22});
 return t=>{fd(t,[.42,2.3,3.0],[.42,1.74,0],66);
  const luta=sm(.82,1.0,t)*(1-sm(1.32,1.45,t)),ab=sm(1.25,1.62,t),k=luta*(.1+.035*Math.sin(t*41))+ab*(1-.03*Math.sin(t*16));
  /* olhar: lente, espia o herói atrás, volta (não vou, não vou), revira */
  const esp=sm(.3,.4,t)*(1-sm(.78,.86,t));d.vive(t+.55);d.olha(-1*esp+.12*Math.sin(t*50)*luta,.75*esp);d.boc(k,t);
  d.cab.rotation.set(.1*luta-.05*esp+.16*bate(t,1.28,-.4,8)-.0*ab,-.42*sm(.36,.58,t)*(1-sm(.8,.95,t))+Math.sin(t*34)*.05*luta,.1*esp+.04*Math.sin(t*27)*luta);
  const ap=luta*.05,es=1+.07*ab;d.g.scale.set(1+ap-.03*ab,es-ap,1);d.cab.position.y=.86-.03*luta+.03*ab;
  got.scale.setScalar(.12*sm(.86,1.0,t)*(1-ab)+1e-4);got.position.y=.58-.16*sm(.9,1.4,t);
  poeCam(S,t,.008*luta*Math.sin(t*44),0)}});

/* 2. 29 cachorros na arquibancada, 21 caem em onda */
hud(36.85,39.5,'{n} DE 29',{de:0,ate:21,dur:1.3,y:-90,s:200,cor:AM});hud(37.94,39.5,'BOCEJARAM',{y:72,s:150});
cena(36.75,39.55,S=>{semente(402);S.est('#3a6fe0',{cor2:'#152a7a',raio:6,foco:[0,2,0],si:3,hi:1,po:0,d:[20,60,60],chao:0});raios(S,'#9fc4ff',.1,-9,4.4);const p=S.s,L=[],F=[5,6,6,6,6],DY=.92,DZ=.72,ma=[M('#ff7a3c',.7),M('#ffb53c',.7)];let n=0;
 F.forEach((m,r)=>{add(p,bx(7.4,.92,.9,.08),ma[r%2],0,r*DY-.46,-r*DZ);add(p,bx(7.4,.1,.12,.04),M('#fff4d6',.5),0,r*DY-.06,-r*DZ+.44);for(let i=0;i<m;i++){const x=(i-(m-1)/2)*.98+(r%2?.1:-.1)*(m==6?1:0);L.push({x,r,d:caoM(p,n,{x,y:r*DY,z:-r*DZ,s:1.03,ry:-x*.05}),n:n++})}});
 /* quem resiste: 8 espalhados; os outros caem do centro para fora */
 const NAO=[1,6,10,12,17,21,24,27],S1=L.filter(o=>!NAO.includes(o.n)).sort((a,b)=>Math.hypot(a.x,(a.r)*.9)-Math.hypot(b.x,b.r*.9));S1.forEach((o,i)=>o.t=.1+1.3*(1-Math.cbrt(1-(i+.4)/21))-.12);
 const q=bocejador(gente(p,{x:0,y:-2.52,z:2.2,ry:PI}));
 S.cam([[0,[0,1.35,4.1],[0,1.25,0]],[.13,[.08,2.7,6.9],[0,2.3,-1]],[.32,[.05,3.1,8.1],[0,2.5,-1.4]],[1,[-.1,3.1,7.6],[0,2.53,-1.4]]],{vz:.64,fov:38});
 return t=>{L.forEach(o=>{const f=o.n*.73;o.d.vive(t+o.n*.21);if(o.t!=null){const k=sm(o.t,o.t+.34,t)*(1-.05-.05*Math.sin(t*7+f)),pu=t>o.t?Math.exp(-(t-o.t)*5)*Math.sin((t-o.t)*15):0;o.d.boc(k,t);o.d.g.scale.y=o.d.g.scale.x*(1+.13*pu);o.d.g.position.y=o.r*DY+.12*Math.max(0,pu);o.d.cab.rotation.set(0,0,Math.sin(t*3+f)*.06*k)}
   else{const v=[1,-1,1,-1][o.n%4],a=.62+(o.n%3)*.16;o.d.boc(0,t);const g=sm(a,a+.16,t)-1.9*sm(a+.62,a+.8,t)+1.0*sm(a+1.3,a+1.46,t);o.d.cab.rotation.set(-.04,g*.62*v,g*.13*v);o.d.g.scale.y=o.d.g.scale.x*(1+.03*Math.sin(t*6+f))}});
  const k=curva_b(t,.1,3.4);q.vive(t);q.boc(k,t);const e=sm(.1,.8,t);q.braco(0,.3+2.1*e+.08*Math.sin(t*5),0,.9*e);q.braco(1,.3+2.1*e-.08*Math.sin(t*5),0,.9*e);poeCam(S,t)}});

/* 3. os dois: ué, pra quê? */
hud(39.7,40.93,'PRA QUÊ?',{y:-95,s:200,cor:AM});
cena(39.55,40.95,S=>{semente(403);S.est('#8a4fd8',{cor2:'#33157a',raio:3,foco:[0,2,0],po:0,chao:0});raios(S,'#e6c8ff',.13,-7,2.1);const p=S.s,q=bocejador(gente(p,{x:-.47,y:.14,z:-.35,ry:.14})),d=cao(p,{x:.47,y:.64,z:.2,s:1.22,ry:-.16});
 S.cam([[0,[0,2.45,2.95],[0,2.21,0]],[.4,[.03,2.45,2.76],[.02,2.21,0]],[1,[-.03,2.45,2.62],[.02,2.21,0]]]);
 return t=>{const a=mola(t,.42,.5),b=mola(t,.88,.5),i=-.34*a+.66*b,ant=.07*vai(t,.32,.46,.06)-.07*vai(t,.78,.92,.06),ol=sm(.06,.14,t)*(1-sm(.36,.44,t)),x=ol;q.vive(t+.3);q.boca('reta');q.olha(.95*x+.25*(b-a)*(1-x),-.12*x);q.cenho(.3+.25*a);q.malandro(.0);q.susto(.55*a);q.boc(0,t);q.hd.rotation.z+=i*.86+ant;q.hd.rotation.y=.24*x;q.hd.position.x=-i*.16;q.tor.rotation.z=i*.09;q.tor.rotation.x=.05;
  const i2=-.34*mola(t,.47,.5)+.66*mola(t,.93,.5);d.vive(t+.5);d.olha(-.95*x,.25*x+.15*a);d.boc(0,t);d.cab.rotation.set(-.02,-.24*x,i2*1.02+ant);d.cab.position.x=i2*.26;d.g.scale.set(1.22*(1+.02*Math.sin(t*7)),1.22*(1-.02*Math.sin(t*7)),1.22);poeCam(S,t)}});

/* 4a. o cérebro passando mal de calor; carimbo TALVEZ! */
const carimba=(S,s,t0,X,Y,w,rz)=>t=>{const u=sm(t0-.13,t0,t),e=1+.12*(t>t0?Math.exp(-(t-t0)*9)*Math.cos((t-t0)*30):0);s.visible=t>t0-.13;naTela(s,X,Y,w*mix(1.9,1,u)*e,rz+.35*(1-u)+.012*Math.sin(t*3));s.material.opacity=sm(t0-.13,t0-.04,t)};
const SX=0,SY=.675,SW=.8,SR=.075,PX=.05,PY=.468,PW=.62;
const QT=['#ff6a1f','#a81c10'],FR=['#29b8c9','#0b4f86'];
cena(40.95,42.95,S=>{semente(404);S.est(QT[0],{cor2:QT[1],raio:4,foco:[0,0,0],chao:-1.42,po:0,d:[24,52,56],si:2.7});raios(S,'#ffd23c',.16,-6,.2);const p=S.s,c=miolo(p),lq=leque(c.br[1].m,0,.1,.1),te=(lq.scale.setScalar(.82),termo(p)),sl=selo(p),pl=semProva(p),va=vapor(p,9,{x:0,y:.8,z:.1,lx:.9,h:.9,s:.62,v:1.1,cor:'#fff2e0'});
 const G=[];for(let i=0;i<7;i++)G.push([add(c.co,gotaG(),aguaM(),0,0,0,{s:.13}),hs(i,61),[-.62,-.42,-.1,.14,.45,.66,.02][i]]);const E=[];for(let i=0;i<10;i++)E.push([add(p,gotaG(),aguaM(),0,0,0,{s:.1}),hs(i,63),hs(i,64)]);
 S.cam([[0,[.1,.12,3.95],[0,.06,0]],[.3,[.05,.1,3.6],[0,.07,0]],[1,[-.03,.08,3.56],[0,.08,0]]]);const ca=carimba(S,sl,.45,SX,SY,SW,SR);
 return t=>{const im=bate(t,.45,.05),cho=t>.45?Math.exp(-(t-.45)*5)*Math.sin((t-.45)*17):0,arf=Math.sin(t*15),alar=sm(.98,1.12,t)*(1-sm(1.72,1.86,t)),sus=vai(t,.44,.82,.08);
  /* olhar: aflito -> carimbo lá em cima -> termômetro -> alarme -> nós, sem graça */
  const ola=sm(.42,.5,t)*(1-sm(.82,.9,t)),olt=sm(.84,.92,t)*(1-sm(1.42,1.5,t)),oln=sm(1.45,1.53,t);const fe=mix(.34+.08*arf,0,Math.max(ola,olt,alar))*(1-oln)+oln*.12;const pis=vai(t,1.4,1.53,.05);
  c.olho(-.95*olt+.05*ola,.95*ola-.12*olt+.3*oln,Math.max(fe,pis),.3*(1-ola)*(1-alar)+.25*oln,.5*ola+.75*alar+.4,.75,Math.max(sus,alar)*.85);
  const tre=alar*.02*Math.sin(t*70),b0=(1-ola)*(1-alar)*(1-oln);c.boca(mix(.22,.16,Math.max(ola,alar*.2))+.05*oln,.05*b0+.05*ola+.06*alar+.035*oln,(.2+.045*arf)*b0+.14*ola+.17*alar+.05*oln,-.02*b0-.09*alar-.07*oln+.02*ola,b0,t,alar*.8+oln*.6);
  c.cor(mix(.72,1,sm(.7,1.25,t))+.0*arf);const sq=.028*arf*(1-ola)-.12*cho;c.co.scale.set((1-sq*.8)*(1+.05*alar),(1+sq)*(1+.03*alar),1);c.co.position.set(tre+.05*olt,.015*arf-.16*cho*.6,0);c.co.rotation.set(-.16*ola+.05*b0,-.08*olt,.05*Math.sin(t*3.1)+.1*olt-.06*oln);
  c.pn.forEach(l=>l.poe(l.s*(.36+.02*arf*l.s),-1.27,.12));
  /* leque */
  const fl=Math.sin(t*21);c.br[1].poe(.84+.05*fl,-.5+.06*Math.sin(t*3),.62,.3,-.18,-.1);c.br[1].fecha(1);c.br[1].m.rotation.set(-.12,-.55+.45*fl,-.12+.12*fl);
  /* termômetro na outra mão */
  const mx=-.83+tre*2,my=-.5+.05*Math.sin(t*2.7)+.08*alar;c.br[0].poe(mx,my,.62,-.3,-.18,-.1);c.br[0].fecha(1);c.br[0].m.rotation.set(-.1,.3,.12);te.g.position.set(mx+.0,my-.02,.84);te.g.scale.setScalar(.7*(1+.06*alar*Math.sin(t*50)));te.g.rotation.set(-.05,.18,.13+tre*3);te.f(mix(.5,1,sm(.5,1.15,t))+.012*Math.sin(t*40)*alar);
  G.forEach(([q,f,x],i)=>{const u=(t*.75+f)%1,y=mix(.72,-.6,u),z=.99*Math.sqrt(Math.max(.05,1-(x/.95)**2-(y/.88)**2))+.03;q.position.set(x*(1+.12*u),y,z);q.scale.setScalar(.15*sm(0,.15,u)*(1-sm(.85,1,u))+1e-4);q.visible=!(Math.abs(Math.abs(x)-.3)<.24&&y>-.12&&y<.5||Math.abs(x)<.26&&y<-.08&&y>-.62)});
  E.forEach(([q,f,g])=>{const u=(t*1.3+f)%1,a=mix(-1.15,1.15,g),r=.95+u*.75;q.position.set(Math.sin(a)*r,.35+Math.cos(a)*r*.75-u*u*.9,.2);q.rotation.z=-a;q.scale.setScalar(.15*Math.sin(u*PI)+1e-4)});
  va(t,1);poeCam(S,t,im*.6,im);ca(t);const pv=mola(t,1.1,.4);naTela(pl,PX,PY,PW*pv,-.02);pl.visible=pv>0}});
/* 4b. liga o ventilador: alívio */
cena(42.95,43.95,S=>{semente(405);S.est(QT[0],{cor2:QT[1],raio:4,foco:[0,0,0],chao:-1.42,po:0,d:[-24,52,56],si:2.7});const p=S.s,c=miolo(p),v=ventil(p),sl=selo(p),pl=semProva(p),ri=riscos(p,16,'#eaffff',2.6,-.9,1.0,.9);v.g.position.set(-.86,-.2,1.25);v.g.rotation.y=.8;v.g.scale.setScalar(.6);
 c.g.position.set(.25,.03,0);const E=[];for(let i=0;i<14;i++)E.push([add(p,gotaG(),aguaM(),0,0,0,{s:.1,rz:PI/2}),hs(i,63),hs(i,64)]);
 S.cam([[0,[.1,.1,4.1],[0,.05,0]],[.35,[.06,.1,3.85],[.02,.05,0]],[1,[.1,.1,3.65],[.03,.06,0]]]);
 return t=>{const w=sm(.06,.24,t),al=sm(.14,.36,t),fl=Math.sin(t*38)*w;tinta(S,QT,FR,sm(.1,.55,t));v.H.rotation.z=-(t*9+10*Math.max(0,t-.05)**1.0*w*1.4);v.K.rotation.z=.012*Math.sin(t*60);v.K.rotation.x=-.04;
  c.cor(1-sm(.12,.75,t));const g0=1-al;c.olho(-.95,-.1,mix(.0,1,sm(.16,.28,t)),0,.35+.45*al,mix(.7,.35,al),.8*g0);c.boca(mix(.14,.33,al)+.01*fl,.02+.03*al,mix(.12,.24,al)+.012*fl,mix(-.05,.16,al),0,t,0);
  const em=mola(t,.08,.45),s=.05*Math.sin(t*9)*al;c.co.scale.set(1-.05*(1-em)+s*.5+.012*fl,1+.05*em-s,1);c.co.rotation.set(-.1*al,-.34,-.16*em+.05*Math.sin(t*5));c.co.position.set(.07*em+.006*fl,.03*Math.sin(t*9)*al,0);
  c.br[1].poe(.98+.05*fl*.5,mix(-.3,.5,em)+.05*fl,.3,.12,-.12,0);c.br[1].fecha(0);c.br[1].m.rotation.set(0,-.2,-.75+.12*fl);c.br[0].poe(mix(-.8,-.72,em),mix(-.6,-.62,em),.75,-.12,-.1,0);c.br[0].fecha(.15);c.br[0].m.rotation.set(-.2,0,.9);c.pn.forEach((l,i)=>l.poe(l.s*.36,-1.3+(i?.1*Math.max(0,Math.sin(t*12))*al:0),.12));
  E.forEach(([q,f,g])=>{const u=cl((t-.1-f*.25)/.55);q.visible=u>0&&u<1;q.position.set(.45+u*2.2,mix(-.5,.8,g)+u*.35,.75-g*.3);q.scale.setScalar(.17*(1-u*.4))});ri(t,w);poeCam(S,t,.006*fl,0);naTela(sl,SX,SY,SW,SR+.012*Math.sin((t+2)*3));naTela(pl,PX,PY,PW,-.02)}});

/* 5 e 6. a cabeça em corte: janela aberta no crânio do lado de cá, com o cérebro dentro */
const corte=(S)=>{rend.localClippingEnabled=true;const p=S.s,TH=-PI/2+.5,q=bocejador(gente(p,{ry:TH}),{incl:-.16}),h=q.hd,x0=.02,y0=-.1,z0=.2,loc=[new T.Plane(V(-1,0,0),x0),new T.Plane(V(0,-1,0),y0),new T.Plane(V(0,0,1),-z0)],pl=loc.map(a=>a.clone());
 /* orelha do lado de cá sai para dar lugar à janela */
 const some=[];h.traverse(o=>{if(o!==h&&Math.abs(o.position.x-.5)<.012&&o.position.y===-.02)some.push(o)});h.traverse(o=>{const c=o.geometry?.parameters;if(c?.radius===.17&&o.parent===h&&o.position.x>.06&&o.position.z<.34&&o.position.y>-.32&&o.position.y<.42)some.push(o)});some.forEach(o=>o.visible=false);
 const vis=new Set;h.traverse(o=>{for(const m of[].concat(o.material||[]))vis.add(m)});vis.forEach(m=>{m.clippingPlanes=pl;m.clipIntersection=true;if(m.isMeshStandardMaterial&&!m.transparent)m.side=2});
 const cav=M('#8f2438',.8,0,{side:1,clippingPlanes:pl,clipIntersection:true}),osb=M('#fff0d8',.5,0,{side:2});add(h,bo(1,48,36),cav,0,0,0,{s:[.45,.475,.435]}).castShadow=false;
 const an=(a0,a1)=>new T.RingGeometry(.895,1,64,1,a0,a1);const r1=add(h,an(0,PI*2),osb,x0,0,0,{ry:PI/2,s:[.484,.53,1]}),r2=add(h,an(0,PI*2),osb,0,y0,0,{rx:-PI/2,s:[.49,.476,1]}),r3=add(h,an(-.12,PI+.24),osb,0,0,z0,{s:[.44,.478,1]});
 const c=miolo(h,{pernas:0});c.g.scale.setScalar(.385);c.g.position.set(.14,.225,-.13);c.g.rotation.y=-TH;
 const lo=(x,y,z)=>h.localToWorld(V(x,y,z));return{q,h,c,lo,TH,corta(){h.updateWorldMatrix(true,false);pl.forEach((a,i)=>a.copy(loc[i]).applyMatrix4(h.matrixWorld))}}};
const camC=[[0,[.0,2.4,2.5],[.0,2.42,0]],[1,[-.03,2.4,2.26],[-.03,2.42,0]]];
hud(43.95,45.46,'SAI QUENTE',{y:-105,s:190,cor:'#ff9a3c'});
cena(43.95,45.48,S=>{semente(406);S.est('#ffb52e',{cor2:'#d8481c',raio:3,foco:[0,2,0],po:0,chao:0,d:[14,50,60]});raios(S,'#fff0a0',.14,-7,2.4);const p=S.s,K=corte(S),{q,c}=K,sl=selo(p);
 /* cano por onde desce o sangue quente, com gotinhas suadas escorregando */
 const cn=gr(K.h),cu=curva([[.4,.0,-.13],[.5,-.16,-.12],[.43,-.36,-.1],[.36,-.56,-.06],[.42,-.86,.06],[.44,-1.3,.12]]);tubo(cn,cu,.105,new T.MeshStandardMaterial({color:'#ff8a3a',transparent:true,opacity:.5,roughness:.1,emissive:'#ff5a10',emissiveIntensity:.6,depthWrite:false,side:1}),60,20);
 const GS=[];for(let i=0;i<6;i++){const g=gr(cn),b=add(g,bo(.092,24,18),M('#ff2f16',.3,0,{emissive:'#ff3008',emissiveIntensity:.55})),r=gr(g);r.rotation.y=-K.TH;const X=rosto(r,.092);GS.push({g,b,r,X})}const br=brilho(cn,.45,-.3,-.1,.9,'#ff7a20',.0),va=vapor(p,8,{x:.12,y:2.95,z:.5,lx:.4,h:.5,s:.36,v:1.2,cor:'#fff4e0'});
 S.cam(camC);return t=>{const k=sm(.08,.55,t),f=sm(.62,.95,t),pu=Math.sin(t*20);q.vive(t);q.boc(k*(1-.02*pu),t);q.braco(0,.2,.1,.3);q.braco(1,.2,.1,.3);q.g.position.y=-.02*(1-k);K.corta();
  c.cor(1-.22*f);const sq=.03*pu;c.co.scale.set(1-sq,1+sq,1);c.olho(.2,-.9*f+.1,mix(.3,.12,f),.2,.4+.3*f,.8,.2*f);c.boca(.2,.05,.12+.03*pu,-.03,1-f*.7,t,.3);c.co.rotation.z=.06*Math.sin(t*8);c.br.forEach((b,i)=>{b.poe(b.s*.98,-.62+.05*pu,.55,b.s*.1,-.05,0);b.fecha(1);b.m.rotation.set(.5,0,0)});
  cn.visible=f>.01;cn.scale.y=1;cn.children[0].material.opacity=.8*f;GS.forEach((o,i)=>{const u=((t-.62)*1.05+i/6)%1,vi=(t-.62)*1.05+i/6;const P=cu.getPoint(cl(u)),on=t>.62&&vi>=(i?i/6:0)&&(vi>=1||u<=(t-.62)*2.4);o.g.position.copy(P);const s=sm(0,.1,u)*(on?1:0);o.g.scale.set(s*(1-.1*pu)+1e-4,s*(1+.1*pu)+1e-4,s+1e-4);o.X.pisca(t+i)});br.material.opacity=.3*f;va(t,1);
  poeCam(S,t);naTela(sl,-.58,.5,.32,.075)}});
hud(45.48,46.43,'ENTRA FRESCO',{y:-105,s:190,cor:'#8fe9ff'});
const floco=()=>pin(128,128,x=>{x.translate(64,64);x.strokeStyle='#fff';x.lineWidth=9;x.lineCap='round';for(let i=0;i<6;i++){x.rotate(PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-54);x.moveTo(0,-34);x.lineTo(-15,-48);x.moveTo(0,-34);x.lineTo(15,-48);x.stroke()}});
cena(45.48,46.45,S=>{semente(407);S.est('#2f9fe8',{cor2:'#123a9a',raio:3,foco:[0,2,0],po:0,chao:0,d:[14,50,60]});raios(S,'#c8f4ff',.13,-7,2.4);const p=S.s,K=corte(S),{q,c}=K,sl=selo(p),fx=floco(),FL=[];
 for(let i=0;i<26;i++){const s=new T.Sprite(new T.SpriteMaterial({map:fx,transparent:true,depthWrite:false,color:i%3?'#ffffff':'#bff2ff'}));p.add(s);FL.push([s,hs(i,71),hs(i,72),hs(i,73)])}
 const VE=[];for(let i=0;i<7;i++){const m=new T.MeshBasicMaterial({color:'#d8fbff',transparent:true,opacity:.7,depthWrite:false});VE.push([m,[...Array(9)].map((_,j)=>add(p,bo(1,12,8),m)),i])}
 S.cam([[0,[-.1,2.4,2.36],[-.1,2.42,0]],[1,[-.13,2.4,2.2],[-.13,2.42,0]]]);const CF=[];for(let i=0;i<7;i++){const s=new T.Sprite(new T.SpriteMaterial({map:fx,transparent:true,depthWrite:false,depthTest:false,color:'#e8fcff'}));s.renderOrder=5;p.add(s);CF.push(s)}const E=V();
 return t=>{const pu=Math.sin(t*9);q.vive(t);q.boc(1-.02*Math.sin(t*20),t);q.braco(0,.2,.1,.3);q.braco(1,.2,.1,.3);K.corta();const al=sm(.12,.42,t);c.cor(.78*(1-sm(.08,.6,t)));c.co.scale.set(1+.05*pu*al,1-.05*pu*al+.04*al,1);c.co.rotation.z=.1*Math.sin(t*6)*al;c.co.position.y=.05*al;c.olho(-.9,-.5,sm(.18,.3,t),0,.3+.4*al,.5,.6*(1-al));c.boca(mix(.14,.3,al),.03,mix(.12,.2,al),mix(0,.15,al),0,t,0);c.br.forEach((b,i)=>{b.poe(b.s*mix(.98,.86,al),mix(-.62,-.32,al)+.04*pu,mix(.55,.72,al),b.s*.2,-.2,0);b.fecha(1-al*.7);b.m.rotation.set(.1,0,b.s*.5*al)});
  /* vento: funil da esquerda para dentro da boca, e dali para o cérebro */
  const bo1=K.lo(0,-.3,.5),de=K.lo(.12,-.2,.2);FL.forEach(([s,f,g,r],i)=>{const u=(t*1.25+f)%1,y0=mix(-.75,.95,g),e=u*u;E.set(mix(-1.25,bo1.x+.02,Math.pow(u,.85)),bo1.y+y0*(1-sm(.1,.95,u))+Math.sin(u*9+f*7)*.04*(1-u),mix(.75,bo1.z+.05,u));s.position.copy(E);s.material.rotation=t*3+f*6;s.scale.setScalar(mix(.27,.1,u)*(.7+.6*r));s.material.opacity=sm(0,.1,u)*(1-sm(.93,1,u))});
  CF.forEach((s,i)=>{const u=((t-.25)*1.1+i/7)%1,on=t>.25+i*.05?1:0,a=i*2.4+t*2,P=K.lo(.42,.2,-.13);s.position.set(P.x+Math.sin(a)*.36,P.y-.3+u*.75,P.z);s.material.rotation=t*4+i;s.scale.setScalar(.1);s.material.opacity=on*Math.sin(u*PI)});
  VE.forEach(([m,L,i])=>L.forEach((o,j)=>{const u=(t*1.5+i*.37-j*.035+2)%1,y0=(i-3)*.27;o.position.set(mix(-1.2,bo1.x,u),bo1.y+y0*(1-sm(.05,.95,u)),mix(.6,bo1.z,u));o.scale.set(.075,.02*(1-j/10)*(1-.4*u),.014);o.rotation.z=-y0*.7*Math.sin(u*PI)}));
  poeCam(S,t);naTela(sl,-.58,.5,.32,.075)}});

/* 7. opa! ele sai do quadro para espiar a boca de quem assiste */
hud(47.08,48.33,'A SUA ABRIU?',{y:-115,s:185,cor:AM});
cena(46.45,48.35,S=>{semente(408);S.est('#2f9fe8',{cor2:'#123a9a',raio:4,foco:[0,2,0],po:0,chao:0});const p=S.s,q=bocejador(gente(p,{})),fx=floco();
 for(let i=0;i<16;i++){const s=new T.Sprite(new T.SpriteMaterial({map:fx,transparent:true,depthWrite:false,color:'#dff8ff',opacity:.85}));s.position.set(rr(-1.6,1.6),rr(1.2,3.8),-1-R());s.scale.setScalar(rr(.15,.34));s.material.rotation=R()*6;p.add(s)}
 /* moldura: a "tela" de onde ele sai */
 const mo=new T.Shape,hw=.69,hh=1.31,rq=(s,w,h,r)=>{s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h)};rq(mo,hw+1.5,hh+1.5,.1);const fu=new T.Path;rq(fu,hw,hh,.2);mo.holes.push(fu);const mq=add(p,new T.ExtrudeGeometry(mo,{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:16}),M('#ff5e48',.4),0,2.46,.42);
 /* lupa que aumenta de verdade */
 const lu=gr(p),rt=new T.WebGLRenderTarget(512,512,{type:T.HalfFloatType,samples:4}),cl2=new T.PerspectiveCamera(20,1,.03,900),aro=M('#f2b632',.25,.6);add(lu,ro(.215,.031,PI*2,64),aro);add(lu,cap(.042,.4,10,18),M('#8a3a24',.45),0,-.49,0);add(lu,cy(.05,.05,.09,20),aro,0,-.265,0);const le=add(lu,new T.CircleGeometry(.203,56),new T.ShaderMaterial({uniforms:{m:{value:rt.texture}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;void main(){vec2 d=v-.5;float r=length(d)*2.;vec2 u=.5+d*(.84+.16*r*r);vec3 c=texture2D(m,u).rgb;c=mix(c,vec3(.75,.95,1.),.05+.3*smoothstep(.78,1.,r));c+=vec3(.9)*smoothstep(.05,.0,abs(length(d-vec2(.06,-.06))-.43))*smoothstep(.1,.42,d.y-d.x)*.7;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
 const mao=gr(lu,0,-.58,0),pm=M('#b8754a',.6);add(mao,bo(.105,24,18),pm,0,0,-.03,{s:[.95,1.15,.75]});for(let i=0;i<4;i++)add(mao,cap(.034,.085,8,12),pm,.005,.085-i*.058,.052,{rz:PI/2,ry:.12});add(mao,cap(.036,.09,8,12),pm,-.075,.1,.03,{rz:-.5});add(mao,cap(.085,.6,8,18),pm,.09,-.42,-.12,{rz:.2,rx:.2});
 /* mão que se apoia na moldura */
 const ag=gr(p,-.7,1.9,.5);for(let i=0;i<4;i++)add(ag,cap(.043,.13,10,14),pm,0,-i*.088,.03,{rz:PI/2,ry:.25});add(ag,bo(.13,22,16),pm,.13,-.13,-.05,{s:[.8,1.35,.7]});add(ag,cap(.085,.42,8,18),pm,.2,-.42,-.16,{rz:.28});
 S.cam([[0,[0,2.44,2.5],[0,2.46,0]],[.28,[0,2.44,2.46],[0,2.46,0]],[1,[0,2.46,2.4],[0,2.48,0]]]);
 return t=>{/* 0-.22 termina o bocejo; .2 congela e percebe; .42 recua; .5 salta para fora */
  const k=.55*(1-sm(0,.2,t)),per=sm(.16,.26,t),ant=vai(t,.34,.56,.1),sai=mola(t,.5,.55),s0=sm(.5,.68,t),lp=FUN((t-.6)/.28),vs=t-.62;q.vive(t<.3?.5:t+.2);q.boca('o');const o1=sm(.95,1.05,t)*(1-sm(1.45,1.52,t));q.olha(.15*Math.sin(vs*7)*s0-.12*s0,-.62*o1+.05);q.cenho(.35*per);q.malandro(.85*sm(1.4,1.52,t));q.susto(per*(1-.35*sm(1.4,1.52,t)));q.boc(k,t);
  const hd=q.hd;hd.rotation.z+=.3*sai+.03*Math.sin(t*4)*s0;hd.rotation.y=-.12*s0;hd.rotation.x+=.06*s0+.05*ant;q.g.position.set(-.13*sai,-.04*ant-.05*sai,-.12*ant+.04+.68*sai);q.g.rotation.z=-.1*sai;q.g.position.x-=.1*s0;hd.scale.x=1+.04*bate(t,.56,1,7);
  q.braco(0,.12,-.1,.12);q.braco(1,.12,-.1,.12);
  const ga=sm(.42,.54,t);q.bra[0].c.visible=t<.42;q.bra[1].c.visible=lp<.05;ag.position.set(mix(-.45,-.72,ga),mix(1.5,1.92,ga),mix(.35,.5,ga));ag.visible=t>=.42;ag.scale.setScalar(.8+.2*ga+.08*bate(t,.54,1,10));
  poeCam(S,t,bate(t,.6,.012),bate(t,.6,.018));
  /* a lupa entra por baixo e para diante do olho direito da tela */
  q.g.updateMatrixWorld(true);const ev=q.olhos[1].e.getWorldPosition(V()),dir=cam.position.clone().sub(ev).normalize(),al=ev.clone().addScaledVector(dir,.3);lu.position.lerpVectors(V(.9,1.2,1.5),al,lp);lu.position.y+=.012*Math.sin(t*5);lu.quaternion.copy(cam.quaternion);lu.rotateZ(.7+.9*(1-lp));lu.visible=lp>.01;
  if(lu.visible){le.visible=false;lu.visible=false;cl2.position.copy(cam.position);const ce=lu.position.clone().add(ev.clone().sub(al).multiplyScalar(lp));cl2.up.copy(V(Math.sin(-0),1,0));cl2.lookAt(ev.clone().lerp(ce,.5));cl2.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),.7+.9*(1-lp)));const D=cam.position.distanceTo(lu.position);cl2.fov=2*Math.atan(.203/D/1.7)*180/PI;cl2.updateProjectionMatrix();rend.setRenderTarget(rt);rend.clear();rend.render(S.s,cl2);rend.setRenderTarget(null);le.visible=lu.visible=true}}});
}
